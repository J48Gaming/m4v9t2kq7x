// Original drawing; no cover art, logos, characters or lyrics.
{
  // a rooftop pool above a coast city. The same place is painted three times (day, dusk, night); a slanted border slides over it and people dance along the line.
  // units: u; y runs 0..182 and is anchored to the bottom of the strip
  let S = null; const SL = .18, HZ = 76, FD = 114, P0 = 122, P1 = 146;
  const mk = (w, h) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
  const rgb = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const MODE = [
    { n: 0, tint: [1, 1, 1], haze: "#b9dcec", sky: ["#1450b4", "#2f7fd6", "#7fc0ea", "#d9eef0"], sea: ["#5fb4dc", "#2272b8"], cloud: ["#ffffff", "#b5d5ee"], pool: ["#7fdce6", "#1f9fc8"], L: 1 },
    { n: 1, tint: [1, .7, .74], haze: "#f0937f", sky: ["#4a429c", "#a85a9e", "#f4776c", "#ffc98e"], sea: ["#f39a86", "#7a5298"], cloud: ["#ffd0a4", "#d8688a"], pool: ["#ffab92", "#8a5fae"], L: 1 },
    { n: 2, tint: [.3, .36, .66], haze: "#38468e", sky: ["#0a0f36", "#131d5a", "#26388a", "#5a62ae"], sea: ["#4656a2", "#16215c"], cloud: ["#5361a8", "#26347a"], pool: ["#62e6e0", "#1779b0"], L: -1 }];
  const tintc = (hex, T, hz, d, a) => { const c = rgb(hex), z = rgb(hz); return "rgba(" + c.map((v, i) => Math.round(v * T[i] * (1 - d) + z[i] * d)) + "," + (a == null ? 1 : a) + ")"; };
  const hill = (w) => (x) => { const f = x / w, a = Math.max(0, Math.min(1, (f - .36) / .42)), e = a * a * (3 - 2 * a); return 100 - e * 38 - Math.sin(x * .031) * 2.2 * e - Math.sin(x * .083 + 1) * 1.3 * e + Math.sin(x * .05) * 1.5; };

  const world = (g, k, s, M) => {
    const { w } = s, r = k.rng(11), C = (h, d, a) => tintc(h, M.tint, M.haze, d || 0, a), night = M.n === 2, H = hill(w), sx = w * .13, mx = w * .85;
    const lg = (y0, y1, st) => { const q = g.createLinearGradient(0, y0, 0, y1); st.forEach((c, i) => q.addColorStop(i / (st.length - 1), c)); return q; };
    // sky
    g.fillStyle = lg(4, HZ, M.sky); g.fillRect(0, 0, w, HZ + 1);
    if (night) { for (let i = 0; i < w * .5; i++) { const y = r() * 66; g.fillStyle = k.col("#dfe6ff", (.2 + r() * .6) * (1 - y / 80)); const q = r() < .1 ? 1.1 : .6; g.fillRect(r() * w, y, q, q); }
      k.glow(g, mx, 40, 60, "#8f9cf0", .4); g.fillStyle = "#f6efdc"; g.beginPath(); g.arc(mx, 40, 8.5, 0, 7); g.fill(); g.fillStyle = "rgba(190,184,190,.45)"; [[-3, -2, 2.2], [2.5, 1.5, 2.8], [-1.5, 4, 1.5], [3, -4, 1.2]].forEach((c) => { g.beginPath(); g.arc(mx + c[0], 40 + c[1], c[2], 0, 7); g.fill(); }); }
    else { k.glow(g, sx, 46, 78, M.n ? "#ffb070" : "#ffe9b0", .5); g.fillStyle = M.n ? "#ffe2a8" : "#fff6c4"; g.beginPath(); g.arc(sx, 46, 9.5, 0, 7); g.fill(); }
    // clouds: flat-bottomed heaps, lit from the side of the sun or the moon
    const nC = Math.round(w / 88); for (let i = 0; i < nC; i++) { const cx = (i + .25 + r() * .5) * w / nC, cy = 38 + ((i * 5) % 3) * 11 + r() * 4, sc = .55 + r() * .5, B = [], hid = Math.abs(cx - sx) < 36 || Math.abs(cx - mx) < 36; for (let j = 0; j < 8; j++) { const f = j / 7 * 2 - 1; B.push([f * 22 * sc, -(1 - f * f) * 5 * sc * (.5 + r()), (2.6 + (1 - f * f) * 4.2 * r() + 1.5) * sc]); } if (hid) continue;
      [[0, 0, M.cloud[1], .85], [-1.3 * M.L, -1.3, M.cloud[0], .9]].forEach((v, j) => { g.save(); g.beginPath(); g.rect(cx - 50, cy - 40, 100, 40 + (j ? -1.6 : 1.4) * sc); g.clip(); g.globalAlpha = v[3] * (night ? .6 : 1); g.fillStyle = v[2]; g.beginPath(); B.forEach((b) => { const rr = b[2] * (j ? .84 : 1); g.moveTo(cx + b[0] + v[0] + rr, cy + b[1] + v[1]); g.arc(cx + b[0] + v[0], cy + b[1] + v[1], rr, 0, 7); }); g.fill(); g.restore(); }); }
    // sea, with the light of sun or moon on it
    g.fillStyle = lg(HZ, 108, M.sea); g.fillRect(0, HZ, w, 40);
    const lx = night ? mx : sx, lc = night ? "#cfd8ff" : M.n ? "#ffe0a0" : "#ffffff"; for (let i = 0; i < 90; i++) { const y = HZ + .6 + r() * r() * 28, sp = 5 + (y - HZ) * .9; g.fillStyle = k.col(lc, .25 + r() * .45); g.fillRect(lx + (r() + r() - 1) * sp * 1.6, y, 2 + r() * 5, .5); }
    for (let i = 0; i < w * .35; i++) { g.fillStyle = k.col(M.sky[3], .1 + r() * .2); g.fillRect(r() * w, HZ + 1 + r() * 26, 3 + r() * 9, .45); }
    // far ranges
    [[.72, "#4d6f9a", 9, .021, 0], [.5, "#3f7a86", 6, .034, 2]].forEach((L) => { g.fillStyle = C(L[1], L[0]); g.beginPath(); g.moveTo(0, HZ + .6); for (let x = 0; x <= w + 4; x += 4) { const e = k.ease((x / w - .16 - L[4] * .06) / .4); g.lineTo(x, HZ + .6 - e * (L[2] + Math.sin(x * L[3] + L[4]) * L[2] * .6 + Math.sin(x * L[3] * 3.1) * 1.4)); } g.lineTo(w + 4, HZ + .6); g.fill(); });
    // the near hill and its town
    g.fillStyle = (() => { const q = g.createLinearGradient(0, 60, 0, 110); q.addColorStop(0, C("#4f9a72", .28)); q.addColorStop(1, C("#2f7d62", .1)); return q; })(); g.beginPath(); g.moveTo(0, 118); for (let x = 0; x <= w + 3; x += 3) g.lineTo(x, H(x)); g.lineTo(w + 3, 118); g.fill();
    const wall = ["#fff6e6", "#ffe9cf", "#ffffff", "#f59a83", "#ffc7a8", "#f7d9b8", "#ee7f70"], tree = (x, y, q, d) => { g.fillStyle = C(r() < .5 ? "#2f8a5e" : "#3f9f62", d); g.beginPath(); if (r() < .3) g.ellipse(x, y - q * .9, q * .28, q * 1.1, 0, 0, 7); else { g.arc(x, y - q * .4, q * .5, 0, 7); g.arc(x + q * .5, y - q * .25, q * .4, 0, 7); } g.fill(); };
    for (let y = 60, n = 0; y < 116; n++) { const f = (y - 60) / 56, q = 3.6 + f * 6.4, d = .34 - f * .28;
      for (let x = -4 + (n % 2) * q * .6; x < w + 6; x += q * (1 + r() * .55)) { const a = r(), b = r(), c = r(), e = r(), win = r(); if (y < H(x) + 3) continue; if (a < .24) { tree(x, y, q, d); continue; }
        const bw = q * (.75 + b * .5), bh = q * (.65 + c * .6), col = wall[Math.floor(e * 7)], y0 = y - bh; g.fillStyle = C(col, d); g.fillRect(x, y0, bw, bh + 3); g.fillStyle = C("#5a5488", d, .3); g.fillRect(M.L > 0 ? x + bw * .72 : x, y0, bw * .28, bh + 3);
        if (a < .6) { g.fillStyle = C(a < .45 ? "#e2674e" : "#c9553f", d); g.beginPath(); g.moveTo(x - .5, y0); g.lineTo(x + bw * .22, y0 - q * .24); g.lineTo(x + bw * .78, y0 - q * .24); g.lineTo(x + bw + .5, y0); g.fill(); } else { g.fillStyle = C("#ffffff", d); g.fillRect(x - .3, y0 - .5, bw + .6, .8); }
        const nw = bw > 6 ? 3 : 2; for (let i = 0; i < nw; i++) { const on = night && ((win * 97 + i * 3.7) % 1) < .55; g.fillStyle = on ? (i % 2 ? "#ffcf7a" : "#ffe3a4") : C("#35508a", d, .75); g.fillRect(x + bw * (.16 + i * (.72 / nw)), y0 + bh * .28, q * .15, q * .23); } }
      y += q * .62; }
    // air above the town so the terrace stands clear of it
    g.fillStyle = lg(88, FD, [k.col(M.haze, 0), k.col(M.haze, night ? .5 : .42)]); g.fillRect(0, 88, w, FD - 88);
    // parapet and far deck
    g.fillStyle = C("#fff1de"); g.fillRect(0, 107, w, 9); g.fillStyle = C("#c9a6a8", 0, .45); g.fillRect(0, 111.5, w, 4.5); g.fillStyle = C("#ffffff"); g.fillRect(0, 106, w, 1.6); g.fillStyle = C("#8a6a80", 0, .5); g.fillRect(0, 107.6, w, .6);
    g.fillStyle = lg(FD, P0, [C("#e9b99c"), C("#f7d3b4")]); g.fillRect(0, FD, w, P0 - FD);
    // pool house with an arch, a round window and an outside stair
    const hx = w - s.hw, sh = (x, y, a, b) => { g.fillStyle = C("#6a4468", 0, .35); g.beginPath(); g.ellipse(x + 3 * M.L, y, a, b, 0, 0, 7); g.fill(); };
    sh(hx + 26, 119, 42, 1.8); g.fillStyle = C("#f0745f"); g.fillRect(hx, 70, 90, 49); g.fillRect(hx + 22, 56, 70, 20);
    g.fillStyle = C("#8c3a5c", 0, .4); if (M.L > 0) { g.fillRect(hx + 22, 72, 70, 4); g.fillRect(hx + 40, 70, 60, 49); } else g.fillRect(hx, 70, 9, 49);
    g.fillStyle = C("#ffb79c"); g.fillRect(hx - 1.2, 68.6, 25, 2.2); g.fillRect(hx + 20.8, 54.6, 72, 2.2);
    const arch = (x, y, b, h) => { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - h + b / 2); g.arc(x + b / 2, y - h + b / 2, b / 2, Math.PI, 0); g.lineTo(x + b, y); g.fill(); };
    g.fillStyle = C("#ffc7ae"); arch(hx + 10.5, 119, 19, 34); g.fillStyle = night ? "#ffb866" : C("#7c3353"); arch(hx + 12.2, 119, 15.6, 32); if (night) { g.fillStyle = "#ffdc98"; arch(hx + 15, 119, 9, 26); g.fillStyle = "#7a3f5e"; g.fillRect(hx + 12.2, 107, 5, 1); g.fillRect(hx + 13, 108, .8, 11); g.fillRect(hx + 16, 108, .8, 11); } else { g.fillStyle = C("#4c2347"); arch(hx + 17, 119, 10.8, 29); }
    g.fillStyle = C("#ffc7ae"); g.beginPath(); g.arc(hx + 43, 92, 5.6, 0, 7); g.fill(); g.fillStyle = night ? "#ffd184" : C("#7c3353"); g.beginPath(); g.arc(hx + 43, 92, 4.4, 0, 7); g.fill(); g.fillStyle = C("#ffc7ae"); g.fillRect(hx + 42.7, 87.6, .7, 8.8); g.fillRect(hx + 38.6, 91.7, 8.8, .7);
    [30, 41].forEach((x) => { g.fillStyle = night ? "#ffd184" : C("#7c3353"); arch(hx + x, 70, 5, 9); });
    if (night) k.glow(g, hx + 20, 108, 34, "#ff9f50", .5);
    // umbrellas and loungers along the parapet
    s.umb.forEach((x, i) => { sh(x, 119.4, 15, 1.4); g.fillStyle = C("#fff3e2"); g.fillRect(x - .5, 94, 1, 25.5); const c = i % 2 ? ["#fff6e8", "#2f63c8"] : ["#ff7f66", "#fff0dc"]; for (let j = 0; j < 6; j++) { g.fillStyle = C(c[j % 2]); const a = -14 + j * 28 / 6, b = a + 28 / 6; g.beginPath(); g.moveTo(x, 91); g.quadraticCurveTo(x + a * .75, 92.6, x + a, 98.6); g.quadraticCurveTo(x + (a + b) / 2, 99.8, x + b, 98.6); g.quadraticCurveTo(x + b * .75, 92.6, x, 91); g.fill(); } g.fillStyle = C("#5a3a78", 0, .28); g.beginPath(); g.moveTo(x, 91); if (M.L > 0) { g.quadraticCurveTo(x + 10.5, 92.6, x + 14, 98.6); g.lineTo(x + 4, 99); } else { g.quadraticCurveTo(x - 10.5, 92.6, x - 14, 98.6); g.lineTo(x - 4, 99); } g.fill();
      [-1, 1].forEach((d) => { const X = x + d * 9.5; g.fillStyle = C("#b07858"); g.fillRect(X - 6, 116.6, 12, .9); g.fillRect(X - 5, 117, .8, 2.6); g.fillRect(X + 4.4, 117, .8, 2.6); g.fillStyle = C(i % 2 ? "#4f86dc" : "#fff3e2"); g.beginPath(); g.moveTo(X - d * 6, 116.8); g.lineTo(X + d * 1.6, 116.8); g.lineTo(X + d * 6.8, 111.6); g.lineTo(X + d * 5.6, 110.8); g.lineTo(X + d * 1, 115); g.lineTo(X - d * 6, 115); g.fill(); });
      if (night) { k.glow(g, x, 99, 24, "#ffb060", .42); g.fillStyle = "#ffe6b0"; g.beginPath(); g.arc(x, 101, 1.2, 0, 7); g.fill(); } });
    // planters for the palms
    s.palm.forEach((p) => { sh(p[0], 120, 7, 1.2); g.fillStyle = C("#f4e2d2"); g.beginPath(); g.moveTo(p[0] - 5, 113); g.lineTo(p[0] + 5, 113); g.lineTo(p[0] + 3.8, 120); g.lineTo(p[0] - 3.8, 120); g.fill(); g.fillStyle = C("#8a6488", 0, .35); g.fillRect(p[0] + (M.L > 0 ? 1 : -4), 113, 3, 7); g.fillStyle = C("#3f9f62"); for (let j = -2; j < 3; j++) { g.beginPath(); g.ellipse(p[0] + j * 2.1, 112, 1.1, 3, j * .4, 0, 7); g.fill(); } });
    // near deck: warm tiles running to one far point
    const vx = w * .42; g.fillStyle = lg(P1, 182, [C("#ffdcbc"), C("#e8a88c"), C("#a8647a")]); g.fillRect(0, P0, w, 182 - P0);
    g.strokeStyle = C("#b06a72", 0, .38); g.lineWidth = .6; g.beginPath(); for (let x = -w * 1.6; x < w * 2.6; x += 27) { const f = (P1 - HZ) / (182 - HZ); g.moveTo(vx + (x - vx) * f, P1); g.lineTo(x, 182); } [150.6, 156.5, 164, 173.5].forEach((y) => { g.moveTo(0, y); g.lineTo(w, y); }); g.stroke();
    // the pool, holding a soft upside-down copy of what stands behind it
    const pl = s.pl, pr = s.pr; g.fillStyle = C("#fff4e6"); g.beginPath(); g.moveTo(pl - 2, P0 - 1.6); g.lineTo(pr + 2, P0 - 1.6); g.lineTo(pr + 17, P1 + 2.4); g.lineTo(pl - 17, P1 + 2.4); g.fill(); g.fillStyle = C("#a87888", 0, .5); g.beginPath(); g.moveTo(pl - 17, P1 + 2.4); g.lineTo(pr + 17, P1 + 2.4); g.lineTo(pr + 17, P1 + 3.8); g.lineTo(pl - 17, P1 + 3.8); g.fill();
    g.save(); s.pool(g); g.clip(); g.fillStyle = lg(P0, P1, M.pool); g.fillRect(0, P0, w, P1 - P0);
    g.save(); g.globalAlpha = night ? .45 : .32; g.translate(0, P0); g.scale(1, -.62); g.drawImage(s.cv, 0, (84 + s.dy) * s.q, s.cv.width, (120 - 84) * s.q, 0, -36, w, 36); g.restore();
    g.fillStyle = C("#1d6fa0", 0, .55); g.fillRect(0, P0, w, 1.5);
    if (night) for (let x = pl + 25; x < pr; x += 58) { g.save(); g.translate(x, P0 + 3); g.scale(1.7, .8); k.glow(g, 0, 0, 24, "#7ffff0", .75); g.restore(); }
    for (let i = 0; i < w * .3; i++) { const y = P0 + 2 + r() * 21, x = r() * w, l = 3 + r() * 8; g.strokeStyle = k.col(night ? "#b4fff4" : "#ffffff", .12 + r() * .25); g.lineWidth = .5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 1.2, x + l, y); g.stroke(); }
    g.restore();
    // steel ladder at the near side
    g.strokeStyle = C("#f4f8ff"); g.lineWidth = .9; [0, 5].forEach((d) => { g.beginPath(); g.moveTo(pl + 20 + d, P0 + 3); g.lineTo(pl + 20 + d, P0 - 5); g.quadraticCurveTo(pl + 20 + d, P0 - 7, pl + 22 + d, P0 - 6); g.lineTo(pl + 22 + d, P0 - 1); g.stroke(); });
    if (night) { g.save(); g.translate(w / 2, P1 + 4); g.scale(1, .06); k.glow(g, 0, 0, w * .5, "#62e6e0", .3); g.restore(); }
    // the near edge falls into shade
    g.fillStyle = lg(160, 182, ["rgba(38,20,62,0)", "rgba(38,20,62,.5)"]); g.fillRect(0, 160, w, 22);
  };

  const palm = (g, M, k) => { const C = (h, a) => tintc(h, M.tint, M.haze, 0, a), r = k.rng(4), L = M.L; g.lineCap = "round";
    for (let i = 0; i < 22; i++) { const f = i / 21, x = 40 + Math.sin(f * 1.5) * 5, y = 100 - f * 66, b = 1.7 - f * .6; g.fillStyle = C(i % 2 ? "#a87858" : "#8c5f50"); g.fillRect(x - b, y - 3.4, b * 2, 3.8); g.fillStyle = C("#f0bc8c", .8); g.fillRect(L > 0 ? x - b : x + b * .3, y - 3.4, b * .6, 3.4); }
    const cx = 45, cy = 31; [[-2.95, 25, 0], [-.2, 25, 0], [2.75, 22, 0], [.35, 22, 0], [-2.5, 26, 1], [-.65, 26, 1], [-2.05, 21, 1], [-1.1, 21, 1], [2.3, 17, 0], [.85, 17, 0], [-1.57, 17, 1]].forEach((q) => { const a = q[0], n = q[1], dx = Math.cos(a), dy = Math.sin(a), ex = cx + dx * n, ey = cy + dy * n * .55 + 7, mx = cx + dx * n * .55, my = cy + dy * n * .8 - 5, lit = (dx * L < .1) === true && q[2];
      for (let j = 1; j <= 15; j++) { const t = j / 15, v = 1 - t, x = v * v * cx + 2 * v * t * mx + t * t * ex, y = v * v * cy + 2 * v * t * my + t * t * ey, l = 7.4 * Math.sin(Math.PI * (.14 + t * .8)); g.strokeStyle = C(lit ? (j % 3 ? "#5cb866" : "#8ed36c") : (j % 3 ? "#2c8a5c" : "#1f7050")); g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx * l * .5 - 1.6, y + l * .8); g.moveTo(x, y); g.lineTo(x + dx * l * .5 + 1.6, y + l * .74); g.stroke(); }
      g.strokeStyle = C(lit ? "#b5e07c" : "#3f9f62"); g.lineWidth = .7; g.beginPath(); g.moveTo(cx, cy); g.quadraticCurveTo(mx, my, ex, ey); g.stroke(); });
    g.fillStyle = C("#d98a4c"); [[-1.6, 2], [1.4, 2.4], [0, 3.4]].forEach((c) => { g.beginPath(); g.arc(cx + c[0], cy + c[1], 1.5, 0, 7); g.fill(); }); };

  const near = (g, k) => { const r = k.rng(9); // agave and bougainvillea in the near corner, root at 0,60
    for (let i = 0; i < 17; i++) { const a = -1.72 + (i / 16) * 1.62 + r() * .1, n = 26 + r() * 16, x = 2 + r() * 14, ex = x + Math.cos(a) * n, ey = 62 + Math.sin(a) * n, px = -Math.sin(a) * 2.3, py = Math.cos(a) * 2.3; g.fillStyle = ["#12304a", "#173e50", "#0e2540"][i % 3]; g.beginPath(); g.moveTo(x - px, 62 - py); g.quadraticCurveTo(x + (ex - x) * .6 - px * 1.3, 62 + (ey - 62) * .6 - py, ex, ey); g.quadraticCurveTo(x + (ex - x) * .6 + px * 1.3, 62 + (ey - 62) * .6 + py, x + px, 62 + py); g.fill(); g.strokeStyle = "rgba(255,150,130,.4)"; g.lineWidth = .5; g.beginPath(); g.moveTo(x, 62); g.quadraticCurveTo(x + (ex - x) * .6 - px, 62 + (ey - 62) * .6 - py, ex, ey); g.stroke(); }
    for (let i = 0; i < 46; i++) { const x = r() * 44, y = 60 - r() * (16 - x * .2); g.fillStyle = ["#c23f62", "#e0586a", "#8a2c5c", "#1c4652"][Math.floor(r() * 4)]; g.beginPath(); g.ellipse(x, y, 1.9, 1.3, r() * 3, 0, 7); g.fill(); } };

  const setup = (W, H, u, k) => {
    if (S && S.W === W && S.H === H && S.u === u) return S;
    const w = W / u, h = H / u, q = 2 * u, wide = w > 520, s = { W, H, u, w, h, q, dy: h - 182, wide, hw: wide ? 84 : 54, bw: wide ? 1.5 : 1 };
    s.pl = wide ? 92 : 46; s.pr = wide ? w - 74 : w - 26; s.pool = (g) => { g.beginPath(); g.moveTo(s.pl, P0); g.lineTo(s.pr, P0); g.lineTo(s.pr + 14, P1); g.lineTo(s.pl - 14, P1); g.closePath(); };
    s.umb = wide ? [.21, .37, .46, .66, .8].map((f) => f * w) : [.4 * w, .56 * w].map((x) => x + 4);
    s.palm = (wide ? [[.035, 1], [.075, .8], [.29, .95], [.315, .76], [.555, 1.02], [.735, .82], [.87, .9]] : [[.055, .84], [.255, 1.02], [.3, .78], [.72, .9]]).map((p) => [p[0] * w, p[1]]);
    s.w3 = MODE.map((M) => { const c = mk(w * q, h * q), g = c.getContext("2d"); s.cv = c; g.scale(q, q); g.translate(0, s.dy); world(g, k, s, M); return c; });
    s.pp = MODE.map((M) => { const c = mk(90 * q, 102 * q), g = c.getContext("2d"); g.scale(q, q); palm(g, M, k); return c; });
    s.nr = mk(60 * q, 62 * q); { const g = s.nr.getContext("2d"); g.scale(q, q); near(g, k); }
    // masks of the moving border: [from, to] in units away from the line
    s.x0 = 58 * s.bw + 20; s.sw = s.x0 + 52 * s.bw + 24;
    s.mask = [[-56, 4], [0, 50]].map((v) => { const c = mk(s.sw * q, h * q), g = c.getContext("2d"), a = v[0] * s.bw, n = (v[1] - v[0]) * s.bw / (1 + SL * SL); g.scale(q, q); const X = s.x0 + 91 * SL + a - s.dy * SL, e = g.createLinearGradient(X, 0, X + n, n * SL); for (let i = 0; i <= 8; i++) e.addColorStop(i / 8, "rgba(0,0,0," + k.ease(i / 8).toFixed(3) + ")"); g.fillStyle = e; g.fillRect(0, 0, s.sw, h); return c; });
    s.seam = mk(80 * q, 182 * q); { const g = s.seam.getContext("2d"), ln = (y) => 40 + (91 - y) * SL; g.scale(q, q); g.globalCompositeOperation = "lighter";
      for (let i = 0; i < 9; i++) { const e = g.createLinearGradient(0, 14, 0, 180), A = i < 8 ? .035 : .5, n = i < 8 ? 1 + i * i * .16 : .5, c = i < 8 ? "#ffa070" : "#fff0d4"; [[0, 0], [.35, .4], [.62, .55], [.82, 1], [1, .3]].forEach((v) => e.addColorStop(v[0], k.col(c, A * v[1]))); g.fillStyle = e; g.beginPath(); g.moveTo(ln(14) - n * .3, 14); g.lineTo(ln(14) + n * .3, 14); g.lineTo(ln(182) + n, 182); g.lineTo(ln(182) - n, 182); g.fill(); } }
    s.tmp = [0, 1].map(() => mk(s.sw * q, h * q));
    const r = k.rng(77); s.star = Array.from({ length: Math.round(w / 9) }, () => [r() * w, 10 + r() * 44, r() * 6, .7 + r() * 1.4]);
    s.gl = Array.from({ length: Math.round(w / 6) }, () => [s.pl + r() * (s.pr - s.pl), P0 + 3 + r() * 19, r() * 6, .4 + r() * .8, 4 + r() * 8]);
    s.mote = Array.from({ length: 16 }, () => [r(), r(), r()]);
    const n = wide ? 9 : 5; s.crowd = []; for (let i = 0; i < n; i++) for (const d of [-1, 1]) s.crowd.push([d * (13 + (wide ? [0, 21, 45, 96, 117, 176, 199, 262, 283][i] : i * 23 + i * i * .8) + r() * 5), 158 + ((i * 2 + (d > 0 ? 1 : 0)) % 3) * 3.4, i * 2 + (d > 0 ? 1 : 0), r()]);
    s.crowd.sort((a, b) => a[1] - b[1]); s.memo = new Map(); return (S = s); };

  const SKIN = ["#8a5238", "#d79a70", "#5f3728", "#b87650", "#edb890"], TOP = ["#ff6f59", "#2f5fd0", "#fff2de", "#2f9f6c", "#ffc24d", "#e8477a"], BOT = ["#fff0dc", "#27408c", "#ff8a6c", "#24365f", "#2b7a5c"], HAIR = ["#2a1a2c", "#4a2a2a", "#1d1626", "#8a4c30"];
  const dancer = (g, k, s, c, x, m, b) => {
    const i = c[2], y = c[1], q = Math.round(m * 16), key = (h) => { const id = h + q; let v = s.memo.get(id); if (!v) { const f = q / 16, T = [1 - f * .42, 1 - f * .44, 1 - f * .16]; s.memo.set(id, v = tintc(h, T, "#4a4a9c", f * .08)); } return v; };
    const sk = key(SKIN[i % 5]), tp = key(TOP[(i * 5 + 1) % 6]), bt = key(BOT[(i * 3) % 5]), hr = key(HAIR[i % 4]), dress = i % 3 === 1, ph = Math.PI * b + (i % 2) * Math.PI, sw = Math.sin(ph), up = Math.abs(Math.cos(ph)), sl = Math.sin(ph / 2 + c[3] * 6), z = 1.02 + (y - 158) * .02, st = i % 4;
    // shadow: long and away from the sun by day, short and soft by night
    g.fillStyle = "rgba(58,26,74," + (.34 - m * .06).toFixed(3) + ")"; g.beginPath(); g.ellipse(x + 11 * (1 - m) - 1, y + .8, 14 - m * 6, 1.7, .03, 0, 7); g.fill();
    g.save(); g.translate(x, y); g.scale(z * (i % 5 < 2 ? -1 : 1), z); g.lineCap = "round"; g.lineJoin = "round";
    const hx = sw * 1.7, hy = -14.2 + up * -.9 + .6, sx = sw * .5 + sl * .8, sy = hy - 9.6, kn = 1.2 - up;
    const leg = (d, lift) => { g.beginPath(); g.moveTo(hx + d * 1.2, hy); g.lineTo(hx * .6 + d * (2.6 + kn), hy * .52 - lift * .5); g.lineTo(d * 3.1 + sw * .3, -lift - .4); g.stroke(); g.fillRect(d * 3.1 + sw * .3 - (d < 0 ? 1.9 : .6), -lift - .9, 2.5, 1.2); };
    g.fillStyle = hr; g.strokeStyle = dress ? sk : bt; g.lineWidth = dress ? 1.7 : 2.6; leg(-1, Math.max(0, sw) * 2.4); leg(1, Math.max(0, -sw) * 2.4);
    g.strokeStyle = sk; g.lineWidth = 1.5; const arm = (d, a, e) => { const ex = sx + d * 3 + Math.cos(a) * d * 4.8, ey = sy + 1 - Math.sin(a) * 4.8; g.beginPath(); g.moveTo(sx + d * 2.6, sy + 1); g.lineTo(ex, ey); g.lineTo(ex + Math.cos(e) * d * 4.8, ey - Math.sin(e) * 4.8); g.stroke(); };
    if (st === 0) { arm(-1, .9 + sw * .3, 1.7 + sw * .4); arm(1, .8 - sw * .3, 1.6 - sw * .4); } else if (st === 1) { arm(-1, -.1 + sw * .5, .5 + sw * .6); arm(1, .1 - sw * .5, .5 - sw * .6); } else if (st === 2) { arm(-1, -.9, .5 + sw * .5); arm(1, 1 + sl * .25, 1.5 + sw * .3); } else { arm(-1, -.7 + sw * .3, .7 - sw * .4); arm(1, -.7 - sw * .3, .7 + sw * .4); }
    g.fillStyle = tp; g.beginPath(); g.moveTo(sx - 2.9, sy + .3); g.quadraticCurveTo(sx, sy - .7, sx + 2.9, sy + .3); if (dress) { g.lineTo(hx + 1.8, hy - 2.6); g.quadraticCurveTo(hx + 3, hy + 2, hx + 4.8 - sw * 1.4, hy + 5.4); g.quadraticCurveTo(hx, hy + 6.8, hx - 4.8 - sw * 1.4, hy + 5.4); g.quadraticCurveTo(hx - 3, hy + 2, hx - 1.8, hy - 2.6); } else { g.lineTo(hx + 2.3, hy + .6); g.lineTo(hx - 2.3, hy + .6); } g.fill();
    const nx = sx + sw * .5, ny = sy - 3.6; 
    if (i % 5 === 1) { g.fillStyle = hr; g.beginPath(); g.arc(nx, ny - 1.5, 3.3, 0, 7); g.fill(); } else if (dress) { g.fillStyle = hr; g.beginPath(); g.ellipse(nx - 1.1 - sw * .5, ny + .7, 2, 3.5, .25 + sw * .2, 0, 7); g.fill(); }
    g.strokeStyle = sk; g.lineWidth = 1.6; g.beginPath(); g.moveTo(sx, sy + .4); g.lineTo(nx, ny); g.stroke(); g.fillStyle = sk; g.beginPath(); g.ellipse(nx, ny, 1.95, 2.35, 0, 0, 7); g.fill(); g.fillStyle = hr; g.beginPath(); g.arc(nx, ny - .5, 2.25, Math.PI * .98, Math.PI * 2.02); g.fill(); g.restore(); };

  SC["borderline"] = { cd: "tame-impala-the-slow-rush", song: /^borderline/i,
    back(g, W, H, u, k) { const s = setup(W, H, u, k); g.drawImage(s.w3[0], 0, 0, W, H); },
    move(g, W, H, u, k, t, p) {
      const s = setup(W, H, u, k), { w, h, q } = s, b = w * (.82 - .64 * k.cl(p, 0, 1)), bt = t * 97 / 60, ch = s.w3[0].height;
      g.save(); g.scale(u, u);
      // dusk, then night, laid over the day with soft slanted edges
      const px = Math.round((b - s.x0) * q), x = px / q;
      const fresh = s.px !== px; s.px = px; s.tmp.forEach((c, i) => { if (fresh) { const o = c.getContext("2d"); o.globalCompositeOperation = "copy"; o.drawImage(s.w3[i + 1], -px, 0); o.globalCompositeOperation = "destination-in"; o.drawImage(s.mask[i], 0, 0); } g.drawImage(c, x, 0, c.width / q, h); });
      const rx = px + s.tmp[0].width - 4; if (rx < s.w3[2].width) { const n = s.w3[2].width - rx; g.drawImage(s.w3[2], rx, 0, n, ch, rx / q, 0, n / q, h); }
      g.translate(0, s.dy);
      const line = (y) => b + (91 - y) * SL, dark = (X, y) => k.ease((X - line(y) + 10) / (54 * s.bw));
      // stars breathe on the night side, gulls circle on the day side
      s.star.forEach((a) => { const m = dark(a[0], a[1]); if (m > .3) { g.fillStyle = k.col("#ffffff", m * (.35 + .35 * Math.sin(t * a[3] + a[2]))); g.fillRect(a[0] - .5, a[1] - .5, 1.1, 1.1); } });
      g.lineWidth = .8; for (let i = 0; i < (s.wide ? 6 : 4); i++) { const X = w * (.1 + i * .115) + Math.sin(t * .11 + i * 2) * 16, Y = 50 + Math.sin(t * .17 + i * 1.7) * 6 + (i % 3) * 5, a = 1 - dark(X + 24, Y), f = Math.sin(t * 3.4 + i * 2) * 1.3; if (a > .02) { g.strokeStyle = k.col("#24407c", a * .75); g.beginPath(); g.moveTo(X - 3.4, Y - f); g.quadraticCurveTo(X - 1.4, Y - 1.4, X, Y); g.quadraticCurveTo(X + 1.4, Y - 1.4, X + 3.4, Y - f); g.stroke(); } }
      // a sailing boat on the far water
      { const X = w * (.2 + .1 * k.cl(p, 0, 1)), Y = 85 + Math.sin(t * .9) * .3, m = dark(X, Y); g.fillStyle = k.mix("#ffffff", "#8f9bd8", m); g.beginPath(); g.moveTo(X, Y - 9); g.lineTo(X + 5, Y - 1.4); g.lineTo(X, Y - 1.4); g.moveTo(X - .7, Y - 7.6); g.lineTo(X - 3.4, Y - 1.4); g.lineTo(X - .7, Y - 1.4); g.fill(); g.fillStyle = k.mix("#e2604c", "#2a2f66", m); g.beginPath(); g.moveTo(X - 4.4, Y - 1); g.lineTo(X + 5.4, Y - 1); g.lineTo(X + 3.6, Y + 1); g.lineTo(X - 3.4, Y + 1); g.fill(); if (m > .1) { g.fillStyle = k.col("#ffe2a0", m); g.fillRect(X - .7, Y - 10, 1.2, 1.2); } }
      // the border itself: a thin seam of light down the sky, stronger over water and floor
      g.save(); g.globalCompositeOperation = "lighter"; const pu = .5 + .5 * Math.sin(bt * Math.PI / 2);
      g.globalAlpha = .82 + .18 * pu; g.drawImage(s.seam, b - 40, 0, 80, 182); g.globalAlpha = 1;
      s.mote.forEach((a) => { const f = (a[0] + t * (.012 + a[1] * .02)) % 1, Y = 158 - f * 120; g.fillStyle = k.col("#ffd9a0", Math.sin(f * Math.PI) * .7); g.fillRect(line(Y) + Math.sin(t * .6 + a[2] * 9) * (5 + a[1] * 12), Y, 1, 1); }); g.restore();
      // pool: sliding glints, a wavering reflection of the seam, a drifting swim ring
      g.save(); s.pool(g); g.clip(); g.lineWidth = .7; s.gl.forEach((a) => { const X = a[0] + Math.sin(t * .35 + a[2]) * 7, A = .5 + .5 * Math.sin(t * a[3] * 1.6 + a[2] * 3); g.strokeStyle = k.col(X > b ? "#c8fff6" : "#ffffff", A * .6); g.beginPath(); g.moveTo(X - a[4] / 2, a[1]); g.quadraticCurveTo(X, a[1] - 1.6 * A, X + a[4] / 2, a[1]); g.stroke(); });
      for (let y = P0 + 1; y < P1; y += 2.2) { const n = 3.5 + Math.sin(t * 2.3 + y * 1.9) * 2; g.fillStyle = k.col("#ffe2b4", .55); g.fillRect(line(y) + Math.sin(t * 1.6 + y * .8) * 1.8 - n, y, n * 2, .9); }
      const ring = (X, Y, c) => { const m = dark(X, Y), y = Y + Math.sin(t * 1.1 + X) * .35; g.fillStyle = k.col("#0f4a80", .3); g.beginPath(); g.ellipse(X + 1, y + 2, 8, 2.4, 0, 0, 7); g.fill(); g.lineWidth = 2.7; for (let j = 0; j < 8; j++) { const a = j * Math.PI / 4 + t * .07; g.strokeStyle = k.mix(j % 2 ? "#fff4e4" : c, "#3a4aa0", m * .42); g.beginPath(); g.ellipse(X, y, 6.4, 2.3, 0, a, a + Math.PI / 4 + .03); g.stroke(); } };
      ring(w * .36 + Math.sin(t * .05) * 10, 131, "#ff6a56"); ring(w * .76 + Math.sin(t * .043 + 2) * 9, 136, "#ffb93f"); g.restore();
      // palms lean in the sea wind
      s.palm.forEach((a, i) => { const m = dark(a[0], 70), dk = k.ease((a[0] - line(70) + 56 * s.bw) / (60 * s.bw)), z = a[1], sw = Math.sin(t * .7 + i * 1.3) * .022 + Math.sin(t * 1.9 + i) * .007; g.save(); g.translate(a[0], 114); g.transform(z, 0, -sw, z, 0, 0); const d = (c, A) => { if (A > .01) { g.globalAlpha = A; g.drawImage(c, -40, -100, 90, 102); } }; if (dk < 1) d(s.pp[0], 1); if (m < 1) d(s.pp[1], dk); d(s.pp[2], m); g.restore(); });
      // the dancers keep to the line as it travels
      s.crowd.forEach((c) => { const X = line(c[1]) + c[0]; if (X > -14 && X < w + 14) dancer(g, k, s, c, X, dark(X, c[1]), bt); });
      // dark leaves frame the near corners
      [[0, 1, 1], [w, -1, .86]].forEach((v, i) => { g.save(); g.translate(v[0], 184); g.transform(v[1] * v[2], 0, Math.sin(t * .8 + i * 2) * .025, v[2], 0, 0); g.drawImage(s.nr, -4, -62, 60, 62); g.restore(); });
      g.restore(); } };
}
