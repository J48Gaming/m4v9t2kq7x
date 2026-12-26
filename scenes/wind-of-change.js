// Original drawing; no cover art, logos, characters or lyrics.
{
  // lengths in units of u: the scene scales the canvas first
  let S = null;
  const HY = 102, WB = 137;   // water line, foot of the wall
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const poly = (g, a) => { g.beginPath(); for (let i = 0; i < a.length; i += 2) i ? g.lineTo(a[i], a[i + 1]) : g.moveTo(a[i], a[i + 1]); g.closePath(); g.fill(); };
  const lin = (g, x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach((s) => q.addColorStop(s[0], s[1])); return q; };
  const layout = (W, H, u) => {
    const w = W / u, h = H / u, gx = Math.round(w * .36), wide = w > 560;
    // stretches of wall still standing, from and to
    const segs = [[gx - 200, gx - 27], [gx + 28, gx + 158], [gx + 262, gx + 424], [gx + 484, gx + 760]]; if (wide) segs.unshift([gx - 460, gx - 246]);
    const lamps = [gx - 56, gx + 82, gx + 236, gx + 372, gx + 512, gx - 222, gx - 330].filter((x) => x > 8 && x < w - 8);
    const trees = [[gx - 112, 160, 1], [gx - 90, 151, .8], [gx + 200, 153, .85], [gx + 226, 163, 1.05], [gx + 398, 152, .8], [gx + 425, 162, 1], [gx - 250, 160, 1], [gx + 505, 166, 1.1]].filter((v) => v[0] > 4 && v[0] < w - 4);
    return { W, H, u, w, h, gx, segs, lamps, trees, wide };
  };
  const nums = (c) => c[0] === "#" ? [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)).concat(1) : c.match(/[\d.]+/g).map(Number);
  const half = (n, d) => { if (Array.isArray(n)) return n.map((v, i) => half(v, d[i])); if (typeof n === "number") return (n + d) / 2; const a = nums(n), b = nums(d), m = [168, 92, 104], c = [0, 1, 2].map((i) => Math.round((a[i] * .54 + b[i] * .46) * .84 + m[i] * .16)), q = (a[3] + b[3]) / 2; return q < 1 ? "rgba(" + c + "," + q + ")" : "#" + c.map((v) => v.toString(16).padStart(2, "0")).join(""); };
  const lampAt = (s, x) => s.lamps.reduce((m, l) => Math.max(m, 1 - Math.abs(x - l) / 58), 0);
  const world = function* (g, k, s, day) {
    const { w, h, gx } = s, r = k.rng(12), dawn = day === 2, C = dawn ? half : (n, d) => day ? d : n;   // day: 0 night, 1 morning, 2 the rose hour between
    // sky
    k.sky(g, w, h, dawn ? [[0, "#2f5573"], [.2, "#6a7d98"], [.34, "#bf8c97"], [.46, "#f3a283"], [HY / h, "#ffd092"], [1, "#ffd092"]] : day ? [[0, "#5f9aa6"], [.24, "#94c2b9"], [.42, "#dcdcb4"], [HY / h, "#ffdc9c"], [1, "#ffdc9c"]] : [[0, "#071c2a"], [.25, "#0d3443"], [.44, "#1c5a60"], [HY / h, "#4a8a80"], [1, "#4a8a80"]]);
    if (!day) for (let i = 0; i < w * .34; i++) { const y = r() * 74; g.fillStyle = k.col("#dff5ea", (.25 + r() * .6) * (1 - y / 90)); g.beginPath(); g.arc(r() * w, y, .3 + r() * r() * .6, 0, 7); g.fill(); }
    else if (dawn) { k.glow(g, gx, 96, 170, "#ff8f5c", .42); k.glow(g, gx, 97, 60, "#ffd68a", .6); }
    else { k.glow(g, gx, 93, 150, "#ffbf6a", .5); k.glow(g, gx, 93, 46, "#fff0b8", .7); g.fillStyle = "#fffbe6"; g.beginPath(); g.arc(gx, 93, 8, 0, 7); g.fill(); }
    // long thin clouds, lit from below
    const cr = k.rng(41);
    for (let n = 0; n < w / 62; n++) { const x = n * 64 + cr() * 40, y = 32 + cr() * 38, L = 26 + cr() * 34; for (let i = 0; i < 7; i++) { const a = (cr() - .5) * L, b = i * .9 - 3; g.fillStyle = k.col(dawn ? (b > 1 ? "#ffb48c" : "#b8788c") : C(b > 1 ? "#4d8a86" : "#1f5560", b > 1 ? "#ffe2b0" : "#f3d9c0"), C(.22, .4)); g.beginPath(); g.ellipse(x + a, y + b, L * (.35 + cr() * .4), .7 + cr() * 1.3, 0, 0, 7); g.fill(); } }
    yield;
    // hills and the town over the river
    [[78, 7, dawn ? "#b98a8c" : C("#3a7873", "#dcc79c"), 1], [87, 5, dawn ? "#8f7681" : C("#28605f", "#b9b48f"), 4]].forEach((q) => { g.fillStyle = q[2]; g.beginPath(); g.moveTo(-2, HY); for (let x = -2; x <= w + 4; x += 4) g.lineTo(x, q[0] + q[1] * Math.sin(x * .017 + q[3]) + 2 * Math.sin(x * .05 + q[3])); g.lineTo(w + 4, HY); g.fill(); });
    const tr = k.rng(77), town = dawn ? "#56596b" : C("#174549", "#8d9a80"), side = dawn ? "#a07a7c" : C("#205558", "#b0ad86"), win = [];
    for (let x = -4; x < w + 6;) { const bw = 6 + tr() * 9, near = Math.abs(x + bw / 2 - gx) < 17, bh = near ? 3 + tr() * 2 : 6 + tr() * 10, y = HY - bh, z = tr(); g.fillStyle = town; g.fillRect(x, y, bw + .4, bh);
      if (z < .62) poly(g, [x - .5, y, x + bw * .5, y - 2 - tr() * 3, x + bw + .5, y]); else g.fillRect(x + bw * .6, y - 2.4, 1.6, 3);
      g.fillStyle = side; g.fillRect(gx > x ? x + bw - 1.4 : x, y, 1.4, bh);
      for (let a = x + 1.6; a < x + bw - 1.8; a += 2.3) for (let b = y + 1.6; b < HY - 2; b += 2.8) if (tr() < .36) { g.fillStyle = k.col("#ffd27a", C(.75, .12)); g.fillRect(a, b, .9, 1.2); if (tr() < .3) win.push(a); }
      x += bw + (tr() < .2 ? 3 : 0); }
    [gx - 62, gx + 62, gx + 178, gx + 330, gx - 190].forEach((x, i) => { const t = [23, 19, 25, 21, 22][i]; g.fillStyle = town; g.fillRect(x - 2.6, HY - t, 5.2, t); if (i % 2) { g.beginPath(); g.ellipse(x, HY - t, 3.4, 3.6, 0, Math.PI, 0); g.fill(); g.fillRect(x - .35, HY - t - 7.5, .7, 5); } else poly(g, [x - 3.2, HY - t, x, HY - t - 13, x + 3.2, HY - t]); g.fillStyle = side; g.fillRect(gx > x ? x + 1.5 : x - 2.6, HY - t, 1.1, t); g.fillStyle = k.col("#ffd27a", C(.8, .15)); g.fillRect(x - .6, HY - t + 3, 1.2, 2); });
    for (let x = -3; x < w + 6; x += 4 + tr() * 6) if (Math.abs(x - gx) > 11) { g.fillStyle = C("#113a3d", "#7a8f70"); g.beginPath(); g.ellipse(x, HY - 1, 3 + tr() * 3, 2 + tr() * 3, 0, 0, 7); g.fill(); }
    yield;
    // river
    g.fillStyle = lin(g, 0, HY, 0, 126, [[0, dawn ? "#ffbb90" : C("#3f8079", "#ffd9a0")], [.35, dawn ? "#c58f94" : C("#23595d", "#c9c7a2")], [1, dawn ? "#647e8f" : C("#123c46", "#7ba6a0")]]); g.fillRect(-2, HY, w + 4, 30);
    win.forEach((x) => { g.fillStyle = k.col("#ffd27a", C(.22, .05)); g.fillRect(x - .3, HY + 1, 1.3, 5 + (x * 7 % 6)); });
    for (let i = 0; i < w * .8; i++) { const v = r(); g.fillStyle = k.col(C("#8fcabb", "#fff0c8"), .08 + r() * .22); g.fillRect(r() * w, HY + 1 + v * 21, 3 + v * 7, .35 + v * .35); }
    if (day) for (let i = 0; i < 26; i++) { const v = i / 26; g.fillStyle = k.col("#fffbe0", .75 - v * .4); const L = 5 + r() * 7 + v * 5; g.fillRect(gx - L / 2 + (r() - .5) * 5, HY + v * 21, L, .7); }
    yield;
    // lawn
    g.fillStyle = lin(g, 0, 121, 0, h, [[0, C("#1b5049", "#a9b670")], [.25, C("#17463f", "#8fa861")], [.65, C("#0f3533", "#5f8a55")], [1, C("#08201f", "#37614a")]]); g.beginPath(); g.moveTo(-2, h + 2); for (let x = -2; x <= w + 4; x += 4) g.lineTo(x, 123 + Math.sin(x * .03) * 1.1 + Math.sin(x * .21) * .3); g.lineTo(w + 4, h + 2); g.fill();
    g.fillStyle = k.col(C("#5fa08c", "#f6efa8"), .3); g.fillRect(-2, 122.6, w + 4, .8);
    yield;
    // gravel path out of the opening
    const path = (o) => { o.beginPath(); o.moveTo(gx - 15, 124); o.bezierCurveTo(gx - 17, 142, gx - 34, 150, gx - 40, h + 2); o.lineTo(gx + 58, h + 2); o.bezierCurveTo(gx + 38, 154, gx + 18, 144, gx + 14, 124); o.fill(); };
    g.fillStyle = lin(g, 0, 124, 0, h, [[0, C("#5d8d80", "#ffe9b8")], [.45, C("#3f6d66", "#dcc793")], [1, C("#1b4040", "#93946c")]]); path(g);
    g.fillStyle = C("#5d8d80", "#ffe9b8"); g.beginPath(); g.moveTo(-2, 128); for (let x = -2; x <= w + 4; x += 4) g.lineTo(x, 123.2 + Math.sin(x * .03) * 1.1); g.lineTo(w + 4, 128); g.fill();
    g.fillStyle = C("#1b4a45", "#93ab63"); g.beginPath(); g.moveTo(-2, 131); g.lineTo(-2, 127); g.lineTo(gx - 24, 127); g.quadraticCurveTo(gx - 17, 127.4, gx - 16, 131); g.fill(); g.beginPath(); g.moveTo(w + 4, 131); g.lineTo(w + 4, 127); g.lineTo(gx + 23, 127); g.quadraticCurveTo(gx + 15.5, 127.4, gx + 15, 131); g.fill();
    // low railing by the water
    g.fillStyle = C("#143c40", "#7d8a68"); for (let x = gx % 7 - 7; x < w + 4; x += 7) g.fillRect(x, 117.5, .8, 6); g.fillRect(-2, 117, w + 4, .8); g.fillRect(-2, 120.2, w + 4, .5);
    // light: lamps by night, the sun through the opening by day
    if (!day) s.lamps.forEach((x) => { g.save(); g.translate(x, 149); g.scale(1, .3); k.glow(g, 0, 0, 74, "#ffc868", .5); g.restore(); });
    else {
      g.fillStyle = lin(g, 0, WB, 0, 170, [[0, dawn ? "rgba(34,60,72,.35)" : "rgba(34,84,78,.5)"], [1, "rgba(34,84,78,0)"]]); s.segs.forEach((q) => { const f = (x) => x + (x - gx) * .42; poly(g, [q[0], WB - 1, q[1], WB - 1, f(q[1]), 172, f(q[0]), 172]); });
      g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = lin(g, 0, 126, 0, 178, [[0, dawn ? "rgba(255,160,110,.3)" : "rgba(255,214,130,.42)"], [1, "rgba(255,190,100,0)"]]); poly(g, [gx - 26, 128, gx + 27, 128, gx + 50, 180, gx - 50, 180]); g.restore();
    }
    yield;
    // grass texture and flowers
    for (let i = 0; i < w * 3; i++) { const v = Math.pow(r(), .8), y = 126 + v * (h - 128), x = r() * w, px = Math.abs(x - gx - (y - 124) * .13) - 14 - (y - 124) * .62; if (px < 0) { if (r() < .4) { g.fillStyle = k.col(C("#0f3535", "#7d7f5c"), .3); g.fillRect(x, y, .8 + v, .5); } continue; } g.strokeStyle = k.col(r() < .5 ? C("#4f9c82", "#dbe08e") : C("#0b2c2c", "#3f7350"), .16 + .3 * r()); g.lineWidth = .4 + v * .3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + .5 + v, y - 1.6 - v * 2.6); g.stroke(); }
    yield;
    for (let i = 0; i < w * .22; i++) { const v = r(), y = 144 + v * (h - 152), x = r() * w; if (Math.abs(x - gx - 8) < 24 + (y - 124) * .7) continue; g.fillStyle = k.col(r() < .7 ? "#f3f6e6" : "#ffd36a", C(.42, .95)); g.beginPath(); g.ellipse(x, y, .5 + v * .6, .4 + v * .4, 0, 0, 7); g.fill(); }
    // the old wall: slabs with a round pipe on top where nothing broke
    s.tops = []; const wr = k.rng(9), J = 13.2;
    for (let si = 0; si < s.segs.length; si++) { yield; const q = s.segs[si], n = Math.round((q[1] - q[0]) / J), pw = (q[1] - q[0]) / n;
      for (let i = 0; i < n; i++) { const x = q[0] + i * pw, e = Math.min(i, n - 1 - i), z = wr(), hole = e > 2 && z < .1, full = e > 1 && !hole, T = e === 0 ? 17 + z * 8 : e === 1 ? 29 + z * 5 : hole ? 26 : 38, right = n - 1 - i < i, ed = [];
        const j = [0, 1, 2, 3, 4].map(() => (wr() - .5) * 5); if (x > w + 20 || x + pw < -20) { wr(); continue; } if (i % 5 === 4) yield;
        const sl = (e < 2 ? (right ? 1 : -1) * (e ? 3 : 6) : 0); for (let a = 0; a <= 4; a++) ed.push(x + pw * a / 4, WB - T + (full ? 0 : j[a] + sl * (a / 2 - 1)));
        // the broken end shows how thick it is
        if (e === 0) { const xe = right ? x + pw : x, d = Math.sign(gx - xe) * 2.6, ye = right ? ed[9] : ed[1]; if ((d > 0) === right) { g.fillStyle = C("#6f8f88", "#ffe3a6"); poly(g, [xe, WB, xe, ye, xe + d, ye + 1.4, xe + d, WB - 1.4]); } }
        const L = lampAt(s, x + pw / 2), base = C(k.mix("#35585b", "#8b9476", L * .85), k.mix("#8fa294", "#a9ad92", wr()));
        g.fillStyle = lin(g, 0, WB - 38, 0, WB, [[0, base], [.55, k.mix(C("#2e4f53", "#83988c"), "#7f8a70", C(L * .7, 0))], [1, C("#173a3e", "#5c7a6c")]]); poly(g, ed.concat([x + pw, WB + .6, x, WB + .6]));
        g.save(); g.beginPath(); for (let a = 0; a < 10; a += 2) a ? g.lineTo(ed[a], ed[a + 1]) : g.moveTo(ed[0], ed[1]); g.lineTo(x + pw, WB); g.lineTo(x, WB); g.clip();
        for (let m = 0; m < 9; m++) { g.fillStyle = k.col(m % 2 ? C("#12343a", "#4f6d62") : C("#a5bcae", "#e6e2c4"), .1 + wr() * .12); g.fillRect(x + wr() * pw, WB - 38 + wr() * 30, .5 + wr() * 1.3, 3 + wr() * 10); }
        // old faded paint: bands and discs that run over the slabs
        const pc = ["#e0745a", "#e8b04e", "#4fb0a4", "#e9e2c8", "#5b86b0"]; for (let m = 0; m < 5; m++) { g.strokeStyle = k.col(pc[m], C(.24 + L * .16, .5)); g.lineWidth = 2.6; g.beginPath(); for (let a = -2; a <= pw + 2; a += 2) { const X = x + a, Y = WB - 9 - m * 3.1 - 5 * Math.sin((X - gx) * .045 + si) - 2 * Math.sin((X - gx) * .11 + m * .25); a > -2 ? g.lineTo(X, Y) : g.moveTo(X, Y); } if (Math.sin((x - gx) * .021 + si * 2) > -.35) g.stroke(); }
        g.strokeStyle = C("rgba(8,34,38,.6)", "rgba(50,80,72,.55)"); g.lineWidth = .45; if (wr() < .5) { let cx = x + wr() * pw, cy = WB - T; g.beginPath(); g.moveTo(cx, cy); for (let m = 0; m < 6; m++) g.lineTo(cx += (wr() - .5) * 5, cy += 2 + wr() * 4); g.stroke(); }
        g.restore();
        g.fillStyle = C("rgba(8,32,36,.6)", "rgba(56,84,76,.6)"); g.fillRect(x - .3, ed[1], .6, WB - ed[1]);
        if (full) { g.fillStyle = lin(g, 0, WB - T - 3, 0, WB - T + 2, [[0, C(k.mix("#7fa79d", "#f0d698", L * .7), "#fff0c4")], [.4, C(k.mix("#4d7674", "#b9ad7c", L * .7), "#c9c6a4")], [1, C("#1e4448", "#6d877a")]]); g.fillRect(x, WB - T - 2.6, pw + .2, 4.6); g.fillStyle = C("rgba(8,32,36,.5)", "rgba(56,84,76,.5)"); g.fillRect(x, WB - T + 2, pw, .8); }
        else { g.strokeStyle = C("#8fb3a4", "#fff0c4"); g.lineWidth = .8; g.beginPath(); for (let a = 0; a < 10; a += 2) a ? g.lineTo(ed[a], ed[a + 1]) : g.moveTo(ed[0], ed[1]); g.stroke(); g.strokeStyle = C("#122f33", "#7a5a44"); g.lineWidth = .55; for (let a = 0; a < 3; a++) { const X = ed[a * 2 + 2], Y = ed[a * 2 + 3], b = (right ? 1 : -1) * (1 + a); g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X, Y - 3 - a, X + b * 1.4, Y - 5 + a); g.stroke(); } s.tops.push([ed[4], ed[5] - 3]); }
        // weeds on top and at the foot
        for (let m = 0; m < (full ? 9 : 16); m++) { const top = m % 4 === 0 && !full, X = x + wr() * pw, Y = top ? ed[5] + 2 : WB + 1 + wr() * 1.6, H2 = top ? 4 : 3 + wr() * 6; g.strokeStyle = k.col(C(["#2c6a58", "#4c8c6c", "#143f3a"][m % 3], ["#7fa257", "#c8cf78", "#4c7a4c"][m % 3]), 1); g.lineWidth = .65; g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X, Y - H2 * .6, X + (wr() - .3) * 4, Y - H2); g.stroke(); }
      }
      // ivy in patches
      for (let m = 0; m < 3; m++) { const X = q[0] + (q[1] - q[0]) * (.24 + m * .27) + wr() * 8; for (let a = 0; a < 80; a++) { const v = wr(), x = X + (wr() - .5) * (5 + v * 17), y = WB - 38 + v * 38 * (.65 + wr() * .35); g.fillStyle = C(["#174a42", "#236052", "#3d8069"], ["#4d7c4c", "#6d9a55", "#aebd68"])[a % 3]; g.beginPath(); g.ellipse(x, y - 1, 1.3, 1, a, 0, 7); g.fill(); } }
    }
    yield;
    // fallen pieces beside the opening
    [[-34, 141, 7, 5], [-24, 143, 5, 3.4], [-42, 144, 4, 3], [34, 142, 8, 5.4], [25, 140, 4, 3], [45, 145, 5, 3.2], [165, 141, 6, 4.4], [174, 143, 4, 2.6], [252, 141, 6, 4]].forEach((b) => { const x = gx + b[0], y = b[1], a = b[2], c = b[3]; if (x > w + 9) return; g.fillStyle = C("rgba(4,22,24,.5)", "rgba(36,70,58,.5)"); g.beginPath(); g.ellipse(x + (day ? (x - gx) * .05 : 0), y + .4, a * .8, 1.5, 0, 0, 7); g.fill(); g.fillStyle = C("#38595a", "#8b9b8a"); poly(g, [x - a / 2, y, x - a * .42, y - c * .8, x + a * .1, y - c, x + a / 2, y - c * .5, x + a * .46, y]); g.fillStyle = C("#93a88f", "#ffecbc"); poly(g, [x - a * .42, y - c * .8, x + a * .1, y - c, x + a / 2, y - c * .5, x, y - c * .62]); });
    // lamps
    s.lamps.forEach((x) => { const y = 149; g.fillStyle = C("rgba(3,20,22,.45)", "rgba(36,70,58,.4)"); g.beginPath(); g.ellipse(x, y, 4, 1.1, 0, 0, 7); g.fill(); g.fillStyle = C("#0b2629", "#345a54"); poly(g, [x - 2.2, y, x - 1.3, y - 5, x + 1.3, y - 5, x + 2.2, y]); g.fillRect(x - .7, y - 54, 1.4, 50); g.fillRect(x - 1.5, y - 40, 3, 1); g.fillRect(x - 2.6, y - 55, 5.2, 1.5); g.fillStyle = C("#c69a55", "#ffe7b2"); g.fillRect(gx > x ? x + .3 : x - .7, y - 53, .4, 48); g.fillStyle = C("#fff1c2", "#e9efd9"); g.beginPath(); g.moveTo(x - 2.2, y - 55); g.lineTo(x - 3.2, y - 62); g.lineTo(x + 3.2, y - 62); g.lineTo(x + 2.2, y - 55); g.fill(); g.fillStyle = C("#0b2629", "#345a54"); poly(g, [x - 4.2, y - 62, x, y - 66.5, x + 4.2, y - 62]); g.fillRect(x - .4, y - 62, .5, 7); });
    yield;
    // birches
    s.trees.forEach((q, i) => { const [x, y, z] = q, b = k.rng(60 + i), lean = (i % 2 ? 1 : -1) * 5 * z, tw = 3.3 * z, X = (f) => x + lean * f * f + Math.sin(f * 5 + i) * 1.1, R = (f) => tw * (1 - f * .5) * (1 + .7 * Math.pow(1 - f, 14)); q[3] = X;
      g.fillStyle = C("rgba(3,20,22,.45)", "rgba(36,74,58,.42)"); g.beginPath(); g.ellipse(x + (day ? (x - gx) * .06 : 0), y + .3, 9 * z, 1.9, 0, 0, 7); g.fill();
      if (day) { g.fillStyle = "rgba(36,74,58,.3)"; poly(g, [x - 3, y, x + 3, y, x + 3 + (x - gx) * .3, y + 24, x - 5 + (x - gx) * .3, y + 24]); }
      const out = (o) => { o.beginPath(); for (let f = 0; f <= 1.001; f += .05) o.lineTo(X(f) - R(f), y - f * y); for (let f = 1; f >= -.001; f -= .05) o.lineTo(X(f) + R(f), y - f * y); o.fill(); };
      g.strokeStyle = C("#7d9c98", "#d9d6c2"); g.lineCap = "round"; [[.52, -1], [.6, 1], [.7, -1], [.78, 1]].forEach((v) => { const X0 = X(v[0]), Y0 = y - v[0] * y; g.lineWidth = 1.5 * z; g.beginPath(); g.moveTo(X0, Y0); g.quadraticCurveTo(X0 + v[1] * 8, Y0 - 14, X0 + v[1] * 20 * z, Y0 - 20); g.stroke(); });
      const l = gx > x; g.fillStyle = lin(g, x - tw * 1.3, 0, x + tw * 1.3, 0, l ? [[0, C("#48696b", "#9aa79c")], [.55, C("#9db7ae", "#e9e4d2")], [1, C("#d9dfc6", "#fffaea")]] : [[0, C("#d9dfc6", "#fffaea")], [.45, C("#9db7ae", "#e9e4d2")], [1, C("#48696b", "#9aa79c")]]); out(g);
      g.save(); g.fillStyle = C("#12302f", "#4a4f48"); for (let m = 0; m < 46; m++) { const f = b(), y0 = y - f * y, sd = b() < .5 ? -1 : 1, L = R(f) * (.3 + b() * .9), xx = X(f) + sd * (R(f) - L / 2); g.globalAlpha = .45 + b() * .5; g.beginPath(); g.ellipse(xx, y0, L / 2, .3 + b() * .55, sd * .12, 0, 7); g.fill(); } g.globalAlpha = .85; for (let m = 0; m < 4; m++) { const f = .02 + m * .13 + b() * .05, y0 = y - f * y; poly(g, [X(f) - R(f) * .6, y0, X(f) + b() * 1.4, y0 - 4 * z, X(f) + R(f) * .7, y0 + .6]); } g.restore();
      for (let m = 0; m < 16; m++) { const a = x + (b() - .5) * 13 * z; g.strokeStyle = C("#2a6655", "#86a65a"); g.lineWidth = .7; g.beginPath(); g.moveTo(a, y + 1.4); g.lineTo(a + b() * 2, y - 2 - b() * 4); g.stroke(); } });
    yield;
    // darker near edge and corners
    g.fillStyle = lin(g, 0, 160, 0, h, [[0, "rgba(4,24,26,0)"], [1, C("rgba(4,24,26,.7)", "rgba(24,62,52,.5)")]]); g.fillRect(-2, 158, w + 4, h);
    [[0, 60], [w, -60]].forEach((v) => { g.fillStyle = lin(g, v[0], 0, v[0] + v[1], 0, [[0, C("rgba(4,20,26,.5)", "rgba(40,84,78,.24)")], [1, "rgba(4,20,26,0)"]]); g.fillRect(Math.min(v[0], v[0] + v[1]), 0, 60, h); });
  };
  // a hanging birch bough, tied at 4,14, reaching right
  const bough = (g, k, n, day) => { const r = k.rng(300 + n * 17), c = day ? ["#5d8f58", "#86ad5e", "#b6c56c", "#e9dd90"] : ["#0f3a3a", "#1a5148", "#2f7460", "#6da383"];
    for (let i = 0; i < 17; i++) { const f = (i + .6) / 17, x = 4 + f * 50, y = 14 - Math.sin(f * 2.6) * 9 + f * 8, L = (12 + r() * 22) * (1 - Math.abs(f - .45) * .7); g.strokeStyle = day ? "#6f7d5c" : "#12393a"; g.lineWidth = .4; g.beginPath(); g.moveTo(x - 3, y); g.quadraticCurveTo(x + 2, y + 2, x + 3, y + L); g.stroke();
      for (let m = 0; m < 27; m++) { const v = r(), X = x + v * 3 + (r() - .5) * 7, Y = y - 2 + v * L; g.fillStyle = c[Math.min(3, Math.floor(r() * 2.6 + f * .8 + (r() < .12 ? 1 : 0)))]; g.globalAlpha = .8 + r() * .2; g.beginPath(); g.ellipse(X, Y, .75 + r() * .65, 1.3 + r() * .7, (r() - .5) * 1.6, 0, 7); g.fill(); } g.globalAlpha = 1; } };
  const deep = (y) => .5 + (y - 129) * .021;   // size by where the feet stand
  // dx from the opening, y, kind (0 coat, 1 dress, 2 long coat, 3 child, 4 sits down, 5 carries a child), arrives at p, from (1: through the opening), looks (-1, 1)
  const people = (k, s) => {
    const a = [[-5, 146, 1, -1, 0, 1], [6, 146.5, 0, .05, 1, -1], [-46, 154, 2, -1, 0, 1], [62, 155, 0, .09, 0, 1], [71, 156.5, 1, .13, 1, -1], [-35, 158, 4, .17, 0, -1], [-72, 165, 5, .2, 0, 1], [118, 160, 4, .23, 0, 1], [131, 161.5, 4, .24, 0, -1], [-59, 163, 1, .28, 1, -1], [101, 147, 1, .31, 0, 1], [109, 147.6, 0, .32, 0, -1], [44, 165, 2, .35, 1, 1], [55, 166, 3, .355, 1, -1], [184, 140.5, 0, .38, 0, -1], [190, 140, 1, .39, 0, -1], [-101, 146, 0, .42, 0, 1], [37, 145, 0, .45, 1, -1], [153, 152, 5, .47, 0, -1], [92, 166, 0, .5, 1, -1], [-76, 144.5, 2, .52, 1, 1], [178, 165, 1, .55, 0, -1], [213, 156, 4, .57, 0, -1], [-128, 157, 0, .59, 0, 1], [238, 147, 1, .61, 0, -1]], r = k.rng(5);
    // further out on a wide screen: small groups with grass between them
    const group = (x, d) => { const n = 1 + Math.floor(r() * 3.4), y = 141 + r() * 24, first = r() < .3 ? -1 : .05 + r() * .5, sit = y > 150 && r() < .4; for (let i = 0; i < n; i++) a.push([x + d * i * (8.5 + r() * 3) * deep(y), Math.min(166, y + (i % 2 ? 1.5 : 0) + r() * 2), sit ? 4 : i === 2 ? 3 : n < 3 && r() < .25 ? 5 : Math.floor(r() * 3), first < 0 ? -1 : first + i * .012, 0, i % 2 ? -d : d]); return x + d * (n * 9 + 13 + r() * 24); };
    if (s.wide) { for (let x = 262; x < s.w - s.gx - 8;) x = group(x, 1); for (let x = -150; x > 8 - s.gx;) x = group(x, -1); }
    // nobody stands inside a trunk or a lamp post
    a.forEach((q) => { s.trees.forEach((v) => { const d = s.gx + q[0] - v[0]; if (Math.abs(d) < 8 && q[1] < v[1] + 2) q[0] += (d < 0 ? -8 : 8) - d; }); s.lamps.forEach((v) => { const d = s.gx + q[0] - v; if (Math.abs(d) < 5 && q[1] < 151) q[0] += (d < 0 ? -6 : 6) - d; }); });
    return a.filter((q) => s.gx + q[0] > 6 && s.gx + q[0] < s.w - 6).map((q, i) => ({ x: s.gx + q[0], y: q[1], kind: q[2], at: q[3], look: q[5], door: q[4], from: q[4] ? [s.gx + (i % 3 - 1) * 5, 129] : [s.gx + q[0] + (q[0] > 0 ? 62 : -62), q[1] + 2], big: q[2] === 3 ? .64 : .95 + r() * .1, c: i % 6, hr: i * 3 % 4, arm: [1, .35, .8, 1, .12, .65, .9][i % 7], ph: r() * 6.28 })).sort((m, n) => m.y - n.y); };
  const COL = [["#1d4c56", "#3d7480"], ["#7a4a3e", "#c9715a"], ["#8a7a4e", "#e3b95f"], ["#37505a", "#6f8790"], ["#8f9c8c", "#f1e9d2"], ["#37604e", "#6f9a68"]], HAIR = [["#0a1c20", "#3a2e2a"], ["#2c2a22", "#7a5636"], ["#5b563c", "#d0a860"], ["#101f24", "#4c3a34"]];
  const KID = { kind: 0 };
  const setup = (g, W, H, u, k, paint) => {
    const q = Math.min(3, Math.max(1, g.getTransform().a)), key = [W, H, u, q].join(); if (S && S.key === key) return S;
    const s = layout(W, H, u); s.key = key; const Q = q * u;
    s.leafy = (d, n) => s.B[d][n] || (s.B[d][n] = make(66, 56, Q * 1.1, (o) => bough(o, k, n, d))); s.B = [[], []]; [0, 1, 2].forEach((n) => s.leafy(0, n));
    s.gl = make(40, 40, 2, (o) => { k.glow(o, 20, 20, 20, "#ffb648", .85, false); k.glow(o, 20, 20, 6, "#fff0c0", .8, false); });
    let o = g; if (paint) g.scale(u, u); else { const c = document.createElement("canvas"); c.width = c.height = 1; o = c.getContext("2d"); } for (const _ of world(o, k, s, 0));
    s.men = people(k, s); const r = k.rng(21); s.cand = [];
    s.segs.forEach((v) => { for (let x = v[0] + 3; x < v[1]; x += r() < .68 ? 3.4 + r() * 2.6 : 15 + r() * 16) if (x > 0 && x < s.w) s.cand.push([x, WB + 2 + r() * 4.5, .1 + Math.min(.45, Math.abs(x - s.gx) / 420) + r() * .1, r() * 6]); });
    s.leaf = Array.from({ length: Math.round(s.w / 13) }, () => [r(), 30 + r() * 130, 16 + r() * 22, r() * 6.28, .7 + r() * .8, r()]);
    s.bird = Array.from({ length: Math.round(5 + s.w / 70) }, (_, i) => [r(), 36 + r() * 48, 9 + r() * 7, r() * 6.28, .6 + r() * .6, i < 2 ? -1 : .1 + .55 * i / (5 + s.w / 70)]);
    s.blade = Array.from({ length: Math.round(s.w * .55) }, () => [r() * s.w, 6 + r() * 11, r() * 2 - .6, r()]); s.glint = []; const gaps = [[s.gx - 24, s.gx + 25], [s.gx + 164, s.gx + 256], [s.gx + 430, s.gx + 478], [s.gx - 240, s.gx - 206]]; gaps.forEach((v) => { for (let x = v[0]; x < v[1]; x += 2.4) if (x > 0 && x < s.w) s.glint.push([x, HY + 2 + r() * 18, r() * 6.28, 1.5 + r() * 3]); });
    s.dawn = later(k, s, 2); s.day = later(k, s, 1); return S = s; };
  // the two later skies: painted a little each frame, or at once when the song jumps to them
  const later = (k, s, day) => { const c = document.createElement("canvas"), q = +s.key.split(",")[3] * s.u; c.width = Math.max(1, Math.round(s.w * q)); c.height = Math.max(1, Math.round(s.h * q)); const g = c.getContext("2d"), it = world(g, k, Object.assign({}, s, { trees: s.trees.map((v) => v.slice()) }), day); g.scale(q, q); return { c, g, it, done: false }; };
  const step = (k, s, v, all) => { while (!v.done) { v.done = v.it.next().done; if (v.done && v === s.dawn) s.lamps.forEach((x) => { k.glow(v.g, x, 91, 34, "#ffc25e", .3); k.glow(v.g, x, 91, 10, "#ffe9ae", .6); }); if (!all) break; } return v.c; };
  const man = (g, m, x, y, z, d, wk, amp, up, sw, c, hr, skin, sit) => {
    g.save(); g.translate(x, y); g.scale(z * d, z); g.lineCap = "round"; const L = Math.sin(wk) * 3.4 * amp, k3 = m.kind, bob = -Math.abs(Math.cos(wk)) * .5 * amp;
    g.strokeStyle = hr; g.lineWidth = 1.9; g.lineJoin = "round"; const low = 7 * sit, leg = (o, f) => { g.moveTo(o - 1.5 * sit, -8.6 + low); g.lineTo((o + f) / 2 + sit * (3.6 - o * .4), -4.5 - sit * 1.3); g.lineTo(f + sit * (5.4 - o), -.4); }, F0 = -1.1 - L + sit * 5.6, F1 = 1.1 + L + sit * 4.4;
    g.beginPath(); leg(-.8, -1.1 - L); leg(.8, 1.1 + L); g.stroke(); g.lineWidth = 1.2; g.beginPath(); g.moveTo(F0, -.5); g.lineTo(F0 + 1.4, -.4); g.moveTo(F1, -.5); g.lineTo(F1 + 1.4, -.4); g.stroke();
    g.translate(-1.5 * sit, bob + low); g.rotate(sw * .035); g.fillStyle = c; g.beginPath(); g.moveTo(-2.5, -15.6); g.quadraticCurveTo(0, -17.2, 2.5, -15.6); if (k3 === 1 || k3 === 3) { g.lineTo(1.9, -11.4); g.lineTo(3.7 + sw * .5, -5.4); g.quadraticCurveTo(0, -4.6, -3.7 + sw * .5, -5.4); g.lineTo(-1.9, -11.4); } else { const b = k3 === 2 ? -4.2 : -8; g.lineTo(2.7, b); g.quadraticCurveTo(0, b + .7, -2.7, b); } g.fill();
    const hx = 4.4 + up * (sw * 1.6 - 1), hy = -11.4 - up * 11.4; g.strokeStyle = c; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-2.2, -14.8); g.quadraticCurveTo(-3.6, -11.5, -2.9 + L * .4, -8.6); g.moveTo(2, -14.8); g.quadraticCurveTo(3.6 + up, -12.2 - up * 3.6, hx, hy); g.stroke();
    g.fillStyle = skin; g.beginPath(); g.arc(hx, hy, .8, 0, 7); g.fill(); g.fillRect(-.7, -17.6, 1.4, 1.8); g.beginPath(); g.ellipse(0, -19, 1.75, 2.05, 0, 0, 7); g.fill();
    g.fillStyle = hr; g.beginPath(); g.ellipse(-.35, -19.6, 2, 1.95, 0, 0, 7); g.fill(); if (k3 === 1) { g.beginPath(); g.ellipse(-1.2, -17.7, 1.2, 2.5, .2, 0, 7); g.fill(); }
    g.fillStyle = "#fff3cf"; g.fillRect(hx - .5, hy - 2.6, 1, 2.2);
    g.restore(); return [x + (hx - 1.5 * sit - (hy - 3) * sw * .035) * z * d, y + (hy - 3.4 + bob + low) * z]; };
  SC["wind-of-change"] = {
    cd: "scorpions-scorpions-1998-compilation", song: /^wind of change/i,
    back(g, W, H, u, k) { S = null; const s = setup(g, W, H, u, k, true); s.lamps.forEach((x) => { k.glow(g, x, 91, 44, "#ffc25e", .5); k.glow(g, x, 91, 13, "#ffe9ae", .8); }); },
    move(g, W, H, u, k, t, p) {
      const s = setup(g, W, H, u, k), { w, h, gx } = s, e1 = k.ease((p - .44) / .2), e2 = k.ease((p - .68) / .23), e = e1 * .42 + e2 * .58, sin = Math.sin; g.scale(u, u);
      const gust = (x) => .55 + .3 * sin(t * .55 - x * .012) + .15 * sin(t * 1.27 - x * .031);
      if (!s.dawn.done) step(k, s, s.dawn); else if (!s.day.done) step(k, s, s.day); else if (s.B[1].length < 3) s.leafy(1, s.B[1].length);
      if (e1 > 0 && e2 < 1) { g.globalAlpha = e1; g.drawImage(step(k, s, s.dawn, true), 0, 0, w, h); } if (e2 > 0) { g.globalAlpha = e2; g.drawImage(step(k, s, s.day, true), 0, 0, w, h); } g.globalAlpha = 1;
      k.glow(g, gx, 96, 125, "#ff8a5c", .1 + .2 * e1 * (1 - e2));
      // light on the water
      g.fillStyle = k.mix("#a8dccb", "#fffbe2", e); s.glint.forEach((q) => { const a = sin(t * 1.3 + q[2]); if (a > 0) { g.globalAlpha = a * .5; g.fillRect(q[0] - q[3] / 2, q[1], q[3], .6); } }); g.globalAlpha = 1;
      const light = (x, y, z, a) => { if (a > .01) { g.globalAlpha = Math.min(1, a); g.drawImage(s.gl, x - 20 * z, y - 20 * z, 40 * z, 40 * z); } };
      // candles set down along the foot of the wall
      const dim = 1 - e * .72, flame = (q) => .82 + .1 * sin(t * 5.1 + q) + .08 * sin(t * 7.9 + q * 2); g.fillStyle = "#fff0cc"; s.cand.forEach((q) => { const a = k.ease((p - q[2]) / .012); if (a <= 0) return; g.globalAlpha = a; g.fillRect(q[0] - .6, q[1] - 2.2, 1.2, 2.2); });
      g.globalCompositeOperation = "lighter"; s.cand.forEach((q) => light(q[0], q[1] - 3, .52, k.ease((p - q[2]) / .012) * flame(q[3]) * dim)); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
      // ribbons tied to the bent iron
      s.tops.forEach((q, i) => { const a = i % 7 === 1 ? 1 : k.ease((p - .08 - (i * 5 % 9) * .055) / .03); if (a <= 0) return; const L = (15 + i % 3 * 5) * a, G = gust(q[0]); g.strokeStyle = k.mix(["#d9a04a", "#c9604e", "#cfdccb"][i % 3], ["#ffcf6c", "#ec7f63", "#fffaf0"][i % 3], e); g.lineWidth = 1.3; g.beginPath(); g.moveTo(q[0], q[1]); for (let n = 1; n <= 9; n++) { const f = n / 9; g.lineTo(q[0] + f * L * (.65 + G * .4), q[1] + f * L * (.55 - G * .6) + sin(f * 6.5 - t * 5 + i) * 2.4 * f); } g.stroke(); });
      // people
      const cs = COL.map((c) => k.mix(c[0], c[1], e)), hs = HAIR.map((c) => k.mix(c[0], c[1], e)), skin = k.mix("#c08a62", "#d9a07a", e), up = k.ease((p - .4) / .12) * (1 - .55 * k.ease((p - .9) / .08)), L = [];
      const sh = k.mix("#031a1c", "#2a5648", e, .42);
      s.men.forEach((m) => { const f = m.at < 0 ? 1 : k.cl((p - m.at) / .026, 0, 1); if (f <= 0) return; const x0 = m.from[0], y0 = m.from[1], q = f * (1.5 - .5 * f * f), x = x0 + (m.x - x0) * (m.door ? Math.pow(q, 1.7) : q), y = y0 + (m.y - y0) * q, amp = k.cl((1 - f) * 7, 0, 1), z = m.big * deep(y), al = Math.min(1, f * 6), sit = m.kind === 4 ? (m.at < 0 ? 1 : k.ease((p - m.at - .024) / .007)) : 0;
        const go = m.x > x0 ? 1 : -1, turn = k.ease((f - .9) / .1), d = go === m.look ? go : go * Math.cos(Math.PI * turn), sw = sin(t * Math.PI * 2 * 37.5 / 60 + m.x * .012 + m.ph * .12) * (.35 + .65 * up) * (1 - amp) * (1 - sit * .5);
        g.globalAlpha = al; g.fillStyle = sh; g.beginPath(); g.ellipse(x + (x - gx) * .03 * e + sit * 2 * d * z, y + .3 + e * 1.6, (4.4 + sit * 2.4) * z, (1.1 + 1.9 * e) * z, 0, 0, 7); g.fill();
        const walk = q * Math.hypot(m.x - x0, m.y - y0) * .42 / m.big, kid = m.kind === 5, c = man(g, m, x, y, z, d, walk, amp, kid ? 0 : up * (1 - amp) * (1 - sit * .6) * m.arm, sw, cs[m.c], hs[m.hr], skin, sit); L.push(c[0], c[1], z, al * flame(m.ph));
        if (kid) { const v = man(g, KID, x + sw * .5 * z, y - 14.6 * z, z * .62, d, 0, 0, up * (1 - amp), sw, cs[(m.c + 2) % 6], hs[(m.hr + 1) % 4], skin, 1); L.push(v[0], v[1], z * .8, al * flame(m.ph + 2)); } });
      g.globalCompositeOperation = "lighter"; for (let i = 0; i < L.length; i += 4) { light(L[i], L[i + 1], .62 * L[i + 2], L[i + 3] * (dim + .1)); g.globalAlpha = 1; } g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
      // boughs in the wind
      s.trees.forEach((q, i) => { for (let n = 0; n < 6; n++) { const f = .6 + n * .072, sd = n % 2 ? 1 : -1, x = q[3](f), y = q[1] * (1 - f), G = gust(x), a = (G - .5) * .1 + sin(t * 1.5 + n * 1.7 + i) * .022; g.save(); g.translate(x, y); g.scale(sd * q[2], q[2]); g.transform(1, 0, sd * (a * 1.6 + .05), 1, 0, 0); g.rotate(sd * a - .08 * (n % 3)); const v = (n + i) % 3; g.drawImage(s.leafy(0, v), -4, -14, 66, 56); if (e > 0) { g.globalAlpha = e; g.drawImage(s.leafy(1, v), -4, -14, 66, 56); } g.restore(); } });
      // paper birds
      const pw = k.mix("#cfe3d6", "#fffdf4", e), pd = k.mix("#6f9c96", "#e6c79a", e); s.bird.forEach((b) => { const a = b[5] < 0 ? 1 : k.ease((p - b[5]) / .03); if (a <= 0) return; const sp = w + 40, x = ((b[0] * sp + t * b[2]) % sp + sp) % sp - 20, y = b[1] + sin(t * .5 + b[3]) * 7 + sin(x * .03 + b[3]) * 4, F = sin(t * 4.2 + b[3]) * (.6 + .4 * sin(t * .6 + b[3])); g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(-.08 + sin(t * .5 + b[3] + 1.4) * .12); g.scale(b[4], b[4]); g.fillStyle = pd; poly(g, [-1.6, 0, 1.8, -.4, -1, -7 * F - 1.4]); g.fillStyle = pw; poly(g, [-7, -2.6, -1.8, -.6, 2.4, -.4, 6, -3.6, 7.8, -2.8, 6, -2.4, 3, 1.4, -1.8, 1.4]); poly(g, [-2.2, .2, 2.4, .2, -2.8, -8.4 * F - .6]); g.restore(); });
      // leaves
      const lc = [k.mix("#5fae8c", "#8fae52", e), k.mix("#e0b45c", "#ffcf68", e)]; for (let c = 0; c < 2; c++) { g.fillStyle = lc[c]; g.beginPath(); s.leaf.forEach((q, i) => { if (i % 2 !== c) return; const sp = w + 24, x = ((q[0] * sp + t * q[2] + sin(t * .55 + q[3]) * 9) % sp + sp) % sp - 12, y = q[1] + sin(t * .8 + q[3]) * 8 + sin(t * .31 + q[3] * 2) * 10, a = t * 1.7 + q[3], b = q[4] * (.35 + .65 * Math.abs(sin(t * 2.1 + q[3]))), cx = Math.cos(a) * 1.9 * q[4], cy = sin(a) * 1.9 * q[4], nx = -sin(a) * b, ny = Math.cos(a) * b; g.moveTo(x - cx, y - cy); g.quadraticCurveTo(x + nx * 1.6, y + ny * 1.6, x + cx, y + cy); g.quadraticCurveTo(x - nx * 1.6, y - ny * 1.6, x - cx, y - cy); }); g.fill(); }
      // near grass, bending
      for (let c = 0; c < 2; c++) { g.strokeStyle = k.mix(["#051b1d", "#0f3b38"][c], ["#23513f", "#5b8a50"][c], e); g.lineWidth = 1.1; g.beginPath(); s.blade.forEach((q, i) => { if (i % 2 !== c) return; const b = q[2] + (gust(q[0]) * 5 - 1) * q[1] / 12 + sin(t * 2.3 + q[3] * 6) * .5; g.moveTo(q[0], h); g.quadraticCurveTo(q[0], h - q[1] * .6, q[0] + b, h - q[1]); }); g.stroke(); }
    }
  };
}
