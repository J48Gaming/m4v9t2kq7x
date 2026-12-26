// Original drawing; no cover art, logos, characters or lyrics.
{
  // Lengths are in units of u (the scene scales the canvas). One point perspective: s is the size at a depth,
  // s = 1 at the pin decks, about 2.7 at the near edge. Floor y = HY + FL * s, ceiling y = HY - CE * s.
  let S = null;
  const HY = 56, FL = 48, CE = 17, P = 74, TAU = Math.PI * 2, BPM = 110, FOUL = 2.42;
  const fy = (s) => HY + FL * s, cy = (s) => HY - CE * s;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(c.width / w, c.height / h); f(g); return c; };
  const mod = (a, b) => ((a % b) + b) % b, frac = (x) => x - Math.floor(x), hash = (a, b) => frac(Math.sin(a * 127.1 + b * 311.7) * 43758.5453);
  const lin = (g, x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach((v) => q.addColorStop(v[0], v[1])); return q; };
  const quad = (g, a, c) => { g.fillStyle = c; g.beginPath(); a.forEach((v, i) => i ? g.lineTo(v[0], v[1]) : g.moveTo(v[0], v[1])); g.closePath(); g.fill(); };
  const PINS = []; for (let r = 0; r < 4; r++) for (let c = 0; c <= r; c++) PINS.push([(c - r / 2) * 12.6, r]);
  const pinY = (r) => fy(.985 - r * .034);
  const BALLS = [["#d8432f", "#ff9a7a", "#7c1d1c"], ["#1f8d8b", "#8fe6d8", "#0d4450"], ["#e9b44a", "#fff0b8", "#8f5a20"], ["#39466e", "#a9b9e2", "#171d3a"], ["#efe0c0", "#ffffff", "#9c8264"]];

  const pin = (g) => { // foot at 0,0, 19 tall
    const body = () => { g.beginPath(); g.moveTo(-1.5, 0); g.bezierCurveTo(-2.6, -3.4, -3.5, -5.4, -2.9, -8.2); g.bezierCurveTo(-2.4, -10.6, -1.2, -11.8, -1.2, -13.6); g.bezierCurveTo(-1.3, -14.8, -1.9, -15.4, -1.9, -16.9); g.bezierCurveTo(-1.8, -19.6, 1.8, -19.6, 1.9, -16.9); g.bezierCurveTo(1.9, -15.4, 1.3, -14.8, 1.2, -13.6); g.bezierCurveTo(1.2, -11.8, 2.4, -10.6, 2.9, -8.2); g.bezierCurveTo(3.5, -5.4, 2.6, -3.4, 1.5, 0); g.closePath(); };
    g.save(); body(); g.clip(); g.fillStyle = lin(g, -3.2, 0, 3.2, 0, [[0, "#d9c6a6"], [.28, "#fffaf0"], [.55, "#f8ead0"], [1, "#a98b72"]]); g.fillRect(-5, -21, 10, 22);
    g.fillStyle = "#d8432f"; g.fillRect(-4, -14.6, 8, 1); g.fillRect(-4, -12.7, 8, 1); g.fillStyle = "rgba(90,40,30,.28)"; g.fillRect(1.1, -21, 3, 22); g.fillStyle = "rgba(80,40,30,.25)"; g.fillRect(-4, -1.6, 8, 2); g.restore(); };
  const ball = (g, c, r) => { // centre 0,0
    const q = g.createRadialGradient(-r * .35, -r * .45, r * .05, 0, 0, r); q.addColorStop(0, c[1]); q.addColorStop(.3, c[0]); q.addColorStop(.72, c[0]); q.addColorStop(1, c[2]); g.fillStyle = q; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill();
    g.save(); g.clip(); g.strokeStyle = c[1]; g.globalAlpha = .16; g.lineWidth = r * .16; for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(r * (.5 - i * .5), r * .3, r * .9, r * .4, i + .4, 0, 4); g.stroke(); } g.globalAlpha = .5; g.fillStyle = "#fff"; g.beginPath(); g.ellipse(-r * .38, -r * .5, r * .22, r * .12, -.6, 0, TAU); g.fill(); g.restore(); };
  const star = (g, x, y, r, c, n) => { g.strokeStyle = c; g.fillStyle = c; g.lineWidth = .7; for (let i = 0; i < n; i++) { const a = i / n * TAU, q = i % 2 ? r * .62 : r; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); g.stroke(); g.beginPath(); g.arc(x + Math.cos(a) * q, y + Math.sin(a) * q, i % 2 ? .6 : .95, 0, TAU); g.fill(); } g.beginPath(); g.arc(x, y, r * .2, 0, TAU); g.fill(); };

  // the whole hall, fully lit
  const hall = (g, w, h, vx, i0, i1, k) => {
    const X = (n, s) => vx + n * P * s, wall = cy(1), r = k.rng(12);
    // ceiling: walnut slats between glowing coves
    g.fillStyle = lin(g, 0, 0, 0, wall, [[0, "#3d211d"], [1, "#8d4f33"]]); g.fillRect(0, 0, w, wall + 1);
    for (let i = i0; i <= i1; i++) for (let j = 0; j < 8; j++) { const n = i - .5 + j / 8, d = r(); quad(g, [[X(n, 1), wall], [X(n + .125, 1), wall], [X(n + .125, 3.6), cy(3.6)], [X(n, 3.6), cy(3.6)]], d < .5 ? k.col("#1c0d10", .05 + d * .4) : k.col("#ffb070", (d - .5) * .28)); }
    for (let i = i0; i <= i1 + 1; i++) quad(g, [[X(i - .5, 1) - .4, wall], [X(i - .5, 1) + .4, wall], [X(i - .5, 3.6) + 1.6, cy(3.6)], [X(i - .5, 3.6) - 1.6, cy(3.6)]], "#2a1416");
    [1.16, 1.46, 1.9, 2.5].forEach((s) => { const y = cy(s), b = 1.5 * s; g.fillStyle = "#2c1517"; g.fillRect(0, y - b * 1.1, w, b * .8); g.fillStyle = lin(g, 0, y - b * .3, 0, y + b * 2.2, [[0, "rgba(255,226,170,.75)"], [.3, "rgba(255,186,110,.4)"], [1, "rgba(255,160,90,0)"]]); g.fillRect(0, y - b * .3, w, b * 2.5); g.fillStyle = "#ffeec6"; g.fillRect(0, y - b * .35, w, b * .42); });
    // wall strip above the pin decks
    g.fillStyle = lin(g, 0, wall, 0, 51, [[0, "#1f6a6c"], [1, "#134a52"]]); g.fillRect(0, wall, w, 13); g.fillStyle = "#ffe2a8"; g.fillRect(0, wall, w, .8);
    for (let x = mod(vx, 6) - 6; x < w; x += 6) { g.fillStyle = "rgba(6,30,38,.35)"; g.fillRect(x, wall + 1, .8, 11); g.fillStyle = "rgba(150,230,215,.16)"; g.fillRect(x + .8, wall + 1, .7, 11); }
    // floor under everything
    g.fillStyle = "#4a2a22"; g.fillRect(0, 78, w, h - 78);
    for (let i = i0; i <= i1; i++) {
      const cx = X(i, 1), L = cx - P / 2, st = mod(i, 3), pal = [["#e8d6b0", "#c93d2b", "#1b7f80"], ["#1b7f80", "#f0dfba", "#e5a83f"], ["#cb412e", "#f3e2be", "#13606a"]][st];
      // pit: deck, side walls, soft curtain at the back
      g.fillStyle = lin(g, 0, 78, 0, 100, [[0, "#ffe9bd"], [.35, "#c98f5c"], [1, "#6b3a2c"]]); g.fillRect(L, 77, P, 28); for (let x = L + 9; x < L + P - 8; x += 3.4) { g.fillStyle = "rgba(60,25,24,.22)"; g.fillRect(x, 78, 1.3, 20); }
      quad(g, [[X(i - .34, .86), fy(.86)], [X(i + .34, .86), fy(.86)], [X(i + .34, 1), fy(1)], [X(i - .34, 1), fy(1)]], "#e9b878");
      [-1, 1].forEach((d) => { quad(g, [[cx + d * P * .5, 77], [cx + d * P * .4, 77], [cx + d * P * .36, 97], [cx + d * P * .4, 104], [cx + d * P * .5, 104]], "#3b1f1e"); g.fillStyle = "rgba(255,214,150,.4)"; g.fillRect(cx + d * P * .4 - .4, 78, .8, 25); });
      // panel over the deck
      g.fillStyle = lin(g, 0, 51, 0, 78, [[0, k.mix(pal[0], "#ffffff", .14)], [1, k.mix(pal[0], "#2a1018", .16)]]); g.fillRect(L, 51, P, 27);
      g.save(); g.beginPath(); g.rect(L, 51, P, 27); g.clip();
      for (const d of [-1, 1]) { g.fillStyle = pal[1]; g.beginPath(); g.moveTo(cx + d * 37, 78); g.quadraticCurveTo(cx + d * 30, 58, cx + d * 13, 78); g.fill(); g.fillStyle = pal[2]; g.beginPath(); g.moveTo(cx + d * 37, 78); g.quadraticCurveTo(cx + d * 32, 67, cx + d * 21, 78); g.fill(); star(g, cx + d * 24, 60.5, 6, d > 0 ? pal[2] : pal[1], 12); }
      g.restore();
      // small round board that shows the standing pins
      g.fillStyle = "rgba(40,14,16,.3)"; g.beginPath(); g.arc(cx + .6, 65.6, 11, 0, TAU); g.fill(); g.fillStyle = "#e5a83f"; g.beginPath(); g.arc(cx, 64.8, 11, 0, TAU); g.fill(); g.fillStyle = "#2b1519"; g.beginPath(); g.arc(cx, 64.8, 10, 0, TAU); g.fill(); g.fillStyle = "#63382f"; PINS.forEach((v) => { g.beginPath(); g.arc(cx + v[0] * .36, 69.6 - v[1] * 3.6, 1.2, 0, TAU); g.fill(); });
      g.fillStyle = "#5a2f22"; g.fillRect(L - .8, 51, 1.6, 27);
      // lane boards
      const board = lin(g, 0, 100, 0, h, [[0, "#ffdf9f"], [.2, "#efb873"], [.6, "#d58e50"], [1, "#a45d38"]]), T = 2.8;
      quad(g, [[X(i - .5, 1), 104], [X(i + .5, 1), 104], [X(i + .5, T), fy(T)], [X(i - .5, T), fy(T)]], "#7a4430");
      for (const d of [-1, 1]) { quad(g, [[X(i + d * .44, 1), 104], [X(i + d * .34, 1), 104], [X(i + d * .34, FOUL), fy(FOUL)], [X(i + d * .44, FOUL), fy(FOUL)]], lin(g, 0, 104, 0, h, [[0, "#3a1f20"], [1, "#241318"]])); quad(g, [[X(i + d * .385, 1), 104], [X(i + d * .37, 1), 104], [X(i + d * .37, FOUL), fy(FOUL)], [X(i + d * .385, FOUL), fy(FOUL)]], "rgba(255,190,130,.28)"); quad(g, [[X(i + d * .455, 1), 104], [X(i + d * .44, 1), 104], [X(i + d * .44, FOUL), fy(FOUL)], [X(i + d * .455, FOUL), fy(FOUL)]], "rgba(255,206,146,.5)"); }
      quad(g, [[X(i - .34, 1), 103.6], [X(i + .34, 1), 103.6], [X(i + .34, FOUL), fy(FOUL)], [X(i - .34, FOUL), fy(FOUL)]], board);
      for (let j = 0; j < 17; j++) { const n = i - .34 + j * .04, d = r(); quad(g, [[X(n, 1), 104], [X(n + .04, 1), 104], [X(n + .04, FOUL), fy(FOUL)], [X(n, FOUL), fy(FOUL)]], d < .5 ? k.col("#6b2f1c", .03 + d * .3) : k.col("#fff0c8", (d - .5) * .4)); }
      // gloss: the bright deck and the panel mirrored in the varnish
      quad(g, [[X(i - .3, 1), 104], [X(i + .3, 1), 104], [X(i + .26, 1.5), fy(1.5)], [X(i - .26, 1.5), fy(1.5)]], lin(g, 0, 104, 0, fy(1.5), [[0, "rgba(255,250,224,.75)"], [.5, "rgba(255,240,200,.3)"], [1, "rgba(255,240,200,0)"]]));
      quad(g, [[X(i - .31, 1.42), fy(1.42)], [X(i + .31, 1.42), fy(1.42)], [X(i + .31, 2.1), fy(2.1)], [X(i - .31, 2.1), fy(2.1)]], lin(g, 0, fy(1.42), 0, fy(2.1), [[0, k.col("#c93d2b", 0)], [.4, k.col(["#fff0cc", "#1b7f80", "#cb412e"][st], .22)], [1, k.col("#c93d2b", 0)]]));
      // arrows and dots
      for (let j = -3; j <= 3; j++) { const s = 1.72 - Math.abs(j) * .07, x = X(i + j * .088, s), y = fy(s), a = j * P * .088 / FL; quad(g, [[x - a * 5, y - 5], [x + 1.9, y + 1.4], [x, y + .2], [x - 1.9, y + 1.4]], "#7c2418"); }
      for (let j = -4; j <= 4; j++) if (j) { const s = 2.12; g.fillStyle = "#7c2418"; g.beginPath(); g.ellipse(X(i + j * .068, s), fy(s), 1.3, .8, 0, 0, TAU); g.fill(); }
    }
    // foul line and approach
    const f = fy(FOUL); g.fillStyle = lin(g, 0, f, 0, h, [[0, "#c98250"], [1, "#8a4b31"]]); g.fillRect(0, f, w, h - f + 1); for (let i = i0; i <= i1; i++) for (let j = 0; j < 22; j++) { const n = i - .5 + j / 22; quad(g, [[X(n, FOUL), f], [X(n + .045, FOUL), f], [X(n + .045, 2.8), fy(2.8)], [X(n, 2.8), fy(2.8)]], r() < .5 ? k.col("#5a2a1c", r() * .2) : k.col("#ffd9a0", r() * .16)); }
    g.fillStyle = "#35191a"; g.fillRect(0, f - .8, w, 1.8); g.fillStyle = "rgba(255,220,160,.5)"; g.fillRect(0, f + 1, w, .5);
    // shade where panel meets pit, trim lamps
    g.fillStyle = "#4a231f"; g.fillRect(0, 76.6, w, 2.2); g.fillStyle = "#ffe6b0"; g.fillRect(0, 78.6, w, .8); g.fillStyle = "#e5a83f"; g.fillRect(0, 50.4, w, 1.2);
  };
  const dimmer = (g, w, h, c) => { g.save(); g.globalCompositeOperation = "source-atop"; g.globalCompositeOperation = "multiply"; g.fillStyle = c; g.fillRect(-w, -h, 3 * w, 3 * h); g.restore(); };
  // a sprite in two lights: [night, lit]; f draws with its origin at ox, oy
  const two = (w, h, ox, oy, q, f, c) => { const L = make(w, h, q, (g) => { g.translate(ox, oy); f(g); }), D = make(w, h, q, (g) => { g.drawImage(L, 0, 0, w, h); g.globalCompositeOperation = "multiply"; g.fillStyle = c || "#465c80"; g.fillRect(0, 0, w, h); g.globalCompositeOperation = "destination-in"; g.drawImage(L, 0, 0, w, h); }); return { D, L, w, h, ox, oy }; };
  const put = (g, s, x, y, a, z) => { z = z || 1; const A = g.globalAlpha; if (a < 1) g.drawImage(s.D, x - s.ox * z, y - s.oy * z, s.w * z, s.h * z); if (a > 0) { g.globalAlpha = A * a; g.drawImage(s.L, x - s.ox * z, y - s.oy * z, s.w * z, s.h * z); g.globalAlpha = A; } };

  const returner = (g) => { // ball return, foot at 0,0; three balls lie on it
    g.fillStyle = "rgba(30,8,12,.4)"; g.beginPath(); g.ellipse(2, 0, 37, 4.5, 0, 0, TAU); g.fill();
    quad(g, [[-20, -19], [20, -19], [15, 0], [-15, 0]], lin(g, -20, 0, 20, 0, [[0, "#2a9c98"], [.5, "#1b7f80"], [1, "#0d4450"]])); g.fillStyle = "#f3e2be"; quad(g, [[-18.8, -12], [18.8, -12], [18.2, -9.6], [-18.2, -9.6]], "#f3e2be"); g.fillStyle = "#3b1f1e"; g.fillRect(-17, -2, 34, 2.4);
    g.fillStyle = lin(g, 0, -27, 0, -17, [[0, "#ffe9bd"], [.3, "#e5a83f"], [1, "#8a5522"]]); g.beginPath(); g.roundRect(-35, -25, 70, 7, 3.5); g.fill(); g.fillStyle = "#4a2219"; g.beginPath(); g.roundRect(-32, -25.6, 64, 3.4, 1.7); g.fill();
    [[-10, 3], [4.6, 2], [19.2, 1]].forEach((v) => { g.save(); g.translate(v[0], -31); ball(g, BALLS[v[1]], 7.2); g.restore(); });
    // rounded hood at the right end
    g.fillStyle = lin(g, 0, -46, 0, -18, [[0, "#f0664a"], [.5, "#cb412e"], [1, "#7c1d1c"]]); g.beginPath(); g.moveTo(24, -18); g.lineTo(24, -33); g.quadraticCurveTo(25, -44, 37, -44); g.quadraticCurveTo(45, -43, 45, -30); g.lineTo(43, -18); g.fill(); g.strokeStyle = "rgba(255,225,190,.8)"; g.lineWidth = .8; g.beginPath(); g.moveTo(24.6, -33); g.quadraticCurveTo(26, -43.4, 37, -43.4); g.stroke(); g.fillStyle = "#f3e2be"; g.fillRect(26, -26, 17.6, 1.4); };
  const pendant = (g) => { // hangs from 0,0
    g.fillStyle = "#2a1416"; g.fillRect(-.4, -30, .8, 34); g.fillStyle = "#e5a83f"; g.fillRect(-1.4, 2.5, 2.8, 2.4); g.fillStyle = lin(g, -11, 0, 11, 0, [[0, "#f0705a"], [.4, "#d8432f"], [1, "#842019"]]); g.beginPath(); g.moveTo(-2, 4.5); g.quadraticCurveTo(-3, 9, -11, 13); g.lineTo(11, 13); g.quadraticCurveTo(3, 9, 2, 4.5); g.fill(); g.fillStyle = "#fff3cf"; g.beginPath(); g.ellipse(0, 13, 10.4, 1.5, 0, 0, TAU); g.fill(); };
  const front = (g, w, h, k) => { // near, dark: a curved booth on the left, a small table with a soda on the right; more along a wide hall
    const booth = (x, d) => { g.save(); g.translate(x, h + 2); g.scale(d, 1); g.fillStyle = lin(g, 0, -42, 0, 0, [[0, "#a8362b"], [.5, "#6e211f"], [1, "#351217"]]); g.beginPath(); g.moveTo(-60, 4); g.lineTo(-60, -40); g.lineTo(10, -40); g.quadraticCurveTo(34, -39, 37, -18); g.lineTo(39, 4); g.fill(); g.strokeStyle = "rgba(30,8,14,.5)"; g.lineWidth = 1; for (let i = -56; i < 26; i += 10) { g.beginPath(); g.moveTo(i, -35); g.lineTo(i + 1 + (i + 20) * .06, 2); g.stroke(); g.fillStyle = "rgba(255,150,110,.13)"; g.fillRect(i + 1, -34, 2.5, 34); } g.strokeStyle = "#e8cfa0"; g.lineWidth = 1.8; g.beginPath(); g.moveTo(-60, -38); g.lineTo(10, -38); g.quadraticCurveTo(32, -37, 35, -18); g.lineTo(37, 4); g.stroke(); g.restore(); };
    const table = (x) => { g.save(); g.translate(x, h - 18); g.fillStyle = "#2a1518"; g.fillRect(-2, 0, 4, 22); g.fillStyle = "#4a2219"; g.beginPath(); g.ellipse(0, 1.8, 35, 5.4, 0, 0, TAU); g.fill(); g.fillStyle = lin(g, -35, 0, 35, 0, [[0, "#f0dcb4"], [1, "#a98560"]]); g.beginPath(); g.ellipse(0, 0, 35, 5, 0, 0, TAU); g.fill(); g.strokeStyle = "rgba(255,246,220,.8)"; g.lineWidth = .6; g.beginPath(); g.ellipse(0, 0, 34.4, 4.6, 0, Math.PI, TAU); g.stroke();
      const cup = (X, c, l) => { g.fillStyle = "rgba(50,20,20,.35)"; g.beginPath(); g.ellipse(X + 3, .6, 6, 1.3, 0, 0, TAU); g.fill(); g.strokeStyle = "#f6e9d0"; g.lineWidth = 1.1; g.beginPath(); g.moveTo(X, -8); g.lineTo(X + 4, -25); g.lineTo(X + 7, -26); g.stroke(); quad(g, [[X - 5, -18], [X + 5, -18], [X + 3.2, 0], [X - 3.2, 0]], c); quad(g, [[X - 5, -18], [X + 5, -18], [X + 4.7, -15], [X - 4.7, -15]], l); quad(g, [[X - 4, -17], [X - 2.8, -17], [X - 2, -1], [X - 2.7, -1]], "rgba(255,255,255,.55)"); };
      cup(-10, "#c8503a", "#ffe9d0"); cup(7, "#2a9490", "#d8f6e6"); g.restore(); };
    if (w > 560) { booth(w - 6, -1); table(w * .66); } else { booth(12, 1); table(w - 38); }
  };
  const globe = (g) => { g.save(); g.beginPath(); g.arc(0, 0, 9, 0, TAU); g.clip(); g.fillStyle = "#4b6c78"; g.fillRect(-9, -9, 18, 18); for (let a = -4; a <= 4; a++) { const y = a * 2.1, R = Math.sqrt(Math.max(0, 81 - y * y)); for (let b = -5; b <= 5; b++) { const x = Math.sin(b * .29) * R, v = hash(a + 3, b); g.fillStyle = v > .8 ? "#fff6dc" : v > .5 ? "#a8cfcc" : v > .25 ? "#e09a6c" : "#35525e"; g.fillRect(x - 1.05, y - .85, 2 * Math.cos(b * .27), 1.7); } } g.fillStyle = lin(g, -9, -9, 9, 9, [[0, "rgba(255,255,240,.3)"], [1, "rgba(20,10,30,.6)"]]); g.fillRect(-9, -9, 18, 18); g.restore(); };

  const setup = (W, H, u, k) => {
    const key = W + "|" + H + "|" + u; if (S && S.key === key) return S;
    const w = W / u, h = H / u, q = Math.min(3, 2 * u), vx = w * (w > 560 ? .36 : .355), i0 = Math.floor(-vx / P - .5), i1 = Math.ceil((w - vx) / P + .5), n = i1 - i0 + 1;
    const LIT = make(w, h, q, (g) => hall(g, w, h, vx, i0, i1, k));
    const DARK = make(w, h, q, (g) => { g.drawImage(LIT, 0, 0, w, h); g.globalCompositeOperation = "multiply"; g.fillStyle = lin(g, 0, 0, 0, h, [[0, "#2c4060"], [.35, "#3a5478"], [.6, "#3b5272"], [1, "#253450"]]); g.fillRect(0, 0, w, h); });
    const order = []; for (let i = i0; i <= i1; i++) order.push(i); order.sort((a, b) => Math.abs(a - .3) - Math.abs(b - .3)); const rank = {}; order.forEach((i, j) => rank[i] = j);
    const rack = (g) => { for (let j = 9; j >= 0; j--) { const v = PINS[j]; g.save(); g.translate(v[0], pinY(v[1]) - 104); g.fillStyle = "rgba(60,20,16,.35)"; g.beginPath(); g.ellipse(1.6, .1, 3, .8, 0, 0, TAU); g.fill(); pin(g); g.restore(); } };
    S = { key, w, h, q, vx, i0, i1, n, LIT, DARK, rank, mixC: null, mixK: "", pin: two(9, 22, 4.5, 20.5, q * 1.5, pin), rack: two(52, 32, 26, 29, q * 1.5, rack), balls: BALLS.map((c) => two(32, 32, 16, 16, q, (g) => ball(g, c, 15))), ret: two(84, 54, 38, 48, q, returner), pend: two(24, 46, 12, 30, q, pendant),
      front: two(w, 60, 0, 60 - h, q, (g) => front(g, w, h, k), "#3a4a6c"), globe: make(20, 20, q * 1.5, (g) => { g.translate(10, 10); globe(g); }), glow: make(64, 64, 1, (g) => k.glow(g, 32, 32, 32, "#ffd089", 1, false)), cone: make(80, 120, 1, (g) => { quad(g, [[30, 0], [50, 0], [80, 120], [0, 120]], lin(g, 0, 0, 0, 120, [[0, "rgba(255,224,160,.34)"], [1, "rgba(255,210,140,0)"]])); }),
      night: make(w, h, .5, (g) => { g.fillStyle = lin(g, 0, 0, 0, h, [[0, "#4a6296"], [.28, "#6478ac"], [.5, "#d8b4c0"], [1, "#4c4c8c"]]); g.fillRect(0, 0, w, h); }),
      pools: make(w, h, .5, (g) => { for (let i = i0; i <= i1; i++) { g.save(); g.translate(vx + i * P * 1.7, fy(1.7)); g.scale(1.5, .6); k.glow(g, 0, 0, 46, i % 2 ? "#d8432f" : "#1f9d98", .42); g.restore(); } }),
      vig: make(w, h, .5, (g) => { g.fillStyle = lin(g, 0, 0, w, 0, [[0, "rgba(14,8,18,.5)"], [.14, "rgba(14,8,18,0)"], [.86, "rgba(14,8,18,0)"], [1, "rgba(14,8,18,.5)"]]); g.fillRect(0, 0, w, h); g.fillStyle = lin(g, 0, h - 40, 0, h, [[0, "rgba(14,8,18,0)"], [1, "rgba(14,8,18,.35)"]]); g.fillRect(0, h - 40, w, 40); }) };
    return S;
  };
  // how far lane i is lit, 0..1
  const level = (s, k, i, p) => { const r = s.rank[i]; return r === 0 ? 1 : k.ease((p - .07 - .7 * (r - 1) / Math.max(1, s.n - 2)) / .022); };
  const wedge = (g, s, i, e, d) => { const X = (n, z) => s.vx + n * P * z, a = i - .5 - e, b = i + .5 + d; g.beginPath(); g.moveTo(X(a, 3.6), cy(3.6)); g.lineTo(X(b, 3.6), cy(3.6)); g.lineTo(X(b, 1), cy(1)); g.lineTo(X(b, 1), 104); g.lineTo(X(b, 2.8), fy(2.8)); g.lineTo(X(a, 2.8), fy(2.8)); g.lineTo(X(a, 1), 104); g.lineTo(X(a, 1), cy(1)); g.closePath(); };

  SC["bites-the-dust"] = {
    cd: "queen-greatest-hits", song: /^another one bites the dust/i,
    back(g, W, H, u, k) { const s = setup(W, H, u, k); g.drawImage(s.DARK, 0, 0, W, H); },
    move(g, W, H, u, k, t, p) {
      const s = setup(W, H, u, k), w = s.w, h = s.h, vx = s.vx, B = t * BPM / 60, bt = k.beat(t, BPM), X = (n, z) => vx + n * P * z, lv = {}; let sum = 0, key = "";
      for (let i = s.i0; i <= s.i1; i++) { lv[i] = Math.round(level(s, k, i, p) * 32) / 32; sum += lv[i]; key += lv[i] + ","; }
      if (s.mixK !== key) { // the hall with the lanes that are on; only redone while one of them comes up
        if (!s.mixC) s.mixC = make(w, h, s.q, () => {}); const m = s.mixC.getContext("2d"); m.globalAlpha = 1; m.drawImage(s.DARK, 0, 0, w, h);
        for (let i = s.i0; i <= s.i1; i++) if (lv[i] > 0) { const l = (lv[i - 1] || 0) < 1 ? 1 : 0, d = (lv[i + 1] || 0) < 1 ? 1 : 0; // light spills softly over a dark neighbour
          for (let e = l || d ? 6 : 0; e >= 0; e--) { m.save(); wedge(m, s, i, l * e * .055, d * e * .055); m.clip(); m.globalAlpha = lv[i] * (e ? .1 : 1); m.drawImage(s.LIT, 0, 0, w, h); m.restore(); } }
        m.globalCompositeOperation = "lighter"; for (let i = s.i0; i <= s.i1; i++) if (lv[i] > 0) { m.globalAlpha = .16 * lv[i]; m.drawImage(s.glow, X(i, 1) - 85, 40, 170, 120); } m.globalAlpha = 1; m.globalCompositeOperation = "source-over"; s.mixK = key; }
      const gala = k.ease((p - .74) / .16), all = sum / s.n;
      g.save(); g.scale(u, u); g.drawImage(s.mixC, 0, 0, w, h);

      // lamps running down the ridges between the lanes, one step a beat
      for (let i = s.i0; i <= s.i1 + 1; i++) { const a = Math.max(lv[i] || 0, lv[i - 1] || 0); if (a <= 0) continue; for (let j = 0; j < 9; j++) { const z = 1 / (.44 + j * .062), on = Math.pow(1 - mod(B - j, 9) / 9, 3), x = X(i - .5, z), y = fy(z); if (x < -4 || x > w + 4) continue; g.globalAlpha = a * (.25 + .75 * on); g.fillStyle = on > .3 ? "#fff1c4" : "#f0a25c"; g.fillRect(x - .7 * z, y - .35 * z, 1.4 * z, .7 * z); } }
      g.globalAlpha = 1;

      const over = [];
      for (let i = s.i0; i <= s.i1; i++) {
        const a = lv[i], cx = X(i, 1); if (cx < -60 || cx > w + 60) { if (a <= 0) continue; }
        const T = B + 8 + mod(i * 5, 16), b = mod(T, 16), n = Math.floor(T / 16), A = k.cl(a * 1.5 - .5, 0, 1), vis = cx > -40 && cx < w + 40;
        const leave = hash(n, i) < .38 ? 1 + Math.floor(hash(i, n + 3) * 9) : -1; // now and then one pin stays up
        const up = A > .5 && b >= 4 && b < 12;
        if (vis) {
          g.save(); g.beginPath(); g.rect(cx - 29, 79.4, 58, 34); g.clip();
          if (A < 1) put(g, s.rack, cx, 104, a); // the resting rack fades out as the play fades in
          if (A > 0) { g.globalAlpha = A;
            if (b < 4 || b >= 12) put(g, s.rack, cx, 104, a);
            else if (b < 9) { const q = b - 4, sw = k.ease((b - 7.2) / 1.5);
              for (let j = 9; j >= 0; j--) { const v = PINS[j], y0 = pinY(v[1]), side = v[0] + (hash(j, n * 3 + i) - .5) * 9, sg = side < 0 ? -1 : 1, f = Math.max(0, q - .08 - v[1] * .11 - Math.abs(v[0]) * .008);
                if (j === leave) { const wob = Math.sin(q * 11) * .16 * Math.exp(-q * 1.3) * Math.min(1, q * 4); g.save(); g.translate(cx + v[0], y0 - sw * 8); g.rotate(wob); g.globalAlpha = A * (1 - sw * sw); put(g, s.pin, 0, 0, a); g.restore(); continue; }
                const sp = .7 + hash(j + 5, n) * .8, e = 1 - Math.exp(-f * 1.9), ang = sg * (1.62 + (hash(j, n) < .3 ? Math.PI * 1.1 : 0)) * k.ease(f / (.65 + .3 * sp)), hop = Math.max(0, Math.sin(Math.min(1, f / (.9 * sp)) * Math.PI)) * 9 * sp, x = cx + v[0] + sg * e * (4 + 9 * sp), y = y0 - hop - e * 1.2 - sw * 7, z = 1 - sw * .15, away = hash(j + 9, n + i) < .45 ? k.cl((f - 1) / .9, 0, 1) : 0;
                g.globalAlpha = A * (1 - Math.max(away, sw * sw)); if (g.globalAlpha < .02) continue; g.save(); g.translate(x, y - Math.sin(Math.min(1.57, Math.abs(ang))) * 2.4); g.rotate(ang); put(g, s.pin, 0, 0, a, z); g.restore(); }
              g.globalAlpha = A; }
            else if (b >= 10) put(g, s.rack, cx, 104 - 30 * (1 - k.ease((b - 10) / 1.7)), a);
            // the sweep bar, then the setting table
            const dn = k.ease((b - 6.4) / .7) * (1 - k.ease((b - 9) / .7)); if (dn > 0 && b > 6) { const sw = k.ease((b - 7.2) / 1.5), y = 79 + dn * 18 - sw * 5 * dn, ww = 52 - sw * 5; g.fillStyle = "#7c1d1c"; g.fillRect(cx - ww / 2, y - 1, ww, 6.4); g.fillStyle = "#d8432f"; g.fillRect(cx - ww / 2, y - 1, ww, 4.6); g.fillStyle = "#f8ead0"; g.fillRect(cx - ww / 2, y + .6, ww, .9); g.fillStyle = "#e5a83f"; g.fillRect(cx - ww / 2, 78, 1.2, y - 78); g.fillRect(cx + ww / 2 - 1.2, 78, 1.2, y - 78); }
            if (b > 10 && b < 13.4) { const y = b < 11.9 ? 84 - 30 * (1 - k.ease((b - 10) / 1.7)) : 84 - 14 * k.ease((b - 11.9) / 1.3); g.fillStyle = "#133f48"; g.fillRect(cx - 25, y - 3, 50, 3); g.fillStyle = "#6fc4ba"; g.fillRect(cx - 25, y - 3, 50, .7); }
          }
          g.restore(); g.globalAlpha = 1;
          // rack mirrored in the varnish
          if (!up && a > 0) { const d = A > 0 && b >= 12 ? k.ease((b - 12) / .6) : 1; g.save(); g.translate(cx, 101.4); g.scale(1, -.8); g.globalAlpha = .24 * a * d; g.drawImage(s.rack.D, -26, -29, 52, 32); g.restore(); g.globalAlpha = 1; }
          // board: a lamp for each pin that stands
          if (a > 0) { g.globalAlpha = a; g.fillStyle = "#ffe3a0"; g.beginPath(); PINS.forEach((v, j) => { const x = cx + v[0] * .36, y = 69.6 - v[1] * 3.6; if (A < .5 || b < 4.1 + v[1] * .16 || b >= 12 + j * .12 || (j === leave && b < 8)) { g.moveTo(x + 1.3, y); g.arc(x, y, 1.3, 0, TAU); } }); g.fill(); g.globalAlpha = 1; }
          if (A > 0 && b >= 4 && b < 7) { const f = Math.pow(1 - (b - 4) / 3, 2) * Math.min(1, (b - 4) * 5); g.globalCompositeOperation = "lighter"; g.globalAlpha = .5 * f * A; g.drawImage(s.glow, cx - 46, 66, 92, 58); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; }
        }
        // the ball: even speed along the lane, so it slows down on the picture as it goes away
        if (A > 0 && b < 4.35) { const z = 1 / (.345 + .655 * b / 4), hook = Math.sin(b / 4 * Math.PI) * (hash(n, i + 7) < .5 ? -.12 : .12) + (1 - b / 4) * .05, x = X(i + hook, z), r = 5.6 * z, y = fy(z), c = Math.floor(hash(i + 2, n) * 5); if (x > -40 && x < w + 40) { const gone = 1 - k.cl((b - 4.1) / .25, 0, 1); over.push([x, y, r, c, A * gone, B * 4.2, a]); } }
      }
      // mirror ball light: small patches that wander over panels and lanes
      if (gala > 0) { g.globalAlpha = gala; g.globalCompositeOperation = "multiply"; g.drawImage(s.night, 0, 0, w, h); g.globalCompositeOperation = "lighter"; g.drawImage(s.pools, 0, 0, w, h); const N = Math.round(w / 9); for (let j = 0; j < N; j++) { const v = hash(j, 1), z = 1.02 + v * 1.6, x = mod(hash(j, 2) * (w + 60) + t * 7 * z, w + 60) - 30, wallp = j % 3 === 0, y = wallp ? 42 + hash(j, 4) * 34 : fy(z); g.globalAlpha = gala * (.42 + .16 * Math.sin(t * 1.3 + j * 2)); g.fillStyle = ["#ffe2a0", "#ff9a70", "#7fe0d0"][j % 3]; g.beginPath(); g.ellipse(x, y, wallp ? 2.1 : 3.1 * z, wallp ? 1.7 : 1.05 * z, 0, 0, TAU); g.fill(); } g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; }
      for (const o of over) { const [x, y, r, c, a, sp, L] = o, S2 = s.balls[c], z = r / 15; if (a <= 0) continue;
        g.globalAlpha = .3 * a; g.fillStyle = BALLS[c][0]; g.beginPath(); g.ellipse(x, y + r * .75, r * .72, r * 1.05, 0, 0, TAU); g.fill(); g.globalAlpha = .5 * a; g.fillStyle = "#35120f"; g.beginPath(); g.ellipse(x + r * .18, y + r * .04, r * .95, r * .26, 0, 0, TAU); g.fill();
        g.globalAlpha = a; put(g, S2, x, y - r * .94, L, z);
        const q = Math.sin(sp), d = Math.cos(sp); if (d > 0) { g.globalAlpha = a * k.cl(d * 2, 0, 1); g.fillStyle = "#1c0c14"; g.beginPath(); for (const e of [[-.16, -.1], [.14, -.12], [0, .16]]) { const X1 = x + e[0] * r, Y1 = y - r * .94 - q * r * .72 + e[1] * r * d; g.moveTo(X1 + r * .09, Y1); g.ellipse(X1, Y1, r * .09, Math.max(.05, r * .09 * d), 0, 0, TAU); } g.fill(); } }
      g.globalAlpha = 1;

      // bulbs over the panels: a slow chase, gold at the end
      { g.fillStyle = "#fff0c0"; for (let j = 0, x = mod(vx, 9.25) - 9.25; x < w; x += 9.25, j++) { const i = Math.round((x - vx) / P), a = lv[i] || 0; if (a <= 0) continue; const on = Math.pow(.5 + .5 * Math.cos((j - B * .5) * Math.PI / 2), 2); g.globalAlpha = a * (.35 + (.3 + .35 * gala) * on); g.beginPath(); g.arc(x, 48, 1.1 + .5 * gala * on, 0, TAU); g.fill(); } g.globalAlpha = 1; }
      // pendant lamps, one over each lane, just moving in the air
      for (let i = s.i0; i <= s.i1; i++) { const z = 1.62, x = X(i, z), a = lv[i]; if (x < -30 || x > w + 30) continue; const sway = Math.sin(t * .9 + i * 1.7) * .018; if (a > 0) { g.globalCompositeOperation = "lighter"; g.globalAlpha = a * .5; g.drawImage(s.cone, x - 44, 40, 88, 112); g.globalAlpha = a * (.5 + .1 * bt.hit); g.drawImage(s.glow, x - 24, 24, 48, 34); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; } g.save(); g.translate(x, cy(z)); g.rotate(sway); put(g, s.pend, 0, 0, a); g.restore(); }
      // mirror ball comes down late in the song
      if (gala > 0) { const x = X(w > 560 ? 1.5 : 1.5, 1.62), y = -14 + 50 * gala; g.fillStyle = "#2a1416"; g.fillRect(x - .4, 0, .8, Math.max(0, y - 8)); g.globalCompositeOperation = "lighter"; g.globalAlpha = .5 * gala; g.drawImage(s.glow, x - 30, y - 30, 60, 60); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; g.drawImage(s.globe, x - 10, y - 10, 20, 20); g.fillStyle = "#fffbe8"; for (let j = 0; j < 5; j++) { const f = frac(t * .16 + j * .2), yy = Math.sin(j * 2.3) * 6, R = Math.sqrt(81 - yy * yy); g.globalAlpha = Math.sin(f * Math.PI); g.fillRect(x - Math.cos(f * Math.PI) * R * .9 - .9, y + yy - .8, 1.8, 1.6); } g.globalAlpha = 1; }

      // ball returns stand between each pair of lanes
      for (let i = s.i0; i <= s.i1; i++) if (mod(i, 2) === 0) { const x = X(i + .5, 2.3), a = Math.max(lv[i], lv[i + 1] || 0); if (x < -60 || x > w + 60) continue; put(g, s.ret, x, fy(2.36), a * .9); const b = mod(B + 8 + mod(i * 5, 16), 16), c = mod(i / 2, 2) ? 4 : 0;
        const e = k.ease((b - 10) / 2.4), bx = x + 22 - 46.6 * e, show = b >= 10 || b < 1 ? (b < 1 ? 1 - k.ease(b) : k.cl((b - 10) * 3, 0, 1)) : 0; if (show > 0 && lv[i] > 0) { g.globalAlpha = show * lv[i]; put(g, s.balls[c], bx, fy(2.36) - 31, a * .9, 7.2 / 15); g.globalAlpha = 1; } }
      put(g, s.front, 0, 0, k.cl(.25 + all * .7, 0, 1)); g.drawImage(s.vig, 0, 0, w, h);
      g.restore();
    }
  };
}
