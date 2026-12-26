// Original drawing; no cover art, logos, characters or lyrics.
{
  // lengths are in units of u: back and move scale the canvas first. Light comes from the high windows, upper right.
  let S = null;
  const BPM = 116.8, WALL = 121;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const poly = (g, c, a) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); };
  const box = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const oval = (g, c, x, y, a, b) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); };
  const lin = (g, x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach((s) => q.addColorStop(s[0], s[1])); return q; };
  const size = (y) => .68 + (y - 122) / 54 * .42;   // how tall a person stands at floor line y
  const pulse = (f) => f < .14 ? f / .14 * (2 - f / .14) : Math.pow(1 - (f - .14) / .86, 2);   // smooth thump on the beat

  // ---------- the hall ----------
  const hall = (g, k, s) => {
    const { w, h, fx, hx, wins } = s, r = k.rng(11), lit = (x) => Math.exp(-Math.pow((x - fx - 40) / 190, 2));
    // plaster, warmer near the lit windows
    k.sky(g, w, h, [[0, "#1d1a0f"], [.17, "#3d3115"], [.4, "#6d5423"], [.62, "#4f3e1c"], [1, "#2b2412"]]);
    k.glow(g, fx + 60, 58, 190, "#c08a30", .34);
    for (let i = 0; i < w * .5; i++) { const x = r() * w, y = 26 + r() * 62; box(g, r() < .5 ? "rgba(20,16,6,.07)" : "rgba(240,200,110,.045)", x, y, 4 + r() * 13, .5 + r() * 1.6); }
    // painted block wall below: bottle green, with a cream line
    g.fillStyle = lin(g, 0, 77, 0, WALL, [[0, "#2c4f3a"], [1, "#152a20"]]); g.fillRect(0, 77, w, WALL - 77);
    for (let y = 77, j = 0; y < WALL; y += 5.5, j++) { box(g, "rgba(8,18,12,.32)", 0, y, w, .5); for (let x = (j % 2) * 6; x < w; x += 12) box(g, "rgba(8,18,12,.28)", x, y, .5, 5.5); }
    box(g, "#a98c48", 0, 75.4, w, 1.7); box(g, "rgba(20,14,4,.45)", 0, 77.1, w, 1);
    // pilasters between the windows
    wins.forEach((x) => { const a = x + 32; g.fillStyle = lin(g, a - 4, 0, a + 4, 0, [[0, "#3b2f16"], [.7, "#6b5326"], [1, "#94763a"]]); g.fillRect(a - 4, 20, 8, 55.4); box(g, "#22402f", a - 4, 77, 8, WALL - 77); box(g, "rgba(190,200,130,.2)", a + 3.3, 77, .7, WALL - 77); box(g, "rgba(10,8,2,.3)", a - 7, 22, 3, 99); });
    // tall steel windows, old frosted glass
    wins.forEach((x, n) => { const main = n === s.main, X = x - 22, Y = 31, a = main ? 1 : .5 + .3 * lit(x);
      box(g, "#241c0c", X - 2, Y - 2, 48, 40); box(g, "#8f7336", X - 3, Y + 37.4, 50, 2.4); box(g, "rgba(12,9,2,.45)", X - 3, Y + 39.8, 50, 1.4);
      for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const m = r(); g.fillStyle = k.mix("#7d6a2e", main ? "#fff0b4" : "#e9c96e", a * (.72 + m * .3) - j * .03); g.fillRect(X + i * 7.35 + .5, Y + j * 9 + .5, 6.4, 8.1); if (m > .8) box(g, "rgba(70,84,44,.35)", X + i * 7.35 + .5, Y + j * 9 + .5, 6.4, 8.1); box(g, "rgba(255,250,215," + (.12 + .2 * a).toFixed(2) + ")", X + i * 7.35 + .5, Y + j * 9 + .5, 6.4, .7); }
      k.glow(g, x, 49, main ? 62 : 44, "#ffd878", main ? .5 : .2 * a); });
    // roof: steel trusses, far pair and near pair
    box(g, "rgba(18,16,8,.55)", 0, 0, w, 15);
    const truss = (y, d, c, hi) => { g.strokeStyle = c; g.lineWidth = 1.1; g.beginPath(); for (let x = -8; x < w + 20; x += 16) { g.moveTo(x, y + d); g.lineTo(x + 8, y); g.lineTo(x + 16, y + d); } g.stroke(); box(g, c, 0, y - 1, w, 1.8); box(g, c, 0, y + d - .6, w, 2.2); box(g, hi, 0, y + d - .9, w, .5); };
    truss(15, 8, "#30280f", "rgba(210,170,80,.22)"); truss(5, 14, "#16150b", "rgba(230,185,90,.3)");
    // plain felt pennants on a cord, no writing
    const flags = (x0, x1) => { for (let x = x0, i = 0; x < x1; x += 11, i++) { poly(g, ["#2f5a40", "#b88a33", "#6e3a22"][i % 3], [x, 69.6, x + 7.5, 69.6, x + 3.7, 76.5]); poly(g, "rgba(255,225,140,.2)", [x + 4, 69.6, x + 7.5, 69.6, x + 3.7, 76.5]); } box(g, "#2a200d", x0 - 3, 69.2, x1 - x0 + 4, .6); };
    // wooden bleachers, stepped up against the wall
    const stand = (x0, x1) => { const N = 6, top = 84, d = (WALL - top) / N;
      box(g, "rgba(6,10,5,.4)", x0 - 3, top - 5, x1 - x0 + 3, 6);
      for (let i = 0; i < N; i++) { const y = top + i * d, f = i / N, e = i * 1.3;
        g.fillStyle = lin(g, 0, y, 0, y + d, [[0, "#170f06"], [.5, "#2a1b0b"], [1, "#3a2610"]]); g.fillRect(x0 - e, y + 1.8, x1 - x0 + e * 2, d);
        for (let x = x0 + 8; x < x1; x += 22) box(g, "rgba(120,84,38,.4)", x, y + 2, 1, d - 2);
        box(g, k.mix("#7d5524", "#a97632", f), x0 - e, y - .6, x1 - x0 + e * 2, 2.6);
        for (let x = x0 - e; x < x1 + e - 4;) { const l = 16 + r() * 34, q = Math.min(l, x1 + e - x); box(g, r() < .5 ? "rgba(255,205,110,.13)" : "rgba(40,20,4,.16)", x, y - .6, q, 2.6); box(g, "rgba(35,18,4,.5)", x, y - .6, .5, 2.6); x += l; }
        const hi = lin(g, x0, 0, x1, 0, [0, .25, .5, .75, 1].map((q) => [q, k.col("#ffdf8e", .15 + .7 * lit(x0 + (x1 - x0) * q))])); g.fillStyle = hi; g.fillRect(x0 - e, y - .8, x1 - x0 + e * 2, .6); }
      for (let a = x0 + 62; a < x1 - 30; a += 128) for (let i = 0; i < N; i++) { const y = top + i * d; box(g, "#1b1207", a - 6, y - .8, 12, d + .8); box(g, "#966c32", a - 6, y + 2.2, 12, 1.5); box(g, "#5d411c", a - 6, y - .8, 12, 1.7); }
      box(g, "rgba(5,6,2,.5)", x0 - 9, WALL, x1 - x0 + 18, 2.4); };
    stand(-20, hx - 54); stand(hx + 54, w + 20);
    // things left on the benches
    const cloth = (x, y, c) => { box(g, "rgba(10,5,1,.45)", x - 2, y - .2, 10, 1.3); g.fillStyle = c; g.beginPath(); g.roundRect(x, y - 7.4, 7, 7.8, [3, 3, 1, 1]); g.fill(); g.strokeStyle = c; g.lineWidth = .8; g.beginPath(); g.arc(x + 3.5, y - 7.6, 1.3, 3.14, 0); g.stroke(); box(g, "rgba(15,8,2,.35)", x + 1.2, y - 3.8, 4.6, 3.2); box(g, "rgba(255,222,140,.5)", x + 6.4, y - 5.4, .6, 5.4); };
    cloth(fx - 98, 90, "#7a3f22"); cloth(fx + 86, 96.5, "#2f5a42"); cloth(hx + 96, 90, "#a57a2c"); cloth(hx + 214, 102.6, "#7a3f22"); cloth(fx - 214, 96.5, "#a57a2c");
    // green double doors, one leaf open on a dark corridor, and the hoop above
    box(g, "#8a6c30", hx - 19, 79, 38, WALL - 79); box(g, "#0d130d", hx - 17, 81, 34, WALL - 81); g.fillStyle = lin(g, 0, 81, 0, WALL, [[0, "#251f0e"], [1, "#4b3b18"]]); g.fillRect(hx - 13, 84, 28, WALL - 84); box(g, "#17160c", hx - 13, 84, 28, 15);
    poly(g, "#1d3a2a", [hx - 17, 81, hx - 26, 78.5, hx - 26, WALL + 3, hx - 17, WALL]); poly(g, "#40694e", [hx - 26, 78.5, hx - 25, 78.7, hx - 25, WALL + 2.8, hx - 26, WALL + 3]); poly(g, "#1d3a2a", [hx + 17, 81, hx + 26, 78.5, hx + 26, WALL + 3, hx + 17, WALL]); poly(g, "rgba(230,200,110,.5)", [hx + 20, 86, hx + 23, 85.4, hx + 23, 97, hx + 20, 96.8]); poly(g, "rgba(230,200,110,.35)", [hx - 20, 86, hx - 23, 85.4, hx - 23, 97, hx - 20, 96.8]);
    for (const e of [-1, 1]) { box(g, "#4b5a36", hx + e * 40 - 9, 88, 18, WALL - 88); for (let i = 0; i < 3; i++) { box(g, "rgba(12,20,10,.5)", hx + e * 40 - 9 + i * 6, 88, .6, WALL - 88); } box(g, "rgba(235,205,120,.3)", hx + e * 40 - 9, 87.6, 18, .7); }
    g.strokeStyle = "#1d180b"; g.lineWidth = 1.4; g.beginPath(); g.moveTo(hx - 9, 24); g.lineTo(hx - 9, 44); g.moveTo(hx + 9, 24); g.lineTo(hx + 9, 44); g.stroke();
    box(g, "rgba(10,8,2,.35)", hx - 21, 43, 36, 25); box(g, "#c9b27a", hx - 18, 40, 36, 25); g.fillStyle = lin(g, hx - 18, 0, hx + 18, 0, [[0, "#a18a52"], [1, "#e9d398"]]); g.fillRect(hx - 17, 41, 34, 23); g.strokeStyle = "#5e3219"; g.lineWidth = 1; g.strokeRect(hx - 6, 49, 12, 9.5);
    g.strokeStyle = "rgba(240,226,180,.75)"; g.lineWidth = .5; g.beginPath(); for (let i = -3; i <= 3; i++) { g.moveTo(hx + i * 1.9, 62.5); g.quadraticCurveTo(hx + i * 1.2, 67, hx + i * 1.1 + 1, 71.5); g.moveTo(hx + i * 1.9, 62.5); g.quadraticCurveTo(hx + i * 1.2, 67, hx + i * 1.1 - 1, 71.5); } g.stroke(); g.strokeStyle = "#b9521f"; g.lineWidth = 1.3; g.beginPath(); g.ellipse(hx, 62, 6, 1.7, 0, 0, 7); g.stroke();
    flags(fx - 122, fx - 40); if (w > 500) { flags(fx - 270, fx - 140); flags(hx + 62, w - 20); }
    // varnished floor: boards run away from us
    g.fillStyle = lin(g, 0, WALL, 0, h, [[0, "#6a4a1c"], [.35, "#8a6126"], [1, "#4a3112"]]); g.fillRect(0, WALL, w, h - WALL);
    const vx = fx + 30, vy = 58, px = (X, y) => vx + (X - vx) * (y - vy) / (WALL - vy);
    for (let X = vx - w * 1.1; X < vx + w * 1.1; X += 5.2) { const c = r(); poly(g, c < .4 ? "rgba(255,200,100,.07)" : c < .75 ? "rgba(30,14,2,.13)" : "rgba(0,0,0,0)", [X, WALL, X + 5.2, WALL, px(X + 5.2, h), h, px(X, h), h]); g.strokeStyle = "rgba(34,18,4,.34)"; g.lineWidth = .45; g.beginPath(); g.moveTo(X, WALL); g.lineTo(px(X, h), h); g.stroke(); const y = WALL + 4 + r() * 50; g.beginPath(); g.moveTo(px(X, y), y); g.lineTo(px(X + 5.2, y), y); g.stroke(); }
    g.save(); g.beginPath(); g.rect(0, WALL, w, h - WALL); g.clip();
    // painted court
    g.lineWidth = 1.5; g.strokeStyle = "rgba(38,78,54,.75)"; g.beginPath(); g.ellipse(hx - 6, 131, 74, 15, 0, 0, 7); g.stroke(); g.strokeStyle = "rgba(233,212,150,.42)"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, 126); g.lineTo(w, 126); g.moveTo(px(hx - 34, 126), 126); g.lineTo(px(hx - 44, h), h); g.moveTo(px(hx + 22, 126), 126); g.lineTo(px(hx + 26, h), h); g.stroke();
    // the windows shine in the varnish
    wins.forEach((x, n) => { const a = n === s.main ? .34 : .13; g.fillStyle = lin(g, 0, WALL, 0, h, [[0, k.col("#ffdf90", a)], [.6, k.col("#ffce70", a * .3)], [1, k.col("#ffce70", 0)]]); for (let i = 0; i < 9; i++) { const q = 10 + i * 1.6; g.globalAlpha = .22; g.fillRect(x - q, WALL, q * 2, h - WALL); } g.globalAlpha = 1; });
    box(g, "rgba(12,8,2,.4)", 0, WALL, w, 1.6);
    for (let i = 0; i < w / 9; i++) { g.strokeStyle = "rgba(24,12,3,.3)"; g.lineWidth = .7; const x = r() * w, y = 132 + r() * 40; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 5, y - 1.5, x + 9 + r() * 8, y + .6); g.stroke(); }
    g.restore();
    // where the wide hall goes on: a vaulting box and a low bench stand in front of the seats
    if (w - hx > 330) { const x = hx + 178, y = 133; g.fillStyle = lin(g, x - 60, 0, x + 26, 0, [[0, "rgba(10,6,1,0)"], [.5, "rgba(10,6,1,.5)"], [1, "rgba(10,6,1,.5)"]]); g.beginPath(); g.ellipse(x - 12, y, 40, 3.4, 0, 0, 7); g.fill();
      for (let i = 0; i < 4; i++) { const a = 20 - i * 1.7, y0 = y - i * 5.4; poly(g, lin(g, x - 20, 0, x + 20, 0, [[0, "#5a3a15"], [.7, "#a87434"], [1, "#cf9a4c"]]), [x - a, y0, x + a, y0, x + a - 1.5, y0 - 5, x - a + 1.5, y0 - 5]); box(g, "rgba(255,222,140,.4)", x - a + 1.6, y0 - 5, a * 2 - 3.2, .5); box(g, "#2a1807", x - 4.5, y0 - 3.4, 9, 1.4); }
      g.fillStyle = lin(g, x - 14, 0, x + 14, 0, [[0, "#3a2010"], [.7, "#8a4e26"], [1, "#c07a3e"]]); g.beginPath(); g.roundRect(x - 14.6, y - 26.4, 29.2, 5.2, 2.4); g.fill(); box(g, "rgba(255,226,150,.55)", x - 12, y - 26.4, 25, .7);
      const B = x + 58; oval(g, "rgba(10,6,1,.45)", B + 16, y - 1, 34, 1.9); for (const e of [B - 8, B + 40]) { poly(g, "#4a2f12", [e - 2, y - 7, e + 2, y - 7, e + 3, y - 1, e + 1.4, y - 1, e, y - 4.4, e - 1.4, y - 1, e - 3, y - 1]); } box(g, "#6b4719", B - 14, y - 7.4, 60, 1.8); box(g, "#c8924a", B - 14, y - 9, 60, 1.7); box(g, "rgba(255,226,150,.5)", B - 14, y - 9.2, 60, .5); }
    // near corners: gym mats and a ball cart
    g.save(); g.translate(0, h - 182);
    oval(g, "rgba(8,6,2,.5)", 18, 171, 46, 5); for (let i = 0; i < 4; i++) { const y = 163 - i * 6.6, o = [0, -3, 2, -5][i]; g.fillStyle = lin(g, -10, 0, 48, 0, [[0, "#0e1a12"], [1, i % 2 ? "#3b3014" : "#23402e"]]); g.beginPath(); g.roundRect(-20, y, 62 + o, 6.2, 2.4); g.fill(); box(g, "rgba(240,205,110,.34)", -20, y + .2, 60 + o, .6); }
    const cx = w - 33; oval(g, "rgba(8,6,2,.5)", cx - 4, 172, 28, 4); [[-11, 0], [0, 0], [11, 0], [-6, -8.6], [5, -8.6], [-11, 14], [0, 14], [11, 14]].forEach((b, i) => { const x = cx + b[0], y = 148 + b[1]; g.fillStyle = lin(g, x - 5, y + 4, x + 5, y - 5, [[0, "#2c1509"], [.6, i === 4 ? "#7c6a34" : "#7c3d17"], [1, i === 4 ? "#d2b560" : "#cd7a34"]]); g.beginPath(); g.arc(x, y, 5.3, 0, 7); g.fill(); g.strokeStyle = "rgba(20,8,2,.6)"; g.lineWidth = .5; g.beginPath(); g.arc(x - 7, y, 7, -.7, .7); g.moveTo(x - 5, y); g.quadraticCurveTo(x, y + 1.6, x + 5, y); g.stroke(); });
    g.strokeStyle = "#1b1a10"; g.lineWidth = 1.4; g.beginPath(); for (const x of [-18, 18]) { g.moveTo(cx + x, 137); g.lineTo(cx + x, 170); } for (const y of [141, 154, 168]) { g.moveTo(cx - 18, y); g.lineTo(cx + 18, y); } g.stroke(); box(g, "rgba(240,205,120,.55)", cx + 18.2, 137, .6, 32); for (const x of [-18, 18]) oval(g, "#12110a", cx + x, 171, 2, 2); g.restore();
    g.fillStyle = lin(g, 0, 0, w, 0, [[0, "rgba(10,12,6,.55)"], [.14, "rgba(10,12,6,0)"], [.8, "rgba(10,12,6,0)"], [1, "rgba(10,12,6,.55)"]]); g.fillRect(0, 0, w, h); g.fillStyle = lin(g, 0, h - 34, 0, h, [[0, "rgba(14,10,3,0)"], [1, "rgba(14,10,3,.55)"]]); g.fillRect(0, h - 34, w, 34);
  };

  // ---------- low wooden stage with two amps and a guitar. 0,0 = middle of its front edge on the floor ----------
  const stage = (g, k) => {
    oval(g, "rgba(10,6,1,.5)", -5, 1, 88, 4.6);
    poly(g, lin(g, -76, 0, 76, 0, [[0, "#6b4a1e"], [.45, "#c08c3e"], [.75, "#d9a950"], [1, "#8a6228"]]), [-70, -17, 70, -17, 78, -8, -78, -8]);
    g.strokeStyle = "rgba(50,28,6,.45)"; g.lineWidth = .5; g.beginPath(); for (let y = -15; y < -8; y += 2.1) { g.moveTo(-78, y); g.lineTo(78, y); } g.stroke();
    g.fillStyle = lin(g, 0, -8, 0, 0, [[0, "#4a3113"], [1, "#24170a"]]); g.fillRect(-78, -8, 156, 8); box(g, "#f0cc7c", -78, -8.4, 156, .8); for (let x = -78; x < 78; x += 26) box(g, "#1a1006", x, -7.4, .8, 7.4);
    // rug under the drums
    poly(g, "#5e2a1a", [-31, -16, 31, -16, 35, -9.4, -35, -9.4]); g.strokeStyle = "rgba(226,178,84,.7)"; g.lineWidth = .7; g.beginPath(); g.moveTo(-29, -15.2); g.lineTo(29, -15.2); g.lineTo(32.4, -10.4); g.lineTo(-32.4, -10.4); g.closePath(); g.stroke();
    const amp = (x) => { oval(g, "rgba(12,6,1,.55)", x - 3, -11.5, 14, 2.2);
      box(g, "#14130c", x - 11.5, -33, 23, 21.4); box(g, "#4c472c", x + 10.8, -33, .7, 21.4); g.fillStyle = lin(g, x - 10, -12, x + 10, -32, [[0, "#4a3c1a"], [1, "#9a7c38"]]); g.fillRect(x - 9.8, -31.4, 19.6, 18.2);
      for (const a of [-4.9, 4.9]) for (const b of [-26.9, -17.7]) { oval(g, "rgba(24,16,4,.55)", x + a, b, 4.1, 4.1); oval(g, "rgba(120,94,42,.5)", x + a + .4, b - .4, 2.7, 2.7); oval(g, "rgba(20,13,4,.7)", x + a, b, 1.4, 1.4); }
      box(g, "#14130c", x - 11.5, -42, 23, 8.4); box(g, "#8c7a48", x - 11.5, -42.2, 23, .7); box(g, "#b08f46", x - 9.8, -39.8, 19.6, 3); for (let i = 0; i < 6; i++) oval(g, "#1a150a", x - 7.6 + i * 2.5, -38.3, .8, .8); box(g, "#2a2512", x - 3, -43.4, 6, .9); };
    amp(-48); amp(48);
    // leaning guitar, a plain round body
    g.save(); g.translate(66, -11); g.rotate(-.16); oval(g, "rgba(12,6,1,.5)", -1, 1, 6, 1.4); box(g, "#5d3a18", -.8, -27, 1.6, 18); box(g, "#d9ae5e", .3, -27, .5, 18); poly(g, "#3b2410", [-1.3, -31.5, 1.6, -31.5, 1, -27, -1, -27]); g.fillStyle = lin(g, -5, 0, 5, -10, [[0, "#5a2413"], [1, "#c9682e"]]); g.beginPath(); g.moveTo(-3.6, -11); g.bezierCurveTo(-5, -8, -3, -7.4, -4.8, -4.4); g.bezierCurveTo(-6, .8, 6, .8, 4.8, -4.4); g.bezierCurveTo(3, -7.4, 5, -8, 3.6, -11); g.bezierCurveTo(1.6, -9, -1.6, -9, -3.6, -11); g.fill(); box(g, "#f0dfb0", -2, -7.6, 3.6, 1); box(g, "#1b140a", -1.8, -3.6, 3.6, 1.1); g.restore();
    g.strokeStyle = "#17130a"; g.lineWidth = .7; g.beginPath(); g.moveTo(60, -13); g.bezierCurveTo(52, -7, 44, -12, 38, -9.6); g.bezierCurveTo(34, -8.2, 40, -12, 42, -12); g.stroke();
  };
  // ---------- drums without cymbals, 0,0 = floor under the bass drum ----------
  const CY = [[-22, -32, 8.6, -.14], [22, -31, 9, .16], [27, -18.5, 5.4, 0]];
  const kit = (g, k) => {
    g.lineCap = "round"; g.strokeStyle = "#8b8358"; g.lineWidth = .9; g.beginPath(); CY.forEach((c) => { const y = c[2] < 6 ? 0 : -1; g.moveTo(c[0], c[1] - 1.6); g.lineTo(c[0], y - 5); g.moveTo(c[0] - 4, y); g.lineTo(c[0], y - 6); g.lineTo(c[0] + 4, y); }); g.moveTo(0, -17); g.lineTo(0, -22); g.moveTo(14, -11); g.lineTo(14, -4); g.moveTo(10.5, 0); g.lineTo(14, -5); g.lineTo(17.5, 0); g.stroke();
    g.strokeStyle = "rgba(255,232,160,.6)"; g.lineWidth = .3; g.beginPath(); CY.forEach((c) => { g.moveTo(c[0] + .4, c[1]); g.lineTo(c[0] + .4, -6); }); g.stroke();
    const drum = (x, y, a, d, tilt) => { g.save(); g.translate(x, y); g.rotate(tilt); g.fillStyle = lin(g, -a, 0, a, 0, [[0, "#0f2419"], [.5, "#24523a"], [.8, "#5f9468"], [1, "#2b5c40"]]); g.fillRect(-a, 0, a * 2, d); oval(g, "#1c4330", 0, d, a, a * .24); oval(g, "#d8bd72", 0, 0, a + .4, a * .3); oval(g, "#f3e6bd", 0, -.2, a - .5, a * .22); box(g, "#c9a552", -a - .3, d - 1, a * 2 + .6, .8); for (let i = -1; i <= 1; i++) box(g, "rgba(240,215,140,.7)", i * a * .62 - .3, 1.4, .6, d - 3); g.restore(); };
    oval(g, "rgba(12,5,1,.5)", -3, 0, 27, 2.4);
    g.strokeStyle = "#8b8358"; g.lineWidth = .8; g.beginPath(); g.moveTo(-23, 0); g.lineTo(-23, -6); g.moveTo(-12.4, 0); g.lineTo(-12.4, -6); g.stroke();
    drum(-17.6, -12.6, 6.2, 9.6, 0); drum(14, -14.6, 5.4, 4, .06); drum(-6.2, -23.6, 5, 6, .12); drum(6.2, -23.6, 5, 6, -.12);
    // bass drum
    oval(g, "#0d1f16", 0, -8.8, 9.2, 9.2); g.fillStyle = lin(g, -8, 0, 8, -18, [[0, "#6d4a1c"], [1, "#e8b95a"]]); g.beginPath(); g.arc(0, -8.8, 9, 0, 7); g.fill(); oval(g, "#1b4330", 0, -8.8, 7.9, 7.9); g.fillStyle = lin(g, -6, -2, 6, -15, [[0, "#b79a58"], [1, "#fbefc6"]]); g.beginPath(); g.arc(0, -8.8, 7.2, 0, 7); g.fill(); g.strokeStyle = "rgba(60,90,58,.45)"; g.lineWidth = .7; g.beginPath(); g.arc(0, -8.8, 5.4, 0, 7); g.stroke(); oval(g, "#2a2010", 2.6, -5.6, 1.5, 1.5); g.strokeStyle = "#8b8358"; g.lineWidth = .9; g.beginPath(); g.moveTo(-8, -4.6); g.lineTo(-10.4, 0); g.moveTo(8, -4.6); g.lineTo(10.4, 0); g.stroke();
  };

  // ---------- one person, seen from behind, 40 tall, feet at x,y ----------
  // o.sit 0..1 seated, o.face 0..1 turned to us, o.kn knee habit, j jump height, c crouch, wk 0..1 walking, ph step phase, dir, a1/a2 arms up 0..1, sway, lag hair lift
  const person = (g, o, x, y, z, j, c, wk, ph, dir, a1, a2, sway, lag, al) => {
    g.save(); g.translate(x, y); g.scale(z, z); g.globalAlpha = al;
    const si = o.sit || 0, hip = -19 - j + c + si * 7.6, sh = -31.6 - j + c * 1.4 + si * 7.8, hx = sway * .5 + dir * wk * .6, sx = sway + dir * wk * 1.4, st = 1 - wk;
    const f1 = Math.sin(ph) * 5 * wk, f2 = -f1, l1 = Math.max(0, Math.cos(ph)) * 1.8 * wk, l2 = Math.max(0, -Math.cos(ph)) * 1.8 * wk, tuck = Math.min(4.6, j * .46), kn = o.kn || 1;
    const L = (e, f, l) => { const ax = e * (2.7 * st + .6) + f * dir, ay = -j - tuck * (e * kn > 0 ? 1 : .3) - l; g.moveTo(hx + e * 1.8, hip); g.lineTo(hx + e * (2.3 + (c + tuck) * (e * kn > 0 ? .34 : .12) + si * 1.6) * (st + .3) + f * dir * .5 + dir * wk * .9, (hip + ay) / 2 + .2 - si * 4.6); g.lineTo(ax, ay - 1); g.lineTo(ax + (wk > .5 ? dir : e) * 1.2, ay - .7); };
    g.lineCap = g.lineJoin = "round"; g.strokeStyle = o.leg; g.lineWidth = 3.1; g.beginPath(); L(-1, f1, l1); L(1, f2, l2); g.stroke();
    // arms
    const A = (e, a, f) => { const q = 1 - a, n = Math.sin(a * 3.14), sX = sx + e * 4.4, ex = sX + e * (1.1 + 2.8 * n + a * 1.6) + f * dir * .3, ey = sh + 1 + 6.6 * q - 5.6 * a, X = sX + e * (1.5 + 4.4 * n + a * o.v) + f * dir * .8, Y = sh + 1 + 12.8 * q - 13.4 * a; return [sX, sh + 1.4, ex, ey, X, Y]; };
    const R = A(1, a2, -f2), Q = A(-1, a1, -f1);
    g.strokeStyle = o.skin; g.lineWidth = 1.9; g.beginPath(); g.moveTo(Q[2], Q[3]); g.lineTo(Q[4], Q[5]); g.moveTo(R[2], R[3]); g.lineTo(R[4], R[5]); g.stroke();
    g.strokeStyle = o.top; g.lineWidth = 2.9; g.beginPath(); for (const v of [Q, R]) { const m = o.sl; g.moveTo(v[0], v[1]); g.lineTo(v[2], v[3]); g.lineTo(v[2] + (v[4] - v[2]) * m, v[3] + (v[5] - v[3]) * m); } g.stroke();
    g.fillStyle = o.top; g.beginPath(); g.moveTo(sx - 5.2, sh + 1); g.quadraticCurveTo(sx, sh - 2.2, sx + 5.2, sh + 1); g.lineTo(hx + 4.3, hip + 2.6 - lag * .4); g.lineTo(hx - 4.3, hip + 2.6 - lag * .4); g.fill();
    if (o.plaid) { g.fillStyle = o.plaid; for (let i = 0; i < 3; i++) g.fillRect(hx - 4.2, sh + 3 + i * 3.9, 8.6, .8); g.fillRect(sx - 2.6, sh, .8, 13); g.fillRect(sx + 1.9, sh, .8, 13); }
    // head and hair
    const nx = sx + sway * .5, ny = sh - 5.6; g.fillStyle = o.skin; g.fillRect(nx - 1.2, sh - 3.4, 2.4, 3.4); g.beginPath(); g.ellipse(nx, ny, 2.9, 3.6, 0, 0, 7); g.fill();
    g.fillStyle = o.hair; g.beginPath();
    if (o.h === 1) { const b = sh + 3.6 - lag; g.moveTo(nx - 3.3, ny); g.bezierCurveTo(nx - 3.6, ny - 5.6, nx + 3.6, ny - 5.6, nx + 3.3, ny); g.lineTo(nx + 4 + lag * .5, b); g.lineTo(nx + 1.4, b + 1); g.lineTo(nx - 1, b + .2); g.lineTo(nx - 4 - lag * .5, b); g.fill(); }
    else if (o.h === 2) { g.ellipse(nx, ny - .7, 3.2, 3.5, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(nx - 1, ny - 2); g.quadraticCurveTo(nx + 1.6 + sway, ny + 2 - lag, nx + .6 + sway * 1.5, ny + 7 - lag * 1.6); g.lineTo(nx - .9, ny + 1); g.fill(); }
    else if (o.h === 3) { g.ellipse(nx, ny - 1.2, 3.3, 3.4, 0, 0, 7); g.fill(); g.fillStyle = o.cap; g.beginPath(); g.moveTo(nx - 3.5, ny - .4); g.bezierCurveTo(nx - 3.6, ny - 6.8, nx + 3.6, ny - 6.8, nx + 3.5, ny - .4); g.fill(); }
    else if (o.h === 4) { g.ellipse(nx, ny - 1, 4.4, 4.5, 0, 0, 7); g.fill(); }
    else if (o.h === 5) { g.moveTo(nx - 3.3, ny); g.bezierCurveTo(nx - 3.6, ny - 5.6, nx + 3.6, ny - 5.6, nx + 3.3, ny); g.lineTo(nx + 3.9 + lag * .5, ny + 4 - lag * .6); g.lineTo(nx - 3.9 - lag * .5, ny + 4 - lag * .6); g.fill(); }
    else { g.ellipse(nx, ny - .8, 3.2, 3.4, 0, 0, 7); g.fill(); }
    if (o.face) { g.fillStyle = o.skin; g.beginPath(); g.ellipse(nx, ny + .8, 2.45 * o.face, 2.7, 0, 0, 7); g.fill(); }
    // window light on the right side
    g.strokeStyle = o.rim; g.lineWidth = .75; g.beginPath(); const hw = o.h === 4 ? 4.2 : 3.1; g.moveTo(nx + .4, ny - hw - .8); g.quadraticCurveTo(nx + hw, ny - hw, nx + hw, ny + .4); g.moveTo(sx + 2.4, sh - .5); g.lineTo(R[0] + .9, R[1] - 1); g.moveTo(R[0] + 1.2, R[1]); g.lineTo(R[2] + 1.2, R[3] - .2); g.lineTo(R[4] + .9, R[5]); g.moveTo(sx + 5, sh + 4); g.lineTo(hx + 4.2, hip + 2); g.stroke();
    g.restore();
  };

  const setup = (W, H, u, k) => {
    if (S && S.W === W && S.H === H && S.u === u) return S;
    const w = W / u, h = H / u, fx = w < 460 ? w * .355 : w * .33, hx = fx + (w < 460 ? Math.min(186, w - 66 - fx) : 196), s = S = { W, H, u, w, h, fx, hx }, q = 3 * Math.min(1.5, u), r = k.rng(77);
    s.wins = []; const x0 = fx + 74, n0 = Math.ceil((x0 + 30) / 64); for (let i = -n0; x0 + i * 64 < w + 30; i++) { if (i === 0) s.main = s.wins.length; const x = x0 + i * 64; s.wins.push(x); }
    // the hoop hangs between two windows
    let best = 1e9, at = hx; s.wins.forEach((x) => { const m = x + 32; if (Math.abs(m - hx) < best && m < w - 50) { best = Math.abs(m - hx); at = m; } }); s.hx = at;
    s.stage = make(176, 56, q, (g) => { g.translate(88, 50); stage(g, k); }); s.kit = make(72, 48, q, (g) => { g.translate(36, 44); kit(g, k); });
    s.cym = make(24, 8, q, (g) => { g.translate(12, 4); oval(g, "#8a6420", 0, .3, 10, 1.7); g.fillStyle = lin(g, -10, 0, 10, 0, [[0, "#a87a28"], [.55, "#e9bd55"], [.8, "#fff2b8"], [1, "#d9a63f"]]); g.beginPath(); g.ellipse(0, -.1, 10, 1.45, 0, 0, 7); g.fill(); oval(g, "#f6d987", 0, -.9, 2.2, 1); });
    s.lamp = make(24, 16, q, (g) => { g.translate(12, 1); box(g, "#2a2410", -1.5, 0, 3, 3); g.fillStyle = lin(g, -9, 0, 9, 0, [[0, "#122219"], [.6, "#2c5540"], [1, "#7fa070"]]); g.beginPath(); g.moveTo(-2, 2.6); g.quadraticCurveTo(-8, 4, -9.4, 10); g.lineTo(9.4, 10); g.quadraticCurveTo(8, 4, 2, 2.6); g.fill(); oval(g, "#0e130c", 0, 10, 9.4, 1.7); oval(g, "#b7a566", 0, 10.4, 3, 1.4); });
    s.lampD = make(24, 16, q, (g) => { g.drawImage(s.lamp, 0, 0, 24, 16); g.globalCompositeOperation = "source-in"; g.fillStyle = "#16120a"; g.fillRect(0, 0, 24, 16); });
    // light shafts, soft edges from many thin layers
    const beam = (g, x, a, c) => { for (let i = 0; i < 9; i++) { const v = i * 1.7; g.fillStyle = lin(g, x, 32, x - 92, 156, [[0, k.col(c, a)], [.45, k.col(c, a * .55)], [.86, k.col(c, a * .3)], [1, k.col(c, 0)]]); g.beginPath(); g.moveTo(x - 24 + v, 33 + v * .2); g.lineTo(x + 24 - v, 33 + v * .2); g.lineTo(x - 48 - v * 1.6, 162); g.lineTo(x - 142 + v * 1.6, 162); g.fill(); } };
    s.beam = make(w, h, 1.5, (g) => { g.globalCompositeOperation = "lighter"; beam(g, s.wins[s.main], .085, "#ffe59a"); });
    s.beams = make(w, h, 1.5, (g) => { g.globalCompositeOperation = "lighter"; s.wins.forEach((x, i) => { if (i !== s.main) beam(g, x, .03, "#f3cf78"); }); });
    // where the main light lands: a stretched window on the boards
    s.patch = make(w, h, 2, (g) => { const X = s.wins[s.main] - 95; g.beginPath(); g.rect(0, 140, w, 60); g.clip(); for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { const e = (y) => [X - 44 + (y - 142) * -.5, 14.6 + (y - 142) * .09], y0 = 143 + j * 9.4, y1 = y0 + 8.4, a = e(y0), b = e(y1); poly(g, "rgba(255,224,140," + (.5 - j * .1).toFixed(2) + ")", [a[0] + i * a[1] + .7, y0, a[0] + (i + 1) * a[1] - .7, y0, b[0] + (i + 1) * b[1] - .7, y1, b[0] + i * b[1] + .7, y1]); } });
    // late sun in the panes
    s.late = make(w, h, 2, (g) => { s.wins.forEach((x, n) => { g.fillStyle = lin(g, 0, 31, 0, 67, [[0, "#8c4a1c"], [.6, "#e58a34"], [1, "#ffbf5e"]]); g.globalAlpha = n === s.main ? .95 : .62; for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) g.fillRect(x - 22 + i * 7.35 + .5, 31 + j * 9 + .5, 6.4, 8.1); g.globalAlpha = 1; k.glow(g, x, 56, 40, "#ff9a3c", .28); }); g.clearRect(s.hx - 18, 40, 36, 25); g.clearRect(s.hx - 9.8, 24, 1.6, 16); g.clearRect(s.hx + 8.2, 24, 1.6, 16); });
    s.dim = (c0, c1) => make(w, h, .5, (g) => { g.fillStyle = lin(g, 0, 0, 0, h, [[0, c0], [1, c1]]); g.fillRect(0, 0, w, h); g.globalCompositeOperation = "destination-out"; const e = g.createRadialGradient(s.fx, 116, 10, s.fx, 116, 130); e.addColorStop(0, "rgba(0,0,0,.6)"); e.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = e; g.fillRect(0, 0, w, h); });
    s.early = s.dim("#0d1a14", "#101a12"); s.dusk = s.dim("#160f08", "#120d08");
    s.haze = make(260, 90, .6, (g) => { const e = k.rng(4); for (let i = 0; i < 26; i++) { const x = 60 + e() * 140, y = 30 + e() * 30; g.save(); g.translate(x, y); g.scale(1.9, .7); k.glow(g, 0, 0, 20 + e() * 16, e() < .6 ? "#d9b25c" : "#a88a44", .13, false); g.restore(); } });
    // people
    const tops = ["#8a5a22", "#2f5a42", "#7a3a22", "#a3822f", "#3d4a2c", "#59472a", "#6b2e22", "#46624a"], P = s.P = [], add = (x, y, i0) => {
      const z = size(y), near = y > 160, m = near ? .5 : .22, T = tops[Math.floor(r() * 8)], hr = ["#2a1a0c", "#5a3a18", "#8a6428", "#17110a"][Math.floor(r() * 4)], door = Math.abs(x - s.hx) < Math.min(x, w - x) + (near ? -40 : 60), ex = door ? s.hx + (r() - .5) * 12 : x < w / 2 ? -16 : w + 16, ey = door ? 122 : y, d = Math.hypot(ex - x, ey - y), D = d / 6600, a = r(), kind = a < .26 ? 0 : a < .56 ? 1 : a < .7 ? 2 : a < .87 ? 3 : 4;   // both arms, one fist, claps, just nods, half time sway
     
      P.push({ x, y, ex, ey, door, d, D, p0: i0, p1: .775 + r() * .075, ph: r(), v0: 1 + r() * 4.6, kind, two: kind === 4 || r() < .25 ? 2 : 1, up1: [.82, .74, .8, .1, .72][kind] + r() * .16, up2: [.82, .06, .8, .06, .12][kind] + r() * .16, kn: r() < .5 ? -1 : 1, lean: (r() - .5) * 3.4, s: .88 + r() * .2, near, fl: r() < .5, pw: [.85, .8, .7, .32, .55][kind] + r() * .35, sl: r() < .5 ? .1 : .75, top: k.mix(T, "#12140c", m), plaid: r() < .5 ? k.mix(T, "#0c0e07", .68) : 0, leg: k.mix(["#2c3a3a", "#33291a", "#263022"][Math.floor(r() * 3)], "#0e100a", m), skin: k.mix(["#b57c48", "#8a5830", "#5c3a20", "#c48e58"][Math.floor(r() * 4)], "#1a140a", m), hair: k.mix(hr, "#0e0c07", m * .7), cap: k.mix(tops[Math.floor(r() * 8)], "#12140c", m), h: Math.floor(r() * 6), rim: k.col("#ffd985", near ? .62 : .8) }); };
    // loose crowd: thick by the stage, thinning into small groups, never two on one spot
    const all = [], far = w - 64 - fx, room = (x, y, q) => all.every((v) => Math.pow((v[0] - x) / 13.5, 2) + Math.pow((v[1] - y) / 6.5, 2) > q), okay = (x, y) => x > 12 && x < w - 60 && (x > 58 || y < 155) && !(Math.abs(x - fx) < 86 && y < 151) && !(Math.abs(x - fx) < 23 + (y - 150) * .2);
    const want = Math.round(w < 460 ? 25 : 34 + (w - 460) * .012);
    for (let i = 0; i < 1600 && all.length < want; i++) { const e = r() < Math.min(.5, fx / 380) ? -1 : 1, x = fx + e * (20 + Math.pow(r(), 1.25) * 205), y = 142 + Math.pow(r(), .9) * (h - 151); if (okay(x, y) && room(x, y, 1)) all.push([x, y]); }
    if (w > 460) for (const e of [-1, 1]) for (let q = 262, n = 0; q < (e > 0 ? far : fx - 10); n++) { const m = [3, 2, 4, 1, 3][n % 5], cy = [152, 162, 147, 158, 150][n % 5]; for (let i = 0; i < m; i++) { const x = fx + e * (q + (i - (m - 1) / 2) * 14 + r() * 4), y = cy + [0, 7, -5, 5][i] + r() * 3; if (okay(x, y) && room(x, y, .8)) all.push([x, y]); } q += 52 + r() * 26; }
    const order = all.map((v, i) => [r(), i]).sort((a, b) => a[0] - b[0]); order.forEach((o, n) => { const v = all[o[1]]; add(v[0], v[1], n < 3 ? -.05 + n * .025 : .035 + .38 * Math.pow((n - 3) / (order.length - 3), .85)); });
    // some climb up and watch from the benches
    s.Q = []; const bags = [fx - 98, fx + 86, s.hx + 96, s.hx + 214, fx - 214]; for (const e of [-1, 1]) for (let x = s.hx + e * 64, n = 0; x > 8 && x < w - 8; n++) { const row = [3, 2, 3, 1, 2, 3, 2][n % 7], y = 84 + row * 37 / 6 - .4; if (Math.abs(x - fx) > 92 && bags.every((v) => Math.abs(v - x) > 10)) { const T = tops[Math.floor(r() * 8)], d = Math.abs(x - s.hx) + (123 - y) * 1.6; s.Q.push({ x, y, d, p0: .1 + r() * .27, p1: .765 + r() * .05, ph: r(), st: r() < .45, v: 1 + r() * 3, arm: r(), kn: 1, sl: r() < .5 ? .1 : .75, top: k.mix(T, "#1a180d", .28), plaid: 0, leg: k.mix(["#2c3a3a", "#33291a", "#263022"][n % 3], "#0e100a", .25), skin: k.mix(["#b57c48", "#8a5830", "#5c3a20", "#c48e58"][Math.floor(r() * 4)], "#1a140a", .25), hair: k.mix(["#2a1a0c", "#5a3a18", "#8a6428", "#17110a"][Math.floor(r() * 4)], "#0e0c07", .2), cap: "#7a5a24", h: [0, 1, 5, 4, 3][Math.floor(r() * 5)], rim: k.col("#ffd985", .6) }); } x += e * [11, 13, 37, 12, 44, 14, 31][n % 7] * (.92 + r() * .2); }
    s.sweeper = { v: 1, sl: .75, top: "#3b4a34", plaid: 0, leg: "#22261c", skin: "#8a5830", hair: "#5a4a30", cap: "#4a4024", h: 3, rim: k.col("#ffc070", .7) };
    s.drummer = { v: 3, sl: .15, top: "#6e4a1e", plaid: 0, leg: "#1e2620", skin: "#b57c48", hair: "#1c130a", cap: "#c2902f", h: 3, rim: k.col("#ffe39a", .9) };
    // torn paper
    s.B = []; const N = Math.round(60 + w * .16); for (let i = 0; i < N; i++) { const a = r(), x = i % 3 ? fx + (r() + r() - 1) * Math.min(w * .5, 260) : r() * w; let y = 127 + Math.pow(r(), .8) * (h - 135); if (Math.abs(x - fx) < 84 && y < 144) y = 144 + r() * (h - 154); const near = size(y); s.B.push({ x, y, z: near * (1.2 + r() * 1.5), p0: .47 + a * .34, dp: .016 + r() * .016, up: 40 + r() * 55, dx: (r() - .5) * 60, a: r() * 6.3, c: i % 3, w: 1 + r() * 2 }); }
    s.M = []; for (let i = 0; i < 56; i++) s.M.push([r(), r(), .35 + r() * .6, r() * 6.3, .4 + r()]);
    return s;
  };

  SC["teen-spirit"] = { cd: "nirvana-nevermind", song: /^smells like teen spirit/i,
    back(g, W, H, u, k) { const s = setup(W, H, u, k); g.scale(u, u); hall(g, k, s); },
    move(g, W, H, u, k, t, p) {
      const s = setup(W, H, u, k), { w, h, fx } = s, E = k.ease, up = (a, b) => E((p - a) / (b - a)), b = k.beat(t, BPM), en = (.12 + .38 * up(.06, .24) + .5 * up(.3, .5)) * (1 - up(.76, .83)), play = up(.052, .075) * (1 - up(.8, .83)), th = pulse(b.f) * play, haze = .16 + .84 * up(.12, .56) - .62 * up(.78, .94), late = up(.68, .92), early = 1 - up(.02, .26);
      const TAU = Math.PI * 2; g.scale(u, u); g.imageSmoothingQuality = "high";
      // drummer comes in from the door, sits, leaves again
      const sy = 142, inn = k.cl((p + .004) / .05, 0, 1), out = k.cl((p - .835) / .05, 0, 1), way = out > 0 ? out : 1 - inn, D = s.hx - fx;
      if (way < 1) { const x = fx + D * way, wk = k.cl(way * D / 14, 0, 1), sit = 1 - k.cl(way * D / 26, 0, 1), y = sy - 14 - 3 * way * (way > .4 ? 1 : way / .4), hitA = Math.sin(b.f * TAU), hitB = Math.sin(b.f * TAU + Math.PI), a = 1 - k.cl((way - .95) / .05, 0, 1), base = y - sit * 4.5;
        person(g, s.drummer, x, base, .78, 0, 0, wk, way * D / 3.4, out > 0 ? 1 : -1, sit * .22, sit * .22, sit * play * Math.sin(b.f * TAU + b.n * Math.PI) * .5, play * .6, a);
        if (sit > 0) { g.globalAlpha = sit * a; const rs = (e, v, q) => { const l = (.5 + .5 * v) * play, X = fx + e * 6.2, Y = base - 20.5 - 7 * l; g.strokeStyle = "#a8713f"; g.lineWidth = 1.7; g.lineCap = "round"; g.beginPath(); g.moveTo(fx + e * 4, base - 23.5); g.lineTo(X, base - 20.5 - 3 * l); g.lineTo(X + e * 2.2, Y - 1); g.stroke(); g.strokeStyle = "#f4dca0"; g.lineWidth = .7; g.beginPath(); g.moveTo(X + e * 1.8, Y - 1); g.lineTo(X + e * (7 + q), Y - 6 * l + 3 * (1 - l)); g.stroke(); }; rs(-1, hitB, 1); rs(1, hitA, 2); g.globalAlpha = 1; } }
      // bench watchers walk along the seats, climb, turn round and sit; the keen ones get up at the peak
      s.Q.forEach((o) => { const D0 = o.d / 6600, m0 = p > o.p1 ? (p - o.p1) / D0 : 1 - (p - o.p0) / D0; if (m0 >= 1) return; const m = k.cl(m0, 0, 1) * o.d, cl = (123 - o.y) * 1.6, y = o.y + Math.min(m, cl) / 1.6, X = s.hx - o.x, x = o.x + Math.sign(X) * Math.max(0, m - cl), wk = k.cl(m / 8, 0, 1), T = (t * BPM / 60 + (o.ph - .5) * .5) * TAU, am = en * (1 - wk), rise = o.st ? E((en - .72) / .22) * (1 - wk) : 0, v = Math.sin(T), z = .68 - (122 - y) * .005, u1 = E((am - .5 - o.arm * .3) / .2); o.sit = (1 - rise) * (1 - E(m / 9)); o.face = 1 - E((m - 1) / 9); if (o.face < .03) o.face = 0;
        g.fillStyle = "rgba(14,8,2,.38)"; g.beginPath(); g.ellipse(x - 1.4, y + .3, 5 * z, 1.3 * z, 0, 0, 7); g.fill();
        person(g, o, x, y, z, Math.max(0, v) * rise * am * 3, Math.max(0, -v) * am * (.4 + rise), wk, m / (3.6 * z), (p > o.p1 ? 1 : -1) * Math.sign(X), .08 + u1 * (o.arm < .5 ? .72 + .12 * v : .1), .08 + u1 * (o.arm > .25 ? .74 - .12 * v : .1), Math.sin(T / 2 + o.ph * 6) * (.3 + .8 * am) * (1 - wk), 0, 1 - E((m / o.d - .94) / .06)); });
      g.drawImage(s.stage, fx - 88, sy - 50, 176, 56);
      // speaker cones breathe, valve lamps glow
      if (play > 0) { g.fillStyle = k.col("#ffe9a8", .22 * th); g.beginPath(); for (const x of [-48, 48]) for (const a of [-4.9, 4.9]) for (const c of [-26.9, -17.7]) { g.moveTo(fx + x + a + 2.4, sy + c); g.arc(fx + x + a, sy + c, 1.6 + 1.5 * th, 0, 7); } g.fill(); }
      g.fillStyle = k.col("#ff8a30", .35 + .65 * up(.02, .05) * (1 - up(.88, .92))); for (const x of [-48, 48]) { g.beginPath(); g.arc(fx + x + 8.4, sy - 38.3, .95, 0, 7); g.fill(); }
      const ky = sy - 11 - .7 * th, crash = pulse(k.beat(t, BPM / 4).f) * play; CY.forEach((c, i) => { const am = i === 0 ? crash * .3 : i === 1 ? th * .16 : th * .05, a = c[3] + Math.sin(t * (i ? 17 : 11)) * am; c.a = a; });
      g.drawImage(s.kit, fx - 36, ky - 44, 72, 48); CY.forEach((c, i) => { const z = c[2] / 10, n = i === 2 ? 2 : 1; for (let m = 0; m < n; m++) { g.save(); g.translate(fx + c[0], ky + c[1] + (m ? 1.8 - th : 0)); g.rotate(c.a); g.drawImage(s.cym, -12 * z, -4 * z, 24 * z, 8 * z); g.restore(); } });
      // at the very end one sweeper crosses the empty floor and pushes the paper along
      const SY = 158, go = (p - .905) * Math.min(4600, (s.hx - 82) / .095), sd = Math.min(40, go), sx = s.hx - Math.max(0, go), sw = go > 0, syy = 122 + (SY - 122) * E(sd / 40), broom = sx - 17;
      // paper on the floor
      const cols = ["#f3e6bd", "#d9b766", "#b9c39a"], air = [[], [], []]; for (let c = 0; c < 3; c++) { g.fillStyle = k.mix(cols[c], "#5a4422", .1 + .3 * late); g.beginPath(); s.B.forEach((o) => { if (o.c !== c || p < o.p0) return; const v = (p - o.p0) / o.dp; let x = o.x, y = o.y, a = o.a, sq = .42; if (v < 1) { const e = 1 - v, rise = Math.sin(Math.min(1, v / .2) * Math.PI / 2), f = v < .2 ? 0 : (v - .2) / .8; y = o.y - 24 - o.up * rise + (24 + o.up) * f * f * (1.6 - .6 * f); x = o.x + o.dx * e * (1 - .2 * e) + Math.sin(t * o.w + o.a) * 5 * Math.min(1, e * 3) * Math.min(1, v * 6); a += t * o.w * 0 + e * 14; sq = .42 + .5 * Math.abs(Math.sin(e * 22 + o.a)) * Math.min(1, e * 4); air[c].push(x, y, a, sq, o.z); return; } y -= th * en * 1.6 * (.5 + .5 * Math.sin(o.a * 5)); if (sw && Math.abs(y - SY) < 6.5 && x < s.hx - 57) x = Math.min(x, broom - 1.5 - (o.a * 7 % 5)); bit(g, x, y, a, sq, o.z); }); g.fill(); }
      // crowd, far to near
      const L = []; s.P.forEach((o) => { const i = (p - o.p0) / o.D, e = (p - o.p1) / o.D, m = e > 0 ? e : 1 - i; if (m >= 1) return; const q = k.cl(m, 0, 1), y = o.ey + (o.y - o.ey) * (o.door ? E((1 - q) * Math.max(1, o.d / 85)) : 1 - q); L.push([y, o, q, e > 0]); }); L.sort((a, c) => a[1].near - c[1].near || a[0] - c[0]);
      const J = L.map((l) => { const o = l[1], wk = k.cl(l[2] * o.d / 10, 0, 1), am = en * o.pw * (1 - wk), T = (t * BPM / 60 / o.two + (o.ph - .5) * .62) * TAU, v = Math.sin(T) + .22, a = Math.pow(am, 1.4); return [o.x + (o.ex - o.x) * l[2], wk, am, Math.max(0, v) * a * 9.5, Math.max(0, -v) * (.6 + am * 2.4) * (1 - wk), T, Math.max(0, -Math.cos(T)) * am]; });
      g.fillStyle = "rgba(14,8,2,.42)"; g.beginPath(); L.forEach((l, i) => { const z = size(l[0]), j = J[i][3]; g.moveTo(J[i][0] + 6 * z, l[0]); g.ellipse(J[i][0] - 2 * z, l[0] + .6, Math.max(3, 8 - j * .35) * z, 1.7 * z, 0, 0, 7); }); g.fill();
      let shafts = false; const light = () => { shafts = true;
        if (early > 0) { g.globalAlpha = early * .5; g.drawImage(s.early, 0, 0, w, h); } if (late > 0) { g.globalAlpha = late * .66; g.drawImage(s.dusk, 0, 0, w, h); g.globalAlpha = late; g.drawImage(s.late, 0, 0, w, h); }
        g.globalAlpha = 1; g.globalCompositeOperation = "lighter"; const br = 1 + .05 * Math.sin(t * .4) + .1 * th * en; g.globalAlpha = k.cl((.35 + .2 * (1 - early) - .15 * late) * br, 0, 1); g.drawImage(s.patch, 0, 0, w, h); g.globalAlpha = k.cl((.42 + .5 * haze - .12 * late) * br, 0, 1); g.drawImage(s.beam, 0, 0, w, h); g.globalAlpha = k.cl(.25 + .75 * haze - .25 * late, 0, 1); g.drawImage(s.beams, 0, 0, w, h);
        // dust in the light
        const X = s.wins[s.main], dc = k.mix("#fff0b8", "#ffb868", late); g.fillStyle = dc; s.M.forEach((m, i) => { const f = (m[1] + t * .012 * m[4]) % 1, F = f < 0 ? f + 1 : f, y = 152 - F * 112 - th * en * 2.4 * m[4], c = X - (y - 33) * .737, x = c + (m[0] - .5) * (46 + (y - 33) * .36) + Math.sin(t * .5 * m[4] + m[3]) * 4; g.globalAlpha = k.cl(Math.sin(F * Math.PI) * (.35 + .4 * haze) * (.6 + .4 * Math.sin(t * .9 + m[3])), 0, 1); g.fillRect(x, y, m[2] * 1.3, m[2] * 1.3); }); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
        const lamps = Math.max(2, Math.round(w / 175)); for (let i = 0; i < lamps; i++) { const x = fx - 62 + i * 160; if (x > w + 10) continue; g.save(); g.translate(x, 6); g.rotate(Math.sin(t * 1.25 + i * 1.9) * (.012 + .035 * en)); g.fillStyle = "#191509"; g.fillRect(-.4, 0, .8, 23); g.drawImage(s.lamp, -12, 21, 24, 16); if (late > 0) { g.globalAlpha = late * .5; g.drawImage(s.lampD, -12, 21, 24, 16); } g.restore(); } };
      const cloud = (y, a, sp, n0, hh) => { if (a <= .003) return; const st = 150, off = ((t * sp) % st + st) % st; g.globalAlpha = k.cl(a, 0, 1); for (let x = -260 + off; x < w; x += st) g.drawImage(s.haze, x, y, 260, hh); g.globalAlpha = 1; };
      L.forEach((l, i) => { if (!shafts && l[1].near) { light(); cloud(74, haze * .75, 3.2, 0, 84); } const o = l[1], j = J[i], z = size(l[0]) * o.s, dir = (l[3] ? 1 : -1) * Math.sign(o.ex - o.x || 1), sn = Math.sin(j[5] + 1), wv = (o.kind === 1 ? .2 : .08) * sn, gt = E((j[2] / o.pw - (o.ph < .3 ? .24 : .52 + o.ph * .2)) / .22), lo = .1 * j[2], rA = k.cl(lo + (o.fl ? o.up2 : o.up1) * gt + wv * gt, 0, 1), rB = k.cl(lo + (o.fl ? o.up1 : o.up2) * gt - wv * gt, 0, 1), al = o.door ? 1 - k.cl((l[2] - .94) / .06, 0, 1) : 1; o.v = o.kind === 2 ? -1.2 - 2.6 * sn : o.v0;
        person(g, o, j[0], l[0], z, j[3], j[4], j[1], l[2] * o.d / (3.6 * z), dir, rA, rB, (Math.sin(j[5] / 2 + o.ph * 6) * (.4 + j[2] * (o.kind > 2 ? 1.7 : 1)) + o.lean * (.35 + .65 * j[2])) * (1 - j[1]), j[6] * 3, al); });
      if (!shafts) { light(); cloud(74, haze * .75, 3.2, 0, 84); }
      if (sw && sx > -30) { const z = size(syy), a = k.cl(go / 8, 0, 1), y = syy; g.globalAlpha = a; g.fillStyle = "rgba(14,8,2,.45)"; g.beginPath(); g.ellipse(sx - 2, y + .6, 9 * z, 1.8 * z, 0, 0, 7); g.ellipse(broom + 1, y + 1, 3.4, 6.4, .3, 0, 7); g.fill(); g.lineCap = "round"; g.globalAlpha = 1; person(g, s.sweeper, sx, y, z, 0, .6, 1, go / (3.6 * z), -1, .15, .03, -1, 0, a);
        g.globalAlpha = a; g.strokeStyle = "#c08a48"; g.lineWidth = 1.1; g.beginPath(); g.moveTo(sx - 6, y - 28 * z); g.lineTo(broom + .6, y - 1.6); g.stroke(); poly(g, "#5a3a18", [broom - 2.6, y + 5, broom + .6, y + 5, broom + 3.4, y - 5.4, broom + .2, y - 5.4]); poly(g, "#d0a45a", [broom - 2.6, y + 3.4, broom + .6, y + 3.4, broom + 3.4, y - 7, broom + .2, y - 7]); g.globalAlpha = 1; }
      // paper in the air
      for (let c = 0; c < 3; c++) if (air[c].length) { g.fillStyle = k.mix(cols[c], "#8a6a30", .15 * late); g.beginPath(); for (let i = 0; i < air[c].length; i += 5) bit(g, air[c][i], air[c][i + 1], air[c][i + 2], air[c][i + 3], air[c][i + 4]); g.fill(); }
      cloud(118, haze * .5, -4.6, 0, 70); g.globalAlpha = 1;
    } };
  function bit(g, x, y, a, sq, z) { const c = Math.cos(a) * z, s = Math.sin(a) * z, d = .62; g.moveTo(x + c - s * d, y + (s + c * d) * sq); g.lineTo(x - c - s * d, y + (-s + c * d) * sq); g.lineTo(x - c * .8 + s * d, y + (-s * .8 - c * d) * sq); g.lineTo(x + c + s * d, y + (s - c * d) * sq); g.closePath(); }
}
