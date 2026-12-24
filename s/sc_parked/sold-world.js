{
const NV = "#0a1120", SL = "#22344a", MI = "#8fa5ab", IV = "#f1ecd6", AM = "#ffb765", cache = {};
const cv = (w, h) => { const c = document.createElement("canvas"); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };
const L = (W, H, u) => ({ cx: W * (u > 1.2 ? .32 : .36), yw: H - 43 * u, yt: H - 80 * u, run: 92 * u, cap: 15 * u });
// one flight of steps on arches, rising from (x0, water) to (x1, y1)
const flight = (g, u, k, x0, x1, yw, y1, n, top, low, lit, cap, mx) => {
  const d = Math.sign(x1 - x0), dx = (x1 - x0) / n, dy = (yw - y1) / n, xe = x1 + d * cap, at = (x) => yw - cl01((x - x0) / (x1 - x0)) * (yw - y1), q = g.createLinearGradient(0, y1, 0, yw + 2 * u);
  q.addColorStop(0, top); q.addColorStop(.45, top); q.addColorStop(1, low); g.fillStyle = q; g.beginPath(); g.moveTo(x0, yw + u);
  for (let i = 0; i < n; i++) { g.lineTo(x0 + i * dx, yw - (i + 1) * dy); g.lineTo(x0 + (i + 1) * dx, yw - (i + 1) * dy); }
  g.lineTo(xe, y1); g.lineTo(xe, yw + u); g.closePath();
  const bw = 13.5 * u, pw = 3.6 * u, r = (bw - pw) / 2, arcs = [];
  for (let x = xe - d * (pw + r); (x - x0) * d > bw; x -= d * bw) { const s = at(x - d * r) + 4.2 * u + r; if (s > yw - 3 * u) break; arcs.push([x, s]); g.moveTo(x - r, yw + u); g.lineTo(x - r, s); g.arc(x, s, r, Math.PI, 0); g.lineTo(x + r, yw + u); g.closePath(); }
  g.fill("evenodd");
  for (let i = 0; i <= n; i++) { const x = x0 + i * dx, y = yw - Math.min(n, i + 1) * dy, w = i < n ? dx : d * cap, a = lit * (.25 + .75 * Math.exp(-Math.abs(x - mx) / (70 * u))); if (!w) continue; g.fillStyle = k.col(IV, a); g.fillRect(Math.min(x, x + w), y - .3 * u, Math.abs(w), .8 * u); g.fillStyle = k.col(NV, lit * .35); g.fillRect(Math.min(x, x + w), y + .9 * u, Math.abs(w), .7 * u); }
  g.lineWidth = .7 * u; arcs.forEach(([x, s]) => { g.strokeStyle = k.col(IV, lit * .3); g.beginPath(); const f = x < mx ? 0 : 1; g.arc(x, s, r, f ? 0 : Math.PI, Math.PI * 1.5, !!f); g.moveTo(x + (f ? r : -r), s); g.lineTo(x + (f ? r : -r), yw - 5 * u); g.stroke(); });
};
const cl01 = (x) => Math.max(0, Math.min(1, x));
// near steps: tread i of a side, -1 left, 1 right
const NS = [[-1, 3], [1, 5]], SW = 27, SH = 8;
const tread = (W, H, u, s, n, i) => { const x = s > 0 ? W - (n - i) * SW * u + 9 * u : (n - i) * SW * u - 9 * u; return [x, H - 6 * u - (i + 1) * SH * u]; };
const isle = (W, H, u) => W / u > 620 ? [[W * .56, H - 15 * u]] : [];
const candles = (W, H, u) => { const o = []; NS.forEach(([s, n]) => { for (let i = 0; i < n; i++) { const [x, y] = tread(W, H, u, s, n, i); [[8, 9], [13.5, 5.5], [20, 7.5]].forEach(([a, h], j) => { if ((i * 2 + j + (s > 0 ? 0 : 1)) % 3 === 2 || (i % 2 && j > 0)) return; o.push([x + s * a * u, y - (1.2 + j % 2 * 1.6) * u, (h + i % 3) * u]); }); } }); isle(W, H, u).forEach(([x, y]) => o.push([x + 9 * u, y - 2 * u, 8 * u], [x + 15 * u, y - 3.4 * u, 5.5 * u], [x + 47 * u, y - 2 * u, 7 * u])); return o; };
const lily = (g, u, k, x, y, a, z) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(u * z, u * z); const q = g.createLinearGradient(0, 0, 0, -9); q.addColorStop(0, "#93a88c"); q.addColorStop(.45, "#d9dfd3"); q.addColorStop(1, "#fbf8ec");
  const pet = (tx, ty, w, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(tx * .1 - w, -4, tx * .5 - w, ty - 1, tx, ty); g.bezierCurveTo(tx * .6 + w, ty + .8, tx * .1 + w, -4, 0, 0); g.fill(); };
  pet(-3.2, -8.6, 1.3, "#b4c0bd"); pet(3.2, -8.6, 1.3, "#b4c0bd"); pet(0, -10, 1.7, "#c9d2cb"); g.strokeStyle = "#c98a3c"; g.lineWidth = .5; g.beginPath(); [-1.4, 0, 1.4].forEach((v) => { g.moveTo(0, -5); g.lineTo(v, -9.4); }); g.stroke(); pet(-5.4, -6.6, 1.4, q); pet(5.4, -6.6, 1.4, q); pet(.4, -7.2, 1.9, q); g.restore(); };
const bunch = (g, u, k, x, y, s, z) => { g.lineCap = "round"; const H = [[-12, -14, -1], [12, -16, .95], [-7, -22, -.5], [6, -24, .4], [0, -16, .1]];
  g.fillStyle = k.col("#04070e", .55); g.beginPath(); g.ellipse(x, y, 5 * u * z, 1.3 * u, 0, 0, 7); g.fill();
  H.concat([[-14, -7], [13, -8], [5, -12], [-5, -13]]).forEach(([a, b, r]) => { const X = x + s * a * u * z, Y = y + b * u * z; if (r == null) { g.fillStyle = "#1d3a35"; g.beginPath(); g.moveTo(x, y - 6 * u * z); g.quadraticCurveTo(x + (X - x) * .3, Y - 2 * u, X, Y); g.quadraticCurveTo(x + (X - x) * .6, Y + 4 * u, x, y - 6 * u * z); g.fill(); } else { g.strokeStyle = "#2c4d42"; g.lineWidth = .9 * u; g.beginPath(); g.moveTo(x, y - 6 * u * z); g.quadraticCurveTo(x, Y + 6 * u, X, Y); g.stroke(); } });
  H.forEach(([a, b, r]) => lily(g, u, k, x + s * a * u * z, y + b * u * z, s * r, z * .95));
  const q = g.createLinearGradient(x - 3 * u, 0, x + 3 * u, 0); q.addColorStop(0, s > 0 ? "#4d6374" : "#111b2a"); q.addColorStop(1, s > 0 ? "#111b2a" : "#4d6374"); g.fillStyle = q; g.beginPath(); g.moveTo(x - 1.7 * u * z, y - 8 * u * z); g.quadraticCurveTo(x - 4.4 * u * z, y - 3 * u * z, x - 2.2 * u * z, y); g.lineTo(x + 2.2 * u * z, y); g.quadraticCurveTo(x + 4.4 * u * z, y - 3 * u * z, x + 1.7 * u * z, y - 8 * u * z); g.fill(); };
// a walker, facing right; A, B = feet from his middle, sw = coat sway, m = moonlit edge (+ front, - back)
const man = (g, k, A, B, kn, sw, m) => { g.strokeStyle = g.fillStyle = "#070c17"; g.lineCap = g.lineJoin = "round"; g.lineWidth = 1.3;
  [A, B].forEach(([x, y], i) => { g.beginPath(); g.moveTo(.1, -6); g.quadraticCurveTo(x * .5 + .7 + (i ? kn : 0), y * .5 - 3.3 - (i ? kn * .5 : 0), x - .2, y - .7); g.lineTo(x + .7, y - .6); g.stroke(); });
  g.beginPath(); g.moveTo(.9, -11.6); g.quadraticCurveTo(2, -10.6, 1.7, -7); g.lineTo(2.1, -3.7); g.lineTo(-2.4 - sw, -3.3); g.quadraticCurveTo(-1.7, -7, -1.7, -10); g.quadraticCurveTo(-1.5, -11.6, -.3, -11.8); g.fill(); g.beginPath(); g.ellipse(.5, -13.2, 1.25, 1.5, .1, 0, 7); g.fill();
  const f = m > 0 ? 1 : -1; g.strokeStyle = k.col(IV, .75 * Math.abs(m)); g.lineWidth = .5; g.beginPath(); g.arc(.5, -13.2, 1.35, f > 0 ? -1.3 : 1.9, f > 0 ? .9 : 4.4); g.moveTo(f * 1.6, -10.6); g.lineTo(f * 1.8, -4.2); g.stroke(); };
// the near stones, their flowers and the candle light on them: one sprite, laid over mist and water so both pass behind
const NH = 92, near = (W, H, u, k, pr) => { const key = [W, H, u, pr].join(); if (cache.key === key) return cache; cache.key = key; const o = cache.near = cv(W * pr, NH * u * pr), g = o.getContext("2d"), R = k.rng(29), C = cache.cand = candles(W, H, u); g.scale(pr, pr); g.translate(0, NH * u - H);
  const P = (c, ...a) => { g.fillStyle = c; g.beginPath(); a.forEach((v) => g.lineTo(v[0], v[1])); g.fill(); }, bar = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  // one block of masonry: courses, joints, a worn lip, moss
  const wall = (x, w, y) => { const q = g.createLinearGradient(0, y, 0, y + 22 * u); q.addColorStop(0, "#1b293b"); q.addColorStop(1, "#080e19"); g.fillStyle = q; g.fillRect(x, y, w + .3 * u, H - y);
    for (let j = 0, Y = y; Y < H; j++, Y += SH * u) for (let a = x - (j % 2 ? 9 : 0) * u; a < x + w; ) { const b = (13 + R() * 9) * u, l = Math.max(x, a), r = Math.min(x + w, a + b); a += b; if (r - l < u) continue; const top = j ? .5 * u : 1.9 * u; bar(k.col("#6f8b9c", .03 + R() * .11), l + .3 * u, Y + top, r - l - .6 * u, SH * u - top - .3 * u); bar(k.col("#a9c0c8", .13), l + .3 * u, Y + top, r - l - .6 * u, .4 * u); bar(k.col("#03060c", .5), r - .3 * u, Y + top, .6 * u, SH * u - top); if (R() < .35) bar(k.col("#03060c", .4), l + (r - l) * R() * .7, Y + (3 + R() * 3) * u, (1 + R() * 2) * u, .5 * u); }
    bar("#2b3f52", x, y, w, 1.5 * u); bar(k.col("#03060c", .55), x, y + 1.5 * u, w, .8 * u); for (let a = x; a < x + w; ) { const b = Math.min(x + w - a, (4 + R() * 8) * u); bar(k.col("#c9d8da", .35 + R() * .3), a, y - .2 * u, b - .5 * u, .7 * u); a += b; } };
  const moss = (x, y, w) => { for (let i = 0; i < w * 1.6; i++) { const e = R(), l = Math.pow(R(), 2.4) * 7 * Math.sin(Math.PI * e) + .5; for (let j = 0; j < l; j += 1.1) { g.fillStyle = ["#1d3b33", "#2c5245", "#48705a"][Math.floor(R() * 2.5)]; g.beginPath(); g.ellipse(x + (e * w + (R() - .5) * 1.2) * u, y + j * u, .95 * u, .6 * u, R() * 3, 0, 7); g.fill(); } } };
  const top = (x, w, y, dx, d) => { const q = g.createLinearGradient(0, y - d, 0, y); q.addColorStop(0, "#4a6376"); q.addColorStop(1, "#2a3e50"); P(q, [x, y], [x + dx, y - d], [x + w + dx, y - d], [x + w, y]); g.strokeStyle = k.col("#0a1220", .5); g.lineWidth = .5 * u; g.beginPath(); g.moveTo(x + w * .52, y); g.lineTo(x + w * .52 + dx, y - d); g.moveTo(x + dx * .5, y - d * .5); g.lineTo(x + w * .52 + dx * .5, y - d * .5); g.stroke(); };
  NS.forEach(([s, n]) => { const dx = s * 3.5 * u, d = 5 * u;
    for (let i = 0; i < n; i++) { const [x, y] = tread(W, H, u, s, n, i), w = (i === n - 1 ? 40 : SW) * u; if (i) P("#3d5568", [x, y + SH * u], [x + dx, y + SH * u - d], [x + dx, y - d], [x, y]); top(s > 0 ? x : x - w, w, y, dx, d); }
    for (let i = 0; i < n; i++) { const [x, y] = tread(W, H, u, s, n, i), w = (i === n - 1 ? 40 : SW) * u; wall(s > 0 ? x : x - w, w, y); bar(k.col("#b9cbd0", .28), x - (s > 0 ? 0 : .6 * u), y, .6 * u, SH * u); }
    [[0, 15, 9], [1, 3, 11], [n - 2, 14, 12]].forEach(([i, a, w]) => { const [x, y] = tread(W, H, u, s, n, i); moss(s > 0 ? x + a * u : x - (a + w) * u, y + .6 * u, w); }); });
  isle(W, H, u).forEach(([x, y]) => [[-14, 84, 6], [0, 56, 0]].forEach(([a, w, d]) => { const X = x + a * u, Y = y + d * u; P("#2a3e50", [X, Y], [X + 4 * u, Y - 5 * u], [X + (w - 4) * u, Y - 5 * u], [X + w * u, Y]); g.save(); g.beginPath(); g.rect(X, Y - u, w * u, d ? H : 7 * u); g.clip(); wall(X, w * u, Y); g.restore(); if (!d) moss(X + 27 * u, Y + .6 * u, 13); }));
  // fallen petals
  NS.forEach(([s, n]) => [[0, 24], [1, 5], [n - 1, 5]].forEach(([i, a]) => { const [x, y] = tread(W, H, u, s, n, i); g.fillStyle = "#d5dcd4"; g.beginPath(); g.ellipse(x + s * a * u, y - 1.1 * u, 1.7 * u, .6 * u, .3 * s, 0, 7); g.fill(); }));
  // spilt wax, then the warm light, only where there is stone
  C.forEach(([x, y], i) => { bar("#b59b78", x - (1.6 - i % 3) * u, y + .6 * u, .9 * u, (1.8 + i % 3 * 1.3) * u); g.fillStyle = "#c4aa84"; g.beginPath(); g.ellipse(x, y + .3 * u, 3.6 * u, 1.1 * u, 0, 0, 7); g.fill(); });
  g.globalCompositeOperation = "source-atop"; C.forEach(([x, y]) => { k.glow(g, x, y + u, 21 * u, "#ff9c48", .42, false); g.save(); g.translate(x, y); g.scale(1, .22); k.glow(g, 0, 0, 12 * u, AM, .7, false); g.restore(); }); g.globalCompositeOperation = "source-over";
  [[-1, 3, 1, 18, .84], [1, 5, 1, 16, .9], [1, 5, 3, 17, .94]].forEach(([s, n, i, a, z]) => { const [x, y] = tread(W, H, u, s, n, i); bunch(g, u, k, x + s * a * u, y - 2 * u, s, z); }); isle(W, H, u).forEach(([x, y]) => bunch(g, u, k, x + 31 * u, y - 2 * u, 1, .88));
  return cache; };
SC["sold-world"] = { cd: "nirvana-mtv-unplugged-in-new-york", song: /^the man who sold the world/i,
back(g, W, H, u, k) {
  const { cx, yw, yt, run, cap } = L(W, H, u), my = yt - 9 * u, R = k.rng(71), pr = g.canvas.width / W || 2, o = cv(W * pr, yw * pr), c = o.getContext("2d"); c.scale(pr, pr);
  k.sky(c, W, yw, [[0, "#0a1122"], [.4, "#16253c"], [.72, "#3c566c"], [1, "#8ba1a8"]]);
  for (let i = 0; i < W / u / 7; i++) { const y = R() * yw * .62; c.fillStyle = k.col("#dfe8ea", .15 + R() * .4); const z = (.5 + R() * .6) * u; c.fillRect(R() * W, y, z, z); }
  k.glow(c, cx, my, 150 * u, "#9db9bd", .55); k.glow(c, cx, my, 50 * u, IV, .4);
  const q = c.createRadialGradient(cx - 5 * u, my - 6 * u, 2 * u, cx, my, 23 * u); q.addColorStop(0, "#fffbea"); q.addColorStop(1, "#d9dccb"); c.fillStyle = q; c.beginPath(); c.arc(cx, my, 22 * u, 0, 7); c.fill();
  c.fillStyle = k.col("#a9b5ae", .22); c.beginPath(); [[-8, -9, 7, 4.5], [-4, -6, 6, 3], [10, -7, 4, 6], [-13, 2, 3.5, 5], [5, -15, 3, 1.6], [12, 1, 2, 3]].forEach((e) => { c.moveTo(cx + e[0] * u, my + e[1] * u); c.ellipse(cx + e[0] * u, my + e[1] * u, e[2] * u, e[3] * u, .5, 0, 7); }); c.fill();
  for (let i = 0; i < W / u / 26; i++) { const x = R() * W, y = yw - (34 + R() * 42) * u, w = (30 + R() * 50) * u; c.fillStyle = k.col("#a8bbbf", .045 + R() * .05); c.beginPath(); c.ellipse(x, y, w, (1 + R() * 1.6) * u, 0, 0, 7); c.fill(); }
  const mist = (h, a) => { const m = c.createLinearGradient(0, yw - h * u, 0, yw); m.addColorStop(0, k.col(MI, 0)); m.addColorStop(1, k.col(MI, a)); c.fillStyle = m; c.fillRect(0, yw - h * u, W, h * u); };
  const F = (a, b, y, n, i, cp) => flight(c, u, k, cx + a * u, cx + b * u, yw, yw - y * u, n, ["#5d7686", "#3b5165"][i], ["#8ba1a7", "#7a929c"][i], [.22, .42][i], cp * u, cx);
  for (let x = -330, i = 0; x < W / u; x += 104, i++) if (i % 8 === 0 || (x < 75 && x + 128 > -75)) continue; else i % 2 ? F(x + 120, x, 34 + i * 7 % 17, 26, 0, 7) : F(x, x + 128, 40 + i * 5 % 16, 28, 0, 9);
  mist(34, .5);
  [[-60, -190, 54, 5], [-330, -205, 40, 12], [96, 268, 62, 12], [270, 128, 47, 10], [330, 500, 50, 12], [560, 400, 66, 10], [590, 700, 40, 40]].forEach((e) => F(e[0], e[1], e[2], Math.round(Math.abs(e[1] - e[0]) / 4.6), 1, e[3]));
  mist(24, .55);
  const T = "#142133", B = "#3f5668"; [-1, 1].forEach((s) => flight(c, u, k, cx + s * (cap + run), cx + s * (cap - .4 * u), yw, yt, 19, T, B, .85, 0, cx));
  c.fillStyle = T; c.beginPath(); c.rect(cx - cap, yt, cap * 2, 17 * u); c.moveTo(cx - 11.4 * u, yt + 17 * u); c.lineTo(cx - 11.4 * u, yt + 16.4 * u); c.arc(cx, yt + 16.4 * u, 11.4 * u, Math.PI, 0); c.lineTo(cx + 11.4 * u, yt + 17 * u); c.closePath(); c.fill("evenodd"); const pq = c.createLinearGradient(0, yt + 17 * u, 0, yw); pq.addColorStop(0, T); pq.addColorStop(1, B); c.fillStyle = pq; [-1, 1].forEach((s) => c.fillRect(cx + s * 13.2 * u - 1.8 * u, yt + 16.8 * u, 3.6 * u, yw - yt - 16 * u)); c.strokeStyle = k.col(IV, .3); c.lineWidth = .7 * u; c.beginPath(); c.arc(cx, yt + 16.4 * u, 11.4 * u, Math.PI, 0); c.stroke();
  c.fillStyle = k.col(IV, .9); c.fillRect(cx - cap, yt - .3 * u, cap * 2, .9 * u); c.fillStyle = k.col(IV, .14); c.fillRect(cx - cap, yt + 2.4 * u, cap * 2, .6 * u);
  mist(11, .5);
  g.drawImage(o, 0, 0, W, yw);
  // still water: the same place upside down, broken by fine ripples
  g.fillStyle = "#16263a"; g.fillRect(0, yw, W, H - yw); const st = 1 * u;
  for (let y = 0; y < H - yw; y += st) { const sy = yw - (y + st) / .6, e = y / u; g.globalAlpha = .82; g.drawImage(o, 0, Math.max(0, sy) * pr, W * pr, st / .6 * pr, Math.sin(e * 1.9) * e * .035 * u, yw + y, W, st + .5); }
  g.globalAlpha = 1; const w = g.createLinearGradient(0, yw, 0, H); w.addColorStop(0, k.col("#0d1828", .12)); w.addColorStop(1, k.col("#0a1322", .72)); g.fillStyle = w; g.fillRect(0, yw, W, H - yw);
  for (let i = 0; i < W / u * .5; i++) { const e = R(), y = yw + (1 + e * e * 38) * u, w = (4 + R() * 16) * (.5 + e) * u; g.fillStyle = R() < .5 ? k.col("#c3d2d2", .05 + R() * .1) : k.col(NV, .16); g.fillRect(R() * W, y, w, .55 * u); }
  g.fillStyle = k.col("#dbe5e2", .35); g.fillRect(0, yw - .3 * u, W, .6 * u);
  // near steps, left and right
  const S = near(W, H, u, k, pr); S.cand.forEach(([x, y]) => k.glow(g, x, y - 4 * u, 20 * u, AM, .3)); g.drawImage(S.near, 0, H - NH * u, W, NH * u);
},
move(g, W, H, u, k, t, p) {
  const { cx, yw, yt, run, cap } = L(W, H, u);
  if (!cache.f) { const a = cache.f = cv(64, 64); k.glow(a.getContext("2d"), 32, 32, 32, AM, .8); const m = cache.m = cv(320, 48), c = m.getContext("2d"), R = k.rng(5); c.scale(1, .3); for (let i = 0; i < 22; i++) { const r = 26 + R() * 40; k.glow(c, 70 + R() * 180, 80 + (R() - .5) * 26, r, "#b7c8ca", .16); } }
  const meet = Math.exp(-Math.pow((p - .5) / .07, 2));
  // moonlight swells as they pass
  k.glow(g, cx, yt - 9 * u, 62 * u, IV, .06 + .03 * Math.sin(t * .5) + .2 * meet);
  // the two walkers: tiles 0 to 44 are the treads up, across and down; a foot always rests in the middle of a tread, step, pause, step
  const pr = g.canvas.width / W || 2, S = near(W, H, u, k, pr), N = 44, dx = (run + .4 * u) / 19, dy = (yw - yt) / 19, h = (j) => yw - Math.max(0, Math.min(j + 1, N - j, 19)) * dy;
  const q = 3 + 38 * (p + .06 * Math.sin(2 * Math.PI * p)), n = Math.floor(q + 1e-6), F = k.ease((q - n - .22) / .56), up = Math.sin(Math.PI * F), X = (n + F - N / 2) * dx, Y = (h(n - 1) + h(n)) / 2 * (1 - F) + (h(n) + h(n + 1)) / 2 * F, a = k.ease(p / .05) * k.ease((1 - p) / .07);
  if (a > 0) { const z = u * pr * 2, w = 26, hh = 24; if (!cache.w || cache.wz !== z) { cache.w = cv(w * z, hh * z); cache.wz = z; } const c = cache.w.getContext("2d"); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cache.w.width, cache.w.height); c.setTransform(z, 0, 0, z, 13 * z, 19 * z);
    man(c, k, [(.5 - F) * dx / u, (h(n) - Y) / u], [(F * 2 - .5 - F) * dx / u, (h(n - 1) * (1 - F) + h(n + 1) * F - Y) / u - up * 1.5], up * .9, .4 + .4 * Math.sin(t * 1.3) + up * .5, -Math.sign(X) * k.ease((Math.abs(X) / u - 8) / 20));
    const put = (x, d, sy, al) => { g.save(); g.globalAlpha = al; g.translate(x, sy < 0 ? yw + (yw - Y) * .6 : Y); g.scale(d, sy); g.drawImage(cache.w, -13 * u, -19 * u, cache.w.width / z * u, cache.w.height / z * u); g.restore(); };
    put(cx + X + Math.sin(t * 1.1) * .5 * u, 1, -.6, a * .5);   // only one of them has a reflection
    put(cx - X, -1, 1, a); put(cx + X, 1, 1, a); }
  // light on the water under the moon
  for (let i = 0; i < 26; i++) { const e = (i * .618) % 1, y = yw + (3 + e * 36) * u, w = (3 + (i * 7 % 9)) * (.6 + e) * u, x = cx + (Math.sin(i * 9.1) * 17 * (.5 + e) + Math.sin(t * .4 + i) * 2) * u; g.fillStyle = k.col(IV, (.09 + .3 * Math.pow(.5 + .5 * Math.sin(t * .9 + i * 2.4), 3)) * (.7 + .6 * meet)); g.fillRect(x - w / 2, y, w, .7 * u); }
  // slow rings, kept on open water
  const rx = Math.min(W * (W / u > 620 ? .47 : .64), W - 158 * u); g.lineWidth = .7 * u; for (let i = 0; i < 4; i++) { const f = (t / 9 + i / 4) % 1, c = i < 2, r = (3 + f * (c ? 42 : 27)) * u; g.strokeStyle = k.col("#dfe8e4", Math.pow(Math.sin(Math.PI * f), 2) * (c ? .1 + .3 * meet : .15)); g.beginPath(); g.ellipse(c ? cx : rx, yw + (c ? 21 : 27) * u, r, r * .17, 0, 0, 7); g.stroke(); }
  // mist in two depths
  const mn = Math.ceil(W / (190 * u)) + 2, span = mn * 190 * u; for (let i = 0; i < mn * 2; i++) { const d = i % 2, x = ((i * 95 * u + t * (d ? 3.2 : -2) * u) % span + span) % span - 255 * u; g.globalAlpha = (d ? .5 : .34) + .1 * Math.sin(t * .3 + i) + .12 * p; g.drawImage(cache.m, x, yw - (d ? 15 : 27) * u, 250 * u, (d ? 25 : 34) * u); }
  g.globalAlpha = 1; g.drawImage(S.near, 0, H - NH * u, W, NH * u);
  // candles burn down through the song
  S.cand.forEach(([x, y, h0], i) => { const h = h0 * (1 - .5 * p), f = 1 + .1 * Math.sin(t * 6.3 + i * 2) + .07 * Math.sin(t * 10.7 + i * 5), b = Math.sin(t * 1.7 + i) * .5 * u, w = 1.7 * u, ty = y - h, fh = 5.2 * u * f;
    g.fillStyle = "#0a101b"; g.beginPath(); g.ellipse(x, y, 3.1 * u, .9 * u, 0, 0, 7); g.fill(); g.fillStyle = "#9c8468"; g.fillRect(x - w, ty, w * 2, h); g.fillStyle = "#f3d9a4"; g.fillRect(x - w, ty, w * 2, Math.min(h, 2.6 * u)); g.fillStyle = k.col("#3b3440", .4); g.fillRect(x + w * .35, ty + u, w * .65, h - u);
    g.globalCompositeOperation = "lighter"; g.globalAlpha = .62 * f * .9; const r = 15 * u; g.drawImage(cache.f, x - r, ty - 3 * u - r, r * 2, r * 2); g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
    [["#ffab4a", 1.35, 1], ["#fff3cf", .75, .66]].forEach(([c, a, z]) => { g.fillStyle = c; g.beginPath(); g.moveTo(x + b, ty - fh * z); g.quadraticCurveTo(x + a * 1.5 * u, ty - 1.6 * u, x, ty); g.quadraticCurveTo(x - a * 1.5 * u, ty - 1.6 * u, x + b, ty - fh * z); g.fill(); }); });
} };
}
