// Original drawing; no cover art, logos, characters or lyrics.
{ // night studio: one warm lamp, an empty stool, and a wall of synthesizer that wakes up
  const A = "#ffb347", B = "#58a8ff", R = "#ff5340", ROW = [[R, .56, 16, -1, 2], [B, .38, 8, 1, 2], [A, .2, 16, 1, 4], [R, .66, 12, 1, 4], [A, .29, 8, -1, 2], [B, .47, 16, -1, 4]];   // colour, joins at p, steps, direction, speed
  const cv = (w, h, s, f) => { const c = document.createElement("canvas"); c.width = Math.ceil(w * s); c.height = Math.ceil(h * s); const g = c.getContext("2d"); g.scale(s, s); f(g); return c; };
  const box = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, dot = (g, x, y, r, c, ry) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, ry || r, 0, 0, 7); g.fill(); };
  const line = (g, pts, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = "round"; g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); };
  const curve = (g, c) => { g.beginPath(); g.moveTo(c[0], c[1]); g.bezierCurveTo(c[0] + c[4], c[1] + c[5], c[2] - c[4], c[3] + c[5], c[2], c[3]); g.stroke(); };
  let G;
  const geo = (W, H, u, k) => {
    if (G && G.W === W && G.H === H) return G;
    const w = W / u, h = H / u, fl = h - 38, top = fl - 79, big = w > 560, fx = w * .345, x0 = fx - 30 - Math.ceil((fx - 30) / 60) * 60;
    const M = big ? [fx - 166, fx + 128, fx + 176, fx + 372] : [fx + 104, fx + 150], cols = []; for (let c = x0; c < w; c += 60) for (let j = 0; j < 8; j++) cols.push(c + 5.5 + j * 7);
    const ry = (r) => top + 25 * (r >> 1) + (r & 1 ? 14 : 4.2), seat = w - (big ? 104 : 70), kb = big ? fx + 262 : 1e5, hid = (x, y) => x < 30 || (Math.abs(x - fx) < 15 && y < top + 17) || (x > kb - 3 && x < kb + 71 && y > h - 64 && y < h - 48) || (y > h - 81 && M.some((m) => x > m - 3 && x < m + 47));
    const q = k.rng(48), cab = []; for (let x = 20; x < w - 20; x += 9 + q() * q() * 44) { const L = (q() < .4 ? 7 : 24) + q() * 26, y = top + 18 + 25 * Math.floor(q() * 2.6), y2 = top + 18 + 25 * Math.floor(q() * 2.6); if (!hid(x, y) && !hid(x + L, y2) && !hid(x + L / 2, Math.max(y, y2) + 6) && (x + L < fx - 20 || x > fx + 28)) cab.push([x, y, x + L, y2, L * (.02 + q() * .2), 5 + q() * 14, [R, A, B][cab.length % 3]]); }
    const lamp = [A, B, R].map((c) => cv(16, 16, 2.5, (g) => { k.glow(g, 8, 8, 8, c, .75); dot(g, 8, 8, 1.35, k.mix(c, "#ffffff", .55)); }));
    const streak = [A, B, R].map((c) => cv(8, 30, 1.5, (g) => { g.scale(1, 3.75); k.glow(g, 4, 4, 4, c, .6); }));
    const reel = cv(24, 24, 3, (g) => { g.translate(12, 12); const m = g.createLinearGradient(-10, -10, 10, 10); m.addColorStop(0, "#e2d2b4"); m.addColorStop(1, "#6d665f"); dot(g, 0, 0, 10.4, m); g.globalCompositeOperation = "destination-out"; for (let i = 0; i < 3; i++) { g.rotate(Math.PI * 2 / 3); g.beginPath(); g.arc(0, 0, 9, -.78, .78); g.arc(0, 0, 3.6, .5, -.5, true); g.fill(); } g.globalCompositeOperation = "source-over"; dot(g, 0, 0, 2, "#2a2624"); dot(g, 0, 0, .8, "#cbbda4"); });
    const alive = cv(w, h, u, (g) => {   // the whole wall awake, with its light on the floor
      g.globalCompositeOperation = "lighter"; let n = 0; for (let x = 20; x < w + 40; x += 47) k.glow(g, x, top + 18 + (n * 29) % 58, 58, [A, R, B, A, B, R][n++ % 6], .34);
      g.lineCap = "round"; cab.forEach((c) => { g.strokeStyle = k.col(c[6], .22); g.lineWidth = 3.4; curve(g, c); g.strokeStyle = k.mix(c[6], "#ffffff", .25, .8); g.lineWidth = .9; curve(g, c); });
      cols.forEach((x, i) => { for (let r = 0; r < 6; r++) if (!hid(x, ry(r))) { const s = [A, B, R].indexOf(ROW[r][0]); g.globalAlpha = .28 + .25 * ((i * 5 + r * 3) % 7) / 6; g.drawImage(lamp[s], x - 6, ry(r) - 6, 12, 12); if (r > 3 && i % 2 === r % 2 && x < seat - 4) { g.globalAlpha = .4; g.drawImage(streak[s], x - 5, fl - 3, 10, Math.abs(x - fx - 5) < 64 ? 13 : 30); } } });
      g.globalAlpha = 1; g.globalCompositeOperation = "destination-out"; M.forEach((m) => box(g, m, h - 78, 44, 53, "#000")); box(g, kb, h - 60, 68, 9, "#000"); g.beginPath(); g.moveTo(fx - 13, top + 7); g.lineTo(fx, top - 6); g.lineTo(fx + 13, top + 7); g.fill(); });
    const by = h - 21, set = cv(80, 84, 3, (g) => {   // stool, boom stand and microphone, lit from above
      g.translate(40, 84 - 6); const D = "#1b1311", L = "#ffd79a", E = "#8c5c36";
      dot(g, -9, 2, 17, "rgba(58,14,8,.72)", 2.6); dot(g, 23, 2, 12, "rgba(58,14,8,.72)", 2.1);
      [[-16, 1.5, -13], [-1, 1.5, -5], [-11, 3.5, -10], [-6, 3.5, -8]].forEach((q, i) => { line(g, [[q[0], q[1] - 1], [q[2], -28]], 1.7, i > 1 ? "#3a241a" : D); line(g, [[q[0] - .5, q[1] - 1], [q[2] - .5, -28]], .4, k.col(L, .5)); }); line(g, [[-14.7, -9], [-3, -9]], 1.1, "#5c3b25");
      box(g, -18, -30.5, 18, 3, "#4a2b1c"); dot(g, -9, -27.5, 9, "#2a1711", 1.6); dot(g, -9, -30.5, 9, E, 2.2); dot(g, -9.6, -31, 7.6, "#e8b06c", 1.5);
      dot(g, 23, .6, 9, D, 2.2); dot(g, 22.6, -.2, 8, "#6b4a33", 1.5); line(g, [[23, 0], [23, -53]], 1.5, D); line(g, [[22.5, -2], [22.5, -52]], .5, k.col(L, .8)); box(g, 21.6, -30, 2.8, 4, "#3a2a22");
      line(g, [[34, -46], [5, -64]], 1.5, D); line(g, [[34, -46.7], [5, -64.7]], .5, L); line(g, [[33, -46.5], [37, -44]], 4, D); line(g, [[33.4, -47.6], [36.6, -45.6]], .7, k.col(L, .7)); dot(g, 23, -53, 2.2, D); dot(g, 22.6, -53.7, 1.1, L);
      line(g, [[5, -64], [3.4, -61]], 1.2, D); g.save(); g.translate(3, -61); g.rotate(.2); const m = g.createLinearGradient(-4, 0, 4, 0); m.addColorStop(0, "#fff0cf"); m.addColorStop(.35, "#b89a73"); m.addColorStop(1, "#33251f"); g.fillStyle = m; g.beginPath(); g.roundRect(-3.6, 0, 7.2, 10, 1.2); g.fill(); g.beginPath(); g.roundRect(-4, 9.6, 8, 9, [1, 1, 4, 4]); g.fill(); box(g, -4.2, 9.2, 8.4, 1.1, "#2a1c17"); for (let i = 0; i < 5; i++) { box(g, -3.8, 11.4 + i * 1.3, 7.6, .4, "rgba(30,18,14,.55)"); if (i < 4) box(g, -2.6 + i * 1.6, 10.6, .3, 7.4, "rgba(30,18,14,.45)"); } g.restore(); });
    let ci = 0; cols.forEach((x, i) => { if (x < fx + 54) ci = i; });
    return G = { W, H, w, h, fl, top, fx, x0, M, cols, ry, hid, cab, lamp, streak, reel, alive, set, by, ci, big, seat, kb };
  };
  const machine = (g, k, m, h) => { const y = h - 78; dot(g, m + 27, h - 24, 30, "rgba(4,3,5,.75)", 3);
    box(g, m, y + 2, 44, 50, "#231c1c"); box(g, m + 2, y + 52, 5, 3, "#0b0909"); box(g, m + 37, y + 52, 5, 3, "#0b0909");
    const q = g.createLinearGradient(m, 0, m + 44, 0); q.addColorStop(0, "#75685a"); q.addColorStop(1, "#38353a"); box(g, m, y, 44, 25, q); box(g, m, y, 44, .7, "#e0b67c"); box(g, m, y, .8, 52, k.col("#ffc27c", .55));
    box(g, m + 16, y + 21.5, 12, 4, "#1c191b"); box(g, m + 18, y + 22.2, 2, 2, "#b9a07b"); box(g, m + 24, y + 22.2, 2, 2, "#b9a07b"); box(g, m + 2, y + 27, 40, 10, "#171518");
    [6, 24].forEach((a) => { box(g, m + a, y + 28.4, 14, 7.2, "#e9b566"); box(g, m + a, y + 28.4, 14, 1.4, "#fbdca0"); }); for (let i = 0; i < 7; i++) dot(g, m + 7 + i * 5, y + 40.3, 1.1, "#8f7c66"); for (let i = 0; i < 4; i++) box(g, m + 4, y + 43.5 + i * 2, 36, .7, "#0e0b0c"); };
  SC["giorgio"] = { cd: "daft-punk-random-access-memories", song: /^giorgio by moroder/i,
    back(g, W, H, u, k) {
      const o = geo(W, H, u, k), { w, h, fl, top, fx, x0 } = o, q = k.rng(7); g.scale(u, u); k.sky(g, w, h, [[0, "#0a0910"], [.36, "#15111a"], [1, "#15111a"]]);
      for (let c = x0; c < w; c += 60) { box(g, c, top - 2, 59.4, 81, "#4b2d1f"); box(g, c, top - 2, 59.4, .8, "#7d4c30"); box(g, c, top + 77, 59.4, 4, "#120c0d");
        for (let r = 0; r < 3; r++) { const y = top + 25 * r; for (let j = 0; j < 8;) { const n = Math.min(8 - j, 1 + Math.floor(q() * 3.4)), x = c + 2 + j * 7, T = Math.floor(q() * 4); box(g, x, y, n * 7 - .5, 23.4, ["#2b2d35", "#33353d", "#26272e", "#3a3a40"][T]); box(g, x, y, n * 7 - .5, .4, "#62605f");
            for (let i = 0; i < n; i++) { const X = x + 3.5 + i * 7; dot(g, X, y + 4.2, 1.3, "#15120f"); dot(g, X, y + 4.2, .8, "#5a3f2c"); dot(g, X, y + 14, 1.3, "#15120f"); dot(g, X, y + 14, .8, "#503a30");
              if (T === 1 && n > 1) { if (i < n - 1) { dot(g, X + 3.5, y + 9.4, 2.9, "#0f0e11"); line(g, [[X + 3.5, y + 9.4], [X + 3.5 + Math.cos(i + r - 2) * 2.2, y + 9.4 + Math.sin(i + c - 2) * 2.2]], .6, "#e6dcc8"); } } else { dot(g, X, y + 9.2, 1.9, "#0f0e11"); const a = q() * 5; line(g, [[X, y + 9.2], [X + Math.cos(a) * 1.4, y + 9.2 + Math.sin(a) * 1.4]], .5, "#d9cfbc"); }
              dot(g, X, y + 18.3, 1.2, "#8d8478"); dot(g, X, y + 18.3, .7, "#08070a"); if (T !== 2) { dot(g, X, y + 21.6, 1.1, "#7a7268"); dot(g, X, y + 21.6, .6, "#08070a"); } else box(g, X - 1.6, y + 21, 3.2, 1.2, "#6b4a36"); } j += n; } } }
      g.lineCap = "round"; o.cab.forEach((c) => { g.strokeStyle = "rgba(5,4,8,.5)"; g.lineWidth = 1.6; g.save(); g.translate(1, 1.6); curve(g, c); g.restore(); g.strokeStyle = k.mix(c[6], "#2a1c20", .45); g.lineWidth = 1.2; curve(g, c); });
      // the lamp only reaches so far
      let d = g.createRadialGradient(fx, fl - 34, 12, fx, fl - 34, 230); d.addColorStop(0, "rgba(14,9,14,.3)"); d.addColorStop(.28, "rgba(13,9,15,.56)"); d.addColorStop(.7, "rgba(10,8,16,.76)"); d.addColorStop(1, "rgba(9,8,16,.82)"); box(g, 0, 0, w, fl + 3, d);
      d = g.createLinearGradient(0, fl, 0, h); d.addColorStop(0, "#0f0b0f"); d.addColorStop(.3, "#1d1415"); d.addColorStop(1, "#150e10"); box(g, 0, fl, w, 38, d);
      for (let i = -40; i < 41; i++) line(g, [[fx + i * 16, fl], [fx + i * 30, h]], .4, "rgba(0,0,0,.4)");
      g.save(); g.translate(fx + 5, h - 19); g.beginPath(); g.moveTo(-50, -9); g.lineTo(50, -9); g.lineTo(66, 9); g.lineTo(-66, 9); g.closePath(); g.fillStyle = "#5a2420"; g.fill(); g.clip(); line(g, [[-46, -7], [46, -7], [59, 6.6], [-59, 6.6], [-46, -7]], 1, "#b07440"); line(g, [[-42, -5.6], [42, -5.6], [52, 5], [-52, 5], [-42, -5.6]], .5, "#8a5434"); for (let i = -4; i < 5; i++) dot(g, i * 10, 0, 3, "#7c3a2a", 1.5); g.restore();
      g.save(); g.translate(fx + 5, h - 19); g.scale(1, .17); k.glow(g, 0, 0, 92, "#ffc477", .8); g.restore(); g.save(); g.beginPath(); g.rect(0, fl, w, 38); g.clip(); k.glow(g, fx, fl + 14, 130, "#a8572c", .22); g.restore();
      g.strokeStyle = "#0a0708"; g.lineWidth = 1; g.beginPath(); g.moveTo(fx + 26, h - 20); g.bezierCurveTo(fx + 62, h - 8, fx + 66, h - 22, o.M[o.big ? 1 : 0] + 5, h - 24); g.stroke();
      if (o.big) { const x = o.kb, y = h - 60; dot(g, x + 34, h - 25, 44, "rgba(4,3,5,.6)", 3); line(g, [[x + 8, y + 8], [x + 58, h - 25]], 1.6, "#3b2a22"); line(g, [[x + 58, y + 8], [x + 8, h - 25]], 1.6, "#4a3428"); box(g, x, y, 68, 9, "#3a241a"); box(g, x, y, 68, .8, "#c08a58"); box(g, x + 3, y + 4, 62, 4.4, "#a89880"); for (let i = 0; i < 27; i++) { box(g, x + 3 + i * 2.3, y + 4, .3, 4.4, "#3a2e28"); if (i % 7 !== 2 && i % 7 !== 6) box(g, x + 4.6 + i * 2.3, y + 4, 1.2, 2.6, "#161114"); } }
      o.M.forEach((m) => machine(g, k, m, h)); o.M.forEach((m) => box(g, m, h - 78, 44, 55, k.col("#0c0912", Math.min(.62, Math.abs(m + 20 - fx) / 420))));
      // light cone, then the lamp itself
      const ly = fl - 72; d = g.createLinearGradient(0, ly, 0, h - 14); d.addColorStop(0, "rgba(255,206,132,.5)"); d.addColorStop(.45, "rgba(255,180,100,.2)"); d.addColorStop(1, "rgba(255,170,90,.05)"); g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = d; for (let i = 0; i < 4; i++) { g.globalAlpha = .34; g.beginPath(); g.moveTo(fx - 9 + i, ly); g.lineTo(fx + 9 - i, ly); g.lineTo(fx + 66 - i * 7, h - 16); g.lineTo(fx - 58 + i * 7, h - 16); g.fill(); } g.restore();
      k.glow(g, fx, ly, 46, "#ffcf8a", .7); line(g, [[fx, 0], [fx, ly - 9]], .9, "#050407"); g.fillStyle = "#241a18"; g.beginPath(); g.moveTo(fx - 3, ly - 10); g.lineTo(fx + 3, ly - 10); g.quadraticCurveTo(fx + 5, ly - 5, fx + 13, ly); g.lineTo(fx - 13, ly); g.quadraticCurveTo(fx - 5, ly - 5, fx - 3, ly - 10); g.fill(); dot(g, fx, ly, 13, "#ffe3a8", 1.7); dot(g, fx, ly + .2, 6, "#fffbe8", 1.3);
      // near frame: the back of an armchair on the right
      
      const s = o.seat, c = "#0c090d", rr = (x, y, W2, H2, r2) => { g.fillStyle = "#8a5836"; g.beginPath(); g.roundRect(x, y, W2, H2, r2); g.fill(); g.fillStyle = c; g.beginPath(); g.roundRect(x + .8, y + .7, W2, H2, r2); g.fill(); }; rr(s + 8, h - 43, 62, 60, 9); line(g, [[s + 39, h - 40], [s + 39, h]], .6, "#1d1519"); rr(s, h - 25, 15, 40, 6); rr(s + 63, h - 25, 15, 40, 6);
    },
    move(g, W, H, u, k, t, p) {
      const o = geo(W, H, u, k), { h, fl, fx, cols } = o, bt = k.beat(t, 113), x16 = t * 113 / 60, on = k.ease((p - .26) / .54), CI = [A, B, R]; g.scale(u, u);
      g.globalCompositeOperation = "lighter"; if (on > 0) { g.globalAlpha = on * (.86 + .1 * Math.sin(t * .9)); const y0 = o.top - 14, z = o.alive.height / h; g.drawImage(o.alive, 0, y0 * z, o.alive.width, (h - y0) * z, 0, y0, o.w, h - y0); }
      const far = Math.max(o.ci, cols.length - o.ci) + 5;
      ROW.forEach((R0, r) => { const q = (p - R0[1]) / .13; if (q <= 0) return; const s = CI.indexOf(R0[0]), P = R0[2], y = o.ry(r), reach = Math.min(1, q) * far, head = x16 * R0[4] * R0[3];
        cols.forEach((x, i) => { let a = k.cl((reach - Math.abs(i - o.ci)) / 4, 0, 1); if (a <= 0) return; let e = ((head - i) * R0[3] % P + P) % P; e = e > P - .7 ? 1 - (P - e) / .7 : Math.exp(-e / 1.7); a *= e; if (a < .12 || o.hid(x, y)) return; g.globalAlpha = a; g.drawImage(o.lamp[s], x - 8, y - 8, 16, 16); if (r > 3 && x < o.seat - 4) { g.globalAlpha = a * .7; g.drawImage(o.streak[s], x - 5, fl - 3, 10, Math.abs(x - fx - 5) < 64 ? 13 : 30); } }); });
      const cx = cols[o.ci], cy = o.ry(2); g.globalAlpha = .25 + .75 * bt.hit; g.drawImage(o.lamp[0], cx - 11, cy - 11, 22, 22);   // the click, where it all starts
      if (p > .3) o.cab.forEach((c, i) => { const a = k.cl((p - .3 - (i * 7 % 11) * .035) * 12, 0, 1); if (!a) return; const v = (x16 / 4 + i * .37) % 1, w = 1 - v, b1 = 3 * w * w * v, b2 = 3 * w * v * v, X = w * w * w * c[0] + b1 * (c[0] + c[4]) + b2 * (c[2] - c[4]) + v * v * v * c[2], Y = w * w * w * c[1] + b1 * (c[1] + c[5]) + b2 * (c[3] + c[5]) + v * v * v * c[3]; g.globalAlpha = a * Math.sin(v * Math.PI) * .9; g.drawImage(o.lamp[CI.indexOf(c[6])], X - 5, Y - 5, 10, 10); });
      g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; g.drawImage(o.set, fx - 40, o.by - 78, 80, 84);
      for (let i = 0; i < 16; i++) { const v = (i * .618 + t * .012 * (1 + i % 3)) % 1, y = fl - 66 + v * 88, x = fx + Math.sin(i * 2.4 + t * .15) * (8 + v * 40); g.globalAlpha = .55 * Math.sin(v * Math.PI) * (.6 + .4 * Math.sin(t * .7 + i)); box(g, x, y, .9, .9, "#ffe2ad"); }
      g.globalAlpha = 1; o.M.forEach((m, i) => { const y = h - 66; [0, 1].forEach((j) => { const f = j ? k.cl(p, 0, 1) : 1 - k.cl(p, 0, 1), rr = 4.4 + 4.4 * f, X = m + 11.2 + j * 21.6; dot(g, X + .8, y + 1, 10.4, "rgba(8,5,7,.55)"); dot(g, X, y, rr, "#4a281a"); dot(g, X, y, rr * .7, "#3b1f15"); g.save(); g.translate(X, y); g.rotate(t * 9 / rr + i); g.globalAlpha = .9 - .1 * i; g.drawImage(o.reel, -12, -12, 24, 24); g.restore(); });
        const lv = .25 + .45 * bt.hit * (.4 + .6 * p) + .2 * p; [13, 31].forEach((a, j) => { const z = -2.3 + 1.5 * k.cl(lv + .08 * Math.sin(t * 3 + j * 2 + i), 0, 1); line(g, [[m + a, h - 78 + 35], [m + a + Math.cos(z) * 5.6, h - 43 + Math.sin(z) * 5.6]], .6, "#3a1410"); }); });
    } };
}
