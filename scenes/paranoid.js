// Original drawing; no cover art, logos, characters or lyrics.
{
  const INK = "#0d0717", ACID = "#dfe97c", cache = {}, TAU = Math.PI * 2, B = 60 / 163;
  const hash = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7 + 9.2) * 43758.5453; return x - Math.floor(x); };
  const poly = (g, c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fill(); };
  // the plan of the street, shared by both layers
  const plan = (W, H, u) => {
    const key = W + "x" + H + "x" + u; if (cache[key]) return cache[key]; for (const o in cache) delete cache[o];
    const base = H - 44 * u, lx = W * .335, r = skitRng(77), P = { base, lx, houses: [], wins: [], lamps: [], gaps: [lx + 21 * u], things: [] };
    for (let i = -3; i < 4; i++) { const x = lx + i * 292 * u; if (x > 20 * u && x < W - 20 * u) P.lamps.push({ x, a: i ? .62 : 1, i }); }
    const add = (x, w, lean, n, d) => P.houses.push({ x, w, d, lean: Math.max(-.4, Math.min(.4, lean)), fl: n % 3 === 1 ? 3 : 2, up: r() * 5, gable: n % 2 === 0, tone: n % 4, s: r() * 1e6 | 0 });
    let x = lx - 1 * u, n = 0; while (x > -20 * u) { const w = 41 + r() * 13; x -= w * u; add(x, w, .2 - n * .075 + (n > 2 ? (r() - .5) * .3 + .16 : 0), n + 1, n & 4 ? -1 : 1); x -= 1.5 * u; n++; if (n % 4 === 0) { P.gaps.push(x - 17 * u); x -= 34 * u; } }
    x = lx + 45 * u; n = 0; while (x < W + 10 * u) { const w = 42 + r() * 13; add(x, w, -.2 + n * .1 + (n > 2 ? (r() - .5) * .34 - .28 : 0), n, n & 4 ? 1 : -1); x += (w + 1.5) * u; n++; if (n % 4 === 0) { P.gaps.push(x + 18 * u); x += 36 * u; } }
    P.houses.sort((a, b) => Math.abs(b.x - lx) - Math.abs(a.x - lx));
    for (const h of P.houses) { h.q = (a, b) => [h.x + (a - h.lean * b + (b < -18 ? (b + 18) * h.lean * -.5 : 0)) * u, base + b * u]; h.top = -(h.fl === 3 ? 49 : 35) - h.up; }
    for (let i = -3; i < 4; i++) [[-96, 14, 5, 9], [-47, 11, 4, 8], [31, 13, 4, 8], [70, 11, 4, 8], [77, 14, 6, 7], [118, 12, 4, 8]].forEach((o) => { const X = lx + (i * 292 + o[0]) * u; if (X > -9 * u && X < W + 9 * u) P.things.push({ x: X, y: base + o[1] * u, w: o[2], h: o[3], l: i, k: o[2] }); });
    return cache[key] = P; };
  const skitRng = (h) => () => { h = (h * 16807 + 11) % 2147483647; return h / 2147483647; };
  const gust = (t) => .5 + .5 * Math.cos(t * .8);   // the same gusts push leaves, lantern, tree and roofs
  const swing = (t, p) => (.17 * Math.sin(t * TAU / (B * 4)) + .07 * Math.sin(t * 1.7)) * (.7 + p * .9) + p * .13 * gust(t), waver = (t, p) => .82 - .08 * p + (.12 + .04 * p) * Math.sin(t * 2.3) * Math.sin(t * .9 + 1) + .04 * Math.sin(t * 4.1);

  const house = (g, h, P, u, k) => { const r = k.rng(h.s), q = h.q, w = h.w, L = P.lamps.reduce((a, b) => Math.abs(b.x - h.x - w * u / 2) < Math.abs(a.x - h.x - w * u / 2) ? b : a), side = L.x > h.x + w * u / 2 ? 1 : 0;
    const wall = ["#4a3360", "#53405c", "#3d3458", "#574a58"][h.tone], beam = "#1c1028", roof = ["#2a1a3d", "#231a38"][h.tone & 1], T = h.top;
    const R = (c, a, b, d, e) => poly(g, c, [q(a, b), q(a + d, b), q(a + d, b + e), q(a, b + e)]);
    const line = (a, b, c, d, s, col) => { const A = q(a, b), C = q(c, d); g.strokeStyle = col || beam; g.lineWidth = s * u; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(C[0], C[1]); g.stroke(); };
    // chimney, roof
    const cx = w * (.2 + r() * .55), rh = h.gable ? 23 : 15; R("#30203f", cx, T - rh - 5, 6, rh); R("#1a1026", cx - .8, T - rh - 6.4, 7.6, 1.8); R("#3b2a48", cx + .8, T - rh - 9, 1.7, 3); R("#3b2a48", cx + 3.4, T - rh - 8.4, 1.7, 2.4);
    if (h.gable) { const m = w * (.44 + r() * .12); poly(g, wall, [q(-1, T), q(m, T - rh + 2), q(w + 1, T)]); line(-5, T + 2.5, m, T - rh, 2.6, roof); line(w + 5, T + 2.5, m, T - rh, 2.6, roof); line(-4, T + .8, m, T - rh - 1.4, .5, k.col("#a9b56a", .4)); line(m, T - rh + 3, m, T, 1.2); line(m - w * .25, T - 9, m + w * .25, T - 9, 1.1); }
    else { poly(g, roof, [q(-5, T + 1.5), q(3, T - rh), q(w - 5, T - rh - 2), q(w + 5, T + 1.5)]); for (let j = 1; j < 5; j++) for (let i = 0; i < w - 2; i += 2.6) { const y = T - rh + j * 3; line(i + (j & 1), y, i + (j & 1) + 1.7, y + .3, .5, k.col("#6d6a80", .16 + r() * .25)); } line(3, T - rh, w - 5, T - rh - 2, .7, k.col("#a9b56a", .4)); }
    // walls, floor by floor, each one jutting over the last
    R("#1a1026", -4, -20, w + 8, 20); R("#3a2b4a", 0, -18, w, 18); for (let y = -16; y < 0; y += 2.6) for (let i = 1; i < w - 3; i += 4.4) if (r() > .5) R(k.col("#6b5870", .12 + r() * .2), i + (y * 3 % 2), y, 3.6, 1.7);
    R(wall, -2, T, w + 4, -T - 18); for (let i = 0; i < 9; i++) R(k.col("#120a1c", .1), r() * w * .8, T + r() * (-T - 24), 3 + r() * 7, 1 + r() * 4);
    for (let f = 1; f < h.fl; f++) { const y0 = -18 - (f - 1) * 15, y1 = Math.max(T, y0 - 15), c = Math.max(2, Math.round(w / 15)), s = w / c; line(-2.6, y0, w + 2.6, y0, 1.9); line(-2, y1, w + 2, y1, 1.3); g.globalAlpha = .4; line(-2, y0 + 2, w + 2, y0 + 2, 2.2, "#07030d"); g.globalAlpha = 1;
      for (let i = 0; i <= c; i++) line(i * s, y0, i * s, y1, 1.1); const b = r() * c | 0; line(b * s, y0, b * s + 3.4, y1, .8); line((b + 1) * s, y0, (b + 1) * s - 3.4, y1, .8);
      for (let i = 0; i < c; i++) win(g, h, P, u, k, (i + .5) * s - 2.9 + (r() - .5), y0 - 11.8 + r(), 5.8, 8.2); }
    if (h.gable) win(g, h, P, u, k, w * .5 - 2.2, T - 7.6, 4.2, 5.4);
    // door and shop window
    const d = r() > .5 ? 5 : w - 13, o = d < 9 ? 1 : 0; R(beam, d - 1, -14, 9, 14); R(["#3f4a38", "#4b2c4c"][h.tone & 1], d, -13, 7, 13); R(beam, d + 3.3, -13, .5, 13); R("#c9cf7c", d + 5.4, -6.5, .8, .8); R("#5a4c62", d - 1.6, -1.3, 10.2, 1.3);
    win(g, h, P, u, k, o ? 18 : 6, -13, 8, 8); if (w > 44) win(g, h, P, u, k, o ? 31 : 18, -13, 8, 8);
    line(side ? w + 1.4 : -1.4, -19, side ? w + 1.4 : -1.4, T + 1, .7, k.col(ACID, .5)); };
  const win = (g, h, P, u, k, x, y, w, hh) => { const q = h.q, e = [q(x, y), q(x + w, y), q(x + w, y + hh), q(x, y + hh)]; if (e[0][0] < -8 * u) return;
    poly(g, "#1c1028", [q(x - 1, y - 1), q(x + w + 1, y - 1), q(x + w + 1, y + hh + 1), q(x - 1, y + hh + 1)]); poly(g, "#181428", e); poly(g, k.col("#8fa06a", .2), [q(x, y), q(x + w * .7, y), q(x, y + hh * .6)]); poly(g, "#75657a", [q(x - 1.4, y + hh + .6), q(x + w + 1.4, y + hh + .6), q(x + w + 1.4, y + hh + 1.5), q(x - 1.4, y + hh + 1.5)]);
    P.wins.push({ e, d: h.d, c: q(x + w / 2, y + hh / 2), w: w * u, h: hh * u, i: P.wins.length, m: [q(x + w / 2, y), q(x + w / 2, y + hh), q(x, y + hh * .45), q(x + w, y + hh * .45)] }); };

  // one hurrying stranger: feet at x,y
  const man = (g, x, y, s, st, sp, c) => { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = g.fillStyle = c; g.lineCap = "round"; g.lineWidth = 1.5; const a = Math.sin(st) * (1 + sp * 2.2);
    g.beginPath(); g.moveTo(0, -7); g.lineTo(a * .6 + .5, -3.4); g.lineTo(a, -.3); g.moveTo(0, -7); g.lineTo(-a * .4 + .5, -3.5); g.lineTo(-a, -.3); g.stroke();
    g.rotate(.05 + sp * .11); g.beginPath(); g.moveTo(-1.5, -13.4); g.quadraticCurveTo(.4, -14.6, 1.9, -13); g.quadraticCurveTo(2.5, -9, 2.2, -4.6); g.lineTo(-2.4 - sp * 2.2, -4 - Math.sin(st * 2) * .5); g.quadraticCurveTo(-1.9, -9, -1.5, -13.4); g.fill();
    g.beginPath(); g.arc(.5, -15.3, 1.55, 0, TAU); g.fill(); g.fillRect(-2, -16.5, 5, .8); g.fillRect(-.9, -18.4, 2.8, 2.2); g.restore(); };
  const walk = (t, p, W, u) => { const D = W / u + 60, c = (((t * 15 + p * p * 500 + W / u * .36) / D) % 1 + 1) % 1, m = Math.round(D / 150), z = c * TAU * m; return { x: (c - Math.sin(z) / (TAU * m) * .9) * D * u - 30 * u, sp: (1 - Math.cos(z) * .9) / 1.9 }; };

  SC["paranoid"] = { cd: "black-sabbath-paranoid", song: /^paranoid(\s*[-(\[].*)?$/i,
    back(g, W, H, u, k) { const P = plan(W, H, u), b = P.base, r = k.rng(5); P.wins.length = 0;
      k.sky(g, W, H, [[0, "#0f0819"], [.3, "#23143a"], [.5, "#4a4550"], [.68, "#8f9c55"], [.78, "#b3bb62"], [1, "#2a1b3a"]]);
      for (let i = 0; i < W / u / 16; i++) { const x = r() * W, y = b - (48 + r() * 40) * u; g.fillStyle = k.col(r() > .5 ? "#2b1a42" : "#7d8a52", .13); g.beginPath(); g.ellipse(x, y, (30 + r() * 50) * u, (2 + r() * 5) * u, -.06, 0, TAU); g.fill(); }
      // far town, two depths: roof planes, a lit side toward the lamp, mist between
      [["#6d7852", "#a9b466", "#4d5650", 34, 20, "#c3cc78"], ["#403a52", "#7d8a58", "#28213c", 19, 18, "#9ba65e"]].forEach((f, j) => { const hz = g.createLinearGradient(0, b - (j ? 40 : 60) * u, 0, b); hz.addColorStop(0, f[0]); hz.addColorStop(.85, f[1]);
        for (let x = -10 * u; x < W; ) { const w = (12 + r() * 12) * u, h = (f[3] + r() * f[4]) * u, l = (r() - .5) * 8 * u, kind = r(), sd = x + w / 2 < P.lx + 20 * u ? 1 : 0, y = b - h, A = x + l, Z = A + w, line = (c, a, X, Y, X2, Y2, lw) => { g.strokeStyle = k.col(c, a); g.lineWidth = lw * u; g.beginPath(); g.moveTo(X, Y); g.lineTo(X2, Y2); g.stroke(); };
          const cx = A + w * (.2 + r() * .5); g.fillStyle = f[2]; g.fillRect(cx, y - 11 * u, 2.2 * u, 11 * u); g.fillRect(cx - .5 * u, y - 11.6 * u, 3.2 * u, 1 * u);
          poly(g, hz, [[x, b], [A, y], [Z, y], [x + w, b]]); poly(g, k.col(f[2], .38), sd ? [[x, b], [A, y], [A + w * .4, y], [x + w * .4, b]] : [[x + w * .6, b], [A + w * .6, y], [Z, y], [x + w, b]]);
          if (kind > .88 && !j) { const m = A + w * .5; poly(g, f[2], [[A - .8 * u, y], [m - 1.5 * u, y - 12 * u], [m + 1 * u, y - 27 * u], [m + 2.4 * u, y - 12 * u], [Z + .8 * u, y]]); line(f[5], .7, sd ? Z : A, y, m + (sd ? 2.2 : -1.3) * u, y - 12 * u, .6); line(f[5], .7, m + (sd ? 2.2 : -1.3) * u, y - 12 * u, m + 1 * u, y - 26 * u, .6); }
          else if (kind > .45) { const m = A + w * .5, Y = y - w * .52; poly(g, hz, [[A, y + u], [m, Y], [Z, y + u]]); line(f[2], 1, A - 1.4 * u, y + 1 * u, m, Y, 1.9); line(f[2], 1, Z + 1.4 * u, y + 1 * u, m, Y, 1.9); line(f[5], .75, sd ? Z + 1.2 * u : A - 1.2 * u, y, m, Y - .9 * u, .5); }
          else { const Y = y - (6 + r() * 4) * u; poly(g, f[2], [[A - 1.6 * u, y + .8 * u], [A + 2.5 * u, Y], [Z - 2 * u, Y - .8 * u], [Z + 1.6 * u, y + .8 * u]]); line(f[5], .65, A + 2.5 * u, Y, Z - 2 * u, Y - .8 * u, .6); for (let q = 1; q < 3; q++) line(f[5], .2, A + (2.5 - q * 1.2) * u, Y + q * 2.3 * u, Z - (2 - q * 1.1) * u, Y + (q * 2.3 - .6) * u, .4); }
          for (let q = 0; q < 3; q++) { const X = A + w * (.18 + q * .26), Y = y + (4 + (q & 1) * 7) * u, on = r() > .62; g.fillStyle = on ? k.col("#f0ee9c", .8) : k.col(f[2], .55); g.fillRect(X, Y, 1.7 * u, 2.6 * u); } x += w * .94; }
        const m = g.createLinearGradient(0, b - 48 * u, 0, b); m.addColorStop(0, k.col("#aab567", 0)); m.addColorStop(1, k.col("#b4be6c", j ? .2 : .5)); g.fillStyle = m; g.fillRect(0, b - 48 * u, W, 48 * u); });
      P.gaps.forEach((x) => { for (let i = 0; i < 9; i++) { const y = b - i * 2.1 * u, w = (17 - i * 1.35) * u, X = x + i * i * .12 * u; g.fillStyle = k.mix("#3b3048", "#8d9960", i / 9, 1); g.fillRect(X - w, y - 2.1 * u, w * 2, 2.2 * u); g.fillStyle = k.col("#d6df88", .5 - i * .04); g.fillRect(X - w, y - 2.1 * u, w * 2, .5 * u); } });
      // houses on two sheets (blocks that lean right, blocks that lean left), lit by the lamps alone; `move` lays them down
      const s = g.getTransform().a || 1, sheet = (w, h) => { const cv = document.createElement("canvas"); cv.width = Math.ceil(w * s); cv.height = Math.ceil(h * s); const c = cv.getContext("2d"); c.scale(s, s); return c; }, top = b - 92 * u; P.fs = s; P.top = top;
      P.rows = [1, -1].map((d) => { const c = sheet(W, 93 * u); c.translate(0, -top); P.houses.forEach((h) => h.d === d && house(c, h, P, u, k)); c.globalCompositeOperation = "source-atop"; let q = c.createLinearGradient(0, b - 72 * u, 0, b); q.addColorStop(0, k.col("#160b26", .5)); q.addColorStop(.6, k.col("#160b26", .16)); q.addColorStop(1, k.col("#160b26", .42)); c.fillStyle = q; c.fillRect(0, 0, W, H);
        P.lamps.forEach((l) => { const x = l.x + 9 * u, y = b - 38 * u; q = c.createRadialGradient(x, y, 0, x, y, 125 * u); q.addColorStop(0, k.col("#cfdc5e", .5 * l.a)); q.addColorStop(.3, k.col("#a5b548", .28 * l.a)); q.addColorStop(1, k.col("#6b7a35", 0)); c.fillStyle = q; c.fillRect(0, 0, W, H); }); return c.canvas; });
      // pavement, kerb, wet cobbles
      g.fillStyle = "#33263f"; g.fillRect(0, b, W, 10 * u); g.fillStyle = "#1d132a"; g.fillRect(0, b + 10 * u, W, H); g.fillStyle = k.col("#07030d", .5); g.fillRect(0, b, W, 1.6 * u);
      const lit = (x, y) => P.lamps.reduce((m, l) => Math.max(m, l.a * Math.exp(-Math.pow((x - l.x - 9 * u) / (62 * u), 2) - Math.pow((y - b - 9 * u) / (30 * u), 2))), 0);
      for (let x = 0; x < W; x += 11 * u) { g.fillStyle = k.col("#120a1c", .55); g.fillRect(x + r() * 3 * u, b + 1.5 * u, .6 * u, 7 * u); }
      for (let x = 0; x < W; x += 6 * u) { g.fillStyle = k.mix("#4a3b55", "#d3dd74", lit(x, b + 9 * u) * .8, 1); g.fillRect(x, b + 8.6 * u, 5.7 * u, .9 * u); g.fillStyle = "#110a1b"; g.fillRect(x, b + 9.5 * u, 6 * u, 1.8 * u); }
      for (let y = b + 12 * u, d = 2; y < H; y += d * u, d += .42) for (let x = -r() * 6 * u; x < W; ) { const w = (d * 1.7 + r() * d * .5) * u, m = lit(x, y); g.fillStyle = k.mix("#2b1e3a", "#a9b552", m * .8 + r() * .07, .95); g.beginPath(); g.ellipse(x + w / 2, y + d * .5 * u, w * .44, d * .4 * u, 0, 0, TAU); g.fill(); g.fillStyle = k.mix("#5a4c6a", "#f0f5a8", m, .25 + m * .5); g.fillRect(x + w * .28, y + d * .2 * u, w * .4, .5 * u); x += w; }
      // lamp posts, barrels, crates and bollards
      P.lamps.forEach((l) => { g.fillStyle = k.col("#07030d", .5); g.beginPath(); g.ellipse(l.x, b + 6.5 * u, 6 * u, 1.4 * u, 0, 0, TAU); g.fill(); });
      { const g = sheet(24 * u, 74 * u), x = 8 * u, y = 72 * u; poly(g, INK, [[x - 2.6 * u, y], [x - 1.1 * u, y - 9 * u], [x - 2.2 * u, y - 58 * u], [x - .6 * u, y - 58 * u], [x + 1.2 * u, y - 9 * u], [x + 2.8 * u, y]]); g.fillRect(x - 2.2 * u, y - 10 * u, 4.4 * u, 1.3 * u); g.fillRect(x - 3 * u, y - 45 * u, 3.6 * u, 1 * u);
        g.strokeStyle = INK; g.lineWidth = 1.4 * u; g.beginPath(); g.moveTo(x - 1.4 * u, y - 57 * u); g.bezierCurveTo(x - 1 * u, y - 67 * u, x + 9 * u, y - 67 * u, x + 9 * u, y - 58 * u); g.stroke(); g.lineWidth = .8 * u; g.beginPath(); g.arc(x + 2.4 * u, y - 57 * u, 3 * u, 2.6, 6.6); g.stroke(); g.fillStyle = k.col(ACID, .55); g.fillRect(x + .2 * u, y - 52 * u, .5 * u, 42 * u); P.post = g.canvas; }
      P.things.forEach((o) => { const x = o.x, y = o.y, w = o.w * u, h = o.h * u, d = P.lx + (o.l * 292 + 9) * u > x ? 1 : -1; g.fillStyle = k.col("#05020a", .6); g.beginPath(); g.ellipse(x, y, w * .75, 1.3 * u, 0, 0, TAU); g.fill();
        if (o.k === 4) { poly(g, "#150c20", [[x - w * .42, y], [x - w * .3, y - h], [x + w * .3, y - h], [x + w * .42, y]]); g.beginPath(); g.arc(x, y - h, w * .36, 0, TAU); g.fill(); } else { poly(g, "#38263f", [[x - w * .5, y], [x - w * .55, y - h], [x + w * .55, y - h], [x + w * .5, y]]); g.fillStyle = "#170d20"; [.2, .78].forEach((f) => g.fillRect(x - w * .54, y - h * f, w * 1.08, .7 * u)); }
        g.fillStyle = k.col(ACID, .6); g.fillRect(x + d * w * .38 - .3 * u, y - h * .95, .7 * u, h * .85); });
      // near frame: a wall corner on the left, bare tree and railings on the right
      const fr = P.frame = document.createElement("canvas"); fr.width = W * s; fr.height = H * s; const G = g; g = fr.getContext("2d"); g.scale(s, s);
      poly(g, "#090411", [[0, 0], [21 * u, b - 74 * u], [13 * u, b - 30 * u], [15 * u, b - 29 * u], [10 * u, H], [0, H]]);
      g.strokeStyle = g.fillStyle = "#090411"; g.lineCap = "round"; const br = (x, y, a, l, w) => { const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + X) / 2 + (r() - .5) * l * .4, (y + Y) / 2, X, Y); g.stroke(); if (w > .55 * u) { br(X, Y, a - .15 - r() * .5, l * .78, w * .66); br(X, Y, a + .2 + r() * .5, l * .7, w * .58); } };
      br(W - 9 * u, H, -1.62, 46 * u, 6.5 * u); br(W - 10 * u, b - 2 * u, -2.5, 20 * u, 3 * u);
      for (let x = W - 6 * u, i = 0; x > W - 92 * u; x -= 7 * u, i++) { const y = H - (27 - i * .5) * u, l = (r() - .5) * 3 * u; poly(g, "#090411", [[x - .7 * u, H], [x + l - .6 * u, y], [x + l, y - 3 * u], [x + l + .6 * u, y], [x + .7 * u, H]]); } poly(g, "#090411", [[W, H - 23 * u], [W - 94 * u, H - 17 * u], [W - 94 * u, H - 15.6 * u], [W, H - 21.4 * u]]);
      const m = P.glow = document.createElement("canvas"); m.width = m.height = 128; k.glow(m.getContext("2d"), 64, 64, 64, "#d9e66a", 1, false);
      // sprites: every lit window, one onlooker, a bank of cloud, the dark at both ends
      const list = P.wins = P.wins.filter((w) => w.c[0] < W + 9 * u && w.c[0] > -9 * u), C = 32 * u, row = 12, at = sheet(C * row, C * Math.ceil(list.length / row)); list.forEach((w, i) => { const sx = (i % row) * C, sy = (i / row | 0) * C, e = w.e, warm = hash(i, 5); w.i = i; w.sx = sx * s; w.sy = sy * s; at.save(); at.beginPath(); at.rect(sx, sy, C, C); at.clip(); at.translate(sx + C / 2 - w.c[0], sy + C / 2 - w.c[1]); const R = C / 2; at.globalAlpha = .34; at.drawImage(m, w.c[0] - R, w.c[1] - R, C, C); at.globalAlpha = 1;
        poly(at, k.mix("#e3c358", "#cfdd62", warm, .96), e); poly(at, k.col("#fbf3a6", .3), [[e[0][0] + w.w * .34, e[0][1]], [e[1][0] - w.w * .34, e[1][1]], [e[2][0] - w.w * .34, e[2][1]], [e[3][0] + w.w * .34, e[3][1]]]); at.globalAlpha = .5; poly(at, "#8a7434", [e[0], [e[0][0] + w.w * .34, e[0][1]], e[3]]); poly(at, "#8a7434", [e[1], [e[1][0] - w.w * .34, e[1][1]], e[2]]); at.globalAlpha = 1; at.strokeStyle = "#1c1028"; at.lineWidth = .7 * u; const q = w.m; at.beginPath(); at.moveTo(q[0][0], q[0][1]); at.lineTo(q[1][0], q[1][1]); at.moveTo(q[2][0], q[2][1]); at.lineTo(q[3][0], q[3][1]); at.stroke(); at.restore(); }); P.atlas = at.canvas; P.cell = C;
      const f = sheet(20, 20); f.fillStyle = "#1a0f26"; f.beginPath(); f.arc(10, 5, 4.8, 0, TAU); f.fill(); f.beginPath(); f.ellipse(10, 20, 9.6, 10.4, 0, Math.PI, TAU); f.fill(); P.face = f.canvas;
      const cl = sheet(W, 50 * u); for (let i = 0; i < W / u / 26; i++) { const x = r() * W, y = (14 + r() * 24) * u, R = (34 + r() * 40) * u, z = r() > .4; [-W, 0, W].forEach((o) => { cl.save(); cl.translate(x + o, y); cl.scale(1, .16); const q = cl.createRadialGradient(0, 0, 0, 0, 0, R); q.addColorStop(0, k.col(z ? "#160b24" : "#6f7a4c", z ? .85 : .5)); q.addColorStop(.6, k.col(z ? "#160b24" : "#6f7a4c", z ? .4 : .2)); q.addColorStop(1, k.col(z ? "#160b24" : "#6f7a4c", 0)); cl.fillStyle = q; cl.fillRect(-R, -R, R * 2, R * 2); cl.restore(); }); } P.cloud = cl.canvas;
      const dk = document.createElement("canvas"); dk.width = 256; dk.height = 1; const dg = dk.getContext("2d"), q = dg.createLinearGradient(0, 0, 256, 0), F = P.lx / W; q.addColorStop(0, k.col("#07030f", .85)); q.addColorStop(F * .6, k.col("#07030f", 0)); q.addColorStop(Math.min(.8, F + .3), k.col("#07030f", 0)); q.addColorStop(1, k.col("#07030f", .85)); dg.fillStyle = q; dg.fillRect(0, 0, 256, 1); P.dark = dk; },

    move(g, W, H, u, k, t, p) { const P = plan(W, H, u), b = P.base; if (!P.dark) return; const E = k.ease(p), late = .3 + p * .75, sw = swing(t, p), sl = swing(t - late, p), wv = waver(t, p), go = t + .5 * Math.sin(t * .8) + 50 * p * p, me = walk(t, p, W, u);
      const halo = (x, y, r, a) => { g.globalAlpha = k.cl(a, 0, 1); g.drawImage(P.glow, x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };
      // the houses, leaning in further as the song goes on; lights come and go softly, and more and more somebody looks out
      const beats = t / B, open = .16 + .76 * E, watch = .25 + .7 * E, lean = .085 * E + .012 * p * Math.sin(t * .8 - .6), seen = k.ease((me.x + 30 * u) / (30 * u)) * k.ease((W + 30 * u - me.x) / (30 * u)), C = P.cell, S = P.fs;
      [1, -1].forEach((d, j) => { g.save(); g.transform(1, 0, -d * lean, 1, d * lean * b, 0); g.drawImage(P.rows[j], 0, P.top, W, P.rows[j].height / S);
        for (const w of P.wins) { if (w.d !== d) continue; const per = 20 + (hash(w.i, 1) * 5 | 0) * 4, z = beats / per + hash(w.i, 2) * 9, n = Math.floor(z), s = (z - n) * per * B, on = (j) => k.cl((open - hash(w.i, j)) * 10 + .5, 0, 1), a0 = on(n - 1), a = k.cl(a0 + (on(n) - a0) * k.ease(s / 1.5), 0, 1); if (a < .02) continue;
          g.globalAlpha = a; g.drawImage(P.atlas, w.sx, w.sy, C * S, C * S, w.c[0] - C / 2, w.c[1] - C / 2, C, C);
          const look = k.cl((watch - hash(w.i, n + 40)) * 8 + .5, 0, 1) * k.ease((s - 1) / 1.1) * k.ease((per * B - s - .1) / 1) * a; if (look < .02) continue; const f = (me.x - w.c[0]) / (45 * u), x = w.c[0] + ((hash(w.i, n) - .5) * .2 + .36 * seen * f / (1 + f * f)) * w.w, y = w.e[2][1], hw = Math.min(w.w * .32, w.h * .3), hh = w.h * (.56 + .08 * E); g.globalAlpha = k.cl(look, 0, 1); g.drawImage(P.face, x - hw, y - hh, hw * 2, hh); }
        g.restore(); });
      // the stranger's shadow on the walls, always a moment behind him, and growing
      const near = (x) => P.lamps.reduce((a, l) => Math.abs(l.x - x) < Math.abs(a.x - x) ? l : a);
      const cast = (d, al) => { const q = walk(t - d, p, W, u), l = near(q.x), lx = l.x + 9 * u, off = (q.x - lx) / u, f = al * l.a * k.ease((135 - Math.abs(off)) / 60); if (f < .02) return; man(g, lx + off * 1.32 * u + swing(t - d, p) * -14 * u, b + .5 * u, u * (2.05 + 1.15 * E + Math.abs(off) * .004), q.x / u * .42, q.sp, k.col("#0b0516", f)); };
      g.globalCompositeOperation = "source-atop"; if (p > .5) cast(late * 2.1, .32 * k.ease((p - .5) / .25)); cast(late, .6);
      // cloud racing behind the roofs
      g.globalCompositeOperation = "destination-over"; g.globalAlpha = .25 + .7 * E; const cx = (go * 7 * u) % W, ch = P.cloud.height / S, cy = b - 108 * u; g.drawImage(P.cloud, cx, cy, W, ch); g.drawImage(P.cloud, cx - W, cy, W, ch); g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
      // long shadows on the stones swing late too
      const ray = (x, y, w, L, len, a) => { const dx = x - L[0], dy = y - L[1], d = Math.hypot(dx, dy) || 1, X = dx / d, Y = dy / d, e = len * u; for (let i = 1; i < 3; i++) { const f = e * i / 2, w2 = w * (1 + i * .5); poly(g, k.col("#080310", a), [[x - w * .5, y], [x + X * f - w2 * .3, y + Y * f - w2 * .18], [x + X * f + w2 * .3, y + Y * f + w2 * .22], [x + w * .5, y + .8 * u]]); } };
      g.globalCompositeOperation = "lighter"; for (const l of P.lamps) { g.save(); g.translate(l.x + (9 + sw * 26) * u, b + 13 * u); g.scale(1, .24); halo(0, 0, 72 * u, .42 * wv * l.a); g.restore(); } g.globalCompositeOperation = "source-over";
      for (const o of P.things) { const L = [P.lx + (o.l * 292 + 9 + sl * 62) * u, b - 9 * u]; ray(o.x, o.y, o.w * u, L, (30 + Math.abs(o.x - L[0]) / u * .35) * (1 + 1.1 * E), .4 + .14 * E); }
      for (const l of P.lamps) ray(l.x, b + 6 * u, 3.4 * u, [l.x + 9 * u, b + (1 + sl * 14) * u], 58 + 62 * E, .38 + .12 * E);
      g.fillStyle = k.col("#05020a", .5); g.beginPath(); g.ellipse(me.x, b + 5 * u, 4 * u, 1 * u, 0, 0, TAU); g.fill(); man(g, me.x, b + 5 * u, u * 1.02, me.x / u * .42, me.sp, "#0a0513");
      // lanterns
      for (const l of P.lamps) { g.drawImage(P.post, l.x - 8 * u, b - 66 * u, P.post.width / S, P.post.height / S); g.save(); g.translate(l.x + 9 * u, b - 52 * u); g.rotate(-sw - l.i * .05); g.scale(u, u); halo(0, 8, 74, .46 * wv * l.a); halo(0, 8, 24, .55 * wv * l.a); g.fillStyle = INK; g.fillRect(-.4, -1, .8, 4); poly(g, k.col("#fbfcd2", .8 + .2 * wv), [[-3.4, 5], [3.4, 5], [2.2, 12], [-2.2, 12]]); poly(g, INK, [[-4.6, 5.2], [-1.2, 2], [1.2, 2], [4.6, 5.2]]); g.fillStyle = INK; g.fillRect(-2.7, 12, 5.4, 1.2); g.fillRect(-.3, 5, .6, 7); g.restore(); }
      // the dark closes in from both ends; the near tree bends with the gusts
      g.globalAlpha = .55 * E; g.drawImage(P.dark, 0, 0, W, H); g.globalAlpha = 1; g.drawImage(P.frame, 0, 0, 24 * u * S, H * S, 0, 0, 24 * u, H);
      const bend = (.008 + .05 * E) * gust(t - .3) + .004 * (1 + Math.sin(t * 3.1)) * p; g.save(); g.transform(1, 0, -bend, 1, bend * H, 0); g.drawImage(P.frame, (W - 125 * u) * S, 0, 125 * u * S, H * S, W - 125 * u, 0, 125 * u, H); g.restore();
      // leaves tearing past in gusts
      const N = Math.round(W / u / 11); for (let i = 0; i < N; i++) { const a = k.cl((.35 + p * .8 - i / N) * 8, 0, 1); if (a <= 0) continue; const z = hash(i, 11), v = 70 + 90 * z, D = W + 40 * u, x = (hash(i, 12) * D + go * v * u) % D - 20 * u, hop = Math.abs(Math.sin(go * (1.6 + z) + i)), y = b + (4 + hash(i, 13) * 26) * u - hop * (8 + hash(i, 14) * 44) * u, L = near(x), m = Math.exp(-Math.pow((x - L.x) / (80 * u), 2)) * L.a, s = (1.5 + z * 1.5) * u, fl = Math.cos(go * 9 + i * 2);
        g.save(); g.translate(x, y); g.rotate(go * (3 + z * 3) + i); g.scale(1, .25 + .75 * Math.abs(fl)); g.fillStyle = k.mix("#1a0f26", "#d9d860", .15 + m * .8, a * .92); g.beginPath(); g.moveTo(-s, 0); g.quadraticCurveTo(0, -s * .9, s * 1.2, 0); g.quadraticCurveTo(0, s * .9, -s, 0); g.fill(); g.restore(); } } };
}
