/* Verdane Estates - small illustrations used as listing thumbnails.
   Each home type has a drawing; the seed (the listing id) changes the sky,
   the sun position and a few details so cards do not all look the same.
   Colors come from CSS classes (.s-main, .s-dark ...) defined in styles.css,
   so the drawings follow the light and dark themes automatically. */

(function () {
  'use strict';

  function rect(x, y, w, h, cls) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" class="' + cls + '"/>';
  }

  function circle(cx, cy, r, cls) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" class="' + cls + '"/>';
  }

  function tree(x, ground, r) {
    return rect(x - 3, ground - r, 6, r, 's-dark') + circle(x, ground - r * 1.3, r, 's-leaf');
  }

  // A grid of windows. Every few windows is left unlit so the walls feel lived in.
  function windows(x, y, cols, rows, w, h, gapX, gapY, seed) {
    var out = '';
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var cls = (r * 5 + c * 3 + seed) % 7 === 0 ? 's-dark' : 's-glow';
        out += rect(x + c * gapX, y + r * gapY, w, h, cls);
      }
    }
    return out;
  }

  var GROUND_Y = 190;

  function house(seed) {
    var out = rect(0, GROUND_Y, 360, 50, 's-ground');
    out += rect(236, 84, 18, 40, 's-dark');
    out += '<polygon points="82,128 180,66 278,128" class="s-dark"/>';
    out += rect(98, 124, 164, 66, 's-main');
    out += rect(166, 148, 28, 42, 's-dark');
    out += rect(112, 140, 34, 28, 's-glow') + rect(214, 140, 34, 28, 's-glow');
    out += '<path d="M129 140v28M112 154h34M231 140v28M214 154h34" class="s-line" fill="none"/>';
    if (seed % 2 === 1) {
      out += rect(262, 152, 56, 38, 's-dark') + rect(270, 164, 40, 26, 's-main');
      out += tree(342, GROUND_Y, 13);
    } else {
      out += tree(318, GROUND_Y, 17);
    }
    out += tree(48, GROUND_Y, 22);
    return out;
  }

  function condo(seed) {
    var top = 28 + (seed % 3) * 12;
    var rows = Math.floor((GROUND_Y - top - 40) / 20);
    var out = rect(0, GROUND_Y, 360, 50, 's-ground');
    out += rect(172, top - 14, 3, 14, 's-dark');
    out += rect(128, top, 92, GROUND_Y - top, 's-main');
    out += windows(140, top + 12, 3, rows, 14, 12, 28, 20, seed);
    out += rect(222, 104, 62, 86, 's-dark');
    out += windows(232, 114, 2, 3, 14, 12, 26, 22, seed + 2);
    out += rect(72, 168, 216, 22, 's-dark');
    out += rect(164, 172, 32, 18, 's-glow');
    out += tree(40, GROUND_Y, 20) + tree(326, GROUND_Y, 15);
    return out;
  }

  function apartment(seed) {
    var out = rect(0, GROUND_Y, 360, 50, 's-ground');
    out += rect(52, 76, 256, 10, 's-dark');
    out += rect(60, 86, 240, 104, 's-main');
    out += windows(82, 100, 5, 2, 28, 24, 46, 34, seed);
    out += rect(166, 160, 28, 30, 's-dark');
    out += tree(30, GROUND_Y, 18) + tree(334, GROUND_Y, 16);
    return out;
  }

  var SCENES = { house: house, condo: condo, apartment: apartment };

  function thumb(type, seed) {
    var tint = [0, 10, 18, 6][seed % 4];
    var sunX = 250 + (seed * 37) % 80;
    var sunY = 52 + (seed * 13) % 24;
    var sky = '<rect width="360" height="240" style="fill:color-mix(in srgb, var(--sky) ' + (100 - tint) + '%, var(--sun) ' + tint + '%)"/>';
    var sun = '<circle cx="' + sunX + '" cy="' + sunY + '" r="30" class="s-sun" opacity=".9"/>';
    var scene = (SCENES[type] || house)(seed);
    return '<svg viewBox="0 0 360 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' + sky + sun + scene + '</svg>';
  }

  window.VerdaneArt = { thumb: thumb };
})();
