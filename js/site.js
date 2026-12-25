/* Shared behaviour: links, cart, shop, checkout and forms. */
(function () {
  var cfg = window.SGC_CONFIG, products = window.SGC_PRODUCTS, cats = window.SGC_CATEGORIES, art = window.SGC_ART;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); };
  var money = function (n) { return cfg.currency + Number(n).toLocaleString("en-US"); };
  // Price of q items: "₦500", "From ₦500" or, for a range, "₦500 to ₦900".
  var price = function (p, q) { return (p.from ? "From " : "") + money(p.price * q) + (p.to ? " to " + money(p.to * q) : ""); };
  var byId = function (id) { return products.filter(function (p) { return p.id === id; })[0]; };

  /* ---------- WhatsApp, Facebook, YouTube and contact details ---------- */
  var waNumber = String(cfg.whatsappNumber || "").replace(/\D/g, "");
  function waLink(text) { return "https://wa.me/" + waNumber + "?text=" + encodeURIComponent(text); }
  function openWhatsApp(text) {
    var url = waLink(text), w = window.open(url, "_blank");
    if (w) w.opener = null; else window.location.href = url;
  }
  $$("[data-wa]").forEach(function (a) { a.href = waLink(a.getAttribute("data-wa")); });
  if (cfg.facebookUrl) $$("[data-fb]").forEach(function (a) { a.href = cfg.facebookUrl; });
  if (cfg.youtubeUrl) $$("[data-yt]").forEach(function (a) { a.href = cfg.youtubeUrl; });
  var intl = function (n) { n = String(n).replace(/\D/g, ""); return "+" + (n.charAt(0) === "0" ? "234" + n.slice(1) : n); };
  var details = {
    whatsapp: waNumber && [["https://wa.me/" + waNumber, /^234\d{10}$/.test(waNumber) ? waNumber.replace(/^234(\d{3})(\d{3})(\d{4})$/, "0$1 $2 $3") : "+" + waNumber]],
    phone: cfg.phone && [["tel:" + intl(cfg.phone), cfg.phone]],
    email: (cfg.emails || []).map(function (e) { return ["mailto:" + e, e]; }),
    hours: cfg.hours && [["", cfg.hours]]
  };
  $$("[data-detail]").forEach(function (el) {
    var list = details[el.getAttribute("data-detail")];
    if (!list || !list.length) { el.classList.add("pending"); return; }
    el.innerHTML = list.map(function (d) { return d[0] ? '<a href="' + esc(d[0]) + '">' + esc(d[1]) + "</a>" : esc(d[1]); }).join("<br>");
  });
  $$("[data-contact-name]").forEach(function (el) { el.textContent = cfg.contactName ? " (" + cfg.contactName + ")" : ""; });
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Branches and universities ---------- */
  var q = function (b) { return encodeURIComponent(b.map || b.address); };
  $$("[data-branches]").forEach(function (el) {
    var maps = el.getAttribute("data-branches") === "maps";
    el.innerHTML = (cfg.branches || []).map(function (b) {
      return "<li><strong>" + esc(b.name) + "</strong><p>" + esc(b.address) + "</p>" + (maps ?
        '<iframe title="Google map of the ' + esc(b.name) + ' branch" src="https://www.google.com/maps?' + (b.googleListing ? "cid=" + esc(b.googleListing) : "q=" + q(b) + "&z=15") + '&output=embed" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>' +
        '<a href="https://www.google.com/maps' + (b.googleListing ? "?cid=" + esc(b.googleListing) : "/dir/?api=1&destination=" + q(b)) + '" target="_blank" rel="noopener">Get directions<span class="vh"> to ' + esc(b.name) + "</span></a>" : "") + "</li>";
    }).join("");
  });
  var unis = $("#universities");
  if (unis && (cfg.universities || []).length) {
    unis.innerHTML = cfg.universities.map(function (u) { return "<li>" + esc(u) + "</li>"; }).join("");
    unis.hidden = false;
  }

  var credits = $("#credits");
  if (credits) credits.innerHTML = products.filter(function (p) { return p.credit; }).map(function (p) {
    var file = p.image.split("/thumb/")[1].split("/")[2], lic = p.credit[1], m = lic.match(/^CC (BY(?:-SA)?) ([\d.]+)$/);
    var licUrl = m ? "https://creativecommons.org/licenses/" + m[1].toLowerCase() + "/" + m[2] + "/" : "https://creativecommons.org/publicdomain/zero/1.0/";
    return "<li><strong>" + esc(p.name) + '</strong><p>Photo by ' + esc(p.credit[0]) + ', <a href="https://commons.wikimedia.org/wiki/File:' + esc(file) + '">Wikimedia Commons</a>, <a href="' + licUrl + '">' + esc(lic) + "</a>" + (p.crop ? ", cropped" : "") + "</p></li>";
  }).join("");

  /* ---------- Library videos ---------- */
  // Each video is a picture that links to YouTube. A click swaps in the player.
  // YouTube refuses to play inside a page opened as a file, so there the link
  // opens YouTube instead. On the live website the video plays in the page.
  $$("[data-videos]").forEach(function (el) {
    var type = el.getAttribute("data-videos"), short = type === "short";
    el.innerHTML = (window.SGC_VIDEOS || []).filter(function (v) { return v.type === type; }).map(function (v) {
      return '<li class="' + type + '"><a class="play" data-video="' + esc(v.id) + '" href="https://www.youtube.com/' + (short ? "shorts/" : "watch?v=") + esc(v.id) + '" target="_blank" rel="noopener" aria-label="Play ' + esc(v.title) + '">' +
        '<img src="https://i.ytimg.com/vi/' + esc(v.id) + (short ? "/oardefault.jpg" : "/sddefault.jpg") + '" alt="" loading="lazy"><i></i><span>' + esc(v.time) + "</span></a><h3>" + esc(v.title) + "</h3><p>" + esc(v.about) + "</p></li>";
    }).join("");
    el.addEventListener("click", function (e) {
      var a = e.target.closest("[data-video]");
      if (!a || location.protocol === "file:" || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      $$("iframe", document).forEach(function (f) { if (f.poster) f.replaceWith(f.poster); });
      var f = document.createElement("iframe");
      f.title = a.getAttribute("aria-label").replace("Play ", "");
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.referrerPolicy = "strict-origin-when-cross-origin";
      f.src = "https://www.youtube-nocookie.com/embed/" + a.getAttribute("data-video") + "?autoplay=1&playsinline=1&rel=0";
      f.poster = a;
      a.replaceWith(f); f.focus();
    });
  });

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
  // True when a price in the cart may change: "from" prices, ranges and samples.
  function notFinal(ls) { return ls.some(function (l) { return l.p.from || l.p.to || l.p.sample; }); }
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
      '</p><div class="buy"><strong>' + price(p, 1) + (p.sample ? "<small>Sample price</small>" : "") + '</strong><div data-action="' + p.id + '">' + action(p) + "</div></div></li>";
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
      return '<li><div class="tile t-' + l.p.category + '">' + art(l.p) + '</div><div class="what"><h3>' + esc(l.p.name) + "</h3><p>" + price(l.p, 1) + " each" + (l.p.sample ? " (sample price)" : "") + '</p><button type="button" class="link" data-remove="' + l.p.id + '" aria-label="Remove ' + esc(l.p.name) + '">Remove</button></div>' + stepper(l.p, l.q) + "<strong>" + price(l.p, l.q) + "</strong></li>";
    }).join("");
    $("#cart-total").textContent = (notFinal(ls) ? "From " : "") + money(total());
    $("#cart-note").hidden = !notFinal(ls);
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
      lines().forEach(function (l, i) { m.push((i + 1) + ". " + l.p.name + " x " + l.q + " = " + price(l.p, l.q).replace("From", "from") + (l.p.sample ? " (sample price)" : "")); });
      m.push("", "*Total: " + (notFinal(lines()) ? "from " + money(total()) + ", final price to be confirmed" : money(total())) + "*", "", "Name: " + f.name.value.trim(), "Collection: " + f.method.value);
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
