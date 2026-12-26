// Original drawing; no cover art, logos, characters or lyrics.
{
  // lengths are in units of u: the scene scales the canvas first. Key light: flood mast, upper left. Warm light: cabin, terminal.
  const cache = new Map();
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(c.width / w, c.height / h); f(g); return c; };
  const seg = (k, p, a, b) => k.ease((p - a) / (b - a));
  const lin = (g, x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach((s) => q.addColorStop(s[0], s[1])); return q; };
  const poly = (g, a) => { g.beginPath(); for (let i = 0; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); };
  const blob = (g, k, x, y, rx, ry, c, a) => { g.save(); g.translate(x, y); g.scale(1, ry / rx); k.glow(g, 0, 0, rx, c, a, false); g.restore(); };
  const plan = (W, H, u) => { const w = W / u, h = H / u, wide = w > 500, cx = wide ? w * .36 : w * .405, gy = h - 35, hy = gy - 44, car = wide ? cx + 215 : Math.min(cx + 173, w - 58); return { w, h, wide, cx, gy, hy, car, mast: wide ? 34 : 17, tower: wide ? cx + 158 : cx + 143, roof: wide ? 150 : 70, moon: wide ? w * .2 : w * .3, my: 56, run: hy + 13 }; };
  // ---- the airliner: nose left, wheels on y 0, 230 long. m: 0 floodlit, 1 night flight, 2 parked and asleep
  const body = (g) => { g.beginPath(); g.moveTo(-115, -31); g.bezierCurveTo(-114, -36, -106, -38.5, -101, -40); g.bezierCurveTo(-97, -44, -91, -45, -84, -45); g.lineTo(62, -45); g.bezierCurveTo(84, -45, 104, -42, 116, -38.5); g.bezierCurveTo(118, -37.5, 117, -36, 114, -35.6); g.bezierCurveTo(98, -31, 84, -22.5, 60, -22); g.lineTo(-88, -22); g.bezierCurveTo(-103, -22, -114, -25.5, -115, -31); g.closePath(); };
  const wheels = (g) => { g.fillStyle = "#22343a"; g.fillRect(-91, -23, 1.8, 20); g.fillRect(-4, -20, 2.4, 16); g.fillRect(-9, -12, 6, 1); g.fillStyle = "#0b1417"; g.fillRect(-94, -23.5, 7, 3); [[-90, 3.1], [-6.5, 4.7], [1, 4.7]].forEach((v) => { g.fillStyle = "#04090b"; g.beginPath(); g.arc(v[0], 1 - v[1], v[1], 0, 7); g.fill(); g.fillStyle = "#7f8c87"; g.beginPath(); g.arc(v[0], 1 - v[1], v[1] * .36, 0, 7); g.fill(); g.strokeStyle = "rgba(200,215,205,.4)"; g.lineWidth = .5; g.beginPath(); g.arc(v[0], 1 - v[1], v[1] - .4, 3.4, 4.9); g.stroke(); }); };
  const ENG = [[-31, -23.5, .92], [-17, -17.5, 1.06]];
  const plane = (g, k, m) => {
    const T = [["#f1ead4", "#c3c8ba", "#5f7a7a", "#1c343a", "#3b4a46"], ["#8ea6a6", "#5f7c80", "#33525a", "#152c34", "#6b5d3e"], ["#66807f", "#476164", "#263f45", "#10232a", "#1c3035"]][m], gold = ["#c79a4c", "#a98548", "#5c5439"][m];
    // fin
    g.fillStyle = lin(g, 78, -60, 114, -52, [[0, T[0]], [.45, T[1]], [1, T[2]]]); g.beginPath(); g.moveTo(66, -44.6); g.bezierCurveTo(80, -46, 88, -52, 94, -66); g.bezierCurveTo(96, -72, 99, -74, 104, -74); g.bezierCurveTo(110, -74, 111, -70, 111, -64); g.lineTo(113.5, -38.5); g.closePath(); g.fill();
    g.save(); g.clip(); g.fillStyle = gold; poly(g, [84, -62, 114, -62, 114, -57, 80, -57]); g.globalAlpha = .6; poly(g, [84, -55.5, 114, -55.5, 114, -54.3, 80, -54.3]); g.globalAlpha = 1; g.restore();
    g.strokeStyle = "rgba(8,24,30,.5)"; g.lineWidth = .5; g.beginPath(); g.moveTo(103, -73.5); g.lineTo(105, -41); g.stroke();
    // hull, lit from above, a little ground light under it
    g.fillStyle = lin(g, 0, -45.4, 0, -21.6, [[0, T[0]], [.3, T[1]], [.52, T[2]], [.84, T[3]], [1, T[4]]]); body(g); g.fill();
    g.save(); body(g); g.clip();
    g.fillStyle = lin(g, -116, 0, 118, 0, [[0, "rgba(255,240,205,.16)"], [.3, "rgba(255,240,205,0)"], [.62, "rgba(4,16,22,0)"], [1, "rgba(4,16,22,.5)"]]); g.fillRect(-118, -48, 240, 30);
    g.fillStyle = gold; g.fillRect(-118, -33.6, 240, 1.9); g.globalAlpha = .55; g.fillRect(-118, -30.8, 240, .6); g.globalAlpha = 1;
    g.fillStyle = "rgba(6,20,26,.28)"; for (let x = -94; x < 104; x += 16.5) g.fillRect(x, -46, .35, 26); g.fillRect(-118, -27.4, 240, .3);
    g.fillStyle = "rgba(255,250,230,.35)"; if (!m) g.fillRect(-90, -43.6, 160, .7); g.restore();
    // cockpit
    g.fillStyle = m === 2 ? "#0d2027" : "#ffdc94"; poly(g, [-104.5, -38.4, -99.6, -42.2, -98.8, -38.2]); poly(g, [-98.2, -42.6, -94.2, -43.2, -94.2, -38.2, -97.8, -38.2]); poly(g, [-93.4, -43, -90, -42.6, -90, -38.4, -93.4, -38.2]);
    // cabin windows
    for (let i = 0; i < 15; i++) { const x = -79 + i * 9.2; g.fillStyle = "rgba(5,18,24,.55)"; g.beginPath(); g.roundRect(x - .6, -40.6, 5, 5.6, 1.7); g.fill(); g.fillStyle = m === 2 ? "#17313a" : i % 5 === 3 ? "#e9b765" : "#ffd98c"; g.beginPath(); g.roundRect(x, -40, 3.8, 4.4, 1.3); g.fill(); if (m < 2) { g.fillStyle = "rgba(120,74,28,.55)"; g.fillRect(x, -40, 3.8, 1.1 + (i * 7 % 3) * .5); } }
    // tailplane, near side
    g.fillStyle = lin(g, 0, -41, 0, -33, [[0, T[0]], [1, T[2]]]); poly(g, [90, -40.6, 111, -39, 116, -34.4, 107, -33.6]); g.fillStyle = "rgba(3,14,18,.5)"; poly(g, [107, -33.6, 116, -34.4, 116, -33.7, 107, -32.8]);
    // near wing with its two engines
    const nac = (e) => { g.save(); g.translate(e[0], e[1]); g.scale(e[2], e[2]); g.fillStyle = lin(g, 0, -5.4, 0, 5.4, [[0, T[0]], [.35, T[1]], [.62, T[2]], [1, T[3]]]); g.beginPath(); g.moveTo(-9, -4.6); g.quadraticCurveTo(-4, -5.8, 6, -5.4); g.quadraticCurveTo(24, -4, 36, -.5); g.quadraticCurveTo(22, 5, 6, 5.2); g.quadraticCurveTo(-5, 5.8, -9, 4.4); g.quadraticCurveTo(-10.6, 0, -9, -4.6); g.fill(); g.fillStyle = "#0a171b"; g.beginPath(); g.ellipse(-9, 0, 1.2, 4.3, 0, 0, 7); g.fill(); g.fillStyle = "rgba(5,18,23,.55)"; g.fillRect(2, -5.4, .7, 10.7); g.fillRect(4, 3, 9, 1); g.fillStyle = gold; g.fillRect(-4.4, -5.4, 1.1, 10.8); g.fillStyle = T[1]; g.beginPath(); g.ellipse(-11, 0, 2.6, 1.7, 0, 0, 7); g.fill(); g.restore(); };
    nac(ENG[0]); g.fillStyle = "rgba(3,13,17,.45)"; poly(g, [-26, -23, 28, -23.4, 40, -12.6, 6, -12.4]);
    g.fillStyle = lin(g, -20, -26, 20, -12, [[0, T[1]], [.5, T[0]], [1, T[2]]]); poly(g, [-24, -26, 30, -25.6, 42, -14.4, 38, -13, 12, -13]); g.fillStyle = T[3]; poly(g, [-24, -26, 12, -13, 38, -13, 38, -12.2, 11, -11.8, -25, -25]); g.strokeStyle = "rgba(6,20,26,.4)"; g.lineWidth = .4; g.beginPath(); g.moveTo(22, -25.6); g.lineTo(33, -13.2); g.moveTo(3, -25.8); g.lineTo(24, -13.1); g.stroke();
    nac(ENG[1]);
    if (m < 2) { g.fillStyle = "#ff5a4a"; g.beginPath(); g.arc(40.5, -14, .9, 0, 7); g.fill(); }
  };
  const doorway = (g) => { g.fillStyle = "#10242a"; g.beginPath(); g.roundRect(60.6, -41.6, 9.6, 17.2, 2); g.fill(); g.fillStyle = lin(g, 0, -41, 0, -25, [[0, "#ffe7ae"], [1, "#f0b45c"]]); g.beginPath(); g.roundRect(61.4, -40.9, 8, 16, 1.6); g.fill(); g.fillStyle = "rgba(150,88,34,.6)"; g.fillRect(66.8, -40, 2.4, 15); };
  // ---- the black limousine, facing left, wheels on 0
  const limo = (g) => {
    g.fillStyle = "#050c0f"; g.beginPath(); g.moveTo(-20, -2.6); g.lineTo(-20.4, -6); g.quadraticCurveTo(-19, -7.6, -8.6, -8); g.quadraticCurveTo(-5.4, -11.8, -2.6, -12); g.lineTo(9, -12); g.quadraticCurveTo(12, -11.6, 14, -8.2); g.quadraticCurveTo(20, -7.8, 21, -6.6); g.lineTo(20.8, -2.6); g.closePath(); g.fill();
    g.fillStyle = "#4b5c55"; poly(g, [-6.8, -8, -3, -11.2, 1.6, -11.2, 1.6, -8]); poly(g, [2.6, -8, 2.6, -11.2, 8.6, -11.2, 11.8, -8]); g.fillStyle = "rgba(255,214,140,.55)"; poly(g, [4, -8, 7, -11.2, 8.6, -11.2, 11.8, -8]);
    g.strokeStyle = "#9fb0a6"; g.lineWidth = .5; g.beginPath(); g.moveTo(-20, -6.6); g.quadraticCurveTo(-18, -7.8, -8.6, -8.2); g.quadraticCurveTo(-5.4, -12, -2.6, -12.2); g.lineTo(8, -12.2); g.stroke(); g.strokeStyle = "#c9a45e"; g.lineWidth = .45; g.beginPath(); g.moveTo(-20, -4.9); g.lineTo(20.6, -5.1); g.stroke(); g.fillStyle = "#a9b6ad"; g.fillRect(-21.2, -3.3, 4, .9); g.fillRect(17.6, -3.3, 4, .9);
    [-12.6, 13].forEach((x) => { g.fillStyle = "#020607"; g.beginPath(); g.arc(x, -2.4, 3, 0, 7); g.fill(); g.fillStyle = "#93a29b"; g.beginPath(); g.arc(x, -2.4, 1.2, 0, 7); g.fill(); }); g.fillStyle = "#fff1c4"; g.beginPath(); g.ellipse(-20, -5.3, .8, 1.2, 0, 0, 7); g.fill(); g.fillStyle = "#e0503c"; g.fillRect(20.2, -6.2, .9, 1.6);
  };
  // ---- luggage tug with two loaded trolleys, facing left, wheels on 0
  const tug = (g) => {
    const wh = (x, r) => { g.fillStyle = "#04090b"; g.beginPath(); g.arc(x, -r, r, 0, 7); g.fill(); g.fillStyle = "#7f8c87"; g.beginPath(); g.arc(x, -r, r * .4, 0, 7); g.fill(); };
    g.strokeStyle = "#0a171b"; g.lineWidth = .7; g.beginPath(); g.moveTo(-13, -2.4); g.lineTo(22, -2.4); g.stroke();
    g.fillStyle = lin(g, 0, -7, 0, -1.6, [[0, "#dcb060"], [.4, "#a97b36"], [1, "#4d3a1f"]]); g.beginPath(); g.moveTo(-24, -1.7); g.lineTo(-24, -5.4); g.quadraticCurveTo(-23.6, -6.6, -22, -6.7); g.lineTo(-17, -6.9); g.lineTo(-16.6, -4.6); g.lineTo(-12.6, -4.6); g.lineTo(-12.4, -1.7); g.closePath(); g.fill();
    g.fillStyle = "#0a171b"; g.beginPath(); g.moveTo(-15.8, -4.4); g.lineTo(-15.4, -8.4); g.quadraticCurveTo(-14.6, -9.4, -13.6, -8.4); g.lineTo(-12.8, -4.4); g.fill(); g.beginPath(); g.arc(-14.6, -10.3, 1.1, 0, 7); g.fill(); g.strokeStyle = "#0a171b"; g.lineWidth = .8; g.beginPath(); g.moveTo(-14.8, -8); g.lineTo(-17.4, -7); g.stroke();
    g.strokeStyle = "#9fb0a6"; g.lineWidth = .45; g.beginPath(); g.moveTo(-17.6, -6.8); g.lineTo(-17, -12.4); g.lineTo(-11.8, -12.4); g.lineTo(-12.6, -4.6); g.stroke(); wh(-21, 1.9); wh(-14.6, 1.9);
    [[-8, 0], [9, 1]].forEach((v) => { const x = v[0]; [[0, 3.4, 4.4, "#6b3f22"], [4.6, 3, 5.6, "#2f7a78"], [8.2, 4, 3.6, "#8f6a3a"], [1, 5, 2.8, "#3f5a5c"]].forEach((b, i) => { const X = x + (v[1] ? 12.4 - b[0] - b[1] : b[0]), Y = -3.4 - b[2] - (i === 3 ? 4.4 : 0); if (i === 3 && v[1]) return; g.fillStyle = b[3]; g.fillRect(X, Y, b[1], b[2]); g.fillStyle = "rgba(255,226,160,.5)"; g.fillRect(X, Y, b[1], .45); g.fillStyle = "rgba(4,14,18,.4)"; g.fillRect(X + b[1] - .7, Y, .7, b[2]); }); g.fillStyle = "#b9a878"; g.fillRect(x - .6, -3.5, 14, .7); g.fillStyle = "#1c3036"; g.fillRect(x - .6, -2.8, 14, .8); wh(x + 2, 1.5); wh(x + 11, 1.5); });
  };
  const flip = (g, x, y, a, f) => { g.save(); g.translate(x, y); g.scale(1, -.9); g.globalAlpha = a; f(g); g.restore(); };
  // ---- everything that stands still. o: 0 rain clouds, 1 the sky has opened
  const world = (g, k, s, o) => {
    const { w, h, wide, cx, gy, hy, car } = s; let r = k.rng(11);
    k.sky(g, w, h, (o ? [[0, "#081c2a"], [.22, "#0e3442"], [(hy - 26) / h, "#256069"], [(hy - 9) / h, "#7d9581"], [hy / h, "#d9bd83"], [1, "#d9bd83"]] : [[0, "#060d12"], [.25, "#0b1c23"], [(hy - 26) / h, "#1c3438"], [(hy - 8) / h, "#5c5b42"], [hy / h, "#a58850"], [1, "#a58850"]]));
    if (o) {
      for (let i = 0; i < w * .42; i++) { const y = r() * (hy - 22); g.globalAlpha = (.25 + r() * .6) * (1 - y / hy * .7); g.fillStyle = r() < .3 ? "#ffe6b4" : "#dff2ee"; const z = .35 + r() * r() * .75; g.beginPath(); g.arc(r() * w, y, z, 0, 7); g.fill(); } g.globalAlpha = 1;
      k.glow(g, s.moon, s.my, 78, "#a9d6cf", .34); g.fillStyle = "#f6efd6"; g.beginPath(); g.arc(s.moon, s.my, 9.5, 0, 7); g.fill(); g.fillStyle = "rgba(170,182,166,.24)"; [[-3, -2.4, 3.2], [-.4, -3.4, 2.4], [2.6, 1.6, 2.4], [-3.4, 2, 1.8], [4, -3, 1.5]].forEach((v) => { g.beginPath(); g.arc(s.moon + v[0], s.my + v[1], v[2], 0, 7); g.fill(); });
    }
    // clouds: soft long banks, bellies warmed by the city, upper edges silver once the moon is out
    r = k.rng(27); const rows = o ? [[34, 6, .5], [72, 5, .62], [86, 3.4, .7]] : [[22, 13, .8], [42, 12, .8], [60, 10, .8], [76, 7, .75], [88, 4, .7]];
    rows.forEach((v, j) => { const n = Math.ceil(w / (o ? 62 : 34)); for (let i = 0; i <= n; i++) { const x = (i + r() * .9 - .2) * w / n, y = v[0] * hy / 103 + (r() - .5) * 9, L = 30 + r() * 38, q = v[1] * (.7 + r() * .6), f = y / hy; if (o && Math.abs(x - s.moon) < 44 && y < 74) continue;
      blob(g, k, x, y + q * .45, L, q, k.mix(o ? "#54807f" : "#26444a", o ? "#e0b87c" : "#a98a50", Math.pow(f, 2.4)).replace(/rgba\((\d+),(\d+),(\d+).*/, (_, a, b, c) => "#" + [a, b, c].map((z) => (+z).toString(16).padStart(2, "0")).join("")), v[2] * .75); blob(g, k, x - 3, y - q * .3, L * .86, q * .8, o ? "#123640" : ["#081218", "#0a171d", "#0e1f26", "#15292e", "#22332f"][j], v[2]); if (o) blob(g, k, x - 5, y - q * .75, L * .6, q * .3, "#b9d6cb", .3); } });
    k.glow(g, w * (wide ? .56 : .66), hy, wide ? 210 : 130, "#e9b45e", o ? .3 : .34); if (wide) k.glow(g, w * .1, hy, 130, "#e9b45e", .2);
    // hills, then the glittering city along the bay
    [[15, "#2b4a4c", "#31686b", 1.3], [9, "#17302f", "#1d474c", 4]].forEach((v, j) => { g.fillStyle = v[1 + o]; g.beginPath(); g.moveTo(-2, hy + 2); for (let x = -2; x <= w + 4; x += 4) g.lineTo(x, hy - v[0] * (.55 + .3 * Math.sin(x * .013 + v[3]) + .18 * Math.sin(x * .037 + v[3] * 2)) - Math.sin(x * .3) * .3); g.lineTo(w + 4, hy + 2); g.fill();
      r = k.rng(40 + j); for (let i = 0; i < w * (j ? 1.5 : .8); i++) { const x = r() * w, top = v[0] * (.5 + .3 * Math.sin(x * .013 + v[3]) + .18 * Math.sin(x * .037 + v[3] * 2)), c = .5 + .5 * Math.sin(x * .021 + 2 + j); if (r() > .25 + c * .75) continue; const y = hy - Math.pow(r(), 1.5) * top * .92; g.globalAlpha = .35 + r() * .6; g.fillStyle = r() < .72 ? "#ffd68a" : r() < .6 ? "#fff4d6" : "#8fe0d2"; const z = .45 + r() * .6; g.fillRect(x, y, z, z); } g.globalAlpha = 1; });
    r = k.rng(66); for (let x = 0; x < w; x += 3 + r() * 5) { const d = .5 + .5 * Math.sin(x * .021 + 3); if (r() > d) continue; const bw = 2.5 + r() * 4, bh = 3 + r() * r() * 12 * d; g.fillStyle = o ? "#153a40" : "#10262a"; g.fillRect(x, hy - bh, bw, bh + 1); g.fillStyle = "#ffcf7e"; for (let a = .7; a < bw - .5; a += 1.2) for (let b = 1; b < bh - .6; b += 1.4) if (r() < .42) { g.globalAlpha = .4 + r() * .55; g.fillRect(x + a, hy - bh + b, .6, .7); } g.globalAlpha = 1; }
    // wet concrete
    g.fillStyle = lin(g, 0, hy, 0, h, o ? [[0, "#5d7462"], [.1, "#33585a"], [.4, "#1a4048"], [1, "#081c24"]] : [[0, "#4d4c37"], [.1, "#283b39"], [.4, "#13282d"], [1, "#060f13"]]); g.fillRect(0, hy, w, h - hy);
    g.fillStyle = o ? "#24474a" : "#1a2c2b"; g.fillRect(0, hy + 1.5, w, 3.5); g.fillStyle = "rgba(10,28,30,.55)"; g.fillRect(0, s.run - 2.6, w, 5.4);                       // grass, then the far runway
    const vx = cx + 40; g.save(); g.beginPath(); g.rect(0, hy + 17, w, h); g.clip(); g.lineWidth = .5; g.strokeStyle = o ? "rgba(3,18,24,.42)" : "rgba(1,8,11,.5)"; g.beginPath(); for (let i = -40; i <= 40; i++) { g.moveTo(vx + i * 9, hy); g.lineTo(vx + i * 74, h + 6); } for (let y = 17; y < h - hy; y *= 1.32) { g.moveTo(0, hy + y); g.lineTo(w, hy + y); } g.stroke(); g.restore();
    r = k.rng(5); for (let i = 0; i < w * 1.1; i++) { const v = Math.pow(r(), 1.3), y = hy + 7 + v * (h - hy - 7); g.globalAlpha = .05 + r() * .13; g.fillStyle = r() < .5 ? (o ? "#a9cdc0" : "#9b9468") : "#02090c"; g.fillRect(r() * w, y, 5 + v * 26 * r(), .3 + v * .6); } g.globalAlpha = 1;
    // standing water holds the sky
    r = k.rng(o ? 19 : 19); const pn = wide ? 13 : 7; for (let i = 0; i < pn; i++) { const v = .42 + r() * .5, x = (i + .2 + r() * .6) * w / pn, y = hy + v * (h - hy), L = (20 + r() * 26) * (.5 + v * .7); g.fillStyle = lin(g, 0, y - 3, 0, y + 3, o ? [[0, "rgba(150,190,172,.26)"], [1, "rgba(44,104,112,.3)"]] : [[0, "rgba(178,150,92,.3)"], [1, "rgba(52,86,88,.34)"]]); g.beginPath(); g.ellipse(x, y, L, 1.5 + v * 1.5, 0, 0, 7); g.ellipse(x + L * .5, y + 1.6, L * .6, 1 + v, 0, 0, 7); g.fill(); }
    if (o) for (let i = 0; i < 30; i++) { const v = i / 30, y = hy + 8 + v * (h - hy - 10); g.fillStyle = "#f3ecd0"; g.globalAlpha = .34 * (1 - v * .6); const L = 3 + v * 9 + r() * 7; g.fillRect(s.moon - L / 2 + (r() - .5) * 5, y, L, .5 + v * .5); } g.globalAlpha = 1;
    // painted taxi line, sweeping to the runway
    g.strokeStyle = "rgba(214,164,72,.5)"; g.lineWidth = 1.3; g.beginPath(); g.moveTo(w + 4, gy + 12); g.lineTo(cx - 60, gy + 12); g.bezierCurveTo(cx - 150, gy + 12, cx - 190, gy - 4, -10, gy - 12); g.stroke();
    // runway edge lights with streaks below
    for (let x = 6; x < w; x += 15) { [[s.run - 3, .55, "#ffe1a0"], [s.run + 3.4, .8, "#fff0c4"]].forEach((v) => { g.fillStyle = v[2]; g.globalAlpha = .95; g.beginPath(); g.arc(x, v[0], v[1], 0, 7); g.fill(); g.globalAlpha = .22; g.fillRect(x - .4, v[0] + 1, .8, 4.5); }); } g.globalAlpha = 1;
    // hangar (wide only)
    if (w > 700) { const x = 66, y = hy + 22; const hang = () => { g.fillStyle = o ? "#17393f" : "#0f2328"; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -22); g.quadraticCurveTo(52, -46, 104, -22); g.lineTo(104, 0); g.fill(); g.strokeStyle = o ? "#7fa9a2" : "#4c6460"; g.lineWidth = .8; g.beginPath(); g.moveTo(0, -22); g.quadraticCurveTo(52, -46, 104, -22); g.stroke(); g.fillStyle = lin(g, 0, -22, 0, 0, [[0, "#8a6630"], [.5, "#e2ac58"], [1, "#b98540"]]); g.fillRect(16, -21, 72, 21); g.fillStyle = "#58401f"; for (let i = 0; i < 5; i++) g.fillRect(16 + i * 18 - .4, -21, .9, 21); g.fillRect(16, -15.6, 72, .7); g.fillStyle = "#123036"; g.fillRect(9, -21.6, 15, 21.6); g.fillRect(80, -21.6, 15, 21.6);
        g.fillStyle = "#20393b"; g.beginPath(); g.ellipse(54, -7.4, 12, 3.2, 0, 0, 7); g.fill(); g.fillRect(31, -10.4, 46, 1.2); g.fillRect(52.8, -15, 2.4, 7); [42, 66].forEach((e) => { g.beginPath(); g.arc(e, -8.6, 2, 0, 7); g.fill(); g.fillRect(e - .3, -7, .7, 6); }); g.fillRect(53.6, -5, .8, 5); };
      g.save(); g.translate(x, y); g.save(); g.scale(1, -.7); g.globalAlpha = .3; hang(); g.restore(); hang(); g.restore(); blob(g, k, x + 52, y + 5, 60, 8, "#f0b45c", .3); }
    // control tower
    { const x = s.tower, y = hy + 9; const tw = () => { g.fillStyle = lin(g, -4, 0, 4, 0, [[0, o ? "#86a39a" : "#5c706a"], [.35, o ? "#35595c" : "#28403f"], [1, "#0c2025"]]); poly(g, [-3.4, 0, -2.4, -38, 2.4, -38, 3.4, 0]); g.fillStyle = "#0e2328"; g.fillRect(-15, -7, 30, 7); g.fillStyle = "#ffcf80"; for (let i = 0; i < 8; i++) g.fillRect(-13 + i * 3.4, -5.2, 2.1, 2.2); g.fillStyle = "#122b30"; poly(g, [-3, -36, -8, -41, 8, -41, 3, -36]); g.fillStyle = lin(g, 0, -48, 0, -41, [[0, "#6fc9bd"], [1, "#ffe0a0"]]); poly(g, [-8, -41, -9.6, -48, 9.6, -48, 8, -41]); g.fillStyle = "#10272c"; for (let i = -2; i <= 2; i++) g.fillRect(i * 3.7 - .3, -48, .6, 7); g.fillRect(-10.6, -49.8, 21.2, 2); g.fillRect(-.4, -58, .8, 9); g.fillRect(4, -54, .5, 5); g.fillStyle = "#a8c4ba"; g.fillRect(-10.6, -50, 14, .5); };
      g.save(); g.translate(x, y); g.save(); g.scale(1, -.5); g.globalAlpha = .25; tw(); g.restore(); tw(); g.restore(); k.glow(g, x, y - 44, 20, "#9fe0cf", .3); }
    // sleeping second airliner (wide only)
    if (w > 780) { g.save(); g.translate(cx + 326, hy + 25); g.scale(.56, .56); blob(g, k, 0, 2, 110, 7, "#01080b", .85); flip(g, 0, 2, .22, () => { plane(g, k, 2); wheels(g); }); plane(g, k, 2); wheels(g); g.fillStyle = "#132a30"; ENG.forEach((e) => g.fillRect(e[0] - 12, e[1] - 13, 1.2, 26)); g.restore(); }
    // flood mast: the key light
    { const x = s.mast, y = gy - 20, top = 40; g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = lin(g, 0, top, 0, y + 14, [[0, "rgba(255,226,160,.2)"], [1, "rgba(255,226,160,0)"]]); poly(g, [x - 3, top, x + 5, top, x + 104, y + 16, x - 34, y + 16]); g.restore(); blob(g, k, x + 30, y + 14, 110, 15, "#f0cf8c", .34);
      g.fillStyle = "#071216"; g.fillRect(x - .9, top, 1.8, y - top); g.fillStyle = "#8a9a8a"; g.fillRect(x + .5, top, .4, y - top); g.fillStyle = "#071216"; g.fillRect(x - 3, y - 2, 6, 2.6); g.fillRect(x - 7, top - 1, 14, 1.4); [-6, -1.5, 3].forEach((d) => { g.fillStyle = "#0a171b"; g.fillRect(x + d, top - 4, 4, 3.4); g.fillStyle = "#fff6da"; g.fillRect(x + d + .6, top - 2.4, 3, 1.9); }); k.glow(g, x + 1, top - 1.5, 30, "#ffe6b0", .7);
      for (let i = 0; i < 16; i++) { const v = i / 16; g.fillStyle = "#ffe9b8"; g.globalAlpha = .4 * (1 - v); const L = 2.5 + r() * 4; g.fillRect(x - L / 2 + r(), y + 3 + v * 40, L, 1.1); } g.globalAlpha = 1; }
    // terminal: glass wall and a thin concrete canopy, near on the right
    { const x0 = w - s.roof, gx = w - (wide ? 104 : 32), yb = gy + 1, yt = 74; g.fillStyle = lin(g, 0, yt, 0, yb, [[0, "#ffe0a0"], [.5, "#d79c4e"], [1, "#7c5626"]]); g.fillRect(gx, yt, w - gx, yb - yt); g.fillStyle = "rgba(68,42,18,.55)"; g.fillRect(gx, yb - 16, w - gx, 5); for (let x = gx + 6; x < w; x += 17) { g.fillRect(x, yb - 21, 7, 6); g.fillRect(x + 1, yb - 11, .8, 9); g.fillRect(x + 5.4, yb - 11, .8, 9); }
      g.fillStyle = "#fff3cf"; for (let x = gx + 8; x < w; x += 15) { g.fillRect(x - .2, yt, .4, 8); g.beginPath(); g.arc(x, yt + 9, 2, 0, 7); g.fill(); } g.fillStyle = "#1a2a29"; for (let x = gx; x < w; x += 12.4) g.fillRect(x, yt, 1, yb - yt); g.fillRect(gx, yt + 25, w - gx, .8); g.fillRect(gx, yb - 2, w - gx, 3);
      k.glow(g, w - 10, 100, wide ? 120 : 62, "#f2b55e", .22); g.save(); g.beginPath(); g.rect(gx - 60, yb + 1, w, h); g.clip(); g.fillStyle = lin(g, 0, yb, 0, h, [[0, "rgba(232,172,88,.5)"], [1, "rgba(232,172,88,.04)"]]); poly(g, [gx, yb, w, yb, w, h, gx - 18, h]); g.restore();
      g.fillStyle = "#060f12"; poly(g, [x0, 60, w + 2, 50, w + 2, 74, x0 + 12, 64.4]); g.fillStyle = "#c79f5a"; poly(g, [x0 + 12, 64.4, w + 2, 74, w + 2, 72.6, x0 + 6, 62.6]); g.fillStyle = o ? "#a9c8bd" : "#6f827a"; poly(g, [x0, 60, w + 2, 50, w + 2, 50.6, x0, 60.7]);
      (wide ? [w - 112, w - 28] : [w - 12]).forEach((x) => { g.fillStyle = "#081316"; poly(g, [x - 1.6, 64, x + 1.6, 64, x + 1.2, gy + 8, x - 1.2, gy + 8]); g.fillStyle = "#c79f5a"; g.fillRect(x + .9, 68, .5, gy - 62); blob(g, k, x, gy + 8.4, 9, 1.6, "#01070a", .9); g.fillStyle = "rgba(2,9,12,.45)"; g.fillRect(x - 1.4, gy + 9, 2.8, 22); }); }
    // the car waits, lamps on
    { const y = gy + 5; blob(g, k, car, y, 27, 3, "#01070a", .95); flip(g, car, y, .4, limo); g.save(); g.translate(car, y); limo(g); g.restore(); g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = lin(g, car - 20, 0, car - 62, 0, [[0, "rgba(255,232,170,.36)"], [1, "rgba(255,232,170,0)"]]); poly(g, [car - 20, y - 5.6, car - 62, y - 8, car - 62, y + 5, car - 20, y - 4.4]); g.restore(); k.glow(g, car - 20.4, y - 5.2, 11, "#ffe9b0", .75); blob(g, k, car - 40, y + 2, 22, 2.6, "#ffe2a0", .3); }
    // near dark: wet verge with grass at both corners
    r = k.rng(90); g.fillStyle = "#03090b"; [[0, 1, wide ? 120 : 66], [w, -1, wide ? 170 : 60]].forEach((v) => { g.beginPath(); g.moveTo(v[0], h + 2); g.lineTo(v[0], h - 13); g.quadraticCurveTo(v[0] + v[1] * v[2] * .5, h - 12, v[0] + v[1] * v[2], h + 2); g.fill(); g.lineWidth = .7; for (let i = 0; i < v[2] * .8; i++) { const q = r(), x = v[0] + v[1] * q * v[2] * .85, y = h - 11 + q * q * 11, L = (4 + r() * 8) * (1 - q * .6), d = (r() - .4) * 5; g.strokeStyle = r() < .2 ? "#4d5a45" : "#04100f"; g.beginPath(); g.moveTo(x, y + 2); g.quadraticCurveTo(x, y - L * .6, x + d, y - L); g.stroke(); } });
    g.fillStyle = lin(g, 0, 0, w, 0, [[0, "rgba(2,8,11,.4)"], [.1, "rgba(2,8,11,0)"], [.9, "rgba(2,8,11,0)"], [1, "rgba(2,8,11,.35)"]]); g.fillRect(0, 0, w, h);
  };
  const sprites = (g, W, H, u, k) => {
    const m = g.getTransform(), z = Math.min(4, Math.max(1, Math.hypot(m.a, m.b))), key = [W, H, u, z.toFixed(2)].join(); let S = cache.get(key); if (S) return S;
    const s = plan(W, H, u), q = u * z, B = { x: -120, y: -78, w: 242, h: 84 }; S = { s, B };
    const air = (mode, gear, door) => make(B.w, B.h, q, (c) => { c.translate(-B.x, -B.y); if (gear) wheels(c); plane(c, k, mode); if (door) doorway(c); });
    S.big = air(0, 1, 1); S.fly = air(1, 0, 0);
    S.ref = make(B.w, 84, q, (c) => { c.save(); c.translate(0, 78 * .72); c.scale(1, -.72); c.translate(0, 0); c.restore(); for (let i = 0; i < 5; i++) { c.save(); c.globalAlpha = 1 / (i + 1); c.scale(1, -(.66 + i * .035)); c.drawImage(S.big, 0, -84 + 5, B.w, B.h); c.restore(); } c.globalCompositeOperation = "source-atop"; c.fillStyle = "rgba(8,32,38,.35)"; c.fillRect(0, 0, B.w, 84); c.globalCompositeOperation = "destination-in"; c.fillStyle = lin(c, 0, 0, 0, 46, [[0, "rgba(0,0,0,.62)"], [.5, "rgba(0,0,0,.34)"], [1, "rgba(0,0,0,0)"]]); c.fillRect(0, 0, B.w, 84); });
    S.shade = make(260, 16, q, (c) => { blob(c, k, 130, 7, 124, 6.5, "#010709", .95); blob(c, k, 118, 7.5, 44, 4, "#010709", .8); });
    S.beam = make(120, 40, q, (c) => { c.fillStyle = lin(c, 120, 0, 0, 0, [[0, "rgba(255,240,200,.62)"], [.35, "rgba(255,236,190,.2)"], [1, "rgba(255,236,190,0)"]]); poly(c, [120, 18, 0, 6, 0, 40, 120, 21]); });
    const dot = (c, a) => make(32, 32, Math.min(q, 4), (o) => k.glow(o, 16, 16, 16, c, a, false)); S.gold = dot("#ffd88c", .9); S.white = dot("#fff6dc", 1); S.red = dot("#ff4a38", 1); S.green = dot("#5cf0c0", 1);
    S.sweep = make(150, 26, q, (c) => { c.fillStyle = lin(c, 0, 0, 150, 0, [[0, "rgba(190,240,224,.34)"], [1, "rgba(190,240,224,0)"]]); poly(c, [0, 12.4, 150, 0, 150, 26, 0, 13.6]); });
    S.drop = [[.5, 9], [.8, 15]].map((v) => make(v[1] * .12 + 2, v[1] + 2, q, (c) => { c.strokeStyle = "#cfe4da"; c.lineWidth = v[0]; c.beginPath(); c.moveTo(v[1] * .12 + 1, 1); c.lineTo(1, v[1] + 1); c.stroke(); }));
    S.ring = make(11, 3.6, q, (c) => { c.strokeStyle = "#e8dcb0"; c.lineWidth = .5; c.beginPath(); c.ellipse(5.5, 1.8, 5, 1.3, 0, 0, 7); c.stroke(); });
    S.tug = make(50, 15, q, (c) => { c.translate(25, 14); tug(c); });
    S.clear = make(s.w, s.h, q, (c) => world(c, k, s, 1));
    if (cache.size > 3) cache.delete(cache.keys().next().value); cache.set(key, S); return S;
  };
  const spot = (g, im, x, y, r, a) => { if (a <= .004) return; g.globalAlpha = Math.min(1, a); g.drawImage(im, x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };
  // propeller seen almost edge on; e 0 still, 1 a shining disc
  const prop = (g, x, y, R, e, th, t) => {
    const still = 1 - Math.min(1, Math.max(0, (e - .45) / .4)), disc = Math.min(1, e * 1.3);
    if (still > 0) { g.globalAlpha = still; for (let i = 0; i < 4; i++) { const a = th + i * Math.PI / 2, c = Math.cos(a), d = Math.sin(a) * .14; g.strokeStyle = i & 1 ? "#1c3036" : "#a9b4aa"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + d * R, y + c * R); g.stroke(); } }
    if (disc > 0) { g.globalAlpha = disc * .2; g.fillStyle = "#d9e2d2"; g.beginPath(); g.ellipse(x, y, R * .15, R, 0, 0, 7); g.fill(); g.globalAlpha = disc * .75; g.strokeStyle = "#f0cf88"; g.lineWidth = .55; g.beginPath(); g.ellipse(x, y, R * .15, R, 0, 0, 7); g.stroke(); g.globalAlpha = disc * .3; g.strokeStyle = "#f6f3e0"; g.lineWidth = .9; const v = Math.sin(t * 3.1 + x) * .5; g.beginPath(); g.ellipse(x, y, R * .09, R * .8, 0, 3.6 + v, 5.4 + v); g.stroke(); }
    g.globalAlpha = 1; };
  // the traveller: hat, long coat, case. ph: step phase, go: 0 stands, 1 walks. Faces left
  const man = (g, x, y, ph, go, a) => {
    g.save(); g.translate(x, y); g.globalAlpha = a; const st = Math.sin(ph) * 2.5 * go, bob = -Math.abs(Math.cos(ph)) * .35 * go; g.lineCap = "round"; g.strokeStyle = "#071014"; g.lineWidth = 1.25; g.beginPath(); g.moveTo(.1, -5.4); g.lineTo(st - .3, -.3); g.lineTo(st - 1.2, -.2); g.moveTo(.3, -5.4); g.lineTo(-st + .6, -.3); g.lineTo(-st - .3, -.2); g.stroke();
    g.translate(0, bob); g.fillStyle = "#6b3f22"; g.beginPath(); g.roundRect(1.5 - st * .25, -5.6, 4.2, 3, .5); g.fill(); g.fillStyle = "#d9a45a"; g.fillRect(1.5 - st * .25, -5.6, 4.2, .45);
    g.fillStyle = "#0a161b"; g.beginPath(); g.moveTo(-1.5, -10.4); g.quadraticCurveTo(0, -11.2, 1.7, -10.3); g.lineTo(2.3 - st * .15, -3.4); g.lineTo(-1.6 - st * .2, -3.3); g.closePath(); g.fill(); g.strokeStyle = "#0a161b"; g.lineWidth = 1.1; g.beginPath(); g.moveTo(1, -9.6); g.quadraticCurveTo(2.6, -8, 3 - st * .2, -5.9); g.stroke();
    g.beginPath(); g.arc(-.1, -12, 1.25, 0, 7); g.fill(); g.fillRect(-2.2, -13, 4.3, .6); g.beginPath(); g.roundRect(-1.3, -14.3, 2.5, 1.6, .5); g.fill(); g.strokeStyle = "#f2cd86"; g.lineWidth = .4; g.beginPath(); g.moveTo(-1.5, -10.3); g.lineTo(-1.7 - st * .2, -3.8); g.moveTo(-2.1, -13); g.lineTo(-1.2, -13.1); g.lineTo(-1.2, -14.2); g.stroke(); g.restore(); };
  // she stays: long champagne dress, umbrella
  const lady = (g, x, y, t, a) => {
    const sw = Math.sin(t * .8) * .5 + Math.sin(t * 1.9) * .2; g.save(); g.translate(x, y); g.globalAlpha = a; g.fillStyle = "#b98f50"; g.beginPath(); g.moveTo(-1.2, -9.6); g.lineTo(1.2, -9.6); g.quadraticCurveTo(.8, -7.4, 1.5, -5); g.quadraticCurveTo(2.2, -2, 3.1 + sw, 0); g.lineTo(-1.9 + sw * .4, 0); g.quadraticCurveTo(-1.8, -4, -1, -7); g.closePath(); g.fill(); g.fillStyle = "#f5dca0"; g.beginPath(); g.moveTo(-1.2, -9.6); g.lineTo(-.3, -9.6); g.quadraticCurveTo(-.6, -5, -.8 + sw * .4, 0); g.lineTo(-1.9 + sw * .4, 0); g.quadraticCurveTo(-1.8, -4, -1, -7); g.closePath(); g.fill();
    g.fillStyle = "#1a1412"; g.beginPath(); g.arc(.1, -11, 1.15, 0, 7); g.arc(1.2, -11.6, .8, 0, 7); g.fill(); g.strokeStyle = "#3a2418"; g.lineWidth = .7; g.beginPath(); g.moveTo(.8, -9.2); g.lineTo(2, -7.6); g.lineTo(1.8, -9.6); g.stroke(); g.strokeStyle = "#90a39a"; g.lineWidth = .4; g.beginPath(); g.moveTo(1.9, -8); g.lineTo(1.2, -17.2); g.stroke();
    g.fillStyle = "#2f7a78"; g.beginPath(); g.moveTo(-5.8, -13.4); g.quadraticCurveTo(-4.4, -17.8, 1.2, -18); g.quadraticCurveTo(6.8, -17.6, 8, -13); g.quadraticCurveTo(6, -14.2, 4.6, -13.3); g.quadraticCurveTo(2.6, -14.5, .8, -13.5); g.quadraticCurveTo(-1.2, -14.6, -2.6, -13.5); g.quadraticCurveTo(-4.4, -14.4, -5.8, -13.4); g.fill(); g.strokeStyle = "#e9c886"; g.lineWidth = .45; g.beginPath(); g.moveTo(-5.7, -13.6); g.quadraticCurveTo(-4.3, -17.9, 1.2, -18.1); g.stroke(); g.restore(); };
  SC["smooth-operator"] = {
    cd: "sade-the-best-of-sade", song: /^smooth operator/i,
    back(g, W, H, u, k) { g.save(); g.scale(u, u); world(g, k, plan(W, H, u), 0); g.restore(); },
    move(g, W, H, u, k, t, p) {
      const S = sprites(g, W, H, u, k), { s, B } = S, { w, h, cx, gy, hy, car, run } = s; g.save(); g.scale(u, u);
      const clear = seg(k, p, .5, .74), bt = t * 119 / 60; if (clear > 0) { const m = g.getTransform(); g.save(); g.globalAlpha = clear; if (!m.b && !m.c && Math.abs(m.a * w - S.clear.width) < 1.5) { g.setTransform(1, 0, 0, 1, Math.round(m.e), Math.round(m.f)); g.imageSmoothingEnabled = false; g.drawImage(S.clear, 0, 0); } else g.drawImage(S.clear, 0, 0, w, h); g.restore(); }
      // tower lamp turning, city winking
      const gx0 = w - (s.wide ? 104 : 32) - 3, hid = (x) => x > gx0 || w > 700 && x > 63 && x < 173, ta = t * .52, tc = Math.cos(ta), ty = hy - 42; g.save(); if (!s.wide) { g.beginPath(); [0, 0, w, 0, w, 50, w - s.roof, 60, w - s.roof, h, 0, h].forEach((v, i, q) => { if (!(i & 1)) g.lineTo(v, q[i + 1]); }); g.clip(); } g.translate(s.tower, ty); g.scale((tc < 0 ? -1 : 1) * Math.max(.02, Math.abs(tc)), 1); g.globalAlpha = .75 * Math.abs(tc) * (1 - clear * .35); g.drawImage(S.sweep, 0, -13, 150, 26); g.restore(); spot(g, S.green, s.tower, ty, 5 + 5 * Math.pow(1 - Math.abs(tc), 4), .75);
      g.fillStyle = "#fff0c0"; const n = Math.round(w / 13); for (let i = 0; i < n; i++) { const a = .5 + .5 * Math.sin(t * (.7 + i % 5 * .23) + i * 2.4); const x = (i * 61.7 + 9) % w; if (hid(x)) continue; g.globalAlpha = a * .9; g.fillRect(x, hy - 1.5 - i * 37 % 8, .9, .9); } g.globalAlpha = 1;
      // light runs along the runway, one lamp to a beat
      const step = 15, N = Math.floor(w / step) + 6; for (let j = 0; j < Math.ceil(N / 12); j++) { const pos = ((bt * 1 + j * 12) % (Math.ceil(N / 12) * 12)), i0 = Math.floor(pos); for (let d = 0; d < 4; d++) { const i = i0 - d; if (i < 0 || hid(6 + i * step)) continue; const a = d ? Math.max(0, 1 - (d + pos - i0) / 4) : Math.min(1, (pos - i0) * 4); spot(g, S.gold, 6 + i * step, run + 3.4, 5, a * .8); } }
      // ---- the far take-off
      const f = k.cl((p - .805) / .195, 0, 1);
      if (f > 0) {
        const F = s.wide ? .36 : .42, A = w * (s.wide ? .2 : .36) + 50, V = 1.5 * A / F, X = s.wide ? 700 : w * .42, up = k.cl((f - F + .03) / (1.03 - F), 0, 1), x = -50 + (f < F ? A * Math.pow(f / F, 1.5) : A + X * (1 - Math.exp(-V * (f - F) / X))), y = run + 1 - (run - 33) * (1 - Math.pow(1 - up, 2.6)) * k.ease(up * 5), z = .34 * (1 - .5 * k.ease(up)), tilt = -.2 * k.ease(up * 6) + .05 * k.ease((up - .5) * 2), gear = 1 - k.ease((up - .06) * 6), low = 1 - k.cl(up * 4, 0, 1);
        spot(g, S.gold, x, y, 40, .18); if (low > 0) { g.globalAlpha = low * .5; g.save(); g.translate(x, run + 1.5); g.scale(-z, z); g.drawImage(S.ref, B.x, 0, B.w, 84); g.restore(); g.globalAlpha = 1; }
        g.save(); g.translate(x, y); g.rotate(tilt); g.scale(-z, z); g.save(); g.globalAlpha = .75; g.translate(-108, -30); g.scale(1.3, 1.2); g.drawImage(S.beam, -120, -20, 120, 40); g.restore();
        if (gear > 0) { g.globalAlpha = gear; g.fillStyle = "#0b1a1f"; g.fillRect(-91, -23, 2, 20 * gear); g.fillRect(-4, -20, 3, 17 * gear); g.beginPath(); g.arc(-90, -23 + 21 * gear, 3, 0, 7); g.arc(-3, -20 + 17 * gear, 4.6, 0, 7); g.fill(); g.globalAlpha = 1; }
        g.drawImage(S.fly, B.x, B.y, B.w, B.h); ENG.forEach((e) => prop(g, e[0] - 11, e[1], 14 * e[2], 1, 0, t)); spot(g, S.white, -111, -30, 17, .9); spot(g, S.gold, 0, -37, 50, .16); spot(g, S.red, 103, -75, 16, .25 + .7 * Math.pow(.5 + .5 * Math.sin(t * 5.2), 3)); spot(g, S.green, 41, -14, 9, .85); g.restore();
        if (x < s.mast + 60) { g.fillStyle = "#071216"; g.fillRect(s.mast - .9, 41, 1.8, gy - 61); }
      }
      // ---- once the airliner rolls, a luggage tug trundles across the free stand and parks
      const tq = k.cl((p - .7) / .17, 0, 1);
      if (tq > 0) {
        const gx = w - (s.wide ? 104 : 32), from = gx + 28, to = s.wide ? cx + 20 : cx + 38, x = from + (to - from) * (tq * (1.6 - .6 * tq * tq * tq)) , y = gy - 7 + Math.sin(x * 1.3) * .12;
        g.save(); g.beginPath(); g.rect(0, 0, gx, h); g.clip(); g.globalAlpha = .9; g.drawImage(S.shade, x - 30, y - 2.6, 60, 5); g.globalAlpha = .28; g.save(); g.translate(x, y + .4); g.scale(1, -.8); g.drawImage(S.tug, -25, -14, 50, 15); g.restore(); g.globalAlpha = 1; g.drawImage(S.tug, x - 25, y - 14, 50, 15);
        g.globalAlpha = .5; g.drawImage(S.beam, x - 64, y - 9.4, 40, 13); g.globalAlpha = 1; spot(g, S.white, x - 24, y - 4.6, 5, .9); spot(g, S.gold, x - 14.4, y - 12.8, 8, .35 + .5 * Math.pow(.5 + .5 * Math.sin(t * 4.1), 2)); g.restore();
      }
      // ---- the airliner on the apron
      const gone = Math.pow(k.cl((p - .665) / .165, 0, 1), 1.7), px = cx - gone * (cx + 170), en = (i) => seg(k, p, .445 + i * .025, .505 + i * .025);
      if (gone < 1) {
        const run2 = en(1), shake = run2 * (1 - clear) * Math.sin(t * 23) * .1; g.drawImage(S.shade, px - 130, gy - 6, 260, 16);
        // reflection, broken by the wet ground
        for (let i = 0; i < 12; i++) { const y0 = i * 4, dx = Math.sin(t * 1.5 + i * 1.1) * (.15 + i * .09) + Math.sin(t * 2.7 + i * 2.3) * i * .05, sh = S.ref.height / 84; g.drawImage(S.ref, 0, y0 * sh, S.ref.width, 4 * sh, px + B.x + dx, gy + 1 + y0, B.w, 4); }
        const lamp = seg(k, p, .5, .55); if (lamp > 0) { g.globalAlpha = lamp; g.drawImage(S.beam, px - 90 - 128, gy - 33, 130, 44); g.globalAlpha = 1; spot(g, S.white, px - 90, gy - 12.4, 6, lamp * .8); }
        g.save(); g.translate(px, gy + shake);
        g.drawImage(S.big, B.x, B.y, B.w, B.h);
        // stairs slide in, door closes
        const fold = 1 - seg(k, p, .435, .47), shut = seg(k, p, .465, .49);
        if (shut > 0) { g.fillStyle = "#b5bbae"; g.fillRect(61.4 + 8 * (1 - shut), -40.9, 8 * shut, 7.2); g.fillStyle = "#c79a4c"; g.fillRect(61.4 + 8 * (1 - shut), -33.7, 8 * shut, 2); g.fillStyle = "#2f4a4e"; g.fillRect(61.4 + 8 * (1 - shut), -31.7, 8 * shut, 6.8); } else spot(g, S.gold, 66, -32, 24, .42);
        if (fold > .02) { const X = 68.5, Y = -24.6, L = 27 * fold, D = 25 * fold; g.fillStyle = "#0d2025"; g.beginPath(); g.moveTo(X, Y); g.lineTo(X + L, Y + D); g.lineTo(X + L - 3.4, Y + D); g.lineTo(X - 3, Y + 1.4); g.fill(); g.fillStyle = "#f3cf88"; for (let i = 0; i < 10; i++) { const v = (i + .5) / 10; g.fillRect(X + L * v - 1.6, Y + D * v - .9, 3.4, .7); } g.strokeStyle = "#dcd6bd"; g.lineWidth = .5; g.beginPath(); g.moveTo(X, Y - 7.4); g.lineTo(X + L, Y + D - 7.4 * fold); for (let i = 0; i < 4; i++) { const v = i / 3; g.moveTo(X + L * v, Y + D * v - 7.4 * (i ? fold : 1)); g.lineTo(X + L * v, Y + D * v); } g.stroke(); spot(g, S.gold, X + L, Y + D + 1, 12, .3 * fold); }
        // engines: near one last
        ENG.forEach((e, i) => { const v = en(i), th = .5 + i * .6 + 260 * Math.pow(Math.max(0, p - .445 - i * .025) * 10, 2), R = 14 * e[2]; if (v > .1) { const fl = v * (.45 + .2 * Math.sin(t * 7 + i)); spot(g, S.gold, e[0] + 14, e[1] + 5, 6, fl); } prop(g, e[0] - 11 * e[2], e[1], R, v, th, t); });
        const bcn = Math.pow(.5 + .5 * Math.sin(t * 5.2), 3) * run2; spot(g, S.red, 104, -75.5, 9, .25 + bcn * .7); spot(g, S.red, 40.5, -14, 5, .7); if (lamp > 0) spot(g, S.white, -113, -31, 12, lamp * .95);
        g.restore();
        // red wink on the wet floor
        spot(g, S.red, px + 104, gy + 30, 10, bcn * .22);
      }
      // ---- two people
      const sx = cx + 96, x0 = car - 34, leg = (x0 - sx - 3) / 3, d = seg(k, p, .02, .05) + seg(k, p, .14, .17) + seg(k, p, .27, .30), climb = k.cl((p - .31) / .04, 0, 1), inn = seg(k, p, .365, .385);
      const mv = (a, b) => { const v = (p - a) / (b - a); return v > 0 && v < 1 ? Math.min(1, 6 * v * (1 - v)) : 0; }, go = Math.max(mv(.02, .05), mv(.14, .17), mv(.27, .30), mv(.3, .356));
      if (inn < 1) { const e = k.ease(climb), top = k.ease((p - .35) / .02), at = seg(k, p, .30, .31) * 3, mx = x0 - leg * d - at - e * 27 - top * 3, my = gy - e * 24.8, wl = x0 - mx + e * 8; if (climb < .3) { blob(g, k, mx, my + .4, 5, 1, "#010709", .8 * (1 - climb * 3.3)); g.save(); g.translate(mx, my + .6); g.scale(1, -.8); man(g, 0, 0, wl * .75, go, .3 * (1 - climb * 3.3)); g.restore(); } man(g, mx + (go ? 0 : Math.sin(t * .7) * .15), my, wl * .75, go, 1 - inn); }
      { const lx = car - 27, ly = gy + 3; blob(g, k, lx, ly + .3, 5.5, 1.1, "#010709", .8); g.save(); g.translate(lx, ly + .6); g.scale(1, -.8); lady(g, 0, 0, t, .3); g.restore(); lady(g, lx, ly, t, 1); }
      // ---- rain, thinning out as the sky opens
      const wet = (.45 + .55 * seg(k, p, .1, .4)) * (1 - seg(k, p, .5, .67));
      if (wet > .01) { const m = Math.round(w / (s.wide ? 7 : 5.2)); [[.2, 175, 9], [.15, 250, 15]].forEach((v, j) => { g.globalAlpha = v[0] * wet; for (let i = j; i < m; i += 2) { const sp = v[1] * (.85 + i % 7 * .05), c = t * sp / (h + 30) + i * .618, y = (c - Math.floor(c)) * (h + 30) - 15, x = (i * 97.3 + Math.floor(c) * 31.7) % (w + 30) - y * .12 + 8; g.drawImage(S.drop[j], x - v[2] * .12 - 1, y - 1, v[2] * .12 + 2, v[2] + 2); } });
        const rn = Math.round(w / (s.wide ? 24 : 17)); for (let i = 0; i < rn; i++) { const c = t * (.9 + i % 4 * .13) + i * .377, q = c - Math.floor(c), v = (i * .413 + Math.floor(c) * .271) % 1, x = (i * 83.1 + Math.floor(c) * 47.3) % w, y = gy - 8 + v * 38, R = 1 + q * (3 + v * 4); g.globalAlpha = .42 * (1 - q) * wet; g.drawImage(S.ring, x - R * 1.1, y - R * .36, R * 2.2, R * .72); } }
      // water glints where the lamps lie
      g.fillStyle = "#ffeebf"; for (let i = 0; i < 16; i++) { const a = Math.sin(t * (.9 + i % 4 * .2) + i * 1.9); if (a < 0) continue; const v = i * .377 % 1; g.globalAlpha = a * .5; g.fillRect(i % 2 ? s.mast + (i % 5 - 2) * 2 : (i * 71.3) % w, gy - 12 + v * 40, 3 + v * 5, .6); }
      g.restore(); g.globalAlpha = 1;
    }
  };
}
