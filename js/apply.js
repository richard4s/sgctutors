/* Application form: checks the answers, shrinks the photo and sends both to Supabase. */
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var form = $("#apply"), f = form.elements, send = $("#send"), problem = $("#problem");
  var db = window.SGC_DATABASE({ persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: "sgc-apply" });
  var photo = null;   // the shrunken JPEG
  var saved = null;   // set once the answers are stored, so a retry sends only the photo
  var id = newId();

  if (!db) { $("#closed").hidden = false; send.disabled = true; }

  function newId() {
    var b = crypto.getRandomValues(new Uint8Array(16));
    b[6] = b[6] & 15 | 64; b[8] = b[8] & 63 | 128;
    return Array.prototype.map.call(b, function (n, i) { return ([4, 6, 8, 10].indexOf(i) > -1 ? "-" : "") + (n + 256).toString(16).slice(1); }).join("");
  }
  function show(el, text) { el.textContent = text; el.hidden = !text; }

  /* ---------- Under 18: a parent or guardian gives permission ---------- */
  var today = new Date(), iso = function (d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); };
  var yearsAgo = function (n) { return iso(new Date(today.getFullYear() - n, today.getMonth(), today.getDate())); };
  f.date_of_birth.max = yearsAgo(5);
  function permission() {
    var minor = f.date_of_birth.value && f.date_of_birth.value > yearsAgo(18);
    $("#consent-label").textContent = minor ? "Parent or guardian's full name" : "Your full name";
    $("#consent-text").textContent = minor
      ? "I am the student's parent or guardian. I agree that SGC may keep and use these details for this application."
      : "I agree that SGC may keep and use these details for this application.";
  }
  f.date_of_birth.addEventListener("change", function () { $("#agree").checked = false; permission(); });
  permission();
  f.state_of_origin.addEventListener("change", function () { f.lga.required = f.state_of_origin.value !== "Outside Nigeria"; });

  /* ---------- Photo ---------- */
  var MAX = 900;
  $("#photo").addEventListener("change", function () {
    var file = this.files[0], input = this, img = new Image();
    photo = null; show($("#photo-problem"), "");
    $("#frame").innerHTML = "<span>No photo yet</span>";
    if (!file) return;
    var url = URL.createObjectURL(file);
    var fail = function () { URL.revokeObjectURL(url); input.value = ""; show($("#photo-problem"), "That file could not be opened as a photo. Please choose a JPG or PNG picture."); };
    img.onerror = fail;
    img.onload = function () {
      var scale = Math.min(1, MAX / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement("canvas");
      c.width = Math.round(img.naturalWidth * scale); c.height = Math.round(img.naturalHeight * scale);
      var x = c.getContext("2d");
      x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
      c.toBlob(function (blob) {
        if (input.files[0] !== file) return;   // another photo was chosen meanwhile
        if (!blob) return fail();
        URL.revokeObjectURL(url);
        photo = blob; c.setAttribute("role", "img"); c.setAttribute("aria-label", "The photo you chose");
        $("#frame").replaceChildren(c);
      }, "image/jpeg", 0.85);
    };
    img.src = url;
  });

  /* ---------- Send ---------- */
  function ticked(name) { return Array.prototype.map.call(form.querySelectorAll('[name="' + name + '"]:checked'), function (i) { return i.value; }); }
  function answers() {
    var a = { id: id, programs: ticked("programs"), subjects: ticked("subjects") };
    ["surname", "first_name", "middle_name", "date_of_birth", "gender", "marital_status", "phone", "email", "state_of_origin", "lga", "address", "nin", "kin_name", "kin_phone", "other_subjects", "consent_name"]
      .forEach(function (n) { a[n] = f[n].value.trim(); });
    return a;
  }
  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    if (!db || send.disabled) return;
    show(problem, "");
    if (!saved && !ticked("programs").length) { show(problem, "Please tick at least one programme."); $("#programs input").focus(); return; }
    if (!photo) { show(problem, "Your photo is still loading. Please try again in a moment."); return; }
    send.disabled = true; send.textContent = "Sending…";
    try {
      if (!saved) {
        var r = await db.rpc("submit_application", { details: answers() });
        if (r.error) throw r.error;
        saved = r.data;
        // The answers are stored now, so only the photo can still change.
        Array.prototype.forEach.call(form.querySelectorAll("fieldset"), function (s) { s.disabled = !s.querySelector("#photo"); });
      }
      var up = await db.storage.from("passports").upload(saved.photo_path, photo, { contentType: "image/jpeg" });
      if (up.error && String(up.error.statusCode) !== "409") throw up.error;   // 409: it had already arrived
      finish();
    } catch (err) {
      console.error(err);
      // P0001 is a message written for the applicant in supabase/setup.sql.
      show(problem, err.code === "P0001" ? err.message
        : saved ? "Your answers are saved (reference " + saved.reference + ") but the photo did not go through. Check your connection and press the button again within the hour."
        : "The application did not go through. Check your connection and try again, or message us on WhatsApp.");
      send.disabled = false; send.textContent = saved ? "Send photo again" : "Send application";
    }
  });
  function finish() {
    form.hidden = true; $("#done").hidden = false;
    $("#reference").textContent = saved.reference;
    $("#done-wa").href = "https://wa.me/" + String(window.SGC_CONFIG.whatsappNumber).replace(/\D/g, "") + "?text=" +
      encodeURIComponent("Hello Super Global Consult (SGC), I have sent an application on your website. My reference number is " + saved.reference + ".");
    form.reset();
    $("#done-title").focus();
  }
})();
