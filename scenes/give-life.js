// Original drawing; no cover art, logos, characters or lyrics.
{
  // all lengths are in units of u. Two worlds share one drawing: dry (a = 0) and alive (a = 1). Colour is let in from the bandstand outwards.
  let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const poly = (g, c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach((p) => g.lineTo(p[0], p[1])); g.closePath(); g.fill(); };
  const ell = (g, c, x, y, rx, ry, ro) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, ro || 0, 0, 7); g.fill(); };
  const line = (g, c, lw, f) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); f(g); g.stroke(); };
  const lin = (g, x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach((v, i) => q.addColorStop(i / (st.length - 1), v)); return q; };

  // ---- instruments, feet at 0,0, light from the right ----
  const guitar = (g, C) => {
    const wd = C("#8f836d", "#c66130"), dk = C("#6d6656", "#6c2c24"), hi = C("#b8af98", "#f7bc50");
    line(g, C("#6e7268", "#353e47"), .8, () => { g.moveTo(-4, 0); g.lineTo(0, -9); g.lineTo(4.5, 0); });
    g.save(); g.translate(0, -2); g.rotate(.09);
    g.fillStyle = C("#5f5a4c", "#3e2420"); g.fillRect(-.9, -25, 1.8, 15); poly(g, C("#5f5a4c", "#3e2420"), [[-1.5, -24.5], [-1.8, -29], [1.6, -29.6], [1.4, -24.5]]);
    const body = (o, sc) => { g.beginPath(); g.moveTo(0, -13 * sc + o); g.bezierCurveTo(5 * sc, -14 * sc, 5.4 * sc, -9 * sc, 3.6 * sc, -7.4 * sc); g.bezierCurveTo(8 * sc, -4 * sc, 6 * sc, 1.4 * sc, 0, 1.2 * sc); g.bezierCurveTo(-6 * sc, 1.4 * sc, -8 * sc, -4 * sc, -3.6 * sc, -7.4 * sc); g.bezierCurveTo(-5.4 * sc, -9 * sc, -5 * sc, -14 * sc, 0, -13 * sc + o); g.fill(); };
    g.fillStyle = dk; body(0, 1); g.save(); g.translate(.5, -.8); g.fillStyle = wd; body(0, .84); g.translate(.5, -1); g.fillStyle = hi; g.globalAlpha = .75; body(0, .5); g.restore();
    g.fillStyle = C("#5f5a4c", "#3e2420"); g.fillRect(-.7, -14, 1.4, 6); g.fillStyle = C("#c9c5b4", "#ffedb8"); g.fillRect(-1.9, -6.6, 3.8, .9); g.fillRect(-1.9, -4, 3.8, .7);
    line(g, C("#c9c5b4", "#ffedb8"), .25, () => { g.moveTo(-.3, -28); g.lineTo(-.3, -3.6); g.moveTo(.4, -28); g.lineTo(.4, -3.6); }); g.restore();
  };
  const horn = (g, C) => {   // a euphonium standing on its stool
    const b = C("#a39a78", "#e3aa28"), d = C("#7b745c", "#956324"), h = C("#c8c1a2", "#ffe791");
    g.fillStyle = C("#6f6a5a", "#603a2b"); g.fillRect(-5, -7, 10, 1.6); line(g, C("#6f6a5a", "#603a2b"), 1, () => { g.moveTo(-4, -6); g.lineTo(-5, 0); g.moveTo(4, -6); g.lineTo(5, 0); g.moveTo(-4.4, -3); g.lineTo(4.4, -3); });
    line(g, d, 3, () => { g.ellipse(0, -13.4, 4, 5, 0, 0, 7); }); line(g, b, 2, () => { g.ellipse(.2, -13.6, 4, 5, 0, 0, 7); }); line(g, h, .6, () => { g.ellipse(.7, -13.9, 4, 5, 0, -1.2, 1.1); });
    line(g, d, 1, () => { g.moveTo(-1.5, -10); g.lineTo(-1.5, -17); g.moveTo(.2, -10); g.lineTo(.2, -17.4); g.moveTo(1.9, -10); g.lineTo(1.9, -17); }); g.fillStyle = h; [-1.5, .2, 1.9].forEach((x) => g.fillRect(x - .6, -18.4, 1.2, 1));
    g.fillStyle = lin(g, -7, 0, 7, 0, [d, b, h, b]); g.beginPath(); g.moveTo(2.8, -14); g.quadraticCurveTo(2.6, -22, -2.5, -26); g.lineTo(9.5, -26); g.quadraticCurveTo(5.4, -22, 5.2, -14); g.fill(); ell(g, d, 3.5, -26, 6, 1.5); ell(g, C("#5d5846", "#5e381a"), 3.5, -25.9, 4.8, .95);
    line(g, b, .9, () => { g.moveTo(-3, -17); g.quadraticCurveTo(-6, -20, -6.6, -17.6); });
  };
  const bass = (g, C) => {
    const wd = C("#85765f", "#a04928"), dk = C("#5f5648", "#4f211f"), hi = C("#afa288", "#f69543");
    line(g, C("#5a5c54", "#2d353f"), .9, () => { g.moveTo(-6, 0); g.lineTo(0, -8); g.lineTo(6, 0); g.moveTo(0, -3); g.lineTo(0, 0); });
    g.save(); g.translate(0, -2.4); g.rotate(-.05);
    const body = () => { g.beginPath(); g.moveTo(0, -23.5); g.bezierCurveTo(3.4, -22.6, 6.4, -21, 6, -17.4); g.bezierCurveTo(5.8, -14.8, 3.8, -14.6, 4.6, -12); g.bezierCurveTo(8.6, -10, 10, -1, 0, 0); g.bezierCurveTo(-10, -1, -8.6, -10, -4.6, -12); g.bezierCurveTo(-3.8, -14.6, -5.8, -14.8, -6, -17.4); g.bezierCurveTo(-6.4, -21, -3.4, -22.6, 0, -23.5); g.fill(); };
    g.fillStyle = dk; body(); g.save(); g.translate(.5, -1); g.scale(.87, .9); g.fillStyle = lin(g, -7, 0, 8, -6, [dk, wd, hi]); body(); g.restore();
    g.fillStyle = C("#454338", "#1f171a"); g.beginPath(); g.moveTo(-1.1, -37); g.lineTo(1.1, -37); g.lineTo(1.5, -12); g.lineTo(-1.5, -12); g.fill(); ell(g, C("#5f5648", "#4f211f"), .3, -38.4, 1.7, 1.9); line(g, C("#5f5648", "#4f211f"), .7, () => { g.moveTo(-2.4, -36.6); g.lineTo(2.6, -37.4); });
    line(g, C("#454338", "#2d1316"), .6, () => { g.moveTo(-3.4, -11.6); g.quadraticCurveTo(-2.2, -9.4, -3.4, -7); g.moveTo(3.6, -11.6); g.quadraticCurveTo(2.4, -9.4, 3.6, -7); }); g.fillStyle = C("#cfc8b2", "#ffd88e"); g.fillRect(-2, -8.6, 4, .9);
    line(g, C("#cfc8b2", "#ffe0a3"), .25, () => { for (const x of [-.6, 0, .6]) { g.moveTo(x * .8, -36); g.lineTo(x * 1.6, -3.4); } }); g.restore();
  };
  const drums = (g, C) => {
    const sh = C("#848878", "#d5402e"), sd = C("#666a5d", "#8b292e"), hi = C("#a9ab9a", "#f87c56"), hd = C("#cbc8b8", "#fff0c5"), mt = C("#a5a592", "#f9cd5c"), st = C("#6f7369", "#596169");
    line(g, st, .8, () => { g.moveTo(-17, 0); g.lineTo(-17, -31); g.moveTo(-20, 0); g.lineTo(-17, -6); g.lineTo(-14, 0); g.moveTo(18, 0); g.lineTo(17, -32); g.moveTo(14.5, 0); g.lineTo(17.6, -7); g.lineTo(21, 0); g.moveTo(-10, 0); g.lineTo(-10.5, -9); g.moveTo(10, 0); g.lineTo(9.6, -5); g.moveTo(17, 0); g.lineTo(16.5, -5); g.moveTo(0, -17); g.lineTo(0, -21); });
    const tub = (x, y, w, h) => { g.fillStyle = lin(g, x - w, 0, x + w, 0, [sd, sh, hi, sh]); g.fillRect(x - w, y, w * 2, h); ell(g, sd, x, y + h, w, w * .2); ell(g, sh, x, y + h - .5, w, w * .2); ell(g, mt, x, y, w + .3, w * .27); ell(g, hd, x, y - .1, w - .5, w * .2); };
    tub(13.4, -14, 5, 9.5); tub(-11, -14.5, 5, 4.2); tub(-5.4, -24.6, 4.6, 5.6); tub(5.4, -24.6, 4.6, 5.6);
    ell(g, sd, -.6, -9, 9.6, 9.3); ell(g, mt, 0, -9, 9.2, 9.1); ell(g, sh, 0, -9, 8.6, 8.5); ell(g, hd, 0, -9, 7.6, 7.5); g.fillStyle = lin(g, -6, -4, 6, -14, [C("#aaa899", "#e5bf89"), C("#cbc8b8", "#fff0c5"), C("#dcd9cb", "#fff6e8")]); g.beginPath(); g.ellipse(0, -9, 7, 6.9, 0, 0, 7); g.fill(); line(g, C("#aaa899", "#ecbf78"), .5, () => g.arc(0, -9, 4.6, 0, 7));
  };

  // ---- the bandstand: base at 0,0, floor -11..-19, eaves near -60, tip -93 ----
  const stand = (g, k, a) => {
    const C = (x, y) => (a ? y : x), r = k.rng(12), I = C("#a7aca0", "#ffecc0"), Id = C("#7d8479", "#d4b07e"), Ih = C("#c4c8bc", "#fff6e8");
    // stone base, three faces, the right one in the sun
    poly(g, C("#7f8376", "#9f887c"), [[-61, -13.3], [-25, -11], [-26, 1], [-63, -2.4]]); poly(g, C("#969a8a", "#d2b48c"), [[-25, -11], [25, -11], [26, 1], [-26, 1]]); poly(g, C("#a4a897", "#f6d598"), [[25, -11], [61, -13.3], [63, -2.4], [26, 1]]);
    g.fillStyle = C("#5f6458", "#715c57"); for (let i = 0; i < 3; i++) for (let x = -58; x < 60; x += 8.4) { const y = -9.6 + i * 3.6 - Math.max(0, Math.abs(x) - 25) * .068, z = x + (i % 2) * 4.2; g.globalAlpha = .28; if (Math.abs(z) < 60) { g.fillRect(z, y, .5, 3.4); g.fillRect(z, y + 3.4, 8, .4); } if (r() < .3) { g.globalAlpha = .13; g.fillRect(z + .5, y, 7.6, 3.4); } } g.globalAlpha = 1;
    // floor of boards, back rail, back columns
    poly(g, C("#a9a694", "#e0af6b"), [[-61, -13.3], [-25, -11], [25, -11], [61, -13.3], [61, -16.7], [25, -19], [-25, -19], [-61, -16.7]]); g.fillStyle = C("#7d7c6c", "#996a47"); g.globalAlpha = .45; for (let y = -18; y < -11.5; y += 1.3) g.fillRect(-52 - (y > -16 ? 6 : 0), y, 104 + (y > -16 ? 12 : 0), .35); g.globalAlpha = 1;
    poly(g, C("#c9c9ba", "#ffe7ac"), [[-62, -14], [-25, -11.6], [25, -11.6], [62, -14], [62, -12.6], [25, -10], [-25, -10], [-62, -12.6]]);
    line(g, C("#969c90", "#e7c591"), .7, () => { g.moveTo(-61, -28); g.lineTo(-25, -30); g.lineTo(25, -30); g.lineTo(61, -28); g.moveTo(-61, -19); g.lineTo(-25, -21); g.lineTo(25, -21); g.lineTo(61, -19); }); line(g, C("#969c90", "#e7c591"), .45, () => { for (let x = -58; x < 60; x += 4) { const d = Math.max(0, Math.abs(x) - 25) * .055; g.moveTo(x, -30 + d); g.quadraticCurveTo(x + 3, -25 + d, x, -21 + d); g.moveTo(x + 4, -30 + d); g.quadraticCurveTo(x + 1, -25 + d, x + 4, -21 + d); } });
    g.fillStyle = Id; g.fillRect(-23, -58, 1.6, 39); g.fillRect(21.4, -58, 1.6, 39);
    // ceiling seen from a little below
    poly(g, C("#5d6359", "#6d3c3c"), [[-68, -62.5], [68, -62.5], [62, -58.6], [25, -56.4], [-25, -56.4], [-62, -58.6]]); line(g, C("#717769", "#a55f4c"), .6, () => { for (let x = -60; x <= 60; x += 7.5) { g.moveTo(x * 1.08, -62); g.lineTo(x * .92, -57); } });
    // contact shadows, then the band
    [[-47, 6], [-33.5, 6], [0, 22], [42, 8]].forEach((v) => { g.globalAlpha = a ? .38 : .28; ell(g, C("#4d5046", "#60342e"), v[0] - 2, -14.2, v[1], 1.3); }); g.globalAlpha = 1;
    [[guitar, -48, -14.6, 1.02], [horn, -34, -14.2, .98], [drums, 0, -13.2, 1.06], [bass, 42, -14, 1.03]].forEach((v) => { g.save(); g.translate(v[1], v[2]); g.scale(v[3], v[3]); v[0](g, C); g.restore(); });
    // front columns with leaf brackets
    [-61, -25, 25, 61].forEach((x) => { const y = Math.abs(x) > 30 ? -13.6 : -11.2; g.fillStyle = Id; g.fillRect(x - 1.3, -62, 2.6, y + 62); g.fillStyle = I; g.fillRect(x - .7, -62, 2, y + 62); g.fillStyle = Ih; g.fillRect(x + .5, -62, .7, y + 62); g.fillStyle = Id; g.fillRect(x - 2.4, y - 2.6, 4.8, 2.6); g.fillStyle = I; g.fillRect(x - 1.8, y - 5, 3.6, 2.6); g.fillRect(x - 2, -52, 4, 1.4); g.fillStyle = C("#8b8f7d", "#e6ac2f"); g.fillRect(x - 1.7, -50.4, 3.4, .8);
      [-1, 1].forEach((d) => { line(g, I, .9, () => { g.moveTo(x + d, -50); g.quadraticCurveTo(x + d * 2, -58, x + d * 11, -60.6); g.moveTo(x + d * 2, -56); g.arc(x + d * 4, -58, 1.7, 0, 6.3); }); }); });
    // iron lace under the eaves
    line(g, I, .7, () => { for (let x = -66; x < 66; x += 5.5) { g.moveTo(x, -62); g.arc(x + 2.75, -62, 2.75, 3.14, 0, true); } });
    // roof: ogee, three faces with seams
    const C1 = [C("#747b70", "#a13132"), C("#8d948a", "#db442e"), C("#9ea598", "#f5663e")], X = [-71, -29, 29, 71], T = [-9, -4, 4, 9];
    const rib = (x, t, d) => (d ? g.bezierCurveTo(t * 1.5, -78, x * .62, -70.5, x, -65) : g.bezierCurveTo(x * .62, -70.5, t * 1.5, -78, t, -84));
    for (let i = 0; i < 3; i++) { g.fillStyle = lin(g, 0, -84, 0, -65, [C1[i], C1[i], k.mix(a ? (i ? "#eda560" : "#a9453a") : "#b1b6a8", a ? "#bd4532" : "#8d948a", .45)]); g.beginPath(); g.moveTo(X[i], -65); rib(X[i], T[i]); g.lineTo(T[i + 1], -84); rib(X[i + 1], T[i + 1], 1); g.fill(); }
    g.globalAlpha = .4; line(g, C("#5c6359", "#6e242e"), .45, () => { for (let i = -6; i <= 6; i++) if (Math.abs(i) !== 9) { const x = i * 10.6, t = i * 1.35; g.moveTo(x, -65); rib(x, t); } }); g.globalAlpha = 1;
    line(g, C("#b9beb0", "#f8ca53"), 1, () => { [1, 2].forEach((i) => { g.moveTo(X[i], -65); rib(X[i], T[i]); }); }); line(g, C("#c5c9bb", "#fdd678"), .8, () => { g.moveTo(71, -65); rib(71, 9); });
    if (!a) for (let i = 0; i < 40; i++) { const x = (r() - .5) * 110, y = -66 - r() * r() * 13; if (Math.abs(x) < 66 + (y + 65) * 4.4) { g.globalAlpha = .25; ell(g, r() < .5 ? "#a08a72" : "#6e6353", x, y, 1 + r() * 2.2, .4 + r() * .8, .3); } } g.globalAlpha = 1;
    g.fillStyle = lin(g, -72, 0, 72, 0, [C("#8b9186", "#d39c45"), C("#b4b8aa", "#f9cf5c"), C("#c6cabd", "#ffe78f")]); g.fillRect(-72, -65.6, 144, 3.4); g.fillStyle = C("#7d8479", "#b13f33"); for (let x = -69; x < 70; x += 4) g.fillRect(x, -64.6, 1.5, 1.5);
    g.fillStyle = Id; g.fillRect(-9, -86, 18, 2.4); g.fillStyle = I; g.fillRect(-7, -86, 16, 1.2); poly(g, C1[1], [[-6, -86], [6, -86], [2, -90], [-2, -90]]); poly(g, C1[2], [[1.6, -86], [6, -86], [2, -90], [.8, -90]]); line(g, C("#b4b8aa", "#f9cf5c"), .9, () => { g.moveTo(0, -90); g.lineTo(0, -96); }); ell(g, C("#b4b8aa", "#f9cf5c"), 0, -92, 1.5, 1.5); ell(g, C("#d0d3c6", "#fff1b8"), .5, -92.4, .6, .6);
    // steps
    for (let i = 0; i < 4; i++) { const w = 13 + i * 2.2, y = -11 + i * 3; g.fillStyle = C("#7d8174", "#ac8c73"); g.fillRect(-w, y, w * 2, 3.1); g.fillStyle = C("#c4c4b4", "#ffe7ae"); g.fillRect(-w, y, w * 2, 1.2); } g.globalAlpha = a ? .3 : .16; poly(g, C("#5d6156", "#724c54"), [[-20, 1], [-12, -11], [-7, -11], [-11, 1]]); g.globalAlpha = 1;
    // ivy that took over the left side, and weeds along the base
    const leaf = (x, y, z) => { const n = r(); ell(g, n < .3 ? C("#6f7560", "#336b3e") : n < .75 ? C("#868c72", "#66964d") : C("#a3a78c", "#b5c55d"), x, y, z * (.8 + r() * .8), z * (.5 + r() * .5), r() * 3); };
    for (let i = 0; i < 95; i++) { const f = r(); leaf(-61 + Math.sin(f * 14) * 1.6 + (r() - .5) * 3.5, -8 - f * 55, 1.1); } for (let i = 0; i < 75; i++) { const f = r(); leaf(-71 + f * 42, -64 - Math.pow(f, 1.2) * 10 * r() + (r() - .3) * 5 * (1 - f), 1.2); } for (let i = 0; i < 40; i++) leaf(61 + (r() - .5) * 3, -10 - r() * r() * 26, 1);
    if (a) for (let i = 0; i < 16; i++) { const f = r(); const x = i % 2 ? -61 + Math.sin(f * 14) * 2 : -68 + f * 30, y = i % 2 ? -10 - f * 50 : -64 - f * 6 * r(); ell(g, "#fff6e8", x, y, 1, 1); ell(g, "#f6c743", x, y, .4, .4); }
    for (let i = 0; i < 190; i++) { const x = (r() - .5) * 132; if (Math.abs(x) < 21) continue; const y = 1.6 - Math.max(0, Math.abs(x) - 25) * .09, z = 2 + r() * r() * 9; line(g, [C("#73785f", "#346d3e"), C("#8c9075", "#67974c"), C("#aaab8b", "#c4cc62")][i % 3], .6, () => { g.moveTo(x, y); g.quadraticCurveTo(x, y - z * .6, x + (r() - .5) * 5, y - z); }); }
  };

  // a bare tree; leaf clusters are added over the branch ends
  const tree = (k, seed) => {
    const r = k.rng(seed), seg = [], end = []; const go = (x, y, an, l, w, n) => { const x2 = x + Math.cos(an) * l, y2 = y + Math.sin(an) * l; seg.push([x, y, x2, y2, w, (r() - .5) * l * .3]); if (n > 1 && n < 5) end.push([x2, y2]); if (n >= 5) return; const m = n < 1 ? 3 : 2; for (let i = 0; i < m; i++) go(x2, y2, an + (i - (m - 1) / 2) * (n < 1 ? .66 : .82) + (r() - .5) * .3 - Math.cos(an) * .1, l * (.68 + r() * .16), w * .62, n + 1); };
    go(0, 0, -1.57 + (r() - .5) * .12, 25, 5.4, 0);
    // thin the ends to a well spread canopy
    const cl = []; end.sort((p, q) => p[1] - q[1]).forEach((e) => { if (cl.every((c) => Math.hypot(c[0] - e[0], (c[1] - e[1]) * 1.2) > 12.5)) cl.push([e[0], e[1], .82 + r() * .4, r() * 6.3]); });
    return { seg, cl: cl.sort((p, q) => (p[0] - p[1] * 1.3) - (q[0] - q[1] * 1.3)) };
  };
  const trunk = (g, k, T, a) => { const r = k.rng(3); g.lineCap = "round"; g.fillStyle = a ? "#46332f" : "#6c7166"; g.beginPath(); g.moveTo(-5.5, 1.5); g.quadraticCurveTo(-2.6, -1, -2.4, -7); g.lineTo(2.4, -7); g.quadraticCurveTo(2.6, -1, 6, 1.5); g.fill(); [[a ? "#46332f" : "#6c7166", 0, 1], [a ? "#b98350" : "#a3a290", .22, .42]].forEach((v) => T.seg.forEach((s) => { if (v[1] && s[4] < 1) return; line(g, v[0], Math.max(.5, s[4] * v[2]), () => { const o = v[1] * s[4]; g.moveTo(s[0] + o, s[1]); g.quadraticCurveTo((s[0] + s[2]) / 2 + s[5] + o, (s[1] + s[3]) / 2, s[2] + o, s[3]); }); }));
    if (!a) T.cl.forEach((c) => { for (let i = 0; i < 9; i++) ell(g, ["#9a9778", "#b3ab8a", "#848669"][i % 3], c[0] + (r() - .5) * 20, c[1] + (r() - .5) * 15, 1.3, .7, r() * 3); }); };
  const PAL = [["#1d4a3c", "#356a40", "#6f8f42", "#d3c766"], ["#2c5c48", "#527c44", "#98a44c", "#ecd87c"], ["#8d5a6c", "#c08489", "#e6b3a4", "#fde6cb"]];
  PAL.slice().forEach((c) => PAL.push(c.map((h, i) => { const v = [1, 3, 5].map((j) => parseInt(h.slice(j, j + 2), 16)), f = [214, 196, 150]; return "rgb(" + v.map((e, j) => Math.round(e + (f[j] - e) * (.3 - i * .05))) + ")"; })));
  const puff = (g, k, c, sh) => { const r = k.rng(17 + sh); const n = (m, col, dx, dy, R, z) => { g.fillStyle = col; for (let i = 0; i < m; i++) { const an = r() * 6.3, d = Math.sqrt(r()) * R, x = dx + Math.cos(an) * d, y = dy + Math.sin(an) * d * .76; g.beginPath(); g.ellipse(x, y, z * (.8 + r() * .7), z * (.5 + r() * .4), r() * 3, 0, 7); g.fill(); } };
    g.fillStyle = c[sh ? 0 : 1]; g.beginPath(); g.ellipse(0, 0, 11, 8.6, 0, 0, 7); g.fill(); n(80, c[0], -1, 1, 13, 1.7); n(70, c[1], .6, -.4, 12, 1.7); n(sh ? 34 : 64, c[2], 2.2, -2.4, 9.6, 1.5); n(sh ? 8 : 34, c[3], 4, -4.2, 7, 1.1); };

  const world = (g, k, s, a) => {
    const { w, h, hy, fy, cx, sx, sy } = s, C = (x, y) => (a ? y : x), r = k.rng(9);
    k.sky(g, w, hy + 2, a ? [[0, "#2f6480"], [.42, "#5b909f"], [.68, "#a5bcb0"], [.86, "#e6d3a6"], [1, "#fbd99c"]] : [[0, "#8fa19b"], [.45, "#b0beb2"], [.75, "#d6d8c6"], [1, "#efe6cf"]]);
    if (a) { k.glow(g, sx, sy, 150, "#ffcf83", .66, false); k.glow(g, sx, sy, 44, "#ffe7a6", .85, false); for (let i = 0; i < w / 30; i++) { g.globalAlpha = .22 + r() * .25; ell(g, i % 3 ? "#ffe6bf" : "#e9b99a", r() * w, hy - 22 - r() * 60, 18 + r() * 30, .5 + r() * .9); } g.globalAlpha = 1; ell(g, "#fff0c0", sx, sy, 8.6, 8.6); ell(g, "#fffaea", sx, sy, 7.2, 7.2); }
    else { k.glow(g, sx, sy, 110, "#fbf1d6", .75, false); g.globalAlpha = .7; ell(g, "#faf7ea", sx, sy, 6.5, 6.5); for (let i = 0; i < w / 5; i++) { const v = r(); g.globalAlpha = .1 + r() * .16; const x = r() * w, y = hy - 12 - v * 95, z = 20 + r() * 34; ell(g, r() < .6 ? "#f1ebd9" : "#94a69f", x, y, z, 1.6 + v * 5); ell(g, "#eeebdf", x + 8, y - 2, z * .6, 1.4 + v * 3); } }
    g.globalAlpha = 1;
    // hills, then the woods round the park
    [[15, .013, C("#c6cfc3", "#b9c3a6"), 1], [10, .021, C("#aebbab", "#8fa98f"), 4]].forEach((v) => { g.fillStyle = v[2]; g.beginPath(); g.moveTo(-2, hy + 4); for (let x = -2; x <= w + 4; x += 4) g.lineTo(x, hy - v[0] * (.62 + .38 * Math.sin(x * v[1] + v[3])) - Math.sin(x * v[1] * 2.7) * 1.8); g.lineTo(w + 4, hy + 4); g.fill(); });
    [[0, C("#a9b5a2", "#7f9a72"), C("#bac2ac", "#b9b878")], [3, C("#8f9c88", "#4b7253"), C("#a7b098", "#94a058")]].forEach((L, j) => { for (let x = -6; x < w + 8; x += 4 + r() * 5) { const z = 3.4 + r() * 4.4 + (r() < .12 ? 3 : 0), y = hy + L[0] - z * .5; ell(g, L[1], x, y, z * 1.05, z); g.fillStyle = L[1]; g.fillRect(x - z, y, z * 2, hy + 6 - y); for (let i = 0; i < 5; i++) ell(g, L[2], x + (r() - .1) * z * .8, y - r() * z * .8, 1.1 + r(), .7 + r() * .5); } });
    if (a) { g.fillStyle = lin(g, 0, hy - 14, 0, hy + 7, ["rgba(255,222,160,0)", "rgba(255,222,160,.55)"]); g.fillRect(0, hy - 14, w, 21); } else { g.fillStyle = lin(g, 0, hy - 16, 0, hy + 8, ["rgba(236,230,212,0)", "rgba(236,230,212,.85)"]); g.fillRect(0, hy - 16, w, 24); }
    // lawn in soft folds, lit from behind
    g.fillStyle = a ? lin(g, 0, hy + 4, 0, h, ["#dcc978", "#a5ae57", "#658a47", "#2f5a3e"]) : lin(g, 0, hy + 4, 0, h, ["#d6d3bb", "#bcbfa2", "#9ba487", "#6c7763"]); g.beginPath(); g.moveTo(-2, h + 2); for (let x = -2; x <= w + 6; x += 6) g.lineTo(x, hy + 4 + Math.sin(x * .021) * 1.6); g.lineTo(w + 6, h + 2); g.fill();
    if (a) { g.save(); g.beginPath(); g.rect(0, hy + 6, w, 60); g.clip(); g.translate(sx, hy + 9); g.scale(1, .22); g.globalAlpha = 1; k.glow(g, 0, 0, 210, "#ffe3a3", .8, false); g.restore(); } else { g.save(); g.beginPath(); g.rect(0, hy + 5, w, 60); g.clip(); g.translate(sx, hy + 8); g.scale(1, .2); k.glow(g, 0, 0, 170, "#fff4da", .5, false); g.restore(); }
    for (let i = 0; i < 5; i++) { const y = hy + 10 + i * 5.5; g.globalAlpha = .13; g.fillStyle = i % 2 ? C("#e4e0ca", "#e6d27c") : C("#7b8570", "#2c5a45"); g.beginPath(); g.moveTo(-2, y); for (let x = -2; x <= w + 6; x += 8) g.lineTo(x, y + Math.sin(x * (.012 + i * .003) + i * 2.3) * 3); for (let x = w + 6; x >= -8; x -= 8) g.lineTo(x, y + 2.4 + Math.sin(x * .017 + i) * 3); g.fill(); }
    // long tree shadows come towards us and to the left, away from the sun
    if (a) { g.fillStyle = "#1c463f"; s.trees.forEach((t) => { const v = t.z, m = k.cl((t.x - sx) * .3, -46, 46) * v, n = 11 * v, R = k.rng(Math.round(t.d) + 7); g.globalAlpha = .36; g.beginPath(); g.moveTo(t.x - 3.4 * v, t.y + .6); g.lineTo(t.x + m - 2 * v, t.y + n); g.lineTo(t.x + m + 2 * v, t.y + n); g.lineTo(t.x + 3.4 * v, t.y + .6); g.closePath(); for (let i = 0; i < 26; i++) { const e = R() * 6.3, d = Math.sqrt(R()), X = t.x + m * 1.15 + Math.cos(e) * d * 27 * v, Y = t.y + n * 1.12 + Math.sin(e) * d * 4 * v, z = (4 + R() * 6) * v; g.moveTo(X + z, Y); g.ellipse(X, Y, z, z * .24, 0, 0, 6.2832); } g.fill(); }); g.globalAlpha = 1; }
    s.trees.forEach((t) => { for (let i = 0; i < 3; i++) { g.globalAlpha = a ? .14 : .08; ell(g, C("#50563f", "#1c463f"), t.x, t.y + .6, (a ? 9 - i * 2 : 16 - i * 4) * t.z, (2.2 - i * .5) * t.z); } });
    // grass strokes and distant flowers
    for (let i = 0; i < w * 5.5; i++) { const v = Math.pow(r(), .8), x = r() * w, y = hy + 7 + v * (h - hy - 6), z = (1 + v * 4.6) * (.5 + r()); g.globalAlpha = .3 + r() * .4; g.fillStyle = [C("#dcd8be", "#e0cf78"), C("#7f8a72", "#3b6b45"), C("#b0b397", "#8c9f4c")][i % 3]; g.fillRect(x, y - z, .45 + v * .35, z); }
    for (let i = 0; i < w * .8; i++) { const cl = Math.sin(i * .37) + r() * 1.4, v = r(), x = ((i * 7.7) % w + r() * 9), y = hy + 9 + v * (fy - hy - 8); if (cl < .4 && i % 4) continue; g.globalAlpha = a ? .9 : .45; const z = .45 + v * .75; ell(g, a ? ["#c9502f", "#eebf55", "#fbeed4", "#c9502f", "#6f93ad"][i % 5] : ["#efe8d3", "#a39b7c"][i % 2], x, y, z * 1.15, z); } g.globalAlpha = 1;
    // promenade and the way up to the steps
    const Y = (x) => fy + 4.5 + Math.sin((x - cx) * .014) * 1.7, path = (o, c) => { g.fillStyle = c; g.beginPath(); for (let x = -4; x <= w + 8; x += 8) g.lineTo(x, Y(x) - 3.4 - o); for (let x = w + 8; x >= -8; x -= 8) g.lineTo(x, Y(x) + 4 + o); g.fill(); };
    path(.9, C("#8b8d74", "#497e47")); path(0, a ? lin(g, 0, 0, w, 0, ["#c9a67c", "#e0c08f", "#f2d6a2", "#d6b384"]) : "#d8d2bf"); for (let i = 0; i < w * 1.5; i++) { const x = r() * w; g.globalAlpha = .3; ell(g, i % 2 ? C("#a49f8a", "#c29769") : C("#e3dfce", "#fff4c5"), x, Y(x) - 2.8 + r() * 6.2, .5 + r(), .3 + r() * .3); } g.globalAlpha = 1;
    // lamp posts and benches
    s.posts.forEach((x, i) => { if (x < -20 || x > w + 20) return; const y = fy - 5, P = C("#7a8076", "#2c5355"), H = C("#a9aea1", "#8bb38b"); for (let j = 0; j < 3; j++) { g.globalAlpha = a ? .14 : .1; ell(g, C("#50563f", "#1c463f"), x, y + .4, 6 - j * 1.6, 1.5 - j * .4); } if (a) { const m = k.cl((x - sx) * .3, -40, 40); g.globalAlpha = .3; poly(g, "#1c463f", [[x - 1.6, y], [x + 1.6, y], [x + m + .7, y + 15], [x + m - .7, y + 15]]); } g.globalAlpha = 1;
      g.fillStyle = P; g.fillRect(x - 2.6, y - 3, 5.2, 3.4); g.fillRect(x - 1.7, y - 9, 3.4, 6); g.fillRect(x - .9, y - 55, 1.8, 47); g.fillStyle = H; g.fillRect(x + .3, y - 55, .6, 47); g.fillRect(x + 1, y - 9, .7, 6); g.fillStyle = P; g.fillRect(x - 5, y - 52, 10, 1); ell(g, P, x - 5, y - 51.5, 1, 1); ell(g, P, x + 5, y - 51.5, 1, 1);
      poly(g, C("#d9dace", "#ffeba7"), [[x - 2.2, y - 56], [x + 2.2, y - 56], [x + 3.4, y - 63], [x - 3.4, y - 63]]); poly(g, P, [[x - 4.2, y - 63], [x + 4.2, y - 63], [x, y - 67]]); g.fillRect(x - .3, y - 63, .6, 7); g.fillRect(x - 2.6, y - 56.4, 5.2, 1); ell(g, P, x, y - 67.6, .9, .9);
      const b = x + 40; if (i > 0 && b < w - 12) { const yb = fy - 2; g.globalAlpha = a ? .3 : .18; ell(g, C("#50563f", "#1c463f"), b - 3, yb + .6, 14, 1.7); g.globalAlpha = 1; g.fillStyle = P; [-10, 9].forEach((d) => { g.fillRect(b + d, yb - 13, 1.4, 13); g.fillRect(b + d - 1, yb - 8.4, 3, 1); g.fillRect(b + d - 1.4, yb - 6, 1, 6.4); }); [[-13, 1.7], [-10.6, 1.7], [-6, 1.8]].forEach((q) => { g.fillStyle = C("#8b8674", "#ae673b"); g.fillRect(b - 12, yb + q[0], 24.4, q[1]); g.fillStyle = C("#bab49e", "#fbb86b"); g.fillRect(b - 12, yb + q[0], 24.4, .5); }); } });
    // where the bandstand stands
    if (a) for (let i = 0; i < 4; i++) { g.globalAlpha = .1; poly(g, "#1c463f", [[cx - 60, fy - 9 + i], [cx + 58, fy - 3], [cx + 40, fy + 3 - i * .6], [cx - 96 + i * 4, fy + 3 - i * .6], [cx - 112 + i * 7, fy - 3 + i * .5]]); } for (let i = 0; i < 5; i++) { g.globalAlpha = a ? .12 : .09; ell(g, C("#50563f", "#1c463f"), cx - (a ? 16 : 0), fy - 3 + (a ? 1.5 : 0), 80 - i * 5, 7.5 - i); } g.globalAlpha = 1;
  };

  const build = (W, H, u, k, z) => {
    const w = W / u, h = H / u, q = u * z, cx = Math.max(118, w * (w > 500 ? .32 : .34)), r = k.rng(40), hy = h - 66, fy = h - 23, s = S = { key: W + "/" + H + "/" + u, q, w, h, hy, fy, cx, sx: cx + 117, sy: hy - 39 };
    s.max = Math.max(cx, w - cx); s.posts = []; for (let x = cx - 128 - 156 * 4; x < w + 160; x += 156) if (x < cx - 100) s.posts.push(x); for (let x = cx + 135; x < w + 160; x += 156) s.posts.push(x); s.posts.sort((a, b) => a - b);
    s.kinds = [tree(k, 5), tree(k, 23), tree(k, 58)]; s.trees = []; const add = (d, dy, z, n, c) => { const x = cx + d; s.trees.push({ x, y: hy + dy, z, n, c, on: x > -50 && x < w + 50, d: Math.abs(d) }); };
    add(-88, 11, .66, 1, 2); add(74, 9, .58, 0, 1); add(186, 10, .72, 2, 2); add(-122, 27, 1.02, 0, 0); add(244, 25, 1.04, 1, 0);
    [-196, -262, -330].forEach((d, i) => add(d, 10 + i * 5, .7 + i * .12, i, (i + 1) % 3)); for (let d = 318, i = 0; d < w - cx + 60; d += 62 + r() * 30, i++) add(d, i % 3 === 1 ? 24 : 9 + r() * 6, i % 3 === 1 ? 1 : .62 + r() * .14, i % 3, [2, 0, 1, 1, 2][i % 5]);
    s.trees = s.trees.filter((t) => t.on).sort((a, b) => a.y - b.y);
    s.trunks = s.kinds.map((T) => [0, 1].map((a) => make(110, 100, q, (g) => { g.translate(55, 96); trunk(g, k, T, a); })));
    s.puffs = PAL.map((c) => [0, 1].map((sh) => make(32, 28, q, (g) => { g.translate(16, 14); puff(g, k, c, sh); })));
    s.band = [0, 1].map((a) => make(170, 108, q, (g) => { g.translate(85, 99); stand(g, k, a); }));
    s.dry = make(w, h, q, (g) => world(g, k, s, 0)); s.live = make(w, h, q, (g) => world(g, k, s, 1));
    s.tiles = []; const tw = Math.ceil(w * q / (w > 500 ? 12 : 6) / 4) * 4; for (let X = 0; X < Math.round(w * q); X += tw) s.tiles.push({ X, tw, c: make(tw, h * q, 1, () => {}), m: make(tw / q / 3, h / 3, 1, () => {}), n: -1 });
    s.clouds = [3, 8, 21].map((sd) => make(100, 34, q, (g) => { const r = k.rng(sd), B = []; for (let i = 0; i < 15; i++) { const f = i / 14 * 2 - 1; B.push([50 + f * 38, 27 - (1 - f * f) * 8 * r() - 1, 3 + (1 - f * f) * (5 + r() * 6)]); } g.beginPath(); g.rect(0, 0, 100, 28); g.clip(); [["#a9b9b4", 0, 0, 1], ["#d3d0bb", 1, -1.4, .95], ["#f3dfb9", 2.4, -2.8, .8], ["#fff1cf", 4, -3.6, .5]].forEach((v) => B.forEach((b) => ell(g, v[0], b[0] + v[1], b[1] + v[2], b[2] * v[3] * 1.25, b[2] * v[3]))); g.globalCompositeOperation = "source-atop"; g.fillStyle = lin(g, 0, 16, 0, 28, ["rgba(150,176,176,0)", "rgba(214,196,160,.6)"]); g.fillRect(0, 0, 100, 34); }));
    s.mist = make(200, 24, .5, (g) => { for (let i = 0; i < 9; i++) { const x = 40 + i * 15, z = 26 + (i * 7 % 5) * 3, y = 12 + (i * 5 % 4 - 1.5) * 1.6; g.save(); g.translate(x, y); g.scale(1, .24 + (i % 3) * .05); k.glow(g, 0, 0, z, "#f4eddb", .42, false); g.restore(); } });
    s.rays = make(200, 110, 1, (g) => { g.translate(100, 0); [[-78, 15], [-50, 9], [-22, 14], [8, 8], [40, 15], [76, 11]].forEach((c) => { for (let i = 1; i < 6; i++) { const e = c[1] * i / 5; poly(g, "rgba(255,214,140,.075)", [[c[0] * .06 - .6, 0], [c[0] * .06 + .6, 0], [c[0] + e, 110], [c[0] - e, 110]]); } }); g.globalCompositeOperation = "destination-in"; g.fillStyle = lin(g, 0, 0, 0, 110, ["rgba(0,0,0,.1)", "rgba(0,0,0,1)", "rgba(0,0,0,.7)", "rgba(0,0,0,0)"]); g.fillRect(-100, 0, 200, 110); });
    // flower heads, seen a little from the side
    s.heads = [["#7e241f", "#b93c2a", "#dd7347", "#2d1a20"], ["#b9782c", "#e3ae48", "#f6dc93", "#7d4526"], ["#45647f", "#6f92a8", "#b4cbcc", "#2c4256"], ["#cfc8b4", "#f6ebd4", "#fff8e8", "#d69a3a"]].map((c, n) => make(14, 14, q, (g) => { g.translate(7, 7); if (n === 0) { ell(g, c[0], -2.2, -.6, 3.4, 3.6, .3); ell(g, c[0], 2.4, -1, 3.2, 3.5, -.3); ell(g, c[1], 0, .8, 4.8, 3.3); ell(g, c[2], 1.6, .2, 2.7, 1.7, -.3); ell(g, c[3], 0, -1.2, 1.5, 1); } else { for (let i = 0; i < 9; i++) { const e = i * .7; ell(g, i % 2 ? c[0] : c[1], Math.cos(e) * 3, Math.sin(e) * 2.5, 2, 1.1, e); } for (let i = 0; i < 9; i++) { const e = i * .7 + .35; ell(g, i > 5 ? c[2] : c[1], Math.cos(e) * 2.5, Math.sin(e) * 2, 1.9, .9, e); } ell(g, c[3], 0, 0, 1.4, 1.2); } }));
    s.fl = []; for (let i = 0; i < w / 5; i++) { const x = (i + r()) * 5, near = r() < .6, edge = Math.min(1, Math.min(x, w - x) / 60), drift = .5 + .5 * Math.sin(x * .043 + 1); if (r() > .3 + drift * .6) continue; s.fl.push([x, near ? h + 1 : h - 9 + r() * 3, (near ? 12 + r() * 9 : 6 + r() * 5) + (1 - edge) * 10, (near ? .95 : .6) * (.75 + r() * .4), [0, 0, 1, 3, 3, 2, 0, 1][Math.floor(r() * 8)], r() * 6.3, r()]); } s.fl.sort((a, b) => a[1] - b[1]);
    s.gr = []; for (let i = 0; i < w / (w > 500 ? 3 : 1.8); i++) { const x = r() * (w + 10) - 5, e = Math.max(0, 1 - Math.min(x, w - x) / 46); s.gr.push([x, 5 + r() * 8 + e * 17 * r(), (r() - .45) * 8, r() * 6.3, i % 3, Math.floor(k.cl(x / w, 0, .999) * 6)]); }
    s.fly = []; for (let i = 0; i < 16 + w / 22; i++) s.fly.push([r(), r(), r(), r() * 6.3, i % 5]);
    return s; };
  const open = (s, k, p) => { const q = k.cl((p - .035) / .8, 0, 1); return { R: -52 + (s.max + 148) * Math.pow(q, 1.35), sun: k.ease((p - .28) / .55) }; };

  SC["give-life"] = { cd: "daft-punk-random-access-memories", song: /^give life back/i,
    back(g, W, H, u, k) { const s = build(W, H, u, k, Math.min(2, g.getTransform().a || 1)); g.drawImage(s.dry, 0, 0, W, H); g.save(); g.scale(u, u); g.drawImage(s.band[0], s.cx - 85, s.fy - 99, 170, 108); g.restore(); },
    move(g, W, H, u, k, t, p) {
      const z = g.getTransform().a, s = S && S.key === W + "/" + H + "/" + u ? S : build(W, H, u, k, Math.min(2, z || 1)), { w, h, hy, fy, cx, sx, sy } = s; p = k.cl(p, 0, 1);
      const { R, sun } = open(s, k, p), L = (d) => k.ease((R - d + 45) / 90), full = open(s, k, .93).R <= R && sun > .999, b = k.beat(t, 118), wind = .35 + .65 * k.ease(p * 1.5), two = Math.sin(t * 118 / 60 * 3.1416); b.hit *= k.ease(b.f / .22);
      const fit = Math.abs(z * u - s.q) < .01, blit = (c) => { if (!fit) return g.drawImage(c, 0, 0, w, h); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c, 0, 0); g.restore(); };
      g.scale(u, u);
      // colour let in from the bandstand; the mixed picture is kept while p stands almost still
      if (full) blit(s.live); else s.tiles.forEach((T, ti) => {
        const ph = ti * 5 % 12 / 12, n = Math.floor(p * 450 + ph), x0 = T.X / s.q, tw = T.tw / s.q;
        if (T.n !== n) { T.n = n; const o = open(s, k, Math.max(0, n - ph + .5) / 450), m = T.m.getContext("2d"), x = T.c.getContext("2d"), f = Math.max(0, o.R + 45), sr = o.sun * (s.max + 190); T.on = 0;
          m.setTransform(1, 0, 0, 1, 0, 0); m.clearRect(0, 0, T.m.width, T.m.height); m.setTransform(T.m.width / tw, 0, 0, T.m.height / h, 0, 0); m.translate(-x0, 0);
          const spot = (X, Y, rad, soft, sq, al) => { if (rad <= 0 || al <= 0 || X + rad < x0 || X - rad > x0 + tw) return; T.on = 1; m.save(); m.translate(X, Y); m.scale(1, sq); const e = m.createRadialGradient(0, 0, Math.max(0, rad - soft), 0, 0, rad); [1, .85, .5, .15, 0].forEach((v, i) => e.addColorStop(i / 4, "rgba(0,0,0," + (v * al).toFixed(3) + ")")); m.fillStyle = e; m.fillRect(-rad, -rad, rad * 2, rad * 2); m.restore(); };
          spot(cx, fy - 8, f, 90, .42, 1); for (let i = 0; i < 8; i++) { const e = i * 2.4; spot(cx + Math.cos(e) * f * .62, fy - 10 + Math.sin(e) * f * .13, f * (.3 + (i % 3) * .07), f * .28, .4, .9); }
          spot(sx, sy, sr, sr * .75, .55, k.cl(o.sun * 1.6, 0, 1)); if (o.R > s.max) { T.on = 1; m.globalAlpha = k.cl((o.R - s.max) / 70, 0, 1); m.fillStyle = "#000"; m.fillRect(x0, 0, tw, h); m.globalAlpha = 1; }
          if (T.on) { x.globalCompositeOperation = "copy"; x.drawImage(s.live, -T.X, 0); x.globalCompositeOperation = "destination-in"; x.drawImage(T.m, 0, 0, T.tw, T.c.height); } }
        if (!T.on) return; if (fit) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(T.c, T.X, 0); g.restore(); } else g.drawImage(T.c, x0, 0, tw, T.c.height / s.q);
      });
      // sky: fair weather clouds, birds, light
      if (sun > 0) { const n = Math.ceil(w / 105) + 1, span = n * 118; for (let i = 0; i < n; i++) { const x = ((i * 118 + 20 + t * (1.1 + i % 3 * .12)) % span + span) % span - 104, v = .55 + (i * 7 % 5) * .1; g.globalAlpha = sun * .92 * k.cl(Math.min(x + 104, span - 104 - x) / 40, 0, 1) * k.cl(Math.abs(x + 50 * v - sx) / 60, .25, 1); g.drawImage(s.clouds[i % 3], x, hy - 44 + (i * 5 % 4) * 5 - 14 * v, 100 * v, 34 * v); } g.globalAlpha = 1;
        g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = sun * (.4 + .08 * Math.sin(t * .37)); g.drawImage(s.rays, sx - 130, sy, 230, 92); g.restore(); }
      const fl = k.ease((p - .3) / .15); if (fl > 0) { g.strokeStyle = k.col("#33505a", .8 * fl); g.lineWidth = .95; g.beginPath(); for (let i = 0; i < (w > 500 ? 12 : 7); i++) { const q = i < 7 ? 0 : 1, m = i - q * 7, x = ((t * 11 + q * (w * .5 + 60) - Math.abs(m - 3) * 10) % (w + 120) + w + 120) % (w + 120) - 50, y = hy - 31 + (m - 3) * 3.4 - q * 6 + Math.sin(t * .5 + i * 1.3) * 2.6, f = Math.sin(t * 7 + i * 1.9) * 1.7 * (.5 + .5 * Math.sin(t * .8 + i)), e = 3.3 + m % 3 * .5; g.moveTo(x - e, y - f - .5); g.quadraticCurveTo(x - e * .4, y - 1.6, x, y); g.quadraticCurveTo(x + e * .4, y - 1.6, x + e, y - f - .5); } g.stroke(); }
      // trees: branches first, then each cluster of leaves grows and moves by itself
      s.trees.forEach((T, j) => { const a = L(T.d), v = T.z, sw = Math.sin(t * .8 + j * 1.7) * .012 * wind; g.save(); g.translate(T.x, T.y); g.scale(T.x > sx ? -v : v, v); g.transform(1, 0, -sw, 1, 0, 0); if (a < 1) g.drawImage(s.trunks[T.n][0], -55, -96, 110, 100); if (a > 0) { g.globalAlpha = a; g.drawImage(s.trunks[T.n][1], -55, -96, 110, 100); }
        const cl = s.kinds[T.n].cl, N = cl.length; for (let i = 0; i < N; i++) { const c = cl[i], o = k.ease((a * 1.5 - (i * 5 % N) / N * .5)); if (o <= .01) continue; const e = c[2] * 1.12 * (.25 + .75 * o); g.globalAlpha = k.cl(o * 1.6, 0, 1); g.drawImage(s.puffs[T.c + (v < .85 ? 3 : 0)][i < N * .4 ? 1 : 0], c[0] - 16 * e + Math.sin(t * 1.1 + c[3]) * .9 * wind + two * .35 * a, c[1] - 14 * e + Math.cos(t * .9 + c[3] * 2) * .6, 32 * e, 28 * e); } g.restore(); });
      // mist lies along the grass until the colour arrives
      for (let n = Math.ceil(w / 150) + 1, i = 0; i < n * 2; i++) { const j = i % 2, sp = n * 150 + 90, x = (((i >> 1) * 150 + j * 70 + t * (j ? 2.1 : -1.4)) % sp + sp) % sp - 200, l = 1 - L(Math.abs(x + 110 - cx) - 20), e = k.cl(Math.min(x + 200, sp - 200 - x) / 60, 0, 1); if (l * e < .01) continue; g.globalAlpha = l * e * (j ? .8 : .95); g.drawImage(s.mist, x, hy + (j ? 13 : -3) + Math.sin(t * .13 + i) * 1.2, 220, j ? 22 : 26); } g.globalAlpha = 1;
      // strings of flags from the eaves to the lamp posts and on across the park
      const strings = [[cx - 71, fy - 63, cx - 128, fy - 57], [cx + 71, fy - 63, cx + 135, fy - 57]]; s.posts.forEach((x) => { const y = x < cx ? x - 156 : x + 156; if (Math.min(x, y) < w && Math.max(x, y) > 0) strings.push([x, fy - 57, y, fy - 57]); });
      const FC = [["#b09c88", "#c4452f"], ["#c9c0a2", "#e9b84c"], ["#9fada6", "#3f7488"], ["#dcd7c5", "#f8ecd2"]], tri = [[], [], [], []];
      strings.forEach((q, j) => { const a = L(Math.abs((q[0] + q[2]) / 2 - cx) - 12), len = Math.abs(q[2] - q[0]), n = Math.round(len / 8.4), sag = 5 + len * .06 + Math.sin(t * .9 + j) * .8 * wind, P = (f) => [q[0] + (q[2] - q[0]) * f, q[1] + (q[3] - q[1]) * f + sag * 4 * f * (1 - f)]; g.strokeStyle = k.mix("#8d9084", "#5b645e", a, .9); g.lineWidth = .5; g.beginPath(); for (let i = 0; i <= 12; i++) { const e = P(i / 12); g.lineTo(e[0], e[1]); } g.stroke();
        for (let c = 0; c < 4; c++) { g.fillStyle = k.mix(FC[c][0], FC[c][1], a); g.beginPath(); for (let i = c; i < n; i += 4) { const e = P((i + .5) / n), sw = (Math.sin(t * 2.1 + e[0] * .06) * 1.5 + two * .9 * (i % 2 ? 1 : -1) * a) * wind; g.moveTo(e[0] - 2.8, e[1]); g.lineTo(e[0] + 2.8, e[1]); g.lineTo(e[0] + sw, e[1] + 7); } g.fill(); } });
      // the bandstand and its band
      const a = L(-7), X = cx - 85, Yb = fy - 99; if (a < 1) g.drawImage(s.band[0], X, Yb, 170, 108); if (a > 0) { g.globalAlpha = a; g.drawImage(s.band[1], X, Yb, 170, 108); g.globalAlpha = 1; }
      [[-18, -47.5, 7.4, 1, 0], [18, -48.5, 8, -1, 1], [-22, -34, 4.6, 1, 0]].forEach((c, i) => { const hit = (b.n + c[4]) % 2 ? Math.sin(b.f * 25) * b.hit : 0, an = c[3] * .13 + hit * .13 * a; g.save(); g.translate(cx + c[0], fy + c[1] + (i === 2 ? .8 * b.hit * a : 0)); g.rotate(an); ell(g, k.mix("#77745f", "#9c641f", a), 0, .5, c[2], 1.2); ell(g, k.mix("#b7b196", "#f6c443", a), 0, 0, c[2], 1.1); ell(g, k.mix("#cfcab2", "#fff0a9", a), c[2] * .35, -.2, c[2] * .45, .5); ell(g, k.mix("#8d8972", "#c3862b", a), 0, -.6, 1.1, .7); g.restore(); });
      // ribbons on the outer columns
      [[-61, 0, -1], [-25, 1, -1], [25, 2, 1], [61, 0, 1]].forEach((c, j) => { for (let m = 0; m < 2; m++) { const q = FC[(c[1] + m) % 3], len = 21 + m * 5, lift = a * (.45 + .2 * Math.sin(t * .7 + j)) * (Math.abs(c[0]) > 30 ? 1 : .45), P = []; for (let i = 0; i <= 8; i++) { const f = i / 8; P.push([cx + c[0] + c[2] * f * len * lift + Math.sin(t * 3.1 - f * 5 + j * 1.3 + m) * 2.6 * f * wind * (.35 + a), fy - 50.5 + f * len * (1 - lift * .45) + Math.sin(t * 2.3 - f * 4 + m * 2) * 1.3 * f * a]); } g.strokeStyle = k.mix(q[0], q[1], a); g.lineWidth = 1.5; g.beginPath(); P.forEach((e) => g.lineTo(e[0], e[1])); g.stroke(); } });
      // gleams travel over brass and varnish
      if (a > 0) { g.fillStyle = "#fffbe0"; [[-46, -23], [-27.5, -39.5], [6.5, -27], [45, -28], [23, -49], [.5, -91.6]].forEach((c, i) => { const v = Math.pow(Math.max(0, Math.sin(t * .98 - i * 1.05)), 7) * a, e = 1 + 4.2 * v; if (v < .02) return; const x = cx + c[0], y = fy + c[1]; g.globalAlpha = v; g.beginPath(); for (let n = 0; n < 8; n++) { const q = n * .7854, d = n % 2 ? .5 : n % 4 ? e * .7 : e; g.lineTo(x + Math.sin(q) * d, y + Math.cos(q) * d); } g.fill(); }); g.globalAlpha = 1; }
      // dry leaves scuttle at first; later petals and green leaves ride the music up from the bandstand
      s.fly.forEach((c) => { const sp = 7 + c[2] * 9, x = ((c[0] * (w + 60) - t * sp) % (w + 60) + w + 60) % (w + 60) - 30, l = L(Math.abs(x - cx)), y0 = fy - 2 + c[1] * 14, y = y0 - l * (12 + c[2] * 62 + Math.sin(t * .6 + c[3]) * 7) - Math.abs(Math.sin(t * (1.1 + c[2]) + c[3])) * 5; const an = t * (1 + c[2]) + c[3]; g.globalAlpha = (.5 + .45 * l) * k.cl((x + 30) / 30, 0, 1) * k.cl((w + 30 - x) / 30, 0, 1); ell(g, k.mix("#8f8462", ["#d9643f", "#fbeedb", "#ecb94f", "#eebbb0", "#a9b654"][c[4]], l), x, y, 1.9, .5 + .7 * Math.abs(Math.cos(an)), an); }); g.globalAlpha = 1;
      // butterflies
      for (let i = 0; i < (w > 500 ? 5 : 2); i++) { const bx = i % 2 ? cx + 95 + i * 78 : cx - 84 + i * 120, x = bx + Math.sin(t * .31 + i * 2) * 26, y = fy - 9 - i % 2 * 9 + Math.sin(t * .9 + i) * 7, l = L(Math.abs(bx - cx) + 20), f = .25 + .75 * Math.abs(Math.sin(t * 8 + i)); if (l <= 0) continue; g.globalAlpha = l; ell(g, i % 2 ? "#ffffff" : "#ffd84a", x - 1.5 * f, y - .6, 1.7 * f, 2, -.5); ell(g, i % 2 ? "#ffffff" : "#ffd84a", x + 1.5 * f, y - .6, 1.7 * f, 2, .5); g.fillStyle = "#4a3428"; g.fillRect(x - .3, y - 1.6, .6, 3); } g.globalAlpha = 1;
      // near grass and the flowers that open among it
      const G = [["#646b57", "#1c4a38"], ["#7f856b", "#3f6f3c"], ["#a9a988", "#a3ae52"]], seg = [0, 1, 2, 3, 4, 5].map((i) => L(Math.abs((i + .5) / 6 * w - cx))), gust = (x) => (Math.sin(t * 1.2 - x * .03) * 1.7 + two * .55) * wind;
      for (let n = 0; n < 3; n++) for (let m = 0; m < 6; m++) { g.fillStyle = k.mix(G[n][0], G[n][1], seg[m]); g.beginPath(); s.gr.forEach((c) => { if (c[4] !== n || c[5] !== m) return; const x = c[0], y = h + 2, H2 = c[1] * (.82 + .3 * seg[m]) + 2, q = c[2] + gust(x + c[3] * 4); g.moveTo(x - .9, y); g.quadraticCurveTo(x - .5 + q * .15, y - H2 * .6, x + q, y - H2); g.quadraticCurveTo(x + .9 + q * .15, y - H2 * .55, x + .9, y); }); g.fill(); }
      s.fl.forEach((c) => { const l = L(Math.abs(c[0] - cx) + c[6] * 40 - 10), H2 = c[2] * (.62 + .38 * l), q = gust(c[0] + c[5] * 5) * .9 + Math.sin(c[5]) * 2, x = c[0] + q, y = c[1] - H2 - b.hit * .5 * l; g.strokeStyle = k.mix("#7a7c60", "#346f3e", l); g.lineWidth = .8; g.beginPath(); g.moveTo(c[0], c[1]); g.quadraticCurveTo(c[0], c[1] - H2 * .6, x, y); g.stroke(); if (l < .98) { g.globalAlpha = 1 - l; ell(g, "#8f8b6c", x, y - .6, 1.2 * c[3], 1.7 * c[3]); } if (l > .02) { const e = 11 * c[3] * (.3 + .7 * l); g.globalAlpha = k.cl(l * 1.5, 0, 1); g.drawImage(s.heads[c[4]], x - e / 2, y - e / 2, e, e); } g.globalAlpha = 1; });
    } };
}
