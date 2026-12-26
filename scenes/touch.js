// Original drawing; no cover art, logos, characters or lyrics.
{
  // A fern glade at night. Everything is in units of u; plants are cached sprites, one dark and one glowing, same outline.
  let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  // deep, middle, bright, core
  const TINT = [["#8a3448", "#ea6f5e", "#ffb092", "#ffe9d8"], ["#7a5426", "#e0a340", "#ffd47c", "#fff5cf"], ["#1f6068", "#4db9b4", "#a2ebe0", "#effff8"]];
  const BW = 92, BH = 84, OX = 46, OY = 68;       // sprite box, root of the plant at OX,OY
  const leaf = (g, x, y, a, l, b) => { const c = Math.cos(a), s = Math.sin(a), X = x + c * l, Y = y + s * l; g.moveTo(x, y); g.quadraticCurveTo(x + c * l * .42 - s * b, y + s * l * .42 + c * b, X, Y); g.quadraticCurveTo(x + c * l * .42 + s * b, y + s * l * .42 - c * b, x, y); };
  const frond = (g, x0, y0, a, L, droop, n, wide, paint, rib) => {
    const cx = x0 + Math.sin(a) * L * .4, cy = y0 - Math.cos(a) * L * .4 - L * .3, ex = x0 + Math.sin(a) * L, ey = y0 - Math.cos(a) * L * .85 + droop * Math.abs(Math.sin(a)) * L;
    const at = (s) => [(1 - s) * (1 - s) * x0 + 2 * s * (1 - s) * cx + s * s * ex, (1 - s) * (1 - s) * y0 + 2 * s * (1 - s) * cy + s * s * ey];
    for (let i = 1; i <= n; i++) { const s = .12 + .88 * i / n, [x, y] = at(s), [x2, y2] = at(s - .02), th = Math.atan2(y - y2, x - x2), l = L * wide * Math.pow(Math.sin(Math.PI * Math.min(1, s * .86 + .1)), .8) + .6; for (const d of [-1, 1]) { g.fillStyle = paint(s, d); g.beginPath(); leaf(g, x, y, th + d * (1.15 - s * .35), l, l * .2); g.fill(); } }
    g.strokeStyle = rib; g.lineWidth = Math.max(.45, L * .018); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, ex, ey); g.stroke(); };
  const bell = (g, k, x, y, s, a, T, lit) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s);
    if (lit) k.glow(g, 0, 5, 12, T[1], .55);
    const q = g.createLinearGradient(0, 0, 0, 8); (lit ? [T[0], T[1], T[2]] : ["#2b3552", "#3b4468", "#535b80"]).forEach((c, i) => q.addColorStop(i / 2, c)); g.fillStyle = q;
    g.beginPath(); g.moveTo(-.9, 0); g.bezierCurveTo(-3.4, 1, -2.4, 5, -4.2, 7.6); g.quadraticCurveTo(-2.9, 7.2, -2, 8.5); g.quadraticCurveTo(0, 7.2, 2, 8.5); g.quadraticCurveTo(2.9, 7.2, 4.2, 7.6); g.bezierCurveTo(2.4, 5, 3.4, 1, .9, 0); g.fill();
    g.strokeStyle = lit ? T[3] : "#6d7599"; g.lineWidth = .5; g.globalAlpha = lit ? .8 : .5; g.beginPath(); g.moveTo(-1.1, 1.6); g.quadraticCurveTo(-1.5, 5, -2.2, 7.4); g.moveTo(.9, 1.6); g.quadraticCurveTo(1, 5, 1.3, 7.6); g.stroke(); g.globalAlpha = 1;
    if (lit) { g.fillStyle = T[3]; g.beginPath(); g.ellipse(0, 7.7, 2.5, .8, 0, 0, 7); g.fill(); g.beginPath(); g.arc(0, 9.6, .7, 0, 7); g.fill(); } g.restore(); };
  const GR = ["#10231f", "#17322b", "#22463c", "#36614f"];
  const PLANT = {
    fern(g, k, T, lit, v) { const r = k.rng(40 + v), n = v ? 9 : 8, F = []; for (let i = 0; i < n; i++) { const f = i / (n - 1) * 2 - 1; F.push([f * 1.32 + (r() - .5) * .15, 25 + r() * 7 + (1 - Math.abs(f)) * 5]); } F.sort((a, b) => Math.abs(a[0]) - Math.abs(b[0]));
      F.forEach((f, i) => { const z = i / n, base = lit ? k_(k, "#1c5247", T[0], .25 + z * .2) : ""; frond(g, f[0] * 1.5, 0, f[0], f[1], .24, 15, .25, lit ? (s, d) => k.mix(base, s > .62 ? T[2] : T[1], .12 + s * .85 + (d > 0 ? -.08 : .06)) : (s, d) => k.mix(GR[z > .5 ? 1 : 0], GR[3], s * .5 + (d < 0 ? .2 : 0) + z * .12), lit ? T[2] : "#3f6a58"); }); },
    bells(g, k, T, lit, v) { const r = k.rng(9 + v); g.fillStyle = lit ? k.mix("#1c5247", T[0], .35) : GR[1]; g.beginPath(); leaf(g, 0, 0, -2.35, 21, 3.6); leaf(g, 0, 0, -.8, 18, 3.4); g.fill(); g.fillStyle = lit ? k.mix("#2b7360", T[1], .3) : GR[2]; g.beginPath(); leaf(g, 0, 0, -2, 24, 2.6); leaf(g, 0, 0, -1.1, 15, 2.2); g.fill();
      (v ? [[11, 35, 4], [-9, 25, 3]] : [[13, 39, 5]]).forEach((c) => { g.strokeStyle = lit ? k.mix("#3d8a70", T[2], .5) : "#3f6a58"; g.lineWidth = .9; const mx = -c[0] * .25, my = -c[1] * 1.12; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(mx, my, c[0], -c[1] * .86); g.stroke();
        for (let i = 0; i < c[2]; i++) { const s = 1 - i / c[2] * .58, x = 2 * s * (1 - s) * mx + s * s * c[0], y = 2 * s * (1 - s) * my - s * s * c[1] * .86, X = x + Math.sign(c[0]) * (1.5 + i * .5), Y = y + 2; g.lineWidth = .5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(X, y - .6, X, Y); g.stroke(); bell(g, k, X, Y, .62 + i * .1, (r() - .5) * .3 - Math.sign(c[0]) * .1, T, lit); } }); },
    caps(g, k, T, lit, v) { (v ? [[-7, 11, 5.5], [8, 8, 4.4], [1, 18, 8]] : [[8, 13, 6], [-4, 21, 8.4], [-11, 7, 4], [3, 6, 3.4]]).forEach((c) => { const [x, H, R] = c, b = x * .16; g.fillStyle = lit ? k.mix(T[1], T[3], .45) : "#46506b"; g.beginPath(); g.moveTo(x - b - 1.3, .6); g.quadraticCurveTo(x - .8, -H * .5, x - .8, -H); g.lineTo(x + 1, -H); g.quadraticCurveTo(x + 1.1, -H * .5, x - b + 1.5, .6); g.fill();
        if (lit) k.glow(g, x, -H + 1, R * 2.2, T[1], .6);
        g.fillStyle = lit ? T[3] : "#59627f"; g.beginPath(); g.ellipse(x, -H, R * .96, R * .24, 0, 0, 7); g.fill(); g.strokeStyle = lit ? T[1] : "#353d57"; g.lineWidth = .35; g.beginPath(); for (let i = -3; i <= 3; i++) { g.moveTo(x + i * .3, -H - .4); g.lineTo(x + i * R * .28, -H + R * .2); } g.stroke();
        const q = g.createLinearGradient(x - R, -H - R, x + R * .4, -H); (lit ? [T[2], T[1], T[0]] : ["#5b5f86", "#3a4063", "#262c48"]).forEach((e, i) => q.addColorStop(i / 2, e)); g.fillStyle = q; g.beginPath(); g.moveTo(x - R, -H + .3); g.bezierCurveTo(x - R * .95, -H - R * .95, x + R * .95, -H - R * .95, x + R, -H + .3); g.quadraticCurveTo(x, -H - R * .22, x - R, -H + .3); g.fill();
        g.fillStyle = lit ? T[3] : "#7b80a4"; [[-.45, .34, .1], [.05, .52, .13], [.48, .3, .08]].forEach((e) => { g.beginPath(); g.ellipse(x + e[0] * R, -H - e[1] * R, e[2] * R, e[2] * R * .7, 0, 0, 7); g.fill(); }); }); },
    curl(g, k, T, lit, v) { const L = v ? [[-6, 24, -1, 4.4], [5, 32, 1, 5.4], [12, 17, 1, 3.4]] : [[-9, 19, -1, 3.8], [0, 34, -1, 5.6], [8, 25, 1, 4.6]]; g.lineCap = "round"; L.forEach((c) => { const [x, H, d, R] = c, P = [[x * .3, 0]]; for (let i = 0; i <= 26; i++) { const a = i / 26 * 9.6, R2 = R * Math.pow(1 - i / 30, 1.1); P.push([x + d * (R - Math.cos(a) * R2), -H - Math.sin(a) * R2]); }
        if (lit) k.glow(g, x + d * R, -H, R * 2.8, T[1], .6); for (let n = 0; n < 2; n++) { g.strokeStyle = n ? (lit ? T[2] : "#54806a") : (lit ? k.mix("#2b7360", T[1], .55) : GR[2]); g.lineWidth = n ? .5 : 1.9; g.beginPath(); g.moveTo(P[0][0], 0); g.quadraticCurveTo(x - d * 1.2, -H * .5, P[1][0], P[1][1]); P.slice(2).forEach((e) => g.lineTo(e[0], e[1])); g.stroke(); }
        g.fillStyle = lit ? T[2] : "#44705c"; g.beginPath(); for (let i = 1; i < 15; i++) { const a = i / 15 * 5.2; leaf(g, x + d * (R - Math.cos(a) * R * .98), -H - Math.sin(a) * R * .98, Math.atan2(-Math.sin(a), -d * Math.cos(a)), 2.3, .7); } for (let i = 2; i < 9; i++) leaf(g, x * (.3 + .7 * i / 9) - d * .5, -H * i / 9, i % 2 ? -.5 : -2.6, 2.6, .7); g.fill(); if (lit) { g.fillStyle = T[3]; g.beginPath(); g.arc(x + d * R, -H, 1, 0, 7); g.fill(); } }); },
    broad(g, k, T, lit, v) { [[-1.15, 24], [1.1, 25], [-.62, 29], [.55, 27], [v ? .1 : -.08, 24]].forEach((c, i) => { const [a, L] = c, ex = Math.sin(a) * L, ey = -Math.cos(a) * L, bx = Math.sin(a) * 6, by = -Math.cos(a) * 8, nx = Math.cos(a), ny = Math.sin(a), B = 6.2; const half = (d) => { g.beginPath(); g.moveTo(bx, by); g.bezierCurveTo(bx + nx * B * d * 1.3, by + ny * B * d * 1.3, ex * .8 + nx * B * d * .8, ey * .8 + ny * B * d * .8, ex, ey + 2); g.fill(); };
        g.strokeStyle = lit ? T[1] : GR[2]; g.lineWidth = 1; g.beginPath(); g.moveTo(0, 0); g.lineTo(bx, by); g.stroke();
        g.fillStyle = lit ? k.mix("#1c5247", T[0], .35 + i * .06) : k.mix(GR[0], GR[2], .3 + i * .12); half(1); g.fillStyle = lit ? k.mix("#2b7360", T[1], .3 + i * .07) : k.mix(GR[1], GR[3], .2 + i * .12); half(-1);
        g.strokeStyle = lit ? T[2] : "#4b7864"; g.lineWidth = lit ? .7 : .45; g.beginPath(); g.moveTo(bx, by); g.lineTo(ex, ey + 2); g.stroke(); g.lineWidth = .4; g.beginPath(); for (let j = 1; j < 6; j++) { const s = j / 7, x = bx + (ex - bx) * s, y = by + (ey - by) * s, w = B * .75 * Math.sin(3.14 * (s * .8 + .16)); for (const d of [-1, 1]) { g.moveTo(x, y); g.quadraticCurveTo(x + nx * d * w * .6, y + ny * d * w * .6, x + nx * d * w + (ex - bx) * .14, y + ny * d * w + (ey - by) * .14); } } g.stroke(); }); },
    star(g, k, T, lit, v) { const r = k.rng(70 + v); g.fillStyle = lit ? k.mix("#1c5247", T[0], .3) : GR[2]; g.beginPath(); for (let i = 0; i < 13; i++) leaf(g, (r() - .5) * 13, .5, -1.57 + (r() - .5) * 1.5, 7 + r() * 8, .8); g.fill();
      for (let i = 0; i < 7; i++) { const x = (i - 3) * 3.5 + (r() - .5) * 2, y = -8 - r() * 13, R = 1.9 + r() * 1.1; g.strokeStyle = lit ? k.mix("#3d8a70", T[1], .4) : "#33584a"; g.lineWidth = .55; g.beginPath(); g.moveTo(x * .5, 0); g.quadraticCurveTo(x * .55, y * .6, x, y); g.stroke(); if (lit) k.glow(g, x, y, R * 3.2, T[1], .5); g.fillStyle = lit ? T[2] : "#5a6188"; g.beginPath(); for (let j = 0; j < 5; j++) leaf(g, x, y, j * 1.257 + i, R * 1.25, R * .55); g.fill(); g.fillStyle = lit ? T[3] : "#7a80a2"; g.beginPath(); g.arc(x, y, R * .33, 0, 7); g.fill(); } },
    hero(g, k, T, lit) { g.fillStyle = lit ? "#4d8a5c" : GR[3]; g.beginPath(); leaf(g, 0, 0, -.5, 9, 1.8); leaf(g, 0, 0, -2.7, 7, 1.5); g.fill(); g.strokeStyle = lit ? "#a5c07a" : "#4b7864"; g.lineWidth = .9; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(3, -9, 2, -18, -2, -17.6); g.stroke(); bell(g, k, -2.2, -17.8, .92, .16, TINT[0], lit); if (lit) k.glow(g, -3, -11, 9, "#fff0c8", .5); }
  };
  const k_ = (k, a, b, m) => { const c = k.mix(a, b, m).match(/\d+/g); return "#" + c.slice(0, 3).map((v) => (+v).toString(16).padStart(2, "0")).join(""); };
  const sprite = (k, q, name, ti, v, lit) => make(BW, BH, q, (g) => { g.translate(OX, OY); const T = TINT[ti];
    if (lit) { g.save(); g.scale(1, .22); k.glow(g, 0, 6, name === "hero" ? 26 : 38, T[1], .62); g.restore(); k.glow(g, 0, name === "star" || name === "hero" ? -9 : -17, name === "star" ? 27 : 40, T[1], .26); }
    else { g.fillStyle = "#050a0c"; for (let i = 3; i; i--) { g.globalAlpha = .17; g.beginPath(); g.ellipse(0, .6, 6 + i * 3.4, .8 + i * .7, 0, 0, 7); g.fill(); } g.globalAlpha = 1; }
    PLANT[name](g, k, T, lit, v); });

  const scale = (g, W, H) => Math.min(3, g.getTransform().a || 1, Math.max(2, Math.sqrt(2e6 / (W * H))));
  const groundY = (s, x) => s.gy + Math.sin(x * .021 + 1) * 2.4 + Math.sin(x * .057) * 1.2;
  // painted in steps (each yield is a pause), so the bright version can be made a little at a time
  const world = function* (g, k, s, lit) {
    const { w, h, gy, cx } = s, r = k.rng(12);
    k.sky(g, w, h, lit ? [[0, "#15122a"], [.38, "#2c2348"], [(gy - 22) / h, "#5b3f62"], [gy / h, "#94626a"], [1, "#94626a"]] : [[0, "#0b0c1c"], [.38, "#161931"], [(gy - 22) / h, "#272e4c"], [gy / h, "#3b4a61"], [1, "#3b4a61"]]);
    // openings of pale air between the trees
    for (let x = cx + 34 - 900; x < w + 80; x += 225) if (x > -80) { g.save(); g.translate(x, gy - 10); g.scale(1.5, 1); k.glow(g, 0, 0, 62, lit ? "#ffb98a" : "#6d86a4", x === cx + 34 ? .55 : .34); g.restore(); }
    yield;
    // three depths of trunks with boughs, each with low undergrowth at its foot
    const C = lit ? [["#6b4a68", "#a87078"], ["#443150", "#8f5a64"], ["#261f38", "#7d4d56"]] : [["#2b3450", "#3a4763"], ["#1c2339", "#2c3850"], ["#101424", "#232d42"]];
    for (let j = 0; j < 3; j++) { const c = C[j], step = [21, 41, 88][j], wd = [3, 6.5, 14][j], by = gy - 3 + j * 2.5;
      for (let x = r() * step - 10; x < w + 20; x += step * (.6 + r() * .8)) { if (j === 2 && Math.abs(x - cx - 22) < 52) continue; const b = wd * (.7 + r() * .6), ln = (r() - .5) * 9, tr = (y) => ln * (1 - y / by); g.fillStyle = c[0];
        g.beginPath(); g.moveTo(x - b * .42 + tr(0), 0); g.quadraticCurveTo(x - b * .4, by * .7, x - b * 1.05, by + 2); g.lineTo(x + b * 1.05, by + 2); g.quadraticCurveTo(x + b * .4, by * .7, x + b * .42 + tr(0), 0); g.fill();
        // light side of the bark faces the clearing
        const d = x < cx + 30 ? 1 : -1; g.strokeStyle = c[1]; g.lineWidth = .5 + j * .35; g.globalAlpha = .75; g.beginPath(); g.moveTo(x + d * b * .4 + tr(40), 40); g.quadraticCurveTo(x + d * b * .4, by * .72, x + d * b * .95, by + 1); g.stroke(); if (j) { g.lineWidth = .4; g.globalAlpha = .35; for (let i = 0; i < 3 * j; i++) { const X = x + (r() - .5) * b * .6, y = 55 + r() * (by - 70); g.beginPath(); g.moveTo(X, y); g.quadraticCurveTo(X + 1, y + 7, X - .5, y + 9 + r() * 10); g.stroke(); } } g.globalAlpha = 1;
        g.strokeStyle = c[0]; for (let i = 0; i < 3; i++) { const y = 48 + r() * 34, e = r() < .5 ? -1 : 1, l = (8 + r() * 15) * (1 + j * .35); g.lineWidth = .7 + j * .6; g.beginPath(); g.moveTo(x, y + 8); g.quadraticCurveTo(x + e * l * .5, y + 4, x + e * l, y - 7); g.stroke(); g.fillStyle = c[0]; g.beginPath(); for (let n = 0; n < 9; n++) { const f = .35 + n / 12; leaf(g, x + e * l * f, y + 6 - 13 * f * f, 1.57 + (r() - .5) * 2.4, 4 + r() * 3 + j, 1.3); } g.fill(); } }
      // hanging leaf curtain above
      g.fillStyle = c[0]; g.beginPath(); for (let x = 0; x < w; x += 4) { const y = 46 + j * -4 + Math.sin(x * .03 + j * 2) * 8 + Math.sin(x * .083 + j) * 5; leaf(g, x, y - 5, 1.57 + (r() - .5) * 1.4, 9 + r() * 9, 2.4); } g.fill();
      g.fillStyle = c[0]; g.beginPath(); for (let x = -4; x < w + 4; x += 2.4) { const l = (4 + r() * 7) * (.8 + j * .22) * (1 + .5 * Math.sin(x * .04 + j * 2)); leaf(g, x, by + 3, -1.57 + (r() - .5) * 1.5, l, .9 + j * .3); } g.fill();
      // mist lying in front of each depth
      const m = g.createLinearGradient(0, gy - 34, 0, gy + 4); m.addColorStop(0, k.col(lit ? "#ffb48e" : "#7d95b0", 0)); m.addColorStop(1, k.col(lit ? "#ffb48e" : "#7d95b0", [.3, .2, .1][j])); g.fillStyle = m; g.fillRect(0, gy - 34, w, 40); yield; }
    let q = g.createLinearGradient(0, 30, 0, 74); q.addColorStop(0, lit ? "#120f22" : "#0a0d18"); q.addColorStop(1, lit ? "rgba(18,15,34,0)" : "rgba(10,13,24,0)"); g.fillStyle = q; g.fillRect(0, 0, w, 74);
    // mossy floor
    q = g.createLinearGradient(0, gy - 3, 0, h); (lit ? ["#5d6a56", "#2f5548", "#17302c", "#0c1718"] : ["#2b4148", "#182c2e", "#0e1c1f", "#070d11"]).forEach((c, i) => q.addColorStop([0, .25, .65, 1][i], c)); g.fillStyle = q; g.beginPath(); g.moveTo(-2, h + 2); for (let x = -2; x < w + 6; x += 5) g.lineTo(x, groundY(s, x)); g.lineTo(w + 6, h + 2); g.fill();
    if (lit) for (let i = 0; i < w / 17; i++) { g.save(); g.translate(r() * w, gy + 6 + r() * (h - gy - 12)); g.scale(1, .2); k.glow(g, 0, 0, 22 + r() * 30, TINT[i % 3][1], .3); g.restore(); }
    yield;
    // tufts are gathered by tone and strength, so each group is one path
    const tuft = {}; for (let i = 0; i < w * 2.6; i++) { const v = Math.pow(r(), 1.2), x = r() * w, y = groundY(s, x) + 1 + v * (h - gy - 2), l = 1.4 + v * 3 + r() * 2, al = Math.floor(r() * 3), c = r() < .5 ? (lit ? k.mix("#5f8f70", "#ffc88a", Math.floor(r() * 3) * .28) : "#3a5a58") : (lit ? "#1b3a35" : "#0a1719"); (tuft[al + c] = tuft[al + c] || [al, c, []])[2].push([x, y, -1.57 + (r() - .5) * 1.7, l, .5 + v * .4]); }
    for (const e of Object.values(tuft)) { g.globalAlpha = .36 + e[0] * .14; g.fillStyle = e[1]; g.beginPath(); e[2].forEach((b) => leaf(g, ...b)); g.fill(); } g.globalAlpha = 1; yield;
    // stones and a fallen log with moss
    const stone = (x, y, R) => { g.fillStyle = "#050a0c"; g.globalAlpha = .4; g.beginPath(); g.ellipse(x, y + .5, R * 1.3, R * .25, 0, 0, 7); g.fill(); g.globalAlpha = 1; g.fillStyle = lit ? "#4d4152" : "#232c3c"; g.beginPath(); g.moveTo(x - R, y); g.bezierCurveTo(x - R, y - R * .8, x - R * .2, y - R * .95, x + R * .3, y - R * .7); g.quadraticCurveTo(x + R, y - R * .5, x + R * 1.05, y); g.fill(); g.fillStyle = lit ? "#9a7f72" : "#3f5158"; g.beginPath(); g.moveTo(x - R * .95, y - R * .25); g.bezierCurveTo(x - R * .9, y - R * .8, x - R * .2, y - R * .95, x + R * .3, y - R * .7); g.quadraticCurveTo(x - R * .4, y - R * .65, x - R * .95, y - R * .25); g.fill(); };
    for (let x = 22; x < w; x += 70 + r() * 80) if (Math.abs(x - cx - 5) > 26) stone(x, gy + 9 + r() * 14, 3 + r() * 4);
    const log = (x, y) => { g.fillStyle = "#050a0c"; g.globalAlpha = .4; g.beginPath(); g.ellipse(x, y + 1, 36, 2.2, 0, 0, 7); g.fill(); g.globalAlpha = 1; q = g.createLinearGradient(0, y - 11, 0, y); (lit ? ["#b07a6c", "#5e4250", "#2a2030"] : ["#46546a", "#252d42", "#11162a"]).forEach((c, i) => q.addColorStop(i / 2, c)); g.fillStyle = q; g.beginPath(); g.moveTo(x - 31, y - 10); g.quadraticCurveTo(x, y - 12.5, x + 32, y - 8); g.lineTo(x + 32, y + .5); g.quadraticCurveTo(x, y + 1.5, x - 31, y + 1); g.fill(); g.fillStyle = lit ? "#d09a7e" : "#55637a"; g.beginPath(); g.ellipse(x - 31, y - 4.5, 2.6, 5.5, 0, 0, 7); g.fill(); g.strokeStyle = lit ? "#7d5354" : "#2c364c"; g.lineWidth = .5; for (const e of [.35, .68]) { g.beginPath(); g.ellipse(x - 31, y - 4.5, 2.6 * e, 5.5 * e, 0, 0, 7); g.stroke(); } g.beginPath(); for (let i = 0; i < 8; i++) { const X = x - 26 + i * 7, Y = y - 8 + i * 3 % 7; g.moveTo(X, Y); g.lineTo(X + 9, Y + .4); } g.stroke(); g.fillStyle = lit ? "#6f9870" : "#2f5450"; g.beginPath(); for (let i = 0; i < 40; i++) leaf(g, x - 22 + r() * 48, y - 9.5 + r() * 1.5, 1.57 + (r() - .5) * 2.6, 2 + r() * 3, .8); g.fill(); };
    s.logs.forEach((x) => log(x, gy + 13));
    // pale threads in the moss, the way the light runs from root to root
    if (lit) { g.lineWidth = .6; s.P.forEach((a, i) => { const b = s.P[(i * 7 + 3) % s.P.length], n = Math.abs(a.x - b.x) < 95 ? b : s.P[i + 1]; if (!n || Math.abs(n.x - a.x) > 95) return; g.strokeStyle = k.col(TINT[a.ti][2], .2); g.beginPath(); g.moveTo(a.x, a.y); g.bezierCurveTo(a.x + (n.x - a.x) * .3, a.y + 6, a.x + (n.x - a.x) * .6, n.y - 5, n.x, n.y); g.stroke(); }); }
  };
  // near leaves, right at the lens: almost black, only an edge catches the glow
  const frame = (g, k, d, lit) => { const E = lit ? "#a8625c" : "#1f3436", A = "#05090c", B = lit ? "#1c1a22" : "#0a1317"; g.save(); g.scale(d * 1.3, 1.3);
    [[-9, 6, 1.12, 50, .34], [-12, 5, .62, 44, .4], [-3, 9, 1.45, 41, .22]].forEach((f, i) => { frond(g, f[0] - .5, f[1] - .7, f[2], f[3], f[4], 17, .2, () => E, E); frond(g, f[0], f[1], f[2], f[3], f[4], 17, .2, (s) => i % 2 ? A : B, A); });
    [[-1.05, 30, 4.5], [-.62, 27, 4]].forEach((c) => { const x = -6, y = 8; g.fillStyle = E; g.beginPath(); leaf(g, x - .5, y - .7, c[0], c[1], c[2]); g.fill(); g.fillStyle = A; g.beginPath(); leaf(g, x, y, c[0], c[1], c[2]); g.fill(); }); g.restore(); };

  const build = (W, H, u, k, z) => {
    const w = W / u, h = H / u, q = u * z, r = k.rng(2024), s = S = { key: W + "/" + H + "/" + u, w, h, q, gy: h - 54, fy: h - 27, cx: Math.round(w * .35), P: [], spr: {} };
    if (w > 600) s.cx = Math.round(w * .32);
    s.logs = w > 500 ? [w * .57, w * .9] : [w * .8]; s.x0 = s.cx - 96;
    // stops of the walk: place and moment
    s.stops = []; for (let i = 0; i <= 8; i++) s.stops.push([s.x0 + i * 12, .012 + i * .0425]);
    const far = Math.max(s.cx, w - s.cx), add = (n, x, y, sc, o) => { const d = Math.hypot(x - s.cx, (y - s.fy) * 1.5); let on = .352 + .125 * Math.pow(d / far, .8); s.stops.forEach((e, i) => { if (i < 8) on = Math.min(on, e[1] + .0012 + .0031 * Math.max(0, Math.hypot(x - e[0] - 6, (y - s.fy) * .8) - 9)); }); s.P.push({ n, x, y, sc, on, off: .885 - .17 * Math.pow(d / far, .7), v: r() < .5 ? 0 : 1, fl: r() < .5 ? -1 : 1, ph: r() * 6.3, d, ti: (Math.floor((x / 74 + r() * 1.5)) % 3 + 3) % 3, ...o }); };
    const pick = (a) => a[Math.floor(r() * a.length)];
    let last = ""; const nx = (a) => { let n = pick(a); if (n === last) n = pick(a); return last = n; };
    for (let x = 4; x < w; x += 13 + r() * 9) add(nx(["fern", "fern", "bells", "curl", "caps", "star", "broad"]), x, groundY(s, x) + 3 + r() * 4, .5 + r() * .12, { row: 0 });
    for (let x = 10; x < w; x += 19 + r() * 13) { if (Math.abs(x - s.cx - 4) < 17 || s.logs.some((l) => Math.abs(l - x) < 30)) continue; add(nx(["fern", "bells", "caps", "curl", "broad", "fern", "bells"]), x, s.gy + 13 + r() * 6, .74 + r() * .16, { row: 1 }); }
    s.logs.forEach((l) => { add("caps", l + 10, s.gy + 5, .5, { row: 1 }); add("caps", l - 12, s.gy + 4, .42, { row: 1 }); add("fern", l + 38, s.gy + 15, .8, { row: 1 }); });
    for (let x = 16; x < w; x += 20 + r() * 15) { const walk = x > s.x0 - 14 && x < s.cx + 24; if (walk && Math.abs(x - s.cx - 4) < 13) continue; add(walk ? nx(["star", "caps", "star"]) : nx(["fern", "caps", "bells", "star", "broad", "curl", "fern"]), x, h - (walk ? 13 : 17) + r() * 5, walk ? .62 : .92 + r() * .2, { row: 2 }); }
    // nothing broad may stand in front of the one flower
    s.P = s.P.filter((e) => { const d = e.x - s.cx - 14.5, m = { fern: 33, broad: 27, bells: 20, curl: 14 }[e.n] || 9; return e.row < 2 || e.sc < .7 || Math.abs(d) >= m * e.sc || (e.x = s.cx + 14.5 + m * e.sc, true); });
    s.P.sort((a, b) => a.y - b.y); s.P.forEach((e) => { const get = (l) => { const id = e.n + e.v + (l ? e.ti : "d"); return s.spr[id] || (s.spr[id] = { get: () => s.spr[id].c || (s.spr[id].c = sprite(k, q * (e.row ? 1 : .8), e.n, e.ti, e.v, l)) }); }; e.dark = get(0).get(); e.lit = get(1); });
    s.hero = [0, 1].map((l) => sprite(k, q * 1.15, "hero", 0, 0, l));
    const put = (g, e, c) => { g.save(); g.translate(e.x, e.y); g.scale(e.sc * e.fl, e.sc); g.drawImage(c, -OX, -OY, BW, BH); g.restore(); };
    s.dark = make(w, h, q, (g) => { for (const _ of world(g, k, s, 0)); s.P.forEach((e) => { if (!e.row) { put(g, e, e.dark); } }); const m = g.createLinearGradient(0, s.gy - 26, 0, s.gy + 9); m.addColorStop(0, k.col("#7d95b0", 0)); m.addColorStop(.7, k.col("#7d95b0", .1)); m.addColorStop(1, k.col("#7d95b0", 0)); g.fillStyle = m; g.fillRect(0, s.gy - 26, w, 35); });
    // the bright wood and the lit plants are not needed at once: move makes one piece per frame, and finishes early if the song jumps
    s.gold = make(1, 1, 1, () => {}); s.gold.width = Math.round(w * q); s.gold.height = Math.round(h * q); const G = s.gold.getContext("2d"); G.scale(q, q);
    const paint = (function* () { yield* world(G, k, s, 1); s.P.forEach((e) => { if (!e.row) put(G, e, e.dark); }); })();
    // looking at one pixel makes the browser really paint a cache now instead of on first use
    const eye = make(1, 1, 1, () => {}).getContext("2d", { willReadFrequently: true }), see = (c) => { eye.drawImage(c, 0, 0, 1, 1); eye.getImageData(0, 0, 1, 1); };
    let done = false; s.step = () => { if (!done) done = paint.next().done; return done; }; s.full = () => { while (!s.step()); return s.gold; };
    s.fr = [1, -1].map((d) => [0, 1].map((l) => make(112, 100, q, (g) => { g.translate(d > 0 ? 18 : 94, 92); frame(g, k, d, l); })));
    s.sp = TINT.map((T) => make(12, 12, q, (g) => { k.glow(g, 6, 6, 6, T[1], .75, false); g.fillStyle = T[3]; g.beginPath(); g.arc(6, 6, .95, 0, 7); g.fill(); }));
    s.halo = TINT.map((T) => make(100, 100, 1, (g) => k.glow(g, 50, 50, 50, T[1], 1, false)));
    s.shade = make(40, 40, 2, (g) => k.glow(g, 20, 20, 20, "#04080b", 1, false));
    const lits = Object.values(s.spr).filter((e) => !e.c), rest = [...s.fr.flat(), ...s.hero, ...s.sp, ...s.halo, s.shade];
    s.warm = () => { if (!done) { s.step(); see(s.gold); } else if (lits.length) see(lits.pop().get()); else if (rest.length) see(rest.pop()); else s.warm = null; };
    s.S = []; for (let i = 0; i < Math.min(110, w / 6.5); i++) s.S.push([r() * w, r(), .5 + r() * .8, r() * 6.3, i % 3, .012 + r() * .016]);
    return s; };

  // the wanderer, feet at 0,0, facing right. sd: stride -1..1, rc: reach 0..1, sit 0..1 (kneeling, both hands round the flower)
  const figure = (g, c, c2, hand, sd, rc, sit, br, nod) => { const m = (a, b) => a + (b - a) * sit, X = m, Y = (a, b) => m(a, b) + br; g.strokeStyle = c; g.lineCap = g.lineJoin = "round"; g.lineWidth = 2.1;
    // legs; on kneeling the shins fold back along the ground
    for (const d of [-1, 1]) { const fx = m(sd * d * 3.1, -5.6 - d * .9), hx = m(-.4, -1.6), hy = m(-9, -3.4); g.beginPath(); g.moveTo(hx, hy); g.quadraticCurveTo(m(sd * d * 1.4 + .6, 5.6), m(-4.5, -1.6), fx, m(-.9, -.8)); g.lineTo(fx + m(1.5, -1.3), m(-.8, -1.7)); g.stroke(); }
    const arm = (x, y, ex, ey, hx, hy, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(ex, ey, hx, hy); g.stroke(); if (hand) { g.fillStyle = hand; g.beginPath(); g.arc(hx + .2, hy - .1, .85, 0, 7); g.fill(); } };
    const HX = X(1.8 + rc * 7, 9.6), HY = Y(-11.4 - rc * 2.6, -8.1), SX = X(.6, 2.2), SY = Y(-19, -13.4), LX = X(2 + rc * 2.2, 3.6), LY = Y(-14.6 - rc, -7.6);
    if (sit > 0) arm(SX + .8 * sit, SY, LX + 1.6 * sit, LY - .8 * sit, HX + 1.9 * sit, HY - .5 * sit, 1.5, c);
    // long coat: back, hem on the ground, knee, lap, chest
    g.fillStyle = c; g.beginPath(); g.moveTo(X(-2.2, -.7), Y(-21.6, -15.6)); g.bezierCurveTo(X(-4.4, -4.6), Y(-17, -13.6), X(-4.6, -4.4), m(-10, -7), X(-5.4, -7), m(-6, -.5)); g.quadraticCurveTo(0, m(-4.6, .5), X(4.2, 5.6), m(-6.2, -.2)); g.bezierCurveTo(X(4.05, 7.5), m(-8.4, -.9), X(3.8, 6.4), m(-10.4, -4.5), X(3.6, 2.7), m(-13.4, -5.6)); g.bezierCurveTo(X(3.4, 2.1), Y(-16, -8.5), X(2.9, 4.3), Y(-19.4, -12.4), X(2.4, 3.2), Y(-21.6, -15.6)); g.fill();
    // a fold from hip to knee
    if (hand && sit > 0) { g.globalAlpha = .75 * sit; g.strokeStyle = c2; g.lineWidth = .55; g.beginPath(); g.moveTo(-3.6, -4.4); g.quadraticCurveTo(1, -5.2, 5.2, -2.6); g.moveTo(-3.8, -2.6); g.quadraticCurveTo(-.5, -3, 2.6, -1); g.stroke(); g.globalAlpha = 1; }
    // head with a soft hood, bowed when kneeling
    g.save(); g.translate(X(.2, 1.4), Y(-21, -15.2)); g.rotate(sit * .42 + nod); g.fillStyle = hand && sit > 0 ? c2 : c; g.beginPath(); g.ellipse(.5, -3.6, 2.9, 3.3, .1, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.moveTo(-3.5, .6); g.quadraticCurveTo(-3.8, -7.6, .8, -7.3); g.quadraticCurveTo(m(-.8, .9), -3, 2.4, .8); g.fill(); g.restore();
    arm(SX, SY, LX, LY, HX, HY, 1.8, c2); };

  SC["touch"] = { cd: "daft-punk-random-access-memories", song: /^touch$/i,
    back(g, W, H, u, k) { const s = build(W, H, u, k, scale(g, W, H)); g.drawImage(s.dark, 0, 0, W, H); },
    move(g, W, H, u, k, t, p) {
      const s = S && S.key === W + "/" + H + "/" + u ? S : build(W, H, u, k, scale(g, W, H)), { w, h, cx, fy, gy } = s, E = k.ease;
      if (s.warm) s.warm();
      g.scale(u, u); const M = g.getTransform();
      const B = E((p - .335) / .15) * (1 - E((p - .70) / .19)), end = E((p - .74) / .16);
      if (B > 0) { g.globalAlpha = B; g.drawImage(s.full(), 0, 0, w, h); g.globalAlpha = 1; }
      // mist drifting across the clearing
      for (let i = 0; i < 4; i++) { const x = ((i * .27 + t * .0022 * (1 + i * .3)) % 1.3 - .15) * w; g.globalAlpha = (.1 + B * .1) * (.8 + .2 * Math.sin(t * .2 + i)); g.drawImage(s.halo[B > .5 ? 0 : 2], x - 95, gy - 15 - i * 3, 190, 24); } g.globalAlpha = 1;
      // light rings run outward from the figure, one for every four beats
      const ring = (t * 91 / 240) % 1, lvl = (e) => { const a = E((p - e.on) / .028); if (a <= 0) return 0; const o = 1 - E((p - e.off) / .035); if (o <= 0) return 0; const f = (e.d / 300 - ring + 5) % 1, wave = Math.pow(.5 + .5 * Math.cos(f * 6.283), 4); return a * o * (.84 + .04 * Math.sin(t * .9 + e.ph) + .12 * wave * (.35 + .65 * B)); };
      const near = [0, 0];
      const plant = (e) => { const L = lvl(e), a = M.a * e.sc, sh = e.row ? (Math.sin(t * .7 + e.x * .035) * .035 + Math.sin(t * 1.3 + e.ph) * .014) : 0; if (!e.row && !L) return; g.setTransform(a * e.fl, 0, -a * sh, a, M.a * e.x + M.e, M.a * e.y + M.f); if (e.row && (p < e.on + .028 || p > e.off)) g.drawImage(e.dark, -OX, -OY, BW, BH); if (L > 0) { g.globalAlpha = L; g.drawImage(e.lit.get(), -OX, -OY, BW, BH); g.globalAlpha = 1; } };
      let i = 0; const P = s.P; for (; i < P.length && P[i].y < fy; i++) plant(P[i]); g.setTransform(M);
      // where the wanderer stands: short walks between the stops, a hand put out at each
      let j = 0; while (j < 8 && p >= s.stops[j + 1][1]) j++; const a0 = s.stops[j], a1 = s.stops[Math.min(8, j + 1)], f = j < 8 ? k.cl((p - a0[1]) / (a1[1] - a0[1]), 0, 1) : 0, go = E((f - .4) / .6), x = a0[0] + (a1[0] - a0[0]) * go, sd = Math.sin(go * 6.283) * (1 - end), rc = j < 8 ? E(1 - Math.abs(f - .16) / .22) : E((p - .352) / .012) * (1 - .25 * end), sit = E((p - .755) / .06), br = Math.sin(t * 1.2) * .18;
      const hx = cx + 14.5, hl = E((p - .35) / .02), pulse = .5 + .5 * Math.sin(t * .95);
      // the light around them
      const warm = k.cl(E((p + .03) / .06) * .5 + hl * .5, 0, 1);
      if (hl > 0) { g.globalAlpha = hl * (.3 + .3 * end + .06 * pulse); g.drawImage(s.halo[0], hx - 58, fy - 62, 112, 88); g.globalAlpha = hl * (.45 + .1 * pulse); g.drawImage(s.halo[1], hx - 40, fy - 6, 80, 13); g.globalAlpha = 1; }
      const shade = (x, y, a, b, al) => { g.globalAlpha = al; g.drawImage(s.shade, x - a, y - b, a * 2, b * 2); };
      shade(x - 1 - sit * .5, fy + .3, 9 + sit * 3, 2.4, .9); if (hl > 0) shade(x - 13, fy + .9, 19, 2.6, .6 * hl); g.globalAlpha = 1;
      const nod = Math.sin(t * .45) * .03 * sit, c1 = k.mix("#131726", "#3a2433", k.cl(B * .6 + end * .75, 0, 1)), c2 = k.mix("#131726", "#6b3c45", k.cl(B * .3 + end * .85, 0, 1)), rim = k.mix("#7f93ad", "#ffbd8e", warm);
      g.save(); g.translate(x + .75, fy - .35); figure(g, rim, rim, "", sd, rc, sit, br, nod); g.translate(-.75, .35); figure(g, c1, c2, k.mix("#2a2c40", "#e09a80", hl), sd, rc, sit, br, nod); g.restore();
      // the one flower
      const sw = Math.sin(t * .8) * .04, hs = 1; g.setTransform(M.a * hs, 0, -M.a * sw, M.a * hs, M.a * hx + M.e, M.a * fy + M.f); if (hl < 1) g.drawImage(s.hero[0], -OX, -OY, BW, BH); if (hl > 0) { g.globalAlpha = hl * (.92 + .08 * pulse); g.drawImage(s.hero[1], -OX, -OY, BW, BH); g.globalAlpha = 1; }
      for (; i < P.length; i++) plant(P[i]); g.setTransform(M);
      // spores rise and drift; a handful near the first touched plants, a slow cloud at the height
      s.S.forEach((c, n) => { const X = c[0] + Math.sin(t * .23 + c[3]) * 9, d = Math.abs(X - x), lone = Math.max(0, 1 - d / 34) * (1 - end * .55) * .75, A = Math.max(B, lone); if (A < .02) return; const v = (c[1] + t * c[5]) % 1, y = h - 16 - v * (h - 78), z = 12 * c[2]; g.globalAlpha = k.cl(A * Math.sin(v * 3.14) * (.62 + .38 * Math.sin(t * 1.1 + c[3] * 3)), 0, 1); g.drawImage(s.sp[B > .1 || n % 2 ? c[4] : 0], X - z / 2, y - z / 2, z, z); }); g.globalAlpha = 1;
      // near leaves
      [[0, 1], [w, -1]].forEach((c, n) => { const a = Math.sin(t * .5 + n * 2) * .014; g.save(); g.translate(c[0], h + 4); g.rotate(a); const X = n ? -94 : -18; g.drawImage(s.fr[n][0], X, -92, 112, 100); if (B > 0) { g.globalAlpha = B; g.drawImage(s.fr[n][1], X, -92, 112, 100); } g.restore(); });
    } };
}
