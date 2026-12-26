// Original drawing; no cover art, logos, characters or lyrics.
{
  // all lengths below are in units of u: the scene scales the canvas first
  let S = null, KEEP = [];
  const PITCH = 134, BASE = 128;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const poly = (g, a) => { g.beginPath(); for (let i = 0; i < a.length; i += 2) i ? g.lineTo(a[i], a[i + 1]) : g.moveTo(a[i], a[i + 1]); g.closePath(); g.fill(); };
  const lin = (g, x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach((s) => q.addColorStop(s[0], s[1])); return q; };
  const soft = (g, k, x, y, r, sy, h, a) => { g.save(); g.translate(x, y); g.scale(1, sy); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, k.col(h, a)); q.addColorStop(.4, k.col(h, a * .4)); q.addColorStop(1, k.col(h, 0)); g.fillStyle = q; g.fillRect(-r, -r, 2 * r, 2 * r); g.restore(); };
  // where the houses stand: number 0 is the one with the open garage. They empty from the middle outwards.
  const lay = (W, u) => { const w = W / u, x0 = Math.round(w / 3 - 37), hs = []; for (let i = -6; i < 9; i++) { const x = x0 + i * PITCH; if (x > -128 && x < w + 6) hs.push({ i, x }); }
    hs.sort((a, b) => (Math.abs(a.i - .1) - Math.abs(b.i - .1))); const n = Math.max(1, hs.length - 1); hs.forEach((o, j) => { o.off = .13 + .68 * Math.pow(j / n, .85); }); return { w, x0, gx: x0 + 37, hs }; };
  const sil = (g, x) => { poly(g, [x + 38, 60, x + 54, 40, x + 114, 40, x + 130, 60]); g.fillRect(x + 44, 58, 80, 70); poly(g, [x - 3, 86, x + 37, 61, x + 77, 86]); g.fillRect(x + 2, 84, 70, 44); g.fillRect(x + 62, 33, 8, 12); };
  // what each family did with the same house: paint, blinds, a hoop, a ladder, a bicycle, flower pots
  const own = (g, k, x, open, id) => {
    const v = ((id % 5) + 5) % 5; g.save(); g.translate(x, 0);
    // blinds let down to different heights in the dark window
    const bl = [5, 11, 0, 8, 14][v]; if (bl) { g.fillStyle = "#3c5058"; g.fillRect(84, 67, 13, bl); g.fillStyle = "rgba(10,18,24,.5)"; for (let y = 68.4; y < 67 + bl; y += 1.6) g.fillRect(84, y, 13, .5); g.fillStyle = "#6d868b"; g.fillRect(84, 66.6 + bl, 13, .7); }
    if (v === 2) { g.fillStyle = "#070d12"; g.beginPath(); g.ellipse(93, 80, 1.7, 2.3, 0, 0, 7); g.ellipse(93.6, 77.2, 1.3, 1.2, 0, 0, 7); g.fill(); poly(g, [92.4, 76.8, 92.7, 75, 93.5, 76.2]); poly(g, [93.8, 76.2, 94.6, 75, 94.8, 76.8]); }
    if (v === 1 && !open) { g.fillStyle = "#0c151b"; g.fillRect(29, 71, 16, 11.4); g.fillStyle = "#8ba2a3"; g.fillRect(29.6, 71.4, 14.8, 10.4); g.fillStyle = "#33464d"; g.fillRect(33.4, 75, 7.2, 5); g.fillStyle = "#8ba2a3"; g.fillRect(34.2, 75.8, 5.6, 4.2); g.strokeStyle = "#a0563f"; g.lineWidth = .8; g.beginPath(); g.ellipse(37, 82.4, 3.4, .9, 0, 0, 7); g.stroke(); g.strokeStyle = "rgba(190,205,200,.45)"; g.lineWidth = .4; g.beginPath(); for (let i = -3; i < 4; i += 1.5) { g.moveTo(37 + i, 82.8); g.lineTo(37 + i * .55, 86.6); } g.stroke(); }
    if (v === 3) { g.strokeStyle = "#6b8085"; g.lineWidth = .8; g.beginPath(); g.moveTo(125.6, 128); g.lineTo(123.4, 74); g.moveTo(129.6, 128); g.lineTo(126.6, 74); for (let y = 78; y < 126; y += 4.4) { const m = (y - 74) / 54; g.moveTo(123.4 + 2.2 * m, y); g.lineTo(126.6 + 3 * m, y); } g.stroke(); }
    if (v === 4) { g.fillStyle = "rgba(3,7,10,.5)"; g.beginPath(); g.ellipse(103, 136.4, 11, 1, 0, 0, 7); g.fill(); g.strokeStyle = "#0a1116"; g.lineWidth = .9; g.beginPath(); g.arc(97.6, 132.4, 3.8, 0, 7); g.moveTo(112.4, 132.4); g.arc(108.6, 132.4, 3.8, 0, 7); g.stroke(); g.strokeStyle = "#7a4a42"; g.beginPath(); g.moveTo(97.6, 132.4); g.lineTo(100.6, 127); g.lineTo(106.8, 127); g.lineTo(103, 132.4); g.lineTo(97.6, 132.4); g.moveTo(100, 125.6); g.lineTo(103, 132.4); g.moveTo(108.6, 132.4); g.lineTo(106.4, 124.8); g.lineTo(108.6, 124.4); g.stroke(); g.fillStyle = "#0a1116"; g.fillRect(98.4, 124.9, 3.4, 1); }
    if (v < 3) [[71.6, 1], [88.6, .8]].slice(0, v ? 1 : 2).forEach((a) => { g.fillStyle = "rgba(3,7,10,.5)"; g.fillRect(a[0] - 2.6, 127.8, 5.2, .8); g.fillStyle = "#6a4a3e"; poly(g, [a[0] - 2, 124.4, a[0] + 2, 124.4, a[0] + 1.4, 128, a[0] - 1.4, 128]); g.fillStyle = "#24443a"; for (let i = -1; i < 2; i++) { g.beginPath(); g.ellipse(a[0] + i * 1.4, 122.8 - (i ? 0 : 1.4) * a[1], 1.5, 2.1, i * .5, 0, 7); g.fill(); } });
    g.restore(); };
  const house = (g, k, x, open, id) => {
    g.save(); g.translate(x, 0);
    // two storey block
    g.fillStyle = lin(g, 0, 58, 0, 128, [[0, "#24343f"], [1, "#314650"]]); g.fillRect(44, 58, 80, 70); const tint = ["rgba(0,0,0,0)", "rgba(120,86,60,.15)", "rgba(40,96,84,.17)", "rgba(12,18,36,.22)", "rgba(126,120,100,.14)"][((id % 5) + 5) % 5]; g.fillStyle = tint; g.fillRect(44, 58, 80, 70);
    g.fillStyle = "rgba(8,16,22,.34)"; for (let y = 61; y < 128; y += 2.8) g.fillRect(44, y, 80, .6);
    g.fillStyle = "#4b636b"; g.fillRect(122.4, 60, 1.6, 68); g.fillRect(44, 91, 80, 1.2);
    // chimney, roof with shingles
    g.fillStyle = "#1b252d"; g.fillRect(62, 34, 8, 12); g.fillStyle = "#33434b"; g.fillRect(61, 33, 10, 2); g.fillStyle = "rgba(120,150,150,.16)"; g.fillRect(68.6, 35, 1.4, 6);
    g.fillStyle = lin(g, 0, 40, 0, 60, [[0, "#1d2a35"], [1, "#141e27"]]); poly(g, [38, 60, 54, 40, 114, 40, 130, 60]);
    g.strokeStyle = "rgba(110,145,155,.13)"; g.lineWidth = .5; for (let j = 1; j < 6; j++) { const y = 40 + j * 3.4, d = j * 2.7; g.beginPath(); g.moveTo(54 - d, y); g.lineTo(114 + d, y); g.stroke(); for (let q = 56 - d + (j % 2) * 3; q < 113 + d; q += 6) { g.beginPath(); g.moveTo(q, y); g.lineTo(q, y - 3.2); g.stroke(); } }
    g.fillStyle = "#54707a"; g.fillRect(54, 39.6, 60, .8); g.fillStyle = "#4b636b"; g.fillRect(38, 59.4, 92, 1.7); g.fillStyle = "rgba(5,10,15,.45)"; g.fillRect(44, 61.1, 80, 3);
    // the same dish and aerial on every roof
    g.strokeStyle = "#0f171e"; g.lineWidth = 1; g.beginPath(); g.moveTo(101, 41); g.lineTo(101, 27); g.moveTo(94, 29); g.lineTo(108, 29); g.moveTo(96, 32.4); g.lineTo(106, 32.4); g.stroke(); g.lineWidth = .7; g.beginPath(); for (let q = 95; q < 108; q += 3) { g.moveTo(q, 27.4); g.lineTo(q, 30.6); } g.stroke();
    g.fillStyle = "#4c626a"; g.beginPath(); g.ellipse(80, 40.5, 4.6, 5.6, -.5, 0, 7); g.fill(); g.fillStyle = "#26363f"; g.beginPath(); g.ellipse(80.7, 40.1, 3.6, 4.6, -.5, 0, 7); g.fill(); g.strokeStyle = "#6c858b"; g.lineWidth = .7; g.beginPath(); g.moveTo(80, 42); g.lineTo(85.5, 37); g.stroke();
    // dark windows
    const win = (a, b, c, d) => { g.fillStyle = "#566e75"; g.fillRect(a - 1.4, b - 1.4, c + 2.8, d + 2.8); g.fillStyle = lin(g, a, b, a + c, b + d, [[0, "#1a2933"], [.5, "#101a22"], [1, "#0c141b"]]); g.fillRect(a, b, c, d); g.fillStyle = "rgba(130,170,170,.1)"; poly(g, [a + c * .2, b, a + c * .42, b, a + c * .2, b + d, a, b + d, a, b + d * .8]); g.fillStyle = "#6d868b"; g.fillRect(a - 2.2, b + d + 1.2, c + 4.4, 1.2); };
    win(84, 67, 13, 15); win(105, 67, 13, 15); win(91, 101, 28, 18);
    g.fillStyle = "#1d2b33"; [[79.6, 65.6], [98.4, 65.6], [100.6, 65.6], [119.4, 65.6]].forEach((s) => g.fillRect(s[0], s[1], 3, 17.8));
    g.fillStyle = "#4b636b"; g.fillRect(90, 74, 1, 8); g.fillRect(84, 74, 13, .9); g.fillRect(111, 67, 1, 15); g.fillRect(105, 74, 13, .9); g.fillRect(99.8, 101, 1, 18); g.fillRect(109.4, 101, 1, 18);
    // door, step, porch roof, lamp
    g.fillStyle = "#566e75"; g.fillRect(74.4, 101, 12, 27); g.fillStyle = "#1b2a30"; g.fillRect(75.6, 102.4, 9.6, 25.6); g.fillStyle = "#263941"; g.fillRect(77, 104.4, 6.8, 8); g.fillRect(77, 115, 6.8, 9.5); g.fillStyle = "#93a78f"; g.fillRect(83.4, 114, .9, 1.4);
    g.fillStyle = "#1a2530"; poly(g, [70, 99.6, 74, 94.4, 87, 94.4, 91, 99.6]); g.fillStyle = "#5c757c"; g.fillRect(70, 99.4, 21, 1.4);
    // bushes under the window
    const r = k.rng(5); for (let q = 0; q < 26; q++) { const bx = 91 + r() * 30, by = 126.5 - r() * 5; g.fillStyle = ["#0f1d1c", "#152825", "#1d352c"][q % 3]; g.beginPath(); g.ellipse(bx, by, 3 + r() * 2, 2.2 + r() * 1.6, 0, 0, 7); g.fill(); }
    // garage wing
    g.fillStyle = "rgba(5,10,15,.4)"; g.fillRect(72, 86, 3.4, 42);
    g.fillStyle = lin(g, 0, 62, 0, 128, [[0, "#2a3c46"], [1, "#385059"]]); g.fillRect(2, 84, 70, 44); poly(g, [0, 85, 37, 62, 74, 85]); g.fillStyle = tint; poly(g, [2, 128, 2, 83.8, 37, 62, 72, 83.8, 72, 128]);
    g.fillStyle = "rgba(8,16,22,.32)"; for (let y = 68; y < 128; y += 2.8) { const h = y < 85 ? (y - 62) * 1.58 : 35; g.fillRect(37 - h, y, 2 * h, .6); }
    g.fillStyle = "#152029"; poly(g, [-3, 86, 37, 60, 77, 86, 73, 86, 37, 63, 1, 86]); g.fillStyle = "#5c757c"; poly(g, [-3, 86, 37, 60, 77, 86, 75.6, 86, 37, 61.2, -1.6, 86]);
    g.fillStyle = "#17232b"; g.fillRect(32, 71, 10, 7.4); g.fillStyle = "#4b636b"; for (let y = 72; y < 78; y += 1.7) g.fillRect(32.6, y, 8.8, .6);
    g.fillStyle = "#5c757c"; g.fillRect(5.4, 86, 63.2, 42);
    if (!open) { g.fillStyle = lin(g, 0, 88, 0, 128, [[0, "#24343d"], [1, "#30454d"]]); g.fillRect(8, 88.6, 58, 39.4); for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) { g.fillStyle = "rgba(6,13,18,.42)"; g.fillRect(10 + a * 14, 90.4 + b * 9.8, 12, 7); g.fillStyle = a + b ? "rgba(76,104,112,.5)" : "rgba(76,104,112,.5)"; g.fillRect(10.6 + a * 14, 91 + b * 9.8, 11.4, 6.4); } g.fillStyle = "rgba(6,12,17,.6)"; for (let b = 1; b < 4; b++) g.fillRect(8, 88.6 + b * 9.8, 58, .7); }
    g.restore(); own(g, k, x, open, id);
  };
  // the car every neighbour has, from behind
  const van = (g, x) => { g.save(); g.translate(x + 38, 137); g.fillStyle = "rgba(3,7,10,.6)"; g.beginPath(); g.ellipse(0, .4, 20, 2.4, 0, 0, 7); g.fill(); g.fillStyle = "#080d11"; g.fillRect(-14.6, -5, 4.6, 5.6); g.fillRect(10, -5, 4.6, 5.6);
    g.fillStyle = "#33413f"; g.beginPath(); g.moveTo(-15.6, -3); g.lineTo(-15.8, -14); g.lineTo(-13.4, -26); g.quadraticCurveTo(-13, -28, -11, -28); g.lineTo(11, -28); g.quadraticCurveTo(13, -28, 13.4, -26); g.lineTo(15.8, -14); g.lineTo(15.6, -3); g.fill(); g.fillStyle = "#0e181f"; poly(g, [-12.6, -15.6, -11, -25, -.8, -25, -.8, -15.6]); poly(g, [12.6, -15.6, 11, -25, .8, -25, .8, -15.6]); g.fillStyle = "rgba(140,180,185,.13)"; poly(g, [-8, -15.6, -5, -25, -2, -25, -5, -15.6]);
    g.fillStyle = "#7f9691"; g.fillRect(-11, -28.3, 22, .7); g.fillStyle = "rgba(6,12,14,.6)"; g.fillRect(-.3, -26, .6, 21); g.fillStyle = "#7a2f35"; g.fillRect(-15.4, -13, 2.4, 5); g.fillRect(13, -13, 2.4, 5); g.fillStyle = "#7f9295"; g.fillRect(-7.6, -9.6, 5.6, 2.4); g.fillStyle = "#52645f"; g.fillRect(-15.8, -4.8, 31.6, 1.8); g.restore(); };
  const car = (g, x, c) => { g.save(); g.translate(x + 37, 137); g.fillStyle = "rgba(3,7,10,.6)"; g.beginPath(); g.ellipse(0, .4, 21, 2.4, 0, 0, 7); g.fill();
    g.fillStyle = "#080d11"; g.fillRect(-15.4, -5, 5, 5.6); g.fillRect(10.4, -5, 5, 5.6); g.fillStyle = c; g.beginPath(); g.moveTo(-17, -3); g.lineTo(-17.4, -9); g.quadraticCurveTo(-17, -12, -13.6, -12.4); g.lineTo(-10.4, -18.6); g.quadraticCurveTo(-9.6, -20, -7.6, -20); g.lineTo(7.6, -20); g.quadraticCurveTo(9.6, -20, 10.4, -18.6); g.lineTo(13.6, -12.4); g.quadraticCurveTo(17, -12, 17.4, -9); g.lineTo(17, -3); g.fill();
    g.fillStyle = "#0e181f"; poly(g, [-11, -12.8, -8.6, -18.4, 8.6, -18.4, 11, -12.8]); g.fillStyle = "rgba(140,180,185,.14)"; poly(g, [-4, -12.8, -1, -18.4, 3, -18.4, 0, -12.8]); g.fillStyle = "#6d8a93"; g.fillRect(-8, -20.2, 16, .7); g.fillRect(-15, -12.3, 30, .5); g.fillStyle = "#7a2f35"; g.fillRect(-16.4, -9.6, 5, 2.4); g.fillRect(11.4, -9.6, 5, 2.4); g.fillStyle = "#7f9295"; g.fillRect(-3.6, -8.6, 7.2, 2.8); g.fillStyle = "#2f444d"; g.fillRect(-17, -4.6, 34, 1.8); g.restore(); };
  const garage = (g, k, x) => {   // inside of the open one, 8..66 by 88..128
    g.save(); g.translate(x, 0); g.beginPath(); g.rect(8, 88, 58, 40); g.clip();
    g.fillStyle = "#1c3524"; g.fillRect(8, 88, 58, 40);
    g.fillStyle = "#29482c"; poly(g, [8, 88, 14, 92, 14, 121, 8, 128]); poly(g, [66, 88, 60, 92, 60, 121, 66, 128]);
    const q = g.createRadialGradient(37, 97, 2, 37, 102, 34); q.addColorStop(0, "#d6f29a"); q.addColorStop(.35, "#93c263"); q.addColorStop(1, "#3a6a3b"); g.fillStyle = q; g.fillRect(14, 92, 46, 29);
    g.fillStyle = lin(g, 0, 121, 0, 128, [[0, "#6d9a52"], [1, "#a3cc72"]]); poly(g, [14, 121, 60, 121, 66, 128, 8, 128]);
    g.fillStyle = "#20391f"; poly(g, [8, 88, 66, 88, 60, 92, 14, 92]); g.fillStyle = "rgba(16,36,20,.6)"; g.fillRect(24, 88, 1, 4); g.fillRect(49, 88, 1, 4);
    // pegboard with tools, shelf with tins, bicycle wheel
    g.fillStyle = "rgba(38,74,38,.5)"; g.fillRect(16, 95, 13, 10); g.strokeStyle = "#1d3a22"; g.lineWidth = .9; g.beginPath(); g.moveTo(17.6, 103.4); g.lineTo(20.4, 97.6); g.moveTo(27.4, 97); g.lineTo(27.4, 100); g.stroke(); g.fillStyle = "#1d3a22"; g.beginPath(); g.arc(20.8, 97, 1.4, 0, 7); g.arc(27.4, 101.4, 1.5, 0, 7); g.fill(); g.beginPath(); g.arc(23.7, 100, 1.9, 0, 7); g.stroke();
    g.fillStyle = "#274a2a"; g.fillRect(45, 101, 14, 1); g.fillRect(45, 95.6, 14, 1); [[46, 97.6, 3, 3.4], [49.6, 98.4, 2.4, 2.6], [53, 97, 4, 4], [46.4, 92.6, 5, 3], [53, 93.2, 2.6, 2.4], [56, 92.8, 2.4, 2.8]].forEach((b, i) => { g.fillStyle = ["#3d6a38", "#2c5230", "#4d7d42"][i % 3]; g.fillRect(b[0], b[1], b[2], b[3]); });
    // amplifiers
    [[14.6, 1], [52, 1]].forEach((a) => { g.fillStyle = "rgba(12,28,16,.45)"; g.beginPath(); g.ellipse(a[0] + 4.4, 123.6, 6.4, 1.2, 0, 0, 7); g.fill(); g.fillStyle = "#14251b"; g.fillRect(a[0], 108, 9, 15.4); g.fillStyle = "#2d4a31"; g.fillRect(a[0] + .8, 108.7, 7.4, 2.2); g.fillStyle = "#c8ea8c"; g.fillRect(a[0] + 1.6, 109.4, .8, .8); g.fillStyle = "#223c29"; g.beginPath(); g.arc(a[0] + 4.5, 114.6, 2.7, 0, 7); g.fill(); g.beginPath(); g.arc(a[0] + 4.5, 120, 2.5, 0, 7); g.fill(); g.fillStyle = "#0e1b13"; g.beginPath(); g.arc(a[0] + 4.5, 114.6, 1.1, 0, 7); g.arc(a[0] + 4.5, 120, 1, 0, 7); g.fill(); });
    g.strokeStyle = "rgba(18,38,22,.8)"; g.lineWidth = .6; g.beginPath(); g.moveTo(20, 123); g.quadraticCurveTo(27, 128, 31, 125); g.moveTo(55, 123); g.quadraticCurveTo(48, 128, 45, 125); g.stroke();
    g.restore();
    // rolled up door edge and lit frame
    g.fillStyle = "#1a2a26"; g.fillRect(x + 8, 88, 58, 2.6); g.fillStyle = "#b6da84"; g.fillRect(x + 8, 90.6, 58, .5); g.fillStyle = "rgba(182,218,132,.75)"; g.fillRect(x + 7.4, 90, .7, 38); g.fillRect(x + 65.9, 90, .7, 38);
  };
  // small faceless person, feet at x, y. o: a1, a2 arm angles from hanging (0) to up (3), st stride -1..1, bob
  const fig = (g, x, y, s, c, o) => {
    g.save(); g.translate(x, y); g.scale(s, s); g.lineCap = "round"; g.lineJoin = "round"; const b = o.bob || 0, st = o.st || 0, sp = o.sp == null ? 1.7 : o.sp;
    const l1 = Math.max(0, o.up || 0), l2 = Math.max(0, -(o.up || 0)); if (!o.sit) { g.strokeStyle = c[1]; g.lineWidth = 2.7; g.beginPath(); g.moveTo(-1.1, -11 + b); g.lineTo(-sp * .8 - st * 1.4, -5.6 + b * .5 - l1 * .6); g.lineTo(-sp - st * 3.4, -.9 - l1); g.moveTo(1.1, -11 + b); g.lineTo(sp * .8 + st * 1.8, -5.6 + b * .5 - l2 * .6); g.lineTo(sp + st * 3.2, -.9 - l2); g.stroke(); }
    g.fillStyle = c[0]; g.beginPath(); g.moveTo(-3.4, -18.4 + b); g.quadraticCurveTo(0, -20.6 + b, 3.4, -18.4 + b); g.lineTo(2.9, -9.8 + b); g.lineTo(-2.9, -9.8 + b); g.fill();
    if (c[4]) { g.beginPath(); g.moveTo(-2.6, -12 + b); g.lineTo(2.6, -12 + b); g.lineTo(4, -6 + b); g.lineTo(-4, -6 + b); g.fill(); }
    g.strokeStyle = c[0]; g.lineWidth = 1.9; const arm = (d, a, f) => { const ex = d * (3.2 + Math.sin(a) * 4), ey = -17.8 + Math.cos(a) * 4 + b, a2 = a + f; g.beginPath(); g.moveTo(d * 3, -17.8 + b); g.lineTo(ex, ey); const zx = ex + d * Math.sin(a2) * 4, zy = ey + Math.cos(a2) * 4; g.lineTo(zx, zy); g.stroke(); if (o.hand) { g.fillStyle = c[2]; g.beginPath(); g.arc(zx + d * Math.sin(a2) * .7, zy + Math.cos(a2) * .7, 1.05, 0, 7); g.fill(); } };
    arm(-1, o.a1 || .15, o.f1 || 0); arm(1, o.a2 || .15, o.f2 || 0);
    const hx = o.hx || 0; g.fillStyle = c[2]; g.fillRect(-1 + hx * .4, -21 + b, 2, 3); g.beginPath(); g.ellipse(hx, -22.8 + b, 2.3, 2.8, hx * .1, 0, 7); g.fill(); g.fillStyle = c[3]; g.beginPath(); g.ellipse(hx, -23.7 + b, 2.6, 2.3, hx * .1, 0, 7); g.fill(); if (o.bk) { g.beginPath(); g.ellipse(hx, -23.2 + b, 2.5, 1.2 + 1.5 * o.bk, hx * .1, 0, 7); g.fill(); }
    if (c[5] === 1) { g.beginPath(); g.moveTo(hx - 2.6, -24 + b); g.lineTo(hx + 2.6, -24 + b); g.quadraticCurveTo(hx * .6 + 3.3, -19 + b, hx * .4 + 2, -16.6 + b); g.lineTo(hx * .4 - 2, -16.6 + b); g.quadraticCurveTo(hx * .6 - 3.3, -19 + b, hx - 2.6, -24 + b); g.fill(); }
    else if (c[5] === 2) { g.beginPath(); g.arc(hx, -26.6 + b, 1.5, 0, 7); g.fill(); }
    else if (c[5] === 3) { g.fillStyle = c[1]; g.beginPath(); g.ellipse(hx, -24.2 + b, 2.8, 2, 0, 0, 7); g.fill(); g.fillRect(hx - 2.8, -24 + b, 5.6, .9); }
    else if (c[5] === 4) { g.beginPath(); g.arc(hx, -23.8 + b, 3.4, 0, 7); g.fill(); }
    if (o.rim) { g.strokeStyle = o.rim; g.lineWidth = .7; (o.d === 0 ? [-1, 1] : [o.d || 1]).forEach((d) => { g.beginPath(); g.arc(hx, -23.2 + b, 2.8, d > 0 ? -1.7 : -2.9, d > 0 ? .2 : -1.2); g.moveTo(d * .8, -19.9 + b); g.lineTo(d * 3.5, -18.5 + b); g.lineTo(d * 3, -10 + b); g.stroke(); }); }
    g.restore(); };
  const KID = ["#7a4a3e", "#1b2830", "#6b5a4c", "#2a1f1b", false, 0];
  const axe = (g, x, y, s, a, c, long) => { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(a); g.fillStyle = c; g.beginPath(); g.ellipse(-2, .2, 3.6, 2.7, 0, 0, 7); g.ellipse(1.6, 0, 2.4, 2.1, 0, 0, 7); g.fill(); g.fillStyle = "#e9ffc0"; g.fillRect(-2.6, -.6, 1.2, 1.4); g.strokeStyle = "#10211a"; g.lineWidth = 1.1; g.beginPath(); g.moveTo(2, 0); g.lineTo(long, 0); g.stroke(); g.lineWidth = 2; g.beginPath(); g.moveTo(long, 0); g.lineTo(long + 1.6, -.3); g.stroke(); g.restore(); };

  const back = (g, W, H, u, k) => {
    const L = lay(W, u), w = L.w, h = H / u, r = k.rng(77); g.save(); g.scale(u, u);
    g.fillStyle = lin(g, 0, 0, 0, 90, [[0, "#0b151f"], [.35, "#112431"], [.75, "#1f3d48"], [1, "#2b505a"]]); g.fillRect(0, 0, w, h);
    // thin cloud streaks
    for (let i = 0; i < w / 34; i++) { const x = r() * w, y = 26 + r() * 22, l = 30 + r() * 50; g.fillStyle = lin(g, x - l, 0, x + l, 0, [[0, "rgba(96,140,150,0)"], [.5, "rgba(96,140,150,.13)"], [1, "rgba(96,140,150,0)"]]); g.beginPath(); g.ellipse(x, y, l, 1 + r() * 1.4, 0, 0, 7); g.fill(); }
    // far hill covered by the same houses again
    [["#1d3843", 45, 5], ["#152a35", 55, 4]].forEach((c, j) => { const yy = (x) => c[1] + Math.sin(x * .013 + j * 2 + 1) * c[2] + Math.sin(x * .031 + j) * 1.6; g.fillStyle = c[0]; g.beginPath(); g.moveTo(0, 130); for (let x = 0; x <= w + 6; x += 6) g.lineTo(x, yy(x)); g.lineTo(w + 6, 130); g.fill(); for (let x = -4; x < w; x += 11 + j * 3) { const y = yy(x + 4), z = 1 + j * .3; g.fillStyle = c[0]; poly(g, [x - z, y - 3 * z, x + 3 * z, y - 6 * z, x + 7 * z, y - 3 * z]); g.fillRect(x, y - 3.2 * z, 6 * z, 8); g.fillStyle = "rgba(110,155,165,.2)"; g.fillRect(x + 3 * z, y - 6 * z, .5, .5); } });
    // water tower on the hill
    { const x = L.x0 + PITCH + 24; g.strokeStyle = "#142731"; g.lineWidth = 1; g.beginPath(); [-7, -2.4, 2.4, 7].forEach((q) => { g.moveTo(x + q * .8, 42); g.lineTo(x + q * 1.1, 62); }); g.moveTo(x - 6, 48); g.lineTo(x + 7, 56); g.moveTo(x + 6, 48); g.lineTo(x - 7, 56); g.stroke(); g.fillStyle = "#172d38"; g.beginPath(); g.moveTo(x - 9, 33); g.quadraticCurveTo(x, 25, x + 9, 33); g.lineTo(x + 9, 40); g.quadraticCurveTo(x, 47, x - 9, 40); g.fill(); g.fillStyle = "#2c4c57"; g.fillRect(x - 9.6, 39, 19.2, .8); g.fillStyle = "rgba(130,175,180,.2)"; g.fillRect(x - 8, 33, 2, 6); }
    // round trees behind the fences
    for (let x = -10; x < w + 10; x += 7) { const q = 6 + r() * 5; g.fillStyle = r() < .5 ? "#0f1f27" : "#12252c"; g.beginPath(); g.ellipse(x, 84 + r() * 14, q, q * 1.2, 0, 0, 7); g.fill(); }
    g.fillStyle = "#1a2d35"; g.fillRect(0, 104, w, 24); g.fillStyle = "#0f1d25"; for (let x = 0; x < w; x += 3) g.fillRect(x, 104, .6, 24); g.fillStyle = "#33505a"; g.fillRect(0, 103.4, w, 1);
    // lawns
    g.fillStyle = lin(g, 0, 127, 0, 143, [[0, "#13241f"], [1, "#1d342b"]]); g.fillRect(0, 127, w, 16);
    L.hs.forEach((o) => house(g, k, o.x, o.i === 0, o.i));
    for (let i = 0; i < w * 1.6; i++) { const x = r() * w, y = 129 + r() * 13; g.fillStyle = r() < .5 ? "rgba(62,98,74,.4)" : "rgba(8,18,16,.5)"; g.fillRect(x, y, .6, 1.2 + r()); }
    // pavement, kerb, road
    g.fillStyle = "#34474e"; g.fillRect(0, 142, w, 6); g.fillStyle = "#435a61"; g.fillRect(0, 142, w, .7); g.fillStyle = "#17242b"; for (let x = 6; x < w; x += 19) g.fillRect(x, 142, .6, 5); g.fillStyle = "#516a70"; g.fillRect(0, 147, w, 1); g.fillStyle = "#1d2b32"; g.fillRect(0, 148, w, 2);
    g.fillStyle = lin(g, 0, 150, 0, h, [[0, "#1a262d"], [1, "#0f171d"]]); g.fillRect(0, 150, w, h - 150);
    for (let i = 0; i < w * 2.4; i++) { const x = r() * w, y = 150 + r() * (h - 150); g.fillStyle = r() < .55 ? "rgba(98,124,130,.16)" : "rgba(3,7,10,.35)"; g.fillRect(x, y, .8 + r() * 1.2, .5); }
    for (let i = 0; i < w / 70; i++) { const x = r() * w, y = 153 + r() * 12; g.fillStyle = "rgba(6,11,15,.4)"; poly(g, [x, y, x + 24, y - .6, x + 28, y + 4, x - 3, y + 4.6]); g.strokeStyle = "rgba(4,8,11,.6)"; g.lineWidth = .6; g.beginPath(); let a = x + 40, b = 150; g.moveTo(a, b); while (b < h) { a += r() * 9 - 4; b += 2 + r() * 4; g.lineTo(a, b); } g.stroke(); }
    // drives and front walks
    L.hs.forEach((o) => { const x = o.x; g.fillStyle = lin(g, 0, 128, 0, 143, [[0, "#27373e"], [1, "#3a4e55"]]); poly(g, [x + 7, 128, x + 67, 128, x + 71, 147, x + 3, 147]); g.fillStyle = "rgba(12,20,25,.6)"; poly(g, [x + 36.7, 128, x + 37.3, 128, x + 37.4, 147, x + 36.6, 147]); g.fillRect(x + 5, 136, 64, .5); g.fillStyle = "#33464d"; poly(g, [x + 75, 128, x + 86, 128, x + 88, 142.4, x + 76, 142.4]); g.fillStyle = "#4e656b"; g.fillRect(x + 73.6, 126.6, 13.6, 1.6);
      const v = ((o.i % 5) + 5) % 5; if (o.i !== 0 && v !== 1) { if (v === 3) van(g, x); else car(g, x + (v - 2) * 2, ["#38312c", "", "#1e2f39", "", "#3a2830"][v]); }
      if (v === 1) { g.fillStyle = "rgba(3,7,10,.5)"; g.beginPath(); g.ellipse(x + 52, 138.2, 3, .7, 0, 0, 7); g.fill(); g.fillStyle = "#7c4a34"; g.beginPath(); g.arc(x + 51.6, 135.8, 2.4, 0, 7); g.fill(); g.strokeStyle = "rgba(20,14,12,.7)"; g.lineWidth = .4; g.beginPath(); g.moveTo(x + 49.4, 135); g.quadraticCurveTo(x + 51.6, 136.4, x + 53.8, 135); g.stroke(); for (let i = 0; i < 3; i++) { g.strokeStyle = "rgba(150,175,175,.14)"; g.beginPath(); g.ellipse(x + 37, 137, 24 - i * .3, 4.4, 0, Math.PI, 6.28); g.stroke(); } }
      // letter box and bin at the kerb
      g.fillStyle = "rgba(3,7,10,.5)"; g.beginPath(); g.ellipse(x + 95, 142.6, 4, .9, 0, 0, 7); g.fill(); g.fillStyle = "#101b21"; g.fillRect(x + 94, 133, 1.4, 9.6); g.fillStyle = "#5d777d"; g.beginPath(); g.moveTo(x + 91, 134); g.lineTo(x + 91, 130.6); g.quadraticCurveTo(x + 91.2, 128.6, x + 93.4, 128.6); g.lineTo(x + 98.6, 128.6); g.lineTo(x + 98.6, 134); g.fill(); g.fillStyle = "#2a3d45"; g.fillRect(x + 91, 130.8, 2.8, 3.2);
      g.fillStyle = "rgba(3,7,10,.5)"; g.beginPath(); g.ellipse(x + 117, 142.8, 7, 1.1, 0, 0, 7); g.fill(); if (v === 2 || v === 4) { g.fillStyle = "#0d161b"; g.beginPath(); g.ellipse(x + 125.4, 139.8, 3.6, 3.2, 0, 0, 7); g.fill(); poly(g, [x + 124.4, 137, x + 126.6, 137, x + 127, 134.8, x + 124, 134.8]); g.fillStyle = "rgba(130,160,165,.2)"; g.fillRect(x + 123.2, 138, 1.6, .6); } if (v === 0 || v === 3) { g.fillStyle = "#8a4038"; g.fillRect(x + 96.6, 126, .7, 4.4); g.fillRect(x + 96.6, 126, 2.8, 1.6); } g.fillStyle = ["#1f3029", "#27323c", "#33302a", "#1f3029", "#22313a"][v]; poly(g, [x + 111.6, 131, x + 121, 131, x + 120, 142.6, x + 112.6, 142.6]); g.fillStyle = ["#38513f", "#40535f", "#544d40", "#38513f", "#3a505c"][v]; g.fillRect(x + 111, 129.8, 10.6, 1.6); g.fillStyle = "rgba(120,150,125,.25)"; g.fillRect(x + 113, 132, 1, 9.6); });
    garage(g, k, L.x0);
    // power poles and wires
    const P = []; for (let i = -4; i < 5; i++) P.push(L.x0 + 130.5 + i * 268); g.strokeStyle = "#0a1218"; P.forEach((x, i) => { g.lineWidth = .6; if (i) [[-9, 34], [9, 34], [-5, 42]].forEach((a) => { g.beginPath(); g.moveTo(P[i - 1] + a[0], a[1]); g.quadraticCurveTo((P[i - 1] + x) / 2 + a[0], a[1] + 9, x + a[0], a[1]); g.stroke(); }); g.fillStyle = "rgba(3,7,10,.5)"; g.beginPath(); g.ellipse(x, 142.6, 5, 1, 0, 0, 7); g.fill(); g.fillStyle = "#0c151b"; poly(g, [x - 1.2, 26, x + 1.2, 26, x + 1.8, 142.6, x - 1.8, 142.6]); g.fillRect(x - 11, 34.6, 22, 1.6); g.fillRect(x - 7, 42.6, 14, 1.3); g.fillRect(x - 9.6, 32.6, 1.2, 2.4); g.fillRect(x + 8.4, 32.6, 1.2, 2.4); g.fillRect(x + 2, 46, 5, 8.6); g.fillStyle = "rgba(120,155,160,.3)"; g.fillRect(x - 1.6, 60, .6, 82); });
    // near corners
    g.fillStyle = "#070d11"; [[0, 1], [w, -1]].forEach((c) => { for (let i = 0; i < 26; i++) { const a = r(), q = 4 + r() * 4; g.beginPath(); g.ellipse(c[0] + c[1] * a * 34, h - 1 - (1 - a) * r() * 26, q, q * .7, r() * 3, 0, 7); g.fill(); } for (let i = 0; i < 20; i++) { const x = c[0] + c[1] * r() * 42, l = 8 + r() * 16; g.beginPath(); g.moveTo(x - 1.2, h); g.quadraticCurveTo(x, h - l * .6, x + c[1] * (2 + r() * 5), h - l); g.quadraticCurveTo(x + 1, h - l * .5, x + 1.4, h); g.fill(); } });
    g.restore();
  };

  const build = (W, H, u, k, z, key) => {
    const L = lay(W, u), w = L.w, h = H / u, q = z, r = k.rng(12);
    S = { key, L, w, h }; KEEP.unshift(S); KEEP.length = Math.min(KEEP.length, 2);
    const punch = (o) => { o.globalCompositeOperation = "destination-out"; o.fillStyle = "#000"; L.hs.forEach((a) => sil(o, a.x)); for (let i = -4; i < 5; i++) { const x = L.x0 + 130.5 + i * 268; o.fillRect(x - 1.3, 26, 2.6, 80); o.fillRect(x - 11, 34.6, 22, 1.6); o.fillRect(x - 7, 42.6, 14, 1.3); o.fillRect(x + 2, 46, 5, 8.6); } };
    S.haze = make(w, 100, q, (o) => { o.fillStyle = lin(o, 0, 14, 0, 82, [[0, "rgba(70,150,225,0)"], [.6, "rgba(84,160,228,.3)"], [1, "rgba(120,190,240,.5)"]]); o.fillRect(0, 0, w, 100); punch(o); });
    S.clear = make(w, 100, q, (o) => { o.fillStyle = lin(o, 0, 0, 0, 90, [[0, "rgba(8,22,30,.5)"], [.4, "rgba(20,66,66,.3)"], [1, "rgba(150,205,120,.5)"]]); o.fillRect(0, 0, w, 100); for (let i = 0; i < w * .36; i++) { const x = r() * w, y = 10 + r() * 27, a = r(); o.fillStyle = k.col("#e6ffe0", .3 + a * .6 * (1 - (y - 10) / 40)); const z = .6 + a * a * .9; o.fillRect(x, y, z, z); } punch(o); });
    // tiny lit windows on the hill, three lots
    S.far = [0, 1, 2].map(() => make(w, 16, q, (o) => { o.translate(0, -46); for (let i = 0; i < w / 22; i++) { const x = r() * w, y = 47 + Math.floor(r() * 4) * 3.4; o.fillStyle = k.col("#9fd4ff", .45 + r() * .35); o.fillRect(x, y, 1.5, 1.1); } punch(o); }));
    // television light of one house: 60 wide past both sides. Two colours of the same programme.
    S.tv = ["#4f9dff", "#b4e4ff"].map((c, n) => make(130, 130, q, (o) => { o.translate(-40, -52);
      soft(o, k, 105, 110, 40, .8, c, .34); soft(o, k, 111, 74, 22, 1, c, .3);
      o.fillStyle = lin(o, 0, 128, 0, 143, [[0, k.col(c, .42)], [1, k.col(c, .12)]]); poly(o, [90, 128, 120, 128, 132, 142, 84, 142]); o.fillStyle = k.col(c, .13); poly(o, [84, 142, 132, 142, 138, 148, 80, 148]);
      soft(o, k, 106, 158, 26, .5, c, .26);
      const pane = (a, b, e, f) => { const m = lin(o, a, b, a + e, b + f, n ? [[0, "#8fc6ee"], [.55, "#e6f7ff"], [1, "#9fd0f0"]] : [[0, "#2c62b8"], [.6, "#78b8ff"], [1, "#3c78cc"]]); o.fillStyle = m; o.fillRect(a, b, e, f); };
      pane(91, 101, 28, 18); pane(105, 67, 13, 15);
      // curtains, chair and a head in front of the set
      o.fillStyle = "rgba(14,34,66,.55)"; poly(o, [91, 101, 95.4, 101, 93.4, 119, 91, 119]); poly(o, [119, 101, 114.6, 101, 116.6, 119, 119, 119]); poly(o, [105, 67, 107.4, 67, 106.2, 82, 105, 82]); poly(o, [118, 67, 115.6, 67, 116.8, 82, 118, 82]);
      o.fillStyle = "#0c1c30"; o.beginPath(); o.moveTo(96, 119); o.lineTo(96, 114.6); o.quadraticCurveTo(96.4, 112.6, 99, 112.6); o.lineTo(110, 112.6); o.quadraticCurveTo(113, 112.8, 113, 115); o.lineTo(113, 119); o.fill(); [[101, 110.4], [107.4, 111]].forEach((a) => { o.beginPath(); o.ellipse(a[0], a[1], 2, 2.5, 0, 0, 7); o.fill(); }); o.beginPath(); o.ellipse(112, 79.6, 1.9, 2.3, 0, 0, 7); o.fill(); o.fillRect(109, 81.2, 6, .8);
      o.fillStyle = "#38515c"; o.fillRect(99.8, 101, 1, 18); o.fillRect(109.4, 101, 1, 18); o.fillRect(111, 67, 1, 15); o.fillRect(105, 74, 13, .9); o.fillStyle = k.col(c, .7); o.fillRect(89, 120.2, 32, .8);
      // the bushes stay dark against the lit lawn, with a thin lit top
      const rb = k.rng(5); o.globalCompositeOperation = "destination-out"; o.fillStyle = "rgba(0,0,0,.5)"; for (let i = 0; i < 26; i++) { const bx = 91 + rb() * 30, by = 126.5 - rb() * 5; o.beginPath(); o.ellipse(bx, by + .7, 3 + rb() * 2, 2.2 + rb() * 1.6, 0, 0, 7); o.fill(); }
      o.fillStyle = "rgba(0,0,0,.7)"; o.fillRect(91, 128.6, 7.6, 5.4); o.fillRect(94, 134, 1.4, 8.6); o.fillRect(111, 129.8, 10.6, 1.6); poly(o, [111.8, 131.4, 120.9, 131.4, 120, 142.6, 112.6, 142.6]); }));
    // front door standing open with hall light
    S.door = make(80, 90, q, (o) => { o.translate(-40, -80); soft(o, k, 80, 114, 30, 1, "#ffc878", .34); o.fillStyle = lin(o, 0, 102, 0, 128, [[0, "#ffe9b4"], [1, "#e9a95c"]]); o.fillRect(75.6, 102.4, 9.6, 25.6); o.fillStyle = "#b67c46"; o.fillRect(77.4, 106, 3, 5); o.fillStyle = "#1b2a30"; poly(o, [75.6, 102.4, 77.8, 103.6, 77.8, 129.4, 75.6, 128]); o.fillStyle = lin(o, 0, 128, 0, 147, [[0, "rgba(255,206,130,.5)"], [1, "rgba(255,206,130,0)"]]); poly(o, [75.6, 128, 85.2, 128, 92, 147, 72, 147]); o.fillStyle = "#ffe2a4"; o.fillRect(79.4, 100.6, 2.4, 1.1); });
    // green light out of the garage
    S.spill = make(240, 120, q, (o) => { o.translate(83, -72); soft(o, k, 37, 108, 78, .5, "#b4ec70", .3); [[8, 66, 98, -24, .5], [8, 66, 122, -48, .24]].forEach((a) => { o.fillStyle = lin(o, 0, 128, 0, 178, [[0, k.col("#bef07c", a[4])], [.45, k.col("#a0dc64", a[4] * .55)], [1, k.col("#8ccd5a", 0)]]); poly(o, [a[0], 128, a[1], 128, a[2], 178, a[3], 178]); }); });
    // drum kit, middle of the floor at 0,0
    S.kit = make(30, 24, q * 1.5, (o) => { o.translate(15, 22); o.fillStyle = "rgba(12,28,16,.5)"; o.beginPath(); o.ellipse(0, .2, 13, 1.5, 0, 0, 7); o.fill(); o.strokeStyle = "#10211a"; o.lineWidth = .7; o.beginPath(); o.moveTo(-11, 0); o.lineTo(-10, -13); o.moveTo(11, 0); o.lineTo(10, -14); o.moveTo(-12, .4); o.lineTo(-10.6, -4); o.moveTo(12, .4); o.lineTo(10.4, -4); o.stroke(); const dr = (x, y, a, b) => { o.fillStyle = "#1b3a2c"; o.fillRect(x - a, y, 2 * a, b); o.fillStyle = "#e4f9b8"; o.beginPath(); o.ellipse(x, y, a, a * .28, 0, 0, 7); o.fill(); o.fillStyle = "#6f9a58"; o.fillRect(x - a, y + b - .7, 2 * a, .7); }; dr(-4, -12, 3, 3.6); dr(3.6, -12, 3, 3.6); dr(8, -7.4, 3.2, 6); dr(-8, -8.4, 3, 2.6); o.fillStyle = "#183226"; o.beginPath(); o.arc(0, -4.8, 5.4, 0, 7); o.fill(); o.fillStyle = "#cfe9a0"; o.beginPath(); o.arc(0, -4.8, 4.5, 0, 7); o.fill(); o.fillStyle = "#a8cc78"; o.beginPath(); o.arc(0, -4.8, 2, 0, 7); o.fill(); });
    // the neighbours: who, from which door, when, to which place in the street
    // little groups with room between them, an open lane in the middle, nearest the light first
    const tops = ["#22424c", "#55423a", "#2f4658", "#3a4a3c", "#4f3a48", "#284b45", "#5a5442", "#2a3a4c", "#474f52"], N = []; let n = 0;
    const PLACE = [[-15, 151, 1], [14, 149.6, 3], [-25, 153.6, 5], [23, 152, 0], [-10, 163.4, 7], [36, 158.4, 4], [45, 156.4, 5], [-41, 160.6, 3], [15.5, 165, 2], [57, 149.6, 1], [-33, 166.6, 6], [66, 152.6, 2], [-55, 151, 4], [30, 168, 3], [-64, 153.6, 0], [50, 167, 6], [80, 160, 4], [88.4, 158, 5], [-73, 164, 6], [-83, 162, 3], [71, 168, 7], [101, 150.4, 1], [-97, 152, 2], [110, 153.6, 3], [-106, 154.6, 0], [97, 166, 6], [-52, 168, 1], [124, 161, 2], [-118, 163, 4], [133, 159, 5], [142, 151, 0], [-127, 160.6, 5], [118, 168.4, 3], [154, 154, 6]];
    const wide = w > 500 ? 1.14 : 1; let pl = 0;
    L.hs.forEach((o) => { const c = o.i === 0 ? 2 : 4; for (let m = 0; m < c; m++) { const sx = o.x + 80, away = Math.abs(sx - L.gx), stay = away > 200 && (m === 3 || away / (.94 - o.off - .02 - m * .013) > 2300);   // from far off some only come as far as their own kerb
      const P = stay ? [sx - L.gx + [-13, 9, -24, 17][m], [147.5, 146.6, 150.4, 152.6][m], [4, 6, 1, 2][m]] : PLACE[pl++ % PLACE.length], tx = L.gx + P[0] * (stay ? 1 : wide) + (r() - .5) * 1.6, ty = P[1] + (r() - .5), mx = sx + (r() - .5) * 5, my = 144 + r() * 4, d1 = Math.hypot(mx - sx, my - 128), d2 = Math.hypot(tx - mx, ty - my), kid = P[2] !== 7 && n % 7 === 3;
      N.push({ sx, mx, my, tx, ty, d1, d: d1 + d2, d2, t0: o.off + .02 + m * .013, v: 1700 + r() * 500, pose: P[2], c: [tops[(n * 4) % 9], ["#14222b", "#1b2830", "#232a2c", "#1a2036"][(n * 3) % 4], ["#6b5a4c", "#4a3a32", "#7a6858", "#54443a"][(n * 5) % 4], ["#10181d", "#2a1f1b", "#3a3226", "#0f1a20", "#352420"][(n * 3) % 5], n % 5 === 1, [0, 1, 4, 0, 3, 2, 0, 1, 0, 0, 3][n % 11]], s: kid ? .7 : .93 + r() * .14, ph: r() * 6, wild: kid ? .9 : r() }); n++; } });
    // everyone is there before the song ends
    N.forEach((a) => { const end = Math.min(.95, a.t0 + a.d / a.v); a.len = end - a.t0; }); S.N = N;
  };

  SC["american-idiot"] = {
    cd: "green-day-american-idiot", song: /^american idiot/i, back,
    move(g, W, H, u, k, t, p) {
      const T = g.getTransform(), res = k.cl(Math.hypot(T.a, T.b) * u, 1.5, 4.5), key = W + "|" + H + "|" + u + "|" + res.toFixed(2); if (!S || S.key !== key) { S = KEEP.find((c) => c.key === key); if (!S) build(W, H, u, k, res, key); }
      const { L, w, N } = S, x0 = L.x0, gx = L.gx, b = k.beat(t, 93), sw = Math.sin(t * Math.PI * 93 / 60), full = k.ease((p - .1) / .8), on = 1 - full; b.hit = Math.pow(.5 + .5 * Math.cos(b.f * Math.PI * 2), 2);   // swells into the beat, no jump
      g.save(); g.scale(u, u);
      const img = (c, x, y, a, ww, hh) => { if (a > .004) { g.globalAlpha = k.cl(a, 0, 1); g.drawImage(c, x, y, ww, hh); g.globalAlpha = 1; } };
      // one programme on every set: slow swells, never a flash
      const f = .8 + .12 * Math.sin(t * 2.3) + .08 * Math.sin(t * 4.1 + 1), pale = k.cl(.42 + .34 * Math.sin(t * 1.3 + Math.sin(t * .7) * 1.4) + .14 * Math.sin(t * 3.7), 0, 1);
      img(S.haze, 0, 0, on * (.75 + .2 * f), w, 100); img(S.clear, 0, 0, full * .95, w, 100);
      S.far.forEach((c, i) => img(c, 0, 46, (1 - k.ease((p - .2 - i * .22) / .16)) * f, w, 16));
      L.hs.forEach((o) => { const z = (p - o.off) / .02, a = 1 - k.ease(z), d = k.ease(z - .3); if (a > 0) { img(S.tv[0], o.x + 40, 52, a * f, 130, 130); img(S.tv[1], o.x + 40, 52, a * f * pale * .8, 130, 130); } if (d > 0) img(S.door, o.x + 40, 80, d, 80, 90); });
      const pw = .5 + .42 * full + .08 * b.hit; img(S.spill, x0 - 83, 72, pw, 240, 120);
      // the band
      const E = .55 + .45 * full, lx = gx + sw * 1.6, dk = ["#14281f", "#0e1d18", "#1d3326", "#0a1512"], rim = "#dcffa2", hit = b.hit * E;
      soft(g, k, lx, 97, 20, .9, "#efffb8", .34 + .12 * b.hit);
      const da = Math.abs(sw); fig(g, gx, 127, .84, dk, { bob: -4.6 + hit * .7, hx: sw * .5, a1: .9 + da * 1.1 * E, f1: .7, a2: .9 + (1 - da) * 1.1 * E, f2: .7, rim, d: 0 });
      g.strokeStyle = "#f0ffd0"; g.lineWidth = .6; g.beginPath(); g.moveTo(gx - 8, 111 - da * 5 * E); g.lineTo(gx - 4, 112); g.moveTo(gx + 8, 111 - (1 - da) * 5 * E); g.lineTo(gx + 4, 112); g.stroke();
      g.drawImage(S.kit, gx - 15, 103, 30, 24);
      [[-10, 111.6, 1], [10, 110.6, -1]].forEach((c, i) => { g.save(); g.translate(gx + c[0], c[1]); g.rotate(c[2] * .14 + Math.sin(t * 9 + i) * .1 * b.hit); g.fillStyle = "#f1ffc4"; g.beginPath(); g.ellipse(0, 0, 4.4, .8, 0, 0, 7); g.fill(); g.restore(); });
      const jump = Math.max(0, Math.sin(b.f * Math.PI)) * 2.6 * k.ease((p - .55) / .3);
      [[gx - 16.5, 126.6, 0], [gx + 17, 126.8, 1]].forEach((a, i) => { g.fillStyle = "rgba(12,30,16,.5)"; g.beginPath(); g.ellipse(a[0], a[1], 5.4, 1, 0, 0, 7); g.fill(); const y = a[1] - (i ? jump : jump * .35), str = Math.sin(t * Math.PI * 93 / 30 + i) * .3, bb = hit * .9; fig(g, a[0], y, 1.05, dk, i ? { sp: 3.6, bob: bb, a1: .8, f1: .9 + str, a2: 1.15, f2: .6, hx: sw * .7, rim, d: -1 } : { sp: 3.4, bob: bb, a1: 1.1, f1: .5, a2: .6 + str * .5, f2: -1.6 + str, hx: 1.1, rim, d: 1 }); axe(g, a[0] + (i ? -.6 : .8), y - 12.6 + bb, 1.05, i ? -.34 + sw * .05 : Math.PI + .36 - sw * .05, i ? "#7c3b36" : "#d5e6c0", i ? 13.5 : 11.5); });
      g.strokeStyle = "#0e1d18"; g.lineWidth = .8; g.beginPath(); g.moveTo(gx - 11.6, 127); g.lineTo(gx - 11.6, 105.4); g.lineTo(gx - 14, 103.4); g.moveTo(gx - 14, 127.2); g.lineTo(gx - 9.2, 127.2); g.stroke();
      // work lamp on its cable
      g.strokeStyle = "#0e1d18"; g.lineWidth = .7; g.beginPath(); g.moveTo(gx, 90); g.lineTo(lx, 92); g.stroke(); g.save(); g.translate(0, -2.2); g.fillStyle = "#17301f"; poly(g, [lx - 1.2, 94, lx + 1.2, 94, lx + 4.4, 97.4, lx - 4.4, 97.4]); g.fillStyle = "#fbffe2"; g.beginPath(); g.ellipse(lx, 97.6, 3.4, 1.2, 0, 0, 7); g.fill(); g.restore();
      // moths round the light, outside
      g.fillStyle = "#e8ffc0"; for (let i = 0; i < 6; i++) { const a = t * (.9 + i * .17) + i * 2; g.globalAlpha = .35 + .3 * Math.sin(t * 7 + i); g.fillRect(gx + Math.sin(a) * (14 + i * 4), 84 + Math.sin(a * 1.7 + i) * 6 + i, .9, .9); } g.globalAlpha = 1;
      // people coming out
      const V = []; for (const a of N) { const m = (p - a.t0) / a.len; if (m <= 0) continue; const s = Math.min(1, m) * a.d, e = Math.min(1, s / a.d1), q = k.cl((s - a.d1) / a.d2, 0, 1); V.push([a.sx + (a.mx - a.sx) * e + (a.tx - a.mx) * q, 128 + (a.my - 128) * e + (a.ty - a.my) * q, a, s, m >= 1, Math.min(1, m * 14)]); }
      V.sort((a, c) => a[1] - c[1]);
      for (const [x, y, a, s, , al] of V) { if (x < -14 || x > w + 14) continue; const z = a.s * (.86 + (y - 128) * .0095), near = k.cl(1 - Math.abs(x - gx) / 150, 0, 1), dx = (x - gx) * .1 * near, ln = near * 11;
        // go: walking 1, standing 0. They slow into their place, then the music gets them.
        const go = k.ease((a.d - s) / 12), here = k.ease((p - a.t0 - a.len) / .03), hot = here * k.ease((p - .35) / .4), P = a.pose, up = a.wild > .3 || P === 7 ? hot : hot * .5, sg = a.ph > 3 ? 1 : -1, q = Math.cos(b.f * Math.PI * 2 - a.wild * .7), hop = P === 7 || a.wild < .55 ? 0 : hot * k.ease((p - .5) / .3) * Math.pow(.5 - .5 * q, 2) * (1.6 + a.wild * 2.2);
        if (al < 1) g.globalAlpha = al; g.fillStyle = "rgba(3,8,8,.42)"; g.beginPath(); if (near > 0) { g.moveTo(x - 3 * z, y); g.lineTo(x + 3 * z, y); g.lineTo(x + 3.6 * z + dx, y + ln * .65); g.quadraticCurveTo(x + dx * 1.2, y + ln, x - 3.6 * z + dx, y + ln * .65); g.closePath(); } g.moveTo(x + (5 - hop * .4) * z, y); g.ellipse(x, y, (5 - hop * .4) * z, 1.1, 0, 0, 7); g.fill();
        const w1 = s * .42 + a.ph, st = Math.sin(w1) * go, sway = Math.sin(t * Math.PI * 93 / 60 + a.ph), o = { st: st * .8, up: Math.cos(w1) * 1.3 * go, sp: 1.7 + here * (.3 + a.wild * .9), bob: -Math.abs(st) * .5 + here * (.25 + hot * .75) * (.5 + .5 * q) * (.7 + a.wild), hand: 1, bk: k.cl((s - a.d1) / 14, 0, 1), rim: k.col("#c4f584", (.2 + near * .7) * k.cl(Math.abs(x - gx) / 6, .2, 1)), d: x > gx ? -1 : 1, hx: here * sway * (.3 + a.wild * .5) + go * k.cl((a.tx - a.sx) / 40, -1, 1) * .7 * k.cl((s - a.d1) / 14, 0, 1), a1: .2 + st * .4, a2: .2 - st * .4, f1: .1, f2: .1 };
        const set = (i, m, A, F) => { const K = "a" + i, G = "f" + i; o[K] += (A - o[K]) * m; o[G] += (F - o[G]) * m; }, one = sg > 0 ? 1 : 2, two = 3 - one;
        if (P === 7) { set(1, 1, .8, 1.75); set(2, 1, .8, 1.75); }
        else if (P === 1) { set(1, here, .75, -1.65); set(2, here, .75, -1.65); set(one, up, 2.6 + .3 * q, .3); }                                  // hands on hips, then a fist
        else if (P === 2) { set(1, here, .5, -1); set(2, here, .5, -1); set(1, up, 2.2, 1.35 + .5 * q); set(2, up, 2.2, 1.35 + .5 * q); }              // claps over the head
        else if (P === 3) { set(one, here, .35, -.8); set(1, up, 2.45 + .22 * sway, .35); set(2, up, 2.45 - .22 * sway, .35); }                       // both arms swaying
        else if (P === 4) { set(2, here, 1.05, .15); set(1, here, .3, -.5); set(1, up, 2.5 + .25 * q, .5); }                                     // arm round the one on the right
        else if (P === 5) { set(1, here, .9, .05); set(2, up, 2.3 + .3 * q, .6); }                                                             // and back
        else if (P === 6) { set(1, here, .45, -.9); set(2, here, .45, -.9); set(one, up, 1.1 + .3 * q, 1.2 + .5 * sway); set(two, up, .9 - .3 * q, 1 - .5 * sway); }   // dances with bent arms
        else { set(1, here, .4, -.8); set(two, here, .3, .2); set(one, up, 1.5 + .3 * q, 1.3); }
        const Y = y - hop * z; fig(g, x, Y, z, a.c, o);
        if (P === 7) { const v = up * (2.3 + .3 * sway); fig(g, x + o.hx * .5 * z, Y - (13.4 - o.bob) * z, z * .64, KID, { sit: 1, hand: 1, bk: o.bk, rim: o.rim, d: o.d, hx: sway * .5 * here, a1: Math.max(.5, v), f1: .3, a2: Math.max(.5, up * (2.3 - .3 * sway)), f2: .3 }); }
        if (al < 1) g.globalAlpha = 1; }
      g.restore();
    }
  };
}
