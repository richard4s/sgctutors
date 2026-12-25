/* Admin page: sign in, then list, open, update, print and delete applications.
   The database itself decides who may read them (supabase/setup.sql); hiding
   things on this page is only for convenience. */
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var STATUSES = ["New", "In review", "Accepted", "Declined"], PAGE = 50;
  // The sign-in lasts until this browser tab is closed.
  var db = window.SGC_DATABASE({ storage: window.sessionStorage, storageKey: "sgc-admin", detectSessionInUrl: false });
  var status = "", shown = 0, asked = 0, photoUrl = null;

  if (!db) { $("#not-set-up").hidden = false; return; }

  // Builds an element. Text is always set as text, never as HTML, because
  // everything shown here was typed by strangers.
  function el(tag, props) {
    var e = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) { if (k in e) e[k] = props[k]; else e.setAttribute(k, props[k]); });
    Array.prototype.slice.call(arguments, 2).forEach(function (c) { if (c != null) e.append(c); });
    return e;
  }
  function show(node, text) { node.textContent = text; node.hidden = !text; }
  function view(name) {
    ["sign-in", "list", "one"].forEach(function (v) { $("#" + v).hidden = v !== name; });
    $("#sign-out").hidden = name === "sign-in";
    show($("#problem"), "");
  }
  function trouble(err) { console.error(err); show($("#problem"), "That did not work. Check your connection and try again. (" + (err.message || err) + ")"); }
  function day(s, time) { return new Date(s).toLocaleString("en-GB", Object.assign({ day: "numeric", month: "short", year: "numeric" }, time ? { hour: "numeric", minute: "2-digit" } : {})); }
  function name(a) { return [a.surname.toUpperCase(), a.first_name, a.middle_name].filter(Boolean).join(" "); }
  function badge(s) { return el("span", { className: "status s-" + s.toLowerCase().replace(" ", "-") }, s); }

  /* ---------- Sign in and out ---------- */
  $("#sign-in").addEventListener("submit", async function (e) {
    e.preventDefault();
    var f = this.elements, b = this.querySelector("button");
    show($("#sign-in-problem"), ""); b.disabled = true;
    var r = await db.auth.signInWithPassword({ email: f.email.value.trim(), password: f.password.value });
    b.disabled = false;
    if (r.error) {
      show($("#sign-in-problem"), r.error.code === "invalid_credentials" ? "Wrong email or password." : "Could not sign in: " + r.error.message);
      return;
    }
    f.password.value = "";
    route();
  });
  $("#sign-out").addEventListener("click", async function () { await db.auth.signOut({ scope: "local" }); location.hash = ""; route(); });

  /* ---------- Which screen ---------- */
  async function route() {
    var s = await db.auth.getSession();
    forget();
    if (!s.data.session) { $("#rows").replaceChildren(); view("sign-in"); return; }
    var id = location.hash.slice(1);
    if (/^[0-9a-f-]{36}$/.test(id)) open(id);
    else { view("list"); load(true); }
  }
  // Clears the last application from the page.
  function forget() { asked++; $("#one").replaceChildren(); if (photoUrl) URL.revokeObjectURL(photoUrl); photoUrl = null; }
  window.addEventListener("hashchange", route);

  /* ---------- List ---------- */
  $("#statuses").append.apply($("#statuses"), [""].concat(STATUSES).map(function (s) {
    var b = el("button", { type: "button" }, s || "All");
    b.setAttribute("aria-pressed", s === status);
    b.addEventListener("click", function () {
      status = s;
      Array.prototype.forEach.call(b.parentNode.children, function (o) { o.setAttribute("aria-pressed", o === b); });
      load(true);
    });
    return b;
  }));
  var timer;
  $("#find").addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(load, 300, true); });
  $("#more").addEventListener("click", function () { load(false); });

  async function load(fresh) {
    var mine = ++asked, from = fresh ? 0 : shown;
    var q = db.from("applications").select("id,reference,created_at,status,surname,first_name,middle_name,phone,programs", { count: "exact" })
      .order("created_at", { ascending: false }).order("id").range(from, from + PAGE - 1);
    if (status) q = q.eq("status", status);
    $("#find").value.toLowerCase().split(/\s+/).filter(Boolean).forEach(function (w) { q = q.ilike("search_text", "%" + w.replace(/[\\%_]/g, "\\$&") + "%"); });
    var r = await q;
    if (mine !== asked) return;   // a newer search has started
    if (r.error) return trouble(r.error);
    show($("#problem"), "");
    if (fresh) $("#rows").replaceChildren();
    r.data.forEach(function (a) {
      $("#rows").append(el("tr", {},
        el("td", {}, el("a", { href: "#" + a.id }, name(a)), el("small", {}, a.reference)),
        el("td", {}, a.programs.join(", ")), el("td", {}, a.phone), el("td", {}, day(a.created_at)), el("td", {}, badge(a.status))));
    });
    shown = from + r.data.length;
    $("#count").textContent = r.count ? r.count + (r.count === 1 ? " application" : " applications")
      : status || $("#find").value.trim() ? "No applications match." : "No applications yet.";
    $("#more").hidden = shown >= r.count;
  }

  /* ---------- One application ---------- */
  async function open(id) {
    var mine = asked;
    view("one");
    var r = await db.from("applications").select("*").eq("id", id).maybeSingle();
    if (mine !== asked) return;
    if (r.error) return trouble(r.error);
    var back = el("a", { href: "#", className: "back" }, "Back to all applications");
    if (!r.data) { $("#one").replaceChildren(back, el("p", {}, "This application was not found.")); return; }
    var a = r.data, frame = el("div", { className: "frame" }, el("span", {}, "Loading photo"));
    var wa = a.phone.split(/[,/]/)[0].replace(/\D/g, "").replace(/^0/, "234");

    var state = el("select", { name: "status" });
    STATUSES.forEach(function (s) { state.append(el("option", { selected: s === a.status }, s)); });
    var notes = el("textarea", { rows: 4, maxLength: 5000, value: a.admin_notes }), saidSaved = el("p", { className: "fine", role: "status" });
    var process = el("form", { className: "panel" }, el("h2", {}, "Process"),
      el("label", { className: "field" }, el("span", {}, "Status"), state),
      el("label", { className: "field" }, el("span", {}, "Notes (only the admin sees these)"), notes),
      el("button", { className: "btn" }, "Save"), saidSaved);
    process.addEventListener("submit", async function (e) {
      e.preventDefault(); saidSaved.textContent = "Saving…";
      var u = await db.from("applications").update({ status: state.value, admin_notes: notes.value }).eq("id", id).select("id");
      if (u.error || !u.data.length) { saidSaved.textContent = ""; return trouble(u.error || "nothing was changed"); }
      saidSaved.textContent = "Saved."; show($("#problem"), "");
    });

    var print = el("button", { type: "button", className: "btn" }, "Print");
    print.addEventListener("click", function () { window.print(); });
    var del = el("button", { type: "button", className: "link" }, "Delete this application");
    var sure = el("div", { className: "sure", hidden: true }, el("p", {}, "Delete the details and the photo for good? This cannot be undone."));
    var yes = el("button", { type: "button", className: "btn danger" }, "Yes, delete"), no = el("button", { type: "button", className: "link" }, "Keep it");
    sure.append(yes, no);
    del.addEventListener("click", function () { sure.hidden = false; del.hidden = true; no.focus(); });
    no.addEventListener("click", function () { sure.hidden = true; del.hidden = false; del.focus(); });
    yes.addEventListener("click", async function () {
      yes.disabled = true;
      var p = await db.storage.from("passports").remove([a.photo_path]);
      var d = p.error ? p : await db.from("applications").delete().eq("id", id).select("id");
      if (d.error || !d.data.length) { yes.disabled = false; return trouble(d.error || "nothing was deleted"); }
      location.hash = "";
    });

    var facts = el("dl", { className: "facts" });
    [["Reference", a.reference], ["Sent", day(a.created_at, true)], ["Date of birth", day(a.date_of_birth + "T00:00")], ["Gender", a.gender], ["Marital status", a.marital_status],
      ["Phone", a.phone], ["Email", a.email], ["State of origin", a.state_of_origin], ["L.G.A.", a.lga], ["Address", a.address], ["NIN", a.nin],
      ["Next of kin", a.kin_name], ["Next of kin phone", a.kin_phone], ["Programmes", a.programs.join(", ")],
      ["Subjects", a.subjects.concat(a.other_subjects || []).join(", ")], ["Permission given by", a.consent_name + " (" + a.consent_as.toLowerCase() + ")"]
    ].forEach(function (x) { facts.append(el("div", {}, el("dt", {}, x[0]), el("dd", {}, x[1] || "Not given"))); });

    var title = el("h1", { tabIndex: -1 }, name(a));
    $("#one").replaceChildren(back,
      el("div", { className: "record" },
        el("div", { className: "who" }, frame, el("div", {}, title,
          el("div", { className: "stack" }, el("a", { className: "btn wa", href: "https://wa.me/" + wa, target: "_blank", rel: "noopener" }, "Message on WhatsApp"), print))),
        facts),
      el("div", { className: "side" }, process, el("div", { className: "remove" }, del, sure)));
    title.focus({ preventScroll: true }); window.scrollTo(0, 0);

    var pic = await db.storage.from("passports").download(a.photo_path);
    if (mine !== asked) return;
    if (pic.error) { frame.replaceChildren(el("span", {}, "No photo received")); return; }
    photoUrl = URL.createObjectURL(pic.data);
    frame.replaceChildren(el("img", { src: photoUrl, alt: "Passport photograph of " + name(a) }));
  }

  route();
})();
