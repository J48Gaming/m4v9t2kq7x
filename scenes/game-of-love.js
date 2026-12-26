// Original drawing; no cover art, logos, characters or lyrics.
{
  // lengths in units of u. x 0 = pole of the carousel, y 0 = eye level (horizon). s = perspective scale, 1 at the pole.
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, D = 300, R = 94, RH = 79, FL = 19, GR = 24.5, TB = 21, TT = 28, AP = 56, N = 7, EYE = 62, CW = 214, CT = 64, CB = 40;
  let A = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const poly = (g, a, c) => { g.fillStyle = c; g.beginPath(); a.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fill(); };
  const ell = (g, x, y, a, b, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); };
  const P = (r, f, e) => { const s = D / (D - r * cos(f)); return [r * sin(f) * s, e * s]; };
  const rgb = {}, C3 = (h) => rgb[h] || (rgb[h] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  // paint under the light of the moment: w bulbs, m moon, d nearness 0..1
  let memo = {}, mk = "";
  const lit = (w, m) => { w = Math.round(w * 200) / 200; m = Math.round(m * 200) / 200; if (mk !== w + "|" + m) { mk = w + "|" + m; memo = {}; } const f = [w * 1.08 + m * .54 + .13, w * .9 + m * .64 + .13, w * .66 + m * .84 + .2], M = memo; return (h, d) => { const n = Math.round(d * 64), e = M[h] || (M[h] = []); if (e[n]) return e[n]; const c = C3(h); return e[n] = "rgb(" + c.map((v, i) => Math.min(255, Math.round(v * f[i] * n / 64))) + ")"; }; };
  const angle = (t, p) => .025 * t + 18 * (1 - (1 - p) * (1 - p)) - 25.95;

  // ---- one wooden horse: round limbs in 3D [forward, up, out, radius], turned by yaw, painted in soft steps
  const LEG = [[[6.4, -1, 1.7, 2.9], [11.6, -3.6, 2.1, 1.45], [11, -8.4, 2, .85], [12.2, -10, 2, 1.2]], [[-7, 0, 1.8, 3.5], [-6.2, -4.8, 2.2, 2.1], [-10.4, -8, 2.2, 1.15], [-9.6, -12, 2.2, .85], [-8.5, -13.4, 2.2, 1.2]]],
    LEF = [[[6, -1.4, -1.7, 2.8], [9.2, -6.6, -2, 1.35], [5.8, -9.4, -2, .85], [5.4, -11.2, -2, 1.15]], [[-7, 0, -1.8, 3.5], [-8.8, -4.6, -2.2, 1.9], [-13.4, -6.6, -2.2, 1.1], [-14.6, -10.6, -2.2, .85], [-14, -12.2, -2.2, 1.15]]],
    BODY = [[-7.4, 1.2, 0, 4.5], [-2, .1, 0, 4.2], [3.6, .5, 0, 4.7], [7, 2, 0, 4]], NECK = [[6.6, 3, 0, 4], [9.6, 8, 0, 2.9], [10.9, 12.2, 0, 2.2]], HEAD = [[11.2, 12.5, 0, 2.35], [13.9, 10.4, 0, 1.55], [15.9, 8.5, 0, 1.2]],
    MANE = [[11.4, 15.2, 0, .8], [9.4, 14.2, 0, 1.6], [7.6, 11.6, .3, 1.9], [5.6, 8.8, .6, 1.9], [3.6, 6.6, .5, 1.2]], TAIL = [[-11, 3.6, 0, 1.2], [-14, 3.8, 0, 1.9], [-16, .4, 0, 2.1], [-15.8, -4.4, 0, 1.6], [-17.6, -8, 0, .5]];
  const horse = (g, yaw, c, L, d, moon) => {
    const cy = cos(yaw), sy = sin(yaw), X = (q) => q[0] * cy + q[2] * sy, Z = (q) => q[2] * cy - q[0] * sy;
    const limb = (a, cols, lx) => cols.forEach((col, n) => { const sh = [1, .74, .4][n], off = [0, .24, .5][n]; g.fillStyle = col; g.beginPath(); for (let i = 0; i < a.length; i++) { const x = X(a[i]) + lx * off * a[i][3], y = -a[i][1] - off * a[i][3], r = a[i][3] * sh; g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); if (i + 1 < a.length) { const b = a[i + 1], x2 = X(b) + lx * off * b[3], y2 = -b[1] - off * b[3], r2 = b[3] * sh, dx = x2 - x, dy = y2 - y, l = Math.hypot(dx, dy); if (l > Math.abs(r - r2) + .01) { const k = (r - r2) / l, q = Math.sqrt(1 - k * k), ux = dx / l, uy = dy / l, ax = ux * k - uy * q, ay = uy * k + ux * q, bx = ux * k + uy * q, by = uy * k - ux * q; g.moveTo(x + bx * r, y + by * r); g.lineTo(x2 + bx * r2, y2 + by * r2); g.lineTo(x2 + ax * r2, y2 + ay * r2); g.lineTo(x + ax * r, y + ay * r); } } } g.fill("nonzero"); });
    const lx = .15 + moon * .7, three = (h, m) => [L(h, .56 * m), L(h, .84 * m), L(h, 1.12 * m)], coat = three(c[0], d), hair = three(c[1], d), gold = L("#e0ad55", d), hoof = L("#c89446", d * .85);
    const out = Z([0, 0, 1, 0]) >= 0;                                             // which flank faces us
    const legs = (set, m) => set.forEach((a) => { limb(a, three(c[0], d * m), lx); const e = a[a.length - 1], f = a[a.length - 2]; ell(g, X(e), -e[1], 1.25, 1.1, hoof); ell(g, (X(e) + X(f)) / 2, -(e[1] + f[1]) / 2, .95, .5, gold); });
    const strap = (a, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); let on = false; a.forEach((q) => { if (Z([q[0], 0, q[2]]) > Z([q[0], 0, 0]) - .5) { on ? g.lineTo(X(q), -q[1]) : g.moveTo(X(q), -q[1]); on = true; } else on = false; }); g.stroke(); };
    const ring = (x, y, r, ry, a0, a1) => { const o = []; for (let a = a0; a <= a1 + .01; a += (a1 - a0) / 18) o.push([x, y + cos(a) * ry, sin(a) * r]); return o; };
    const saddle = () => {
      const cover = (x0, x1, a, r, col) => { const o = ring(0, .2, r, r * 1.02, -a, a).filter((q) => Z([0, 0, q[2]]) > -.6 * Math.abs(cy) - 1.2); if (o.length < 2) return; const f = o.map((q) => [X([x0, 0, q[2]]), -q[1]]), b = o.map((q) => [X([x1, 0, q[2]]), -q[1]]).reverse(); poly(g, f.concat(b), col); };
      cover(-5.6, 3.6, 1.95, 4.75, gold); cover(-5.1, 3.1, 1.8, 4.85, L(c[2], d * .95)); cover(-3.6, 2, 1.25, 5.1, L(c[3], d)); limb([[-3.6, 6, 0, 1], [-1, 5.2, 0, .9], [1.6, 6, 0, .8]], three("#7a4226", d), lx);
      strap(ring(5.8, 1.2, 4.7, 4.9, -2.7, 2.7), .9, L(c[2], d)); for (let i = -2; i <= 2; i++) { const a = i * .55 + (out ? 1.5 : -1.5), q = [6.1, 1.2 + cos(a) * 4.9, sin(a) * 4.8]; if (Z([0, 0, q[2]]) > 0) ell(g, X(q), -q[1], .5, .5, gold); }
    };
    const neck = () => { limb(NECK, coat, lx); }, head = () => {
      for (const z of [-1, 1]) poly(g, [[X([10.2, 0, z * 1.3]), -13.8], [X([10.7, 0, z * 1.5]), -17.2], [X([11.7, 0, z * .7]), -14.2]], coat[1]);
      limb(HEAD, coat, lx); const zf = out ? 1 : -1; if (Math.abs(cy) > .3) { ell(g, X([12.3, 0, zf * 1.8]), -12.4, .5 * Math.abs(cy) + .1, .55, L("#1a1018", 1)); ell(g, X([16, 0, zf]), -8.6, .3, .3, L("#3a2028", 1)); }
      g.strokeStyle = gold; g.lineWidth = .55; g.beginPath(); const e = (x, y, z) => [X([x, 0, zf * z]), -y]; g.moveTo(...e(10, 14.2, 1.3)); g.lineTo(...e(12, 10.4, 1.7)); g.lineTo(...e(14.6, 8.6, 1.2)); g.moveTo(...e(13.8, 12, 0)); g.lineTo(...e(14, 8.6, 1.2)); g.moveTo(...e(14.2, 9, 1.2)); g.quadraticCurveTo(...e(9, 4.4, 3.2), ...e(2, 5.4, 1.6)); g.stroke(); };
    const plume = () => { if (c[4]) { limb([[11.3, 15.2, 0, .5], [10.9, 17.4, 0, 1.1], [9.7, 19.3, 0, 1], [8, 19.2, 0, .5]], three(c[4], d), lx); ell(g, X([11.4, 0, 0]), -15.2, .9, .8, gold); } };
    const away = sy > 0;                                                         // nose points away from us
    legs(out ? LEF : LEG, .62); if (away) { plume(); head(); limb(MANE, hair, lx); neck(); if (Math.abs(cy) > .25) limb(MANE.map((q) => [q[0], q[1], q[2] * (out ? 2 : -2), q[3] * .85]), hair, lx); } else limb(TAIL, hair, lx);
    limb(BODY, coat, lx); legs(out ? LEG : LEF, 1); saddle();
    if (away) limb(TAIL, hair, lx); else { neck(); limb(MANE.map((q) => [q[0], q[1], q[2] * (out ? 2 : -2), q[3]]), hair, lx); head(); limb([[11.8, 15.2, 0, .7], [12.7, 13.2, 0, .5]], hair, lx); plume(); }
  };
  // coat, mane, blanket, blanket top, plume. 0 = the red one, 3 = the pale one ahead of it that it never reaches: each wears the other's colour. The rest stay dull, with a wider gap opposite so the pair shows when it is on the far side
  const COATS = [["#9a162a", "#f2d59a", "#fbeed6", "#2c3a66", "#fff4e0"], ["#5c4236", "#3a2a30", "#4a4a62", "#7a6248"], ["#5a5d70", "#7e7c8a", "#4c3444", "#8a7250"], ["#fff6e6", "#e8cf9c", "#a81a30", "#34436a", "#c82038"], ["#6e543e", "#43302c", "#3a4260", "#6a4a48"], ["#4a4654", "#6e5a4c", "#6e6250", "#4c2c3a"], ["#74594a", "#8a7458", "#3c4662", "#7a6a56"]], SLOT = [0, 1, 2, 3, 4.1, 5.5, 6.9], hero = (i) => i === 0 || i === 3;

  // ---- the turning carousel, drawn in its own canvas (pole at 0, eye level 0)
  const ringPath = (g, r, e, a, b, n) => { for (let i = 0; i <= n; i++) g.lineTo(...P(r, a + (b - a) * i / n, e)); };
  const turn = (g, o, k, th, p, w, m, lo) => {
    const L = lit(w, m), wr = (a) => a - 2 * PI * Math.round(a / (2 * PI)), near = (f) => .5 + .5 * cos(f);
    // ceiling, seen from below, with beams
    g.fillStyle = L("#7d3440", .62); g.beginPath(); ringPath(g, R, -TB, 0, 2 * PI, 48); g.fill();
    if (!lo) { g.lineWidth = .7; for (let i = 0; i < 16; i++) { const f = th + i * PI / 8, a = P(20, f, -TB - 1), b = P(R, f, -TB); g.strokeStyle = L("#d9a552", .35 + .35 * near(f)); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } }
    // far half of the board, from inside
    const back = [], front = []; for (let i = 0; i < 16; i++) { const f = wr(th + (i + .5) * PI / 8); (Math.abs(f) > 1.62 ? back : front).push([f, i]); }
    front.sort((a, b) => Math.abs(b[0]) - Math.abs(a[0]));
    g.fillStyle = L("#5c2431", .5); g.beginPath(); ringPath(g, R, -TB + 1, PI / 2, PI * 1.5, 24); ringPath(g, R, -TB - 2.6, PI * 1.5, PI / 2, 24); g.fill();
    // floor
    g.fillStyle = L("#7a5040", .62); g.beginPath(); ringPath(g, R, FL, 0, 2 * PI, 48); g.fill();
    if (!lo) { g.strokeStyle = L("#2c1a24", .8); g.lineWidth = .5; g.beginPath(); for (let i = 0; i < 40; i++) { const f = th + i * PI / 20; g.moveTo(...P(26, f, FL)); g.lineTo(...P(R - 3, f, FL)); } g.stroke();
    g.strokeStyle = L("#c08a4c", .55); g.beginPath(); ringPath(g, R - 4, FL, 0, 2 * PI, 40); g.stroke(); }
    // horses, far to near, the middle drum between them
    const H = []; for (let i = 0; i < N; i++) { const f = wr(th + SLOT[i] * PI / 4), s = D / (D - RH * cos(f)); H.push({ i, f, s, z: cos(f), x: RH * sin(f) * s, y: sin(th * 5 + i * 2.35) * 2 }); }
    H.sort((a, b) => a.z - b.z); let drum = false;
    const core = () => { drum = true;
      const pan = []; for (let i = 0; i < 10; i++) { const f = wr(th + i * PI / 5); if (Math.abs(f) < 1.72) pan.push(f); } pan.sort((a, b) => Math.abs(b) - Math.abs(a));
      pan.forEach((f) => { const q = (e, a) => P(21, f + a * PI / 10, e), d = .42 + .5 * near(f), F = (y0, y1, a, c) => poly(g, [q(y0, -a), q(y0, a), q(y1, a), q(y1, -a)], c);
        F(-TB, FL, 1.02, L("#e2c797", d * .86)); if (lo) { F(-TB + 8, FL - 12, .6, L("#6d88ae", d * .8)); F(FL - 9, FL, .9, L("#8c2236", d)); return; } F(-TB + 7, FL - 11, .72, L("#b9812f", d)); F(-TB + 8, FL - 12, .6, L("#54709c", d * .8)); poly(g, [q(-TB + 8, -.1), q(-TB + 8, .5), q(FL - 12, -.1), q(FL - 12, -.55)], L("#a9c2dc", d * .7)); F(FL - 9, FL - 2, .72, L("#8c2236", d)); F(-TB, -TB + 5, 1.02, L("#8c2236", d * .9)); F(-TB + 4.6, -TB + 5.4, 1.02, L("#e0ad55", d)); F(FL - 1, FL, 1.02, L("#5a2030", d)); const c = P(21, f, -TB + 2.4); ell(g, c[0], c[1], .9 * cos(f * .9) + .3, .9, L("#f0c878", d)); }); };
    H.forEach((h) => { if (!drum && h.z > 0) core(); const d = .4 + .6 * Math.pow(near(h.f), .8), s = h.s, x = h.x, y0 = -TB * s, y1 = FL * s;
      g.fillStyle = "rgba(12,6,18," + (.4 * d).toFixed(3) + ")"; g.beginPath(); g.ellipse(x, y1, 11 * s * (.3 + .7 * Math.abs(cos(h.f))), 1.5 * s, 0, 0, 7); g.fill();
      const pw = .85 * s; g.fillStyle = L("#c8913e", d); g.fillRect(x - pw, y0, 2 * pw, y1 - y0); g.fillStyle = L("#ffe3a0", d); g.fillRect(x - pw * .35 + m * .4, y0, pw * .6, y1 - y0); if (!lo) { g.fillStyle = L("#6f4620", d); g.beginPath(); for (let y = y0 + 2; y < y1; y += 2.6 * s) g.rect(x - pw, y, 2 * pw, .45 * s); g.fill(); }
      // a horse is repainted every few hundredths of a turn; in between its picture is stretched to the exact width of the moment
      const yaw = h.f - Math.atan2(RH * sin(h.f), D - RH * cos(h.f)), st = h.z > -.2 ? .04 : .07, yk = Math.round(yaw / st) * st, key = yk.toFixed(3) + "|" + Math.round(p * 120 + h.i / 8), c = o.H[h.i], he = hero(h.i), wide = (a) => 15 * Math.abs(cos(a)) + 5 * Math.abs(sin(a));
      if (c.key !== key) { c.key = key; const q = c.g, z = c.c.width / 44; q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, c.c.width, c.c.height); q.setTransform(z, 0, 0, z, z * 22, z * 21); horse(q, yk, COATS[h.i], L, he ? (.62 + .42 * near(h.f)) * (1 + .3 * m) : d * .92, m); }
      const z = s * (he ? 1.08 : .96), zx = z * wide(yaw) / wide(yk); g.drawImage(c.c, x - 22 * zx, (1.6 - h.y) * s - 21 * z, 44 * zx, 38 * z); });
    if (!drum) core();
    // front edge of the platform
    g.fillStyle = L("#5e1c2c", .8); g.beginPath(); ringPath(g, R, FL, -1.62, 1.62, 28); ringPath(g, R, GR, 1.62, -1.62, 28); g.fill();
    for (let i = 0; i < 24; i++) { const f = wr(th + i * PI / 12); if (Math.abs(f) > 1.5) continue; const d = .6 + .4 * cos(f), q = (a, e) => P(R, f + a, e); poly(g, [q(-.1, FL + 1.6), q(.1, FL + 1.6), q(.1, GR - 1.2), q(-.1, GR - 1.2)], L(i % 2 ? "#8c2a3a" : "#343e58", d * .8)); if (!lo) poly(g, [q(-.05, FL + 2.7), q(0, FL + 1.9), q(.05, FL + 2.7), q(0, GR - 1.5)], L("#d9a552", d * .8)); }
    g.strokeStyle = L("#e8bc68", .95); g.lineWidth = .9; g.beginPath(); ringPath(g, R, FL + .3, -1.62, 1.62, 28); g.stroke(); g.strokeStyle = L("#8a5a30", .8); g.lineWidth = .7; g.beginPath(); ringPath(g, R, GR - .4, -1.62, 1.62, 28); g.stroke();
    if (lo) return;
    // striped roof
    const top = [0, -AP]; const wedge = (f) => { const a = P(R, f - .1, -TT), b = P(R, f + .1, -TT), y = -AP * .58 + 3; g.moveTo(0, -AP); g.quadraticCurveTo(a[0] * .42, a[1] * .42 + y, a[0], a[1]); g.lineTo(b[0], b[1]); g.quadraticCurveTo(b[0] * .42, b[1] * .42 + y, 0, -AP); };
    for (let c = 0; c < 2; c++) { g.fillStyle = L(c ? "#e6d2ab" : "#8c2438", .4); g.beginPath(); for (let i = c; i < 32; i += 2) { const f = wr(th + i * PI / 16); if (Math.abs(f) >= 1.65) wedge(f); } g.fill(); }
    for (let i = 0; i < 32; i++) { const f = wr(th + i * PI / 16); if (Math.abs(f) >= 1.65) continue; g.fillStyle = L(i % 2 ? "#e6d2ab" : "#8c2438", .5 + .22 * cos(f) + m * .22 * k.ease((f + .3) / 1)); g.beginPath(); wedge(f); g.fill(); }
    g.fillStyle = L("#d9a552", .9); g.fillRect(-.5, -AP - 6, 1, 7); ell(g, 0, -AP - .5, 2, 1.4, L("#d9a552", .9)); poly(g, [[.4, -AP - 6], [7 + sin(th * 11) * .8, -AP - 4.6 + sin(th * 14) * .5], [.4, -AP - 3]], L("#a8283a", .9));
    // painted board with its scallops
    front.forEach((v) => { const f = v[0], h = PI / 16, d = .6 + .4 * cos(f), q = (a, e) => P(R, f + a * h, e), F = (a, y0, y1, c) => poly(g, [q(-a, y0), q(0, y0), q(a, y0), q(a, y1), q(0, y1), q(-a, y1)], c), e = v[1] % 2;
      F(1.03, -TT - 1, -TB - 1, L("#dcc294", d * .9)); F(.84, -TT + .6, -TB - 2.4, L(e ? "#34425f" : "#8c2438", d)); const c = q(0, -(TT + TB) / 2 - .9), wx = Math.max(.15, cos(f)) * 1.3; ell(g, c[0], c[1], 5.2 * wx, 2.1, L("#e0ad55", d)); ell(g, c[0], c[1], 4 * wx, 1.5, L(e ? "#a9b4c8" : "#f2dfb4", d));
      F(1.03, -TT - 1.6, -TT - .5, L("#e8bc68", d));
      for (let j = -1; j < 2; j++) { const a = q(j * .667 - .33, -TB - 1.2), b = q(j * .667 + .33, -TB - 1.2), z = q(j * .667, -TB + 3.4); g.fillStyle = L((j + v[1]) % 2 ? "#8c2438" : "#e6d2ab", d); g.beginPath(); g.moveTo(...a); g.quadraticCurveTo(a[0], z[1], z[0], z[1] - .7); g.quadraticCurveTo(b[0], z[1], ...b); g.fill(); }
      F(1.03, -TB - 1.6, -TB - .8, L("#e8bc68", d)); });
    // bulbs
    const lamps = []; for (let i = 0; i < 32; i++) { const f = wr(th + (i + .5) * PI / 16); if (Math.abs(f) < 1.66) lamps.push([P(R, f, -TT - 1), D / (D - R * cos(f)) * Math.min(1, (1.66 - Math.abs(f)) * 12), o.on(i, p), 0]); } for (let i = 0; i < 16; i++) { const f = wr(th + i * PI / 8); if (Math.abs(f) > 1.75) lamps.push([P(R - 2, f, -TB + 1.4), D / (D - R * cos(f)) * Math.min(1, (Math.abs(f) - 1.75) * 12), o.on(32 + i, p), 1]); }
    g.fillStyle = L("#8e8a94", .8); g.beginPath(); lamps.forEach((v) => { const q = v[0], s = v[1]; if (v[2] < 1) { g.moveTo(q[0] + .85 * s, q[1]); g.ellipse(q[0], q[1], .85 * s, .95 * s, 0, 0, 7); } }); g.fill();
    g.globalCompositeOperation = "lighter"; lamps.forEach((v) => { if (v[2] <= 0) return; const z = (v[3] ? 6 : 8.5) * v[1]; g.globalAlpha = v[2] * (v[3] ? .5 : .85); g.drawImage(o.spark, v[0][0] - z, v[0][1] - z, 2 * z, 2 * z); }); g.globalCompositeOperation = "source-over";
    lamps.forEach((v) => { if (v[2] <= 0) return; g.globalAlpha = v[2]; ell(g, v[0][0], v[0][1], .9 * v[1], v[1], "#fff2c8"); }); g.globalAlpha = 1;
  };

  // ---- the place
  const tree = (g, r, x, y, h, c, lw) => { g.strokeStyle = c; g.lineCap = "round"; const go = (x, y, a, l, w, n) => { const b = a + (r() - .5) * .3, x2 = x + cos(b) * l, y2 = y + sin(b) * l; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + cos(a) * l * .5, y + sin(a) * l * .5, x2, y2); g.stroke(); if (n) { const m = n > 3 ? 3 : 2; for (let i = 0; i < m; i++) go(x2, y2, b + (i - (m - 1) / 2) * (.6 + r() * .4) + (r() - .5) * .3, l * (.62 + r() * .2), w * .62, n - 1); } }; go(x, y, -PI / 2, h * .34, lw, 5); };
  const frame = (g, k, w, cx) => { const x = w - cx - 4; poly(g, [[x + 6, 74], [x - 6, 74], [x - 3.6, 40], [x - 3, 12], [x + 3, 12], [x + 4, 40]], "#080a17"); tree(g, k.rng(4), x, 14, 104, "#080a17", 6); g.save(); g.beginPath(); g.rect(-cx - 200, -200, 200 + cx - 84, 400); g.rect(-84, -200, w, 170); g.clip(); tree(g, k.rng(9), -cx - 3, 74, 175, "#080a17", 6); g.restore(); };
  const stall = (g, k, x, y, z, c, v) => { g.save(); g.translate(x, y); g.scale(z, z); const w = 27, R4 = (c, a, b, d, e) => { g.fillStyle = c; g.fillRect(a, b, d, e); };
    ell(g, 0, 0, w + 5, 2, "rgba(5,6,16,.6)"); R4("#1e2038", -w, -36, 2 * w, 36); R4("#272a48", -w + 3, -31, 2 * w - 6, 19); for (let i = 0; i < 9; i++) { R4("#181a30", -w + 3, -29.4 + i * 2.1, 2 * w - 6, .6); R4("#38406a", -w + 3, -30 + i * 2.1, 2 * w - 6, .4); }
    R4("#141628", -w + 3, -31, 2 * w - 6, 4); R4("#3c3550", -w - 1, -12.4, 2 * w + 2, 1.8); R4("#6c6c94", -w - 1, -12.6, 2 * w + 2, .5); for (let i = 0; i < 6; i++) R4(i % 2 ? "#34304a" : c[0], -w + i * 9, -10.6, 9, 10.6); for (let i = 1; i < 6; i++) R4("#171829", -w + i * 9 - .25, -10.6, .5, 10.6); R4("#8a7550", -1.2, -13.6, 2.4, 1.8);
    for (let i = 0; i < 8; i++) { const a = -w - 4 + i * 7.75, b = -w + 2 + i * 6.25; g.fillStyle = i % 2 ? c[1] : c[0]; g.beginPath(); g.moveTo(b, -41); g.lineTo(b + 6.25, -41); g.lineTo(a + 7.75, -31); g.quadraticCurveTo(a + 7.75, -27.6, a + 3.9, -27.4); g.quadraticCurveTo(a, -27.6, a, -31); g.fill(); g.fillStyle = "rgba(10,10,28,.35)"; g.fillRect(a, -31.4, 7.75, .7); }
    R4("#8088b4", -w + 2, -41.5, 50, .8); g.fillStyle = "rgba(24,30,62,.38)"; g.fillRect(-w - 4, -41, 2 * w + 8, 41); g.fillStyle = "rgba(150,170,225,.3)"; g.fillRect(w - 1.4, -36, 1.4, 36);
    if (v) { R4("#2a2640", w + 7, -9, 9, 9); R4("#4a4a70", w + 7, -9.4, 9, .8); R4("#191a2e", w + 7, -5, 9, .6); R4("#322c48", w + 9, -16, 8, 7); R4("#565880", w + 9, -16.4, 8, .8); ell(g, w + 12, .2, 8, 1, "rgba(5,6,16,.5)"); }
    g.restore(); };
  const lamp = (g, x, y, z, off) => { const I = "#10111f", E = "#4a5078"; g.save(); g.translate(x, y); g.scale(z, z); ell(g, 0, 0, 7, 1.5, "rgba(4,5,14,.7)"); poly(g, [[-3.4, 0], [-2.4, -3], [-1.6, -8], [-.9, -10], [-.8, -52], [.8, -52], [.9, -10], [1.6, -8], [2.4, -3], [3.4, 0]], I); g.fillStyle = E; g.fillRect(.3, -50, .5, 40); g.fillStyle = I; g.fillRect(-1.6, -30, 3.2, 1.4); g.fillRect(-1.8, -11, 3.6, 1.2); g.fillRect(-5, -47, 10, .9); poly(g, [[-2, -52], [2, -52], [3.6, -53], [-3.6, -53]], I); poly(g, [[-4.6, -62], [4.6, -62], [1.4, -66], [-1.4, -66]], I); ell(g, 0, -66.6, .8, 1.2, I); if (off) { poly(g, [[-3.5, -53], [3.5, -53], [4.2, -62], [-4.2, -62]], "#262c4c"); poly(g, [[-2.4, -53.6], [-.6, -53.6], [-.4, -61.4], [-2.9, -61.4]], "#39426a"); g.fillStyle = I; g.fillRect(-.3, -62, .6, 9); poly(g, [[-3.7, -53], [-3, -53], [-3.7, -62], [-4.5, -62]], I); poly(g, [[3.7, -53], [3, -53], [3.7, -62], [4.5, -62]], I); } g.fillStyle = E; g.fillRect(-4.6, -62, 9.2, .5); g.restore(); };
  const place = (W, H, u) => { const w = W / u, h = H / u; return { w, h, cx: Math.round(w < 500 ? w * .36 : w * .35), hy: h - EYE }; };
  const MOON = [205, -39], LMP = [131, 27, .97];
  const setup = (g, W, H, u, k) => {
    const q = Math.min(5, Math.max(1, Math.abs(g.getTransform().a) * u)), key = [W, H, u, q.toFixed(2)].join(); if (A && A.key === key) return A;
    const o = place(W, H, u), { w, h, cx, hy } = o, r = k.rng(77), G = (z, st) => make(z, z, 1, (g) => { const e = g.createRadialGradient(z / 2, z / 2, 0, z / 2, z / 2, z / 2); st.forEach((v) => e.addColorStop(v[0], k.col(v[1], v[2]))); g.fillStyle = e; g.fillRect(0, 0, z, z); }); o.key = key; o.q = q;
    o.rq = Math.max(1, q * .5); o.car = make(CW, CT + CB, o.rq, () => {}); o.cg = o.car.getContext("2d");
    o.H = COATS.map(() => { const c = make(44, 38, q * 1.46, () => {}); c.width = Math.ceil(44 * q * 1.46); return { c, g: c.getContext("2d"), key: "" }; });
    o.spark = G(64, [[0, "#ffe2a0", .95], [.14, "#ffc262", .55], [.4, "#ff9a3c", .16], [1, "#ff8a30", 0]]); o.warm = G(128, [[0, "#ffb45c", .8], [.35, "#e07a3c", .32], [1, "#a03c34", 0]]); o.cold = G(128, [[0, "#cfe0ff", .75], [.12, "#a9c4fa", .36], [.4, "#6f90d8", .13], [1, "#5070c0", 0]]);
    // bulbs die in a mixed order, evenly spread between p .08 and .84
    const ids = Array.from({ length: 48 }, (_, i) => i), when = []; for (let i = 47; i > 0; i--) { const j = Math.floor(r() * (i + 1)), a = ids[i]; ids[i] = ids[j]; ids[j] = a; } ids.forEach((v, i) => { when[v] = .08 + .76 * i / 47; }); o.on = (n, p) => 1 - k.ease((p - when[n]) / .014);
    // moonlight that comes through later
    o.night = make(w, h, Math.min(q, 2), (g) => { g.translate(cx, hy); const mx = MOON[0], my = MOON[1];
      const e = g.createLinearGradient(0, my - 20, 0, 42); e.addColorStop(0, "rgba(70,100,180,.12)"); e.addColorStop(.62, "rgba(120,150,215,.26)"); e.addColorStop(1, "rgba(120,150,215,0)"); g.fillStyle = e; g.fillRect(-cx, my - 80, w, 122 - my);
      g.drawImage(o.cold, mx - 120, my - 80, 240, 160);
      for (let i = 0; i < 170 + w * .5; i++) { const v = Math.pow(r(), 1.2), y = 19 + v * 42, sp = i < 170 ? 16 + v * 46 : w, x = i < 170 ? mx + (r() + r() - 1) * sp : -cx + r() * w; g.fillStyle = k.col("#b8cdf8", (i < 170 ? .5 : .16) * (.4 + .6 * r())); g.fillRect(x, y, 3 + r() * (4 + 12 * v), .5 + v * .6); } g.globalCompositeOperation = "destination-out"; frame(g, k, w, cx); });
    o.cloud = make(200, 24, 2, (g) => { for (let i = 0; i < 42; i++) { const f = r(), x = 100 + (f - .5) * 150; g.save(); g.translate(x, 12 + (r() - .5) * 7 * (1 - Math.abs(f - .5))); g.scale(1, .16); k.glow(g, 0, 0, 14 + r() * 28 * (1 - Math.abs(f - .5) * 1.4), "#5f74ac", .2, false); g.restore(); } });
    return A = o; };

  SC["game-of-love"] = { cd: "daft-punk-random-access-memories", song: /^the game of love/i,
    back(g, W, H, u, k) {
      const { w, h, cx, hy } = place(W, H, u), r = k.rng(12); g.save(); g.scale(u, u);
      k.sky(g, w, h, [[0, "#0a0c1c"], [(hy - 46) / h, "#121831"], [(hy - 14) / h, "#232c52"], [(hy + 10) / h, "#3a4168"], [1, "#3a4168"]]);
      g.translate(cx, hy); g.fillStyle = "#cdd6f2"; for (let i = 0; i < w / 9; i++) { g.globalAlpha = .15 + r() * .5; const z = r() < .12 ? 1 : .6; g.fillRect(-cx + r() * w, -58 + r() * 44, z, z); } g.globalAlpha = 1;
      ell(g, MOON[0], MOON[1], 8.2, 8.2, "#c3cfec"); [[-2.4, -1.6, 2.1], [2.4, 1.6, 1.5], [1.6, -4, 1.1], [-2, 3.8, 1.3], [4.8, -1.4, .8]].forEach((q) => ell(g, MOON[0] + q[0], MOON[1] + q[1], q[2], q[2] * .85, "rgba(140,155,200,.5)"));
      // far woods, hill, and the big wheel standing still
      for (let j = 0; j < 2; j++) { g.fillStyle = ["#2c3560", "#222a4e"][j]; g.beginPath(); g.moveTo(-cx, 14); for (let x = -cx; x <= w - cx + 3; x += 2) g.lineTo(x, (j ? 1 : -5) - 3.4 * sin(x * .021 + j * 2) - 2 * sin(x * .05 + j) - r() * 2.2); g.lineTo(w - cx, 14); g.fill(); }
      const wheel = (x, y, q) => { g.strokeStyle = "#1d2446"; g.lineWidth = .9; g.beginPath(); g.arc(x, y, q, 0, 7); g.moveTo(x + q * .88, y); g.arc(x, y, q * .88, 0, 7); g.stroke(); g.lineWidth = .4; g.beginPath(); for (let i = 0; i < 16; i++) { const a = i * PI / 8 + .1, b = a + PI / 8; g.moveTo(x, y); g.lineTo(x + cos(a) * q, y + sin(a) * q); g.moveTo(x + cos(a) * q * .88, y + sin(a) * q * .88); g.lineTo(x + cos(b) * q, y + sin(b) * q); } g.stroke(); for (let i = 0; i < 16; i++) { const a = i * PI / 8 + .1, X = x + cos(a) * q, Y = y + sin(a) * q; g.fillStyle = i % 2 ? "#3a2440" : "#2b3460"; g.fillRect(X - 1.8, Y + .6, 3.6, 2.6); g.fillStyle = "#171c38"; g.fillRect(X - 2.1, Y - .4, 4.2, 1); } poly(g, [[x - 1, y], [x + 1, y], [x + 13, 13], [x + 10.6, 13], [x, y + 3], [x - 10.6, 13], [x - 13, 13]], "#1a203f"); ell(g, x, y, 2.4, 2.4, "#1a203f"); };
      if (w > 500) wheel(330, -22, 29); 
      for (let x = -cx + 12; x < w - cx; x += 34 + r() * 22) if (Math.abs(x - MOON[0]) > 26 && Math.abs(x - 330) > 30) tree(g, r, x, 12, 40 + r() * 16, "#1b2142", 2.1);
      // wet ground
      const e = g.createLinearGradient(0, 9, 0, EYE); e.addColorStop(0, "#2d3459"); e.addColorStop(.35, "#1d2342"); e.addColorStop(1, "#0f1226"); g.fillStyle = e; g.fillRect(-cx, 9.5, w, EYE);
      for (let i = 0; i < w * 1.1; i++) { const v = Math.pow(r(), 1.3), y = 11 + v * 50; g.fillStyle = r() < .45 ? "rgba(120,140,195," + (.08 + r() * .14).toFixed(3) + ")" : "rgba(7,8,22," + (.15 + r() * .25).toFixed(3) + ")"; g.fillRect(-cx + r() * w, y, 2 + r() * (4 + v * 14), .4 + v * .7); }
      // shuttered stalls and their dull mirror in the wet
      const RED = ["#5b2438", "#8f8790"], BLU = ["#2c3a68", "#8c88a0"], GLD = ["#6b5638", "#8f8790"], st = []; for (let x = 222, i = 0; x < w - cx + 40; x += [66, 74, 84][i % 3], i++) st.push([x, [RED, BLU, GLD][i % 3], i % 2]); for (let x = -118, i = 0; x > -cx - 40; x -= [70, 82][i % 2], i++) st.push([x, [BLU, RED, GLD][i % 3], i % 2]);
      st.forEach((s) => { g.save(); g.globalAlpha = .2; g.translate(0, 31); g.scale(1, -.6); stall(g, k, s[0], 0, .74, s[1], 0); g.restore(); stall(g, k, s[0], 16, .74, s[1], s[2]); });
      // lamps: one still burns, the others are dead
      for (let x = LMP[0] + 170; x < w - cx; x += 170) lamp(g, x, 27, LMP[2], 1); for (let x = LMP[0] - 290; x > -cx; x -= 170) lamp(g, x, 27, LMP[2], 1); lamp(g, LMP[0], LMP[1], LMP[2]);
      // an empty bench under it
      const bench = (x, y) => { g.save(); g.translate(x, y); ell(g, 0, 0, 19, 1.8, "rgba(4,5,14,.6)"); for (const s of [-14, 14]) { g.fillStyle = "#0e0f1c"; g.fillRect(s - .8, -7, 1.6, 7); g.fillRect(s - .7, -16, 1.4, 10); g.fillRect(s - 1, -11.4, 3.6, 1); } for (let i = 0; i < 3; i++) { g.fillStyle = "#4a3444"; g.fillRect(-17, -16.4 + i * 2.9, 34, 2); g.fillStyle = "#b07c50"; g.fillRect(-17, -16.6 + i * 2.9, 34, .5); } g.fillStyle = "#59404a"; g.fillRect(-17.6, -7.8, 35.2, 1.9); g.fillStyle = "#d09a5e"; g.fillRect(-17.6, -8, 35.2, .55); g.restore(); };
      bench(LMP[0] + 32, 32); if (w > 500) bench(LMP[0] + 202, 32);
      // ground shade below the platform
      for (let i = 0; i < 4; i++) { g.fillStyle = "rgba(5,5,16,.3)"; g.beginPath(); ringPath(g, R + 5 - i * 2, GR + .6, 0, 2 * PI, 40); g.fill(); }
      // fallen leaves
      for (let i = 0; i < w / 3.2; i++) { const v = r(), y = 16 + v * 44, x = -cx + r() * w, z = .5 + v * 1.1; if (Math.abs(x) < 112 && y < 38) continue; g.save(); g.translate(x, y); g.rotate((r() - .5) * .9); ell(g, .4, .5 * z, 1.7 * z, .7 * z, "rgba(5,6,16,.45)"); ell(g, 0, 0, 1.6 * z, .65 * z, ["#6b3a3a", "#8a6638", "#54283a", "#a07a44"][i % 4]); g.restore(); }
      // near edge: dark trunk and twigs
      frame(g, k, w, cx);
      g.restore(); },
    move(g, W, H, u, k, t, p) {
      p = k.cl(p, 0, 1); const p0 = p, o = setup(g, W, H, u, k), { w, cx, hy, q } = o; let c = 0; const pq = Math.round(p * 1500) / 1500; for (let i = 0; i < 48; i++) c += o.on(i, pq); const warm = Math.pow(c / 48, .8), moon = k.ease((pq - .25) / .65), th = angle(t, p0), J = (s, x, y, a, b, al) => { if (al <= 0) return; g.globalAlpha = Math.min(1, al); g.drawImage(s, x - a, y - b, 2 * a, 2 * b); };
      g.scale(u, u); g.translate(cx, hy);
      if (moon > 0) { g.globalCompositeOperation = "lighter"; g.globalAlpha = moon; g.drawImage(o.night, -cx, -hy, o.w, o.h); g.globalCompositeOperation = "source-over"; }
      const span = w + 220; for (let i = 0; i < 2 + w / 260; i++) { const x = ((i * 233 + 150 + t * (1.5 + i % 3 * .5)) % span) - 110 - cx; J(o.cloud, x, -36 + (i * 37 % 19) - 6, 105, 10 + i % 3 * 3, (i % 2 ? .75 : .55) * (1 - moon * .35)); }
      // warm air round the carousel
      g.globalCompositeOperation = "lighter"; J(o.warm, 0, -8, 190, 74, warm * .5); J(o.warm, 0, 38, 175, 24, warm * .75); g.globalCompositeOperation = "source-over";
      const mo = moon * .72 + .1, z = o.cg, rq = o.rq; z.setTransform(1, 0, 0, 1, 0, 0); z.clearRect(0, 0, o.car.width, o.car.height); z.setTransform(rq, 0, 0, rq, rq * CW / 2, rq * CT); turn(z, o, k, th, pq, warm, mo, true);
      // mirror in the wet ground, in slowly shivering strips
      const y0 = GR * D / (D - R), sh = 3.2, n = 9; for (let i = 0; i < n; i++) { const sy = CT + y0 - (i + 1) * sh * 2.1 - 1; g.globalAlpha = .5 * (1 - i / n * .75); g.drawImage(o.car, 0, sy * rq, o.car.width, sh * 2.1 * rq, -CW / 2 + sin(t * .9 + i * 1.3) * (.3 + i * .16), y0 + (i + 1) * sh, CW, -sh - .15); }
      g.globalAlpha = 1; turn(g, o, k, th, pq, warm, mo, false);
      // long light trails under the bulbs
      g.globalCompositeOperation = "lighter"; for (let i = 0; i < 11; i++) { const x = (i - 5) * 17, a = k.cl(c / 48 * 12 - (i * 7 % 11), 0, 1); J(o.warm, x + sin(t * .7 + i) * .8, 47, 4.5, 13, a * .42); }
      // the lamp that stays on
      const f = .92 + .05 * sin(t * 2.1) + .03 * sin(t * 5.3), lx = LMP[0], ly = LMP[1] - 57.5 * LMP[2]; J(o.warm, lx, ly, 46, 40, .62 * f); J(o.warm, lx + 6, LMP[1] + 3, 58, 9, .72 * f); J(o.warm, lx, LMP[1] + 17, 5, 17, .6 * f); g.globalCompositeOperation = "source-over";
      g.globalAlpha = 1; poly(g, [[lx - 3.6, ly + 4], [lx + 3.6, ly + 4], [lx + 4.3, ly - 4], [lx - 4.3, ly - 4]], "#ffdf9a"); ell(g, lx, ly + .6, 1.8, 2.8, "#fffbe6"); g.fillStyle = "#14152a"; g.fillRect(lx - .3, ly - 4, .6, 8);
      // leaves on the air
      const m = Math.round(9 + w / 60), L = ["#c98f45", "#a03a40", "#d8b06a", "#7d3140"]; for (let i = 0; i < m; i++) { const v = i * .618 % 1, x = ((i * 97.3 + t * (6 + v * 7)) % (w + 30)) - 15 - cx + sin(t * .8 + i) * 6, fy = (t * (.035 + v * .03) + i * .377) % 1, y = -58 + fy * 106 + sin(t * 1.1 + i * 2) * 3, a = Math.min(1, (1 - fy) * 7, fy * 7), s = .8 + v * .7, b = t * (1 + v) + i; g.globalAlpha = Math.max(0, a) * .9; g.fillStyle = L[i % 4]; g.beginPath(); g.ellipse(x, y, 2 * s, (.35 + .7 * Math.abs(sin(b))) * s, sin(b * .7) * .9, 0, 7); g.fill(); } g.globalAlpha = 1; } };
}
