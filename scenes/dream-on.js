// Original drawing; no cover art, logos, characters or lyrics.
{
  // all lengths are in units of u. The view (sky, sea, ships) is one continuous world seen through round windows.
  const HY = 112, TW = 360, CACHE = [];
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.ceil(w * q - 1e-6); c.height = Math.ceil(h * q - 1e-6); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const mod = (a, b) => ((a % b) + b) % b;
  const layout = (W, H, u) => {
    const w = W / u, h = H / u, cx = w < 480 ? Math.min(150, w * .385) : Math.min(250, w * .3), big = cx + 415 + 52 < w - 44;
    const wins = [{ x: cx, y: 88, r: 62 }]; if (cx + 163 + 26 < w - 24) wins.push({ x: cx + 163, y: 76, r: 23 }); if (big) wins.push({ x: cx + 418, y: 88, r: 50 });
    return { w, h, cx, big, wins, fl: 151 };
  };
  const line = (g, c, lw, ...p) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); };
  const poly = (g, c, ...p) => { g.fillStyle = c; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); g.fill(); };
  const rr = (g, c, x, y, w, h, r) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  const lin = (g, x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach((s) => q.addColorStop(s[0], s[1])); return q; };
  const shade = (g, x, y, rx, ry, a) => { g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, .2, 0, 0, 1); q.addColorStop(0, "rgba(8,5,12," + a + ")"); q.addColorStop(1, "rgba(8,5,12,0)"); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };

  // three masted ship sailing right, water line at y 0, about 78 wide and 62 tall. c: hull, band, trim, sail light, sail dark, line
  const ship = (g, c, keel) => {
    const masts = [[-18, 46, .84], [0, 57, 1], [17, 49, .9]];
    g.lineCap = "round"; g.globalAlpha = .6;
    masts.forEach((m) => { for (const d of [-7, -4, 4]) line(g, c[5], .35, m[0], -m[1] + 9, m[0] + d, -8); });
    line(g, c[5], .35, -18, -45, 0, -55, 17, -48, 45, -18.5); line(g, c[5], .35, 17, -36, 38, -15.6); g.globalAlpha = 1;
    line(g, c[5], 1, 24, -9, 46, -18.6);
    masts.forEach((m) => { line(g, c[5], 1.1, m[0], -8, m[0], -m[1] + 8); line(g, c[5], .6, m[0], -m[1] + 8, m[0], -m[1]); });
    // head sails and spanker
    [[19, -40, 43, -18, 24, -15], [18.5, -31, 35, -14.6, 22, -12.4]].forEach((j) => { g.fillStyle = lin(g, j[4], 0, j[2], 0, [[0, c[4]], [1, c[3]]]); g.beginPath(); g.moveTo(j[0], j[1]); g.quadraticCurveTo((j[0] + j[2]) / 2 + 3, (j[1] + j[3]) / 2 - 1, j[2], j[3]); g.quadraticCurveTo((j[2] + j[4]) / 2, j[3] + 1, j[4], j[5]); g.quadraticCurveTo(j[0] + 4, (j[1] + j[5]) / 2, j[0], j[1]); g.fill(); });
    g.fillStyle = lin(g, -34, 0, -18, 0, [[0, c[3]], [1, c[4]]]); g.beginPath(); g.moveTo(-19, -27); g.lineTo(-28, -31); g.quadraticCurveTo(-30, -22, -34, -15.5); g.lineTo(-19, -14); g.fill();
    masts.forEach((m) => { let y = -m[1] + 6; [[6, 8.6, 7], [8.6, 11.6, 9.6], [11.6, 14.4, 11.4], [14.4, 15.6, 11]].forEach((s, i) => {
      const f = m[2], a = s[0] * f / 2, b = s[1] * f / 2, y1 = y + s[2] * f - .8, x = m[0], my = (y + y1) / 2; if (y1 > -9.4) return;
      g.fillStyle = lin(g, x - b, y, x + b + 3, y1, [[0, c[4]], [.5, c[3]], [1, c[3]]]); g.beginPath(); g.moveTo(x - a, y); g.lineTo(x + a, y); g.quadraticCurveTo(x + b + 3.4, my, x + b + .8, y1); g.quadraticCurveTo(x + 1, y1 - 2.4, x - b + .8, y1); g.quadraticCurveTo(x - a + 2.8, my, x - a, y); g.fill();
      g.globalAlpha = .3; line(g, c[4], .35, x - a * .2, y + .6, x + 1.4 - b * .2, y1 - 1.6); line(g, c[4], .35, x + a * .5, y + .6, x + b * .55 + 2, y1 - 1.4); g.globalAlpha = 1;
      line(g, c[5], .6, x - a - 1, y, x + a + 1, y); y = y1 + .8; }); });
    // hull
    g.fillStyle = lin(g, 0, -13, 0, keel, [[0, c[1]], [.35, c[0]], [1, c[0]]]); g.beginPath(); g.moveTo(-31, -13.6); g.lineTo(-20, -12.6); g.lineTo(-19, -8.4); g.quadraticCurveTo(4, -6.6, 18, -8.6); g.lineTo(19, -10.4); g.lineTo(30, -12.4); g.quadraticCurveTo(26, -3, 20, keel); g.lineTo(-24, keel); g.quadraticCurveTo(-29, -3, -31, -13.6); g.fill();
    g.strokeStyle = c[2]; g.lineWidth = .8; g.beginPath(); g.moveTo(-29.6, -8.6); g.quadraticCurveTo(0, -2.8, 27, -8); g.stroke(); g.globalAlpha = .7; g.lineWidth = .5; g.beginPath(); g.moveTo(-31, -13.6); g.lineTo(-20, -12.6); g.moveTo(-19, -8.4); g.quadraticCurveTo(4, -6.6, 18, -8.6); g.moveTo(19, -10.4); g.lineTo(30, -12.4); g.stroke(); g.globalAlpha = 1;
    g.fillStyle = c[2]; for (let i = 0; i < 8; i++) g.fillRect(-21 + i * 5.4, -4 + Math.abs(i - 3.8) * -.42 + .7, 1.4, 1.3); for (let i = 0; i < 3; i++) g.fillRect(-28.6 + i * 2.6, -11.6 + i * .15, 1.3, 1.6);
  };

  // rows of round cloud heads, repeating every TW, filled down to the bottom
  const cloud = (k, q, seed, size, cols) => {
    const r = k.rng(seed), P = [];
    for (let x = 0; x < TW;) { const s = size * (.6 + r() * .8), n = 7; for (let i = 0; i < n; i++) { const f = i / (n - 1) * 2 - 1; P.push([x + f * s * 1.5, 44 - (1 - f * f) * s * .8 * (.8 + r() * .4), s * (.36 + .22 * (1 - f * f))]); } x += s * (1.5 + r() * .8); }
    const M = make(TW, 90, q, (g) => { g.beginPath(); P.forEach((b) => { for (const d of [-TW, 0, TW]) { g.moveTo(b[0] + d + b[2], b[1]); g.arc(b[0] + d, b[1], b[2], 0, 7); } }); g.fill(); g.fillRect(0, 43, TW, 50); });
    return make(TW, 90, q, (g) => { g.drawImage(M, 0, 0, TW, 90); g.globalCompositeOperation = "source-atop"; g.fillStyle = cols[0]; g.fillRect(0, 0, TW, 90);
      const T = make(TW, 90, q, () => {}), o = T.getContext("2d");
      [[1.1, 1, .8], [3, 1, .6], [6, 2, .7], [10, 2, .7]].forEach((v) => { o.globalCompositeOperation = "copy"; o.drawImage(M, 0, 0, TW, 90); o.globalCompositeOperation = "source-in"; o.fillStyle = cols[v[1]]; o.fillRect(0, 0, TW, 90); g.globalAlpha = v[2]; for (const d of [-TW, 0, TW]) g.drawImage(T, d - Math.round(v[0] * .6 * q) / q, v[0], TW, 90); });
      g.globalAlpha = 1; g.fillStyle = lin(g, 0, 40, 0, 88, [[0, k.col(cols[2], 0)], [1, cols[3]]]); g.fillRect(0, 0, TW, 90); });
  };
  const waves = (k, q, seed, cols) => make(TW, 40, q, (g) => {
    const r = k.rng(seed), f = (x) => 5 + Math.sin(x / TW * 6.2832 * 7 + seed) * 1.7 + Math.sin(x / TW * 6.2832 * 12 + seed * 2) * 1;
    g.fillStyle = lin(g, 0, 3, 0, 36, [[0, cols[0]], [1, cols[1]]]); g.beginPath(); g.moveTo(0, 40); for (let x = 0; x <= TW; x += 2) g.lineTo(x, f(x)); g.lineTo(TW, 40); g.fill();
    g.strokeStyle = cols[2]; g.lineWidth = .7; for (let i = 0; i < 74; i++) { const x = 4 + r() * (TW - 34), n = 5 + r() * 18, y = r() * r() * 20 + .6; g.globalAlpha = .16 + r() * .42; g.beginPath(); for (let z = 0; z <= n; z += 2) z ? g.lineTo(x + z, f(x + z) + y) : g.moveTo(x, f(x) + y); g.stroke(); } g.globalAlpha = 1; });

  // the attic itself, glass left empty (hole = true cuts it out)
  const room = (g, k, s, lit, hole) => {
    const { w, h, cx, fl, wins, big } = s, C = (a, b) => (lit ? b : a), r = k.rng(12);
    const W1 = C("#49343a", "#a56e58"), W2 = C("#3a2a32", "#8e5a4c"), TB = C("#5a3f3a", "#8a513c"), TD = C("#1f1620", "#59322f"), TH = C("#7583ad", "#ffd9a6"), INK = C("#130e18", "#40232a");
    g.fillStyle = lin(g, 0, 0, 0, fl, [[0, C("#1d1520", "#8a5a56")], [.5, W1], [1, W2]]); g.fillRect(0, 0, w, fl + 1);
    for (let x = 0; x < w;) { const n = 9 + r() * 6; g.fillStyle = r() < .5 ? k.col(C("#000000", "#4a2028"), .05 + r() * .13) : k.col(C("#8a7aa0", "#ffd9b0"), .02 + r() * .05); g.fillRect(x, 0, n, fl); g.fillStyle = k.col(INK, .6); g.fillRect(x, 0, .7, fl); g.fillStyle = k.col(TH, .09); g.fillRect(x + .7, 0, .5, fl);
      for (let i = 0; i < 2; i++) { const y = 20 + r() * 120; g.fillStyle = k.col(INK, .22); g.fillRect(x + 2 + r() * 5, y, .5, 8 + r() * 26); } if (r() < .3) { g.beginPath(); g.ellipse(x + n / 2, 35 + r() * 100, 1, 1.8, 0, 0, 7); g.fill(); } x += n; }
    wins.forEach((v) => { k.glow(g, v.x, v.y, v.r * 2, C("#5a76b8", "#ffc48c"), C(.42, .5)); });
    // floor
    g.fillStyle = lin(g, 0, fl, 0, h, [[0, C("#3d2a2e", "#9a6248")], [1, C("#1a121a", "#6e4138")]]); g.fillRect(0, fl, w, h - fl);
    [2.5, 6.5, 12.5, 21].forEach((d, i) => { g.fillStyle = k.col(INK, .75); g.fillRect(0, fl + d, w, .5 + i * .14); g.fillStyle = k.col(TH, C(.12, .25)); g.fillRect(0, fl + d + .6 + i * .14, w, .4); for (let x = r() * 60; x < w; x += 50 + r() * 70) { g.fillStyle = k.col(INK, .7); g.fillRect(x, fl + d, .7, [4, 6, 8.5, 12][i]); } });
    g.fillStyle = C("#3b2a2e", "#7a4638"); g.fillRect(0, fl - 5.5, w, 5.5); g.fillStyle = k.col(TH, C(.25, .5)); g.fillRect(0, fl - 5.7, w, .6); g.fillStyle = k.col("#08050c", .35); g.fillRect(0, fl, w, 1.4);
    // timber: posts with curved braces, collar beam
    const post = (x) => { g.fillStyle = k.col("#08050c", .25); g.fillRect(x + 4.5, 32, 3, fl - 32); g.fillStyle = lin(g, x - 4.5, 0, x + 4.5, 0, [[0, TB], [.7, TB], [1, TD]]); g.fillRect(x - 4.5, 28, 9, fl - 27); g.fillStyle = k.col(TH, C(.35, .7)); g.fillRect(x - 4.5, 32, .7, fl - 32); g.fillStyle = k.col(INK, .5); g.fillRect(x - 1, 50, .5, 38); g.fillRect(x + 1.6, 92, .5, 44);
      for (const d of [-1, 1]) { g.fillStyle = d < 0 ? TB : TD; g.beginPath(); g.moveTo(x + d * 4.4, 62); g.quadraticCurveTo(x + d * 9, 40, x + d * 29, 32); g.lineTo(x + d * 21, 32); g.quadraticCurveTo(x + d * 7, 36, x + d * 4.4, 50); g.fill(); g.strokeStyle = k.col(TH, C(.25, .5)); g.lineWidth = .6; g.beginPath(); g.moveTo(x + d * 4.6, 62); g.quadraticCurveTo(x + d * 9, 40, x + d * 29, 32); g.stroke(); } };
    [cx - 96, cx + 96, ...(big ? [cx + 338, cx + 500] : [])].forEach((x) => { if (x > 26 && x < w - 24) post(x); });
    for (let x = cx - 480; x < w + 30; x += 64) { poly(g, C("#221821", "#6d4038"), x - 5, 0, x + 4, 0, x + 3, 26, x - 4, 26); g.fillStyle = k.col(TH, C(.12, .3)); g.fillRect(x - 4.6, 0, .6, 25); }
    g.fillStyle = lin(g, 0, 24, 0, 33, [[0, TB], [1, TD]]); g.fillRect(0, 24, w, 8.6); g.fillStyle = k.col(INK, .4); for (let x = 0; x < w; x += 34) g.fillRect(x + r() * 20, 26 + r() * 4, 12 + r() * 16, .5); g.fillStyle = k.col(TH, C(.3, .6)); g.fillRect(0, 32, w, .7); g.fillStyle = k.col("#08050c", .28); g.fillRect(0, 32.7, w, 2.6);
    // windows
    wins.forEach((v, i) => { const e = i === 1 ? 3.6 : 6.4;
      g.fillStyle = k.col("#08050c", .4); g.beginPath(); g.arc(v.x + 1.6, v.y + 2.4, v.r + e + .8, 0, 7); g.fill();
      g.fillStyle = lin(g, v.x - v.r, v.y - v.r, v.x + v.r, v.y + v.r, [[0, C("#5d4038", "#c08058")], [1, C("#38262a", "#8a5040")]]); g.beginPath(); g.arc(v.x, v.y, v.r + e, 0, 7); g.fill();
      for (let a = 0; a < 12; a++) { const z = a * .5236 + .26, c = Math.cos(z), n = Math.sin(z); line(g, k.col(INK, .55), .5, v.x + c * v.r, v.y + n * v.r, v.x + c * (v.r + e), v.y + n * (v.r + e)); }
      g.strokeStyle = k.col(INK, .5); g.lineWidth = .8; g.beginPath(); g.arc(v.x, v.y, v.r + e * .42, 0, 7); g.stroke(); g.strokeStyle = k.col(TH, C(.5, .9)); g.lineWidth = 1.1; g.beginPath(); g.arc(v.x, v.y, v.r + .5, 0, 7); g.stroke();
      g.fillStyle = "#26304f"; g.beginPath(); g.arc(v.x, v.y, v.r, 0, 7); if (hole) { g.save(); g.beginPath(); g.rect(v.x - v.r, 0, v.r * 2, 139); g.clip(); g.beginPath(); g.arc(v.x, v.y, v.r, 0, 7); g.globalCompositeOperation = "destination-out"; g.fill(); g.restore(); } else g.fill(); });
    if (wins[1]) { const x = wins[1].x; rr(g, TB, x - 19, 101, 38, 3, .6); g.fillStyle = k.col(TH, .4); g.fillRect(x - 19, 101, 38, .6); }
    // window seat below the great window
    const seat = (x, n) => { shade(g, x, fl + 14, n + 14, 6, .75); g.fillStyle = lin(g, 0, 143, 0, fl + 12, [[0, C("#3a282c", "#94583f")], [1, C("#20161e", "#623630")]]); g.fillRect(x - n + 3, 143, n * 2 - 6, fl + 13 - 143); const m = Math.round(n / 22); for (let i = 0; i < m; i++) { const pw = (n * 2 - 12) / m, px = x - n + 6 + i * pw; rr(g, k.col(INK, .55), px + 2, 148.4, pw - 4, 11, .6); rr(g, C("#2f2128", "#824b3b"), px + 3, 149.4, pw - 6, 9.6, .4); g.fillStyle = k.col(TH, C(.16, .35)); g.fillRect(px + 3, 158.6, pw - 6, .5); g.fillStyle = C("#8a6a48", "#f0bd74"); g.beginPath(); g.arc(px + pw / 2, 151.6, .9, 0, 7); g.fill(); }
      rr(g, lin(g, 0, 138.6, 0, 143.6, [[0, C("#6d5250", "#dca070")], [.45, C("#52393a", "#b87450")], [1, TD]]), x - n, 138.6, n * 2, 5, 1); g.fillStyle = k.col("#08050c", .35); g.fillRect(x - n + 3, 143.6, n * 2 - 6, 1.6); };
    seat(cx, 82);
    // trunk with globe and books, basket of rolled charts
    const books = (x, y, list) => list.forEach((b) => { y -= b[1]; rr(g, k.mix(b[2], C("#1c1522", "#e09868"), C(.5, .22)), x - b[0] / 2 + b[3], y, b[0], b[1] - .25, .5); g.fillStyle = k.col(C("#b8a890", "#ffe6bc"), C(.4, .8)); g.fillRect(x + b[0] / 2 + b[3] - 1.6, y + .6, 1.6, b[1] - 1.4); g.fillStyle = k.col("#e0b060", .5); g.fillRect(x - b[0] / 2 + b[3] + 2, y + .4, .6, b[1] - 1); });
    const trunk = (x, y, n, t) => { shade(g, x + 2, y, n + 8, 4, .75); rr(g, lin(g, 0, y - t, 0, y, [[0, C("#4a3a48", "#a2604c")], [.3, C("#33283a", "#7e4844")], [1, C("#1e1624", "#55303a")]]), x - n, y - t, n * 2, t, 2); g.fillStyle = k.col(INK, .7); g.fillRect(x - n, y - t * .68, n * 2, .8); for (const d of [-.62, .5]) { g.fillStyle = C("#5d4436", "#c08050"); g.fillRect(x + n * d, y - t, 3.4, t); g.fillStyle = k.col(TH, .4); g.fillRect(x + n * d, y - t, .5, t); } rr(g, C("#a07c50", "#f6c67c"), x - 2, y - t * .74, 4, 4, .7); g.fillStyle = k.col(TH, C(.4, .8)); g.fillRect(x - n + 1.5, y - t, n * 2 - 3, .7); };
    const tx = cx + 158; if (tx + 34 < w) { trunk(tx, 164, 32, 25);
      const gx = tx - 13, gy = 123; shade(g, gx, 139, 11, 1.6, .6); line(g, C("#8a6844", "#dca05c"), 1.2, gx, 139, gx, 133); rr(g, C("#6d5038", "#b87a48"), gx - 6, 137.4, 12, 1.8, .8); g.fillStyle = lin(g, gx - 9, gy - 8, gx + 9, gy + 8, [[0, C("#7d95b0", "#bcd0c4")], [.5, C("#41597c", "#6f98a0")], [1, C("#20294a", "#3e5c74")]]); g.beginPath(); g.arc(gx, gy, 10, 0, 7); g.fill(); g.save(); g.clip(); g.fillStyle = C("#8a7a5c", "#e8bc7c"); [[-5, -4, 4.5, 3], [-3, 3, 2.4, 4.5], [5, -2, 3.4, 5.4], [7, 6, 3, 2]].forEach((b) => { g.beginPath(); g.ellipse(gx + b[0], gy + b[1], b[2], b[3], .4, 0, 7); g.fill(); }); g.fillStyle = k.col("#0c0a1c", .42); g.beginPath(); g.arc(gx, gy, 12, 0, 7); g.arc(gx - 4.6, gy - 4, 11.6, 0, 7, true); g.fill(); g.restore(); g.strokeStyle = C("#a88250", "#ffc878"); g.lineWidth = 1; g.beginPath(); g.arc(gx, gy, 11.6, -1.9, 1.75); g.stroke();
      books(tx + 14, 139, [[24, 4, "#7a3038", 0], [21, 3.4, "#31506a", 1], [22, 4.2, "#8a6a34", -1.5], [16, 3, "#4a5a44", 1]]); }
    const bx = cx + 212; if (bx + 14 < w) { shade(g, bx, 167, 17, 3.4, .75); [[-5, -46, -.14, "#a08c70"], [3, -50, .1, "#b8a282"], [0, -40, -.02, "#8d7a68"], [6, -36, .24, "#a8946f"]].forEach((c) => { g.save(); g.translate(bx + c[0] * .6, 160); g.rotate(c[2]); g.fillStyle = lin(g, -2, 0, 2, 0, [[0, k.mix(c[3], C("#4a4866", "#ffe2b4"), .5)], [1, k.mix(c[3], C("#1c1624", "#6e3a34"), .6)]]); g.fillRect(-2, c[1], 4, -c[1]); g.fillStyle = k.mix(c[3], C("#2a2030", "#8a4a3a"), .5); g.beginPath(); g.ellipse(0, c[1], 2, .9, 0, 0, 7); g.fill(); g.restore(); }); poly(g, lin(g, bx - 11, 0, bx + 11, 0, [[0, C("#6a4e3e", "#cc8c58")], [1, C("#2c1e24", "#7a4438")]]), bx - 11.5, 143, bx + 11.5, 143, bx + 9, 167, bx - 9, 167); for (let i = 0; i < 5; i++) { g.fillStyle = k.col(INK, .35); g.fillRect(bx - 11 + i * .4, 146 + i * 4.4, 22 - i * .8, .7); } for (let i = -3; i < 4; i++) line(g, k.col(INK, .25), .5, bx + i * 3.2, 143, bx + i * 2.6, 167); rr(g, C("#7a5c48", "#e0a068"), bx - 12.4, 141.6, 24.8, 2.6, 1.2); }
    // coil of rope on the left post and a stack of cases
    const lx = Math.max(cx - 96, 30); g.lineWidth = 1.3; for (let i = 0; i < 5; i++) { g.strokeStyle = i % 2 ? C("#5c4a42", "#b98458") : C("#85705a", "#eebc80"); g.beginPath(); g.ellipse(lx + .5, 85 + i * .7, 5.4 + i * .75, 12 + i * .8, .04, 0, 7); g.stroke(); } rr(g, C("#9a7c58", "#f0bf7c"), lx - .8, 70, 2.6, 4.6, 1);
    const sx = w < 480 ? cx - 118 : cx - 150; trunk(sx, 168, 24, 17); trunk(sx - 3, 151, 18, 12); books(sx - 4, 139, [[20, 3.6, "#36566a", 1], [17, 3, "#80383c", -1]]);
    if (cx > 232) { // rocking chair at the far left, framed sea picture above the cases
      g.save(); g.translate(cx - 201, 0); g.lineCap = "round"; g.lineJoin = "round"; const a = C("#8a6552", "#c47e50"), b = C("#543a3c", "#7e4638"), e = k.col(TH, C(.7, .8)), bar = (c, n, ...z) => { line(g, c, n, ...z); };
      shade(g, 0, 168, 32, 3.4, .8);
      for (const o of [[3, -1.6, b], [0, 0, a]]) { g.save(); g.translate(o[0], o[1]); g.strokeStyle = o[2]; g.lineWidth = 2.2; g.beginPath(); g.moveTo(-27, 161); g.quadraticCurveTo(-2, 174, 25, 160); g.stroke(); bar(o[2], 2, -13, 146, -15, 165.6); bar(o[2], 2, 13, 146, 15, 164.6); bar(o[2], 1.3, -14, 156, 14, 156); bar(o[2], 2.4, -13, 147, -21, 104); bar(o[2], 1.7, 13, 146, 14, 131); bar(o[2], 2.4, -16.6, 130, 17, 131); g.restore(); }
      poly(g, b, -20, 106, -16.6, 105, -9.6, 143, -13, 145); for (const y of [109, 118, 127, 136]) bar(a, 1.5, -20 + (y - 106) * .19, y, -16.4 + (y - 106) * .19, y - .6);
      rr(g, a, -15, 144.6, 31, 3, 1.2); g.fillStyle = e; g.fillRect(-13, 144.6, 28, .6); bar(e, .6, -14, 129.2, 17, 130.1); bar(e, .6, -19.7, 105, -14.5, 133); g.strokeStyle = e; g.lineWidth = .6; g.beginPath(); g.moveTo(2, 166.4); g.quadraticCurveTo(14, 165.6, 25, 159); g.stroke();
      g.fillStyle = lin(g, -12, 0, 13, 0, [[0, C("#7a3a48", "#c05a54")], [1, C("#b0606a", "#ee8a72")]]); g.beginPath(); g.roundRect(-11, 140, 24, 5, 2.4); g.fill(); g.fillStyle = e; g.fillRect(-8, 140.2, 18, .5); // cushion
      g.fillStyle = lin(g, -26, 0, -10, 0, [[0, C("#4c4a6c", "#8c7c8c")], [1, C("#8c8cb4", "#e4c8b0")]]); g.beginPath(); g.moveTo(-23, 103); g.quadraticCurveTo(-20, 100.6, -16.4, 103); g.lineTo(-11.4, 128); g.quadraticCurveTo(-14, 130, -16.6, 128.4); g.quadraticCurveTo(-20, 131, -25, 129); g.quadraticCurveTo(-22.4, 116, -23, 103); g.fill(); g.strokeStyle = k.col(C("#d4c8dc", "#fff0d8"), .5); g.lineWidth = .7; for (const y of [121, 124]) { g.beginPath(); g.moveTo(-23.6, y); g.quadraticCurveTo(-18, y + 2, -12.4, y - .6); g.stroke(); } for (let i = 0; i < 7; i++) bar(C("#7a789c", "#d0b4a4"), .5, -24.4 + i * 1.9, 128.6, -24.7 + i * 1.9, 132); // shawl
      g.restore();
      const px = cx - 150; rr(g, k.col("#08050c", .4), px - 18, 62, 40, 28, 1); rr(g, C("#7a5c3c", "#e4a45c"), px - 20, 60, 40, 28, 1); g.fillStyle = lin(g, 0, 63, 0, 85, [[0, C("#4a5478", "#e8b09c")], [.6, C("#8a8aa0", "#ffe0b0")], [.62, C("#34486a", "#88908c")], [1, C("#1e2a48", "#5a6a78")]]); g.fillRect(px - 17, 63, 34, 22); poly(g, C("#c0b8b0", "#fff4dc"), px + 3, 66, px + 3, 76, px + 10, 76); poly(g, C("#1e1a2a", "#5a3038"), px - 3, 77, px + 11, 77, px + 8, 80, px, 80); }
    if (cx + 330 < w - 20) { // low bookcase with a small chart above it
      const x = cx + 278, y0 = 112; shade(g, x, 164, 48, 4, .75); g.fillStyle = TD; g.fillRect(x - 40, y0, 80, 51); g.fillStyle = k.col("#08050c", .5); g.fillRect(x - 37, y0 + 4, 74, 20); g.fillRect(x - 37, y0 + 27, 74, 21); const pal = ["#7a3038", "#31506a", "#8a6a34", "#4a5a44", "#69405a", "#a08c70"]; for (const [y, H1] of [[y0 + 24, 17], [y0 + 48, 18]]) for (let z = x - 36; z < x + 30;) { const n = 2.6 + r() * 3, hh = H1 * (.68 + r() * .28); if (r() < .1) { z += 7; continue; } g.fillStyle = lin(g, z, 0, z + n, 0, [[0, k.mix(pal[Math.floor(r() * 6)], C("#4a4c70", "#ffc488"), .3)], [1, k.mix(pal[Math.floor(r() * 6)], C("#18121e", "#5a2c30"), .55)]]); g.fillRect(z, y - hh, n - .4, hh); g.fillStyle = k.col("#e0b060", .45); g.fillRect(z + .4, y - hh * .8, n - 1.2, .7); z += n; }
      rr(g, TB, x - 42, y0 - 3, 84, 4.4, .8); g.fillStyle = k.col(TH, C(.4, .8)); g.fillRect(x - 42, y0 - 3, 84, .7); g.fillStyle = TB; g.fillRect(x - 40, y0, 3, 52); g.fillRect(x + 37, y0, 3, 52); g.fillRect(x - 38, y0 + 24, 76, 3); g.fillRect(x - 40, y0 + 48, 80, 4);
      // brass telescope on its little stand, jar
      line(g, C("#5d4436", "#a86a44"), 1.3, x - 18, 109, x - 12, 98, x - 6, 109); g.save(); g.translate(x - 12, 97); g.rotate(-.38); g.fillStyle = lin(g, 0, -3, 0, 3, [[0, C("#c8a874", "#ffe0a0")], [.5, C("#8a6440", "#d8944c")], [1, C("#3c2828", "#84482c")]]); g.fillRect(-16, -1.7, 12, 3.4); g.fillRect(-4, -2.4, 12, 4.8); g.fillRect(8, -3.1, 12, 6.2); g.restore(); rr(g, C("#4c6480", "#a8c0b0"), x + 18, 99, 9, 10, 2); g.fillStyle = k.col(TH, .5); g.fillRect(x + 19.4, 101, .8, 6);
      rr(g, k.col("#08050c", .35), x - 19, 52, 42, 30, .5); rr(g, C("#6d6256", "#eacb98"), x - 21, 50, 42, 30, .5); g.strokeStyle = C("#3e3a4c", "#a86c50"); g.lineWidth = .7; g.beginPath(); g.moveTo(x - 17, 70); g.quadraticCurveTo(x - 10, 56, x - 2, 62); g.quadraticCurveTo(x + 4, 68, x - 1, 76); g.moveTo(x + 7, 54); g.quadraticCurveTo(x + 8, 66, x + 17, 72); g.stroke(); g.save(); g.beginPath(); g.rect(x - 19, 52, 38, 26); g.clip(); g.globalAlpha = .5; g.lineWidth = .3; for (let i = 0; i < 16; i++) { const z = i * .3927; g.beginPath(); g.moveTo(x + 7, 71); g.lineTo(x + 7 + Math.cos(z) * 50, 71 + Math.sin(z) * 50); g.stroke(); } g.globalAlpha = .4; g.fillStyle = C("#8a6a4c", "#d08a58"); g.beginPath(); g.moveTo(x - 19, 72); g.lineTo(x - 17, 70); g.quadraticCurveTo(x - 10, 56, x - 2, 62); g.quadraticCurveTo(x + 4, 68, x - 1, 78); g.lineTo(x - 19, 78); g.fill(); g.beginPath(); g.moveTo(x + 7, 52); g.quadraticCurveTo(x + 8, 66, x + 19, 72); g.lineTo(x + 19, 52); g.fill(); g.restore(); g.strokeStyle = C("#3e3a4c", "#a86c50"); g.lineWidth = .4; g.strokeRect(x - 19, 52, 38, 26); rr(g, TB, x - 22.5, 49, 45, 1.8, .8); rr(g, TB, x - 22.5, 79.4, 45, 1.8, .8); }
    if (big) { // far window seat
      seat(cx + 418, 62);
      const x = cx + 545, y = 84; if (x + 40 < w) { // old ship's wheel on the wall, small cask below
        const wheel = (dx, dy, c, m) => { g.lineCap = "round"; for (let i = 0; i < 8; i++) { const z = i * .7854 + .2, X = Math.cos(z), Y = Math.sin(z); line(g, c, 1.7, x + dx + X * 4, y + dy + Y * 4, x + dx + X * 18, y + dy + Y * 18); line(g, c, 2.5, x + dx + X * 20, y + dy + Y * 20, x + dx + X * 24, y + dy + Y * 24); } g.strokeStyle = c; g.lineWidth = 3.6; g.beginPath(); g.arc(x + dx, y + dy, 16.5, 0, 7); g.stroke(); g.fillStyle = m; g.beginPath(); g.arc(x + dx, y + dy, 4.6, 0, 7); g.fill(); };
        wheel(1.8, 2.6, k.col("#08050c", .32), k.col("#08050c", .32)); wheel(0, 0, C("#6f4e44", "#b46e46"), C("#6f4e44", "#b46e46")); g.strokeStyle = k.col(TH, C(.5, .8)); g.lineWidth = .6; g.beginPath(); g.arc(x, y, 18.1, 2.4, 5.2); g.stroke(); g.strokeStyle = k.col(INK, .5); g.beginPath(); g.arc(x, y, 14.6, 0, 7); g.stroke(); g.fillStyle = C("#a88250", "#f6c67c"); g.beginPath(); g.arc(x, y, 2.4, 0, 7); g.fill();
        const by = 167; shade(g, x, by, 21, 3.4, .75); g.fillStyle = lin(g, x - 15, 0, x + 15, 0, [[0, C("#6a4a42", "#c07c50")], [.4, C("#523836", "#a0603f")], [1, C("#241820", "#5e3432")]]); g.beginPath(); g.moveTo(x - 12, by - 33); g.quadraticCurveTo(x - 17.5, by - 16, x - 12, by); g.quadraticCurveTo(x, by + 2.4, x + 12, by); g.quadraticCurveTo(x + 17.5, by - 16, x + 12, by - 33); g.fill();
        g.strokeStyle = k.col(INK, .45); g.lineWidth = .6; for (const f of [-.66, -.3, .08, .46, .8]) { g.beginPath(); g.moveTo(x + 12 * f, by - 32); g.quadraticCurveTo(x + 17.5 * f, by - 16, x + 12 * f, by + 1); g.stroke(); } for (const [z, n] of [[-27, 13.4], [-22, 14], [-9, 14.2], [-4, 13.2]]) { g.strokeStyle = C("#77748e", "#e0ac74"); g.lineWidth = 1.5; g.beginPath(); g.moveTo(x - n, by + z); g.quadraticCurveTo(x, by + z + 3, x + n, by + z); g.stroke(); }
        g.fillStyle = C("#7a5a50", "#d89460"); g.beginPath(); g.ellipse(x, by - 33, 12, 2.2, 0, 0, 7); g.fill(); g.strokeStyle = k.col(TH, .5); g.lineWidth = .5; g.stroke(); } }
    // sloping roof at both ends
    for (const d of [0, 1]) { g.save(); if (d) { g.translate(w, 0); g.scale(-1, 1); } const e = Math.min(60, w * .13); poly(g, k.col("#08050c", .3), 0, 0, e + 6, 0, 0, 112); poly(g, lin(g, 0, 0, e * .8, 40, [[0, C("#150f18", "#4c2c30")], [1, C("#2c2027", "#7e4c40")]]), 0, 0, e, 0, 0, 100); for (let i = 1; i < 4; i++) line(g, k.col(INK, .6), .7, e * i / 4, 0, 0, 25 * i); poly(g, TB, e, 0, e + 7, 0, 0, 112, 0, 100); line(g, k.col(TH, C(.25, .6)), .7, e + 7, 0, 0, 112); g.restore(); }
    g.fillStyle = lin(g, 0, 0, w, 0, [[0, k.col("#0a0710", C(w > 700 ? .42 : .6, .28))], [Math.min(.3, 90 / w), k.col("#0a0710", 0)], [1 - Math.min(.3, 90 / w), k.col("#0a0710", 0)], [1, k.col("#0a0710", C(.62, .28))]]); g.fillRect(0, 0, w, h);
  };
  // things in front of the glass: bars, model ship on its stand, candle dish
  const front = (g, k, s, lit) => {
    const C = (a, b) => (lit ? b : a), cx = s.cx;
    s.wins.forEach((v, i) => { const n = i === 1 ? 1.5 : 2.4; g.fillStyle = C("#2c1f28", "#7c4838"); g.fillRect(v.x - n / 2, v.y - v.r, n, i ? v.r * 2 : 112); g.fillRect(v.x - v.r, v.y - n / 2, v.r * 2, n); g.fillStyle = k.col(C("#93a8d8", "#ffe4b4"), .6); g.fillRect(v.x + n / 2 - .5, v.y - v.r, .5, i ? v.r * 2 : 112); g.fillRect(v.x - v.r, v.y - n / 2, v.r * 2, .5); });
    if (s.big) { const x = cx + 418; poly(g, C("#6a4438", "#c87850"), x + 26, 128, x + 40, 128, x + 37.6, 138.6, x + 28.4, 138.6); g.fillStyle = k.col(C("#7583ad", "#ffd9a6"), .45); g.fillRect(x + 26, 128, 14, .7); for (let i = 0; i < 9; i++) { const z = -2.7 + i * .29; g.fillStyle = C(i % 2 ? "#3c5a58" : "#2c4448", i % 2 ? "#8ea066" : "#5f7a50"); g.save(); g.translate(x + 33, 128); g.rotate(z); g.beginPath(); g.ellipse(9 + i % 3 * 2, 0, 8, 1.9, 0, 0, 7); g.fill(); g.restore(); } }
    const x = cx - 27; shade(g, x, 140.4, 32, 2.2, .7); g.fillStyle = C("#4a302a", "#a4623e"); for (const d of [-11.5, 11]) poly(g, C("#4a302a", "#a4623e"), x + d - 4, 137.6, x + d + 4, 137.6, x + d + 2.4, 131, x + d - 2.4, 131); rr(g, C("#6b4836", "#d08a54"), x - 23, 137, 46, 3, .8); g.fillStyle = k.col(C("#ffc27a", "#fff0c8"), .6); g.fillRect(x - 22, 137, 44, .6);
    g.save(); g.translate(x, 132.4); g.scale(.82, .82); ship(g, C(["#4a2a24", "#8a5638", "#d8a058", "#e6cfa6", "#8f7468", "#33202a"], ["#8a4630", "#c87c4a", "#ffd890", "#f0c896", "#b8785c", "#5a2c28"]), 3); g.restore();
    const c = cx + 62; shade(g, c, 140.2, 13, 1.8, .7); g.fillStyle = C("#8a6440", "#e4a458"); g.beginPath(); g.ellipse(c, 138.4, 9, 1.9, 0, 0, 7); g.fill(); g.fillStyle = C("#4a3028", "#a0603c"); g.beginPath(); g.ellipse(c, 138, 6.6, 1.1, 0, 0, 7); g.fill(); g.strokeStyle = C("#a87c4c", "#f4bc6c"); g.lineWidth = 1.1; g.beginPath(); g.arc(c + 10.4, 137, 2.2, 0, 7); g.stroke();
  };
  const build = (W, H, u, q, k) => {
    const s = layout(W, H, u), { w, h, cx } = s, S = { key: [W, H, u, q].join(), s, w, h };
    const x0 = 0, vh = 156, view = (st, sea, stars) => make(w, vh, Math.min(q, 2), (g) => { g.fillStyle = lin(g, 0, 20, 0, HY, st); g.fillRect(0, 0, w, HY); if (stars) { const r = k.rng(77); for (let i = 0; i < w * .5; i++) { const y = 24 + r() * 74; g.fillStyle = k.col("#dfe8ff", (.2 + r() * .7) * (1 - (y - 24) / 90)); const z = .5 + r() * .7; g.fillRect(r() * w, y, z, z); } } g.fillStyle = lin(g, 0, HY, 0, vh, sea); g.fillRect(0, HY, w, vh - HY); });
    S.A = view([[0, "#28305a"], [.55, "#5a6496"], [1, "#a29cc0"]], [[0, "#7d86b0"], [1, "#3a4470"]], true);
    S.B = view([[0, "#101a44"], [.5, "#27417e"], [.85, "#5878b4"], [1, "#86a4d2"]], [[0, "#5f82be"], [.2, "#2f4f8c"], [1, "#14234e"]], true);
    S.C = view([[0, "#7ea2cc"], [.4, "#d3b4c4"], [.75, "#ffc7a4"], [1, "#ffe6b4"]], [[0, "#ffd6a8"], [.22, "#e59a94"], [1, "#8a668c"]]);
    const night = ["#dfe6ff", "#8796c8", "#5564a0", "#333f74"], n2 = ["#b4bfe8", "#6f7db4", "#48568e", "#2c3666"], dawn = ["#fff6de", "#ffd0b4", "#eaa09c", "#d88c96"], qq = Math.round(Math.min(q, 2.2) * TW) / TW, pad = (c) => make(TW + 130, c.height / qq, qq, (g) => { g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c, 0, 0); g.drawImage(c, c.width, 0); });
    S.c1 = cloud(k, qq, 4, 13, n2); S.c2 = cloud(k, qq, 9, 20, night); S.c3 = cloud(k, qq, 15, 9, dawn);
    S.w1 = waves(k, qq, 2, ["#416aa8", "#1f3a74", "#c4d8fa"]); S.w2 = waves(k, qq, 5, ["#294b88", "#122250", "#9cb8ec"]); S.d1 = waves(k, qq, 2, ["#e29a96", "#a87494", "#fff0c4"]); S.d2 = waves(k, qq, 5, ["#b4788e", "#6a4e7c", "#ffd8b0"]); for (const n of ["c1", "c2", "c3", "w1", "w2", "d1", "d2"]) S[n] = pad(S[n]); S.qq = qq;
    const sh = (c) => make(90, 66, q, (g) => { g.translate(38, 61); ship(g, c, 4); });
    S.sn = sh(["#141c40", "#2a3a6c", "#ffcf88", "#dbe6ff", "#6a80b8", "#0f1634"]); S.sd = sh(["#6a3a50", "#94566a", "#ffe0a0", "#fff8e6", "#f0b49c", "#5a3048"]);
    S.dawn = make(w, h, Math.min(q, 2), (g) => room(g, k, s, 1, true));
    S.fx = cx - 90; const fw = (s.wins[2] ? s.wins[2].x + 60 : s.wins[1] ? s.wins[1].x + 30 : cx + 80) - S.fx; S.fw = fw; [S.f0, S.f1] = [0, 1].map((l) => make(fw, 146, q, (g) => { g.translate(-S.fx, 0); front(g, k, s, l); }));
    const gl = (c, r) => make(100, 100, 1.5, (g) => k.glow(g, 50, 50, 50, c, 1, false));
    S.warm = gl("#ffa64a"); S.cool = gl("#a8c4ff"); S.gold = gl("#ffe2a0");
    S.moon = make(30, 30, q, (g) => { g.translate(15, 15); g.fillStyle = "#f4f3ea"; g.beginPath(); g.arc(0, 0, 11, 0, 7); g.fill(); g.clip(); g.fillStyle = "rgba(168,180,214,.26)"; [[-4, -3, 3.6], [2.5, -5, 2.2], [3, 3, 4], [-3.5, 5, 2.2], [7, -1, 1.6]].forEach((m) => { g.beginPath(); g.arc(m[0], m[1], m[2], 0, 7); g.fill(); }); });
    // light falling in: one beam per window, slanting down to the right
    S.beam = make(w, h, 1, (g) => { s.wins.forEach((v, i) => { const L = h - v.y, sl = .62, n = v.r; g.save(); g.globalCompositeOperation = "lighter"; for (let j = 0; j < 7; j++) { const f = 1 - j * .13; g.fillStyle = lin(g, v.x, v.y - n, v.x + L * sl, h, [[0, "rgba(255,206,146,.02)"], [.3, "rgba(255,206,146,.075)"], [1, "rgba(255,190,130,.012)"]]); g.beginPath(); g.moveTo(v.x - n * .5 * f, v.y + n * .8 * f); g.lineTo(v.x + n * .62 * f, v.y - n * .78 * f); g.lineTo(v.x + n * 1.05 * f + L * sl * 1.3, h); g.lineTo(v.x - n * .55 * f + L * sl * .8, h); g.fill(); } g.restore(); });
      // the beams begin at the glass, not on it
      g.globalCompositeOperation = "destination-out"; s.wins.forEach((v) => { g.save(); g.beginPath(); g.rect(0, 0, w, 139); g.clip(); const c = g.createRadialGradient(v.x, v.y, v.r, v.x, v.y, v.r + 26); c.addColorStop(0, "#000"); c.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = c; g.beginPath(); g.arc(v.x, v.y, v.r + 26, 0, 7); g.fill(); g.restore(); }); });
    return S;
  };
  const glowAt = (g, c, x, y, r, a) => { if (a > .004) { g.globalAlpha = Math.min(1, a); g.drawImage(c, x - r, y - r, r * 2, r * 2); } };
  SC["dream-on"] = {
    cd: "aerosmith-devil-s-got-a-new-disguise", song: /^dream on/i,
    back(g, W, H, u, k) { g.save(); g.scale(u, u); room(g, k, layout(W, H, u), 0, false); g.restore(); },
    move(g, W, H, u, k, t, p) {
      const q = Math.max(1, Math.min(4.5, Math.round((g.getTransform().a || 1) * u * 100) / 100)), key = [W, H, u, q].join(); let S = CACHE.find((c) => c.key === key); if (!S) { S = build(W, H, u, q, k); CACHE.push(S); if (CACHE.length > 2) CACHE.shift(); }
      p = k.cl(p, 0, 1); const { s, w, h } = S, { cx, wins } = s, ez = (a, b) => k.ease((p - a) / (b - a)), a = ez(.1, .42), d = ez(.66, .9), sun = ez(.68, 1), b = k.beat(t, 80);
      g.save(); g.scale(u, u);
      const mx = cx + 27, my = 74 - 20 * ez(0, .55) + 6 * d, sx = cx + 26, sy = HY + 10 - 50 * sun, moonA = 1 - ez(.7, .84), span = w + 200, cloudA = 1 - ez(.24, .44);
      const strip = (img, v, off, y, hh, al, x0, x1) => { if (al <= .004) return; g.globalAlpha = al; g.drawImage(img, mod(x0 - t * v - off, TW) * S.qq, 0, (x1 - x0) * S.qq, img.height, x0, y, x1 - x0, hh); };
      const ships = (x0, x1, near, main) => { const gap = near ? 98 : 66, n = Math.max(2, Math.round(span / gap)), sp = span / n, v = near ? 3.4 : 1.5, z = near ? .66 - .06 * d : .27; for (let i = 0; i < n; i++) { const x = mod(t * v + i * sp + (near ? 20 : 62) + (i % 2) * 14, span) - 100, sc = z * (1 - (i % 3) * .1), al = k.ease(a * 2.2 - .9 - (i % 3) * .12) * (main ? k.ease((x - cx - (near ? 4 : 2)) / 26) : 1); if (al <= .004 || x + 50 * sc < x0 || x - 40 * sc > x1) continue;
        const y = near ? HY + 9 - 4 * d + Math.sin(t * .8 + i * 2) * .8 : HY + 1.2; g.save(); g.translate(x, y); if (near) g.rotate(Math.sin(t * .62 + i * 1.7) * .018); g.scale(sc, sc); const sa = al * (near ? 1 - .2 * d : .72); if (d < 1) { g.globalAlpha = sa * (1 - d) / (1 - sa * d); g.drawImage(S.sn, -38, -61, 90, 66); } if (d > 0) { g.globalAlpha = sa * d; g.drawImage(S.sd, -38, -61, 90, 66); } g.restore(); } };
      for (let i = 0; i < wins.length; i++) { const v = wins[i], x0 = v.x - v.r - 1, x1 = v.x + v.r + 1, y0 = v.y - v.r - 1, n = x1 - x0;
        g.save(); g.beginPath(); g.rect(x0, y0, n, 139 - y0); g.clip(); g.beginPath(); g.arc(v.x, v.y, v.r + .3, 0, 7); g.clip();
        const V = (c, al) => { if (al <= .004) return; const z = c.width / w, hh = Math.min(155 - y0, n); g.globalAlpha = al; g.drawImage(c, x0 * z, y0 * z, n * z, hh * z, x0, y0, n, hh); };
        if (d < 1) { if (a < 1) V(S.A, 1); V(S.B, a); } V(S.C, d);
        if (!i && moonA > 0) { glowAt(g, S.cool, mx, my, 44 + a * 14, moonA * .55); g.globalAlpha = moonA; g.drawImage(S.moon, mx - 15, my - 15, 30, 30); }
        if (sun > 0) { glowAt(g, S.gold, sx, sy, 92, sun * .8); if (!i) { g.globalAlpha = Math.min(1, sun * 3); g.fillStyle = "#fffbe8"; g.beginPath(); g.arc(sx, sy, 9.5, 0, 7); g.fill(); } }
        // clouds that sink and flatten into water; rosy ones come back low in the morning
        strip(S.c3, .9, 40, HY - 35 + (1 - d) * 7, 70, d * .8, x0, x1);
        if (cloudA > 0) strip(S.c1, 1.7, 90, HY - 50 + a * 34, 90 - a * 40, cloudA, x0, x1);
        // open water
        const wa = Math.max(a, d); if (wa > 0) { const c = S.B; if (d < 1) { const z = c.width / w; g.globalAlpha = wa * (1 - d * .2); g.drawImage(c, x0 * z, HY * z, n * z, 43 * z, x0, HY, n, 43); } if (d > 0) { const z = S.C.width / w; g.globalAlpha = d; g.drawImage(S.C, x0 * z, HY * z, n * z, 43 * z, x0, HY, n, 43); } }
        if (i !== 1) ships(x0, x1, false, !i);
        if (!i) { const lx = mx + (sx - mx) * d; g.fillStyle = k.mix("#eaf1ff", "#fff4c8", d); const ga = a * Math.max(moonA, k.ease((sun - .25) * 2)); if (ga > 0) for (let j = 0; j < 30; j++) { const f = j / 30, y = HY + 1 + f * f * 32, ww = 2 + f * 9, o = Math.sin(j * 2.4 + t * .5) * (2 + f * 11); g.globalAlpha = ga * (.3 + .5 * Math.pow(.5 + .5 * Math.sin(t * (1.3 + j % 5 * .22) + j * 1.9), 2)); g.fillRect(lx + o - ww / 2, y, ww, .5 + f * .6); } }
        const y1 = 119 + Math.sin(t * .7) * .8, y2 = 129 + Math.sin(t * .55 + 1) * 1.3;
        if (i !== 1) ships(x0, x1, true, !i);
        if (!i && wa > 0) { g.save(); g.translate(cx - 34, HY + 1); g.scale(1, .3); glowAt(g, S.cool, 0, 0, 60, wa * (1 - d) * .5); glowAt(g, S.gold, 0, 0, 60, d * .5); g.restore(); }
        if (d < 1) strip(S.w1, 2.6, 0, y1, 40, a, x0, x1); strip(S.d1, 2.6, 0, y1, 40, d, x0, x1);
        if (d < 1) strip(S.w2, -3.6, 150, y2, 40, a, x0, x1); strip(S.d2, -3.6, 150, y2, 40, d, x0, x1);
        if (cloudA > 0) strip(S.c2, 3.4, 10, HY - 26 + a * 34, 90 - a * 30, cloudA, x0, x1);
        if (d > .1 && i !== 1) { g.strokeStyle = "#7a5068"; g.lineWidth = .9; for (let j = 0; j < 4; j++) { const x = v.x - v.r + mod(t * (3 + j * .3) + j * 34, v.r * 2 + 30) - 10, y = v.y - 30 + j * 6 + Math.sin(t * .6 + j) * 3, f = Math.sin(t * (4 + j * .4) + j * 2) * 1.5; g.globalAlpha = (d - .1) / .9; g.beginPath(); g.moveTo(x - 4, y - f); g.quadraticCurveTo(x - 1.6, y - 1.6, x, y); g.quadraticCurveTo(x + 1.6, y - 1.6, x + 4, y - f); g.stroke(); } }
        g.restore(); }
      // room turns to morning
      if (d > 0) { g.globalAlpha = d; g.drawImage(S.dawn, 0, 0, S.dawn.width / Math.min(q, 2), S.dawn.height / Math.min(q, 2)); }
      // light on the floor
      g.globalCompositeOperation = "lighter"; const fl = (c, r, g1, al) => { if (al <= 0) return; for (const v of wins) { if (v.r < 30) continue; g.save(); g.translate(v.x + 34, 172); g.scale(1, .13); glowAt(g, c, 0, 0, v.r * 1.7, al); g.restore(); } }; fl(S.cool, 0, 0, (.28 + .2 * a) * (1 - d)); fl(S.gold, 0, 0, d * .5);
      if (d > 0) { g.globalAlpha = d * (.9 + .1 * Math.sin(t * .5)); g.drawImage(S.beam, 0, 0); }
      g.globalCompositeOperation = "source-over";
      g.globalAlpha = 1; g.drawImage(S.f0, S.fx, 0, S.f0.width / q, S.f0.height / q); if (d > 0) { g.globalAlpha = d; g.drawImage(S.f1, S.fx, 0, S.f1.width / q, S.f1.height / q); }
      // candle, burning down
      const c = cx + 62, ch = 27 - 23.5 * k.cl(p / .9, 0, 1), top = 138 - ch, fa = 1 - ez(.86, .91), sw = Math.sin(t * 2.1) * .5 + Math.sin(t * 3.7 + 1) * .35, br = .93 + .05 * Math.sin(t * 5.3) * Math.sin(t * 1.9) + .03 * Math.cos((b.n % 2 + b.f) * 6.2832);
      g.globalAlpha = 1; g.fillStyle = k.mix("#ecd2a8", "#fbe6c8", d); g.beginPath(); g.ellipse(c, 137.8, 3.6 + p * 2, 1.2, 0, 0, 7); g.fill(); g.fillRect(c - 2.7, top, 5.4, ch); g.fillStyle = "#b98a66"; g.globalAlpha = .55; g.fillRect(c + 1.1, top + .6, 1.6, ch - .6); g.globalAlpha = 1; g.fillStyle = "#fff0cc"; g.beginPath(); g.ellipse(c, top, 2.7, .8, 0, 0, 7); g.fill(); g.fillRect(c - 2.9, top, 1.3, Math.min(ch, 5 + p * 3)); g.strokeStyle = "#2a1a1c"; g.lineWidth = .6; g.beginPath(); g.moveTo(c, top); g.lineTo(c + .2, top - 2.2); g.stroke();
      if (fa > 0) { const fy = top - 1.4, f = fa * (.95 + .05 * Math.sin(t * 6.1)); g.globalCompositeOperation = "lighter"; glowAt(g, S.warm, c, fy - 3, 105, fa * .4 * br * (1 - d * .5)); glowAt(g, S.warm, c, fy - 3, 20, fa * .6 * br); g.globalCompositeOperation = "source-over";
        const flame = (n, m, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(c + sw * 1.6 * f, fy - m * f); g.bezierCurveTo(c + n * .5 + sw, fy - m * .55 * f, c + n, fy - m * .3 * f, c + n * .7, fy - .4); g.quadraticCurveTo(c, fy + 1, c - n * .7, fy - .4); g.bezierCurveTo(c - n, fy - m * .3 * f, c - n * .5 + sw, fy - m * .55 * f, c + sw * 1.6 * f, fy - m * f); g.fill(); }; g.globalAlpha = Math.min(1, fa * 1.2); flame(2.3, 10.5, "#ffa53c"); flame(1.4, 7, "#fff0b0"); }
      const sm = ez(.87, .91) * (1 - ez(.95, 1)); if (sm > 0) { g.strokeStyle = "#fff2e4"; g.lineWidth = 1; g.globalAlpha = sm * .5; g.beginPath(); for (let j = 0; j < 16; j++) { const y = top - 2 - j * 2.8, x = c + Math.sin(j * .5 - t * 1.6) * j * .22; j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
      // dust in the light
      g.fillStyle = k.mix("#c8d6ff", "#fff0cc", d); for (let j = 0; j < 26; j++) { const v = wins[j % 3 === 2 && wins[2] ? 2 : 0], x = v.x - 40 + mod(j * 37.7 + t * (.8 + j % 4 * .3), 150), y = 60 + mod(j * 23.3 + t * (.5 + j % 3 * .25), 104), e = Math.sin((y - 60) / 104 * 3.1416) * Math.sin((x - v.x + 40) / 150 * 3.1416), z = .7 + j % 3 * .3; g.globalAlpha = k.cl(e * (.14 + .1 * Math.sin(t * .8 + j)) * (1 + d * 2), 0, 1); g.fillRect(x, y, z, z); }
      g.restore();
    }
  };
}
