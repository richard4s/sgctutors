/* ------------------------------------------------------------------
   HOME PAGE SLIDESHOW

   One slide per shop category, in this order. For each slide:
     category : the category its button opens (an id in SGC_CATEGORIES)
     title    : the large text
     text     : one short line under it
     glow     : the background colour on the right
     show     : the pictures. "product" is the item the picture shows.
                look: "cutout" photo with a transparent background
                      "white"  photo on a white background, which is hidden
                      "flat"   book cover or other flat item
                      "round"  photo that fills the circle

   Prices are worked out from js/products.js. A category whose items are
   all marked "sample" shows no price.
------------------------------------------------------------------- */
window.SGC_SLIDES = [
  { category: "past-questions", title: "JAMB, WAEC and Post UTME past questions", text: "Updated editions for exam practice.", glow: "#0c7a45",
    show: [
      { product: "pq1", look: "flat", src: "images/jamb-4-in-1.jpg" },
      { product: "pq4", look: "flat", src: "images/waec-12-in-1.jpg" }
    ] },
  { category: "laptops", title: "HP and Dell laptops", text: "For classwork, research and typing.", glow: "#c4461c",
    show: [{ product: "l1", look: "cutout", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/HP_EliteBook_840_G8.png/960px-HP_EliteBook_840_G8.png" }] },
  { category: "books", title: "Textbooks for secondary school", text: "English, maths, sciences and commercial subjects.", glow: "#b51f45",
    show: [{ product: "tb4", look: "flat", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Different_Chemistry_Textbooks.jpg/1280px-Different_Chemistry_Textbooks.jpg", crop: "292 430 234 314", size: "1280 960" }] },
  { category: "stationery", title: "Pens, paper and exercise books", text: "Stock up for the term.", glow: "#8a2c9c",
    show: [{ product: "s1", look: "round", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Notebooks-rainbow.jpg/960px-Notebooks-rainbow.jpg" }] },
  { category: "accessories", title: "Scientific calculators and accessories", text: "Flash drives, mice and headsets too.", glow: "#a85a00",
    show: [{ product: "a1", look: "flat", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Casio_fx-991EX_Scientific_Calculator.jpg/960px-Casio_fx-991EX_Scientific_Calculator.jpg", crop: "226 98 522 1108", size: "960 1280" }] },
  { category: "bags", title: "School backpacks and laptop sleeves", text: "Carry it all to class.", glow: "#0d7377",
    show: [{ product: "g1", look: "white", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Herschel_Supply_Co._backpack.jpg/960px-Herschel_Supply_Co._backpack.jpg" }] }
];

(function () {
  var box = document.getElementById("slides"); if (!box) return;
  var slides = window.SGC_SLIDES, products = window.SGC_PRODUCTS, cats = window.SGC_CATEGORIES, cur = window.SGC_CONFIG.currency;
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); };

  function lowest(category) {
    var real = products.filter(function (p) { return p.category === category && !p.sample; }).map(function (p) { return p.price; });
    return real.length ? "From " + cur + Math.min.apply(null, real).toLocaleString("en-US") : "";
  }
  function picture(s) {
    var tag;
    if (s.crop) {
      var c = s.crop.split(" "), z = s.size.split(" ");
      tag = '<svg class="photo" viewBox="0 0 ' + c[2] + " " + c[3] + '" aria-hidden="true"><svg width="' + c[2] + '" height="' + c[3] + '" viewBox="' + s.crop + '"><image href="' + esc(s.src) + '" data-art="' + s.product + '" width="' + z[0] + '" height="' + z[1] + '"/></svg></svg>';
    } else tag = '<img src="' + esc(s.src) + '" data-art="' + s.product + '" alt="" referrerpolicy="no-referrer">';
    return '<div class="pic ' + s.look + '">' + tag + "</div>";
  }

  box.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="hide-white" color-interpolation-filters="sRGB"><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -2.4 -2.4 -2.4 0 6.9"/><feComposite operator="in" in2="SourceGraphic"/></filter></svg>' +
    '<div class="slides">' + slides.map(function (s, i) {
      var cat = cats.filter(function (c) { return c.id === s.category; })[0], price = lowest(s.category);
      return '<article class="slide" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + " of " + slides.length + '" style="--glow:' + s.glow + '"><div class="wrap">' +
        '<div class="stage n' + s.show.length + '">' + s.show.map(picture).join("") + "</div>" +
        '<div class="say"><h2>' + esc(s.title) + "</h2><p>" + esc(s.text) + "</p>" + (price ? '<strong class="amount">' + price + "</strong>" : "") +
        '<a href="shop.html?category=' + s.category + '"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M10 7l5 5-5 5" fill="none" stroke="#0a0f33" stroke-width="2.600"/></svg>Shop ' + esc(cat ? cat.name.toLowerCase() : "now") + "</a></div></div></article>";
    }).join("") + "</div>" +
    '<div class="slide-nav"><button type="button" data-go="-1" aria-label="Previous slide">&#8249;</button>' +
    slides.map(function (s, i) { return '<button type="button" class="dot" data-slide="' + i + '" aria-label="Slide ' + (i + 1) + '"></button>'; }).join("") +
    '<button type="button" data-go="1" aria-label="Next slide">&#8250;</button><button type="button" class="pause"></button></div>';

  var els = box.querySelectorAll(".slide"), dots = box.querySelectorAll(".dot"), pause = box.querySelector(".pause");
  var at = 0, timer, hold = false, playing = true;

  function go(n) {
    at = (n + slides.length) % slides.length;
    els.forEach(function (el, i) { el.classList.toggle("on", i === at); el.inert = i !== at; });
    dots.forEach(function (d, i) { if (i === at) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current"); });
    schedule();
  }
  function schedule() {
    clearTimeout(timer);
    if (playing && !hold) timer = setTimeout(function () { go(at + 1); }, 6000);
    pause.textContent = playing ? "Pause" : "Play";
    pause.setAttribute("aria-label", playing ? "Pause slideshow" : "Play slideshow");
  }
  function setHold(v) { return function () { hold = v; schedule(); }; }

  box.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b === pause) { playing = !playing; schedule(); }
    else if (b.hasAttribute("data-go")) go(at + Number(b.getAttribute("data-go")));
    else go(Number(b.getAttribute("data-slide")));
  });
  // Plays by itself. It waits only for keyboard users and hidden tabs.
  box.addEventListener("focusin", function (e) { if (e.target.matches(":focus-visible")) setHold(true)(); });
  box.addEventListener("focusout", setHold(false));
  document.addEventListener("visibilitychange", function () { hold = document.hidden; schedule(); });
  var x0 = null, y0 = 0;
  box.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  box.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) go(at + (dx < 0 ? 1 : -1));
  }, { passive: true });
  go(0);
})();
