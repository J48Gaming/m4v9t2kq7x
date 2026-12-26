// Original drawing; no cover art, logos, characters or lyrics.
{
  // lengths in units of u, in a 182 high picture whose bottom sits on the bottom of the strip
  let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.round(w * q); c.height = Math.round(h * q); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const GY = 144, HZ = 100, BPM = 117, HANDX = 9;
  const PAL = [
    { sky: [[0, "#2f7f86"], [.2, "#5fa39a"], [.38, "#d9c48c"], [.5, "#ffc674"], [.58, "#ffad58"]], cl: ["#ffe6b4", "#f2a46c"], sun: "#fff0c0", halo: "#ffc45c", far: "#e59a5e", far2: "#c27a58", mid: "#7d6a55", near: "#2f5a4c", rim: "#ffcf7a", wall: "#a8684c", win: "#ffd98c", court: ["#3f9a72", "#2c7f64"], key: "#d9643c", apron: ["#c9784a", "#a4553f"], line: "#fff0cc", post: "#4a4a48", edge: "#173a35", lamp: 0 },
    { sky: [[0, "#6a2a78"], [.2, "#b23a7e"], [.38, "#f2625c"], [.5, "#ff8f48"], [.58, "#ffb455"]], cl: ["#ffc07c", "#c93f7c"], sun: "#ffe0a0", halo: "#ff8a3c", far: "#d9605a", far2: "#a83f68", mid: "#66305c", near: "#2a3850", rim: "#ff9c58", wall: "#7a345c", win: "#ffc46c", court: ["#2f8470", "#1f6060"], key: "#c93a62", apron: ["#a84a58", "#7c3056"], line: "#ffdcb0", post: "#3a2848", edge: "#1a2238", lamp: .25 },
    { sky: [[0, "#1a1440"], [.2, "#3f1c62"], [.38, "#8f2a78"], [.5, "#e04a5c"], [.58, "#ff8a48"]], cl: ["#f0587a", "#5c2470"], sun: "#ffb070", halo: "#ff5a48", far: "#8c3468", far2: "#5c2660", mid: "#38204e", near: "#181c3a", rim: "#e8587a", wall: "#3f2252", win: "#ffc878", court: ["#1f5c62", "#143f50"], key: "#8c2a68", apron: ["#5c2a58", "#3c1d4a"], line: "#f0b8b0", post: "#1f1838", edge: "#0d1026", lamp: 1 }];
  const BANDS = ["#ffe0a0", "#ff9a3e", "#ff5f4c", "#d92c86", "#7a2fa0", "#23a596"];
  const place = (w) => { const px = w < 520 ? 112 : Math.round(w * .4); return { px, hx: px + 146, bx: px + 178, sx: px - 62 }; };
  const persp = (w, L) => (X, Z) => { const s = 1 / (1 + Z), v = L.px + 80; return [v + (X - v) * s, HZ + 44 * s, s]; };

  const tree = (g, k, x, y, R, c, r) => { // trunk and puffs, lit from the left
    g.fillStyle = c.edge; g.beginPath(); g.moveTo(x - R * .07, y - R); g.lineTo(x + R * .07, y - R); g.lineTo(x + R * .12, y); g.lineTo(x - R * .12, y); g.fill();
    const B = []; for (let i = 0; i < 17; i++) { const a = r() * 6.3, d = Math.sqrt(r()) * R * .62; B.push([x + Math.cos(a) * d, y - R * 1.35 + Math.sin(a) * d * .85, R * (.24 + r() * .2)]); }
    [[0, 0, c.near, 1], [-.03, -.03, k.mix(c.near, c.rim, .28), .8], [.05, .05, c.near, 1]].forEach((v) => B.forEach((b) => { g.fillStyle = v[2]; g.globalAlpha = v[3]; g.beginPath(); g.arc(b[0] + v[0] * R, b[1] + v[1] * R, b[2] * (v[0] ? .9 : 1), 0, 7); g.fill(); })); g.globalAlpha = 1;
    for (let i = 0; i < R * 2.2; i++) { const b = B[i % 17], a = 2.4 + r() * 2.4, q = b[2] * (.5 + r() * .5); g.fillStyle = k.mix(c.near, c.rim, .35 + r() * .5, .75); g.beginPath(); g.ellipse(b[0] + Math.cos(a) * q, b[1] + Math.sin(a) * q, 1.1, .7, r() * 3, 0, 7); g.fill(); }
  };
  const skyArt = (g, k, w, c, n) => {
    k.sky(g, w, 182, c.sky);
    const r = k.rng(77);
    if (n === 2) for (let i = 0; i < w / 7; i++) { const y = r() * 62; g.fillStyle = k.col("#ffe6e0", (1 - y / 66) * (.25 + r() * .6)); const q = .5 + r() * .7; g.fillRect(r() * w, y, q, q); }
    for (let i = 0; i < w / 21; i++) { // long flat streaks
      const y = 32 + r() * 52, x = r() * w, L = 26 + r() * 74, th = 1 + r() * 2.6, a = .22 + r() * .4;
      for (let j = 0; j < 3; j++) { const xx = x + (r() - .5) * L * .8, l = L * (.4 + r() * .5), yy = y + j * th * .7; const q = g.createLinearGradient(0, yy - th, 0, yy + th); q.addColorStop(0, k.col(c.cl[1], a)); q.addColorStop(1, k.col(c.cl[0], a)); g.fillStyle = q; g.beginPath(); g.moveTo(xx - l, yy); g.quadraticCurveTo(xx - l * .2, yy - th * 1.8, xx + l, yy); g.quadraticCurveTo(xx + l * .1, yy + th * .9, xx - l, yy); g.fill(); } }
  };
  const landArt = (g, k, w, c, L) => {
    const P = persp(w, L), r = k.rng(12);
    // far hills
    [[c.far, 88, 6, .017, 1], [c.far2, 95, 4, .031, 4]].forEach((v) => { g.fillStyle = v[0]; g.beginPath(); g.moveTo(0, 130); for (let x = 0; x <= w + 4; x += 4) g.lineTo(x, v[1] + Math.sin(x * v[3] + v[4]) * v[2] + Math.sin(x * v[3] * 2.3 + v[4]) * v[2] * .4 + (Math.abs(x - L.sx) < 60 ? 5 * Math.pow(Math.cos((x - L.sx) / 60 * 1.57), 2) : 0)); g.lineTo(w, 130); g.fill(); });
    // houses, kept low around the sun
    for (let x = -8; x < w; ) { const b = 13 + r() * 15, near = Math.abs(x + b / 2 - L.sx) < 34, h = near ? 6 + r() * 4 : 12 + r() * 15, y = 122 - h, flat = r() < .5; g.fillStyle = k.mix(c.wall, c.far2, r() * .45); g.fillRect(x, y, b, h); g.fillStyle = k.mix(c.wall, c.rim, .5); g.fillRect(x, y, 1.1, h); g.fillStyle = c.mid;
      if (flat) { g.fillRect(x - .8, y - 1.2, b + 1.6, 1.8); if (r() < .6) g.fillRect(x + b * .6, y - 5, 2.4, 4); if (r() < .4) { g.fillRect(x + b * .3, y - 9, .6, 8); g.fillRect(x + b * .3 - 2, y - 8, 4.6, .5); } } else { g.beginPath(); g.moveTo(x - 1.6, y + .4); g.lineTo(x + b / 2, y - b * .3); g.lineTo(x + b + 1.6, y + .4); g.fill(); g.strokeStyle = k.mix(c.wall, c.rim, .75); g.lineWidth = .8; g.beginPath(); g.moveTo(x - 1.6, y + .2); g.lineTo(x + b / 2, y - b * .3); g.stroke(); }
      for (let i = 3; i < b - 3; i += 4.4) for (let j = 3; j < h - 3; j += 5) { g.fillStyle = r() < .2 + c.lamp * .4 ? k.col(c.win, .95) : k.col(c.mid, .8); g.fillRect(x + i, y + j, 1.8, 2.5); }
      x += b + (r() < .4 ? 5 : 0); }
    // water tower
    { const x = L.px + 72, y = 118; g.strokeStyle = c.mid; g.lineWidth = 1; g.beginPath(); for (const s of [-1, -.3, .3, 1]) { g.moveTo(x + s * 6, y); g.lineTo(x + s * 4.6, 76); } g.moveTo(x - 5.6, 103); g.lineTo(x + 5, 90); g.moveTo(x + 5.6, 103); g.lineTo(x - 5, 90); g.stroke(); g.fillStyle = c.mid; g.beginPath(); g.moveTo(x - 8, 62); g.lineTo(x, 55); g.lineTo(x + 8, 62); g.lineTo(x + 7.4, 76); g.quadraticCurveTo(x, 79.5, x - 7.4, 76); g.fill(); g.fillStyle = k.mix(c.mid, c.rim, .75); g.beginPath(); g.moveTo(x - 8, 62); g.lineTo(x, 55); g.lineTo(x - 4.6, 62); g.lineTo(x - 4.8, 77.4); g.lineTo(x - 7.4, 76); g.fill(); }
    // trees behind the fence
    const T = [[L.px - 100, 17], [L.px - 122, 21], [L.px + 34, 13], [L.px + 112, 15], [L.px + 206, 19], [L.px + 232, 24], [L.px + 262, 21]]; for (let x = L.px - 165; x > -20; x -= 34 + r() * 30) T.push([x, 14 + r() * 11]); for (let x = L.px + 300; x < w + 20; x += 32 + r() * 34) T.push([x, 14 + r() * 13]);
    T.forEach((v) => tree(g, k, v[0], 124, v[1], c, r));
    g.fillStyle = c.near; g.beginPath(); g.moveTo(0, 126); for (let x = 0; x <= w + 5; x += 5) g.lineTo(x, 117 - r() * 3.4); g.lineTo(w, 126); g.fill();
    // ground
    let q = g.createLinearGradient(0, 122, 0, 182); q.addColorStop(0, c.apron[0]); q.addColorStop(1, c.apron[1]); g.fillStyle = q; g.fillRect(0, 122, w, 60);
    const base = L.hx + 26, mid = base - 300, end = base - 600, FZ = .62, NZ = -.62;
    const poly = (a) => { g.beginPath(); a.forEach((v, i) => { const m = P(v[0], v[1]); i ? g.lineTo(m[0], m[1]) : g.moveTo(m[0], m[1]); }); };
    q = g.createLinearGradient(0, 126, 0, 182); q.addColorStop(0, c.court[0]); q.addColorStop(1, c.court[1]); g.fillStyle = q; poly([[end, FZ], [base, FZ], [base, NZ], [end, NZ]]); g.fill();
    const KZ = .19, FT = base - 124; g.fillStyle = c.key; g.globalAlpha = .9; poly([[FT, KZ], [base, KZ], [base, -KZ], [FT, -KZ]]); g.fill();
    { const a = []; for (let i = 0; i < 40; i++) a.push([mid + Math.cos(i / 40 * 6.283) * 40, Math.sin(i / 40 * 6.283) * .19]); poly(a); g.fill(); } g.globalAlpha = 1;
    const line = (a) => { g.fillStyle = k.col(c.line, .85); for (let i = 1; i < a.length; i++) { const m = P(...a[i - 1]), n = P(...a[i]), dx = n[0] - m[0], dy = n[1] - m[1], d = Math.hypot(dx, dy) || 1, f = (s) => { const ax = Math.abs(dx) / d; return s * (.55 * ax + 1.1 * (1 - ax)); }, a1 = f(m[2]), a2 = f(n[2]), nx = -dy / d, ny = dx / d; g.beginPath(); g.moveTo(m[0] + nx * a1, m[1] + ny * a1); g.lineTo(n[0] + nx * a2, n[1] + ny * a2); g.lineTo(n[0] - nx * a2, n[1] - ny * a2); g.lineTo(m[0] - nx * a1, m[1] - ny * a1); g.fill(); } };
    const arc = (x, rx, rz, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const e = a + (b - a) * i / n; return [x + Math.cos(e) * rx, Math.sin(e) * rz]; });
    line([[end, FZ], [base, FZ]]); line([[base, FZ], [base, 0], [base, -.56]]); line([[mid, FZ], [mid, 0], [mid, -.56]]); line([[base, KZ], [FT, KZ], [FT, 0], [FT, -KZ], [base, -KZ]]);
    line(arc(FT, 40, .15, 1.571, 4.712, 24)); line(arc(mid, 40, .19, 0, 6.283, 40)); line([[base, .5], [L.hx, .5]].concat(arc(L.hx, 160, .5, 1.571, 4.712, 40)));
    // worn asphalt grain, cracks, sun sheen
    for (let i = 0; i < w * 2.2; i++) { const y = 125 + Math.pow(r(), .7) * 57, s = (y - 100) / 44; g.fillStyle = r() < .5 ? k.col(c.rim, .1 + r() * .14) : k.col(c.edge, .08 + r() * .14); g.fillRect(r() * w, y, (1 + r() * 3.4) * s, .55 * s); }
    g.save(); g.beginPath(); g.rect(0, 123, w, 60); g.clip(); g.translate(L.sx - 6, 124); g.scale(3.4, .8); k.glow(g, 0, 0, 58, c.halo, .5); g.restore();
    // fence
    const fy = 124, ft = 86; g.save(); g.beginPath(); g.rect(0, ft, w, fy - ft); g.clip(); g.strokeStyle = k.col(c.post, .3); g.lineWidth = .4; g.beginPath(); for (let x = -40; x < w + 40; x += 3.6) { g.moveTo(x, ft); g.lineTo(x + 38, fy); g.moveTo(x + 38, ft); g.lineTo(x, fy); } g.stroke(); g.restore();
    g.fillStyle = c.post; g.fillRect(0, ft - .6, w, 1.3); g.fillRect(0, fy - 1, w, 1.2); g.fillRect(0, 104.6, w, .7);
    for (let x = (L.px + 18) % 44 - 44; x < w; x += 44) { g.fillStyle = c.post; g.fillRect(x, ft - 2.5, 1.8, fy - ft + 3); g.fillStyle = k.col(c.rim, .9); g.fillRect(x, ft - 2.5, .6, fy - ft + 3); g.fillStyle = k.col(c.edge, .32); g.beginPath(); g.moveTo(x, fy); g.lineTo(x + 2, fy); g.lineTo(x + 17, fy + 7); g.lineTo(x + 13, fy + 7); g.fill(); }
    // lamp posts
    lampX(w, L).forEach((x) => { g.fillStyle = c.post; g.fillRect(x - .9, 42, 1.9, 83); g.fillRect(x - 11, 41, 13, 1.4); g.beginPath(); g.moveTo(x - 14, 44.4); g.lineTo(x - 12.4, 41); g.lineTo(x - 5, 41); g.lineTo(x - 3.6, 44.4); g.fill(); g.fillStyle = k.col(c.rim, .85); g.fillRect(x - .9, 44, .6, 80); g.fillStyle = k.mix(c.post, "#fff2cc", .25 + c.lamp * .75); g.fillRect(x - 13, 44.2, 8.6, 1.2); if (c.lamp > .1) { k.glow(g, x - 9, 45, 30, "#ffd9a0", c.lamp * .6); const e = g.createLinearGradient(0, 45, 0, 126); e.addColorStop(0, k.col("#ffd9a0", c.lamp * .06)); e.addColorStop(1, k.col("#ffd9a0", 0)); g.fillStyle = e; for (let i = 0; i < 6; i++) { const o = i * 5, n = i * .5; g.beginPath(); g.moveTo(x - 13.5 + n, 45); g.lineTo(x - 4.5 - n, 45); g.lineTo(x + 24 - o, 126); g.lineTo(x - 42 + o, 126); g.fill(); } } });
  };
  const lampX = (w, L) => { const a = []; for (let x = L.px + 232; x < w; x += 250) a.push(x); for (let x = L.px - 160; x > 20; x -= 250) a.push(x); return a; };

  // things that stand in the light. sh: flat shadow version in one colour
  const bench = (g, d, h, bag) => { g.fillStyle = d; [-19, 15].forEach((x) => { g.fillRect(x, -9, 1.8, 9); g.fillRect(x + 3.4, -9, 1.4, 8); g.fillRect(x + .2, -19, 1.4, 11); }); g.fillRect(-23, -10, 46, 2.4); g.fillRect(-23, -19.6, 46, 2.8); g.fillRect(-23, -15.4, 46, 2.6);
    if (h) { g.fillStyle = h; g.fillRect(-23, -10.2, 46, .7); g.fillRect(-23, -19.8, 46, .7); g.fillRect(-23, -15.6, 46, .6); }
    if (!bag) return; g.fillStyle = h ? "#a82c62" : d; g.beginPath(); g.moveTo(3, -10); g.quadraticCurveTo(2, -21, 8.6, -21.4); g.quadraticCurveTo(15, -21, 14, -10); g.fill(); if (h) { g.fillStyle = "#6e1d50"; g.fillRect(5.6, -15.4, 7, 4.2); g.fillStyle = h; g.beginPath(); g.moveTo(3, -10); g.quadraticCurveTo(2, -21, 8.6, -21.4); g.quadraticCurveTo(4, -19, 4.2, -10); g.fill(); g.fillStyle = "#2aa594"; g.fillRect(-9, -15.4, 2.8, 5.4); g.fillStyle = h; g.fillRect(-8.4, -16.6, 1.6, 1.2); } };
  const bike = (g, d, h) => { const wh = (x) => { g.beginPath(); g.arc(x, -8, 7.6, 0, 7); g.stroke(); }; g.strokeStyle = d; g.lineWidth = 1.4; wh(-12); wh(12); if (h) { g.strokeStyle = h; g.lineWidth = .7; [-12, 12].forEach((x) => { g.beginPath(); g.arc(x, -8, 7.9, 2.5, 4.7); g.stroke(); }); g.globalAlpha = .35; g.lineWidth = .3; [-12, 12].forEach((x) => { for (let i = 0; i < 6; i++) { const a = i * .524; g.beginPath(); g.moveTo(x - Math.cos(a) * 7, -8 - Math.sin(a) * 7); g.lineTo(x + Math.cos(a) * 7, -8 + Math.sin(a) * 7); g.stroke(); } }); g.globalAlpha = 1; }
    g.strokeStyle = h ? "#1f8f86" : d; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-12, -8); g.lineTo(-1, -8); g.lineTo(8.6, -18); g.lineTo(-5, -18); g.lineTo(-12, -8); g.moveTo(-1, -8); g.lineTo(-6, -21); g.moveTo(12, -8); g.lineTo(8, -21.4); g.stroke(); g.strokeStyle = d; g.lineWidth = 1.3; g.beginPath(); g.moveTo(8, -21.4); g.lineTo(4.6, -23); g.moveTo(8, -21.4); g.lineTo(11, -23); g.moveTo(-9, -21.4); g.lineTo(-3, -21.4); g.moveTo(-3, -7); g.lineTo(-6, 0); g.stroke(); };
  const hoop = (g, c, k) => { // origin: foot of the pole; the ring is 32 to the left, 66 up
    const d = c.post; g.fillStyle = d; g.fillRect(-1.8, -62, 3.8, 62); if (k) { g.fillStyle = "#c93a62"; g.fillRect(-2.8, -20, 5.8, 20); g.fillStyle = "#ffb46c"; g.fillRect(-2.8, -20, 1, 20); g.fillRect(-1.8, -62, .9, 42); }
    g.strokeStyle = d; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -61); g.quadraticCurveTo(-3, -74, -22, -74); g.moveTo(0, -52); g.lineTo(-22, -68); g.stroke();
    g.fillStyle = k ? "#f4e2cc" : d; g.beginPath(); g.moveTo(-24.6, -89); g.lineTo(-19, -92); g.lineTo(-19, -61); g.lineTo(-24.6, -63); g.fill(); if (k) { g.fillStyle = "#ffb46c"; g.fillRect(-25.4, -89, 1.2, 26.2); g.strokeStyle = "#d8443e"; g.lineWidth = .8; g.beginPath(); g.moveTo(-23.4, -78); g.lineTo(-20.6, -79.2); g.lineTo(-20.6, -68.4); g.lineTo(-23.4, -68.6); g.closePath(); g.stroke(); } };
  const net = (g, sw, wob, front) => { const x = -32, y = -66; g.strokeStyle = "#ffe9cf"; g.lineWidth = .55; g.globalAlpha = front ? .95 : .4; g.beginPath(); const e = front ? 1 : -1, bw = 4 + sw * 2.4, dp = 12 + sw * 3; for (let i = 0; i <= 5; i++) { const a = i / 5 * Math.PI, c1 = Math.cos(a), s1 = Math.sin(a) * e; for (const d of [-1, 1]) { const a2 = a + d * .5, xb = x + Math.cos(a2) * bw + wob, yb = y + dp + Math.sin(a2) * e; g.moveTo(x + c1 * 7, y + s1 * 1.9); g.quadraticCurveTo(x + (c1 * 7 + Math.cos(a2) * bw) / 2 * (.86 + sw * .3), y + dp * .5, xb, yb); } } g.stroke(); g.globalAlpha = 1;
    g.strokeStyle = front ? "#ff6a3c" : "#a83238"; g.lineWidth = 1.5; g.beginPath(); g.ellipse(x, y, 7.2, 2, 0, front ? 0 : Math.PI, front ? Math.PI : 6.284); g.stroke(); if (front) { g.beginPath(); g.moveTo(x + 7, y); g.lineTo(x + 9, y); g.stroke(); } };

  const ik = (ax, ay, bx, by, l, s) => { const dx = bx - ax, dy = by - ay, d = Math.min(Math.hypot(dx, dy), l * 1.98) || .01, h = Math.sqrt(Math.max(0, l * l - d * d / 4)), n = Math.hypot(dx, dy) || .01; return [ax + dx / n * d / 2 - dy / n * h * s, ay + dy / n * d / 2 + dx / n * h * s]; };
  const limb = (g, c, w, a) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); a.forEach((v, i) => i ? g.lineTo(v[0], v[1]) : g.moveTo(v[0], v[1])); g.stroke(); };
  // player facing right; o: {c crouch, j jump, hx hy ball hand, ox oy other hand, l lean}
  const man = (g, o, flat, rim) => { g.lineCap = g.lineJoin = "round"; const hip = [-o.c * 2.4, -21.5 + o.c * 5 - o.j], sh = [hip[0] + o.l + o.c * 2.6, hip[1] - 14], f1 = [-4, -1 - o.j], f2 = [4, -1 - o.j * .92], K = (c) => flat || c, off = rim ? -.75 : 0; g.save(); g.translate(off, rim ? -.25 : 0); const R = rim || null, C = (c) => R || K(c), hs = [sh[0] + .6, sh[1] + 1.4], as = [sh[0] - .6, sh[1] + 1.4];
    const eA = ik(as[0], as[1], o.ox, o.oy, 7.8, -1); limb(g, C("#4a2136"), 2.6, [as, eA, [o.ox, o.oy]]);
    const legs = (f, h, c1, c2) => { const kn = ik(h[0], h[1], f[0], f[1], 10.6, -1); limb(g, C(c1), 3.1, [h, kn, f]); limb(g, C(c2), 4.6, [h, [h[0] + (kn[0] - h[0]) * .82, h[1] + (kn[1] - h[1]) * .82]]); g.fillStyle = C("#f6e4cc"); g.beginPath(); g.ellipse(f[0] + 1.3, f[1] + .1, 3, 1.25, o.j > 1 ? .5 : 0, 0, 7); g.fill(); };
    legs(f1, [hip[0] - .6, hip[1]], "#4a2136", "#7a1f56"); legs(f2, [hip[0] + .8, hip[1]], "#5c2a3c", "#96286a");
    g.fillStyle = C("#ef7a34"); g.beginPath(); g.moveTo(sh[0] - 3.6, sh[1] + .4); g.quadraticCurveTo(sh[0], sh[1] - 1.4, sh[0] + 3.4, sh[1] + .4); g.lineTo(hip[0] + 3.4, hip[1] + 1); g.lineTo(hip[0] - 3.4, hip[1] + 1); g.closePath(); g.fill(); if (!flat && !rim) { g.fillStyle = "#b8443e"; g.beginPath(); g.moveTo(sh[0] + 1.4, sh[1] - .2); g.lineTo(sh[0] + 3.4, sh[1] + .4); g.lineTo(hip[0] + 3.4, hip[1] + 1); g.lineTo(hip[0] + .8, hip[1] + 1); g.fill(); }
    limb(g, C("#5c2a3c"), 2.4, [[sh[0] + .3, sh[1]], [sh[0] + .8, sh[1] - 2.6]]); g.fillStyle = C("#5c2a3c"); g.beginPath(); g.ellipse(sh[0] + 1.2, sh[1] - 5.6, 2.9, 3.5, .1, 0, 7); g.fill(); g.fillStyle = C("#22122c"); g.beginPath(); g.ellipse(sh[0] + .6, sh[1] - 6.9, 3.4, 3, -.2, 0, 7); g.fill();
    const eB = ik(hs[0], hs[1], o.hx, o.hy, 7.8, o.hy < sh[1] - 3 ? 1 : -1); limb(g, C("#6b3444"), 2.6, [hs, eB, [o.hx, o.hy]]); g.restore(); };

  // where ball and body are at beat b (0..16) of a shot; m 0 = off the ring, 1 = through it
  const play = (k, b, m) => { const e = k.ease, L = (a, c, f) => a + (c - a) * f, D = 146, o = { c: .12, j: 0, l: .6, hx: 8, hy: -20, ox: -5, oy: -19 }; let x = HANDX, y = -3, held = 0;
    if (b < 4.5) { const f = b % 1; y = -3.4 - 16 * (1 - (2 * f - 1) * (2 * f - 1)); o.hy = Math.min(y - 3.4, -17); o.c = .22 + .1 * Math.cos(b * 6.283); o.l = 2; o.hx = 8.4; }
    else if (b < 6) { const f = e((b - 4.5) / .8), h = e((b - 5.3) / .7); x = L(L(HANDX, 7, f), 6.4, h); y = L(L(-19.4, -29, f), -53, h); o.c = L(.24, .75, f) * (1 - h); o.l = L(2, 1, f); o.j = 5 * e((b - 5.45) / .55); held = f; o.hx = x - 1; o.hy = y + 2.6; o.ox = L(-5, x - 3, f); o.oy = L(-19, y + 1.6, f); }
    else if (b < 10) { const f = (b - 6) / 4; x = L(6.4, L(D - 6.5, D, m), f); y = L(-53, L(-69.5, -66, m), f) - 4 * 32 * f * (1 - f); }
    else if (b < 11) { const f = b - 10; x = L(L(D - 6.5, D - 34, f), D, m); y = L(L(-69.5, -3.4, f * f) - 4 * 15 * f * (1 - f), L(-66, -3.4, f * (.45 + .55 * f)), m); }
    else { const f = (b - 11) / 5, s = b < 13 ? [(b - 11) / 2, 20] : b < 14.7 ? [(b - 13) / 1.7, 11] : [(b - 14.7) / 1.3, 5]; x = L(L(D - 34, D, m), HANDX, f); y = -3.4 - 4 * s[1] * s[0] * (1 - s[0]); }
    if (b >= 6) { const f = e((b - 7.4) / 1.6), z = e((b - 14.4) / 1.6), hop = m * Math.max(0, Math.sin(k.cl((b - 10.3) / 2.6, 0, 1) * 6.283)) ; o.j = 5 * (1 - e((b - 6) / .8)) + hop * 3; const up = m * e((b - 10.1) / .5) * (1 - e((b - 12.6) / 1.2)); o.hx = L(L(9, 4, f), 7, up); o.hy = L(L(-51, -20, f), -50, up); o.ox = L(L(5, -5, f), -5, up); o.oy = L(L(-49, -19, f), -47, up); o.hx = L(o.hx, 8.4, z); o.hy = L(o.hy, -17, z); o.oy = L(o.oy, -19, z); o.l = L(.4, 2, z); o.c = L(.1, .32, z) * e((b - 6.6) / .5); o.ox = L(o.ox, -5, z); }
    return { x, y, o, held }; };

  // the pictures of one light (0 day, 1 dusk, 2 night) are made when first needed; q: pixels per unit, follows the host canvas
  const art = (s, k, a, i) => { if (a[i]) return a[i]; const { w, q, L } = s, c = PAL[i]; return a[i] = a === s.sky ? make(w, 182, q, (g) => skyArt(g, k, w, c, i)) : a === s.land ? make(w, 182, q, (g) => landArt(g, k, w, c, L)) : a === s.props ? s.mkProps(c) : s.mkHoop(c); };
  const SL = 4; // the light is mixed in upright slices, one a frame, a step ahead of the song
  const setup = (g, W, H, u, k) => { const m = g.getTransform(), sc = Math.hypot(m.a, m.b) || 1, need = Math.max(1, Math.min(3, u * sc)); if (S && S.W === W && S.H === H && S.u === u && S.q >= need - .01) return S; const w = W / u, L = place(w), q = need;
    S = { W, H, u, w, L, q, sky: [], land: [], props: [], hoop: [], top: Math.round((H - 182 * u) * sc) / sc / u, last: 0 };
    S.mix = [0, 1].map(() => ({ n: -1, d: 0, c: make(w, 182, q, () => {}), pr: make(w, 60, q, () => {}), hp: make(70, 100, q, () => {}) })); S.sw = Math.ceil(S.mix[0].c.width / SL); S.tmp = make(S.sw / q, 182, q, () => {});
    S.src = [[L.px, 1], [L.bx, 1.1], [L.px - 76, .7]]; S.benches = [L.px - 76]; S.bikes = [L.px + 240]; for (let x = L.px - 235; x > 10; x -= 165) { S.benches.push(x); S.src.push([x, .8]); } for (let x = L.px + 350, i = 0; x < w + 10; x += 120, i++) { if (i % 2 === 0) { S.benches.push(x); S.src.push([x, .8]); } }
    S.mkProps = (c) => make(w, 60, q, (g) => { g.translate(0, 40); const each = (a, f, y) => a.forEach((x) => { g.save(); g.translate(x, y); g.fillStyle = k.col(c.edge, .35); g.beginPath(); g.ellipse(2, 0, 22, 1.8, 0, 0, 7); g.fill(); g.save(); g.transform(1, 0, -1.1, -.34, 0, 0); g.globalAlpha = .4; f(g, c.edge, null, x === L.px - 76); g.restore(); f(g, c.edge, k.mix(c.rim, "#ffd08a", .3), x === L.px - 76); g.restore(); }); each(S.benches, bench, 0); each(S.bikes, bike, 3); });
    S.mkHoop = (c) => make(70, 100, q, (g) => { g.translate(50, 96); g.fillStyle = k.col(c.edge, .4); g.beginPath(); g.ellipse(2, 0, 8, 1.8, 0, 0, 7); g.fill(); hoop(g, c, 1); }); S.ball = make(12, 12, q * 1.5, (g) => { g.translate(6, 6); g.beginPath(); g.arc(0, 0, 3.7, 0, 7); g.fillStyle = "#e8642c"; g.fill(); g.clip(); g.fillStyle = "#a83438"; g.beginPath(); g.arc(2.6, 2.2, 3.9, 0, 7); g.fill(); g.fillStyle = "#ffc06a"; g.beginPath(); g.arc(-2, -2, 1.6, 0, 7); g.fill(); g.strokeStyle = "#5a1c34"; g.lineWidth = .5; g.beginPath(); g.moveTo(-4, 0); g.lineTo(4, 0); g.moveTo(0, -4); g.lineTo(0, 4); g.moveTo(-3, -3); g.quadraticCurveTo(-.6, 0, -3, 3); g.moveTo(3, -3); g.quadraticCurveTo(.6, 0, 3, 3); g.stroke(); });
    return S; };
  // true cross-fade of two see-through pictures, x0..x0+n in pixels
  const fade = (g, A, B, f, x0, n, h) => { g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "copy"; g.globalAlpha = 1 - f; g.drawImage(A, x0, 0, n, h, 0, 0, n, h); if (f > 0) { g.globalCompositeOperation = "lighter"; g.globalAlpha = f; g.drawImage(B, x0, 0, n, h, 0, 0, n, h); } g.globalAlpha = 1; };
  // sky, sun and ground at one moment of the song, n of 400
  const slice = (s, k, m) => { const p = m.n / 400, z = p * 2, i = Math.min(1, Math.floor(z)), f = z - i, A = (a) => art(s, k, a, i), B = (a) => f > 0 ? art(s, k, a, i + 1) : null, C = m.c, h = C.height, x0 = m.d * s.sw, n = Math.min(s.sw, C.width - x0), y = 62 + 33 * k.ease(p * 1.02), r = 13 + p * 5, sx = s.L.sx;
    if (m.d === 0) { fade(m.pr.getContext("2d"), A(s.props), B(s.props), f, 0, m.pr.width, m.pr.height); fade(m.hp.getContext("2d"), A(s.hoop), B(s.hoop), f, 0, m.hp.width, m.hp.height); }
    if (n > 0) { const g = C.getContext("2d"); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.rect(x0, 0, n, h); g.clip(); g.drawImage(A(s.sky), x0, 0, n, h, x0, 0, n, h); if (f > 0) { g.globalAlpha = f; g.drawImage(B(s.sky), x0, 0, n, h, x0, 0, n, h); g.globalAlpha = 1; }
      g.setTransform(s.q, 0, 0, s.q, 0, 0); const near = (R) => (x0 + n) / s.q > sx - R && x0 / s.q < sx + R; if (near(130)) k.glow(g, sx, y, 130, "#ff9448", .42); if (near(46)) k.glow(g, sx, y, 46, "#ffb45c", .6);
      if (near(r)) { const q = g.createLinearGradient(0, y - r, 0, y + r); q.addColorStop(0, k.mix("#fff8dc", "#ffd488", p)); q.addColorStop(1, k.mix("#ffe3a0", "#ff6a48", p)); g.fillStyle = q; g.beginPath(); g.arc(sx, y, r, 0, 7); g.fill(); }
      fade(s.tmp.getContext("2d"), A(s.land), B(s.land), f, x0, n, h); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(s.tmp, 0, 0, n, h, x0, 0, n, h);
      g.setTransform(s.q, 0, 0, s.q, 0, 0); if (near(70)) k.glow(g, sx, y, 70, "#ff9448", .2); g.restore(); }
    m.d++; };
  const light = (s, k, p) => { const n = Math.round(k.cl(p, 0, 1) * 400), M = s.mix; let j = M[0].n === n ? 0 : M[1].n === n ? 1 : -1; if (j < 0) { j = 1 - s.last; M[j].n = n; M[j].d = 0; } s.last = j; const m = M[j], o = M[1 - j]; if (m.d < SL) { while (m.d < SL) slice(s, k, m); return m; }
    // spare time: next step's light, and the next pictures long before they are needed
    if (n < 400 && o.n !== n + 1) { o.n = n + 1; o.d = 0; } const i = Math.min(2, Math.floor(n / 200) + 1), a = [s.sky, s.land, s.props, s.hoop].find((v) => !v[i]); if (a) art(s, k, a, i); else if (n < 400 && o.d < SL) slice(s, k, o); return m; };

  // one shadow that runs out into coloured streams
  const stream = (g, k, x0, y0, size, lane, i0, t, p, w, puls) => { if (x0 > w) return; const grow = k.ease(p * 1.05), L = 74 + grow * (w * .3 + 300) * size, main = y0 === GY, n = main ? 6 : 4, w1 = (4 + grow * 9) * size, N = main ? 34 : 24;
    for (let i = 0; i < n; i++) { const c = BANDS[(i + i0) % 6], l = L * (.62 + .38 * Math.abs(Math.sin(i * 2.4 + i0 * 1.7))) , f = (i + .5) / n * 2 - 1, up = [], dn = [];
      const lo = []; for (let j = 0; j <= N; j++) { const s = j / N, d = s * s * .35 * l + s * .65 * l, x = x0 + d, wd = 1.6 + (w1 - 1.6) * k.ease(d / 170), wa = k.ease(d / 100) * (.7 + grow * 2.7), ph = x * .034 - t * .6 + i * 1.7 + i0,
          yc = y0 + (lane - y0) * (1 - Math.exp(-d / 62)) + (Math.sin(x * .021 - t * .42 + i0) + .5 * Math.sin(x * .045 - t * .63 + i * .32 + i0)) * wa, tp = Math.sqrt(Math.max(0, 1 - Math.pow(s, 3.4))), th = wd / n * 1.2 * tp * (1 + .42 * Math.sin(ph)), y = yc + f * wd * (1 + .3 * s) + Math.sin(x * .027 - t * .5 + i * 1.3) * wa * .5;
          up.push(x, y - th); dn.push(x, y + th); lo.push(x, y + th * (.3 + .7 * Math.sin(ph + 1.1))); }
      const q = g.createLinearGradient(x0, 0, x0 + 96, 0), al = .3 + .62 * k.ease(p * 2.4); q.addColorStop(0, main ? "rgba(30,14,48,.5)" : k.col(c, 0)); q.addColorStop(.3, main ? k.mix("#1e0e30", c, .3, .55) : k.col(c, 0)); q.addColorStop(1, k.col(c, al)); g.fillStyle = q; g.beginPath(); g.moveTo(up[0], up[1]); for (let j = 2; j < up.length; j += 2) g.lineTo(up[j], up[j + 1]); for (let j = dn.length - 2; j >= 0; j -= 2) g.lineTo(dn[j], dn[j + 1]); g.fill();
      { const e = g.createLinearGradient(x0 + 30, 0, x0 + 130, 0); e.addColorStop(0, "rgba(52,12,72,0)"); e.addColorStop(1, k.col("#340c48", .34 * grow)); g.fillStyle = e; g.beginPath(); g.moveTo(lo[0], lo[1]); for (let j = 2; j < lo.length; j += 2) g.lineTo(lo[j], lo[j + 1]); for (let j = dn.length - 2; j >= 0; j -= 2) g.lineTo(dn[j], dn[j + 1]); g.fill(); }
      if (i % 2 === 0) { g.strokeStyle = k.col("#fff0cc", (.12 + .3 * grow) * (1 + puls)); g.lineWidth = .6; g.setLineDash([16, 46]); g.lineDashOffset = -t * (9 + i * 2) - i * 20; g.beginPath(); for (let j = 6; j < up.length - 6; j += 2) j > 6 ? g.lineTo(up[j], up[j + 1] + .5) : g.moveTo(up[j], up[j + 1] + .5); g.stroke(); g.setLineDash([]); } } };

  SC["less-i-know"] = { cd: "tame-impala-currents", song: /^the less i know the better/i,
    back(g, W, H, u, k) { const s = setup(g, W, H, u, k), m = light(s, k, 0); g.save(); g.scale(u, u); g.translate(0, s.top); g.drawImage(m.c, 0, 0, m.c.width / s.q, m.c.height / s.q); g.restore(); },
    move(g, W, H, u, k, t, p) { p = k.cl(p || 0, 0, 1); const s = setup(g, W, H, u, k), w = s.w, L = s.L, now = light(s, k, p), m = k.ease((p - .8) / .07), b = (((t + 4.4) * BPM / 60) % 16 + 16) % 16, a = play(k, b, m), grow = k.ease(p), bt = k.beat(t, BPM);
      g.save(); g.scale(u, u); g.translate(0, s.top); g.drawImage(now.c, 0, 0, now.c.width / s.q, now.c.height / s.q);
      // birds far off
      g.strokeStyle = k.mix("#7a4a44", "#2a1440", p, .75); g.lineWidth = .8; g.beginPath(); for (let i = 0; i < 7; i++) { const x = ((t * 5 + i * 9 + (i % 3) * 5) % (w + 90)) - 40, y = 60 + Math.sin(t * .2 + i) * 3 + Math.abs(i - 3) * 3, f = Math.sin(t * 5 + i * 1.7) * 1.4; g.moveTo(x - 3, y - f); g.quadraticCurveTo(x - 1, y - .6, x, y + .5); g.quadraticCurveTo(x + 1, y - .6, x + 3, y - f); } g.stroke();
      const win = m * (b >= 10 ? Math.max(0, 1 - (b - 10) / 5) : 0);
      // streams on the ground, the farthest lane first
      s.src.forEach((v, i) => stream(g, k, v[0] + 2, i < 2 ? GY : 140, v[1], i === 0 ? 159 : i === 1 ? 162 : 170 - (i % 2) * 7, i * 2 + 1, t, p, w, win));
      // true shadows on top of the start of the streams
      const kx = 1 + grow * .8, ky = -.3, sd = "rgba(28,12,46," + (.5 - .1 * p).toFixed(3) + ")"; g.save(); g.translate(L.bx, GY); g.transform(1, 0, -kx * .62, ky * .55, 0, 0); hoop(g, { post: sd }, null); g.restore();
      const body = (f) => { g.save(); g.translate(L.px, GY); f(); g.restore(); };
      body(() => { g.transform(1.1, 0, -kx * .8, ky, 0, 0); man(g, a.o, "rgba(34,14,50,.62)"); });
      body(() => { g.fillStyle = "rgba(24,10,40,.4)"; g.beginPath(); g.ellipse(1, .2, 8.5 - a.o.j * .5, 1.7, 0, 0, 7); g.fill(); const hgt = k.cl(-a.y / 90, 0, 1); g.fillStyle = k.col("#180a28", .42 * (1 - hgt * .7)); g.beginPath(); g.ellipse(a.x + (-a.y - 3) * .25, .6 + (-a.y - 3) * .07, 3.6 + hgt * 3, 1.1 + hgt * .5, 0, 0, 7); g.fill(); });
      g.drawImage(now.pr, 0, 98, now.pr.width / s.q, now.pr.height / s.q);
      g.drawImage(now.hp, L.bx - 50, GY - 96, now.hp.width / s.q, now.hp.height / s.q);
      const thru = m * (b > 9.9 && b < 12.5 ? Math.sin(k.cl((b - 9.95) / 1.1, 0, 1) * Math.PI) : 0), wob = Math.sin(t * 1.3) * .5 + (b > 10 && b < 13 ? Math.sin((b - 10) * 7) * (1 - (b - 10) / 3) * 1.3 : 0);
      g.save(); g.translate(L.bx, GY); net(g, thru, wob, false); g.restore();
      // the arc the ball leaves in the air
      if (b > 6 && b < 13) { const e1 = Math.min(1, (b - 6) / 4), fade = 1 - k.ease((b - 10) / 3), cnt = 5; g.lineCap = "round"; const X1 = 146 - 6.5 * (1 - m), Y1 = -69.5 + 3.5 * m; for (let i = 0; i < cnt; i++) { const off = (i - 2) * (.7 + 1.1 * grow), e0 = k.cl(e1 - .3 - .7 * grow + i * .03, 0, 1); if (e1 - e0 < .03) continue; g.strokeStyle = k.col(BANDS[i], (.16 + .66 * grow) * fade); g.lineWidth = .7 + 1.15 * grow; g.beginPath(); for (let j = 0; j <= 22; j++) { const f = e0 + (e1 - e0) * j / 22, sp = Math.sin(f * Math.PI), x = L.px + 6.4 + (X1 - 6.4) * f, y = GY - 53 + (Y1 + 53) * f - 128 * f * (1 - f) + off * sp; j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } }
      const drawBall = () => { g.save(); g.translate(L.px + a.x, GY + a.y); g.rotate(a.held ? 0 : (b > 6 ? -(b - 6) * 1.6 : 0)); g.drawImage(s.ball, -6, -6, 12, 12); g.restore(); };
      body(() => { man(g, a.o, null, "#ffc070"); man(g, a.o); }); drawBall();
      g.save(); g.translate(L.bx, GY); net(g, thru, wob, true); g.restore();
      if (win > 0) k.glow(g, L.hx, GY - 62, 34, "#ffb45c", .5 * win * k.ease((b - 10) / .5));
      // dust in the low light
      for (let i = 0; i < w / 16; i++) { const h = Math.sin(i * 91.7) * 43758.5, r1 = h - Math.floor(h), x = (i * 16.3 + r1 * 30 + t * (2 + r1 * 3)) % w, y = 166 - ((r1 * 97 + t * (1.2 + r1)) % 80); g.fillStyle = k.col("#ffe2a6", (.2 + .4 * r1) * (.6 + .4 * Math.sin(t * .9 + i * 2)) * k.cl((y - 86) / 20, 0, 1)); g.beginPath(); g.arc(x, y, .5 + r1 * .55, 0, 7); g.fill(); }
      // near grass, in the dark
      const dk = k.mix("#173a35", "#0d1026", p), hi = k.mix("#5c8a58", "#7a2c62", p); for (let pass = 0; pass < 2; pass++) { g.fillStyle = pass ? hi : dk; g.beginPath(); for (let i = 0; i < 74; i++) { if (pass && i % 4) continue; const h = Math.sin(i * 12.99) * 43758.5, r1 = h - Math.floor(h), f = (i % 37) / 37, x = i < 37 ? f * 62 - 4 : w + 4 - f * 62, hh = (26 * (1 - f * f) + 5) * (.55 + r1 * .55), sw = Math.sin(t * 1.1 + i * .35) * 1.6 + (r1 - .5) * 12; g.moveTo(x - 1.3, 184); g.quadraticCurveTo(x - .6, 184 - hh * .6, x + sw, 184 - hh); g.quadraticCurveTo(x + 1 - pass * .9, 184 - hh * .6, x + 1.4 - pass * 1.6, 184); } g.fill(); }
      g.restore(); } };
}
