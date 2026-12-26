// Original drawing; no cover art, logos, characters or lyrics.
{
  // lengths are in units of u: the scene scales the canvas first
  const HY = 110, BASE = 138, BOOTH = 118, POLE = 144, FEET = 150, TOP = 38;
  const cache = new Map();
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(c.width / w, c.height / h); f(g); return c; };
  const poly = (g, c, P) => { g.fillStyle = c; g.beginPath(); P.forEach((a, i) => i ? g.lineTo(a[0], a[1]) : g.moveTo(a[0], a[1])); g.fill(); };
  const MOOD = [
    { sky: ["#2b1c4c", "#5a2f63", "#c25a55", "#f7933f", "#ffc968"], hill: ["#8d4560", "#5b2d56"], wall: ["#4a2b58", "#3a2450", "#2c4448"], side: "#8a4a55", rim: "#ffb35c", rimA: .8, pave: ["#7a4a62", "#412a50"], road: ["#c9704f", "#43294c", "#1f1734"], grass: "#3d5a42", win: .45, glow: .75, star: .15, cloud: "#ff9d63", cloudA: .5, pool: .5 },
    { sky: ["#150f30", "#231a4c", "#2c2a5e", "#2f5560", "#a8703f"], hill: ["#29365a", "#1d2645"], wall: ["#2b2350", "#231c46", "#173840"], side: "#3a3558", rim: "#e59a4e", rimA: .35, pave: ["#40345f", "#241c42"], road: ["#5a4456", "#221b40", "#130f28"], grass: "#1d4a40", win: .95, glow: .38, star: 1, cloud: "#4c4580", cloudA: .5, pool: 1 },
    { sky: ["#234a5c", "#417172", "#9aa57c", "#ffc069", "#fff0b8"], hill: ["#b08a72", "#5f6c62"], wall: ["#5d4a70", "#4d4168", "#2f665e"], side: "#c48a62", rim: "#ffe0a0", rimA: .95, pave: ["#a08478", "#5e5068"], road: ["#ffcf85", "#75606c", "#3a3350"], grass: "#4f8058", win: .22, glow: .85, star: 0, cloud: "#ffdf9f", cloudA: .75, pool: .3 }];

  const crown = (g, seed, k) => {   // palm crown, heart at 0,0, reach about 30
    const r = k.rng(seed), n = 13;
    for (let pass = 0; pass < 2; pass++) for (let i = 0; i < n; i++) {
      const a = -Math.PI * (.0 + i / (n - 1)) + (r() - .5) * .2, L = 23 + r() * 7, ex = Math.cos(a) * L, up = Math.sin(a) * L * .62, dy = 5 + Math.abs(Math.cos(a)) * 15, mx = ex * .5, my = up * 1.15 - 3, ey = up + dy;
      if (pass && i % 2) continue;
      g.strokeStyle = pass ? "#1f4a3e" : "#112f30"; 
      for (let j = 1; j <= 15; j++) { const f = j / 15, o = 1 - f, x = 2 * o * f * mx + f * f * ex, y = 2 * o * f * my + f * f * ey, l = 7.5 * Math.sin(Math.PI * Math.min(1, f * .85 + .13)) + 1; g.lineWidth = .95; g.beginPath(); for (const s of [-1, 1]) { g.moveTo(x, y); g.lineTo(x + s * l * .36 + ex * .06, y + l * (.75 + .1 * s)); } g.stroke(); }
      g.lineWidth = .9; g.strokeStyle = pass ? "#477a55" : "#1d443a"; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(mx, my, ex, ey); g.stroke();
    }
    g.fillStyle = "#3a2436"; for (const d of [[-2, 2], [2, 2.4], [0, 3.4]]) { g.beginPath(); g.arc(d[0], d[1], 1.9, 0, 7); g.fill(); }
  };
  // palms: x, foot y, height, scale, lean. Rows run down the boulevard, others stand between the houses.
  const palms = (cx, w) => {
    const P = [];
    [[.6, 1], [.42, 1], [.3, 1], [.215, 1], [.155, 1], [.11, 1]].forEach((s, i) => { for (const d of [-1, 1]) P.push([cx + d * 97 * s[0], HY + 48 * s[0], (138 + (i * 37 + d * 9) % 14) * s[0], s[0] * 1.5, d * (i % 2 ? -3 : 4) * s[0], i]); });
    for (let i = 0; i < 8; i++) { for (const d of [-1, 1]) { const x = cx + d * (226 + i * 165 + (i * 53) % 24); if (x > -40 && x < w + 40) P.push([x, BASE + 4, 78 + (i * 31 + (d > 0 ? 9 : 0)) % 17, .82, d * 5, 0]); } }
    return P.reverse();
  };
  const trunk = (g, k, P, M) => { const [x, y, h, s, l] = P, n = 14, q = 2.1 * s; g.fillStyle = "#2a1c38"; g.beginPath(); const at = (f) => [x + l * f * f + 0, y - h * f];
    for (let i = 0; i <= n; i++) { const a = at(i / n); g.lineTo(a[0] - q * (1.25 - .55 * i / n), a[1]); } for (let i = n; i >= 0; i--) { const a = at(i / n); g.lineTo(a[0] + q * (1.25 - .55 * i / n), a[1]); } g.fill();
    if (s > .4) { g.fillStyle = k.col(M.rim, M.rimA * .55); for (let f = .02; f < .97; f += .028 / Math.max(s, .6)) { const a = at(f); g.fillRect(a[0] - q * .85, a[1], q * 1.5, .5); } } };

  const facade = (g, k, x0, x1, H, style, M, r) => {   // front of a low house, x0..x1
    const w = x1 - x0, y = BASE - H, c = M.wall[style % 3], e = g.createLinearGradient(0, y, 0, BASE); e.addColorStop(0, k.mix(c, "#0f0a20", .12)); e.addColorStop(1, k.mix(c, M.rim, .1)); g.fillStyle = e; g.fillRect(x0, y, w, H);
    const dk = k.mix(c, "#0c0820", .5), lt = k.mix(c, M.rim, .34);
    if (style === 1) { g.fillStyle = k.mix(c, "#0f0a20", .06); const m = (x0 + x1) / 2; g.fillRect(m - 15, y - 9, 30, 10); g.fillRect(m - 9, y - 14, 18, 6); g.fillStyle = lt; g.fillRect(m - 15, y - 9, 30, .8); g.fillRect(m - 9, y - 14, 18, .8); for (let i = -1; i < 2; i++) { g.fillStyle = k.col("#ffa94a", .3 + .5 * M.win); g.fillRect(m + i * 4 - .5, y - 12, 1, 20); } }
    g.fillStyle = lt; g.fillRect(x0 - 1.5, y - 1.4, w + 3, 1.6); g.fillStyle = dk; g.fillRect(x0, y + .3, w, 1.6);
    const lit = (x, yy, a, b, on) => { g.fillStyle = dk; g.fillRect(x - .9, yy - .9, a + 1.8, b + 1.8); g.fillStyle = on ? k.mix("#4a3558", "#ffb858", .35 + .6 * M.win) : k.mix(dk, M.sky[2], .3); g.fillRect(x, yy, a, b); if (on) { g.fillStyle = k.col("#ffe2a0", .35 * M.win); g.fillRect(x, yy + b * .5, a, b * .5); g.fillStyle = k.col("#5a2d4c", .5); g.fillRect(x, yy, a * .22, b); g.fillRect(x + a * .8, yy, a * .2, b); } g.fillStyle = dk; g.fillRect(x + a / 2 - .3, yy, .6, b); g.fillStyle = lt; g.fillRect(x - 1.4, yy + b + .8, a + 2.8, .8); };
    const upper = H > 38;
    if (upper) { const n = Math.max(2, Math.floor((w - 8) / 17)), st = (w - 6) / n; for (let i = 0; i < n; i++) lit(x0 + 3 + st * (i + .5) - 4, y + 7, 8, 10, r() < .42); }
    if (style === 2 && upper) { g.fillStyle = dk; g.fillRect(x0 - 1, y + 22, w + 2, 1.5); g.fillStyle = lt; g.fillRect(x0 - 1, y + 14.6, w + 2, .7); for (let x = x0; x <= x1; x += 3) g.fillRect(x, y + 15, .5, 7); }
    // street level: shop windows, a door, an awning
    const gy = BASE - 17, n = Math.max(1, Math.round(w / 42)), st = w / n;
    for (let i = 0; i < n; i++) { const x = x0 + i * st + 4, on = r() < .6, a = st - 19; lit(x, gy + 3, a, 9, on); lit(x + a + 4.5, gy + 3, 6.5, 13.4, false); if (on) { g.fillStyle = k.col("#241538", .55); for (let j = 0; j < a / 6; j++) { const b = 2 + r() * 4; g.fillRect(x + 2 + j * 5.6, gy + 12 - b, 2.6, b); } }
      const aw = ["#c96a3c", "#2f6d5c", "#7c4a86"][(style + i) % 3]; for (let j = 0, q = (a + 4) / 8; j < 8; j++) { g.fillStyle = k.mix(j % 2 ? "#e8c39a" : aw, "#1a1238", M.star ? .5 + .15 * M.star : .22); g.beginPath(); g.moveTo(x - 1 + j * q * .97, gy - 1.5); g.lineTo(x - 1 + (j + 1) * q * .97, gy - 1.5); g.lineTo(x - 2 + (j + 1) * q, gy + 3.4); g.arc(x - 2 + (j + .5) * q, gy + 3.4, q / 2, 0, Math.PI); g.fill(); } }
    g.fillStyle = k.col("#0b0720", .4); g.fillRect(x0, BASE - 1.2, w, 1.2);
  };

  const booth = (g, k, d) => {   // back half of a booth, feet line at 0. d: the side that faces the street
    const e = g.createLinearGradient(0, -52, 0, 0); e.addColorStop(0, "#fff2bf"); e.addColorStop(.35, "#ffc566"); e.addColorStop(1, "#d97a35"); g.fillStyle = e; g.fillRect(-13, -53, 26, 53);
    poly(g, "#e58f42", [[d * 13, -53], [d * 20, -50], [d * 20, -3.5], [d * 13, 0]]);
    g.fillStyle = k.col("#9a4a30", .45); g.fillRect(-13, -26, 26, .8); g.fillRect(-4.5, -53, .7, 53); g.fillRect(4, -53, .7, 53);
    g.fillStyle = "#2c2038"; g.fillRect(-d * 9.5 - 3.6, -36, 7.2, 13); g.fillStyle = "#54406a"; g.fillRect(-d * 9.5 - 3.6, -36, 7.2, 1.2); g.fillStyle = "#ffd98e"; for (let i = 0; i < 9; i++) g.fillRect(-d * 9.5 - 2 + (i % 3) * 1.6, -32.5 + Math.floor(i / 3) * 1.8, .9, .9); g.fillStyle = "#7a4030"; g.fillRect(-d * 8 - 5, -22, 10, 1.4);
  };
  const boothFront = (g, k, d) => {
    const gr = "#1c5447", dk = "#0f3032", hi = "#58a07a";
    poly(g, k.col("#fff0c0", .16), [[-9, -44], [-2, -44], [-9, -16]]); poly(g, k.col("#fff0c0", .12), [[1, -48], [4, -48], [-8, -8], [-8, -16]]);
    poly(g, dk, [[d * 13, -14], [d * 20, -15], [d * 20, -3.5], [d * 13, 0]].map((a) => a)); g.fillStyle = dk;
    g.clearRect(d > 0 ? 13.2 : -22, -48, 8.8, 47.5);   // the door on the street side is folded open
    poly(g, dk, [[d * 18.6, -51], [d * 20.4, -50.4], [d * 20.4, -3.4], [d * 18.6, -2.8]]); poly(g, dk, [[d * 12, -1.6], [d * 20.4, -4.4], [d * 20.4, -2.6], [d * 12, .6]]);
    g.fillStyle = gr; g.fillRect(-14, -54, 2.2, 54); g.fillRect(11.8, -54, 2.2, 54); g.fillRect(-13, -10, 26, 10); g.fillRect(-13, -30, 26, 1.1); g.fillRect(-13, -50, 26, 1.6);
    g.fillStyle = hi; g.fillRect(d > 0 ? 13.2 : -14, -54, .8, 54); g.fillRect(-12, -10, 24, .7); g.fillStyle = dk; g.fillRect(-10, -7.8, 20, .6); g.fillRect(-10, -2.6, 20, .6); g.fillRect(-14.6, -1.2, 29.2, 1.8);
    // roof with a plain light strip
    poly(g, dk, [[d * 14, -61], [d * 21.5, -58], [d * 21.5, -50], [d * 14, -52]]); g.fillStyle = gr; g.fillRect(-15, -61, 30, 9.4); g.fillStyle = "#ffe3a0"; g.fillRect(-12, -58.6, 24, 4.6); g.fillStyle = "#fff6d8"; g.fillRect(-12, -57.4, 24, 1.8); poly(g, gr, [[-13, -63.5], [13, -63.5], [15.6, -60.6], [-15.6, -60.6]]); g.fillStyle = hi; g.fillRect(-13, -63.6, 26, .7);
  };
  const lampPost = (g, k, x, s, M) => { const y = HY + 48 * s, h = 74 * s; g.fillStyle = "#1d1734"; g.fillRect(x - .9 * s, y - h, 1.8 * s, h); g.fillRect(x - 2.2 * s, y - 6 * s, 4.4 * s, 6 * s); g.strokeStyle = "#1d1734"; g.lineWidth = 1.3 * s; g.beginPath(); g.moveTo(x - 13 * s, y - h - 1 * s); g.quadraticCurveTo(x - 6 * s, y - h - 7 * s, x, y - h + 3 * s); g.quadraticCurveTo(x + 6 * s, y - h - 7 * s, x + 13 * s, y - h - 1 * s); g.stroke(); for (const d of [-1, 1]) { g.fillStyle = "#1d1734"; g.fillRect(x + d * 13 * s - 3.4 * s, y - h - 1.6 * s, 6.8 * s, 1.6 * s); g.fillStyle = "#ffe0a0"; g.beginPath(); g.ellipse(x + d * 13 * s, y - h, 2.7 * s, 1.9 * s, 0, 0, Math.PI); g.fill(); k.glow(g, x + d * 13 * s, y - h + 1, 13 * s, "#ffbf66", .25 + .45 * M.win); } };

  const world = (g, k, w, h, cx, mi) => {
    const M = MOOD[mi], r = k.rng(77);
    k.sky(g, w, h, [[0, M.sky[0]], [34 / h, k.mix(M.sky[0], M.sky[1], .7)], [62 / h, M.sky[2]], [90 / h, M.sky[3]], [HY / h, M.sky[4]], [1, M.sky[4]]]);
    for (let i = 0; i < w * .4; i++) { const x = r() * w, y = 12 + r() * r() * 70, a = (.25 + r() * .75) * M.star * (1 - y / 100); g.fillStyle = k.col(r() < .3 ? "#ffdca8" : "#d8dcff", a); g.beginPath(); g.arc(x, y, .3 + r() * .55, 0, 7); g.fill(); }
    // thin evening clouds: soft lens shapes, lit from below
    for (let i = 0; i < w / 30; i++) { const x = r() * w, y = 46 + r() * 44, L = 22 + r() * 44, q = g.createLinearGradient(x - L, 0, x + L, 0); q.addColorStop(0, k.col(M.cloud, 0)); q.addColorStop(.5, k.col(M.cloud, M.cloudA * (.3 + r() * .5))); q.addColorStop(1, k.col(M.cloud, 0)); g.fillStyle = q; for (let j = 0; j < 3; j++) { g.beginPath(); g.ellipse(x + (j - 1) * L * .25, y - j * 1.5, L * (1 - j * .22), 1.1 + r() * .7, 0, 0, 7); g.fill(); } }
    g.save(); g.translate(cx, HY); g.scale(2.2, 1); k.glow(g, 0, 0, 74, "#ff9a3e", M.glow); g.restore();
    if (mi === 2) { k.glow(g, cx, HY - 5, 42, "#fff0b0", .7); g.fillStyle = "#fffbe2"; g.beginPath(); g.arc(cx, HY - 5, 8.5, 0, 7); g.fill(); }
    if (mi === 0) { k.glow(g, cx, HY, 34, "#ffe08a", .6); }
    M.hill.forEach((c, j) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, HY + 30); for (let x = 0; x <= w + 3; x += 3) { const f = Math.min(1, Math.abs(x - cx) / (150 - j * 40)); g.lineTo(x, HY - 1 - (j ? 15 : 25) * f * f * (3 - 2 * f) * (.62 + .25 * Math.sin(x * .021 + j * 2) + .13 * Math.sin(x * .057 + j))); } g.lineTo(w + 3, HY + 30); g.fill(); });
    for (let i = 0; i < w * .22; i++) { const x = r() * w; if (Math.abs(x - cx) < 60) continue; g.fillStyle = k.col("#ffd08a", M.win * (.2 + r() * .6)); g.fillRect(x, HY - 2 - r() * 11, .9, .9); }
    // ground in one piece, then streets on it
    let q = g.createLinearGradient(0, HY, 0, 160); q.addColorStop(0, k.mix(M.pave[0], M.rim, .5)); q.addColorStop(.5, M.pave[0]); q.addColorStop(1, M.pave[1]); g.fillStyle = q; g.fillRect(0, HY, w, h - HY);
    // houses along the boulevard, far to near, side walls run to the vanishing point
    for (const d of [-1, 1]) {
      [[.17, .24, 30], [.26, .36, 40], [.39, .54, 34]].forEach((b, i) => { const X = 114, c = k.mix(M.wall[(i + (d > 0 ? 1 : 0)) % 3], M.sky[3], .42 - i * .1); poly(g, c, [[cx + d * X * b[1], HY + 48 * b[1]], [cx + d * X * b[1], HY + 48 * b[1] - b[2] * b[1] * 2.1], [cx + d * (X * b[1] + 60), HY + 48 * b[1] - b[2] * b[1] * 2.1], [cx + d * (X * b[1] + 60), HY + 48 * b[1]]]); poly(g, k.mix(c, M.side, .7), [[cx + d * X * b[1], HY + 48 * b[1]], [cx + d * X * b[1], HY + 48 * b[1] - b[2] * b[1] * 2.1], [cx + d * X * b[0], HY + 48 * b[0] - b[2] * b[0] * 2.1], [cx + d * X * b[0], HY + 48 * b[0]]]); });
      const s1 = 28 / 48, H = d < 0 ? 47 : 41, X = 68, f = .72, xx = X * f, y0 = HY + 28 * f, tp = HY + (28 - H) * f;
      const e = g.createLinearGradient(cx + d * xx, 0, cx + d * X, 0); e.addColorStop(0, k.mix(M.side, M.rim, .3)); e.addColorStop(1, M.side); poly(g, e, [[cx + d * X, BASE], [cx + d * X, BASE - H], [cx + d * xx, tp], [cx + d * xx, y0]]);
      for (let j = 0; j < 3; j++) { const a = f + .05 + j * .09, b = a + .045; for (const v of [[H - 8, H - 18], [15, 4]]) poly(g, k.mix("#4a3558", "#ffb858", (j + v[1]) % 2 ? .3 + .6 * M.win : .15), [[cx + d * X * a, HY + (28 - v[0]) * a], [cx + d * X * b, HY + (28 - v[0]) * b], [cx + d * X * b, HY + (28 - v[1]) * b], [cx + d * X * a, HY + (28 - v[1]) * a]]); }
      let x = X, i = d < 0 ? 0 : 1, HH = H; const R = k.rng(d < 0 ? 5 : 19);
      while ((d < 0 ? cx - x > 0 : cx + x < w)) { const L = [138, 92, 118, 84, 126][(i + (d > 0 ? 2 : 0)) % 5], a = d < 0 ? cx - x - L : cx + x; facade(g, k, a, a + L, HH, d < 0 ? [2, 0, 1][i % 3] : [0, 2, 1][i % 3], M, R); x += L + [15, 9, 26][i % 3]; HH = [33, 46, 40, 50, 30][i % 5]; i++; }
      g.fillStyle = k.col(M.rim, M.rimA); g.fillRect(cx + d * X - .5, BASE - H, 1, H);
    }
    // hedges in front of the gaps and house corners
    for (let x = 4; x < w; x += 3) { const a = Math.abs(x - cx); if (a < 160 || Math.sin(x * .035) < .35) continue; g.fillStyle = k.mix(M.grass, "#0f1a28", .3 + r() * .4); g.beginPath(); g.arc(x, BASE - 1, 2.4 + r() * 2.2, Math.PI, 0); g.fill(); g.fillRect(x - 3, BASE - 1.5, 6, 3); }
    // pavement joints
    g.strokeStyle = k.col("#120b28", .2); g.lineWidth = .6; g.beginPath(); for (let x = Math.ceil((-w) / 26) * 26; x < 2 * w; x += 26) { const z = (x - cx); if (Math.abs(z) < 60) continue; g.moveTo(cx + z * .72, BASE + 1); g.lineTo(cx + z * 1.2, 158); } for (const y of [143, 150]) { g.moveTo(0, y); g.lineTo(cx - 82, y); g.moveTo(cx + 82, y); g.lineTo(w, y); } g.stroke();
    // roads
    const E = (d, X) => [[cx + d * X, 158], [cx, HY]];
    q = g.createLinearGradient(0, HY, 0, 172); q.addColorStop(0, M.sky[4]); q.addColorStop(.1, M.road[0]); q.addColorStop(.5, M.road[1]); q.addColorStop(1, M.road[2]); g.fillStyle = q;
    g.beginPath(); g.moveTo(cx - 1, HY); g.lineTo(cx - 72, 153); g.quadraticCurveTo(cx - 80, 158, cx - 96, 158); g.lineTo(0, 158); g.lineTo(0, h); g.lineTo(w, h); g.lineTo(w, 158); g.lineTo(cx + 96, 158); g.quadraticCurveTo(cx + 80, 158, cx + 72, 153); g.lineTo(cx + 1, HY); g.fill();
    g.strokeStyle = k.mix(M.pave[0], M.rim, .35 + .2 * M.rimA); g.lineWidth = 1.1; for (const d of [-1, 1]) { g.beginPath(); g.moveTo(cx + d * 8, HY + 4.6); g.lineTo(cx + d * 72, 153); g.quadraticCurveTo(cx + d * 80, 158, cx + d * 96, 158); g.lineTo(d < 0 ? 0 : w, 158); g.stroke(); }
    g.fillStyle = k.col("#0b0720", .35); g.fillRect(0, 158.6, cx - 94, 1.6); g.fillRect(cx + 94, 158.6, w, 1.6);
    // wet sheen of the low light on the road
    g.save(); g.beginPath(); g.moveTo(cx, HY); g.lineTo(cx - 72, 153); g.lineTo(cx - 100, h); g.lineTo(cx + 100, h); g.lineTo(cx + 72, 153); g.clip(); for (let i = 0; i < 190; i++) { const v = Math.pow(r(), 1.3), y = HY + 1 + v * (h - HY), s = (y - HY) / 48; g.fillStyle = k.col(M.rim, (1 - v * .85) * .3 * M.rimA); g.fillRect(cx + (r() + r() - 1) * 72 * s - 6 * s, y, 5 + 13 * s * r(), .4 + .5 * s); } g.restore();
    // zebra crossing
    for (const d of [-1, 1]) for (let i = 0; i < 5; i++) { const a = 21 + i * 10.2, b = a + 5.4, s0 = 36 / 48, s1 = 45 / 48; poly(g, k.mix(M.road[1], "#ffe2b8", .5 + .1 * mi), [[cx + d * a * s0, HY + 36], [cx + d * b * s0, HY + 36], [cx + d * b * s1, HY + 45], [cx + d * a * s1, HY + 45]]); }
    // cross street centre dashes
    for (let x = (cx % 38) - 38; x < w; x += 38) { g.fillStyle = k.col("#ffb95a", .3); g.fillRect(x, 169.5, 17, 1.1); }
    // planted island with lamps
    const isl = (dy, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(cx, HY + 1); g.lineTo(cx - 14.5, 152 + dy); g.quadraticCurveTo(cx - 14, 157.5 + dy, cx, 157.5 + dy); g.quadraticCurveTo(cx + 14, 157.5 + dy, cx + 14.5, 152 + dy); g.fill(); };
    isl(1.6, k.mix(M.pave[1], "#0c0820", .45)); isl(0, k.mix(M.pave[0], M.rim, .22)); poly(g, M.grass, [[cx, HY + 1], [cx - 9, 141], [cx + 9, 141]]);
    [.12, .19, .3, .5].forEach((s) => { lampPost(g, k, cx, s, M); });
    for (let i = 0; i < 46; i++) { const v = Math.sqrt(r()), y = HY + 6 + v * 25, s = (y - HY) / 48; g.fillStyle = k.mix(M.grass, i % 5 ? "#14283a" : M.rim, i % 5 ? r() * .5 : .4); g.beginPath(); g.arc(cx + (r() - .5) * 25 * s, y, 1 + 2.8 * s * r(), Math.PI, 0); g.fill(); }
    // trunks and the far crowns that hold still
    for (const P of palms(cx, w)) { g.fillStyle = k.col("#0b0720", .32); g.beginPath(); g.ellipse(P[0] + 2 * P[3], P[1] + .4, 9 * P[3], 1.6 * P[3], 0, 0, 7); g.fill(); trunk(g, k, P, M); if (P[5] > 2) { g.save(); g.translate(P[0] + P[4], P[1] - P[2]); g.scale(P[3], P[3]); crown(g, 3 + P[5], k); g.restore(); } }
    // light pools and booths
    for (const d of [-1, 1]) { const x = cx + d * BOOTH; g.save(); g.translate(x - d * 8, 153); g.scale(1, .19); k.glow(g, 0, 0, 62, "#ffa945", .85 * M.pool); g.restore(); for (let i = 0; i < 24; i++) { const v = r(); g.fillStyle = k.col("#ffb354", .34 * M.pool * (1 - v)); g.fillRect(x - 13 + r() * 20, 160.5 + v * 15, 5 + r() * 9, .8); } g.fillStyle = k.col("#0b0720", .6); g.beginPath(); g.ellipse(x + d * 2, 153.5, 20, 2.2, 0, 0, 7); g.fill(); g.save(); g.translate(x, 153); booth(g, k, -d); g.restore(); }
    // parked cars, only where the street is long enough
    for (const X of [cx + 412, cx - 250, cx + 590]) if (X > 45 && X < w - 45) car(g, k, X, 164.5, X > cx ? "#2f6a5e" : "#8a4a58", M);
    // soft darkening to the sides
    q = g.createLinearGradient(0, 0, w, 0); const e = Math.min(.22, 60 / w); q.addColorStop(0, k.col("#0d0820", .45)); q.addColorStop(e, k.col("#0d0820", 0)); q.addColorStop(1 - e, k.col("#0d0820", 0)); q.addColorStop(1, k.col("#0d0820", .45)); g.fillStyle = q; g.fillRect(0, 0, w, h);
  };
  const car = (g, k, x, y, c, M) => { c = k.mix(c, "#150e2c", M.star * .4); g.save(); g.translate(x, y); g.fillStyle = k.col("#080418", .55); g.beginPath(); g.ellipse(0, .4, 39, 2.6, 0, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.moveTo(-37, -5); g.lineTo(-37.5, -14.5); g.lineTo(-19, -16.5); g.quadraticCurveTo(-14, -25.5, -7, -26); g.lineTo(8, -26); g.quadraticCurveTo(13, -25, 18, -16.5); g.lineTo(34, -14.5); g.quadraticCurveTo(38, -13, 37, -5); g.fill(); g.fillStyle = k.mix("#221a3c", M.sky[3], .35); g.beginPath(); g.moveTo(-15, -16.8); g.quadraticCurveTo(-11, -24, -7, -24.3); g.lineTo(-.6, -24.3); g.lineTo(-.6, -16.8); g.moveTo(1, -16.8); g.lineTo(1, -24.3); g.lineTo(7.5, -24.3); g.quadraticCurveTo(11, -23, 14.6, -16.8); g.fill(); g.fillStyle = k.col(M.rim, .3 + .5 * M.rimA); g.fillRect(-7, -26.3, 15, .7); g.fillRect(-36, -15, 17, .7); g.fillRect(18, -15.6, 15, .7); g.fillRect(-37, -9.6, 73, .7); g.fillStyle = "#171029"; for (const d of [-22, 22]) { g.beginPath(); g.arc(d, -5, 6.6, 0, 7); g.fill(); } for (const d of [-22, 22]) { g.fillStyle = "#c9b6a8"; g.beginPath(); g.arc(d, -5, 2.8, 0, 7); g.fill(); g.fillStyle = "#4a3d58"; g.beginPath(); g.arc(d, -5, 1.4, 0, 7); g.fill(); } g.fillStyle = "#ffd79a"; g.fillRect(35, -12.6, 2, 2.6); g.fillStyle = "#c8453c"; g.fillRect(-37.6, -13, 1.6, 3); g.restore(); };

  // small walking figure, feet at 0,0, 39 high. f: facing. ph: step phase, amp: how much it walks, tel / hold: 0..1
  const who = [{ coat: "#7a3a4c", leg: "#221a3e", skin: "#8f5644", hair: "#1c1230", rim: "#ffb86a" }, { coat: "#23705c", leg: "#2a1d3c", skin: "#a8694c", hair: "#2a1430", rim: "#ffd08a" }];
  const person = (g, k, n, x, y, f, ph, amp, tel, hold, br) => {
    const c = who[n], bob = -Math.abs(Math.cos(ph)) * amp * .7, hip = -18.5 + bob; g.save(); g.translate(x, y); g.scale(f, 1); g.lineCap = "round"; g.lineJoin = "round";
    for (const s of [-1, 1]) { const a = Math.sin(ph) * s * .48 * amp, lift = Math.max(0, Math.cos(ph) * s) * amp, sx = (1 - amp) * s * 1.5, kx = sx * .8 + Math.sin(a) * 9 + lift * 2, ky = hip + 9.2, fx = sx + Math.sin(a) * 17 - lift * 1.5, fy = -1.2 - lift * 2.2; g.strokeStyle = n && s ? c.leg : c.leg; g.lineWidth = n ? 2.5 : 3.2; g.beginPath(); g.moveTo(s * .6, hip); g.lineTo(kx, ky); g.lineTo(fx, fy); g.stroke(); g.lineWidth = 2; g.strokeStyle = "#120c22"; g.beginPath(); g.moveTo(fx - .4, fy + .3); g.lineTo(fx + 2.2, fy + .4); g.stroke(); }
    const sh = -30.4 + bob - br * .25;
    const arm = (hx, hy, ex, ey, col) => { g.strokeStyle = col; g.lineWidth = 2.5; g.beginPath(); g.moveTo(.2, sh + 1.6); g.lineTo(ex, ey); g.lineTo(hx, hy); g.stroke(); g.fillStyle = c.skin; g.beginPath(); g.arc(hx, hy, 1.15, 0, 7); g.fill(); };
    const sw = Math.sin(ph) * amp * 4.5; arm(-sw * .9 - .5, -17.8 + bob, -1 - sw * .3, -23.6 + bob, k.mix(c.coat, "#150d28", .5));
    g.fillStyle = c.hair; if (n) { g.beginPath(); g.ellipse(-1.2, -35 + bob, 3.5, 4.8, .1, 0, 7); g.fill(); }
    g.fillStyle = c.coat; g.beginPath(); g.moveTo(-2.4, sh); g.quadraticCurveTo(-4.4, sh + .5, -4, -24 + bob); if (n) { g.lineTo(-3, -22 + bob); g.lineTo(-5.4, -10.5 + bob * .5); g.quadraticCurveTo(0, -9.2, 5.4 + sw * .2, -10.5 + bob * .5); g.lineTo(2.9, -22 + bob); } else { g.lineTo(-3.7, -15.5 + bob); g.lineTo(3.7, -15.5 + bob); } g.quadraticCurveTo(4.2, sh + 1, 2.2, sh); g.quadraticCurveTo(0, sh - 1, -2.4, sh); g.fill();
    g.strokeStyle = k.col(c.rim, .75); g.lineWidth = .7; g.beginPath(); g.moveTo(3.1, sh + 1); g.quadraticCurveTo(4.1, sh + 4, n ? 3 : 3.8, -21 + bob); if (n) g.lineTo(5.2 + sw * .2, -11.2 + bob * .5); else g.lineTo(3.7, -16 + bob); g.stroke();
    g.fillStyle = c.skin; g.fillRect(-1, sh - 2.4, 2.1, 3); g.beginPath(); g.ellipse(.4, -35.4 + bob, 2.8, 3.5, 0, 0, 7); g.fill(); g.fillStyle = c.hair; g.beginPath(); g.ellipse(-.3, -36.6 + bob, 3.2, 3, -.25, Math.PI * .92, Math.PI * 2.02); g.lineTo(-.4, -35.8 + bob); g.quadraticCurveTo(-1.2, -33.4 + bob, -2.6, -33.4 + bob); g.fill();
    const ax = 1 + sw, ay = -17.6 + bob, L = (a, b, m) => a + (b - a) * m; let hx = L(ax, 1.9, tel), hy = L(ay, -34.8 + bob, tel), ex = L(.6 + sw * .4, 4.2, tel), ey = L(-23.6 + bob, -26.6 + bob, tel); hx = L(hx, 7.4, hold); hy = L(hy, -20.4, hold); ex = L(ex, 2.6, hold); ey = L(ey, -23.6, hold);
    if (tel > .4) { g.strokeStyle = "#17102a"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(hx + .2, hy - 2.6); g.quadraticCurveTo(hx + 1.6, hy, hx + 1, hy + 2.8); g.stroke(); }
    arm(hx, hy, ex, ey, k.mix(c.coat, c.rim, .16)); g.restore();
  };

  const get = (g, W, H, u, k) => {
    const s = Math.min(3, Math.max(.5, Math.abs(g.getTransform().a) || 1)), key = [W, H, u, s.toFixed(3)].join(); if (cache.has(key)) return cache.get(key);
    const w = W / u, h = H / u, cx = Math.round(w * (w > 560 ? .37 : .485)), q = s * u, S = { w, h, cx };
    S.W = MOOD.map((m, i) => make(w, h, q, (o) => world(o, k, w, h, cx, i)));
    S.crown = [4, 11, 23].map((n) => make(84, 64, q * 1.25, (o) => { o.translate(42, 30); crown(o, n, k); }));
    S.front = [-1, 1].map((d) => make(48, 68, q, (o) => { o.translate(24, 66); boothFront(o, k, -d); }));
    S.dot = make(32, 32, q, (o) => { k.glow(o, 16, 16, 16, "#ffb04a", .8); k.glow(o, 16, 16, 6, "#fff2c8", 1); });
    S.halo = make(100, 100, q * .6, (o) => k.glow(o, 50, 50, 50, "#ffa640", .55));
    S.moon = make(40, 40, q, (o) => { k.glow(o, 20, 20, 20, "#c8c4ff", .3); o.fillStyle = "#fbeed2"; o.beginPath(); o.arc(20, 20, 6, -1.15, 1.95); o.quadraticCurveTo(22.6, 21.4, 22.5, 14.5); o.fill(); });
    // near leaves in the lower corners
    S.near = make(90, 40, q, (o) => { const r = k.rng(9); for (let i = 0; i < 26; i++) { const x = r() * 62, a = -1.25 + r() * 1.1 - (x < 18 ? .5 : 0), L = (14 + r() * 20) * (1 - x / 95); o.strokeStyle = i % 3 ? "#0c1c26" : "#143434"; o.lineWidth = 1.8; o.beginPath(); o.moveTo(x, 42); o.quadraticCurveTo(x + Math.cos(a) * L * .4, 40 - L * .7, x + Math.cos(a) * L, 40 + Math.sin(a) * L); o.stroke(); } });
    S.palms = palms(cx, w).filter((P) => P[5] <= 2);
    S.poles = []; for (let i = -12; i <= 12; i++) { const x = cx + (i < 0 ? -POLE + (i + 1) * 178 : POLE + (i - 1) * 178); if (i && x > -190 && x < w + 190) S.poles.push([x, i]); }
    if (cache.size > 3) cache.delete(cache.keys().next().value); cache.set(key, S); return S;
  };
  const wireY = (f, sag) => TOP + 4 * f * (1 - f) * sag;
  // where a call is after a share s of its way from the left booth to the right one
  const way = (S, s, j) => { const { cx } = S, A = cx - POLE, oy = j * 3.2, sg = 15 + j * 2.5; const a = .13; if (s < a || s > 1 - a) { const f = s < a ? s / a : (1 - s) / a, d = s < a ? -1 : 1; return [cx + d * (BOOTH + (POLE - BOOTH) * f), 90 + (TOP + oy - 90) * f + Math.sin(f * Math.PI) * 5]; } const f = (s - a) / (1 - 2 * a); return [A + f * POLE * 2, wireY(f, sg) + oy]; };

  SC["is-it-true"] = { cd: "tame-impala-the-slow-rush", song: /^is it true/i,
    back(g, W, H, u, k) { const S = get(g, W, H, u, k); g.drawImage(S.W[1], 0, 0, W, H); },
    move(g, W, H, u, k, t, p) {
      const S = get(g, W, H, u, k), { w, h, cx } = S, dusk = 1 - k.ease((p - .08) / .28), dawn = k.ease((p - .68) / .24), night = 1 - Math.max(dusk, dawn), spr = (c, x, y, a, b, al) => { if (al <= .004) return; g.globalAlpha = Math.min(1, al); g.drawImage(c, x, y, a, b); g.globalAlpha = 1; };
      g.save(); g.scale(u, u);
      spr(S.W[0], 0, 0, w, h, dusk); spr(S.W[2], 0, 0, w, h, dawn);
      spr(S.moon, cx - 38 + p * 44 - 20, 84 - Math.sin(p * 3.1) * 9 - 20, 40, 40, night);
      // far cars: two red lights going away, two white ones coming
      for (let i = 0; i < 4; i++) { const f = ((t / 13 + i * .27) % 1 + 1) % 1, out = i % 2, s = .06 + .24 * (out ? Math.pow(1 - f, 2) : f * f), a = Math.min(1, f * 6, (1 - f) * 5) * .9, x = cx + (out ? 1 : -1) * 41 * s, y = HY + 46 * s; g.fillStyle = k.col(out ? "#ff5a48" : "#fff0c8", a); for (const d of [-1, 1]) { g.beginPath(); g.arc(x + d * 8 * s, y - 3 * s, .35 + 1.6 * s, 0, 7); g.fill(); } }
      // palm crowns in the night wind
      for (let i = 0; i < S.palms.length; i++) { const P = S.palms[i], sw = Math.sin(t * .8 + P[0] * .02) * .035 + Math.sin(t * 1.9 + P[0] * .05) * .014; g.save(); g.translate(P[0] + P[4], P[1] - P[2]); g.rotate(sw); g.scale(P[3], P[3]); g.drawImage(S.crown[i % 3], -42, -30, 84, 64); g.restore(); }
      // poles and wires
      const b = k.beat(t, 118); g.fillStyle = "#171029"; for (const q of S.poles) { const x = q[0]; g.fillRect(x - 1.3, TOP - 7, 2.6, 153 - TOP + 5); g.fillRect(x - 8, TOP - 3.4, 16, 1.5); g.fillRect(x - 6, TOP + 3, 12, 1.3); for (const d of [-6.5, 0, 6.5]) g.fillRect(x + d - .7, TOP - 5.4, 1.4, 2.2); }
      g.strokeStyle = "#171029"; g.lineWidth = .75; g.beginPath(); const lay = (a, c, j, sg) => { g.moveTo(a, TOP + j * 3.2); g.quadraticCurveTo((a + c) / 2, TOP + j * 3.2 + 2 * sg, c, TOP + j * 3.2); };
      for (let i = 0; i + 1 < S.poles.length; i++) for (let j = 0; j < 3; j++) lay(S.poles[i][0], S.poles[i + 1][0], j, S.poles[i][1] === -1 ? 15 + j * 2.5 : 9 + j * 2);
      for (const d of [-1, 1]) { g.moveTo(cx + d * BOOTH, 90); g.quadraticCurveTo(cx + d * (BOOTH + POLE) / 2, (90 + TOP) / 2 + 10, cx + d * POLE, TOP + 2); } g.stroke();
      // calls: each beat one light leaves, by turns from the left and the right. Later they slow to a glow that stays over the middle.
      g.globalCompositeOperation = "lighter"; const talk = 1 - k.ease((p - .56) / .12), stay = k.ease((p - .74) / .14); let ring = [0, 0];
      const T = 5; for (let i = 0; i < T; i++) { const n = b.n - i, f = (i + b.f) / T, left = ((n % 2) + 2) % 2 === 0, j = ((n % 3) + 3) % 3, e = f, fade = Math.min(1, f * 9, (1 - f) * 9);
        if (f > .84) ring[left ? 1 : 0] += Math.sin((f - .84) / .16 * Math.PI);
        for (let m = 0; m < 9; m++) { const s = e - m * .011; if (s < 0) break; const q = way(S, left ? s : 1 - s, j), z = m ? 6.5 - m * .5 : 15; spr(S.dot, q[0] - z / 2, q[1] - z / 2, z, z, fade * talk * (m ? .6 * (1 - m / 9) : 1)); } }
      if (stay > 0) for (let i = 0; i < 25; i++) { const f = .14 + i * .03, q = [cx - POLE + f * POLE * 2, wireY(f, 17.5) + 3.2], a = stay * Math.sin((f - .1) / .8 * Math.PI) * (.55 + .3 * Math.sin(t * 1.3 - i * .7)); spr(S.dot, q[0] - 4.5, q[1] - 4.5, 9, 9, a); }
      // passing calls on the outer wires
      for (let i = 0; i + 1 < S.poles.length; i++) { if (S.poles[i][1] === -1) continue; const f = (((t * .32 + i * .37) % 1) + 1) % 1, x = S.poles[i][0] + f * 178; spr(S.dot, x - 4, wireY(f, 11) + 3.2 - 4, 8, 8, .5 * Math.min(1, f * 8, (1 - f) * 8) * (.3 + .7 * talk)); }
      const lamp = .35 + .65 * k.ease((p - .7) / .15); for (const d of [-1, 1]) spr(S.halo, cx + d * BOOTH - 46, 125 - 46, 92, 92, (.36 + .4 * night + .14 * ring[d < 0 ? 0 : 1] * talk) * (1 - .45 * stay));
      spr(S.halo, cx - 42, 151 - 9, 84, 18, .75 * stay * lamp); g.globalCompositeOperation = "source-over";
      // the two people: out of the booths in three slow walks with pauses between
      const seg = [[.575, .032, 26], [.675, .035, 34], [.79, .045, BOOTH - 7 - 60]];
      for (let n = 0; n < 2; n++) { const d = n ? 1 : -1, off = n * .014; let go = 0, amp = 0; for (const s of seg) { const x = k.cl((p - off - s[0]) / s[1], 0, 1); go += s[2] * k.ease(x); amp = Math.max(amp, Math.sqrt(4 * x * (1 - x))); }
        const x = cx + d * (BOOTH - go), tel = 1 - k.ease((p - off - .55) / .02), hold = k.ease((p - .865) / .03), inside = k.cl(1 - go / 20, 0, 1), idle = Math.sin(t * .9 + n * 2) * (1 - amp);
        g.fillStyle = k.col("#0b0720", .5); g.beginPath(); g.ellipse(x, FEET + .4, 6.5, 1.3, 0, 0, 7); g.fill(); const la = (1 - inside) * (.12 + .26 * dawn); if (la > .01) poly(g, k.col("#160c2c", la), [[x - 3, FEET], [x + 3, FEET], [x + (x - cx) * .16 + 5, FEET + 17], [x + (x - cx) * .16 - 5, FEET + 17]]);
        person(g, k, n, x + idle * .35, FEET, -d, go / 22 * Math.PI * 2 * .8, amp, tel, hold, idle);
        g.drawImage(S.front[n], cx + d * BOOTH - 24, 153 - 66, 48, 68); }
      // moths at the lit roofs
      for (let i = 0; i < 6; i++) { const d = i % 2 ? 1 : -1, a = t * (1.1 + i * .13) + i * 2; g.fillStyle = k.col("#fff0c4", (.35 + .4 * night) * (.6 + .4 * Math.sin(t * 5 + i))); g.beginPath(); g.arc(cx + d * BOOTH + Math.sin(a) * 19 + Math.sin(a * 2.3) * 5, 92 + Math.cos(a * 1.4) * 8, .65, 0, 7); g.fill(); }
      g.drawImage(S.near, -8 + Math.sin(t * .7) * .8, h - 40, 90, 40); g.save(); g.translate(w + 8 + Math.sin(t * .7 + 1) * .8, 0); g.scale(-1, 1); g.drawImage(S.near, 0, h - 38, 90, 40); g.restore();
      g.restore();
    } };
}
