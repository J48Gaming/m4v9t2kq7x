// Original drawing; no cover art, logos, characters or lyrics.
{ // a drowned-in-sand temple under a slow storm; one beam looks for something alive. All lengths inside are in u.
  let C = null;
  const cv = (w, h) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
  const poly = (g, a, c) => { g.fillStyle = c; g.beginPath(); a.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fill(); };
  const oval = (g, x, y, a, b, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); };
  const DIM = { hi: "#94816f", mid: "#5d514b", lo: "#2c2627", sand: ["#80573f", "#553a2f", "#231a19"], rip: "#a87552" }, LIT = { hi: "#fff0cf", mid: "#d3a878", lo: "#7a4329", sand: ["#a06a49", "#c98a58", "#6b4430"], rip: "#ffe0ac" };
  const geo = (W, H, u) => { const w = W / u, h = H / u, hz = h - 52; return { w, h, hz, ox: w * .4, oy: hz - 50, vx: w * .47, A: w * .5, hx: w * .285, hy: h - 20, px: w * .285 + 13, py: h - 45 }; };
  // a tapered stone limb, light from above right
  const limb = (g, a, P, k) => [0, .16, .32, .48, .64, .8, 1].map((f) => [f < .4 ? k.mix(P.lo, P.mid, .12 + f * 2.2) : k.mix(P.mid, P.hi, (f - .4) * 1.55), .3 * f, -.52 * f, 1 - .7 * f]).forEach(([c, dx, dy, m]) => { const q = a.map((s) => [s[0] + dx * s[2], s[1] + dy * s[2], s[2] * m]); q.forEach((s, i) => { oval(g, s[0], s[1], s[2], s[2], c); const n = q[i + 1]; if (!n) return; const L = Math.hypot(n[0] - s[0], n[1] - s[1]) || 1, x = -(n[1] - s[1]) / L, y = (n[0] - s[0]) / L; poly(g, [[s[0] + x * s[2], s[1] + y * s[2]], [n[0] + x * n[2], n[1] + y * n[2]], [n[0] - x * n[2], n[1] - y * n[2]], [s[0] - x * s[2], s[1] - y * s[2]]], c); }); });
  const land = (g, o, k, P, lit) => {
    const { w, h, hz } = o, r = k.rng(41), haze = lit ? "#e0ad7c" : "#9a7258"; let q;
    for (const [c, a, y] of [[lit ? "#b98a68" : "#7c6358", 5, 1], [lit ? "#a87450" : "#6b4e42", 3, 0]]) { g.fillStyle = c; g.beginPath(); g.moveTo(0, hz + 2); for (let x = 0; x <= w + 6; x += 6) g.lineTo(x, hz - y - a * k.cl(Math.sin(x * .021 + a) * 2.4, -.2, 1) - Math.sin(x * .3) * .3); g.lineTo(w, hz + 2); g.fill(); }
    q = g.createLinearGradient(0, hz, 0, h); P.sand.forEach((c, i) => q.addColorStop([0, .4, 1][i], c)); g.fillStyle = q; g.fillRect(0, hz, w, h - hz);
    g.lineWidth = .7; for (let y = hz + 2, i = 0; y < h; y += 1.3 + (y - hz) * .075, i++) for (let x = -20 * r(); x < w;) { const L = 14 + r() * 50, d = (y - hz) / 52; g.strokeStyle = k.col(r() < .5 ? P.rip : P.sand[2], .1 + r() * .24); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + L * .4, y - 2.6 * d, x + L, y + d); g.stroke(); x += L + r() * 34; }
    // tiny far ruins across the horizon
    for (let x = 6; x < o.vx; x += 5 + r() * 15) { const a = 2 + r() * 6; g.fillStyle = k.mix(P.mid, haze, .35); g.fillRect(x, hz - a + 1, 1.7, a); g.fillStyle = k.mix(P.hi, haze, .3); g.fillRect(x + 1.2, hz - a + 1, .5, a); if (r() < .3) { g.fillStyle = k.mix(P.mid, haze, .3); g.fillRect(x - .5, hz - a, 8, 1.3); } }
    // the great colonnade, running away to the horizon
    const st = .27 * 195 / o.A, cut = [1, 1, .52, .86, 1, 1, .34, .7, 1, .95, .45, 1, 1, .6], cs = []; for (let i = 0; ; i++) { const s = 1.02 / (1 + st * i); if (s < .2) break; cs.unshift([i, s, cut[i % 14]]); }
    cs.forEach(([i, s, f]) => {
      const x = o.vx + o.A * s, b = hz + 17 * s, a = 7.2 * s, T = b - 76 * s * f, m = (1 - s) * .62, H = k.mix(P.hi, haze, m), M = k.mix(P.mid, haze, m), L = k.mix(P.lo, haze, m), rr = k.rng(i * 7 + 3);
      poly(g, [[x - a, b + 1], [x + a, b + 2.4 * s], [x + a + 46 * s, b + 11 * s], [x + a + 26 * s, b + 11 * s]], k.col("#140e10", .4)); oval(g, x + 2 * s, b + 1.4 * s, a * 1.7, 2.6 * s, k.col("#140e10", .5));
      const gr = g.createLinearGradient(x - a, 0, x + a, 0); [[0, H], [.22, k.mix(P.hi, P.mid, .5 + m * .3)], [.55, M], [1, L]].forEach((z) => gr.addColorStop(z[0], z[1]));
      const top = f < .99 ? [[x + a * .9, T + 5 * s], [x + a * .5, T + 1 * s], [x + a * .1, T + 6 * s], [x - a * .3, T + 2 * s], [x - a * .7, T - 3 * s], [x - a * .92, T]] : [[x + a * .86, T], [x - a * .86, T]];
      poly(g, [[x - a, b], [x + a, b], ...top], gr);
      g.lineWidth = .5 * s + .15; for (let j = -3; j <= 3; j++) { g.strokeStyle = k.col(P.lo, .34); g.beginPath(); g.moveTo(x + j * a * .27, b - 3 * s); g.lineTo(x + j * a * .24, T + 7 * s); g.stroke(); }
      for (let y = b - 13 * s; y > T + 6 * s; y -= 13 * s) { g.strokeStyle = k.col(P.lo, .55); g.beginPath(); g.moveTo(x - a, y); g.lineTo(x + a, y + .8 * s); g.stroke(); if (rr() < .5) poly(g, [[x + a, y - 3 * s], [x + a * .45, y], [x + a, y + 4 * s]], k.col(P.lo, .8)); }
      const slab = (x0, y0, W2, h2) => { g.fillStyle = M; g.fillRect(x0, y0, W2, h2); g.fillStyle = H; g.fillRect(x0, y0, W2, .9 * s); g.fillRect(x0, y0, 1.3 * s, h2); g.fillStyle = L; g.fillRect(x0, y0 + h2 - 1.2 * s, W2, 1.2 * s); };
      slab(x - a * 1.35, b - 3.4 * s, a * 2.7, 4 * s);
      if (f > .99) { slab(x - a * 1.35, T - 4 * s, a * 2.7, 4.4 * s); if (cut[(i + 13) % 14] > .99 && i) { const s2 = 1.02 / (1 + st * (i - 1)), x2 = o.vx + o.A * s2 + 8 * s2, y2 = hz - 59 * s2; const x1 = x - a * 1.5, y1 = T - 4 * s; poly(g, [[x1, y1 - 7 * s], [x2, y2 - 11 * s2], [x2, y2 - 4 * s2], [x1, y1]], M); poly(g, [[x1, y1 - 7 * s], [x2, y2 - 11 * s2], [x2, y2 - 9.8 * s2], [x1, y1 - 6 * s]], H); poly(g, [[x1, y1 - 1.6 * s], [x2, y2 - 5.6 * s2], [x2, y2 - 4 * s2], [x1, y1]], L); } }
    });
    // fallen drums and blocks
    const drum = (x, y, R, L, a) => { g.save(); g.translate(x, y); oval(g, L * .5, R * .75, L * .8, R * .42, k.col("#120c0e", .55)); g.rotate(a); const z = g.createLinearGradient(0, -R, 0, R); z.addColorStop(0, P.hi); z.addColorStop(.3, P.mid); z.addColorStop(1, P.lo); g.fillStyle = z; g.beginPath(); g.ellipse(L, 0, R * .42, R, 0, -1.571, 1.571); g.lineTo(0, R); g.lineTo(0, -R); g.fill(); for (let j = -2; j < 3; j++) { g.strokeStyle = k.col(P.lo, .4); g.lineWidth = .6; g.beginPath(); g.moveTo(0, j * R * .34); g.lineTo(L, j * R * .34); g.stroke(); } oval(g, 0, 0, R * .42, R, k.mix(P.mid, P.lo, .35)); oval(g, 0, 0, R * .3, R * .74, k.mix(P.mid, P.lo, .6)); g.restore(); };
    const rock = (x, y, s) => { oval(g, x + s * .5, y, s * 1.6, s * .4, k.col("#120c0e", .5)); poly(g, [[x - s, y], [x - s * .8, y - s * .8], [x + s * .1, y - s * 1.1], [x + s, y - s * .4], [x + s * 1.1, y + s * .1]], P.lo); poly(g, [[x - s, y], [x - s * .8, y - s * .8], [x + s * .1, y - s * 1.1], [x + s * .2, y]], P.mid); poly(g, [[x - s * .8, y - s * .8], [x + s * .1, y - s * 1.1], [x + s * .7, y - s * .6], [x - s * .1, y - s * .6]], P.hi); };
    const dx = o.vx + o.A * .24; drum(dx, h - 27, 7, 13, .06); drum(dx + 17, h - 25, 7, 11, -.05); drum(dx + 36, h - 24, 6.6, 9, .16);
    for (let i = 0; i < w / 15; i++) { const x = r() * w, y = hz + 7 + r() * r() * 30; if (Math.abs(x - o.hx) > 72 || y < hz + 9) rock(x, y, .7 + (y - hz) * .075 * (.5 + r())); }
    // the fallen hand, palm up, broken at the wrist
    g.save(); g.translate(o.hx, o.hy); oval(g, 14, 0, 66, 6, k.col("#120c0e", .6)); g.scale(1.22, 1.22);
    limb(g, [[26, -9, 6], [38, -14, 5.4], [46, -23, 4.4], [47, -30, 3.4]], P, k); limb(g, [[24, -9, 6.6], [36, -16, 6], [42, -28, 5]], P, k); limb(g, [[20, -9, 7], [31, -17, 6.4], [35, -31, 5.4], [31, -43, 4]], P, k);
    poly(g, [[37, -27], [38, -33], [41, -31], [43, -34], [47, -30], [46.5, -26]], k.mix(P.mid, P.lo, .5)); poly(g, [[37, -27], [38, -33], [41, -31], [41, -27]], P.mid);
    limb(g, [[-46, -8, 9.5], [-26, -9, 10], [-8, -9, 12], [10, -8, 11.5], [20, -7, 9]], P, k); limb(g, [[14, -7, 8], [25, -13, 6.8], [28, -26, 5.8], [23, -37, 4.2]], P, k); limb(g, [[-20, -8, 9], [-11, -18, 7.4], [-4, -28, 5.6], [-3, -36, 4]], P, k);
    poly(g, [[-50, -18.5], [-44, -17], [-41, -12], [-44, -7], [-40, -2], [-45, 4], [-56, 4], [-57, -6], [-55, -14]], P.lo); poly(g, [[-50, -18.5], [-46, -16], [-48, -10], [-46, -5], [-50, 0], [-56, 2], [-57, -6], [-55, -14]], k.mix(P.lo, P.mid, .45));
    g.strokeStyle = k.col(P.lo, .75); g.lineWidth = .8; for (const a of [[23.5, -16, 30.5, -14.5], [24, -28.5, 31.5, -27.5], [31.5, -33, 38, -32], [39, -30, 44.5, -29.5], [-15.5, -20, -7, -16.5], [-8, -29.5, -.5, -27.5], [-34, -19, -30, -9], [-30, -9, -33, -2], [2, -12, 12, -10]]) { g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo((a[0] + a[2]) / 2, (a[1] + a[3]) / 2 + 1.2, a[2], a[3]); g.stroke(); }
    g.restore();
    oval(g, o.px, o.py + 1.6, 9, 2.2, k.mix(P.sand[1], P.lo, .4)); oval(g, o.px + .6, o.py + 1, 8, 1.7, k.mix(P.sand[1], P.rip, .3));
    q = g.createLinearGradient(0, o.hy - 6, 0, o.hy + 9); q.addColorStop(0, k.mix(P.sand[1], P.rip, .25)); q.addColorStop(.45, P.sand[1]); q.addColorStop(1, k.col(P.sand[1], 0)); g.fillStyle = q; g.beginPath(); g.moveTo(o.hx - 92, o.hy + 9); [[-76, 0], [-58, -5], [-34, -1], [-6, -3], [22, 1], [48, -2], [76, 4], [96, 9]].forEach((a) => g.lineTo(o.hx + a[0], o.hy + a[1])); g.fill();
    // near dark edge
    for (const [c, a] of [["#1b1314", 0], ["#100b0d", 5]]) { g.fillStyle = c; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w + 5; x += 5) { const e = Math.pow(Math.abs(x / w - .42) * 1.75, 2.4); g.lineTo(x, h - 9 + a - e * 19 - Math.sin(x * .05 + a) * 1.4); } g.lineTo(w, h); g.fill(); }
    if (!lit) { rock(w - 26, h - 20, 8); rock(16, h - 21, 6); } };
  // storm ceiling, seen from below. One cloud field on an (angle, log radius) grid, sheared so every band winds into the eye; 1 unit = 300 u at the eye
  let GR = null; const NA = 512, NL = 340, L0 = -2.95, dL = 4.3 / NL, PAL = [[.05, 255, 232, 188, 186, 132, 92], [.15, 224, 184, 140, 106, 82, 70], [.4, 146, 136, 127, 54, 55, 58], [.95, 92, 99, 104, 30, 37, 43], [2.2, 68, 74, 78, 25, 30, 35], [99, 60, 64, 68, 24, 28, 32]];
  const field = (k) => {
    if (GR) return GR; const T = Float32Array.from({ length: 4096 }, k.rng(77)), h = new Float32Array(NA * NL), O = [[5, 2.2, .4], [11, 6, .27], [23, 14, .18], [47, 30, .11], [95, 60, .06]]; GR = new Uint32Array(NA * NL);
    const no = (x, y, m, o) => { const xi = Math.floor(x), yi = Math.floor(y); let a = x - xi, b = y - yi; a *= a * (3 - 2 * a); b *= b * (3 - 2 * b); const i = ((xi % m) + m) % m, j = (i + 1) % m, A = yi * 97 + o, v = T[(i + A) & 4095], w = T[(i + A + 97) & 4095], c = v + (T[(j + A) & 4095] - v) * a; return c + (w + (T[(j + A + 97) & 4095] - w) * a - c) * b; };
    for (let j = 0; j < NL; j++) for (let i = 0; i < NA; i++) { const L = L0 + j * dL + 9; let s = i / NA + .35 * L, v = 0; s += (no(s * 5, L * 2.4, 5, 900) - .5) * .09; for (let q = 0; q < 5; q++) v += O[q][2] * no(s * O[q][0], L * O[q][1], O[q][0], q * 611); h[j * NA + i] = v + .08 * Math.sin(s * 18.85); }
    // the side of each bank that faces the eye catches the light
    for (let j = 0, e = 0; j < NL; j++) { const R = Math.exp(L0 + j * dL); while (R > PAL[e + 1][0]) e++; const P = PAL[e], Q = PAL[e + 1], m = Math.max(0, (R - P[0]) / (Q[0] - P[0])), c = P.map((v, i) => v + (Q[i] - v) * m), u1 = Math.min(NL - 1, j + 4) * NA, u0 = Math.max(0, j - 3) * NA;
      for (let i = 0; i < NA; i++) { const v = h[j * NA + i], l = k.cl(.42 + (h[u1 + i] - h[u0 + i]) * 2.3 + (.5 - v) * 1.4, 0, 1), f = (q) => c[4 + q] + (c[1 + q] - c[4 + q]) * l; GR[j * NA + i] = ((255 * k.ease((R - .05 - v * .05) / .02)) << 24 | f(2) << 16 | f(1) << 8 | f(0)) >>> 0; } }
    return GR; };
  // where each pixel of a w x h picture looks on that ceiling (z 0: near the eye, 1: the wide outer storm)
  const lens = (o, k, z) => { const q = Math.min(1.5, 860 / o.w), w = Math.round(o.w * q), h = Math.round((o.hz - 3) * q), N = [], I = [], J = [], X = [], Y = [], M = [];
    for (let y = 0; y < h; y++) { const yy = (y + .5) / q, d = 75 / (o.hz - yy + 25), far = k.ease((o.hz - yy - 5) / 24) * (z ? 1 : k.ease(yy / 34)); for (let x = 0; x < w; x++) { const wx = ((x + .5) / q - o.ox) * d / 300, wy = d - 1, R = Math.sqrt(wx * wx + wy * wy), m = Math.round(255 * far * (z ? k.ease((R - .4) / .3) * k.ease((3.7 - R) / .8) : k.ease((1.4 - R) / .75))); if (m < 1 || R < .053) continue; const a = (Math.atan2(wy, wx) / 6.28319 + 1) * NA, b = Math.min(NL - 1.01, (Math.log(R) - L0) / dL), i = Math.floor(a), j = Math.floor(b); N.push(y * w + x); I.push(i); J.push(j * NA); X.push(Math.round((a - i) * 16)); Y.push(Math.round((b - j) * 16)); M.push(m); } }
    const c = [0, 1].map(() => cv(w, h)), im = c[0].getContext("2d").createImageData(w, h); return { w, h, q, c, key: [NaN, NaN], im, px: new Uint32Array(im.data.buffer), N: Int32Array.from(N), I: Int32Array.from(I), J: Int32Array.from(J), X: Uint8Array.from(X), Y: Uint8Array.from(Y), M: Uint8Array.from(M) }; };
  // turn the storm to grid step n. Only done when a step is new (about twice a second); move fades between two steps
  const turn = (l, n) => { const s = n & 1; if (l.key[s] === n) return l.c[s]; l.key[s] = n; const { N, I, J, X, Y, M, px } = l, G = GR, n0 = n & 511;
    for (let e = 0, E = N.length; e < E; e++) { const i = (I[e] - n0) & 511, i2 = (i + 1) & 511, j = J[e], x = X[e], y = Y[e], a = G[j + i], b = G[j + i2], c = G[j + NA + i], d = G[j + NA + i2], wd = x * y, wb = (x << 4) - wd, wc = (y << 4) - wd, wa = 256 - wb - wc - wd;
      const rb = (Math.imul(a & 0xff00ff, wa) + Math.imul(b & 0xff00ff, wb) + Math.imul(c & 0xff00ff, wc) + Math.imul(d & 0xff00ff, wd)) >>> 8 & 0xff00ff, ga = (Math.imul(a >>> 8 & 0xff00ff, wa) + Math.imul(b >>> 8 & 0xff00ff, wb) + Math.imul(c >>> 8 & 0xff00ff, wc) + Math.imul(d >>> 8 & 0xff00ff, wd)) >>> 8 & 0xff00ff; px[N[e]] = (rb | (ga & 255) << 8 | ((ga >>> 16) * M[e] / 255) << 24) >>> 0; }
    l.c[s].getContext("2d").putImageData(l.im, 0, 0); return l.c[s]; };
  const make = (W, H, u, k, D) => {
    const o = geo(W, H, u), E = u * D, lay = (P, l) => { const c = cv(W * D, H * D), g = c.getContext("2d"); g.scale(E, E); land(g, o, k, P, l); return c; }, bm = cv(120, 120), b = bm.getContext("2d");
    // the shaft: one soft trapezoid with a rounded foot, sheared into place later
    for (let y = 0; y < 120; y++) { const f = y / 108, hw = 24 + 30 * Math.min(1, f), w2 = f > 1 ? hw * Math.sqrt(Math.max(0, 1 - Math.pow((f - 1) * 9, 2))) : hw, A = (.74 - .14 * Math.min(1, f)) * (f > 1 ? 1 - (f - 1) * 7 : 1); if (w2 < 1) continue; const z = b.createLinearGradient(60 - w2, 0, 60 + w2, 0); [[0, 0], [.16, .3], [.34, .85], [.5, 1], [.66, .85], [.84, .3], [1, 0]].forEach((e) => z.addColorStop(e[0], k.mix("#fff0cc", "#ffd39a", f, A * e[1]))); b.fillStyle = z; b.fillRect(60 - w2, y, w2 * 2, 1); }
    const ms = cv(100, 120), m = ms.getContext("2d"); let q = m.createLinearGradient(12, 0, 88, 0); [[0, 0], [.22, .25], [.38, .95], [.62, .95], [.78, .25], [1, 0]].forEach((a) => q.addColorStop(a[0], "rgba(0,0,0," + a[1] + ")")); m.fillStyle = q; m.fillRect(0, 0, 100, 112); m.globalCompositeOperation = "destination-in"; q = m.createLinearGradient(0, 0, 0, 112); [[0, 0], [.55, .85], [.88, 1], [1, 0]].forEach((a) => q.addColorStop(a[0], "rgba(0,0,0," + a[1] + ")")); m.fillStyle = q; m.fillRect(0, 0, 100, 120); m.globalCompositeOperation = "source-over"; m.setTransform(1, 0, 0, .22, 50, 103); q = m.createRadialGradient(0, 0, 0, 0, 0, 48); q.addColorStop(0, "#000"); q.addColorStop(.5, "rgba(0,0,0,.8)"); q.addColorStop(1, "rgba(0,0,0,0)"); m.fillStyle = q; m.fillRect(-50, -50, 100, 100);
    return { W, H, D, o, E, dim: lay(DIM, false), lit: lay(LIT, true), st: (field(k), [lens(o, k, 0), lens(o, k, 1)]), bm, ms, tmp: cv(200 * E, 90 * E) }; };
  const get = (g, W, H, u, k) => { const D = g.canvas.width / W || 1; if (!C || C.W !== W || C.H !== H || C.D !== D) C = make(W, H, u, k, D); return C; };
  SC["god-is-dead"] = { cd: "black-sabbath-13", song: /^god is dead/i,
    back(g, W, H, u, k) {
      const c = get(g, W, H, u, k), o = c.o; k.sky(g, W, o.hz * u + 2, [[0, "#14181c"], [.42, "#262d33"], [.72, "#4b4c4c"], [.9, "#94694f"], [1, "#cf9a6c"]]); g.save(); g.scale(u, u); const r = k.rng(5);
      for (let i = 0; i < o.w / 7; i++) { const y = o.hz - 4 - r() * 34, z = 18 + r() * 60; oval(g, r() * o.w, y, z, .5 + r() * 1.6, k.mix("#3a3c3f", "#d9a578", r() * .6, .22)); }
      g.restore(); g.drawImage(c.dim, 0, 0, W, H); },
    move(g, W, H, u, k, t, p) {
      const c = get(g, W, H, u, k), o = c.o, E = c.E, D = c.D, b = k.beat(t, 66), end = k.ease((p - .71) / .14), open = 1 + .16 * k.ease(p * 1.1); g.scale(u, u);
      // storm: the outer ring turns slowly, the ring round the eye twice as fast
      g.save(); g.translate(o.ox, o.oy); g.scale(1, .25); k.glow(g, 0, 0, 62, "#ffd9a0", .9, false); oval(g, 0, 0, 25 * open, 25 * open, "#ffe9c0"); oval(g, 0, 7, 17 * open, 15 * open, "#fff6e0"); g.restore();
      for (const z of [1, 0]) { const l = c.st[z], a = t * (z ? 1.15 : 2.5), n = Math.floor(a), s = z ? 1 : open, A = turn(l, n), B = turn(l, n + 1); for (const [im, al] of [[A, 1], [B, a - n]]) { g.globalAlpha = al; g.drawImage(im, o.ox - o.ox * s, o.oy - o.oy * s, l.w / l.q * s, l.h / l.q * s); } }
      g.globalAlpha = 1; g.save(); g.translate(o.ox, o.oy); g.scale(1, .3); k.glow(g, 0, 0, 74 * open, "#ffcf90", .32 + .04 * b.hit); g.restore();
      const Y = Math.round(56 * E); g.drawImage(c.dim, 0, Y, c.dim.width, (o.hz + 1) * E - Y, 0, Y / E, o.w, o.hz + 1 - Y / E);
      // where the beam looks: slow sweeps with doubtful pauses, then the hand
      const s = .72 * Math.sin(t * .13 + .4) + .28 * Math.sin(t * .31 + 1.7), rx = o.ox + o.w * .1 + Math.min(o.w * .34, 190) * s, bx = rx + (o.px - rx) * end, by = (o.h - 31 + 5 * Math.sin(t * .17)) * (1 - end) + (o.py + 1) * end;
      const m = c.tmp.getContext("2d"), X = Math.round((bx - 100) * E), T = Math.round((by - 80) * E), sh = k.cl((o.ox - bx) / (by - o.oy), -1.5, 1.5) * -1; m.globalCompositeOperation = "source-over"; m.setTransform(1, 0, 0, 1, 0, 0); m.clearRect(0, 0, c.tmp.width, c.tmp.height); m.setTransform(E, 0, sh * E, E, 100 * E, 80 * E); m.globalAlpha = .78 + .08 * b.hit + .14 * end; m.drawImage(c.ms, -40 + 13 * end, -84, 80 - 26 * end, 96); m.globalAlpha = 1; m.setTransform(1, 0, 0, 1, 0, 0); m.globalCompositeOperation = "source-in"; m.drawImage(c.lit, -X, -T); g.drawImage(c.tmp, X / E, T / E, c.tmp.width / E, c.tmp.height / E);
      // the beam itself
      const bh = by - o.oy; g.globalCompositeOperation = "lighter"; g.save(); g.transform(1, 0, (bx - o.ox) / bh, 1, o.ox, o.oy); g.globalAlpha = .8 + .06 * b.hit + .1 * end; const bw = 54 - 14 * end; g.drawImage(c.bm, -bw / 2, 0, bw, bh * 120 / 108); g.restore();
      for (let i = 0; i < 18; i++) { const f = (i * .618 + t * (.012 + i % 3 * .006)) % 1, n = Math.sin(t * .5 + i * 2.4) * (3 + 12 * f); g.fillStyle = k.col("#ffeccb", .55 * Math.sin(f * 3.14)); g.fillRect(o.ox + (bx - o.ox) * f + n, o.oy + (by - o.oy) * f, .9, .9); }
      g.globalCompositeOperation = "source-over";
      // the one living thing, in the palm
      const near = k.cl(1 - Math.abs(bx - o.px) / 30, 0, 1), z = .72 + .5 * k.ease((p - .1) / .85), sw = Math.sin(t * .9) * .08 + Math.sin(t * 2.3) * .03; if (end) k.glow(g, o.px, o.py - 5, 17, "#b9d96a", .25 * end);
      g.save(); g.translate(o.px, o.py + 1); g.scale(z, z); oval(g, .5, 0, 4, 1.1, "rgba(30,20,18,.55)"); g.rotate(sw); const G = k.mix("#5c7040", "#a4da58", near), G2 = k.mix("#3d4d30", "#5d9a37", near); g.strokeStyle = G2; g.lineWidth = 1.1; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-1.2, -5, .3, -10); g.stroke();
      for (const [y, a, l, C2] of [[-4, -2.6, 5.5, G2], [-5, -.5, 6, G], [-9.4, -2.3, 5.4, G], [-9.6, -.85, 5.4, G2]]) { g.save(); g.translate(-.3, y); g.rotate(a + sw * 1.5); g.fillStyle = C2; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * .5, -2.3, l, 0); g.quadraticCurveTo(l * .5, 1.7, 0, 0); g.fill(); g.restore(); } g.restore();
      // a lone traveller, crossing the plain over the whole song
      const wx = o.vx + 14 - p * 20, wy = o.hz + 4, fl = Math.sin(t * 1.7) * .7; poly(g, [[wx, wy], [wx + 9, wy + 1.6], [wx + 1, wy + .8]], "rgba(20,12,14,.45)"); poly(g, [[wx - .9, wy - 6], [wx + .7, wy - 6.2], [wx + 1.8, wy - 2.4], [wx + 3.4 + fl, wy - .6], [wx - 1.5, wy]], "#1a1214"); oval(g, wx - .2, wy - 7, 1, 1.15, "#1a1214");
      // sand on the wind
      g.lineWidth = .7; for (let i = 0; i < 16; i++) { const v = 14 + i % 5 * 7, L = 16 + i % 4 * 12, x = o.w + 40 - (i * 97.3 + t * v) % (o.w + 100), y = o.hz + 5 + (i * 17.7) % 38 + Math.sin(t * .8 + i) * 1.2; g.strokeStyle = k.col("#e2b083", .1 + .1 * Math.sin(t * .4 + i * 1.9)); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + L * .5, y - 2, x + L, y + .6); g.stroke(); }
    } };
}
