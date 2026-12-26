// Original drawing; no cover art, logos, characters or lyrics.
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
