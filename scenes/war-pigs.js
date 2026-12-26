// Original drawing; no cover art, logos, characters or lyrics.
{
// 0 night, 1 grey dawn
const PAL = [
  { sky: [[0, "#070304"], [.3, "#140507"], [.47, "#3a0a0b"], [.59, "#8a1c0e"], [.655, "#d9501a"], [.7, "#ffa24a"], [1, "#2a0807"]], smoke: "#0e0406", sA: .2, lit: "#e0481a", lA: .13, far: "#4d0f0c", far2: "#2c0909", p0: "#5c150d", p1: "#1c0707", p2: "#0a0304", tree: "#1d0707", near: "#160706", near2: "#2a0d09", gl: "#6c240f", bark: "#5a1f10", rim: "#e2531f", water: "#ff8a3c", wood: "#0c0405", lamp: 1 },
  { sky: [[0, "#2c323c"], [.3, "#454c57"], [.47, "#6b727b"], [.59, "#989a9b"], [.655, "#d3c5b0"], [.7, "#f3dcb4"], [1, "#50545a"]], smoke: "#3f4650", sA: .06, lit: "#e9dcc6", lA: .1, far: "#858789", far2: "#64686c", p0: "#74777a", p1: "#3f4347", p2: "#1c1f23", tree: "#33373c", near: "#191c1f", near2: "#2c3034", gl: "#5b6060", bark: "#454a4e", rim: "#d8cbb8", water: "#e4d9c8", wood: "#15161a", lamp: .3 }];
const cxOf = (W) => W * .325, cv = (w, h) => { const c = document.createElement("canvas"); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };
const nearY = (x, W, H, u, k) => { const c = cxOf(W), s = k.ease((x - c + 150 * u) / (74 * u)) * k.ease((c + 184 * u - x) / (76 * u)); return H - (17 + 27 * s + (1 - s * .9) * (1.6 * Math.sin(x / u * .05) + .9 * Math.sin(x / u * .17 + 1))) * u; };
const sites = (W, u, k) => { const n = Math.max(6, Math.round(W / (62 * u))), r = k.rng(41), a = []; for (let i = 0; i < n; i++) a.push({ x: (i + .25 + r() * .5) * W / n, s: .55 + r() * .75, o: r() * 9 }); return a; };
const land = (g, W, H, f, u) => { g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W + 3 * u; x += 3 * u) g.lineTo(x, f(x)); g.lineTo(W + 3 * u, H); g.closePath(); };

function paintSky(g, W, H, u, k, m) {
  const P = PAL[m], r = k.rng(7), hy = H - 56 * u; k.sky(g, W, H, P.sky);
  for (let i = 0, n = Math.min(30, 16 * W / (390 * u)); i < n; i++) {   // long smoke banks, lit from below
    const x = r() * W, y = hy - (14 + r() * 64) * u, w = (40 + r() * 60) * u; g.save(); g.translate(x, y); g.scale(1, .13 + r() * .07); k.glow(g, 0, w * .28, w, P.lit, P.lA * 1.5); k.glow(g, 0, 0, w, P.smoke, P.sA * 2.6, false); g.restore(); }
  sites(W, u, k).forEach((s) => { for (let j = 0; j < 11; j++) { const x = s.x + (j * j * .75 + r() * 5) * u, y = hy - (j * 6 - 1) * u, R = (5 + j * 2.4) * u * (.7 + s.s * .4); if (!m && j < 6) k.glow(g, x - R * .8, y + R * .5, R, P.lit, .16 - j * .02); k.glow(g, x, y, R, P.smoke, P.sA * 3, false); } });
}

function tree(g, x, y, h, seed, c, rim, u, k, bark) {   // a shattered trunk with a few thin limbs left
  const r = k.rng(seed), w = h * .062, le = (r() - .5) * h * .34, sd = r() < .5 ? -1 : 1, V = Array.from({ length: 12 }, r), n = 2 + (V[0] > .45);
  const all = () => { g.beginPath(); g.moveTo(x - w * 1.8, y + u); g.quadraticCurveTo(x - w * .7, y - h * .15, x + le * .8 - w * .5, y - h * .8); g.lineTo(x + le - sd * w * .4, y - h); g.lineTo(x + le * .9, y - h * .84); g.lineTo(x + le + sd * w * .45, y - h * .9); g.lineTo(x + le * .8 + w * .55, y - h * .72); g.quadraticCurveTo(x + w * .8, y - h * .15, x + w * 1.9, y + u); g.fill();
    for (let i = 0; i < n; i++) { const q = .36 + i * .16 + V[i] * .08, d = i % 2 ? sd : -sd, l = h * (.16 + V[i + 3] * .24), a = .15 + V[i + 6] * .75, bx = x + le * q * q, by = y - h * q, mx = bx + d * l * .55, my = by - l * a * .35, ex = bx + d * l, ey = by - l * a, z = w * .42; g.beginPath(); g.moveTo(bx, by + z); g.quadraticCurveTo(mx, my + z * 1.1, ex, ey); g.quadraticCurveTo(mx, my - z * .4, bx, by - z); g.fill(); g.beginPath(); g.moveTo(mx - d * z * .7, my); g.lineTo(mx + d * l * .16, my + l * (V[i + 8] - .62) * .8); g.lineTo(mx + d * z * .7, my); g.fill(); } };
  g.save(); g.fillStyle = rim; g.translate(-.5 * u * (h > 50 * u ? 1.4 : 1), -.3 * u); all(); g.restore(); if (bark) { g.save(); g.fillStyle = bark; all(); g.translate(1.5 * u, .5 * u); g.fillStyle = c; g.globalAlpha = .6; all(); g.translate(1.1 * u, .4 * u); g.globalAlpha = .85; g.clip(); all(); g.restore(); } else { g.fillStyle = c; all(); }
}

function chair(g, x, y, w, h, u, P, lit, k) {
  const sh = (d) => { g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2 - d, y - h + 5 * u); g.quadraticCurveTo(x - w * .28, y - h + 3.6 * u, x, y - h - d); g.quadraticCurveTo(x + w * .28, y - h + 3.6 * u, x + w / 2 + d, y - h + 5 * u); g.lineTo(x + w / 2, y); g.closePath(); g.fill(); [-1, 1].forEach((s) => { g.beginPath(); g.arc(x + s * w * .46, y - h + 3.6 * u, 1.15 * u + d, 0, 7); g.fill(); }); };
  g.fillStyle = P.rim; sh(.55 * u); g.fillStyle = P.wood; sh(0); g.fillStyle = lit; g.beginPath(); g.moveTo(x - w * .34, y); g.lineTo(x - w * .34, y - h + 8 * u); g.quadraticCurveTo(x - w * .16, y - h + 6.6 * u, x, y - h + 4 * u); g.quadraticCurveTo(x + w * .16, y - h + 6.6 * u, x + w * .34, y - h + 8 * u); g.lineTo(x + w * .34, y); g.fill();
  g.fillStyle = k.col(P.rim, .35); for (let i = 0; i < 6; i++) [-1, 1].forEach((d) => g.fillRect(x + d * w * .27 - .3 * u, y - h + (10 + i * 3.6) * u, .6 * u, .6 * u));
}

function fallen(g, x, y, u, P, k) {   // a chair on its back: legs to the table, seat upright, backrest on the grass
  const L = P.lamp, at = (a) => [(a[0] + a[2] * .5) * u, -(a[1] + a[2] * .36) * u], poly = (c, ...a) => { g.fillStyle = c; g.beginPath(); a.forEach((q) => g.lineTo(...at(q))); g.closePath(); g.fill(); };
  const dk = P.wood, md = k.mix(P.wood, P.rim, .34), hi = k.mix(P.wood, P.rim, .85), cl = k.mix("#5b4a46", "#8e2f18", L), cl2 = k.mix("#7a6660", "#7e2a13", L);
  const box = (a, b, c, d, e, f) => { poly(md, [b, c, e], [b, d, e], [b, d, f], [b, c, f]); poly(hi, [a, d, e], [b, d, e], [b, d, f], [a, d, f]); poly(dk, [a, c, e], [b, c, e], [b, d, e], [a, d, e]); };
  g.save(); g.translate(x, y); g.rotate(.03); g.fillStyle = "rgba(0,0,0,.55)"; g.beginPath(); g.ellipse(8 * u, .2 * u, 27 * u, 2.6 * u, 0, 0, 7); g.fill();
  [11.6, 0].forEach((z) => { box(-14, 0, 0, 2, z, z + 2); box(-8, -6.6, 2, 11, z + .4, z + 1.4); box(-14, 0, 11, 13, z, z + 2); });
  box(0, 2.4, 0, 14, -.6, 14.2); poly(cl, [2.4, 2.6, 1], [2.4, 12.8, 1], [2.4, 12.8, 12.6], [2.4, 2.6, 12.6]);
  poly(dk, [2.4, 0, 0], [22, 0, 0], [25.5, 0, 6.8], [25.5, 1.8, 6.8], [22, 1.8, 0], [2.4, 1.8, 0]); poly(hi, [2.4, 1.8, 0], [22, 1.8, 0], [25.5, 1.8, 6.8], [22, 1.8, 13.6], [2.4, 1.8, 13.6]); poly(cl2, [4, 1.8, 2.2], [20.6, 1.8, 2.2], [22.6, 1.8, 6.8], [20.6, 1.8, 11.4], [4, 1.8, 11.4]);
  g.restore();
}

function paintLand(g, W, H, u, k, m) {
  const P = PAL[m], hy = H - 56 * u, c = cxOf(W), r = k.rng(19), ny = (x) => nearY(x, W, H, u, k);
  g.fillStyle = P.far; land(g, W, H, (x) => hy - (2.5 + 2 * Math.sin(x / u * .021) + 1.2 * Math.sin(x / u * .06 + 2)) * u, u); g.fill();   // far ridge and a ruined town
  for (let x = 6 * u; x < W;) { const w = (5 + r() * 9) * u, h = (4 + r() * 8) * u, y = hy + u, q = r(); if (q < .62) { g.fillStyle = q < .3 ? P.far : P.far2; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - h); g.lineTo(x + w * .2, y - h - 2 * u); g.lineTo(x + w * .36, y - h * .75); g.lineTo(x + w * .6, y - h * .85); g.lineTo(x + w * .7, y - h * .5); g.lineTo(x + w, y - h * .42); g.lineTo(x + w, y); g.fill(); if (q < .2) g.fillRect(x + w * .74, y - h - 5 * u, 1.6 * u, h + 5 * u); g.fillStyle = k.col(P.water, .75); for (let i = 0; i < 2; i++) g.fillRect(x + w * (.14 + i * .3), y - h * .56, 1.1 * u, 1.7 * u); } x += w + r() * 16 * u; }
  let q = g.createLinearGradient(0, hy, 0, H); q.addColorStop(0, P.p0); q.addColorStop(.28, P.p1); q.addColorStop(1, P.p2); g.fillStyle = q; land(g, W, H, (x) => hy + .9 * u * Math.sin(x / u * .04), u); g.fill();
  for (let i = 0, n = 26 * W / (390 * u); i < n; i++) {   // shell holes, some full of water that holds the sky
    const d = Math.pow(r(), .8), x = r() * W, y = hy + (4 + d * 34) * u, w = (4 + d * 15) * u * (.6 + r() * .6), h = w * .13; g.fillStyle = k.col(P.p2, .75); g.beginPath(); g.ellipse(x, y, w * 1.2, h * 1.7, 0, 0, 7); g.fill(); g.strokeStyle = k.col(P.rim, .3); g.lineWidth = .6 * u; g.beginPath(); g.ellipse(x, y + h * .2, w * 1.2, h * 1.7, 0, .2, 2.9); g.stroke(); if (i % 5 < 3) { g.fillStyle = k.col(P.water, .8 - d * .15); g.beginPath(); g.ellipse(x, y + h * .3, w * .8, h * .8, 0, 0, 7); g.fill(); g.fillStyle = k.col(P.p2, .5); g.fillRect(x - w * .3, y + h * .2, w * .5, .5 * u); } }
  for (let x = 3 * u, i = 0; x < W; i++, x += (24 + r() * 44) * u) { const d = r(); if (x > c - 74 * u && x < c + 132 * u) continue; tree(g, x, hy + (3 + d * 13) * u, (13 + d * 21) * u, 60 + i, d < .45 ? k.mix(P.tree, P.far, .45) : P.tree, k.col(P.rim, .5), u, k); }
  // the rise
  g.save(); g.translate(0, -.8 * u); g.fillStyle = k.col(P.rim, .8); land(g, W, H, ny, u); g.fill(); g.restore();
  for (let i = 0; i < 18; i++) { const e = i / 17; g.fillStyle = k.mix(P.gl, P.near, 1 - Math.pow(1 - e, 1.7)); land(g, W, H, (x) => ny(x) + (e * 5 + e * e * 21) * u, u); g.fill(); }
  for (let i = 0, n = 46 * W / (390 * u); i < n; i++) { const x = r() * W, e = r(), y = ny(x) + (3 + e * 24) * u, w = (2 + e * 5) * u * (.6 + r() * .7), h = w * .24; g.fillStyle = k.col(P.near, .55); g.beginPath(); g.ellipse(x, y + h * .5, w, h, 0, 0, 7); g.fill(); g.fillStyle = k.mix(P.gl, P.near, .2 + e * .45, .8); g.beginPath(); g.ellipse(x, y, w * .9, h, 0, 3.14, 6.29); g.fill(); }   // clods
  g.lineWidth = .6 * u; for (let i = 0, n = 150 * W / (390 * u); i < n; i++) { const x = r() * W, e = r(), y = ny(x) + e * e * 24 * u; g.strokeStyle = e < .25 ? k.col(P.rim, .5) : k.mix(P.near2, P.rim, .42, .75); g.beginPath(); g.moveTo(x, y + .5 * u); g.lineTo(x + (r() - .3) * 2.4 * u, y - (1 + r() * 2.6) * u); g.stroke(); }
  const fy = H - 43 * u, ty = fy - 16 * u, L = P.lamp, lx = c + 12 * u, ly = ty - 13 * u, warm = (R, a, b) => { const z = g.createRadialGradient(lx, ly + 6 * u, 0, lx, ly + 6 * u, R * u); z.addColorStop(0, k.mix(P.near2, a, L)); z.addColorStop(1, k.mix(P.near, b, L)); return z; };
  g.save(); g.translate(c, fy + 2 * u); g.scale(1, .1); k.glow(g, 0, 0, 84 * u, "#000000", .95, false); g.restore();
  // boot tracks: they all walked away
  for (let i = 0; i < 26; i++) { const e = i / 25, x = c + (70 - 96 * e - 26 * Math.sin(e * 3)) * u + (i % 2 ? 2 : -2) * u * (1 + e), y = fy + (4 + 27 * e * e + 4 * e) * u, z = (.7 + e * .8) * u; g.fillStyle = "rgba(0,0,0,.6)"; g.beginPath(); g.ellipse(x, y, 2 * z, .8 * z, .25, 0, 7); g.fill(); g.strokeStyle = k.col(P.rim, .42 - e * .12); g.lineWidth = .5 * u; g.beginPath(); g.ellipse(x, y + .2 * u, 2 * z, .8 * z, .25, .3, 2.9); g.stroke(); }
  // chairs behind the table, the middle one tallest
  const face = warm(52, "#a8431c", "#240a08"); [-50, -25, 25, 50, 0].forEach((d) => { chair(g, c + d * u, ty, (d ? 15 : 18) * u, (d ? 30 - Math.abs(d) * .05 : 37) * u, u, P, face, k); }); g.fillStyle = k.col(P.near, .72); g.fillRect(c - 58 * u, ty, 116 * u, 14 * u);
  g.fillStyle = P.wood; [-50, -25, 0, 25, 50].forEach((d) => [-6, 5].forEach((e) => g.fillRect(c + (d + e) * u, ty, 1.5 * u, 15 * u)));
  // table
  const quad = (a, b, y0, y1) => { g.beginPath(); g.moveTo(c + a * u * .94, y0); g.lineTo(c + b * u * .94, y0); g.lineTo(c + b * u, y1); g.lineTo(c + a * u, y1); g.closePath(); g.fill(); };
  g.fillStyle = P.wood; [-60, 56].forEach((d) => { g.fillRect(c + d * u, ty, 4 * u, 17 * u); g.fillRect(c + (d - .8) * u, ty + 7 * u, 5.6 * u, 2 * u); g.fillRect(c + (d - .8) * u, fy - u, 5.6 * u, 2.2 * u); }); g.fillRect(c - 58 * u, fy - 5 * u, 116 * u, 1.3 * u);
  g.fillStyle = warm(74, "#a8551f", "#2b0d09"); quad(-66, 66, ty - 5.5 * u, ty); g.fillStyle = P.wood; g.fillRect(c - 66 * u, ty, 132 * u, 3.2 * u); g.fillStyle = k.mix(P.wood, P.rim, .35); g.fillRect(c - 66 * u, ty, 132 * u, .5 * u);
  g.fillStyle = warm(52, "#ffe2a6", "#8d5a34"); quad(-34, 32, ty - 4.9 * u, ty);
  g.strokeStyle = k.col("#7a3a1c", .7); g.lineWidth = .45 * u; for (let i = 0; i < 3; i++) { g.beginPath(); for (let j = 0; j < 9; j++) g.lineTo(c + (-30 + j * 7.2) * u, ty - (1 + i * 1.4 + .7 * Math.sin(j * 1.7 + i * 2)) * u); g.stroke(); }
  [[-28, 0], [-22, 1], [-24, 2], [-16, 0], [-10, 1], [21, 1], [25, 0], [28, 2]].forEach((a) => { const x = c + a[0] * u, y = ty - (1 + a[1] * 1.3) * u, s = Math.sign(x - lx); g.strokeStyle = "rgba(40,12,6,.5)"; g.lineWidth = .8 * u; g.beginPath(); g.moveTo(x, y); g.lineTo(x + s * 4 * u, y + .5 * u); g.stroke(); g.fillStyle = a[0] < 0 ? "#7c1410" : "#1a0c0c"; g.fillRect(x - .95 * u, y - .7 * u, 1.9 * u, .8 * u); g.fillRect(x - .5 * u, y - 2.6 * u, u, 2.4 * u); g.beginPath(); g.arc(x, y - 3 * u, .8 * u, 0, 7); g.fill(); });
  [-48, -57, 45].forEach((d) => { const x = c + d * u, y = ty - 2 * u; g.fillStyle = k.mix(P.rim, "#ffca80", .4); g.fillRect(x - .3 * u, y - 2.6 * u, .6 * u, 2.6 * u); g.fillRect(x - 1.1 * u, y - .4 * u, 2.2 * u, .6 * u); g.beginPath(); g.arc(x, y - 4 * u, 1.6 * u, 0, 3.15); g.fill(); });
  // lamp
  g.fillStyle = "#1c0b08"; g.fillRect(lx - .6 * u, ly - 4 * u, 1.2 * u, 15 * u); g.beginPath(); g.ellipse(lx, ty - 2 * u, 3.8 * u, 1.2 * u, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(lx - 7.5 * u, ly + .5 * u); g.quadraticCurveTo(lx - 5.5 * u, ly - 5 * u, lx, ly - 5.5 * u); g.quadraticCurveTo(lx + 5.5 * u, ly - 5 * u, lx + 7.5 * u, ly + .5 * u); g.fill(); g.strokeStyle = P.rim; g.lineWidth = .6 * u; g.stroke(); g.fillStyle = k.mix("#8b6a4a", "#fff0c4", L); g.beginPath(); g.ellipse(lx, ly + .6 * u, 6.8 * u, 1.3 * u, 0, 0, 7); g.fill();
  // one chair knocked over in the hurry
  fallen(g, c + 91 * u, fy + 3.4 * u, u, P, k);
  // wire
  const x0 = c + 152 * u, step = 40 * u, run = (a, b) => { const pts = []; for (let x = a, i = 0; x < b; i++, x += step) pts.push([x, ny(x) + (4 + (i % 2) * 2) * u, (i % 3 - 1) * 2 * u]); for (let i = 0; i < pts.length; i++) { const [x, y, l] = pts[i], h = (i % 5 === 3 ? 13 : 21) * u; if (pts[i + 1]) { const [X, Y, M] = pts[i + 1]; [.95, .62, .3].forEach((s, n) => { if ((i * 2 + n) % 7 === 5) { g.strokeStyle = k.col(P.rim, .6); g.lineWidth = .65 * u; g.beginPath(); g.moveTo(x + l * s, y - h * s); g.bezierCurveTo(x + 9 * u, y - h * s + 9 * u, x + 17 * u, y - 2 * u, x + 13 * u, y - 7 * u); g.stroke(); return; } const ax = x + l * s, ay = y - h * s, bx = X + M * s, by = Y - ((i + 1) % 5 === 3 ? 13 : 21) * u * s, sag = (3 + n) * u; g.strokeStyle = k.col(P.rim, .72 - n * .14); g.lineWidth = .65 * u; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + bx) / 2, (ay + by) / 2 + sag * 2, bx, by); g.stroke(); for (let j = 1; j < 7; j++) { const e = j / 7, zx = ax + (bx - ax) * e, zy = ay + (by - ay) * e + 4 * sag * e * (1 - e); g.beginPath(); g.moveTo(zx - 1.2 * u, zy - 1.4 * u); g.lineTo(zx + 1.2 * u, zy + 1.4 * u); g.moveTo(zx + 1.2 * u, zy - 1.2 * u); g.lineTo(zx - 1.2 * u, zy + 1.2 * u); g.stroke(); } }); } g.lineCap = "butt"; [[P.rim, -.6], [P.near, 0]].forEach((a) => { g.strokeStyle = a[0]; g.lineWidth = 2.2 * u; g.beginPath(); g.moveTo(x + a[1] * u, y + 3 * u); g.lineTo(x + l + a[1] * u, y - h * 1.06); g.stroke(); }); } }; run(x0, W + step);  if (c - 175 * u > 0) run(c - 175 * u - step * Math.ceil((c - 175 * u) / step), c - 135 * u);
  // near frame
  tree(g, W - 17 * u, H + 2 * u, 88 * u, 5, P.near, k.col(P.rim, .85), u, k, P.bark); tree(g, 13 * u, H + 2 * u, 76 * u, 12, P.near, k.col(P.rim, .85), u, k, P.bark); if (W > 700 * u) tree(g, W * .66, H, 70 * u, 23, P.near, k.col(P.rim, .85), u, k, P.bark);
}

const beam = (k) => { const c = cv(256, 64), g = c.getContext("2d"); for (let x = 0; x < 256; x++) { const e = x / 255, h = 1.5 + 28 * e, a = .62 * Math.pow(1 - e, 1.3) * Math.min(1, x / 6), q = g.createLinearGradient(0, 32 - h, 0, 32 + h); [0, .2, .38, .5, .62, .8, 1].forEach((s, i) => q.addColorStop(s, k.col("#ffc89c", a * [0, .2, .72, 1, .72, .2, 0][i]))); g.fillStyle = q; g.fillRect(x, 32 - h, 1, h * 2); } return c; };
let C = null;
const cache = (g, W, H, u, k) => {
  const S = g.getTransform ? g.getTransform().a || 1 : 1, key = [W, H, u, S].join(); if (C && C.key === key) return C;
  const mk = (f) => { const c = cv(W * S, H * S), q = c.getContext("2d"); q.scale(S, S); f(q); return c; }, dot = (h) => { const c = cv(96, 96); k.glow(c.getContext("2d"), 48, 48, 48, h, 1, false); return c; };
  return C = { key, sky1: mk((q) => paintSky(q, W, H, u, k, 1)), land0: mk((q) => paintLand(q, W, H, u, k, 0)), land1: mk((q) => paintLand(q, W, H, u, k, 1)), fire: dot("#ff6a22"), lamp: dot("#ffb65c"), smoke: dot("#12060a"), beam: beam(k), st: sites(W, u, k) };
};

SC["war-pigs"] = { cd: "black-sabbath-paranoid", song: /^war pigs/i,
  back(g, W, H, u, k) { paintSky(g, W, H, u, k, 0); const c = cache(g, W, H, u, k); g.drawImage(c.land0, 0, 0, W, H); },
  move(g, W, H, u, k, t, p) {
    const c = cache(g, W, H, u, k), hy = H - 56 * u, cx = cxOf(W), a = k.ease((p - .64) / .3), f = (.6 + .4 * k.ease(p / .4)) * (1 - k.ease((p - .64) / .27)), b = k.beat(t, 88), pulse = b.n % 2 ? 0 : b.hit, sp = (s, x, y, rx, ry, al) => { if (al > .004) { g.globalAlpha = Math.min(1, al); g.drawImage(s, x - rx, y - ry, rx * 2, ry * 2); } };
    if (a > 0) { g.globalAlpha = a; g.drawImage(c.sky1, 0, 0, W, H); }
    if (a < 1) {   // slow searchlights from behind the ridge
      g.globalCompositeOperation = "lighter"; const X = W > 700 * u ? [.07, .47, .66, .9] : [.06, .64, .87], n = X.length; for (let i = 0; i < n; i++) { const x = W * X[i], an = -1.571 + (i % 2 ? -.35 : .3) + .5 * Math.sin(t * (.13 + i * .021) + i * 2.1); g.save(); g.translate(x, hy + 2 * u); g.rotate(an); g.globalAlpha = 1 - a; g.drawImage(c.beam, 0, -16 * u, 140 * u, 32 * u); g.restore(); }
      c.st.forEach((s) => { const fl = .8 + .12 * Math.sin(t * 2.3 + s.o) + .08 * Math.sin(t * 5.1 + s.o * 3) + .14 * pulse; sp(c.fire, s.x, hy - 3 * u, 46 * u * s.s, 30 * u * s.s, f * fl * .62); });
      g.globalCompositeOperation = "source-over"; c.st.forEach((s) => { for (let j = -2; j < 3; j++) { const h = (13 - Math.abs(j) * 3.4) * u * s.s * f * (.8 + .25 * Math.sin(t * 3.7 + s.o + j * 2) + .15 * pulse), x = s.x + j * 3 * u * s.s, w = 2.6 * u * s.s, sw = (2 + Math.sin(t * 2.6 + j + s.o)) * u; [["#f0591a", 1], ["#ffc163", .58]].forEach((z) => { g.globalAlpha = Math.min(1, f * 1.2) * .9; g.fillStyle = z[0]; const e = z[1]; g.beginPath(); g.moveTo(x - w * e, hy); g.quadraticCurveTo(x - w * e, hy - h * .5 * e, x + sw * e, hy - (h + 4 * u * f) * e); g.quadraticCurveTo(x + w * 1.1 * e, hy - h * .4 * e, x + w * e, hy); g.fill(); }); } }); }
    for (let i = 0, n = W > 700 * u ? 9 : 5; i < n; i++) { const w = (52 + i % 3 * 16) * u, x = ((i * .37 % 1) * (W + 2 * w) + t * (2.2 + i % 3 * 1.1) * u) % (W + 2 * w) - w; sp(c.smoke, x, hy - (20 + i * 17 % 38) * u, w, 9 * u, .42 * (1 - a * .82)); }
    g.globalAlpha = 1; if (a < 1) g.drawImage(c.land0, 0, 0, W, H); if (a > 0) { g.globalAlpha = a; g.drawImage(c.land1, 0, 0, W, H); }
    const fy = H - 43 * u, ty = fy - 16 * u, lx = cx + 12 * u, ly = ty - 13 * u, L = (1 - .8 * k.ease((p - .84) / .12)) * (.93 + .05 * Math.sin(t * 1.9) + .02 * Math.sin(t * 7.3));
    // the map hangs over the edge and stirs in the wind
    g.globalAlpha = 1; const m0 = cx - 34 * u, mw = 66 * u, yb = (e) => ty + (9 + 1.3 * Math.sin(e * 9 - t * 1.7) + .7 * Math.sin(e * 17 - t * 2.6)) * u; g.fillStyle = k.mix("#a8703c", "#8f8779", a); g.beginPath(); g.moveTo(m0, ty - .2 * u); for (let i = 0; i <= 14; i++) g.lineTo(m0 + mw * i / 14, yb(i / 14)); g.lineTo(m0 + mw, ty - .2 * u); g.fill();
    for (let i = 0; i < 33; i++) { const s = Math.cos(i / 33 * 9 - t * 1.7); g.fillStyle = s > 0 ? "rgba(255,214,150," + (s * .16).toFixed(3) + ")" : "rgba(30,6,4," + (-s * .3).toFixed(3) + ")"; g.fillRect(m0 + mw * i / 33, ty, mw / 33, yb((i + .5) / 33) - ty - .4 * u); }
    g.strokeStyle = "rgba(96,28,16,.7)"; g.lineWidth = .5 * u; for (let j = 0; j < 2; j++) { g.beginPath(); for (let i = 1; i < 14; i++) g.lineTo(m0 + mw * i / 14, ty + (2.4 + j * 3 + Math.sin(i * 1.9 + j * 2)) * u); g.stroke(); }
    g.globalCompositeOperation = "lighter"; sp(c.lamp, lx, ly + 7 * u, 74 * u, 32 * u, .5 * L); sp(c.lamp, lx, ly + u, 15 * u, 9 * u, .8 * L);
    c.st.forEach((s, i) => sp(c.fire, s.x, hy + 5 * u, 44 * u, 8 * u, f * (.24 + .06 * Math.sin(t * 1.3 + i))));
    c.st.forEach((s, i) => sp(c.fire, s.x, H - 20 * u, 62 * u, 17 * u, f * (.1 + .035 * Math.sin(t * 1.7 + i * 2) + .03 * pulse)));
    sp(c.lamp, cx, fy + 15 * u, 92 * u, 13 * u, .16 * L);
    g.globalCompositeOperation = "source-over";
    // a torn sheet caught on the wire
    { const x = cx + 168 * u, y = nearY(x, W, H, u, k) - 13 * u, w = (e) => Math.sin(t * 3 - e * 2) * 1.2 * u; g.globalAlpha = 1; g.fillStyle = k.mix("#c9824a", "#d9d2c6", a); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 5 * u, y + u + w(1)); g.lineTo(x + 10 * u, y + w(2)); g.lineTo(x + 9 * u, y + 5 * u + w(2)); g.lineTo(x + 5 * u, y + 7 * u + w(1)); g.lineTo(x + u, y + 6 * u); g.fill(); }
    // at first light the only red left is in the grass
    const po = k.ease((p - .84) / .1); if (po > 0) { const r = k.rng(77), n = Math.round(W / (15 * u)); g.lineWidth = .6 * u; for (let i = 0; i < n; i++) { const v = (i + r()) / n, x = v * W + Math.sin(v * 40) * 12 * u, z = r(), y = nearY(x, W, H, u, k) + (6 + z * 17) * u, h = (3 + z * 4) * u * po, s = Math.sin(t * 1.1 + x * .05) * .7 * u; g.globalAlpha = po; g.strokeStyle = "#75806d"; g.beginPath(); g.moveTo(x, y); g.lineTo(x + s, y - h); g.stroke(); g.fillStyle = "#c62a1c"; g.beginPath(); g.ellipse(x + s, y - h, (1 + z * .8) * u * po, (.8 + z * .5) * u * po, 0, 0, 7); g.fill(); g.fillStyle = "#4a0d0c"; g.fillRect(x + s - .4 * u, y - h - .2 * u, .8 * u, .7 * u); } }
    // ash falls, embers climb
    const r = k.rng(303), n = Math.round(64 * Math.min(2.4, W / (390 * u))); for (let i = 0; i < n; i++) { const x0 = r(), y0 = r(), z = r(), o = r() * 6.3, em = i % 4 === 0, v = (em ? -9 : 5 + z * 7) * u, span = H + 10 * u, x = (((x0 * W + t * (3 + z * 5) * u + Math.sin(t * .6 + o) * 5 * u) % W) + W) % W, y = (((y0 * span + t * v) % span) + span) % span, s = (.6 + z * z * 1.1) * u; g.globalAlpha = em ? f * (.5 + .3 * Math.sin(t * 2 + o)) : .3 + z * .35; g.fillStyle = em ? "#ff8b3a" : a > .5 ? "#eae6df" : "#c4a294"; g.fillRect(x, y, s, s * (em ? 1 : .7)); }
    g.globalAlpha = 1;
  } };
}
