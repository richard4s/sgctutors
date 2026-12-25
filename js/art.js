/* Built-in product drawings. Each returns an SVG for a 200 x 200 tile.
   Products with an "image" use their photo instead. */
(function () {
  var INK = "#12163a", YEL = "#ffd932", PAP = "#ffffff", RED = "#d3204a";
  var esc = function (s) { return String(s || "").replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); };
  function r(x, y, w, h, f, rx, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + f + '" ' + (extra || "") + "/>"; }
  function rep(n, fn) { var s = ""; for (var i = 0; i < n; i++) s += fn(i); return s; }

  var draw = {
    book: function (c, label) {
      return r(56, 34, 96, 134, "#dfe3f2", 3) + rep(4, function (i) { return r(148, 40 + i * 32, 3, 26, "#c3c9e2"); }) +
        r(48, 30, 98, 134, c, 4) + r(48, 30, 13, 134, "rgba(0,0,0,.22)", 4) +
        r(70, 48, 66, 34, PAP, 2) +
        '<text x="103" y="70" text-anchor="middle" font-family="Lexend, sans-serif" font-weight="700" font-size="' + (String(label || "").length > 7 ? 10 : String(label || "").length > 6 ? 12 : 14) + '" fill="' + INK + '">' + esc(label) + "</text>" +
        '<circle cx="103" cy="122" r="21" fill="' + YEL + '"/><path d="M103 101v42M82 122h42" stroke="' + c + '" stroke-width="4"/>';
    },
    // Past question cover: exam name, "4 IN 1", subject group.
    past: function (c, label, item) {
      function t(y, size, fill, s) { return '<text x="109.5" y="' + y + '" text-anchor="middle" font-family="Lexend, sans-serif" font-weight="800" font-size="' + size + '" fill="' + fill + '">' + esc(s) + "</text>"; }
      return r(56, 20, 104, 166, "#dfe3f2", 3) + r(48, 14, 114, 166, PAP, 3, 'stroke="#c3c9e2" stroke-width="1.5"') +
        r(48, 14, 9, 166, "rgba(0,0,0,.25)", 3) + r(57, 14, 105, 48, c) + r(57, 14, 105, 5, YEL) +
        t(50, 28, PAP, label) + t(76, 9.5, INK, "PAST QUESTIONS") + t(88, 9.5, INK, "& ANSWERS") +
        r(57, 97, 105, 36, YEL) + t(123, 22, INK, item.sub) +
        r(57, 133, 105, 47, c) + t(154, 11.5, PAP, item.tag) + r(86, 163, 46, 3, YEL);
    },
    exercise: function (c) {
      return rep(3, function (i) { return '<g transform="rotate(' + (-10 + i * 9) + ' 100 160)">' + r(52, 32, 96, 130, [YEL, RED, c][i], 4, 'stroke="' + PAP + '" stroke-width="2"') + "</g>"; }) +
        '<g transform="rotate(8 100 160)">' + r(72, 54, 62, 40, PAP, 2) + r(79, 64, 48, 2, "#aab2dc") + r(79, 74, 48, 2, "#aab2dc") + r(79, 84, 30, 2, "#aab2dc") + "</g>";
    },
    pens: function (c) {
      return rep(3, function (i) {
        var k = [c, RED, INK][i];
        return '<g transform="translate(' + (62 + i * 38) + ' 24) rotate(' + (i * 7 - 7) + ' 0 76)">' + r(-9, 0, 18, 52, k, 5) + r(6, 8, 5, 34, k, 2) + r(-7, 52, 14, 78, PAP, 0, 'stroke="#c3c9e2" stroke-width="2"') + r(-2, 54, 4, 74, k) + '<path d="M-7 130h14l-5 18h-4z" fill="' + k + '"/></g>';
      });
    },
    mathset: function (c) {
      return '<path d="M40 162V58l104 104z" fill="none" stroke="' + c + '" stroke-width="13" stroke-linejoin="round"/>' +
        '<path d="M62 78a50 50 0 0 1 100 0z" fill="' + YEL + '"/><path d="M92 78a20 20 0 0 1 40 0z" fill="#fff"/>' +
        rep(7, function (i) { return '<path d="M112 32v8" stroke="' + INK + '" stroke-width="2" transform="rotate(' + (-75 + i * 25) + ' 112 78)"/>'; }) +
        '<g transform="rotate(24 150 90)">' + r(142, 92, 16, 82, "#17378a", 2) + rep(8, function (i) { return r(142, 98 + i * 9, i % 2 ? 5 : 8, 2, PAP); }) + "</g>";
    },
    highlighters: function () {
      return rep(4, function (i) {
        var k = [YEL, "#ff7bb0", "#58d68d", "#5bb8ff"][i];
        return r(34 + i * 34, 74, 28, 92, k, 5) + r(34 + i * 34, 112, 28, 26, PAP) + r(39 + i * 34, 54, 18, 20, INK, 2) + '<path d="M' + (42 + i * 34) + " 54v-16l12 -7v23z" + '" fill="' + k + '"/>';
      });
    },
    ream: function (c) {
      return '<path d="M32 88l78-36 60 26-78 38z" fill="#fff" stroke="#c3c9e2" stroke-width="2"/><path d="M32 88l60 28v48l-60-28z" fill="' + c + '"/><path d="M92 116l78-38v48l-78 38z" fill="#dfe3f2"/>' +
        rep(5, function (i) { return '<path d="M92 ' + (124 + i * 8) + 'l78-38" stroke="#b9c0dc" stroke-width="1.5"/>'; }) +
        '<text transform="matrix(.9 .42 0 1 44 122)" font-family="Lexend, sans-serif" font-weight="800" font-size="24" fill="#fff">A4</text>';
    },
    pencils: function (c) {
      return rep(5, function (i) {
        return '<g transform="translate(' + (44 + i * 28) + " " + [40, 28, 36, 24, 38][i] + ')"><path d="M-10 26L0 0l10 26z" fill="#f0d3a6"/><path d="M-3.500 9L0 0l3.500 9z" fill="' + INK + '"/>' + r(-10, 26, 20, 84, c) + r(-3, 26, 6, 84, "rgba(255,255,255,.35)") + r(-10, 110, 20, 9, "#aab2c4") + r(-10, 119, 20, 13, "#ef8fa0", 3) + "</g>";
      });
    },
    laptop: function (c) {
      return r(36, 44, 128, 88, INK, 7) + r(43, 51, 114, 74, c, 2) + r(52, 61, 52, 7, PAP, 2) + r(52, 75, 76, 4, "rgba(255,255,255,.55)", 1) + r(52, 84, 66, 4, "rgba(255,255,255,.55)", 1) + r(52, 93, 72, 4, "rgba(255,255,255,.55)", 1) + r(52, 106, 30, 10, YEL, 2) +
        '<path d="M22 134h156l-6 14a6 6 0 0 1-5 3H33a6 6 0 0 1-5-3z" fill="#aab2cf"/>' + r(82, 134, 36, 5, "#7d86ab", 2);
    },
    calculator: function (c) {
      return r(54, 24, 92, 148, c, 10) + r(64, 36, 72, 32, "#cfe6c4", 3) + '<text x="131" y="59" text-anchor="end" font-family="Lexend, sans-serif" font-size="17" fill="#12163a">3.1416</text>' +
        rep(20, function (i) { var x = i % 4, y = Math.floor(i / 4); return r(64 + x * 19, 78 + y * 17, 15, 11, i === 19 ? RED : x === 3 ? YEL : "#e6e9f6", 2); });
    },
    usb: function (c) {
      return '<g transform="rotate(-32 100 100)">' + r(34, 80, 40, 40, "#c3c9dc", 2) + r(44, 88, 9, 8, INK) + r(44, 104, 9, 8, INK) + r(72, 70, 96, 60, c, 9) + r(88, 86, 46, 28, PAP, 3) + '<text x="111" y="106" text-anchor="middle" font-family="Lexend, sans-serif" font-weight="700" font-size="14" fill="#12163a">64GB</text><circle cx="152" cy="100" r="6" fill="#fff"/></g>';
    },
    mouse: function (c) {
      return r(64, 34, 72, 128, c, 36) + '<path d="M100 34v52M64 86h72" stroke="#5d6491" stroke-width="3"/>' + r(94, 50, 12, 26, YEL, 6);
    },
    headset: function (c) {
      return '<path d="M46 112V96a54 54 0 0 1 108 0v16" fill="none" stroke="' + INK + '" stroke-width="11"/>' + r(34, 98, 30, 52, c, 11) + r(136, 98, 30, 52, c, 11) + '<path d="M150 148c0 18-16 22-34 22" fill="none" stroke="' + INK + '" stroke-width="5"/>' + r(96, 162, 24, 14, RED, 7);
    },
    backpack: function (c) {
      return '<path d="M80 44a20 20 0 0 1 40 0" fill="none" stroke="' + INK + '" stroke-width="7"/>' + r(36, 96, 20, 58, INK, 8) + r(144, 96, 20, 58, INK, 8) +
        '<path d="M48 90a52 50 0 0 1 104 0v68a12 12 0 0 1-12 12H60a12 12 0 0 1-12-12z" fill="' + c + '"/><path d="M62 82h76" stroke="#fff" stroke-width="3" stroke-dasharray="5 4"/>' + r(62, 108, 76, 50, "rgba(0,0,0,.2)", 8) + r(62, 108, 76, 12, YEL, 5) + r(95, 114, 10, 16, INK, 3);
    },
    sleeve: function (c) {
      return r(28, 52, 144, 100, c, 10) + '<path d="M38 66h124" stroke="' + YEL + '" stroke-width="4"/>' + r(150, 62, 7, 24, RED, 3) + r(76, 98, 48, 26, PAP, 2) + '<text x="100" y="116" text-anchor="middle" font-family="Lexend, sans-serif" font-weight="800" font-size="14" fill="#12163a">SGC</text>';
    }
  };

  window.SGC_ART = function (item) {
    if (item.image && item.crop) {
      // The inner svg clips the photo to the crop area.
      var c = item.crop.split(" ").map(Number), size = 'width="' + c[2] + '" height="' + c[3] + '"';
      return '<svg class="photo" viewBox="0 0 ' + c[2] + " " + c[3] + '" aria-hidden="true" focusable="false"><svg ' + size + ' viewBox="' + c.join(" ") + '"><image href="' + esc(item.image) + '" data-art="' + esc(item.id) + '" width="960" height="720"/></svg></svg>';
    }
    if (item.image) return '<img class="photo" src="' + esc(item.image) + '" data-art="' + esc(item.id) + '" alt="" loading="lazy" referrerpolicy="no-referrer">';
    return drawing(item);
  };
  function drawing(item) {
    var fn = draw[item.art] || draw.book;
    return '<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">' + fn(item.color || "#17378a", item.label, item) + "</svg>";
  }
  // If a photo cannot load, show the drawing instead.
  document.addEventListener("error", function (e) {
    var id = e.target.getAttribute && e.target.getAttribute("data-art"); if (!id) return;
    var item = window.SGC_PRODUCTS.filter(function (p) { return p.id === id; })[0];
    (e.target.closest("svg.photo") || e.target).outerHTML = drawing(item);
  }, true);
})();
