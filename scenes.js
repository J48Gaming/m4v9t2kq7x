// One whole scene for each of his favourite songs, shown while that song plays (loaded by index.html after the page is up).
// Original drawings; no cover art, logos, characters or lyrics.
// helpers every song scene gets as k
function skit(u) {
  const cl = (x, a, b) => Math.max(a, Math.min(b, x)), hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), rgba = (c, a) => "rgba(" + c.map((v) => Math.round(cl(v, 0, 255))) + "," + (a == null ? 1 : cl(a, 0, 1)).toFixed(3) + ")";
  const col = (h, a) => rgba(hex(h), a), mix = (a, b, m, al) => { const p = hex(a), q = hex(b); return rgba(p.map((v, i) => v + (q[i] - v) * cl(m, 0, 1)), al); }, ease = (x) => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
  const rng = (h) => () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const glow = (g, x, y, r, h, a, add) => { if (r <= 0 || a <= 0) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col(h, a)); q.addColorStop(.35, col(h, a * .38)); q.addColorStop(1, col(h, 0)); g.save(); if (add !== false) g.globalCompositeOperation = "lighter"; g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); };
  const sky = (g, W, H, stops) => { const q = g.createLinearGradient(0, 0, 0, H); stops.forEach((s) => q.addColorStop(s[0], s[1])); g.fillStyle = q; g.fillRect(0, 0, W, H); };
  const beat = (t, bpm) => { const x = t * bpm / 60; return { n: Math.floor(x), f: x - Math.floor(x), hit: Math.pow(1 - (x - Math.floor(x)), 3) }; };   // hit: 1 on the beat, fading to 0
  return { u, cl, col, mix, ease, rng, glow, sky, beat, top: u > 1.2 ? 76 : 58 }; }
function fadeEdges(g, W, H, u) {   // the host does this: the picture melts into the page above and below
  g.save(); g.setTransform(g.canvas.width / W, 0, 0, g.canvas.height / H, 0, 0); g.globalCompositeOperation = "destination-out"; const T = u > 1.2 ? 76 : 58; let q = g.createLinearGradient(0, 0, 0, T + 16 * u); q.addColorStop(0, "#000"); q.addColorStop(.55, "rgba(0,0,0,.75)"); q.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = q; g.fillRect(0, 0, W, T + 16 * u); q = g.createLinearGradient(0, H - 11 * u, 0, H); q.addColorStop(0, "rgba(0,0,0,0)"); q.addColorStop(1, "#000"); g.fillStyle = q; g.fillRect(0, H - 11 * u, W, 11 * u); g.restore(); }
const SC = {};
{
  // one ruined nave, painted twice (frozen / thawed) from the same shapes; a small heat map (altar first, then pillar by pillar) reveals the thawed one
  const mk = (w, h) => { const c = document.createElement("canvas"); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };
  const poly = (g, a, f) => { g.beginPath(); a.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fillStyle = f; g.fill(); };
  const lin = (g, x0, y0, x1, y1, s) => { const q = g.createLinearGradient(x0, y0, x1, y1); s.forEach((e) => q.addColorStop(e[0], e[1])); return q; };
  const NOTCH = [[-50, 150], [-43, 118], [-34, 108], [-31, 97], [-21, 92], [-17, 78], [-6, 73], [3, 62], [13, 65], [18, 80], [28, 86], [31, 101], [42, 106], [47, 124], [52, 150]];
  const broken = (i) => i === 2 || i === 6, px = (i) => i > 0 ? 52 + 92 * (i - 1) : -52 + 92 * i;   // pillar places, in u from the altar
  function paint(g, W, H, u, k, w) {
    const r = k.rng(48), fx = W * .335, X = (x) => fx + x * u, Y = (y) => H - y * u, c = (a, b) => w ? b : a;
    const R = Math.ceil((W - fx) / u / 92) + 1, L = -Math.ceil(fx / u / 92);
    // night outside, with the moon behind the window
    k.sky(g, W, H, [[0, c("#04070f", "#0a0812")], [.42, c("#14284a", "#35294e")], [.62, c("#4a739f", "#94626f")], [.8, c("#86abcc", "#eeb283")], [1, c("#86abcc", "#eeb283")]]);
    g.fillStyle = "#e6f2ff"; for (let i = 0; i < W / u / 5; i++) { g.globalAlpha = .25 + r() * .5; g.fillRect(r() * W, r() * Y(92), u * .8, u * .8); } g.globalAlpha = 1;
    k.glow(g, X(8), Y(92), 80 * u, c("#bfe0ff", "#ffd2a6"), c(.5, .4)); g.fillStyle = "#f3f9ff"; g.beginPath(); g.arc(X(10), Y(94.5), 5.6 * u, 0, 7); g.fill();
    // far wall with its openings
    g.beginPath(); g.moveTo(0, Y(38)); g.lineTo(0, 0); for (let i = 2; i <= R + 2; i += 4) NOTCH.forEach((q) => g.lineTo(X(px(i) + q[0]), Math.max(-9, Y(q[1])))); g.lineTo(W + 200, 0); g.lineTo(W + 200, Y(38)); g.closePath();
    const lan = []; for (let i = L - 1; i <= R; i++) { if (!i) { lan.push([-37, 3.4, 60, 84], [37, 3.4, 60, 84]); } const m = i > 0 ? px(i) + 46 : px(i) - 46; lan.push([m - 9, 5.2, 57, 84], [m + 9, 5.2, 57, 84]); }
    const lp = (q, d) => { const a = q[1] + d; g.moveTo(X(q[0] - a), Y(q[2] - d)); g.lineTo(X(q[0] - a), Y(q[3])); g.quadraticCurveTo(X(q[0] - a), Y(q[3] + a * 1.3), X(q[0]), Y(q[3] + a * 2.2)); g.quadraticCurveTo(X(q[0] + a), Y(q[3] + a * 1.3), X(q[0] + a), Y(q[3])); g.lineTo(X(q[0] + a), Y(q[2] - d)); g.closePath(); };
    lan.forEach((q) => lp(q, 0)); g.moveTo(X(21), Y(86)); g.arc(X(0), Y(86), 21 * u, 0, 7);
    g.fillStyle = lin(g, 0, Y(125), 0, Y(38), [[0, c("#080f1d", "#180f1c")], [.5, c("#14223c", "#432426")], [1, c("#2b4468", "#a05a36")]]); g.fill("evenodd");
    g.save(); g.clip("evenodd");   // stone courses, only on the wall
    g.lineWidth = .7 * u; for (let y = 41; y < 122; y += 5) for (let x = -(y % 2) * 6 * u; x < W; x += (9 + r() * 9) * u) { g.fillStyle = r() < .5 ? c("rgba(150,190,235,.05)", "rgba(255,190,120,.09)") : c("rgba(2,6,16,.17)", "rgba(20,4,8,.2)"); g.fillRect(x, Y(y), (6 + r() * 9) * u, 4.3 * u); }
    g.beginPath(); lan.forEach((q) => lp(q, 1.3)); g.strokeStyle = c("rgba(160,200,240,.35)", "rgba(255,185,120,.5)"); g.stroke(); g.restore();
    // mullions and frost sills in the lancets
    lan.forEach((q) => { g.fillStyle = c("#1b2d4c", "#4a2c30"); g.fillRect(X(q[0]) - .5 * u, Y(q[3] + q[1] * 2), u, (q[3] + q[1] * 2 - q[2]) * u); g.fillRect(X(q[0] - q[1]), Y(q[2] + 13), q[1] * 2 * u, .8 * u); g.fillStyle = c("rgba(222,240,255,.85)", "rgba(255,206,150,.6)"); g.fillRect(X(q[0] - q[1] - 1), Y(q[2]), (q[1] * 2 + 2) * u, 1.3 * u); });
    // rose window: left over glass, stone petals, one bite missing
    g.save(); g.translate(X(0), Y(86)); g.scale(u, u); const st = c("#16263f", "#43262a"), glass = ["#2f62a0", "#4d86bd", "#27477f", "#6fa9d2", "#3a5794"];
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, out = i === 10 || i === 11, C = Math.cos, S = Math.sin; if (!out && i !== 4 && i !== 8) { g.fillStyle = glass[i % 5]; g.globalAlpha = .82; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 19, a, a + .524); g.fill(); g.globalAlpha = 1; }
      if (i === 11) continue; g.strokeStyle = st; g.lineWidth = 1.5; g.beginPath(); g.moveTo(C(a) * 6, S(a) * 6); g.lineTo(C(a) * (i === 10 ? 11 : 19), S(a) * (i === 10 ? 11 : 19)); g.stroke(); if (out) continue; g.lineWidth = 1.1; g.beginPath(); g.arc(C(a + .262) * 15.2, S(a + .262) * 15.2, 3.5, 0, 7); g.stroke(); }
    g.fillStyle = "#8fc0e6"; g.beginPath(); g.arc(0, 0, 5.4, 0, 7); g.fill(); g.strokeStyle = st; g.lineWidth = 1.5; g.stroke(); g.lineWidth = .9; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(Math.cos(i * 1.047) * 2.9, Math.sin(i * 1.047) * 2.9, 1.7, 0, 7); g.stroke(); }
    g.lineWidth = 2.6; g.beginPath(); g.arc(0, 0, 20.6, 0, 5.3); g.stroke(); g.beginPath(); g.arc(0, 0, 20.6, 6.16, 6.3); g.stroke(); g.strokeStyle = c("rgba(190,222,250,.6)", "rgba(255,190,125,.75)"); g.lineWidth = .8; g.beginPath(); g.arc(0, 0, 22.6, 3.3, 5.2); g.stroke(); g.restore();
    // floor: black ice, or wet stone
    g.fillStyle = lin(g, 0, Y(40), 0, H, [[0, c("#587ea6", "#b0683c")], [.3, c("#33557f", "#6e3826")], [1, c("#0b1628", "#1c0e14")]]); g.fillRect(0, Y(40), W, 40 * u);
    g.save(); g.beginPath(); g.rect(0, Y(40), W, 40 * u); g.clip(); g.strokeStyle = c("rgba(12,26,50,.45)", "rgba(30,8,8,.5)"); g.lineWidth = .7 * u; g.beginPath(); for (let i = -40; i < 60; i++) { g.moveTo(X(i * 13), Y(40)); g.lineTo(X(i * 44), H); } [37, 33, 27.5, 20, 10].forEach((y) => { g.moveTo(0, Y(y)); g.lineTo(W, Y(y)); }); g.stroke();
    lan.forEach((q) => { g.fillStyle = lin(g, 0, Y(38), 0, Y(14), [[0, "rgba(190,222,250," + c(.34, .1) + ")"], [1, "rgba(190,222,250,0)"]]); g.fillRect(X(q[0] - q[1]), Y(38), q[1] * 2 * u, 24 * u); });
    g.save(); g.translate(X(0), Y(31)); g.scale(1.25, 1); k.glow(g, 0, 0, 34 * u, c("#a9d2ff", "#ffab58"), c(.5, .8)); g.restore();
    g.strokeStyle = c("rgba(220,240,255,.3)", "rgba(255,200,130,.12)"); g.lineWidth = .6 * u; for (let i = 0; i < W / u / 16; i++) { let x = r() * W, y = Y(8 + r() * 24); g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 4; j++) g.lineTo(x += (r() * 12 - 3) * u, y += (r() * 3 - 1.3) * u); g.stroke(); } g.restore();
    const drift = (x, y, a, h) => { g.fillStyle = lin(g, 0, Y(y + h), 0, Y(y - 1), [[0, c("#dcecfb", "#c98d68")], [1, c("#5b82ac", "#6a3a2c")]]); g.beginPath(); g.moveTo(X(x - a), Y(y)); g.bezierCurveTo(X(x - a * .5), Y(y), X(x - a * .4), Y(y + h), X(x), Y(y + h)); g.bezierCurveTo(X(x + a * .35), Y(y + h), X(x + a * .5), Y(y + h * .2), X(x + a), Y(y)); g.quadraticCurveTo(X(x), Y(y - 2.5), X(x - a), Y(y)); g.fill(); };
    const ice = (x, y, h, a) => poly(g, [[X(x - a), Y(y)], [X(x + a), Y(y)], [X(x + a * .2), Y(y - h)]], c("rgba(206,232,252,.85)", "rgba(255,206,150,.55)"));
    for (let i = 2; i <= R + 2; i += 4) { drift(px(i) + 4, 38, 48, c(13, 9)); drift(px(i) - 26, 36, 30, 5); }
    // altar on three steps
    [[34, 40, 3], [41, 37, 3.4], [49, 33.6, 4]].forEach((s, i) => { g.fillStyle = "rgba(3,8,20,.35)"; g.beginPath(); g.ellipse(X(0), Y(s[1] - s[2]), (s[0] + 4) * u, 1.8 * u, 0, 0, 7); g.fill(); g.fillStyle = lin(g, X(-s[0]), 0, X(s[0]), 0, [[0, c("#1d3150", "#4c2520")], [.5, c("#40618a", "#b4683a")], [1, c("#1d3150", "#4c2520")]]); g.fillRect(X(-s[0]), Y(s[1]), s[0] * 2 * u, s[2] * u); g.fillStyle = c("#b9d6ef", "#ffc27c"); g.fillRect(X(-s[0]), Y(s[1]) - .6 * u, s[0] * 2 * u, 1.1 * u); });
    g.fillStyle = lin(g, X(-13), 0, X(13), 0, [[0, c("#16263f", "#4a2320")], [.5, c("#2c486d", "#8f4c30")], [1, c("#16263f", "#4a2320")]]); g.fillRect(X(-13), Y(51), 26 * u, 11 * u); g.fillStyle = c("rgba(8,16,32,.6)", "rgba(40,10,12,.6)"); [-9, -3, 3, 9].forEach((x) => { g.beginPath(); g.moveTo(X(x - 2), Y(41.5)); g.lineTo(X(x - 2), Y(46)); g.quadraticCurveTo(X(x - 1.6), Y(48.3), X(x), Y(49)); g.quadraticCurveTo(X(x + 1.6), Y(48.3), X(x + 2), Y(46)); g.lineTo(X(x + 2), Y(41.5)); g.fill(); });
    g.fillStyle = c("#a9cbe8", "#ffcf8e"); g.fillRect(X(-15), Y(53), 30 * u, 2 * u); if (!w) for (let x = -14.5; x < 15; x += 1.9) ice(x, 51.2, 1.5 + r() * 5, .8);
    poly(g, [[X(-4.6), Y(56)], [X(4.6), Y(56)], [X(2), Y(53)], [X(-2), Y(53)]], c("#1a2c48", "#54281f"));   // the bowl
    // pillars and the arches they carry
    for (let i = L - 1; i <= R + 1; i++) { const n = i, x = px(n), s = x > 0 ? 1 : -1, h = broken(n) ? 27 : 60, y = 29, e = X(x - s * 7), o = X(x + s * 7);
      g.fillStyle = lin(g, 0, Y(y), 0, Y(y - 24), [[0, "rgba(4,10,24,.6)"], [1, "rgba(4,10,24,0)"]]); poly(g, [[X(x - 9), Y(y)], [X(x + 9), Y(y)], [X(x + 11 + s * 7), Y(y - 26)], [X(x - 11 + s * 7), Y(y - 26)]], g.fillStyle);
      const body = lin(g, e, 0, o, 0, [[0, c("#86abd0", "#ffb469")], [.16, c("#45678f", "#b05c34")], [.55, c("#1a2c49", "#4b2425")], [1, c("#0b1526", "#1d1019")]]);
      if (!broken(n)) { const sp = (d) => { const cut = broken(n + d), a = X(x + d * 6.5); g.quadraticCurveTo(a, Y(118), X(x + d * (cut ? 17 : 24)), Y(cut ? 118 : 128)); if (cut) { g.lineTo(X(x + d * 23), Y(121)); g.lineTo(X(x + d * 22), Y(130)); g.lineTo(X(x + d * 30), Y(136)); } else g.quadraticCurveTo(X(x + d * 33), Y(141), X(x + d * 47), Y(150)); };
        g.beginPath(); g.moveTo(X(x - 6.5), Y(88)); sp(-1); g.lineTo(X(x - (broken(n - 1) ? 22 : 47)), Y(200)); g.lineTo(X(x + (broken(n + 1) ? 22 : 47)), Y(200)); g.lineTo(X(x + 30), Y(broken(n + 1) ? 136 : 143)); if (broken(n + 1)) [[22, 130], [23, 121], [17, 118]].forEach((v) => g.lineTo(X(x + v[0]), Y(v[1]))); else g.quadraticCurveTo(X(x + 27), Y(135), X(x + 24), Y(128)); g.quadraticCurveTo(X(x + 6.5), Y(118), X(x + 6.5), Y(88)); g.closePath();
        g.fillStyle = lin(g, 0, Y(125), 0, Y(86), [[0, c("#1a2c4a", "#4a2628")], [1, c("#34557f", "#8a4830")]]); g.fill();
        g.strokeStyle = c("rgba(160,200,238,.6)", "rgba(255,176,104,.8)"); g.lineWidth = u; g.beginPath(); g.moveTo(X(x - s * 6), Y(90)); g.quadraticCurveTo(X(x - s * 6), Y(117), X(x - s * (broken(n - s) ? 16 : 23.4)), Y(broken(n - s) ? 117 : 127.4)); g.stroke(); g.strokeStyle = c("rgba(5,11,24,.6)", "rgba(28,8,12,.6)"); g.beginPath(); [-1, 1].forEach((d) => { if (broken(n + d)) return; g.moveTo(X(x + d * 3.4), Y(92)); g.quadraticCurveTo(X(x + d * 3.6), Y(120), X(x + d * 22), Y(131)); }); g.stroke(); if (!broken(n - s)) for (let j = 1; j < 7; j++) { const v = j * .13; ice(x - s * (6.2 + 17.5 * v * v), 88 + 60 * v - 20 * v * v, c(2.5 + r() * 5, 1), .8); } }
      const top = broken(n) ? [[7, y + h - 6], [4, y + h - 2], [1, y + h - 5], [-2, y + h + 3], [-5, y + h], [-7, y + h - 4]] : [[7, y + h], [-7, y + h]]; poly(g, [[X(x - 7), Y(y)], [X(x + 7), Y(y)]].concat(top.map((q) => [X(x + q[0]), Y(q[1])])), body);
      g.fillStyle = "rgba(4,8,20,.34)"; [-3.6, 0, 3.4].forEach((d) => g.fillRect(X(x + d), Y(y + h - 5), 1.1 * u, (h - 5) * u)); g.fillStyle = c("rgba(170,206,240,.22)", "rgba(255,186,120,.28)"); [-2.4, 1.2].forEach((d) => g.fillRect(X(x + d), Y(y + h - 5), .7 * u, (h - 5) * u));
      const band = (a, b, d) => { g.fillStyle = lin(g, X(x - s * a), 0, X(x + s * a), 0, [[0, c("#a8cae8", "#ffc583")], [.25, c("#4d7199", "#b9643a")], [1, c("#0c172a", "#22121a")]]); g.fillRect(X(x - a), Y(b), a * 2 * u, d * u); }; band(8.6, y + 4, 3); band(10, y + 1.4, 2.4); if (!broken(n)) { band(8.2, 89.5, 2.2); band(9.6, 92, 2.6); for (let j = 0; j < 9; j++) ice(x - 9 + j * 2.2, 89.6, c(3 + r() * 9, 1 + r() * 2), .95); }
      if (!w) { poly(g, [[X(x - 8.4), Y(y + 3)], [X(x - 7), Y(y + 12 + r() * 6)], [X(x - 4), Y(y + 8)], [X(x - 1), Y(y + 14 + r() * 5)], [X(x + 3), Y(y + 6)], [X(x + 7), Y(y + 9)], [X(x + 8.6), Y(y + 3)]], lin(g, 0, Y(y + 17), 0, Y(y), [[0, "rgba(214,236,253,.1)"], [1, "rgba(214,236,253,.6)"]])); } drift(x - s * 3, y - 1.6, 17, c(4.6, 1.6)); if (broken(n)) { [[16, 26, 5], [25, 24.5, 3.4], [-15, 25.5, 4]].forEach((q) => { poly(g, [[X(x + q[0] - q[2]), Y(q[1])], [X(x + q[0] - q[2] * .8), Y(q[1] + q[2])], [X(x + q[0] + q[2] * .3), Y(q[1] + q[2] * 1.35)], [X(x + q[0] + q[2]), Y(q[1] + q[2] * .5)], [X(x + q[0] + q[2] * 1.1), Y(q[1] - 1)]], c("#1a2c49", "#43231f")); poly(g, [[X(x + q[0] - q[2]), Y(q[1] + q[2] * .7)], [X(x + q[0] + q[2] * .3), Y(q[1] + q[2] * 1.5)], [X(x + q[0] + q[2]), Y(q[1] + q[2] * .5)], [X(x + q[0]), Y(q[1] + q[2] * .85)]], c("#cfe3f6", "#d58d5a")); }); } }
    // near edge: a dark bank of fallen stone, higher toward the sides, with a column drum lying on it
    const nk = c("#050a14", "#0a060d"), rim = c("rgba(150,190,232,.5)", "rgba(255,150,80,.8)"), bank = (x) => { const d = Math.abs(x - fx) / u, e = Math.min(x, W - x) / u; return d < 62 ? 0 : (Math.min(1, (d - 62) / 40) * (6 + 4 * Math.sin(x / u / 31 + 1)) + 11 * Math.exp(-e / 26)) * u; }, P = [];
    const dx = W - 74 * u, dy = H - 9 * u; g.save(); g.translate(dx, dy); g.rotate(-.16); g.fillStyle = nk; g.fillRect(-26 * u, -9 * u, 46 * u, 18 * u); g.strokeStyle = rim; g.lineWidth = .9 * u; g.beginPath(); g.moveTo(-26 * u, -9 * u); g.lineTo(20 * u, -9 * u); g.stroke(); g.globalAlpha = .3; g.beginPath(); [-5.5, -1.5].forEach((y) => { g.moveTo(-24 * u, y * u); g.lineTo(20 * u, y * u); }); g.stroke(); g.globalAlpha = 1; g.fillStyle = c("#1d3252", "#5a2d24"); g.beginPath(); g.ellipse(-26 * u, 0, 4 * u, 9 * u, 0, 0, 7); g.fill(); g.stroke(); g.restore();
    for (let x = 0; x < W + 20 * u;) { const a = (7 + r() * 11) * u, h = bank(x + a / 2), v = h * (.7 + r() * .5); P.push([x, H - v * .72], [x + a * .3, H - v], [x + a * .85, H - v * .9]); x += a; }
    poly(g, [[0, H]].concat(P, [[W + 20 * u, H]]), nk); g.strokeStyle = rim; g.lineWidth = .8 * u; g.beginPath(); for (let i = 0; i < P.length - 2; i += 3) if (bank(P[i][0]) > 4 * u) { const q = P[i][0] < fx ? 1 : 0; g.moveTo(P[i + q][0], P[i + q][1]); g.lineTo(P[i + q + 1][0], P[i + q + 1][1]); } g.stroke();
    [[0, 46 * u], [W, W - 46 * u]].forEach((q) => { g.fillStyle = lin(g, q[0], 0, q[1], 0, [[0, "rgba(4,7,15,.6)"], [1, "rgba(4,7,15,0)"]]); g.fillRect(Math.min(q[0], q[1]), 0, 46 * u, H); });
  }
  let kit = null;
  const build = (g, W, H, u, k) => { const z = g.canvas.width / W, key = W + "|" + H + "|" + z; if (kit && kit.key === key) return kit; const fx = W * .335, full = mk(W * z, H * z), f = full.getContext("2d"); f.scale(z, z); paint(f, W, H, u, k, 1);
    const fog = mk(128, 32), q = fog.getContext("2d"); q.scale(1, .25); k.glow(q, 64, 64, 64, "#cfe6fb", .5, false);
    const mote = mk(24, 24), mg = mote.getContext("2d"); k.glow(mg, 12, 12, 12, "#ffc983", .9); k.glow(mg, 12, 12, 5, "#fff3d6", 1);
    const gl = ["#ff7a34", "#ffd48a"].map((c) => { const a = mk(128, 128); k.glow(a.getContext("2d"), 64, 64, 64, c, 1); return a; });
    const far = (W - fx) / u, pil = []; for (let i = -Math.ceil(fx / u / 92) - 1; i <= Math.ceil(far / 92) + 1; i++) { const x = px(i), d = k.cl((Math.abs(x) - 52) / (far - 52), 0, 1); pil.push({ x, i, s: x > 0 ? 1 : -1, t0: .24 + .47 * d + (x < 0 ? .05 : 0) }); }
    const nx = Math.ceil(W / u / 8), mask = mk(nx, 20);
    return kit = { key, z, full, fog, mote, gl, pil, nx, mask, mg: mask.getContext("2d"), out: mk(W * z, H * z), wat: mk(W * z, 26 * u * z), at: -1, old: null, hot: [0, 0] }; };
  // how warm the hall is at x, y (in u from the altar, y up) when the song is at p
  const heat = (s, k, x, y, p) => { const A = k.ease((p - .15) / .22); if (A <= 0) return 0; const L = s.pil; let i = 0; while (i < L.length - 2 && L[i + 1].x < x) i++; const m = k.ease((x - L[i].x) / (L[i + 1].x - L[i].x)), q = (e) => k.ease((p - e.t0 - y * .0005) / .13), bay = q(L[i]) * (1 - m) + q(L[i + 1]) * m;
    const pool = A * k.ease(1.15 - Math.hypot(x / (44 + 56 * A), (y - 42) / (36 + 34 * A))), last = k.ease((p - .74) / .15); return 1 - (1 - pool * .95) * (1 - bay * (.86 + .14 * last)); };
  const POOL = [[-9, 28.5], [-24, 26], [-18, 22.5], [-44, 19.5], [-66, 15], [-40, 11.5], [-30, 8], [4, 6.5], [30, 9], [70, 11], [58, 15], [30, 17], [20, 20.5], [11, 23], [9, 28]], PUD = [[-15, .2], [-9, 1.9], [3, 1.4], [13, 2.2], [21, .3], [12, -1.5], [2, -1.1], [-8, -2.2]];
  const blob = (g, a, X, Y) => { const n = a.length, m = (i) => { const p = a[i % n], q = a[(i + 1) % n]; return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; }, o = m(n - 1); g.moveTo(X(o[0]), Y(o[1])); for (let i = 0; i < n; i++) { const e = m(i); g.quadraticCurveTo(X(a[i][0]), Y(a[i][1]), X(e[0]), Y(e[1])); } g.closePath(); };
  const fc = (e) => e.i === 2 || e.i === 6 ? 20.5 : 23.6;
  // redone only when p has moved a little, and only the columns that changed
  const thaw = (s, k, W, H, u, p) => { const n = Math.round(k.cl(p, 0, 1) * 500); if (s.at === n) return; s.at = n; const N = s.nx, z = s.z, P = n / 500, a = new Uint8ClampedArray(N * 20); let lo = N, hi = -1, h0 = N, h1 = -1;
    for (let j = 0; j < 20; j++) for (let i = 0; i < N; i++) { const v = a[j * N + i] = 255 * heat(s, k, ((i + .5) / N * W - W * .335) / u, (1 - (j + .5) / 20) * H / u, P); if (!s.old || s.old[j * N + i] !== v) { lo = Math.min(lo, i); hi = Math.max(hi, i); } if (v) { h0 = Math.min(h0, i); h1 = Math.max(h1, i); } }
    s.old = a; const cw = s.out.width / N, c0 = (i) => Math.floor(Math.max(0, i - 1) * cw), c1 = (i) => Math.ceil(Math.min(N, i + 2) * cw); s.hot = h1 < 0 ? [0, 0] : [c0(h0), c1(h1)];
    if (hi >= 0) { const d = s.mg.createImageData(N, 20), o = s.out.getContext("2d"), x = c0(lo), w = c1(hi) - x; a.forEach((v, i) => { d.data[i * 4 + 3] = v; }); s.mg.putImageData(d, 0, 0); o.save(); o.beginPath(); o.rect(x, 0, w, s.out.height); o.clip(); o.clearRect(x, 0, w, s.out.height); o.drawImage(s.mask, 0, 0, s.out.width, s.out.height); o.globalCompositeOperation = "source-in"; o.drawImage(s.full, x, 0, w, s.out.height, x, 0, w, s.out.height); o.restore(); }
    // meltwater: one pool before the steps and one at the foot of each thawed pillar, still and dark
    const g = s.wat.getContext("2d"), X = (x) => W * .335 + x * u, Y = (y) => (30 - y) * u, w = k.ease((P - .15) / .4), q0 = k.ease((P - .2) / .5); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, s.wat.width, s.wat.height); g.scale(z, z); g.beginPath(); if (q0 > 0) blob(g, POOL.map((a) => [a[0] * q0, 28.5 + (a[1] - 28.5) * q0]), X, Y);
    s.pil.forEach((e) => { const q = k.ease((P - e.t0 - .03) / .22); if (q > 0) blob(g, PUD.map((a) => [e.x - e.s * 2 + a[0] * q * 1.15, fc(e) + a[1] * q]), X, Y); });
    g.fillStyle = lin(g, 0, Y(28), 0, Y(6), [[0, k.mix("#6f8fb0", "#c98f72", w, .8)], [.3, k.mix("#2c4a70", "#4d5273", w, .85)], [1, "rgba(16,30,58,.88)"]]); g.fill(); g.strokeStyle = k.mix("#bcdcf6", "#ffd9ae", w, .24); g.lineWidth = .5 * u; g.stroke(); };
  SC["bring-me"] = { cd: "evanescence-fallen", song: /^bring me to life/i,
    back(g, W, H, u, k) { paint(g, W, H, u, k, 0); build(g, W, H, u, k); },
    move(g, W, H, u, k, t, p) {
      const s = build(g, W, H, u, k), fx = W * .335, X = (x) => fx + x * u, Y = (y) => H - y * u, w = k.ease((p - .15) / .4), a2 = k.ease((p - .28) / .6), fin = k.ease((p - .68) / .22);
      const b = k.beat(t, 47.5).f, hump = (c, d) => Math.exp(-Math.pow((b - c) / d, 2)), hb = hump(.14, .07) + .6 * hump(.4, .09), pulse = 1 + hb * (.1 + .18 * w);
      if (p > .15) { thaw(s, k, W, H, u, p); const a = s.hot[0], b = s.hot[1] - a; if (b > 0) g.drawImage(s.out, a, 0, b, s.out.height, a / s.z, 0, b / s.z, H); }
      // moonlight falling in from the window
      const m = (.17 + .04 * Math.sin(t * .5)) * (1 + .35 * fin), mc = k.mix("#a9d2ff", "#ffc98c", a2); g.globalCompositeOperation = "lighter"; const bm = lin(g, 0, Y(98), 0, Y(12), [[0, mc.replace("1.000)", (m * .45).toFixed(3) + ")")], [1, mc.replace("1.000)", "0)")]]); [0, 5, 10].forEach((d) => poly(g, [[X(-15 + d), Y(96)], [X(18 - d * .6), Y(96)], [X(112 - d * 2.4), Y(10)], [X(30 + d * 2.4), Y(10)]], bm));
      g.globalCompositeOperation = "source-over"; for (let i = 0; i < 5; i++) { const x = ((i * .23 + t * (.006 + i * .0012)) % 1.3 - .2) * W; g.globalAlpha = (.5 - .06 * i) * (1 - .92 * a2); g.drawImage(s.fog, x, Y(43 - i * 5), 130 * u, 16 * u); } g.globalAlpha = 1;
      // the water mirrors the light above it: the flame breaks into slow ripples, wider as they come nearer
      if (p > .2) { g.drawImage(s.wat, 0, Y(30), W, s.wat.height / s.z); const q0 = k.ease((p - .2) / .5), wet = []; s.pil.forEach((e) => { const q = k.ease((p - e.t0 - .03) / .22); if (q > .01 && e.x > -fx / u - 20 && e.x < (W - fx) / u + 20) wet.push([e, q]); });
        const dash = (x, y, a, c, h) => { g.fillStyle = c; g.beginPath(); g.ellipse(X(x), Y(y), a * u, h * u, 0, 0, 7); g.fill(); };
        for (let j = 0; j < 9; j++) { const y = 27.4 - j * 2.3 * q0, a = (3.4 + j * 1.25) * q0 * (.8 + .2 * Math.sin(t * 1.7 + j * 1.9)) * (1 + .12 * hb), x = Math.sin(t * 1.1 + j * 2.3) * (.4 + j * .16); dash(x, y, a * 1.9, k.mix("#9cc8f2", "#ff9d52", w, .34 * q0), .95); dash(x, y, a * .8, k.mix("#e6f4ff", "#ffe9bd", w, .85 * q0 * (1 - j * .07)), .5); }
        for (let j = 0; j < 8; j++) { const v = (t * .05 + j * .37) % 1; dash([-46, 34, -30, 52, -18, 44, -56, 24][j] * q0 + Math.sin(t * .4 + j) * 2 * q0, 28.5 + ([15, 13, 10.5, 11.8, 20, 14, 14, 10.5][j] - 28.5) * q0, (4 + j % 3 * 2) * q0, k.mix("#a9cbea", j % 2 ? "#ffc58a" : "#9db8da", w, .5 * Math.sin(Math.PI * v) * q0), .3); }
        wet.forEach((e, n) => { const c = fc(e[0]); for (let j = 0; j < 3; j++) dash(e[0].x - e[0].s * (5 - j * .8) + Math.sin(t * 1.3 + j * 2 + n) * .5, c + (1.2 - j * 1.1) * e[1], (3 + j + .8 * Math.sin(t * 1.9 + j + n)) * e[1], k.col("#ffd59c", .62 * e[1] * (1 - j * .2)), .42); });
        // drops from the thawing capitals, each into its own pool
        wet.forEach((e, n) => { if (e[0].i === 2 || e[0].i === 6) return; const x = X(e[0].x - e[0].s * 9), f = (t * .36 + n * .37) % 1, y = 87, end = 23.8, al = e[1] * (1 - .5 * fin); if (f < .55) { const q = f / .55; g.fillStyle = k.col("#ffe2b4", al * .9); g.fillRect(x, Y(y - (y - end) * q * q), .9 * u, (1.4 + 3 * q) * u); } else { const q = (f - .55) / .45; g.strokeStyle = k.col("#ffe6c2", al * (1 - q) * .8); g.lineWidth = .6 * u; g.beginPath(); g.ellipse(x, Y(end), (1 + 7 * q) * u, (.3 + 1.5 * q) * u, 0, 0, 7); g.stroke(); } }); }
      // the light on the altar: a frozen spark, then a flame
      const ex = X(0), ey = Y(57.5); k.glow(g, ex, ey, 24 * u * pulse, "#79b4ff", .75 * (1 - w)); if (w > 0) { g.globalCompositeOperation = "lighter"; [[(30 + 50 * w + 50 * fin) * u * pulse, .62 * w], [(12 + 10 * w) * u * pulse, .9 * w]].forEach((e, i) => { g.globalAlpha = e[1]; g.drawImage(s.gl[i], ex - e[0], ey - 3 * u - e[0], e[0] * 2, e[0] * 2); }); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; }
      const h = (2.2 + 9.5 * w) * pulse * u, v = Math.sin(t * 5.1) * .7 * w * u + Math.sin(t * 8.3) * .4 * w * u, fl = (n, c) => { const a = (1.5 + 1.7 * w) * n * u, y = ey + 1.6 * u; g.fillStyle = c; g.beginPath(); g.moveTo(ex, y); g.bezierCurveTo(ex - a * 1.5, y, ex - a, y - h * n * .5, ex + v * n, y - h * n); g.bezierCurveTo(ex + a, y - h * n * .5, ex + a * 1.5, y, ex, y); g.fill(); }; fl(1, k.mix("#9accff", "#ffa040", w)); fl(.62, k.mix("#e8f5ff", "#fffbea", w));
      const sh = 1 - k.ease((p - .15) / .27); if (sh > 0) [[-4, 5, -5.5], [4, 6.5, 5], [-1.6, 9.5, -2.4], [2, 8, 3]].forEach((q, i) => poly(g, [[X(q[0] - 1.8), Y(55.6)], [X(q[2] - .8), Y(55 + q[1] * sh)], [X(q[2] + .3), Y(56 + q[1] * sh)], [X(q[0] + 1.8), Y(55.6)]], k.col(i % 2 ? "#cfe8ff" : "#8dbbe8", .5 * sh)));
      // someone small at the foot of the steps
      const mx = 21, my = 25.5, sw = (Math.sin(t * 1.3) * .8 + Math.sin(t * 2.1) * .4) * (.15 + w); poly(g, [[X(mx - 2), Y(my)], [X(mx + 3), Y(my)], [X(mx + 25 + 9 * w), Y(my - 11)], [X(mx + 15 + 9 * w), Y(my - 13)]], k.col("#050812", .3 + .25 * w));
      const cl = (dx, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(X(mx + dx - 2.6), Y(my)); g.quadraticCurveTo(X(mx + dx - 2.2), Y(my + 8), X(mx + dx - 1.4), Y(my + 11.4)); g.lineTo(X(mx + dx + 1.2), Y(my + 11.4)); g.quadraticCurveTo(X(mx + dx + 2.4), Y(my + 7), X(mx + dx + 4 + sw), Y(my + .2)); g.quadraticCurveTo(X(mx + dx), Y(my - 1), X(mx + dx - 2.6), Y(my)); g.fill(); g.beginPath(); g.ellipse(X(mx + dx), Y(my + 13), 1.65 * u, 2 * u, 0, 0, 7); g.fill(); }; cl(-.6, k.mix("#a9cbea", "#ffbd74", w)); cl(.1, k.mix("#0a1424", "#1d0c12", w));
      // snow; where the hall is warm the same flakes come down as soft light
      const N = Math.min(130, Math.round(W / u / 6.5)); g.fillStyle = "#eaf5ff"; for (let i = 0; i < N; i++) { const z = .5 + (i * 7 % 10) / 10, y = ((i * .618 + t * .028 * z) % 1), x = (((i * .3819 + Math.sin(t * .4 + i) * .012 - t * .008 * z) % 1) + 1) % 1 * W, yy = 122 - 104 * y, h = heat(s, k, (x - fx) / u, yy, p), e = Math.min(1, (1 - y) * 6, y * 8), q = z * u;
        if (h < .98) { g.globalAlpha = k.cl((.35 + .4 * (z - .5)) * (1 - h) * e, 0, 1); g.fillRect(x, Y(yy), q, q); } if (h > .02) { g.globalAlpha = k.cl(h * e * (.3 + .45 * fin) * (.8 + .2 * Math.sin(t * .9 + i * 2)), 0, 1); const r = (1.6 + 2.6 * z * (.5 + .5 * fin)) * u; g.drawImage(s.mote, x - r, Y(yy) - r, r * 2, r * 2); } }
      if (w > 0) for (let i = 0; i < 16; i++) { const f = (t * (.1 + i % 4 * .02) + i * .618) % 1; g.globalAlpha = w * Math.sin(Math.PI * f) * .9; g.fillStyle = i % 3 ? "#ffb45e" : "#ffe6b0"; g.fillRect(ex + (Math.sin(i * 5 + t * .7 + f * 4) * (3 + 20 * f)) * u, ey - (6 + 52 * f) * u, 1.1 * u, 1.1 * u); }
      g.globalAlpha = 1;
    } };
}
{
  const TAU = 6.2832, BPM = 91, INK = "#0d4650", TEAL = "#13787a", MINT = "#8fe0d2", CREAM = "#fff2d6", CORAL = "#ee4b3a", SUN = "#ffcb2e", RED = "#b92f2c", WOOD = "#e8a860";
  let c, sh = null;   // sh: one flat colour while the shadow pass is drawn
  const cl = (x) => Math.max(0, Math.min(1, x)), ez = (x) => { x = cl(x); return x * x * (3 - 2 * x); }, mod4 = (x) => ((x % 4) + 4) % 4;
  const F = (a) => { c.fillStyle = sh || a; }, R = (a, x, y, w, h) => { F(a); c.fillRect(x, y, w, h); };
  const P = (a, ...q) => { F(a); c.beginPath(); for (let i = 0; i < q.length; i += 2) c.lineTo(q[i], q[i + 1]); c.closePath(); c.fill(); };
  const C = (a, x, y, r, r2) => { F(a); c.beginPath(); c.ellipse(x, y, r, r2 || r, 0, 0, TAU); c.fill(); };
  const L = (a, w, ...q) => { c.strokeStyle = sh || a; c.lineWidth = w; c.beginPath(); for (let i = 0; i < q.length; i += 2) c.lineTo(q[i], q[i + 1]); c.stroke(); };
  const at = (x, y, a, f, sy) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (sy) c.scale(2 - sy, sy); f(); c.restore(); };
  // the machine is a row of stations, each two beats long; the ball goes down, up, down, up. A new ball every four beats.
  const setup = (W, H, u) => { const n = Math.max(3, Math.round(W / u / 97.5)), s = Math.min(1.04 * u, W / n / 97.5), M = W / s / n, seq = n < 6 ? ["pail", "wheel", "lamp", "chair", "pail"] : ["lamp", "chair", "pail", "wheel", "brolly", "plank", "lamp", "chair", "pail", "wheel", "brolly", "plank"]; return { n, s, M, seq, len: W / s, oy: H - 10 * u - 172 * s }; };
  const enter = (g, S) => { c = g; g.translate(0, S.oy); g.scale(S.s, S.s); g.lineCap = g.lineJoin = "round"; };
  // [beat, x, y, height of the arc on the way here]
  const PATH = {
    pail: [[0, 0, 86], [.62, 41, 88], [1, 51, 104, 3], [1.2, 51, 104.5], [1.4, 63, 112], [1.6, 72, 128.4, 3], [2, 97.5, 134]],
    wheel: [[0, 0, 134], [.5, 25.7, 133.3], [1.5, 72.3, 86.7], [2, 97.5, 86]],
    lamp: [[0, 0, 86], [.42, 23, 87], [.6, 34, 88, .8], [.95, 44, 96], [1.25, 56, 103.5, 4], [1.5, 68, 113.5, 6], [1.75, 80, 123.5, 6], [2, 97.5, 134, 5]],
    chair: [[0, 0, 134], [.5, 25, 138.5, 1], [1, 56, 123.5, 14], [1.9, 91, 86, 15], [2, 97.5, 86]],
    brolly: [[0, 0, 86], [.5, 31, 88], [.75, 54, 95.7, 2], [1.25, 77, 108.3, 2.2], [1.5, 87, 131, 5], [2, 97.5, 134]],
    plank: [[0, 0, 134], [.5, 22, 140, 1], [1.02, 24, 140.4], [1.92, 91, 86, 24], [2, 97.5, 86]] };
  const HI = { pail: 38, lamp: 21, brolly: 27 };   // where the hanging pipe of a downhill station ends
  const spin = (f) => 3.1416 * (ez(f - .5) + ez(f - 2.5));
  const ballAt = (kind, f, M) => {
    if (kind == "wheel" && f > .5 && f < 1.5) { const a = 2.3562 + spin(f); return [49 + 33 * Math.cos(a), 110 + 33 * Math.sin(a)]; }
    const q = PATH[kind]; let i = 1; while (i < q.length - 1 && f > q[i][0]) i++; const a = q[i - 1], b = q[i], m = cl((f - a[0]) / (b[0] - a[0])), bx = i == q.length - 1 ? M : b[1];
    return [a[1] + (bx - a[1]) * m, a[2] + (b[2] - a[2]) * m - (b[3] || 0) * 4 * m * (1 - m)];
  };
  const ball = (x, y, a) => { C("#fffaf0", x, y, 4.6); if (sh) return; c.save(); c.translate(x, y); c.rotate(a); F("#e23a32"); c.beginPath(); c.arc(0, 0, 4.6, -.62, .62); c.arc(0, 0, 4.6, 2.52, 3.76); c.fill(); c.restore(); c.strokeStyle = "rgba(90,30,50,.3)"; c.lineWidth = 1.2; c.beginPath(); c.arc(x, y, 4, -.2, 1.9); c.stroke(); C("#ffffff", x - 1.6, y - 1.9, 1.1); };
  const pipe = (a, hi, x0, y0, x1, y1) => { L(a, 3.8, x0, y0, x1, y1); if (!sh) { L(hi, .9, x0, y0 - 1.3, x1, y1 - 1.3); L("rgba(10,40,50,.25)", .8, x0, y0 + 1.4, x1, y1 + 1.4); } };
  const leg = (x, y) => { R(CREAM, x - .9, y, 1.8, 150 - y); R(CREAM, x - 3.4, 148.6, 6.8, 1.6); if (!sh) R("rgba(120,60,40,.3)", x + .3, y + 2, .6, 146 - y); };
  const tin = (x, y, w, h, a) => { R(a, x - w / 2, y - h, w, h); if (sh) return; R("rgba(255,255,255,.4)", x - w / 2 + 1, y - h, 1.2, h); R("rgba(60,10,40,.2)", x + w / 2 - 2.2, y - h, 2.2, h); R(CREAM, x - w / 2, y - h * .66, w, h * .3); R("#d9e4df", x - w / 2 - .5, y - h - .8, w + 1, 1.5); };

  // everything that holds still
  const fixed = (S, kind, i) => {
    const { M, seq } = S, before = seq[(i + seq.length - 1) % seq.length], lo = (to) => { const x0 = i ? { pail: 64 - M, lamp: 87 - M, brolly: 82 - M }[before] : -9; if (before == "pail" && i) pipe(SUN, "#fff3b0", x0, 131.4, 0, 138.6); pipe(SUN, "#fff3b0", before == "pail" ? 0 : x0, 138.6, to, 138.6); leg(to - 5, 140); if (before == "pail" && i) leg(70 - M, 134); };
    const shelf = (x) => { R(CREAM, x, 103, 36, 2.2); P(WOOD, x + 4, 105, x + 7, 105, x + 4, 110); P(WOOD, x + 29, 105, x + 32, 105, x + 29, 110); tin(x + 7, 103, 8, 9, CORAL); tin(x + 16.5, 103, 7, 7, TEAL); R(MINT, x + 23, 93, 3, 10); R(SUN, x + 26.2, 91.5, 2.6, 11.5); P(INK, x + 29.2, 103, x + 32, 92.5, x + 34.4, 93.2, x + 31.8, 103); };
    const tools = (x) => { R(CREAM, x, 77, 30, 1.8); for (const q of [4, 15, 25]) R(INK, x + q - .5, 78, 1, 3);
      R(WOOD, x + 3, 80, 2.2, 15); P(INK, x - .5, 79.5, x + 8, 79.5, x + 8, 83, x + 1.5, 83.6);
      P(CORAL, x + 11.5, 80, x + 18.5, 80, x + 18, 86, x + 12, 86); P("#dcebe5", x + 12, 86, x + 18, 86, x + 16.6, 104, x + 14.6, 104);
      R(SUN, x + 24, 80, 2, 11); R("#dcebe5", x + 23, 90.5, 4, 2.4); P(INK, x + 23, 93, x + 27, 93, x + 26.4, 98, x + 25, 99.6, x + 23.6, 98); };
    if (kind == "pail") { tools(65); L(CORAL, 2.4, 51, 107, 51, 149); L(CORAL, 2, 44, 149, 51, 140, 58, 149); tin(13, 150, 13, 12, SUN); tin(27.5, 150, 13, 12, CORAL); }
    if (kind == "wheel") { lo(19); L(CORAL, 2.6, 36, 149.4, 49, 110, 62, 149.4); L(CORAL, 1.6, 41, 134, 57, 134); R(CREAM, 67, 139, 14, 11); if (!sh) { R("rgba(90,40,40,.18)", 78, 139, 3, 11); for (let j = 0; j < 4; j++) R(TEAL, 74 + j * 1.3, 142, .6, 5); } P(CORAL, 86, 140, 97, 140, 95.4, 150, 87.6, 150); R("#ff7a5e", 85.4, 138.6, 12.2, 2.4); }
    if (kind == "lamp") { C("#fffaf0", 79, 87, 9.8); if (!sh) { c.strokeStyle = INK; c.lineWidth = 1.7; c.beginPath(); c.arc(79, 87, 9.6, 0, TAU); c.stroke(); for (let j = 0; j < 12; j++) at(79, 87, j * TAU / 12, () => R(INK, -.35, -7.9, .7, j % 3 ? 1.1 : 2)); }
      for (const [x, y] of [[50, 128], [62, 138], [74, 148]]) { R(WOOD, x, y, 12, 150 - y); if (!sh) { R("#ffd596", x, y, 12, 1.2); for (let q = y + 5; q < 149; q += 5) R("rgba(110,50,30,.35)", x, q, 12, .8); R("rgba(110,50,30,.22)", x + 10, y, 2, 150 - y); } }
      R(CORAL, 16, 147, 16, 3); C(CORAL, 24, 147, 5, 2.4); }
    if (kind == "chair") { lo(17); shelf(3); tin(25, 150, 13, 6.6, CORAL); R(CREAM, 18, 142.6, 14, 1.8); }
    if (kind == "brolly") { tools(66); L(CREAM, 1.8, 50, 100, 50, 145); tin(50, 150, 14, 11, TEAL); tin(18, 150, 13, 12, CORAL); tin(18, 138, 11, 9, SUN); }
    if (kind == "plank") { lo(14); shelf(6); C(CREAM, 48, 142.4, 7.6); if (!sh) { C(CORAL, 48, 142.4, 5.2); C(INK, 48, 142.4, 2.4); } }
  };
  // hop of a thing struck at beat h: a squash, a jump, a small jump, then little skips that grow with the song
  const hop = (f, h, p) => { const q = mod4(f - h), s = (a, b) => Math.sin(3.1416 * cl((q - a) / b)); return { y: 5.5 * s(.1, .55) + 2 * s(.65, .35) + (q > 1 ? 2.6 * p * Math.sin(3.1416 * (q % 1)) : 0), sq: 1 - .22 * s(0, .16), r: .16 * s(.1, .9) }; };
  const ring = (f, h, w, d) => { const q = mod4(f - h); return Math.sin(q * w) * Math.exp(-q * d); };
  const bottle = (a, x, y, h) => at(x, y - h.y, h.r, () => { F(a); c.beginPath(); c.moveTo(-4.2, 0); c.lineTo(-4.2, -10); c.quadraticCurveTo(-4.2, -14, -1.7, -15.6); c.lineTo(-1.7, -18); c.lineTo(1.7, -18); c.lineTo(1.7, -15.6); c.quadraticCurveTo(4.2, -14, 4.2, -10); c.lineTo(4.2, 0); c.fill(); R(CORAL, -2.4, -20, 4.8, 2.8); if (!sh) { R("rgba(255,255,255,.75)", -3, -10.5, 1.1, 8.5); R("rgba(10,60,80,.2)", 2.4, -11, 1.8, 11); R("rgba(255,255,255,.5)", -4.2, -7.5, 8.4, 3); } }, h.sq);

  const moving = (S, kind, i, X, p) => {
    const f = mod4(X - 2 * i), { M, seq } = S, before = seq[(i + seq.length - 1) % seq.length];
    if (HI[kind]) { const x0 = i && before == "wheel" ? 78 - M : 85 - M, x1 = HI[kind], w = 1.7 * ring(f, 3.85, 4.4, .8); at(w, 0, 0, () => { for (const x of [x0 + 5, x1 - 5]) L(CREAM, .8, x - w, -30, x, 91); pipe(TEAL, MINT, x0, 90.9, x1, 92.5); for (const x of [x0 + 5, x1 - 5]) R(CORAL, x - 1.2, 88.4, 2.4, 6); }); }
    if (i >= S.n) return;
    const on = f < 2 ? ballAt(kind, f, M) : null, roll = on ? (i * M + on[0]) / 4.6 : 0;
    if (kind == "wheel") { L(sh || INK, .8, 50, 106, 75, 140); L(sh || INK, .8, 47, 113, 72, 146); const s = spin(f), T = (a, r) => [49 + r * Math.cos(a), 110 + r * Math.sin(a)]; c.beginPath(); c.arc(49, 110, 30, 0, TAU); c.strokeStyle = sh || INK; c.lineWidth = 3.4; c.stroke(); if (!sh) { c.beginPath(); c.arc(49, 110, 27.6, 0, TAU); c.strokeStyle = CREAM; c.lineWidth = 1.4; c.stroke(); c.beginPath(); c.arc(49, 110, 30.6, 3.3, 4.9); c.strokeStyle = "#4fa8a4"; c.lineWidth = .9; c.stroke(); }
      c.strokeStyle = sh || CREAM; c.lineWidth = .55; c.beginPath(); for (let j = 0; j < 18; j++) { const a = s + j * TAU / 18, q = T(a, 27.6), z = T(a + (j % 2 ? .9 : -.9), 3); c.moveTo(q[0], q[1]); c.lineTo(z[0], z[1]); } c.stroke(); C(CORAL, 49, 110, 4.4); if (!sh) C(CREAM, 49, 110, 1.6); C(CORAL, 73.6, 143.2, 3.6); }
    if (kind == "chair") { const r = .17 * ring(f, 1, 5, .95); at(58 + r * 40, 110, r, () => {
        L("#a8432f", 1.8, -3, 16, -4.6, 36); L("#a8432f", 1.8, 16, 16, 17.6, 34); L("#a8432f", 2, 15.5, 16, 20, -10);
        for (const y of [-8, -1.5, 5]) L(CREAM, 2.4, 14.6 - y * .17, y + 2, 18.4 - y * .17, y);
        c.strokeStyle = sh || INK; c.lineWidth = 2.4; c.beginPath(); c.arc(0, 0, 38.8, 1.03, 2.12); c.stroke();
        L(CORAL, 2.2, -10, 20, -12, 36.6); L(CORAL, 2.2, 9.5, 20, 11.6, 36.6); L(CORAL, 2.4, 9.6, 19, 14.6, -7.6); P(CORAL, -13, 20.6, 11, 20.6, 17, 17.6, -7, 17.6); P(SUN, -11, 19.6, 9, 19.6, 14, 17.4, -6, 17.4); R("#c93a30", -13, 20.4, 24, 1.8); }); }
    if (kind == "lamp") { const q = f - .95, d = f < .6 ? 0 : q < 0 ? ez((f - .6) / .35) : Math.exp(-1.5 * q) * Math.cos(6.3 * q), y = 97 + 6 * d; L(CORAL, 2.2, 24, 146, 11 - d, 119 + d, 33, y - 1); C(CREAM, 11 - d, 119 + d, 2.3); at(34, y, .1 + .34 * d, () => { C("#fff0a8", 0, 6, 4.4, 3.6); P(INK, -5, -5, 5, -5, 11.4, 6, -11.4, 6); if (!sh) { P("#4fa8a4", -4.4, -4.6, -2.6, -4.6, -7.6, 5.4, -10.2, 5.4); R(CORAL, -5.4, -5.8, 10.8, 1.8); } }); }
    if (kind == "brolly") { const d = Math.max(0, ring(f, .75, 4.5, 1.6)) * 3, tw = 1.5708 * ez((f - .75) / 1.4); at(50, 100 + d, .05 * ring(f, .75, 4.5, 1), () => { R(CREAM, -.7, -4, 1.4, 5); for (let j = 0; j < 8; j++) { const a = tw + j * .7854 - 3.1416, b = a + .7854; if (Math.cos(a) <= 0 && Math.cos(b) <= 0) continue; const e = (z) => 28 * (Math.cos(z) > 0 ? Math.sin(z) : Math.sin(z) > 0 ? 1 : -1), x = e(a), z = e(b); F(j % 2 ? CREAM : CORAL); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(x * .82, 1, x, 14); c.quadraticCurveTo((x + z) / 2, 11, z, 14); c.quadraticCurveTo(z * .82, 1, 0, 0); c.fill(); } }); }
    if (kind == "plank") { const back = ez((f - 2.7) / .9), a = f < 1 ? .2 : .2 - .4 * cl((f - 1) / .1) + .4 * back, up = f < .7 ? 0 : f < 1 ? (f - .7) / .3 : 1, y = f < 1 ? 111 + 23.6 * up * up : f < 1.1 ? 134.6 + 96 * (f - 1) : 144.2 - 33.2 * ez((f - 2.1) / 1.5);
      at(48, 134, -a, () => { R(SUN, -29, -1.2, 58, 2.8); if (!sh) R("#fff3b0", -29, -1.2, 58, .8); }); L(CREAM, .8, 72, -30, 72, y - 24); const k0 = y - 8; c.strokeStyle = sh || INK; c.lineWidth = 1.5; c.beginPath(); c.arc(72, k0 - 9, 6, 3.3, 6.12); c.stroke(); P(TEAL, 63, k0 - 4, 57, k0 - 9, 58.6, k0 - 10, 65, k0 - 7); P(TEAL, 66, k0 - 9.4, 78, k0 - 9.4, 81, k0, 63, k0); R(INK, 67, k0 - 10.6, 10, 1.6); C(CORAL, 72, k0 - 11.6, 1.6); if (!sh) P(MINT, 67, k0 - 8.6, 68.4, k0 - 8.6, 66.4, k0 - 1, 64.6, k0 - 1); }
    if (on) { if (!sh) for (const q of [.13, .065]) if (f > q) { const b = ballAt(kind, f - q, M); C("rgba(255,250,240," + (.3 - q).toFixed(2) + ")", b[0], b[1], 4.2); } ball(on[0], on[1], roll); }
    if (kind == "pail") { const a = 1.95 * (ez((f - 1.05) / .3) - ez((f - 1.75) / .5)) + (f > 2.2 ? .2 * ring(f, 2.2, 7, 1.6) : 0), h = hop(f, 1, p); at(51, 105 + (f > 1 && f < 1.05 ? 1 : 0), a, () => { P(SUN, -8.6, -8, 8.6, -8, 6.6, 9, -6.6, 9); if (!sh) { P("#fff3b0", -7, -7, -5, -7, -4, 8.4, -5.4, 8.4); P("rgba(170,70,20,.3)", 5, -7, 8.4, -7, 6.5, 9, 3.8, 9); } if (!sh) { R("#e39a1c", -7.7, -1.6, 15.4, .9); R("#e39a1c", -7.1, 4.4, 14.2, .9); } R(CREAM, -9.4, -9.4, 18.8, 2.2); c.strokeStyle = sh || INK; c.lineWidth = 1.1; c.beginPath(); c.arc(0, -7.6, 8.4, .1, 3.04); c.stroke(); }); at(20, 137.2 - h.y, h.r, () => tin(0, 0, 13, 11, MINT), h.sq); }
    if (kind == "wheel") { const s = spin(f); for (let j = 0; j < 6; j++) { const a = 2.3562 + s + j * TAU / 6, x = 49 + 33 * Math.cos(a), y = 110 + 33 * Math.sin(a); F(j % 2 ? SUN : CREAM); c.beginPath(); c.arc(x, y + .8, 5.8, 0, 3.1416); c.fill(); if (!sh) R(j % 2 ? "#fff3b0" : "#ffffff", x - 5.8, y + .4, 11.6, 1); }
      for (let j = 0; j < 7; j++) { const a = -1.5708 + (j - 3) * .42 + .07 * Math.sin(X * 1.5708 + j), l = 23 - Math.abs(j - 3) * 2.6, x = 91.5 + Math.cos(a) * l, y = 139 + Math.sin(a) * l; F(j % 2 ? INK : "#1c8f80"); c.beginPath(); c.moveTo(91.5, 139); c.quadraticCurveTo((91.5 + x) / 2 - 3.4, (139 + y) / 2, x, y); c.quadraticCurveTo((91.5 + x) / 2 + 3.4, (139 + y) / 2, 91.5, 139); c.fill(); } }
    if (kind == "lamp") { bottle(MINT, 56, 128, hop(f, 1.25, p)); bottle(CREAM, 68, 138, hop(f, 1.5, p)); bottle(SUN, 80, 148, hop(f, 1.75, p)); const h = 10 + 5 * p; if (!sh) { at(79, 87, h * TAU / 12, () => R(INK, -.8, -5, 1.6, 6)); at(79, 87, h * TAU, () => R(INK, -.5, -7.4, 1, 8.6)); C(CORAL, 79, 87, 1.4); } }
    if (kind == "chair") { [CORAL, SUN, MINT, CREAM].forEach((a, j) => { const x = 82.4 + j * 3.3, y = 133 - (j * 5) % 4 - (3 + 5 * p) * Math.abs(Math.sin(3.1416 * (X * .5 + j * .25))); R(a, x - 1.2, y, 2.4, 16); P("#ffe0ae", x - 1.2, y, x, y - 4, x + 1.2, y); if (!sh) P(INK, x - .4, y - 2.7, x, y - 4, x + .4, y - 2.7); }); tin(87.4, 150, 14, 12, TEAL); }
  };

  SC["cant-stop"] = { cd: "red-hot-chili-peppers-by-the-way", song: /^can['\u2019]?t stop/i,
    back(g, W, H, u, k) {
      const S = setup(W, H, u), r = k.rng(91), { n, M, len } = S; sh = null;
      g.fillStyle = "#f29446"; g.fillRect(0, 0, W, H); g.save(); enter(g, S);
      let q = g.createLinearGradient(0, 50, 0, 124); q.addColorStop(0, "#e67f34"); q.addColorStop(1, "#ffb566"); g.fillStyle = q; g.fillRect(0, -60, len, 184);
      for (let i = 0; i < len / 3; i++) { g.fillStyle = r() < .5 ? "rgba(255,226,170,.16)" : "rgba(190,80,30,.09)"; g.fillRect(r() * len, 50 + r() * 72, 1 + r() * 5, .6); }
      // panelling, rail, skirting, boards
      q = g.createLinearGradient(0, 124, 0, 146); q.addColorStop(0, "#1b8f8c"); q.addColorStop(1, "#27a39b"); g.fillStyle = q; g.fillRect(0, 122, len, 24);
      for (let x = 4; x < len; x += 8.2) { R("rgba(8,62,72,.42)", x, 124, .8, 18); R("rgba(190,255,235,.28)", x + .8, 124, .6, 18); }
      R("rgba(8,62,72,.35)", 0, 124, len, 2); R(CREAM, 0, 121, len, 3); R("rgba(150,80,50,.28)", 0, 123.2, len, .8); R(CREAM, 0, 141.4, len, 4.6); R("rgba(150,80,50,.22)", 0, 142.8, len, .6);
      q = g.createLinearGradient(0, 146, 0, 182); q.addColorStop(0, "#f7c987"); q.addColorStop(.6, "#e79f5a"); q.addColorStop(1, "#a85a35"); g.fillStyle = q; g.fillRect(0, 146, len, 60); R("rgba(120,50,30,.3)", 0, 146, len, 1);
      for (const [y, h] of [[149.4, .5], [154, .6], [160, .7], [168, .8]]) { R("rgba(130,60,30,.38)", 0, y, len, h); for (let x = r() * 60; x < len; x += 50 + r() * 60) R("rgba(130,60,30,.38)", x, y - (y - 146) * .3, .7, (y - 146) * .3); }
      // crisp shadows of the machine, all thrown right and down
      const all = () => { for (let i = 0; i < n; i++) { g2.save(); g2.translate(i * M, 0); fixed(S, S.seq[i], i); g2.restore(); } }, z = Math.max(1, g.getTransform().a / S.s), cv = document.createElement("canvas"); cv.width = W * z; cv.height = H * z; let g2 = cv.getContext("2d"); g2.scale(z, z); enter(g2, S); sh = "#6a2438"; g2.translate(5, 4); all(); sh = null; c = g;
      g.save(); g.scale(1 / S.s, 1 / S.s); g.translate(0, -S.oy); g.globalAlpha = .32; g.drawImage(cv, 0, 0, W, H); g.restore();
      g2 = g; all();
      // the glass pipe that brings the ball back
      R("rgba(90,35,40,.3)", 0, 169, len, 2.4); R("#1f8d8b", 0, 157, len, 12.4); R("#56bdb1", 0, 157, len, 5); R("#38a59d", 0, 162, len, 3); R("rgba(255,255,255,.8)", 0, 158, len, 1); R("rgba(10,60,72,.55)", 0, 168.4, len, 1);
      for (let x = M * .5; x < len; x += M) { R(CORAL, x - 3, 155.8, 6, 14.8); R("#ff8a6e", x - 3, 156.6, 6, 1.4); R("rgba(90,10,40,.25)", x + 1.4, 155.8, 1.6, 14.8); }
      g.restore();
    },
    move(g, W, H, u, k, t, p) {
      const S = setup(W, H, u), { n, M, len, seq } = S, X = t * BPM / 60; p = cl(p); g.save(); enter(g, S);
      // morning sun through a tall window behind us: the light walks along the wall and turns golden
      sh = null; g.fillStyle = k.mix("#fff6cc", "#ffd978", p, .27);
      for (let x = -150 + 95 * p; x < len; x += 214) for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const a = x + i * 25, y = 16 + j * 36, h = 33.4, s = (y - 52) * .62; g.beginPath(); g.moveTo(a + s, y); g.lineTo(a + 22 + s, y); g.lineTo(a + 22 + s + h * .62, y + h); g.lineTo(a + s + h * .62, y + h); g.fill(); }
      const each = () => { for (let i = 0; i <= n; i++) { g.save(); g.translate(i * M, 0); moving(S, seq[i % seq.length], i, X, p); g.restore(); } };
      sh = "rgba(106,36,56,.25)"; g.save(); g.translate(5, 4); each(); g.restore(); sh = null; each();
      const m = Math.max(2, Math.round(n / 2)), f = mod4(X - 2 * n - .3) / 4; for (let j = 0; j < m; j++) { const x = len * (1.03 - 1.06 * (f + j) / m); ball(x, 163.4, x / 4.6); }
      for (let x = M * .5; x < len; x += M) { R(CORAL, x - 3, 158, 6, 10.4); R("#cf4038", x + 1.4, 158, 1.6, 10.4); } R("rgba(255,255,255,.35)", 0, 159.4, len, 1.2);
      g.fillStyle = k.col("#ff7a28", .13 * p); g.fillRect(0, -60, len, 260); g.restore();
    } };
}
{
const GR = "#63e6a4", MG = "#ea5aa8", RD = "#ff3b2a", C = {};
const R = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const P = (g, c, a) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.fill(); };
const S = (g, c, lw, a) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); for (let i = 0; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.stroke(); };
const lin = (g, x, y, X, Y, s) => { const q = g.createLinearGradient(x, y, X, Y); s.forEach((e) => q.addColorStop(e[0], e[1])); return q; };
const cab = (o, n, s) => n ? [o.a + 4 + (o.b - o.a - 4) * s, 134 - 27 * s + 30 * s * (1 - s)] : [o.a + (o.b - o.a) * s, 101 + 34 * s * (1 - s)];
const EL = (g, c, x, y, a, b, half) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, half ? Math.PI : 0, half ? 0 : 7); g.fill(); };
// the plan, in units, the same for back and move. x is local to a side (the right side is mirrored); lamps are kept in picture coordinates
const plan = (w, k) => {
  if (C[w]) return C[w];
  if (Object.keys(C).length > 6) for (const q in C) if (q != "s") delete C[q];
  const a = w * .455, b = w * .775, o = { a, b, c: a + (b - a) * .6, sides: [], its: [], fans: [], vent: [] };
  for (const f of [0, 1]) {
    const L = f ? w - b : a, r = k.rng(31 + f * 8), s = { L, ops: [], f }, G = (x, wd) => f ? w - x - (wd || 0) : x;
    const lamp = (near, c, q, wins) => { const z = wins.map((e) => [G(e[0], e[2]), ...e.slice(1)]), X = Math.min(...z.map((e) => e[0])), Y = Math.min(...z.map((e) => e[1])); o.its.push({ near, c, q, z, x: X, y: Y, w: Math.max(...z.map((e) => e[0] + e[2])) - X, h: Math.max(...z.map((e) => e[1] + e[3])) - Y }); };
    for (let d = 15, n = 0; d < L + 8; n++) {
      const W = (f ? [54, 60, 50, 64] : [58, 54, 62, 52])[n % 4], x = L - d - W, t = (f ? [3, 0, 2, 1] : [0, 1, 2, 3])[n % 4]; s.ops.push([x, W, t]);
      const far = []; for (let i = 0; i < 7; i++) { const X = x + 4 + r() * (W - 11), Y = 138 + r() * 12; far.push([X, Y, .8, 1.2]); if (r() < .6) far.push([X + 1.7, Y, .8, 1.2]); } lamp(0, n % 2 ? MG : GR, .62 + r() * .14, far);
      if (t == 0) { lamp(1, MG, .4 + r() * .1, [[x + 13, 142.6, 9, 5]]); o.vent.push([G(x + 27.5), 133, r(), 1]); }
      if (t == 1) { lamp(2, GR, .1 + r() * .08, [[x + 7, 152, 27, 13, 1], [x + 39.5, 157, 4, 9.4]]); o.vent.push([G(x + 5), 133, r(), 1.5]); }
      if (t == 2) { o.fans.push([G(x + W * .6), 136, f ? -1 : 1]); lamp(1, GR, .5 + r() * .1, [[x + 4, 151, 7, 4.4]]); lamp(2, MG, .3 + r() * .08, [[x + 27, 160, 9, 5]]); o.vent.push([G(x + 18), 153, r(), .8]); }
      if (t == 3) { lamp(2, f ? GR : MG, .2 + r() * .08, [[x + 13, 149, 20, 7.5, 2], [x + 8.5, 160, 6, 5], [x + 31, 160, 6, 5]]); o.vent.push([G(x + 41.5), 139, r(), 1.3]); }
      d += W + 9; }
    o.sides.push(s); }
  return C[w] = o;
};
// lit windows of one workshop; drawn again in red for the change
const lit = (g, q, c, k) => q.z.forEach(([x, y, w, h, big]) => {
  if (!q.near) { R(g, k.mix(c, "#cfe8dc", .15, .6), x, y, w, h); return; }
  k.glow(g, x + w / 2, y + h / 2, w * .75 + 7, c, .34);
  if (q.near == 2) { R(g, lin(g, 0, 169, 0, 178, [[0, k.col(c, .42)], [1, k.col(c, 0)]]), x, 169, w, 9); for (let i = 0; i < 3; i++) R(g, k.mix(c, "#f6ffe9", .4, .4), x + (i * 3.7) % (w * .5), 170.4 + i * 1.7, w * .45, .45); }
  const D = "#0b161d"; g.fillStyle = lin(g, 0, y, 0, y + h, [[0, k.mix(c, "#0f2a2c", .42)], [.45, k.mix(c, "#f6ffe9", .12)], [1, k.mix(c, "#f6ffe9", .5)]]);
  if (big == 2) { g.beginPath(); g.ellipse(x + w / 2, y + h, w / 2, h, 0, Math.PI, 0); g.fill(); g.strokeStyle = D; g.lineWidth = .7; g.beginPath(); for (let i = 1; i < 6; i++) { const v = Math.PI * i / 6; g.moveTo(x + w / 2, y + h); g.lineTo(x + w / 2 + Math.cos(v) * w / 2, y + h - Math.sin(v) * h); } g.stroke(); EL(g, D, x + w / 2, y + h, 3.4, 2.7, 1); return; }
  g.fillRect(x, y, w, h);
  if (big) { g.strokeStyle = D; g.lineWidth = 1.1; g.beginPath(); g.arc(x + w * .3, y + 8.2, 4.2, 0, 7); g.moveTo(x + w * .3 - 4, y + 8.2); g.lineTo(x + w * .3 + 4, y + 8.2); g.moveTo(x + w * .3, y + 4.2); g.lineTo(x + w * .3, y + 12.4); g.stroke(); R(g, D, x, y + h - 1.6, w * .52, 1.6); S(g, D, .5, [x + w * .8, y, x + w * .8, y + 5]); EL(g, D, x + w * .66, y + 7, 1, 1.1); P(g, D, [x + w * .66 - 1.6, y + h, x + w * .66 - 1.2, y + 8.3, x + w * .66 + 1.2, y + 8.3, x + w * .66 + 1.6, y + h]); for (let i = 1; i < 4; i++) R(g, D, x + w * i / 4 - .3, y, .6, h); R(g, D, x, y + 3.2, w, .6); }
  else if (w > 5) { R(g, D, x + w / 2 - .3, y, .6, h); R(g, D, x, y + h * .4, w, .5); }
});
const lamps = (g, o, near, k) => o.its.forEach((q) => { if (q.near == near) lit(g, q, q.c, k); });
const each = (g, o, w, f) => o.sides.forEach((s) => { g.save(); if (s.f) { g.translate(w, 0); g.scale(-1, 1); } f(s); g.restore(); });
const pipe = (g, a, r, k, m) => { g.lineJoin = "round"; S(g, k.mix("#0e1a22", "#24424b", m), r, a); S(g, k.mix("#2c434d", "#3d6468", m), r * .5, a.map((v, i) => v - (i % 2 ? r * .12 : -r * .1))); S(g, k.col("#d9c69c", .3), r * .13, a.map((v, i) => v - (i % 2 ? r * .3 : -r * .3))); g.lineJoin = "miter"; };
const stairs = (g, x, y, X, Y, c, k) => { const n = Math.round((Y - y) / 1.9), a = (X - x) / n, h = (Y - y) / n; for (let i = 0; i < n; i++) { R(g, c, x + i * a, y + i * h, a + .1, 4.6); R(g, k.col("#b9d3c6", .5), x + i * a, y + i * h, a, .5); } S(g, k.col("#8fb0a8", .55), .45, [x, y - 4, X, Y - 4]); for (let i = 0; i <= n; i += 2) S(g, k.col("#8fb0a8", .4), .35, [x + i * a, y + i * h - 4, x + i * a, y + i * h]); };
// a workshop: roof 0 gable, 1 saw teeth, 2 barrel
const shop = (g, x, w, y, B, roof, near, k) => {
  const q = lin(g, 0, y - 8, 0, B, near ? [[0, "#20343e"], [.4, "#13222b"], [1, "#0a131a"]] : [[0, "#2f4e58"], [1, "#1a303a"]]), e = k.col("#ecd3a0", near ? .3 : .38), t = k.col("#9cc6c4", .32);
  R(g, q, x, y, w, B - y); R(g, e, x + w - .8, y + .5, .8, B - y - 1);
  if (roof == 0) { P(g, q, [x - 1.6, y + .3, x + w * .5, y - 6, x + w + 1.6, y + .3]); S(g, t, .6, [x - 1.6, y, x + w * .5, y - 6]); S(g, e, .8, [x + w * .5, y - 6, x + w + 1.6, y]); }
  if (roof == 1) for (let i = 0; i < 3; i++) { const z = w / 3, X = x + i * z; P(g, q, [X, y + .3, X + z * .82, y - 6.4, X + z, y + .3]); S(g, t, .6, [X, y, X + z * .82, y - 6.4]); S(g, e, .8, [X + z * .82, y - 6.4, X + z, y]); }
  if (roof == 2) { g.fillStyle = q; g.beginPath(); g.ellipse(x + w / 2, y + .3, w / 2 + 1, 8, 0, Math.PI, 0); g.fill(); g.strokeStyle = e; g.lineWidth = .7; g.beginPath(); g.ellipse(x + w / 2, y, w / 2 + .8, 7.8, 0, -1.4, 0); g.stroke(); }
};
const stack = (g, x, y, B, w, k) => { R(g, lin(g, x, 0, x + w, 0, [[0, "#0d1820"], [1, "#2b424c"]]), x, y, w, B - y); R(g, "#24383f", x - .7, y, w + 1.4, 1.5); R(g, k.col("#ecd3a0", .35), x + w - .6, y, .6, B - y); };
// the canyon under the terrace: haze, a town far inside, the arches that carry the high city, middle ledges
const under = (g, s, k) => {
  const { L } = s, r = k.rng(50 + s.f), D = 110;
  R(g, lin(g, 0, D, 0, 182, [[0, "#0d1a22"], [.2, "#16303a"], [.52, "#3b7a76"], [.72, "#24505a"], [1, "#0c1820"]]), -2, D, L, 74);
  for (const l of [0, 1, 2]) for (let x = -6; x < L - 6;) { const w = 6 + r() * 7 + l * 2, y = [131, 138, 146][l] + r() * 7, c = ["#33686a", "#265058", "#193a44"][l]; R(g, lin(g, 0, y, 0, y + 24, [[0, c], [1, k.col(c, .35)]]), x, y, w, 170 - y); if (r() < .6) P(g, c, [x - .6, y + .2, x + w / 2, y - 3.4, x + w + .6, y + .2]); else R(g, c, x + w * .6, y - 5, 1.4, 5); x += w + r() * 4; }
};
const arches = (g, s, k) => {
  const { L } = s, D = 110;
  g.fillStyle = lin(g, 0, D, 0, 176, [[0, "#6f6a6c"], [.14, "#3c4b55"], [.45, "#1f323c"], [1, "#0c161e"]]); g.beginPath();
  [-2, D, L, D, L - 2, D + 7, L - 2, 137, L + 5, 138, L + 5, 151, L + 12, 152, L + 12, 182, -2, 182].forEach((v, i, q) => { if (i % 2) g.lineTo(q[i - 1], v); }); g.closePath();
  for (const [x, W] of s.ops) { g.moveTo(x, 184); g.lineTo(x, 132); g.bezierCurveTo(x + 3, 115, x + W - 3, 115, x + W, 132); g.lineTo(x + W, 184); g.closePath(); } g.fill("evenodd");
  for (const [x, W] of s.ops) { g.strokeStyle = k.col("#8fb9b0", .4); g.lineWidth = .7; g.beginPath(); g.moveTo(x + W, 132); g.bezierCurveTo(x + W - 3, 115, x + 3, 115, x, 132); g.stroke(); R(g, k.col("#a9c9ba", .3), x - .7, 132, .8, 36); R(g, "#33464f", x - 10.4, 131, 11.6, 1.6); R(g, k.col("#ecd3a0", .35), x - 10.4, 131, 11.6, .5); }
  P(g, k.col("#f2d6a0", .3), [L - 3.4, D + 7, L - 2, D + 7, L - 2, 137, L - 3.4, 137]); R(g, k.col("#f2d6a0", .35), L - 2, 137.6, 7, .7); R(g, k.col("#9cc6c4", .25), L + 5, 151.6, 7, .7);
  pipe(g, [-4, 117.6, L - 8, 117.6, L - 8, 172], 2.6, k, .2);
  R(g, "#ffedc0", -2, D - .8, L + 3, 1.7); R(g, "#a08c7c", -2, D + .9, L + 2.4, 2.4); R(g, "#2f3a44", -2, D + 3.3, L + 1, 1.3);
  for (const [x, W, t] of s.ops) {
    if (t == 0) { pipe(g, [x + W - 6, 117.6, x + W - 6, 139, x + W + 4, 139], 2, k, .4); stack(g, x + 26.4, 133, 151, 2.4, k); shop(g, x + 9, 22, 141, 151, 0, 0, k); R(g, "#17303a", x - 2, 151, 37, 3); R(g, k.col("#b9d3c6", .5), x - 2, 151, 37, .6); for (const q of [3, 17, 31]) P(g, "#142a33", [x + q, 154, x + q + 2, 154, x + q + 2, 175, x + q, 175]); stairs(g, x + 35, 151, x + W - 3, 170, "#17303a", k); }
    if (t == 1) { pipe(g, [x + 22, 117.6, x + 22, 128, x + 32, 135, x + 32, 150], 3.4, k, .4); stairs(g, x + W - 4, 137, x + W - 22, 152, "#1d3a44", k); }
    if (t == 2) { const X = x + W * .6; R(g, lin(g, 0, 120, 0, 160, [[0, "#25404a"], [1, "#152a33"]]), X - 15, 121.5, 30, 60); R(g, k.col("#a9c9ba", .3), X + 14.2, 123, .8, 40); EL(g, "#6fc6a4", X, 136, 10.5, 10.5); EL(g, lin(g, 0, 126, 0, 147, [[0, "#1c4a4c"], [1, "#7fd9b0"]]), X, 136, 9.6, 9.6); shop(g, x + 1, 14, 149, 172, 0, 0, k); }
    if (t == 3) { pipe(g, [x + 8, 117.6, x + 8, 146], 2.6, k, .4); stairs(g, x + 2, 133, x + 20, 148, "#1d3a44", k); }
  }
};
const fore = (g, o, w, k) => { each(g, o, w, ({ L, ops }) => {
  for (const [x, W, t] of ops) {
    if (t == 1) { stack(g, x + 3, 133, 160, 4, k); shop(g, x - 1, 50, 148, 174, 1, 1, k); R(g, "#2a414a", x + 6, 150.4, 29, 1); P(g, "#1b2e37", [x + 38, 155, x + 47, 155, x + 48.5, 156.8, x + 36.5, 156.8]); }
    if (t == 2) { shop(g, x + 22, 19, 157, 174, 0, 1, k); R(g, "#13222b", x + 43, 160, 15, 9); EL(g, "#1c303a", x + 58, 164.5, 2, 4.5); R(g, k.col("#9cc6c4", .35), x + 43, 160, 15, .6); R(g, "#0b151c", x + 46, 168, 1.6, 5); R(g, "#0b151c", x + 54, 168, 1.6, 5); }
    if (t == 3) { stack(g, x + 40, 139, 160, 3.4, k); shop(g, x + 1, 44, 151, 174, 2, 1, k); R(g, "#2a414a", x + 2, 157.6, 42, .8); }
    if (t == 0) { R(g, "#0f1c24", x + 4, 163.6, 9, 7); R(g, "#132530", x + 14, 165.6, 6, 5); R(g, k.col("#9cc6c4", .3), x + 4, 163.6, 9, .5); R(g, k.col("#9cc6c4", .3), x + 14, 165.6, 6, .5); }
  }
  P(g, lin(g, 0, 167, 0, 182, [[0, "#16262f"], [1, "#070d12"]]), [-3, 168.6, L + 9, 168.6, L + 9, 170.4, L + 14, 170.4, L + 14, 184, -3, 184]); R(g, k.col("#9cc6c4", .3), -3, 168.5, L + 12, .5);
}); };
// one side of the high city: few buildings, each of its own kind, lit from the open side
const high = (g, L, seed, k, hero, first) => {
  const r = k.rng(seed), D = 110, F = (x, w) => lin(g, x, 0, x + w, 0, [[0, "#666b7e"], [.5, "#a8938a"], [.82, "#f0d8a6"], [1, "#fff1c9"]]), T = (x, w) => lin(g, x, 0, x + w, 0, [[0, "#4f6b7a"], [.7, "#8fa79c"], [1, "#f1dfae"]]), dk = k.col("#4f5264", .6), B = (x, w, y, h) => { R(g, F(x, w), x, y - h, w, h + .3); R(g, "#fff0c6", x - .7, y - h, w + 1.4, .9); }, slit = (x, w, y, h, n) => { for (let i = 0; i < n; i++) R(g, dk, x + w * (i + .5) / n - .45, y, .9, h); };
  for (let x = L - 10; x > -14; x -= 13 + r() * 13) { const w = 7 + r() * 9, h = 13 + r() * 17, q = lin(g, 0, D - h, 0, D, [[0, "#8fa2a5"], [1, "#c9c6ad"]]); if (w < 10) P(g, q, [x, D, x + w * .3, D - h, x + w * .5, D - h - 7, x + w * .7, D - h, x + w, D]); else { R(g, q, x, D - h * .7, w, h * .7); EL(g, q, x + w / 2, D - h * .7 + .2, w * .4, w * .3, 1); } }
  const kinds = [
    [15, (x) => { B(x - 14, 28, D, 9); slit(x - 13, 26, D - 6.6, 6.6, 9); B(x - 9, 18, D - 9, 3.4); EL(g, T(x - 9, 18), x, D - 12.2, 8.6, 9, 1); R(g, F(x - 1.6, 3.2), x - 1.6, D - 24, 3.2, 3.4); EL(g, T(x - 2, 4), x, D - 23.8, 2.2, 2.4, 1); }],
    [6, (x, m) => { const h = 34 * m; P(g, F(x - 4, 8), [x - 4.4, D, x - 2.4, D - h * .55, x - .3, D - h, x + .3, D - h, x + 2.4, D - h * .55, x + 4.4, D]); EL(g, "#6d7583", x, D - h * .55 + .7, 4.6, 1.1); EL(g, "#fff0c6", x, D - h * .55, 4.6, .9); R(g, dk, x - .4, D - h * .45, .8, 7); }],
    [14, (x) => { [[27, 8], [19, 7], [11, 6.5]].reduce((y, [w, h], i) => { B(x - 13.5, w, y, h); slit(x - 12.5, w - 2, y - h + 2.6, h - 4, [7, 5, 3][i]); if (i < 2) for (let j = 0; j < 4; j++) EL(g, j % 2 ? "#5d7a68" : "#7f9671", x - 13.5 + w - 1.4 - j * 1.9, y - h, 1.5, 1.6, 1); return y - h; }, D); }],
    [7, (x, m) => { const h = 29 * m; g.fillStyle = F(x - 5, 10); g.beginPath(); g.moveTo(x - 5, D); g.lineTo(x - 5, D - h); g.quadraticCurveTo(x + 4, D - h + 2, x + 5, D - h * .62); g.lineTo(x + 5, D); g.fill(); for (const q of [-2.6, 0, 2.4]) R(g, dk, x + q, D - h * .6, .7, h * .55); }],
    [17, (x) => { B(x - 15, 30, D, 9.5); slit(x - 14, 28, D - 7, 7, 8); P(g, T(x - 16, 32), [x - 16, D - 9.3, x - 10, D - 14.5, x + 10, D - 14.5, x + 16, D - 9.3]); }],
    [11, (x, m) => { const h = 27 * m; B(x - 9, 5.4, D, h); B(x + 3.6, 5.4, D, h * .78); B(x - 4, 8, D - h * .46, 2.6); P(g, T(x - 9, 6), [x - 9.6, D - h, x - 6.3, D - h - 6, x - 3, D - h]); R(g, dk, x - 6.7, D - h + 4, .8, h - 8); R(g, dk, x + 6, D - h * .78 + 4, .8, h * .5); }]];
  for (let x = L - 13, i = first; x > -16; i++) { const [q, f] = kinds[i % 6]; if (hero && x - 2 * q < hero + 13 && x > hero - 13) { x = hero - 14; i--; continue; } f(x - q, .86 + r() * .24); x -= 2 * q + 1 + r() * 4; }
  if (hero) { const x = hero; B(x - 13, 26, D, 10); slit(x - 12, 24, D - 7, 7, 7); P(g, F(x - 7, 14), [x - 8, D - 10, x - 5.6, D - 31, x + 5.6, D - 31, x + 8, D - 10]); for (const q of [-3.4, 0, 3.4]) R(g, dk, x + q - .5, D - 28, 1, 15); B(x - 7.4, 14.8, D - 31, 2.2); EL(g, T(x - 6, 12), x, D - 33, 5.8, 6.4, 1); R(g, "#f6e3b4", x - .4, D - 46, .9, 7.5); }
  R(g, lin(g, 0, D - 3, 0, D, [[0, "#f0d8a6"], [1, "#9b8a86"]]), -2, D - 2.6, L - 6, 2.6);
  R(g, F(L - 11, 11), L - 11, D - 11, 11, 11); R(g, "#2a3440", L - 5, D - 9, 5.2, 7.5); P(g, "#73899a", [L - 12, D - 11, L - 7, D - 14, L + 3, D - 11]);
};
const bridge = (g, o, c, rim) => { const A = o.a + 3, B = o.b - 3, n = Math.max(3, Math.round((B - A) / 34)), s = (B - A) / n;
  g.fillStyle = c; g.beginPath(); g.rect(A, 142, B - A, 24); for (let i = 0; i < n; i++) { const x = A + i * s; g.moveTo(x + 2, 166.5); g.lineTo(x + 2, 156); g.bezierCurveTo(x + 4, 142.6, x + s - 4, 142.6, x + s - 2, 156); g.lineTo(x + s - 2, 166.5); g.closePath(); } g.fill("evenodd");
  S(g, rim, .8, [A, 142, B, 142]); g.lineWidth = .4; g.beginPath(); for (let x = A; x <= B; x += 2.4) { g.moveTo(x, 142); g.lineTo(x, 139.6); } g.moveTo(A, 139.6); g.lineTo(B, 139.6); g.stroke(); };
const cv = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d")); return c; };
// near layer and the red lamps, made once
const pre = (o, w, u, k) => { if (o.nr) return; const Z = Math.ceil(u * 2); o.Z = Z; o.nr = cv(Math.ceil(w * Z), 54 * Z, (q) => { q.scale(Z, Z); q.translate(0, -128); fore(q, o, w, k); lamps(q, o, 2, k); });
  o.its.forEach((q) => { const m = q.m = q.near ? 28 : 1; q.s = cv(Math.ceil((q.w + 2 * m) * Z), Math.ceil((q.h + 2 * m) * Z), (e) => { e.scale(Z, Z); e.translate(m - q.x, m - q.y); lit(e, q, RD, k); }); }); };
SC["enemy"] = { cd: "arcane-league-of-legends-season-2-soundtrack", song: /^enemy/i,
back(g, W, H, u, k) {
  const w = W / u, o = plan(w, k), { a, b } = o, r = k.rng(5), sun = o.c; g.scale(u, u); g.translate(0, H / u - 182);
  R(g, lin(g, 0, 0, 0, 182, [[0, "#1b2d42"], [.38, "#3f6079"], [.52, "#86a3a6"], [.63, "#ecd9a8"], [.72, "#8d9a92"], [.84, "#31505a"], [1, "#0e1b24"]]), 0, -10, w, 200);
  for (let i = 0; i < w / 26; i++) { const x = r() * w, y = 72 + r() * 28, l = 14 + r() * 30; g.fillStyle = k.col("#f6e6bd", .1 + r() * .16); g.beginPath(); g.ellipse(x, y, l, .7 + r() * 1.3, 0, 0, 7); g.fill(); }
  k.glow(g, sun, 106, 74, "#ffe2a0", .55); g.fillStyle = "#fffdf0"; g.beginPath(); g.arc(sun, 103, 6.5, 0, 7); g.fill();
  // far rim and the deep streets between the two sides
  for (const L of [0, 1, 2]) { const c = ["#a5aea1", "#54737a", "#2c4853"][L]; for (let x = a - 6; x < b + 6;) { const d = Math.min(x - a, b - x) / (b - a), ww = 4 + r() * 7, y = [112, 130, 143][L] + k.cl(d, 0, .4) * 20 - r() * [10, 11, 9][L]; R(g, lin(g, 0, y, 0, y + 40, [[0, c], [1, k.col(c, .5)]]), x, y, ww + .4, 170 - y); if (r() < .5) R(g, c, x + ww * .4, y - 4, 1, 4); if (L) for (let j = 0; j < 3; j++) if (r() < .6) R(g, k.col(r() < .5 ? GR : MG, .35 + L * .2), x + 1 + r() * (ww - 2), y + 2 + r() * 14, .9, 1.3); x += ww; }
    R(g, lin(g, 0, 112, 0, 168, [[0, k.col("#dcd2aa", 0)], [.3, k.col("#dcd2aa", .22)], [1, k.col("#5f9a94", .1)]]), a - 6, 112, b - a + 12, 56); }
  R(g, lin(g, 0, 161, 0, 182, [[0, "#6f9490"], [.3, "#2f4d56"], [1, "#0c1820"]]), a - 4, 161, b - a + 8, 21);
  for (let i = 0; i < 46; i++) { const y = 162 + r() * 11, c = i % 3 ? "#f7dfa8" : i % 2 ? GR : MG; R(g, k.col(c, .12 + r() * .2), i % 3 ? sun + (r() - .5) * (y - 156) * 5 : a + r() * (b - a), y, 3 + r() * 7, .5); }
  bridge(g, o, "#182a34", k.col("#f0d6a0", .75));
  S(g, "#0f1b23", .9, [o.c, 142, o.c, 134.5]); R(g, "#0f1b23", o.c - 1.4, 133.6, 2.8, .8); R(g, "#fff1c4", o.c - 1, 134.4, 2, 2.2);
  each(g, o, w, (s) => high(g, s.L, s.f ? 8 : 21, k, s.f ? 0 : a - w * .125 - 6, s.f ? 4 : 0));
  each(g, o, w, (s) => { g.save(); g.beginPath(); g.rect(-2, 108, s.L, 80); g.clip(); under(g, s, k); g.restore(); }); lamps(g, o, 0, k);
  R(g, lin(g, 0, 122, 0, 172, [[0, k.col("#5fa79c", 0)], [.5, k.col("#5fa79c", .22)], [1, k.col("#5fa79c", .05)]]), 0, 122, a - 3, 50); R(g, lin(g, 0, 122, 0, 172, [[0, k.col("#5fa79c", 0)], [.5, k.col("#5fa79c", .22)], [1, k.col("#5fa79c", .05)]]), b + 3, 122, w - b, 50);
  each(g, o, w, (s) => arches(g, s, k)); lamps(g, o, 1, k);
  for (const n of [0, 1]) { const p = []; for (let i = 0; i <= 20; i++) p.push(...cab(o, n, i / 20)); S(g, "#33434c", .7, p); } S(g, "#1b2d38", 1.6, [a + 4, 138, a + 4, 132]); R(g, "#1b2d38", a + 1.5, 132.6, 5, 1.2);
  fore(g, o, w, k); lamps(g, o, 2, k); pre(o, w, u, k);
  for (const x of [0, w]) R(g, lin(g, x, 0, x ? w - 46 : 46, 0, [[0, k.col("#081018", .6)], [1, k.col("#081018", 0)]]), x ? w - 46 : 0, 112, 46, 70);
},
move(g, W, H, u, k, t, p) {
  const w = W / u, o = plan(w, k), { a, b } = o, bt = t * 77 / 60, e = k.ease((p - .08) / .88);
  if (!C.s) { C.s = {}; for (const c of [GR, MG, RD, "#c9d8d4", "#ffdf9c"]) C.s[c] = cv(48, 48, (q) => k.glow(q, 24, 24, 24, c, 1)); }
  const dot = (c, x, y, r, al) => { if (al > .01) { g.globalAlpha = Math.min(1, al); g.drawImage(C.s[c], x - r, y - r, r * 2, r * 2); } };
  pre(o, w, u, k); const N = o.nr;
  g.scale(u, u); g.translate(0, H / u - 182);
  // red light climbing from the floor
  if (e > 0) { R(g, k.col("#1c1530", .3 * e), 0, -10, w, 192); const y = 172 - 84 * e; R(g, lin(g, 0, y, 0, 182, [[0, k.col("#d4301f", 0)], [.45, k.col("#c4281f", .2 * e)], [1, k.col("#d92a1c", .56 * e)]]), 0, y, w, 182 - y); g.save(); g.beginPath(); g.rect(a + 5, 136, b - a - 10, 15); g.rect(a + 12, 151, b - a - 24, 18); g.clip(); bridge(g, o, k.col("#1a1218", .5 * e), k.col("#ff7a55", .5 * e)); g.restore(); R(g, k.col("#ff5a3c", .75 * k.ease(p * 2 - 1)), 0, 113.4, a - 1, .8); R(g, k.col("#ff5a3c", .75 * k.ease(p * 2 - 1)), b + 1, 113.4, w - b, .8); }
  const red = (q) => k.ease((p * 1.12 - q) * 7);
  const lampsOn = (n) => o.its.forEach((q, i) => { if ((q.near == 2) != n) return; const m = red(q.q), z = .5 + .5 * Math.cos((bt + i % 2) * Math.PI), x = q.x + q.w / 2, y = q.y + q.h / 2, r = q.near ? q.w * .7 + 8 : 22; dot(q.c, x, y, r, (.04 + .2 * z) * (1 - m)); if (m > 0) { g.globalAlpha = m; g.drawImage(q.s, q.x - q.m, q.y - q.m, q.s.width / o.Z, q.s.height / o.Z); dot(RD, x, y, r * 1.1, m * (.16 + .24 * z)); } g.globalAlpha = 1; });
  // big fans in the canyon wall
  for (const [x, y, d] of o.fans) { dot(RD, x, y, 17, red(.55)); g.globalAlpha = 1; g.fillStyle = "#0c1920"; g.beginPath(); for (let i = 0; i < 5; i++) { const q = d * t * .5 + i * 1.2566; g.moveTo(x, y); g.arc(x, y, 9.2, q, q + .62); } g.fill(); EL(g, "#1d343d", x, y, 2.4, 2.4); }
  lampsOn(false);
  // cable cars
  for (let i = 0; i < 4; i++) { const n = i % 2, s = (t / (n ? 52 : 44) + (i > 1 ? .5 : 0) + n * .3 + .1) % 1, [x, y] = cab(o, n, s), al = k.cl(Math.min(s, 1 - s) * 18, 0, 1); g.globalAlpha = al; S(g, "#26343d", .7, [x, y, x, y + 3]); R(g, "#3d4c55", x - 4.4, y + 3, 8.8, 1.1); R(g, "#b99a6c", x - 3.9, y + 4, 7.8, 5); R(g, "#fbe3ad", x + (x < o.c ? 2.7 : -3.9), y + 4, 1.2, 5); R(g, "#ffe9ae", x - 2.8, y + 5, 2.1, 2); R(g, "#ffe9ae", x + .3, y + 5, 2.1, 2); }
  if (e > 0) { g.globalAlpha = Math.min(1, e * 2) * .88; g.drawImage(N, 0, 128, N.width / o.Z, 54); g.globalAlpha = 1; }
  lampsOn(true);
  // steam, and sparks that come with the red
  for (const v of o.vent) for (let i = 0; i < 4; i++) { const f = (t * .1 + v[2] + i / 4) % 1, x = v[0] + f * 11 + Math.sin(t * .5 + i * 2 + v[2] * 9) * f * 2, y = v[1] - f * 21 * v[3], al = Math.min(1, f * 5) * (1 - f), r = (3 + f * 9) * v[3]; dot("#c9d8d4", x, y, r, .5 * al); dot(RD, x, y + 1, r, .34 * al * e); }
  g.fillStyle = "#ffb27a"; for (let i = 0; i < w / 16; i++) { const f = (t * (.07 + i % 4 * .015) + i * .371) % 1, q = i * 61.8 % (w - b + a), x = (q < a ? q : q - a + b) + Math.sin(t * .7 + i) * 3; g.globalAlpha = k.cl(e * Math.sin(f * Math.PI) * .8, 0, 1); g.fillRect(x, 168 - f * 46, .9, .9); } g.globalAlpha = 1;
  for (let i = 0; i < 16; i++) { const y = 163 + i % 6 * 1.7, x = i < 6 ? o.c + Math.sin(t * .9 + i * 2) * 2 : a + 4 + (i * 53.7 + t * 1.6) % (b - a - 8); R(g, k.col(i < 6 ? "#ffe3a2" : i % 2 ? "#dcebd9" : "#ff8a66", i < 6 ? .55 : .16 + .12 * Math.sin(t * 1.3 + i)), x - 2.5, y, 5, .55); }
  // one warm lamp that does not turn
  dot("#ffdf9c", o.c, 135.4, 15 + Math.sin(t * .8), .85); g.globalAlpha = 1; R(g, "#fff4cf", o.c - 1, 134.4, 2, 2.2);
} };
}
{
const Y0 = 182, CY = "#48d6ff", PK = "#ff6cb4", AM = "#ffc37a", RIM = "#b7a3c4"; let memo = {}, spr = {};
const poly = (g, f, ...a) => { g.fillStyle = f; g.beginPath(); for (let i = 0; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); };
const box = (g, f, x, y, w, h) => { g.fillStyle = f; g.fillRect(x, y, w, h); };
const halo = (k, h) => { if (!spr[h]) { const c = document.createElement("canvas"); c.width = c.height = 96; k.glow(c.getContext("2d"), 48, 48, 48, h, 1, false); spr[h] = c; } return spr[h]; };
const puff = (g, k, h, x, y, rx, ry, a) => { g.globalAlpha = k.cl(a, 0, 1); g.drawImage(halo(k, h), x - rx, y - ry, rx * 2, ry * 2); };
// everything is laid out in phone units, 182 high; near roofs, their tiles, and the terrace a third in
// each roof its own build: width, ridge height, skylights, chimney place, width, pots, dormer, aerial, lit
const KIND = [[134, 138, [.36], .7, 15, 3, 0, 0, 1], [158, 144, [.17, .34], .78, 11, 2, 0, .56, 1], [112, 150, [], .3, 20, 4, .66, 0, 1], [146, 135, [.68], .34, 12, 2, 0, .86, 0], [126, 141, [], .72, 15, 3, .32, 0, 1], [140, 136, [.62], .3, 20, 4, 0, .8, 1], [150, 146, [.3, .47], .74, 12, 2, 0, 0, 0]];
const geo = (W, H, u, k) => { const key = W + "_" + H + "_" + u; if (memo[key]) return memo[key]; if (Object.keys(memo).length > 5) memo = {};
  const V = W / u, f = Math.round(V * .34), r = k.rng(48), roofs = [], tiles = [];
  const add = (a, i) => { const c = KIND[i % 7], o = { a, b: a + c[0], y: c[1], sk: c[2].map((m) => a + c[0] * m), cx: a + c[0] * c[3], cw: c[4], pots: c[5], dm: c[6] && a + c[0] * c[6], an: c[7] && a + c[0] * c[7], lit: c[8] }; roofs.push(o); return o; };
  for (let x = f + 58, i = 0; x < V + 10; i++) x = add(x, i).b - 9;
  for (let x = f - 58, i = 4; x > -10; i++) x = add(x - KIND[i % 7][0], i).a + 9;
  roofs.forEach((o) => { let y = o.y + 2.5, j = 0; while (y < 184) { const h = 4 + (y - o.y) * .1, q = (y - o.y) / (184 - o.y), a = o.a + 15 * (1 - q), b = o.b - 13 * (1 - q), w = 6.4; for (let x = a + (j % 2) * w / 2; x < b - w * .6; x += w) tiles.push({ x, y, w: Math.min(w, b - x), h, v: r(), o }); y += h; j++; } });
  const open = tiles.filter((q) => { const o = q.o, hit = (x0, x1, y0, y1) => q.x + q.w > x0 && q.x < x1 && q.y + q.h > y0 && q.y < y1; return !o.sk.some((s) => hit(s - 1.5, s + 19.5, o.y + 7, o.y + 21)) && !hit(o.cx, o.cx + o.cw, 0, o.y + 13) && !(o.dm && hit(o.dm - 3, o.dm + 21, 0, o.y + 21)) && !hit(V - 25, V + 99, 0, 200) && !hit(-99, 15, 0, 200) && q.x < V; }).sort((a, b) => a.x - b.x);
  return memo[key] = { V, f, roofs, tiles, open }; };
const stack = (g, k, x, y, w, h, c, lit, pots) => {   // chimney: brick shaft, cap, clay pots, dusk light on its right side
  box(g, c, x, y, w, h); box(g, k.mix(c, RIM, lit), x + w - Math.max(.8, w * .1), y, Math.max(.8, w * .1), h);
  for (let j = 0; j < pots; j++) { const px = x + w * (j + .5) / pots, pw = Math.min(w / pots * .5, 5); poly(g, k.mix(c, "#8a5a5c", .35), px - pw * .5, y, px - pw * .38, y - pw * 1.5, px + pw * .38, y - pw * 1.5, px + pw * .5, y); box(g, k.mix(c, RIM, lit), px + pw * .2, y - pw * 1.5, Math.max(.4, pw * .16), pw * 1.5); }
  box(g, k.mix(c, "#5b6ca0", .3), x - w * .07, y - .4, w * 1.14, Math.max(1, w * .1)); };
const row = (g, k, V, r, top, vary, base, c, warm, s) => { for (let x = -8 - r() * 10; x < V + 5;) { const w = (24 + r() * 22) * s, y = top + r() * vary, e = y + 8 * s, dk = k.mix(c, "#0c1430", .25);
    for (let n = 1 + (r() > .5), j = 0; j < n; j++) { const cw = (4 + r() * 4) * s; stack(g, k, x + w * (.12 + j * .6), y - (4 + r() * 4) * s, cw, 12 * s, dk, .5, 2 + (r() > .5)); }
    box(g, k.mix(c, "#0c1430", .12), x, e, w, base - e); poly(g, k.mix(c, "#6f86bd", .16), x - 1, e, x + 3 * s, y, x + w - 3 * s, y, x + w + 1, e); poly(g, k.mix(c, RIM, .4), x + w - 3.8 * s, y, x + w - 3 * s, y, x + w + 1, e, x + w - .3, e);
    box(g, k.mix(c, "#a9b8e0", .45), x + 3 * s, y - .3, w - 6 * s, .6); box(g, dk, x - 1.4, e, w + 2.8, 1);
    const m = Math.floor(w / (8 * s)); for (let j = 0; j < m; j++) { const wx = x + (j + .5) * w / m; let on = r() < warm;
      poly(g, dk, wx - 2.3 * s, y + 3 * s, wx, y + .8 * s, wx + 2.3 * s, y + 3 * s); box(g, dk, wx - 1.9 * s, y + 2.8 * s, 3.8 * s, 5 * s); box(g, on ? k.mix(c, AM, .85) : k.mix(c, "#8ea6d8", .3), wx - 1.2 * s, y + 3.4 * s, 2.4 * s, 3.8 * s);
      for (let q = e + 4 * s; q < base; q += 9 * s) { on = r() < warm; box(g, on ? k.mix(c, AM, .75) : k.mix(c, "#0a1230", .4), wx - 1.3 * s, q, 2.6 * s, 5 * s); box(g, k.mix(c, "#9fb0dc", .22), wx - 1.8 * s, q + 5 * s, 3.6 * s, .6); if (on) box(g, dk, wx - .2, q, .4, 5 * s); } }
    x += w + (r() > .75 ? 3 : 0); } };
const tower = (g, k, x, y, s, c) => { box(g, c, x - 4 * s, y, 8 * s, 50); poly(g, c, x - 4.8 * s, y, x, y - 19 * s, x + 4.8 * s, y); poly(g, k.mix(c, "#f0c0b0", .3), x + 3.4 * s, y, x, y - 19 * s, x + 4.8 * s, y); box(g, k.mix(c, "#f0c0b0", .3), x + 3 * s, y, s, 50); box(g, k.mix(c, "#1c2b5c", .4), x - 1 * s, y + 4 * s, 2 * s, 6 * s); };
// distance between the two over the song: apart, courting, spinning, parted, back again, together only at the last moment
const KEY = [[0, 92], [.16, 40], [.32, 17], [.52, 24], [.64, 104], [.76, 40], [.88, 18], [.97, 11], [.99, 0], [2, 0]];
const far = (p) => { let i = 1; while (KEY[i][0] < p) i++; const a = KEY[i - 1], b = KEY[i], m = (p - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * m * m * (3 - 2 * m); };
// what only p decides, once per frame; lead: how many round trips one light is ahead (x.5 = opposite sides). It only ever grows, so no light flies backwards
const mood = (k, G, p) => { const R = far(p); return { R, F: k.ease((R - 34) / 58), end: k.ease((p - .97) / .02), go: 1 - k.ease((p - .86) / .1), lead: .5 + .5 * (k.ease(p / .3) + k.ease((p - .44) / .2) + k.ease((p - .65) / .21)), T: 20 + G.V / 45 }; };
// a round trip: rest over the terrace, out high over the roofs, skim the tiles, home low, then the other side
const where = (G, t, M, s) => { const c = 6.2832 * (t / M.T + (s > 0 ? M.lead : 0)), n = Math.sin(c), E = n * n * n * M.go, e = Math.abs(E), hump = Math.sin(3.1416 * e), a = t * 1.75, still = 1 - M.end, R = (M.R * (1 - M.F) + 13 * M.F) * (1 - Math.min(1, e * 1.6) * (1 - M.F) * Math.max(0, 1 - 13 / (M.R + .01))) * (1 + .22 * Math.sin(t * .45)) * still, z = s * Math.sin(a);
  return { x: G.f + E * (E > 0 ? G.V - 50 - G.f : G.f - 42) + Math.sin(t * .23) * 7 * still + s * R * Math.cos(a), y: 118 + Math.sin(t * .9) * 3 - hump * (5 + 19 * Math.cos(c) * Math.sign(n)) + e * e * 13 + z * Math.max(6.5 * still, R * .32), z: z * still, end: M.end }; };
// a smooth tapering ribbon along pts, from the light back to point m
const ribbon = (g, pts, m, w) => { const A = [], B = []; for (let j = 0; j <= m; j++) { const a = pts[Math.max(0, j - 1)], b = pts[j + 1], q = pts[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.sqrt(dx * dx + dy * dy) || 1, h = w * Math.pow(1 - j / m, 1.3); A.push([q.x - dy / d * h, q.y + dx / d * h]); B.push([q.x + dy / d * h, q.y - dx / d * h]); }
  const L = A.concat(B.reverse()); g.beginPath(); g.moveTo(L[0][0], L[0][1]); for (let j = 1; j < L.length - 1; j++) g.quadraticCurveTo(L[j][0], L[j][1], (L[j][0] + L[j + 1][0]) / 2, (L[j][1] + L[j + 1][1]) / 2); g.closePath(); g.fill(); };
const bulb = (k) => { if (!spr.bulb) { const c = document.createElement("canvas"), g = c.getContext("2d"); c.width = c.height = 60; k.glow(g, 30, 30, 30, "#ff9d50", .62, false); g.fillStyle = "#ffe6b4"; g.beginPath(); g.arc(30, 30, 5, 0, 7); g.fill(); spr.bulb = c; } return spr.bulb; };
SC["ennemie"] = { cd: "arcane-league-of-legends-season-2-soundtrack", song: /^ma meilleure ennemie/i,
back(g, W, H, u, k) { const G = geo(W, H, u, k), V = G.V, f = G.f, r = k.rng(7);
  k.sky(g, W, H, [[0, "#0b1536"], [.3, "#1b3266"], [.46, "#45609c"], [.56, "#8d86b4"], [.64, "#d9a3a4"], [1, "#d9a3a4"]]);
  g.scale(u, u); g.translate(0, H / u - Y0);
  k.glow(g, V * .74, 116, 130, "#ffb590", .42);
  for (let i = 0; i < V / 16; i++) { const x = r() * V, y = 62 + r() * 32, w = 26 + r() * 60; g.fillStyle = k.mix("#5c6fa8", "#f0b0ac", (y - 62) / 32, .2); g.beginPath(); g.ellipse(x, y, w, .8 + r() * 1.5, 0, 0, 7); g.fill(); }
  // far town in haze
  const h = "#7e80b0"; for (let x = -5; x < V;) { const w = 7 + r() * 13, y = 103 + r() * 6; poly(g, h, x, 130, x, y, x + w * .5, y - 2 - r() * 4, x + w, y, x + w, 130); x += w; }
  if (V > 600) { tower(g, k, V * .17, 90, 1, h); poly(g, h, V * .17, 112, V * .17 + 3, 101, V * .17 + 24, 101, V * .17 + 28, 112); } { const x = V * .7; tower(g, k, x - 15, 92, .8, h); tower(g, k, x + 15, 92, .8, h); box(g, h, x - 12, 98, 24, 30); g.fillStyle = h; g.beginPath(); g.ellipse(x, 98, 9, 11, 0, Math.PI, 0); g.fill(); box(g, h, x - 1.6, 82, 3.2, 6); poly(g, h, x - 1.8, 82.5, x, 76, x + 1.8, 82.5); g.strokeStyle = k.col("#f0c0b0", .45); g.lineWidth = 1; g.beginPath(); g.ellipse(x, 98, 8.4, 10.5, 0, -1.1, 0); g.stroke(); box(g, k.col("#f0c0b0", .35), x - 12, 98, 24, .6); for (let j = -2; j < 3; j++) box(g, k.col("#1c2b5c", .28), x + j * 4.4 - .7, 100.5, 1.4, 4); }
  tower(g, k, V * .47, 97, .65, h);
  row(g, k, V, r, 107, 7, 150, "#4c5f96", .2, .72); let q = g.createLinearGradient(0, 104, 0, 142); q.addColorStop(0, k.col("#a89ac4", 0)); q.addColorStop(1, k.col("#8f90c0", .4)); g.fillStyle = q; g.fillRect(0, 104, V, 40);
  row(g, k, V, r, 119, 8, 172, "#2b3c72", .3, 1); q = g.createLinearGradient(0, 122, 0, 152); q.addColorStop(0, k.col("#1a2550", 0)); q.addColorStop(1, k.col("#141d42", .8)); g.fillStyle = q; g.fillRect(0, 122, V, 60);
  // near wet roofs
  G.roofs.forEach((o, n) => { q = g.createLinearGradient(0, o.y, 0, 182); q.addColorStop(0, "#40548c"); q.addColorStop(.35, "#263768"); q.addColorStop(1, "#111a3a"); poly(g, q, o.a, 184, o.a + 15, o.y, o.b - 13, o.y, o.b, 184); });
  G.tiles.forEach((o) => { g.fillStyle = o.v > .5 ? k.col("#7f97d0", (o.v - .5) * .3) : k.col("#070c22", (.5 - o.v) * .5); g.fillRect(o.x, o.y, o.w, o.h); g.fillStyle = k.col("#060a1c", .5); g.fillRect(o.x, o.y, .5, o.h - 1.6); const e = o.y + o.h, m = o.x + o.w / 2; g.beginPath(); g.moveTo(o.x, e - 2.2); g.quadraticCurveTo(m, e + 1.6, o.x + o.w, e - 2.2); g.lineTo(o.x + o.w, e + .3); g.lineTo(o.x, e + .3); g.fill(); g.strokeStyle = k.mix("#8ba3dc", "#f0bcb8", o.x / V, .2 + o.v * .5 * k.cl((174 - o.y) / 30, 0, 1)); g.lineWidth = .6; g.beginPath(); g.moveTo(o.x + .9, e - 2.1); g.quadraticCurveTo(m, e + .7, o.x + o.w - .4, e - 2.3); g.stroke(); });
  G.roofs.forEach((o) => { box(g, "#1c2952", o.a + 13, o.y - 1.6, o.b - o.a - 25, 4); for (let x = o.a + 14; x < o.b - 14; x += 6) { box(g, k.mix("#8fa2d4", "#ecb9b4", x / V, .55), x, o.y - 2, 5.5, .7); box(g, "#0f1838", x + 5.5, o.y - 1.6, .5, 3); }
    poly(g, k.col("#070c22", .45), o.a, 184, o.a + 15, o.y, o.a + 19, o.y, o.a + 6, 184); poly(g, k.col(RIM, .35), o.b - 14, o.y, o.b - 13, o.y, o.b, 184, o.b - 1.4, 184);
    const y = o.y + 9; o.sk.forEach((x) => { poly(g, k.col("#060a1c", .5), x - 3, y + 15, x - 1, y - 1, x + 19, y - 1, x + 21, y + 15); poly(g, "#5a6da6", x - 2, y + 13, x, y - 2, x + 18, y - 2, x + 20, y + 13); q = g.createLinearGradient(0, y, 0, y + 12); q.addColorStop(0, "#ffd796"); q.addColorStop(1, "#b9705c"); if (!o.lit) { q = g.createLinearGradient(0, y, 0, y + 12); q.addColorStop(0, "#a9a0c8"); q.addColorStop(1, "#3c4f88"); } poly(g, q, x - .4, y + 11.5, x + 1.2, y - .7, x + 16.8, y - .7, x + 18.4, y + 11.5); box(g, "#3a4a80", x + 8.6, y - 1, .9, 13); box(g, "#3a4a80", x, y + 5, 18, .8); if (o.lit) k.glow(g, x + 9, y + 6, 26, AM, .26); });
    if (o.dm) { const x = o.dm, Y = o.y; poly(g, k.col("#060a1c", .5), x - 5, Y + 23, x - 1, Y + 4, x + 6, Y + 4, x + 6, Y + 23); box(g, "#33437a", x, Y + 1, 18, 20); box(g, RIM, x + 17.2, Y + 1, .8, 20); poly(g, "#4a5d98", x - 3, Y + 2.4, x + 9, Y - 8, x + 21, Y + 2.4); poly(g, "#33437a", x + 1.5, Y + 2.4, x + 9, Y - 4.4, x + 16.5, Y + 2.4); poly(g, k.mix("#4a5d98", RIM, .7), x + 9, Y - 8, x + 21, Y + 2.4, x + 19.4, Y + 2.4, x + 9, Y - 6.6); q = g.createLinearGradient(0, Y + 5, 0, Y + 18); q.addColorStop(0, "#ffd796"); q.addColorStop(1, "#b9705c"); box(g, "#141d41", x + 3.6, Y + 4.4, 10.8, 14); box(g, q, x + 4.4, Y + 5.2, 9.2, 12.4); box(g, "#33437a", x + 8.6, Y + 5, .8, 13); box(g, "#33437a", x + 4.4, Y + 10, 9.2, .7); box(g, "#8fa2d4", x + 2.6, Y + 18.4, 12.8, .8); k.glow(g, x + 9, Y + 12, 25, AM, .26); }
    if (o.an) { const x = o.an, Y = o.y; box(g, "#141c40", x, Y - 21, .8, 21); [[-19.5, 6], [-17, 5], [-14.5, 4]].forEach((v) => box(g, "#141c40", x + .4 - v[1], Y + v[0], v[1] * 2, .6)); box(g, k.col(RIM, .5), x + .8, Y - 21, .35, 19); }
    const cx = o.cx; poly(g, k.col("#060a1c", .5), cx - 14, o.y + 17, cx, o.y + 6, cx + o.cw - 3, o.y + 13, cx + 2, o.y + 20); stack(g, k, cx, o.y - 15, o.cw, 29, "#2a376a", .75, o.pots); for (let j = 0; j < 7; j++) for (let i = 0; i < Math.round(o.cw / 5); i++) if (r() > .4) box(g, k.col("#7f92cc", .24), cx + 1 + i * 4.2 + (j % 2) * 1.6, o.y - 11 + j * 3.4, 3, 1.5); });
  // terrace: parapet, wet floor of slabs, iron rail
  box(g, "#141d41", f - 60, 158, 120, 26); box(g, "#0e1533", f - 60, 161.5, 120, 1.6); for (let x = f - 56; x < f + 58; x += 8) box(g, "#0e1533", x, 163, 3, 4);
  g.save(); g.beginPath(); [[f - 55, 142], [f + 55, 142], [f + 64, 158], [f - 64, 158]].forEach((v) => g.lineTo(v[0], v[1])); g.clip(); q = g.createLinearGradient(0, 142, 0, 158); q.addColorStop(0, "#8a86b4"); q.addColorStop(.5, "#4d5f98"); q.addColorStop(1, "#2c3c70"); g.fillStyle = q; g.fillRect(f - 70, 140, 140, 20);
  const ys = [142, 144.6, 147.9, 152.2, 158]; for (let j = 0; j < 4; j++) for (let i = 0; i < 12; i++) { const X = (n, y) => f + (n - 6) / 6 * (55 + (y - 142) * .56), a = ys[j], b = ys[j + 1]; if ((i + j) % 2) poly(g, k.col("#121b40", .5), X(i, a), a, X(i + 1, a), a, X(i + 1, b), b, X(i, b), b); }
  for (let i = -5; i < 6; i++) { q = g.createLinearGradient(0, 142, 0, 156); q.addColorStop(0, k.col(AM, .4)); q.addColorStop(1, k.col(AM, 0)); g.fillStyle = q; g.fillRect(f + i * 10, 142, 1.6, 14); } g.restore();
  box(g, "#7f8fc4", f - 64, 157.6, 128, 1); box(g, "#26346a", f - 65, 158.6, 130, 2.6); box(g, k.col("#f0c0b0", .5), f + 20, 157.6, 44, .8);
  const ir = "#0d1433"; for (let x = f - 54; x <= f + 54; x += 3.6) box(g, ir, x, 132.5, .7, 10); box(g, ir, f - 55, 131.6, 110, 1.4); box(g, ir, f - 55, 140, 110, .8); box(g, k.col("#aab6e4", .6), f - 55, 131.3, 110, .5);
  [-1, 1].forEach((s) => { box(g, ir, f + s * 55 - .9, 94, 1.8, 50); box(g, k.col(RIM, .6), f + s * 55 + .5, 94, .5, 50); box(g, ir, f + s * 55 - 2.4, 142, 4.8, 3); });
  // two chairs and a small table, pots of box and lavender
  const seat = (x, s) => { box(g, k.col("#060a1c", .35), x - 4, 152.4, 9, 1.2); box(g, ir, x - 2.5, 146.6, 5, 1); [-2.4, 1.8].forEach((d) => box(g, ir, x + d, 147, .7, 6)); box(g, ir, x + (s < 0 ? -2.8 : 2.1), 139.6, .8, 7.6); box(g, ir, x + (s < 0 ? -3.2 : 1.6), 139.4, 1.7, 2.6); };
  [f + 28.2, f + 50.1].forEach((x) => box(g, "#93a0d0", x - .4, 139, 1.7, .5)); [f + 28.5, f + 45.5].forEach((x) => box(g, "#7685bd", x, 146.2, 5, .5)); seat(f + 31, -1); seat(f + 48, 1); box(g, k.col("#060a1c", .35), f + 35, 153, 10, 1.3); box(g, ir, f + 35, 143.4, 9.4, 1.1); box(g, "#93a0d0", f + 35, 143, 9.4, .5); box(g, ir, f + 39.3, 144, .9, 9); box(g, ir, f + 37, 152.8, 5.4, .8);
  [[-49, 5], [-41, 3.6], [-55, 4]].forEach((o) => { const x = f + o[0], s = o[1]; box(g, k.col("#060a1c", .4), x - s, 153.6, s * 2.2, 1.2); poly(g, "#5a4260", x - s * .8, 154.2 - s * 1.5, x + s * .8, 154.2 - s * 1.5, x + s * .55, 154.2, x - s * .55, 154.2); for (let i = 0; i < 40; i++) { const a = r() * 6.3, d = Math.sqrt(r()) * s * 1.15; g.fillStyle = k.mix("#13243f", "#4d6d8a", r() * .4 + (Math.cos(a) * d > 1 ? .4 : 0)); g.beginPath(); g.arc(x + Math.cos(a) * d, 154 - s * 2.3 + Math.sin(a) * d, .9, 0, 7); g.fill(); } });
  // dark near edge
  stack(g, k, V - 25, 113, 34, 72, "#0c1230", .1, 3); box(g, k.col("#6d80ba", .35), V - 25, 116, .7, 70); stack(g, k, -12, 124, 27, 62, "#0c1230", .55, 2); },
move(g, W, H, u, k, t, p) { p = k.cl(p || 0, 0, 1); const G = geo(W, H, u, k), V = G.V, f = G.f; g.scale(u, u); g.translate(0, H / u - Y0);
  const night = k.ease(p * 1.1); box(g, k.col("#0a1236", night * .24), 0, 0, V, 182);
  for (let i = 0; i < V / 13; i++) { const x = (i * 61.8 + 17) % V, y = 60 + (i * 37) % 30, a = night * (.35 + .3 * Math.sin(t * .9 + i * 2)); if (!i) g.fillStyle = "#dfe8ff"; g.globalAlpha = k.cl(a, 0, 1); g.fillRect(x, y, .9, .9); } g.globalAlpha = 1;
  const by = (o) => { const x = o.cx + o.cw / 2; return x > V - 34 ? [V - 24, 114] : x < 14 ? [14, 124] : [x, o.y - 20]; };
  G.roofs.forEach((o, n) => { const c = by(o); if (n % 2 === 0 && o.b > 0 && o.a < V) for (let i = 0; i < 6; i++) { const m = (t * .09 + i / 6) % 1; puff(g, k, "#a9b0d8", c[0] + m * 20 + Math.sin(m * 6 + t * .4) * 3 * m, c[1] - m * 36, 3 + m * 9, 2.5 + m * 7, .26 * Math.sin(m * 3.14)); } }); g.globalAlpha = 1;
  // strings of lamps
  const b = k.beat(t, 72), lamp = bulb(k), dots = [], line = (x0, y0, x1, y1, sag, n) => { sag += Math.sin(t * .8 + x0) * .7; g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag * 2, x1, y1); for (let i = 1; i < n; i++) { const m = i / n; dots.push(x0 + (x1 - x0) * m, y0 + (y1 - y0) * m + sag * 4 * m * (1 - m) + 1.8, .74 + .14 * Math.sin(t * 1.3 + i * 1.9) + ((i + b.n) % 4 ? 0 : .12 * b.hit)); } };
  g.strokeStyle = "#0d1433"; g.lineWidth = .7; g.beginPath();
  line(f - 55, 95, f + 55, 95, 7, 11);
  let R = G.roofs.filter((o) => o.a > f), px = f + 55, py = 95; R.forEach((o) => { const c = by(o); if (c[0] - px > 12) line(px, py, c[0], c[1] + 2, 8, Math.round((c[0] - px) / 10.5)); px = c[0]; py = c[1] + 2; }); px = f - 55; py = 95; G.roofs.filter((o) => o.a < f - 60).forEach((o) => { const c = by(o); if (px - c[0] > 12) line(c[0], c[1] + 2, px, py, 6, Math.max(2, Math.round((px - c[0]) / 10.5))); px = c[0]; py = c[1] + 2; });
  g.stroke(); g.globalCompositeOperation = "lighter"; for (let i = 0; i < dots.length; i += 3) { g.globalAlpha = k.cl(dots[i + 2], 0, 1); g.drawImage(lamp, dots[i] - 7.5, dots[i + 1] - 7.5, 15, 15); }
  // the pair: light on the wet tiles, then trails, then the two sparks
  const M = mood(k, G, p), L = [-1, 1].map((s) => where(G, t, M, s)), C = [CY, PK], end = M.end, wide = 66 + end * 124, Q = G.open;
  L.forEach((o, i) => { const X = o.x + (i * 2 - 1) * 70 * end - 3; let a = 0, b = Q.length; while (a < b) { const m = (a + b) >> 1; if (Q[m].x < X - wide) a = m + 1; else b = m; } g.fillStyle = C[i];
    for (; a < Q.length && Q[a].x < X + wide; a++) { const q = Q[a], dx = q.x - X, dy = (q.y - o.y - 12) * (.85 - end * .3), d = Math.sqrt(dx * dx + dy * dy); if (d < wide * .8) { const m = 1 - d / wide / .8, l = m * (.35 + m * .65) * (1 - end * .4); if (l < .04) continue; const sh = Math.max(0, 1 - Math.abs(dx) / 7) * (1 - end); g.globalAlpha = Math.min(1, l * (.34 + q.v * .36 + sh * .3)); g.fillRect(q.x + .6, q.y, q.w - .6, q.h - 1.5); g.globalAlpha = Math.min(1, l * (.75 + q.v * .75 + sh)); g.fillRect(q.x + 1.5, q.y + q.h - 1.6, q.w - 2.7, .9); } }
    const on = k.cl((70 - Math.abs(o.x - f)) / 12, 0, 1), gy = 150 + o.z * 4; if (on) { puff(g, k, C[i], o.x, gy, 34 + end * 30, 8, .8 * on); puff(g, k, C[i], o.x, gy + 1, 3, 8, .9 * on); } puff(g, k, C[i], o.x, o.y, 44 + end * 40, 38 + end * 10, .4 - end * .12); });
  for (let i = 0; i < 4; i++) { const m = (t * .32 + i * .25) % 1, n = Math.floor(t * .32 + i * .25) * 4 + i, x = f - 34 + (n * 23.7) % 60, y = 147 + (n * 3.1) % 7; g.globalAlpha = .4 * (1 - m); g.strokeStyle = "#a9bcf0"; g.lineWidth = .6; g.beginPath(); g.ellipse(x, y, 1 + m * 8, .3 + m * 1.7, 0, 0, 7); g.stroke(); }
  L.forEach((o, i) => { const pts = [o]; for (let j = 1; j < 30; j++) pts.push(where(G, t - j * .06, M, i * 2 - 1)); g.fillStyle = C[i]; [[28, 1.1, .3], [20, 1.5, .3], [12, 1.8, .4], [6, 1.9, .5]].forEach((v) => { g.globalAlpha = v[2] * (1 - end * .6); ribbon(g, pts, v[0], v[1]); });
    for (let j = 0; j < 7; j++) { const n = Math.floor(t * 2.5 - j / 1), age = (t * 2.5 - n) / 2.5, c = where(G, t - age, M, i * 2 - 1), m = 1 - age / 3; if (m > 0) { g.globalAlpha = m * .8; g.fillStyle = C[i]; g.fillRect(c.x + Math.sin(n * 7.3) * 4 * age, c.y + age * age * 4 + age * 3, 1, 1); } } });
  L.forEach((o, i) => { const s = 1 + o.z * .16; puff(g, k, C[i], o.x, o.y, 12 * s, 12 * s, 1 - end * .45); g.globalAlpha = 1; g.fillStyle = i ? "#ffe3f1" : "#e0f8ff"; g.beginPath(); g.arc(o.x, o.y, 2.1 * s, 0, 7); g.fill(); });
  if (end > 0) { puff(g, k, "#d9b8ff", L[0].x, L[0].y, 70 * end, 46 * end, .24 * end); }
  g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; } };
}
{ // two shores part; the river between them keeps running
  const VN = 25;
  let S = null;
  const sheet = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.ceil(w * q); c.height = Math.ceil(h * q); const x = c.getContext("2d"); x.scale(q, q); f(x); return c; };
  const line = (g, a) => { g.beginPath(); a.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); };
  // one shore, drawn with its tip at x = 0 and the river to the right
  const shore = (g, L, hy, H, W, u, k, z, seed) => {
    const r = k.rng(seed), D = H - hy, e = u * z, y0 = hy + 6 * u;
    const top = (x) => { const d = -x / e; return y0 - 7 * e * k.ease(d / 22) - 12 * e * k.ease((d - 48) / 90) - Math.sin(d * .11) * .8 * e; };
    const tree = (x, h, w) => { const b = top(x) + 1.5 * e; g.fillStyle = "#1a0b30"; g.fillRect(x - .5 * e, b - h * .5, e, h * .5);
      for (let i = 0; i < 46; i++) { const a = r() * 6.28, q = Math.sqrt(r()), px = x + Math.cos(a) * q * w, py = b - h * .62 + Math.sin(a) * q * h * .38, l = (px - x) / w - (py - b + h * .62) / h; g.fillStyle = k.mix("#1c0c33", "#6d2a62", l > .35 ? l * .75 : r() * .12); g.beginPath(); g.arc(px, py, (1 + r() * 1.3) * e, 0, 7); g.fill(); } };
    const pop = (x, h) => { const b = top(x) + 1.5 * e; for (const m of [0, 1]) { g.fillStyle = m ? "#54215a" : "#180a2d"; g.beginPath(); g.moveTo(x + m * .5 * e, b - h); g.quadraticCurveTo(x + 3.4 * e, b - h * .35, x + .8 * e, b); g.lineTo(x + m * 1.5 * e, b); g.quadraticCurveTo(x + (m ? 2.2 : -3.4) * e, b - h * .35, x + m * .5 * e, b - h); g.fill(); } };
    for (let x = -60 * e; x > -L; x -= (9 + r() * 15) * e) r() < .35 ? pop(x, (19 + r() * 8) * e) : tree(x, (12 + r() * 7) * e, (5 + r() * 4) * e);
    pop(-47 * e, 25 * e); pop(-42.5 * e, 19 * e);
    // land
    const bank = [[0, y0], [-.018 * W, hy + D * .15], [-.075 * W, hy + D * .24], [-.095 * W, hy + D * .36], [-.085 * W, hy + D * .48], [-.13 * W, hy + D * .62], [-.2 * W, hy + D * .75], [-.215 * W, hy + D * .9], [-.25 * W, H + 4]];
    const curve = () => { for (let i = 1; i < bank.length - 1; i++) g.quadraticCurveTo(bank[i][0], bank[i][1], (bank[i][0] + bank[i + 1][0]) / 2, (bank[i][1] + bank[i + 1][1]) / 2); };
    let q = g.createLinearGradient(0, hy - 14 * u, 0, H); q.addColorStop(0, "#4a1d58"); q.addColorStop(.3, "#2b1143"); q.addColorStop(1, "#0d0519"); g.fillStyle = q;
    g.beginPath(); g.moveTo(0, y0); curve(); g.lineTo(-L, H + 4); for (let x = -L; x < 0; x += 3 * u) g.lineTo(x, top(x)); g.closePath(); g.fill();
    g.save(); g.clip();
    for (let j = 1; j < 8; j++) { const m = Math.pow(j / 8, 1.35) * D * 1.15, f = (x) => top(x) + m * (1 + .22 * Math.sin(x / (46 * u) + j * 1.3)) - x / L * m * .25; g.beginPath(); g.moveTo(0, H + 9); for (let x = 0; x > -L; x -= 5 * u) g.lineTo(x, f(x)); g.lineTo(-L, H + 9); g.fillStyle = j % 2 ? "rgba(122,44,110,.17)" : "rgba(16,5,36,.34)"; g.fill();
      for (let i = 0; i < L / u / 7; i++) { const x = -r() * L, y = f(x) + r() * 3 * u, h = (1.6 + j * .75 + r() * 2) * u; g.strokeStyle = r() < .4 ? k.col("#c25a7c", .5 - j * .045) : k.col("#0d0419", .75); g.lineWidth = .7 * u; g.beginPath(); for (const n of [-1, 0, 1]) { g.moveTo(x + n * .7 * u, y); g.lineTo(x + n * h * .4 + .5 * u, y - h * (n ? .75 : 1)); } g.stroke(); } }
    g.strokeStyle = k.col("#ff9c78", .5); g.lineWidth = 1.3 * u; g.beginPath(); for (let x = 0; x > -L * .6; x -= 3 * u) g.lineTo(x, top(x)); g.stroke();
    k.glow(g, -20 * e, top(-20 * e) + 2 * e, 30 * e, "#ff9a4a", .5);
    g.strokeStyle = k.col("#e0905c", .5); g.lineWidth = 1.7 * e; g.beginPath(); g.moveTo(-23 * e, top(-23 * e)); g.quadraticCurveTo(-13 * e, y0 + 2 * e, -2 * e, y0 + .8 * e); g.stroke(); g.restore();
    g.strokeStyle = k.col("#ff9a6a", .75); g.lineWidth = 1.1 * u; g.beginPath(); g.moveTo(0, y0); curve(); g.stroke();
    // flat stones at the water's edge
    for (const [n, dx, R] of [[3, 4, 7], [3, 11, 3.6], [5, 5, 9], [6, 15, 4.6]]) { const x = bank[n][0] + dx * u, y = bank[n][1] + 2 * u, w = R * u; g.fillStyle = "rgba(8,6,30,.5)"; g.beginPath(); g.ellipse(x + w * .15, y + w * .1, w * 1.25, w * .3, 0, 0, 7); g.fill();
      g.fillStyle = "#1b0d33"; g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w * .8, y - w * .55, x - w * .1, y - w * .5); g.quadraticCurveTo(x + w * .8, y - w * .5, x + w, y); g.quadraticCurveTo(x, y + w * .22, x - w, y); g.fill();
      g.strokeStyle = "#f09a80"; g.lineWidth = .8 * u; g.beginPath(); g.moveTo(x - w * .3, y - w * .5); g.quadraticCurveTo(x + w * .7, y - w * .5, x + w * .95, y - w * .06); g.stroke(); }
    // reeds on the bank
    for (let i = 0; i < 46; i++) { const n = 2 + Math.floor(r() * 6), b = bank[n], x = b[0] - (r() * 13 - 1) * u, y = b[1] + (r() * 8 - 2) * u, h = (4 + n * 1.5 + r() * 5) * u; g.strokeStyle = r() < .25 ? "#7c2f63" : "#13081f"; g.lineWidth = .9 * u; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * .6, x + (1 + r() * 3) * u, y - h); g.stroke(); }
    // house: gable end faces the river
    const hx = -31 * e, by = top(-24 * e) + 1.2 * e;
    g.fillStyle = "rgba(8,2,16,.32)"; g.beginPath(); g.ellipse(hx + 8 * e, by + .4 * e, 12.5 * e, 1.2 * e, 0, 0, 7); g.fill();
    g.fillStyle = "#2c1240"; g.fillRect(hx - 5 * e, by - 9 * e, 14 * e, 9 * e);
    g.fillStyle = "#6b2c5c"; line(g, [[hx + 9 * e, by], [hx + 9 * e, by - 9 * e], [hx + 13.5 * e, by - 15.5 * e], [hx + 18 * e, by - 9 * e], [hx + 18 * e, by]]); g.fill();
    g.fillStyle = "#1a0a2e"; g.fillRect(hx - 1 * e, by - 19 * e, 2.6 * e, 6 * e); line(g, [[hx - 6.5 * e, by - 8.4 * e], [hx - 2.5 * e, by - 16 * e], [hx + 13.6 * e, by - 16 * e], [hx + 9 * e, by - 8.4 * e]]); g.fill();
    g.strokeStyle = "#ff9d63"; g.lineWidth = .9 * e; line(g, [[hx + 13.4 * e, by - 16 * e], [hx + 18.9 * e, by - 8.3 * e]]); g.stroke();
    g.fillStyle = "#ffd58c"; g.fillRect(hx + 11.7 * e, by - 9 * e, 3.6 * e, 4.4 * e); g.fillRect(hx - 2.6 * e, by - 6.4 * e, 2.6 * e, 3 * e); g.fillRect(hx + 3 * e, by - 6.4 * e, 2.6 * e, 3 * e);
    g.fillStyle = "#6b2c5c"; g.fillRect(hx + 13.2 * e, by - 9 * e, .6 * e, 4.4 * e); g.fillRect(hx + 11.7 * e, by - 7 * e, 3.6 * e, .5 * e);
    // jetty, someone at the end of it, a lamp
    const jy = y0 + .6 * e; g.fillStyle = "#12071f"; for (const x of [3, 10, 17, 23]) g.fillRect(x * e, jy, 1.2 * e, 5 * e); g.fillStyle = "#2d1238"; g.fillRect(-5 * e, jy - .3 * e, 31 * e, 1.8 * e); g.fillStyle = "#f08a5c"; g.fillRect(-1 * e, jy - .5 * e, 27 * e, .6 * e);
    g.fillStyle = "#12071f"; g.fillRect(23.4 * e, jy - 10 * e, .8 * e, 10 * e); g.fillRect(23.4 * e, jy - 10 * e, 2.8 * e, .7 * e);
    line(g, [[16.6 * e, jy - .4 * e], [17.2 * e, jy - 5.8 * e], [18.9 * e, jy - 5.8 * e], [19.7 * e, jy - .4 * e]]); g.fill(); g.beginPath(); g.arc(18.1 * e, jy - 7 * e, 1.25 * e, 0, 7); g.fill();
  };
  const make = (g, W, H, u, k) => {
    const q = g.canvas.width / W, id = W + "/" + H + "/" + q; if (S && S.id === id) return S;
    const hy = Math.round(H * .5), D = H - hy, L = .54 * W + 12 * u, r = k.rng(48), wide = W > 700, vx = W * .555;
    // rows of the river: closer together far away. l is the depth the light travels along, so speed grows towards the viewer
    const rows = []; for (let j = 0; j < VN; j++) { const v = .004 + 1.05 * Math.pow(j / (VN - 1), 1.5), n = Math.sqrt(v); rows.push({ y: hy + D * v, w: W * (.05 + .74 * Math.pow(v, .7)), c: vx + W * .085 * n * Math.sin(5.2 * n + .5), l: 4.4 * Math.log(v + .06) }); }
    const N = wide ? 54 : 42, cs = ["#24508c", "#2b8a9e", "#8a4596", "#f0645f", "#ff914f", "#ffbf66"], rib = [];
    for (let i = 0; i < N; i++) { const s = -1.15 + 2.3 * (i + .5 + (r() - .5) * .6) / N, m = Math.abs(s) * 1.25 + (r() - .5) * .45; rib.push({ s, a: 1.02 / N * (.4 + r() * .8), f: r() * 6.28, c: r() < .3 ? 0 : m < .15 ? 5 : m < .34 ? 4 : m < .52 ? 3 : m < .72 ? 2 : 1 }); }
    rib.sort((a, b) => a.c - b.c);
    // soft light, hills and stars made once, the sky layer twice a second
    const spot = (h) => sheet(64, 64, 1, (c) => k.glow(c, 32, 32, 32, h, 1, false)), sun = spot("#ffb060"), lamp = spot("#ffbc58");
    const hills = [["#a03c80", 15, 47, 0], ["#6a2670", 9, 29, 2]].map((m, n) => [-1, 1].map((d) => sheet(W * .7, 24 * u, q, (c) => { const w = W * .7; c.fillStyle = m[0]; c.beginPath(); c.moveTo(0, 24 * u); for (let x = 0; x <= w; x += 3 * u) c.lineTo(x, 23 * u - k.ease(x / (90 * u)) * (m[1] * .6 + Math.sin(x / (m[2] * u) + m[3] + d) * m[1] * .3 + Math.sin(x / (11 * u) + d) * .7) * u); c.lineTo(w, 24 * u); c.fill(); })));
    const sr = k.rng(9), stars = []; for (let i = 0; i < W / u / 12; i++) stars.push([sr() * W, (52 + sr() * 25) * u * (hy / (91 * u)), .35 + .4 * sr()]);
    const y = 58 * u * .8, land = (z, sd) => sheet(L + 40 * u, H - y, q, (c) => { c.translate(L, -y); shore(c, L, hy, H, W, u, k, z, sd); });
    const far = sheet(W, hy, q, () => {}), fg = far.getContext("2d");
    return S = { id, far, fg, key: "", hy, D, L, y, vx, rows, rib, cs, sun, lamp, hills, stars, a: land(1, 7), b: land(.8, 21) }; };
  const drawAt = (g, c, x, y, q) => g.drawImage(c, x, y, c.width / q, c.height / q);
  SC["eventually"] = { cd: "tame-impala-currents", song: /^eventually/i,
    back(g, W, H, u, k) { const o = make(g, W, H, u, k), h = o.hy / H;
      k.sky(g, W, H, [[0, "#1b0d3a"], [h * .55, "#4a1f78"], [h * .8, "#b03a86"], [h, "#ff9552"], [h + .001, "#d0607c"], [h + .07, "#5b3a86"], [h + .2, "#1f3a70"], [1, "#0c1c44"]]); },
    far(g, o, W, u, k, t, p, q) { const hy = o.hy, vx = o.vx, E = k.ease(p) * .6 + p * .4; g.clearRect(0, 0, W, hy);
      // sky: slow bands
      [["#6a2a90", .40], ["#a5358f", .45], ["#dc4d80", .5], ["#ff7d55", .55], ["#ffb36b", .6]].forEach((b, i) => { const y = hy - (39 - i * 8) * u; g.fillStyle = k.col(b[0], b[1] * (1 - p * .35)); g.beginPath(); g.moveTo(0, hy + 1); for (let x = 0; x <= W + 20; x += W / 26) g.lineTo(x, y + (Math.sin(x / (72 * u) + i * 1.9 + t * (.10 + i * .02)) * 2.6 + Math.sin(x / (31 * u) - t * .13 + i) * 1.1) * u + Math.abs(x - vx) / W * 7 * u); g.lineTo(W, hy + 1); g.fill(); });
      if (p > .02) { const n = g.createLinearGradient(0, 0, 0, hy); n.addColorStop(0, k.col("#150a38", .8 * p)); n.addColorStop(1, k.col("#3a1670", .3 * p)); g.fillStyle = n; g.fillRect(0, 0, W, hy);
      }
      g.globalCompositeOperation = "lighter"; g.globalAlpha = .75 - .3 * p; g.drawImage(o.sun, vx - 90 * u, hy - 90 * u, 180 * u, 180 * u); g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
      // far hills
      o.hills.forEach((h, n) => h.forEach((c, i) => { const d = i ? 1 : -1; g.save(); g.translate(vx + d * ((6 + n * 14) * u + E * W * .035 * (n + 1)), hy - 23 * u); g.scale(d, 1); drawAt(g, c, 0, 0, q); g.restore(); }));
    },
    move(g, W, H, u, k, t, p) {
      const o = make(g, W, H, u, k), q = g.canvas.width / W, hy = o.hy, D = o.D, E = k.ease(p) * .6 + p * .4, vx = o.vx, hit = .5 + .5 * Math.sin(t * 2.1), soft = (c, x, y, r, a) => { g.globalAlpha = k.cl(a, 0, 1); g.drawImage(c, x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };
      const key = Math.floor(t * 2) + "/" + Math.round(p * 400); if (o.key !== key) { this.far(o.fg, o, W, u, k, Math.floor(t * 2) / 2, Math.round(p * 400) / 400, q); o.key = key; }
      drawAt(g, o.far, 0, 0, q); if (p > .02) { g.fillStyle = "#ffe6d8"; o.stars.forEach((s, i) => { g.globalAlpha = k.cl(p * s[2] * (.75 + .25 * Math.sin(t * .8 + i * 2)), 0, 1); g.fillRect(s[0], s[1], u, u); }); g.globalAlpha = 1; }
      g.globalCompositeOperation = "lighter"; g.globalAlpha = .75 - .3 * p; g.drawImage(o.sun, 0, 32, 64, 32, vx - 90 * u, hy, 180 * u, 90 * u); g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
      // the currents: each lane is a chain of long lenses of light sliding downstream; the river widens as the shores part
      const R = o.rows, wd = .72 + .5 * E, A = R.map((w) => w.c + Math.sin(w.l * .55 - t * .5) * w.w * .02), M = R.map((w) => w.w * wd);
      let cur = -1; for (const b of o.rib) { if (b.c !== cur) { if (cur >= 0) g.fill(); cur = b.c; g.fillStyle = o.cs[cur]; g.beginPath(); } const back = [];
        for (let j = 0; j < VN; j++) { const w = R[j], z = .5 + .5 * Math.sin(w.l - t * 1.5 + b.f), a = b.a * (.05 + z * z), x = A[j] + (b.s + .022 * Math.sin(w.l * .45 - t * .4 + b.f * 2)) * M[j], h = a * M[j]; j ? g.lineTo(x - h, w.y) : g.moveTo(x - h, w.y); back.push(x + h, w.y); }
        for (let j = back.length - 2; j >= 0; j -= 2) g.lineTo(back[j], back[j + 1]); } g.fill();
      // dusk settles on the near water
      const n = g.createLinearGradient(0, hy, 0, H); n.addColorStop(0, k.col("#ffb070", .4 * (1 - p * .6))); n.addColorStop(.22, k.col("#2a2a70", .04 + .16 * p)); n.addColorStop(1, k.col("#081236", .3 + .2 * p)); g.fillStyle = n; g.fillRect(0, hy, W, D);
      // bright threads carried downstream
      g.lineCap = "round"; const nt = W > 700 ? 40 : 22, at = (v, s) => { const n = Math.sqrt(v); return vx + W * .085 * n * Math.sin(5.2 * n + .5) + s * W * (.05 + .74 * Math.pow(v, .7)) * wd; };
      for (let i = 0; i < nt; i++) { const f = (t * (.075 + (i % 5) * .009) + i * .618) % 1, s = -.95 + 1.9 * ((i * .381966) % 1), a = Math.sin(f * Math.PI); g.strokeStyle = k.col(Math.abs(s) < .5 ? "#ffe0b0" : "#9fe0dc", a * .7); g.lineWidth = (.4 + f * .75) * u; g.beginPath();
        for (let j = 0; j < 6; j++) { const v = .02 * Math.pow(52, f + j * .024); g.lineTo(at(v, s), hy + D * v); } g.stroke(); }
      // the two shores
      const side = (c, x, d, z, f) => { const e = u * z, y0 = hy + 6 * u, lx = x + d * 26 * e, ly = y0 - 8 * e, sw = Math.sin(t * 1.1 + f) * .7 * e;
        for (let i = 0; i < 9; i++) { const w = (5.5 - i * .3) * e * (.7 + .3 * Math.sin(t * 2 + i * 2.1 + f)); g.fillStyle = k.col("#ffe0a0", .85 - i * .085); g.fillRect(lx - w / 2 + Math.sin(t * 1.4 + i * 1.3 + f) * e, y0 + (4 + i * 3.1) * e, w, 1.2 * e); }
        g.save(); g.translate(x, 0); g.scale(d, 1); drawAt(g, c, -o.L, o.y, q); g.restore();
        for (let i = 0; i < 11; i++) { const a = (t * .06 + i / 11 + f) % 1; g.fillStyle = k.col("#e7a3b4", .17 * (1 - a) * Math.min(1, a * 6)); g.beginPath(); g.arc(x - d * 30.7 * e + (a * a * 15 + Math.sin(a * 6 + t * .5) * 1.4) * e, y0 - 26 * e - a * 17 * e, (1.1 + a * 3) * e, 0, 7); g.fill(); }
        g.globalCompositeOperation = "lighter"; soft(o.lamp, x - d * 17.5 * e, y0 - 13 * e, 24 * e, .6 + .05 * hit); soft(o.lamp, lx + sw, ly, 17 * e, .7 + .07 * hit); g.globalCompositeOperation = "source-over"; g.fillStyle = "#fff0c0"; g.beginPath(); g.arc(lx + sw, ly, 1.35 * e, 0, 7); g.fill(); };
      const br = Math.sin(t * .35) * .6 * u, mv = (a, b) => a + (b - a) * E; side(o.b, mv(vx + 30 * u, W * .885) - br, -1, .8, 2); side(o.a, mv(vx - 36 * u, W * .155) + br, 1, 1, 0);
    } };
}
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
{ // a drowned-in-sand temple under a slow storm; one beam looks for something alive. All lengths inside are in u.
  let C = null;
  const cv = (w, h) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
  const poly = (g, a, c) => { g.fillStyle = c; g.beginPath(); a.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fill(); };
  const oval = (g, x, y, a, b, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); };
  const DIM = { hi: "#94816f", mid: "#5d514b", lo: "#2c2627", sand: ["#80573f", "#553a2f", "#231a19"], rip: "#a87552" }, LIT = { hi: "#fff0cf", mid: "#d3a878", lo: "#7a4329", sand: ["#a06a49", "#c98a58", "#6b4430"], rip: "#ffe0ac" };
  const geo = (W, H, u) => { const w = W / u, h = H / u, hz = h - 52; return { w, h, hz, ox: w * .4, oy: hz - 50, vx: w * .47, A: w * .5, hx: w * .285, hy: h - 20, px: w * .285 + 13, py: h - 45 }; };
  // a tapered stone limb, light from above right
  const limb = (g, a, P, k) => [0, .16, .32, .48, .64, .8, 1].map((f) => [f < .4 ? k.mix(P.lo, P.mid, .12 + f * 2.2) : k.mix(P.mid, P.hi, (f - .4) * 1.55), .3 * f, -.52 * f, 1 - .7 * f]).forEach(([c, dx, dy, m]) => { const q = a.map((s) => [s[0] + dx * s[2], s[1] + dy * s[2], s[2] * m]); q.forEach((s, i) => { oval(g, s[0], s[1], s[2], s[2], c); const n = q[i + 1]; if (!n) return; const L = Math.hypot(n[0] - s[0], n[1] - s[1]) || 1, x = -(n[1] - s[1]) / L, y = (n[0] - s[0]) / L; poly(g, [[s[0] + x * s[2], s[1] + y * s[2]], [n[0] + x * n[2], n[1] + y * n[2]], [n[0] - x * n[2], n[1] - y * n[2]], [s[0] - x * s[2], s[1] - y * s[2]]], c); }); });
  const land = (g, o, k, P, lit) => {
    const { w, h, hz } = o, r = k.rng(41), haze = lit ? "#e0ad7c" : "#9a7258"; let q;
    for (const [c, a, y] of [[lit ? "#b98a68" : "#7c6358", 5, 1], [lit ? "#a87450" : "#6b4e42", 3, 0]]) { g.fillStyle = c; g.beginPath(); g.moveTo(0, hz + 2); for (let x = 0; x <= w + 6; x += 6) g.lineTo(x, hz - y - a * k.cl(Math.sin(x * .021 + a) * 2.4, -.2, 1) - Math.sin(x * .3) * .3); g.lineTo(w, hz + 2); g.fill(); }
    q = g.createLinearGradient(0, hz, 0, h); P.sand.forEach((c, i) => q.addColorStop([0, .4, 1][i], c)); g.fillStyle = q; g.fillRect(0, hz, w, h - hz);
    g.lineWidth = .7; for (let y = hz + 2, i = 0; y < h; y += 1.3 + (y - hz) * .075, i++) for (let x = -20 * r(); x < w;) { const L = 14 + r() * 50, d = (y - hz) / 52; g.strokeStyle = k.col(r() < .5 ? P.rip : P.sand[2], .1 + r() * .24); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + L * .4, y - 2.6 * d, x + L, y + d); g.stroke(); x += L + r() * 34; }
    // tiny far ruins across the horizon
    for (let x = 6; x < o.vx; x += 5 + r() * 15) { const a = 2 + r() * 6; g.fillStyle = k.mix(P.mid, haze, .35); g.fillRect(x, hz - a + 1, 1.7, a); g.fillStyle = k.mix(P.hi, haze, .3); g.fillRect(x + 1.2, hz - a + 1, .5, a); if (r() < .3) { g.fillStyle = k.mix(P.mid, haze, .3); g.fillRect(x - .5, hz - a, 8, 1.3); } }
    // the great colonnade, running away to the horizon
    const st = .27 * 195 / o.A, cut = [1, 1, .52, .86, 1, 1, .34, .7, 1, .95, .45, 1, 1, .6], cs = []; for (let i = 0; ; i++) { const s = 1.02 / (1 + st * i); if (s < .2) break; cs.unshift([i, s, cut[i % 14]]); }
    cs.forEach(([i, s, f]) => {
      const x = o.vx + o.A * s, b = hz + 17 * s, a = 7.2 * s, T = b - 76 * s * f, m = (1 - s) * .62, H = k.mix(P.hi, haze, m), M = k.mix(P.mid, haze, m), L = k.mix(P.lo, haze, m), rr = k.rng(i * 7 + 3);
      poly(g, [[x - a, b + 1], [x + a, b + 2.4 * s], [x + a + 46 * s, b + 11 * s], [x + a + 26 * s, b + 11 * s]], k.col("#140e10", .4)); oval(g, x + 2 * s, b + 1.4 * s, a * 1.7, 2.6 * s, k.col("#140e10", .5));
      const gr = g.createLinearGradient(x - a, 0, x + a, 0); [[0, H], [.22, k.mix(P.hi, P.mid, .5 + m * .3)], [.55, M], [1, L]].forEach((z) => gr.addColorStop(z[0], z[1]));
      const top = f < .99 ? [[x + a * .9, T + 5 * s], [x + a * .5, T + 1 * s], [x + a * .1, T + 6 * s], [x - a * .3, T + 2 * s], [x - a * .7, T - 3 * s], [x - a * .92, T]] : [[x + a * .86, T], [x - a * .86, T]];
      poly(g, [[x - a, b], [x + a, b], ...top], gr);
      g.lineWidth = .5 * s + .15; for (let j = -3; j <= 3; j++) { g.strokeStyle = k.col(P.lo, .34); g.beginPath(); g.moveTo(x + j * a * .27, b - 3 * s); g.lineTo(x + j * a * .24, T + 7 * s); g.stroke(); }
      for (let y = b - 13 * s; y > T + 6 * s; y -= 13 * s) { g.strokeStyle = k.col(P.lo, .55); g.beginPath(); g.moveTo(x - a, y); g.lineTo(x + a, y + .8 * s); g.stroke(); if (rr() < .5) poly(g, [[x + a, y - 3 * s], [x + a * .45, y], [x + a, y + 4 * s]], k.col(P.lo, .8)); }
      const slab = (x0, y0, W2, h2) => { g.fillStyle = M; g.fillRect(x0, y0, W2, h2); g.fillStyle = H; g.fillRect(x0, y0, W2, .9 * s); g.fillRect(x0, y0, 1.3 * s, h2); g.fillStyle = L; g.fillRect(x0, y0 + h2 - 1.2 * s, W2, 1.2 * s); };
      slab(x - a * 1.35, b - 3.4 * s, a * 2.7, 4 * s);
      if (f > .99) { slab(x - a * 1.35, T - 4 * s, a * 2.7, 4.4 * s); if (cut[(i + 13) % 14] > .99 && i) { const s2 = 1.02 / (1 + st * (i - 1)), x2 = o.vx + o.A * s2 + 8 * s2, y2 = hz - 59 * s2; const x1 = x - a * 1.5, y1 = T - 4 * s; poly(g, [[x1, y1 - 7 * s], [x2, y2 - 11 * s2], [x2, y2 - 4 * s2], [x1, y1]], M); poly(g, [[x1, y1 - 7 * s], [x2, y2 - 11 * s2], [x2, y2 - 9.8 * s2], [x1, y1 - 6 * s]], H); poly(g, [[x1, y1 - 1.6 * s], [x2, y2 - 5.6 * s2], [x2, y2 - 4 * s2], [x1, y1]], L); } }
    });
    // fallen drums and blocks
    const drum = (x, y, R, L, a) => { g.save(); g.translate(x, y); oval(g, L * .5, R * .75, L * .8, R * .42, k.col("#120c0e", .55)); g.rotate(a); const z = g.createLinearGradient(0, -R, 0, R); z.addColorStop(0, P.hi); z.addColorStop(.3, P.mid); z.addColorStop(1, P.lo); g.fillStyle = z; g.beginPath(); g.ellipse(L, 0, R * .42, R, 0, -1.571, 1.571); g.lineTo(0, R); g.lineTo(0, -R); g.fill(); for (let j = -2; j < 3; j++) { g.strokeStyle = k.col(P.lo, .4); g.lineWidth = .6; g.beginPath(); g.moveTo(0, j * R * .34); g.lineTo(L, j * R * .34); g.stroke(); } oval(g, 0, 0, R * .42, R, k.mix(P.mid, P.lo, .35)); oval(g, 0, 0, R * .3, R * .74, k.mix(P.mid, P.lo, .6)); g.restore(); };
    const rock = (x, y, s) => { oval(g, x + s * .5, y, s * 1.6, s * .4, k.col("#120c0e", .5)); poly(g, [[x - s, y], [x - s * .8, y - s * .8], [x + s * .1, y - s * 1.1], [x + s, y - s * .4], [x + s * 1.1, y + s * .1]], P.lo); poly(g, [[x - s, y], [x - s * .8, y - s * .8], [x + s * .1, y - s * 1.1], [x + s * .2, y]], P.mid); poly(g, [[x - s * .8, y - s * .8], [x + s * .1, y - s * 1.1], [x + s * .7, y - s * .6], [x - s * .1, y - s * .6]], P.hi); };
    const dx = o.vx + o.A * .24; drum(dx, h - 27, 7, 13, .06); drum(dx + 17, h - 25, 7, 11, -.05); drum(dx + 36, h - 24, 6.6, 9, .16);
    for (let i = 0; i < w / 15; i++) { const x = r() * w, y = hz + 7 + r() * r() * 30; if (Math.abs(x - o.hx) > 72 || y < hz + 9) rock(x, y, .7 + (y - hz) * .075 * (.5 + r())); }
    // the fallen hand, palm up, broken at the wrist
    g.save(); g.translate(o.hx, o.hy); oval(g, 14, 0, 66, 6, k.col("#120c0e", .6)); g.scale(1.22, 1.22);
    limb(g, [[26, -9, 6], [38, -14, 5.4], [46, -23, 4.4], [47, -30, 3.4]], P, k); limb(g, [[24, -9, 6.6], [36, -16, 6], [42, -28, 5]], P, k); limb(g, [[20, -9, 7], [31, -17, 6.4], [35, -31, 5.4], [31, -43, 4]], P, k);
    poly(g, [[37, -27], [38, -33], [41, -31], [43, -34], [47, -30], [46.5, -26]], k.mix(P.mid, P.lo, .5)); poly(g, [[37, -27], [38, -33], [41, -31], [41, -27]], P.mid);
    limb(g, [[-46, -8, 9.5], [-26, -9, 10], [-8, -9, 12], [10, -8, 11.5], [20, -7, 9]], P, k); limb(g, [[14, -7, 8], [25, -13, 6.8], [28, -26, 5.8], [23, -37, 4.2]], P, k); limb(g, [[-20, -8, 9], [-11, -18, 7.4], [-4, -28, 5.6], [-3, -36, 4]], P, k);
    poly(g, [[-50, -18.5], [-44, -17], [-41, -12], [-44, -7], [-40, -2], [-45, 4], [-56, 4], [-57, -6], [-55, -14]], P.lo); poly(g, [[-50, -18.5], [-46, -16], [-48, -10], [-46, -5], [-50, 0], [-56, 2], [-57, -6], [-55, -14]], k.mix(P.lo, P.mid, .45));
    g.strokeStyle = k.col(P.lo, .75); g.lineWidth = .8; for (const a of [[23.5, -16, 30.5, -14.5], [24, -28.5, 31.5, -27.5], [31.5, -33, 38, -32], [39, -30, 44.5, -29.5], [-15.5, -20, -7, -16.5], [-8, -29.5, -.5, -27.5], [-34, -19, -30, -9], [-30, -9, -33, -2], [2, -12, 12, -10]]) { g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo((a[0] + a[2]) / 2, (a[1] + a[3]) / 2 + 1.2, a[2], a[3]); g.stroke(); }
    g.restore();
    oval(g, o.px, o.py + 1.6, 9, 2.2, k.mix(P.sand[1], P.lo, .4)); oval(g, o.px + .6, o.py + 1, 8, 1.7, k.mix(P.sand[1], P.rip, .3));
    q = g.createLinearGradient(0, o.hy - 6, 0, o.hy + 9); q.addColorStop(0, k.mix(P.sand[1], P.rip, .25)); q.addColorStop(.45, P.sand[1]); q.addColorStop(1, k.col(P.sand[1], 0)); g.fillStyle = q; g.beginPath(); g.moveTo(o.hx - 92, o.hy + 9); [[-76, 0], [-58, -5], [-34, -1], [-6, -3], [22, 1], [48, -2], [76, 4], [96, 9]].forEach((a) => g.lineTo(o.hx + a[0], o.hy + a[1])); g.fill();
    // near dark edge
    for (const [c, a] of [["#1b1314", 0], ["#100b0d", 5]]) { g.fillStyle = c; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w + 5; x += 5) { const e = Math.pow(Math.abs(x / w - .42) * 1.75, 2.4); g.lineTo(x, h - 9 + a - e * 19 - Math.sin(x * .05 + a) * 1.4); } g.lineTo(w, h); g.fill(); }
    if (!lit) { rock(w - 26, h - 20, 8); rock(16, h - 21, 6); } };
  // storm ceiling, seen from below. One cloud field on an (angle, log radius) grid, sheared so every band winds into the eye; 1 unit = 300 u at the eye
  let GR = null; const NA = 512, NL = 340, L0 = -2.95, dL = 4.3 / NL, PAL = [[.05, 255, 232, 188, 186, 132, 92], [.15, 224, 184, 140, 106, 82, 70], [.4, 146, 136, 127, 54, 55, 58], [.95, 92, 99, 104, 30, 37, 43], [2.2, 68, 74, 78, 25, 30, 35], [99, 60, 64, 68, 24, 28, 32]];
  const field = (k) => {
    if (GR) return GR; const T = Float32Array.from({ length: 4096 }, k.rng(77)), h = new Float32Array(NA * NL), O = [[5, 2.2, .4], [11, 6, .27], [23, 14, .18], [47, 30, .11], [95, 60, .06]]; GR = new Uint32Array(NA * NL);
    const no = (x, y, m, o) => { const xi = Math.floor(x), yi = Math.floor(y); let a = x - xi, b = y - yi; a *= a * (3 - 2 * a); b *= b * (3 - 2 * b); const i = ((xi % m) + m) % m, j = (i + 1) % m, A = yi * 97 + o, v = T[(i + A) & 4095], w = T[(i + A + 97) & 4095], c = v + (T[(j + A) & 4095] - v) * a; return c + (w + (T[(j + A + 97) & 4095] - w) * a - c) * b; };
    for (let j = 0; j < NL; j++) for (let i = 0; i < NA; i++) { const L = L0 + j * dL + 9; let s = i / NA + .35 * L, v = 0; s += (no(s * 5, L * 2.4, 5, 900) - .5) * .09; for (let q = 0; q < 5; q++) v += O[q][2] * no(s * O[q][0], L * O[q][1], O[q][0], q * 611); h[j * NA + i] = v + .08 * Math.sin(s * 18.85); }
    // the side of each bank that faces the eye catches the light
    for (let j = 0, e = 0; j < NL; j++) { const R = Math.exp(L0 + j * dL); while (R > PAL[e + 1][0]) e++; const P = PAL[e], Q = PAL[e + 1], m = Math.max(0, (R - P[0]) / (Q[0] - P[0])), c = P.map((v, i) => v + (Q[i] - v) * m), u1 = Math.min(NL - 1, j + 4) * NA, u0 = Math.max(0, j - 3) * NA;
      for (let i = 0; i < NA; i++) { const v = h[j * NA + i], l = k.cl(.42 + (h[u1 + i] - h[u0 + i]) * 2.3 + (.5 - v) * 1.4, 0, 1), f = (q) => c[4 + q] + (c[1 + q] - c[4 + q]) * l; GR[j * NA + i] = ((255 * k.ease((R - .05 - v * .05) / .02)) << 24 | f(2) << 16 | f(1) << 8 | f(0)) >>> 0; } }
    return GR; };
  // where each pixel of a w x h picture looks on that ceiling (z 0: near the eye, 1: the wide outer storm)
  const lens = (o, k, z) => { const q = Math.min(1.5, 860 / o.w), w = Math.round(o.w * q), h = Math.round((o.hz - 3) * q), N = [], I = [], J = [], X = [], Y = [], M = [];
    for (let y = 0; y < h; y++) { const yy = (y + .5) / q, d = 75 / (o.hz - yy + 25), far = k.ease((o.hz - yy - 5) / 24) * (z ? 1 : k.ease(yy / 34)); for (let x = 0; x < w; x++) { const wx = ((x + .5) / q - o.ox) * d / 300, wy = d - 1, R = Math.sqrt(wx * wx + wy * wy), m = Math.round(255 * far * (z ? k.ease((R - .4) / .3) * k.ease((3.7 - R) / .8) : k.ease((1.4 - R) / .75))); if (m < 1 || R < .053) continue; const a = (Math.atan2(wy, wx) / 6.28319 + 1) * NA, b = Math.min(NL - 1.01, (Math.log(R) - L0) / dL), i = Math.floor(a), j = Math.floor(b); N.push(y * w + x); I.push(i); J.push(j * NA); X.push(Math.round((a - i) * 16)); Y.push(Math.round((b - j) * 16)); M.push(m); } }
    const c = [0, 1].map(() => cv(w, h)), im = c[0].getContext("2d").createImageData(w, h); return { w, h, q, c, key: [NaN, NaN], im, px: new Uint32Array(im.data.buffer), N: Int32Array.from(N), I: Int32Array.from(I), J: Int32Array.from(J), X: Uint8Array.from(X), Y: Uint8Array.from(Y), M: Uint8Array.from(M) }; };
  // turn the storm to grid step n. Only done when a step is new (about twice a second); move fades between two steps
  const turn = (l, n) => { const s = n & 1; if (l.key[s] === n) return l.c[s]; l.key[s] = n; const { N, I, J, X, Y, M, px } = l, G = GR, n0 = n & 511;
    for (let e = 0, E = N.length; e < E; e++) { const i = (I[e] - n0) & 511, i2 = (i + 1) & 511, j = J[e], x = X[e], y = Y[e], a = G[j + i], b = G[j + i2], c = G[j + NA + i], d = G[j + NA + i2], wd = x * y, wb = (x << 4) - wd, wc = (y << 4) - wd, wa = 256 - wb - wc - wd;
      const rb = (Math.imul(a & 0xff00ff, wa) + Math.imul(b & 0xff00ff, wb) + Math.imul(c & 0xff00ff, wc) + Math.imul(d & 0xff00ff, wd)) >>> 8 & 0xff00ff, ga = (Math.imul(a >>> 8 & 0xff00ff, wa) + Math.imul(b >>> 8 & 0xff00ff, wb) + Math.imul(c >>> 8 & 0xff00ff, wc) + Math.imul(d >>> 8 & 0xff00ff, wd)) >>> 8 & 0xff00ff; px[N[e]] = (rb | (ga & 255) << 8 | ((ga >>> 16) * M[e] / 255) << 24) >>> 0; }
    l.c[s].getContext("2d").putImageData(l.im, 0, 0); return l.c[s]; };
  const make = (W, H, u, k, D) => {
    const o = geo(W, H, u), E = u * D, lay = (P, l) => { const c = cv(W * D, H * D), g = c.getContext("2d"); g.scale(E, E); land(g, o, k, P, l); return c; }, bm = cv(120, 120), b = bm.getContext("2d");
    // the shaft: one soft trapezoid with a rounded foot, sheared into place later
    for (let y = 0; y < 120; y++) { const f = y / 108, hw = 24 + 30 * Math.min(1, f), w2 = f > 1 ? hw * Math.sqrt(Math.max(0, 1 - Math.pow((f - 1) * 9, 2))) : hw, A = (.74 - .14 * Math.min(1, f)) * (f > 1 ? 1 - (f - 1) * 7 : 1); if (w2 < 1) continue; const z = b.createLinearGradient(60 - w2, 0, 60 + w2, 0); [[0, 0], [.16, .3], [.34, .85], [.5, 1], [.66, .85], [.84, .3], [1, 0]].forEach((e) => z.addColorStop(e[0], k.mix("#fff0cc", "#ffd39a", f, A * e[1]))); b.fillStyle = z; b.fillRect(60 - w2, y, w2 * 2, 1); }
    const ms = cv(100, 120), m = ms.getContext("2d"); let q = m.createLinearGradient(12, 0, 88, 0); [[0, 0], [.22, .25], [.38, .95], [.62, .95], [.78, .25], [1, 0]].forEach((a) => q.addColorStop(a[0], "rgba(0,0,0," + a[1] + ")")); m.fillStyle = q; m.fillRect(0, 0, 100, 112); m.globalCompositeOperation = "destination-in"; q = m.createLinearGradient(0, 0, 0, 112); [[0, 0], [.55, .85], [.88, 1], [1, 0]].forEach((a) => q.addColorStop(a[0], "rgba(0,0,0," + a[1] + ")")); m.fillStyle = q; m.fillRect(0, 0, 100, 120); m.globalCompositeOperation = "source-over"; m.setTransform(1, 0, 0, .22, 50, 103); q = m.createRadialGradient(0, 0, 0, 0, 0, 48); q.addColorStop(0, "#000"); q.addColorStop(.5, "rgba(0,0,0,.8)"); q.addColorStop(1, "rgba(0,0,0,0)"); m.fillStyle = q; m.fillRect(-50, -50, 100, 100);
    return { W, H, D, o, E, dim: lay(DIM, false), lit: lay(LIT, true), st: (field(k), [lens(o, k, 0), lens(o, k, 1)]), bm, ms, tmp: cv(200 * E, 90 * E) }; };
  const get = (g, W, H, u, k) => { const D = g.canvas.width / W || 1; if (!C || C.W !== W || C.H !== H || C.D !== D) C = make(W, H, u, k, D); return C; };
  SC["god-is-dead"] = { cd: "black-sabbath-13", song: /^god is dead/i,
    back(g, W, H, u, k) {
      const c = get(g, W, H, u, k), o = c.o; k.sky(g, W, o.hz * u + 2, [[0, "#14181c"], [.42, "#262d33"], [.72, "#4b4c4c"], [.9, "#94694f"], [1, "#cf9a6c"]]); g.save(); g.scale(u, u); const r = k.rng(5);
      for (let i = 0; i < o.w / 7; i++) { const y = o.hz - 4 - r() * 34, z = 18 + r() * 60; oval(g, r() * o.w, y, z, .5 + r() * 1.6, k.mix("#3a3c3f", "#d9a578", r() * .6, .22)); }
      g.restore(); g.drawImage(c.dim, 0, 0, W, H); },
    move(g, W, H, u, k, t, p) {
      const c = get(g, W, H, u, k), o = c.o, E = c.E, D = c.D, b = k.beat(t, 66), end = k.ease((p - .71) / .14), open = 1 + .16 * k.ease(p * 1.1); g.scale(u, u);
      // storm: the outer ring turns slowly, the ring round the eye twice as fast
      g.save(); g.translate(o.ox, o.oy); g.scale(1, .25); k.glow(g, 0, 0, 62, "#ffd9a0", .9, false); oval(g, 0, 0, 25 * open, 25 * open, "#ffe9c0"); oval(g, 0, 7, 17 * open, 15 * open, "#fff6e0"); g.restore();
      for (const z of [1, 0]) { const l = c.st[z], a = t * (z ? 1.15 : 2.5), n = Math.floor(a), s = z ? 1 : open, A = turn(l, n), B = turn(l, n + 1); for (const [im, al] of [[A, 1], [B, a - n]]) { g.globalAlpha = al; g.drawImage(im, o.ox - o.ox * s, o.oy - o.oy * s, l.w / l.q * s, l.h / l.q * s); } }
      g.globalAlpha = 1; g.save(); g.translate(o.ox, o.oy); g.scale(1, .3); k.glow(g, 0, 0, 74 * open, "#ffcf90", .32 + .04 * b.hit); g.restore();
      const Y = Math.round(56 * E); g.drawImage(c.dim, 0, Y, c.dim.width, (o.hz + 1) * E - Y, 0, Y / E, o.w, o.hz + 1 - Y / E);
      // where the beam looks: slow sweeps with doubtful pauses, then the hand
      const s = .72 * Math.sin(t * .13 + .4) + .28 * Math.sin(t * .31 + 1.7), rx = o.ox + o.w * .1 + Math.min(o.w * .34, 190) * s, bx = rx + (o.px - rx) * end, by = (o.h - 31 + 5 * Math.sin(t * .17)) * (1 - end) + (o.py + 1) * end;
      const m = c.tmp.getContext("2d"), X = Math.round((bx - 100) * E), T = Math.round((by - 80) * E), sh = k.cl((o.ox - bx) / (by - o.oy), -1.5, 1.5) * -1; m.globalCompositeOperation = "source-over"; m.setTransform(1, 0, 0, 1, 0, 0); m.clearRect(0, 0, c.tmp.width, c.tmp.height); m.setTransform(E, 0, sh * E, E, 100 * E, 80 * E); m.globalAlpha = .78 + .08 * b.hit + .14 * end; m.drawImage(c.ms, -40 + 13 * end, -84, 80 - 26 * end, 96); m.globalAlpha = 1; m.setTransform(1, 0, 0, 1, 0, 0); m.globalCompositeOperation = "source-in"; m.drawImage(c.lit, -X, -T); g.drawImage(c.tmp, X / E, T / E, c.tmp.width / E, c.tmp.height / E);
      // the beam itself
      const bh = by - o.oy; g.globalCompositeOperation = "lighter"; g.save(); g.transform(1, 0, (bx - o.ox) / bh, 1, o.ox, o.oy); g.globalAlpha = .8 + .06 * b.hit + .1 * end; const bw = 54 - 14 * end; g.drawImage(c.bm, -bw / 2, 0, bw, bh * 120 / 108); g.restore();
      for (let i = 0; i < 18; i++) { const f = (i * .618 + t * (.012 + i % 3 * .006)) % 1, n = Math.sin(t * .5 + i * 2.4) * (3 + 12 * f); g.fillStyle = k.col("#ffeccb", .55 * Math.sin(f * 3.14)); g.fillRect(o.ox + (bx - o.ox) * f + n, o.oy + (by - o.oy) * f, .9, .9); }
      g.globalCompositeOperation = "source-over";
      // the one living thing, in the palm
      const near = k.cl(1 - Math.abs(bx - o.px) / 30, 0, 1), z = .72 + .5 * k.ease((p - .1) / .85), sw = Math.sin(t * .9) * .08 + Math.sin(t * 2.3) * .03; if (end) k.glow(g, o.px, o.py - 5, 17, "#b9d96a", .25 * end);
      g.save(); g.translate(o.px, o.py + 1); g.scale(z, z); oval(g, .5, 0, 4, 1.1, "rgba(30,20,18,.55)"); g.rotate(sw); const G = k.mix("#5c7040", "#a4da58", near), G2 = k.mix("#3d4d30", "#5d9a37", near); g.strokeStyle = G2; g.lineWidth = 1.1; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-1.2, -5, .3, -10); g.stroke();
      for (const [y, a, l, C2] of [[-4, -2.6, 5.5, G2], [-5, -.5, 6, G], [-9.4, -2.3, 5.4, G], [-9.6, -.85, 5.4, G2]]) { g.save(); g.translate(-.3, y); g.rotate(a + sw * 1.5); g.fillStyle = C2; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * .5, -2.3, l, 0); g.quadraticCurveTo(l * .5, 1.7, 0, 0); g.fill(); g.restore(); } g.restore();
      // a lone traveller, crossing the plain over the whole song
      const wx = o.vx + 14 - p * 20, wy = o.hz + 4, fl = Math.sin(t * 1.7) * .7; poly(g, [[wx, wy], [wx + 9, wy + 1.6], [wx + 1, wy + .8]], "rgba(20,12,14,.45)"); poly(g, [[wx - .9, wy - 6], [wx + .7, wy - 6.2], [wx + 1.8, wy - 2.4], [wx + 3.4 + fl, wy - .6], [wx - 1.5, wy]], "#1a1214"); oval(g, wx - .2, wy - 7, 1, 1.15, "#1a1214");
      // sand on the wind
      g.lineWidth = .7; for (let i = 0; i < 16; i++) { const v = 14 + i % 5 * 7, L = 16 + i % 4 * 12, x = o.w + 40 - (i * 97.3 + t * v) % (o.w + 100), y = o.hz + 5 + (i * 17.7) % 38 + Math.sin(t * .8 + i) * 1.2; g.strokeStyle = k.col("#e2b083", .1 + .1 * Math.sin(t * .4 + i * 1.9)); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + L * .5, y - 2, x + L, y + .6); g.stroke(); }
    } };
}
{
  let memo = {}, soft;
  const TAU = 6.2832, GX = .31, TX = .855;
  const geo = (W, H, u, k) => {
    const id = W + "_" + H; if (memo[id]) return memo[id];
    const r = k.rng(48), Y = (x) => { const s = x / W; return H - (33 + 28 * (s - .05 * Math.sin(s * TAU))) * u; };
    const gx = W * GX, gw = (u > 1.2 ? 62 : 44) * u, tx = W * TX, tw = 27 * u, hs = [], ws = [], ls = [];
    const row = (a, b, dir) => { const n = Math.max(1, Math.round((b - a) / (33 * u))); let x = a; for (let i = 0; i < n; i++) { const w = i == n - 1 ? b - x : (b - a) / n * (.84 + r() * .32), d = Math.abs(x + w / 2 - gx) / u; hs.push({ x, w, h: (d < 48 ? 29 : 37 + r() * 9) * u, k: Math.floor(r() * 3), c: r(), d, s: r() }); x += w; } };
    row(-9 * u, gx - gw / 2); row(gx + gw / 2, tx - tw / 2); hs.push({ x: tx - tw / 2, w: tw, h: 53 * u, k: 3, c: .5, d: 200, s: .5 }); row(tx + tw / 2, W + 12 * u);
    hs.forEach((b) => { b.y = Y(b.x + b.w / 2); b.top = b.y - b.h; const n = Math.max(2, Math.round(b.w / (9.5 * u))); b.n = n; b.dr = Math.floor(b.s * n);
      for (let f = 0; b.top + (5 + f * 12.5) * u < b.y - 19 * u; f++) for (let i = 0; i < n; i++) if (b.k != 3 || f > 0) ws.push({ x: b.x + b.w * (i + .5) / n - 2 * u, y: b.top + (5 + f * 12.5) * u, on: r() < .55 ? r() * .5 - .22 : 9, off: .5 + r() * .5, c: r() }); });
    for (let x = tx - 24.5 * u - 49 * u * Math.floor((tx - 28 * u) / (49 * u)); x < W; x += 49 * u) ls.push({ x, y: Y(x) + 3 * u });
    const st = []; for (let i = 0; i < W / u / 7; i++) { const q = { x: r() * W, y: H - (82 + r() * 42) * u, f: r() }; if (!hs.some((h) => q.x > h.x - u && q.x < h.x + h.w + u && q.y > h.top - 16 * u)) st.push(q); }
    return memo[id] = { Y, gx, gw, tx, tw, hs, ws, ls, st, hw: { x: tx, y: Y(tx) - 41 * u } };
  };
  const blob = () => { if (soft) return soft; soft = {}; for (const [n, c] of [["amber", "255,188,104"], ["smoke", "176,150,186"]]) { const s = document.createElement("canvas"); s.width = s.height = 96; const g = s.getContext("2d"), q = g.createRadialGradient(48, 48, 0, 48, 48, 48); q.addColorStop(0, "rgba(" + c + ",1)"); q.addColorStop(.3, "rgba(" + c + ",.42)"); q.addColorStop(.65, "rgba(" + c + ",.11)"); q.addColorStop(1, "rgba(" + c + ",0)"); g.fillStyle = q; g.fillRect(0, 0, 96, 96); soft[n] = s; } return soft; };
  const poly = (g, a) => { g.beginPath(); for (let i = 0; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); };
  const lean = (x, G, W, u) => Math.max(-1, Math.min(1, (x - G.gx) / (W * .4))) * 30 * u;   // shadows run away from the dusk in the gap

  SC["grenade"] = { cd: "bruno-mars-doo-wops-hooligans", song: /^grenade/i,
    back(g, W, H, u, k) {
      const G = geo(W, H, u, k), { Y, gx, gw, hs, ws, ls, hw } = G, r = k.rng(7), R = (x, y, w, h) => g.fillRect(x, y, w, h);
      k.sky(g, W, H, [[0, "#0f1434"], [.36, "#252450"], [.52, "#5c3a6c"], [.64, "#b25c78"], [.76, "#f0a070"], [1, "#f0a070"]]);
      k.glow(g, gx, H - 44 * u, 150 * u, "#ffb066", .75);
      for (let i = 0; i < W / u / 26; i++) { const x = r() * W, y = H - (72 + r() * 38) * u, w = (22 + r() * 40) * u; g.fillStyle = k.mix("#7a4a78", "#f3a184", 1 - Math.abs(x - gx) / W * 2, .3); g.beginPath(); g.ellipse(x, y, w, (.7 + r() * 1.3) * u, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(x + w * .3, y + 2 * u, w * .55, .8 * u, 0, 0, TAU); g.fill(); }
      // far city, two layers of air
      [["#b9647a", 58, 9], ["#7d4870", 47, 10]].forEach(([c, h, v], l) => { g.fillStyle = c; for (let x = -9 * u; x < W;) { const w = (6 + r() * 11) * u, t = H - (h + r() * v + 14 * x / W) * u, q = r(); R(x, t, w + .6, H - t); if (q < .3) poly(g, [x, t, x + w / 2, t - 5 * u, x + w, t]); else if (q < .4) { R(x + w / 2 - 1.5 * u, t - 7 * u, 3 * u, 8 * u); poly(g, [x + w / 2 - 2 * u, t - 7 * u, x + w / 2, t - 15 * u, x + w / 2 + 2 * u, t - 7 * u]); } else if (q < .6) R(x + w * .3, t - 3 * u, 1.4 * u, 3 * u); x += w; } g.fillStyle = "rgba(255,196,130,.5)"; for (let i = 0; l && i < W / u / 7; i++) R(r() * W, H - (30 + r() * 18) * u, u, 1.2 * u); });
      k.glow(g, gx, H - 40 * u, 60 * u, "#ffc07c", .3);
      // houses
      hs.forEach((b) => { const { x, w, y, top } = b, near = k.cl(1 - b.d / 130, 0, 1), left = x + w / 2 > gx, wall = k.mix(b.c < .5 ? "#3b2f5c" : "#30305c", "#7c4866", near * .55 + b.s * .12), roof = k.mix("#1e1b3c", "#4a2c4c", near * .5), base = Math.max(Y(x), Y(x + w)) + 3 * u;
        g.fillStyle = roof; const cx = x + w * (b.s < .5 ? .22 : .74); if (b.k != 3) { R(cx, top - 13 * u, 4 * u, 13 * u); R(cx - .6 * u, top - 13.6 * u, 5.2 * u, 1.4 * u); R(cx + .5 * u, top - 15.4 * u, 1.2 * u, 2 * u); R(cx + 2.4 * u, top - 15.4 * u, 1.2 * u, 2 * u); }
        if (b.k == 0) poly(g, [x - u, top, x + 4 * u, top - 8 * u, x + w - 4 * u, top - 8 * u, x + w + u, top]); else if (b.k == 1) R(x - .6 * u, top - 3 * u, w + 1.2 * u, 3.4 * u); else poly(g, [x - u, top, x + w / 2, top - (b.k == 3 ? 17 : 10) * u, x + w + u, top]);
        if (b.k == 0) { g.fillStyle = wall; for (const q of [.32, .68]) { const a = x + w * q; poly(g, [a - 3 * u, top - u, a - 3 * u, top - 5 * u, a, top - 7.6 * u, a + 3 * u, top - 5 * u, a + 3 * u, top - u]); g.fillStyle = "#1c1938"; R(a - 1.3 * u, top - 4.6 * u, 2.6 * u, 3.4 * u); g.fillStyle = wall; } }
        const q = g.createLinearGradient(0, top, 0, base); q.addColorStop(0, wall); q.addColorStop(.55, wall); q.addColorStop(1, k.mix("#6b4a72", "#b56d78", near)); g.fillStyle = q; R(x, top, w + .5, base - top);
        g.fillStyle = k.col("#f7b28c", .16); R(x, top, w, .8 * u); R(x, y - 15.5 * u, w, .7 * u);
        g.fillStyle = k.col("#ffb884", .16 + near * .5); R(left ? x : x + w - .9 * u, top, .9 * u, base - top); g.fillStyle = "rgba(14,11,34,.34)"; R(left ? x + w - 1.6 * u : x, top, 1.6 * u, base - top);
        for (let i = 0; i < b.n; i++) { const a = x + w * (i + .5) / b.n, yy = Y(a); g.fillStyle = "#211b3c"; if (i == b.dr) { R(a - 2.3 * u, yy - 9 * u, 4.6 * u, 12 * u); g.beginPath(); g.arc(a, yy - 9 * u, 2.3 * u, 0, TAU); g.fill(); g.fillStyle = k.col("#f7b28c", .3); R(a - 3 * u, yy + 1.6 * u, 6 * u, u); } else { R(a - 2.2 * u, yy - 9.5 * u, 4.4 * u, 6.5 * u); if (b.c > .55) { g.fillStyle = k.mix("#7a3850", "#b8586a", near); poly(g, [a - 3 * u, yy - 10.5 * u, a + 3 * u, yy - 10.5 * u, a + 4 * u, yy - 7.5 * u, a - 4 * u, yy - 7.5 * u]); } } }
      });
      ws.forEach((q) => { g.fillStyle = "#1d1a3a"; R(q.x, q.y, 4 * u, 6.6 * u); g.fillStyle = "rgba(247,178,140,.26)"; R(q.x - .6 * u, q.y + 6.6 * u, 5.2 * u, .8 * u); g.fillStyle = "rgba(240,160,130,.13)"; R(q.x, q.y, 4 * u, 2 * u); });
      g.fillStyle = "#17142f"; R(hw.x - 4 * u, hw.y - 3 * u, 8 * u, 10 * u); g.beginPath(); g.arc(hw.x, hw.y - 3 * u, 4 * u, 0, TAU); g.fill();
      // street
      const band = (a, b, c) => { g.fillStyle = c; g.beginPath(); for (let x = 0; x <= W + 8; x += 8) g.lineTo(x, Y(x) + a * u); for (let x = W + 8; x >= -8; x -= 8) g.lineTo(x, Y(x) + b * u); g.fill(); };
      let q = g.createLinearGradient(0, 0, W, 0); q.addColorStop(0, "#6a4a72"); q.addColorStop(GX, "#d68a80"); q.addColorStop(.62, "#6e4c76"); q.addColorStop(1, "#4a3a66"); band(0, 80, q);
      for (let i = 0; i < 9; i++) band(8 + i * i * .34, 80, "rgba(26,20,52,.13)");
      band(4, 4.9, "rgba(24,18,46,.55)"); band(3.3, 4, "rgba(255,206,164,.4)");
      for (let j = 0; j < 9; j++) { const d = 6.5 + j * 1.5 + j * j * .16; for (let x = (j % 2) * 3 * u; x < W; x += (5 + j * .5) * u) { g.fillStyle = r() < .5 ? k.col("#ffd0b0", .05 + r() * .13) : k.col("#1a1434", .1 + r() * .16); R(x + r() * u, Y(x) + d * u, (2.6 + j * .25) * u, (.6 + j * .05) * u); } }
      g.save(); g.translate(gx, Y(gx) + 9 * u); g.scale(1, .2); k.glow(g, 0, 0, gw * 1.5, "#ffbf86", .5); g.restore();
      ls.forEach((l) => { const d = lean(l.x, G, W, u); g.fillStyle = "rgba(24,16,48,.3)"; poly(g, [l.x - u, l.y, l.x + u, l.y, l.x + d * 1.3 + 1.6 * u, l.y + 15 * u, l.x + d * 1.3 - 1.6 * u, l.y + 15 * u]);
        g.fillStyle = "#17122c"; R(l.x - .7 * u, l.y - 25 * u, 1.4 * u, 25 * u); R(l.x - 1.7 * u, l.y - 3.5 * u, 3.4 * u, 3.8 * u); R(l.x - 1.2 * u, l.y - 17 * u, 2.4 * u, u); poly(g, [l.x - 1.6 * u, l.y - 25 * u, l.x - 2.6 * u, l.y - 30 * u, l.x + 2.6 * u, l.y - 30 * u, l.x + 1.6 * u, l.y - 25 * u]); poly(g, [l.x - 3.2 * u, l.y - 30 * u, l.x, l.y - 33 * u, l.x + 3.2 * u, l.y - 30 * u]); });
      // near garden wall, dark
      band(27, 90, "#120e26"); band(26, 28, "#2a1f42"); band(26, 26.6, "rgba(255,190,150,.3)");
      for (let x = 0; x < W; x += 4.6 * u) { const y = Y(x) + 26.5 * u, big = Math.round(x / u / 4.6) % 9 == 0; g.fillStyle = "#120e26"; R(x - (big ? .9 : .3) * u, y - (big ? 9 : 7) * u, (big ? 1.8 : .6) * u, 10 * u); if (big) { g.beginPath(); g.arc(x, y - 9.8 * u, 1.4 * u, 0, TAU); g.fill(); } else poly(g, [x - .8 * u, y - 6.6 * u, x, y - 8.6 * u, x + .8 * u, y - 6.6 * u]); }
      band(20.6, 21.3, "#120e26");
      for (let i = 0; i < W / u * 2.4; i++) { const x = r() * W, c = Math.sin(x / u / 34 + 1) + .6 * Math.sin(x / u / 11 + 2) - .55; if (c < 0) continue; const h = r(); g.fillStyle = h > .8 ? "#3a2847" : "#150f2a"; g.beginPath(); g.ellipse(x, Y(x) + (28 - h * c * 11) * u, 1.5 * u, .8 * u, r() * 3, 0, TAU); g.fill(); }
    },
    move(g, W, H, u, k, t, p) {
      const G = geo(W, H, u, k), { Y, gx, ws, ls, hs, st: stars, hw } = G, B = blob(), R = (x, y, w, h) => g.fillRect(x, y, w, h), A = (a) => { g.globalAlpha = k.cl(a, 0, 1); }, puff = (s, x, y, a, b, o) => { if (o > .004) { A(o); g.drawImage(B[s], x - a, y - b, a * 2, b * 2); } };
      let q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, k.col("#080a24", .75 * p)); q.addColorStop(.6, k.col("#0e0e30", .6 * p)); q.addColorStop(1, k.col("#0c0b26", .42 * p)); g.save(); g.fillStyle = q; R(0, 0, W, H);
      const walk = k.cl(p / .9, 0, 1), rest = k.ease((p - .9) / .02), pull = 1 - rest, x0 = 42 * u, xe = hw.x + 3 * u;
      // steps are counted from the ground covered, so a planted foot never slides; he heaves once per step and the piano follows at rope length
      const N = Math.round((xe - x0) / u / (1.6 + W / u / 330)), S = (xe - x0) / N, n = Math.min(N - 1, Math.floor(walk * N)), f = walk * N - n, heave = Math.sin(f * TAU), mx = x0 + (n + f - .1 * heave) * S, px = mx - 25 * u;
      g.fillStyle = "#e9e2ff"; for (const q of stars) { const a = (p * 1.5 - q.f) * .8 * (.75 + .25 * Math.sin(t * (1 + q.f) + q.f * 40)); if (a > 0) { A(a); R(q.x, q.y, .9 * u, .9 * u); } }
      hs.forEach((h, i) => { if (h.k == 3 || i % 3 == 2) return; const cx = h.x + h.w * (h.s < .5 ? .22 : .74) + 2 * u; for (let j = 0; j < 7; j++) { const f = (t * .06 + j / 7 + h.s) % 1; puff("smoke", cx - f * f * 26 * u, h.top - (15 + f * 13 + Math.sin(f * 7 + t * .5) * f) * u, (2.6 + f * 9) * u, (3 + f * 3.5) * u, .34 * Math.sin(Math.sqrt(f) * 3.1416)); } });
      // windows
      ws.forEach((w) => { const a = k.cl((p - w.on) * 60, 0, 1) * k.cl((w.off - p) * 60, 0, 1); if (!a) return; A(a * .92); g.fillStyle = w.c < .6 ? "#ffbe6e" : "#f59a5e"; R(w.x + .4 * u, w.y + .4 * u, 1.4 * u, 5.8 * u); R(w.x + 2.2 * u, w.y + .4 * u, 1.4 * u, 5.8 * u); });
      const hi = 1 - k.ease((p - .93) / .012), br = .93 + .07 * Math.sin(t * 1.3); puff("amber", hw.x, hw.y, 32 * u, 28 * u, hi * br * .62); puff("amber", hw.x + 2 * u, Y(hw.x) + 9 * u, 30 * u, 11 * u, hi * k.ease((p - .72) / .16) * .75); puff("amber", hw.x, Y(hw.x) - 6 * u, 15 * u, 17 * u, hi * k.ease((p - .72) / .16) * .45);
      if (hi > 0) { A(hi); g.fillStyle = "#ffe2a0"; g.beginPath(); g.arc(hw.x, hw.y - 2.8 * u, 3.1 * u, 3.1416, TAU); g.lineTo(hw.x + 3.1 * u, hw.y + 6 * u); g.lineTo(hw.x - 3.1 * u, hw.y + 6 * u); g.fill(); g.fillStyle = "#f2a254"; const s = Math.sin(t * .8) * .3 * u; poly(g, [hw.x - 3.1 * u, hw.y - 3 * u, hw.x - 1.2 * u, hw.y - 3 * u, hw.x - 1.9 * u + s, hw.y + 6 * u, hw.x - 3.1 * u, hw.y + 6 * u]); poly(g, [hw.x + 3.1 * u, hw.y - 3 * u, hw.x + 1.2 * u, hw.y - 3 * u, hw.x + 1.9 * u + s, hw.y + 6 * u, hw.x + 3.1 * u, hw.y + 6 * u]); g.fillStyle = "#3a2440"; R(hw.x - .4 * u, hw.y - 6 * u, .8 * u, 12 * u); }
      A(1); g.fillStyle = "#17122c"; R(hw.x - 5.5 * u, hw.y + 7 * u, 11 * u, 1.2 * u); for (let i = 0; i < 7; i++) R(hw.x + (-5 + i * 1.6) * u, hw.y + 3.6 * u, .5 * u, 3.6 * u); R(hw.x - 5.3 * u, hw.y + 3.2 * u, 10.6 * u, .7 * u);
      // lamps wake as he passes
      ls.forEach((l, i) => { const a = k.ease((mx - l.x + u) / (4 * u)) * (.95 + .05 * Math.sin(t * 2.1 + i * 2)); if (a <= 0) return; const y = l.y - 27.5 * u; puff("amber", l.x, y, 31 * u, 29 * u, a * .6); puff("amber", l.x, l.y + 6 * u, 34 * u, 8 * u, a * .62); A(a); g.fillStyle = "#fff0c4"; poly(g, [l.x - 1.2 * u, l.y - 25.4 * u, l.x - 2 * u, l.y - 29.6 * u, l.x + 2 * u, l.y - 29.6 * u, l.x + 1.2 * u, l.y - 25.4 * u]); });
      // leaves blown downhill, against him
      for (let i = 0; i < W / u / 60; i++) { const f = (i * .618 + t * (.012 + (i % 3) * .004) * 390 * u / W) % 1, x = W * (1.04 - f * 1.08), hop = Math.abs(Math.sin(t * 1.4 + i * 2)); A(.75); g.fillStyle = i % 2 ? "#d9825c" : "#a4566a"; g.beginPath(); g.ellipse(x, Y(x) + (10 + (i * 5) % 13 - hop * 5) * u, 1.3 * u, .6 * u, t * 2 + i, 0, TAU); g.fill(); }
      // piano, rope, man
      const D = 9.5 * u, py = Y(px) + D, my = Y(mx) + D, an = Math.atan2(my - py, mx - px), sh = lean(px, G, W, u), dark = "#0f0b20", side = k.cl((gx - mx) / (24 * u), -1, 1), night = k.ease((p - .15) / .6);
      A(.5 - p * .12); g.fillStyle = "#150e2c"; poly(g, [px - 8.5 * u, py, px + 8.5 * u, py, px + 9.5 * u + sh, py + 12 * u, px - 7.5 * u + sh, py + 12 * u]); poly(g, [mx - 2 * u, my, mx + 2 * u, my, mx + 2.5 * u + sh, my + 12 * u, mx - 1.5 * u + sh, my + 12 * u]); A(.6); g.beginPath(); g.ellipse(px, py + .3 * u, 10 * u, 1.5 * u, an, 0, TAU); g.fill();
      puff("amber", mx - 5 * u, my - 7 * u, 27 * u, 15 * u, night * .4);   // lit air behind them, so the dark shapes read at night
      A(1); g.save(); g.translate(px, py); g.rotate(an + heave * .01 * pull);
      g.fillStyle = dark; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * 6.6 * u, -.9 * u, 1.1 * u, 0, TAU); g.fill(); } g.fillStyle = k.mix("#2b1830", "#4a2838", night); R(-8 * u, -14 * u, 16 * u, 12.4 * u); g.fillStyle = k.mix("#3d2138", "#6b3a40", night); R(-6.8 * u, -12.6 * u, 6.2 * u, 4.2 * u); R(.6 * u, -12.6 * u, 6.2 * u, 4.2 * u); R(-6.6 * u, -4.9 * u, 13.2 * u, 2.4 * u); g.fillStyle = dark; R(-8.8 * u, -15 * u, 17.6 * u, 1.4 * u); R(-9 * u, -6.3 * u, 18 * u, 1.3 * u); R(-8.6 * u, -5.4 * u, 1.3 * u, 4 * u); R(7.3 * u, -5.4 * u, 1.3 * u, 4 * u);
      g.fillStyle = "#f3dfc6"; R(-7.4 * u, -7.7 * u, 14.8 * u, 1.5 * u); g.fillStyle = dark; for (let i = 0; i < 14; i++) if (i % 7 != 2 && i % 7 != 6) R((-6.7 + i * 1.04) * u, -7.7 * u, .5 * u, .9 * u);
      g.fillStyle = "#ffd09a"; A(.8 + night * .2); R(-8.8 * u, -15.1 * u, 17.6 * u, (.5 + night * .25) * u); R(-9 * u, -6.4 * u, 18 * u, .35 * u); for (const s of [-1, 1]) { A(Math.max(0, s * side) * .9); R(s < 0 ? -8.1 * u : 7.4 * u, -13.6 * u, .7 * u, 7.2 * u); R(s < 0 ? -8.7 * u : 8 * u, -5 * u, .6 * u, 3.6 * u); } A(1); g.restore();
      const L = .5 * pull, hipX = mx - 1.5 * u * pull, hipY = my - (6 + .25 * Math.cos(f * TAU) * pull) * u, sx = hipX + Math.sin(L) * 6 * u, sy = hipY - Math.cos(L) * 6 * u, fl = Math.sin(t * 3) * .5 * u;
      g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = "#f0c598"; g.lineWidth = .8 * u; const ex = px + 8 * u, ey = py - 9 * u + (my - py) * .3; g.beginPath(); g.moveTo(ex, ey); g.quadraticCurveTo((ex + sx) / 2, (ey + sy) / 2 + (.2 + rest * 10) * u, sx + rest * u, sy + (.6 + rest * 4) * u); g.stroke();
      const feet = [0, 1].map((s) => { const plant = n % 2 == s, at = plant ? n + .5 : n - .5 + 2 * k.ease(f), up = plant ? 0 : Math.sin(f * 3.1416) * 1.1 * u, fx = (x0 + at * S - 2.2 * u) * pull + (mx + (s ? .9 : -.9) * u) * rest; return [fx, Y(fx) + D - .6 * u - up, up]; });
      const man = (c) => {
        g.strokeStyle = g.fillStyle = c; g.lineWidth = 1.7 * u; for (const [fx, fy, up] of feet) { g.beginPath(); g.moveTo(hipX, hipY); g.lineTo((hipX + fx) / 2 + (.9 * pull) * u + up * .6, (hipY + fy) / 2); g.lineTo(fx, fy); g.lineTo(fx + 1.1 * u, fy); g.stroke(); }
        poly(g, [sx - 1.7 * u, sy + .1 * u, sx + 1.6 * u, sy + .3 * u, hipX + 1.7 * u, hipY + u, hipX - 2.4 * u - fl * pull, hipY + 1.8 * u]);
        g.lineWidth = 1.4 * u; g.beginPath(); g.moveTo(sx + .3 * u, sy + u); g.lineTo(sx + (2.4 * pull + .9) * u, sy + (2.8 + rest) * u); g.lineTo(sx + (1 + pull) * u, sy + (.9 + rest * 4.4) * u); g.stroke();
        g.beginPath(); g.arc(sx + (1.3 * pull + .1) * u, sy - 2 * u, 1.75 * u, 0, TAU); g.fill(); };
      g.save(); g.translate(side * .65 * u, -.5 * u); man(k.mix("#e8a27c", "#ffd296", night)); g.restore(); man(dark);   // the same shape twice: the lit one peeks out as a rim
      g.restore();
    } };
}
{ const mk = (w, h, r, f) => { const c = document.createElement("canvas"); c.width = Math.ceil(w * r); c.height = Math.ceil(h * r); const g = c.getContext("2d"); g.scale(r, r); f(g); return c; };
const T = Math.PI * 2, arch = (g, x, y, w, h, f) => { g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y - h + w / 2); g.arc(x, y - h + w / 2, w / 2, Math.PI, 0); g.lineTo(x + w / 2, y); g.fillStyle = f; g.fill(); };
const lin = (g, y0, y1, s) => { const q = g.createLinearGradient(0, y0, 0, y1); s.forEach((c, i) => q.addColorStop(i / (s.length - 1), c)); return q; };
const oval = (g, x, y, a, b, f) => { g.fillStyle = f; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, T); g.fill(); };
// desert plants, root at 0,0, about 24 tall, warm rim on the side of the hotel (right)
const plant = (g, kind) => { g.lineCap = "round"; g.lineJoin = "round"; const line = (c, w, d, o) => { g.strokeStyle = c; g.lineWidth = w; g.save(); g.translate(o || 0, 0); g.stroke(new Path2D(d)); g.restore(); }, r = skit(1).rng(kind * 77 + 5);
  oval(g, -4, .3, kind ? 9 : 7, 1.2, "rgba(4,6,16,.5)");
  if (kind === 0) { const a = "M0 0V-22", b = "M0 -9H-5.5V-16", c = "M0 -12H5V-19"; [["#c98a56", .55], ["#16243a", 0], ["#24384a", .3]].forEach((q, i) => { line(q[0], i > 1 ? .9 : 4, a, q[1]); line(q[0], i > 1 ? .6 : 2.8, b, q[1]); line(q[0], i > 1 ? .6 : 2.8, c, q[1]); }); }
  else if (kind === 1) for (let i = 0; i < 44; i++) { const a = -Math.PI * (.08 + .84 * r()), l = 4 + r() * 4.5; line(i < 30 ? "#17233a" : a > -1.4 ? "#a97a58" : "#2c3f54", i < 30 ? .9 : .35, "M" + (r() * 4 - 2) + " 0Q" + Math.cos(a) * l * .5 + " " + Math.sin(a) * l * .8 + " " + Math.cos(a) * l * 1.3 + " " + Math.sin(a) * l); }
  else for (let i = 0; i < 13; i++) { const n = (i * 5) % 13, a = -Math.PI * (.06 + .88 * n / 12), l = 9 + (n % 3), x = Math.cos(a) * l, y = Math.sin(a) * l * .95; g.fillStyle = i % 2 ? "#1b2b40" : "#14203a"; g.beginPath(); g.moveTo(-1, 0); g.quadraticCurveTo(x * .5 - 1.2, y * .5, x, y); g.quadraticCurveTo(x * .5 + 1.4, y * .5 + .8, 1, 0); g.fill(); if (n < 8) line("#b98459", .3, "M1 0Q" + (x * .5 + 1.2) + " " + (y * .5 + .6) + " " + x + " " + y); } };
const lamp = (g, x, y, r) => skit(1).glow(g, x, y, r, "#ffc873", .9);
const house = (g, n) => { const L = -12 * n - 5, wall = lin(g, -46, 0, ["#5f5f86", "#8d809a", "#c39c88", "#f0bd84"]), warm = lin(g, -15, 0, ["#8a4022", "#ee9a44", "#ffdf9c"]);
  const roof = (x, y, w) => { g.fillStyle = "#3b2437"; g.beginPath(); g.moveTo(x - 1.5, y); g.lineTo(x + 1, y - 3.6); g.lineTo(x + w - 1, y - 3.6); g.lineTo(x + w + 1.5, y); g.fill(); g.fillStyle = "#7a4648"; for (let i = 0; i < w; i += 1.7) g.fillRect(x + i, y - 3.4, .7, 3.2); g.fillStyle = "rgba(40,20,45,.45)"; g.fillRect(x, y, w, 1.3); };
  g.fillStyle = wall; g.fillRect(L + 12, -34, 12 * n - 16, 16); roof(L + 12, -33, 12 * n - 16);
  for (let i = 1; i < n; i++) { const x = -12 * i - 2.5; arch(g, x, -23.4, 4.6, 7, "#4f4364"); arch(g, x, -24, 3.2, 5.6, i % 4 === 2 ? "#3a3252" : "#ffc56e"); g.fillStyle = "#4b3148"; g.fillRect(x - .2, -29, .4, 5); }
  g.fillStyle = wall; g.fillRect(L, -20, -L, 20); roof(L, -19, -L);
  for (let i = 0; i < n; i++) { const x = -12 * i - 7.5; arch(g, x, 0, 9.4, 15.2, "#ffdfae"); arch(g, x, 0, 8.4, 14.6, "#6a3630"); arch(g, x + .5, 0, 7.4, 13.8, warm); if (i % 2) { arch(g, x + .6, -.4, 3.6, 8, "#7d3a22"); } else { g.fillStyle = "#b5602c"; g.fillRect(x - 1.2, -8.6, 3.4, 3.6); g.fillStyle = "#fff0c0"; g.fillRect(x - .8, -8.2, 2.6, 2.8); } lamp(g, x + .3, -11, 4); }
  let q = g.createRadialGradient(17, -3, 2, 17, -6, 26); q.addColorStop(0, "#ffe7ad"); q.addColorStop(.45, "#f2a552"); q.addColorStop(1, "#8c4631"); g.fillStyle = q; g.fillRect(0, -25, 34, 25); roof(0, -25, 34);   // courtyard wall, lit from below
  const bell = () => { g.beginPath(); g.moveTo(34, 0); g.lineTo(34, -29); g.quadraticCurveTo(40, -29.5, 40.3, -36); g.quadraticCurveTo(43.4, -36.5, 43.6, -41); g.quadraticCurveTo(44, -48.5, 50, -49); g.quadraticCurveTo(56, -48.5, 56.4, -41); g.quadraticCurveTo(56.6, -36.5, 59.7, -36); g.quadraticCurveTo(60, -29.5, 66, -29); g.lineTo(66, 0); };
  g.save(); g.translate(-2.6, 0); bell(); g.fillStyle = "#6e4a58"; g.fill(); g.restore(); bell(); g.fillStyle = wall; g.fill(); g.strokeStyle = "#cdb7b6"; g.lineWidth = .9; g.stroke();
  g.fillStyle = "rgba(70,45,80,.35)"; g.fillRect(34, -23, 32, .8); g.fillStyle = "#332a44"; g.fillRect(49.7, -53, .6, 4);
  arch(g, 50, -34, 7.4, 11, "#c9aeac"); arch(g, 50, -34, 6, 10, "#2a2444");[43, 57].forEach((x) => { arch(g, x, -25, 5, 7, "#c9aeac"); arch(g, x, -25, 3.8, 6.2, "#ffb85e"); });
  arch(g, 50, 0, 14, 19, "#ffdfae"); arch(g, 50, 0, 12, 17.8, "#5d2d2c"); arch(g, 50.4, 0, 10.4, 16.8, warm);[40, 60].forEach((x) => { lamp(g, x, -12, 8); g.fillStyle = "#fff0c4"; g.fillRect(x - .6, -13, 1.2, 2); });
  g.fillStyle = wall; g.fillRect(66, -12, 17, 12); g.fillStyle = "#cdb7b6"; g.fillRect(66, -12.6, 17.6, 1);[71, 78].forEach((x) => { arch(g, x, -2, 4, 7, "#f0a04c"); lamp(g, x, -4, 4); });
  g.fillStyle = "rgba(20,12,34,.5)"; g.fillRect(L - 3, -.3, 90 - L, 1); for (let i = -n; i < 7; i++) { const x = i < 0 ? i * 12 + 4.5 : 50; g.fillStyle = "rgba(255,196,110," + (i < 0 ? .4 : .08) + ")"; g.beginPath(); g.moveTo(x - 3.5, .3); g.lineTo(x + 3.5, .3); g.lineTo(x + 5, 4); g.lineTo(x - 7, 4); g.fill(); } };
const garden = (g, n) => { g.fillStyle = "#c98f66"; g.fillRect(0, -5, 13, 5); g.fillRect(21, -5, 13, 5); g.fillStyle = "#ffd9a0"; g.fillRect(-.3, -5.7, 13.8, .9); g.fillRect(20.5, -5.7, 13.6, .9);
  [[-12 * n - 12, .8, 0], [88, .66, 0], [94, .6, 2], [-12 * n - 4, .55, 2], [38, .42, 2], [63, .45, 2], [75, .5, 1], [30, .4, 2], [2, .5, 1], [-12 * n - 20, .7, 1]].forEach((a) => { g.save(); g.translate(a[0], 2); g.scale(a[1], a[1]); plant(g, a[2]); g.restore(); }); };
const car = (g) => { const P = (c, d) => { g.fillStyle = c; g.fill(new Path2D(d)); };
  P("#120c1c", "M17 -10L18 -13.5Q20 -14.6 21 -13L22 -9H30V-6H15Z"); P("#0d0a18", "M21.4 -9L21.8 -13Q23.4 -14.6 25.2 -13L27.5 -11.6L30 -12L30 -11.2L26.6 -10.4L26 -8Z"); g.save(); g.translate(24.3, -15.7); g.rotate(.16); oval(g, 0, 0, 1.45, 1.8, "#0d0a18"); g.restore(); P("#0d0a18", "M24.4 -17.6Q21.6 -17.7 20.2 -15.6Q22 -15.9 23.4 -14.6Z");
  g.strokeStyle = "#e5b98a"; g.lineWidth = .4; g.stroke(new Path2D("M25.8 -16.2Q26.1 -15 25.3 -14.2")); P("rgba(190,210,235,.22)", "M31.6 -10.4L28.6 -16.2L29.2 -16.4L33 -10.4Z"); g.strokeStyle = "#e9c69a"; g.lineWidth = .55; g.stroke(new Path2D("M32.6 -10.2L29 -16.4"));
  P(lin(g, -12, -2, ["#a8434a", "#7c2838", "#3a1428"]), "M.6 -4.2L.2 -8.6L-1.6 -12L6 -10.9L14 -11Q17 -12.2 18.4 -10L30 -10L32 -10.6Q42 -10.8 46.4 -9.2Q48.8 -8 48.6 -4.4L46 -2.6H3Z"); P("#241126", "M7 -11L10 -13.2Q15 -13.4 17.6 -10.6Z");
  g.strokeStyle = "#f3b98a"; g.lineWidth = .5; g.stroke(new Path2D("M32 -10.6Q42 -10.8 46.4 -9.2Q48 -8.4 48.5 -6")); g.strokeStyle = "#d8c3bd"; g.lineWidth = .45; g.stroke(new Path2D("M2 -7.4L30 -6.9L45 -6.6")); P("#c9b6b8", "M44.5 -4.6H49.4V-3H44.5ZM-.8 -4.6H4V-3H-.8Z"); g.strokeStyle = "rgba(20,8,20,.6)"; g.lineWidth = .3; g.stroke(new Path2D("M19 -9.8V-3.4M30.4 -9.8L31 -3.4")); oval(g, 10, -3.6, 4.9, 4.6, "#0d0a16"); oval(g, 39, -3.6, 4.9, 4.6, "#0d0a16"); P("#ff5a44", "M-.9 -10.4L.8 -10L.7 -7.8L0 -7.8Z"); oval(g, 47.4, -7.4, 1, 1.3, "#fff2cf"); };
const C = {}, get = (W, H, u, k) => { const id = W + "_" + H; if (C[id]) return C[id]; const o = C[id] = {}, n = o.n = W / u > 600 ? 11 : 5, D = 74 * u, G = o.G = 37 * u, Yh = o.Yh = H - 61 * u, cx = .6 * W, r = 2.4 * u; o.x = W * (n > 5 ? .785 : .745);   // o.x: the door, where the road ends
  o.pr = (X, Z) => { const s = D / (D + Z); return [cx + X * s, Yh + G * s, s]; };
  const pts = [[-.5, 24], [-.2, 24], [.1, 24], [.4, 24], [.62, 25.5], [.8, 31], [.865, 39], [.848, 44.5], [o.x / W * .62 + .848 * .38, 48.5], [o.x / W * .94 + .848 * .06, 52], [o.x / W, 56], [o.x / W, 58.8], [o.x / W, 59.4]].map((a) => { const s = (61 - a[1]) / 37; return [(a[0] * W - cx) / s, D * (1 / s - 1)]; }), fine = []; let l = 0;
  for (let i = 1; i < pts.length - 2; i++) for (let j = 0; j < 30; j++) { const f = j / 30, q = [0, 1].map((d) => { const a = pts[i - 1][d], b = pts[i][d], c = pts[i + 1][d], e = pts[i + 2][d]; return .5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - e) * f * f + (3 * b - a - 3 * c + e) * f * f * f); }); if (fine.length) { const z = fine[fine.length - 1]; l += Math.hypot(q[0] - z[0], q[1] - z[1]); } fine.push([q[0], q[1], l]); }
  o.L = l; o.at = (s, d) => { let a = 0, b = fine.length - 1; while (b - a > 1) { const m = (a + b) >> 1; fine[m][2] > s ? b = m : a = m; } const p = fine[a], q = fine[b], e = q[2] - p[2] || 1, f = k.cl((s - p[2]) / e, 0, 1); return o.pr(p[0] + (q[0] - p[0]) * f + (q[1] - p[1]) / e * d, p[1] + (q[1] - p[1]) * f - (q[0] - p[0]) / e * d); };
  o.V = 0; while (o.V < l && o.at(o.V, 0)[2] > .2) o.V += 4 * u;   // the part of the road where stripes and plants are drawn
  o.pool = mk(12 * n + 128, 26, r / 2, (g) => { g.translate(12 * n + 28, 0); const fan = (x, w, h, a) => { for (let j = 0; j < 4; j++) { const e = 1 + j * .35; g.fillStyle = lin(g, 0, h, ["rgba(255,186,96," + a + ")", "rgba(255,160,80," + a * .35 + ")", "rgba(255,140,70,0)"]); g.beginPath(); g.moveTo(x - w * .5, 0); g.lineTo(x + w * .5, 0); g.lineTo(x + w * e, h); g.lineTo(x - w * e, h); g.fill(); } }; for (let i = 0; i < n; i++) fan(-12 * i - 7.5, 7, 15, .15); fan(17, 30, 21, .15); fan(50, 10, 25, .22); fan(71, 4, 9, .12); fan(78, 4, 9, .12); });
  o.w = 12 * n + 128; o.ox = 12 * n + 28; const paint = (res) => [house, garden].map((f) => mk(o.w, 66, res, (g) => { g.translate(o.ox, 58); f(g, n); })); o.big = paint(r); o.small = paint(r / 3);
  o.car = mk(56, 22, r, (g) => { g.translate(3, 20); car(g); }); o.pl = [0, 1, 2].map((i) => mk(40, 32, r * 1.3, (g) => { g.translate(20, 29); plant(g, i); }));
  o.glow = mk(128, 128, 1, (g) => k.glow(g, 64, 64, 64, "#ffb45c", 1, false)); o.beam = mk(120, 30, 2, (g) => { const q = g.createRadialGradient(0, 10, 1, 0, 10, 118); q.addColorStop(0, "rgba(255,226,160,.7)"); q.addColorStop(.3, "rgba(255,214,140,.26)"); q.addColorStop(1, "rgba(255,200,120,0)"); g.fillStyle = q; for (let i = 0; i < 5; i++) { g.globalAlpha = .4; g.beginPath(); g.moveTo(0, 9); g.lineTo(120, 7 + i * 1.6); g.lineTo(120, 30 - i * 2); g.lineTo(0, 12); g.fill(); } });
  o.weed = mk(20, 20, r, (g) => { const q = k.rng(9); g.translate(10, 10); for (let i = 0; i < 26; i++) { g.strokeStyle = i % 3 ? "#5b4a52" : "#c08c60"; g.lineWidth = .4; g.beginPath(); g.ellipse(q() * 2 - 1, q() * 2 - 1, 3 + q() * 5, 2 + q() * 5, q() * 3, q() * 6, q() * 6 + 3); g.stroke(); } });
  const q = k.rng(41); o.it = Array.from({ length: Math.floor(o.V / (30 * u)) }, (_, i) => { const near = i % 3 === 0; return { s: (i + q() * .7) * 30 * u, d: near ? (19 + q() * 7) * u : -(15 + q() * 9) * u, k: near ? 1 + (q() > .6) : q() > .7 ? 0 : 1 + (q() > .6), z: near ? .7 + q() * .5 : .55 + q() * .45 }; });
  o.fd = Array.from({ length: Math.ceil(W / u / 48) }, (_, i) => ({ x: (i + q() * .6) * 48 * u, z: (70 + q() * 130) * u, k: q() > .45 ? 0 : 1, h: .8 + q() * .6 })); return o; };
SC["hotel"] = { cd: "eagles-hotel-california", song: /^hotel california/i, back(g, W, H, u, k) { const o = get(W, H, u, k), Y = o.Yh, r = k.rng(1976);
    k.sky(g, W, H, [[0, "#060a1a"], [.38, "#0d1631"], [.58, "#25305a"], [Y / H, "#54517c"], [1, "#54517c"]]);
    for (let i = 0; i < W / u * .9; i++) { const x = r() * W, y = Y * (.28 + .7 * r()), a = (.25 + r() * .7) * (1.05 - y / Y); g.fillStyle = k.col(r() > .8 ? "#ffe0b8" : "#dfe6ff", a); const s = (r() > .93 ? 1.3 : .7) * u; g.fillRect(x, y, s, s); }
    for (let i = 0; i < W / u * 2.6; i++) { const f = r(), x = W * (f * .62 - .04), y = Y * (1 - f * .62) + (r() + r() + r() - 1.5) * 17 * u; if (y < Y - 9 * u) { g.fillStyle = k.col("#cdd3ff", .1 + r() * .3); g.fillRect(x, y, .6 * u, .6 * u); } } for (let i = 0; i < 7; i++) k.glow(g, W * (.02 + i * .085), Y * (.94 - i * .085), 34 * u, "#7f86cc", .11);
    [["#454673", 13, 90, 3], ["#33365f", 8, 62, 8]].forEach((m) => { g.fillStyle = m[0]; g.beginPath(); g.moveTo(0, Y + 2); let x = -20 * u, q = k.rng(m[3]); while (x < W + 40 * u) { const h = q() * m[1] * u, w = (.4 + q()) * m[2] * u; g.lineTo(x, Y - 1.5 * u); g.lineTo(x + w * .16, Y - h * .55); g.lineTo(x + w * .22, Y - h); g.lineTo(x + w * .7, Y - h * .96); g.lineTo(x + w * .78, Y - h * .5); g.lineTo(x + w, Y - 1.5 * u); x += w * (1 + q() * .5); } g.lineTo(W, Y + 2); g.fill(); });
    let q = g.createLinearGradient(0, Y, 0, H); q.addColorStop(0, "#4b4769"); q.addColorStop(.25, "#3a3757"); q.addColorStop(.7, "#231f3b"); q.addColorStop(1, "#12101f"); g.fillStyle = q; g.fillRect(0, Y, W, H - Y);
    for (let i = 0; i < W / u * .5; i++) { const f = Math.pow(r(), 2), y = Y + (1 + f * 26) * u, w = (6 + r() * 26) * (.4 + f * 2) * u; g.fillStyle = k.col(r() > .5 ? "#6d6484" : "#1d1a34", .16); g.fillRect(r() * W - w / 2, y, w, (.4 + f) * u); }
    const side = (a, b, c) => { g.beginPath(); for (let s = 0; s <= o.L; s += 5 * u) { const v = o.at(s, a); g.lineTo(v[0], v[1]); } for (let s = o.L; s >= 0; s -= 5 * u) { const v = o.at(s, b); g.lineTo(v[0], v[1]); } g.closePath(); g.fillStyle = c; g.fill(); }; side(-14 * u, 15 * u, "rgba(108,92,116,.35)"); side(-11 * u, 11 * u, "#15142a"); side(-10 * u, -9.4 * u, "rgba(214,196,200,.4)"); side(9.6 * u, 10.2 * u, "rgba(214,196,200,.4)"); },
  move(g, W, H, u, k, t, p) { const o = get(W, H, u, k), e = k.cl(p, 0, 1), s = 1 / (1 + 3.2 * (1 - e)), S = s * u, yb = o.Yh + 10 * S, hx = o.x - 50 * S, X = hx + (39 - 6 * o.n) * S, V = 36.75 * u,   // even speed: distance shrinks steadily, size and ground line follow it; one stripe a beat
       add = (x, y, a, b, al) => { g.globalAlpha = k.cl(al, 0, 1); g.drawImage(o.glow, x - a, y - b, a * 2, b * 2); };
    for (let i = 0; i < 16; i++) { const x = ((i * .618 + .07) % 1) * W, y = o.Yh * (.5 + .36 * ((i * .37) % 1)); g.globalAlpha = .3 + .3 * Math.sin(t * (.7 + i % 5 * .23) + i * 2); g.fillStyle = "#eef0ff"; g.fillRect(x, y, 1.2 * u, 1.2 * u); }
    const br = 1 + .06 * Math.sin(t * 1.3) + .03 * Math.sin(t * 3.7); g.globalCompositeOperation = "lighter"; add(X, yb - 12 * S, (50 + 120 * s) * u, (26 + 46 * s) * u, .5 * br); add(X, yb + 3 * u, (60 + 130 * s) * u, (5 + 13 * s) * u, .5 * br); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
    // the hotel: far away the hot air bends it and mirrors it on the sand
    const im = s < .4 ? o.small : o.big, sh = k.cl(1 - e * 1.5, 0, 1), body = (c) => { if (!sh) return g.drawImage(c, hx - o.ox * S, yb - 58 * S, o.w * S, 66 * S); for (let i = 0; i < 11; i++) { const y = i * 6; g.drawImage(c, 0, y * c.height / 66, c.width, c.height / 11, hx - o.ox * S + Math.sin(t * 2.6 + i * 1.1) * .7 * u * sh, yb + (y - 58) * S, o.w * S, 6.3 * S); } };
    if (sh) { g.save(); g.translate(0, yb * 2); g.scale(1, -1); g.globalAlpha = .28 * sh; g.beginPath(); g.rect(0, yb - 30 * S, W, 30 * S); g.clip(); g.drawImage(im[0], hx - o.ox * S + Math.sin(t * 3.1) * u, yb - 58 * S, o.w * S, 66 * S); g.restore(); }
    g.globalCompositeOperation = "lighter"; g.globalAlpha = k.cl(.92 * br, 0, 1); for (let i = 0; i < 13; i++) g.drawImage(o.pool, 0, i * o.pool.height / 13, o.pool.width, o.pool.height / 13, hx - o.ox * S + Math.sin(t * 2.2 - i * .95) * (.25 + i * .07) * u, yb + i * 2 * S, o.w * S, 2 * S);   // window light on the sand, trembling in the heat
    g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; body(im[0]); const B = k.beat(t, 73.5);
    if (s > .3) { g.save(); g.translate(hx, yb); g.scale(S, S); const al = k.cl((s - .3) * 4, 0, 1); g.fillStyle = g.strokeStyle = "#5b2422"; g.lineCap = "round";   // three slow couples, only their shadows on the courtyard wall
      for (let i = 0; i < 3; i++) { const a = (t * 73.5 / 60 / 16 + i / 3) * T, m = Math.cos(a), z = .86 + .07 * Math.sin(a * .5 + i), x = 1.75 * m; g.save(); g.globalAlpha = al * .62; g.translate(6.8 + i * 10.2 + Math.sin(a * .5 + i * 2) * 1.1, -5); g.rotate(.05 * Math.sin((B.n % 2 + B.f) * Math.PI)); g.scale(z, z);
        g.beginPath(); g.arc(-x * .8, -14.6, 1.25, 0, T); g.moveTo(-x - 1.5, 0); g.lineTo(-x - 1.7, -11.6); g.quadraticCurveTo(-x, -13.6, -x + 1.7, -11.6); g.lineTo(-x + 1.5, 0); g.fill();
        g.beginPath(); g.arc(x * .75, -13, 1.15, 0, T); g.moveTo(x - 3, 0); g.quadraticCurveTo(x - 1, -5, x - 1.1, -7.4); g.lineTo(x - 1.4, -10.6); g.quadraticCurveTo(x, -12.2, x + 1.4, -10.6); g.lineTo(x + 1.1, -7.4); g.quadraticCurveTo(x + 1, -5, x + 3, 0); g.fill();
        g.lineWidth = .8; g.beginPath(); g.moveTo(-x, -11); g.quadraticCurveTo(1.2 * m, -10.2, 3.7 * m, -12.4); g.stroke(); g.restore(); }
      g.globalAlpha = al; g.save(); g.translate(50, -43); g.rotate(.22 * Math.sin(t * 73.5 / 60 * Math.PI / 2)); g.fillStyle = "#d9a066"; g.beginPath(); g.moveTo(-.6, 1); g.quadraticCurveTo(-1.6, 3, -2.2, 6); g.lineTo(2.2, 6); g.quadraticCurveTo(1.6, 3, .6, 1); g.fill(); g.restore();
      g.fillStyle = "#3a1720"; g.beginPath(); g.arc(50.6, -8.6, 1.15, 0, T); g.moveTo(49.2, -7); g.lineTo(52, -7); g.lineTo(53.2, 0); g.lineTo(48.6, 0); g.fill(); g.restore(); }
    g.globalAlpha = 1; body(im[1]);
    g.globalCompositeOperation = "lighter"; add(hx + 47.6 * S, yb - 6 * S, 5 * S, 5 * S, k.cl(s * 2 - .7, 0, .8) * (.85 + .15 * Math.sin(t * 9))); add(X, yb - 9 * S, 34 * u, 15 * u, (1 - e) * .75 * br); add(hx + 17 * S, yb - 9 * S, 34 * S, 20 * S, .32 * br); g.globalCompositeOperation = "source-over";
    g.fillStyle = "#e8c27a"; const gap = 30 * u, cx = W * (o.n > 5 ? .24 : .2), cy = o.Yh + o.G;
    for (let q = gap - (t * V) % gap - gap; q < o.V; q += gap) { const a = o.at(q, -.6 * u), b = o.at(q + 11 * u, -.6 * u), c = o.at(q + 11 * u, .8 * u), d = o.at(q, .8 * u); if (q < 0) continue; g.globalAlpha = k.cl((a[2] - .21) * 5, 0, .7); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(c[0], c[1]); g.lineTo(d[0], d[1]); g.fill(); }
    const pl = (i, x, y, z, a) => { g.globalAlpha = k.cl(a, 0, 1); g.drawImage(o.pl[i], x - 20 * z, y - 29 * z, 40 * z, 32 * z); }, span = W + 90 * u;
    o.fd.forEach((f) => { const c = o.pr(0, f.z)[2], y = o.Yh + o.G * c, x = (((f.x - t * V * c) % span) + span) % span - 30 * u; const far = o.x - (12 * o.n + 62) * u - x; if (far > 0) pl(f.k, x, y, f.h * c * u, far / (45 * u)); });
    const near = []; o.it.forEach((f) => { const q = (((f.s - t * V) % o.V) + o.V) % o.V, v = o.at(q, f.d); if (v[2] < .27 || v[0] < -30 * u) return; const a = [f.k, v[0], v[1], f.z * v[2] * u, (v[2] - .27) * 7]; f.d > 0 ? near.push(a) : pl(...a); });
    g.globalAlpha = 1; const bob = Math.sin(t * 5.1) * .22 + Math.sin(t * 2.3) * .2; g.save(); g.translate(cx, cy + 3 * u); g.scale(u, u); oval(g, 21, 1, 29, 2.2, "rgba(3,4,12,.6)"); g.globalCompositeOperation = "lighter"; g.drawImage(o.beam, 47, -17 + bob, 120, 30); g.globalCompositeOperation = "source-over";
    for (let i = 0; i < 6; i++) { const f = (t * .45 + i / 6) % 1; oval(g, -4 - f * 38, -1.5 - f * 4, 3 + f * 8, 1.2 + f * 3, k.col("#8d7f98", .16 * (1 - f) * Math.min(1, f * 6))); }
    g.drawImage(o.car, -3, -20 + bob, 56, 22);[10, 39].forEach((x) => { oval(g, x, -3.5, 3.9, 3.9, "#090812"); oval(g, x, -3.5, 2.3, 2.3, "#cdbcc0"); oval(g, x, -3.5, 1.5, 1.5, "#4c3f55"); g.strokeStyle = "#e9d6c8"; g.lineWidth = .4; const a = t * V / u / 3.9; g.beginPath(); for (let j = 0; j < 3; j++) { const b = a + j * T / 6, c = Math.cos(b) * 2.1, d = Math.sin(b) * 2.1; g.moveTo(x - c, -3.5 - d); g.lineTo(x + c, -3.5 + d); } g.stroke(); });
    g.globalCompositeOperation = "lighter"; add(47.6, -7.4 + bob, 9, 9, .7); g.restore(); g.globalAlpha = 1; near.forEach((a) => pl(...a));
    const wx = W + 20 * u - (t * 60 * u + W * .4) % (W + 520 * u), hop = Math.abs(Math.sin(t * 2.4)) * 5 * u, wy = H - 15 * u; g.globalAlpha = 1; oval(g, wx - 2 * u, wy + 5 * u, 6 * u, 1.1 * u, "rgba(3,4,12,.45)"); g.save(); g.translate(wx, wy - hop); g.rotate(-t * 2.4); g.drawImage(o.weed, -7 * u, -7 * u, 14 * u, 14 * u); g.restore(); } }; }
{
  // local space: x 0 is the middle of the pair, y is minus the height above the bottom edge, 1 = u
  const S = {}, FL = 44, PT = 40, GAP = 17, PITCH = 84, HAND = 34;
  const enter = (g, W, H, u) => { const cx = Math.round(W * .34); g.save(); g.translate(cx, H); g.scale(u, u); return [-cx / u, (W - cx) / u]; };
  const poly = (g, a, c) => { g.fillStyle = c; g.beginPath(); a.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fill(); };
  const ell = (g, x, y, a, b, c, r) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, r || 0, 0, 7); g.fill(); };
  const blob = (g, a, c) => { const n = a.length, m = (i) => [(a[i % n][0] + a[(i + 1) % n][0]) / 2, (a[i % n][1] + a[(i + 1) % n][1]) / 2]; g.fillStyle = c; g.beginPath(); g.moveTo(...m(0)); for (let i = 1; i <= n; i++) g.quadraticCurveTo(a[i % n][0], a[i % n][1], ...m(i)); g.fill(); };
  const line = (g, a, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); a.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); };
  const arch = (g, x, w, y0, y1) => { g.beginPath(); g.moveTo(x - w, y0); g.lineTo(x - w, y1 + w); g.arc(x, y1 + w, w, Math.PI, 0); g.lineTo(x + w, y0); g.closePath(); };
  const GOWN = [[2.4, 32], [3.2, 27], [6, 16], [8.4, 5], [9.2, 0], [9, -.3], [-12.6, -.3], [-13, 0], [-11, 6], [-7.4, 17], [-3.8, 27], [-2.6, 32]], BOD = [[2, 30], [3.4, 35], [4.4, 39], [2.2, 42.4], [-2, 42.6], [-3.6, 40], [-2.8, 35], [-2.4, 30]],
    COAT = [[3, 43.6], [4.8, 39], [4.2, 31], [4, 23], [1.6, 21.6], [-2, 21], [-3.6, 9], [-6.6, 9], [-6, 22], [-4.2, 32], [-5.6, 40], [-3, 44]], HF = [[3, 49.9], [1, 51.9], [-2.4, 51.1], [-3.6, 47.1], [-2, 43.9], [-1, 47.1], [.8, 49.3]], HM = [[3.6, 50.9], [1.2, 53.3], [-2.4, 52.5], [-3.2, 48.5], [-2.2, 45.7], [-1.2, 48.5], [1, 50.5]];
  // a faceless wax figure that can bow like a warm candle; s: side it faces, L: how far the head has bowed, F(part) gives the paint
  const fig = (g, lady, s, L, r, F) => {
    const q = (x, h) => [s * (x + L * Math.pow(Math.max(0, h) / 52, 1.7)), -h], M = (a) => a.map((v) => q(v[0], v[1])), tilt = s * L * .022;
    g.lineCap = g.lineJoin = "round";
    if (lady) { blob(g, M(GOWN), F("gown")); blob(g, M(BOD), F("gown")); }
    else { line(g, M([[-1.5, 23], [-2.3, 12], [-2.6, 1.4]]), 3.4, F("leg")); line(g, M([[1.5, 23], [2.2, 12], [2, 1.4]]), 3.4, F("leg")); line(g, M([[-3.2, .7], [-.8, .7]]), 1.6, F("leg")); line(g, M([[1.4, .7], [4.2, .7]]), 1.6, F("leg")); blob(g, M(COAT), F("coat")); poly(g, M([[2.6, 43.4], [4.3, 38.6], [4, 32], [1.6, 42]]), F("shirt")); }
    const d = lady ? 0 : 1.3, c = q(.8, 47.1 + d);
    line(g, M([[0, 42], [.3, 46]]), 2.3, F("skin")); ell(g, c[0], c[1], 2.8, 3.6, F("skin"), tilt);
    blob(g, M(lady ? HF : HM), F("hair")); if (lady) { const b = q(-3.4, 49.5); ell(g, b[0], b[1], 2, 1.9, F("hair")); }
    const a = q(.4, 40.2 + d * .5), e0 = q(3.4, 27), hx = e0[0] + (s * (GAP - .3) - e0[0]) * r, hy = e0[1] + (-HAND - e0[1]) * r, dx = hx - a[0], dy = hy - a[1], D = Math.hypot(dx, dy), o = Math.sqrt(Math.max(0, 50 - D * D / 4)) * s, ex = (a[0] + hx) / 2 - dy / D * o * -1, ey = (a[1] + hy) / 2 + Math.abs(o * dx / D);
    line(g, [a, [ex, ey], [hx, hy]], lady ? 1.9 : 2.7, F(lady ? "skin" : "sleeve")); if (lady) ell(g, a[0], a[1] + .6, 2.4, 2.5, F("gown")); ell(g, hx, hy, 1.25, 1.1, F("skin"));
  };
  const plinth = (g, k, x, y, w, h, a, b) => {
    poly(g, [[x - w, y], [x + w, y], [x + w - 16, y + 9], [x - w - 20, y + 9]], "rgba(3,5,16,.42)"); ell(g, x - 1, y + .4, w + 3, 1.7, "rgba(2,4,12,.7)");
    const v = g.createLinearGradient(0, y, 0, y + h * .9); v.addColorStop(0, "rgba(128,152,212,.3)"); v.addColorStop(1, "rgba(128,152,212,0)"); g.fillStyle = v; g.fillRect(x - w + 1, y + .8, w * 2 - 2, h * .9);
    poly(g, [[x - w - 1, y - h], [x + w + 1, y - h], [x + w - 2.4, y - h - 2.4], [x - w + 2.4, y - h - 2.4]], b); poly(g, [[x - w - 1, y - h], [x + w + 1, y - h], [x + w - 2.4, y - h - 2.4], [x - w + 2.4, y - h - 2.4]], "rgba(190,210,250,.22)");
    const q = g.createLinearGradient(x - w, 0, x + w, 0); q.addColorStop(0, a); q.addColorStop(1, b);
    g.fillStyle = q; g.fillRect(x - w + 1, y - h, w * 2 - 2, h); g.fillRect(x - w - .6, y - 2.4, w * 2 + 1.2, 2.4); g.fillRect(x - w - 1, y - h, w * 2 + 2, 2);
    g.fillStyle = k.col("#dce8ff", .42); g.fillRect(x - w - 1, y - h, w * 2 + 2, .6); g.fillStyle = "rgba(4,6,18,.4)"; g.fillRect(x - w + 1, y - h + 2, w * 2 - 2, .8);
    g.strokeStyle = "rgba(6,9,26,.35)"; g.lineWidth = .6; g.strokeRect(x - w + 4, y - h + 4.6, w * 2 - 8, h - 9);
  };
  const ropes = (g, k, x, y, z, w, n, sw) => { // brass posts and velvet
    const X = (i) => x + (i - (n - 1) / 2) * 32 * z;
    for (let i = 0; i < n; i++) { ell(g, X(i) - 2 * z, y + .5, 5 * z, 1.2 * z, "rgba(2,3,10,.6)"); ell(g, X(i), y, 3.4 * z, 1.1 * z, k.mix("#5a4a4a", "#a8713c", w)); g.fillStyle = k.mix("#6d6470", "#b57f42", w); g.fillRect(X(i) - .8 * z, y - 16 * z, 1.6 * z, 16 * z); g.fillStyle = k.mix("#c3cbe0", "#ffe2a6", w); g.fillRect(X(i) + .2 * z, y - 16 * z, .6 * z, 15 * z); }
    for (let i = 0; i < n - 1; i++) for (const [c, lw, o] of [["#2c0a1c", 2.8, .5], [k.mix("#6e1d36", "#a12a38", w), 2, 0], [k.mix("#a8597a", "#f08a6a", w, .7), .5, -.5]]) { g.strokeStyle = c; g.lineWidth = lw * z; g.beginPath(); g.moveTo(X(i), y + (o - 14.6) * z); g.quadraticCurveTo(X(i) + 16 * z + sw, y + (o - 2.6) * z, X(i + 1), y + (o - 14.6) * z); g.stroke(); }
    for (let i = 0; i < n; i++) ell(g, X(i), y - 16.6 * z, 1.8 * z, 1.7 * z, k.mix("#a59aa0", "#f0bd74", w));
  };
  const still = (k) => { const c = { gown: "#5b6896", coat: "#4d5a8a", leg: "#465280", shirt: "#8494c0", skin: "#8a9ac6", hair: "#4a5684", sleeve: "#5a6798" }; return (n) => c[n]; };
  const glass = (g, k, x, y, n) => {
    plinth(g, k, x, y, 13, 11, "#1a1c36", "#3a4268"); const b = y - 11; g.fillStyle = "rgba(10,14,36,.35)"; g.fillRect(x - 12, b - 30, 24, 30);
    g.lineCap = "round";
    if (n % 3 === 0) { // model ship
      poly(g, [[x - 9, b - 6.6], [x + 9.6, b - 7.4], [x + 6.4, b - 2.6], [x - 6.6, b - 2.6]], "#2b2138"); line(g, [[x - 8.6, b - 6], [x + 9, b - 6.8]], .6, "#a58a78"); line(g, [[x - 4, b - 1], [x - 4, b - 3]], 1, "#7c6a68"); line(g, [[x + 4, b - 1], [x + 4, b - 3]], 1, "#7c6a68"); line(g, [[x + 9, b - 7], [x + 11, b - 10]], .6, "#4a3a48");
      [[-5, 19], [.4, 24], [5.6, 18]].forEach(([m, h]) => { line(g, [[x + m, b - 6], [x + m, b - h - 1]], .7, "#3a2c40"); for (let j = 0; j < 3; j++) { const v = 8 + j * (h - 8) / 3, w = 2.8 - j * .5, e = (h - 8) / 3 - .8; poly(g, [[x + m - w, b - v], [x + m + w, b - v], [x + m + w * .8 + .6, b - v - e], [x + m - w * .8 + .6, b - v - e]], j % 2 ? "#aebbdc" : "#c6d0ea"); } });
    } else if (n % 3 === 1) { // tall vase
      blob(g, [[x - 2.6, b - 1], [x + 2.6, b - 1], [x + 3, b - 4], [x + 6.6, b - 11], [x + 6, b - 17], [x + 2, b - 20], [x + 2.6, b - 24], [x - 2.6, b - 24], [x - 2, b - 20], [x - 6, b - 17], [x - 6.6, b - 11], [x - 3, b - 4]], "#5f74a8"); g.save(); g.globalAlpha = .8; line(g, [[x - 5, b - 15.6], [x + 5, b - 15.6]], .7, "#cfdcf6"); line(g, [[x - 5.2, b - 9.6], [x + 5.2, b - 9.6]], .7, "#cfdcf6"); for (let i = -2; i < 3; i++) ell(g, x + i * 2.1, b - 12.6, .8, 1.5, "#cfdcf6"); line(g, [[x + 4.4, b - 16], [x + 5, b - 11], [x + 3, b - 6]], .8, "#eef4ff"); g.restore();
    } else { // brass sphere of rings
      line(g, [[x, b - 1], [x, b - 6]], 1.4, "#8d7a68"); line(g, [[x - 4, b - .8], [x + 4, b - .8]], 1.4, "#8d7a68"); g.lineWidth = .9; [[9, 9, 0], [9, 3, .4], [3, 9, .4], [9, 5, -.6]].forEach(([a, c, r], i) => { g.strokeStyle = i ? "#a58e74" : "#d2bd98"; g.beginPath(); g.ellipse(x, b - 15, a, c, r, 0, 7); g.stroke(); }); ell(g, x, b - 15, 2.2, 2.2, "#c6d0ea");
    }
    g.fillStyle = "rgba(190,214,255,.07)"; g.fillRect(x - 12, b - 30, 24, 30); poly(g, [[x + 2, b - 30], [x + 8, b - 30], [x - 5, b], [x - 11, b]], "rgba(220,234,255,.09)"); poly(g, [[x + 10, b - 30], [x + 12, b - 30], [x + 12, b - 22], [x + 1, b], [x - 2, b]], "rgba(220,234,255,.07)");
    g.strokeStyle = "rgba(200,220,255,.5)"; g.lineWidth = .6; g.strokeRect(x - 12, b - 30, 24, 30); g.fillStyle = "#4b5480"; g.fillRect(x - 12.6, b - 31, 25.2, 1.4); line(g, [[x + 12, b - 29], [x + 12, b]], .9, "rgba(230,240,255,.75)");
  };
  const isDoor = (i) => (i + 98) % 5 === 0; // bays 2, 7, -3: an arch into the next room
  const door = (g, k, x) => {
    const w = 21, far = (d, y) => [x + d * .54, -62 + (y + 62) * .54]; arch(g, x, w + 4.4, -44, -112.4); g.fillStyle = "#35427a"; g.fill(); arch(g, x, w + 3.6, -44, -111.6); g.fillStyle = "#222b58"; g.fill(); arch(g, x, w + .8, -44, -108.8); g.fillStyle = "#6d86c4"; g.fill(); arch(g, x, w, -44, -108); g.save(); g.clip();
    const a = g.createLinearGradient(0, -108, 0, -50); a.addColorStop(0, "#1d2958"); a.addColorStop(1, "#3f5796"); g.fillStyle = a; g.fillRect(x - w, -110, w * 2, 66);
    const A = [x - w, -44], B = [x + w, -44], C = far(w, -44), D = far(-w, -44), E = far(w, -118), F = far(-w, -118);
    poly(g, [A, D, F, [x - w, -118]], "#1b2652"); poly(g, [B, C, E, [x + w, -118]], "#2f4180"); const f = g.createLinearGradient(0, -53, 0, -44); f.addColorStop(0, "#6a88c4"); f.addColorStop(1, "#33467f"); poly(g, [A, B, C, D], "#33467f"); poly(g, [A, B, C, D], f);
    poly(g, [[x + 14, -89.6], [x + 18.4, -96], [x + 18.4, -53], [x + 14, -56]], "#7f9fd8"); poly(g, [[x + 15.8, -92], [x + 16.4, -93], [x + 16.4, -54], [x + 15.8, -55]], "#2f4180"); poly(g, [[x - 14, -78], [x - 18, -82], [x - 18, -64], [x - 14, -64.6]], "#6b5a5c"); poly(g, [[x - 14.6, -76.6], [x - 17.4, -79.6], [x - 17.4, -65.4], [x - 14.6, -65.8]], "#2b3764");
    k.glow(g, x, -72, 24, "#8db2f4", .5); arch(g, x, 8, -57, -87); g.fillStyle = "#26356c"; g.fill(); arch(g, x, 7, -57.6, -86); g.fillStyle = "#b9d2f8"; g.fill(); g.fillStyle = "#3b5190"; g.fillRect(x - .4, -86, .8, 29); for (let j = 0; j < 3; j++) g.fillRect(x - 7, -64 - j * 6.4, 14, .6);
    poly(g, [[x - 6, -51.6], [x + 6, -51.6], [x + 4, -44], [x - 12, -44]], "rgba(200,221,255,.35)");
    ell(g, x - 3, -47.6, 6, .8, "rgba(12,18,48,.5)"); g.fillStyle = "#27346a"; g.fillRect(x - 7, -53, 8, 5.2); g.fillStyle = "#7f98d2"; g.fillRect(x - 7.4, -53.4, 8.8, .7); g.save(); g.translate(x - 3, -53.4); g.scale(.44, .44); fig(g, true, 1, 1, 0, () => "#1f2b5c"); g.restore();
    g.fillStyle = "rgba(120,155,222,.1)"; g.fillRect(x - w, -110, w * 2, 66); poly(g, [[x - w, -44], [x - w + 2.4, -45.4], [x - w + 2.4, -112], [x - w, -112]], "rgba(8,12,36,.55)"); g.restore();
    for (const e of [-1, 1]) { g.fillStyle = "#2c3768"; g.fillRect(x + e * 23.3 - 2.8, -49, 5.6, 5.4); g.fillStyle = "#6d82bd"; g.fillRect(x + e * 23.3 - 2.8, -49, 5.6, .6); g.fillStyle = "#3d4b84"; g.fillRect(x + e * 23.3 - 2.8, -88.6, 5.6, 1.8); }
    const q = g.createLinearGradient(0, -44, 0, -16); q.addColorStop(0, k.col("#a9c6ff", .34)); q.addColorStop(1, k.col("#a9c6ff", 0)); poly(g, [[x - 21, -43.6], [x + 21, -43.6], [x + 27, -16], [x - 33, -16]], q);
  };
  const mirror = (g, x0, x1, y0, h, al) => { // the wall seen again in the polished marble, paler as it comes nearer
    const m = g.getTransform(), cv = g.canvas, X = Math.max(0, m.a * x0 + m.e), w = Math.min(cv.width, m.a * x1 + m.e) - X, d = 1 / Math.max(.5, m.d), Y0 = Math.floor(m.d * (y0 - (h + d) * 1.5) + m.f) - 1, n = document.createElement("canvas"); n.width = Math.max(1, Math.ceil(w)); n.height = Math.ceil(m.d * h * 1.5) + 6; n.getContext("2d").drawImage(cv, -X, -Y0); g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
    for (let i = 0; i < h; i += d) { g.globalAlpha = al * (1 - i / h); const yy = Math.round(m.d * (y0 + i) + m.f), y2 = Math.round(m.d * (y0 + i + d) + m.f), sy = Math.round(m.d * (y0 - (i + d) * 1.5) + m.f); if (y2 > yy) g.drawImage(n, 0, sy - Y0, n.width, y2 - yy, X, yy, n.width, y2 - yy); } g.restore(); };
  const light = (u, k) => { // one window of moonlight: shaft in the air and patch on the floor, drawn once
    const key = "l" + u; if (S[key]) return S[key]; const c = document.createElement("canvas"), z = u * 2; c.width = 150 * z; c.height = 112 * z; const g = c.getContext("2d"); g.scale(z, z); g.translate(112, 112);
    const q = g.createLinearGradient(0, -106, 0, -16); q.addColorStop(0, k.col("#a9c6ff", .2)); q.addColorStop(.6, k.col("#a9c6ff", .1)); q.addColorStop(1, k.col("#a9c6ff", .02));
    for (const e of [0, 2.5, 5]) poly(g, [[-18 + e, -98], [18 - e, -98], [18 - e, -58], [-28 - e, -17], [-82 + e, -17], [-18 + e, -58]], (g.globalAlpha = .4, q)); g.globalAlpha = 1;
    const X = (a, f) => -10 + a * 17 - f * 42 + a * f * 9; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { const a = -1 + i * .667 + .05, b = a + .567, y = (f) => -40 + f * 23, f = j / 4 + .02, e = f + .2; poly(g, [[X(a, f), y(f)], [X(b, f), y(f)], [X(b, e), y(e)], [X(a, e), y(e)]], k.col("#b4ceff", .24 - .1 * f)); }
    return S[key] = c; };

  SC["instant-crush"] = { cd: "daft-punk-random-access-memories", song: /^instant crush/i,
    back(g, W, H, u, k) {
      k.sky(g, W, H, [[0, "#070a1c"], [.45, "#10173a"], [.76, "#1a2249"], [1, "#0b0f26"]]); const [x0, x1] = enter(g, W, H, u), rnd = k.rng(8), i0 = Math.floor(x0 / PITCH), i1 = Math.ceil(x1 / PITCH);
      // polished floor
      const f = g.createLinearGradient(0, -FL, 0, 0); f.addColorStop(0, "#2b3563"); f.addColorStop(.5, "#1b2247"); f.addColorStop(1, "#0a0d22"); g.fillStyle = f; g.fillRect(x0, -FL, x1 - x0, FL);
      const mid = (x0 + x1) / 2, V = (z) => -62 + 62 / z, n = Math.ceil((x1 - x0) / 2 * 3.5 / 30); for (let r = 0; r < 8; r++) { const a = 1 + r * .305, b = a + .305; for (let c = -n; c < n; c++) if ((c + r) & 1) poly(g, [[mid + c * 30 / a, V(a)], [mid + (c + 1) * 30 / a, V(a)], [mid + (c + 1) * 30 / b, V(b)], [mid + c * 30 / b, V(b)]], "rgba(5,8,26,.34)"); }
      for (let i = i0; i <= i1; i++) { const x = i * PITCH, p = x + PITCH / 2, w = 20;
        k.glow(g, x, -84, 46, "#4a69b4", .3); if (!isDoor(i)) {
        // tall arched window: night park behind small panes
        arch(g, x, w + 3, -55, -112); g.fillStyle = "#303b6c"; g.fill(); arch(g, x, w + 1.4, -55, -110.6); g.fillStyle = "#121838"; g.fill(); arch(g, x, w, -56, -109); g.save(); g.clip();
        const s = g.createLinearGradient(x + 8, -108, x - 6, -56); s.addColorStop(0, "#32518f"); s.addColorStop(.6, "#6489c6"); s.addColorStop(1, "#9dbde8"); g.fillStyle = s; g.fillRect(x - w, -112, w * 2, 60);
        for (let j = 0; j < 7; j++) ell(g, x - w + rnd() * w * 2, -80 - rnd() * 26, .45, .45, "rgba(240,246,255,.8)"); for (let j = 0; j < 3; j++) ell(g, x - 14 + rnd() * 28, -72 - rnd() * 18, 12 + rnd() * 8, 1.2 + rnd(), "rgba(200,220,250,.16)");
        for (let j = 0; j < 9; j++) { const tx = x - w + j * 5 + rnd() * 3, th = 5 + rnd() * 7; ell(g, tx, -56 - th * .5, 3 + rnd() * 2, th * .7, j % 2 ? "#3a5488" : "#2e4474"); } g.restore();
        g.fillStyle = "#1a2248"; for (const a of [-.333, .333]) g.fillRect(x + a * w - .7, -108, 1.4, 52); for (let j = 0; j < 4; j++) g.fillRect(x - w, -67 - j * 11, w * 2, j === 2 ? 1.8 : 1.1);
        g.fillStyle = "#46548c"; g.fillRect(x - w - 5, -56, w * 2 + 10, 2.2); g.fillStyle = "#93aee0"; g.fillRect(x - w - 5, -56, w * 2 + 10, .6); g.fillStyle = "rgba(4,6,20,.4)"; g.fillRect(x - w - 4, -53.8, w * 2 + 8, 1.2); if (!i) { const o = g.createLinearGradient(0, -109, 0, -56); o.addColorStop(0, "rgba(16,24,64,.2)"); o.addColorStop(1, "rgba(16,24,64,.52)"); arch(g, x, w, -56, -109); g.fillStyle = o; g.fill(); } }
        // pier with a small dark landscape in a gilt frame
        const up = (c, a, b) => { const o = g.createLinearGradient(0, -128, 0, -84); o.addColorStop(0, k.col(c, 0)); o.addColorStop(1, k.col(c, 1)); g.fillStyle = o; g.fillRect(a, -128, b, 74); }; up("#151c40", p - 17, 34); up("#26305c", p - 17, .8); up("#0c1230", p + 16.2, .8);
        g.fillStyle = "rgba(3,5,16,.5)"; g.fillRect(p - 11.4, -90, 21, 27); g.fillStyle = "#7c6655"; g.fillRect(p - 10, -91, 20, 26); g.fillStyle = "#b99a72"; g.fillRect(p - 10, -91, 20, .8); g.fillRect(p - 10, -91, .8, 26); g.fillStyle = "#3b3142"; g.fillRect(p - 8, -89, 16, 22); g.save(); g.beginPath(); g.rect(p - 7.4, -88.4, 14.8, 20.8); g.clip();
        g.fillStyle = ["#33406c", "#3d3a62", "#2c4664"][(i + 9) % 3]; g.fillRect(p - 8, -89, 16, 22); const T = (i + 9) % 3; if (T === 0) ell(g, p + 3, -82, 1.7, 1.7, "#a7b4d6"); if (T === 1) { g.fillStyle = "#59608c"; g.fillRect(p - 8, -78, 16, .7); g.fillStyle = "#2a2f56"; g.fillRect(p - 8, -77.4, 16, 11); poly(g, [[p - 1, -85], [p - 1, -77], [p + 4, -77]], "#b3b9d6"); poly(g, [[p - 4, -76.4], [p + 5, -76.4], [p + 3, -74.6], [p - 2.6, -74.6]], "#171b3a"); } else { ell(g, p - 5, -68, 9, 7, "#232c50"); ell(g, p + 6, -67, 9, 5, "#1a2142"); if (T) { g.fillStyle = "#141a38"; g.fillRect(p + 2.6, -78, .9, 9); ell(g, p + 3, -79, 3.4, 4.4, "#1b2547"); } } g.restore();
      }
      // dado, panels and skirting
      g.fillStyle = "#141a3c"; g.fillRect(x0, -53, x1 - x0, 9); g.fillStyle = "#33406f"; g.fillRect(x0, -53.4, x1 - x0, .8); for (let x = i0 * PITCH; x < x1; x += 21) { g.strokeStyle = "#222b56"; g.lineWidth = .6; g.strokeRect(x + 2, -51, 17, 4.4); } g.fillStyle = "#0b1029"; g.fillRect(x0, -45.4, x1 - x0, 1.6); g.fillStyle = "rgba(150,180,235,.25)"; g.fillRect(x0, -43.8, x1 - x0, .5);
      for (let i = i0; i <= i1; i++) if (isDoor(i)) door(g, k, i * PITCH);
      mirror(g, x0, x1, -43.4, 32, .42);
      g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = .5; for (let i = i0; i <= i1 + 1; i++) if (!isDoor(i)) g.drawImage(light(u, k), i * PITCH - 112, -112, 150, 112); g.restore();
      // the rest of the collection, each before its own window
      for (let i = i0; i <= i1; i++) if (i && !isDoor(i)) { const x = i * PITCH, y = -33; if (i & 1) glass(g, k, x, y, (i + 11) >> 1); else { plinth(g, k, x, y, 11, 11, "#1a1c36", "#3a4268"); const l = (i & 2) > 0; for (const [d, F] of [[.8, () => "#a9c2f0"], [0, still(k)]]) { g.save(); g.translate(x + d, y - 11); g.scale(.78, .78); fig(g, l, -1, 0, 0, F); g.restore(); } ropes(g, k, x, y + 7, .7, 0, 2, 0); } }
      for (const s of [-1, 1]) plinth(g, k, s * GAP, -26, 13, 14, "#333b68", "#7686b8"); for (const s of [-1, 1]) { g.fillStyle = "#b08a5c"; g.fillRect(s * GAP - 3.4, -35.4, 6.8, 2.6); g.fillStyle = "#e6c890"; g.fillRect(s * GAP - 3.4, -35.4, 6.8, .5); }
      // near pillars frame the hall
      for (const [a, s] of [[x0, 1], [x1, -1]]) { const w = 15, X = (d) => a + s * d; for (let j = 0; j < 6; j++) { g.fillStyle = k.mix("#050817", s > 0 ? "#1b2450" : "#0d1330", s > 0 ? j / 6 : .8 - j / 8); g.fillRect(Math.min(X(j * 2.5), X(j * 2.5 + 2.6)), -H / u, 2.6, H / u - 12); g.fillStyle = "rgba(2,3,12,.5)"; g.fillRect(X(j * 2.5), -H / u, .7, H / u - 12); } g.fillStyle = "#0a0f28"; g.fillRect(Math.min(a, X(w + 2)), -17, w + 2, 5); g.fillStyle = "#060919"; g.fillRect(Math.min(a, X(w + 5)), -12, w + 5, 12); g.fillStyle = "rgba(140,170,230,.3)"; g.fillRect(Math.min(a, X(w + 5)), -12, w + 5, .6); g.fillRect(Math.min(a, X(w + 2)), -17, w + 2, .5); }
      const o = g.createLinearGradient(0, -132, 0, -88); o.addColorStop(0, "rgba(7,10,28,1)"); o.addColorStop(.45, "rgba(7,10,28,.62)"); o.addColorStop(1, "rgba(7,10,28,0)"); g.fillStyle = o; g.fillRect(x0, -H / u, x1 - x0, H / u - 88);
      g.restore();
    },
    move(g, W, H, u, k, t, p) {
      const [x0, x1] = enter(g, W, H, u), w = k.ease((p - .06) / .84), m = k.ease((p - .7) / .28), b = k.beat(t, 55), pulse = .5 + .5 * Math.cos(b.f * 6.283), L = .5 + 13.6 * k.ease(p * 1.05) + Math.sin(t * .8) * .22 * (1 - m), r = k.ease((p - .22) / .42), lm = light(u, k), moon = "#b9d0fb", A = "#ffb060";
      // clouds pass the moon: the shafts swell and dim one window after another
      g.save(); g.globalCompositeOperation = "lighter"; for (let i = Math.floor(x0 / PITCH); i * PITCH - 90 < x1; i++) if (!isDoor(i)) { g.globalAlpha = (.08 + .5 * k.ease(.5 + .5 * Math.sin(t * .3 + i * .55))) * (i ? 1 : 1 - w * .5); g.drawImage(lm, i * PITCH - 112, -112, 150, 112); }
      // dust turning in the light
      const rn = k.rng(5), n = Math.round((x1 - x0) / 8); for (let i = 0; i < n; i++) { const a = rn(), c = rn(), d = rn(), x = x0 + ((a * (x1 - x0) + t * (1 + d * 2)) % (x1 - x0)), y = -20 - ((c * 78 + t * (.8 + d)) % 78), near = Math.max(0, 1 - Math.abs(x) / 70) * w, z = d > .8 ? 1.1 : .7; g.globalAlpha = (.12 + .4 * (.5 + .5 * Math.sin(t * (.5 + d) + a * 40))) * Math.min(1, (98 + y) / 14); g.fillStyle = near > .3 ? "#ffd49a" : "#cfe0ff"; g.fillRect(x, y, z, z); } g.restore();
      // warmth between them, on the wall and on the marble
      const gl = w * (.86 + .14 * pulse); k.glow(g, 0, -72, 40 + 62 * w, A, .06 + .4 * gl); g.save(); g.translate(0, -24); g.scale(1, .2); k.glow(g, 0, 0, 40 + 60 * w, "#ff9a4c", .06 + .6 * gl); g.restore();
      const q = g.createLinearGradient(-32, 0, 32, 0), wa = .4 * gl; q.addColorStop(0, k.col(A, 0)); q.addColorStop(.36, k.col(A, wa)); q.addColorStop(.64, k.col(A, wa)); q.addColorStop(1, k.col(A, 0)); g.fillStyle = q; for (const s of [-1, 1]) g.fillRect(s * GAP - 14, -PT, 28, 14);
      if (gl > .01) { const o = g.createLinearGradient(0, -26, 0, -4); o.addColorStop(0, k.col("#ffb878", .1 * gl)); o.addColorStop(1, k.col("#ffb878", 0)); g.fillStyle = o; for (const s of [-1, 1]) for (const e of [0, 2, 4.4]) g.fillRect(s * GAP - 12 + e, -25.4, 24 - e * 2, 21.4); }
      if (m > .01) for (const s of [-1, 1]) { g.save(); g.translate(s * GAP, -PT); g.scale(1, .34); k.glow(g, 0, 0, 24, "#ffc78a", .55 * m * (.85 + .15 * pulse)); g.restore(); }
      const G = (s, back, front) => { const o = g.createLinearGradient(-s * 9, 0, s * (6 + L * .75), 0); o.addColorStop(0, back); o.addColorStop(1, front); return o; };
      for (const s of [1, -1]) { const lady = s < 0; g.save(); g.translate(-s * GAP, -PT);
        ell(g, 0, .2, 12, 1.1, "rgba(6,8,24,.5)"); const C = (a, c, d) => k.mix(a, c, w * d), c = { gown: G(s, C("#7a80ac", "#b8674f", .85), C("#d5dcf0", "#ffdcae", 1)), coat: G(s, C("#5f6896", "#96503f", .85), C("#aeb9da", "#f2ab7c", 1)), leg: G(s, C("#59628f", "#8a4a3e", .85), C("#9da9ce", "#dc9068", .95)), skin: G(s, C("#a3aed2", "#e59c70", .9), C("#eef1fa", "#ffebc8", 1)), shirt: C("#dfe6f7", "#ffeccb", 1), hair: G(s, C("#676f9c", "#94503f", .85), C("#a2aed2", "#e2986c", 1)), sleeve: C("#a3aed2", "#eaa277", .95) };
        const rim = (d, h) => { g.save(); g.translate(d, -.15); fig(g, lady, s, L, r, () => h); g.restore(); }; rim(.7, s > 0 ? k.mix(moon, "#ffe0a8", w) : moon); if (lady) rim(-.7, k.mix("#6f7db0", "#ffe0a8", w)); fig(g, lady, s, L, r, (n) => c[n]);
        const B = (x, h) => [s * (x + L * Math.pow(h / 52, 1.7)), -h];
        if (lady) { for (const [a, e, o] of [[-1.4, -9, .3], [-.4, -4.6, .36], [.6, 0, .3], [1.5, 4.6, .26]]) { line(g, [B(a, 30), B(a + (e - a) * .3, 20), B(a + (e - a) * .66, 10), B(e, .6)], .8, k.mix("#5a6090", "#a24f3e", w, o + .1)); line(g, [B(a + .5, 29), B(a + .7 + (e - a) * .3, 20), B(a + 1 + (e - a) * .66, 10), B(e + 1.2, .8)], .5, k.mix("#f2f5ff", "#fff0d2", w, o + .1)); } line(g, [B(-2.2, 31), B(2.3, 31)], 1, k.mix("#6b719e", "#b3644c", w)); }
        else line(g, [B(3.6, 31), B(3.4, 24)], .5, k.mix("#8493c4", "#ffc592", w, .6));
        // gloss: a broad sheen with a thin bright core, stronger as the wax warms
        const h = B(1.9, lady ? 48.4 : 49.8), sh = (a, l, v) => { line(g, a, l * 2.6, k.col("#fff6e6", v * .3)); line(g, a, l, k.col("#fffaf0", v)); }, v = .42 + .34 * m;
        ell(g, h[0], h[1], .8, 1.4, k.col("#fffaf0", .5 + .4 * m), s * .4); if (lady) { sh([B(2.4, 39.4), B(2.2, 34.6)], .7, v); sh([B(4, 24), B(6, 14.6), B(7.4, 6)], .8, v); } else { sh([B(-3.4, 41), B(-3.9, 34), B(-3.7, 26)], .6, v * .7); sh([B(2.7, 19), B(2.8, 12), B(2.6, 5)], .6, v); }
        if (m > .01) { // soft pool on the marble, a few slow drips over its edge
          const R = k.rng(lady ? 3 : 9), o = g.createLinearGradient(0, -1, 0, 8); o.addColorStop(0, k.col("#ffe6c0", .95 * m)); o.addColorStop(.4, k.col("#f6be90", .9 * m)); o.addColorStop(1, k.col("#e39a6c", .8 * m)); ell(g, 0, -.5, 9 + 3.6 * m, 1 + .5 * m, o);
          g.beginPath(); let px = -12.6; g.moveTo(px, -.4); for (let i = 0; i < 4; i++) { const x = -9.4 + i * 6 + R() * 2.4, b = .65 + R() * .5, l = 1.4 + b + m * (.4 + R() * 5.6) + Math.sin(t * .4 + i * 2) * .25 * m, nx = i < 3 ? x + 3 : 12.6; g.bezierCurveTo(x - b * 1.4, .5, x - b, .9, x - b, l - b); g.arc(x, l - b, b, Math.PI, 0, true); g.bezierCurveTo(x + b, .9, x + b * 1.4, .5, nx, i < 3 ? .5 : -.4); } g.closePath(); g.fillStyle = o; g.fill();
          line(g, [[-8, -.9], [6, -.9]], .5, k.col("#fff8e6", .55 * m));
          for (let i = 0; i < 3; i++) { const f = (t * .04 + i * .36) % 1, e = f * f * (3 - 2 * f), y = 34 * (1 - e) + 1, wd = lady ? 1.6 + (35 - y) * .15 : 2.2, X = -wd + (i + .4) * wd * .72, z = B(X, y); g.save(); g.globalAlpha = .8 * m * Math.min(1, f * 5, (1 - f) * 5); line(g, [B(X, Math.min(38, y + 4.5)), z], .6, "rgba(255,240,214,.4)"); ell(g, z[0], z[1], .6, .95, "#fff0d2"); g.restore(); } }
        g.restore(); }
      // joined hands: a slow bead of wax falls on every eighth beat
      if (r > .9) { const a = (r - .9) * 10, y0 = -PT - HAND; k.glow(g, 0, y0, 7 + 3 * pulse, "#ffd08a", .5 * a); if (m > .05) { const f = (t * 110 / 60 / 8) % 1, st = Math.min(1, f / .6), fall = Math.max(0, (f - .6) / .22), l = 1.5 + 5 * st * (fall > 0 ? Math.max(.2, 1 - fall * 2) : 1); ell(g, 0, -25, 5.5 * m, 1.1 * m, k.col("#ffc58c", .85 * m)); g.save(); g.globalAlpha = m; line(g, [[0, y0], [0, y0 + l]], 1.1, "#ffdcaa"); ell(g, 0, y0 + l, .9, 1.2, "#ffe9c4"); if (fall > 0 && fall < 1) ell(g, 0, y0 + 6 + (-31 - y0) * fall * fall, .9, 1.4, "#ffe9c4"); g.restore(); if (f > .82) { const e = (f - .82) / .18; g.strokeStyle = k.col("#ffe6bd", (1 - e) * .7 * m); g.lineWidth = .6; g.beginPath(); g.ellipse(0, -25, 3 + 7 * e, .7 + 1.5 * e, 0, 0, 7); g.stroke(); } } }
      k.glow(g, 0, -PT - 47, 14 + 12 * w, "#ffc27a", .15 * gl);
      ropes(g, k, 0, -14, 1, w * .9, 4, Math.sin(t * .6) * .5);
      g.restore();
    } };
}
{ const mem = {}, A = "#ffb65c", C = "#ff5f6d", T = "#4fd0c4", N = "#07081a";
const cv = (w, h) => { const c = document.createElement("canvas"); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };
const R = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, O = (g, c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const G = (g, y0, y1, ...s) => { const q = g.createLinearGradient(0, y0, 0, y1); s.forEach((c, i) => q.addColorStop(i / (s.length - 1), c)); return q; };
// a person seen from far off, feet at x,y: a = stride, fl = coat flare, arm = raised hand
const man = (g, x, y, h, c, a, fl, arm) => { a = a || 0; fl = fl || .13; O(g, c, x, y - .9 * h, .078 * h); g.beginPath(); g.moveTo(x - .035 * h, y - .85 * h); g.bezierCurveTo(x - .05 * h, y - .79 * h, x - .13 * h, y - .8 * h, x - .14 * h, y - .7 * h); g.quadraticCurveTo(x - .1 * h, y - .55 * h, x - fl * h, y - .34 * h); g.lineTo(x + fl * h, y - .34 * h); g.quadraticCurveTo(x + .1 * h, y - .55 * h, x + .14 * h, y - .7 * h); g.bezierCurveTo(x + .13 * h, y - .8 * h, x + .05 * h, y - .79 * h, x + .035 * h, y - .85 * h); g.fill();
  g.strokeStyle = c; g.lineCap = "round"; g.lineWidth = .075 * h; g.beginPath(); g.moveTo(x - .05 * h, y - .36 * h); g.lineTo(x - (.05 + a * .14) * h, y - .03 * h); g.moveTo(x + .05 * h, y - .36 * h); g.lineTo(x + (.05 + a * .14) * h, y - .03 * h); if (arm) { g.moveTo(x - .1 * h, y - .73 * h); g.lineTo(x - .24 * h, y - .84 * h); g.lineTo(x - .3 * h, y - 1.02 * h); } g.stroke(); };
const lamp = (g, k, x) => { R(g, N, x - .5, 97, 1, 33); R(g, N, x - 1.2, 127, 2.4, 3); R(g, N, x - 5, 96.6, 10, .8); [-4.6, 4.6].forEach((d) => { k.glow(g, x + d, 98.6, 15, A, .55); O(g, "#fff0cc", x + d, 98.4, 1.3); }); };
const shell = (g, k, x, b, top, r, wall) => {   // one house with a shop below
  const w = b - x; g.fillStyle = G(g, top, 130, wall, k.mix(wall, "#6a3350", .5)); g.fillRect(x, top, w, 131 - top); R(g, k.col("#a06a86", .5), x - .6, top, w + 1.2, .7); R(g, k.col(N, .45), x, top + .7, w, 1.6);
  if (r() < .6) { const q = x + 5 + r() * (w - 18); R(g, wall, q, top - 5, 7, 5); R(g, k.col("#a06a86", .35), q, top - 5, 7, .5); R(g, wall, q + 9, top - 9, .6, 9); } else { const q = x + w * .6; R(g, wall, q - 3, top - 7, 6, 5); R(g, wall, q - 2.6, top - 2, .6, 2); R(g, wall, q + 2, top - 2, .6, 2); g.beginPath(); g.moveTo(q - 3.6, top - 7); g.lineTo(q, top - 9.6); g.lineTo(q + 3.6, top - 7); g.fill(); }
  const n = Math.floor((w - 4) / 7), gx = (w - n * 7) / 2;
  for (let y = top + 5; y < 107; y += 9) { R(g, k.col("#a06a86", .13), x, y + 6.8, w, .5); for (let i = 0; i < n; i++) { const X = x + gx + i * 7 + 1.4, on = r(); if (on < .56) { const c = on < .06 ? T : on < .14 ? C : on < .34 ? "#ffd592" : A; R(g, k.col(c, .16), X - 1, y - 1, 6.2, 7.6); g.fillStyle = G(g, y, y + 5.6, k.mix(c, "#7a2f4c", .35), c); g.fillRect(X, y, 4.2, 5.6); const d = r(); if (d < .3) R(g, k.col("#5a2440", .6), X, y, 1.3, 5.6); else if (d < .5) R(g, k.col("#5a2440", .55), X, y, 4.2, 2); else if (d < .62) { O(g, "#3a1836", X + 2.2, y + 3, .8); R(g, "#3a1836", X + 1.1, y + 3.8, 2.2, 1.8); } } else { R(g, "#11122c", X, y, 4.2, 5.6); R(g, "rgba(150,130,190,.16)", X, y, 1.4, 5.6); } R(g, k.col(N, .6), X + 1.9, y, .4, 5.6); } }
  const c = r() < .55 ? A : "#ffce8e", s = r() < .5 ? C : "#3aa39c"; R(g, "#140f26", x + 1.5, 114, w - 3, 16); g.fillStyle = G(g, 115, 129, "#fff0c4", c, "#c9603f"); g.fillRect(x + 4, 117, w - 15, 10.6); R(g, k.col(c, .8), b - 8.5, 117, 5, 13);
  for (let q = x + 5.5; q < b - 14; q += 3.2 + r() * 2.4) { const h = 2 + r() * 4; if (r() < .7) R(g, "rgba(70,24,48,.75)", q, 127.6 - h, 1.7, h); } for (let q = x + 4; q < b - 12; q += (w - 15) / 3) R(g, "#140f26", q - .3, 117, .7, 11);
  for (let q = x + 2, i = 0; q < b - 3; q += 3, i++) { g.fillStyle = i % 2 ? k.mix(s, "#1a1030", .45) : k.mix(s, "#1a1030", .1); g.beginPath(); g.moveTo(q + .6, 112.6); g.lineTo(q + 3.4, 112.6); g.lineTo(q + 3, 117.4); g.arc(q + 1.5, 117.4, 1.5, 0, Math.PI); g.fill(); } };
const club = (g, k, x) => { const W = "#3a1e48"; g.fillStyle = G(g, 80, 130, "#2c1a40", W, "#6b2c48"); g.fillRect(x - 36, 85, 72, 46); g.fillRect(x - 22, 81.5, 44, 5); g.fillRect(x - 12, 78.5, 24, 5); [[36, 85], [22, 81.5], [12, 78.5]].forEach((q) => { R(g, "#c07a80", x - q[0], q[1], q[0] * 2, .7); });
  for (let i = -34; i <= 34; i += 11.33) R(g, k.col("#c07a80", .16), x + i, 86, .8, 44); k.glow(g, x, 100, 40, C, .3);
  [-21, 0, 21].forEach((d) => { const X = x + d, a = () => { g.beginPath(); g.arc(X, 96, 7.5, Math.PI, 0); g.lineTo(X + 7.5, 107); g.lineTo(X - 7.5, 107); g.closePath(); }; a(); g.fillStyle = G(g, 88, 107, "#8e2a62", C, "#ffbe78"); g.fill(); g.strokeStyle = "#ffcf9a"; g.lineWidth = .7; g.stroke(); });
  R(g, "#1a0f28", x - .2, 88.5, .5, 2.6); O(g, "#ffe9d8", x, 93, 2.5); R(g, "#1a0f28", x - 30, 107, 60, 1); 
  R(g, "#160e24", x - 11, 114, 22, 16); g.fillStyle = G(g, 114, 130, "#fffbe2", "#ffd98e", "#ff9a55"); g.fillRect(x - 8.6, 115, 17.2, 15); R(g, "#7a2c3c", x - 8.6, 115, 2.2, 15); R(g, "#7a2c3c", x + 6.4, 115, 2.2, 15);
  [-24, 17].forEach((d) => { R(g, "#c98a5a", x + d - .6, 116.4, 8.2, 10.2); R(g, "#34183a", x + d, 117, 7, 9); O(g, C, x + d + 3.5, 120.3, 2); R(g, A, x + d + 1, 123.6, 5, .7); });
  R(g, "#1c1028", x - 18, 109.4, 36, 4.4); R(g, "#ffd9a0", x - 18, 113.2, 36, .7); R(g, k.col(C, .9), x - 18, 109.4, 36, .6);
  R(g, "#1c1028", x + 37, 82, 7, 27); g.strokeStyle = C; g.lineWidth = .8; g.strokeRect(x + 37.8, 82.8, 5.4, 25.4); for (let i = 0; i < 5; i++) O(g, i % 2 ? T : "#ffe2ae", x + 40.5, 86 + i * 4.8, 1.3); k.glow(g, x + 40.5, 95, 22, C, .45);
  [[-14, 8.6], [13, 8.4], [-20, 7.6], [-23.5, 8], [-27.5, 7.3], [-31, 8.1], [2.5, 7.4]].forEach((q) => man(g, x + q[0], 131.2, q[1], q[0] > 0 && q[0] < 5 ? "#6a2836" : "#150c20", .3, .15)); k.glow(g, x, 122, 46, A, .5); };
const city = (g, w, k, r) => { const cx = w * .33; g.fillStyle = G(g, 40, 132, "#0b0c28", "#241c4c", "#5c3064", "#b05a62"); g.fillRect(0, -20, w, 160);
  [["#47305f", 68, 5, .5], ["#33254f", 80, 7, .8]].forEach((L, j) => { for (let x = -6; x < w;) { const b = 9 + r() * 15, top = L[1] + r() * 22 - (r() < .16 ? 10 : 0); g.fillStyle = G(g, top, 132, L[0], j ? "#5a3258" : "#85465f"); g.fillRect(x, top, b, 132 - top); if (r() < .4) R(g, L[0], x + b / 2, top - 6, .6, 6); for (let y = top + 3; y < 124; y += 3.2) for (let q = x + 1.6; q < x + b - 1.6; q += 2.5) if (r() < .42) R(g, k.col(r() < .85 ? "#ffcf8c" : "#ff9a8a", L[3] * (.4 + r() * .6)), q, y, 1, 1.3); x += b + r() * 3; } });
  const gaps = [], walls = ["#201b42", "#291e48", "#1b2146", "#2f2046"], run = (x, d) => { for (let i = 0; x > -5 && x < w + 5; i++) { const b = i % 3 === 2 ? 50 : 40 + r() * 22; if (i % 3 === 1 + (d < 0 ? 1 : 0)) gaps.push(d > 0 ? x : x - b); else shell(g, k, d > 0 ? x : x - b, d > 0 ? x + b : x, 79 + r() * 15, r, walls[Math.floor(r() * 4)]); x += d * b; } };
  run(cx + 36, 1); run(cx - 36, -1);
  gaps.forEach((x) => { k.glow(g, x + 25, 124, 34, "#ff9a62", .55); R(g, "#2a1a38", x - 1, 125.5, 62, 6); for (let i = 0; i < 9; i++) O(g, i % 2 ? "#fff0cc" : C, x + 19 + (i % 2) * 12 + i * .8 * (i % 2 ? 1 : -1), 124.6 + i * .55, .5 + i * .07); g.strokeStyle = N; g.lineWidth = .4; g.beginPath(); g.moveTo(x - 1, 100); g.quadraticCurveTo(x + 25, 114, x + 51, 100); g.stroke(); for (let i = 1; i < 11; i++) { const m = i / 11, y = 100 + 28 * m * (1 - m); O(g, k.col(A, .3), x - 1 + 52 * m, y + 1, 2.2); O(g, "#fff0cc", x - 1 + 52 * m, y + 1, .8); } });
  club(g, k, cx); for (let x = cx + 62; x < w; x += 97) lamp(g, k, x); for (let x = cx - 58; x > 0; x -= 97) lamp(g, k, x); };
const pals = (g, k, fx) => [[0, 34, .17, 1], [15, 31, .21, 0], [22.5, 35, .15, 0]].forEach((q) => { man(g, fx + q[0] - .7, 173, q[1], k.mix(A, "#a04a58", .35), .25, q[2], q[3]); man(g, fx + q[0], 173, q[1], "#0b0818", .25, q[2], q[3]); });
const paint = (g, W, H, u, k, c, s) => { const w = W / u, r = k.rng(48), cx = w * .33; city(g, w, k, r);
  R(g, "#241a36", 0, 130, w, 4.6); for (let x = 0; x < w; x += 6) R(g, "rgba(10,8,26,.4)", x, 130, .4, 4); R(g, "#0e0b1e", 0, 134.4, w, 50);
  // wet road: the street turned over, smeared downwards, then broken into ripples
  const y0 = 182 - H / u, f = s * u, m = cv(w, 9), n = m.getContext("2d"); n.translate(0, 9); n.scale(1, -1); n.drawImage(c, 0, (78 - y0) * f, c.width, 53 * f, 0, 0, w, 9); g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = .62; g.drawImage(m, 0, 134.4, w, 40);
  for (let y = 0; y < 34; y += .6) { g.globalAlpha = (.5 - y * .009) * (.55 + .45 * Math.sin(y * 2.3 + Math.sin(y) * 2)); g.drawImage(c, 0, (130.5 - y * 1.25 - y0) * f, c.width, f, Math.sin(y * 1.9) * (.3 + y * .07), 134.6 + y, w, .62); } g.restore();
  g.fillStyle = G(g, 134, 172, "rgba(10,8,28,0)", "rgba(9,8,26,.25)", "rgba(7,7,20,.8)"); g.fillRect(0, 134, w, 48); R(g, "#6d4258", 0, 134.2, w, .6); R(g, k.col("#0a0818", .7), 0, 134.8, w, 1.2);
  for (let i = 0, y = 137.5; i < 6; i++) { const h = 1.7 + i * .42; g.fillStyle = k.col("#ffe3c0", .42 - i * .03); g.beginPath(); g.moveTo(cx - 13 - i * 2.4, y); g.lineTo(cx + 13 + i * 2.6, y); g.lineTo(cx + 14 + i * 2.7, y + h); g.lineTo(cx - 14 - i * 2.5, y + h); g.fill(); y += h * 2.05; }
  for (let i = 0; i < w / 4; i++) R(g, k.col(r() < .7 ? "#ffd6a0" : C, .12 + r() * .25), r() * w, 138 + r() * 27, 1 + r() * 5, .4);
  // near kerb, two friends and one waving at the cab
  R(g, N, 0, 167, w, 20); R(g, k.col("#d98a70", .5), 0, 166.6, w, .6); const fx = w * .7; pals(g, k, fx);
  const P = w * .955; R(g, "#d98a70", P - 1.9, 60, .6, 120); R(g, N, P - 1.4, 40, 3, 140); g.fillStyle = N; g.beginPath(); g.roundRect(P - 9, 84, 8, 21, 2); g.fill(); O(g, "#ff7a72", P - 5, 88.4, 2.1); k.glow(g, P - 5, 88.4, 16, C, .6); O(g, "#1c1526", P - 5, 94.4, 2.1); O(g, "#1c1526", P - 5, 100.4, 2.1); };
const taxi = (k, f) => { const c = cv(112 * f, 40 * f), g = c.getContext("2d"); g.scale(f, f); const body = (dim) => { g.fillStyle = dim ? "#a8642e" : G(g, 5, 20, "#ffd27a", "#f2a23a", "#a4542c"); g.beginPath(); g.moveTo(7, 19); g.lineTo(6.4, 13.4); g.quadraticCurveTo(7, 11.4, 13, 11); g.quadraticCurveTo(17, 5, 21, 4.8); g.lineTo(31, 4.8); g.quadraticCurveTo(35, 5.4, 39, 11); g.quadraticCurveTo(48, 11.8, 49, 14); g.lineTo(49.4, 19); g.closePath(); g.fill(); };
  g.save(); g.globalAlpha = .4; g.translate(0, 43); g.scale(1, -1); body(1); g.restore(); g.fillStyle = "rgba(4,4,14,.75)"; g.beginPath(); g.ellipse(28, 22.4, 24, 1.8, 0, 0, 7); g.fill(); const q = g.createLinearGradient(49, 0, 108, 0); q.addColorStop(0, "rgba(255,238,190,.6)"); q.addColorStop(1, "rgba(255,226,170,0)"); g.fillStyle = q; g.beginPath(); g.moveTo(49, 14.4); g.lineTo(108, 17); g.lineTo(108, 27); g.lineTo(49, 17); g.fill();
  body(0); g.fillStyle = "#2a1a3a"; g.beginPath(); g.moveTo(15.4, 11); g.quadraticCurveTo(18, 6.6, 21, 6.3); g.lineTo(31, 6.3); g.quadraticCurveTo(33.6, 6.8, 36.6, 11); g.fill(); R(g, "#f2a23a", 25.4, 6, 1.2, 5); O(g, "#120b1e", 31, 9, 1.4); R(g, "rgba(255,190,140,.35)", 17.5, 9, 6, .7); for (let x = 9; x < 47; x += 2) R(g, x % 4 > 2 ? "#2a1a2a" : "#ffe3ae", x, 13.6, 2, 1.1); R(g, "#fff3c8", 23.6, 2.8, 5.2, 2); k.glow(g, 26, 3.6, 8, "#ffe2a0", .7); [15, 41].forEach((x) => { O(g, "#0a0714", x, 19, 3.7); O(g, "#b98a78", x, 19, 1.6); }); O(g, "#fffbe6", 48.4, 14.8, 1.2); k.glow(g, 48.6, 14.8, 10, "#fff0c0", .8); R(g, C, 6.2, 13.4, 1.4, 2.4); k.glow(g, 6.4, 14.6, 8, C, .8);
  g.globalCompositeOperation = "lighter"; g.fillStyle = G(g, 23, 40, "rgba(255,236,190,.4)", "rgba(255,220,160,0)"); g.fillRect(46, 23, 5, 17); g.fillStyle = G(g, 23, 40, "rgba(255,95,109,.4)", "rgba(255,95,109,0)"); g.fillRect(4.6, 23, 3.6, 17); g.globalCompositeOperation = "destination-out"; g.fillStyle = G(g, 25, 31.6, "rgba(0,0,0,0)", "#000"); g.fillRect(0, 25, 112, 20); return c; };
const side = (P, ax, ay, bx, by, s, c) => { const X = bx - ax, Y = by - ay, b = (...v) => { const o = []; for (let i = 0; i < 6; i += 2) { const n = v[i + 1] * s; o.push(ax + X * v[i] + Y * n, ay + Y * v[i] - X * n); } P.bezierCurveTo(...o); }; if (!s) return P.lineTo(bx, by); b(c * .45, -.02, c - .03, -.07, c - .08, .06); b(c - .125, .11, c - .16, .26, c, .26); b(c + .16, .26, c + .125, .11, c + .08, .06); b(c + .03, -.07, 1 - (1 - c) * .45, -.02, 1, 0); };
const build = (W, H, u, k, s) => { const key = W + "x" + H + "x" + s; if (mem[key]) return mem[key]; const w = W / u, hh = H / u, y0 = 182 - hh, f = s * u, c = cv(W * s, H * s), g = c.getContext("2d"), r = k.rng(7); g.scale(f, f); g.translate(0, -y0); paint(g, W, H, u, k, c, s);
  const n = Math.round(w / 30), cw = w / n, ch = 30, V = [], hs = [], vs = []; for (let j = 0; j < 6; j++) for (let i = 0; i <= n; i++) { V.push([i * cw + (i && i < n ? r() * 3 - 1.5 : 0), 32 + j * ch + (j && j < 5 ? r() * 3 - 1.5 : 0)]); hs.push([j && j < 5 ? (r() < .5 ? 1 : -1) : 0, .43 + r() * .14]); vs.push([i && i < n ? (r() < .5 ? 1 : -1) : 0, .43 + r() * .14]); }
  const L = [], cx = w * .33; for (let j = 0; j < 5; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, d = a + n + 1, P = new Path2D(), S = (p, q, e, o) => side(P, V[p][0], V[p][1], V[q][0], V[q][1], o ? -e[0] : e[0], o ? 1 - e[1] : e[1]); P.moveTo(V[a][0], V[a][1]); S(a, a + 1, hs[a]); S(a + 1, d + 1, vs[a + 1]); S(d + 1, d, hs[d], 1); S(d, a, vs[a], 1); P.closePath();
    const x = i * cw, y = 32 + j * ch, q = r(), an = r() * 6.28, m = 3.3 + r() * 1.5, ro = (r() < .5 ? -1 : 1) * (.035 + r() * .045), o = r() - .25 * Math.min(1, Math.abs(x + cw / 2 - cx) / 90); if (j && (i + j) % 2 && q < (Math.abs(x + cw / 2 - cx) < 40 && j < 4 ? .6 : .8)) L.push({ P, x, y, vx: V[a][0], vy: V[a][1], dx: Math.cos(an) * m, dy: Math.sin(an) * m * .8 - 1, ro, o }); }
  L.sort((a, b) => a.o - b.o).forEach((q, i) => { q.h = .035 + .85 * (i + 1) / L.length; });   // h: the moment it is home
  const B = cw + 32, E = 62, at = cv(B * f * Math.ceil(L.length / 4), E * f * 8), z = at.getContext("2d"), ln = (q, c, lw, d) => { z.save(); z.translate(d, d * 1.15); z.strokeStyle = c; z.lineWidth = lw; z.stroke(q.P); z.restore(); };
  L.forEach((q, i) => { q.sx = Math.floor(i / 4) * B * f; q.sy = (i % 4) * E * f; [0, 1].forEach((hole) => { z.save(); z.translate(q.sx, q.sy + hole * 4 * E * f); z.beginPath(); z.rect(0, 0, B * f, E * f); z.clip(); z.scale(f, f); z.translate(16 - q.x, 16 - q.y);
      if (!hole) { z.save(); z.shadowColor = "rgba(2,1,10,.8)"; z.shadowBlur = 4.5 * f; z.shadowOffsetX = .8 * f; z.shadowOffsetY = 2.2 * f; z.fillStyle = "#05050f"; z.fill(q.P); z.restore(); } z.clip(q.P);
      if (hole) { R(z, "#0b0811", 0, 0, w, 190); ln(q, "rgba(214,150,160,.3)", .9, -.4); } else { z.drawImage(c, 0, y0, w, hh); ln(q, "rgba(4,3,14,.5)", 1.1, -.5); ln(q, "rgba(255,228,204,.62)", 1, .45); } z.restore(); }); });   // lit from the upper left only
  const fr = cv(46 * f, 40 * f), e = fr.getContext("2d"); e.scale(f, f); e.translate(14 - w * .7, -136); pals(e, k, w * .7);
  return mem[key] = { c, L, at, fr, B, E, f, w, y0, hh, tx: taxi(k, f) }; };
const span = (v, m) => ((v % m) + m) % m;
SC["jigsaw"] = { cd: "radiohead-in-rainbows", song: /^jigsaw falling/i,
  back(g, W, H, u, k) { g.drawImage(build(W, H, u, k, Math.min(2.5, g.getTransform().a || 1)).c, 0, 0, W, H); },
  move(g, W, H, u, k, t, p) { const D = build(W, H, u, k, Math.min(2.5, g.getTransform().a || 1)), w = D.w, cx = w * .33, b = k.beat(t, 84), on = k.cl(p / .9, 0, 1); g.scale(u, u); g.translate(0, -D.y0);
    // everything that moves is an actor with a box, so a loose piece can carry its own slice of it
    const X = span(t * 46, w + 330) - 120, act = [[cx - 30, 88, cx + 30, 114, (g) => { for (let i = 0; i < 9; i++) { const q = cx + [-21, 0, 21][i % 3] + (Math.floor(i / 3) - 1) * 4.2, y = 101.6 - Math.abs(Math.sin((b.n + b.f) * Math.PI + i * .5)) * 1.7 + (i * 7 % 3) * .5; O(g, "#3a1236", q, y, 1.15); R(g, "#3a1236", q - 1.5, y + 1.3, 3, 106.9 - y - 1.3); } for (let i = 0; i < 12; i++) { const m = span(i - b.n - k.ease(b.f), 3); O(g, k.col("#fff2c8", .35 + .65 * Math.max(0, 1 - Math.min(m, 3 - m))), cx - 16.5 + i * 3, 111.6, .85); } }]];
    const nw = Math.ceil(w / 200) + 1; for (let i = 0; i < nw; i++) { const d = i % 2 ? -1 : 1, x = span(d * t * (4.2 + i * .7) + i * 151, w + 20) - 10; act.push([x - 5, 118, x + 5, 134, (g) => { R(g, "rgba(5,4,16,.45)", x - 2.2, 132.6, 4.4, .8); man(g, x, 133, 9.4, "#120a1e", Math.sin(t * 5 + i * 2), .15); }]); }
    act.push([X, 134, X + 112, 172, (g) => g.drawImage(D.tx, X, 134.6, 112, 40)]);
    const fx = w * .7, px = w * .955; if (X < fx + 32 && X + 112 > fx - 14) act.push([fx - 14, 136, fx + 32, 176, (g) => g.drawImage(D.fr, fx - 14, 136, 46, 40)]);
    if (X < px + 3 && X + 112 > px - 3) act.push([px - 2, 134, px + 2, 168, (g) => { R(g, "#d98a70", px - 1.9, 134, .6, 34); R(g, N, px - 1.4, 134, 3, 34); }]);
    for (let i = 0; i < w / 14; i++) { const x = span(i * 61.8 + Math.sin(t * .7 + i) * 3, w), y = 138 + (i * 7.3) % 26, a = .5 + .5 * Math.sin(t * (1.3 + i % 5 * .3) + i * 2.1); R(g, k.col(i % 4 ? "#ffd9a4" : "#ff8f8a", a * a * .5), x - 2 - a * 2, y, 4 + a * 4, .5); }
    act.forEach((a) => a[4](g)); const light = () => { k.glow(g, cx, 122, 62, A, .16 + .22 * on + .05 * b.hit); k.glow(g, cx, 146, 34, "#ff9a60", .1 + .2 * on);
    };
    // only the next three pieces stir; the ones that wait lie still in one cached layer. v runs 0 to 1 while a piece slides home, sinks in and settles; until 1.6 a glint runs round it and it melts into the picture
    const gap = .85 / D.L.length, sw = D.B * D.f, sh = D.E * D.f, first = D.L.findIndex((q) => p < q.h - 3.4 * gap), rest = first < 0 ? [] : D.L.slice(first), hole = (g, q) => g.drawImage(D.at, q.sx, q.sy + 4 * sh, sw, sh, q.x - 16, q.y - 16, D.B, D.E), put = (g, s) => { const q = s.q, x = q.x + D.B / 2 - 16, y = q.y + 15; g.translate(x + s.dx, y + s.dy); g.rotate(s.ro); g.scale(s.z, s.z); g.translate(-x, -y); g.globalAlpha = s.a; }, pic = (g, q) => g.drawImage(D.at, q.sx, q.sy, sw, sh, q.x - 16, q.y - 16, D.B, D.E);
    const carry = (q) => { const hit = act.filter((a) => a[0] < q.x + D.B - 24 && a[2] > q.x - 8 && a[1] < q.y + 38 && a[3] > q.y - 8); if (hit.length) { g.save(); g.clip(q.P); hit.forEach((a) => a[4](g)); g.restore(); } };
    if (rest.length) { if (D.n !== first) { D.n = first; const l = D.lay = D.lay || cv(D.c.width, D.c.height), z = l.getContext("2d"); z.setTransform(1, 0, 0, 1, 0, 0); z.clearRect(0, 0, l.width, l.height); z.scale(D.f, D.f); z.translate(0, -D.y0); rest.forEach((q) => hole(z, q)); rest.forEach((q) => { z.save(); put(z, { ...q, q, a: 1, z: 1.03 }); pic(z, q); z.restore(); }); }
      g.drawImage(D.lay, 0, D.y0, w, D.hh); rest.forEach((q) => { if (!act.some((a) => a[0] < q.x + D.B - 24 && a[2] > q.x - 8 && a[1] < q.y + 38 && a[3] > q.y - 8)) return; g.save(); put(g, { ...q, q, a: 1, z: 1.03 }); carry(q); g.restore(); }); }
    const S = (first < 0 ? D.L : D.L.slice(0, first)).map((q, i) => { const v = (p - q.h) / .014 + 1, st = Math.sin(Math.PI * k.cl((v - .72) / .28, 0, 1)), e = 1 - k.ease(v / .72) - .09 * st * st, l = 1 - k.ease((v - .6) / .3), o = l * k.ease((p - q.h + 3.4 * gap) / gap), j = b.hit * .1 * o; return { q, v, a: 1 - k.ease((v - 1) / .6), z: 1 + .03 * l, dx: q.dx * e * (1 - j) + Math.sin(t * .9 + i * 1.7) * .6 * o, dy: q.dy * e * (1 - j) + Math.cos(t * .7 + i * 2.3) * .6 * o, ro: q.ro * e + Math.sin(t * 1.1 + i) * .016 * o }; }).filter((s) => s.a > .004);
    S.forEach((s) => { if (s.v < 1) hole(g, s.q); });
    S.reverse().forEach((s) => { const q = s.q; g.save(); put(g, s); pic(g, q); carry(q);
      const m = k.cl((s.v - .8) / .8, 0, 1), n = Math.sin(m * Math.PI); if (n > .01) { g.globalAlpha = n * .85; g.strokeStyle = "#fff0d0"; g.lineWidth = .8; g.lineCap = "round"; g.setLineDash([16, 400]); g.lineDashOffset = -m * 60; g.stroke(q.P); g.setLineDash([]); g.globalAlpha = 1; k.glow(g, q.vx + 2, q.vy + 2, 9, "#ffe6b8", n * .8); g.fillStyle = k.col("#fff8e6", n); const X = q.vx + 2, Y = q.vy + 2, d = 3.4 * n; g.beginPath(); g.moveTo(X, Y - d); g.quadraticCurveTo(X, Y, X + d, Y); g.quadraticCurveTo(X, Y, X, Y + d); g.quadraticCurveTo(X, Y, X - d, Y); g.quadraticCurveTo(X, Y, X, Y - d); g.fill(); } g.restore(); });
    light(); } }; }
{
const TEAL = "#62ecd6", poly = (g, q, c) => { g.beginPath(); q.forEach((a, i) => i ? g.lineTo(a[0], a[1]) : g.moveTo(a[0], a[1])); g.closePath(); if (c) { g.fillStyle = c; g.fill(); } };
// one camera for the whole hall: metres in, pixels out
const geo = (W, H, u) => { const vx = W * .64, hy = H * .615, f = 195 * u, s = 7.5 * u, px = W * .27, Zp = 6.4, sp = f / Zp;
  const P = (X, Y, Z) => [vx + X * f / Z, hy + (1.6 - Y) * f / Z];
  const Q = (a, b, h) => { const X = a * .69 + b * .72 - 1.4, Z = Zp + a * .72 - b * .69; return [px + 1.4 * sp + X * f / Z, hy + (1.6 - h) * f / Z]; };   // piano space: a along the keys, b towards the player
  return { vx, hy, f, s, px, sp, P, Q, Xl: -W * .2 / s, Xr: W * .22 / s, n: Math.max(6, Math.round(W * .42 / (30 * u))) }; };
// every window pane, as a quad; m = -1 gives its mirror image in the floor
const panes = (G, m, cb) => { const { P, Xl, Xr, n } = G; let i, c, r;
  for (i = 0; i < 7; i++) for (c = 0; c < 5; c++) for (r = 0; r < 4; r++) { const z = 25.6 - i * 3.4 - c * .54, y = 2.4 + r * .95; cb([P(Xl, m * y, z), P(Xl, m * y, z - .47), P(Xl, m * (y + .86), z - .47), P(Xl, m * (y + .86), z)], r / 3, i * 31 + c * 7 + r); }
  const w = (Xr - Xl) / n, q = w * .74 / 4; for (i = 0; i < n; i++) for (c = 0; c < 4; c++) for (r = 0; r < 3; r++) { const x = Xl + w * (i + .13) + c * q, y = 3.7 + r * .75; cb([P(x, m * y, 26), P(x + q * .85, m * y, 26), P(x + q * .85, m * (y + .65), 26), P(x, m * (y + .65), 26)], r / 3, i * 17 + c * 5 + r + 300); } };
// window light: patches on the floor and the air between
const shafts = (g, G, k, h, a) => { const { P, Xl } = G; for (let i = 0; i < 6; i++) { const z = 25.6 - i * 3.4, e = z - 2.65, A = [P(Xl + 4.4, 0, z - 1), P(Xl + 4.4, 0, e - 1), P(Xl + 10.5, 0, e - 2.2), P(Xl + 10.5, 0, z - 2.2)];
  if (e < 3.5) continue; poly(g, A, k.col(h, a)); poly(g, [P(Xl, 6, z), P(Xl, 2.4, e), A[1], A[2], A[3]], k.col(h, a * .32)); } };
const sheet = (W, H, S) => { const c = document.createElement("canvas"); c.width = W * S; c.height = H * S; const g = c.getContext("2d"); g.scale(S, S); return [c, g]; };
const wide = (g, k, x, y, r, e, h, a) => { g.save(); g.translate(x, y); g.scale(e, 1); k.glow(g, 0, 0, r, h, a, false); g.restore(); };

const boxer = (g, Q) => (a0, a1, b0, b1, h0, h1, front, end, top) => { poly(g, [Q(a0, b0, h1), Q(a1, b0, h1), Q(a1, b1, h1), Q(a0, b1, h1)], top); poly(g, [Q(a0, b0, h0), Q(a0, b1, h0), Q(a0, b1, h1), Q(a0, b0, h1)], end); poly(g, [Q(a0, b1, h0), Q(a1, b1, h0), Q(a1, b1, h1), Q(a0, b1, h1)], front); };
function piano(g, G, u, k) { const { Q } = G, box = boxer(g, Q);
  const c = Q(0, .05, 0); wide(g, k, c[0] - 5 * u, c[1] - u, 32 * u, 1.35, "#03060d", .95); poly(g, [Q(-.8, .1, 0), Q(.8, .1, 0), Q(1, -1.5, 0), Q(-1.1, -1.4, 0)], "rgba(3,6,13,.5)");
  box(-.76, .76, -.32, .04, .05, 1.28, "#5a3320", "#26161a", "#a8683a"); box(-.8, .8, -.35, .08, 1.28, 1.33, "#c98647", "#4a2a20", "#dc9a55");
  poly(g, [Q(-.7, .05, .08), Q(.7, .05, .08), Q(.7, .05, .6), Q(-.7, .05, .6)], "#2b1819"); poly(g, [Q(-.62, .05, .14), Q(.62, .05, .14), Q(.62, .05, .36), Q(-.62, .05, .36)], "#3b211c");
  poly(g, [Q(-.66, .05, .9), Q(.66, .05, .9), Q(.66, .05, 1.22), Q(-.66, .05, 1.22)], "#7a4526"); poly(g, [Q(-.6, .05, .93), Q(.6, .05, .93), Q(.6, .05, 1.18), Q(-.6, .05, 1.18)], "#8f5530");
  poly(g, [Q(-.27, .12, .87), Q(-.02, .12, .87), Q(-.02, .06, 1.17), Q(-.27, .06, 1.17)], "#ffe9bf"); poly(g, [Q(.01, .12, .87), Q(.25, .12, .87), Q(.25, .06, 1.16), Q(.01, .06, 1.16)], "#f0cf98");
  [-.12, .12].forEach((a) => poly(g, [Q(a - .03, .16, .04), Q(a + .03, .16, .04), Q(a + .03, .04, .06), Q(a - .03, .04, .06)], "#d9a24e"));
  [.68, -.76].forEach((a) => box(a, a + .08, .3, .38, 0, .6, "#6b3d24", "#2b191b", "#6b3d24"));
  box(-.76, .76, .04, .4, .6, .71, "#8a5230", "#341d1c", "#1c1114"); poly(g, [Q(-.68, .12, .73), Q(.68, .12, .73), Q(.68, .39, .73), Q(-.68, .39, .73)], "#fff0cc");
  g.strokeStyle = "rgba(90,60,40,.45)"; g.lineWidth = .3 * u; g.beginPath(); for (let i = 0; i < 17; i++) { const a = -.64 + i * .08, q = Q(a, .12, .73), r = Q(a, .39, .73); g.moveTo(q[0], q[1]); g.lineTo(r[0], r[1]); } g.stroke();
  for (let i = 0; i < 16; i++) if (i % 7 != 2 && i % 7 != 6) { const a = -.625 + i * .08; poly(g, [Q(a, .12, .75), Q(a + .04, .12, .75), Q(a + .04, .27, .75), Q(a, .27, .75)], "#1a1013"); }
  box(.7, .77, .04, .4, .7, .86, "#a8683a", "#4a2a20", "#dc9a55"); box(-.77, -.7, .04, .4, .7, .86, "#a8683a", "#4a2a20", "#dc9a55");
  const s = Q(.02, .95, 0); wide(g, k, s[0], s[1], 11 * u, 1.7, "#03060d", .85); stool(g, Q, u); }
function stool(g, Q, u) { const box = boxer(g, Q); g.strokeStyle = "#23141a"; g.lineWidth = 1.3 * u; [[-.28, 1.08], [.3, 1.08], [-.28, .8], [.3, .8]].forEach((v) => { const a = Q(v[0], v[1], 0), b = Q(v[0] * .85, v[1], .44); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); });
  box(-.32, .34, .77, 1.12, .42, .5, "#6b3a26", "#2e1a1c", "#b56f42"); }

function build(W, H, u, k) { const G = geo(W, H, u), { P, hy, vx, s, Xl } = G, e = W / 390 / u, S = 2, d = sheet(W, H, S), c = sheet(W, H, S), n = sheet(W, H, S); let g = d[1];
  // morning
  k.sky(g, W, H, [[0, "rgba(190,170,190,.16)"], [.62, "rgba(238,190,170,.24)"], [1, "rgba(150,140,170,.12)"]]);
  panes(G, -1, (q, r) => poly(g, q, k.mix("#ffd9b8", "#c9cfe6", r, .13))); shafts(g, G, k, "#ffdcb8", .2);
  panes(G, 1, (q, r, i) => poly(g, q, k.mix(i % 11 ? "#ffe2c4" : "#dcb6a6", "#b9cbe8", r, .96)));
  for (let i = 0; i < 6; i++) { const q = P(Xl, 3.6, 24.2 - i * 3.4); k.glow(g, q[0], q[1], (16 + i * 9) * u, "#ffd9bd", .2, false); }
  // the far end awake: haze, lit wall, wet shine
  g = c[1]; wide(g, k, vx, hy - 8 * u, 118 * u, e * 1.25, "#1f9d9f", .72); wide(g, k, vx, hy + 9 * u, 60 * u, e * 1.5, "#58dcca", .5);
  const r = k.rng(48), y0 = hy + 12 * u; for (let i = 0; i < 150; i++) { const h = Math.pow(r(), 1.5), x = vx + (Math.floor(r() * 3) - 1) * W * .145 + (r() - .5) * 26 * u * e * (1 + h), w = (3 + r() * 13) * u * (1 + h); g.fillStyle = k.col(i % 3 ? "#59d9cb" : "#b8fff0", (1 - h) * .2); g.fillRect(x - w / 2, y0 + h * 44 * u, w, (.5 + h) * u); }
  // near things
  g = n[1]; piano(g, G, u, k); const x = W * .935, w = 13 * u, q = g.createLinearGradient(x, 0, x + w, 0); q.addColorStop(0, "#1c2840"); q.addColorStop(.18, "#0c1220"); q.addColorStop(1, "#060911"); g.fillStyle = "#04070d"; g.fillRect(x + w, 0, W, H); g.fillStyle = q; g.fillRect(x, 0, w, H); g.fillStyle = "#050810"; g.fillRect(x + 3.4 * u, 0, w - 6.8 * u, H); g.fillStyle = "#0b1120"; g.fillRect(x - 3 * u, H - 22 * u, W, 22 * u);
  g.fillStyle = "#24324d"; g.fillRect(x - 3 * u, H - 22 * u, w + 6 * u, .8 * u); for (let i = 0; i < 12; i++) { g.beginPath(); g.arc(x + 1.8 * u, H * .3 + i * 11 * u, .6 * u, 0, 7); g.arc(x + w - 1.8 * u, H * .3 + i * 11 * u, .6 * u, 0, 7); g.fill(); }
  const cs = (x, y, w, h) => { g.fillStyle = "#0a0f1b"; g.fillRect(x * u, H - y * u, w * u, h * u); g.fillStyle = "#6b4a34"; g.fillRect((x + w - .9) * u, H - y * u, .9 * u, h * u); g.fillRect(x * u, H - y * u, w * u, .7 * u); g.fillStyle = "#1d2638"; g.fillRect(x * u, H - (y - h * .36) * u, (w - 1) * u, .8 * u); g.fillStyle = "#4d4238"; g.fillRect((x + w * .6) * u, H - (y - h * .36 + 1.6) * u, 3 * u, 3.4 * u); };
  cs(-4, 58, 25, 22); cs(-4, 36, 37, 40);
  const bm = sheet(256, 64, 1), im = bm[1].createImageData(256, 64), bl = sheet(64, 64, 1);
  for (let y = 0; y < 64; y++) for (let x = 0; x < 256; x++) { const v = x / 255, w = 1.6 + v * 11, D = (y - 31.5) / w, a = Math.exp(-D * D) * Math.pow(1 - v, 1.5) * Math.min(1, x / 5) * (.5 + .5 / (1 + v * 5)), o = (y * 256 + x) * 4, z = Math.pow(1 - v, 5); im.data[o] = 84 + z * 120; im.data[o + 1] = 226 + z * 26; im.data[o + 2] = 210 + z * 34; im.data[o + 3] = a * 255; }
  bm[1].putImageData(im, 0, 0); k.glow(bl[1], 32, 32, 32, "#7fe6da", 1, false);
  return { G, d: d[0], c: c[0], n: n[0], bm: bm[0], bl: bl[0], cast: crowd(W, u, G, k), S }; }

let memo = {}; const M = (W, H, u, k) => { const id = W + "/" + H; if (!memo[id]) { if (Object.keys(memo).length > 2) memo = {}; memo[id] = build(W, H, u, k); } return memo[id]; };
// people: eleven joints in metres (x across, y up): hip neck head, elbow hand, elbow hand, knee foot, knee foot
const hx = (a, b, m) => "#" + [1, 3, 5].map((i) => { const p = parseInt(a.slice(i, i + 2), 16), q = parseInt(b.slice(i, i + 2), 16); return Math.round(p + (q - p) * Math.max(0, Math.min(1, m))).toString(16).padStart(2, "0"); }).join("");
const lerp = (a, b, m) => m <= 0 ? a : m >= 1 ? b : a.map((v, i) => v + (b[i] - v) * m);
const fig = (g, x, y, w, J, sw, look, rim) => { const X = (i) => x + J[i * 2] * w, Y = (i) => y - J[i * 2 + 1] * w, hx = X(0), hy = Y(0), nx = X(1), ny = Y(1), a = sw * w, b = (sw * .45 + .055) * w, L = (i, j) => { g.lineTo(X(i), Y(i)); g.lineTo(X(j), Y(j)); };
  g.lineWidth = (look & 1 ? .085 : .125) * w; g.beginPath(); g.moveTo(hx - .06 * w, hy); L(7, 8); g.moveTo(hx + .06 * w, hy); L(9, 10); g.stroke();
  g.lineWidth = .08 * w; g.beginPath(); g.moveTo(X(8) - .02 * w, Y(8)); g.lineTo(X(8) + (J[16] < J[0] ? -.07 : .07) * w, Y(8)); g.moveTo(X(10) - .02 * w, Y(10)); g.lineTo(X(10) + (J[20] < J[0] ? -.07 : .07) * w, Y(10)); g.moveTo(nx - a * .84, ny + .07 * w); L(3, 4); g.moveTo(nx + a * .84, ny + .07 * w); L(5, 6); g.moveTo(nx, ny + .03 * w); g.lineTo(X(2), Y(2)); g.stroke();
  const mx = (hx + nx) / 2, my = (hy + ny) / 2 + .05 * w, hem = look & 1 ? .4 : look & 8 ? .3 : .06, hw = b + (look & 1 ? .11 : look & 8 ? .06 : .02) * w; g.beginPath(); g.moveTo(nx - .04 * w, ny - .04 * w); g.quadraticCurveTo(nx - a, ny - .01 * w, nx - a, ny + .1 * w); g.quadraticCurveTo(mx - b * 1.05, my - .08 * w, mx - b, my); g.lineTo(hx - hw, hy + hem * w); g.lineTo(hx + hw, hy + hem * w); g.lineTo(mx + b, my); g.quadraticCurveTo(mx + b * 1.05, my - .08 * w, nx + a, ny + .1 * w); g.quadraticCurveTo(nx + a, ny - .01 * w, nx + .04 * w, ny - .04 * w); g.closePath();
  const px = X(2), py = Y(2); g.moveTo(px + .1 * w, py); g.ellipse(px, py, .1 * w, .125 * w, 0, 0, 6.29); if (look & 2) { g.moveTo(px - .12 * w, py - .02 * w); g.quadraticCurveTo(px, py - .2 * w, px + .12 * w, py - .02 * w); g.lineTo(px + .13 * w, py + .25 * w); g.lineTo(px - .13 * w, py + .25 * w); } if (look & 4) { g.moveTo(px + .06 * w, py - .15 * w); g.arc(px, py - .15 * w, .06 * w, 0, 6.29); } g.fill();
  if (rim) { g.strokeStyle = rim; g.lineWidth = Math.max(.5, .024 * w); g.beginPath(); g.ellipse(px, py, .1 * w, .125 * w, 0, 3.5, 5.6); g.moveTo(nx - a, ny + .06 * w); g.quadraticCurveTo(nx - a * .9, ny - .01 * w, nx - .07 * w, ny - .03 * w); g.stroke(); } };
// ways of dancing; x counts beats, v is the person, d the side they turn to
const pose = (type, x, v, d) => { const am = type == 5 ? .35 : .75 + v * .5, S = Math.sin(3.14159 * x) * am, b = (.5 - .5 * Math.cos(6.28319 * x)) * am, lean = [0, 0, -.04 * d, .1 * d, .07 * d, 0, .05 * S, 0][type], hx = S * .05, hy = .91 - b * .035, n = lean - S * .02, y = hy + .5 - b * .01, st = .1 + v * .07 + (type == 3 ? .07 : 0), l = Math.max(0, S) * .06, r = Math.max(0, -S) * .06;
  const A = [[-.3, -.28, -.17 + S * .07, -.4 + S * .09, .3, -.28, .17 + S * .07, -.4 - S * .09], [-.3, .07, -.2 + S * .11, .38, .29, .1, .24 + S * .11, .42], [-.3, -.3, -.13, -.5, .28, .08, .3 + S * .08, .42], [.04, -.33, .3, -.18 + S * .08, .22, -.3, .4, -.3 - S * .08], [.02, -.3, .38, -.22, .3, -.16, .52, -.05 + S * .04], [-.24, -.32, -.22, -.58, .27, -.31, .2, -.14], [-.38, -.14 + S * .06, -.66, .02 - S * .13, .38, -.14 - S * .06, .66, .02 + S * .13], [-.27, -.1, -.13, .16, .3, -.3, .24, -.5]][type], q = d < 0 && type > 1 && type != 6 ? [-A[4], A[5], -A[6], A[7], -A[0], A[1], -A[2], A[3]] : A;
  return [hx, hy, n, y, n + lean * .5 + S * .035, y + .2 - b * .01, n + q[0], y + q[1], n + q[2], y + q[3], n + q[4], y + q[5], n + q[6], y + q[7], (hx - st) / 2 - .05 - b * .02, .47 + l, -st, .04 + l, (hx + st) / 2 + .05 + b * .02, .47 + r, st, .04 + r]; };
const step = (ph, am, side) => { const c = Math.sin(ph) * am, l = Math.max(0, Math.cos(ph)) * am, r = Math.max(0, -Math.cos(ph)) * am, y = .92 - Math.abs(c) * .025; return [0, y, .01 * side, y + .5, .015 * side, y + .7, -.23 - c * .04, y + .2, -.22 - c * .13 * side, y - .06, .23 + c * -.04, y + .2, .22 - c * .13 * side, y - .06, -.06 + c * .1 * side, .48 + l * .05, -.08 + c * .2 * side, .04 + l * .1, .06 - c * .1 * side, .48 + r * .05, .08 - c * .2 * side, .04 + r * .1]; };
// little groups of friends: place across, depth, when they come, then [dx, dz, dance, other dance, side, look]
const GROUPS = [[.16, 21.4, .17, [[-.75, .3, 0, 2, 1, 0], [.1, 0, 6, 1, 1, 3], [.95, .5, 3, 0, -1, 8]]], [-.74, 20.6, .23, [[-.36, 0, 4, 4, 1, 8], [.52, .1, 4, 4, -1, 3]]], [.84, 19.6, .29, [[-.7, .5, 5, 0, 1, 4], [.2, 0, 1, 6, 1, 0], [1.05, .7, 3, 2, -1, 1]]], [.47, 14.2, .35, [[-.42, 0, 2, 1, 1, 5], [.6, .7, 3, 0, -1, 8]]], [-.47, 17.2, .44, [[-.6, 0, 6, 0, 1, 2], [.35, .8, 1, 2, -1, 0]]], [-.03, 16.4, .54, [[0, 0, 0, 6, 1, 1], [.85, .5, 2, 3, -1, 8]]],
  [-.94, 21.8, .2, [[0, 0, 5, 0, 1, 8], [.8, .3, 3, 0, -1, 4]]], [-.53, 21.6, .27, [[-.7, 0, 1, 0, 1, 0], [.1, .4, 2, 6, -1, 3], [.9, 0, 0, 1, 1, 8]]], [.42, 20.8, .32, [[-.36, 0, 4, 4, 1, 0], [.52, 0, 4, 4, -1, 1]]], [.66, 16.8, .39, [[-.5, 0, 0, 1, 1, 2], [.4, .6, 6, 2, 1, 0]]], [.23, 14.8, .48, [[-.5, 0, 3, 1, 1, 5], [.45, .5, 1, 0, 1, 8]]], [-.2, 21.2, .36, [[0, 0, 2, 0, -1, 0], [.8, .5, 5, 5, -1, 3]]]];
const crowd = (W, u, G, k) => { const r = k.rng(21), out = []; GROUPS.slice(0, W / u > 600 ? 12 : 6).forEach((q, i) => q[3].forEach((m, j) => out.push({ X: q[0] * W * .165 / G.s + m[0] * 1.1, Z: q[1] + m[1], at: q[2] + j * .009, a: m[2], b: m[3], d: m[4], look: m[5], v: r(), h: .92 + r() * .14 - (m[5] & 1 ? .05 : 0), lag: r() * .16, from: q[0] < 0 ? -1 : 1, i: i * 3 + j }))); return out.sort((a, b) => b.Z - a.Z); };

SC["my-old-ways"] = { cd: "tame-impala-deadbeat", song: /^my old ways/i,
back(g, W, H, u, k) { const G = geo(W, H, u), { P, Xl, Xr, vx, hy, s, px } = G, r = k.rng(7), e = W / 390 / u; let i;
  k.sky(g, W, H, [[0, "#070b16"], [.4, "#0e1629"], [1, "#0b1120"]]);
  let q = g.createLinearGradient(0, 0, W * .44, 0); q.addColorStop(0, "#131c33"); q.addColorStop(1, "#1d2b49"); poly(g, [P(Xl, 7, 26), P(Xl, 0, 26), P(Xl, 0, 4), P(Xl, 7, 4)], q);
  poly(g, [P(Xl, 7, 26), P(Xr, 7, 26), P(Xr, 0, 26), P(Xl, 0, 26)], "#1a2744"); poly(g, [P(Xr, 7, 26), P(Xr, 7, 10), P(Xr, 0, 10), P(Xr, 0, 26)], "#111a30");
  g.strokeStyle = "rgba(5,9,18,.3)"; g.lineWidth = .4 * u; g.beginPath(); for (i = 1; i < 15; i++) { const a = P(Xl, i * .16, 4), b = P(Xl, i * .16, 26), c = P(Xr, i * .16, 26), d = P(Xr, i * .16, 10); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(c[0], c[1]); g.lineTo(d[0], d[1]); } g.stroke();
  q = g.createLinearGradient(0, hy + 10 * u, 0, H); q.addColorStop(0, "#22304f"); q.addColorStop(.4, "#18233c"); q.addColorStop(1, "#0b111f"); poly(g, [P(Xl, 0, 26), P(Xr, 0, 26), P(Xr, 0, 3), P(Xl, 0, 3)], q);
  g.strokeStyle = "rgba(6,10,20,.55)"; g.lineWidth = .6 * u; g.beginPath(); for (i = Math.ceil(Xl / 3); i * 3 < Xr; i++) { const a = P(i * 3, 0, 26), b = P(i * 3, 0, 3); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); } for (i = 0; i < 7; i++) { const a = P(Xl, 0, 24 - i * 3.4), b = P(Xr, 0, 24 - i * 3.4); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); } g.stroke();
  for (i = 0; i < 70 * e; i++) { g.fillStyle = k.col(i % 2 ? "#5a75a8" : "#050914", .05 + r() * .1); const y = r(); g.fillRect(r() * W, hy + (14 + y * 56) * u, (8 + r() * 40) * u * (.4 + y), (.4 + y * .8) * u); }
  panes(G, -1, (a) => poly(g, a, "rgba(96,132,205,.07)")); shafts(g, G, k, "#7f9fe0", .085);
  panes(G, 1, (a, h, n) => poly(g, a, n % 13 == 5 ? "#1b2a4b" : k.mix("#5474b4", "#263a6c", h * .9 + (n % 5) * .05)));
  for (i = 0; i < 8; i++) { const z = 26 - i * 3.4, w = .28; poly(g, [P(Xl + w, 0, z), P(Xl + w, 7, z), P(Xl, 7, z - .5), P(Xl, 0, z - .5)], "#0d1527"); poly(g, [P(Xl, 6.7, z), P(Xr, 6.7, z), P(Xr, 7, z), P(Xl, 7, z)], "#0a1120"); if (i < 4) poly(g, [P(Xr - w, 0, z), P(Xr - w, 7, z), P(Xr, 7, z - .5), P(Xr, 0, z - .5)], "#0a1122"); }
  // the rig, asleep at the far end
  const a = P(-W * .17 / s * 1.05, 0, 23), b = P(W * .185 / s * 1.05, 0, 23), t = P(0, 5.2, 23)[1], h = 3 * u; g.strokeStyle = "#070c18"; g.lineWidth = .8 * u; g.beginPath(); g.rect(a[0], t, b[0] - a[0], h); for (let x = a[0]; x < b[0] - h; x += h) { g.moveTo(x, t); g.lineTo(x + h, t + h); g.lineTo(x + h, t); } [a[0], b[0] - h].forEach((x) => { g.rect(x, t, h, a[1] - t); for (let y = t; y < a[1] - h; y += h) { g.moveTo(x, y); g.lineTo(x + h, y + h); } }); g.stroke();
  g.fillStyle = "#070c17"; [a[0] + 5 * u, b[0] - 14 * u].forEach((x) => { g.fillRect(x, a[1] - 17 * u, 9 * u, 17.5 * u); }); g.fillRect(vx - 11 * u, a[1] - 9 * u, 22 * u, 9 * u); g.fillStyle = "#17233c"; [a[0] + 9.5 * u, b[0] - 9.5 * u].forEach((x) => [13.4, 8.4, 3.6].forEach((y) => { g.beginPath(); g.arc(x, a[1] - y * u, 1.9 * u, 0, 7); g.fill(); }));
  // the one warm bulb
  wide(g, k, px + 8 * u, hy - 4 * u, 86 * u, 1.15, "#d98a45", .3); g.save(); g.translate(px + 8 * u, hy + 50 * u); g.scale(1, .24); k.glow(g, 0, 0, 84 * u, "#ffb765", .8, false); g.restore(); },

move(g, W, H, u, k, t, p) { const m = M(W, H, u, k), { G, S } = m, { P, Q, vx, hy, px, sp, f } = G, e = W / 390 / u, B = k.beat(t, 125), soft = .5 + .5 * Math.cos(B.f * 6.283), club = k.ease((p - .1) / .45), dawn = k.ease((p - .38) / .6), lum = club * (.9 + .1 * soft) * (1 - dawn * .22); let i;
  g.lineCap = g.lineJoin = "round";
  if (dawn > .01) { g.globalAlpha = dawn * .95; g.drawImage(m.d, 0, 0, W, H); }
  g.globalCompositeOperation = "lighter"; if (club > .01) { g.globalAlpha = lum; g.drawImage(m.c, 0, 0, W, H); } g.globalAlpha = 1;
  // light in haze: three lamps, each a broad breath of light with a few soft beams inside, and a pool where it lands
  const oy = P(0, 5, 23)[1], ray = (x, a, L, w, al) => { g.save(); g.translate(x, oy); g.rotate(a); g.globalAlpha = k.cl(al, 0, 1); g.drawImage(m.bm, 0, -w / 2, L, w); g.restore(); }, blob = (x, y, rx, ry, al) => { if (al < .004) return; g.globalAlpha = k.cl(al, 0, 1); g.drawImage(m.bl, x - rx, y - ry, rx * 2, ry * 2); };
  for (i = 0; i < 3; i++) { const x = vx + (i - 1) * W * .145, on = lum * k.ease((p - [.24, .12, .34][i]) / .2), L = 112 * u * Math.pow(e, .3); blob(x, oy, 8 * u, 8 * u, .2 + on * .42); if (on < .01) continue;
    const mid = 1.571 + (1 - i) * .26 + Math.sin(t * .21 + i * 2.1) * .24; ray(x, mid, L * 1.05, 150 * u, .38 * on);
    for (let j = 0; j < 3; j++) { const a = mid + (j - 1) * (.44 + .1 * Math.sin(t * .15 + i)) + Math.sin(t * .27 + j * 2.4 + i) * .07, y = hy + (19 + j * 4) * u; ray(x, a, L, 30 * u, on * (.4 + .13 * Math.sin(t * .5 + j * 2 + i * 1.3))); blob(x + (y - oy) / Math.tan(a), y, 25 * u, 4.6 * u, on * .3); } }
  // haze rolling along the floor
  if (club > .02) for (i = 0; i < 5; i++) { const c = (i * .2 + t * .006) % 1; blob(vx + (c - .5) * W * .52, hy + (11 + i % 3 * 4) * u, 54 * u * Math.sqrt(e), 8.5 * u, .2 * lum * Math.sin(c * 3.1416)); } g.globalAlpha = 1;
  g.globalCompositeOperation = "source-over";
  // the player: stands up, steps out past the stool, strolls back to the others and joins in
  const X_ = t * 125 / 60, rise = k.ease((p - .404) / .009), out = k.ease((p - .413) / .01), gl = k.cl((p - .421) / .095, 0, 1), go = gl * gl * (3 - 2 * gl), P0 = Q(.95 * out, .5, 0), Z1 = 6.4 + .95 * out * .72 - .345, X1 = (P0[0] - vx) * Z1 / f, Zp = Z1 + go * (18.4 - Z1), Xp = X1 + (-W * .038 / G.s - X1) * go, pw = f / Zp;
  const player = () => { const q = P(Xp, 0, Zp), n = Math.sin(t * 1.05) * (1 - rise), N3 = (v) => { const o = []; v.forEach((c) => { const z = Q(c[0], c[1], c[2]), y = Q(0, .5, 0); o.push((z[0] - y[0]) / sp, (y[1] - z[1]) / sp); }); return o; }; let J;
    if (go <= 0) { const mid = Math.sin(rise * 3.1416) * .1, sit = N3([[0, .93, .5], [0, .8 - n * .015, 1.06], [0, .74 - n * .03, 1.26 - Math.abs(n) * .01], [-.3, .68, .76], [-.3 + Math.sin(t * 1.7) * .06, .33, .8], [.28, .66, .78], [.3 + n * .05, .33, .8], [-.12, .5, .52], [-.12, .4, .05], [.12, .5, .52], [.12, .45, .05]]), up = N3([[0, .58, .92], [0, .56 - mid, 1.42], [0, .54 - mid * 1.5, 1.62], [-.26, .6, 1.12], [-.25, .5, .87], [.26, .6, 1.12], [.25, .5, .87], [-.1, .5, .49], [-.1, .5, .04], [.1, .5, .49], [.1, .5, .04]]); J = lerp(sit, up, rise); }
    const ph = (out * .95 + go * 13) * 4.4, am = k.cl(Math.max(4 * out * (1 - out), Math.min(go * 30, (1 - go) * 14)), 0, 1); if (out > 0) J = lerp(J || step(ph, am, 1), step(ph, am, 1 - go * .6), go > 0 ? 1 : k.ease(out * 2)); J = lerp(J, lerp(pose(0, X_, .5, 1), pose(1, X_, .5, 1), k.ease((p - .6) / .02) * k.ease(Math.sin(t * .3) + .6)), k.ease((go - .95) / .05));
    if (out > 0) { const l = 2.2 * Math.min(1, go * 5), a = P(Xp, 0, Math.max(4.2, Zp - l)), h = pw; g.fillStyle = "#03070f"; g.globalAlpha = .45 * out; g.beginPath(); g.ellipse(q[0], q[1], .3 * h, .07 * h, 0, 0, 7); g.fill(); g.globalAlpha = .22 * club * Math.min(1, go * 5); g.beginPath(); g.moveTo(q[0] - .15 * h, q[1]); g.lineTo(a[0] - .24 * h, a[1]); g.quadraticCurveTo(a[0], a[1] + .1 * h, a[0] + .24 * h, a[1]); g.lineTo(q[0] + .15 * h, q[1]); g.fill(); g.globalAlpha = 1; }
    g.fillStyle = g.strokeStyle = hx(hx("#10131f", "#0a2029", go), "#1c2436", dawn * go); fig(g, q[0], q[1], pw, J, .19, 0, go < .5 ? k.col("#ffb566", .95 * (1 - go * 2)) : k.col("#ffc98a", (go - .5) * .9));
    if (rise > .2 && go < .4) { g.globalAlpha = k.ease((rise - .2) / .8); stool(g, Q, u); g.globalAlpha = 1; } };
  // the others wander in and find their friends; far ones sink into the haze
  let put = Zp <= 9; if (club > .01) m.cast.forEach((c) => { if (!put && Zp > c.Z) { player(); put = true; } const a = k.cl((p - c.at) / .034, 0, 1), E = a * (2 - a), w = f / c.Z * c.h; if (a <= 0) return; const q = P(c.X + (1 - E) * 4.5 * c.from, 0, c.Z), x = X_ - c.lag, al = k.ease(a * 3), far = k.cl((c.Z - 13) / 9, 0, 1);
    let J = lerp(pose(c.a, x, c.v, c.d), pose(c.b, x, c.v, c.d), c.a == c.b ? 0 : k.ease(Math.sin(t * (.17 + c.v * .1) + c.i * 1.9) * 1.6 + .5)); if (a < 1) J = lerp(step((1 - E) * 19, 1, -c.from), J, k.ease((a - .8) / .2));
    g.fillStyle = "#04101a"; g.globalAlpha = al * .3; g.beginPath(); g.ellipse(q[0], q[1] + .02 * w, .34 * w, .07 * w, 0, 0, 7); g.fill(); g.globalAlpha = al * .2; g.beginPath(); g.ellipse(q[0], q[1] + .5 * w, .17 * w, .55 * w, 0, 0, 7); g.fill();
    g.globalAlpha = al; g.fillStyle = g.strokeStyle = hx(hx("#06131d", "#0f3c48", far), hx("#1a2133", "#46586a", far), dawn * .85); fig(g, q[0], q[1], w, J, c.a == 3 || c.a == 4 ? .13 : .175, c.look, c.Z < 18.5 ? k.col(TEAL, .6 * lum * al) : 0); g.globalAlpha = 1; }); if (!put) player();
  const near = (x, w) => g.drawImage(m.n, x * S, 0, w * S, H * S, x, 0, w, H), cut = Math.round(px + 60 * u), rx = Math.floor(W * .9); near(0, cut); near(rx, W - rx);
  if (club > .01) { g.fillStyle = k.col(TEAL, .4 * lum); g.fillRect(W * .935, 0, .9 * u, H); }
  if (Zp <= 9) player();
  // bulb on its cord, dust in its light
  const bx = px + 8 * u + Math.sin(t * .8) * 1.1 * u, by = hy - 27 * u, w = 1 - dawn * .35, fl = .96 + .04 * Math.sin(t * 2.3) * Math.sin(t * 3.7); g.strokeStyle = "#04070d"; g.lineWidth = .8 * u; g.beginPath(); g.moveTo(px + 8 * u, 0); g.lineTo(bx, by - 5 * u); g.stroke(); g.fillStyle = "#0a0d14"; g.fillRect(bx - 1.3 * u, by - 6 * u, 2.6 * u, 3.6 * u);
  k.glow(g, bx, by, 46 * u, "#ffab55", .5 * w * fl); k.glow(g, bx, by, 12 * u, "#ffd58c", .9 * fl); g.fillStyle = "#fff3d2"; g.beginPath(); g.arc(bx, by, 2.5 * u, 0, 7); g.fill();
  for (i = 0; i < 14; i++) { const a = (i * .377 + t * .011 * (1 + i % 3)) % 1, x = px + 8 * u + Math.sin(i * 2.4 + t * .13) * (8 + a * 34) * u; g.fillStyle = k.col("#ffdca6", .5 * Math.sin(a * 3.14) * w); g.fillRect(x, by + (4 + a * 62) * u, .9 * u, .9 * u); } } };
}
{
  const INK = "#0d0717", ACID = "#dfe97c", cache = {}, TAU = Math.PI * 2, B = 60 / 163;
  const hash = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7 + 9.2) * 43758.5453; return x - Math.floor(x); };
  const poly = (g, c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fill(); };
  // the plan of the street, shared by both layers
  const plan = (W, H, u) => {
    const key = W + "x" + H + "x" + u; if (cache[key]) return cache[key]; for (const o in cache) delete cache[o];
    const base = H - 44 * u, lx = W * .335, r = skitRng(77), P = { base, lx, houses: [], wins: [], lamps: [], gaps: [lx + 21 * u], things: [] };
    for (let i = -3; i < 4; i++) { const x = lx + i * 292 * u; if (x > 20 * u && x < W - 20 * u) P.lamps.push({ x, a: i ? .62 : 1, i }); }
    const add = (x, w, lean, n, d) => P.houses.push({ x, w, d, lean: Math.max(-.4, Math.min(.4, lean)), fl: n % 3 === 1 ? 3 : 2, up: r() * 5, gable: n % 2 === 0, tone: n % 4, s: r() * 1e6 | 0 });
    let x = lx - 1 * u, n = 0; while (x > -20 * u) { const w = 41 + r() * 13; x -= w * u; add(x, w, .2 - n * .075 + (n > 2 ? (r() - .5) * .3 + .16 : 0), n + 1, n & 4 ? -1 : 1); x -= 1.5 * u; n++; if (n % 4 === 0) { P.gaps.push(x - 17 * u); x -= 34 * u; } }
    x = lx + 45 * u; n = 0; while (x < W + 10 * u) { const w = 42 + r() * 13; add(x, w, -.2 + n * .1 + (n > 2 ? (r() - .5) * .34 - .28 : 0), n, n & 4 ? 1 : -1); x += (w + 1.5) * u; n++; if (n % 4 === 0) { P.gaps.push(x + 18 * u); x += 36 * u; } }
    P.houses.sort((a, b) => Math.abs(b.x - lx) - Math.abs(a.x - lx));
    for (const h of P.houses) { h.q = (a, b) => [h.x + (a - h.lean * b + (b < -18 ? (b + 18) * h.lean * -.5 : 0)) * u, base + b * u]; h.top = -(h.fl === 3 ? 49 : 35) - h.up; }
    for (let i = -3; i < 4; i++) [[-96, 14, 5, 9], [-47, 11, 4, 8], [31, 13, 4, 8], [70, 11, 4, 8], [77, 14, 6, 7], [118, 12, 4, 8]].forEach((o) => { const X = lx + (i * 292 + o[0]) * u; if (X > -9 * u && X < W + 9 * u) P.things.push({ x: X, y: base + o[1] * u, w: o[2], h: o[3], l: i, k: o[2] }); });
    return cache[key] = P; };
  const skitRng = (h) => () => { h = (h * 16807 + 11) % 2147483647; return h / 2147483647; };
  const gust = (t) => .5 + .5 * Math.cos(t * .8);   // the same gusts push leaves, lantern, tree and roofs
  const swing = (t, p) => (.17 * Math.sin(t * TAU / (B * 4)) + .07 * Math.sin(t * 1.7)) * (.7 + p * .9) + p * .13 * gust(t), waver = (t, p) => .82 - .08 * p + (.12 + .04 * p) * Math.sin(t * 2.3) * Math.sin(t * .9 + 1) + .04 * Math.sin(t * 4.1);

  const house = (g, h, P, u, k) => { const r = k.rng(h.s), q = h.q, w = h.w, L = P.lamps.reduce((a, b) => Math.abs(b.x - h.x - w * u / 2) < Math.abs(a.x - h.x - w * u / 2) ? b : a), side = L.x > h.x + w * u / 2 ? 1 : 0;
    const wall = ["#4a3360", "#53405c", "#3d3458", "#574a58"][h.tone], beam = "#1c1028", roof = ["#2a1a3d", "#231a38"][h.tone & 1], T = h.top;
    const R = (c, a, b, d, e) => poly(g, c, [q(a, b), q(a + d, b), q(a + d, b + e), q(a, b + e)]);
    const line = (a, b, c, d, s, col) => { const A = q(a, b), C = q(c, d); g.strokeStyle = col || beam; g.lineWidth = s * u; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(C[0], C[1]); g.stroke(); };
    // chimney, roof
    const cx = w * (.2 + r() * .55), rh = h.gable ? 23 : 15; R("#30203f", cx, T - rh - 5, 6, rh); R("#1a1026", cx - .8, T - rh - 6.4, 7.6, 1.8); R("#3b2a48", cx + .8, T - rh - 9, 1.7, 3); R("#3b2a48", cx + 3.4, T - rh - 8.4, 1.7, 2.4);
    if (h.gable) { const m = w * (.44 + r() * .12); poly(g, wall, [q(-1, T), q(m, T - rh + 2), q(w + 1, T)]); line(-5, T + 2.5, m, T - rh, 2.6, roof); line(w + 5, T + 2.5, m, T - rh, 2.6, roof); line(-4, T + .8, m, T - rh - 1.4, .5, k.col("#a9b56a", .4)); line(m, T - rh + 3, m, T, 1.2); line(m - w * .25, T - 9, m + w * .25, T - 9, 1.1); }
    else { poly(g, roof, [q(-5, T + 1.5), q(3, T - rh), q(w - 5, T - rh - 2), q(w + 5, T + 1.5)]); for (let j = 1; j < 5; j++) for (let i = 0; i < w - 2; i += 2.6) { const y = T - rh + j * 3; line(i + (j & 1), y, i + (j & 1) + 1.7, y + .3, .5, k.col("#6d6a80", .16 + r() * .25)); } line(3, T - rh, w - 5, T - rh - 2, .7, k.col("#a9b56a", .4)); }
    // walls, floor by floor, each one jutting over the last
    R("#1a1026", -4, -20, w + 8, 20); R("#3a2b4a", 0, -18, w, 18); for (let y = -16; y < 0; y += 2.6) for (let i = 1; i < w - 3; i += 4.4) if (r() > .5) R(k.col("#6b5870", .12 + r() * .2), i + (y * 3 % 2), y, 3.6, 1.7);
    R(wall, -2, T, w + 4, -T - 18); for (let i = 0; i < 9; i++) R(k.col("#120a1c", .1), r() * w * .8, T + r() * (-T - 24), 3 + r() * 7, 1 + r() * 4);
    for (let f = 1; f < h.fl; f++) { const y0 = -18 - (f - 1) * 15, y1 = Math.max(T, y0 - 15), c = Math.max(2, Math.round(w / 15)), s = w / c; line(-2.6, y0, w + 2.6, y0, 1.9); line(-2, y1, w + 2, y1, 1.3); g.globalAlpha = .4; line(-2, y0 + 2, w + 2, y0 + 2, 2.2, "#07030d"); g.globalAlpha = 1;
      for (let i = 0; i <= c; i++) line(i * s, y0, i * s, y1, 1.1); const b = r() * c | 0; line(b * s, y0, b * s + 3.4, y1, .8); line((b + 1) * s, y0, (b + 1) * s - 3.4, y1, .8);
      for (let i = 0; i < c; i++) win(g, h, P, u, k, (i + .5) * s - 2.9 + (r() - .5), y0 - 11.8 + r(), 5.8, 8.2); }
    if (h.gable) win(g, h, P, u, k, w * .5 - 2.2, T - 7.6, 4.2, 5.4);
    // door and shop window
    const d = r() > .5 ? 5 : w - 13, o = d < 9 ? 1 : 0; R(beam, d - 1, -14, 9, 14); R(["#3f4a38", "#4b2c4c"][h.tone & 1], d, -13, 7, 13); R(beam, d + 3.3, -13, .5, 13); R("#c9cf7c", d + 5.4, -6.5, .8, .8); R("#5a4c62", d - 1.6, -1.3, 10.2, 1.3);
    win(g, h, P, u, k, o ? 18 : 6, -13, 8, 8); if (w > 44) win(g, h, P, u, k, o ? 31 : 18, -13, 8, 8);
    line(side ? w + 1.4 : -1.4, -19, side ? w + 1.4 : -1.4, T + 1, .7, k.col(ACID, .5)); };
  const win = (g, h, P, u, k, x, y, w, hh) => { const q = h.q, e = [q(x, y), q(x + w, y), q(x + w, y + hh), q(x, y + hh)]; if (e[0][0] < -8 * u) return;
    poly(g, "#1c1028", [q(x - 1, y - 1), q(x + w + 1, y - 1), q(x + w + 1, y + hh + 1), q(x - 1, y + hh + 1)]); poly(g, "#181428", e); poly(g, k.col("#8fa06a", .2), [q(x, y), q(x + w * .7, y), q(x, y + hh * .6)]); poly(g, "#75657a", [q(x - 1.4, y + hh + .6), q(x + w + 1.4, y + hh + .6), q(x + w + 1.4, y + hh + 1.5), q(x - 1.4, y + hh + 1.5)]);
    P.wins.push({ e, d: h.d, c: q(x + w / 2, y + hh / 2), w: w * u, h: hh * u, i: P.wins.length, m: [q(x + w / 2, y), q(x + w / 2, y + hh), q(x, y + hh * .45), q(x + w, y + hh * .45)] }); };

  // one hurrying stranger: feet at x,y
  const man = (g, x, y, s, st, sp, c) => { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = g.fillStyle = c; g.lineCap = "round"; g.lineWidth = 1.5; const a = Math.sin(st) * (1 + sp * 2.2);
    g.beginPath(); g.moveTo(0, -7); g.lineTo(a * .6 + .5, -3.4); g.lineTo(a, -.3); g.moveTo(0, -7); g.lineTo(-a * .4 + .5, -3.5); g.lineTo(-a, -.3); g.stroke();
    g.rotate(.05 + sp * .11); g.beginPath(); g.moveTo(-1.5, -13.4); g.quadraticCurveTo(.4, -14.6, 1.9, -13); g.quadraticCurveTo(2.5, -9, 2.2, -4.6); g.lineTo(-2.4 - sp * 2.2, -4 - Math.sin(st * 2) * .5); g.quadraticCurveTo(-1.9, -9, -1.5, -13.4); g.fill();
    g.beginPath(); g.arc(.5, -15.3, 1.55, 0, TAU); g.fill(); g.fillRect(-2, -16.5, 5, .8); g.fillRect(-.9, -18.4, 2.8, 2.2); g.restore(); };
  const walk = (t, p, W, u) => { const D = W / u + 60, c = (((t * 15 + p * p * 500 + W / u * .36) / D) % 1 + 1) % 1, m = Math.round(D / 150), z = c * TAU * m; return { x: (c - Math.sin(z) / (TAU * m) * .9) * D * u - 30 * u, sp: (1 - Math.cos(z) * .9) / 1.9 }; };

  SC["paranoid"] = { cd: "black-sabbath-paranoid", song: /^paranoid(\s*[-(\[].*)?$/i,
    back(g, W, H, u, k) { const P = plan(W, H, u), b = P.base, r = k.rng(5); P.wins.length = 0;
      k.sky(g, W, H, [[0, "#0f0819"], [.3, "#23143a"], [.5, "#4a4550"], [.68, "#8f9c55"], [.78, "#b3bb62"], [1, "#2a1b3a"]]);
      for (let i = 0; i < W / u / 16; i++) { const x = r() * W, y = b - (48 + r() * 40) * u; g.fillStyle = k.col(r() > .5 ? "#2b1a42" : "#7d8a52", .13); g.beginPath(); g.ellipse(x, y, (30 + r() * 50) * u, (2 + r() * 5) * u, -.06, 0, TAU); g.fill(); }
      // far town, two depths: roof planes, a lit side toward the lamp, mist between
      [["#6d7852", "#a9b466", "#4d5650", 34, 20, "#c3cc78"], ["#403a52", "#7d8a58", "#28213c", 19, 18, "#9ba65e"]].forEach((f, j) => { const hz = g.createLinearGradient(0, b - (j ? 40 : 60) * u, 0, b); hz.addColorStop(0, f[0]); hz.addColorStop(.85, f[1]);
        for (let x = -10 * u; x < W; ) { const w = (12 + r() * 12) * u, h = (f[3] + r() * f[4]) * u, l = (r() - .5) * 8 * u, kind = r(), sd = x + w / 2 < P.lx + 20 * u ? 1 : 0, y = b - h, A = x + l, Z = A + w, line = (c, a, X, Y, X2, Y2, lw) => { g.strokeStyle = k.col(c, a); g.lineWidth = lw * u; g.beginPath(); g.moveTo(X, Y); g.lineTo(X2, Y2); g.stroke(); };
          const cx = A + w * (.2 + r() * .5); g.fillStyle = f[2]; g.fillRect(cx, y - 11 * u, 2.2 * u, 11 * u); g.fillRect(cx - .5 * u, y - 11.6 * u, 3.2 * u, 1 * u);
          poly(g, hz, [[x, b], [A, y], [Z, y], [x + w, b]]); poly(g, k.col(f[2], .38), sd ? [[x, b], [A, y], [A + w * .4, y], [x + w * .4, b]] : [[x + w * .6, b], [A + w * .6, y], [Z, y], [x + w, b]]);
          if (kind > .88 && !j) { const m = A + w * .5; poly(g, f[2], [[A - .8 * u, y], [m - 1.5 * u, y - 12 * u], [m + 1 * u, y - 27 * u], [m + 2.4 * u, y - 12 * u], [Z + .8 * u, y]]); line(f[5], .7, sd ? Z : A, y, m + (sd ? 2.2 : -1.3) * u, y - 12 * u, .6); line(f[5], .7, m + (sd ? 2.2 : -1.3) * u, y - 12 * u, m + 1 * u, y - 26 * u, .6); }
          else if (kind > .45) { const m = A + w * .5, Y = y - w * .52; poly(g, hz, [[A, y + u], [m, Y], [Z, y + u]]); line(f[2], 1, A - 1.4 * u, y + 1 * u, m, Y, 1.9); line(f[2], 1, Z + 1.4 * u, y + 1 * u, m, Y, 1.9); line(f[5], .75, sd ? Z + 1.2 * u : A - 1.2 * u, y, m, Y - .9 * u, .5); }
          else { const Y = y - (6 + r() * 4) * u; poly(g, f[2], [[A - 1.6 * u, y + .8 * u], [A + 2.5 * u, Y], [Z - 2 * u, Y - .8 * u], [Z + 1.6 * u, y + .8 * u]]); line(f[5], .65, A + 2.5 * u, Y, Z - 2 * u, Y - .8 * u, .6); for (let q = 1; q < 3; q++) line(f[5], .2, A + (2.5 - q * 1.2) * u, Y + q * 2.3 * u, Z - (2 - q * 1.1) * u, Y + (q * 2.3 - .6) * u, .4); }
          for (let q = 0; q < 3; q++) { const X = A + w * (.18 + q * .26), Y = y + (4 + (q & 1) * 7) * u, on = r() > .62; g.fillStyle = on ? k.col("#f0ee9c", .8) : k.col(f[2], .55); g.fillRect(X, Y, 1.7 * u, 2.6 * u); } x += w * .94; }
        const m = g.createLinearGradient(0, b - 48 * u, 0, b); m.addColorStop(0, k.col("#aab567", 0)); m.addColorStop(1, k.col("#b4be6c", j ? .2 : .5)); g.fillStyle = m; g.fillRect(0, b - 48 * u, W, 48 * u); });
      P.gaps.forEach((x) => { for (let i = 0; i < 9; i++) { const y = b - i * 2.1 * u, w = (17 - i * 1.35) * u, X = x + i * i * .12 * u; g.fillStyle = k.mix("#3b3048", "#8d9960", i / 9, 1); g.fillRect(X - w, y - 2.1 * u, w * 2, 2.2 * u); g.fillStyle = k.col("#d6df88", .5 - i * .04); g.fillRect(X - w, y - 2.1 * u, w * 2, .5 * u); } });
      // houses on two sheets (blocks that lean right, blocks that lean left), lit by the lamps alone; `move` lays them down
      const s = g.getTransform().a || 1, sheet = (w, h) => { const cv = document.createElement("canvas"); cv.width = Math.ceil(w * s); cv.height = Math.ceil(h * s); const c = cv.getContext("2d"); c.scale(s, s); return c; }, top = b - 92 * u; P.fs = s; P.top = top;
      P.rows = [1, -1].map((d) => { const c = sheet(W, 93 * u); c.translate(0, -top); P.houses.forEach((h) => h.d === d && house(c, h, P, u, k)); c.globalCompositeOperation = "source-atop"; let q = c.createLinearGradient(0, b - 72 * u, 0, b); q.addColorStop(0, k.col("#160b26", .5)); q.addColorStop(.6, k.col("#160b26", .16)); q.addColorStop(1, k.col("#160b26", .42)); c.fillStyle = q; c.fillRect(0, 0, W, H);
        P.lamps.forEach((l) => { const x = l.x + 9 * u, y = b - 38 * u; q = c.createRadialGradient(x, y, 0, x, y, 125 * u); q.addColorStop(0, k.col("#cfdc5e", .5 * l.a)); q.addColorStop(.3, k.col("#a5b548", .28 * l.a)); q.addColorStop(1, k.col("#6b7a35", 0)); c.fillStyle = q; c.fillRect(0, 0, W, H); }); return c.canvas; });
      // pavement, kerb, wet cobbles
      g.fillStyle = "#33263f"; g.fillRect(0, b, W, 10 * u); g.fillStyle = "#1d132a"; g.fillRect(0, b + 10 * u, W, H); g.fillStyle = k.col("#07030d", .5); g.fillRect(0, b, W, 1.6 * u);
      const lit = (x, y) => P.lamps.reduce((m, l) => Math.max(m, l.a * Math.exp(-Math.pow((x - l.x - 9 * u) / (62 * u), 2) - Math.pow((y - b - 9 * u) / (30 * u), 2))), 0);
      for (let x = 0; x < W; x += 11 * u) { g.fillStyle = k.col("#120a1c", .55); g.fillRect(x + r() * 3 * u, b + 1.5 * u, .6 * u, 7 * u); }
      for (let x = 0; x < W; x += 6 * u) { g.fillStyle = k.mix("#4a3b55", "#d3dd74", lit(x, b + 9 * u) * .8, 1); g.fillRect(x, b + 8.6 * u, 5.7 * u, .9 * u); g.fillStyle = "#110a1b"; g.fillRect(x, b + 9.5 * u, 6 * u, 1.8 * u); }
      for (let y = b + 12 * u, d = 2; y < H; y += d * u, d += .42) for (let x = -r() * 6 * u; x < W; ) { const w = (d * 1.7 + r() * d * .5) * u, m = lit(x, y); g.fillStyle = k.mix("#2b1e3a", "#a9b552", m * .8 + r() * .07, .95); g.beginPath(); g.ellipse(x + w / 2, y + d * .5 * u, w * .44, d * .4 * u, 0, 0, TAU); g.fill(); g.fillStyle = k.mix("#5a4c6a", "#f0f5a8", m, .25 + m * .5); g.fillRect(x + w * .28, y + d * .2 * u, w * .4, .5 * u); x += w; }
      // lamp posts, barrels, crates and bollards
      P.lamps.forEach((l) => { g.fillStyle = k.col("#07030d", .5); g.beginPath(); g.ellipse(l.x, b + 6.5 * u, 6 * u, 1.4 * u, 0, 0, TAU); g.fill(); });
      { const g = sheet(24 * u, 74 * u), x = 8 * u, y = 72 * u; poly(g, INK, [[x - 2.6 * u, y], [x - 1.1 * u, y - 9 * u], [x - 2.2 * u, y - 58 * u], [x - .6 * u, y - 58 * u], [x + 1.2 * u, y - 9 * u], [x + 2.8 * u, y]]); g.fillRect(x - 2.2 * u, y - 10 * u, 4.4 * u, 1.3 * u); g.fillRect(x - 3 * u, y - 45 * u, 3.6 * u, 1 * u);
        g.strokeStyle = INK; g.lineWidth = 1.4 * u; g.beginPath(); g.moveTo(x - 1.4 * u, y - 57 * u); g.bezierCurveTo(x - 1 * u, y - 67 * u, x + 9 * u, y - 67 * u, x + 9 * u, y - 58 * u); g.stroke(); g.lineWidth = .8 * u; g.beginPath(); g.arc(x + 2.4 * u, y - 57 * u, 3 * u, 2.6, 6.6); g.stroke(); g.fillStyle = k.col(ACID, .55); g.fillRect(x + .2 * u, y - 52 * u, .5 * u, 42 * u); P.post = g.canvas; }
      P.things.forEach((o) => { const x = o.x, y = o.y, w = o.w * u, h = o.h * u, d = P.lx + (o.l * 292 + 9) * u > x ? 1 : -1; g.fillStyle = k.col("#05020a", .6); g.beginPath(); g.ellipse(x, y, w * .75, 1.3 * u, 0, 0, TAU); g.fill();
        if (o.k === 4) { poly(g, "#150c20", [[x - w * .42, y], [x - w * .3, y - h], [x + w * .3, y - h], [x + w * .42, y]]); g.beginPath(); g.arc(x, y - h, w * .36, 0, TAU); g.fill(); } else { poly(g, "#38263f", [[x - w * .5, y], [x - w * .55, y - h], [x + w * .55, y - h], [x + w * .5, y]]); g.fillStyle = "#170d20"; [.2, .78].forEach((f) => g.fillRect(x - w * .54, y - h * f, w * 1.08, .7 * u)); }
        g.fillStyle = k.col(ACID, .6); g.fillRect(x + d * w * .38 - .3 * u, y - h * .95, .7 * u, h * .85); });
      // near frame: a wall corner on the left, bare tree and railings on the right
      const fr = P.frame = document.createElement("canvas"); fr.width = W * s; fr.height = H * s; const G = g; g = fr.getContext("2d"); g.scale(s, s);
      poly(g, "#090411", [[0, 0], [21 * u, b - 74 * u], [13 * u, b - 30 * u], [15 * u, b - 29 * u], [10 * u, H], [0, H]]);
      g.strokeStyle = g.fillStyle = "#090411"; g.lineCap = "round"; const br = (x, y, a, l, w) => { const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + X) / 2 + (r() - .5) * l * .4, (y + Y) / 2, X, Y); g.stroke(); if (w > .55 * u) { br(X, Y, a - .15 - r() * .5, l * .78, w * .66); br(X, Y, a + .2 + r() * .5, l * .7, w * .58); } };
      br(W - 9 * u, H, -1.62, 46 * u, 6.5 * u); br(W - 10 * u, b - 2 * u, -2.5, 20 * u, 3 * u);
      for (let x = W - 6 * u, i = 0; x > W - 92 * u; x -= 7 * u, i++) { const y = H - (27 - i * .5) * u, l = (r() - .5) * 3 * u; poly(g, "#090411", [[x - .7 * u, H], [x + l - .6 * u, y], [x + l, y - 3 * u], [x + l + .6 * u, y], [x + .7 * u, H]]); } poly(g, "#090411", [[W, H - 23 * u], [W - 94 * u, H - 17 * u], [W - 94 * u, H - 15.6 * u], [W, H - 21.4 * u]]);
      const m = P.glow = document.createElement("canvas"); m.width = m.height = 128; k.glow(m.getContext("2d"), 64, 64, 64, "#d9e66a", 1, false);
      // sprites: every lit window, one onlooker, a bank of cloud, the dark at both ends
      const list = P.wins = P.wins.filter((w) => w.c[0] < W + 9 * u && w.c[0] > -9 * u), C = 32 * u, row = 12, at = sheet(C * row, C * Math.ceil(list.length / row)); list.forEach((w, i) => { const sx = (i % row) * C, sy = (i / row | 0) * C, e = w.e, warm = hash(i, 5); w.i = i; w.sx = sx * s; w.sy = sy * s; at.save(); at.beginPath(); at.rect(sx, sy, C, C); at.clip(); at.translate(sx + C / 2 - w.c[0], sy + C / 2 - w.c[1]); const R = C / 2; at.globalAlpha = .34; at.drawImage(m, w.c[0] - R, w.c[1] - R, C, C); at.globalAlpha = 1;
        poly(at, k.mix("#e3c358", "#cfdd62", warm, .96), e); poly(at, k.col("#fbf3a6", .3), [[e[0][0] + w.w * .34, e[0][1]], [e[1][0] - w.w * .34, e[1][1]], [e[2][0] - w.w * .34, e[2][1]], [e[3][0] + w.w * .34, e[3][1]]]); at.globalAlpha = .5; poly(at, "#8a7434", [e[0], [e[0][0] + w.w * .34, e[0][1]], e[3]]); poly(at, "#8a7434", [e[1], [e[1][0] - w.w * .34, e[1][1]], e[2]]); at.globalAlpha = 1; at.strokeStyle = "#1c1028"; at.lineWidth = .7 * u; const q = w.m; at.beginPath(); at.moveTo(q[0][0], q[0][1]); at.lineTo(q[1][0], q[1][1]); at.moveTo(q[2][0], q[2][1]); at.lineTo(q[3][0], q[3][1]); at.stroke(); at.restore(); }); P.atlas = at.canvas; P.cell = C;
      const f = sheet(20, 20); f.fillStyle = "#1a0f26"; f.beginPath(); f.arc(10, 5, 4.8, 0, TAU); f.fill(); f.beginPath(); f.ellipse(10, 20, 9.6, 10.4, 0, Math.PI, TAU); f.fill(); P.face = f.canvas;
      const cl = sheet(W, 50 * u); for (let i = 0; i < W / u / 26; i++) { const x = r() * W, y = (14 + r() * 24) * u, R = (34 + r() * 40) * u, z = r() > .4; [-W, 0, W].forEach((o) => { cl.save(); cl.translate(x + o, y); cl.scale(1, .16); const q = cl.createRadialGradient(0, 0, 0, 0, 0, R); q.addColorStop(0, k.col(z ? "#160b24" : "#6f7a4c", z ? .85 : .5)); q.addColorStop(.6, k.col(z ? "#160b24" : "#6f7a4c", z ? .4 : .2)); q.addColorStop(1, k.col(z ? "#160b24" : "#6f7a4c", 0)); cl.fillStyle = q; cl.fillRect(-R, -R, R * 2, R * 2); cl.restore(); }); } P.cloud = cl.canvas;
      const dk = document.createElement("canvas"); dk.width = 256; dk.height = 1; const dg = dk.getContext("2d"), q = dg.createLinearGradient(0, 0, 256, 0), F = P.lx / W; q.addColorStop(0, k.col("#07030f", .85)); q.addColorStop(F * .6, k.col("#07030f", 0)); q.addColorStop(Math.min(.8, F + .3), k.col("#07030f", 0)); q.addColorStop(1, k.col("#07030f", .85)); dg.fillStyle = q; dg.fillRect(0, 0, 256, 1); P.dark = dk; },

    move(g, W, H, u, k, t, p) { const P = plan(W, H, u), b = P.base; if (!P.dark) return; const E = k.ease(p), late = .3 + p * .75, sw = swing(t, p), sl = swing(t - late, p), wv = waver(t, p), go = t + .5 * Math.sin(t * .8) + 50 * p * p, me = walk(t, p, W, u);
      const halo = (x, y, r, a) => { g.globalAlpha = k.cl(a, 0, 1); g.drawImage(P.glow, x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };
      // the houses, leaning in further as the song goes on; lights come and go softly, and more and more somebody looks out
      const beats = t / B, open = .16 + .76 * E, watch = .25 + .7 * E, lean = .085 * E + .012 * p * Math.sin(t * .8 - .6), seen = k.ease((me.x + 30 * u) / (30 * u)) * k.ease((W + 30 * u - me.x) / (30 * u)), C = P.cell, S = P.fs;
      [1, -1].forEach((d, j) => { g.save(); g.transform(1, 0, -d * lean, 1, d * lean * b, 0); g.drawImage(P.rows[j], 0, P.top, W, P.rows[j].height / S);
        for (const w of P.wins) { if (w.d !== d) continue; const per = 20 + (hash(w.i, 1) * 5 | 0) * 4, z = beats / per + hash(w.i, 2) * 9, n = Math.floor(z), s = (z - n) * per * B, on = (j) => k.cl((open - hash(w.i, j)) * 10 + .5, 0, 1), a0 = on(n - 1), a = k.cl(a0 + (on(n) - a0) * k.ease(s / 1.5), 0, 1); if (a < .02) continue;
          g.globalAlpha = a; g.drawImage(P.atlas, w.sx, w.sy, C * S, C * S, w.c[0] - C / 2, w.c[1] - C / 2, C, C);
          const look = k.cl((watch - hash(w.i, n + 40)) * 8 + .5, 0, 1) * k.ease((s - 1) / 1.1) * k.ease((per * B - s - .1) / 1) * a; if (look < .02) continue; const f = (me.x - w.c[0]) / (45 * u), x = w.c[0] + ((hash(w.i, n) - .5) * .2 + .36 * seen * f / (1 + f * f)) * w.w, y = w.e[2][1], hw = Math.min(w.w * .32, w.h * .3), hh = w.h * (.56 + .08 * E); g.globalAlpha = k.cl(look, 0, 1); g.drawImage(P.face, x - hw, y - hh, hw * 2, hh); }
        g.restore(); });
      // the stranger's shadow on the walls, always a moment behind him, and growing
      const near = (x) => P.lamps.reduce((a, l) => Math.abs(l.x - x) < Math.abs(a.x - x) ? l : a);
      const cast = (d, al) => { const q = walk(t - d, p, W, u), l = near(q.x), lx = l.x + 9 * u, off = (q.x - lx) / u, f = al * l.a * k.ease((135 - Math.abs(off)) / 60); if (f < .02) return; man(g, lx + off * 1.32 * u + swing(t - d, p) * -14 * u, b + .5 * u, u * (2.05 + 1.15 * E + Math.abs(off) * .004), q.x / u * .42, q.sp, k.col("#0b0516", f)); };
      g.globalCompositeOperation = "source-atop"; if (p > .5) cast(late * 2.1, .32 * k.ease((p - .5) / .25)); cast(late, .6);
      // cloud racing behind the roofs
      g.globalCompositeOperation = "destination-over"; g.globalAlpha = .25 + .7 * E; const cx = (go * 7 * u) % W, ch = P.cloud.height / S, cy = b - 108 * u; g.drawImage(P.cloud, cx, cy, W, ch); g.drawImage(P.cloud, cx - W, cy, W, ch); g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
      // long shadows on the stones swing late too
      const ray = (x, y, w, L, len, a) => { const dx = x - L[0], dy = y - L[1], d = Math.hypot(dx, dy) || 1, X = dx / d, Y = dy / d, e = len * u; for (let i = 1; i < 3; i++) { const f = e * i / 2, w2 = w * (1 + i * .5); poly(g, k.col("#080310", a), [[x - w * .5, y], [x + X * f - w2 * .3, y + Y * f - w2 * .18], [x + X * f + w2 * .3, y + Y * f + w2 * .22], [x + w * .5, y + .8 * u]]); } };
      g.globalCompositeOperation = "lighter"; for (const l of P.lamps) { g.save(); g.translate(l.x + (9 + sw * 26) * u, b + 13 * u); g.scale(1, .24); halo(0, 0, 72 * u, .42 * wv * l.a); g.restore(); } g.globalCompositeOperation = "source-over";
      for (const o of P.things) { const L = [P.lx + (o.l * 292 + 9 + sl * 62) * u, b - 9 * u]; ray(o.x, o.y, o.w * u, L, (30 + Math.abs(o.x - L[0]) / u * .35) * (1 + 1.1 * E), .4 + .14 * E); }
      for (const l of P.lamps) ray(l.x, b + 6 * u, 3.4 * u, [l.x + 9 * u, b + (1 + sl * 14) * u], 58 + 62 * E, .38 + .12 * E);
      g.fillStyle = k.col("#05020a", .5); g.beginPath(); g.ellipse(me.x, b + 5 * u, 4 * u, 1 * u, 0, 0, TAU); g.fill(); man(g, me.x, b + 5 * u, u * 1.02, me.x / u * .42, me.sp, "#0a0513");
      // lanterns
      for (const l of P.lamps) { g.drawImage(P.post, l.x - 8 * u, b - 66 * u, P.post.width / S, P.post.height / S); g.save(); g.translate(l.x + 9 * u, b - 52 * u); g.rotate(-sw - l.i * .05); g.scale(u, u); halo(0, 8, 74, .46 * wv * l.a); halo(0, 8, 24, .55 * wv * l.a); g.fillStyle = INK; g.fillRect(-.4, -1, .8, 4); poly(g, k.col("#fbfcd2", .8 + .2 * wv), [[-3.4, 5], [3.4, 5], [2.2, 12], [-2.2, 12]]); poly(g, INK, [[-4.6, 5.2], [-1.2, 2], [1.2, 2], [4.6, 5.2]]); g.fillStyle = INK; g.fillRect(-2.7, 12, 5.4, 1.2); g.fillRect(-.3, 5, .6, 7); g.restore(); }
      // the dark closes in from both ends; the near tree bends with the gusts
      g.globalAlpha = .55 * E; g.drawImage(P.dark, 0, 0, W, H); g.globalAlpha = 1; g.drawImage(P.frame, 0, 0, 24 * u * S, H * S, 0, 0, 24 * u, H);
      const bend = (.008 + .05 * E) * gust(t - .3) + .004 * (1 + Math.sin(t * 3.1)) * p; g.save(); g.transform(1, 0, -bend, 1, bend * H, 0); g.drawImage(P.frame, (W - 125 * u) * S, 0, 125 * u * S, H * S, W - 125 * u, 0, 125 * u, H); g.restore();
      // leaves tearing past in gusts
      const N = Math.round(W / u / 11); for (let i = 0; i < N; i++) { const a = k.cl((.35 + p * .8 - i / N) * 8, 0, 1); if (a <= 0) continue; const z = hash(i, 11), v = 70 + 90 * z, D = W + 40 * u, x = (hash(i, 12) * D + go * v * u) % D - 20 * u, hop = Math.abs(Math.sin(go * (1.6 + z) + i)), y = b + (4 + hash(i, 13) * 26) * u - hop * (8 + hash(i, 14) * 44) * u, L = near(x), m = Math.exp(-Math.pow((x - L.x) / (80 * u), 2)) * L.a, s = (1.5 + z * 1.5) * u, fl = Math.cos(go * 9 + i * 2);
        g.save(); g.translate(x, y); g.rotate(go * (3 + z * 3) + i); g.scale(1, .25 + .75 * Math.abs(fl)); g.fillStyle = k.mix("#1a0f26", "#d9d860", .15 + m * .8, a * .92); g.beginPath(); g.moveTo(-s, 0); g.quadraticCurveTo(0, -s * .9, s * 1.2, 0); g.quadraticCurveTo(0, s * .9, -s, 0); g.fill(); g.restore(); } } };
}
{
  // all lengths below are in units of u: the scene scales the canvas first
  let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.round(w * q); c.height = Math.round(h * q); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  // wooden beach chair seen from behind, feet at 0,0
  const chair = (g, k, lit) => {
    const wd = ["#2b2440", "#7a4a48", "#cc8350"][lit], dk = ["#1c172e", "#4d2f42", "#74403f"][lit], hi = ["#6a5f8c", "#ffd590", "#fff0bc"][lit];
    g.fillStyle = dk; g.fillRect(-9, -12, 2, 9); g.fillRect(7, -12, 2, 9); g.fillRect(-11, -14, 22, 3.4);
    for (const s of [-1, 1]) { g.fillStyle = dk; g.beginPath(); g.moveTo(s * 11, -20); g.lineTo(s * 13.4, -20); g.lineTo(s * 14, 0); g.lineTo(s * 11.6, 0); g.fill(); g.fillStyle = wd; g.fillRect(s > 0 ? 10 : -15.5, -21.4, 5.5, 2); g.fillStyle = hi; g.fillRect(s > 0 ? 10 : -15.5, -21.6, 5.5, .6); }
    for (let i = -2; i <= 2; i++) { const top = -37 + i * i * .75, x = i * 4.5; g.fillStyle = wd; g.beginPath(); g.moveTo(i * 4 - 1.7, -9); g.lineTo(x - 1.9, top + 1.4); g.quadraticCurveTo(x, top - 1.2, x + 1.9, top + 1.4); g.lineTo(i * 4 + 1.7, -9); g.fill(); g.strokeStyle = hi; g.lineWidth = .6; g.globalAlpha = lit ? 1 : .55; g.beginPath(); g.moveTo(x - 1.6, top + 1); g.quadraticCurveTo(x, top - 1.2, x + 1.8, top + 1.2); g.lineTo(i * 4 + 1.6, -9); g.stroke(); g.globalAlpha = 1; }
    g.fillStyle = dk; g.fillRect(-10.4, -29, 20.8, 2); g.fillRect(-9.6, -14.6, 19.2, 2); g.fillStyle = hi; g.globalAlpha = .45; g.fillRect(-10.4, -29.2, 20.8, .5); g.globalAlpha = 1;
  };
  const son = (g, body, y, x) => { g.fillStyle = body; g.beginPath(); g.moveTo(-9, -22); g.lineTo(-9.4, -36 + y); g.quadraticCurveTo(-9, -40.6 + y, -2.4, -41.8 + y); g.lineTo(2.4, -41.8 + y); g.quadraticCurveTo(9, -40.6 + y, 9.4, -36 + y); g.lineTo(9, -22); g.fill(); g.beginPath(); g.ellipse(x, -46.4 + y * 1.5, 3.7, 4.5, x * .08, 0, 7); g.fill(); g.fillRect(-1.6 + x * .4, -44 + y, 3.2, 4); };
  // storm bank: three layers of puffs, d = -1 left half, 1 right half. The underside climbs towards x 0, so two halves drawn apart open like an arch.
  // Dark and lit share one outline. Lit: rim, then the same outline pushed away from the sun in ever deeper colours, so the light wraps each puff.
  const bank = (g, k, w, hy, d, lit) => {
    const r = k.rng(d > 0 ? 31 : 8), ox = d < 0 ? w : 40, L = lit ? [["#6a4a7c", "#b06a8c"], ["#523c6c", "#8f5782"], ["#372b56", "#6b4574"]] : [["#4a4070", "#8a7fac"], ["#352d56", "#5f5586"], ["#231d3e", "#3f3664"]];
    L.forEach((c, j) => { const base = hy - 10 - j * 11, B = [], x0 = j * 9;
      for (let x = x0; x < w + 10; x += 4 + r() * 7) { const f = Math.max(0, 1 - (x - x0) / 96), up = Math.pow(f, 1.6) * 58, q = 3.5 + r() * r() * 9, y = base - up - q * .5 + Math.sin(x * .05 + j * 2.1) * 2.4 + Math.sin(x * .023 + j * 3.7 + d) * 4 * (1 - f); B.push([x, y, q * 1.7, q * .75]); if (r() < .6) B.push([x + 3 - r() * 6, y + q * .5, q * .7, q * .4]); B.push([x + 9, y - 8, 13, 9]); }
      const M = make(w + 40, hy, 2, (o) => { o.translate(ox, 0); o.beginPath(); o.moveTo(d * (x0 + 70), -30); B.forEach((b) => o.lineTo(d * (b[0] + 5), b[1] - 2)); o.lineTo(d * (w + 40), -30); o.fill(); B.forEach((b) => { o.beginPath(); o.ellipse(d * b[0], b[1], b[2], b[3], 0, 0, 7); o.fill(); }); });
      const all = (o) => o.fillRect(-w - 40, -30, 2 * w + 80, hy + 60), puffs = (o) => { for (let n = 0; n < w / 5; n++) { const x = d * (x0 + 8 + r() * w), y = base - r() * 34 - 6, q = 6 + r() * 12, dk = r() < .6; o.save(); o.translate(x, y); o.scale(1.9, .7); k.glow(o, 0, 0, q, dk ? c[0] : c[1], dk ? .75 : .32, false); o.restore(); } };
      const grad = (o, a, b, st) => { const e = o.createLinearGradient(...a, ...b); st.forEach((v) => e.addColorStop(v[0], v[1])); o.fillStyle = e; all(o); };
      const c2 = make(w + 40, hy, 2, (o) => { o.translate(ox, 0); o.drawImage(M, -ox, 0, w + 40, hy); o.globalCompositeOperation = "source-atop";
        if (!lit) { grad(o, [0, base - 40], [0, base + 5], [[0, c[0]], [.5, k.mix(c[0], c[1], .15)], [1, k.mix(c[0], c[1], .75)]]); puffs(o); o.globalCompositeOperation = "destination-out"; grad(o, [0, 0], [d * 60, 0], [[0, "#000"], [1, "rgba(0,0,0,0)"]]); return; }
        // rim: gold low and near the sun, rose higher up, lost in violet far away
        grad(o, [0, base - 46], [0, base + 4], [[0, "#8a5a8c"], [.35, "#d9788a"], [.75, "#ffab78"], [1, "#ffd596"]]); grad(o, [d * (x0 + 50), 0], [d * (x0 + 230), 0], [[0, k.col(c[1], 0)], [1, k.col(c[1], .85)]]);
        const T = make(w + 40, hy, 2, () => {}), tg = T.getContext("2d");
        [[.9, "#e0808a", .8], [2, "#c4708c", .7], [3.6, c[1], .7], [7, c[0], .6], [12, c[0], .6]].forEach((v) => { tg.globalCompositeOperation = "copy"; tg.drawImage(M, 0, 0, w + 40, hy); tg.globalCompositeOperation = "source-in"; tg.fillStyle = v[1]; tg.fillRect(0, 0, w + 40, hy); o.globalAlpha = v[2]; o.drawImage(T, -ox + d * v[0] * .8, -v[0], w + 40, hy); o.globalAlpha = 1; });
        grad(o, [d * (x0 + 70), 0], [d * (x0 + 260), 0], [[0, k.col(c[0], 0)], [1, k.col(c[0], .62)]]); grad(o, [0, base - 62], [0, base - 14], [[0, c[0]], [1, k.col(c[0], 0)]]); o.globalAlpha = .6; puffs(o); });
      g.drawImage(c2, -ox, 0, w + 40, hy); });
  };
  const world = (g, k, s, lit) => {
    const { w, h, hy, sh, sx, cx } = s, r = k.rng(5);
    k.sky(g, w, h, lit ? [[0, "#43345f"], [(hy - 48) / h, "#7a5480"], [(hy - 24) / h, "#cf7f86"], [(hy - 8) / h, "#f6b277"], [hy / h, "#ffd2a0"], [1, "#ffd2a0"]] : [[0, "#1c1734"], [(hy - 30) / h, "#3a3158"], [(hy - 9) / h, "#6e6390"], [hy / h, "#a294b4"], [1, "#a294b4"]]);
    if (lit) { k.glow(g, sx, hy - 6, 120, "#ff9a50", .42); g.fillStyle = "#ffe9b8"; for (let i = 0; i < 15; i++) { g.globalAlpha = .16 + r() * .3; g.beginPath(); g.ellipse(sx + (r() - .5) * w * .9, hy - 8 - r() * 32, 14 + r() * 26, .5 + r() * .7, 0, 0, 7); g.fill(); } g.globalAlpha = 1; k.glow(g, sx, hy - 6, 30, "#ffd98a", .5); g.fillStyle = "#fff8de"; g.beginPath(); g.arc(sx, hy - 5, 7.5, 0, 7); g.fill(); }
    // headlands, far to near
    [[.60, 7, lit ? "#c98488" : "#655b86", 2], [.76, 13, lit ? "#8f5b7c" : "#463d68", 5]].forEach((q) => { g.fillStyle = q[2]; g.beginPath(); g.moveTo(w * q[0], hy + 1); for (let x = w * q[0]; x <= w + 4; x += 3) { const f = (x - w * q[0]) / (w * (1 - q[0])); g.lineTo(x, hy - q[1] * Math.pow(f, .55) * (.8 + .2 * Math.sin(x * .06 + q[3])) - Math.sin(x * .7) * .4); } g.lineTo(w + 4, hy + 1); g.fill(); });
    // sea
    let q = g.createLinearGradient(0, hy, 0, sh); (lit ? ["#f3b483", "#b5748a", "#8f6488"] : ["#7d7299", "#3b3560", "#362f58"]).forEach((c, i) => q.addColorStop([0, .3, 1][i], c)); g.fillStyle = q; g.fillRect(0, hy, w, h - hy);
    if (lit) { g.save(); g.beginPath(); g.rect(0, hy, w, 60); g.clip(); k.glow(g, sx, hy + 2, 95, "#ffae60", .42); g.restore(); }
    for (let i = 0; i < w * .9; i++) { const v = Math.pow(r(), 1.5), y = hy + 1 + v * (sh - hy); g.fillStyle = r() < .5 ? (lit ? "#ffd9a0" : "#a79cc4") : (lit ? "#5d4678" : "#1f1a3a"); g.globalAlpha = .1 + r() * .2; g.fillRect(r() * w, y, 3 + v * 16 * r(), .4 + v * .7); } g.globalAlpha = 1;
    // sand: wet strip, then dry, with ripples and pebbles
    const edge = (o, a) => { g.beginPath(); g.moveTo(-2, h + 2); for (let x = -2; x <= w + 6; x += 6) g.lineTo(x, sh + o + Math.sin(x * .017 + 1) * a + Math.sin(x * .05) * a * .3); g.lineTo(w + 6, h + 2); g.fill(); };
    q = g.createLinearGradient(0, sh, 0, sh + 12); q.addColorStop(0, lit ? "#c98a80" : "#4d4469"); q.addColorStop(1, lit ? "#9a6674" : "#372f52"); g.fillStyle = q; edge(0, 1.6);
    if (lit) { g.save(); g.beginPath(); g.rect(0, sh + 1, w, 30); g.clip(); k.glow(g, sx, sh + 2, 62, "#ffb060", .45); g.restore(); }
    q = g.createLinearGradient(0, sh + 7, 0, h); q.addColorStop(0, lit ? "#d29a7c" : "#544a6c"); q.addColorStop(.5, lit ? "#a87072" : "#40375a"); q.addColorStop(1, lit ? "#5a3e5c" : "#1e1932"); g.fillStyle = q; edge(8.5, 2.2);
    for (let i = 0; i < w * 1.6; i++) { const v = r(), y = sh + 13 + v * (h - sh - 13); g.globalAlpha = .12 + r() * .25; g.fillStyle = r() < .45 ? (lit ? "#ffd7a2" : "#8a7fa6") : (lit ? "#69435e" : "#241e3a"); g.beginPath(); g.ellipse(r() * w, y, (1 + r() * 5) * (.5 + v), .35 + v * .35, 0, 0, 7); g.fill(); } g.globalAlpha = 1;
    // old breakwater posts walking out to sea
    for (let i = 13; i >= 0; i--) { const f = i / 13, x = w * (.93 - .2 * Math.pow(f, .8)), y = sh + 9 - Math.pow(f, .75) * (sh - hy + 5), z = 1 - f * .8, H2 = (15 + r() * 4) * z; g.fillStyle = lit ? "#2f2038" : "#0c0a1a"; g.globalAlpha = .3; g.fillRect(x - 2 * z + 1, y, 4 * z, H2 * .7); g.globalAlpha = 1; g.fillStyle = lit ? k.mix("#563650", "#a86c7c", f) : k.mix("#1d1832", "#4c4370", f); g.fillRect(x - 2 * z, y - H2, 4 * z, H2 + .6); g.fillStyle = lit ? "#ffcb8c" : "#7b7099"; g.fillRect(x - 2 * z, y - H2, .9 * z, H2); g.fillRect(x - 2 * z, y - H2, 4 * z, .7 * z); }
    // a rowing boat pulled up, where there is room for it
    if (w > 500) { g.save(); g.translate(w * .61, sh + 19); g.fillStyle = "#130f24"; for (let i = 3; i; i--) { g.globalAlpha = .16; g.beginPath(); g.ellipse(lit ? 7 : 0, 1.5, 23 + i * 3, 1.4 + i, 0, 0, 7); g.fill(); } g.globalAlpha = 1; g.rotate(-.05);
      const hull = (y) => { g.beginPath(); g.moveTo(-31, -14 + y); g.quadraticCurveTo(-4, -7 + y, 29, -11.5 + y); g.quadraticCurveTo(27, -2, 21, 2); g.lineTo(-17, 2); g.quadraticCurveTo(-27, -3, -31, -14 + y); g.fill(); };
      g.fillStyle = lit ? "#3d2740" : "#151128"; g.beginPath(); g.moveTo(-31, -14); g.quadraticCurveTo(0, -14.5, 29, -11.5); g.quadraticCurveTo(-4, -6.5, -31, -14); g.fill(); g.fillStyle = lit ? "#ffcf94" : "#857aa4"; hull(0); g.fillStyle = lit ? "#8a5260" : "#3a315a"; hull(1.3); g.strokeStyle = lit ? "#5d3850" : "#292245"; g.lineWidth = .6; for (const y of [3.6, 6.6]) { g.beginPath(); g.moveTo(-29 + y * .7, -13 + y * 1.1); g.quadraticCurveTo(-4, -6 + y, 27.5 - y * .3, -10.5 + y); g.stroke(); } g.restore(); }
    // shadows: real chair shapes laid on the sand
    [[-22, -.95, 1], [22, -.42, 0]].forEach((c) => { g.fillStyle = "#130f24"; for (let i = 3; i; i--) { g.globalAlpha = lit ? .12 : .16; g.beginPath(); g.ellipse(cx + c[0], s.fy - 1, 11 + i * 2.5, 1.2 + i * .8, 0, 0, 7); g.fill(); } if (lit) { g.save(); g.globalAlpha = .62; g.transform(1, 0, -c[1], -.74, cx + c[0] , s.fy - .5); g.drawImage(s.shade[c[2]], -20, -52, 40, 54); g.restore(); } g.globalAlpha = 1; });
    g.fillStyle = "#130f24"; g.globalAlpha = .35; g.beginPath(); g.ellipse(cx - 2, s.fy + 2.4, 10, 1.8, 0, 0, 7); g.fill(); g.globalAlpha = 1;
  };
  const build = (W, H, u, k, z) => {
    const w = W / u, h = H / u, s = S = { key: W + "/" + H, w, h, hy: h - 74, sh: h - 45, fy: h - 24, cx: w * .33, sx: w * .33 + 47 }, q = u * z, r = k.rng(77); s.q = q;
    const fig = (f) => make(40, 54, q, (g) => { g.translate(20, 52); f(g); });
    s.chairs = [fig((g) => chair(g, k, 0)), fig((g) => chair(g, k, 1)), fig((g) => chair(g, k, 2))];
    s.shade = [0, 1].map((n) => fig((g) => { if (n) son(g, "#000", 0, .6); chair(g, k, 0); g.globalCompositeOperation = "source-in"; g.fillStyle = "#3a2348"; g.fillRect(-20, -52, 40, 54); }));
    s.dark = make(w, h, q, (g) => world(g, k, s, 0)); s.gold = make(w, h, q, (g) => world(g, k, s, 1));
    s.bw = Math.max(s.sx, w - s.sx) + 80; s.banks = [-1, 1].map((d) => [0, 1].map((l) => make(s.bw + 40, s.hy, q, (g) => { g.translate(d < 0 ? s.bw : 40, 0); bank(g, k, s.bw, s.hy, d, l); })));
    s.rays = make(150, 60, 2, (g) => { [[-46, 16], [-24, 9], [-6, 20], [18, 8], [36, 18]].forEach((c) => { for (let i = 1; i < 6; i++) { const e = c[1] * i / 5; g.fillStyle = "rgba(255,170,130,.09)"; g.beginPath(); g.moveTo(75 + c[0] * .22 - e * .12, 0); g.lineTo(75 + c[0] * .22 + e * .12, 0); g.lineTo(75 + c[0] + e * .5, 60); g.lineTo(75 + c[0] - e * .5, 60); g.fill(); } }); g.globalCompositeOperation = "destination-in"; const e = g.createLinearGradient(0, 0, 0, 60); [[0, 0], [.4, .7], [.7, .8], [1, .12]].forEach((v) => e.addColorStop(v[0], "rgba(0,0,0," + v[1] + ")")); g.fillStyle = e; g.fillRect(0, 0, 150, 60); });
    s.pool = make(130, 40, 2, (g) => { const dot = (x, y, rx, ry, a) => { g.save(); g.translate(x, y); g.scale(1, ry / rx); k.glow(g, 0, 0, rx, "#ffc47a", a, false); g.restore(); }; for (let i = 0; i < 9; i++) { const f = i / 8; dot(87 - 24 * f * f, 2 + 18 * f, 15 + 16 * f, 5 + 4 * f, .2); } dot(62, 21, 50, 13, .6); g.globalCompositeOperation = "destination-in"; const e = g.createLinearGradient(0, 0, 0, 7); e.addColorStop(0, "rgba(0,0,0,0)"); e.addColorStop(1, "#000"); g.fillStyle = e; g.fillRect(0, 0, 130, 40); });
    s.gl = []; for (let i = 0; i < 74; i++) { const v = Math.pow((i + r()) / 74, 1.25); s.gl.push([v, (r() + r() - 1) * (5 + 34 * v), 2 + 8 * v * (.5 + r()), r() * 6.3, 1 + r() * 1.6]); }
    s.caps = []; for (let i = 0; i < w / 9; i++) s.caps.push([r() * w, Math.pow(r(), 1.2), r() * 6.3]);
    s.grass = []; const tuft = (x, n, sp, a) => { for (let i = 0; i < n; i++) { const e = (r() + r() - 1); s.grass.push([x + e * sp, a * (1 - Math.abs(e) * .55) * (.6 + r() * .5), (r() - .4) * 13, r() * 6.3, i % 3]); } };
    tuft(6, 30, 30, 34); tuft(w - 6, 34, 40, 30); if (w > 500) { tuft(w * .7, 20, 26, 17); }
    return s; };
  SC["posthumous"] = { cd: "tame-impala-the-slow-rush", song: /^posthumous forgiveness/i,
    back(g, W, H, u, k) { const s = build(W, H, u, k, Math.min(2, g.getTransform().a / 1 || 1)); g.drawImage(s.dark, 0, 0, W, H); },
    move(g, W, H, u, k, t, p) {
      const s = S && S.key === W + "/" + H ? S : build(W, H, u, k, 2), { w, h, hy, sh, sx, cx, fy } = s, a = k.ease((p - .46) / .36), reach = k.cl((p - .52) / .28, 0, 1), b = k.ease((p - .74) / .16), crack = k.ease((p - .46) / .12) * (1 - k.ease((p - .58) / .2));
      const z = g.getTransform().a, fit = Math.abs(z * u - s.q) < .01, blit = (c, x, y, ww, hh) => { if (!fit) return g.drawImage(c, x, y, ww, hh); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c, Math.round(x * s.q), Math.round(y * s.q)); g.setTransform(s.q, 0, 0, s.q, 0, 0); };
      g.scale(u, u);
      if (a > 0) { g.globalAlpha = a; blit(s.gold, 0, 0, w, h); g.globalAlpha = 1; }
      // slow light inside the storm, then the two halves draw apart
      const go = Math.pow(k.ease((p - .44) / .52), .6), dr = Math.sin(t * .05) * 3;
      g.save(); g.beginPath(); g.rect(0, 0, w, hy); g.clip();
      k.glow(g, sx, hy - 4, 80, "#ff6a70", crack * .55);
      [-1, 1].forEach((d, i) => { const x = sx + d * (go * (Math.min(w, 560) * (i ? .2 : .14) + 62) - 62) + dr * (i ? 1 : -.7) - (i ? 40 : s.bw), y = -go * 9 + Math.sin(t * .11 + i) * .8; if (a < 1) blit(s.banks[i][0], x, y, s.bw + 40, hy); if (a > 0) { g.globalAlpha = a; blit(s.banks[i][1], x, y, s.bw + 40, hy); g.globalAlpha = 1; } });
      if (a < 1) { const f = Math.pow(Math.max(0, Math.sin(t * .62)), 6); k.glow(g, w * (.62 + .2 * Math.sin(Math.floor(t * .62 / 6.283) * 2.4)), hy - 26, 60, "#a99ae0", f * .4 * (1 - a));
        const e = g.createLinearGradient(0, hy - 24, 0, hy); e.addColorStop(0, k.col("#c4b8e0", 0)); e.addColorStop(1, k.col("#c4b8e0", .1 * (1 - a))); g.fillStyle = e; for (let i = 0; i < 7; i++) { const x = w * .56 + (i * 23 + t * 1.3) % (w * .3), q = 7 + i % 3 * 6; g.beginPath(); g.moveTo(x, hy - 22); g.lineTo(x + q, hy - 22); g.lineTo(x + q - 9, hy); g.lineTo(x - 9, hy); g.fill(); } }
      if (crack > 0) { g.globalCompositeOperation = "lighter"; g.globalAlpha = crack * (.75 + .1 * Math.sin(t * .4)); g.drawImage(s.rays, sx - 75, hy - 46, 150, 46); g.globalAlpha = 1; }
      g.restore();
      // swell, whitecaps, light on the water
      g.lineWidth = .8; for (let i = 0; i < 5; i++) { const v = (i / 5 + t * .035) % 1, y = hy + 1 + Math.pow(v, 1.6) * (sh - hy); g.strokeStyle = k.mix("#a99ec8", "#ffd9a4", a, .34 * Math.sin(v * 3.14)); g.beginPath(); for (let x = 0; x <= w + 12; x += 12) g.lineTo(x, y + Math.sin(x * .03 + i * 2 + t * .2) * v * 1.7); g.stroke(); }
      if (a < 1) { g.fillStyle = "#cfc6e2"; s.caps.forEach((c) => { const q = Math.sin(t * .8 + c[2]); if (q > 0) { g.globalAlpha = q * .5 * (1 - a); g.fillRect((c[0] - t * 1.5 % w + w) % w, hy + 2 + c[1] * (sh - hy - 4), 3 + c[1] * 7, .6 + c[1] * .6); } }); }
      if (reach > 0) { g.fillStyle = "#fff0c4"; s.gl.forEach((c) => { const q = k.cl((reach * 1.15 - c[0]) * 7, 0, 1); if (q > 0) { g.globalAlpha = q * (.3 + .65 * Math.pow(.5 + .5 * Math.sin(t * c[4] + c[3]), 2)); g.fillRect(sx + c[1] - c[2] / 2 + Math.sin(t * .5 + c[3]), hy + .6 + c[0] * (sh - hy), c[2], .6 + c[0] * .9); } }); }
      g.globalAlpha = 1;
      // the wash on the sand
      [[.55, 0, 3.6, .5], [.41, 2.4, 6, .85]].forEach((c, i) => { const y0 = sh + 1 + c[2] * (.5 + .5 * Math.sin(t * c[0] + c[1])); g.beginPath(); g.moveTo(-2, sh - .5); for (let x = -2; x <= w + 8; x += 8) g.lineTo(x, y0 + Math.sin(x * .017 + 1) * 1.6 + Math.sin(x * .061 + i * 2 + t * .15) * 1.1); g.lineTo(w + 8, sh - .5); g.fillStyle = k.mix("#362f58", "#8f6488", a, .7); g.fill(); g.strokeStyle = k.mix("#b8aed2", "#fff0d2", a, c[3]); g.lineWidth = .9; g.stroke(); });
      // light arrives at the empty chair
      if (b > 0) { g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = b * (.8 + .06 * Math.sin(t * .9)); g.drawImage(s.pool, sx - 87, sh + 1, 130, 40); g.restore(); k.glow(g, cx + 24, fy - 18, 36, "#ffae5c", b * (.4 + .05 * Math.sin(t * .9))); }
      const sit = 1 - k.ease((p - .55) / .3), br = Math.sin(t * 1.5) * .25, put = (x, l, v) => { g.drawImage(s.chairs[0], x - 20, fy - 52, 40, 54); if (l > 0) { g.globalAlpha = l; g.drawImage(s.chairs[v], x - 20, fy - 52, 40, 54); g.globalAlpha = 1; } };
      g.save(); g.translate(cx - 22, fy); if (a > 0) { g.save(); g.translate(.8, -.5); son(g, k.col("#ffd08a", a), sit * 2.6 + br, .3 + (1 - sit) * 1.1); g.restore(); } son(g, k.mix("#17122a", "#3b2440", a), sit * 2.6 + br, .3 + (1 - sit) * 1.1); g.restore();
      put(cx - 22, a * .35, 1); put(cx + 22, a * .5, 1); if (b > 0) put(cx + 22, b, 2);
      // radio on its crate, dial breathing with the song
      const hit = k.beat(t, 74).hit, R = (c, x, y, ww, hh) => { g.fillStyle = c; g.fillRect(cx + x, fy + y, ww, hh); }, wd = k.mix("#2e2743", "#7d4d4c", a), hi = k.mix("#6a5f8c", "#ffcf8c", a);
      R(wd, -7, -7, 14, 9); R("#171228", -7, -4.4, 14, .8); R("#171228", -7, -1.4, 14, .8); R(hi, -7, -7.3, 14, .7);
      R(k.mix("#3f2f4c", "#8c4a44", a), -6, -15.4, 12, 8.2); R(hi, -6, -15.6, 12, .6); R(hi, 5.5, -15.4, .6, 8.2); R("#1d1529", -5, -13.8, 5.6, 5.4); g.fillStyle = "#5b4a66"; for (let i = 0; i < 3; i++) g.fillRect(cx - 4.4, fy - 12.8 + i * 1.5, 4.4, .5);
      R("#ffb861", 1.6, -13.6, 3.2, 1.8); R("#d8a98c", 2.4, -10.4, 1.6, 1.6); k.glow(g, cx + 3.2, fy - 12.7, 13, "#ff9e4a", .4 + .25 * hit);
      g.strokeStyle = hi; g.lineWidth = .6; g.beginPath(); g.moveTo(cx - 4.6, fy - 15.4); g.lineTo(cx - 10, fy - 27); g.stroke();
      // gulls come back with the light
      if (a > 0) { g.strokeStyle = k.col("#5a3a58", a * .9); g.lineWidth = .9; g.beginPath(); for (let i = 0; i < 4; i++) { const x = sx + 34 + i * 13 + Math.sin(t * .13 + i) * 9, y = hy - 21 - (i % 3) * 5 + Math.sin(t * .3 + i * 2) * 2, f = Math.sin(t * 3.1 + i * 1.7) * 1.3; g.moveTo(x - 4, y - f); g.quadraticCurveTo(x - 1.6, y - 1.6, x, y); g.quadraticCurveTo(x + 1.6, y - 1.6, x + 4, y - f); } g.stroke(); }
      // dune grass, near
      for (let n = 0; n < 3; n++) { g.fillStyle = k.mix(["#0f0c1d", "#17132a", "#2a2342"][n], ["#24162e", "#3a2238", "#8a5450"][n], a); g.beginPath(); s.grass.forEach((c) => { if (c[4] !== n) return; const x = c[0], sw = Math.sin(t * 1.1 + x * .05 + c[3] * .3) * (2.6 - a) + c[2], y = h + 2; g.moveTo(x - 1, y); g.quadraticCurveTo(x - .6 + sw * .2, y - c[1] * .6, x + sw, y - c[1]); g.quadraticCurveTo(x + .9 + sw * .2, y - c[1] * .55, x + 1, y); }); g.fill(); }
    } };
}
{
  const TAU = Math.PI * 2, S = {};
  // the one place: a low spit of sand, sea behind it and wet sand in front
  const geo = (W, H, u) => ({ hy: H - 68 * u, fx: W * .32, fy: H - 39 * u, tip: W * .77,
    yb: (x) => H - (59 - 8 * x / (W * .77) + Math.sin(x / u / 31) * .7) * u,
    yf: (x) => H - (26 + 25 * Math.pow(Math.min(1, x / (W * .77)), 2.6) + Math.sin(x / u / 23 + 1) * 1.1 * (1 - Math.min(1, x / (W * .77)))) * u });
  const sprite = (key, w, h, draw) => { if (!S[key]) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")); S[key] = c; } return S[key]; };
  const spot = (k, hex) => sprite(hex, 128, 128, (g) => k.glow(g, 64, 64, 64, hex, 1, false));
  const lit = (g, k, hex, x, y, rx, ry, a) => { g.globalAlpha = k.cl(a, 0, 1); g.drawImage(spot(k, hex), x - rx, y - ry, rx * 2, ry * 2); };
  // where spark i goes, and the star it turns into
  const stars = (W, H, u, k) => { const key = "st" + W + "," + H; if (S[key]) return S[key]; const q = geo(W, H, u), r = k.rng(41), L = Math.min(W - q.fx, 470 * u), a = [];
    for (let i = 0; i < 92; i++) { const m = i % 6 === 0 ? -.34 * r() : Math.pow(r(), .8); a.push({ x: q.fx + L * m * .98 + (r() - .5) * 26 * u, y: q.hy - (river(m) + (r() - .5) * 22) * u, T: 11 + r() * 9, o: r(), w: r() * TAU, s: .5 + r() * r() * .75, on: .04 + i / 92 * .84 }); }
    return S[key] = a; };
  const river = (m) => 13 + 37 * Math.pow(Math.abs(m), .58);
  const shade = (g, k, x, y, l, h, a) => { const c = g.createLinearGradient(x, 0, x + l, 0); c.addColorStop(0, k.col("#07060f", a)); c.addColorStop(1, k.col("#07060f", 0)); g.fillStyle = c; g.beginPath(); g.moveTo(x, y - h * .35); g.lineTo(x + l, y - h * .5); g.lineTo(x + l, y + h); g.lineTo(x, y + h * .5); g.fill(); };
  const landPath = (g, W, H, u, dy) => { const { tip, yb, yf } = geo(W, H, u); g.beginPath(); g.moveTo(0, yb(0)); for (let x = 0; x <= tip; x += 3 * u) g.lineTo(x, yb(x)); g.quadraticCurveTo(tip + 5 * u, H - 50.5 * u, tip, yf(tip) + dy * .15); for (let x = tip; x > -4 * u; x -= 3 * u) g.lineTo(x, yf(x) + dy * (1 - .85 * x / tip)); g.closePath(); };
  // the galaxy at its brightest, and its pale light on the open water
  const galaxy = (k, W, H, u) => sprite("gx" + W + "," + H, W * 2, H * 2, (g) => { g.scale(2, 2); const { hy, fx, tip } = geo(W, H, u), r = k.rng(23), L = Math.min(W - fx, 470 * u); g.globalCompositeOperation = "lighter";
    for (let i = 0; i < 70; i++) { const m = i / 69 * 1.12, z = (11 + r() * 15) * u; lit(g, k, ["#8ea4e6", "#c7a2cc", "#7f9be0"][i % 3], fx + L * m + (r() - .5) * 18 * u, hy - (river(m) + (r() - .5) * 12) * u, z * 1.25, z, .13 * Math.min(1, .25 + m * 2.2)); }
    for (let i = 0; i < 40; i++) { const m = .12 + r(), z = (4 + r() * 6) * u; lit(g, k, i % 2 ? "#f3dfe4" : "#dbe4ff", fx + L * m, hy - (river(m) + (r() - .5) * 6) * u, z * 1.6, z, .17); }
    g.globalAlpha = 1; g.globalCompositeOperation = "destination-out"; for (let i = 0; i < 26; i++) { const m = .2 + i / 28, z = (3 + r() * 4) * u; lit(g, k, "#000000", fx + L * m, hy - (river(m) - 3 + Math.sin(i * .8) * 2.5) * u, z * 2.2, z, .3); }
    g.globalAlpha = 1; g.globalCompositeOperation = "lighter"; for (let i = 0; i < 620; i++) { const m = r() * 1.12, z = (.3 + r() * r() * .6) * u; g.fillStyle = k.col(i % 5 ? "#e6ecff" : "#ffe2c4", .25 + r() * .6); g.fillRect(fx + L * m, hy - (river(m) + (r() + r() - 1) * 15) * u, z, z); }
    for (let i = 0; i < 190; i++) { const d = r(), w = (3 + r() * 11) * u * (.5 + d), x = fx + L * (.42 + r() * .75), y = hy + (1.5 + d * 52) * u, c = Math.min(1, Math.max(0, (x - w - tip + 25 * u) / (70 * u))); if (x - w < tip + 6 * u && y < geo(W, H, u).yf(Math.min(tip, x)) + 5 * u) continue; g.fillStyle = k.col("#b9c8f4", (.1 + r() * .22) * (1 - d * .6) * c); g.fillRect(x - w, y, w, (.4 + d * .4) * u); } });
  // full firelight on the sand, with the shadows of the pair and the boat left out of it
  const sand = (k, W, H, u) => sprite("sd" + W + "," + H, W * 2, 70 * u * 2, (g) => { g.scale(2, 2); g.translate(0, 70 * u - H); const { fx, fy } = geo(W, H, u), r = k.rng(77); landPath(g, W, H, u, 5 * u); g.clip(); g.globalCompositeOperation = "lighter";
    lit(g, k, "#ff8a3c", fx, fy + 2 * u, 165 * u, 34 * u, .62); lit(g, k, "#ffb867", fx, fy + 2 * u, 74 * u, 16 * u, .55); g.globalAlpha = 1;
    for (let i = 0; i < 170; i++) { const v = r() + r() - 1, x = fx + v * 105 * u, y = H - (27 + r() * 28) * u; g.fillStyle = k.col("#ffd293", .34 * (1 - Math.abs(v)) * r()); g.fillRect(x, y, (1 + r() * 2.4) * u, .5 * u); }
    g.globalCompositeOperation = "destination-out"; lit(g, k, "#000000", fx, fy + u, 19 * u, 6 * u, .9); g.globalAlpha = 1; shade(g, k, fx + 18 * u, fy + .8 * u, 78 * u, 5 * u, .95); shade(g, k, W * .575 - 4 * u, H - 44.6 * u, 52 * u, 3 * u, .8); });
  // two people seen from behind, the smaller one resting on the other, an arm round the back; the fire on their left
  const body = [(g) => { g.moveTo(-11.2, 0); g.bezierCurveTo(-11, -5.4, -10.2, -11, -6, -12); g.quadraticCurveTo(-2.6, -12.4, -.6, -9.8); g.quadraticCurveTo(1.6, -5, 1.6, .6); g.quadraticCurveTo(-5, 1.2, -11.2, 0); }, (g) => { g.moveTo(-1.6, .6); g.bezierCurveTo(-1.7, -4, -1.4, -8.2, 1.9, -9.3); g.quadraticCurveTo(6.4, -9.6, 7.7, -5.6); g.quadraticCurveTo(8.6, -2.4, 10.2, 0); g.quadraticCurveTo(4, 1.4, -1.6, .6); }];
  const pair = (k) => sprite("pair", 260, 230, (g) => { g.scale(10, 10); g.translate(13, 21.5); const fill = (st, f) => { g.fillStyle = st; g.beginPath(); f(g); g.fill(); }, gr = (a, b, l) => { const q = g.createLinearGradient(a, 0, b, 0); l.forEach((c) => q.addColorStop(c[0], c[1])); return q; }; g.lineCap = "round";
    fill("#3a2028", (c) => c.rect(-5.6, -13.6, 2.7, 2.6)); fill(gr(-6.8, -2.2, [[0, "#6e3a2c"], [.4, "#2a1722"], [1, "#160f1c"]]), (c) => c.ellipse(-3.8, -15.1, 2.4, 2.65, .22, 0, TAU));
    fill(gr(-11, 2, [[0, "#d8763a"], [.2, "#94482f"], [.55, "#4c2830"], [1, "#2a1a2a"]]), body[0]);
    fill(gr(-2, 10, [[0, "#8d7280"], [.22, "#56557a"], [.6, "#2b3152"], [1, "#151a33"]]), body[1]);
    g.save(); g.translate(.6, -11.9); g.rotate(-.42); fill(gr(-2.2, 2.4, [[0, "#a2603a"], [.35, "#54302c"], [1, "#1d131d"]]), (c) => { c.moveTo(-2.1, .6); c.bezierCurveTo(-2.5, -3.2, 2.4, -3.4, 2.3, .3); c.bezierCurveTo(2.3, 2.6, 2.9, 4.6, 1.5, 6.6); c.quadraticCurveTo(-.4, 7, -1.5, 5.6); c.quadraticCurveTo(-1.5, 3, -2.1, .6); }); g.restore();
    g.lineWidth = 2; g.strokeStyle = gr(-3, 7, [[0, "#5a2e30"], [.6, "#6a3832"], [1, "#4a2a30"]]); g.beginPath(); g.moveTo(-2.2, -4.7); g.quadraticCurveTo(2.4, -3.4, 6.3, -5); g.stroke(); fill("#a8684c", (c) => c.ellipse(7, -5.4, 1, .75, -.5, 0, TAU)); });
  const rim = (k) => sprite("rim", 260, 230, (g) => { g.scale(10, 10); g.translate(13, 21.5); g.lineCap = "round"; g.strokeStyle = "#ffc07a"; g.lineWidth = .6; const l = (f) => { g.beginPath(); f(); g.stroke(); };
    l(() => g.ellipse(-3.8, -15.1, 2.25, 2.5, .22, 2.5, 4.4)); l(() => { g.moveTo(-10.9, -.6); g.bezierCurveTo(-10.7, -5.4, -9.9, -10.8, -6.1, -11.8); }); g.lineWidth = .5; l(() => g.arc(.35, -12.4, 2.1, 3.3, 5)); });
  SC["sparks"] = { cd: "coldplay-parachutes", song: /^sparks/i,
    back(g, W, H, u, k) {
      const q = geo(W, H, u), r = k.rng(7), { hy, fx, fy, tip, yb, yf } = q; g.lineCap = "round";
      k.sky(g, W, H, [[0, "#060a1a"], [.3, "#0b1430"], [hy / H, "#33466f"], [1, "#0a1226"]]);
      const L = Math.min(W - fx, 470 * u);   // the pale river of the galaxy, leaning out from above the fire
      g.globalCompositeOperation = "lighter"; for (let i = 0; i < 46; i++) { const m = i / 45 * 1.15, x = fx + L * m + (r() - .5) * 20 * u, y = hy - (river(m) + (r() - .5) * 12) * u, z = (14 + r() * 18) * u; lit(g, k, i % 3 ? "#7f95d0" : "#b79ac0", x, y, z, z, .05); } g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
      for (let i = 0, n = W * hy / u / u / 95; i < n; i++) { const x = r() * W, y = r() * (hy - 5 * u), s = (.35 + r() * r() * .75) * u; g.fillStyle = k.col("#dfe6ff", (.18 + r() * .5) * (1 - .55 * y / hy)); g.fillRect(x, y, s, s); }
      for (let i = 0; i < 260 * W / 390 / u; i++) { const m = r() * 1.1, s = (.3 + r() * .35) * u; g.fillStyle = k.col("#dfe6ff", .12 + r() * .35); g.fillRect(fx + L * m, hy - (river(m) + (r() + r() - 1) * 17) * u, s, s); }
      // far headlands
      [[.5, 11, "#26365a", 5], [.68, 19, "#172442", 9]].forEach((h) => { g.fillStyle = h[2]; g.beginPath(); g.moveTo(W * h[0], hy + u); for (let x = W * h[0]; x <= W + 4; x += 2 * u) { const m = (x - W * h[0]) / (W * (1 - h[0])); g.lineTo(x, hy - u * h[1] * Math.pow(k.ease(m * 1.15), .8) * (.86 + .14 * Math.sin(x / u / 17 + h[3])) - Math.sin(x / u / 3.1) * .35 * u * m); } g.lineTo(W, hy + u); g.fill(); });
      g.fillStyle = "#26365a"; g.beginPath(); g.moveTo(0, hy + u); g.lineTo(0, hy - 7 * u); g.quadraticCurveTo(W * .09, hy - 6 * u, W * .2, hy + u); g.fill();
      // sea
      let s = g.createLinearGradient(0, hy, 0, H); s.addColorStop(0, "#3a4f78"); s.addColorStop(.16, "#243659"); s.addColorStop(.5, "#14213f"); s.addColorStop(1, "#0a1127"); g.fillStyle = s; g.fillRect(0, hy, W, H - hy);
      g.fillStyle = k.col("#a9bbe4", .35); g.fillRect(0, hy, W, .5 * u);
      for (let i = 0; i < 230 * W / 390 / u; i++) { const d = r(), y = hy + 1.5 * u + d * d * (H - hy), w = (2 + r() * 9) * u * (.5 + d); g.fillStyle = r() < .5 ? k.col("#8fa6d8", .05 + r() * .12) : k.col("#050a1c", .18); g.fillRect(r() * W - w / 2, y, w, (.3 + d * .4) * u); }
      // wet sand, then the dry spit lying on it
      const land = (dy) => landPath(g, W, H, u, dy);
      for (let i = 5; i > 0; i--) { land(i * 4 * u); g.fillStyle = k.col("#39334a", .17); g.fill(); }
      g.save(); land(0); s = g.createLinearGradient(0, H - 60 * u, 0, H - 24 * u); s.addColorStop(0, "#2f3656"); s.addColorStop(.5, "#272a44"); s.addColorStop(1, "#1c1d31"); g.fillStyle = s; g.fill(); g.clip();
      g.globalCompositeOperation = "lighter"; lit(g, k, "#ff9440", fx, fy + 2 * u, 135 * u, 28 * u, .22); lit(g, k, "#ffb060", fx, fy + 2 * u, 62 * u, 13 * u, .2); g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
      for (let i = 0; i < 420 * W / 390 / u; i++) { const x = r() * tip, y = H - (24 + r() * 34) * u, n = Math.max(0, 1 - Math.abs(x - fx) / (110 * u)); g.fillStyle = r() < .5 ? k.mix("#6a6a8a", "#ffc27a", n, .1 + n * .25) : k.col("#0d0b18", .2 + n * .14); g.fillRect(x, y, (.6 + r() * 2.2) * u, .5 * u); }
      const bx = W * .575, by = H - 45 * u;   // two lines of footprints, from the boat to the fire
      for (let i = 0, n = Math.round((bx - fx - 60 * u) / u / 2.2); i < n; i++) { const m = i / n, v = i % 2, x = bx - 14 * u + (fx + 42 * u - bx + 14 * u) * m, y = by + (4 + 4 * m + Math.sin(m * 4 + v) * .8 + v * 2.8 + (i % 4 > 1 ? 1 : 0)) * u; g.fillStyle = k.col("#0b0916", .5); g.beginPath(); g.ellipse(x, y, .9 * u, .4 * u, 0, 0, TAU); g.fill(); g.fillStyle = k.col("#ffb572", .22 * m); g.fillRect(x + .7 * u, y - .3 * u, .5 * u, .6 * u); }
      shade(g, k, fx + 18 * u, fy + .8 * u, 66 * u, 5 * u, .75); shade(g, k, bx - 4 * u, by + .4 * u, 52 * u, 3 * u, .8); g.fillStyle = k.col("#07060f", .7); g.beginPath(); g.ellipse(bx, by + 1.2 * u, 14 * u, 1.3 * u, 0, 0, TAU); g.fill(); g.restore();
      // the little boat, pulled up and leaning
      g.save(); g.translate(bx, by); g.rotate(-.07); g.scale(u * .86, u * .86); s = g.createLinearGradient(-21, 0, 20, 0); s.addColorStop(0, "#c06f3c"); s.addColorStop(.22, "#6b3f3a"); s.addColorStop(.6, "#2a2338"); s.addColorStop(1, "#171a2e");
      g.fillStyle = "#0d0d1b"; g.beginPath(); g.moveTo(-22, -9); g.quadraticCurveTo(0, -8.6, 19, -8); g.quadraticCurveTo(0, -2, -22, -9); g.fill(); g.fillStyle = s; g.beginPath(); g.moveTo(-22.5, -9.6); g.quadraticCurveTo(-4, -4.6, 19.5, -8.2); g.quadraticCurveTo(19, -2.4, 15.5, 1.2); g.quadraticCurveTo(-2, 3, -14, 1.2); g.quadraticCurveTo(-20, -3.4, -22.5, -9.6); g.fill();
      g.lineWidth = .35; g.strokeStyle = "rgba(8,8,18,.55)"; [2.3, 4.6].forEach((o) => { g.beginPath(); g.moveTo(-21.4 + o * .7, -9 + o); g.quadraticCurveTo(-3, -4.6 + o, 18.6 - o * .3, -8 + o); g.stroke(); }); g.lineWidth = .7; s = g.createLinearGradient(-22, 0, 19, 0); s.addColorStop(0, "#ffc58a"); s.addColorStop(.5, "#7d5a5a"); s.addColorStop(1, "#46507a"); g.strokeStyle = s; g.beginPath(); g.moveTo(-22.5, -9.6); g.quadraticCurveTo(-4, -4.6, 19.5, -8.2); g.stroke();
      g.lineWidth = .8; g.strokeStyle = "#3a2c3a"; g.beginPath(); g.moveTo(-9, -11.4); g.lineTo(9, -5.6); g.stroke(); g.restore();
      // stones and wood
      g.fillStyle = k.col("#0a0711", .6); g.beginPath(); g.ellipse(fx, fy + 1.6 * u, 14 * u, 2.6 * u, 0, 0, TAU); g.fill();
      for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + .2, x = fx + Math.cos(a) * 11 * u, y = fy + (1 + Math.sin(a) * 2.2) * u; g.fillStyle = "#1c1722"; g.beginPath(); g.ellipse(x, y, 2 * u, 1.35 * u, 0, 0, TAU); g.fill(); g.fillStyle = k.col("#ff9d55", .75); g.beginPath(); g.ellipse(x - Math.cos(a) * .9 * u, y - .5 * u, .9 * u, .5 * u, 0, 0, TAU); g.fill(); }
      g.lineWidth = 2 * u; [[-9, 1, 5, -5], [9, 1.2, -5, -5.4], [-6, 2, 8, -2], [6, 2.2, -8, -1.6]].forEach((l, i) => { g.strokeStyle = i % 2 ? "#4a241c" : "#2c1719"; g.beginPath(); g.moveTo(fx + l[0] * u, fy + l[1] * u); g.lineTo(fx + l[2] * u, fy + l[3] * u); g.stroke(); });
    },
    move(g, W, H, u, k, t, p) {
      const { hy, fx, fy, tip, yb, yf } = geo(W, H, u), bar = t / 1.75, one = .5 + .5 * Math.cos(TAU * bar);   // one slow swell a bar
      // the fire grows to the middle of the song and sinks to embers; the galaxy does the opposite
      const low = k.ease((p - .58) / .38), size = .78 + .4 * k.ease(p / .45) - .84 * low, sky = .06 + .94 * k.ease((p - .05) / .87), fl = size * (.93 + .05 * one + .025 * Math.sin(t * 5.3) + .02 * Math.sin(t * 8.1 + 1));
      g.save(); g.lineCap = "round"; g.globalCompositeOperation = "lighter"; g.globalAlpha = k.cl(sky, 0, 1); g.drawImage(galaxy(k, W, H, u), 0, 0, W, H);
      g.globalAlpha = k.cl(.12 + fl * .74, 0, 1); g.drawImage(sand(k, W, H, u), 0, H - 70 * u, W, 70 * u); g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
      // long swells far out, sliding in to the back of the spit and along the open right side
      for (let j = 0; j < 7; j++) { const d = (j / 7 + t / 64) % 1, y = hy + 1.5 * u + Math.pow(d, 1.7) * 60 * u, a = Math.sin(d * Math.PI) * .42, n = Math.ceil(W / (150 * u)); g.fillStyle = k.col("#a8bce8", a);
        for (let i = 0; i < n; i++) { const c = (i + .5 + .36 * Math.sin(j * 2.4 + i * 1.7)) * W / n, w = (28 + 26 * Math.sin(j * 1.3 + i * 2.1) ** 2) * u * (.6 + d), h = (.45 + d * 1.1) * u; let x0 = c - w, x1 = c + w; if (x0 < tip + 8 * u && y > yb(Math.max(0, x0)) - u) { x0 = tip + 8 * u; if (x1 < x0 + 12 * u) continue; } const m = (x0 + x1) / 2; g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo(m, y - h * 1.6, x1, y); g.quadraticCurveTo(m, y - h * .1, x0, y); g.fill(); } }
      // light of the fire on the wet sand
      g.globalCompositeOperation = "lighter"; lit(g, k, "#ff8a3a", fx, H - 21 * u, 125 * u * (.4 + .6 * size), 19 * u, .42 * fl);
      for (let i = 0; i < 15; i++) { const m = i / 14, y = yf(fx) + (1 + m * 21) * u, w = (12 - 7 * m) * u * (1 + .22 * Math.sin(t * 2.1 + i * 1.9)) * (.35 + .65 * size), x = fx + Math.sin(t * 1.5 + i * 1.25) * (.6 + m * 1.8) * u; g.globalAlpha = 1; g.fillStyle = k.mix("#ffc070", "#ff6a28", m, .72 * (1 - m * .68) * Math.min(1, .15 + fl)); g.beginPath(); g.ellipse(x, y, w, .62 * u, 0, 0, TAU); g.fill(); }
      g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
      // two sheets of water breathing in and out over it
      for (let j = 0; j < 2; j++) { const ph = t / 10.5 + j * .5, c = ph % 1, inn = c < .42 ? k.ease(c / .42) : 1 - k.ease((c - .42) / .58), n = Math.floor(ph), a = Math.min(1, c * 7, (1 - c) * 5), ed = (x) => { const m = 1 - .8 * x / tip; return yf(x) + ((1.5 + 16 * (1 - inn)) * m + (Math.sin(x / u / 19 + n * 2.3 + j) + Math.sin(x / u / 8.3 + n + t * .25) * .35) * 1.5 * m) * u; };
        const st = 8 * u, line = new Path2D(); for (let x = -st; x <= tip; x += st) line.lineTo(x, ed(x));
        const body = new Path2D(line); body.lineTo(tip, H); body.lineTo(-st, H); let s = g.createLinearGradient(0, 0, tip, 0); s.addColorStop(0, k.col("#2c4378", .34 * a)); s.addColorStop(.5, k.col("#3a5288", .3 * a)); s.addColorStop(1, k.col("#3a5288", 0)); g.fillStyle = s; g.fill(body);
        s = g.createLinearGradient(0, 0, W, 0); [[0, "#9fb2de", .3], [.16, "#d8b9a8", .6], [.32, "#ffd9a0", .95], [.48, "#d3b9b4", .6], [.7, "#a9bbe4", .32], [.77, "#a9bbe4", 0]].forEach((o) => s.addColorStop(o[0], k.col(o[1], o[2] * a * (.4 + .6 * inn)))); g.strokeStyle = s; g.lineWidth = (.5 + .7 * inn) * u; g.stroke(line);
        g.globalAlpha = .16; g.lineWidth = 4 * u; g.translate(0, 2.2 * u); g.stroke(line); g.translate(0, -2.2 * u); g.globalAlpha = 1; }
      // the fire
      g.globalCompositeOperation = "lighter"; lit(g, k, "#ff9a48", fx, fy - 7 * u, 78 * u * size, 52 * u * size, .5 * fl); lit(g, k, "#ffa050", fx, fy + 2 * u, 74 * u, 11 * u, .2 + .2 * fl); g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
      g.fillStyle = k.col("#ff6a26", .35 + .4 * low); g.beginPath(); g.ellipse(fx, fy + .6 * u, 8 * u, 1.9 * u, 0, 0, TAU); g.fill();
      const thin = .5 + .5 * Math.min(1, size), tongue = (x, w, h, i) => { const s = Math.sin(t * (2.3 + i * .37) + i * 2), hh = h * fl * (1 + .13 * Math.sin(t * (3.4 + i * .5) + i)), b = x + s * 1.4 * u; g.beginPath(); g.moveTo(x, fy + u); g.bezierCurveTo(x - w * 1.9, fy - hh * .05, x - w * 1.1, fy - hh * .5, b - w * .1, fy - hh * .66); g.quadraticCurveTo(b + w * .35, fy - hh * .82, b + (s * 1.1 + .3) * u, fy - hh); g.bezierCurveTo(b + w * 1.1, fy - hh * .74, b + w * .5, fy - hh * .52, x + w, fy - hh * .36); g.quadraticCurveTo(x + w * 1.7, fy - hh * .04, x, fy + u); g.fill(); };
      [["#e4541f", .72, [[-5.4, 2.6, 13], [5.6, 2.5, 15], [-2, 3.8, 19], [.8, 4.3, 24.5]]], ["#ff9336", .85, [[-3.6, 2.2, 10], [3.8, 2, 11], [.3, 3, 18]]], ["#ffe3a2", .92, [[-1.4, 1.7, 7.5], [1.2, 1.8, 11]]]].forEach((l, j) => { g.fillStyle = k.col(l[0], l[1]); l[2].forEach((f, i) => tongue(fx + f[0] * thin * u, f[1] * thin * u, f[2] * u, i + j * 3)); });
      if (low > .02) for (let i = 0; i < 13; i++) { const a = i * 2.4, d = Math.sqrt((i + .5) / 13); g.fillStyle = k.mix("#ff6a2c", "#ffdc96", .5 + .5 * Math.sin(t * (.7 + i % 4 * .22) + i * 1.7), low * .95); g.beginPath(); g.ellipse(fx + Math.cos(a) * d * 7.6 * u, fy + (.5 + Math.sin(a) * d * 1.7) * u, 1.05 * u, .65 * u, 0, 0, TAU); g.fill(); }
      // the two of them, swaying a little with the waltz
      g.save(); g.translate(fx + 29 * u, fy + 2 * u); g.rotate(Math.sin(TAU * bar / 2) * .016); g.scale(u * 1.22, u * 1.22); g.drawImage(pair(k), -13, -21.5, 26, 23); g.globalAlpha = k.cl(.25 + .7 * fl, 0, 1); g.drawImage(rim(k), -13, -21.5, 26, 23); g.restore();
      // sparks climb, cool, and stay as stars
      const a = stars(W, H, u, k), sy = fy - 15 * u * fl;
      for (let i = 0; i < a.length; i++) { const s = a[i], c = (t / s.T + s.o) % 1, m = Math.min(1, c / .72), up = 1 - Math.pow(1 - m, 1.9), x = fx + (s.x - fx) * Math.pow(m, 1.75) + Math.sin(t * 1.1 + s.w + m * 7) * 4.5 * u * m * (1 - m) * 2, y = sy + (s.y - sy) * up;
        const keep = k.ease((p - s.on) / .1), after = m < 1 ? 0 : 1 - (c - .72) / .28, tw = .82 + .18 * Math.sin(t * 1.3 + s.w), st = Math.max(keep * .85, after * after) * tw;
        if (st > .02) { const z = s.s * u, w = Math.max(0, after); g.fillStyle = k.mix("#eef1ff", "#ffd59a", w, st); g.beginPath(); g.arc(s.x, s.y, z * (.8 + .4 * w), 0, TAU); g.fill(); if (s.s > .8) { g.globalCompositeOperation = "lighter"; lit(g, k, "#c9d4ff", s.x, s.y, 4 * z, 4 * z, st * .42); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; } }
        if (m < 1 && (i < 58 || keep < 1 && p > s.on - .15)) { const e = Math.min(1, m * 14) * (i < 58 ? 1 - .5 * keep : (1 - keep) * k.ease((p - s.on + .15) / .1)), z = (.85 - .25 * m) * u * (.45 + s.s * .6); g.fillStyle = m < .5 ? k.mix("#ffe0a0", "#ff9a45", m * 2, e) : k.mix("#ff9a45", "#ffe0b8", m * 2 - 1, e * (.75 + .25 * tw)); g.beginPath(); g.ellipse(x, y, z * .8, z * (1.7 - .8 * m), Math.sin(t + s.w) * .4 + .6 * m, 0, TAU); g.fill(); } }
      // near dune and its grass, the dark edge of the frame
      const dw = Math.min(W * .2, 130 * u), q = g.createLinearGradient(0, 0, dw * 1.2, 0); q.addColorStop(0, "#060815"); q.addColorStop(1, "#15142a"); g.fillStyle = q; g.beginPath(); g.moveTo(0, H - 62 * u); g.bezierCurveTo(dw * .35, H - 60 * u, dw * .55, H - 28 * u, dw * 1.3, H); g.lineTo(0, H); g.fill();
      const r = k.rng(5), n = 34; for (let j = 0; j < 2; j++) { g.beginPath(); for (let i = 0; i < n; i++) { const m = r(), x = dw * .8 * m, y = H - (61 - 44 * k.ease(m * 1.05)) * u + 2 * u, h = (13 + r() * 15) * u * (1 - m * .4), b = (3 + r() * 9 + Math.sin(t * .9 + m * 4 + i) * 1.3) * u; if ((i % 4 === 0) !== (j === 1)) continue; g.moveTo(x, y); g.quadraticCurveTo(x + b * .2, y - h * .7, x + b, y - h); } g.strokeStyle = j ? "#7a4a3a" : "#0a0c1c"; g.lineWidth = (j ? .6 : 1) * u; g.stroke(); }
      g.restore();
    } };
}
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
{
// 0 night, 1 grey dawn
const PAL = [
  { sky: [[0, "#070304"], [.3, "#140507"], [.47, "#3a0a0b"], [.59, "#8a1c0e"], [.655, "#d9501a"], [.7, "#ffa24a"], [1, "#2a0807"]], smoke: "#0e0406", sA: .2, lit: "#e0481a", lA: .13, far: "#4d0f0c", far2: "#2c0909", p0: "#5c150d", p1: "#1c0707", p2: "#0a0304", tree: "#1d0707", near: "#160706", near2: "#2a0d09", gl: "#6c240f", bark: "#5a1f10", rim: "#e2531f", water: "#ff8a3c", wood: "#0c0405", lamp: 1 },
  { sky: [[0, "#2c323c"], [.3, "#454c57"], [.47, "#6b727b"], [.59, "#989a9b"], [.655, "#d3c5b0"], [.7, "#f3dcb4"], [1, "#50545a"]], smoke: "#3f4650", sA: .06, lit: "#e9dcc6", lA: .1, far: "#858789", far2: "#64686c", p0: "#74777a", p1: "#3f4347", p2: "#1c1f23", tree: "#33373c", near: "#191c1f", near2: "#2c3034", gl: "#5b6060", bark: "#454a4e", rim: "#d8cbb8", water: "#e4d9c8", wood: "#15161a", lamp: .3 }];
const cxOf = (W) => W * .325, cv = (w, h) => { const c = document.createElement("canvas"); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };
const nearY = (x, W, H, u, k) => { const c = cxOf(W), s = k.ease((x - c + 150 * u) / (74 * u)) * k.ease((c + 184 * u - x) / (76 * u)); return H - (17 + 27 * s + (1 - s * .9) * (1.6 * Math.sin(x / u * .05) + .9 * Math.sin(x / u * .17 + 1))) * u; };
const sites = (W, u, k) => { const n = Math.max(6, Math.round(W / (62 * u))), r = k.rng(41), a = []; for (let i = 0; i < n; i++) a.push({ x: (i + .25 + r() * .5) * W / n, s: .55 + r() * .75, o: r() * 9 }); return a; };
const land = (g, W, H, f, u) => { g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W + 3 * u; x += 3 * u) g.lineTo(x, f(x)); g.lineTo(W + 3 * u, H); g.closePath(); };

function paintSky(g, W, H, u, k, m) {
  const P = PAL[m], r = k.rng(7), hy = H - 56 * u; k.sky(g, W, H, P.sky);
  for (let i = 0, n = Math.min(30, 16 * W / (390 * u)); i < n; i++) {   // long smoke banks, lit from below
    const x = r() * W, y = hy - (14 + r() * 64) * u, w = (40 + r() * 60) * u; g.save(); g.translate(x, y); g.scale(1, .13 + r() * .07); k.glow(g, 0, w * .28, w, P.lit, P.lA * 1.5); k.glow(g, 0, 0, w, P.smoke, P.sA * 2.6, false); g.restore(); }
  sites(W, u, k).forEach((s) => { for (let j = 0; j < 11; j++) { const x = s.x + (j * j * .75 + r() * 5) * u, y = hy - (j * 6 - 1) * u, R = (5 + j * 2.4) * u * (.7 + s.s * .4); if (!m && j < 6) k.glow(g, x - R * .8, y + R * .5, R, P.lit, .16 - j * .02); k.glow(g, x, y, R, P.smoke, P.sA * 3, false); } });
}

function tree(g, x, y, h, seed, c, rim, u, k, bark) {   // a shattered trunk with a few thin limbs left
  const r = k.rng(seed), w = h * .062, le = (r() - .5) * h * .34, sd = r() < .5 ? -1 : 1, V = Array.from({ length: 12 }, r), n = 2 + (V[0] > .45);
  const all = () => { g.beginPath(); g.moveTo(x - w * 1.8, y + u); g.quadraticCurveTo(x - w * .7, y - h * .15, x + le * .8 - w * .5, y - h * .8); g.lineTo(x + le - sd * w * .4, y - h); g.lineTo(x + le * .9, y - h * .84); g.lineTo(x + le + sd * w * .45, y - h * .9); g.lineTo(x + le * .8 + w * .55, y - h * .72); g.quadraticCurveTo(x + w * .8, y - h * .15, x + w * 1.9, y + u); g.fill();
    for (let i = 0; i < n; i++) { const q = .36 + i * .16 + V[i] * .08, d = i % 2 ? sd : -sd, l = h * (.16 + V[i + 3] * .24), a = .15 + V[i + 6] * .75, bx = x + le * q * q, by = y - h * q, mx = bx + d * l * .55, my = by - l * a * .35, ex = bx + d * l, ey = by - l * a, z = w * .42; g.beginPath(); g.moveTo(bx, by + z); g.quadraticCurveTo(mx, my + z * 1.1, ex, ey); g.quadraticCurveTo(mx, my - z * .4, bx, by - z); g.fill(); g.beginPath(); g.moveTo(mx - d * z * .7, my); g.lineTo(mx + d * l * .16, my + l * (V[i + 8] - .62) * .8); g.lineTo(mx + d * z * .7, my); g.fill(); } };
  g.save(); g.fillStyle = rim; g.translate(-.5 * u * (h > 50 * u ? 1.4 : 1), -.3 * u); all(); g.restore(); if (bark) { g.save(); g.fillStyle = bark; all(); g.translate(1.5 * u, .5 * u); g.fillStyle = c; g.globalAlpha = .6; all(); g.translate(1.1 * u, .4 * u); g.globalAlpha = .85; g.clip(); all(); g.restore(); } else { g.fillStyle = c; all(); }
}

function chair(g, x, y, w, h, u, P, lit, k) {
  const sh = (d) => { g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2 - d, y - h + 5 * u); g.quadraticCurveTo(x - w * .28, y - h + 3.6 * u, x, y - h - d); g.quadraticCurveTo(x + w * .28, y - h + 3.6 * u, x + w / 2 + d, y - h + 5 * u); g.lineTo(x + w / 2, y); g.closePath(); g.fill(); [-1, 1].forEach((s) => { g.beginPath(); g.arc(x + s * w * .46, y - h + 3.6 * u, 1.15 * u + d, 0, 7); g.fill(); }); };
  g.fillStyle = P.rim; sh(.55 * u); g.fillStyle = P.wood; sh(0); g.fillStyle = lit; g.beginPath(); g.moveTo(x - w * .34, y); g.lineTo(x - w * .34, y - h + 8 * u); g.quadraticCurveTo(x - w * .16, y - h + 6.6 * u, x, y - h + 4 * u); g.quadraticCurveTo(x + w * .16, y - h + 6.6 * u, x + w * .34, y - h + 8 * u); g.lineTo(x + w * .34, y); g.fill();
  g.fillStyle = k.col(P.rim, .35); for (let i = 0; i < 6; i++) [-1, 1].forEach((d) => g.fillRect(x + d * w * .27 - .3 * u, y - h + (10 + i * 3.6) * u, .6 * u, .6 * u));
}

function fallen(g, x, y, u, P, k) {   // a chair on its back: legs to the table, seat upright, backrest on the grass
  const L = P.lamp, at = (a) => [(a[0] + a[2] * .5) * u, -(a[1] + a[2] * .36) * u], poly = (c, ...a) => { g.fillStyle = c; g.beginPath(); a.forEach((q) => g.lineTo(...at(q))); g.closePath(); g.fill(); };
  const dk = P.wood, md = k.mix(P.wood, P.rim, .34), hi = k.mix(P.wood, P.rim, .85), cl = k.mix("#5b4a46", "#8e2f18", L), cl2 = k.mix("#7a6660", "#7e2a13", L);
  const box = (a, b, c, d, e, f) => { poly(md, [b, c, e], [b, d, e], [b, d, f], [b, c, f]); poly(hi, [a, d, e], [b, d, e], [b, d, f], [a, d, f]); poly(dk, [a, c, e], [b, c, e], [b, d, e], [a, d, e]); };
  g.save(); g.translate(x, y); g.rotate(.03); g.fillStyle = "rgba(0,0,0,.55)"; g.beginPath(); g.ellipse(8 * u, .2 * u, 27 * u, 2.6 * u, 0, 0, 7); g.fill();
  [11.6, 0].forEach((z) => { box(-14, 0, 0, 2, z, z + 2); box(-8, -6.6, 2, 11, z + .4, z + 1.4); box(-14, 0, 11, 13, z, z + 2); });
  box(0, 2.4, 0, 14, -.6, 14.2); poly(cl, [2.4, 2.6, 1], [2.4, 12.8, 1], [2.4, 12.8, 12.6], [2.4, 2.6, 12.6]);
  poly(dk, [2.4, 0, 0], [22, 0, 0], [25.5, 0, 6.8], [25.5, 1.8, 6.8], [22, 1.8, 0], [2.4, 1.8, 0]); poly(hi, [2.4, 1.8, 0], [22, 1.8, 0], [25.5, 1.8, 6.8], [22, 1.8, 13.6], [2.4, 1.8, 13.6]); poly(cl2, [4, 1.8, 2.2], [20.6, 1.8, 2.2], [22.6, 1.8, 6.8], [20.6, 1.8, 11.4], [4, 1.8, 11.4]);
  g.restore();
}

function paintLand(g, W, H, u, k, m) {
  const P = PAL[m], hy = H - 56 * u, c = cxOf(W), r = k.rng(19), ny = (x) => nearY(x, W, H, u, k);
  g.fillStyle = P.far; land(g, W, H, (x) => hy - (2.5 + 2 * Math.sin(x / u * .021) + 1.2 * Math.sin(x / u * .06 + 2)) * u, u); g.fill();   // far ridge and a ruined town
  for (let x = 6 * u; x < W;) { const w = (5 + r() * 9) * u, h = (4 + r() * 8) * u, y = hy + u, q = r(); if (q < .62) { g.fillStyle = q < .3 ? P.far : P.far2; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - h); g.lineTo(x + w * .2, y - h - 2 * u); g.lineTo(x + w * .36, y - h * .75); g.lineTo(x + w * .6, y - h * .85); g.lineTo(x + w * .7, y - h * .5); g.lineTo(x + w, y - h * .42); g.lineTo(x + w, y); g.fill(); if (q < .2) g.fillRect(x + w * .74, y - h - 5 * u, 1.6 * u, h + 5 * u); g.fillStyle = k.col(P.water, .75); for (let i = 0; i < 2; i++) g.fillRect(x + w * (.14 + i * .3), y - h * .56, 1.1 * u, 1.7 * u); } x += w + r() * 16 * u; }
  let q = g.createLinearGradient(0, hy, 0, H); q.addColorStop(0, P.p0); q.addColorStop(.28, P.p1); q.addColorStop(1, P.p2); g.fillStyle = q; land(g, W, H, (x) => hy + .9 * u * Math.sin(x / u * .04), u); g.fill();
  for (let i = 0, n = 26 * W / (390 * u); i < n; i++) {   // shell holes, some full of water that holds the sky
    const d = Math.pow(r(), .8), x = r() * W, y = hy + (4 + d * 34) * u, w = (4 + d * 15) * u * (.6 + r() * .6), h = w * .13; g.fillStyle = k.col(P.p2, .75); g.beginPath(); g.ellipse(x, y, w * 1.2, h * 1.7, 0, 0, 7); g.fill(); g.strokeStyle = k.col(P.rim, .3); g.lineWidth = .6 * u; g.beginPath(); g.ellipse(x, y + h * .2, w * 1.2, h * 1.7, 0, .2, 2.9); g.stroke(); if (i % 5 < 3) { g.fillStyle = k.col(P.water, .8 - d * .15); g.beginPath(); g.ellipse(x, y + h * .3, w * .8, h * .8, 0, 0, 7); g.fill(); g.fillStyle = k.col(P.p2, .5); g.fillRect(x - w * .3, y + h * .2, w * .5, .5 * u); } }
  for (let x = 3 * u, i = 0; x < W; i++, x += (24 + r() * 44) * u) { const d = r(); if (x > c - 74 * u && x < c + 132 * u) continue; tree(g, x, hy + (3 + d * 13) * u, (13 + d * 21) * u, 60 + i, d < .45 ? k.mix(P.tree, P.far, .45) : P.tree, k.col(P.rim, .5), u, k); }
  // the rise
  g.save(); g.translate(0, -.8 * u); g.fillStyle = k.col(P.rim, .8); land(g, W, H, ny, u); g.fill(); g.restore();
  for (let i = 0; i < 18; i++) { const e = i / 17; g.fillStyle = k.mix(P.gl, P.near, 1 - Math.pow(1 - e, 1.7)); land(g, W, H, (x) => ny(x) + (e * 5 + e * e * 21) * u, u); g.fill(); }
  for (let i = 0, n = 46 * W / (390 * u); i < n; i++) { const x = r() * W, e = r(), y = ny(x) + (3 + e * 24) * u, w = (2 + e * 5) * u * (.6 + r() * .7), h = w * .24; g.fillStyle = k.col(P.near, .55); g.beginPath(); g.ellipse(x, y + h * .5, w, h, 0, 0, 7); g.fill(); g.fillStyle = k.mix(P.gl, P.near, .2 + e * .45, .8); g.beginPath(); g.ellipse(x, y, w * .9, h, 0, 3.14, 6.29); g.fill(); }   // clods
  g.lineWidth = .6 * u; for (let i = 0, n = 150 * W / (390 * u); i < n; i++) { const x = r() * W, e = r(), y = ny(x) + e * e * 24 * u; g.strokeStyle = e < .25 ? k.col(P.rim, .5) : k.mix(P.near2, P.rim, .42, .75); g.beginPath(); g.moveTo(x, y + .5 * u); g.lineTo(x + (r() - .3) * 2.4 * u, y - (1 + r() * 2.6) * u); g.stroke(); }
  const fy = H - 43 * u, ty = fy - 16 * u, L = P.lamp, lx = c + 12 * u, ly = ty - 13 * u, warm = (R, a, b) => { const z = g.createRadialGradient(lx, ly + 6 * u, 0, lx, ly + 6 * u, R * u); z.addColorStop(0, k.mix(P.near2, a, L)); z.addColorStop(1, k.mix(P.near, b, L)); return z; };
  g.save(); g.translate(c, fy + 2 * u); g.scale(1, .1); k.glow(g, 0, 0, 84 * u, "#000000", .95, false); g.restore();
  // boot tracks: they all walked away
  for (let i = 0; i < 26; i++) { const e = i / 25, x = c + (70 - 96 * e - 26 * Math.sin(e * 3)) * u + (i % 2 ? 2 : -2) * u * (1 + e), y = fy + (4 + 27 * e * e + 4 * e) * u, z = (.7 + e * .8) * u; g.fillStyle = "rgba(0,0,0,.6)"; g.beginPath(); g.ellipse(x, y, 2 * z, .8 * z, .25, 0, 7); g.fill(); g.strokeStyle = k.col(P.rim, .42 - e * .12); g.lineWidth = .5 * u; g.beginPath(); g.ellipse(x, y + .2 * u, 2 * z, .8 * z, .25, .3, 2.9); g.stroke(); }
  // chairs behind the table, the middle one tallest
  const face = warm(52, "#a8431c", "#240a08"); [-50, -25, 25, 50, 0].forEach((d) => { chair(g, c + d * u, ty, (d ? 15 : 18) * u, (d ? 30 - Math.abs(d) * .05 : 37) * u, u, P, face, k); }); g.fillStyle = k.col(P.near, .72); g.fillRect(c - 58 * u, ty, 116 * u, 14 * u);
  g.fillStyle = P.wood; [-50, -25, 0, 25, 50].forEach((d) => [-6, 5].forEach((e) => g.fillRect(c + (d + e) * u, ty, 1.5 * u, 15 * u)));
  // table
  const quad = (a, b, y0, y1) => { g.beginPath(); g.moveTo(c + a * u * .94, y0); g.lineTo(c + b * u * .94, y0); g.lineTo(c + b * u, y1); g.lineTo(c + a * u, y1); g.closePath(); g.fill(); };
  g.fillStyle = P.wood; [-60, 56].forEach((d) => { g.fillRect(c + d * u, ty, 4 * u, 17 * u); g.fillRect(c + (d - .8) * u, ty + 7 * u, 5.6 * u, 2 * u); g.fillRect(c + (d - .8) * u, fy - u, 5.6 * u, 2.2 * u); }); g.fillRect(c - 58 * u, fy - 5 * u, 116 * u, 1.3 * u);
  g.fillStyle = warm(74, "#a8551f", "#2b0d09"); quad(-66, 66, ty - 5.5 * u, ty); g.fillStyle = P.wood; g.fillRect(c - 66 * u, ty, 132 * u, 3.2 * u); g.fillStyle = k.mix(P.wood, P.rim, .35); g.fillRect(c - 66 * u, ty, 132 * u, .5 * u);
  g.fillStyle = warm(52, "#ffe2a6", "#8d5a34"); quad(-34, 32, ty - 4.9 * u, ty);
  g.strokeStyle = k.col("#7a3a1c", .7); g.lineWidth = .45 * u; for (let i = 0; i < 3; i++) { g.beginPath(); for (let j = 0; j < 9; j++) g.lineTo(c + (-30 + j * 7.2) * u, ty - (1 + i * 1.4 + .7 * Math.sin(j * 1.7 + i * 2)) * u); g.stroke(); }
  [[-28, 0], [-22, 1], [-24, 2], [-16, 0], [-10, 1], [21, 1], [25, 0], [28, 2]].forEach((a) => { const x = c + a[0] * u, y = ty - (1 + a[1] * 1.3) * u, s = Math.sign(x - lx); g.strokeStyle = "rgba(40,12,6,.5)"; g.lineWidth = .8 * u; g.beginPath(); g.moveTo(x, y); g.lineTo(x + s * 4 * u, y + .5 * u); g.stroke(); g.fillStyle = a[0] < 0 ? "#7c1410" : "#1a0c0c"; g.fillRect(x - .95 * u, y - .7 * u, 1.9 * u, .8 * u); g.fillRect(x - .5 * u, y - 2.6 * u, u, 2.4 * u); g.beginPath(); g.arc(x, y - 3 * u, .8 * u, 0, 7); g.fill(); });
  [-48, -57, 45].forEach((d) => { const x = c + d * u, y = ty - 2 * u; g.fillStyle = k.mix(P.rim, "#ffca80", .4); g.fillRect(x - .3 * u, y - 2.6 * u, .6 * u, 2.6 * u); g.fillRect(x - 1.1 * u, y - .4 * u, 2.2 * u, .6 * u); g.beginPath(); g.arc(x, y - 4 * u, 1.6 * u, 0, 3.15); g.fill(); });
  // lamp
  g.fillStyle = "#1c0b08"; g.fillRect(lx - .6 * u, ly - 4 * u, 1.2 * u, 15 * u); g.beginPath(); g.ellipse(lx, ty - 2 * u, 3.8 * u, 1.2 * u, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(lx - 7.5 * u, ly + .5 * u); g.quadraticCurveTo(lx - 5.5 * u, ly - 5 * u, lx, ly - 5.5 * u); g.quadraticCurveTo(lx + 5.5 * u, ly - 5 * u, lx + 7.5 * u, ly + .5 * u); g.fill(); g.strokeStyle = P.rim; g.lineWidth = .6 * u; g.stroke(); g.fillStyle = k.mix("#8b6a4a", "#fff0c4", L); g.beginPath(); g.ellipse(lx, ly + .6 * u, 6.8 * u, 1.3 * u, 0, 0, 7); g.fill();
  // one chair knocked over in the hurry
  fallen(g, c + 91 * u, fy + 3.4 * u, u, P, k);
  // wire
  const x0 = c + 152 * u, step = 40 * u, run = (a, b) => { const pts = []; for (let x = a, i = 0; x < b; i++, x += step) pts.push([x, ny(x) + (4 + (i % 2) * 2) * u, (i % 3 - 1) * 2 * u]); for (let i = 0; i < pts.length; i++) { const [x, y, l] = pts[i], h = (i % 5 === 3 ? 13 : 21) * u; if (pts[i + 1]) { const [X, Y, M] = pts[i + 1]; [.95, .62, .3].forEach((s, n) => { if ((i * 2 + n) % 7 === 5) { g.strokeStyle = k.col(P.rim, .6); g.lineWidth = .65 * u; g.beginPath(); g.moveTo(x + l * s, y - h * s); g.bezierCurveTo(x + 9 * u, y - h * s + 9 * u, x + 17 * u, y - 2 * u, x + 13 * u, y - 7 * u); g.stroke(); return; } const ax = x + l * s, ay = y - h * s, bx = X + M * s, by = Y - ((i + 1) % 5 === 3 ? 13 : 21) * u * s, sag = (3 + n) * u; g.strokeStyle = k.col(P.rim, .72 - n * .14); g.lineWidth = .65 * u; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + bx) / 2, (ay + by) / 2 + sag * 2, bx, by); g.stroke(); for (let j = 1; j < 7; j++) { const e = j / 7, zx = ax + (bx - ax) * e, zy = ay + (by - ay) * e + 4 * sag * e * (1 - e); g.beginPath(); g.moveTo(zx - 1.2 * u, zy - 1.4 * u); g.lineTo(zx + 1.2 * u, zy + 1.4 * u); g.moveTo(zx + 1.2 * u, zy - 1.2 * u); g.lineTo(zx - 1.2 * u, zy + 1.2 * u); g.stroke(); } }); } g.lineCap = "butt"; [[P.rim, -.6], [P.near, 0]].forEach((a) => { g.strokeStyle = a[0]; g.lineWidth = 2.2 * u; g.beginPath(); g.moveTo(x + a[1] * u, y + 3 * u); g.lineTo(x + l + a[1] * u, y - h * 1.06); g.stroke(); }); } }; run(x0, W + step);  if (c - 175 * u > 0) run(c - 175 * u - step * Math.ceil((c - 175 * u) / step), c - 135 * u);
  // near frame
  tree(g, W - 17 * u, H + 2 * u, 88 * u, 5, P.near, k.col(P.rim, .85), u, k, P.bark); tree(g, 13 * u, H + 2 * u, 76 * u, 12, P.near, k.col(P.rim, .85), u, k, P.bark); if (W > 700 * u) tree(g, W * .66, H, 70 * u, 23, P.near, k.col(P.rim, .85), u, k, P.bark);
}

const beam = (k) => { const c = cv(256, 64), g = c.getContext("2d"); for (let x = 0; x < 256; x++) { const e = x / 255, h = 1.5 + 28 * e, a = .62 * Math.pow(1 - e, 1.3) * Math.min(1, x / 6), q = g.createLinearGradient(0, 32 - h, 0, 32 + h); [0, .2, .38, .5, .62, .8, 1].forEach((s, i) => q.addColorStop(s, k.col("#ffc89c", a * [0, .2, .72, 1, .72, .2, 0][i]))); g.fillStyle = q; g.fillRect(x, 32 - h, 1, h * 2); } return c; };
let C = null;
const cache = (g, W, H, u, k) => {
  const S = g.getTransform ? g.getTransform().a || 1 : 1, key = [W, H, u, S].join(); if (C && C.key === key) return C;
  const mk = (f) => { const c = cv(W * S, H * S), q = c.getContext("2d"); q.scale(S, S); f(q); return c; }, dot = (h) => { const c = cv(96, 96); k.glow(c.getContext("2d"), 48, 48, 48, h, 1, false); return c; };
  return C = { key, sky1: mk((q) => paintSky(q, W, H, u, k, 1)), land0: mk((q) => paintLand(q, W, H, u, k, 0)), land1: mk((q) => paintLand(q, W, H, u, k, 1)), fire: dot("#ff6a22"), lamp: dot("#ffb65c"), smoke: dot("#12060a"), beam: beam(k), st: sites(W, u, k) };
};

SC["war-pigs"] = { cd: "black-sabbath-paranoid", song: /^war pigs/i,
  back(g, W, H, u, k) { paintSky(g, W, H, u, k, 0); const c = cache(g, W, H, u, k); g.drawImage(c.land0, 0, 0, W, H); },
  move(g, W, H, u, k, t, p) {
    const c = cache(g, W, H, u, k), hy = H - 56 * u, cx = cxOf(W), a = k.ease((p - .64) / .3), f = (.6 + .4 * k.ease(p / .4)) * (1 - k.ease((p - .64) / .27)), b = k.beat(t, 88), pulse = b.n % 2 ? 0 : b.hit, sp = (s, x, y, rx, ry, al) => { if (al > .004) { g.globalAlpha = Math.min(1, al); g.drawImage(s, x - rx, y - ry, rx * 2, ry * 2); } };
    if (a > 0) { g.globalAlpha = a; g.drawImage(c.sky1, 0, 0, W, H); }
    if (a < 1) {   // slow searchlights from behind the ridge
      g.globalCompositeOperation = "lighter"; const X = W > 700 * u ? [.07, .47, .66, .9] : [.06, .64, .87], n = X.length; for (let i = 0; i < n; i++) { const x = W * X[i], an = -1.571 + (i % 2 ? -.35 : .3) + .5 * Math.sin(t * (.13 + i * .021) + i * 2.1); g.save(); g.translate(x, hy + 2 * u); g.rotate(an); g.globalAlpha = 1 - a; g.drawImage(c.beam, 0, -16 * u, 140 * u, 32 * u); g.restore(); }
      c.st.forEach((s) => { const fl = .8 + .12 * Math.sin(t * 2.3 + s.o) + .08 * Math.sin(t * 5.1 + s.o * 3) + .14 * pulse; sp(c.fire, s.x, hy - 3 * u, 46 * u * s.s, 30 * u * s.s, f * fl * .62); });
      g.globalCompositeOperation = "source-over"; c.st.forEach((s) => { for (let j = -2; j < 3; j++) { const h = (13 - Math.abs(j) * 3.4) * u * s.s * f * (.8 + .25 * Math.sin(t * 3.7 + s.o + j * 2) + .15 * pulse), x = s.x + j * 3 * u * s.s, w = 2.6 * u * s.s, sw = (2 + Math.sin(t * 2.6 + j + s.o)) * u; [["#f0591a", 1], ["#ffc163", .58]].forEach((z) => { g.globalAlpha = Math.min(1, f * 1.2) * .9; g.fillStyle = z[0]; const e = z[1]; g.beginPath(); g.moveTo(x - w * e, hy); g.quadraticCurveTo(x - w * e, hy - h * .5 * e, x + sw * e, hy - (h + 4 * u * f) * e); g.quadraticCurveTo(x + w * 1.1 * e, hy - h * .4 * e, x + w * e, hy); g.fill(); }); } }); }
    for (let i = 0, n = W > 700 * u ? 9 : 5; i < n; i++) { const w = (52 + i % 3 * 16) * u, x = ((i * .37 % 1) * (W + 2 * w) + t * (2.2 + i % 3 * 1.1) * u) % (W + 2 * w) - w; sp(c.smoke, x, hy - (20 + i * 17 % 38) * u, w, 9 * u, .42 * (1 - a * .82)); }
    g.globalAlpha = 1; if (a < 1) g.drawImage(c.land0, 0, 0, W, H); if (a > 0) { g.globalAlpha = a; g.drawImage(c.land1, 0, 0, W, H); }
    const fy = H - 43 * u, ty = fy - 16 * u, lx = cx + 12 * u, ly = ty - 13 * u, L = (1 - .8 * k.ease((p - .84) / .12)) * (.93 + .05 * Math.sin(t * 1.9) + .02 * Math.sin(t * 7.3));
    // the map hangs over the edge and stirs in the wind
    g.globalAlpha = 1; const m0 = cx - 34 * u, mw = 66 * u, yb = (e) => ty + (9 + 1.3 * Math.sin(e * 9 - t * 1.7) + .7 * Math.sin(e * 17 - t * 2.6)) * u; g.fillStyle = k.mix("#a8703c", "#8f8779", a); g.beginPath(); g.moveTo(m0, ty - .2 * u); for (let i = 0; i <= 14; i++) g.lineTo(m0 + mw * i / 14, yb(i / 14)); g.lineTo(m0 + mw, ty - .2 * u); g.fill();
    for (let i = 0; i < 33; i++) { const s = Math.cos(i / 33 * 9 - t * 1.7); g.fillStyle = s > 0 ? "rgba(255,214,150," + (s * .16).toFixed(3) + ")" : "rgba(30,6,4," + (-s * .3).toFixed(3) + ")"; g.fillRect(m0 + mw * i / 33, ty, mw / 33, yb((i + .5) / 33) - ty - .4 * u); }
    g.strokeStyle = "rgba(96,28,16,.7)"; g.lineWidth = .5 * u; for (let j = 0; j < 2; j++) { g.beginPath(); for (let i = 1; i < 14; i++) g.lineTo(m0 + mw * i / 14, ty + (2.4 + j * 3 + Math.sin(i * 1.9 + j * 2)) * u); g.stroke(); }
    g.globalCompositeOperation = "lighter"; sp(c.lamp, lx, ly + 7 * u, 74 * u, 32 * u, .5 * L); sp(c.lamp, lx, ly + u, 15 * u, 9 * u, .8 * L);
    c.st.forEach((s, i) => sp(c.fire, s.x, hy + 5 * u, 44 * u, 8 * u, f * (.24 + .06 * Math.sin(t * 1.3 + i))));
    c.st.forEach((s, i) => sp(c.fire, s.x, H - 20 * u, 62 * u, 17 * u, f * (.1 + .035 * Math.sin(t * 1.7 + i * 2) + .03 * pulse)));
    sp(c.lamp, cx, fy + 15 * u, 92 * u, 13 * u, .16 * L);
    g.globalCompositeOperation = "source-over";
    // a torn sheet caught on the wire
    { const x = cx + 168 * u, y = nearY(x, W, H, u, k) - 13 * u, w = (e) => Math.sin(t * 3 - e * 2) * 1.2 * u; g.globalAlpha = 1; g.fillStyle = k.mix("#c9824a", "#d9d2c6", a); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 5 * u, y + u + w(1)); g.lineTo(x + 10 * u, y + w(2)); g.lineTo(x + 9 * u, y + 5 * u + w(2)); g.lineTo(x + 5 * u, y + 7 * u + w(1)); g.lineTo(x + u, y + 6 * u); g.fill(); }
    // at first light the only red left is in the grass
    const po = k.ease((p - .84) / .1); if (po > 0) { const r = k.rng(77), n = Math.round(W / (15 * u)); g.lineWidth = .6 * u; for (let i = 0; i < n; i++) { const v = (i + r()) / n, x = v * W + Math.sin(v * 40) * 12 * u, z = r(), y = nearY(x, W, H, u, k) + (6 + z * 17) * u, h = (3 + z * 4) * u * po, s = Math.sin(t * 1.1 + x * .05) * .7 * u; g.globalAlpha = po; g.strokeStyle = "#75806d"; g.beginPath(); g.moveTo(x, y); g.lineTo(x + s, y - h); g.stroke(); g.fillStyle = "#c62a1c"; g.beginPath(); g.ellipse(x + s, y - h, (1 + z * .8) * u * po, (.8 + z * .5) * u * po, 0, 0, 7); g.fill(); g.fillStyle = "#4a0d0c"; g.fillRect(x + s - .4 * u, y - h - .2 * u, .8 * u, .7 * u); } }
    // ash falls, embers climb
    const r = k.rng(303), n = Math.round(64 * Math.min(2.4, W / (390 * u))); for (let i = 0; i < n; i++) { const x0 = r(), y0 = r(), z = r(), o = r() * 6.3, em = i % 4 === 0, v = (em ? -9 : 5 + z * 7) * u, span = H + 10 * u, x = (((x0 * W + t * (3 + z * 5) * u + Math.sin(t * .6 + o) * 5 * u) % W) + W) % W, y = (((y0 * span + t * v) % span) + span) % span, s = (.6 + z * z * 1.1) * u; g.globalAlpha = em ? f * (.5 + .3 * Math.sin(t * 2 + o)) : .3 + z * .35; g.fillStyle = em ? "#ff8b3a" : a > .5 ? "#eae6df" : "#c4a294"; g.fillRect(x, y, s, s * (em ? 1 : .7)); }
    g.globalAlpha = 1;
  } };
}
{
  let C = null;
  const TAU = Math.PI * 2, can = (w, h, s, f) => { const c = document.createElement("canvas"); c.width = Math.ceil(w * s); c.height = Math.ceil(h * s); const q = c.getContext("2d"); q.scale(s, s); f(q); return c; };
  const sill = (x, W, u) => (149 - 5 * Math.pow(2 * x / W - 1, 2)) * u;
  const sphere = (q, r, night, k) => { const s = q.createRadialGradient(-r * .62, -r * .5, r * .1, -r * .62, -r * .5, r * 1.72); s.addColorStop(0, k.col("#fff0d2", .22)); s.addColorStop(.3, k.col(night, .04)); s.addColorStop(.55, k.col(night, .5)); s.addColorStop(.8, k.col(night, .93)); s.addColorStop(1, k.col(night, .98)); q.fillStyle = s; q.fillRect(-r, -r, 2 * r, 2 * r); };
  // ringed planet, light from the upper left
  const planet = (q, k, r) => {
    const R = k.rng(11), B = ["#f1cf9c", "#e2ac7c", "#cf8c6a", "#eac294", "#b8755f", "#dba67c"], T = -.2, F = .2;
    const ring = (a, b) => { const n = k.rng(5); for (let i = 0; i < 44; i++) { const m = i / 43, d = r * (1.36 + m * .94), gap = m > .6 && m < .69; const al = (gap ? .05 : (.3 + .5 * n()) * (m < .16 ? .35 : 1) * (m > .92 ? .45 : 1)); q.lineWidth = r * .024; q.strokeStyle = k.mix("#f4dcb4", "#a8827c", n() * .8, al); q.beginPath(); q.arc(0, 0, d, a, b); q.stroke(); } };
    q.rotate(T); q.save(); q.scale(1, F); ring(Math.PI, TAU); q.restore();
    q.save(); q.globalCompositeOperation = "destination-out"; const s = q.createLinearGradient(r * .8, 0, r * 1.95, 0); s.addColorStop(0, "rgba(0,0,0,.92)"); s.addColorStop(.7, "rgba(0,0,0,.8)"); s.addColorStop(1, "rgba(0,0,0,0)"); q.fillStyle = s; q.fillRect(r * .5, -r * .6, r * 1.6, r * .6); q.restore();
    q.save(); q.beginPath(); q.arc(0, 0, r, 0, TAU); q.clip(); q.fillStyle = "#d9a077"; q.fillRect(-r, -r, 2 * r, 2 * r);
    for (let y = -1.1; y < 1.1;) { const h = .04 + R() * .13; q.fillStyle = k.col(B[Math.floor(R() * 6)], .85); q.beginPath(); q.ellipse(0, (y - .16) * r, r * 1.25, r * .2, 0, 0, Math.PI); q.lineTo(-r * 1.25, r * 1.2); q.lineTo(r * 1.25, r * 1.2); q.fill(); y += h; }
    q.lineWidth = r * .012; for (let i = 0; i < 34; i++) { const y = (R() * 2 - 1.1) * r, a = R() * 2.4; q.strokeStyle = k.col(R() < .5 ? "#fbe6c0" : "#8f5650", .28); q.beginPath(); q.ellipse(0, y, r * 1.05, r * .2, 0, a, a + .3 + R() * .9); q.stroke(); }
    q.strokeStyle = k.col("#4a2c3a", .5); q.lineWidth = r * .1; q.beginPath(); q.ellipse(0, r * .1, r * 1.36, r * .3, 0, 0, Math.PI); q.stroke();
    q.rotate(-T); sphere(q, r, "#0b1226", k); const e = q.createLinearGradient(-r * .74, -r * .62, r * .5, r * .42); e.addColorStop(0, k.col("#ffe9c4", .85)); e.addColorStop(.42, k.col("#ffe0b8", 0)); e.addColorStop(.5, k.col("#101931", 0)); e.addColorStop(.85, "#101931"); q.restore(); q.lineWidth = r * .035; q.strokeStyle = e; q.beginPath(); q.arc(0, 0, r * .99, 0, TAU); q.stroke();
    q.save(); q.scale(1, F); ring(0, Math.PI); q.restore();
  };
  const moon = (q, k, r, a, b, sd) => { const R = k.rng(sd); q.beginPath(); q.arc(0, 0, r, 0, TAU); q.clip(); q.fillStyle = a; q.fillRect(-r, -r, 2 * r, 2 * r); q.fillStyle = k.col(b, .3); for (let i = 0; i < 16; i++) { q.beginPath(); q.ellipse((R() * 2 - 1) * r, (R() * 2 - 1) * r, r * (.05 + R() * .22), r * (.04 + R() * .14), 0, 0, TAU); q.fill(); } sphere(q, r, "#101a33", k); };
  const line = (q, pts, w, c) => { q.lineWidth = w; q.strokeStyle = c; q.beginPath(); q.moveTo(pts[0], pts[1]); if (pts.length > 4) q.quadraticCurveTo(pts[2], pts[3], pts[4], pts[5]); else q.lineTo(pts[2], pts[3]); q.stroke(); };
  // deep padded seat, three quarters from behind, turned to the window on the left
  const chair = (q, k, x, H, u, s, sun) => { q.save(); q.translate(x, H); q.scale(u * s, u * s); q.lineCap = q.lineJoin = "round";
    const lg = (x0, y0, x1, y1, ...c) => { const l = q.createLinearGradient(x0, y0, x1, y1); c.forEach((v, i) => l.addColorStop(i / (c.length - 1), v)); return l; }, P = (d, f) => { q.fillStyle = f; q.fill(new Path2D(d)); }, L = (d, w, c) => { q.lineWidth = w; q.strokeStyle = c; q.stroke(new Path2D(d)); }, rim = k.col(sun ? "#fff0cf" : "#f2c79a", sun ? 1 : .75), hide = sun ? ["#c08a68", "#7d5448", "#3f2d36"] : ["#8d6455", "#5f4545", "#33262f"];
    // foot
    P("M4,-22 L20,-22 L18,2 L6,2 Z", lg(4, 0, 20, 0, "#3d465f", "#1a2032", "#0b0f1a"));
    // seat cushion on its tray
    P("M-27,-24 L10,-20 L30,-20 L30,-15 Q12,-13 -20,-17 Q-26,-18 -27,-24 Z", "#151a29");
    P("M-24,-37 Q-31,-37 -31.5,-30 Q-32,-22 -25,-21.5 L6,-18 L10,-36 Z", lg(0, -38, 0, -19, ...hide)); L("M-30.5,-28 Q-14,-27.5 6,-25.500", .7, k.col("#20161f", .7)); L("M-30.8,-32 Q-30,-36.7 -24,-37 L-6,-37", 1, rim);
    // headrest: soft side, then its back
    L("M19,-80 L20,-90 M29,-79 L30,-89", 2, "#6c7690");
    P("M17,-104 Q9,-104 9,-97 L9.5,-91 Q10,-86 17,-86 L24,-86 L24,-104 Z", lg(9, 0, 20, 0, ...hide)); P("M20,-104.5 L34,-102.5 Q39,-102 39,-97 L38.5,-90 Q38,-86 33,-86 L20,-86 Q15.5,-86 15.5,-91 L15,-99 Q15,-105 20,-104.5 Z", lg(15, -100, 40, -90, sun ? "#5d4850" : "#4b3c48", "#322a38", "#1d1a28"));
    L("M10,-92 L9.7,-98 Q10,-103.5 17,-104 L33,-102.300", .9, rim);
    // backrest: thick bolster, then the shell
    P("M8,-86 Q-2,-86 -4,-76 Q-6,-64 -7,-52 Q-9,-38 -9,-28 Q-9,-19 0,-18.5 L12,-18 L18,-86 Z", lg(-8, 0, 9, 0, ...hide)); for (let i = 0; i < 6; i++) { const y = -75 + i * 9; q.lineWidth = .7; q.strokeStyle = k.col("#20161f", .6); q.beginPath(); q.moveTo(-3.6 - i * .9, y); q.quadraticCurveTo(0, y + 1.8, 5 - i * .8, y + 1); q.stroke(); }
    const shell = "M13,-87 L37,-83.5 Q45,-82 45,-74 Q45,-62 42,-50 Q40,-38 39.5,-27 Q39,-18.5 31,-18 L9,-16.5 Q1,-16.5 1,-25 Q1.5,-40 3,-54 Q4,-68 5,-78 Q6,-88 13,-87 Z"; P(shell, lg(2, -60, 45, -45, sun ? "#64505a" : "#51424e", "#372f3e", "#1c1a28"));
    P("M15,-79 L35,-76.5 Q38.5,-76 38.3,-71 Q38,-60 35.5,-49 Q34.5,-44 30,-44 L12.5,-44.5 Q8.5,-45 9,-50 Q10,-62 11,-74 Q11.5,-79.5 15,-79 Z", lg(9, -76, 38, -48, "#5b4850", "#3e333f", "#262130")); for (const m of [.25, .5, .75]) L("M" + (15 + m * 20) + "," + (-79 + m * 2.5) + " Q" + (12 + m * 27) + ",-62 " + (12.5 + m * 18) + ",-44.500", .7, k.col("#191521", .7));
    L("M9,-37 L34.5,-36.5 L33.5,-24.5 L8,-24 Z", .7, k.col("#8d7a86", .35)); P("M9,-37 L34.5,-36.5 L34.2,-33.5 L8.8,-34 Z", k.col("#15121d", .6));
    L("M2,-32 Q3,-46 4,-56 Q5,-68 6,-78 Q7,-86.5 13,-86.300", .8, k.col("#c79a86", sun ? .8 : .4)); L("M-8.6,-34 Q-8,-44 -6.6,-53 Q-5.6,-64 -3.7,-76 Q-1.5,-85.6 8,-86 L37,-83.200", 1.1, rim);
    // near arm
    P("M-15,-46 L-9,-46 L-6,-24 L-12,-24 Z", "#1a2030"); P("M-25,-52 Q-30,-52 -30,-48.5 Q-30,-45 -25,-44.7 L4,-43 Q8,-43 8,-46.5 Q8,-50 4,-50.3 Z", lg(0, -52, 0, -43, ...hide)); L("M-29.5,-49 Q-29,-51.8 -25,-51.9 L3,-50.200", 1, rim); q.restore(); };
  const posts = (W, u) => W / u > 600 ? [[.055, .085, 8], [.53, .53, 6], [.945, .915, 8]] : [[.535, .535, 5.5]], seats = (W, u) => W / u > 600 ? [[.85, .92], [.72, 1]] : [[.745, 1]];
  const inside = (q, k, W, H, u, sun) => {
    const R = k.rng(77);
    for (const [a, w, al] of [[.2, 26, .035], [.27, 7, .03], [.66, 34, .035]]) { q.fillStyle = k.col("#cfe0ff", al); q.beginPath(); q.moveTo(W * a, 0); q.lineTo(W * a + w * u, 0); q.lineTo(W * a + (w - 60) * u, H); q.lineTo(W * a - 60 * u, H); q.fill(); }
    // window posts
    for (const [b, a, w] of posts(W, u)) { const x = W * b, z = W * a, v = w * u; q.fillStyle = "#111626"; q.beginPath(); q.moveTo(z - v / 2, 0); q.lineTo(z + v / 2, 0); q.lineTo(x + v / 2, 140 * u); q.lineTo(x + v * 1.2, 152 * u); q.lineTo(x - v * 1.2, 152 * u); q.lineTo(x - v / 2, 140 * u); q.fill(); line(q, [z - v * .3, 0, x - v * .3, 141 * u], v * .3, "#2c3550"); line(q, [z - v * .45, 0, x - v * .45, 140 * u], .7 * u, k.col("#b9a59c", .6)); q.fillStyle = k.col("#a9b4cc", .3); for (let y = 66; y < 146; y += 13) q.fillRect(x + (z - x) * (1 - y / 146) - .5 * u, y * u, u, u); }
    // hull at both ends
    for (const d of [0, 1]) { q.save(); if (d) { q.translate(W, 0); q.scale(-1, 1); } q.fillStyle = "#0a0e19"; q.beginPath(); q.moveTo(0, 0); q.lineTo(44 * u, 0); q.quadraticCurveTo(12 * u, 66 * u, 9 * u, 104 * u); q.quadraticCurveTo(8 * u, 138 * u, 22 * u, 152 * u); q.lineTo(0, 160 * u); q.fill(); q.strokeStyle = k.col(d ? "#d9a985" : "#56607a", d ? .5 : .35); q.lineWidth = u; q.beginPath(); q.moveTo(44 * u, 0); q.quadraticCurveTo(12 * u, 66 * u, 9 * u, 104 * u); q.quadraticCurveTo(8 * u, 138 * u, 22 * u, 152 * u); q.stroke(); q.restore(); }
    // desk under the glass
    const top = (dy) => { q.beginPath(); q.moveTo(0, sill(0, W, u) + dy); q.quadraticCurveTo(W / 2, sill(W / 2, W, u) * 2 - sill(0, W, u) + dy, W, sill(W, W, u) + dy); };
    const s = q.createLinearGradient(0, 144 * u, 0, H); s.addColorStop(0, "#2b3248"); s.addColorStop(.2, "#1c2235"); s.addColorStop(.24, "#121726"); s.addColorStop(1, "#070a12"); top(0); q.lineTo(W, H); q.lineTo(0, H); q.fillStyle = s; q.fill();
    q.lineWidth = .9 * u; const l = q.createLinearGradient(0, 0, W, 0); l.addColorStop(0, k.col("#8a93ad", .4)); l.addColorStop(.34, k.col("#f6cfa0", .95)); l.addColorStop(.62, k.col("#c79a86", .6)); l.addColorStop(1, k.col("#6d7894", .4)); q.strokeStyle = l; top(0); q.stroke(); q.strokeStyle = "#060911"; q.lineWidth = 1.4 * u; top(6 * u); q.stroke();
    for (let x = 12 * u, i = 0; x < W - 24 * u; i++) { const m = [0, 1, 2, 0, 3, 1][i % 6], y = sill(x, W, u) + 9.5 * u, w = [27, 24, 30, 20][m] * u; if (busy(x, W, u)) { x += w + 4 * u; continue; }
      if (m === 0) for (let j = 0; j < 2; j++) { const c = x + (6 + j * 13) * u, e = y + 6 * u; k.glow(q, c, e, 10 * u, "#ffa94f", .22); q.fillStyle = "#1d1714"; q.beginPath(); q.arc(c, e, 5 * u, 0, TAU); q.fill(); q.fillStyle = k.col("#ffbc6b", .28); q.beginPath(); q.arc(c, e, 4.2 * u, 0, TAU); q.fill(); q.strokeStyle = k.col("#ffd9a0", .8); q.lineWidth = .6 * u; for (let n = 0; n < 7; n++) { const a = 2.6 + n * .68; q.beginPath(); q.moveTo(c + Math.cos(a) * 3 * u, e + Math.sin(a) * 3 * u); q.lineTo(c + Math.cos(a) * 4 * u, e + Math.sin(a) * 4 * u); q.stroke(); } }
      if (m === 1) for (let a = 0; a < 6; a++) for (let b = 0; b < 3; b++) { const o = R(); q.fillStyle = o < .22 ? k.col("#ffb45e", .75) : o < .3 ? k.col("#7fcabc", .7) : "#2a3147"; q.fillRect(x + a * 3.5 * u, y + (1 + b * 4) * u, 2.2 * u, 2 * u); }
      if (m === 2) { q.fillStyle = "#0a1a20"; q.fillRect(x, y, 25 * u, 12 * u); q.strokeStyle = "#343d56"; q.lineWidth = .8 * u; q.strokeRect(x, y, 25 * u, 12 * u); q.fillStyle = k.col("#7fcabc", .13); for (let a = 1; a < 5; a++) q.fillRect(x + a * 5 * u, y, .5 * u, 12 * u); q.fillRect(x, y + 6 * u, 25 * u, .5 * u); }
      if (m === 3) for (let a = 0; a < 4; a++) { q.fillStyle = "#05070d"; q.fillRect(x + a * 4.6 * u, y + u, 1.2 * u, 11 * u); q.fillStyle = "#8b93a8"; q.fillRect(x + (a * 4.6 - .9) * u, y + (2 + R() * 7) * u, 3 * u, 1.8 * u); }
      x += w + 4 * u; }
    // seats, with their shade on the desk
    const seat = (x, z) => { const b = q.createRadialGradient(x + 12 * u, H - 22 * u, 0, x + 12 * u, H - 22 * u, 40 * u); b.addColorStop(0, "rgba(3,5,11,.75)"); b.addColorStop(1, "rgba(3,5,11,0)"); q.fillStyle = b; q.save(); top(0); q.lineTo(W, H); q.lineTo(0, H); q.clip(); q.fillRect(x - 40 * u, 118 * u, 100 * u, 70 * u); q.restore(); chair(q, k, x, H, u, z, sun); };
    for (const [m, z] of seats(W, u)) seat(W * m, z);
    // jar on the desk
    const x = jarX(W, u), y = sill(x, W, u) + 3 * u; q.fillStyle = "rgba(3,5,11,.6)"; q.beginPath(); q.ellipse(x, y, 10 * u, 1.8 * u, 0, 0, TAU); q.fill();
    const jar = () => { q.beginPath(); q.moveTo(x - 5 * u, y - 19 * u); q.quadraticCurveTo(x - 5 * u, y - 16.5 * u, x - 8 * u, y - 14 * u); q.lineTo(x - 8 * u, y - 2 * u); q.quadraticCurveTo(x - 8 * u, y, x - 6 * u, y); q.lineTo(x + 6 * u, y); q.quadraticCurveTo(x + 8 * u, y, x + 8 * u, y - 2 * u); q.lineTo(x + 8 * u, y - 14 * u); q.quadraticCurveTo(x + 5 * u, y - 16.5 * u, x + 5 * u, y - 19 * u); };
    q.save(); jar(); q.clip(); q.fillStyle = k.col("#a9c6d6", .16); q.fillRect(x - 9 * u, y - 20 * u, 18 * u, 20 * u); q.fillStyle = "#2a1f22"; q.fillRect(x - 9 * u, y - 8 * u, 18 * u, 8 * u); q.fillStyle = "#6d5046"; for (let i = 0; i < 16; i++) q.fillRect(x + (R() * 15 - 8) * u, y - (1 + R() * 7) * u, 1.4 * u, u); q.restore();
    q.fillStyle = k.col("#fff0d6", .6); q.fillRect(x - 6.8 * u, y - 13 * u, 1.1 * u, 10 * u); q.strokeStyle = k.col("#dbe6ee", .45); q.lineWidth = .7 * u; jar(); q.stroke(); q.fillStyle = k.col("#f2dcc0", .7); q.fillRect(x - 5.8 * u, y - 19.6 * u, 11.6 * u, 1.1 * u);
    if (sun) { q.globalCompositeOperation = "source-atop"; const a = q.createRadialGradient(W * .2, 100 * u, 0, W * .2, 100 * u, W * .75); a.addColorStop(0, k.col("#ffcf96", .2)); a.addColorStop(.45, k.col("#d9b4a0", .13)); a.addColorStop(1, k.col("#7fa4dc", .05)); q.fillStyle = a; q.fillRect(26 * u, 0, W, H); const f = q.createLinearGradient(0, 0, 26 * u, 0); f.addColorStop(0, k.col("#ffcf96", .02)); f.addColorStop(1, k.col("#ffcf96", .17)); q.fillStyle = f; q.fillRect(0, 0, 26 * u, H); q.globalCompositeOperation = "source-over"; q.lineWidth = 1.3 * u; const b = q.createLinearGradient(0, 0, W, 0); b.addColorStop(0, "#ffe9c2"); b.addColorStop(.35, k.col("#ffe3b8", .9)); b.addColorStop(1, k.col("#c9b4b4", .4)); q.strokeStyle = b; const e = [...seats(W, u)].map(([m, z]) => [W * m - 33 * u * z, W * m + 40 * u * z]); q.save(); q.beginPath(); q.rect(0, 0, W, H); for (const [l, r] of e) q.rect(r, 0, l - r, H); q.clip("evenodd"); top(0); q.stroke(); q.restore(); }
  };
  // blue cloud that opens near the end, and the far sun
  const cloud = (q, k, w, h) => { const R = k.rng(42); for (let i = 0; i < 46; i++) { const m = R(), b = (R() + R() - 1) * .3, x = w * (.14 + m * .72), y = h * (.66 - m * .3 + b * (1 - Math.abs(m - .5))); k.glow(q, x, y, h * (.1 + R() * .2), ["#2f6fc4", "#3f9ad0", "#4a58b8", "#6fc3dc"][i % 4], .16); } q.globalCompositeOperation = "destination-out"; for (let i = 0; i < 9; i++) { const m = i / 8; k.glow(q, w * (.2 + m * .6), h * (.62 - m * .24 + Math.sin(i * 2.3) * .05), h * (.06 + R() * .07), "#000000", .5, false); } q.globalCompositeOperation = "source-over"; };
  const busy = (x, W, u) => seats(W, u).some(([m]) => x > W * m - 58 * u && x < W * m + 44 * u);
  const jarX = (W, u) => Math.max(37 * u, W * .115);
  const mug = (q, k) => { q.lineWidth = 1.7; q.strokeStyle = "#8f8078"; q.beginPath(); q.arc(6, .3, 3.2, -1.4, 1.5); q.stroke(); const s = q.createLinearGradient(-6, 0, 6, 0); s.addColorStop(0, "#f6e2c2"); s.addColorStop(.4, "#c9ad97"); s.addColorStop(1, "#4d4656"); q.fillStyle = s; q.beginPath(); q.moveTo(-5.5, -6); q.lineTo(-5, 5); q.quadraticCurveTo(-4.6, 6.6, -3, 6.8); q.lineTo(3, 6.8); q.quadraticCurveTo(4.6, 6.6, 5, 5); q.lineTo(5.5, -6); q.fill(); q.fillStyle = k.col("#8c4f42", .8); q.fillRect(-5.2, 1.6, 10.3, 1.7); q.fillStyle = "#e9d3b6"; q.beginPath(); q.ellipse(0, -6, 5.6, 1.8, 0, 0, TAU); q.fill(); q.fillStyle = "#38252a"; q.beginPath(); q.ellipse(0, -5.9, 4.7, 1.25, 0, 0, TAU); q.fill(); };
  const build = (g, W, H, u, k) => { const s = g.canvas.width / W, key = W + "," + H + "," + s; if (C && C.key === key) return C; const r = (W / u > 600 ? 36 : 31) * u, R = k.rng(3), st = [];
    for (let l = 0; l < 3; l++) { const a = [], n = Math.round(W / u * [.3, .13, .04][l]); for (let i = 0; i < n; i++) a.push(R(), (52 + R() * 100) * u, [.55, .85, 1.3][l] * u * (.8 + R() * .5)); st.push(a); }
    return C = { key, r, st, pl: can(r * 5, r * 3.2, s * 1.3, (q) => { q.translate(r * 2.5, r * 1.6); k.glow(q, -r * .2, -r * .16, r * 1.55, "#d9946c", .28); planet(q, k, r); }), lamp: can(20, 20, s, (q) => k.glow(q, 10, 10, 10, "#ffa94f", .5)), m1: can(20 * u, 20 * u, s, (q) => { q.translate(10 * u, 10 * u); moon(q, k, 8 * u, "#b9aab4", "#6f6480", 4); }), m2: can(10 * u, 10 * u, s, (q) => { q.translate(5 * u, 5 * u); moon(q, k, 3.2 * u, "#d8b69c", "#8d6c6c", 9); }), mug: can(26 * u, 22 * u, s, (q) => { q.translate(12 * u, 11 * u); q.scale(u, u); mug(q, k); }), ins: can(W, H, s, (q) => inside(q, k, W, H, u, 0)), lit: can(W, H, s, (q) => inside(q, k, W, H, u, 1)), neb: can(300, 130, 1.6, (q) => cloud(q, k, 300, 130)),
      sun: can(120, 120, s, (q) => { k.glow(q, 60, 60, 60, "#ffd9a0", .55); k.glow(q, 60, 60, 24, "#fff1d6", .8); const l = q.createLinearGradient(6, 0, 114, 0); l.addColorStop(0, "rgba(255,236,205,0)"); l.addColorStop(.5, "rgba(255,244,224,.7)"); l.addColorStop(1, "rgba(255,236,205,0)"); q.fillStyle = l; q.beginPath(); q.ellipse(60, 60, 54, .7, 0, 0, TAU); q.fill(); q.fillStyle = "#fffaf0"; q.beginPath(); q.arc(60, 60, 5.2, 0, TAU); q.fill(); }), warm: can(80, 80, 1, (q) => k.glow(q, 40, 40, 40, "#f0a870", .6)), gold: can(80, 80, 1, (q) => k.glow(q, 40, 40, 40, "#ffdca4", .75)) }; };
  SC["zeitgeist"] = { cd: "black-sabbath-13", song: /^zeitgeist/i,
    back(g, W, H, u, k) {
      k.sky(g, W, H, [[0, "#050813"], [.4, "#0b1429"], [.7, "#17223f"], [.85, "#272e4e"], [1, "#0a0e19"]]); const R = k.rng(21);
      for (let i = 0; i < 26; i++) { const m = i / 25, x = W * (m * 1.1 - .05), y = (142 - m * 62 + (R() - .5) * 26) * u; k.glow(g, x, y, (26 + R() * 40) * u * (W / u > 600 ? 1.5 : 1), ["#5a4668", "#3b5078", "#7a5464"][i % 3], .17); }
      g.fillStyle = k.col("#cdd3ea", .3); for (let i = 0; i < W / u * 1.1; i++) { const m = R(); g.fillRect(W * m, (142 - m * 62 + (R() + R() + R() - 1.5) * 46) * u, .5 * u, .5 * u); }
    },
    move(g, W, H, u, k, t, p) {
      const c = build(g, W, H, u, k), S = Math.sin, r = c.r, roll = S(t * .045) * .022;
      // outside: the ship turns, so everything slides by
      g.save(); g.translate(W / 2, 110 * u); g.rotate(roll); g.translate(-W / 2, -110 * u);
      const L = W + 40 * u; c.st.forEach((a, l) => { g.fillStyle = ["rgba(190,202,235,.6)", "rgba(226,228,244,.85)", "rgba(255,238,214,.95)"][l]; const d = t * [.35, .6, 1][l] * u; for (let i = 0; i < a.length; i += 3) { const x = (a[i] * L + d) % L - 20 * u, z = a[i + 2]; if (l === 2) g.globalAlpha = .7 + .3 * S(t * .9 + i); g.fillRect(x, a[i + 1], z, z); } g.globalAlpha = 1; });
      // the cloud opens, the far sun slides in from the left, the planet leaves
      const nb = k.ease((p - .4) / .45), d = k.ease((p - .6) / .32), sm = k.cl((p - .58) / .42, 0, 1), sx = -26 * u + (W * .235 + 26 * u) * (1 - (1 - sm) * (1 - sm)), sy = (102 - 15 * k.ease(sm)) * u, nw = Math.min(W * .74, 560 * u), nh = 118 * u;
      if (nb > 0) { g.globalAlpha = nb; g.drawImage(c.neb, W * (.2 + .07 * p) - nw * .42, 46 * u, nw, nh); g.globalAlpha = 1; }
      if (sm > 0) g.drawImage(c.sun, sx - 60 * u, sy - 60 * u, 120 * u, 120 * u);
      const px = W * (.27 + .2 * p), py = (104 + 9 * p + S(t * .05) * 1.5) * u, z = 1.32 - .84 * k.ease(p * .92 + .04), o = t * .035 + .8, mx = px + Math.cos(o) * r * 2.75 * z, my = py - S(o) * r * .5 * z - Math.cos(o) * r * .55 * z, m2 = () => g.drawImage(c.m2, mx - 5 * u, my - 5 * u, 10 * u, 10 * u);
      if (S(o) > 0) m2(); g.drawImage(c.pl, px - r * 2.5 * z, py - r * 1.6 * z, r * 5 * z, r * 3.2 * z); if (S(o) <= 0) m2();
      const qx = W * (.6 + .06 * p); g.drawImage(c.m1, qx - 10 * u, 74 * u, 20 * u, 20 * u);
      g.fillStyle = "rgba(255,222,184,.4)"; for (let i = 0; i < 16 * W / u / 390; i++) { const x = ((i * .618 % 1) * L + t * (2.2 + i % 4) * u) % L - 20 * u; g.fillRect(x, (76 + (i * 37 % 66) + S(t * .2 + i) * 2) * u, (.9 + i % 3 * .4) * u, .6 * u); }
      g.restore(); if (d < 1) g.drawImage(c.ins, 0, 0, W, H); if (d > 0) { g.globalAlpha = d; g.drawImage(c.lit, 0, 0, W, H); g.globalAlpha = 1; }
      // light on the desk follows the planet, then the sun; shadows lean away from it
      const lp = 1 - .75 * k.ease(p / .75), lx = px + (sx - px) * d; g.save(); g.beginPath(); g.moveTo(0, sill(0, W, u)); g.quadraticCurveTo(W / 2, sill(W / 2, W, u) * 2 - sill(0, W, u), W, sill(W, W, u)); g.lineTo(W, H); g.lineTo(0, H); g.clip(); g.globalCompositeOperation = "lighter"; g.globalAlpha = .75 * lp; g.drawImage(c.warm, px - 95 * u, 128 * u, 190 * u, 42 * u); if (d > 0) { g.globalAlpha = .8 * d; g.drawImage(c.gold, sx - 120 * u, 126 * u, 240 * u, 46 * u); } g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; g.fillStyle = k.col("#04060d", .2 + .3 * Math.max(lp, d));
      for (const [b, , w] of posts(W, u)) { const x = W * b, v = w * u, q = k.cl((x - lx) * .16, -40 * u, 40 * u); g.beginPath(); g.moveTo(x - v, 151 * u); g.lineTo(x + v, 151 * u); g.lineTo(x + v * 1.3 + q, H); g.lineTo(x - v * 1.1 + q, H); g.fill(); } { const x = jarX(W, u), q = k.cl((x - lx) * .2, -16 * u, 16 * u); g.beginPath(); g.ellipse(x + q, sill(x, W, u) + 3.6 * u, 9 * u + Math.abs(q) * .5, 1.8 * u, 0, 0, TAU); g.fill(); } g.restore();
      // plant in the jar
      const jx = jarX(W, u), jy = sill(jx, W, u) - 4 * u, la = k.mix("#a5bd86", "#e6dfa0", d * .7), lb = k.mix("#4b7a62", "#7fa36c", d * .7); g.lineCap = "round";
      for (let i = 0; i < 5; i++) { const a = [-.62, .5, -.2, .22, .02][i] + S(t * .5 + i * 1.7) * .045, h = [25, 27, 35, 33, 41][i] * u, ex = jx + S(a) * h * .85, ey = jy - Math.cos(a) * h, cx = jx + S(a) * h * .12, cy = jy - h * .6; line(g, [jx + (i - 2) * u * .7, jy, cx, cy, ex, ey], .9 * u, "#4a7560");
        for (let j = 0; j < 3; j++) { const m = [1, .78, .6][j], n = 1 - m, bx = n * n * jx + 2 * n * m * cx + m * m * ex, by = n * n * jy + 2 * n * m * cy + m * m * ey, d = a + [0, -1.05, 1.05][j], q = (j ? 8 : 9.5) * u, sx = S(d), sy = -Math.cos(d); for (const e of [-1, 1]) { g.fillStyle = e < 0 ? la : lb; g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx + sx * q * .45 + sy * e * q * -.36, by + sy * q * .45 + sx * e * q * .36, bx + sx * q, by + sy * q); g.fill(); } } }
      // loose belt over the empty seat
      const cx = W * seats(W, u).slice(-1)[0][0], a = S(t * .42), b = S(t * .33 + 1); g.save(); g.translate(cx, H); g.scale(u, u); for (const [x, y, x1, y1, x2, y2] of [[-4.5, -72, -14 + a * 2, -80, -21 + b * 2.5, -69 + a * 2.5], [-16, -37, -25 + b, -34, -34 + a * 1.5, -40 + b * 2]]) { line(g, [x, y, x1, y1, x2, y2], 1.7, "#a87a63"); g.save(); g.translate(x2, y2); g.rotate(Math.atan2(y2 - y1, x2 - x1)); g.fillStyle = "#b4b9c6"; g.fillRect(-.5, -1.7, 4, 3.4); g.fillStyle = "#4a4f60"; g.fillRect(1, -.6, 1.6, 1.2); g.restore(); } g.restore();
      // mug and its drops
      const ux = W * .61 + S(t * .11) * 6 * u, uy = (117 + S(t * .23) * 3.5) * u; g.save(); g.translate(ux, uy); g.rotate(-.5 + S(t * .13) * .45); g.drawImage(c.mug, -12 * u, -11 * u, 26 * u, 22 * u); g.restore();
      for (let i = 0; i < 4; i++) { const x = ux - (9 + i * 5.2 + S(t * .3 + i) * 1.3) * u, y = uy - (9 + i * 2.6 + S(t * .4 + i * 2) * 1.8) * u, q = [2, 1.4, 1, .7][i] * u; g.fillStyle = "#7a4a3c"; g.beginPath(); g.arc(x, y, q, 0, TAU); g.fill(); g.fillStyle = "#ffdcae"; g.fillRect(x - q * .6, y - q * .6, q * .5, q * .5); }
      // tired instruments: needles, a trace, slow lamps that fade as the song goes
      const pw = 1 - .5 * k.ease(p), R = [27, 24, 30, 27, 20, 24]; for (let x = 12 * u, i = 0; x < W - 24 * u; i++) { const m = i % 6, y = sill(x, W, u) + 9.5 * u; if (busy(x, W, u)) { x += (R[m] + 4) * u; continue; } g.lineWidth = .8 * u;
        if (m === 0 || m === 3) for (let j = 0; j < 2; j++) { const w = x + (6 + j * 13) * u, e = y + 6 * u, n = 3.4 + 1.8 * pw + S(t * (.5 + j * .3) + i) * .22; g.strokeStyle = "#ffe6bd"; g.beginPath(); g.moveTo(w, e); g.lineTo(w + Math.cos(n) * 3.6 * u, e + S(n) * 3.6 * u); g.stroke(); }
        if (m === 2) { g.strokeStyle = k.col("#8fdccc", .35 + .5 * pw); g.beginPath(); for (let j = 0; j <= 23; j++) { const f = j / 23, h = Math.exp(-Math.pow((f - (t * .16 % 1.4) + .2) * 9, 2)); g.lineTo(x + (1 + j) * u, y + (6 - h * 4 * pw + S(j * 1.3 + t * 2) * .35) * u); } g.stroke(); }
        if (m === 1 || m === 5) { const v = k.beat(t + i * .7, 18), l = .5 + .5 * Math.cos(v.f * TAU); g.globalAlpha = l * pw; g.drawImage(c.lamp, x - u, y - 3 * u, 18 * u, 18 * u); g.globalAlpha = 1; g.fillStyle = k.col("#ffd08c", .25 + .7 * l * pw); g.fillRect(x + 7 * u, y + 5 * u, 2.2 * u, 2 * u); }
        x += (R[m] + 4) * u; }
      g.fillStyle = "rgba(255,226,190,.4)"; for (let i = 0; i < 12 * W / u / 390; i++) g.fillRect(((i * .381 + .07) % 1) * W + S(t * .12 + i * 2) * 9 * u, (84 + i * 29 % 72 + S(t * .17 + i) * 5) * u, .9 * u, .9 * u);
      if (d > 0) { g.globalCompositeOperation = "lighter"; g.globalAlpha = .3 * d; g.drawImage(c.gold, sx - 80 * u, sy - 55 * u, 160 * u, 110 * u); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; }
    } };
}
