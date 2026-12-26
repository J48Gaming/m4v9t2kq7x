// Original drawing; no cover art, logos, characters or lyrics.
{
  // lengths are in units of u: the scene scales the canvas first. Light: small sun behind and to the right, sinking; later the base lights itself
  const cache = new Map(), TAU = Math.PI * 2;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const E = (g, x, y, a, b, r) => { g.beginPath(); g.ellipse(x, y, a, b, r || 0, 0, TAU); g.fill(); };
  const P = (g, ...a) => { g.beginPath(); for (let i = 0; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); };
  const G = (g, x0, y0, x1, y1, ...c) => { const q = g.createLinearGradient(x0, y0, x1, y1); c.forEach((v, i) => q.addColorStop(i / (c.length - 1), v)); return q; };
  const RR = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  // day, sunset, night
  const T = [
    { far: "#e6a08c", far2: "#cf7f6c", mid: "#c4634c", midHi: "#eda283", gr: ["#d97a55", "#c25a3c", "#7e2c28"], hi: "#ffc79c", lo: "#8a3529", hull: "#fbeae4", shade: "#c9969c", deep: "#7a4a58", rim: "#fffaf0", pink: "#f07fb0", glass: ["#d6eef0", "#9fc6d2"], floor: "#b98a94", plant: ["#4f8f7c", "#76b894"], win: "#7fb0c4", near: "#4d1a20", len: 1 },
    { far: "#b0647c", far2: "#944c6a", mid: "#7f3a54", midHi: "#d58a96", gr: ["#a9505a", "#813548", "#3c1529"], hi: "#f2aeb0", lo: "#54203a", hull: "#cfadc4", shade: "#86608a", deep: "#4a2f56", rim: "#e4f6ff", pink: "#e8649f", glass: ["#a9c4e0", "#6a6fa6"], floor: "#7d5478", plant: ["#2f6670", "#5da39c"], win: "#ffb9d2", near: "#260d20", len: 2.1 },
    { far: "#4c2c5a", far2: "#3d234e", mid: "#331d44", midHi: "#6d4470", gr: ["#5a2c4c", "#3c1d3a", "#170b1c"], hi: "#94567c", lo: "#1f1028", hull: "#8776a6", shade: "#4b3c6c", deep: "#241a3c", rim: "#b8dcff", pink: "#ff6fb4", glass: ["#ff9fce", "#8a4a94"], floor: "#d8629a", plant: ["#5a2e68", "#a3548e"], win: "#ffe0c0", near: "#0d0714", len: 0 }];
  const ridge = (x, a, s) => a * (.5 + .28 * Math.sin(x * .019 + s) + .16 * Math.sin(x * .043 + s * 2.3) + .06 * Math.sin(x * .11 + s));
  const shadow = (g, c, x, y, a, b) => { g.save(); g.fillStyle = c.near; if (c.len) { g.globalAlpha = .13; E(g, x - a * .32 * c.len, y + b * .55, a * (1 + .22 * c.len), b * 1.1); g.globalAlpha = .24; E(g, x - a * .14 * c.len, y + b * .3, a * (1 + .1 * c.len), b * .85); } g.globalAlpha = .5; E(g, x, y + .4, a * 1.02, b * .62); g.restore(); };

  // glass dome on a white ring. x, y = centre of the foot, r = half width
  const dome = (g, k, c, L, x, y, r, seed) => {
    const R = k.rng(seed), H = r * .92, ry = r * .2, b = y - r * .16;
    shadow(g, c, x, y, r * 1.1, ry * 1.15);
    const shell = () => { g.beginPath(); g.moveTo(x - r, b); g.bezierCurveTo(x - r, b - H * .74, x - r * .56, b - H, x, b - H); g.bezierCurveTo(x + r * .56, b - H, x + r, b - H * .74, x + r, b); g.ellipse(x, b, r, ry, 0, 0, Math.PI); g.closePath(); };
    g.save(); shell(); g.clip();
    g.fillStyle = G(g, 0, b - H, 0, b + ry, c.glass[1], c.glass[0]); g.globalAlpha = L === 2 ? 1 : .9; g.fillRect(x - r, b - H, r * 2, H + ry + 1); g.globalAlpha = 1;
    if (L) k.glow(g, x, b - H * .28, r * .95, L === 2 ? "#ffd2b0" : "#ff9cc4", L === 2 ? .75 : .4);
    g.fillStyle = c.floor; E(g, x, b, r, ry); g.fillStyle = k.col(c.hull, .3); E(g, x, b + ry * .1, r * .55, ry * .5);
    // garden inside
    const n = Math.round(r / 5);
    for (let i = 0; i < n; i++) { const a = -1 + 2 * (i + .5) / n, px = x + a * r * .82, py = b - ry * .5 * Math.sqrt(1 - a * a) + 1, s = r * (.13 + R() * .1); g.fillStyle = c.plant[i % 2]; for (let j = 0; j < 5; j++) E(g, px + (R() - .5) * s * 1.5, py - s * (.4 + R() * .9), s * .5, s * .42); }
    const tree = (tx, ty, s) => { g.strokeStyle = c.deep; g.lineWidth = s * .09; g.lineCap = "round"; g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(tx + s * .1, ty - s * .5, tx + s * .02, ty - s); g.stroke(); g.lineWidth = s * .1; for (let i = 0; i < 9; i++) { const a = -Math.PI * (.02 + .96 * i / 8), d = s * (.52 + .1 * (i % 2)); g.strokeStyle = c.plant[i % 3 ? 0 : 1]; g.beginPath(); g.moveTo(tx + s * .02, ty - s); g.quadraticCurveTo(tx + Math.cos(a) * d * .6, ty - s + Math.sin(a) * d * .7 - s * .1, tx + Math.cos(a) * d, ty - s + Math.sin(a) * d * .45 + s * .2); g.stroke(); } g.fillStyle = c.hull; P(g, tx - s * .16, ty - s * .12, tx + s * .16, ty - s * .12, tx + s * .11, ty + s * .1, tx - s * .11, ty + s * .1); g.fillStyle = c.pink; g.fillRect(tx - s * .15, ty - s * .12, s * .3, s * .05); };
    if (r > 30) { tree(x - r * .42, b + ry * .1, r * .5); tree(x + r * .5, b + ry * .05, r * .4);
      // round lamp on a stem, sofa and low table
      g.strokeStyle = c.shade; g.lineWidth = .7; g.beginPath(); g.moveTo(x + 2, b - H); g.lineTo(x + 2, b - H * .62); g.stroke(); if (L) k.glow(g, x + 2, b - H * .56, r * .4, "#ffe2b8", .28 * L); g.fillStyle = L ? "#fff1d6" : c.hull; E(g, x + 2, b - H * .56, r * .095, r * .085);
      g.fillStyle = c.pink; RR(g, x - r * .2, b - r * .15, r * .42, r * .13, 2); g.fillStyle = k.mix(c.pink, c.deep, .3); RR(g, x - r * .24, b - r * .07, r * .5, r * .1, 2); g.fillStyle = c.deep; g.fillRect(x - r * .19, b + r * .03, 1, 1.6); g.fillRect(x + r * .19, b + r * .03, 1, 1.6); }
    else tree(x - r * .1, b + ry * .1, r * .55);
    // ribs
    g.strokeStyle = k.col(c.hull, L === 2 ? .5 : .75); g.lineWidth = r > 30 ? .8 : .6;
    for (const m of [.36, .74]) { g.beginPath(); g.ellipse(x, b, r * m, H, 0, Math.PI, TAU); g.stroke(); }
    for (const m of [.36, .7]) { const ww = r * Math.sqrt(1 - Math.pow(m, 2.3)), yy = b - H * m; g.beginPath(); g.ellipse(x, yy, ww, ry * (1 - m) * .9, 0, 0, Math.PI); g.stroke(); }
    // gloss: long soft reflection left, sun side edge right
    g.fillStyle = G(g, x - r, b - H, x - r * .2, b, "rgba(255,255,255,.62)", "rgba(255,255,255,.04)"); g.beginPath(); g.moveTo(x - r * .86, b - H * .16); g.bezierCurveTo(x - r * .84, b - H * .62, x - r * .5, b - H * .88, x - r * .16, b - H * .93); g.bezierCurveTo(x - r * .5, b - H * .76, x - r * .68, b - H * .5, x - r * .7, b - H * .14); g.fill();
    g.fillStyle = "rgba(255,255,255," + (L === 2 ? .3 : .6) + ")"; E(g, x + r * .5, b - H * .7, r * .1, r * .03, .75); E(g, x + r * .64, b - H * .54, r * .035, r * .02, .9);
    g.restore();
    g.strokeStyle = G(g, x - r, 0, x + r, 0, k.col(c.rim, .25), k.col(c.rim, .35), k.col(c.rim, .98)); g.lineWidth = 1.1; g.beginPath(); g.moveTo(x - r, b); g.bezierCurveTo(x - r, b - H * .74, x - r * .56, b - H, x, b - H); g.bezierCurveTo(x + r * .56, b - H, x + r, b - H * .74, x + r, b); g.stroke();
    // ring
    const h2 = r * .16; g.beginPath(); g.ellipse(x, b, r * 1.04, ry, 0, Math.PI, 0, true); g.lineTo(x + r * 1.04, b + h2); g.ellipse(x, b + h2, r * 1.04, ry, 0, 0, Math.PI); g.closePath(); g.fillStyle = G(g, x - r, 0, x + r, 0, c.deep, c.shade, c.hull, c.hull); g.fill();
    g.lineWidth = r * .035; g.strokeStyle = c.pink; g.beginPath(); g.ellipse(x, b + h2 * .82, r * 1.04, ry, 0, .02, Math.PI - .02); g.stroke();
    g.lineWidth = .8; g.strokeStyle = k.col(c.rim, .85); g.beginPath(); g.ellipse(x, b, r * 1.04, ry, 0, .05, Math.PI * .8); g.stroke();
    for (let i = 1; i < 9; i++) { const a = Math.PI * i / 9, wx = x + Math.cos(a) * r * 1.04, wy = b + Math.sin(a) * ry + h2 * .42, s = Math.sin(a); g.fillStyle = c.win; E(g, wx, wy, r * .034 * (.4 + s * .6), r * .036); }
  };
  const tube = (g, k, c, x0, x1, y, h) => { shadow(g, c, (x0 + x1) / 2, y, (x1 - x0) / 2, 2.4); g.fillStyle = G(g, 0, y - h, 0, y, c.rim, c.hull, c.shade, c.deep); RR(g, x0, y - h, x1 - x0, h, 2); for (let x = x0 + 4; x < x1 - 2; x += 5) { g.fillStyle = k.col(c.deep, .35); g.fillRect(x, y - h, .8, h); } };
  // cylinder home on short legs
  const cabin = (g, k, c, L, x, y, w, h) => {
    shadow(g, c, x, y, w * .54, 4); g.fillStyle = c.deep; for (const d of [-.36, -.06, .3]) g.fillRect(x + w * d, y - 5, 2, 5);
    g.fillStyle = G(g, 0, y - h - 4, 0, y - 4, c.rim, c.hull, c.shade, c.deep); RR(g, x - w / 2, y - h - 4, w, h, h * .42); g.fillStyle = c.pink; g.fillRect(x - w * .3, y - h - 4, 2.6, h); g.fillRect(x + w * .3, y - h - 4, 1.2, h);
    for (let i = 0; i < 3; i++) { const q = x - w * .14 + i * w * .16; g.fillStyle = c.deep; E(g, q, y - h * .58 - 4, 2.9, 2.9); g.fillStyle = c.win; E(g, q, y - h * .58 - 4, 2.2, 2.2); if (L) k.glow(g, q, y - h * .58 - 4, 7, "#ffcfa8", .22 * L); }
    g.fillStyle = k.col("#ffffff", .5); RR(g, x - w * .38, y - h - 2.6, w * .76, 1, .5); };
  const panels = (g, k, c, L, x, y, s) => { shadow(g, c, x, y, 13 * s, 2.4 * s); g.fillStyle = c.deep; g.fillRect(x - .8 * s, y - 9 * s, 1.6 * s, 9 * s); g.fillStyle = c.hull; P(g, x - 13 * s, y - 5 * s, x + 11 * s, y - 5 * s, x + 14 * s, y - 16 * s, x - 9 * s, y - 16 * s); g.fillStyle = G(g, x - 12 * s, y, x + 13 * s, y - 16 * s, ["#3a5f92", "#3a3a72", "#231f4a"][L], ["#a6d8ec", "#86a8dc", "#4a4a84"][L]); P(g, x - 12 * s, y - 5.7 * s, x + 10.5 * s, y - 5.7 * s, x + 13 * s, y - 15.3 * s, x - 8.4 * s, y - 15.3 * s); g.strokeStyle = k.col(c.hull, .5); g.lineWidth = .4; for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(x + (-12 + 4.5 * i) * s, y - 5.7 * s); g.lineTo(x + (-8.4 + 4.3 * i) * s, y - 15.3 * s); g.stroke(); } g.beginPath(); g.moveTo(x - 10.2 * s, y - 10.5 * s); g.lineTo(x + 11.8 * s, y - 10.5 * s); g.stroke(); };
  const rock = (g, c, x, y, s, R) => { shadow(g, c, x, y, s, s * .3); const a = .5 + R() * .3; g.fillStyle = c.lo; P(g, x - s, y, x - s * .8, y - s * .4, x - s * .2, y - s * a, x + s * .45, y - s * a * .9, x + s * .95, y - s * .25, x + s, y + s * .08, x, y + s * .16); g.fillStyle = c.gr[0]; P(g, x - s * .2, y - s * a, x + s * .45, y - s * a * .9, x + s * .95, y - s * .25, x + s * .3, y - s * .36); g.fillStyle = c.hi; g.globalAlpha = .7; P(g, x - s * .2, y - s * a, x + s * .45, y - s * a * .9, x + s * .95, y - s * .25, x + s * .42, y - s * a * .74); g.globalAlpha = 1; };
  const lander = (g, k, c, L, x, y) => { shadow(g, c, x, y, 20, 4.5); g.strokeStyle = c.deep; g.lineWidth = 1.8; g.lineCap = "round"; for (const d of [-1, 1]) { g.beginPath(); g.moveTo(x + d * 7, y - 17); g.lineTo(x + d * 17, y - 1); g.moveTo(x + d * 8, y - 10); g.lineTo(x + d * 13.4, y - 7); g.stroke(); g.fillStyle = c.shade; E(g, x + d * 17, y - .6, 3.4, 1.1); } g.fillStyle = c.deep; P(g, x - 4, y - 12, x + 4, y - 12, x + 6, y - 6, x - 6, y - 6);
    g.fillStyle = G(g, x - 12, 0, x + 12, 0, c.deep, c.shade, c.hull, c.rim); g.beginPath(); g.moveTo(x - 11, y - 12); g.lineTo(x + 11, y - 12); g.bezierCurveTo(x + 11, y - 32, x + 6, y - 45, x, y - 51); g.bezierCurveTo(x - 6, y - 45, x - 11, y - 32, x - 11, y - 12); g.fill(); g.fillStyle = k.col(c.pink, .9); g.beginPath(); g.moveTo(x - 5.4, y - 44); g.quadraticCurveTo(x, y - 42, x + 5.4, y - 44); g.quadraticCurveTo(x + 3, y - 48.6, x, y - 51); g.quadraticCurveTo(x - 3, y - 48.6, x - 5.4, y - 44); g.fill(); g.fillRect(x - 11, y - 16, 22, 2); g.fillStyle = c.deep; E(g, x, y - 33, 4, 4); g.fillStyle = c.win; E(g, x, y - 33, 3, 3); if (L) k.glow(g, x, y - 33, 13, "#ffcfa8", .25 * L); g.fillStyle = k.col(c.deep, .6); g.fillRect(x - 2.6, y - 25, 5.2, 9); };

  const land = (g, k, s, L) => {
    const { w, h, hy, cx, px, py } = s, c = T[L], R = k.rng(12);
    // shield volcano and table mountains
    g.fillStyle = G(g, 0, hy - 30, 0, hy + 4, c.far, k.mix(c.far, c.far2, .5)); g.globalAlpha = .75; g.beginPath(); g.moveTo(cx - 210, hy + 4); g.bezierCurveTo(cx - 100, hy - 6, cx - 60, hy - 30, cx - 26, hy - 32); g.lineTo(cx - 8, hy - 32); g.bezierCurveTo(cx + 30, hy - 30, cx + 90, hy - 5, cx + 190, hy + 4); g.fill(); g.globalAlpha = 1;
    for (const m of [[-272, 60, 25], [-205, 30, 15], [-100, 38, 18], [196, 66, 23], [252, 26, 13], [352, 90, 28], [440, 34, 17], [520, 70, 23]]) { const x = cx + m[0], a = m[1], t = hy - m[2]; g.fillStyle = G(g, 0, t, 0, hy + 5, c.far2, c.far); g.beginPath(); g.moveTo(x - a * .74, hy + 6); g.lineTo(x - a * .52, hy - m[2] * .4); g.lineTo(x - a * .44, t + 1); g.lineTo(x - a * .1, t); g.lineTo(x + a * .3, t + .8); g.lineTo(x + a * .42, t + 2); g.lineTo(x + a * .5, hy - m[2] * .42); g.lineTo(x + a * .8, hy + 6); g.fill();
      g.fillStyle = k.col(c.midHi, .55); P(g, x + a * .3, t + .8, x + a * .42, t + 2, x + a * .5, hy - m[2] * .42, x + a * .72, hy + 3, x + a * .44, hy + 3, x + a * .34, hy - m[2] * .4); g.fillStyle = k.col(c.mid, .3); for (let j = 1; j < 4; j++) g.fillRect(x - a * .45, t + m[2] * .13 * j + 1, a * .8, .8); for (let j = 0; j < 7; j++) g.fillRect(x - a * .42 + R() * a * .74, t + 2, .8, m[2] * (.3 + R() * .3)); }
    // far dunes with a sunny and a shaded side
    [[9, 1.4, c.far2, -1], [8, 4.1, c.mid, 5]].forEach((d, i) => { const Y = (x) => hy + d[3] - ridge(x - cx, d[0], d[1]) + 3; g.fillStyle = G(g, 0, hy - 6, 0, hy + 16, d[2], k.mix(d[2], c.gr[0], .7)); g.beginPath(); g.moveTo(-2, hy + 30); for (let x = -2; x <= w + 4; x += 3) g.lineTo(x, Y(x)); g.lineTo(w + 4, hy + 30); g.fill(); g.strokeStyle = k.col(c.midHi, .6); g.lineWidth = .8; g.beginPath(); for (let x = -2; x <= w + 4; x += 3) g.lineTo(x, Y(x) + .3); g.stroke(); });
    // plain
    g.fillStyle = G(g, 0, hy + 9, 0, h, ...c.gr); g.beginPath(); g.moveTo(-2, h + 2); for (let x = -2; x <= w + 4; x += 4) g.lineTo(x, hy + 11 + Math.sin((x - cx) * .021) * 1.6 + Math.sin((x - cx) * .05) * .7); g.lineTo(w + 4, h + 2); g.fill();
    // wind ripples, grit
    for (let i = 0; i < w * .42; i++) { const v = Math.pow(R(), 1.2), y = hy + 14 + v * (h - hy - 16), x = R() * w, l = (6 + R() * 22) * (.4 + v); g.strokeStyle = R() < .5 ? c.hi : c.lo; g.globalAlpha = (L === 2 ? .12 : .2) + R() * .16; g.lineWidth = .4 + v * .7; g.beginPath(); g.moveTo(x - l / 2, y); g.quadraticCurveTo(x, y - 1.6 * (.4 + v), x + l / 2, y + .4); g.stroke(); } g.globalAlpha = 1;
    for (let i = 0; i < w * .5; i++) { const v = R(), y = hy + 14 + v * (h - hy - 14), a = .35 + v * R() * 1.3, x = R() * w; g.fillStyle = c.lo; g.globalAlpha = .55; E(g, x - a * .3, y, a * 1.2, a * .5); g.fillStyle = c.hi; g.globalAlpha = .5; E(g, x + a * .3, y - a * .3, a * .5, a * .3); } g.globalAlpha = 1;
    // craters
    for (const d of [[-196, 50, 17], [262, 52, 20], [430, 50, 24], [66, 60, 9]]) { const x = cx + d[0], y = hy + d[1], a = d[2]; g.fillStyle = k.col(c.hi, .4); E(g, x, y, a, a * .2); g.fillStyle = k.col(c.lo, .75); E(g, x + a * .03, y + .5, a * .88, a * .15); g.fillStyle = k.col(c.gr[1], .8); E(g, x - a * .1, y + a * .06, a * .66, a * .085); }
    // rover tracks
    g.strokeStyle = k.col(c.lo, .45); g.lineWidth = 1.2; g.setLineDash([1.6, 1]); for (const o of [0, 4.4]) { g.beginPath(); g.moveTo(s.rx - 90, s.ry - 21 + o * .5); g.bezierCurveTo(s.rx - 62, s.ry - 6 + o, s.rx - 50, s.ry - 2.5 + o * .6, s.rx - 12, s.ry - 2.5 + o * .6); g.lineTo(s.rx + 60, s.ry - 2.5 + o * .6); g.stroke(); } g.setLineDash([]);
    // light spilled on the sand at night
    if (L) { g.save(); g.translate(cx, hy + 40); g.scale(1, .24); k.glow(g, 0, 0, 125, "#ff6fb0", .2 * L); k.glow(g, -84, -10, 60, "#ff9fb0", .16 * L); g.translate(px - cx, (py - hy - 40) / .24); k.glow(g, 0, 0, 80, "#ff7fc0", .17 * L); g.restore(); }
    // left of the base: long greenhouse, solar field
    for (const d of [[-216, 25, .62], [-186, 25, .62], [-156, 25, .62], [-222, 38, .95], [-176, 38, .95]]) panels(g, k, c, L, cx + d[0], hy + d[1], d[2]);
    { const x = cx - 285, y = hy + 34; shadow(g, c, x, y, 34, 5); g.fillStyle = G(g, 0, y - 20, 0, y, c.glass[1], c.glass[0]); g.beginPath(); g.moveTo(x - 32, y); g.lineTo(x - 32, y - 10); g.quadraticCurveTo(x - 31, y - 20, x - 22, y - 20); g.lineTo(x + 22, y - 20); g.quadraticCurveTo(x + 31, y - 20, x + 32, y - 10); g.lineTo(x + 32, y); g.fill(); for (let i = 0; i < 26; i++) { g.fillStyle = c.plant[i % 2]; E(g, x - 28 + i * 2.25, y - 4 - R() * 4, 2, 2.6); } if (L) k.glow(g, x, y - 8, 34, "#ff8fc4", .3 * L); g.strokeStyle = k.col(c.hull, .75); g.lineWidth = .8; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(x + i * 9, y); g.lineTo(x + i * 9, y - 20); g.stroke(); } g.fillStyle = c.hull; g.fillRect(x - 33, y - 3, 66, 3.6); g.fillStyle = c.pink; g.fillRect(x - 33, y - 1, 66, 1); g.fillStyle = k.col("#ffffff", .5); RR(g, x - 24, y - 18.4, 46, 1.2, .6); }
    // main cluster
    cabin(g, k, c, L, cx + 64, hy + 23, 44, 18);
    tube(g, k, c, cx - 66, cx - 48, hy + 31, 9); dome(g, k, c, L, cx - 86, hy + 31, 25, 4);
    dome(g, k, c, L, cx, hy + 33, 54, 9);
    { // airlock in front, path to the dance pad
      const x = cx + 26, y = hy + 44; g.fillStyle = k.col(c.hi, L === 2 ? .22 : .3); g.beginPath(); g.moveTo(x - 7, y); g.quadraticCurveTo(x + 14, y + 11, px - 38, py - 1); g.lineTo(px - 40, py + 5); g.quadraticCurveTo(x, y + 15, x - 13, y + 1); g.fill();
      shadow(g, c, x, y, 12, 2.6); g.fillStyle = G(g, x - 10, 0, x + 10, 0, c.shade, c.hull, c.rim); g.beginPath(); g.moveTo(x - 10, y); g.lineTo(x - 10, y - 10); g.arc(x, y - 10, 10, Math.PI, 0); g.lineTo(x + 10, y); g.fill(); g.fillStyle = c.pink; g.beginPath(); g.arc(x, y - 10, 8, Math.PI, 0); g.lineTo(x + 8, y - .6); g.lineTo(x - 8, y - .6); g.fill(); g.fillStyle = c.deep; g.beginPath(); g.arc(x, y - 10, 6.4, Math.PI, 0); g.lineTo(x + 6.4, y - .6); g.lineTo(x - 6.4, y - .6); g.fill(); g.fillStyle = c.win; g.globalAlpha = .9; E(g, x, y - 10.5, 3.4, 3.2); g.globalAlpha = 1; g.fillStyle = c.shade; g.fillRect(x - .4, y - 6, .8, 5.4); if (L) k.glow(g, x, y - 8, 17, "#ffb8d0", .24 * L); }
    // right side in the wide view: water tanks, lander, a second small colony
    for (const d of [[268, 21, .8], [284, 23, .9]]) { const x = cx + d[0], y = hy + d[1], z = d[2]; shadow(g, c, x, y, 8 * z, 2); g.fillStyle = G(g, x - 8, 0, x + 8, 0, c.deep, c.shade, c.hull, c.rim); RR(g, x - 7 * z, y - 21 * z, 14 * z, 21 * z, 5 * z); g.fillStyle = k.col("#8fd4f0", L === 2 ? .5 : .9); g.fillRect(x - 7 * z, y - 9 * z, 14 * z, 2.4 * z); }
    lander(g, k, c, L, cx + 322, hy + 36);
    tube(g, k, c, cx + 440, cx + 500, hy + 22, 6); dome(g, k, c, L, cx + 432, hy + 23, 17, 21); dome(g, k, c, L, cx + 478, hy + 25, 27, 33); cabin(g, k, c, L, cx + 524, hy + 24, 34, 14);
    // dance pad: polished disc
    shadow(g, c, px, py + 3, 45, 9.5); g.fillStyle = G(g, px - 44, 0, px + 44, 0, c.deep, c.shade, c.hull); g.beginPath(); g.ellipse(px, py, 44, 9, 0, Math.PI, 0, true); g.lineTo(px + 44, py + 3.6); g.ellipse(px, py + 3.6, 44, 9, 0, 0, Math.PI); g.fill();
    g.fillStyle = G(g, px - 44, py + 6, px + 40, py - 8, ["#c98aa6", "#7c4a80", "#46306c"][L], ["#f6bfd0", "#c987b0", "#8a5a9c"][L], ["#fff3f4", "#cfe6fb", "#86b2dc"][L]); E(g, px, py, 44, 9); g.save(); g.beginPath(); g.ellipse(px, py, 42, 8.4, 0, 0, TAU); g.clip(); g.strokeStyle = k.col("#ffffff", .3); g.lineWidth = .6; for (const m of [.33, .66]) { g.beginPath(); g.ellipse(px, py, 44 * m, 9 * m, 0, 0, TAU); g.stroke(); } for (let i = 0; i < 6; i++) { const a = i * Math.PI / 6 + .26; g.beginPath(); g.moveTo(px - Math.cos(a) * 44, py - Math.sin(a) * 9); g.lineTo(px + Math.cos(a) * 44, py + Math.sin(a) * 9); g.stroke(); } g.fillStyle = k.col("#ffffff", .2); P(g, px + 2, py - 10, px + 13, py - 10, px + 1, py + 10, px - 14, py + 10); P(g, px + 17, py - 10, px + 20, py - 10, px + 9, py + 10, px + 5, py + 10); g.restore();
    // rocks, then the dark near edge
    for (const d of [[-128, 46, 5], [-119, 48, 3], [-50, 58, 4], [72, 64, 3], [185, 24, 2.4], [208, 26, 3.4], [-262, 54, 6], [-150, 62, 4], [246, 40, 4], [360, 52, 7], [372, 55, 4], [404, 32, 3], [540, 44, 5], [566, 47, 7]]) rock(g, c, cx + d[0], hy + d[1], d[2], R);
    g.fillStyle = G(g, 0, h - 20, 0, h, k.mix(c.near, c.gr[2], .45), c.near); g.beginPath(); g.moveTo(-2, h + 2); for (let x = -2; x <= w + 4; x += 4) { const e = Math.min(Math.abs(x), Math.abs(w - x)); g.lineTo(x, h - 5 - 15 * Math.exp(-e / 34) - Math.sin(x * .031 + 1) * 2 - Math.sin(x * .08) * .8); } g.lineTo(w + 4, h + 2); g.fill();
    g.strokeStyle = k.col(c.hi, L === 2 ? .25 : .4); g.lineWidth = .7; g.beginPath(); for (let x = -2; x <= w + 4; x += 4) { const e = Math.min(Math.abs(x), Math.abs(w - x)); g.lineTo(x, h - 5 - 15 * Math.exp(-e / 34) - Math.sin(x * .031 + 1) * 2 - Math.sin(x * .08) * .8); } g.stroke();
  };
  // six wheeled rover, wheels are drawn live. foot at 0,0 facing right
  const rover = (g, k, L) => { const c = T[L]; g.strokeStyle = c.deep; g.lineWidth = 1.4; g.lineCap = "round"; g.beginPath(); g.moveTo(-13, -4); g.lineTo(-6, -9); g.lineTo(0, -4); g.moveTo(-2, -9); g.lineTo(8, -9); g.lineTo(13, -4); g.stroke();
    g.fillStyle = G(g, 0, -17, 0, -8, c.hull, c.shade); RR(g, -16, -16, 31, 8, 2.4); g.fillStyle = c.pink; g.fillRect(-16, -11.4, 31, 1.6); g.fillStyle = c.rim; RR(g, -15, -16.2, 29, 1, .5);
    g.fillStyle = G(g, 0, -27, 0, -16, c.glass[1], c.glass[0]); g.beginPath(); g.moveTo(-1, -16); g.bezierCurveTo(-1, -25, 5, -27, 8, -26); g.bezierCurveTo(13, -25, 14, -20, 14, -16); g.fill(); g.strokeStyle = k.col(c.rim, .9); g.lineWidth = .7; g.beginPath(); g.moveTo(8, -26); g.bezierCurveTo(13, -25, 14, -20, 14, -16); g.stroke(); g.fillStyle = c.deep; E(g, 5, -19.4, 1.6, 1.8); RR(g, 3, -18.4, 4, 3, 1); g.fillStyle = "rgba(255,255,255,.5)"; E(g, 3.4, -22.6, .8, 2, .5);
    g.fillStyle = c.shade; RR(g, -14.5, -20.4, 5.6, 4.6, .8); g.fillStyle = k.mix(c.hull, c.pink, .4); RR(g, -8, -19.2, 5, 3.4, .8); g.strokeStyle = c.shade; g.lineWidth = .7; g.beginPath(); g.moveTo(-12, -20); g.lineTo(-12, -31); g.stroke(); g.fillStyle = L ? "#ffe6c4" : c.hull; E(g, 15, -12.6, 1.1, 1.5); };

  const sprites = (g, k, W, H, u) => {
    const m = g.getTransform(), q = Math.min(4.3, Math.max(.8, Math.hypot(m.a, m.b))), key = [W, H, u, q.toFixed(3)].join(); let s = cache.get(key); if (s) return s;
    const w = W / u, h = H / u, hy = h - 74, cx = w > 600 ? w * .355 : Math.min(128, w * .328), top = hy - 34;
    s = { w, h, hy, cx, q, top, px: cx + 118, py: hy + 47, rx: Math.min(cx + 206, w > 600 ? 1e4 : w - 38), ry: hy + 55, dx: Math.min(cx + 172, w - 60) };
    s.land = [0, 1, 2].map((L) => make(w, h - top, q, (o) => { o.translate(0, -top); land(o, k, s, L); }));
    s.rover = [0, 1, 2].map((L) => make(40, 34, q, (o) => { o.translate(20, 33); rover(o, k, L); }));
    const R = k.rng(77); s.tw = []; for (let i = 0; i < Math.min(30, w / 18); i++) s.tw.push([R() * w, 18 + R() * (hy - 34), .5 + R() * .5, R() * 6, .7 + R() * 1.1, R() < .4]);
    s.stars = make(w, hy, q, (o) => { // milky band falling to the right, then stars
      for (let i = 0; i < 60; i++) { const f = R(), x = w * f, y = 20 + (hy - 40) * (.5 + .45 * Math.sin(f * 4.2 + 2.4)) + (R() - .5) * 18; o.save(); o.translate(x, y); o.scale(2.2, .7); k.glow(o, 0, 0, 12 + R() * 16, R() < .5 ? "#a06ac0" : "#e07ab0", .06); o.restore(); }
      for (let i = 0; i < w * .75; i++) { const x = R() * w, near = R() < .45, y = near ? 20 + (hy - 40) * (.5 + .45 * Math.sin(x / w * 4.2 + 2.4)) + (R() - .5) * 22 : R() * hy, a = R(); o.globalAlpha = (.2 + a * .7) * k.cl((hy - 6 - y) / 34, 0, 1); o.fillStyle = a > .8 ? "#ffd0e6" : a > .5 ? "#cfeaff" : "#fff"; E(o, x, y, .25 + a * a * .5, .25 + a * a * .5); } });
    s.cloud = make(150, 26, q, (o) => { for (let i = 0; i < 34; i++) { const f = R(), v = R(); o.save(); o.translate(20 + f * 110, 13 + Math.sin(f * 5) * 4 + (v - .5) * 7); o.rotate(-.06); o.scale(5.5, .32); k.glow(o, 0, 0, 2.4 + R() * 3.4 * Math.sin(f * Math.PI), "#ffffff", .28, false); o.restore(); } });
    s.puff = make(24, 24, q, (o) => k.glow(o, 12, 12, 12, "#e99a80", .9, false)); s.lamp = [["#ff86c4"], ["#a8e2ff"]].map((c) => make(20, 20, q, (o) => { k.glow(o, 10, 10, 10, c[0], .8, false); o.fillStyle = "#fff"; E(o, 10, 10, 1.1, .9); }));
    s.beam = ["#ff9fd4", "#a8e2ff"].map((c) => make(26, 40, q, (o) => { for (let i = 0; i < 26; i++) { const v = (i - 12.5) / 13; for (let y = 0; y < 40; y += 1) { const r = .1 + y / 40 * .9, e = Math.max(0, 1 - (v / r) * (v / r)); o.globalAlpha = .6 * e * e * (1 - .75 * y / 40) * Math.min(1, (40 - y) / 8); o.fillStyle = c; o.fillRect(i, y, 1, 1); } } }));
    if (cache.size > 3) cache.delete(cache.keys().next().value); cache.set(key, s); return s;
  };

  // dance steps: hip x, hip y, lean, left foot x y, right foot x y, left hand x y, right hand x y (hands from the neck), head turn
  const ST = [
    [0, -8.6, 0, -3.4, 0, 3.4, 0, -5.4, 5.6, 5.4, 5.6, 0], [-2.2, -7.8, -.16, -4.8, 0, 4.2, 0, -7.2, -3.6, 4.6, 5.2, -.5], [2.2, -7.8, .16, -4.2, 0, 4.8, 0, -4.6, 5.2, 7.2, -3.6, .5],
    [0, -8.7, 0, -3.6, 0, 3.6, 0, -4.2, -6.4, 4.2, -6.4, 0], [-1.3, -8.7, -.14, -2.2, 0, 6.4, -2.4, -4, 6.2, 6.8, 1.4, .6], [1.3, -8.7, .14, -6.4, -2.4, 2.2, 0, -6.8, 1.4, 4, 6.2, -.6],
    [0, -6.6, 0, -4.8, 0, 4.8, 0, -7.2, 1.2, 7.2, 1.2, 0], [0, -8.9, 0, -4.6, 0, 4.6, 0, -6, -4.8, 6, -4.8, 0],
    [2, -8.2, -.2, -2.4, 0, 4.8, 0, -3.4, 5.8, 5, -6.2, .7], [-2, -8.2, .2, -4.8, 0, 2.4, 0, -5, -6.2, 3.4, 5.8, -.7], [-1.6, -8.5, .1, -3.8, 0, 1.4, 0, 3.6, 3.4, 7.2, .2, .6], [1.6, -8.5, -.1, -1.4, 0, 3.8, 0, -7.2, .2, -3.6, 3.4, -.6]],
    SEQ = [[1, 2, 1, 2, 3, 0, 3, 0, 4, 5, 4, 5, 0, 6, 7, 6, 8, 0, 9, 0, 8, 9, 8, 9, 10, 11, 10, 11, 3, 6, 7, 6], [2, 1, 2, 1, 0, 3, 0, 3, 5, 4, 5, 4, 0, 6, 7, 6, 0, 8, 0, 9, 8, 9, 8, 9, 11, 10, 11, 10, 3, 6, 7, 6]];
  const joint = (ax, ay, bx, by, l, s) => { const dx = bx - ax, dy = by - ay, d = Math.max(.01, Math.hypot(dx, dy)), b = Math.sqrt(Math.max(0, l * l - d * d / 4)) * s; return [(ax + bx) / 2 - dy / d * b, (ay + by) / 2 + dx / d * b]; };
  // en = how freely they move. Hips lead, arms follow a little late and swing past, the head comes last
  const spaceman = (g, k, x, y, z, flip, B, C, acc, who, en) => {
    const Q = SEQ[who], n = ((B.n % 32) + 32) % 32, f = B.f, a = ST[Q[n]], b = ST[Q[(n + 1) % 32]], hipM = k.ease(f / .7), footM = k.ease((f - .06) / .6), o = k.cl((f - .05) / .85, 0, 1) - 1, armM = 1 + o * o * (2.1 * o + 1.1), headM = k.ease((f - .16) / .8);
    const v = a.map((q, i) => q + (b[i] - q) * (i < 3 ? hipM : i < 7 ? footM : i < 11 ? armM : headM));
    for (const i of [3, 5]) v[i + 1] -= 4 * footM * (1 - footM) * Math.min(1.7, Math.abs(b[i] - a[i]) * .7); // a foot that moves is lifted
    v[0] *= en; v[2] *= en; const wave = Math.sin(f * TAU) * .7 * en; v[8] += wave; v[10] -= wave;
    // long, slow low gravity jump; in the second one they turn right round
    const e = n === 13 || n === 14 || n === 29 || n === 30 ? ((n % 16) - 13 + f) / 2 : 0, air = 4 * e * (1 - e), hop = air * (5 + 5 * en), turn = n > 28 ? k.ease((e - .08) / .84) * TAU : 0, dip = Math.cos(f * TAU) * .55 * en * (1 - air);
    v[4] -= air * 1.6; v[6] -= air * 1.6; for (const i of [3, 5]) v[i] *= 1 - air * .25;
    const co = Math.cos(turn), si = Math.sin(turn), wide = .72 + .28 * co * co, behind = co < 0;
    g.save(); g.translate(x, y); g.scale(z * flip, z);
    g.fillStyle = "#2a1026"; g.globalAlpha = .24 - hop * .007; E(g, v[0] * .5 - 1.8 * flip, .5, 8.8 - hop * .25, 2 - hop * .05); g.globalAlpha = .34 * (1 - Math.min(1, air * 1.5)); E(g, v[3], v[4] * .1 + .4, 2.8, .8); E(g, v[5], v[6] * .1 + .4, 2.8, .8); g.globalAlpha = 1;
    g.translate(0, -hop); g.scale(wide, 1); g.lineCap = "round"; g.lineJoin = "round";
    const hx = v[0], hh = Math.max(-9.2, v[1] + dip), sn = Math.sin(v[2]), cs = Math.cos(v[2]), nx = hx + sn * 7.4, ny = hh - cs * 7.4;
    const limb = (x0, y0, x1, y1, l, s, w) => { const j = joint(x0, y0, x1, y1, l, s), go = (o) => { const r = Math.abs(o) * .4, X = (x0 + x1) / 2, Y = (y0 + y1) / 2; g.beginPath(); g.moveTo(x0 + o, y0 - r); g.quadraticCurveTo(j[0] * 1.5 - X * .5 + o, j[1] * 1.5 - Y * .5 - r, x1 + o, y1 - r); g.stroke(); }; g.strokeStyle = C.shade; g.lineWidth = w; go(0); g.strokeStyle = C.hull; g.lineWidth = w * .62; go(.42 * flip); };
    const pack = () => { g.save(); g.translate(nx - si * 3.2, ny); g.rotate(v[2]); g.fillStyle = C.deep; RR(g, -4.4, -1.4, 8.8, 8.2, 1.8); if (co < .3) { g.globalAlpha = k.cl((.3 - co) / .6, 0, 1); g.fillStyle = C.shade; RR(g, -3.4, -.4, 6.8, 6, 1.2); g.fillStyle = acc; g.fillRect(-2.4, 1, 4.8, .9); g.globalAlpha = 1; } g.restore(); };
    if (!behind) pack();
    for (const s of [0, 1]) { const i = 3 + s * 2, d = s ? 1 : -1, fx = v[i], fy = v[i + 1] - 1.1; limb(hx + d * 1.6, hh, fx, fy, 4.4, -d, 3.3); g.fillStyle = acc; g.save(); g.translate(fx, fy); g.rotate(-d * .5 * k.cl(-v[i + 1] / 2.4, 0, 1)); RR(g, -1.8 + d * .4, -.7, 3.6, 1.9, .8); g.restore(); }
    g.save(); g.translate(hx, hh); g.rotate(v[2]); g.fillStyle = C.shade; RR(g, -3.7, -8.4, 7.4, 9.6, 2.6); g.fillStyle = C.hull; RR(g, flip > 0 ? -2.3 : -3.7, -8.4, 6, 9.3, 2.4); g.fillStyle = acc; g.fillRect(-3.6, -1.2, 7.2, 1.2); if (co > 0) { g.globalAlpha = k.cl(co * 3, 0, 1); g.fillStyle = C.deep; RR(g, -1.7 + si * 2.4, -5.8, 3.4, 2.4, .5); g.fillStyle = acc; g.fillRect(-1.1 + si * 2.4, -5.2, .9, .9); g.globalAlpha = 1; } g.restore();
    if (behind) pack();
    for (const s of [0, 1]) { const d = s ? 1 : -1, ax = nx + d * 3.3 * cs, ay = ny + .8 + d * 3.3 * sn, qx = nx + v[7 + s * 2], qy = ny + v[8 + s * 2]; limb(ax, ay, qx, qy, 3.8, d * k.cl((qy - ay + .4) / 2.6, -1, 1), 2.7); g.fillStyle = acc; E(g, qx, qy, 1.45, 1.45); }
    // helmet: the visor slides round it when the head turns
    const look = v[11] * .42, vx = Math.sin(turn + look), vc = Math.cos(turn + look); g.translate(nx + sn * 4, ny - cs * 4 + Math.max(0, dip) * .5); g.rotate(v[2] * 1.2 + look * .16); g.fillStyle = C.shade; E(g, 0, 0, 4.7, 4.6); g.fillStyle = C.hull; E(g, .4 * flip, -.25, 4.2, 4.1); g.fillStyle = acc; if (vc > .1) { E(g, -4.5, .2, .9, 1.5); E(g, 4.5, .2, .9, 1.5); } else E(g, -vx * 4.4, .2, .9, 1.5);
    if (vc > .02) { g.save(); g.beginPath(); g.ellipse(0, 0, 4.4, 4.3, 0, 0, TAU); g.clip(); g.translate(vx * 3.6, 0); g.scale(vc, 1); g.fillStyle = "#2b1a48"; RR(g, -3.3, -2.3, 6.6, 4.8, 2.2); g.fillStyle = C.vis; RR(g, -2.9, -1.9, 5.8, 2.6, 1.3); g.fillStyle = "rgba(255,255,255,.85)"; E(g, 1.5 * flip, -1.1, .9, .5, -.4); g.restore(); }
    g.strokeStyle = C.rim; g.lineWidth = .6; g.beginPath(); if (flip > 0) g.arc(0, 0, 4.5, -1.35, .7); else g.arc(0, 0, 4.5, Math.PI - .7, Math.PI + 1.35); g.stroke(); g.restore();
  };
  const wrap = (x, n) => ((x % n) + n) % n;

  SC["oops"] = { cd: "britney-spears-oops-i-did-it-again", song: /^oops/i,
    back(g, W, H, u, k) { g.save(); g.scale(u, u); const s = sprites(g, k, W, H, u); k.sky(g, s.w, s.h, [[0, "#b9606c"], [s.hy / s.h, "#fbd2b4"], [1, "#fbd2b4"]]); g.drawImage(s.land[0], 0, s.top, s.w, s.h - s.top); g.restore(); },
    move(g, W, H, u, k, t, p) {
      g.save(); g.scale(u, u); const s = sprites(g, k, W, H, u), { w, h, hy, cx, px, py } = s; p = k.cl(p, 0, 1);
      const m1 = k.ease((p - .08) / .36), m2 = k.ease((p - .54) / .3), c3 = (a, b, c, al) => m2 > 0 ? k.mix(b, c, m2, al) : k.mix(a, b, m1, al), key = (n) => c3(T[0][n], T[1][n], T[2][n]), B = k.beat(t, 95), on = Math.max(m1 * .55, m2);
      // sky
      const sx = Math.min(cx + 148, w * .74), sy = hy - 60 + p * 108, q = g.createLinearGradient(0, 0, 0, hy + 6); q.addColorStop(0, c3("#b9606c", "#47295c", "#120d2a")); q.addColorStop(.48, c3("#e08c84", "#a34f76", "#2c1c4c")); q.addColorStop(.8, c3("#f6b89c", "#e58a90", "#5c3264")); q.addColorStop(1, c3("#fddcbc", "#f8bfa8", "#a4587c")); g.fillStyle = q; g.fillRect(0, 0, w, hy + 8);
      if (m2 > 0) { g.globalAlpha = m2; g.drawImage(s.stars, 0, 0, w, hy); g.fillStyle = "#fff"; for (const a of s.tw) { g.globalAlpha = m2 * a[2] * (.55 + .45 * Math.sin(t * a[4] + a[3])); const r = a[5] ? .95 : .65; E(g, a[0], a[1], r, r); if (a[5]) { g.fillRect(a[0] - 2.4, a[1] - .15, 4.8, .3); g.fillRect(a[0] - .15, a[1] - 2.4, .3, 4.8); } } g.globalAlpha = 1;
        { const n = Math.floor(t / 8), f = (t - n * 8) / 1.1; if (f < 1) { const r = wrap(n * 97.3, w * .8) + w * .15, X = r - f * 46, Y = 30 + wrap(n * 13.7, 22) + f * 15, l = 20 * Math.sin(f * Math.PI), q = g.createLinearGradient(X, Y, X + l + .1, Y - l * .33); q.addColorStop(0, "rgba(255,255,255,.95)"); q.addColorStop(1, "rgba(190,220,255,0)"); g.globalAlpha = m2 * Math.sin(f * Math.PI); g.strokeStyle = q; g.lineWidth = .9; g.lineCap = "round"; g.beginPath(); g.moveTo(X, Y); g.lineTo(X + l, Y - l * .33); g.stroke(); g.globalAlpha = 1; } }
        // the home planet as a blue evening star, two small moons
        const ex = cx + 62, ey = 48 + (1 - m2) * 12; k.glow(g, ex, ey, 15, "#6fc4ff", m2 * .75); g.globalAlpha = m2; g.fillStyle = "#e4f7ff"; E(g, ex, ey, 1.7, 1.7); E(g, ex + 4.4, ey - 1.8, .55, .55); g.globalAlpha = 1; }
      const mx = cx - 66 + p * 40, my = 62 - p * 16; g.globalAlpha = .28 + .72 * on; g.fillStyle = c3("#f6cdb8", "#e8b6bc", "#e9d3dc"); g.beginPath(); g.ellipse(mx, my, 6.4, 5.4, .5, 0, TAU); g.fill(); g.fillStyle = c3("#e2a596", "#b57a94", "#9a7ba0"); E(g, mx - 2.2, my + .9, 1.6, 1.3); E(g, mx + 1, my - 1.8, .9, .7); E(g, mx + 1.4, my + 2.6, .8, .6); g.globalAlpha = 1;
      // blue sunset
      const fade = 1 - k.ease((p - .6) / .24), low = k.ease((p - .1) / .35); if (fade > 0) { k.glow(g, sx, Math.min(sy, hy + 4), 105, "#8fd0ff", (.3 + .5 * low) * fade, false); k.glow(g, sx, Math.min(sy, hy + 6), 42, "#c8ecff", (.5 + .4 * low) * fade, false); g.fillStyle = "#ffffff"; E(g, sx, sy, 5.6, 5.6); }
      // thin ice clouds
      const N = Math.ceil(w / 105) + 1; for (let i = 0; i < N; i++) { const z = .75 + .5 * ((i * 7) % 5) / 5, x = wrap(i * 105 + t * (.9 + (i % 3) * .35), w + 220) - 190, y = 27 + ((i * 29) % 44); g.globalAlpha = (i % 2 ? .75 : .5) * (1 - .72 * m2); g.drawImage(s.cloud, x, y, 150 * z, 24 * z); } g.globalAlpha = 1;
      // land in the light of the hour
      const dl = (i, a) => { g.globalAlpha = a; g.drawImage(s.land[i], 0, s.top, w, h - s.top); g.globalAlpha = 1; }; if (m2 < 1) { dl(m1 < 1 ? 0 : 1, 1); if (m1 > 0 && m1 < 1) dl(1, m1); if (m2 > 0) dl(2, m2); } else dl(2, 1);
      // dust devils on the far plain
      const devil = (x, y, H2, ph, a) => { const c = c3("#f7c4a4", "#e79c9c", "#8a5880"); g.fillStyle = c; for (let i = 0; i < 17; i++) { const f = i / 16, r = 1 + Math.pow(f, 1.5) * H2 * .2, bx = x + Math.sin(f * 3.4 - t * .8 + ph) * 3.4 * f + f * f * 4, tw = Math.sin(t * 4.6 + i * 1.25 + ph); g.globalAlpha = a * (.4 - f * .26); E(g, bx, y - f * H2, r, H2 * .055, -.08); g.globalAlpha = a * (.62 - f * .4); E(g, bx + tw * r * .62, y - f * H2, r * .42, H2 * .026, -.1); } g.globalAlpha = a * .5; g.drawImage(s.puff, x - 11, y - 5, 22, 8); g.globalAlpha = 1; };
      const vis = 1 - .35 * m2; devil(cx + 214 + 13 * Math.sin(t * .05 + 1), hy + 11, 40, 0, vis); devil(cx + 392 + 14 * Math.sin(t * .043), hy + 13, 46, 2, vis); devil(cx - 142 + 10 * Math.sin(t * .06 + 2), hy + 11, 28, 4, vis * .85);
      // dish: slowly turns from the sun to the blue star
      { const x = s.dx, y = hy + 22, a = -.62 - .5 * k.ease((p - .5) / .35) + Math.sin(t * .3) * .05; g.fillStyle = "#2a1026"; g.globalAlpha = .35; E(g, x - 2, y + .6, 11, 2); g.globalAlpha = 1; g.strokeStyle = key("shade"); g.lineWidth = 1.3; g.lineCap = "round"; g.beginPath(); g.moveTo(x - 7, y); g.lineTo(x, y - 17); g.lineTo(x + 7, y); g.moveTo(x - 4.4, y - 6); g.lineTo(x + 4.4, y - 6); g.moveTo(x, y - 17); g.lineTo(x, y); g.stroke();
        g.save(); g.translate(x, y - 20); g.rotate(a); g.fillStyle = key("deep"); RR(g, -5, -2.2, 6, 4.4, 1); g.fillStyle = key("hull"); g.beginPath(); g.moveTo(4, -13); g.quadraticCurveTo(-7, 0, 4, 13); g.fill(); g.fillStyle = key("shade"); E(g, 4, 0, 3.2, 13); g.fillStyle = key("win"); g.globalAlpha = .35; E(g, 4.5, 1.5, 2.3, 10.4); g.globalAlpha = 1; g.strokeStyle = key("rim"); g.lineWidth = .7; g.beginPath(); g.ellipse(4, 0, 3.2, 13, 0, 0, TAU); g.stroke(); g.strokeStyle = key("hull"); g.beginPath(); g.moveTo(5, -9); g.lineTo(13, 0); g.lineTo(5, 9); g.stroke(); g.fillStyle = key("pink"); E(g, 13, 0, 1.4, 1.4); g.restore(); g.globalAlpha = (.3 + .7 * on) * (.35 + .65 * Math.pow(.5 + .5 * Math.sin(t * 2), 2)); g.drawImage(s.lamp[0], x - 7, y - 24, 14, 14); g.globalAlpha = 1; }
      // rover
      { const x = s.rx + 11 * Math.sin(t * .13), y = s.ry, v = Math.cos(t * .13); g.fillStyle = "#2a1026"; g.globalAlpha = .4; E(g, x - 2, y + .4, 19, 3); for (let i = 0; i < 4; i++) { const f = wrap(t * .45 + i / 4, 1); g.globalAlpha = Math.abs(v) * .4 * (1 - f) * Math.min(1, f * 6); const z = 5 + f * 11; g.drawImage(s.puff, x - Math.sign(v) * (15 + f * 13) - z / 2, y - z * .55, z, z * .7); }
        const ro = (i, a) => { g.globalAlpha = a; g.drawImage(s.rover[i], x - 20, y - 33.4 + Math.sin(t * 3.1) * .25, 40, 34); g.globalAlpha = 1; }; if (m2 < 1) { ro(0, 1); if (m1) ro(1, m1); if (m2) ro(2, m2); } else ro(2, 1);
        const wd = key("deep"), wh = key("shade"); for (const d of [-13, 0, 13]) { g.fillStyle = wd; E(g, x + d, y - 3.6, 4, 4); g.fillStyle = wh; E(g, x + d, y - 3.6, 2.1, 2.1); g.strokeStyle = wd; g.lineWidth = .7; g.beginPath(); for (let j = 0; j < 3; j++) { const a = x / 4 + j * Math.PI / 3; g.moveTo(x + d - Math.cos(a) * 2, y - 3.6 - Math.sin(a) * 2); g.lineTo(x + d + Math.cos(a) * 2, y - 3.6 + Math.sin(a) * 2); } g.stroke(); }
        if (on > 0) { g.save(); g.globalCompositeOperation = "lighter"; const l = g.createLinearGradient(x + 15, 0, x + 52, 0); l.addColorStop(0, k.col("#ffdcb4", on * .4)); l.addColorStop(1, k.col("#ffdcb4", 0)); g.fillStyle = l; P(g, x + 15.6, y - 13, x + 52, y - 15, x + 52, y + 4, x + 15.6, y - 11.6); g.restore(); } }
      // light round the pad runs with the music, dome lamps breathe
      const lit = .35 + .65 * on; for (let i = 0; i < 18; i++) { const a = Math.PI * (i + .5) / 18, w1 = .5 + .5 * Math.cos((i / 4.5 - (t * 95 / 60) / 2) * TAU / 2); g.globalAlpha = lit * (.35 + .65 * w1); g.drawImage(s.lamp[i % 2], px + Math.cos(a) * 44 - 5, py + Math.sin(a) * 9 + 1.6 - 5, 10, 10); } g.globalAlpha = 1;
      if (on > 0) { k.glow(g, cx, hy + 6, 74, "#ff7fc0", on * (.17 + .05 * Math.sin(k.ease(B.f) * Math.PI))); g.save(); g.translate(px, py); g.scale(1, .22); k.glow(g, 0, 0, 44, B.n % 2 ? "#ff8fd0" : "#8fdcff", on * .4 * Math.sin(B.f * Math.PI)); g.restore(); }
      // later others dance inside the big dome
      const inn = k.ease((p - .5) / .22); if (inn > 0) { const by = hy + 29; g.lineCap = "round"; [[-30, 0, 0], [-19, 1.6, 1], [15.5, .4, 2]].forEach((d) => { const a = (B.n + B.f) * Math.PI / 2 + d[2] * 2.1, sw = Math.sin(a), up = Math.abs(Math.cos(a)) * .9, x = cx + d[0], y = by + d[1], X = x + sw * 1.1, Y = y - 7 - up; g.globalAlpha = inn * .85; g.strokeStyle = g.fillStyle = "#4a1f52"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x - 1.5, y); g.lineTo(X - .5, Y); g.moveTo(x + 1.5, y); g.lineTo(X + .5, Y); g.stroke(); g.lineWidth = 1.05; g.beginPath(); g.moveTo(X, Y - 4.6); g.quadraticCurveTo(X - 3, Y - 4 + sw, X - 3.6, Y - 6.2 - sw * 2.4); g.moveTo(X, Y - 4.6); g.quadraticCurveTo(X + 3, Y - 4 - sw, X + 3.6, Y - 6.2 + sw * 2.4); g.stroke(); g.beginPath(); g.moveTo(X - 1.5, Y - 5); g.lineTo(X + 1.5, Y - 5); g.lineTo(X + (d[2] === 1 ? 1.1 : 2.1), Y + 1.6); g.lineTo(X - (d[2] === 1 ? 1.1 : 2.1), Y + 1.6); g.fill(); E(g, X + sw * .3, Y - 7, 1.35, 1.5); }); g.globalAlpha = 1; }
      // four lamp drones wait on the rim of the pad, at dusk they rise and circle over the dancers
      const lift = k.ease((p - .46) / .26), drones = (front) => { for (let i = 0; i < 4; i++) { const a = .5 + i * TAU / 4 + lift * 1.5 * Math.sin(t * .4), z = Math.sin(a); if (z > 0 !== front) continue; const x = px + Math.cos(a) * 41.5, y0 = py + z * 8.2, y = y0 - 1.3 - lift * (47 + 2.4 * Math.sin(t * 1.3 + i * 1.7)), q = 1.1 + .3 * lift + z * .12;
        g.fillStyle = "#2a1026"; g.globalAlpha = .4 - .28 * lift; E(g, x, y0 + .3, 3.4, .9); if (lift > .02) { g.globalAlpha = lift * (.46 + .16 * Math.sin((B.n + B.f + i) * Math.PI / 2)); g.drawImage(s.beam[i % 2], x - 13 + (px - x) * .2, y + 1, 26, y0 - y + 3); } g.globalAlpha = 1; g.fillStyle = key("deep"); RR(g, x - 3.3 * q, y - .5, 6.6 * q, 1.5, .7); g.fillStyle = key("hull"); E(g, x, y - .6, 2.1 * q, 1.4 * q); g.fillStyle = i % 2 ? "#bfeaff" : "#ffb0d8"; E(g, x, y + 1.1, 1.2 * q, .6 * q); g.globalAlpha = .35 + .5 * lift; g.drawImage(s.lamp[i % 2], x - 6, y - 5, 12, 12); g.globalAlpha = 1; } };
      drones(false);
      // the two dancers
      const C = { hull: c3("#fff6f0", "#ecd2e2", "#d6c4ea"), shade: c3("#d3a3aa", "#93698f", "#745b98"), deep: c3("#8c5a68", "#553561", "#382a58"), rim: c3("#ffffff", "#d8f2ff", "#c6e8ff"), vis: c3("#ffc9a0", "#9fdcff", "#ff9fd2") };
      const en = .8 + .35 * k.ease(p / .8); spaceman(g, k, px - 17, py + .5, 1.42, 1, B, C, key("pink"), 0, en); spaceman(g, k, px + 17, py + 1.2, 1.42, -1, B, C, c3("#58b4dc", "#6cbcec", "#7fd4ff"), 1, en); drones(true);
      // glowing dust stirred up from the pad
      if (on > 0) { for (let i = 0; i < 8; i++) { const f = wrap(t * .11 + i * .381, 1), x = px + Math.cos(i * 2.4) * 38 + Math.sin(t * .6 + i) * 4, z = 2.4 + (i % 3) * 1.1; g.globalAlpha = on * .75 * Math.sin(f * Math.PI); g.drawImage(s.lamp[i % 2], x - z, py + Math.sin(i * 2.4) * 6 - f * 46 - z, z * 2, z * 2); } g.globalAlpha = 1; }
      // sand drifting low over the ground
      for (let i = 0; i < Math.ceil(w / 70); i++) { const x = wrap(i * 83 + t * (7 + (i % 3) * 3), w + 140) - 110, y = hy + 50 + ((i * 11) % 18); g.globalAlpha = (.12 + .05 * Math.sin(t * .5 + i)) * (1 - .4 * m2); g.drawImage(s.puff, x, y, 100, 7); }
      g.restore();
    } };
}
