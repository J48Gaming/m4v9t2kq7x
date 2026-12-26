// Original drawing; no cover art, logos, characters or lyrics.
{
  let C = null;
  const TAU = Math.PI * 2, el = (g, x, y, a, b, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, TAU); g.fill(); }, bx = (g, x, y, a, b, c) => { g.fillStyle = c; g.fillRect(x, y, a, b); },
    ln = (g, c, w, ...q) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); q.forEach((s) => { g.moveTo(s[0], s[1]); for (let i = 2; i < s.length; i += 2) g.lineTo(s[i], s[i + 1]); }); g.stroke(); },
    lay = (W, H, u) => { const w = W / u, h = H / u, f = w * (w > 600 ? .3 : .33), x0 = f + 86, n = Math.max(1, Math.round((w - 6 - x0) / 125)), bw = (w - 6 - x0) / n, T = [{ x: f + 107, y: h - 28, two: 1, r: .68, d: 9 }];
      for (let x = f + 224, i = 0; x < w + 30; x += 120, i++) T.push({ x, y: h - 25 + i % 2 * 2, r: .95, d: [.78, .5, .9, .36, .66][i % 5] });
      for (let x = f - 120, i = 0; x > -30; x -= 122, i++) T.push({ x, y: h - 24, r: .95, d: [.45, .7][i % 2] });
      const O = n < 2 ? [f + 212] : Array.from({ length: Math.min(2, n - 1) }, (_, i) => x0 + bw * (i + 1.42));
      return { w, h, f, x0, n, bw, T, O, sill: h - 52, fl: h - 42 }; },
    panes = (g, l) => { g.beginPath(); for (let i = 0; i < l.n; i++) g.rect(l.x0 + i * l.bw + 3, 0, l.bw - 6, l.sill); g.clip(); },
    neon = (g, k, x, y, i, m) => { const c = i % 2 ? "#6fa8ff" : "#ff5a86", tube = (c, d) => [[9, .07], [5, .13], [2.4, .42], [.9, .92]].forEach((s) => { g.strokeStyle = s[0] < 1 ? k.mix(c, "#fff4ee", .75, s[1] * m) : k.col(c, s[1] * m); g.lineWidth = s[0]; g.beginPath(); d(); g.stroke(); }); g.lineCap = g.lineJoin = "round";
      if (i % 2) tube(c, () => { g.arc(x, y + 15, 12.5, -.87, .87, true); g.arc(x + 6.3, y + 15, 9.75, 1.39, -1.39); g.closePath(); });
      else { tube(c, () => { g.moveTo(x - 13, y); g.lineTo(x + 13, y); g.quadraticCurveTo(x + 9, y + 13, x, y + 14.5); g.quadraticCurveTo(x - 9, y + 13, x - 13, y); g.moveTo(x, y + 14.5); g.lineTo(x, y + 28); g.moveTo(x - 7.5, y + 28.6); g.quadraticCurveTo(x, y + 26.6, x + 7.5, y + 28.6); }); tube("#ffb45e", () => { g.moveTo(x - 9, y + 5.4); g.lineTo(x + 9, y + 5.4); }); } },
    // the same tube seen through running water: columns slip, dim and smear
    wet = (g, k, x, y, i, z, R) => { const c = document.createElement("canvas"), a = c.getContext("2d"), n = Math.round(48 * z), X = Math.round((x - 24) * z) / z; c.width = n; c.height = Math.round(48 * z); a.scale(z, z); neon(a, k, 24, 9, i, .95);
      for (let q = 0; q < n;) { const b = Math.min(n - q, Math.round((.8 + R() * 2.2) * z)), dim = R() < .3; g.globalAlpha = dim ? .3 : .72 + R() * .28; g.drawImage(c, q, 0, b, c.height, X + q / z, y - 9 + (R() - .5) * (dim ? 3.4 : 1.1), b / z, 48); if (R() < .4) { g.globalAlpha = .16; g.drawImage(c, q, 0, b, c.height, X + q / z, y - 5, b / z, 60); } q += b; } g.globalAlpha = 1; },
    beam = (g, l, r) => { const { f, h } = l; g.beginPath(); g.moveTo(f - 72, 0); g.lineTo(f - 66, 0); g.lineTo(f + 4 + r, h - 43); g.lineTo(f + 4 - r, h - 43); g.closePath(); },
    // a walk that arrives softly: 0 to 1
    walk = (x) => x <= 0 ? 0 : x >= 1 ? 1 : x < .8 ? x / .9 : 1 - (1 - x) * (1 - x) / .36,
    chair = (g, k, x, y, d) => { const a = "#070c1f"; g.lineCap = "round"; el(g, x, y - 2, 11, 2.6, a);
      ln(g, a, 1.5, [x - 5, y - 3, x - 6, y - 36], [x + 5, y - 3, x + 6, y - 36]); ln(g, a, 2.1, [x - 9, y - 2, x - 11.5, y - 40], [x + 9, y - 2, x + 11.5, y - 40]);
      g.lineWidth = 1.1; g.beginPath(); g.ellipse(x, y - 17, 9.6, 2.2, 0, 0, TAU); g.stroke();
      g.lineWidth = 2; g.beginPath(); g.moveTo(x + d * 9, y - 1); g.bezierCurveTo(x + d * 14, y + 12, x + d * 13, y + 32, x + d * 5, y + 33); g.stroke();
      ln(g, k.col("#7f9be8", .5), .5, [x - 9.9, y - 5, x - 12.2, y - 40], [x + 9.9, y - 5, x + 12.2, y - 40]); },
    near = (g, k, l) => { l.T.forEach((o) => { const { x, y } = o; g.lineCap = "round";
      ln(g, "#060a1a", 4, [x, y, x, l.h]);
      if (o.two) [-1, 1].forEach((d) => { const X = x + d * 37; [[2.6, "#0a1129", 0], [.6, k.col("#ffb765", .5), -d * 1.2]].forEach((s) => { g.strokeStyle = s[1]; g.lineWidth = s[0]; g.beginPath(); g.moveTo(X - 9 + s[2], l.h); g.lineTo(X - 11 + s[2], y); g.bezierCurveTo(X - 13 + s[2], y - 22, X + 13 + s[2], y - 22, X + 11 + s[2], y); g.lineTo(X + 9 + s[2], l.h); if (!s[2]) { g.moveTo(X - 5, l.h); g.lineTo(X - 6, y + 2); g.bezierCurveTo(X - 6, y - 11, X + 6, y - 11, X + 6, y + 2); g.lineTo(X + 5, l.h); } g.stroke(); }); });
      const q = g.createLinearGradient(x - 32, 0, x + 32, 0); q.addColorStop(0, "#111c42"); q.addColorStop(.5, o.two ? "#4a3040" : "#2a2746"); q.addColorStop(1, "#141d44");
      el(g, x, y + 2.2, 31, 6.2, "#050815"); el(g, x, y, 31, 6, q); g.strokeStyle = k.col("#9db4ff", .35); g.lineWidth = .6; g.beginPath(); g.ellipse(x, y, 31, 6, 0, 3.3, 6.1); g.stroke();
      if (o.two) [-15, 14].forEach((d, i) => { const X = x + d, Y = y + .5 + i; el(g, X + 1, Y + 1, 5, 1.2, "rgba(4,6,18,.5)"); bx(g, X - 3, Y - 8, 6, 8.4, "rgba(150,180,255,.16)"); if (i) bx(g, X - 2.6, Y - 3.4, 5.2, 3.4, "rgba(240,150,60,.75)"); ln(g, "rgba(225,232,255,.6)", .5, [X - 3, Y - 8, X - 3, Y, X + 3, Y, X + 3, Y - 8]); el(g, X, Y - 8, 3, .8, "rgba(200,215,255,.45)"); });
      else { chair(g, k, x - 18, y, -1); chair(g, k, x + 18, y + 1, 1); }
      el(g, x, y + 1.6, 5.4, 1.5, "#0a0f24"); el(g, x, y + 1, 5, 1.2, "#53608f"); }); },
    axe = (g, k, l) => { const X = l.f - 17, Y = l.h - 44, c = "#0a0f22"; g.save(); g.translate(X, Y); g.lineCap = "round";
      g.save(); g.scale(1, .2); g.fillStyle = "rgba(3,5,16,.7)"; g.beginPath(); g.ellipse(7, 10, 24, 13, 0, 0, TAU); g.fill(); g.restore();
      ln(g, c, 1.6, [2, -40, -12, 1], [2, -40, 15, 1], [2, -40, 6, -3]); ln(g, "rgba(170,195,255,.6)", .5, [1.4, -39, -12.5, .6], [2.8, -39, 14.6, .6]);
      g.rotate(.05); g.translate(0, -3);
      g.beginPath(); g.moveTo(-2, -31); g.bezierCurveTo(-7, -33, -10.5, -29, -9.4, -24.5); g.bezierCurveTo(-8.6, -21, -8, -20, -9.6, -16.8); g.bezierCurveTo(-15, -10, -13, 0, 0, 0); g.bezierCurveTo(13, 0, 15, -10, 9.6, -16.8); g.bezierCurveTo(8, -20, 8.6, -21, 9.6, -24); g.bezierCurveTo(10.4, -28, 7.6, -30, 6, -28.4); g.bezierCurveTo(4.5, -26.6, 5, -23, 2, -22.6); g.lineTo(2, -31); g.closePath();
      const q = g.createRadialGradient(-1, -13, 1, 0, -13.5, 18.5); q.addColorStop(0, "#ffdc82"); q.addColorStop(.36, "#f5a03a"); q.addColorStop(.62, "#b5401c"); q.addColorStop(.85, "#4a1213"); q.addColorStop(1, "#1c080e");
      g.fillStyle = q; g.fill(); g.strokeStyle = "#f3dcae"; g.lineWidth = .7; g.stroke(); g.save(); g.clip(); g.strokeStyle = "rgba(255,250,235,.3)"; g.lineWidth = 2.2; g.beginPath(); g.moveTo(-9, -29); g.bezierCurveTo(-4, -20, -13, -14, -8, -3); g.stroke(); g.restore();
      g.fillStyle = "#ead6a6"; g.beginPath(); g.moveTo(2.4, -20.5); g.lineTo(6.4, -17); g.lineTo(5.6, -10.5); g.lineTo(3.4, -9.6); g.closePath(); g.fill();
      [-20.6, -13.6].forEach((y) => { bx(g, -3.7, y, 7.4, 2.9, "#e8d7ae"); bx(g, -3, y + .5, 6, 1.9, "#c9a45c"); }); bx(g, -3.9, -9.2, 7.8, 1, "#e9dcc0"); bx(g, -4.2, -6.4, 8.4, 1.1, "#d9c79c");
      [[6.6, -8], [9.4, -10], [5.8, -4], [8.8, -5.8]].forEach((n) => { el(g, n[0] + .3, n[1] + .4, 1.2, 1.2, "rgba(20,5,5,.6)"); el(g, n[0], n[1], 1, 1, "#ffcf78"); });
      g.fillStyle = "#2a1518"; g.beginPath(); g.moveTo(-1.8, -21.5); g.lineTo(1.8, -21.5); g.lineTo(1.4, -52); g.lineTo(-1.4, -52); g.fill();
      for (let i = 0, y = -23; i < 17; i++, y -= 1 + i * .1) { bx(g, -1.6, y, 3.2, .3, "rgba(230,220,200,.65)"); if (i % 3 == 1) bx(g, -.8, y - .9, 1.6, .7, "#f2ead6"); } ln(g, "#e6d2a4", .4, [-1.9, -21.5, -1.5, -52], [1.9, -21.5, 1.5, -52]);
      g.fillStyle = "#150a10"; g.beginPath(); g.moveTo(-1.5, -52); g.lineTo(-3.1, -54.5); g.lineTo(-2.7, -61); g.quadraticCurveTo(0, -59.6, 2.7, -61); g.lineTo(3.1, -54.5); g.lineTo(1.5, -52); g.closePath(); g.fill(); g.strokeStyle = "#cdb58a"; g.lineWidth = .4; g.stroke();
      [-55, -57.2, -59.4].forEach((y) => { bx(g, -4.6, y, 1.5, 1.1, "#e8d9b4"); bx(g, 3.1, y, 1.5, 1.1, "#e8d9b4"); });
      ln(g, "rgba(255,246,220,.6)", .22, [-1, -6, -.9, -54], [0, -6, 0, -54], [1, -6, .9, -54]); g.restore(); g.lineCap = "round";
      ln(g, c, 2, [X - 6, Y - 1.4, X - 6, Y - 4], [X + 7, Y - 1, X + 7, Y - 4], [X - 6, Y - 1.4, X + 7, Y - 1]); },
    amp = (g, k, l) => { const x = l.f + 14, y = l.h - 44; el(g, x + 26, y + 1, 28, 2.6, "rgba(3,5,16,.75)");
      g.fillStyle = "#1a2348"; g.beginPath(); g.roundRect(x, y - 28, 42, 28, 2); g.fill(); bx(g, x + 2.4, y - 25.4, 37.2, 22.6, "#3b3a4e"); g.fillStyle = "rgba(214,190,150,.2)"; for (let i = 0; i < 37; i += 1.6) g.fillRect(x + 2.4 + i, y - 25.4, .7, 22.6); for (let i = 0; i < 22; i += 1.6) g.fillRect(x + 2.4, y - 25.4 + i, 37.2, .5);
      const q = g.createRadialGradient(x + 21, y - 14, 2, x + 21, y - 14, 11); q.addColorStop(0, "rgba(6,8,22,.25)"); q.addColorStop(.9, "rgba(6,8,22,.5)"); q.addColorStop(1, "rgba(6,8,22,0)"); g.fillStyle = q; g.fillRect(x + 9, y - 25, 24, 22);
      g.strokeStyle = "#c9b27e"; g.lineWidth = .5; g.strokeRect(x + 2.4, y - 25.4, 37.2, 22.6);
      g.fillStyle = "#222d58"; g.beginPath(); g.roundRect(x + 1.5, y - 45, 39, 16.4, 2); g.fill(); bx(g, x + 4, y - 43, 34, 9, "#1a0a0c"); ln(g, "#0a0f22", 2, [x + 15, y - 46.5, x + 27, y - 46.5]);
      for (let i = 0; i < 5; i++) { const X = x + 8 + i * 6.5; k.glow(g, X, y - 38, 6, "#ff7a24", .55); g.fillStyle = "rgba(255,150,60,.5)"; g.beginPath(); g.roundRect(X - 1.7, y - 42.4, 3.4, 8, 1.6); g.fill(); bx(g, X - .6, y - 40.6, 1.2, 5, "#ffe2a0"); }
      ln(g, "rgba(12,14,30,.55)", .4, [x + 4, y - 41, x + 38, y - 41], [x + 4, y - 38.6, x + 38, y - 38.6], [x + 4, y - 36.2, x + 38, y - 36.2]);
      bx(g, x + 4, y - 33, 34, 3, "#c5a869"); for (let i = 0; i < 6; i++) el(g, x + 12 + i * 4.4, y - 31.5, 1, 1, "#141a34"); el(g, x + 7, y - 31.5, .9, .9, "#ff5a3c");
      ln(g, "rgba(190,212,255,.7)", .5, [x + 2, y - 44.8, x + 40, y - 44.8], [x + .3, y - 1, x + .3, y - 27.6]); };

  SC["still-blues"] = { cd: "gary-moore-still-got-the-blues", song: /^still got the blues/i,
    back(g, W, H, u, k) { const l = lay(W, H, u), { w, h, f, x0, n, bw, sill, fl } = l, R = k.rng(48); g.save(); g.scale(u, u);
      k.sky(g, w, h, [[0, "#04071a"], [.5, "#0a1434"], [1, "#0b1534"]]);
      for (let y = 38, r = 0; y < fl; y += 4.4, r++) for (let x = -(r % 2) * 5; x < w; x += 10) bx(g, x, y, 9.3, 3.7, k.mix("#0b1536", "#1c2c60", R() * .55 * Math.exp(-Math.abs(x - f) / 150) + R() * .14));
      if (f > 200) { const x = f - 196, y = fl + 3; [[8, 22, 17], [38, 16, 21], [62, 24, 18]].forEach((a) => { bx(g, x + a[0], h - 104, a[1], a[2], "#0a0f26"); bx(g, x + a[0] + 1.6, h - 102.4, a[1] - 3.2, a[2] - 3.2, "#26386f"); bx(g, x + a[0], h - 104, a[1], .5, "rgba(170,190,255,.45)"); });
        el(g, x + 46, y, 54, 3, "rgba(3,5,16,.7)"); bx(g, x, y - 45, 92, 45, "#0c1431"); bx(g, x - 2, y - 47, 96, 2.6, "#16224c"); bx(g, x + 6, y - 40, 80, 13, "#121c40"); bx(g, x - 2, y - 24, 96, 4, "#1a2857"); bx(g, x + 3, y - 25.4, 86, 1.5, "#b9c3e6"); for (let i = 0; i < 40; i++) if (i % 7 != 2 && i % 7 != 6) bx(g, x + 4.4 + i * 2.1, y - 25.4, 1, .9, "#0a0f24"); bx(g, x + 6, y - 17, 80, 14, "#0f1839"); bx(g, x - 2, y - 47, 96, .6, "rgba(180,200,255,.6)"); bx(g, x + 91.4, y - 45, .7, 45, "rgba(170,195,255,.5)"); }
      // the wet street behind the glass
      g.save(); panes(g, l); let q = g.createLinearGradient(0, 40, 0, sill); q.addColorStop(0, "#0c1740"); q.addColorStop(.7, "#2a3d7c"); q.addColorStop(1, "#3a4a86"); g.fillStyle = q; g.fillRect(x0, 0, w, sill);
      for (let x = x0 - 6; x < w;) { const b = 26 + R() * 30, y = h - 126 + R() * 34; bx(g, x, y, b, sill - y - 9, k.mix("#101b46", "#1a2858", R())); for (let j = 0; j < 9; j++) if (R() < .5) bx(g, x + 4 + (j % 3) * b * .3, y + 7 + Math.floor(j / 3) * 12, 4, 6, R() < .4 ? "rgba(255,190,110,.4)" : "rgba(120,155,230,.16)"); x += b + (R() < .3 ? 7 : 0); }
      bx(g, x0, sill - 10, w, 10, "#17244f"); q = g.createLinearGradient(0, sill - 24, 0, sill); q.addColorStop(0, "rgba(90,120,200,0)"); q.addColorStop(1, "rgba(110,135,215,.4)"); g.fillStyle = q; g.fillRect(x0, sill - 24, w, 24);
      l.O.forEach((x, i) => { const c = i % 2 ? "#6fa8ff" : "#ff5a86", e = sill - 9; bx(g, x - 27, h - 121, 54, e - h + 121, "#0b1232"); bx(g, x - 29, h - 122, 58, 2, "#1a2756");
        bx(g, x - 22, h - 75, 31, 9, "#a8683c"); bx(g, x - 22, h - 75, 31, 3, "#d99550"); [-14.5, -6.5, 1.5].forEach((d) => bx(g, x + d, h - 75, .8, 9, "#0b1232")); bx(g, x + 13.5, e - 26, 10, 26, "#141d45"); bx(g, x + 15.5, e - 23.5, 6, 11, "#b8763f"); bx(g, x - 24, h - 77.4, 35, 1.6, k.mix("#1a2756", c, .4));
        k.glow(g, x, h - 93, 38, c, .4); wet(g, k, x, h - 109, i, g.canvas.width / W * u, R); for (let j = 0; j < 5; j++) bx(g, x - 8 + R() * 5 - j, sill - 10 + j * 2, 9 + R() * 9, 1, k.col(c, .5)); });
      const X = f + 152; for (let x = X; x < w; x += n < 2 ? w : bw * 2.9) { k.glow(g, x, h - 104, 46, "#ffcf8e", .6); ln(g, "#070c20", 1.6, [x, sill - 9, x, h - 108]); el(g, x, h - 105, 3.2, 3.8, "#ffedc4"); bx(g, x - 4, h - 110, 8, 1.4, "#070c20"); for (let j = 0; j < 5; j++) bx(g, x - 5 + R() * 4, sill - 9 + j * 1.9, 6 + R() * 6, .9, "rgba(255,214,150,.6)"); }
      for (let i = 0; i < n * 150; i++) { const x = x0 + R() * (w - x0), y = 50 + R() * (sill - 50), r = .3 + R() * R() * .9; el(g, x, y, r, r * 1.2, "rgba(10,18,52,.45)"); el(g, x - r * .2, y + r * .4, r * .6, r * .5, "rgba(205,220,255,.55)"); } g.restore();
      for (let i = 0; i <= n; i++) { bx(g, x0 + i * bw - 3, 0, 6, sill, "#060a1c"); bx(g, x0 + i * bw + 2.4, 0, .6, sill, "rgba(150,175,255,.4)"); }
      bx(g, x0 - 3, h - 117, w, 2.4, "#060a1c"); bx(g, x0 - 5, sill, w, 3.4, "#1c2a5c"); bx(g, x0 - 5, sill, w, .7, "#8a9ede"); bx(g, x0 - 5, sill + 3.4, w, 9, "#080e26");
      // floor
      q = g.createLinearGradient(0, fl, 0, h); q.addColorStop(0, "#1a2654"); q.addColorStop(1, "#070c20"); g.fillStyle = q; g.fillRect(0, fl, w, h - fl);
      for (let x = -w; x < w * 2; x += 13) ln(g, "rgba(4,7,22,.55)", .6, [f + (x - f) * .62, fl, f + (x - f) * 1.25, h]);
      l.O.forEach((x, i) => { g.save(); g.translate(x - 8, fl + 6); g.scale(1, .32); k.glow(g, 0, 0, 62, i % 2 ? "#5f92f0" : "#f0567f", .42); g.restore(); });
      // velvet curtain
      for (let x = -80; x < 80; x += .8) { const v = .5 + .5 * Math.sin(x * .72 + Math.sin(x * .17) * 1.6), a = Math.exp(-x * x / 3600); bx(g, f + x, 0, .9, h - 49, k.mix("#060b22", "#3a62bd", (.12 + .88 * v * v) * (.2 + .6 * a))); }
      q = g.createLinearGradient(0, 50, 0, h - 49); q.addColorStop(0, "rgba(4,7,26,.6)"); q.addColorStop(.6, "rgba(4,7,26,0)"); q.addColorStop(1, "rgba(4,7,26,.45)"); g.fillStyle = q; g.fillRect(f - 80, 0, 160, h - 49);
      // low stage
      g.fillStyle = "#1c2a5a"; g.beginPath(); g.moveTo(f - 79, h - 50); g.lineTo(f + 79, h - 50); g.lineTo(f + 86, h - 38); g.lineTo(f - 86, h - 38); g.fill(); el(g, f, h - 29.5, 92, 3, "rgba(3,5,16,.7)"); bx(g, f - 86, h - 38, 172, 8, "#0c1430"); for (let x = -78; x < 86; x += 12) { bx(g, f + x, h - 38, .6, 8, "#060a1c"); ln(g, "rgba(6,10,30,.5)", .5, [f + x * .92, h - 50, f + x, h - 38]); }
      g.save(); g.translate(f + 4, h - 43.5); g.scale(1, .13); k.glow(g, 0, 0, 80, "#cfe0ff", .95); g.restore(); bx(g, f - 86, h - 38.4, 172, .9, "rgba(170,195,255,.5)");
      q = g.createLinearGradient(f - 50, 30, f, h - 43); q.addColorStop(0, "rgba(180,208,255,.105)"); q.addColorStop(1, "rgba(180,208,255,.03)"); g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = q; [74, 68, 62, 56, 50].forEach((r) => { g.beginPath(); g.moveTo(f - 72 - r * .05, 0); g.lineTo(f - 66 + r * .05, 0); g.lineTo(f + 4 + r, h - 43); g.ellipse(f + 4, h - 43, r, r * .11, 0, 0, Math.PI); g.fill(); }); g.restore();
      // the player's stool
      const s = f - 52, y = h - 43; el(g, s + 5, y + .6, 12, 1.8, "rgba(3,5,16,.6)"); g.lineCap = "round"; ln(g, "#0b1129", 1.6, [s - 5, y - 26, s - 8, y], [s + 5, y - 26, s + 8, y], [s - 3, y - 26, s - 3.6, y - 2], [s + 3, y - 26, s + 3.6, y - 2], [s - 7, y - 9, s + 7, y - 9]); el(g, s, y - 26, 8.6, 2.2, "#0b1129"); el(g, s, y - 27.2, 8.6, 2, "#5b3a42"); ln(g, "rgba(200,216,255,.6)", .5, [s + 5.4, y - 24, s + 8.2, y - 1]);
      axe(g, k, l); amp(g, k, l);
      [[1.3, "#050817"], [.35, "rgba(190,208,255,.5)"]].forEach((c) => { g.strokeStyle = c[1]; g.lineWidth = c[0]; g.beginPath(); g.moveTo(f - 7, h - 50); g.bezierCurveTo(f + 4, h - 44, f - 8, h - 38.5, f - 28, h - 40.5); g.bezierCurveTo(f - 44, h - 43, f - 14, h - 45, f + 15, h - 42); g.stroke(); });
      q = g.createLinearGradient(0, 0, w, 0); q.addColorStop(0, "rgba(2,4,14,.6)"); q.addColorStop(.12, "rgba(2,4,14,0)"); q.addColorStop(.93, "rgba(2,4,14,0)"); q.addColorStop(1, "rgba(2,4,14,.5)"); g.fillStyle = q; g.fillRect(0, 0, w, h); g.restore(); },

    move(g, W, H, u, k, t, p) { const z = Math.max(1, g.canvas.width / W), key = W + "/" + H + "/" + z;
      if (!C || C.key != key) { const l = lay(W, H, u), mk = (a, b) => { const c = document.createElement("canvas"); c.width = Math.ceil(a); c.height = Math.ceil(b); return c; }, N = mk(W * z, 76 * u * z), S = mk(200, 80), a = N.getContext("2d"), b = S.getContext("2d"), R = k.rng(7); a.scale(u * z, u * z); a.translate(0, 76 - l.h); near(a, k, l); for (let i = 0; i < 26; i++) { const r = 14 + R() * 22; k.glow(b, r + R() * (200 - 2 * r), r + R() * (80 - 2 * r), r, "#a9c4ff", .22); } const M = mk(180, 80), d = M.getContext("2d"); for (let j = 0; j < 5; j++) { const o = R() * 6, y = 24 + j * 8; for (let i = 0; i < 45; i++) { const v = i / 45, e = Math.sin(v * Math.PI); k.glow(d, 14 + v * 152, y + Math.sin(v * 5 + o) * 11 * e + Math.sin(v * 11 + o * 2) * 4, 2.5 + 5 * (.5 + .5 * Math.sin(v * 7 + o)), "#c4d6ff", .28 * e); } } C = { key, l, N, S, M }; }
      const l = C.l, { w, h, f, x0, sill } = l, B = k.beat(t, 50), S = Math.sin; g.save(); g.scale(u, u);
      // street: neon hum, someone waiting under the lamp, rain
      g.save(); panes(g, l);
      l.O.forEach((x, i) => k.glow(g, x, h - 92, 34, i % 2 ? "#6fa8ff" : "#ff5a86", .2 + .12 * S(t * .9 + i * 2) + .04 * S(t * 5.3 + i)));
      const c = ((t / 17) % 1) * (w - x0 + 260) - 90; k.glow(g, x0 + c, sill - 13, 26, "#ffe3b0", .5); k.glow(g, x0 + c + 9, sill - 13, 12, "#fff2d6", .6);
      // comes with the first verse, waits under the lamp, goes on past the bar
      const end = w + 16 - f - 163, r1 = 1 - (p - .1) / .042, r2 = (p - .66) * 2000 / end, X = f + 163 - 92 * (1 - walk(1 - r1)) + end * (1 - walk(1 - r2)), sw = k.cl(r1 / .2, 0, 1) + (r2 > 0 ? k.cl(r2 * end / 20, 0, 1) : 0), ph = (X - f - 163) * .6, Y = sill - 5 - sw * .5 * Math.abs(Math.cos(ph)) + S(t * 1.1) * .15 * (1 - k.cl(sw, 0, 1)), G = sill - 5;
      if (X > x0 - 14 && X < w + 15) { g.fillStyle = "#050919"; el(g, X + .5, G + .2, 6, .9, "rgba(5,9,25,.6)"); bx(g, X - 1.6, G + .6, 3.6, 4, "rgba(5,9,25,.4)"); g.lineCap = "round"; [0, Math.PI].forEach((o, i) => { const q = S(ph + o) * 2.8 * sw, up = Math.max(0, Math.cos(ph + o)) * 1.1 * sw, F = X - q + (i ? 1.4 : -1.4) * (1 - sw * .8); ln(g, "#050919", 1.7, [X + (i ? .9 : -.9), Y - 7, F, G - .5 - up, F + 1, G - .4 - up]); });
      g.fillStyle = "#050919"; g.beginPath(); g.moveTo(X - 1.4, Y - 18.4); g.quadraticCurveTo(X - 4, Y - 17.6, X - 3.8, Y - 14); g.lineTo(X - 4.4 - sw * .5, Y - 5.4); g.lineTo(X + 4.4, Y - 5.4); g.lineTo(X + 3.4, Y - 13); g.quadraticCurveTo(X + 4, Y - 17.6, X + 1.4, Y - 18.4); g.fill(); el(g, X, Y - 20.2, 1.8, 2.2, "#050919");
      g.beginPath(); g.moveTo(X - 10, Y - 21.5); g.quadraticCurveTo(X - 7, Y - 30, X + 1, Y - 30.5); g.quadraticCurveTo(X + 9, Y - 30, X + 12, Y - 21.5); g.quadraticCurveTo(X + 1, Y - 25, X - 10, Y - 21.5); g.fill(); ln(g, "#050919", .7, [X + 1, Y - 30, X + 2.6, Y - 13]); ln(g, "rgba(255,216,150,.75)", .6, [X - 9.6, Y - 22.4, X - 6.6, Y - 27.4, X - 2, Y - 30]); }
      const m = l.n * 34, sp = w - x0; g.strokeStyle = "rgba(170,195,255,.24)"; g.lineWidth = .5; g.beginPath(); for (let i = 0; i < m; i++) { const y = ((i * .377 + t * (1.5 + i % 5 * .14)) % 1) * 100 + h - 150, x = x0 + (i * .6181 % 1) * sp; g.moveTo(x, y); g.lineTo(x - 1.3, y + 9); } g.stroke();
      g.strokeStyle = "rgba(214,226,255,.5)"; g.lineWidth = .65; g.lineCap = "round"; g.beginPath(); for (let i = 0; i < l.n * 17; i++) { const a = (i * .4142 + t * (.07 + i % 7 * .022)) % 1, y = h - 128 + (a + S(a * 25 + i) * .025) * 84, x = x0 + (i * .7549 % 1) * sp, L = 5 + i % 4 * 4; g.moveTo(x + S(y * .16 + i) * 1.1, y); g.lineTo(x + S((y - L * .5) * .16 + i) * 1.1, y - L * .5); g.lineTo(x + S((y - L) * .16 + i) * 1.1, y - L); } g.stroke();
      const dawn = k.ease((p - .7) / .3); if (dawn > 0) bx(g, x0, 0, sp, sill, k.col("#7f9ce0", dawn * .16)); g.restore();
      // valves breathe with the slow pulse
      const v = .3 + .2 * B.hit + .05 * S(t * 1.7); k.glow(g, f + 35, h - 82, 32, "#ff8a30", v); k.glow(g, f + 21, h - 75.5, 4, "#ff6a48", .5 + .4 * B.hit);
      ln(g, k.col("#fff4d8", .2 + .5 * B.hit), .4, [f - 17.4, h - 53, f - 15, h - 98]);
      // smoke and dust in the beam
      g.globalCompositeOperation = "lighter"; for (let i = 0; i < 5; i++) { const a = (i / 5 + t * .011) % 1; g.globalAlpha = .36 * S(a * Math.PI); g.drawImage(C.S, f - 130 + a * 110 + S(t * .13 + i * 2) * 10, h - 112 + i * 9 + S(t * .2 + i) * 5, 150, 46); }
      g.save(); beam(g, l, 66); g.clip(); for (let i = 0; i < 4; i++) { const a = (i / 4 + t * .016) % 1; g.save(); g.globalAlpha = .4 * S(a * Math.PI); g.translate(f - 62 + a * 84 + S(t * .15 + i * 2) * 6, h - 74 - a * 30 + i % 2 * 9); g.rotate(-.22 + S(t * .11 + i * 1.7) * .16); g.scale(1 + a * .25, .75 + .22 * S(t * .19 + i * 2.3)); g.drawImage(C.M, -90, -40, 180, 80); g.restore(); } g.restore();
      for (let i = 0; i < Math.ceil(w / 250); i++) { g.globalAlpha = .2 + .07 * S(t * .2 + i); g.drawImage(C.S, ((i * 250 + t * 4) % (w + 220)) - 215, h - 66 + S(t * .17 + i) * 4, 280, 40); } g.globalAlpha = 1;
      for (let i = 0; i < 18; i++) { const a = (i * .618 + t * .012) % 1, y = h - 108 + a * 62; bx(g, f - 45 + a * 45 + ((i * .37 % 1) - .5) * (30 + a * 60) + S(t * .4 + i) * 3, y, .8, .8, k.col("#e6efff", .55 * S(a * Math.PI) * (.6 + .4 * S(t + i)))); }
      g.globalCompositeOperation = "source-over"; g.drawImage(C.N, 0, h - 76, C.N.width / z / u, C.N.height / z / u);
      // candles burn down; only the table for two keeps its flame
      l.T.forEach((o, i) => { const L = 15 * (1 - Math.min(p, o.d) * o.r), x = o.x, y = o.y + .8, on = k.cl((o.d - p) / .02, 0, 1), s = S(t * 2.3 + i * 2) * .7 + S(t * 5.1 + i) * .35, F = 7 + S(t * 3.7 + i * 3) * .7, top = y - L;
        el(g, x, y, 2.6 + (15 - L) * .16, 1, "#c9a583"); bx(g, x - 1.9, top, 3.8, L, on ? "#f0c48e" : "#7d84ac"); bx(g, x + .7, top, 1.2, L, "rgba(70,40,70,.4)"); el(g, x, top, 1.9, .6, on ? "#ffe9b8" : "#98a0c6"); ln(g, "#1a1020", .5, [x, top, x, top - 1.5]);
        if (on) { k.glow(g, x, top - 3, o.two ? 46 : 36, "#ff9c40", (.44 + .05 * S(t * 4.3 + i * 2)) * on); g.save(); g.translate(x, y); g.scale(1, .16); k.glow(g, 0, 0, 30, "#ffb258", .45 * on); g.restore(); [[1.9, F, "#ffb347"], [1, F * .62, "#fff3cf"]].forEach((e) => { g.fillStyle = e[2]; g.beginPath(); g.moveTo(x, top - .4); g.bezierCurveTo(x - e[0] * 1.5, top - 1.6, x - e[0] * .5, top - e[1] * .6, x + s, top - .8 - e[1] * on); g.bezierCurveTo(x + e[0] * .6, top - e[1] * .6, x + e[0] * 1.5, top - 1.6, x, top - .4); g.fill(); }); }
        else { const a = k.cl(1 - (p - o.d) / .12, 0, 1) * .4; if (a > 0) { g.strokeStyle = k.col("#b9c8f4", a); g.lineWidth = .9; g.beginPath(); g.moveTo(x, top - 2); g.bezierCurveTo(x + S(t) * 3, top - 10, x - S(t * .8) * 5, top - 18, x + S(t * .7 + 1) * 6, top - 30); g.stroke(); } } });
      g.restore(); } };
}
