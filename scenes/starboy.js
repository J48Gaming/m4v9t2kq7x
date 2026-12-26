// Original drawing; no cover art, logos, characters or lyrics.
{
  // lengths in units of u. Glass house on a canyon edge above a city at night: red neon early, electric blue by the end.
  let S = null, key = "";
  const RED = "#ff2742", BLU = "#2f7dff", TAU = Math.PI * 2;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.ceil(w * q); c.height = Math.ceil(h * q); const g = c.getContext("2d"); g.scale(q, q); f(g); c.w = w; c.h = h; return c; };
  const put = (g, c, x, y, a) => { if (a <= .003) return; g.globalAlpha = Math.min(1, a); g.drawImage(c, x, y, c.w, c.h); g.globalAlpha = 1; };
  const lin = (g, x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach((s) => q.addColorStop(s[0], s[1])); return q; };
  const poly = (g, a) => { g.beginPath(); a.forEach((v, i) => i ? g.lineTo(v[0], v[1]) : g.moveTo(v[0], v[1])); g.closePath(); };
  const place = (W, H, u) => { const w = W / u, h = H / u, wide = Math.max(0, Math.min(1, (w - 390) / 430)); return { w, h, hx: 26 + wide * 150, cx: w * (.8 - wide * .06), wide }; };

  // palm crown, centre 0,0
  const crown = (g, k, seed) => {
    const r = k.rng(seed);
    for (let i = 0; i < 13; i++) {
      const a = -Math.PI / 2 + (i - 6) * .4 + (r() - .5) * .2, L = 17 + r() * 6, dx = Math.cos(a), dy = Math.sin(a), ex = dx * L, ey = dy * L * .62 + 7, mx = dx * L * .55, my = dy * L * .75 - 4;
      g.strokeStyle = i % 3 ? "#07070f" : "#121327"; g.lineWidth = .9; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(mx, my, ex, ey); g.stroke(); g.lineWidth = .55;
      for (let s = .16; s < 1; s += .055) { const x = 2 * s * (1 - s) * mx + s * s * ex, y = 2 * s * (1 - s) * my + s * s * ey, l = 5.5 * Math.sin(Math.PI * Math.min(1, s * .8 + .2)) + 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx * 2.6 - 1, y + l); g.moveTo(x, y); g.lineTo(x + dx * 3.4 + 1, y + l * .7); g.stroke(); }
    }
    g.fillStyle = "#07070f"; g.beginPath(); g.arc(0, 1, 2, 0, 7); g.fill();
  };
  const trunk = (g, x, y0, y1, b) => { g.fillStyle = lin(g, x - 2, 0, x + 3, 0, [[0, "#05050c"], [1, "#191a33"]]); g.beginPath(); g.moveTo(x - 1.7, y0); g.quadraticCurveTo(x + b - 1.2, (y0 + y1) / 2, x + b - .9, y1); g.lineTo(x + b + .9, y1); g.quadraticCurveTo(x + b + 1.2, (y0 + y1) / 2, x + 1.9, y0); g.fill(); };
  const agave = (g, x, y, s, hi) => { for (let i = -4; i <= 4; i++) { const a = i * .33, ex = x + Math.sin(a) * s, ey = y - Math.cos(a) * s * .85; g.fillStyle = i % 2 ? "#070913" : hi; g.beginPath(); g.moveTo(x - 1.6, y); g.quadraticCurveTo(x + Math.sin(a) * s * .4 - 1.4, y - s * .5, ex, ey); g.quadraticCurveTo(x + Math.sin(a) * s * .5 + 1.6, y - s * .35, x + 1.6, y); g.fill(); } };

  // low black car facing left, ground at y 0, x 0..78
  const car = (g, k) => {
    g.fillStyle = "rgba(0,0,0,.6)"; g.beginPath(); g.ellipse(39, .4, 41, 2.8, 0, 0, 7); g.fill();
    const body = () => { g.beginPath(); g.moveTo(1, -4); g.quadraticCurveTo(.5, -7.4, 5, -9); g.quadraticCurveTo(14, -12.4, 23, -13); g.quadraticCurveTo(32, -18.6, 40, -19); g.quadraticCurveTo(50, -19, 63, -14); g.lineTo(74, -13.6); g.quadraticCurveTo(77.4, -11, 77, -6); g.lineTo(75, -2.8); g.lineTo(4, -2.4); g.closePath(); };
    body(); g.fillStyle = lin(g, 0, -19, 0, -2, [[0, "#30355c"], [.35, "#181b34"], [.55, "#0b0c1a"], [1, "#04040a"]]); g.fill();
    g.save(); body(); g.clip();
    g.fillStyle = "rgba(120,150,255,.16)"; poly(g, [[4, -8.4], [24, -11.4], [74, -11.6], [74, -10.8], [24, -10.4]]); g.fill();
    g.fillStyle = "rgba(0,0,0,.55)"; poly(g, [[27, -6.4], [54, -8.2], [56, -4.6], [30, -4]]); g.fill();
    g.strokeStyle = "rgba(0,0,0,.7)"; g.lineWidth = .5; g.beginPath(); g.moveTo(30, -12.6); g.quadraticCurveTo(28, -8, 30, -3.4); g.moveTo(51, -13); g.quadraticCurveTo(52, -8, 49, -3.6); g.stroke(); g.restore();
    g.fillStyle = lin(g, 26, -18, 56, -12, [[0, "#6d86d8"], [.3, "#27305c"], [.7, "#0c0f22"], [1, "#3a4682"]]); g.beginPath(); g.moveTo(26, -13); g.quadraticCurveTo(33, -17.6, 40, -17.9); g.quadraticCurveTo(48, -17.8, 57, -14.1); g.lineTo(52, -13.2); g.closePath(); g.fill();
    g.fillStyle = "#0a0b18"; poly(g, [[40, -18], [41.4, -18], [43.4, -13], [41.8, -13]]); g.fill(); g.beginPath(); g.ellipse(28, -13.4, 1.8, 1, 0, 0, 7); g.fill();
    g.strokeStyle = "rgba(190,205,255,.75)"; g.lineWidth = .55; g.beginPath(); g.moveTo(6, -9.4); g.quadraticCurveTo(14, -12.6, 23, -13.1); g.quadraticCurveTo(32, -18.7, 40, -19); g.quadraticCurveTo(50, -19, 63, -14); g.lineTo(74, -13.6); g.stroke();
    for (const x of [14.5, 61.5]) { g.fillStyle = "#020206"; g.beginPath(); g.arc(x, -5.8, 7, 0, 7); g.fill(); g.fillStyle = "#0b0c16"; g.beginPath(); g.arc(x, -5.8, 5.9, 0, 7); g.fill(); g.strokeStyle = "#59638f"; g.lineWidth = .6; g.beginPath(); g.arc(x, -5.8, 4.2, 0, 7); g.stroke(); }
  };

  // a neighbour's low house on the slope: terrace, lit glass, roof slab, garden light, a cypress or two. x left, y ground
  const home = (g, k, x, y, z, i, r) => {
    const c = ["#ffc79c", "#a9c0ff", "#ffb0a0"][i % 3], l = 11 + r() * 5, f = i % 2 ? 1 : -1;
    g.save(); g.translate(x, y); g.scale(z, z);
    g.save(); g.translate(l / 2, 1); g.scale(1.9, .55); k.glow(g, 0, 0, 9, c, .34); g.restore();
    g.fillStyle = "#04050d"; for (const q of [-3.4, l + 2.6, l + 4.8]) { const t = 5 + r() * 3.5; g.beginPath(); g.moveTo(q - 1.1, .6); g.quadraticCurveTo(q - 1.3, -t * .5, q, -t); g.quadraticCurveTo(q + 1.3, -t * .5, q + 1.1, .6); g.fill(); }
    g.fillStyle = "#1d2042"; g.fillRect(0, -4.4, l, 4.6); g.fillStyle = lin(g, 0, -3.8, 0, 0, [[0, k.mix(c, "#ffffff", .25, .95)], [1, k.col(c, .5)]]); g.fillRect(f > 0 ? 1 : 3.6, -3.7, l - 4.6, 3.5);
    g.fillStyle = "#14152c"; for (let q = f > 0 ? 3.2 : 5.8; q < l - 1.6; q += 2.4) g.fillRect(q, -3.7, .4, 3.5);
    g.fillStyle = "#3b4075"; g.fillRect(-1.2, -5, l + 2.4, .9); g.fillStyle = "#6d77b6"; g.fillRect(-1.2, -5.1, l + 2.4, .3); g.fillStyle = "#2a2d56"; g.fillRect(-2, 0, l + 4, .9); g.fillStyle = "#070812"; g.fillRect(-2, .9, l + 4, 1.1);
    g.restore();
  };

  // everything near: hills, ground, house. Opaque, also used to cut the sky layers
  const near = (g, k, P) => {
    const { w, h, hx, wide } = P, r = k.rng(77);
    const ridge = (x0, x1, top, c0, c1, hs) => { const f = []; for (let x = x0; x <= x1 + 3; x += 3) f.push([x, top(x) + Math.sin(x * .31) * .7 + r() * 1.6]); poly(g, [[x0, h], ...f, [x1 + 3, h]]); g.fillStyle = lin(g, 0, 92, 0, h, [[0, c0], [1, c1]]); g.fill(); for (let i = 0; i < (x1 - x0) * .7; i++) { const x = x0 + r() * (x1 - x0), y = top(x) + 4 + r() * 40; g.fillStyle = r() < .5 ? "rgba(3,4,12,.6)" : "rgba(60,66,120,.2)"; g.beginPath(); g.ellipse(x, y, 2 + r() * 4, 1 + r() * 1.4, 0, 0, 7); g.fill(); } for (let i = 0; i < hs; i++) { const n = (x1 - x0 - 26) / hs, x = x0 + 10 + (i + .2 + r() * .6) * n; if (x > hx - 24 && x < hx + 215) continue; home(g, k, x, Math.min(top(x) + 9 + (i * 7 % 13) + r() * 3, x > hx ? 157 + 6 * Math.min(Math.sin((x - hx) * .021 + 1), Math.sin((x + 16 - hx) * .021 + 1)) : 999), .8 + r() * .35, i, r); } };
    ridge(-3, hx + 60, (x) => 138 - 48 * Math.exp(-Math.pow((x - hx * .32) / (60 + wide * 40), 2)), "#191731", "#080915", 3 + wide * 5);
    ridge(hx + 270, w, (x) => 150 - (26 + wide * 10) * k.ease((x - hx - 300) / (w - hx - 290)) - 3 * Math.sin(x * .045), "#151735", "#080a18", 2 + Math.round(wide * 7));
    ridge(hx + 230, w, (x) => 160 + 6 * Math.sin((x - hx) * .021 + 1) , "#0f1128", "#04050d", 0);
    // rock under the pool
    const rk = [[hx + 196, h], [hx + 196, 150], [hx + 294, 152], [hx + 299, 159], [hx + 308, 163], [hx + 311, 171], [hx + 326, 176], [hx + 332, h]]; poly(g, rk); g.fillStyle = lin(g, hx + 200, 0, hx + 330, 0, [[0, "#080914"], [.6, "#151734"], [1, "#23264c"]]); g.fill();
    g.save(); g.clip(); for (let i = 0; i < 46; i++) { const x = hx + 200 + r() * 130, y = 156 + r() * 26, l = 5 + r() * 14; g.fillStyle = r() < .5 ? "rgba(2,3,9,.55)" : "rgba(92,104,176,.17)"; poly(g, [[x, y], [x + l, y - 1.5 - r() * 2], [x + l * .8, y + 1 + r() * 3]]); g.fill(); } g.restore();
    // drive
    const dr = [[-2, 139], [hx + 206, 139], [hx + 212, 152], [hx + 236, h + 1], [-2, h + 1]]; poly(g, dr); g.fillStyle = lin(g, 0, 139, 0, h, [[0, "#1c1c38"], [.35, "#121329"], [1, "#070812"]]); g.fill();
    g.save(); g.clip(); g.strokeStyle = "rgba(120,132,214,.11)"; g.lineWidth = .6; for (const y of [143, 148, 155, 165]) { g.beginPath(); g.moveTo(-2, y); g.lineTo(hx + 240, y); g.stroke(); } for (let i = -12; i < 14; i++) { const x = hx + 110 + i * 26; g.beginPath(); g.moveTo(x, 139); g.lineTo(x + (x - hx - 110) * .55, h); g.stroke(); } for (let i = 0; i < 150; i++) { g.fillStyle = "rgba(150,160,230,.09)"; g.fillRect(r() * (hx + 230), 141 + r() * 40, 1 + r() * 5, .5); } g.restore();
    g.fillStyle = "#282b52"; poly(g, [[hx + 210, 150], [hx + 213, 150], [hx + 239, h], [hx + 234, h]]); g.fill();
    // garden wall and hedges to the left, on the drive line
    if (hx > 20) { g.fillStyle = lin(g, 0, 128, 0, 141, [[0, "#2b2b4f"], [1, "#12132a"]]); g.fillRect(-2, 129, hx + 16, 11.5); g.fillStyle = "#4a4c80"; g.fillRect(-2, 128.4, hx + 16, 1); for (let x = 2; x < hx + 8; x += 23) { g.fillStyle = "#0c0d1c"; g.fillRect(x, 130, .6, 10); } for (let x = -2; x < hx + 4; x += 4) { g.fillStyle = r() < .5 ? "#0b0c1b" : "#10122a"; g.beginPath(); g.ellipse(x, 128, 4, 2 + r() * 4, 0, 0, 7); g.fill(); } }
    // pool deck: slab with the water let into it
    poly(g, [[hx + 184, 139], [hx + 286, 139], [hx + 298, 150], [hx + 208, 150]]); g.fillStyle = lin(g, hx + 184, 0, hx + 298, 0, [[0, "#26284e"], [1, "#3a4078"]]); g.fill();
    g.fillStyle = lin(g, 0, 150, 0, 156, [[0, "#383d72"], [1, "#14162e"]]); poly(g, [[hx + 208, 150], [hx + 298, 150], [hx + 296, 156], [hx + 210, 156]]); g.fill();
    poly(g, [[hx + 206, 141.4], [hx + 284, 141.4], [hx + 294, 149], [hx + 217, 149]]); g.fillStyle = lin(g, 0, 141, 0, 149, [[0, "#0d2a66"], [1, "#1c56b4"]]); g.fill();
    // house, x from hx, ground 140
    g.save(); g.translate(hx, 0);
    g.fillStyle = "rgba(0,0,0,.5)"; poly(g, [[20, 140], [196, 140], [204, 146], [10, 146]]); g.fill();
    // lower floor, set back
    g.fillStyle = "#0b0c1c"; g.fillRect(28, 110, 146, 30); g.fillStyle = lin(g, 0, 111, 0, 140, [[0, "#1d2450"], [1, "#10132c"]]); g.fillRect(86, 111, 86, 28.5);
    g.fillStyle = "#0b0e22"; poly(g, [[86, 139.5], [92, 134], [166, 134], [172, 139.5]]); g.fill(); g.fillStyle = "#222b60"; g.fillRect(92, 113, 74, 21);
    g.fillStyle = "#0a0c1e"; for (let i = 0; i < 4; i++) g.fillRect(96, 116 + i * 4.4, 22, .7); for (let i = 0; i < 15; i++) { g.fillStyle = ["#4b3560", "#32437e", "#5a6db0"][i % 3]; const y = Math.floor(i / 5); g.fillRect(97 + (i % 5) * 4.1, 117 + y * 4.4, 1.2 + r() * 1.8, 3.4); }
    g.fillStyle = "#070814"; g.beginPath(); g.moveTo(126, 139); g.lineTo(126, 129); g.quadraticCurveTo(134, 126, 141, 129.5); g.lineTo(152, 129.5); g.lineTo(152, 131.5); g.lineTo(127.5, 132); g.lineTo(127.5, 139); g.fill(); g.fillRect(149, 131, 1, 8); poly(g, [[128, 128], [140, 118.6], [141, 119], [131, 128.6]]); g.fill(); g.fillRect(118, 134, 6, 1); g.fillRect(120.4, 134, 1, 5); // grand piano, stool
    g.fillStyle = "#272a50"; g.fillRect(30, 111, 30, 28.5); for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? "#1a1c3a" : "#33365f"; g.fillRect(30 + i * 3, 111, 2.6, 28.5); } g.fillStyle = "#0a0b19"; g.fillRect(40, 116, 12, 24); g.fillStyle = "#8894d8"; g.fillRect(49.4, 124, .7, 8); g.fillStyle = "#454a80"; g.fillRect(37, 139, 18, 1.6);
    // upper box: back wall seen through the glass
    g.fillStyle = "#14132a"; g.fillRect(0, 77, 208, 34); g.fillStyle = lin(g, 0, 81, 0, 107, [[0, "#3a1c3c"], [1, "#1c1229"]]); g.fillRect(2, 81, 204, 26);
    g.fillStyle = "#472244"; g.fillRect(6, 83, 50, 19); g.fillRect(92, 83, 104, 19); g.fillStyle = "#160e22"; poly(g, [[2, 107], [6, 102], [56, 102], [60, 107]]); g.fill(); poly(g, [[86, 107], [92, 102], [196, 102], [206, 107]]); g.fill();
    g.fillStyle = "#100a1a"; g.fillRect(8, 99.4, 30, 5); g.fillRect(7, 94, 2.4, 11); g.fillStyle = "#6b3354"; g.fillRect(10, 97.6, 26, 2.4); g.fillStyle = "#a05a78"; g.fillRect(10.4, 96.2, 6, 2); // bed
    g.fillStyle = "#1c0f24"; g.fillRect(101, 86, 22, 11); g.fillStyle = "#7c2f4e"; g.fillRect(102, 87, 20, 9); g.fillStyle = "#c04a5c"; g.beginPath(); g.arc(115, 91.4, 3.2, 0, 7); g.fill(); g.fillStyle = "#33204a"; poly(g, [[102, 96], [109, 90.4], [117, 96]]); g.fill(); // painting
    g.fillStyle = "#0d0814"; g.fillRect(98, 100, 34, 4.4); g.fillRect(98, 96.6, 3, 8); g.fillRect(129, 96.6, 3, 8); g.fillRect(101, 96.8, 28, 3.6); g.fillRect(138, 102.6, 12, .8); g.fillRect(140, 103, .8, 3); g.fillRect(147, 103, .8, 3); // sofa, table
    g.fillRect(153.6, 87, .7, 18.6); g.fillRect(151.6, 105, 4.6, .8); g.fillStyle = "#ffd9c0"; poly(g, [[151.4, 88.6], [152.8, 84.6], [155.2, 84.6], [156.6, 88.6]]); g.fill();
    // slabs, mullions, core
    g.fillStyle = lin(g, 0, 0, 208, 0, [[0, "#34365f"], [1, "#565c98"]]); g.fillRect(-4, 77, 216, 3.6); g.fillRect(-2, 107, 212, 4); g.fillStyle = "#8b95d6"; g.fillRect(-4, 76.7, 216, .7); g.fillStyle = "#0a0b1a"; g.fillRect(-4, 80, 216, .8); g.fillRect(-2, 110.4, 212, .8);
    g.fillStyle = "#0a0a18"; for (const x of [0, 19.5, 39, 58, 86, 110, 134, 158, 182, 205.6]) g.fillRect(x, 80.6, 1, 26.6); for (const x of [86, 107, 128, 150, 172]) g.fillRect(x, 111, 1, 29);
    g.fillStyle = "rgba(170,190,255,.07)"; for (const x of [4, 90, 138, 164]) { poly(g, [[x + 10, 81], [x + 17, 81], [x + 7, 107], [x, 107]]); g.fill(); } poly(g, [[112, 111], [122, 111], [112, 140], [102, 140]]); g.fill();
    g.fillStyle = lin(g, 60, 0, 86, 0, [[0, "#25274c"], [.7, "#3b3f70"], [1, "#5a619e"]]); g.fillRect(60, 66, 26, 74); g.fillStyle = "#717bbc"; g.fillRect(59, 65, 28, 1.6); g.fillStyle = "rgba(8,9,24,.45)"; for (let y = 73; y < 140; y += 7.5) g.fillRect(60, y, 26, .5); for (let y = 75; y < 140; y += 15) { g.fillRect(66, y + 1, .9, .9); g.fillRect(79, y + 1, .9, .9); }
    g.fillStyle = "#4a5088"; g.fillRect(200, 111, 1.8, 28.6); g.fillStyle = "#1a1c38"; g.fillRect(198.8, 111, 1.2, 28.6);
    // rail on the glass balcony, loungers by the pool
    g.fillStyle = "rgba(150,175,255,.12)"; g.fillRect(186, 98, 24, 9); g.fillStyle = "#6670ac"; g.fillRect(186, 97.6, 24.4, .6);
    g.fillStyle = "rgba(140,170,255,.1)"; g.fillRect(210, 131, 76, 8); g.fillStyle = "#5a65a4"; g.fillRect(210, 130.7, 76, .5); for (let x = 210; x < 288; x += 19) g.fillRect(x, 131, .5, 8);
    for (const x of [218, 246]) {
      g.fillStyle = "rgba(2,3,10,.6)"; g.beginPath(); g.ellipse(x + 9, 141, 11, .8, 0, 0, 7); g.fill();
      g.fillStyle = "#0b0c1c"; for (const q of [1.5, 11.5]) g.fillRect(x + q, 137.6, .9, 3.4); g.strokeStyle = "#0b0c1c"; g.lineWidth = .7; g.beginPath(); g.moveTo(x + 17.4, 133); g.lineTo(x + 16.4, 141); g.stroke();
      g.fillStyle = "#5b6cb8"; poly(g, [[x, 137], [x + 12, 137], [x + 18.6, 130.6], [x + 19.4, 131.4], [x + 12.8, 138.4], [x, 138.4]]); g.fill();
      g.fillStyle = "#c3d2ff"; poly(g, [[x, 136], [x + 11.6, 136], [x + 18, 129.8], [x + 18.9, 130.8], [x + 12.2, 137.2], [x, 137.2]]); g.fill(); g.fillStyle = "#f0f4ff"; poly(g, [[x + 15.4, 131.6], [x + 18, 129.1], [x + 18.9, 130.1], [x + 16.4, 132.6]]); g.fill();
    }
    g.save(); g.translate(241.2, 135.4); k.glow(g, 0, 0, 7, "#ffc79c", .6); g.fillStyle = "#0b0c1c"; g.fillRect(-2.2, 1.6, 4.4, .7); g.fillRect(-.3, 2, .6, 3.6); g.fillStyle = "#ffe2c4"; g.fillRect(-.8, -.8, 1.6, 2.4); g.restore();
    g.restore();
    agave(g, hx + 304, 164, 9, "#1c2148"); agave(g, hx + 228, 172, 11, "#161a3a"); agave(g, hx + 262, 178, 13, "#141735"); agave(g, hx + 318, 177, 8, "#1c2148"); agave(g, 6, 180, 20, "#0f1228"); agave(g, 28, h + 5, 15, "#0f1228");
    for (let i = 0; i < 9 + wide * 26; i++) agave(g, hx + 345 + r() * (w - hx - 340), 170 + r() * 12, 5 + r() * 9, "#10132a");
    agave(g, w - 8, h + 3, 24, "#0d1026"); agave(g, w - 36, h + 5, 16, "#0d1026");
  };

  // light of one neon colour on the house, relative to hx - 60, y 40
  const strip = (g, k, c, x0, y0, x1, y1, r) => { const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / (r * .55))); for (let i = 0; i <= n; i++) k.glow(g, x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, r, c, .17); g.lineCap = "round"; g.strokeStyle = c; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = k.mix(c, "#ffffff", .75); g.lineWidth = .8; g.stroke(); };
  const wet = (g, k, c, x0, x1, y, len, a, seed) => { const r = k.rng(seed); for (let x = x0; x < x1; x += 1.6) { const l = len * (.55 + r() * .45), al = a * (.35 + r() * .65) * Math.min(1, (x - x0) / 12, (x1 - x) / 12); if (al <= 0) continue; g.fillStyle = lin(g, 0, y, 0, y + l, [[0, k.col(c, al)], [.4, k.col(c, al * .5)], [1, k.col(c, 0)]]); g.fillRect(x + (x - 104) * .06, y, 1.7, l); } };
  const upper = (g, k, c) => { g.fillStyle = lin(g, 0, 81, 0, 107, [[0, k.col(c, .55)], [.6, k.col(c, .26)], [1, k.col(c, .2)]]); g.fillRect(1, 81, 59, 26); g.fillRect(86, 81, 120, 26); };
  const lower = (g, k, c) => { g.fillStyle = lin(g, 0, 111, 0, 140, [[0, k.col(c, .6)], [1, k.col(c, .2)]]); g.fillRect(87, 111, 85, 28.6); g.fillStyle = k.col(c, .18); g.fillRect(30, 111, 30, 29); };
  const build = (W, H, u, k) => {
    const P = place(W, H, u), { w, h, hx, cx, wide } = P, q = u * 2, s = { P };
    s.near = make(w, h, q, (g) => { near(g, k, P); });
    const hz = (g, st, gl, gr, a) => { g.fillStyle = lin(g, 0, 0, 0, 90, st); g.fillRect(0, 0, w, 90); g.save(); g.translate(cx, 86); g.scale(2.6 + wide, 1); k.glow(g, 0, 0, 76, gl, a, false); g.restore(); g.save(); g.translate(hx + 40, 90); g.scale(3, 1); k.glow(g, 0, 0, 60, gr, a * .8, false); g.restore(); g.save(); g.globalCompositeOperation = "destination-out"; g.fillStyle = lin(g, 0, 84, 0, 114, [[0, "rgba(0,0,0,0)"], [.13, "rgba(0,0,0,.72)"], [.45, "rgba(0,0,0,.92)"], [1, "#000"]]); g.fillRect(0, 84, w, 100); g.restore(); };
    const cloud = (g, c, seed, a) => { const r = k.rng(seed); for (let i = 0; i < 9 + wide * 9; i++) { const x = r() * w, y = 34 + r() * 38, l = 30 + r() * 60; for (let j = 0; j < 4; j++) { g.fillStyle = k.col(c, a * (.4 + r() * .6)); g.beginPath(); g.ellipse(x + (r() - .5) * l, y + j * 1.1, l * (.3 + r() * .4), .7 + r() * 1.1, 0, 0, 7); g.fill(); } } };
    s.dusk = make(w, 114, u, (g) => { hz(g, [[0, "#1a1030"], [.45, "#4a1840"], [.8, "#a82c48"], [1, "#ff6a50"]], "#ffb070", "#ff5a50", .6); cloud(g, "#ff6e70", 5, .22); });
    s.dawn = make(w, 114, u, (g) => { hz(g, [[0, "#081236"], [.45, "#12358a"], [.8, "#2f78d8"], [1, "#a4dcff"]], "#d8f2ff", "#7cc4ff", .5); cloud(g, "#bfe2ff", 9, .2); });
    s.far = make(w, 94, u * 3, (g) => { const r = k.rng(40), cs = ["#ffd9c4", "#ff9f94", "#c8d6ff", "#86a6ff", "#ffeede"];
      for (const [y, a, c] of [[79, 7, "#2a1a45"], [84, 5, "#1d1638"]]) { g.fillStyle = c; g.beginPath(); g.moveTo(0, 88.6); for (let x = 0; x <= w + 4; x += 4) g.lineTo(x, y - a * (.5 * Math.sin(x * .021 + y) + .3 * Math.sin(x * .053 + 1) + .15 * Math.sin(x * .17)) + 1); g.lineTo(w + 4, 88.6); g.fill(); }
      // downtown
      for (let i = 0; i < 21; i++) { const f = 1 - Math.abs(i - 10) / 11, x = cx - 42 + i * 4 + r() * 2, t = 5 + f * f * 25 * (.55 + r() * .5), ww = 3 + r() * 2.6; g.fillStyle = lin(g, x, 0, x + ww, 0, [[0, "#38234f"], [1, "#141230"]]); g.fillRect(x, 91 - t, ww, t); if (t > 20) g.fillRect(x + ww / 2 - .2, 87 - t, .5, 5); for (let y = 92.4 - t; y < 90; y += 1.5) for (let j = .6; j < ww - .5; j += 1.1) if (r() < .42) { g.fillStyle = k.col(cs[Math.floor(r() * 5)], .4 + r() * .55); g.fillRect(x + j, y, .6, .75); } }
    });
    s.mist = make(w + 80, 40, u, (g) => { const r = k.rng(3); for (let i = 0; i < 26 + wide * 26; i++) { const x = r() * (w + 40) + 20; g.save(); g.translate(x, 20 + (r() - .5) * 12); g.scale(3.4, .55); k.glow(g, 0, 0, 9 + r() * 9, "#9cc4ff", .3, false); g.restore(); } });
    const lit = (c, f) => make(w, h, u * 1.5, f);
    const both = (g, c, m) => { g.save(); g.translate(hx, 0); if (m) { upper(g, k, c); strip(g, k, c, -3, 80.8, 58, 80.8, 17); strip(g, k, c, 88, 80.8, 211, 80.8, 17); wet(g, k, c, 0, 206, 147, 34, .5, 4); g.fillStyle = k.col(c, .13); g.fillRect(-2, 111, 212, 8); } else { lower(g, k, c); strip(g, k, c, -1, 111.4, 58, 111.4, 14); strip(g, k, c, 88, 111.4, 209, 111.4, 14); strip(g, k, c, 210, 156, 295, 156, 9); wet(g, k, c, 20, 200, 141, 26, .55, 8); g.save(); g.translate(252, 145); g.scale(2.7, .7); k.glow(g, 0, 0, 24, c, .8); g.restore(); g.fillStyle = k.col(c, .16); g.fillRect(212, 156, 82, 9); } g.restore(); };
    s.rA = lit(0, (g) => both(g, RED, true)); s.rB = lit(0, (g) => both(g, BLU, true)); s.lo = lit(0, (g) => both(g, "#2a8cff", false));
    s.crown = [3, 11, 23].map((n) => make(64, 48, u * 3.5, (g) => { g.translate(32, 24); crown(g, k, n); }));
    s.car = make(90, 30, u * 3, (g) => { g.translate(6, 25); car(g, k); });
    s.beam = make(130, 34, u, (g) => { g.fillStyle = lin(g, 130, 0, 0, 0, [[0, "rgba(205,225,255,.55)"], [.4, "rgba(170,200,255,.16)"], [1, "rgba(150,190,255,0)"]]); poly(g, [[130, 13], [0, 4], [0, 34], [130, 16]]); g.fill(); });
    s.dot = [RED, BLU, "#e6f0ff"].map((c) => make(40, 40, u, (g) => k.glow(g, 20, 20, 20, c, .85, false)));
    // palms: x, foot, top, bend, kind, scale
    s.palms = [[hx - 12, 132, 40, 5, 0, 1.15], [hx + 6, 132, 58, -4, 1, .85], [hx + 190, 116, 48, 4, 2, .8]]; if (wide > .2) s.palms.push([hx - 92, 132, 58, -5, 2, 1], [hx - 108, 132, 72, 4, 1, .75], [w - 46, 150, 72, 6, 0, .9], [w - 70, 152, 90, -4, 1, .7], [hx - 158, 132, 48, 5, 0, 1.05]);
    // avenues running out of the city's far point
    const r = k.rng(91); s.av = []; for (let i = 0; i < 9 + wide * 9; i++) s.av.push({ x: (i - (4 + wide * 4.5)) * 22 + r() * 9, v: .035 + r() * .025, o: r() });
    s.st = []; for (let i = 0; i < 14 + wide * 16; i++) s.st.push([r() * w, 14 + r() * 46, .5 + r() * .5, r() * 7]);
    return s;
  };
  const get = (W, H, u, k) => { const n = W + "|" + H + "|" + u; if (key !== n) { S = build(W, H, u, k); key = n; } return S; };

  SC["starboy"] = { cd: "the-weeknd-the-highlights", song: /^starboy/i,
    back(g, W, H, u, k) {
      const s = get(W, H, u, k), { w, h, hx, cx, wide } = s.P, r = k.rng(12); g.scale(u, u);
      g.fillStyle = lin(g, 0, 0, 0, 90, [[0, "#070817"], [.5, "#10102c"], [.85, "#2c1740"], [1, "#5c2348"]]); g.fillRect(0, 0, w, 92);
      g.save(); g.translate(cx, 88); g.scale(3 + wide, 1); k.glow(g, 0, 0, 50, "#ff6a78", .42); g.restore();
      for (let i = 0; i < w * .42; i++) { g.fillStyle = k.col("#dfe6ff", .15 + r() * .55); const z = r() < .1 ? 1.1 : .6; g.fillRect(r() * w, 10 + Math.pow(r(), 1.3) * 62, z, z); }
      // plain with its lights
      g.fillStyle = lin(g, 0, 86, 0, 160, [[0, "#3a1d48"], [.3, "#1b1536"], [1, "#0a0b1c"]]); g.fillRect(0, 88, w, h - 88);
      const cs = ["#ffd9c4", "#ff9f94", "#c8d6ff", "#86a6ff", "#ffeede"];
      for (let y = 88.5, d = 1; y < 162; y += d) { d = .9 + (y - 88) * .055; const z = .45 + (y - 88) * .0095, st = 1.5 + (y - 88) * .16; for (let x = r() * st; x < w; x += st * (.5 + r())) { if (r() < .28) continue; g.fillStyle = k.col(cs[Math.floor(r() * 5)], (.25 + r() * .65) * (1 - (y - 88) / 100)); g.fillRect(x, y + r() * d * .6, z * (1 + r()), z); } }
      s.av.forEach((a) => { for (let z = .02; z < 1; z += .013) { const y = 88 + z * 74, x = cx + a.x * (.12 + z * 3.2); g.fillStyle = k.col("#ffc09a", .5 * (1 - z * .6)); g.fillRect(x, y, .5 + z, .5 + z * .5); } });
      put(g, s.far, 0, 0, 1);
      near(g, k, s.P);
    },
    move(g, W, H, u, k, t, p) {
      const s = get(W, H, u, k), { w, h, hx, cx } = s.P, B = t * 93 / 60, E = k.ease; g.scale(u, u);
      const dusk = 1 - E(p / .34), dawn = E((p - .6) / .4), swap = E((p - .52) / .38), on = .42 + .58 * E((p - .03) / .25);
      put(g, s.dusk, 0, 0, dusk * .92); put(g, s.dawn, 0, 0, dawn * .85);
      put(g, s.far, 0, 0, Math.min(1, Math.max(dusk, dawn) * 1.5));
      s.st.forEach((a) => { const al = a[2] * (.55 + .45 * Math.sin(t * 1.3 + a[3])) * (1 - dusk * .8) * (1 - dawn * .5); g.fillStyle = k.col("#eef2ff", al); g.fillRect(a[0], a[1], 1.1, 1.1); });
      // the one bright star, climbing slowly
      const sx = cx - 30 - p * 14, sy = 58 - 20 * E(p), sa = .55 + .45 * E(p * 1.4), tw = .9 + .1 * Math.sin(t * 2.1); put(g, s.dot[2], sx - 20, sy - 20, .5 * sa * tw); g.fillStyle = k.col("#ffffff", sa); g.beginPath(); g.arc(sx, sy, 1.5 * tw, 0, 7); g.fill();
      // airliner
      const ax = w + 20 - ((t * 5) % (w + 60)), ay = 50 + ax * .012; g.fillStyle = k.col("#ffffff", .7); g.fillRect(ax, ay, 1.4, .8); g.fillStyle = k.col(RED, .3 + .7 * Math.pow(.5 + .5 * Math.sin(t * 4), 4)); g.fillRect(ax + 2, ay, 1.3, 1);
      // traffic: white towards us, red away
      s.av.forEach((a) => { for (let i = 0; i < 7; i++) for (let d = 0; d < 2; d++) { let z = (i / 7 + a.o + d * .07 + t * a.v * (d ? 1 : -1)) % 1; if (z < 0) z += 1; const f = z * z, al = Math.min(1, z * 6, (1 - z) * 5), x = cx + a.x * (.12 + f * 3.2) + (d ? 1 : -1) * (.4 + f * 2); g.fillStyle = d ? k.col("#fff4e6", al) : k.col("#ff3a48", al); g.fillRect(x, 88 + f * 74, .8 + f * 1.4, .7 + f * .8); } });
      if (dawn > 0) { put(g, s.mist, -40 + Math.sin(t * .05) * 30, 104, dawn * .75); put(g, s.mist, -40 - Math.sin(t * .04 + 1) * 34, 126, dawn * .9); }
      // trunks and near things stay in front of all that
      g.globalCompositeOperation = "destination-out"; g.drawImage(s.near, 0, 0, w, h); g.globalCompositeOperation = "source-over";
      s.palms.forEach((a, i) => { trunk(g, a[0], i === 1 || i === 2 ? 76.6 : Math.min(a[1], 126), a[2], a[3]); const c = s.crown[a[4]]; g.save(); g.translate(a[0] + a[3], a[2]); g.rotate(Math.sin(t * .8 + i * 1.7) * .035); g.scale(a[5], a[5]); g.drawImage(c, -32, -24, 64, 48); g.restore(); });
      // figure behind the upper glass
      const fx = hx + 172 + 6 * Math.sin(p * 9), ph = k.col("#07050d", 1); g.fillStyle = ph; g.beginPath(); g.arc(fx, 90.4, 1.6, 0, 7); g.fill(); g.beginPath(); g.moveTo(fx - 2.4, 93.4); g.quadraticCurveTo(fx, 91.4, fx + 2.4, 93.4); g.lineTo(fx + 1.9, 99); g.lineTo(fx + 1.5, 105.6); g.lineTo(fx + .3, 105.6); g.lineTo(fx, 100); g.lineTo(fx - .4, 105.6); g.lineTo(fx - 1.6, 105.6); g.lineTo(fx - 1.9, 99); g.fill();
      // neon breathing, red and blue in turn
      const b1 = .8 + .2 * Math.cos(B * Math.PI), b2 = .8 - .2 * Math.cos(B * Math.PI);
      put(g, s.rA, 0, 0, on * b1 * (1 - swap)); put(g, s.rB, 0, 0, on * b1 * swap); put(g, s.lo, 0, 0, (.35 + .65 * on) * b2);
      // pool light lines
      g.save(); poly(g, [[hx + 206, 141.4], [hx + 284, 141.4], [hx + 294, 149], [hx + 217, 149]]); g.clip(); g.lineWidth = .6;
      for (let j = 0; j < 5; j++) { g.strokeStyle = k.col("#bfeaff", .3 + .25 * b2); g.beginPath(); for (let x = 200; x <= 298; x += 4) { const y = 142.4 + j * 1.5 + Math.sin(x * .24 + t * 1.5 + j * .7) * .55 + Math.sin(x * .11 - t * .9 + j * .5) * .5; x === 200 ? g.moveTo(hx + x, y) : g.lineTo(hx + x, y); } g.stroke(); } g.restore();
      // car: wakes at two thirds, rolls off at the end
      const go = E((p - .88) / .16), cxr = hx + 66 - go * 120, wake = E((p - .3) / .1), cy = 169;
      if (wake > 0) { put(g, s.beam, cxr - 126, cy - 21, wake * .8); }
      g.drawImage(s.car, cxr - 6, cy - 25, 90, 30);
      g.strokeStyle = k.mix(RED, "#58a0ff", swap, .85 * on * b1); g.lineWidth = .8; g.beginPath(); g.moveTo(cxr + 23, cy - 13.2); g.quadraticCurveTo(cxr + 32, cy - 18.8, cxr + 40, cy - 19.1); g.quadraticCurveTo(cxr + 50, cy - 19.1, cxr + 63, cy - 14.1); g.stroke();
      g.strokeStyle = "#7a86bd"; g.lineWidth = .7; for (const x of [14.5, 61.5]) { g.beginPath(); for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + (cxr - hx) / 6; g.moveTo(cxr + x, cy - 5.8); g.lineTo(cxr + x + Math.cos(a) * 4, cy - 5.8 + Math.sin(a) * 4); } g.stroke(); }
      g.fillStyle = k.mix("#5a6a96", "#f2f8ff", wake); poly(g, [[cxr + 3, cy - 8], [cxr + 11, cy - 10.4], [cxr + 10, cy - 9]]); g.fill(); g.fillStyle = k.mix("#6a1424", "#ff4256", wake); g.fillRect(cxr + 72, cy - 11.6, 5, 1.2);
      if (wake > 0) { put(g, s.dot[2], cxr - 13, cy - 29, wake * .55); put(g, s.dot[0], cxr + 56, cy - 31, wake * .7); if (go > 0) { g.fillStyle = lin(g, cxr + 77, 0, cxr + 77 + 90 * go + 1, 0, [[0, k.col(RED, .6 * Math.min(1, go * 4))], [1, k.col(RED, 0)]]); g.fillRect(cxr + 77, cy - 11.6, 90 * go + 1, 1.2); } }
      // black cat on the roof: over, sits, back, sits
      const T = (t % 56) / 56, tri = T < .36 ? T / .36 : T < .5 ? 1 : T < .86 ? 1 - (T - .5) / .36 : 0, walk = T < .36 || (T >= .5 && T < .86), turn = (T < .7 ? .43 - T : T - .93) * 200, d = Math.abs(turn) > 1.571 ? Math.sign(turn) : (turn < 0 ? -1 : 1) * Math.max(.06, Math.abs(Math.sin(turn))), x = hx + 98 + tri * 98, st = walk ? 1 : 0, e = T < .36 ? T : T < .5 ? .5 - T : T < .86 ? T - .5 : 1 - T, mv = st * Math.min(1, e * 60, (.36 - e) * 60), sit = 1 - (st ? Math.max(0, mv) : 0);
      g.save(); g.translate(x, 76.8); g.scale(d * 1.25, 1.25); g.fillStyle = g.strokeStyle = "#04040a"; g.lineCap = "round"; const w2 = t * 6.2;
      g.lineWidth = 1; for (let i = 0; i < 4; i++) { const lx = i < 2 ? -3.2 + sit * 1.4 : 2.6, a = Math.sin(w2 + [0, 3.14, 1.6, 4.7][i]) * 1.4 * (1 - sit); g.beginPath(); g.moveTo(lx, -3.4); g.lineTo(lx + a, -.4); g.stroke(); }
      g.save(); g.translate(2, -4.2); g.rotate(-sit * .75); g.beginPath(); g.ellipse(-2.2, 0, 4.4, 1.75, 0, 0, 7); g.fill(); g.restore(); if (sit > 0) { g.globalAlpha = sit; g.beginPath(); g.ellipse(-1.2, -1.9, 2.6, 2, 0, 0, 7); g.fill(); g.globalAlpha = 1; }
      const hy = -6.2 - sit * 1.6; g.beginPath(); g.arc(4.1 - sit, hy, 1.75, 0, 7); g.fill(); poly(g, [[2.6 - sit, hy - .8], [2.8 - sit, hy - 2.9], [4 - sit, hy - 1.5], [5.1 - sit, hy - 2.9], [5.5 - sit, hy - .6]]); g.fill();
      g.lineWidth = .9; const tl = Math.sin(t * 1.7) * 1.3; g.beginPath(); g.moveTo(-3.8, -4 + sit * 2.4); g.bezierCurveTo(-7, -4 + sit * 3, -6.6 + tl * .4, -8 + sit * 3, -8.4 + tl, -9.4 + sit * 3); g.stroke(); g.restore();
    } };
}
