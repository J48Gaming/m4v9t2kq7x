// Original drawing; no cover art, logos, characters or lyrics.
{
  // lengths are in units of u. x0 is the left edge of the main window; all furniture hangs on it, so the place just goes on when the strip is wider
  const FY = 129, WY = 17, WB = 112, T7 = Math.PI * 2;
  const box = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const poly = (g, c, ...p) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.fill(); };
  const line = (g, c, w, ...p) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); };
  const el = (g, c, x, y, a, b, r) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, r || 0, 0, 7); g.fill(); };
  const lg = (g, a, b, c, d, ...s) => { const q = g.createLinearGradient(a, b, c, d); s.forEach((v, i) => q.addColorStop(i / (s.length - 1), v)); return q; };
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.ceil(w * q); c.height = Math.ceil(h * q); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const soft = (g, x, y, a, b, al) => { g.save(); g.translate(x, y); g.scale(1, b / a); const q = g.createRadialGradient(0, 0, 0, 0, 0, a); q.addColorStop(0, "rgba(22,12,8," + al + ")"); q.addColorStop(.5, "rgba(22,12,8," + al * .55 + ")"); q.addColorStop(1, "rgba(22,12,8,0)"); g.fillStyle = q; g.fillRect(-a, -a, a * 2, a * 2); g.restore(); };

  // ---- where everything is
  let L = null;
  const plan = (w, D, k) => {
    if (L && L.w === w && L.D === D) return L;
    const x0 = w > 520 ? w * .6 : w * .5, wins = [{ x: x0, w: 120, n: 4 }, { x: x0 - 336, w: 90, n: 3 }, { x: x0 + 378, w: 90, n: 3 }].filter((v) => v.x < w && v.x + v.w > 0);
    wins.forEach((v, i) => {   // each window has its tree: branches as [x, y, x, y, width], leaves as [x, y, size, tone, fall moment, phase]
      const r = k.rng(71 + i * 13), B = [], F = [];
      const grow = (x, y, a, l, wd, n) => { const m = a + (r() - .5) * .3, xm = x + Math.cos(a) * l * .5, ym = y + Math.sin(a) * l * .5, xe = xm + Math.cos(m) * l * .5, ye = ym + Math.sin(m) * l * .5; B.push([x, y, xm, ym, xe, ye, wd]);
        if (n < 4) for (let j = 0; j < (n ? 1 : 3); j++) F.push([xe + (r() - .5) * 11, ye + (r() - .5) * 9, 1 + r() * 1.25, Math.floor(r() * 3), .07 + Math.pow(r(), .8) * .85, r() * 7]);
        if (!n) return; const s = .3 + r() * .34; grow(xe, ye, m - s, l * (.72 + r() * .14), wd * .66, n - 1); grow(xe, ye, m + s * .9, l * (.68 + r() * .16), wd * .6, n - 1); if (n > 4 && r() < .6) grow(xm, ym, a + (r() < .5 ? -1 : 1) * (.7 + r() * .3), l * .7, wd * .45, n - 2); };
      grow(v.x + v.w * (i === 1 ? .28 : .7), WB + 6, -Math.PI / 2 + (i === 1 ? .1 : -.12), 27, 6.4, 6); v.B = B; v.F = F; });
    const cv = [{ x: x0 - 188, y: 33, w: 82, h: 99, d: .1, s: 5 }, { x: x0 + 133, y: 50, w: 58, h: 82, d: .24, s: 9 }, { x: x0 + 272, y: 36, w: 88, h: 96, d: .16, s: 14 }, { x: x0 - 442, y: 44, w: 76, h: 88, d: .2, s: 21 }].filter((c) => c.x < w && c.x + c.w > 0);
    cv.forEach((c) => { c.lit = c.x < x0 && c.x > x0 - 240 || c.x < x0 - 400 ? 1 : -1; const r = k.rng(c.s), a = r() * 7, b = r() * 7; c.n = []; for (let i = 0; i <= 26; i++) c.n.push([0, 1, 2].map((j) => .84 + .055 * Math.sin(i * .24 + a + j * .5) + .028 * Math.sin(i * .62 + b + j * .8) + .012 * (r() - .5)));
      c.dr = []; for (let i = 0; i < 9; i++) c.dr.push([.05 + (i + r() * .8) / 9.4, .05 + r() * r() * .5, .4 + r() * .75]); });
    const r = k.rng(303), fl = [], ex = x0 - 51, block = [[ex - 21, ex + 21, 161], [ex + 26, ex + 54, 169], [x0 + 124, x0 + 173, 169], [x0 + 221, x0 + 258, 143], [-9, 50, 999], [w > 520 ? w - 50 : w, w + 9, 999]];
    for (let i = 0; i < Math.round(w / 6.5); i++) { const v = wins[i % wins.length], drift = r() < .38, y = drift ? 133 + r() * r() * 16 : 137 + r() * (D - 150), x = drift ? v.x + v.w / 2 + (r() + r() - 1) * v.w * .75 : r() * w, sz = (1.9 + r() * 1.1) * (.7 + (y - 130) / 62), q = [r() * 7, Math.floor(r() * 3), .06 + r() * .8, Math.floor(r() * 3), r() < .5 ? 1 : -1]; if (block.some((b) => x > b[0] && x < b[1] && y < b[2])) continue;
      const b = (y - FY - 4) / (D - FY - 8), lit = wins.some((v) => Math.abs(x - v.x - v.w / 2 + b * 46) < v.w * (.5 + .25 * b)), sun = Math.hypot(x - ex, (y - 155) * 2.4) < 64; fl.push([x, y, sz, q[0], q[1] + (sun ? 6 : lit ? 0 : 3), q[2], q[3], q[4]]); }
    fl.sort((a, b) => a[1] - b[1]);
    return L = { w, D, x0, wins, cv, fl, ex: x0 - 51 };
  };

  // ---- the room in its autumn colours
  const outside = (g, v, k) => {
    g.save(); g.beginPath(); g.rect(v.x, WY, v.w, WB - WY); g.clip();
    box(g, lg(g, 0, WY, 0, WB, "#cfa466", "#e9c98d", "#fbe9bf", "#f3d9a2"), v.x, WY, v.w, WB - WY);
    k.glow(g, v.x + v.w * .3, 74, 60, "#fff3cc", .55, false);
    const hill = (c, y, a, f) => { g.fillStyle = c; g.beginPath(); g.moveTo(v.x, WB); for (let x = 0; x <= v.w; x += 3) g.lineTo(v.x + x, y + Math.sin(x * f + y) * a + Math.sin(x * f * 2.7) * a * .4); g.lineTo(v.x + v.w, WB); g.fill(); };
    hill("#dcb981", 87, 3, .05); hill("#c49a62", 94, 2.4, .08);
    for (const [hx, hw, hh] of [[.08, 15, 8], [.3, 11, 10], [.52, 17, 7], [.9, 13, 9]]) { const x = v.x + hx * v.w, y = 102 - hh; box(g, "#a97c4e", x, y, hw, 14); poly(g, "#8d5e3a", x - 1.5, y, x + hw * .4, y - 5, x + hw + 1.5, y); box(g, "#fbe3a8", x + hw * .3, y + 3, 1.4, 1.8); }
    hill("#8f683a", 104, 1.8, .17); hill("#6d4c2b", 108, 1.1, .3);
    g.lineCap = "round"; g.lineJoin = "round"; for (const b of v.B) { line(g, "#4a3225", b[6] + .25, b[0], b[1], b[2], b[3], b[4], b[5]); } for (const b of v.B) if (b[6] > 1.6) line(g, "rgba(240,196,128,.35)", b[6] * .2, b[0] - b[6] * .32, b[1], b[2] - b[6] * .3, b[3], b[4] - b[6] * .2, b[5]);
    g.restore(); };
  const stretcher = (g, x, y, w, h) => { soft(g, x + w * .4, FY + 4, w * .62, 4, .6); box(g, "#a98656", x, y, w, h); box(g, "#7c5b38", x + 3, y + 3, w - 6, h - 6); box(g, "#b59263", x + w / 2 - 1.5, y, 3, h); box(g, "#b59263", x, y + h / 2 - 1.5, w, 3); box(g, "rgba(40,20,10,.35)", x + 3, y + h / 2 + 1.5, w - 6, 1.6); box(g, "rgba(40,20,10,.35)", x + 3, y + 3, w - 6, 2); };
  const canvas = (g, c, lit) => {   // lit: +1 the window is on its right, -1 on its left
    const a = c.x - lit * 9; poly(g, "rgba(38,20,12,.38)", a, c.y + 7, a + c.w, c.y + 7, a + c.w, FY, a, FY); soft(g, c.x + c.w / 2 - lit * 5, c.y + c.h + .5, c.w * .66, 5, .75);
    box(g, lg(g, lit > 0 ? c.x : c.x + c.w, 0, lit > 0 ? c.x + c.w : c.x, 0, "#c3a67b", "#dcc59b", "#f3e4c0"), c.x, c.y, c.w, c.h); box(g, lg(g, 0, c.y, 0, c.y + c.h, "rgba(255,250,230,.25)", "rgba(120,80,40,.0)", "rgba(110,70,35,.32)"), c.x, c.y, c.w, c.h);
    for (let y = 1.5; y < c.h; y += 1.5) box(g, y % 3 ? "rgba(120,86,48,.02)" : "rgba(255,250,232,.03)", c.x, c.y + y, c.w, .6);
    box(g, "#fff4d6", lit > 0 ? c.x + c.w - .9 : c.x, c.y, .9, c.h); box(g, "rgba(255,246,218,.7)", c.x, c.y, c.w, .8); box(g, "rgba(70,40,20,.55)", c.x, c.y + c.h - 1, c.w, 1); };
  const jar = (g, x, y, w, h, c, r, n) => { for (let i = 0; i < n; i++) { const a = (i / (n - 1 || 1) - .5) * .9 + (r() - .5) * .2, l = h + 7 + r() * 6, X = x + Math.sin(a) * l, Y = y - Math.cos(a) * l; line(g, "#8a6238", .8, x + a * w * .4, y - 2, X, Y); line(g, ["#3a2a22", "#a8552b", "#d59a3c", "#e6d8b8"][Math.floor(r() * 4)], 1.5, X, Y, X + Math.sin(a) * 2.6, Y - Math.cos(a) * 2.6); } soft(g, x, y, w * .9, 1.6, .6); box(g, lg(g, x - w / 2, 0, x + w / 2, 0, "#fff0c4", c, "#4a3222"), x - w / 2, y - h, w, h); el(g, "rgba(40,22,14,.7)", x, y - h, w / 2, w * .13); };
  const room = (g, w, D, k) => {
    const l = plan(w, D, k), x0 = l.x0, r = k.rng(44), vx = x0 + 60;
    box(g, lg(g, 0, 0, 0, FY, "#6e4a2b", "#a0713e", "#b5834a", "#8a6036"), 0, 0, w, FY);
    for (const v of l.wins) { k.glow(g, v.x + v.w / 2, 66, 135, "#ffcf82", .34); }
    for (let i = 0; i < w * .9; i++) { const x = r() * w, y = r() * FY, s = 3 + r() * 15; g.globalAlpha = .025 + r() * .04; el(g, r() < .5 ? "#ffdca0" : "#3f2414", x, y, s, s * (.2 + r() * .5), r() * 3); } g.globalAlpha = 1;
    for (let i = 0; i < w / 60; i++) { let x = r() * w, y = 14 + r() * 40; const p = [x, y]; for (let j = 0; j < 7; j++) p.push(x += (r() - .5) * 7, y += 2 + r() * 5); line(g, "rgba(58,32,18,.35)", .5, ...p); }
    // beam and pipe under the ceiling, with brackets
    box(g, lg(g, 0, 0, 0, 11, "#3b2517", "#573820"), 0, 0, w, 10); box(g, "rgba(30,16,10,.4)", 0, 10, w, 2.4); box(g, "#d29a57", 0, 9.4, w, .6);
    // low dado, scuffed, and skirting
    box(g, lg(g, 0, 98, 0, FY, "rgba(74,44,28,.5)", "rgba(52,30,22,.72)"), 0, 98, w, FY - 98); box(g, "rgba(240,190,120,.32)", 0, 97.4, w, .7); box(g, "#4b2f1f", 0, FY - 6, w, 6); box(g, "#a87643", 0, FY - 6.4, w, .7);
    // floor boards run towards the window
    box(g, lg(g, 0, FY, 0, D, "#8e6338", "#6d4728", "#3e2617"), 0, FY, w, D - FY);
    for (let i = -90; i < 90; i++) { const a = vx + i * 13, b = vx + i * 13 * 2.05, a1 = a + 13, b1 = b + 26.65; if (Math.max(a, a1, b1) < -20 || Math.min(a, b) > w + 20) continue; const s = r(); poly(g, s < .5 ? "rgba(255,206,136," + s * .15 + ")" : "rgba(32,16,10," + (s - .5) * .36 + ")", a, FY, a1, FY, b1, D, b, D); line(g, "rgba(30,15,9,.55)", .6, a, FY, b, D); const f = r(), y = FY + f * (D - FY), m = 1 + 1.05 * f; line(g, "rgba(30,15,9,.5)", .6, vx + i * 13 * m, y, vx + (i + 1) * 13 * m, y); }
    box(g, lg(g, 0, FY, 0, FY + 6, "rgba(30,14,8,.55)", "rgba(30,14,8,0)"), 0, FY, w, 6);
    for (const [cx, n] of [[l.ex, 70], [x0 - 145, 34], [x0 + 165, 34], [x0 + 315, 30], [x0 - 400, 30]]) for (let i = 0; i < n; i++) { const a = r() * 7, q = Math.sqrt(r()), s = .4 + r() * r() * 1.8; g.globalAlpha = .75; el(g, ["#d99a34", "#efe0bb", "#33231c", "#a24c26", "#c98a3a"][Math.floor(r() * 5)], cx + Math.cos(a) * q * 46, 152 + Math.sin(a) * q * 17, s, s * .4); } g.globalAlpha = 1;
    // windows: deep reveal, sill
    for (const v of l.wins) { const x = v.x, W = v.w; box(g, "#50321f", x - 5, WY - 5, W + 10, WB - WY + 10); box(g, "#dcae6c", x - 5, WY - 5, W + 10, 1); box(g, lg(g, x - 5, 0, x, 0, "#c9975a", "#ffe2a6"), x - 5, WY - 4, 4, WB - WY + 6); box(g, lg(g, x + W, 0, x + W + 5, 0, "#ffe2a6", "#c9975a"), x + W + 1, WY - 4, 4, WB - WY + 6); outside(g, v, k);
      box(g, "rgba(30,16,10,.4)", x - 8, WB + 6, W + 16, 4); box(g, lg(g, 0, WB, 0, WB + 6, "#ffe9b8", "#c08d52"), x - 8, WB, W + 16, 3.4); box(g, "#8a5c34", x - 8, WB + 3.4, W + 16, 3);
      jar(g, x + W * .16, WB + 1.5, 6, 8, "#b9824a", r, 5); jar(g, x + W * .27, WB + 1.5, 5, 5.5, "#8d9a78", r, 0); jar(g, x + W * .86, WB + 1.5, 7, 7, "#c7a368", r, 4); }
    // canvases against the wall
    stretcher(g, x0 - 222, 58, 46, 73); stretcher(g, x0 + 180, 72, 40, 59); stretcher(g, x0 - 384, 80, 34, 51);
    for (const c of l.cv) canvas(g, c, c.lit);
    // wide only: a stove with its pipe, right; a rack of rolls, left
    { const x = x0 + 238; soft(g, x + 4, 141, 26, 5, .75); box(g, lg(g, x - 3, 0, x + 4, 0, "#8d6847", "#4a3227", "#2a1b16"), x - 3, 8, 7, 84); box(g, "#93704e", x - 4, 34, 9, 1.6); box(g, lg(g, x - 15, 0, x + 16, 0, "#a87c52", "#563a2b", "#2c1d17"), x - 15, 92, 31, 42); box(g, "#7f5c40", x - 18, 90, 37, 4); box(g, "#241612", x - 9, 104, 18, 13); box(g, "#5d4130", x - 8, 105, 16, 11); box(g, "#c79a62", x + 4, 109, 3, 1.4); box(g, "#241612", x - 9, 122, 18, 6); for (const a of [-13, 11]) box(g, "#2a1b16", x + a, 134, 4, 7); }
    // clay: a tall thrown vase on a sculptor's stand
    { const x = x0 + 141, y = 111; soft(g, x + 6, 160, 26, 5, .8); for (const a of [-1, 1, .25]) line(g, a === 1 ? "#3f2718" : "#80562f", 2.4, x + a * 3, y + 3, x + a * 13, a === .25 ? 163 : 158); line(g, "#5c3b22", 1.6, x - 8.5, 142, x + 8.5, 142); el(g, "#3a2417", x, y + 3, 15, 3.2); el(g, "#a97845", x, y + 1, 15, 3.2); soft(g, x + 3, y + 1, 13, 2.6, .6);
      g.fillStyle = lg(g, x - 11, 0, x + 11, 0, "#ffcf98", "#cd8450", "#8d4e2e", "#532b1c"); g.beginPath(); g.moveTo(x - 6, y); g.bezierCurveTo(x - 14, y - 11, x - 12, y - 24, x - 4, y - 28); g.bezierCurveTo(x - 2.6, y - 31, x - 3, y - 34, x - 5, y - 37); g.lineTo(x + 5, y - 37); g.bezierCurveTo(x + 3, y - 34, x + 2.6, y - 31, x + 4, y - 28); g.bezierCurveTo(x + 12, y - 24, x + 14, y - 11, x + 6, y); g.fill(); el(g, "#4a2418", x, y - 37, 5, 1.3); for (let i = 0; i < 6; i++) { g.strokeStyle = "rgba(80,36,20,.22)"; g.lineWidth = .6; g.beginPath(); g.ellipse(x, y - 5 - i * 3.6, 9.5 + Math.sin(i * .55) * 1.6, 1.8, 0, .2, 2.9); g.stroke(); }
      el(g, "#a9633d", x + 21, 162, 8, 5); el(g, "#d08b57", x + 18.5, 160, 4.5, 2.6); }
    // easel of the small picture
    { const x = l.ex; soft(g, x - 10, 158, 34, 6, .75); line(g, "#4f321e", 2, x, 44, x + 3, 146); line(g, "#8d6036", 2.6, x - 3, 40, x - 17, 160); line(g, "#a5733f", 2.6, x + 3, 40, x + 17, 160); line(g, "#ffd796", .7, x + 4.2, 40, x + 18.2, 160); line(g, "#7a5230", 2, x - 12.5, 126, x + 12.5, 126); line(g, "#7a5230", 2.4, x, 30, x, 50); box(g, "#5e3c22", x - 21, 103, 42, 4); box(g, "#e5b36d", x - 21, 102.4, 42, 1); }
    // stool with palette, brushes, rag
    { const x = l.ex + 40, y = 137; soft(g, x - 4, 166, 19, 4.4, .75); for (const a of [-1, 1, -.35, .5]) line(g, Math.abs(a) < 1 ? "#2c1a11" : "#4a2d1b", 2.2, x + a * 8, y + 2, x + a * 11, Math.abs(a) < 1 ? 160 : 167); line(g, "#3b2417", 1.4, x - 9.5, 154, x + 9.5, 154); el(g, "#4c301d", x, y + 2, 13, 3); el(g, "#b98650", x, y, 13, 3); el(g, "#e2b87c", x - 4, y - 1, 7.5, 1.9, -.05); [["#e2a336", -8, -1.4], ["#a5482a", -5, -2], ["#f6e9c8", -2, -1.7], ["#2b2320", -5, -.3]].forEach((q) => el(g, q[0], x + q[1], y + q[2], 1.2, .6)); jar(g, x + 7, y, 6.5, 8, "#a57a4c", r, 5); }
    // near dark edge that frames it all
    const near = (x, s) => { g.save(); g.translate(x, D); g.scale(s, 1); poly(g, "#1d120d", -6, 6, -6, -24, 40, -20, 46, 6); box(g, "#7d5430", -6, -23.4, 46, .0); line(g, "#8b6038", .8, -6, -24, 40, -20); const q = [[9, "#2a1a13", 15, 13], [25, "#23150f", 11, 9]]; for (const [a, c, W, h] of q) { const y = -20.5; for (let i = 0; i < 6; i++) { const b = (i - 2.5) * .19, m = h + 10 + (i * 7 % 5) * 2.4, X = a + Math.sin(b) * m, Y = y - Math.cos(b) * m; line(g, "#23150f", 1.3, a + b * 6, y - 3, X, Y); line(g, "#1a100c", 2.6, X, Y, X + Math.sin(b) * 4, Y - Math.cos(b) * 4); } box(g, c, a - W / 2, y - h, W, h); box(g, "rgba(224,166,96,.55)", a + W / 2 - .8, y - h, .8, h); } g.restore(); };
    near(2, 1); if (w > 520) near(w - 2, -1);
    box(g, lg(g, 0, 0, w, 0, "rgba(28,14,10,.55)", "rgba(28,14,10,0)", "rgba(28,14,10,0)", "rgba(28,14,10,0)", "rgba(28,14,10,0)", "rgba(28,14,10,.5)"), 0, 0, w, D);
  };

  // ---- the one picture that keeps its colour
  const PW = 38, PH = 46;
  const painted = (g, k) => { const r = k.rng(8), sx = 21, sy = 18; box(g, lg(g, 0, 0, 0, PH, "#d98a2c", "#eeb24a", "#e99a3a", "#b85a26"), 0, 0, PW, PH); g.save(); g.beginPath(); g.rect(0, 0, PW, PH); g.clip(); g.lineCap = "round";
    for (let i = 0; i < 210; i++) { const a = r() * 7, d = 9 + r() * 30, s = .13 + r() * .12; g.globalAlpha = .4; g.strokeStyle = ["#ffd473", "#c96a25", "#f6b94c", "#e08a30"][Math.floor(r() * 4)]; g.lineWidth = .7 + r() * .7; g.beginPath(); g.arc(sx, sy, d, a, a + s); g.stroke(); } g.globalAlpha = 1;
    k.glow(g, sx, sy, 19, "#ffe28a", .7, false); el(g, "#ffd75a", sx, sy, 8.2, 8.2); el(g, "#fff0a8", sx - 1, sy - 1, 6, 6); for (let i = 0; i < 26; i++) { g.strokeStyle = r() < .5 ? "rgba(255,250,214,.7)" : "rgba(246,178,52,.6)"; g.lineWidth = .7; const a = r() * 7; g.beginPath(); g.arc(sx, sy, r() * 7.4, a, a + .8); g.stroke(); }
    poly(g, "#8c3f22", 0, 36, 10, 33.5, 22, 35.5, 38, 32.5, 38, 46, 0, 46); poly(g, "#5f2a1c", 0, 41, 14, 38.5, 38, 40.5, 38, 46, 0, 46); for (let i = 0; i < 12; i++) line(g, "rgba(255,196,84,.6)", .7, 17 + r() * 8, 36 + i * .8, 20 + r() * 8, 36 + i * .8); g.restore(); box(g, "#fff1c6", PW - .8, 0, .8, PH); box(g, "rgba(255,240,200,.8)", 0, 0, PW, .7); box(g, "rgba(60,24,14,.5)", 0, PH - .9, PW, .9); };

  // ---- cached pictures for move
  let S = null;
  const cache = (g, W, H, u, k) => { const m = g.getTransform(), q = Math.max(.5, Math.hypot(m.a, m.b)), key = [W, H, u, q.toFixed(3)].join(); if (S && S.key === key) return S; const w = W / u, D = H / u, l = plan(w, D, k), z = u * q;
    const light = (c1, c2) => make(w, D, z / 2, (g) => {   // sun through the panes, lying on the floor towards us and to the left, with twig shadows
      for (const v of l.wins) { const F = (a, b) => [v.x + v.w / 2 + (a - .5) * v.w * (1 + .5 * b) - b * 46, FY + 4 + b * (D - FY - 8)], n = v.n, R = 4; g.fillStyle = lg(g, 0, FY, 0, D, c1, c2); for (let i = 0; i < n; i++) for (let j = 0; j < R; j++) { g.beginPath(); for (const [a, b] of [[.04, .06], [.96, .06], [.96, .92], [.04, .92]]) g.lineTo(...F((i + a) / n, (j + b) / R)); g.fill(); }
        const G = g.createLinearGradient(v.x, WY, v.x - 40, D); G.addColorStop(0, k.col(c1, .22)); G.addColorStop(.75, k.col(c1, .07)); G.addColorStop(1, k.col(c1, 0)); poly(g, G, v.x + 4, WY, v.x + v.w - 4, WY, ...F(1, 1), ...F(0, 1));
        g.save(); g.globalCompositeOperation = "destination-out"; g.lineCap = "round"; for (const b of v.B) if (b[6] > .5) { const T = (x, y) => F((x - v.x) / v.w, Math.max(0, 1 - (y - WY) / (WB - WY))); const A = T(b[0], b[1]), E = T(b[4], b[5]); if (A[1] > FY + 4 || E[1] > FY + 4) line(g, "rgba(0,0,0,.55)", b[6] * .9 + .5, ...A, ...E); } g.restore(); }
      // the light lies behind what stands in front of it
      g.globalCompositeOperation = "destination-out"; const X = l.ex, Q = X + 40, V = l.x0 + 141, K = "#000"; line(g, K, 3, X - 3, 40, X - 17, 160); line(g, K, 3, X + 3, 40, X + 17, 160); line(g, K, 2.4, X, 44, X + 3, 146); line(g, K, 2.4, X - 12.5, 126, X + 12.5, 126); box(g, K, X - 21, 102, 42, 5);
      for (const a of [-1, 1, -.35, .5]) line(g, K, 2.5, Q + a * 8, 139, Q + a * 11, Math.abs(a) < 1 ? 160 : 167); line(g, K, 1.8, Q - 9.5, 154, Q + 9.5, 154); el(g, K, Q, 138, 13.4, 4); box(g, K, Q + 3.5, 128, 7, 10); for (const a of [-1, 1, .25]) line(g, K, 3, V + a * 3, 114, V + a * 13, a === .25 ? 163 : 158); });
    const day = make(w, D, z, (g) => room(g, w, D, k)), EX = l.ex - 96, ember = make(192, D, z, (g) => { g.drawImage(day, -EX, 0, day.width / z, day.height / z); g.globalCompositeOperation = "destination-in"; const q = g.createRadialGradient(96, 92, 0, 96, 92, 96); for (let i = 0; i <= 10; i++) q.addColorStop(i / 10, "rgba(0,0,0," + (1 - k.ease(i / 10)) + ")"); g.fillStyle = q; g.fillRect(0, 0, 192, D); for (const v of l.wins) g.clearRect(v.x - 5 - EX, WY - 5, v.w + 10, WB - WY + 5); });
    const coat = make(90, 100, z, (g) => { const r = k.rng(61); g.lineCap = "round"; for (let i = 0; i < 200; i++) { const x = r() * 90, y = r() * 100, n = 9 + r() * 24, b = (r() - .5) * 5; g.strokeStyle = r() < .55 ? "rgba(214,208,204," + (.015 + r() * .035) + ")" : "rgba(0,0,0," + (.05 + r() * .1) + ")"; g.lineWidth = 1 + r() * 2.6; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + b, y + n * .5, x + b * .4, y + n); g.stroke(); } });
    const grey = make(w, D, z, (g) => { g.drawImage(day, 0, 0, day.width / z, day.height / z); g.globalCompositeOperation = "saturation"; g.globalAlpha = .93; box(g, "#808080", 0, 0, w, D); g.globalAlpha = 1; g.globalCompositeOperation = "multiply"; g.save(); g.beginPath(); g.rect(0, 0, w, D); for (const v of l.wins) g.rect(v.x, WY, v.w, WB - WY); g.clip("evenodd"); box(g, lg(g, 0, 0, 0, D, "#64626a", "#8b8890", "#6d6a72"), 0, 0, w, D); g.restore(); for (const v of l.wins) box(g, "#efe9de", v.x, WY, v.w, WB - WY); });
    return S = { key, w, D, l, grey, ember, EX, coat, z, warm: light("#ffd58a", "#e8923f"), cold: light("#f1ece0", "#a9a6a6"), sun: make(PW, PH, z, (g) => painted(g, k)) }; };

  // ink running down a canvas: three thinner and thicker coats, each with runs
  const wash = (g, c, p, t, k, C) => { const a = k.ease((p - c.d) / .66); if (a <= 0) return; g.save(); g.beginPath(); g.rect(c.x, c.y, c.w, c.h); g.clip();
    for (let j = 0; j < 3; j++) { const f = a * (1.16 - j * .13) - j * .035; if (f <= 0) continue; g.fillStyle = k.col(["#4a4548", "#2b282c", "#131215"][j], [.42, .6, .82][j] * k.cl(f * 14, 0, 1)); g.beginPath(); g.moveTo(c.x, c.y - 1); for (let i = 0; i <= 26; i++) g.lineTo(c.x + c.w * i / 26, c.y + c.h * f * c.n[i][j]); g.lineTo(c.x + c.w, c.y - 1); g.closePath();
      for (const d of c.dr) { const i = Math.min(26, Math.round(d[0] * 26)), y = c.y + c.h * f * c.n[i][j] - 2, h = c.h * d[1] * f * (1 - j * .2) + 2 + .35 * Math.sin(t * .8 + i), b = d[2] * (1 - j * .16), x = c.x + c.w * d[0]; g.moveTo(x - b * 1.9, y); g.quadraticCurveTo(x - b, y + 1.4, x - b, y + 4); g.lineTo(x - b, y + h); g.arc(x, y + h, b, Math.PI, 0, true); g.lineTo(x + b, y + 4); g.quadraticCurveTo(x + b, y + 1.4, x + b * 1.9, y); } g.fill("nonzero"); if (j === 2) { g.save(); g.clip(); g.globalAlpha = k.cl(f * 6, 0, 1); g.drawImage(C.coat, c.x, c.y, c.w, c.h); const wm = c.x < C.l.ex && c.x + c.w > C.l.ex - 90, e = c.lit > 0 ? c.x + c.w : c.x, m = e - c.lit * c.w * .72; g.fillStyle = lg(g, e, c.y + c.h * .4, m, c.y + c.h * .2, k.col(wm ? "#ffa548" : "#cfd0da", wm ? .32 : .13), k.col(wm ? "#e07a30" : "#9a9cab", .05), k.col(wm ? "#c05a28" : "#9a9cab", 0)); g.fillRect(c.x, c.y, c.w, c.h); g.restore(); } }
    g.fillStyle = k.col("#e6dfd2", .05 * a); g.fillRect(c.x + (c.lit > 0 ? c.w - 1 : 0), c.y, 1, c.h);   // wet edge towards the window
    g.restore(); const s = k.ease((p - c.d - .42) / .5); if (s > 0) { g.fillStyle = k.col("#0e0d10", .85); g.beginPath(); g.ellipse(c.x + c.w * .45, c.y + c.h + 3.2, c.w * .46 * s, 3.4 * s, 0, 0, 7); g.ellipse(c.x + c.w * .62, c.y + c.h + 5.2, c.w * .22 * s, 3 * s, 0, 0, 7); g.fill(); box(g, k.col("#e9e3d6", .2 * s), c.x + c.w * .3, c.y + c.h + 3, c.w * .24 * s, .6); } };
  const leaf = (g, x, y, s, a, f) => { const c = Math.cos(a) * s, d = Math.sin(a) * s, e = f * 1.05; g.moveTo(x - c, y - d); g.quadraticCurveTo(x - d * e - c * .15, y + c * e - d * .15, x + c, y + d); g.quadraticCurveTo(x + d * e - c * .15, y - c * e - d * .15, x - c, y - d); };
  // bigger leaves on the boards: half outlines along the stem (beech, maple, willow), turned and then laid flat
  const HALF = [[-.9, 0, -.62, .4, -.2, .54, .3, .42, .7, .18, 1.1, 0], [-.6, 0, -.8, .5, -.32, .42, -.12, 1, .2, .44, .58, .56, .55, .2, 1.1, 0], [-1, 0, -.4, .27, .2, .27, .7, .13, 1.25, 0]];
  const lay = (g, f, x, y, s, a, flat, part) => { const h = HALF[f[6]], c = Math.cos(a) * s, d = Math.sin(a) * s, P = (i, m) => [x + h[i] * c - h[i + 1] * m * d, y + (h[i] * d + h[i + 1] * m * c) * flat];
    if (part === 2) { g.moveTo(...P(h.length - 2, 1)); g.lineTo(x - 1.55 * c, y - 1.55 * d * flat - s * .12); return; }
    g.moveTo(...P(0, 1)); for (let i = 2; i < h.length; i += 2) g.lineTo(...P(i, part ? f[7] : 1)); if (!part) for (let i = h.length - 4; i > 0; i -= 2) g.lineTo(...P(i, -1)); g.closePath(); };
  const TONE = [["#e39a2c", "#8d8378"], ["#c2692a", "#5f5a57"], ["#f3c356", "#b9b0a2"]];

  SC["black"] = { cd: "pearl-jam-ten", song: /^black$/i,
    back(g, W, H, u, k) { g.save(); g.scale(u, u); room(g, W / u, H / u, k); g.restore(); },
    move(g, W, H, u, k, t, p) {
      const s = cache(g, W, H, u, k), l = s.l, w = s.w, D = s.D, d = k.ease((p - .1) / .74), dl = k.ease((p - .3) / .68) * .85; g.save(); g.scale(u, u);
      if (d > 0) { g.globalAlpha = d; g.drawImage(s.grey, 0, 0, s.grey.width / s.grey.width * w, D); g.globalAlpha = 1; }
      const br = .8 + .13 * Math.sin(t * .37) + .07 * Math.sin(t * .83 + 1), wind = Math.sin(t * .7) * .6 + Math.sin(t * 1.9) * .25, sx = wind * .4;
      g.globalCompositeOperation = "lighter"; if (d < 1) { g.globalAlpha = .46 * br * (1 - d); g.drawImage(s.warm, sx, 0, w, D); } if (d > 0) { g.globalAlpha = .25 * br * d; g.drawImage(s.cold, sx, 0, w, D); } g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; if (d > 0) { g.globalAlpha = d * (.62 + .05 * Math.sin(t * .9)); g.drawImage(s.ember, s.EX, 0, s.ember.width / s.z, s.ember.height / s.z); g.globalAlpha = 1; }
      // the tree lets go of its leaves
      const T = TONE.map((c) => k.mix(c[0], c[1], dl)), bar = k.mix("#3a251a", "#19181b", d), hi = k.mix("#e2b06c", "#a9a59f", d, .75);
      for (const v of l.wins) { g.save(); g.beginPath(); g.rect(v.x, WY, v.w, WB - WY); g.clip();
        for (let j = 0; j < 3; j++) { g.fillStyle = T[j]; g.beginPath(); for (const f of v.F) if (f[3] === j) { const o = k.cl((p - f[4]) / .012, 0, 1), z = Math.min(1, (1 - o) * 4); if (z > 0) { const q = Math.sin(t * 1.7 + f[5]); leaf(g, f[0] + wind * .9 + q * .35 - o * 16 + Math.sin(o * 11) * 3, f[1] + q * .3 + o * Math.sqrt(o) * 62, f[2] * z * 1.25, f[5] + q * .35 + wind * .2 + o * 5, 1); } }
          for (let i = j; i < 21; i += 3) { const T0 = 6.5 + i * 37 % 5, c = t / T0 + i * .618, n = Math.floor(c), f = c - n, h = ((n * 53 + i * 29) % 97 + 97) % 97 / 97, z = Math.min(1, f * 9, (1 - f) * 9) * k.cl(.25 + p * 3 - i * .09, 0, 1) * k.cl((1.12 - p) * 5 - i * .1, 0, 1); if (z > 0) leaf(g, v.x + v.w * (h * 1.2) - f * 20 + Math.sin(f * 13 + i) * 5, WY + 10 + f * (WB - WY - 6), 2 * z, Math.sin(f * 15 + i) * 1.3, .5 + .5 * Math.abs(Math.sin(f * 19 + i))); } g.fill(); }
        const n = v.n, cw = v.w / n, rh = (WB - WY) / 5; g.fillStyle = bar; g.beginPath(); for (let i = 0; i <= n; i++) { const b = i % 2 && i < n || !i || i === n ? 1.5 : 2; g.rect(v.x + i * cw - b / 2, WY, b, WB - WY); } for (let i = 0; i <= 5; i++) g.rect(v.x, WY + i * rh - (i === 2 ? 1.2 : .7), v.w, i === 2 ? 2.4 : 1.4); g.fill(); g.fillStyle = hi; g.beginPath(); for (let i = 1; i < 5; i++) g.rect(v.x, WY + i * rh - (i === 2 ? 1.5 : 1), v.w, .45); g.fill(); g.restore(); }
      for (const c of l.cv) wash(g, c, p, t, k, s);
      // the clay vase and its stand are in front of the right canvas: put them back over the ink
      { const c = l.cv.find((c) => c.s === 9); if (c) { const x = l.x0 + 141, y = 111, V = new Path2D(); V.moveTo(x - 6, y); V.bezierCurveTo(x - 14, y - 11, x - 12, y - 24, x - 4, y - 28); V.bezierCurveTo(x - 2.6, y - 31, x - 3, y - 34, x - 5, y - 37); V.ellipse(x, y - 37, 5, 1.3, 0, Math.PI, T7); V.bezierCurveTo(x + 3, y - 34, x + 2.6, y - 31, x + 4, y - 28); V.bezierCurveTo(x + 12, y - 24, x + 14, y - 11, x + 6, y); V.closePath(); g.fillStyle = lg(g, x - 11, 0, x + 11, 0, k.mix("#ffcf98", "#b5afa8", d), k.mix("#cd8450", "#77726f", d), k.mix("#8d4e2e", "#454245", d), k.mix("#532b1c", "#242326", d)); g.fill(V); el(g, k.mix("#4a2418", "#1b1a1d", d), x, y - 37, 5, 1.3); el(g, k.mix("#3a2417", "#151417", d), x, y + 3, 15, 3.2); g.fillStyle = k.mix("#a97845", "#5d5a5b", d); g.beginPath(); g.ellipse(x, y + 1, 15, 3.2, 0, 0, 7); g.fill(); g.fill(V); g.fillStyle = lg(g, x - 11, 0, x + 11, 0, k.mix("#ffcf98", "#b5afa8", d), k.mix("#cd8450", "#77726f", d), k.mix("#8d4e2e", "#454245", d), k.mix("#532b1c", "#242326", d)); g.fill(V);
        for (const a of [-1, .25, 1]) line(g, a === 1 ? k.mix("#3f2718", "#1c1b1e", d) : k.mix("#80562f", "#454245", d), 2.4, x + a * 3, y + 5.6, x + a * 13, a === .25 ? 163 : 158); } }
      // leaves that found their way in and lie on the boards
      const lie = []; for (const f of l.fl) { const o = (p - f[5]) / .012; if (o <= 0) continue; const q = Math.min(1, o), e = 1 - q; lie.push([f, f[0] + e * 26 + Math.sin(q * 10) * 7 * e, f[1] - Math.pow(e, 1.3) * 58, f[2] * Math.min(1, q * 5) * 1.25, f[3] + e * 4, .52 + .4 * e * Math.sin(q * 14), q]); }
      g.fillStyle = "rgba(12,6,5,.5)"; g.beginPath(); for (const v of lie) lay(g, v[0], v[0][0] - .5, v[0][1] + .8, v[3] * v[6] * 1.04, v[0][3], .5, 0); g.fill();
      for (let j = 0; j < 9; j++) { g.fillStyle = j < 3 ? T[j] : j < 6 ? k.mix(k.mix(TONE[j - 3][0], "#5a3018", .42), "#4b4645", dl) : k.mix(TONE[j - 6][0], "#b8682a", dl * .4); g.beginPath(); for (const v of lie) if (v[0][4] === j) lay(g, v[0], v[1], v[2], v[3], v[4], v[5], 0); g.fill(); }
      g.fillStyle = "rgba(34,16,10,.3)"; g.beginPath(); for (const v of lie) lay(g, v[0], v[1], v[2], v[3], v[4], v[5], 1); g.fill(); g.strokeStyle = "rgba(40,20,12,.55)"; g.lineWidth = .32; g.beginPath(); for (const v of lie) lay(g, v[0], v[1], v[2], v[3], v[4], v[5], 2); g.stroke();
      // two or three still sailing through the room
      for (let i = 0; i < 4; i++) { const c = t / (9 + i * 2) + i * .37, f = c - Math.floor(c), z = Math.min(1, f * 8, (1 - f) * 8); g.fillStyle = T[i % 3]; g.beginPath(); leaf(g, l.x0 + 70 - f * (150 + i * 22) + Math.sin(f * 9 + i) * 9, 62 + i * 9 + f * f * 86 + Math.sin(f * 17 + i) * 5, 2.4 * z, Math.sin(f * 14 + i) * 1.2, .4 + .6 * Math.abs(Math.sin(f * 16 + i))); g.fill(); }
      // the small painted sun stays, and in the end it is the lamp of the room
      const x = l.ex, gl = .1 + d * .5 + (.03 + .04 * d) * Math.sin(t * .9) + .015 * (1 + Math.cos(t * 77 / 60 * T7)) * d; k.glow(g, x + 2, 76, 40 + d * 36, "#ffb23e", gl); if (d > 0) { g.save(); g.translate(x - 4, 157); g.scale(1, .22); k.glow(g, 0, 0, 62, "#ffa638", .42 * d); g.restore(); }
      g.drawImage(s.sun, x - PW / 2, 56, PW, PH); if (d > 0) k.glow(g, x + 2, 74, 15, "#ffe28a", .3 * d);
      // dust in the light
      g.fillStyle = k.mix("#ffe6ae", "#e8e3d8", d, .5); g.beginPath(); for (let i = 0; i < 34; i++) { const f = (t * (.012 + i % 5 * .004) + i * .618) % 1, h = (f + 1) % 1, z = .75 * Math.sin(Math.PI * h); const X = l.wins[i % l.wins.length].x - 40 + (i * 47 % 150) + Math.sin(t * .3 + i) * 5, Y = 40 + h * 110; g.rect(X, Y, z, z); } g.fill();
      g.restore(); } };
}
