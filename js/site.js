/* Shared behaviour: links, cart, shop, checkout and forms. */
(function () {
  var cfg = window.SGC_CONFIG, products = window.SGC_PRODUCTS, cats = window.SGC_CATEGORIES, art = window.SGC_ART;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); };
  var money = function (n) { return cfg.currency + Number(n).toLocaleString("en-US"); };
  var byId = function (id) { return products.filter(function (p) { return p.id === id; })[0]; };

  /* ---------- WhatsApp, Facebook and contact details ---------- */
  var waNumber = String(cfg.whatsappNumber || "").replace(/\D/g, "");
  function waLink(text) { return "https://wa.me/" + waNumber + "?text=" + encodeURIComponent(text); }
  function openWhatsApp(text) {
    var url = waLink(text), w = window.open(url, "_blank");
    if (w) w.opener = null; else window.location.href = url;
  }
  $$("[data-wa]").forEach(function (a) { a.href = waLink(a.getAttribute("data-wa")); });
  if (cfg.facebookUrl) $$("[data-fb]").forEach(function (a) { a.href = cfg.facebookUrl; });
  $$("[data-detail]").forEach(function (el) {
    var key = el.getAttribute("data-detail"), v = key === "whatsapp" ? (waNumber ? "+" + waNumber : "") : cfg[key];
    if (!v) { el.classList.add("pending"); return; }
    if (key === "phone" || key === "email") {
      var a = document.createElement("a");
      a.href = (key === "phone" ? "tel:" + v.replace(/[^\d+]/g, "") : "mailto:" + v);
      a.textContent = v; el.textContent = ""; el.appendChild(a);
    } else el.textContent = v;
  });
  if (cfg.samplePrices) $$("[data-sample]").forEach(function (el) { el.hidden = false; });
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Mobile menu ---------- */
  var burger = $(".burger"), nav = $("#nav");
  function menu(open) { nav.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); }
  burger.addEventListener("click", function () { menu(!nav.classList.contains("open")); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("open")) { menu(false); burger.focus(); } });

  /* ---------- Cart ---------- */
  var KEY = "sgc-cart", memory = {};
  function read() {
    var c; try { c = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { c = memory; }
    var clean = {};
    Object.keys(c).forEach(function (id) { var q = Math.floor(c[id]); if (byId(id) && q > 0) clean[id] = Math.min(q, 99); });
    return clean;
  }
  function setQty(id, q) {
    var c = read(); if (q > 0) c[id] = Math.min(q, 99); else delete c[id];
    save(c);
  }
  function save(c) { memory = c; try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} refresh(); }
  function lines() { var c = read(); return Object.keys(c).map(function (id) { return { p: byId(id), q: c[id] }; }); }
  function total() { return lines().reduce(function (s, l) { return s + l.p.price * l.q; }, 0); }

  function stepper(p, q) {
    return '<div class="stepper" role="group" aria-label="Quantity of ' + esc(p.name) + '">' +
      '<button type="button" data-step="-1" data-id="' + p.id + '" aria-label="Remove one">&minus;</button><span>' + q + '</span>' +
      '<button type="button" data-step="1" data-id="' + p.id + '" aria-label="Add one">+</button></div>';
  }
  function action(p) {
    var q = read()[p.id];
    return q ? stepper(p, q) : '<button type="button" class="btn small" data-add="' + p.id + '" aria-label="Add ' + esc(p.name) + ' to cart">Add to cart</button>';
  }
  function card(p) {
    return '<li class="product"><div class="tile t-' + p.category + '">' + art(p) + '</div><h3>' + esc(p.name) + '</h3><p>' + esc(p.detail) +
      '</p><div class="buy"><strong>' + money(p.price) + '</strong><div data-action="' + p.id + '">' + action(p) + "</div></div></li>";
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-add],[data-step],[data-remove]"); if (!b) return;
    var id = b.getAttribute("data-add") || b.getAttribute("data-id") || b.getAttribute("data-remove"), step = b.getAttribute("data-step");
    var q = b.hasAttribute("data-remove") ? 0 : (read()[id] || 0) + Number(step || 1);
    setQty(id, q);
    say(q ? byId(id).name + ": " + Math.min(q, 99) + " in cart" : byId(id).name + " removed from cart");
    // Buttons are redrawn after each change, so put keyboard focus back.
    var next = $('[data-step="' + (step || 1) + '"][data-id="' + id + '"]') || $('[data-add="' + id + '"]') || $("#cart-title");
    if (next) next.focus({ preventScroll: true });
  });
  function say(t) { var l = $("#live"); if (l) l.textContent = t; }

  function refresh() {
    var n = lines().reduce(function (s, l) { return s + l.q; }, 0);
    $$("[data-count]").forEach(function (el) { el.textContent = n; el.classList.toggle("has", n > 0); });
    $$("[data-action]").forEach(function (el) { el.innerHTML = action(byId(el.getAttribute("data-action"))); });
    renderCart();
  }

  /* ---------- Home ---------- */
  var catList = $("#categories");
  if (catList) catList.innerHTML = cats.map(function (c) {
    return '<li><a href="shop.html?category=' + c.id + '"><span class="stand">' + art(c) + '</span><strong>' + esc(c.name) + "</strong><span>" + esc(c.blurb) + "</span></a></li>";
  }).join("");
  var feat = $("#featured");
  if (feat) feat.innerHTML = products.filter(function (p) { return p.featured; }).slice(0, 4).map(card).join("");

  /* ---------- Shop ---------- */
  var grid = $("#products");
  if (grid) {
    var tabs = $("#filters"), search = $("#search"), sort = $("#sort");
    var current = new URLSearchParams(location.search).get("category") || "all";
    if (!cats.some(function (c) { return c.id === current; })) current = "all";
    tabs.innerHTML = [{ id: "all", name: "All" }].concat(cats).map(function (c) {
      var n = c.id === "all" ? products.length : products.filter(function (p) { return p.category === c.id; }).length;
      return '<button type="button" data-cat="' + c.id + '">' + esc(c.name) + " <small>" + n + "</small></button>";
    }).join("");
    var draw = function () {
      var q = search.value.trim().toLowerCase();
      var list = products.filter(function (p) {
        return (current === "all" || p.category === current) && (!q || (p.name + " " + p.detail + " " + p.category).toLowerCase().indexOf(q) > -1);
      });
      if (sort.value === "low") list.sort(function (a, b) { return a.price - b.price; });
      if (sort.value === "high") list.sort(function (a, b) { return b.price - a.price; });
      var cat = cats.filter(function (c) { return c.id === current; })[0];
      $("#shop-title").textContent = cat ? cat.name : "Shop";
      $$("button", tabs).forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-cat") === current); });
      grid.innerHTML = list.map(card).join("");
      $("#result-count").textContent = list.length + (list.length === 1 ? " item" : " items");
      $("#no-results").hidden = list.length > 0;
    };
    tabs.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cat]"); if (!b) return;
      current = b.getAttribute("data-cat");
      try { history.replaceState(null, "", current === "all" ? "shop.html" : "shop.html?category=" + current); } catch (err) {}
      draw();
    });
    search.addEventListener("input", draw); sort.addEventListener("change", draw);
    $("#clear-search").addEventListener("click", function () { search.value = ""; current = "all"; draw(); search.focus(); });
    draw();
  }

  /* ---------- Cart page and WhatsApp checkout ---------- */
  function renderCart() {
    var box = $("#cart-lines"); if (!box) return;
    var ls = lines();
    $("#cart-full").hidden = !ls.length; $("#cart-empty").hidden = !!ls.length;
    box.innerHTML = ls.map(function (l) {
      return '<li><div class="tile t-' + l.p.category + '">' + art(l.p) + '</div><div class="what"><h3>' + esc(l.p.name) + "</h3><p>" + money(l.p.price) + ' each</p><button type="button" class="link" data-remove="' + l.p.id + '" aria-label="Remove ' + esc(l.p.name) + '">Remove</button></div>' + stepper(l.p, l.q) + "<strong>" + money(l.p.price * l.q) + "</strong></li>";
    }).join("");
    $("#cart-total").textContent = money(total());
  }
  var checkout = $("#checkout");
  if (checkout) {
    var address = $("#address-field");
    var syncAddress = function () {
      var d = checkout.elements.method.value === "Delivery";
      address.hidden = !d; $("textarea", address).required = d;
    };
    checkout.addEventListener("change", syncAddress); syncAddress();
    checkout.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = checkout.elements, m = ["Hello Super Global Consult (SGC), I would like to place this order:", ""];
      lines().forEach(function (l, i) { m.push((i + 1) + ". " + l.p.name + " x " + l.q + " = " + money(l.p.price * l.q)); });
      m.push("", "*Total: " + money(total()) + "*", "", "Name: " + f.name.value.trim(), "Collection: " + f.method.value);
      if (f.method.value === "Delivery") m.push("Address: " + f.address.value.trim());
      if (f.note.value.trim()) m.push("Note: " + f.note.value.trim());
      m.push("", "Please confirm what is available and how to pay.");
      openWhatsApp(m.join("\n"));
      $("#sent").hidden = false;
    });
    $("#clear-cart").addEventListener("click", function () { save({}); $("#sent").hidden = true; $("#cart-title").focus(); });
  }

  /* ---------- Enquiry forms (home label and contact page) ---------- */
  $$("form[data-enquiry]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var m = [form.getAttribute("data-enquiry"), ""];
      $$("input,select,textarea", form).forEach(function (i) { if (i.value.trim()) m.push(i.name + ": " + i.value.trim()); });
      openWhatsApp(m.join("\n"));
    });
  });

  refresh();
  window.addEventListener("storage", refresh);
  window.addEventListener("pageshow", function (e) { if (e.persisted) refresh(); });
})();
