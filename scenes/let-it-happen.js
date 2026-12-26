// Original drawing; no cover art, logos, characters or lyrics.
{
  // all lengths are in units of u. One point perspective: eye level EY, window wall stands on the floor at FL, ceiling meets it at CE
  let S = null; const EY = 100, FL = 125, CE = 40, BAY = 156, LT = 50, PAD = 10;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.ceil(w * q); c.height = Math.ceil(h * q); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const lin = (g, x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach((s) => q.addColorStop(s[0], s[1])); return q; };
  const poly = (g, P) => { g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); };
  const M = [
    { sky: ["#6f78bb", "#a59fd6", "#dcc0dc", "#ffdccb"], hill: ["#a79cc8", "#8c86b8"], apr: ["#b5a9cc", "#8f8ab8"], st: "#4d4d7a", dk: "#33335a", hi: "#c9c2ea", ce: ["#2d2e52", "#6f6da0"], fl: ["#bdb0d6", "#7b78a8", "#403f68"], lamp: "#fff1dd", la: .5, pl: ["#f4eef8", "#b9b1d6"] },
    { sky: ["#46438a", "#a85f9f", "#ff9168", "#ffd48e"], hill: ["#a0587e", "#74426f"], apr: ["#c9736c", "#74456f"], st: "#49365f", dk: "#2c2145", hi: "#ffbd8a", ce: ["#2a2145", "#80507c"], fl: ["#f0a07a", "#8c5478", "#3a2850"], lamp: "#ffd9a0", la: .75, pl: ["#ffe0c4", "#b0708c"] },
    { sky: ["#191f55", "#1f5f8c", "#45bdb9", "#ffc49a"], hill: ["#2c6d86", "#234d70"], apr: ["#3d8c98", "#234a70"], st: "#26355f", dk: "#141c3d", hi: "#7fe6d8", ce: ["#161a3c", "#34598a"], fl: ["#58b8b8", "#2d5c88", "#182550"], lamp: "#ffb878", la: 1, pl: ["#c4ece6", "#4e84a4"] }];
  // airliner seen from the side, nose to the left, wheels at 0,0, plain paint
  const jet = (g, c, tail, night, k) => {
    g.fillStyle = k.col("#1d1c40", .3); g.beginPath(); g.ellipse(2, .4, 46, 1.6, 0, 0, 7); g.fill();
    g.fillStyle = tail; poly(g, [[36, -13], [48, -31], [55, -31], [52, -12]]); g.fillStyle = k.col("#ffffff", .22); poly(g, [[36, -13], [48, -31], [49.4, -31], [40, -13]]);
    g.fillStyle = lin(g, 0, -15, 0, -4, [[0, c[0]], [.45, c[0]], [1, c[1]]]); g.beginPath(); g.moveTo(-52, -8); g.quadraticCurveTo(-50, -13.6, -40, -14.6); g.lineTo(40, -14.6); g.quadraticCurveTo(54, -14.4, 60, -12.6); g.quadraticCurveTo(50, -7, 34, -4.6); g.lineTo(-42, -4.6); g.quadraticCurveTo(-51, -5, -52, -8); g.fill();
    g.fillStyle = tail; g.fillRect(-44, -8.2, 86, .9); g.fillStyle = c[1]; poly(g, [[44, -12], [62, -15], [64, -14.4], [54, -10.6]]);
    g.fillStyle = night ? "#ffd9a0" : "#5a5688"; for (let i = 0; i < 24; i++) g.fillRect(-36 + i * 3, -11.8, 1.3, 1.5); poly(g, [[-49.4, -11], [-45, -12.8], [-44, -10.8], [-49, -10]]);
    g.fillStyle = k.mix(c[1], "#2a2850", .3); poly(g, [[-8, -6.4], [8, -6.6], [30, -2.6], [26, -2]]); g.fillStyle = c[0]; g.beginPath(); g.ellipse(-4, -3.4, 6.4, 2.5, 0, 0, 7); g.fill(); g.fillStyle = "#3a3660"; g.beginPath(); g.ellipse(-9.4, -3.4, 1.2, 2.3, 0, 0, 7); g.fill();
    for (const x of [-38, 6, 11]) { g.fillRect(x - .4, -5, .8, 4); g.beginPath(); g.arc(x, -1.2, 1.3, 0, 7); g.fill(); }
  };
  const sky = (k, s, m) => make(s.w, FL + 1, s.q, (g) => { const c = M[m], w = s.w, r = k.rng(44);
    g.fillStyle = lin(g, 0, 26, 0, EY + 3, [[0, c.sky[0]], [.38, c.sky[1]], [.78, c.sky[2]], [1, c.sky[3]]]); g.fillRect(0, 0, w, FL + 1);
    if (m > 1) for (let i = 0; i < w / 7; i++) { g.fillStyle = k.col("#e8fff8", .25 + r() * .6); const z = .5 + r() * .6; g.fillRect(r() * w, 40 + r() * r() * 40, z, z); }
  });
  // hills, far terminal, tower, apron and parked planes: a layer of its own, so sun and clouds pass behind it
  const land = (k, s, m) => make(s.w, FL - LT + 1, s.q, (g) => { const c = M[m], w = s.w; g.translate(0, -LT);
    for (let j = 0; j < 2; j++) { g.fillStyle = lin(g, 0, 88, 0, EY + 4, [[0, c.hill[j]], [1, k.mix(c.hill[j], c.sky[3], .45)]]); g.beginPath(); g.moveTo(0, FL); for (let x = 0; x <= w + 4; x += 4) g.lineTo(x, EY - 3 + j * 2 - (6 - j * 3) * (1 + Math.sin(x * .021 + j * 2) * .7 + Math.sin(x * .053 + j) * .35)); g.lineTo(w + 4, FL); g.fill(); }
    // low far terminal and its lights
    for (let x = -20; x < w; x += 210) { g.fillStyle = k.mix(c.hill[1], c.dk, .35); g.fillRect(x + 6, EY - 5, 74, 7); g.fillRect(x + 22, EY - 8, 30, 4); g.fillStyle = k.col(c.lamp, .35 + m * .28); for (let i = 0; i < 22; i++) g.fillRect(x + 9 + i * 3.2, EY - 3, 2, 1.2); }
    // tower
    for (let x = s.fx - 34; x < w; x += 340) { const b = k.mix(c.hill[1], c.dk, .55); g.fillStyle = b; poly(g, [[x - 2.4, EY + 2], [x - 1.7, 72], [x + 1.7, 72], [x + 2.4, EY + 2]]); poly(g, [[x - 3, 72], [x - 6.4, 66], [x + 6.4, 66], [x + 3, 72]]); g.fillRect(x - 5.4, 61, 10.8, 1.4); g.fillRect(x - .3, 54, .6, 8); g.fillStyle = m ? "#ffd9a0" : k.mix(c.sky[3], "#ffffff", .3); g.fillRect(x - 5.6, 62.4, 11.2, 3.4); g.fillStyle = b; for (let i = -1; i < 2; i++) g.fillRect(x + i * 2.8 - .25, 62.4, .5, 3.4); g.fillStyle = k.col(c.hi, .6); g.fillRect(x + 1, 72, .5, 28); }
    g.fillStyle = lin(g, 0, EY + 1, 0, FL, [[0, c.apr[0]], [1, c.apr[1]]]); g.fillRect(0, EY + 1.4, w, 30); g.fillStyle = k.col("#fff4e0", .28); g.fillRect(0, EY + 4, w, .4);
    g.strokeStyle = k.col("#ffd48e", .55); g.lineWidth = .7; g.beginPath(); g.moveTo(0, 119); g.lineTo(w, 119); g.stroke();
    s.jets.forEach((x, i) => { g.save(); g.translate(x, 118); g.scale(1.12, 1.12); jet(g, c.pl, ["#f0774a", "#2ba6a6", "#8a63c0"][i % 3], m > 1, k); g.restore();
      const v = x - 84; g.fillStyle = k.col("#1d1c40", .3); g.fillRect(v - 7, 119.4, 17, 1); g.fillStyle = "#f0a050"; g.fillRect(v - 6, 114.6, 6, 4); g.fillStyle = c.pl[1]; g.fillRect(v + 1, 116.6, 8, 1.4); g.fillStyle = c.dk; for (const d of [-4, -.6, 7]) { g.beginPath(); g.arc(v + d, 119, 1.1, 0, 7); g.fill(); } });
  });
  const hall = (k, s, m) => make(s.w + PAD * 2, FL + 12, s.q, (g) => { const c = M[m], w = s.w + PAD * 2, fx = s.fx + PAD;
    // ceiling, ribs run away from us to the window wall
    g.fillStyle = lin(g, 0, 0, 0, CE, [[0, c.ce[0]], [1, c.ce[1]]]); g.fillRect(0, 0, w, CE);
    const at = (x, y) => fx + (x - fx) * (EY - y) / (EY - CE);
    for (let x = fx - BAY * 8 + 13; x < w + BAY * 5; x += 26) { g.fillStyle = k.col(c.dk, .5); poly(g, [[x - 1.2, CE], [x + 1.2, CE], [at(x + 1.2, 0), 0], [at(x - 1.2, 0), 0]]); g.fillStyle = k.col(c.hi, .28); poly(g, [[x + 1.2, CE], [x + 1.7, CE], [at(x + 2, 0), 0], [at(x + 1.2, 0), 0]]); }
    for (let x = fx - BAY * 8; x < w + BAY * 5; x += 52) { g.fillStyle = k.col(c.lamp, .22 * c.la); poly(g, [[x - 3.4, CE - 1], [x + 3.4, CE - 1], [at(x + 3.4, 4), 4], [at(x - 3.4, 4), 4]]); g.fillStyle = k.col(c.lamp, .45 + .5 * c.la); poly(g, [[x - 1.3, CE - 2], [x + 1.3, CE - 2], [at(x + 1.3, 6), 6], [at(x - 1.3, 6), 6]]); }
    [33, 24, 12].forEach((y, i) => { g.fillStyle = k.col(c.dk, .55); g.fillRect(0, y, w, 1 + i * .5); g.fillStyle = k.col(c.hi, .2); g.fillRect(0, y + 1 + i * .5, w, .5); });
    // window wall: everything not painted stays open
    g.fillStyle = c.dk; g.fillRect(0, CE - 1, w, 4); g.fillStyle = k.col(c.hi, .7); g.fillRect(0, CE + 3, w, .6);
    for (let x = fx - BAY * 8 + 26; x < w + 9; x += 26) { g.fillStyle = c.st; g.fillRect(x - .8, CE, 1.6, FL - CE); g.fillStyle = k.col(c.hi, .75); g.fillRect(x + .5, CE + 3, .45, FL - CE - 3); }
    [66].forEach((y) => { g.fillStyle = c.st; g.fillRect(0, y, w, 1.2); g.fillStyle = k.col(c.hi, .6); g.fillRect(0, y + 1.2, w, .4); });
    // soft reflections of the lamps in the glass
    g.fillStyle = k.col("#ffffff", .06); for (let x = fx - BAY * 6; x < w + 60; x += 104) { poly(g, [[x, CE + 4], [x + 22, CE + 4], [x - 14, FL], [x - 36, FL]]); poly(g, [[x + 27, CE + 4], [x + 31, CE + 4], [x - 5, FL], [x - 9, FL]]); }
    g.fillStyle = c.dk; g.fillRect(0, FL - 3, w, 4); g.fillStyle = k.col(c.hi, .55); g.fillRect(0, FL - 3.3, w, .5);
    // branching steel columns
    for (let x = fx - BAY * 7.5; x < w + 60; x += BAY) { const b = FL + 5, br = (dx, y, a) => { g.lineWidth = a; g.beginPath(); g.moveTo(x, 80); g.quadraticCurveTo(x + dx * .12, 60, x + dx, y); g.stroke(); };
      g.lineCap = "round"; g.strokeStyle = k.mix(c.st, c.dk, .35); br(-46, 32, 2); br(46, 32, 2); g.strokeStyle = c.st; br(-26, 24, 2.6); br(26, 24, 2.6); g.strokeStyle = k.col(c.hi, .55); g.lineWidth = .6; g.beginPath(); g.moveTo(x + 1.6, 80); g.quadraticCurveTo(x + 4.8, 60, x + 27, 24); g.stroke();
      g.fillStyle = lin(g, x - 3, 0, x + 3, 0, [[0, c.dk], [.6, c.st], [.82, c.hi], [1, c.st]]); poly(g, [[x - 2.6, 78], [x + 2.6, 78], [x + 3.2, b], [x - 3.2, b]]); g.fillStyle = c.dk; g.fillRect(x - 4.6, b - 1.6, 9.2, 2); }
  });
  // polished floor with the windows mirrored in it; 40 spare units on both sides so it can sway
  const floor = (k, s, m) => make(s.w + 80, s.h - FL, s.q, (g) => { const c = M[m], w = s.w + 80, fx = s.fx + 40, d = s.h - FL;
    g.fillStyle = lin(g, 0, 0, 0, d, [[0, c.fl[0]], [.4, c.fl[1]], [1, c.fl[2]]]); g.fillRect(0, 0, w, d);
    g.save(); g.globalAlpha = .34; g.translate(40, 0); g.scale(1, -.62); g.drawImage(s.sky[m], 0, -FL, s.w, FL + 1); g.drawImage(s.land[m], 0, LT - FL, s.w, FL - LT + 1); g.drawImage(s.hall[m], -PAD, -FL, s.w + PAD * 2, FL + 12); g.restore();
    const at = (x, y) => fx + (x - fx) * (y + FL - EY) / (FL - EY);
    g.strokeStyle = k.col(c.dk, .2); g.lineWidth = .6; g.beginPath(); for (let x = fx - 1300; x < w + 1300; x += 26) { g.moveTo(x, 0); g.lineTo(at(x, d), d); } [3, 8, 15.5, 26, 41].forEach((y) => { g.moveTo(0, y); g.lineTo(w, y); }); g.stroke();
    g.fillStyle = lin(g, 0, 0, 0, d, [[0, k.col(c.dk, .35)], [.12, k.col(c.dk, 0)], [.6, k.col(c.dk, 0)], [1, k.col(c.dk, .55)]]); g.fillRect(0, 0, w, d);
  });
  // people, feet at 0,0, height 30. Standing ones only; v picks clothes and luggage
  const COAT = ["#3d3a6e", "#a8553f", "#2c7d84", "#6b4c8f", "#c98a5a", "#34466f", "#8c4468"];
  const person = (g, k, v, legs) => { const c = COAT[v % 7], d = k.mix(c, "#1c1a3c", .55), r = k.mix(c, "#ffd9b0", .55), sk = "#6d4348", hr = ["#26203c", "#4a2c38", "#2c2434"][v % 3];
    g.fillStyle = d; if (legs) { g.fillRect(-2.9, -13, 2.5, 13); g.fillRect(.4, -13, 2.5, 13); g.fillRect(-3.5, -1.2, 3.1, 1.2); g.fillRect(.4, -1.2, 3.1, 1.2); }
    g.fillStyle = c; g.beginPath(); g.moveTo(-3.6, -11 + (v % 2 ? 2.5 : 0)); g.lineTo(-4.3, -21); g.quadraticCurveTo(-4, -24.6, -1.4, -24.8); g.lineTo(1.4, -24.8); g.quadraticCurveTo(4, -24.6, 4.3, -21); g.lineTo(3.6, -11 + (v % 2 ? 2.5 : 0)); g.fill();
    g.fillStyle = d; g.fillRect(-4.6, -22, 1.5, 10.5); g.fillStyle = r; g.beginPath(); g.moveTo(1.6, -24.8); g.quadraticCurveTo(4.2, -24.4, 4.6, -21); g.lineTo(4.4, -11.6); g.lineTo(3.7, -11.6); g.lineTo(3.8, -21); g.fill();
    g.fillStyle = sk; g.fillRect(-1, -26, 2, 2); g.beginPath(); g.ellipse(0, -27.6, 2.1, 2.5, 0, 0, 7); g.fill(); g.fillStyle = hr; g.beginPath(); g.ellipse(-.3, -28.2, 2.4, 2.3, 0, 0, 7); g.fill(); if (v % 3 == 1) { g.fillRect(-2.6, -28.6, 2.6, 5); }
    if (v % 4 == 0) { g.fillStyle = "#e08a55"; g.fillRect(-10, -9, 5, 8); g.fillStyle = "#8f4c44"; g.fillRect(-10, -9, 1, 8); g.fillRect(-10, -6, 5, .6); g.fillStyle = "#26203c"; g.fillRect(-8, -13, .6, 4); g.fillRect(-9.6, -1, 1.1, 1); g.fillRect(-6.4, -1, 1.1, 1); }
    if (v % 4 == 2) { g.fillStyle = "#e6b35c"; g.beginPath(); g.moveTo(-3.8, -23); g.quadraticCurveTo(-7.8, -22, -7.2, -15); g.lineTo(-3.8, -14.6); g.fill(); } };
  // the still one: seen from behind, long coat, scarf and one case
  const hero = (g, k) => { g.fillStyle = "#191734"; g.fillRect(-3.4, -9, 2.8, 9); g.fillRect(.6, -9, 2.8, 9); g.fillRect(-4, -1.2, 3.5, 1.4); g.fillRect(.6, -1.2, 3.5, 1.4);
    g.fillStyle = "#262348"; g.beginPath(); g.moveTo(-5.4, -6.4); g.quadraticCurveTo(-4.4, -15, -5.3, -20.6); g.quadraticCurveTo(-5, -24.6, -1.6, -25); g.lineTo(1.6, -25); g.quadraticCurveTo(5, -24.6, 5.3, -20.6); g.quadraticCurveTo(4.4, -15, 5.4, -6.4); g.quadraticCurveTo(0, -5.4, -5.4, -6.4); g.fill();
    g.fillStyle = "#1b1938"; g.fillRect(-.25, -13, .6, 7); g.fillRect(-5.8, -21.4, 1.8, 10.8); g.fillRect(4, -21.4, 1.8, 10.8); g.fillRect(-4.3, -15.2, 8.6, .8);
    g.fillStyle = "#ffc592"; g.beginPath(); g.moveTo(2, -25); g.quadraticCurveTo(5.4, -24.6, 5.9, -20.6); g.lineTo(5.8, -10.8); g.lineTo(5.2, -10.8); g.lineTo(5.2, -20.6); g.quadraticCurveTo(4.6, -23.8, 2, -24.4); g.fill(); g.fillRect(5, -9.5, .5, 3);
    g.fillStyle = "#f07a48"; g.beginPath(); g.ellipse(0, -25, 3.1, 1.5, 0, 0, 7); g.fill(); g.fillStyle = "#c4553c"; poly(g, [[-2.6, -25], [-.6, -24.6], [-1, -16.4], [-3, -16.8]]);
    g.fillStyle = "#2a1f38"; g.beginPath(); g.ellipse(0, -28.4, 2.6, 2.9, 0, 0, 7); g.fill(); g.strokeStyle = "#ffc592"; g.lineWidth = .6; g.beginPath(); g.ellipse(0, -28.4, 2.5, 2.8, 0, -1.2, .9); g.stroke();
    g.fillStyle = "#2b9a9c"; g.beginPath(); g.roundRect(8, -11.4, 7.6, 10.4, 1); g.fill(); g.fillStyle = "#1b6474"; for (const x of [9.6, 11.5, 13.4]) g.fillRect(x, -10.6, .6, 8.8); g.fillStyle = "#a8f0e0"; g.fillRect(15, -10.8, .5, 9); g.fillStyle = "#191734"; g.fillRect(9.8, -15.6, .5, 4.4); g.fillRect(13.2, -15.6, .5, 4.4); g.fillRect(9.8, -16, 3.9, .8); g.fillRect(8.6, -1.1, 1.4, 1.3); g.fillRect(13.6, -1.1, 1.4, 1.3); };
  // near dark edge: seats seen from behind, and a planter
  const near = (k, s) => make(s.w, 60, s.q, (g) => { const seats = (x, n) => { g.fillStyle = "#0f1130"; g.fillRect(x - 2, 47, n * 19 + 2, 3); for (let i = 0; i < n; i++) { const a = x + i * 19; g.fillStyle = "#171a40"; g.beginPath(); g.roundRect(a, 25, 17, 21, 3); g.fill(); g.fillStyle = "#23285a"; g.beginPath(); g.roundRect(a + 1.6, 27, 13.8, 17, 2); g.fill(); g.fillStyle = "#8d86c4"; g.fillRect(a + 2.4, 25, 12.4, .6); g.fillStyle = "#0f1130"; g.fillRect(a - 1.8, 36, 1.8, 11); } g.fillRect(x + 6, 48, 2, 14); g.fillRect(x + n * 19 - 10, 48, 2, 14); };
    const plant = (x) => { const r = k.rng(7 + x | 0); g.lineCap = "round"; for (let i = 0; i < 17; i++) { const a = (i / 16 - .5) * 2.5, l = 24 + r() * 14, X = x + Math.sin(a) * l, Y = 44 - Math.cos(a) * l * .95, f = i % 3; g.fillStyle = ["#12213e", "#19345a", "#1f4a68"][f]; const nx = Math.cos(a) * 2.7, ny = Math.sin(a) * 2.7, mx = x + Math.sin(a * .6) * l * .55, my = 44 - l * .62; g.beginPath(); g.moveTo(x, 46); g.quadraticCurveTo(mx - nx, my - ny, X, Y); g.quadraticCurveTo(mx + nx, my + ny, x, 46); g.fill(); } g.fillStyle = "#12143a"; poly(g, [[x - 13, 42], [x + 13, 42], [x + 10, 62], [x - 10, 62]]); g.fillStyle = "#5a5a94"; g.fillRect(x - 13, 42, 26, .7); };
    plant(14); seats(s.w - 88, 5); if (s.w > 600) { seats(s.fx + 205, 4); plant(s.fx + 188); plant(s.w - 104); } });
  const build = (W, H, u, k, z) => { const w = W / u, h = H / u, s = { key: W + "/" + H + "/" + u, z, w, h, q: z, fx: w > 600 ? w * .33 : 130 };
    s.jets = []; for (let x = s.fx + 148; x < w + 60; x += 265) s.jets.push(x); if (w > 600) s.jets.push(s.fx - 170);
    s.sky = M.map((_, i) => sky(k, s, i)); s.land = M.map((_, i) => land(k, s, i)); s.hall = M.map((_, i) => hall(k, s, i)); s.floor = M.map((_, i) => floor(k, s, i));
    s.men = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((v) => [0, 1].map((l) => make(18, 32, z, (g) => { g.translate(12, 31); person(g, k, v, l); }))); s.hero = make(30, 36, z * 1.1, (g) => { g.translate(12, 33); hero(g, k); }); s.near = near(k, s);
    s.sun = make(160, 160, 1, (g) => { k.glow(g, 80, 80, 80, "#ffb070", .8, false); }); s.pool = make(80, 80, 1, (g) => k.glow(g, 40, 40, 40, "#ffd9a8", .8, false)); s.shade = make(40, 40, 1, (g) => k.glow(g, 20, 20, 20, "#17163a", .8, false));
    return S = s; };
  const get = (g, W, H, u, k) => { const z = Math.min(4, Math.max(1, Math.abs(g.getTransform().a) * u)); return S && S.key === W + "/" + H + "/" + u && S.z >= z - .01 ? S : build(W, H, u, k, z); };
  const RIB = ["#7d5fc4", "#c58ad8", "#ffe9c8", "#ffb060", "#f0693f", "#1f9fa4", "#7fe8d6"];
  SC["let-it-happen"] = { cd: "tame-impala-currents", song: /^let it happen/i,
    back(g, W, H, u, k) { const s = get(g, W, H, u, k); g.scale(u, u); g.drawImage(s.sky[0], 0, 0, s.w, FL + 1); g.drawImage(s.land[0], 0, LT, s.w, FL - LT + 1); g.drawImage(s.floor[0], -40, FL, s.w + 80, s.h - FL); g.drawImage(s.hall[0], -PAD, 0, s.w + PAD * 2, FL + 12); },
    move(g, W, H, u, k, t, p) {
      const s = get(g, W, H, u, k), w = s.w, h = s.h, fx = s.fx; g.scale(u, u);
      const a = k.ease((p - .06) / .4), b = k.ease((p - .55) / .33), i0 = b > 0 ? 1 : 0, f = b > 0 ? b : a, two = (n, dr) => { if (f < 1) { g.globalAlpha = n == "hall" || n == "land" ? Math.min(1, (1 - f) * 6) : 1; dr(s[n][i0]); g.globalAlpha = 1; } if (f > 0) { g.globalAlpha = f; dr(s[n][i0 + 1]); g.globalAlpha = 1; } };
      const flow = k.ease((p - .05) / .5), hit = Math.pow(.5 + .5 * Math.cos((k.beat(t, 125).f - .12) * 6.2832), 2), tint = (j) => b > 0 ? k.mix(M[1].sky[j], M[2].sky[j], b, 1) : k.mix(M[0].sky[j], M[1].sky[j], a, 1);
      two("sky", (c) => g.drawImage(c, 0, 0, w, FL + 1));
      // a rose and violet afterglow bridges sunset and night
      if (b > 0 && b < 1) { g.globalAlpha = .62 * Math.sin(b * 3.1416); g.fillStyle = lin(g, 0, CE, 0, EY, [[0, "#3c2f86"], [.5, "#9a559f"], [1, "#ff9a86"]]); g.fillRect(0, 0, w, EY + 6); g.globalAlpha = 1; }
      g.save(); g.beginPath(); g.rect(0, CE, w, EY - CE + 6); g.clip();
      // sun goes down to the right of the traveller
      const sx = fx + 62, sy = 74 + p * 44, sa = 1 - b; if (sa > 0) { g.globalAlpha = sa * (.55 + .45 * a); g.drawImage(s.sun, sx - 62, sy - 62, 124, 124); g.globalAlpha = sa; g.fillStyle = k.mix("#fff6e6", "#ffe2a0", a); g.beginPath(); g.arc(sx, sy, 7.5 + a * 2, 0, 7); g.fill(); g.globalAlpha = 1; }
      // long bands of cloud that slowly learn to ripple
      for (let j = 0; j < 6; j++) { const y0 = 51 + j * 7.5, A = .8 + flow * (4.6 - j * .4), th = 1.3 + (j % 3) * .9 + flow * .9; g.fillStyle = k.col(["#ffffff", "#ffd2b0", "#ffb48c", "#f7a0a0", "#ffe0b8", "#ffffff"][j], .16 + .13 * flow); g.beginPath(); const y = (x, q) => y0 + Math.sin(x * .017 + t * .22 + j * 1.3) * A + Math.sin(x * .041 - t * .31 + j * 2.1) * A * .35 + q * th * (1 + .8 * Math.sin(x * .013 - t * .12 + j * 2.6)); for (let x = 0; x <= w + 12; x += 12) g.lineTo(x, y(x, -1)); for (let x = w + 12; x >= -12; x -= 12) g.lineTo(x, y(x, 1)); g.fill(); }
      // a departing plane climbs with its trail
      { const T = 40, D = w + 190, n = (((t + 14) % T) + T) % T / T, x = w + 30 - n * D, y = 92 - Math.pow(n, 1.3) * 52; g.strokeStyle = k.col("#fff4e6", .55); g.lineWidth = .8; g.beginPath(); for (let i = 0; i < 9; i++) { const m = Math.max(0, n - i * 9 / D); g.lineTo(w + 30 - m * D + 4, 92 - Math.pow(m, 1.3) * 52); } g.stroke(); g.fillStyle = "#3b3a70"; g.save(); g.translate(x, y); g.rotate(.13); g.beginPath(); g.ellipse(0, 0, 5.4, .9, 0, 0, 7); g.fill(); poly(g, [[3.4, 0], [6, -3], [6.6, -3], [5.2, .2]]); poly(g, [[-1, 0], [3.4, 2], [4.2, 2], [1.4, 0]]); g.restore(); }
      g.restore(); two("land", (c) => g.drawImage(c, 0, LT, w, FL - LT + 1));
      // floor in slices, the mirrored windows sway like water
      two("floor", (c) => { const D = h - FL, q = s.q; let y = 0, n = 0; while (y < D) { const e = Math.min(D - y, 1.3 + y * .045), sh = flow * Math.min(1, (y + 2) / 14) * (Math.sin(y * .42 / (1 + y * .02) - t * 1.5) * 4.2 + Math.sin(y * .15 + t * .8) * 3) * (.4 + y / 60); g.drawImage(c, 0, y * q, c.width, Math.min(c.height - y * q, e * q + 1), -40 + sh, FL + y, w + 80, Math.min(D - y, e + 1 / q)); y += e; n++; } });
      // late in the song steel and ceiling bend like a reflection; the feet of the columns stay put
      const wave = k.ease((p - .42) / .42); two("hall", (c) => { if (wave <= 0) return g.drawImage(c, -PAD, 0, w + PAD * 2, FL + 12);
        const q = s.q, st = Math.max(1, Math.round(q * 1.4)); for (let y = 0; y < c.height; y += st) { const Y = y / q, e = Math.min(st, c.height - y), sh = wave * k.cl((FL - Y) / 60, 0, 1) * (Math.sin(Y * .105 - t * .9) * 1.7 + Math.sin(Y * .047 + t * .55) * 1.6); g.drawImage(c, 0, y, c.width, e, sh - PAD, Y, w + PAD * 2, e / q); } });
      if (b > 0) { g.fillStyle = "#ff7a50"; for (let x = fx - 34; x < w; x += 340) { g.globalAlpha = b * (.5 + .5 * Math.sin(t * 2)); g.fillRect(x - .7, 53, 1.4, 1.4); } g.globalAlpha = 1; }
      if (sa > 0) { g.globalAlpha = sa * (.45 + .4 * a); g.globalCompositeOperation = "lighter"; g.drawImage(s.pool, sx - 24, FL - 14, 48, h - FL + 22); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; }
      const man = (v, l, x, y, z, al) => { g.globalAlpha = al; g.drawImage(s.men[v][l], x - 12 * z, y - 31 * z, 18 * z, 32 * z); };
      const shade = (x, y, rx, ry, al) => { g.globalAlpha = al; g.drawImage(s.shade, x - rx, y - ry, rx * 2, ry * 2); };
      // walkers by the window, both ways
      const L = Math.ceil((w + 80) / 37) * 37; for (let i = 0; i < L / 37; i++) { const d = i % 3 ? 1 : -1, v = (i * 5 + 3) % 12, x = (((i * 37 + (i * i * 13) % 17 + d * t * (5.5 + i % 4)) % L) + L) % L - 40, y = 129.5 + (i % 2) * 1.6, z = .43, st = Math.sin(t * 6.4 + i * 2); shade(x, y, 5, 1.4, .7); g.save(); g.translate(x, y); g.scale(d * z, z); g.globalAlpha = 1; g.strokeStyle = "#23214a"; g.lineWidth = 2.5; g.beginPath(); g.moveTo(st * 4.2, -.6); g.lineTo(0, -13); g.lineTo(-st * 4.2, -.6); g.stroke(); g.restore(); if (d > 0) man(v, 0, x, y - Math.abs(st) * .3, z, 1); else { g.save(); g.translate(x, 0); g.scale(-1, 1); man(v, 0, 0, y - Math.abs(st) * .3, z, 1); g.restore(); } }
      g.globalAlpha = 1;
      // moving walkway: far glass, belt, riders, near glass
      const wy = 141, dk = k.mix(k.mix("#33335a", "#2c2145", a), "#141c3d", b), hi = k.mix(k.mix("#d9d2f2", "#ffc79a", a), "#8becdc", b);
      g.fillStyle = k.col("#ffffff", .1); g.fillRect(0, wy - 11, w, 8); g.fillStyle = dk; g.fillRect(0, wy - 11.6, w, 1.1); g.fillRect(0, wy - 3.4, w, 7); g.fillStyle = k.col("#8f8cc0", .55); g.fillRect(0, wy - 2.6, w, 5);
      const sp = 15, bx = t * sp % 6; g.fillStyle = k.col("#1b1a3c", .55); for (let x = -6 + bx; x < w; x += 6) g.fillRect(x, wy - 2.6, 1, 5);
      const N = Math.ceil((w + 120) / 43), LL = N * 43; for (let i = 0; i < N; i++) { const x = ((i * 43 + (i * i * 7) % 19 + t * sp) % LL) - 60, v = (i * 7 + 1) % 12, tr = flow * (1 - .3 * b);   // riders smear as the flow takes over
        shade(x, wy, 6, 1.6, .8); for (let j = 4; j > 0; j--) if (tr > .02) man(v, 1, x - j * 3.6 * tr - j * j * .5 * tr, wy, .6, .2 * tr * (1 - j * .16)); man(v, 1, x, wy, .6, 1 - .3 * flow); if (i % 3 == 0) man((v + 5) % 12, 1, x + 8, wy + .8, .57, 1 - .3 * flow); }
      g.globalAlpha = 1; g.fillStyle = k.col("#e8f4ff", .13); g.fillRect(0, wy - 8, w, 11); g.fillStyle = k.col("#ffffff", .3); for (let x = fx - BAY * 6 + 13; x < w; x += 52) g.fillRect(x, wy - 8, .5, 11);
      g.fillStyle = dk; g.fillRect(0, wy - 9.2, w, 1.7); g.fillRect(0, wy + 2.6, w, 3); g.fillStyle = hi; g.fillRect(0, wy - 9.4, w, .5); g.globalAlpha = .6; g.fillRect(0, wy + 2.6, w, .5); g.globalAlpha = 1;
      g.fillStyle = k.col("#fff4e0", .55); for (let x = -40 + t * sp % 40; x < w; x += 40) g.fillRect(x, wy - 8.6, 9, .5);
      // the current: one striped band leaves the walkway, rolls, and at last closes a loop round the one who stands still
      const ra = k.ease((p - .08) / .26), foot = 165, on = k.ease((p - .045) / .05), head = -60 + (w + 170) * k.cl((p - .05) / .13, 0, 1);
      if (on > 0) { const R = 1 + 47 * k.ease((p - .12) / .7) + Math.sin(t * .5) * 1.2 * flow, DR = 20, P = [], thin = k.cl(R / 23, .34, 1);
        const near = (x) => 1 - k.ease((Math.abs(x - fx) - DR) / 105), base = (x) => { const e = near(x); return wy + 1 + 21 * ra * e + (1 - e) * flow * (Math.sin(x * .024 - t * .55) * 7 + Math.sin(x * .011 + t * .3) * 6 - 5); };
        for (let x = -20; x < fx - DR; x += 9) P.push([x, base(x)]);
        const y0 = base(fx); for (let i = 0; i <= 64; i++) { const th = i / 64, q = th * 6.2832; P.push([fx - DR + th * DR * 2 + R * Math.sin(q), y0 - R * 1.03 * (1 - Math.cos(q))]); }
        for (let x = fx + DR + 9; x < w + 24; x += 9) P.push([x, base(x)]);
        const nn = P.length, NX = [], wd = []; let len = 0; for (let i = 0; i < nn; i++) { const c = P[Math.max(0, i - 1)], d = P[Math.min(nn - 1, i + 1)], X = d[0] - c[0], Y = d[1] - c[1], l = Math.hypot(X, Y) || 1; len += l / 2; NX.push([-Y / l, X / l]); wd.push((1.05 + .75 * flow + hit * .1) * (1 + .36 * Math.sin(len * .021 - t * .7)) * (1 - (1 - thin) * near(P[i][0])) * k.ease((head - P[i][0]) / 70)); }
        const line = (o) => { g.beginPath(); for (let i = 0; i < nn; i++) { const e = o * wd[i]; g.lineTo(P[i][0] + NX[i][0] * e, P[i][1] + NX[i][1] * e); } };
        g.lineJoin = "round"; g.lineCap = "butt"; g.globalAlpha = ra * .14; g.strokeStyle = "#ffd9a8"; g.lineWidth = 6 + 18 * thin; line(0); g.stroke();
        RIB.forEach((c, i) => { g.globalAlpha = on * .92; g.fillStyle = c; const at = (n, o) => g.lineTo(P[n][0] + NX[n][0] * wd[n] * o, P[n][1] + NX[n][1] * wd[n] * o); g.beginPath(); for (let n = 0; n < nn; n++) at(n, (i - 3.5) * 1.2); for (let n = nn - 1; n >= 0; n--) at(n, (i - 2.45) * 1.2); g.fill("nonzero"); });
        g.strokeStyle = "#fffdf0"; g.lineWidth = .8; for (let i = 0; i < 4; i++) { g.globalAlpha = on * .75; g.setLineDash([26 + i * 9, 74 + i * 17]); g.lineDashOffset = -t * (34 + i * 9) - i * 31; line(i * 2 - 3.2); g.stroke(); } g.setLineDash([]); g.globalAlpha = 1;
        // its light on the floor
        g.globalCompositeOperation = "lighter"; g.globalAlpha = ra * (.35 + .3 * b + .06 * hit); g.drawImage(s.pool, fx - 78, foot - 15, 156, 30); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; }
      // the traveller, quite still, long shadow towards us
      g.fillStyle = lin(g, 0, foot, 0, h, [[0, "rgba(20,18,50,.6)"], [1, "rgba(20,18,50,.05)"]]); poly(g, [[fx - 5, foot - .4], [fx + 5, foot - .4], [fx - 5, h], [fx - 21, h]]); poly(g, [[fx + 9, foot - .4], [fx + 16, foot - .4], [fx + 9, h - 5], [fx, h - 5]]); shade(fx + 4, foot, 15, 2.6, 1); g.globalAlpha = 1;
      g.drawImage(s.hero, fx - 12 * 1.06, foot - 33 * 1.06, 30 * 1.06, 36 * 1.06);
      // rings run out from the feet
      if (flow > 0) { for (let i = 0; i < 4; i++) { const n = ((t * .13 + i / 4) % 1), r = 14 + n * 120; g.strokeStyle = k.col(i % 2 ? "#8ff0e0" : "#ffe2bc", .42 * flow * Math.sin(n * 3.1416)); g.lineWidth = 1; g.beginPath(); g.ellipse(fx, foot, r, r * .17, 0, .05, 3.09); g.stroke(); } }
      g.drawImage(s.near, 0, h - 50, w, 60);
    } };
}
