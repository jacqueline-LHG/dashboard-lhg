/* deco.js — adornos navideños dibujados en SVG (sin imágenes externas) */
var DECO = (function () {
  var uid = 0;
  function id(p) { uid++; return p + uid; }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  var PAL = {
    rojo:  ["#FF6B6B", "#D7263D", "#7A0E1C"],
    oro:   ["#FFF1B8", "#E9B949", "#8A5A12"],
    verde: ["#8EE3A6", "#2E9E5B", "#0F4D2B"],
    bordo: ["#E46A86", "#9B1D3F", "#4E0A1E"],
    azul:  ["#9BD3FF", "#2E7FD1", "#123E6E"],
    plata: ["#FFFFFF", "#C9D1DB", "#6B7682"]
  };

  // Esfera navideña con tapa dorada. estilo: liso | rayas | puntos | copo
  function esfera(color, estilo) {
    var c = PAL[color] || PAL.rojo, g = id("g"), s = id("s"), cl = id("c");
    var deco = "";
    if (estilo === "rayas") {
      deco = '<g clip-path="url(#' + cl + ')" opacity=".9">' +
        '<rect x="0" y="40" width="100" height="9" fill="#FFF6E0"/>' +
        '<rect x="0" y="60" width="100" height="5" fill="#E9B949"/>' +
        '<rect x="0" y="75" width="100" height="9" fill="#FFF6E0"/></g>';
    } else if (estilo === "puntos") {
      var p = "";
      for (var i = 0; i < 14; i++) p += '<circle cx="' + rnd(15, 85).toFixed(0) + '" cy="' + rnd(28, 100).toFixed(0) + '" r="' + rnd(2, 4).toFixed(1) + '" fill="#FFF1B8"/>';
      deco = '<g clip-path="url(#' + cl + ')" opacity=".85">' + p + '</g>';
    } else if (estilo === "copo") {
      var l = "";
      for (var k = 0; k < 6; k++) {
        var a = k * 60;
        l += '<g transform="rotate(' + a + ' 50 64)"><line x1="50" y1="64" x2="50" y2="38" /><line x1="50" y1="46" x2="44" y2="41"/><line x1="50" y1="46" x2="56" y2="41"/></g>';
      }
      deco = '<g stroke="#FFF1B8" stroke-width="2.2" stroke-linecap="round" opacity=".9">' + l + '</g>';
    }
    return '<svg viewBox="0 0 100 112" class="orn"><defs>' +
      '<radialGradient id="' + g + '" cx="35%" cy="38%" r="70%"><stop offset="0" stop-color="' + c[0] + '"/><stop offset=".45" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></radialGradient>' +
      '<linearGradient id="' + s + '" x1="0" x2="1"><stop offset="0" stop-color="#8A5A12"/><stop offset=".5" stop-color="#FFE7A3"/><stop offset="1" stop-color="#8A5A12"/></linearGradient>' +
      '<clipPath id="' + cl + '"><circle cx="50" cy="64" r="44"/></clipPath></defs>' +
      '<circle cx="50" cy="64" r="44" fill="url(#' + g + ')"/>' + deco +
      '<ellipse cx="36" cy="44" rx="12" ry="7" fill="#fff" opacity=".45" transform="rotate(-30 36 44)"/>' +
      '<rect x="40" y="12" width="20" height="10" rx="2" fill="url(#' + s + ')"/>' +
      '<circle cx="50" cy="9" r="5" fill="none" stroke="#C9A24A" stroke-width="2.5"/></svg>';
  }

  function estrella() {
    var g = id("st");
    return '<svg viewBox="0 0 100 100" class="orn"><defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#FFF1B8"/><stop offset=".5" stop-color="#E9B949"/><stop offset="1" stop-color="#9A6A16"/></linearGradient></defs>' +
      '<polygon points="50,6 61,38 95,38 67,58 78,92 50,71 22,92 33,58 5,38 39,38" fill="url(#' + g + ')" stroke="#FFF1B8" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  }

  function monito(color) { // moño chico para el hilo
    var c = color || "#C8102E";
    return '<svg viewBox="0 0 60 40" class="monito"><path d="M30 18 C18 2 4 4 6 16 C8 28 22 24 30 20 Z M30 18 C42 2 56 4 54 16 C52 28 38 24 30 20 Z" fill="' + c + '"/>' +
      '<path d="M28 20 L20 38 L26 35 L29 40 L31 21 Z M32 20 L40 38 L34 35 L31 40 L29 21 Z" fill="' + c + '" opacity=".9"/><circle cx="30" cy="19" r="4" fill="#8E0F14"/></svg>';
  }

  // Elemento colgante: hilo + (moño) + adorno, con balanceo
  function colgante(x, largo, tam, contenido, conMono, top) {
    var d = document.createElement("div");
    d.className = "hang";
    d.style.left = x;
    d.style.top = (top || 0) + "px";
    d.style.animationDuration = rnd(3.5, 6).toFixed(1) + "s";
    d.style.animationDelay = (-rnd(0, 5)).toFixed(1) + "s";
    d.innerHTML = '<div class="hilo" style="height:' + largo + 'vh"></div>' +
      (conMono ? '<div class="mono-wrap" style="top:' + (largo * 0.35) + 'vh">' + monito() + '</div>' : '') +
      '<div class="cuerpo" style="width:' + tam + 'vh;height:' + tam + 'vh">' + contenido + '</div>';
    return d;
  }

  // Guirnalda de pino procedural en un <svg> de ancho W y alto H
  function guirnalda(W, H, opts) {
    opts = opts || {};
    var verdes = ["#0F3D22", "#164F2D", "#1E6338", "#277A45", "#2F8E50", "#3AA35E"];
    var out = [], luces = [];
    var y0 = H * 0.32, sag = H * (opts.sag || 0.18);
    function yAt(x) { return y0 + Math.sin(x / W * Math.PI) * sag * 0.25 + Math.sin(x / W * Math.PI * 6) * sag * 0.35; }
    var n = Math.round(W * 2.4);
    for (var i = 0; i < n; i++) {
      var x = Math.random() * W, y = yAt(x) + rnd(-H * 0.18, H * 0.2);
      var ang = rnd(0, Math.PI * 2), len = rnd(H * 0.06, H * 0.16);
      var depth = Math.random();
      var col = verdes[Math.min(verdes.length - 1, Math.floor(depth * verdes.length))];
      out.push({ d: depth, s: '<line x1="' + x.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + (x + Math.cos(ang) * len).toFixed(1) + '" y2="' + (y + Math.sin(ang) * len).toFixed(1) + '" stroke="' + col + '" stroke-width="' + rnd(1.6, 3).toFixed(1) + '" stroke-linecap="round"/>' });
    }
    out.sort(function (a, b) { return a.d - b.d; });
    var nl = Math.round(W / 45);
    for (var j = 0; j < nl; j++) {
      var lx = rnd(0, W), ly = yAt(lx) + rnd(-H * 0.12, H * 0.15);
      luces.push('<circle class="luz" cx="' + lx.toFixed(0) + '" cy="' + ly.toFixed(0) + '" r="' + rnd(2.5, 4.5).toFixed(1) + '" style="animation-delay:-' + rnd(0, 3).toFixed(1) + 's"/>');
    }
    var bayas = "";
    for (var b = 0; b < W / 120; b++) {
      var bx = rnd(0, W), by = yAt(bx) + rnd(-H * 0.05, H * 0.12);
      bayas += '<circle cx="' + bx.toFixed(0) + '" cy="' + by.toFixed(0) + '" r="5" fill="#C8102E"/><circle cx="' + (bx + 8).toFixed(0) + '" cy="' + (by + 3).toFixed(0) + '" r="4.5" fill="#A50D25"/>';
    }
    return '<svg class="guirnalda" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">' +
      '<defs><filter id="glow"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>' +
      out.map(function (o) { return o.s; }).join("") + bayas + '<g filter="url(#glow)">' + luces.join("") + '</g></svg>';
  }

  // Árbol de pino procedural con esferas
  function arbol(W, H) {
    var verdes = ["#0C3A20", "#134A29", "#1A5C33", "#22703E", "#2B8549", "#379C58"];
    var top = H * 0.08, base = H * 0.9, out = [];
    var n = Math.round(W * H / 40);
    for (var i = 0; i < n; i++) {
      var y = rnd(top, base), t = (y - top) / (base - top);
      var half = W * 0.47 * (0.12 + 0.88 * t) * (0.85 + 0.15 * Math.sin(t * 28));
      var x = W / 2 + rnd(-half, half);
      var side = x < W / 2 ? -1 : 1;
      var ang = Math.PI / 2 + side * rnd(-0.2, 1.3) * -1;
      ang = side < 0 ? rnd(Math.PI * 0.55, Math.PI * 0.95) : rnd(Math.PI * 0.05, Math.PI * 0.45);
      var len = rnd(10, 26), depth = Math.random();
      var col = verdes[Math.min(5, Math.floor(depth * 6))];
      out.push({ d: depth, s: '<line x1="' + x.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + (x + Math.cos(ang) * len).toFixed(1) + '" y2="' + (y + Math.sin(ang) * len).toFixed(1) + '" stroke="' + col + '" stroke-width="' + rnd(1.5, 2.6).toFixed(1) + '" stroke-linecap="round"/>' });
    }
    out.sort(function (a, b) { return a.d - b.d; });
    var esf = "", cols = ["#D7263D", "#E9B949", "#2E9E5B", "#E9B949", "#D7263D"];
    for (var k = 0; k < 26; k++) {
      var yy = rnd(top + H * 0.12, base - 10), tt = (yy - top) / (base - top);
      var hh = W * 0.4 * (0.12 + 0.88 * tt), xx = W / 2 + rnd(-hh, hh), r = rnd(7, 12), c = pick(cols);
      esf += '<circle cx="' + xx.toFixed(0) + '" cy="' + yy.toFixed(0) + '" r="' + r.toFixed(1) + '" fill="' + c + '"/><circle cx="' + (xx - r * .35).toFixed(1) + '" cy="' + (yy - r * .35).toFixed(1) + '" r="' + (r * .3).toFixed(1) + '" fill="#fff" opacity=".5"/>' +
        '<path d="M' + (xx - 7).toFixed(0) + ' ' + (yy - r - 4).toFixed(0) + ' q7 6 14 0 q-7 6 -14 0z" fill="#C8102E"/>';
    }
    var luces = "";
    for (var m = 0; m < 40; m++) {
      var ly = rnd(top + 20, base), lt = (ly - top) / (base - top), lh = W * 0.42 * (0.12 + 0.88 * lt);
      luces += '<circle class="luz" cx="' + (W / 2 + rnd(-lh, lh)).toFixed(0) + '" cy="' + ly.toFixed(0) + '" r="3" style="animation-delay:-' + rnd(0, 3).toFixed(1) + 's"/>';
    }
    var tronco = '<rect x="' + (W / 2 - 14) + '" y="' + (base - 6) + '" width="28" height="' + (H - base + 6) + '" fill="#5B3A1E"/>';
    var g = id("ts");
    var star = '<g transform="translate(' + (W / 2 - 32) + ',' + (top - 40) + ') scale(.64)"><defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1B8"/><stop offset=".5" stop-color="#E9B949"/><stop offset="1" stop-color="#9A6A16"/></linearGradient></defs><polygon points="50,6 61,38 95,38 67,58 78,92 50,71 22,92 33,58 5,38 39,38" fill="url(#' + g + ')" filter="url(#glow2)"/></g>';
    return '<svg class="arbol" viewBox="0 0 ' + W + ' ' + H + '"><defs><filter id="glow2"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>' +
      tronco + out.map(function (o) { return o.s; }).join("") + esf + '<g filter="url(#glow2)">' + luces + '</g>' + star + '</svg>';
  }

  // Nieve en canvas
  function nieve(canvas, color, cant) {
    var cx = canvas.getContext("2d"), f = [];
    function rs() { canvas.width = innerWidth; canvas.height = innerHeight; }
    addEventListener("resize", rs); rs();
    for (var i = 0; i < (cant || 120); i++) f.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: 1 + Math.random() * 2.8, v: .3 + Math.random() * 1, d: Math.random() * 6 });
    (function loop() {
      cx.clearRect(0, 0, canvas.width, canvas.height);
      cx.fillStyle = color;
      for (var i = 0; i < f.length; i++) {
        var p = f[i]; p.y += p.v; p.d += .01; p.x += Math.sin(p.d) * .4;
        if (p.y > canvas.height) { p.y = -5; p.x = Math.random() * canvas.width; }
        cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill();
      }
      requestAnimationFrame(loop);
    })();
  }

  return { esfera: esfera, estrella: estrella, colgante: colgante, guirnalda: guirnalda, arbol: arbol, nieve: nieve, rnd: rnd };
})();
