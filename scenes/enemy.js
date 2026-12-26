// Original drawing; no cover art, logos, characters or lyrics.
{
const GR = "#63e6a4", MG = "#ea5aa8", RD = "#ff3b2a", C = {};
const R = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const P = (g, c, a) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.fill(); };
const S = (g, c, lw, a) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); for (let i = 0; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.stroke(); };
const lin = (g, x, y, X, Y, s) => { const q = g.createLinearGradient(x, y, X, Y); s.forEach((e) => q.addColorStop(e[0], e[1])); return q; };
const cab = (o, n, s) => n ? [o.a + 4 + (o.b - o.a - 4) * s, 134 - 27 * s + 30 * s * (1 - s)] : [o.a + (o.b - o.a) * s, 101 + 34 * s * (1 - s)];
const EL = (g, c, x, y, a, b, half) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, half ? Math.PI : 0, half ? 0 : 7); g.fill(); };
// the plan, in units, the same for back and move. x is local to a side (the right side is mirrored); lamps are kept in picture coordinates
const plan = (w, k) => {
  if (C[w]) return C[w];
  if (Object.keys(C).length > 6) for (const q in C) if (q != "s") delete C[q];
  const a = w * .455, b = w * .775, o = { a, b, c: a + (b - a) * .6, sides: [], its: [], fans: [], vent: [] };
  for (const f of [0, 1]) {
    const L = f ? w - b : a, r = k.rng(31 + f * 8), s = { L, ops: [], f }, G = (x, wd) => f ? w - x - (wd || 0) : x;
    const lamp = (near, c, q, wins) => { const z = wins.map((e) => [G(e[0], e[2]), ...e.slice(1)]), X = Math.min(...z.map((e) => e[0])), Y = Math.min(...z.map((e) => e[1])); o.its.push({ near, c, q, z, x: X, y: Y, w: Math.max(...z.map((e) => e[0] + e[2])) - X, h: Math.max(...z.map((e) => e[1] + e[3])) - Y }); };
    for (let d = 15, n = 0; d < L + 8; n++) {
      const W = (f ? [54, 60, 50, 64] : [58, 54, 62, 52])[n % 4], x = L - d - W, t = (f ? [3, 0, 2, 1] : [0, 1, 2, 3])[n % 4]; s.ops.push([x, W, t]);
      const far = []; for (let i = 0; i < 7; i++) { const X = x + 4 + r() * (W - 11), Y = 138 + r() * 12; far.push([X, Y, .8, 1.2]); if (r() < .6) far.push([X + 1.7, Y, .8, 1.2]); } lamp(0, n % 2 ? MG : GR, .62 + r() * .14, far);
      if (t == 0) { lamp(1, MG, .4 + r() * .1, [[x + 13, 142.6, 9, 5]]); o.vent.push([G(x + 27.5), 133, r(), 1]); }
      if (t == 1) { lamp(2, GR, .1 + r() * .08, [[x + 7, 152, 27, 13, 1], [x + 39.5, 157, 4, 9.4]]); o.vent.push([G(x + 5), 133, r(), 1.5]); }
      if (t == 2) { o.fans.push([G(x + W * .6), 136, f ? -1 : 1]); lamp(1, GR, .5 + r() * .1, [[x + 4, 151, 7, 4.4]]); lamp(2, MG, .3 + r() * .08, [[x + 27, 160, 9, 5]]); o.vent.push([G(x + 18), 153, r(), .8]); }
      if (t == 3) { lamp(2, f ? GR : MG, .2 + r() * .08, [[x + 13, 149, 20, 7.5, 2], [x + 8.5, 160, 6, 5], [x + 31, 160, 6, 5]]); o.vent.push([G(x + 41.5), 139, r(), 1.3]); }
      d += W + 9; }
    o.sides.push(s); }
  return C[w] = o;
};
// lit windows of one workshop; drawn again in red for the change
const lit = (g, q, c, k) => q.z.forEach(([x, y, w, h, big]) => {
  if (!q.near) { R(g, k.mix(c, "#cfe8dc", .15, .6), x, y, w, h); return; }
  k.glow(g, x + w / 2, y + h / 2, w * .75 + 7, c, .34);
  if (q.near == 2) { R(g, lin(g, 0, 169, 0, 178, [[0, k.col(c, .42)], [1, k.col(c, 0)]]), x, 169, w, 9); for (let i = 0; i < 3; i++) R(g, k.mix(c, "#f6ffe9", .4, .4), x + (i * 3.7) % (w * .5), 170.4 + i * 1.7, w * .45, .45); }
  const D = "#0b161d"; g.fillStyle = lin(g, 0, y, 0, y + h, [[0, k.mix(c, "#0f2a2c", .42)], [.45, k.mix(c, "#f6ffe9", .12)], [1, k.mix(c, "#f6ffe9", .5)]]);
  if (big == 2) { g.beginPath(); g.ellipse(x + w / 2, y + h, w / 2, h, 0, Math.PI, 0); g.fill(); g.strokeStyle = D; g.lineWidth = .7; g.beginPath(); for (let i = 1; i < 6; i++) { const v = Math.PI * i / 6; g.moveTo(x + w / 2, y + h); g.lineTo(x + w / 2 + Math.cos(v) * w / 2, y + h - Math.sin(v) * h); } g.stroke(); EL(g, D, x + w / 2, y + h, 3.4, 2.7, 1); return; }
  g.fillRect(x, y, w, h);
  if (big) { g.strokeStyle = D; g.lineWidth = 1.1; g.beginPath(); g.arc(x + w * .3, y + 8.2, 4.2, 0, 7); g.moveTo(x + w * .3 - 4, y + 8.2); g.lineTo(x + w * .3 + 4, y + 8.2); g.moveTo(x + w * .3, y + 4.2); g.lineTo(x + w * .3, y + 12.4); g.stroke(); R(g, D, x, y + h - 1.6, w * .52, 1.6); S(g, D, .5, [x + w * .8, y, x + w * .8, y + 5]); EL(g, D, x + w * .66, y + 7, 1, 1.1); P(g, D, [x + w * .66 - 1.6, y + h, x + w * .66 - 1.2, y + 8.3, x + w * .66 + 1.2, y + 8.3, x + w * .66 + 1.6, y + h]); for (let i = 1; i < 4; i++) R(g, D, x + w * i / 4 - .3, y, .6, h); R(g, D, x, y + 3.2, w, .6); }
  else if (w > 5) { R(g, D, x + w / 2 - .3, y, .6, h); R(g, D, x, y + h * .4, w, .5); }
});
const lamps = (g, o, near, k) => o.its.forEach((q) => { if (q.near == near) lit(g, q, q.c, k); });
const each = (g, o, w, f) => o.sides.forEach((s) => { g.save(); if (s.f) { g.translate(w, 0); g.scale(-1, 1); } f(s); g.restore(); });
const pipe = (g, a, r, k, m) => { g.lineJoin = "round"; S(g, k.mix("#0e1a22", "#24424b", m), r, a); S(g, k.mix("#2c434d", "#3d6468", m), r * .5, a.map((v, i) => v - (i % 2 ? r * .12 : -r * .1))); S(g, k.col("#d9c69c", .3), r * .13, a.map((v, i) => v - (i % 2 ? r * .3 : -r * .3))); g.lineJoin = "miter"; };
const stairs = (g, x, y, X, Y, c, k) => { const n = Math.round((Y - y) / 1.9), a = (X - x) / n, h = (Y - y) / n; for (let i = 0; i < n; i++) { R(g, c, x + i * a, y + i * h, a + .1, 4.6); R(g, k.col("#b9d3c6", .5), x + i * a, y + i * h, a, .5); } S(g, k.col("#8fb0a8", .55), .45, [x, y - 4, X, Y - 4]); for (let i = 0; i <= n; i += 2) S(g, k.col("#8fb0a8", .4), .35, [x + i * a, y + i * h - 4, x + i * a, y + i * h]); };
// a workshop: roof 0 gable, 1 saw teeth, 2 barrel
const shop = (g, x, w, y, B, roof, near, k) => {
  const q = lin(g, 0, y - 8, 0, B, near ? [[0, "#20343e"], [.4, "#13222b"], [1, "#0a131a"]] : [[0, "#2f4e58"], [1, "#1a303a"]]), e = k.col("#ecd3a0", near ? .3 : .38), t = k.col("#9cc6c4", .32);
  R(g, q, x, y, w, B - y); R(g, e, x + w - .8, y + .5, .8, B - y - 1);
  if (roof == 0) { P(g, q, [x - 1.6, y + .3, x + w * .5, y - 6, x + w + 1.6, y + .3]); S(g, t, .6, [x - 1.6, y, x + w * .5, y - 6]); S(g, e, .8, [x + w * .5, y - 6, x + w + 1.6, y]); }
  if (roof == 1) for (let i = 0; i < 3; i++) { const z = w / 3, X = x + i * z; P(g, q, [X, y + .3, X + z * .82, y - 6.4, X + z, y + .3]); S(g, t, .6, [X, y, X + z * .82, y - 6.4]); S(g, e, .8, [X + z * .82, y - 6.4, X + z, y]); }
  if (roof == 2) { g.fillStyle = q; g.beginPath(); g.ellipse(x + w / 2, y + .3, w / 2 + 1, 8, 0, Math.PI, 0); g.fill(); g.strokeStyle = e; g.lineWidth = .7; g.beginPath(); g.ellipse(x + w / 2, y, w / 2 + .8, 7.8, 0, -1.4, 0); g.stroke(); }
};
const stack = (g, x, y, B, w, k) => { R(g, lin(g, x, 0, x + w, 0, [[0, "#0d1820"], [1, "#2b424c"]]), x, y, w, B - y); R(g, "#24383f", x - .7, y, w + 1.4, 1.5); R(g, k.col("#ecd3a0", .35), x + w - .6, y, .6, B - y); };
// the canyon under the terrace: haze, a town far inside, the arches that carry the high city, middle ledges
const under = (g, s, k) => {
  const { L } = s, r = k.rng(50 + s.f), D = 110;
  R(g, lin(g, 0, D, 0, 182, [[0, "#0d1a22"], [.2, "#16303a"], [.52, "#3b7a76"], [.72, "#24505a"], [1, "#0c1820"]]), -2, D, L, 74);
  for (const l of [0, 1, 2]) for (let x = -6; x < L - 6;) { const w = 6 + r() * 7 + l * 2, y = [131, 138, 146][l] + r() * 7, c = ["#33686a", "#265058", "#193a44"][l]; R(g, lin(g, 0, y, 0, y + 24, [[0, c], [1, k.col(c, .35)]]), x, y, w, 170 - y); if (r() < .6) P(g, c, [x - .6, y + .2, x + w / 2, y - 3.4, x + w + .6, y + .2]); else R(g, c, x + w * .6, y - 5, 1.4, 5); x += w + r() * 4; }
};
const arches = (g, s, k) => {
  const { L } = s, D = 110;
  g.fillStyle = lin(g, 0, D, 0, 176, [[0, "#6f6a6c"], [.14, "#3c4b55"], [.45, "#1f323c"], [1, "#0c161e"]]); g.beginPath();
  [-2, D, L, D, L - 2, D + 7, L - 2, 137, L + 5, 138, L + 5, 151, L + 12, 152, L + 12, 182, -2, 182].forEach((v, i, q) => { if (i % 2) g.lineTo(q[i - 1], v); }); g.closePath();
  for (const [x, W] of s.ops) { g.moveTo(x, 184); g.lineTo(x, 132); g.bezierCurveTo(x + 3, 115, x + W - 3, 115, x + W, 132); g.lineTo(x + W, 184); g.closePath(); } g.fill("evenodd");
  for (const [x, W] of s.ops) { g.strokeStyle = k.col("#8fb9b0", .4); g.lineWidth = .7; g.beginPath(); g.moveTo(x + W, 132); g.bezierCurveTo(x + W - 3, 115, x + 3, 115, x, 132); g.stroke(); R(g, k.col("#a9c9ba", .3), x - .7, 132, .8, 36); R(g, "#33464f", x - 10.4, 131, 11.6, 1.6); R(g, k.col("#ecd3a0", .35), x - 10.4, 131, 11.6, .5); }
  P(g, k.col("#f2d6a0", .3), [L - 3.4, D + 7, L - 2, D + 7, L - 2, 137, L - 3.4, 137]); R(g, k.col("#f2d6a0", .35), L - 2, 137.6, 7, .7); R(g, k.col("#9cc6c4", .25), L + 5, 151.6, 7, .7);
  pipe(g, [-4, 117.6, L - 8, 117.6, L - 8, 172], 2.6, k, .2);
  R(g, "#ffedc0", -2, D - .8, L + 3, 1.7); R(g, "#a08c7c", -2, D + .9, L + 2.4, 2.4); R(g, "#2f3a44", -2, D + 3.3, L + 1, 1.3);
  for (const [x, W, t] of s.ops) {
    if (t == 0) { pipe(g, [x + W - 6, 117.6, x + W - 6, 139, x + W + 4, 139], 2, k, .4); stack(g, x + 26.4, 133, 151, 2.4, k); shop(g, x + 9, 22, 141, 151, 0, 0, k); R(g, "#17303a", x - 2, 151, 37, 3); R(g, k.col("#b9d3c6", .5), x - 2, 151, 37, .6); for (const q of [3, 17, 31]) P(g, "#142a33", [x + q, 154, x + q + 2, 154, x + q + 2, 175, x + q, 175]); stairs(g, x + 35, 151, x + W - 3, 170, "#17303a", k); }
    if (t == 1) { pipe(g, [x + 22, 117.6, x + 22, 128, x + 32, 135, x + 32, 150], 3.4, k, .4); stairs(g, x + W - 4, 137, x + W - 22, 152, "#1d3a44", k); }
    if (t == 2) { const X = x + W * .6; R(g, lin(g, 0, 120, 0, 160, [[0, "#25404a"], [1, "#152a33"]]), X - 15, 121.5, 30, 60); R(g, k.col("#a9c9ba", .3), X + 14.2, 123, .8, 40); EL(g, "#6fc6a4", X, 136, 10.5, 10.5); EL(g, lin(g, 0, 126, 0, 147, [[0, "#1c4a4c"], [1, "#7fd9b0"]]), X, 136, 9.6, 9.6); shop(g, x + 1, 14, 149, 172, 0, 0, k); }
    if (t == 3) { pipe(g, [x + 8, 117.6, x + 8, 146], 2.6, k, .4); stairs(g, x + 2, 133, x + 20, 148, "#1d3a44", k); }
  }
};
const fore = (g, o, w, k) => { each(g, o, w, ({ L, ops }) => {
  for (const [x, W, t] of ops) {
    if (t == 1) { stack(g, x + 3, 133, 160, 4, k); shop(g, x - 1, 50, 148, 174, 1, 1, k); R(g, "#2a414a", x + 6, 150.4, 29, 1); P(g, "#1b2e37", [x + 38, 155, x + 47, 155, x + 48.5, 156.8, x + 36.5, 156.8]); }
    if (t == 2) { shop(g, x + 22, 19, 157, 174, 0, 1, k); R(g, "#13222b", x + 43, 160, 15, 9); EL(g, "#1c303a", x + 58, 164.5, 2, 4.5); R(g, k.col("#9cc6c4", .35), x + 43, 160, 15, .6); R(g, "#0b151c", x + 46, 168, 1.6, 5); R(g, "#0b151c", x + 54, 168, 1.6, 5); }
    if (t == 3) { stack(g, x + 40, 139, 160, 3.4, k); shop(g, x + 1, 44, 151, 174, 2, 1, k); R(g, "#2a414a", x + 2, 157.6, 42, .8); }
    if (t == 0) { R(g, "#0f1c24", x + 4, 163.6, 9, 7); R(g, "#132530", x + 14, 165.6, 6, 5); R(g, k.col("#9cc6c4", .3), x + 4, 163.6, 9, .5); R(g, k.col("#9cc6c4", .3), x + 14, 165.6, 6, .5); }
  }
  P(g, lin(g, 0, 167, 0, 182, [[0, "#16262f"], [1, "#070d12"]]), [-3, 168.6, L + 9, 168.6, L + 9, 170.4, L + 14, 170.4, L + 14, 184, -3, 184]); R(g, k.col("#9cc6c4", .3), -3, 168.5, L + 12, .5);
}); };
// one side of the high city: few buildings, each of its own kind, lit from the open side
const high = (g, L, seed, k, hero, first) => {
  const r = k.rng(seed), D = 110, F = (x, w) => lin(g, x, 0, x + w, 0, [[0, "#666b7e"], [.5, "#a8938a"], [.82, "#f0d8a6"], [1, "#fff1c9"]]), T = (x, w) => lin(g, x, 0, x + w, 0, [[0, "#4f6b7a"], [.7, "#8fa79c"], [1, "#f1dfae"]]), dk = k.col("#4f5264", .6), B = (x, w, y, h) => { R(g, F(x, w), x, y - h, w, h + .3); R(g, "#fff0c6", x - .7, y - h, w + 1.4, .9); }, slit = (x, w, y, h, n) => { for (let i = 0; i < n; i++) R(g, dk, x + w * (i + .5) / n - .45, y, .9, h); };
  for (let x = L - 10; x > -14; x -= 13 + r() * 13) { const w = 7 + r() * 9, h = 13 + r() * 17, q = lin(g, 0, D - h, 0, D, [[0, "#8fa2a5"], [1, "#c9c6ad"]]); if (w < 10) P(g, q, [x, D, x + w * .3, D - h, x + w * .5, D - h - 7, x + w * .7, D - h, x + w, D]); else { R(g, q, x, D - h * .7, w, h * .7); EL(g, q, x + w / 2, D - h * .7 + .2, w * .4, w * .3, 1); } }
  const kinds = [
    [15, (x) => { B(x - 14, 28, D, 9); slit(x - 13, 26, D - 6.6, 6.6, 9); B(x - 9, 18, D - 9, 3.4); EL(g, T(x - 9, 18), x, D - 12.2, 8.6, 9, 1); R(g, F(x - 1.6, 3.2), x - 1.6, D - 24, 3.2, 3.4); EL(g, T(x - 2, 4), x, D - 23.8, 2.2, 2.4, 1); }],
    [6, (x, m) => { const h = 34 * m; P(g, F(x - 4, 8), [x - 4.4, D, x - 2.4, D - h * .55, x - .3, D - h, x + .3, D - h, x + 2.4, D - h * .55, x + 4.4, D]); EL(g, "#6d7583", x, D - h * .55 + .7, 4.6, 1.1); EL(g, "#fff0c6", x, D - h * .55, 4.6, .9); R(g, dk, x - .4, D - h * .45, .8, 7); }],
    [14, (x) => { [[27, 8], [19, 7], [11, 6.5]].reduce((y, [w, h], i) => { B(x - 13.5, w, y, h); slit(x - 12.5, w - 2, y - h + 2.6, h - 4, [7, 5, 3][i]); if (i < 2) for (let j = 0; j < 4; j++) EL(g, j % 2 ? "#5d7a68" : "#7f9671", x - 13.5 + w - 1.4 - j * 1.9, y - h, 1.5, 1.6, 1); return y - h; }, D); }],
    [7, (x, m) => { const h = 29 * m; g.fillStyle = F(x - 5, 10); g.beginPath(); g.moveTo(x - 5, D); g.lineTo(x - 5, D - h); g.quadraticCurveTo(x + 4, D - h + 2, x + 5, D - h * .62); g.lineTo(x + 5, D); g.fill(); for (const q of [-2.6, 0, 2.4]) R(g, dk, x + q, D - h * .6, .7, h * .55); }],
    [17, (x) => { B(x - 15, 30, D, 9.5); slit(x - 14, 28, D - 7, 7, 8); P(g, T(x - 16, 32), [x - 16, D - 9.3, x - 10, D - 14.5, x + 10, D - 14.5, x + 16, D - 9.3]); }],
    [11, (x, m) => { const h = 27 * m; B(x - 9, 5.4, D, h); B(x + 3.6, 5.4, D, h * .78); B(x - 4, 8, D - h * .46, 2.6); P(g, T(x - 9, 6), [x - 9.6, D - h, x - 6.3, D - h - 6, x - 3, D - h]); R(g, dk, x - 6.7, D - h + 4, .8, h - 8); R(g, dk, x + 6, D - h * .78 + 4, .8, h * .5); }]];
  for (let x = L - 13, i = first; x > -16; i++) { const [q, f] = kinds[i % 6]; if (hero && x - 2 * q < hero + 13 && x > hero - 13) { x = hero - 14; i--; continue; } f(x - q, .86 + r() * .24); x -= 2 * q + 1 + r() * 4; }
  if (hero) { const x = hero; B(x - 13, 26, D, 10); slit(x - 12, 24, D - 7, 7, 7); P(g, F(x - 7, 14), [x - 8, D - 10, x - 5.6, D - 31, x + 5.6, D - 31, x + 8, D - 10]); for (const q of [-3.4, 0, 3.4]) R(g, dk, x + q - .5, D - 28, 1, 15); B(x - 7.4, 14.8, D - 31, 2.2); EL(g, T(x - 6, 12), x, D - 33, 5.8, 6.4, 1); R(g, "#f6e3b4", x - .4, D - 46, .9, 7.5); }
  R(g, lin(g, 0, D - 3, 0, D, [[0, "#f0d8a6"], [1, "#9b8a86"]]), -2, D - 2.6, L - 6, 2.6);
  R(g, F(L - 11, 11), L - 11, D - 11, 11, 11); R(g, "#2a3440", L - 5, D - 9, 5.2, 7.5); P(g, "#73899a", [L - 12, D - 11, L - 7, D - 14, L + 3, D - 11]);
};
const bridge = (g, o, c, rim) => { const A = o.a + 3, B = o.b - 3, n = Math.max(3, Math.round((B - A) / 34)), s = (B - A) / n;
  g.fillStyle = c; g.beginPath(); g.rect(A, 142, B - A, 24); for (let i = 0; i < n; i++) { const x = A + i * s; g.moveTo(x + 2, 166.5); g.lineTo(x + 2, 156); g.bezierCurveTo(x + 4, 142.6, x + s - 4, 142.6, x + s - 2, 156); g.lineTo(x + s - 2, 166.5); g.closePath(); } g.fill("evenodd");
  S(g, rim, .8, [A, 142, B, 142]); g.lineWidth = .4; g.beginPath(); for (let x = A; x <= B; x += 2.4) { g.moveTo(x, 142); g.lineTo(x, 139.6); } g.moveTo(A, 139.6); g.lineTo(B, 139.6); g.stroke(); };
const cv = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d")); return c; };
// near layer and the red lamps, made once
const pre = (o, w, u, k) => { if (o.nr) return; const Z = Math.ceil(u * 2); o.Z = Z; o.nr = cv(Math.ceil(w * Z), 54 * Z, (q) => { q.scale(Z, Z); q.translate(0, -128); fore(q, o, w, k); lamps(q, o, 2, k); });
  o.its.forEach((q) => { const m = q.m = q.near ? 28 : 1; q.s = cv(Math.ceil((q.w + 2 * m) * Z), Math.ceil((q.h + 2 * m) * Z), (e) => { e.scale(Z, Z); e.translate(m - q.x, m - q.y); lit(e, q, RD, k); }); }); };
SC["enemy"] = { cd: "arcane-league-of-legends-season-2-soundtrack", song: /^enemy/i,
back(g, W, H, u, k) {
  const w = W / u, o = plan(w, k), { a, b } = o, r = k.rng(5), sun = o.c; g.scale(u, u); g.translate(0, H / u - 182);
  R(g, lin(g, 0, 0, 0, 182, [[0, "#1b2d42"], [.38, "#3f6079"], [.52, "#86a3a6"], [.63, "#ecd9a8"], [.72, "#8d9a92"], [.84, "#31505a"], [1, "#0e1b24"]]), 0, -10, w, 200);
  for (let i = 0; i < w / 26; i++) { const x = r() * w, y = 72 + r() * 28, l = 14 + r() * 30; g.fillStyle = k.col("#f6e6bd", .1 + r() * .16); g.beginPath(); g.ellipse(x, y, l, .7 + r() * 1.3, 0, 0, 7); g.fill(); }
  k.glow(g, sun, 106, 74, "#ffe2a0", .55); g.fillStyle = "#fffdf0"; g.beginPath(); g.arc(sun, 103, 6.5, 0, 7); g.fill();
  // far rim and the deep streets between the two sides
  for (const L of [0, 1, 2]) { const c = ["#a5aea1", "#54737a", "#2c4853"][L]; for (let x = a - 6; x < b + 6;) { const d = Math.min(x - a, b - x) / (b - a), ww = 4 + r() * 7, y = [112, 130, 143][L] + k.cl(d, 0, .4) * 20 - r() * [10, 11, 9][L]; R(g, lin(g, 0, y, 0, y + 40, [[0, c], [1, k.col(c, .5)]]), x, y, ww + .4, 170 - y); if (r() < .5) R(g, c, x + ww * .4, y - 4, 1, 4); if (L) for (let j = 0; j < 3; j++) if (r() < .6) R(g, k.col(r() < .5 ? GR : MG, .35 + L * .2), x + 1 + r() * (ww - 2), y + 2 + r() * 14, .9, 1.3); x += ww; }
    R(g, lin(g, 0, 112, 0, 168, [[0, k.col("#dcd2aa", 0)], [.3, k.col("#dcd2aa", .22)], [1, k.col("#5f9a94", .1)]]), a - 6, 112, b - a + 12, 56); }
  R(g, lin(g, 0, 161, 0, 182, [[0, "#6f9490"], [.3, "#2f4d56"], [1, "#0c1820"]]), a - 4, 161, b - a + 8, 21);
  for (let i = 0; i < 46; i++) { const y = 162 + r() * 11, c = i % 3 ? "#f7dfa8" : i % 2 ? GR : MG; R(g, k.col(c, .12 + r() * .2), i % 3 ? sun + (r() - .5) * (y - 156) * 5 : a + r() * (b - a), y, 3 + r() * 7, .5); }
  bridge(g, o, "#182a34", k.col("#f0d6a0", .75));
  S(g, "#0f1b23", .9, [o.c, 142, o.c, 134.5]); R(g, "#0f1b23", o.c - 1.4, 133.6, 2.8, .8); R(g, "#fff1c4", o.c - 1, 134.4, 2, 2.2);
  each(g, o, w, (s) => high(g, s.L, s.f ? 8 : 21, k, s.f ? 0 : a - w * .125 - 6, s.f ? 4 : 0));
  each(g, o, w, (s) => { g.save(); g.beginPath(); g.rect(-2, 108, s.L, 80); g.clip(); under(g, s, k); g.restore(); }); lamps(g, o, 0, k);
  R(g, lin(g, 0, 122, 0, 172, [[0, k.col("#5fa79c", 0)], [.5, k.col("#5fa79c", .22)], [1, k.col("#5fa79c", .05)]]), 0, 122, a - 3, 50); R(g, lin(g, 0, 122, 0, 172, [[0, k.col("#5fa79c", 0)], [.5, k.col("#5fa79c", .22)], [1, k.col("#5fa79c", .05)]]), b + 3, 122, w - b, 50);
  each(g, o, w, (s) => arches(g, s, k)); lamps(g, o, 1, k);
  for (const n of [0, 1]) { const p = []; for (let i = 0; i <= 20; i++) p.push(...cab(o, n, i / 20)); S(g, "#33434c", .7, p); } S(g, "#1b2d38", 1.6, [a + 4, 138, a + 4, 132]); R(g, "#1b2d38", a + 1.5, 132.6, 5, 1.2);
  fore(g, o, w, k); lamps(g, o, 2, k); pre(o, w, u, k);
  for (const x of [0, w]) R(g, lin(g, x, 0, x ? w - 46 : 46, 0, [[0, k.col("#081018", .6)], [1, k.col("#081018", 0)]]), x ? w - 46 : 0, 112, 46, 70);
},
move(g, W, H, u, k, t, p) {
  const w = W / u, o = plan(w, k), { a, b } = o, bt = t * 77 / 60, e = k.ease((p - .08) / .88);
  if (!C.s) { C.s = {}; for (const c of [GR, MG, RD, "#c9d8d4", "#ffdf9c"]) C.s[c] = cv(48, 48, (q) => k.glow(q, 24, 24, 24, c, 1)); }
  const dot = (c, x, y, r, al) => { if (al > .01) { g.globalAlpha = Math.min(1, al); g.drawImage(C.s[c], x - r, y - r, r * 2, r * 2); } };
  pre(o, w, u, k); const N = o.nr;
  g.scale(u, u); g.translate(0, H / u - 182);
  // red light climbing from the floor
  if (e > 0) { R(g, k.col("#1c1530", .3 * e), 0, -10, w, 192); const y = 172 - 84 * e; R(g, lin(g, 0, y, 0, 182, [[0, k.col("#d4301f", 0)], [.45, k.col("#c4281f", .2 * e)], [1, k.col("#d92a1c", .56 * e)]]), 0, y, w, 182 - y); g.save(); g.beginPath(); g.rect(a + 5, 136, b - a - 10, 15); g.rect(a + 12, 151, b - a - 24, 18); g.clip(); bridge(g, o, k.col("#1a1218", .5 * e), k.col("#ff7a55", .5 * e)); g.restore(); R(g, k.col("#ff5a3c", .75 * k.ease(p * 2 - 1)), 0, 113.4, a - 1, .8); R(g, k.col("#ff5a3c", .75 * k.ease(p * 2 - 1)), b + 1, 113.4, w - b, .8); }
  const red = (q) => k.ease((p * 1.12 - q) * 7);
  const lampsOn = (n) => o.its.forEach((q, i) => { if ((q.near == 2) != n) return; const m = red(q.q), z = .5 + .5 * Math.cos((bt + i % 2) * Math.PI), x = q.x + q.w / 2, y = q.y + q.h / 2, r = q.near ? q.w * .7 + 8 : 22; dot(q.c, x, y, r, (.04 + .2 * z) * (1 - m)); if (m > 0) { g.globalAlpha = m; g.drawImage(q.s, q.x - q.m, q.y - q.m, q.s.width / o.Z, q.s.height / o.Z); dot(RD, x, y, r * 1.1, m * (.16 + .24 * z)); } g.globalAlpha = 1; });
  // big fans in the canyon wall
  for (const [x, y, d] of o.fans) { dot(RD, x, y, 17, red(.55)); g.globalAlpha = 1; g.fillStyle = "#0c1920"; g.beginPath(); for (let i = 0; i < 5; i++) { const q = d * t * .5 + i * 1.2566; g.moveTo(x, y); g.arc(x, y, 9.2, q, q + .62); } g.fill(); EL(g, "#1d343d", x, y, 2.4, 2.4); }
  lampsOn(false);
  // cable cars
  for (let i = 0; i < 4; i++) { const n = i % 2, s = (t / (n ? 52 : 44) + (i > 1 ? .5 : 0) + n * .3 + .1) % 1, [x, y] = cab(o, n, s), al = k.cl(Math.min(s, 1 - s) * 18, 0, 1); g.globalAlpha = al; S(g, "#26343d", .7, [x, y, x, y + 3]); R(g, "#3d4c55", x - 4.4, y + 3, 8.8, 1.1); R(g, "#b99a6c", x - 3.9, y + 4, 7.8, 5); R(g, "#fbe3ad", x + (x < o.c ? 2.7 : -3.9), y + 4, 1.2, 5); R(g, "#ffe9ae", x - 2.8, y + 5, 2.1, 2); R(g, "#ffe9ae", x + .3, y + 5, 2.1, 2); }
  if (e > 0) { g.globalAlpha = Math.min(1, e * 2) * .88; g.drawImage(N, 0, 128, N.width / o.Z, 54); g.globalAlpha = 1; }
  lampsOn(true);
  // steam, and sparks that come with the red
  for (const v of o.vent) for (let i = 0; i < 4; i++) { const f = (t * .1 + v[2] + i / 4) % 1, x = v[0] + f * 11 + Math.sin(t * .5 + i * 2 + v[2] * 9) * f * 2, y = v[1] - f * 21 * v[3], al = Math.min(1, f * 5) * (1 - f), r = (3 + f * 9) * v[3]; dot("#c9d8d4", x, y, r, .5 * al); dot(RD, x, y + 1, r, .34 * al * e); }
  g.fillStyle = "#ffb27a"; for (let i = 0; i < w / 16; i++) { const f = (t * (.07 + i % 4 * .015) + i * .371) % 1, q = i * 61.8 % (w - b + a), x = (q < a ? q : q - a + b) + Math.sin(t * .7 + i) * 3; g.globalAlpha = k.cl(e * Math.sin(f * Math.PI) * .8, 0, 1); g.fillRect(x, 168 - f * 46, .9, .9); } g.globalAlpha = 1;
  for (let i = 0; i < 16; i++) { const y = 163 + i % 6 * 1.7, x = i < 6 ? o.c + Math.sin(t * .9 + i * 2) * 2 : a + 4 + (i * 53.7 + t * 1.6) % (b - a - 8); R(g, k.col(i < 6 ? "#ffe3a2" : i % 2 ? "#dcebd9" : "#ff8a66", i < 6 ? .55 : .16 + .12 * Math.sin(t * 1.3 + i)), x - 2.5, y, 5, .55); }
  // one warm lamp that does not turn
  dot("#ffdf9c", o.c, 135.4, 15 + Math.sin(t * .8), .85); g.globalAlpha = 1; R(g, "#fff4cf", o.c - 1, 134.4, 2, 2.2);
} };
}
