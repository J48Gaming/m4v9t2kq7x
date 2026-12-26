// Original drawing; no cover art, logos, characters or lyrics.
{
  // all lengths are in units of u: the scene scales the canvas first
  const HZ = 116, WL = 126, SQ = .45, R = 35, CY = 60, FS = 1.4;   // horizon, waterline, how much the mirror pool flattens, sun radius, sun height, size of the two people
  let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g, c); return c; };
  const smooth = (g, P) => { g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length - 1; i++) g.quadraticCurveTo(P[i][0], P[i][1], (P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2); g.lineTo(P[P.length - 1][0], P[P.length - 1][1]); };
  const lin = (g, x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach((s) => q.addColorStop(s[0], s[1])); return q; };
  // rock body: shape() leaves a path. d = side the sun is on. Lit rim, then the same outline pushed away from the light in deeper colours
  const rock = (g, shape, c, d, top, bot, x0, x1, r, rule, deep) => {
    g.save(); shape(); g.clip(rule || "nonzero");
    g.fillStyle = c.rim; g.fillRect(x0 - 4, top - 6, x1 - x0 + 8, bot - top + 10);
    [[1.3, .5, c.lit], [5, 1.6, c.mid], [deep || (x1 - x0) * .3, 3.5, c.dark]].forEach((s) => { g.save(); g.translate(-d * s[0], s[1]); shape(); g.fillStyle = s[2]; g.fill(rule || "nonzero"); g.restore(); });
    for (let y = top + 3; y < bot; y += 2.2 + r() * 4.5) { const a = .1 + r() * .22, th = .5 + r() * 1.3; g.fillStyle = r() < .55 ? c.line : c.glint; g.globalAlpha = a; g.beginPath(); g.moveTo(x0, y); const n = 7; for (let i = 0; i <= n; i++) g.lineTo(x0 + (x1 - x0) * i / n, y + Math.sin(i * 1.7 + y) * .8); for (let i = n; i >= 0; i--) g.lineTo(x0 + (x1 - x0) * i / n, y + th + Math.sin(i * 1.7 + y) * .8); g.fill(); }
    for (let i = 0; i < (x1 - x0) / 5; i++) { const x = x0 + r() * (x1 - x0), y = top + r() * (bot - top); g.globalAlpha = .22; g.fillStyle = c.line; g.fillRect(x, y, .6, 3 + r() * 9); }
    g.globalAlpha = 1; g.fillStyle = lin(g, 0, bot - 24, 0, bot, [[0, c.haze0], [1, c.haze]]); g.fillRect(x0 - 4, bot - 24, x1 - x0 + 8, 26); g.restore();
  };
  // wind-worn pillar with a cap stone
  const pillar = (g, x, b, ht, wd, seed, c, d, k) => {
    // a broken tower: straight cracked walls, wider foot, a slanting top in two or three steps
    const r = k.rng(seed), a = wd * .62, tp = .5 + r() * .12, n = 6, L = [], Q = [], st = ht * (.1 + r() * .16), m = seed % 2 ? 1 : -1;
    for (let i = 0; i <= n; i++) { const f = i / n, v = a * (1.3 - f * (1.3 - tp * 1.25)), y = f * f * .3 + f * .7; const l = [v + (r() - .5) * wd * .13, b - (ht - (m > 0 ? st : 0)) * y], o = [v + (r() - .5) * wd * .13, b - (ht - (m > 0 ? 0 : st)) * y]; L.push([x - l[0], l[1]]); if (r() < .5 && i < n) L.push([x - l[0] + wd * .09, l[1] - .8]); Q.push([x + o[0], o[1]]); if (r() < .5 && i < n) Q.push([x + o[0] - wd * .09, o[1] - .8]); }
    const top = b - ht, e = x + m * wd * .02, T = m > 0 ? [[e - wd * .16, top + st - .6], [e - wd * .1, top + st * .45], [e + wd * .06, top + st * .4], [e + wd * .1, top - .8]] : [[e - wd * .1, top - .8], [e - wd * .05, top + st * .4], [e + wd * .1, top + st * .45], [e + wd * .16, top + st - .6]];
    const P = [[x - wd * 1.15, b + 1], ...L, ...T, ...Q.reverse(), [x + wd * 1.15, b + 1]];
    rock(g, () => { g.beginPath(); P.forEach((p, i) => g[i ? "lineTo" : "moveTo"](p[0], p[1])); g.closePath(); }, c, d, b - ht - 2, b, x - wd * 1.15, x + wd * 1.15, r); };
  const mesa = (g, x, b, ht, wd, seed, c, d, k) => {
    const r = k.rng(seed), a = wd / 2, s = 4 + r() * 4, P = [[x - a - ht * .7, b + 1], [x - a - s, b - ht * .34], [x - a - s * .5, b - ht * .42], [x - a, b - ht * .92], [x - a + 3, b - ht], [x - a * .3, b - ht - r() * 2], [x + a * .2, b - ht + r()], [x + a * .34, b - ht * .88], [x + a - 3, b - ht * .86], [x + a, b - ht * .78], [x + a + s * .6, b - ht * .4], [x + a + s, b - ht * .32], [x + a + ht * .7, b + 1]];
    rock(g, () => { g.beginPath(); P.forEach((p, i) => g[i ? "lineTo" : "moveTo"](p[0], p[1])); g.closePath(); }, c, d, b - ht - 2, b, x - a - ht * .7, x + a + ht * .7, r); };
  const arch = (g, x, b, m, seed, c, d, k) => {
    const f = d, X = (v) => x + v * f * m, Y = (v) => b - v * m, sh = () => { g.beginPath(); g.moveTo(X(47), Y(-1)); g.quadraticCurveTo(X(37), Y(10), X(37), Y(24)); g.bezierCurveTo(X(39), Y(46), X(22), Y(56), X(2), Y(58)); g.bezierCurveTo(X(-18), Y(61), X(-31), Y(54), X(-38), Y(42)); g.bezierCurveTo(X(-45), Y(28), X(-42), Y(12), X(-56), Y(-1)); g.closePath();
      g.moveTo(X(26), Y(-1)); g.bezierCurveTo(X(30), Y(14), X(29), Y(34), X(11), Y(43)); g.bezierCurveTo(X(-8), Y(48), X(-21), Y(38), X(-22), Y(22)); g.quadraticCurveTo(X(-22), Y(8), X(-17), Y(-1)); g.closePath(); };
    rock(g, sh, c, d, b - 61 * m, b, x - 58 * m, x + 58 * m, k.rng(seed), "evenodd", 9); };
  // polished ball resting at x, b
  const ball = (g, x, b, r, d, n, k) => {
    g.fillStyle = k.col("#0a0720", .55); g.beginPath(); g.ellipse(x - d * r * .5, b + .3, r * 1.25, r * .2, 0, 0, 7); g.fill();
    g.save(); g.beginPath(); g.arc(x, b - r, r, 0, 7); g.clip(); const C = (a, z) => k.mix(a, z, n), y = b - 2 * r;
    g.fillStyle = lin(g, 0, y, 0, b, [[0, C("#3a3f92", "#11143c")], [.25, C("#7d93d6", "#3a4d9c")], [.45, C("#d8e2ff", "#9fb8f2")], [.53, C("#ffd9b0", "#f0a48c")], [.56, "#251844"], [.7, C("#5a3a78", "#2c2358")], [1, C("#a5688f", "#4a4a96")]]); g.fillRect(x - r, y, r * 2, r * 2);
    g.fillStyle = C("#fff2d2", "#dfe9ff"); g.beginPath(); g.ellipse(x + d * r * .5, b - r * 1.28, r * .15, r * .19, 0, 0, 7); g.fill();
    g.strokeStyle = C("#ffd6b0", "#a9c2ff"); g.lineWidth = r * .16; g.globalAlpha = .8; g.beginPath(); g.arc(x, b - r, r * .94, d > 0 ? -1.1 : 2.2, d > 0 ? .9 : 4.2); g.stroke(); g.globalAlpha = .5; g.strokeStyle = "#1a1136"; g.beginPath(); g.arc(x, b - r, r * .97, d > 0 ? 2 : -1, d > 0 ? 4 : 1); g.stroke(); g.restore(); };
  // the whole still place, n = 0 under the open sun, n = 1 in the shadow
  const world = (w, h, sx, q, n, k) => make(w, h, q, (g, cv) => {
    const C = (a, z, al) => k.mix(a, z, n, al), r = k.rng(77);
    g.fillStyle = lin(g, 0, 0, 0, HZ, [[0, C("#2f2268", "#0b0a28")], [.28, C("#5d3f94", "#15164a")], [.55, C("#a7609f", "#2b3580")], [.78, C("#ee9490", "#5f62b0")], [.92, C("#ffc296", "#c98aa6")], [1, C("#ffe0ae", "#ffb48e")]]); g.fillRect(0, 0, w, HZ + 2);
    // airbrushed rings round the sun
    for (let i = 7; i > 0; i--) { const rr = R + 13 * i + i * i * 2.1; g.fillStyle = C("#ffc79a", "#7f9cf0", n ? .045 : .062); g.beginPath(); g.arc(sx, CY, rr, 0, 7); g.fill(); g.strokeStyle = C("#ffe6c4", "#c4d6ff", .1); g.lineWidth = .5; g.stroke(); }
    k.glow(g, sx, CY, 125, C2(k, "#ffb088", "#6f8cf0", n), n ? .34 : .5);
    // stars as fine as film grain, thicker along a slanting band
    for (let i = 0; i < w * 3.2; i++) { const x = r() * w, v = r(), band = 34 + (x - sx) * .07, y = i % 3 ? v * v * 104 : band + (r() + r() + r() - 1.5) * 26, s = .3 + r() * r() * .75, a = (n ? .85 : .2) * (1 - y / 112) * (.3 + r() * .7); if (y < 0 || y > 108 || Math.hypot(x - sx, y - CY) < R + 2) continue; g.fillStyle = k.col(["#ffffff", "#cfdcff", "#ffd9c4"][i % 3], a); g.fillRect(x, y, s, s); }
    // far tablelands, open under the sun
    const far = { rim: C("#ffd0ac", "#c99ac0"), lit: C("#d98fa6", "#7268ae"), mid: C("#bb7aa8", "#5a56a0"), dark: C("#a56ca6", "#4b4a94"), line: C("#8a5698", "#3a3880"), glint: C("#ffc8b0", "#9a90d4"), haze0: C("#f0a49a", "#8a78b8", 0), haze: C("#f3ab9c", "#a884b4", .75) };
    [[-245, 15, 70], [-160, 20, 52], [-76, 9, 34], [82, 8, 40], [128, 17, 38], [205, 22, 60], [292, 13, 74], [372, 24, 56], [455, 16, 80], [540, 21, 50], [610, 12, 60], [-320, 18, 50]].forEach((m, i) => { if (sx + m[0] > -60 && sx + m[0] < w + 60) mesa(g, sx + m[0], HZ + 1, m[1], m[2], 90 + i, far, m[0] < 0 ? 1 : -1, k); });
    g.fillStyle = lin(g, 0, HZ - 14, 0, HZ + 2, [[0, C("#ffcf9f", "#ff9f8c", 0)], [1, C("#ffd9a8", "#ffab90", .55)]]); g.fillRect(0, HZ - 14, w, 16);
    // the plateau floor
    g.fillStyle = lin(g, 0, HZ, 0, WL, [[0, C("#e39a9c", "#9a7cb4")], [.3, C("#a5659c", "#574c94")], [1, C("#5b3a7c", "#2a2560")]]); g.fillRect(0, HZ, w, WL - HZ);
    const gl = g.createRadialGradient(sx, 0, 0, sx, 0, 120); gl.addColorStop(0, C("#ffe2b4", "#ffb9a4", .75)); gl.addColorStop(1, C("#ffb08c", "#8f86d8", 0)); g.save(); g.translate(0, HZ + 1); g.scale(1, .05); g.fillStyle = gl; g.fillRect(sx - 120, -40, 240, 200); g.restore();
    for (let i = 0; i < w * .5; i++) { const x = r() * w, y = HZ + 2 + r() * 7.5; g.fillStyle = r() < .5 ? C("#ffd2b0", "#b5a8ea", .22) : k.col("#2a1a50", .22); g.fillRect(x, y, 2 + r() * 10, .45); }
    // middle ground: pillars and the great arch
    const near = { rim: C("#ffe0b8", "#c3d2ff"), lit: C("#f09a92", "#7f88d8"), mid: C("#9c5490", "#423f8c"), dark: C("#5e3a80", "#27245e"), line: C("#3e2766", "#17153f"), glint: C("#f0a0a0", "#7f86d6"), haze0: C("#c77c9c", "#5a559c", 0), haze: C("#c77c9c", "#5a559c", .42) };
    const sh = (x, wd) => { const d = x < sx ? 1 : -1; g.fillStyle = k.col("#1c1140", .4); g.beginPath(); g.ellipse(x - d * wd * .9, 122.4, wd * 1.7, 1.9, 0, 0, 7); g.fill(); };
    const P = [];
    P.push([-131, 48, 20, 3], [-106, 71, 27, 12], [-85, 22, 12, 5]);
    for (let x = -190, i = 0; sx + x > -20; x -= 70 + (i * 37) % 41, i++) P.push([x, [38, 64, 30][i % 3], [19, 25, 17][i % 3], 20 + i], [x - 19, [58, 26, 44][i % 3], [23, 14, 19][i % 3], 40 + i]);
    [[270, 34, 18, 8], [342, 66, 27, 9], [366, 40, 19, 10], [322, 20, 13, 11], [500, 30, 16, 13], [522, 74, 29, 14], [548, 44, 20, 15]].forEach((e) => P.push(e));
    P.forEach((e) => { const x = sx + e[0]; if (x < -30 || x > w + 30) return; sh(x, e[2]); pillar(g, x, 122.5, e[1], e[2], e[3], near, e[0] < 0 ? 1 : -1, k); });
    [[168, .98, 61], [434, .72, 62]].forEach((e) => { const x = sx + e[0]; if (x > w + 50) return; sh(x + 40 * e[1], 14); sh(x - 30 * e[1], 14); arch(g, x, 122.5, e[1], e[2], near, -1, k); });
    for (let i = 0; i < w / 11; i++) { const x = r() * w, s = .8 + r() * r() * 3; if (Math.abs(x - sx) < 84) continue; const d = x < sx ? 1 : -1; g.fillStyle = k.col("#1c1140", .4); g.fillRect(x - (d > 0 ? s * 3 : 0), 123.4, s * 3, .8); g.fillStyle = near.dark; g.beginPath(); g.ellipse(x, 123.6, s * 1.4, s, 0, Math.PI, 0); g.fill(); g.fillStyle = near.lit; g.beginPath(); g.ellipse(x + d * s * .6, 123.4 - s * .4, s * .5, s * .3, 0, 0, 7); g.fill(); }
    // mirror pool: the picture above, turned over
    const copy = make(w, WL, q, (o) => o.drawImage(cv, 0, 0, w, h)); g.save(); g.beginPath(); g.rect(0, WL, w, h - WL); g.clip(); g.translate(0, WL); g.scale(1, -SQ); g.drawImage(copy, 0, -WL, w, WL); g.restore();
    g.fillStyle = lin(g, 0, WL, 0, h, [[0, C("#3a2670", "#141540", .3)], [.5, C("#4a3a90", "#181c58", .24)], [1, C("#241a58", "#080922", .72)]]); g.fillRect(0, WL, w, h - WL);
    for (let i = 0; i < w * .55; i++) { const f = r(), y = WL + 1.5 + f * f * (h - WL), l = 4 + r() * 16 + f * 14; g.fillStyle = r() < .5 ? C("#ffd3b4", "#a9bcff", .13) : k.col("#1c1450", .16); g.beginPath(); g.ellipse(r() * w, y, l / 2, .28 + f * .4, 0, 0, 7); g.fill(); }
    g.fillStyle = k.col("#20123f", .75); g.fillRect(0, WL - 1.3, w, 1.5); g.fillStyle = C("#ffe3c0", "#c9d6ff", .6); g.fillRect(0, WL + .3, w, .45);
    // near shore: dark shelves with a thin lit edge
    const shelf = (x0, x1, y, seed) => { const o = k.rng(seed), T = [], B = [], N = 16; for (let i = 0; i <= N; i++) { const f = i / N, e = Math.pow(Math.sin(Math.PI * k.cl(f, 0, 1)), .45); T.push([x0 + (x1 - x0) * f, y + 9 - e * 9 + (o() - .5) * 2.2]); }
      const base = () => { smooth(g, T); g.lineTo(x1 + 8, h + 2); g.lineTo(x0 - 8, h + 2); g.closePath(); };
      g.save(); g.translate(0, 3); base(); g.fillStyle = k.col("#0c0824", .45); g.fill(); g.restore(); base(); g.save(); g.clip(); g.fillStyle = lin(g, 0, y, 0, h, [[0, C("#7a4684", "#383880")], [.2, C("#4a2c68", "#211f56")], [1, C("#1a1036", "#080818")]]); g.fillRect(x0 - 10, y - 6, x1 - x0 + 20, h);
      for (let i = 0; i < (x1 - x0) * .5; i++) { const yy = y + 2 + o() * 26; g.fillStyle = o() < .4 ? C("#f0a096", "#8c98e8", .2) : k.col("#0a0620", .3); g.fillRect(x0 + o() * (x1 - x0), yy, 2 + o() * 11, .5 + o() * .6); } g.restore();
      smooth(g, T); g.strokeStyle = C("#ffcfa6", "#b4c8ff", .85); g.lineWidth = .8; g.stroke(); };
    shelf(-46, sx - 74, 158, 5); shelf(sx + 112, sx + 300, 153, 6); if (w > 520) { shelf(sx + 350, w + 60, 160, 7); }
    if (sx > 220) shelf(-30, sx - 190, 151, 8);
    ball(g, sx + 196, 156, 11, -1, n, k); ball(g, sx + 177, 158.5, 5.4, -1, n, k); ball(g, sx + 217, 157.5, 3.4, -1, n, k); if (w > 520) { ball(g, sx + 436, 164, 6.5, -1, n, k); ball(g, sx + 452, 164.5, 3.2, -1, n, k); }
    // dry tufts at the edges
    const tuft = (x, y, s, seed) => { const o = k.rng(seed), d = x < sx ? 1 : -1; for (let i = 0; i < 17; i++) { const a = (o() - .5) * 1.9, l = s * (.55 + o() * .5); g.strokeStyle = i % 5 === 0 ? C("#f2a08e", "#8fa4f0", .85) : C("#24143f", "#0d0b28"); g.lineWidth = .9; g.beginPath(); g.moveTo(x + (o() - .5) * 5, y); g.quadraticCurveTo(x + a * l * .4, y - l * .7, x + a * l + d, y - l * Math.cos(a * .8)); g.stroke(); } };
    tuft(12, 169, 24, 1); tuft(31, 168, 13, 2); tuft(w - 9, 172, 25, 3); tuft(w - 27, 172, 14, 4); if (w > 520) { tuft(sx + 128, 164, 12, 5); tuft(sx + 520, 168, 17, 6); tuft(sx + 280, 166, 13, 7); }
  });
  const C2 = (k, a, b, n) => n ? b : a;
  const build = (W, H, u, k) => { const key = W + "|" + H + "|" + u; if (S && S.key === key) return S; const w = W / u, h = H / u, sx = Math.round(w * .365), q = 2 * u;
    const sun = make(R * 2 + 2, R * 2 + 2, q, (g) => { g.translate(R + 1, R + 1); g.fillStyle = lin(g, 0, -R, 0, R, [[0, "#fff6da"], [.45, "#ffe2ae"], [1, "#ffa583"]]); g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill(); g.save(); g.clip(); k.glow(g, -8, -12, R * 1.1, "#ffffff", .3); g.restore(); });
    const corona = [1, 2].map((s) => make(R * 5, R * 5, q, (g) => { const r = k.rng(s * 91); g.translate(R * 2.5, R * 2.5); const q2 = g.createRadialGradient(0, 0, R * .96, 0, 0, R * 2); q2.addColorStop(0, "rgba(255,250,240,.8)"); q2.addColorStop(.09, "rgba(214,226,255,.42)"); q2.addColorStop(.35, "rgba(140,165,255,.14)"); q2.addColorStop(1, "rgba(120,140,255,0)"); g.fillStyle = q2; g.beginPath(); g.arc(0, 0, R * 2, 0, 7); g.fill();
      for (let i = 0; i < 170; i++) { const a = r() * 6.283, l = R * (.12 + r() * r() * .5 + Math.pow(Math.abs(Math.cos(a - .35)), 4) * 1.05 * r()), b = (r() - .5) * .22; const e = g.createLinearGradient(Math.cos(a) * R, Math.sin(a) * R, Math.cos(a) * (R + l), Math.sin(a) * (R + l)); e.addColorStop(0, "rgba(236,241,255,.17)"); e.addColorStop(1, "rgba(170,190,255,0)"); g.fillStyle = e; const wd = .03 + r() * .075; g.beginPath(); g.moveTo(Math.cos(a - wd) * R * .97, Math.sin(a - wd) * R * .97); g.quadraticCurveTo(Math.cos(a) * (R + l * .5), Math.sin(a) * (R + l * .5), Math.cos(a + b) * (R + l), Math.sin(a + b) * (R + l)); g.quadraticCurveTo(Math.cos(a + wd) * (R + l * .5), Math.sin(a + wd) * (R + l * .5), Math.cos(a + wd) * R * .97, Math.sin(a + wd) * R * .97); g.fill(); } g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000"; g.beginPath(); g.arc(0, 0, R * .975, 0, 7); g.fill(); }));
    const spark = make(40, 40, q, (g) => { k.glow(g, 20, 20, 19, "#fff2dc", 1, false); g.fillStyle = "#fff"; for (const a of [0, Math.PI / 2]) { g.save(); g.translate(20, 20); g.rotate(a); g.beginPath(); g.moveTo(-19, 0); g.quadraticCurveTo(0, -.9, 19, 0); g.quadraticCurveTo(0, .9, -19, 0); g.fill(); g.restore(); } });
    const wisp = make(150, 14, q, (g) => { const r = k.rng(4); for (let i = 0; i < 26; i++) { const x = 26 + r() * 98, l = 14 + r() * 24, y = 7 + (r() - .5) * 7; g.fillStyle = "rgba(255,214,190,.13)"; g.beginPath(); g.moveTo(x - l, y); g.quadraticCurveTo(x, y - 2.6, x + l, y); g.quadraticCurveTo(x, y + 1.2, x - l, y); g.fill(); } });
    const r = k.rng(15), stars = []; for (let i = 0; i < 26 + w / 14; i++) stars.push([r() * w, 14 + r() * 70, .5 + r() * .6, r() * 6.28, .5 + r() * 1.4]);
    const rip = []; for (let i = 0; i < 34; i++) { const f = i / 34; rip.push([(r() - .5) * 74, WL + 3 + f * 42, 7 + r() * 17, r() * 6.28, .3 + r() * .5]); }
    const gl = []; for (let i = 0; i < 16 + w / 22; i++) { const f = r(); gl.push([r() * w, WL + 3 + f * 24, r() * 6.28, .4 + r() * .8, 1.5 + f * 4]); }
    return S = { key, w, h, sx, day: world(w, h, sx, q, 0, k), night: null, q, sun, corona, spark, wisp, stars, rip, gl }; };
  // the walk over the song: five short walks with rests. Feet stay planted, the body is always halfway between them. Returns [way gone, foot a, foot b, lift a, lift b]
  const WALKS = 5, stroll = (k, p, all) => { const D = all / WALKS; let gone = 0; for (let i = 0; i < WALKS; i++) { const f = (p - .085 - i * .168) / .024; if (f <= 0) break; if (f >= 1) { gone += D; continue; }
      const a1 = k.ease(f / .34), b1 = k.ease((f - .3) / .4), a2 = k.ease((f - .66) / .34), a = D * (a1 + a2) / 2, b = D * b1, c = (a + b) / 2; return [gone + c, a - c, b - c, Math.sin(Math.PI * a1) + Math.sin(Math.PI * a2), Math.sin(Math.PI * b1)]; }
    return [gone, 0, 0, 0, 0]; };
  // a person, feet at 0,0, facing right. kind 0 long dress, 1 jacket and trousers. fa, fb feet, la, lb lift, s arm swing, reach 0..1 hand held out
  const walker = (g, kind, fa, fb, la, lb, sway, c, rim, reach) => {
    const s = k01((fa - fb) / 5), hip = -9.2 + Math.abs(s) * .5, turn = sway * .22;
    g.fillStyle = c; g.strokeStyle = c; g.lineCap = "round"; g.lineJoin = "round";
    [[fa + .45, la], [fb - .45, lb]].forEach((q) => { const y = -.7 - q[1] * 1.1, kx = q[0] * .5 + .25 + q[1] * 1.5, ky = (hip + y) / 2 - q[1] * .3; g.lineWidth = kind ? 1.75 : 1.05; g.beginPath(); g.moveTo(turn + (q[0] > 0 ? .3 : -.3), hip); g.lineTo(kx, ky); g.lineTo(q[0], y); g.stroke(); g.beginPath(); g.moveTo(q[0] - .8, y - .5); g.lineTo(q[0] + .5, y - .5); g.quadraticCurveTo(q[0] + 1.9, y + .2, q[0] + 1.8, y + .7); g.lineTo(q[0] - .8, y + .7); g.fill(); });
    g.save(); g.translate(turn, hip + 9.2); g.rotate(reach * .03); g.beginPath();
    if (kind) { g.moveTo(-1.95, -7.6); g.quadraticCurveTo(-1.75, -11, -2.3, -14); g.quadraticCurveTo(-2.3, -15.5, -.7, -16); g.lineTo(.7, -16); g.quadraticCurveTo(2.2, -15.6, 2.05, -14); g.quadraticCurveTo(1.6, -11, 1.95, -7.7); g.quadraticCurveTo(0, -7.2, -1.95, -7.6); }
    else { const w = sway * 1.1; g.moveTo(-2.9 - w + Math.min(fa, fb) * .3, -2.3); g.bezierCurveTo(-2 - w * .5, -5.5, -1.9, -8.4, -.95, -11); g.quadraticCurveTo(-1.5, -13.4, -1.35, -14.4); g.quadraticCurveTo(-1, -15.4, 0, -15.6); g.quadraticCurveTo(1.2, -15.3, 1.25, -14.2); g.quadraticCurveTo(1.75, -13, .85, -11); g.bezierCurveTo(1.7, -8.6, 1.6, -5.6, 2.3 - w * .4 + Math.max(fa, fb) * .3, -2.5); g.quadraticCurveTo(0, -1.6, -2.9 - w + Math.min(fa, fb) * .3, -2.3); }
    g.fill();
    const hy = kind ? -18.1 : -17.6; g.fillRect(-.5, hy + 1, 1.05, 2.1); g.beginPath(); g.ellipse(.15, hy, 1.25, 1.55, .08, 0, 7); g.fill(); g.beginPath();
    if (kind) { g.moveTo(1.35, hy - .9); g.quadraticCurveTo(.8, hy - 2.3, -.5, hy - 1.95); g.quadraticCurveTo(-1.6, hy - 1.5, -1.25, hy + .7); g.lineTo(-.3, hy + .3); }
    else { const w = sway * .7; g.moveTo(1.2, hy - 1); g.quadraticCurveTo(.4, hy - 2.2, -.7, hy - 1.7); g.bezierCurveTo(-1.9, hy - .8, -1.3 - w * .3, hy + 1.6, -2.3 - w, hy + 4.4); g.quadraticCurveTo(-1.2 - w * .4, hy + 4.6, -.35, hy + 2.4); g.lineTo(.2, hy); }
    g.fill();
    // arms with elbows: the far one hangs, the near one is held out when they meet
    const sy = kind ? -15 : -14.6, arm = (hx, y, e) => { g.beginPath(); g.moveTo(kind ? hx * .1 : 0, sy); g.lineTo(hx * .5 - e, (sy + y) / 2 + .3); g.lineTo(hx, y); g.stroke(); }; g.lineWidth = kind ? 1.25 : .85;
    arm(-1.5 - s * 2.2, -8.9, .7); arm((1.4 + s * 2.2) * (1 - reach) + 3.75 * reach, -8.9 - reach * .9 + (kind ? 0 : .1), .3 * (1 - reach));
    g.strokeStyle = rim; g.lineWidth = .42; g.beginPath(); g.moveTo(-.5, hy - (kind ? 1.95 : 1.75)); g.quadraticCurveTo(.8, hy - 2.1, 1.35, hy - .7); g.moveTo(kind ? 1.1 : .8, kind ? -15.8 : -15.3); g.quadraticCurveTo(kind ? 2.3 : 1.5, kind ? -15.2 : -14.6, kind ? 1.9 : 1.15, -12.4); if (!kind) { g.moveTo(1.05, -10); g.quadraticCurveTo(1.6, -7, 1.75 - sway * .3 + Math.max(fa, fb) * .2, -4.2); } g.stroke(); g.restore(); };
  const k01 = (x) => Math.max(-1, Math.min(1, x));
  SC["feel-it-coming"] = {
    cd: "the-weeknd-the-highlights", song: /^i feel it coming/i,
    back(g, W, H, u, k) { const s = build(W, H, u, k); g.drawImage(s.day, 0, 0, W, H); },
    move(g, W, H, u, k, t, p) {
      const s = build(W, H, u, k), { w, h, sx } = s, b = k.beat(t, 93); p = k.cl(p, 0, 1); if (!s.night) s.night = world(w, h, sx, s.q, 1, k); g.scale(u, u);
      // the moon slides over; dark = how far the shadow has come, tot = full cover
      const m = k.ease(p / .86), off = 2.06 * R * (1 - m) - .075 * R * k.ease((p - .95) / .05), dark = k.ease((p - .1) / .72), tot = k.ease((p - .75) / .08), ux = .86, uy = -.51;
      if (dark > 0) { g.globalAlpha = dark; g.drawImage(s.night, 0, 0, w, h); }
      s.stars.forEach((e) => { const a = (.12 + .88 * dark) * (.5 + .5 * Math.sin(t * e[4] + e[3])) * (1 - e[1] / 120); if (a < .04 || Math.hypot(e[0] - sx, e[1] - CY) < R + 6 || (e[1] > 48 && Math.abs(e[0] - sx) > 70)) return; g.globalAlpha = a; g.fillStyle = "#eef2ff"; g.fillRect(e[0] - e[2] / 2, e[1] - e[2] / 2, e[2] * 1.2, e[2] * 1.2); });
      // soft rings that leave the sun on every fourth beat
      const beat4 = t * 93 / 240; g.strokeStyle = k.mix("#ffe9c8", "#b9ccff", dark); for (let i = 0; i < 3; i++) { const f = (((beat4 + i) / 3) % 1 + 1) % 1; g.globalAlpha = Math.sin(f * Math.PI) * .2 * (1 - f * .6); g.lineWidth = 1.6 - f; g.beginPath(); g.arc(sx, CY, R + 4 + f * 62, Math.PI * .86, Math.PI * 2.14); g.stroke(); }
      const ang = Math.atan2(uy, ux) + (off < 0 ? Math.PI : 0), pulse = 1 + .014 * b.hit;
      const disc = (al) => {
        if (tot > 0) { g.globalAlpha = tot * al * (.86 + .14 * b.hit); g.save(); g.scale(pulse, pulse); g.rotate(Math.sin(t * .05) * .06); g.drawImage(s.corona[0], -R * 2.5, -R * 2.5, R * 5, R * 5); g.rotate(Math.sin(t * .037 + 1) * .12); g.globalAlpha = tot * al * .55; g.drawImage(s.corona[1], -R * 2.5, -R * 2.5, R * 5, R * 5); g.restore(); }
        // the covered part of the sun is simply sky until the last light goes, as in a real eclipse
        const M = R * 1.012, d = Math.abs(off), mx = Math.cos(ang) * d, my = Math.sin(ang) * d, cA = d < .001 ? -2 : (d * d + R * R - M * M) / (2 * d * R);
        if (cA < 1) { g.save(); g.beginPath(); g.arc(0, 0, R + .2, 0, 7); g.clip(); g.globalAlpha = (.06 * dark + .94 * tot) * (al < 1 ? .8 : 1); g.fillStyle = "#0c0a28"; g.beginPath(); g.arc(mx, my, M, 0, 7); g.fill(); g.restore(); }
        g.globalAlpha = al; if (cA >= 1) g.drawImage(s.sun, -R - 1, -R - 1, R * 2 + 2, R * 2 + 2);
        else if (cA > -1) { const A = Math.acos(cA), B = Math.acos(k.cl((d * d + M * M - R * R) / (2 * d * M), -1, 1)); g.save(); g.beginPath(); g.arc(0, 0, R, ang + A, ang - A + Math.PI * 2); g.arc(mx, my, M, ang + Math.PI + B, ang + Math.PI - B, true); g.closePath(); g.clip(); g.drawImage(s.sun, -R - 1, -R - 1, R * 2 + 2, R * 2 + 2);
          g.strokeStyle = "#ff9a6e"; for (const q of [[5, .12], [2.6, .18], [1.1, .28]]) { g.globalAlpha = al * q[1]; g.lineWidth = q[0]; g.beginPath(); g.arc(mx, my, M, 0, 7); g.stroke(); } g.restore(); }
        // last and first bead of light
        const bead = Math.max(k.ease(1 - Math.abs(p - .812) / .04), k.ease((p - .955) / .03)); if (bead > 0) { const e = p < .9 ? -1 : 1, z = (17 + 2 * b.hit) * bead; g.globalAlpha = bead * al; g.drawImage(s.spark, e * ux * R * .985 - z, e * uy * R * .985 - z, z * 2, z * 2); }
      };
      g.save(); g.translate(sx, CY); disc(1); g.restore();
      for (let i = 0; i < 2 + w / 260; i++) { const x = (((i * 233 + t * (1.5 + i % 3 * .7)) % (w + 160)) + w + 160) % (w + 160) - 155; g.globalAlpha = .85 - .68 * dark; g.drawImage(s.wisp, x, 33 + (i * 17) % 30, 150, 11); }
      // mirrored sun, broken by slow ripples
      g.save(); g.beginPath(); g.rect(0, WL + .8, w, h - WL); g.clip(); g.save(); g.translate(sx, WL + (WL - CY) * SQ); g.scale(1, -SQ); disc(.74); g.restore();
      g.fillStyle = k.mix("#a0658f", "#232a68", dark); s.rip.forEach((e) => { const l = e[2] * (.7 + .3 * Math.sin(t * e[4] + e[3])); g.globalAlpha = .5; g.beginPath(); g.ellipse(sx + e[0] + Math.sin(t * .35 + e[3]) * 5, e[1], l, .35 + (e[1] - WL) * .013, 0, 0, 7); g.fill(); });
      g.fillStyle = k.mix("#fff0d0", "#cbdaff", dark); s.gl.forEach((e) => { const a = Math.sin(t * e[3] + e[2]); if (a < .2) return; g.globalAlpha = (a - .2) * .6; g.beginPath(); g.ellipse(e[0], e[1], e[4] * a, .35, 0, 0, 7); g.fill(); }); g.restore();
      // the two, drawing nearer
      const near = k.ease((p - .8) / .05), body = k.mix("#2b1546", "#0c0a26", dark), rim = k.mix("#fff0cc", "#dbe5ff", dark), away = 66, bt = t * 93 / 60 * Math.PI / 2;
      const pair = [-1, 1].map((d) => { const q = stroll(k, p - (d > 0 ? .005 : 0), away / FS), rest = 1 - Math.min(1, Math.abs(q[1]) + q[3] + q[4]); return { d, x: sx + d * (3.7 * FS + away - q[0] * FS), q, sway: Math.sin(bt + (d > 0 ? .5 : 0)) * (.35 + .65 * rest) }; });
      const two = () => pair.forEach((e) => { g.save(); g.translate(e.x, 0); g.scale(-e.d * FS, FS); walker(g, e.d > 0 ? 1 : 0, e.q[1], e.q[2], e.q[3], e.q[4], e.sway, body, rim, near); g.restore(); });
      g.fillStyle = "#1c1040"; pair.forEach((e) => { g.globalAlpha = .28; g.beginPath(); g.ellipse(e.x + e.d * 2, 124, 7.5, 1, 0, 0, 7); g.fill(); g.globalAlpha = .45; g.beginPath(); g.ellipse(e.x, 123.9, 3.6, .6, 0, 0, 7); g.fill(); });
      g.globalAlpha = .5; g.save(); g.translate(0, WL + 1.2); g.scale(1, -SQ); two(); g.restore(); g.globalAlpha = 1; g.save(); g.translate(0, 123.9); two(); g.restore();
      // a glint wandering on the polished ball
      g.globalAlpha = .35 + .4 * b.hit; const z = 4 + 1.5 * b.hit; g.drawImage(s.spark, sx + 190.5 - z, 142 - z, z * 2, z * 2); g.globalAlpha = 1;
    } };
}
