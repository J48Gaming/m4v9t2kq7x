// Original drawing; no cover art, logos, characters or lyrics.
{
  // lengths are in units of u: the scene scales the canvas first
  const F = 134, CY = 77, R = 42, CR = 33, BAY = 62, T2 = Math.PI * 2;
  let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  // the day: p, sky top, sky low, sunlight, strength, dark, lamps, crowd
  const DAY = [
    [0, "#66708c", "#f3b482", "#ffb066", .62, .42, .6, .22],
    [.14, "#93aec4", "#f8dda8", "#ffd488", .9, .08, .06, .9],
    [.32, "#a6c4d2", "#f1ead0", "#ffeebe", .85, 0, 0, .7],
    [.5, "#94b0be", "#f8d594", "#ffd68a", 1, 0, 0, 1],
    [.585, "#53606e", "#96a0a2", "#c9d2d2", .1, .72, .7, .6],
    [.67, "#39434f", "#6d7a86", "#b8c8d8", .02, .9, .95, .5],
    [.77, "#6d6f8c", "#f6a45f", "#ff9a4c", .9, .34, .3, .85],
    [.86, "#44557a", "#d8977e", "#ff9a60", .12, .78, .9, .3],
    [.94, "#263858", "#6f86a4", "#9ab4d4", 0, .97, 1, .1],
    [1, "#1b2946", "#4d6a90", "#9ab4d4", 0, 1, 1, .04]];
  const now = (k, p) => { p = k.cl(p, 0, 1); let i = 0; while (i < DAY.length - 2 && p > DAY[i + 1][0]) i++; const a = DAY[i], b = DAY[i + 1], m = k.ease((p - a[0]) / (b[0] - a[0])), n = (j) => a[j] + (b[j] - a[j]) * m; return { top: k.mix(a[1], b[1], m), low: k.mix(a[2], b[2], m), low0: k.mix(a[2], b[2], m, 0), lowA: k.mix(a[2], b[2], m, .42), sun: (al) => k.mix(a[3], b[3], m, al), str: n(4), dark: n(5), lamp: n(6), crowd: n(7) }; };
  const arch = (g, x, r, sp, bot) => { g.moveTo(x - r, bot); g.lineTo(x - r, sp); g.arc(x, sp, r, Math.PI, T2); g.lineTo(x + r, bot); g.closePath(); };
  const glass = (g, o) => { g.beginPath(); o.wins.forEach((x) => arch(g, x, 17, 60, 100)); arch(g, o.fx, R, CY, F); };
  // iron bars of a side window, round x 0
  const bars = (g, c, hi) => {
    g.strokeStyle = c; g.lineWidth = 1.1; g.beginPath(); for (const x of [-5.8, 5.8]) { g.moveTo(x, 100); g.lineTo(x, 60); } for (const y of [60, 73, 86]) { g.moveTo(-17, y); g.lineTo(17, y); } g.moveTo(8, 60); g.arc(0, 60, 8, 0, Math.PI, true);
    for (let i = 1; i < 6; i++) { const a = Math.PI * i / 6; g.moveTo(Math.cos(a) * 8, 60 - Math.sin(a) * 8); g.lineTo(Math.cos(a) * 17, 60 - Math.sin(a) * 17); } g.stroke();
    g.lineWidth = 2; g.beginPath(); arch(g, 0, 16.6, 60, 99.6); g.stroke(); if (hi) { g.strokeStyle = hi; g.lineWidth = .5; g.beginPath(); g.moveTo(-15.4, 99); g.lineTo(-15.4, 60); g.arc(0, 60, 15.4, Math.PI, T2); g.stroke(); } };
  // iron and glass of the great arch, round x 0
  const gate = (g, c, hi) => {
    g.strokeStyle = c; g.lineWidth = 1.2; g.beginPath(); for (let i = 0; i <= 24; i++) { const a = Math.PI * 2 * i / 24, C = Math.cos(a), s = Math.sin(a); if (s > .62) continue; const r2 = s > 0 ? Math.min(R, R / Math.max(.01, Math.abs(C))) : R; g.moveTo(C * CR, CY + s * CR); g.lineTo(C * r2, CY + s * CR * (r2 / CR)); } g.stroke();
    g.fillStyle = c; g.fillRect(-R, 111, R * 2, 2.6); for (const x of [-42, -28.6, -14.8, -.8, 13.2, 27, 40]) g.fillRect(x, 112, 2, F - 112); g.fillRect(-R, 126, R * 2, .9); g.fillRect(-R, F - 1.5, R * 2, 1.5);
    g.lineWidth = 2.2; g.beginPath(); arch(g, 0, R - .6, CY, F); g.stroke(); if (hi) { g.strokeStyle = hi; g.lineWidth = .6; g.beginPath(); g.arc(0, CY, R - 2, Math.PI, T2); g.stroke(); g.fillStyle = hi; g.fillRect(-R, 111, R * 2, .6); for (const x of [-16.6, -2, 11.6, 25]) g.fillRect(x + .4, 121, .8, 5); } };
  // walls, vault and floor; c = palette
  const hall = (g, k, o, c) => {
    const { w, h, fx, wins } = o, q = g.createLinearGradient(0, 0, 0, F); q.addColorStop(0, c.wall0); q.addColorStop(.5, c.wall1); q.addColorStop(1, c.wall2); g.fillStyle = q; g.fillRect(0, 0, w, F);
    const r = k.rng(5);
    // stone courses
    for (let y = 38, n = 0; y < 112; y += 7, n++) { g.fillStyle = c.line; g.fillRect(0, y, w, .5); for (let x = (n % 2) * 8 - 4; x < w; x += 16) { g.fillRect(x, y, .5, 7); if (r() < .2) { g.save(); g.globalAlpha = .35; g.fillRect(x, y, 16, 7); g.restore(); } } }
    // vault above the cornice: ribs and coffers
    g.fillStyle = c.vault; g.fillRect(0, 0, w, 25); g.fillStyle = c.coffer; for (let x = fx % 15.5 - 15.5; x < w; x += 15.5) { g.fillRect(x + 2, 1, 11.5, 8); g.fillRect(x + 2, 12, 11.5, 9); } g.fillStyle = c.gild; for (let x = fx % 15.5 - 15.5; x < w; x += 15.5) g.fillRect(x + 7, 16, 1.4, 1.4);
    // cornice with small blocks
    g.fillStyle = c.trim; g.fillRect(0, 24, w, 4); g.fillStyle = c.hi; g.fillRect(0, 24, w, .8); g.fillStyle = c.shade; g.fillRect(0, 28, w, 5); g.fillStyle = c.trim; for (let x = 0; x < w; x += 5) g.fillRect(x, 28.4, 2.4, 2.4); g.fillRect(0, 32.4, w, 1.4); g.fillStyle = c.hi; g.fillRect(0, 32.4, w, .5);
    // base of the wall
    g.fillStyle = c.dado; g.fillRect(0, 110, w, F - 110); g.fillStyle = c.trim; g.fillRect(0, 109, w, 2); g.fillStyle = c.hi; g.fillRect(0, 109, w, .6); g.fillStyle = c.deep; g.fillRect(0, F - 3.4, w, 3.4);
    // pilasters
    o.pil.forEach((x) => { const e = g.createLinearGradient(x - 6, 0, x + 6, 0); e.addColorStop(0, c.hi); e.addColorStop(.25, c.trim); e.addColorStop(1, c.shade); g.fillStyle = e; g.fillRect(x - 5, 42, 10, F - 42); g.fillStyle = c.shade; for (const i of [-2.6, 0, 2.6]) g.fillRect(x + i - .3, 46, .6, 74); g.fillStyle = e; g.fillRect(x - 7, 34, 14, 2.4); g.beginPath(); g.moveTo(x - 7, 36.4); g.lineTo(x + 7, 36.4); g.lineTo(x + 5, 43); g.lineTo(x - 5, 43); g.fill(); g.fillStyle = c.gild; g.fillRect(x - 5.4, 42.4, 10.8, .9); g.fillStyle = e; g.fillRect(x - 6.5, 122, 13, 3); g.fillRect(x - 7.4, 125, 14.8, F - 125); });
    // window surrounds
    wins.forEach((x, i) => { g.fillStyle = c.shade; g.beginPath(); arch(g, x + 1, 21.5, 60, 101); g.fill(); g.fillStyle = c.trim; g.beginPath(); arch(g, x, 20.5, 60, 101); g.fill(); g.strokeStyle = c.shade; g.lineWidth = .5; for (let a = 1; a < 9; a++) { const A = Math.PI * a / 9; g.beginPath(); g.moveTo(x + Math.cos(A) * 17, 60 - Math.sin(A) * 17); g.lineTo(x + Math.cos(A) * 20.5, 60 - Math.sin(A) * 20.5); g.stroke(); }
      g.fillStyle = c.trim; g.beginPath(); g.moveTo(x - 2.6, 37.6); g.lineTo(x + 2.6, 37.6); g.lineTo(x + 1.6, 44); g.lineTo(x - 1.6, 44); g.fill(); g.fillRect(x - 23, 100, 46, 2.6); g.fillStyle = c.hi; g.fillRect(x - 23, 100, 46, .6); g.fillStyle = c.shade; g.fillRect(x - 22, 102.6, 44, 1.4);
      const kind = o.kind[i];
      if (kind === 0) { // bench
        g.fillStyle = c.deep; g.fillRect(x - 18, F - 1, 37, 2); g.fillStyle = c.wood; g.fillRect(x - 17, 118, 34, 7.4); g.fillStyle = c.woodHi; g.fillRect(x - 17, 118, 34, .7); g.fillStyle = c.deep; g.fillRect(x - 17, 121.4, 34, .6); g.fillStyle = c.wood; g.fillRect(x - 18, 126, 36, 2.4); g.fillStyle = c.woodHi; g.fillRect(x - 18, 126, 36, .6); g.fillStyle = c.wood; for (const d of [-17.6, -.8, 16]) g.fillRect(x + d, 117, 1.7, F - 117);
      } else if (kind === 1) { // ticket windows
        g.fillStyle = c.wood; g.fillRect(x - 19, 106, 38, F - 106); g.fillStyle = c.woodHi; g.fillRect(x - 20, 105, 40, 1.4); g.fillStyle = c.deep; g.fillRect(x - 20, 106.4, 40, .8); for (const d of [-9.5, 9.5]) { g.fillStyle = c.office; g.beginPath(); arch(g, x + d, 5.4, 113, 121); g.fill(); g.strokeStyle = c.gild; g.lineWidth = .6; g.stroke(); g.beginPath(); for (const b of [-2.7, 0, 2.7]) { g.moveTo(x + d + b, 121); g.lineTo(x + d + b, 109); } g.stroke(); } g.fillStyle = c.woodHi; g.fillRect(x - 19, 121.4, 38, 1.4); g.fillStyle = c.deep; for (const d of [-15.5, 3.5]) { g.fillRect(x + d, 124.6, 12, .5); g.fillRect(x + d, 131, 12, .5); }
      } else { // double door
        g.fillStyle = c.trim; g.fillRect(x - 13, 104, 26, F - 104); g.fillStyle = c.wood; g.fillRect(x - 11, 106.4, 22, F - 106.4); g.fillStyle = c.office; for (const d of [-8.6, 2.2]) { g.fillRect(x + d, 109, 6.4, 11); } g.fillStyle = c.deep; g.fillRect(x - .3, 106.4, .6, F - 106.4); for (const d of [-8.6, 2.2]) g.fillRect(x + d, 123, 6.4, 7.5); g.fillStyle = c.gild; g.fillRect(x - 1.8, 120, .8, 3.4); g.fillRect(x + 1, 120, .8, 3.4); } });
    // surround of the great arch
    g.fillStyle = c.shade; g.beginPath(); arch(g, fx + 1.4, R + 6.6, CY, F); g.fill(); g.fillStyle = c.trim; g.beginPath(); arch(g, fx, R + 5.4, CY, F); g.fill(); g.strokeStyle = c.shade; g.lineWidth = .6; for (let a = 0; a <= 16; a++) { const A = Math.PI * a / 16; g.beginPath(); g.moveTo(fx + Math.cos(A) * R, CY - Math.sin(A) * R); g.lineTo(fx + Math.cos(A) * (R + 5.4), CY - Math.sin(A) * (R + 5.4)); g.stroke(); } for (let y = 86; y < F; y += 9) for (const s of [-1, 1]) g.strokeRect(s < 0 ? fx - R - 5.4 : fx + R, y, 5.4, 9);
    g.strokeStyle = c.gild; g.lineWidth = .9; g.beginPath(); g.arc(fx, CY, R + 3.8, Math.PI, T2); g.stroke();
    // floor
    const f = g.createLinearGradient(0, F, 0, h); f.addColorStop(0, c.fl0); f.addColorStop(1, c.fl1); g.fillStyle = f; g.fillRect(0, F, w, h - F);
    const ys = [F, 137, 141, 146.4, 153.4, 162, 172.4, 186], X = (n, y) => fx + n * 15 * (1 + (y - F) / 46); const N = Math.ceil(w / 15) + 3;
    for (let j = 0; j < 7; j++) for (let n = -N; n < N; n++) { if (X(n + 1, ys[j]) < 0 && X(n + 1, ys[j + 1]) < 0 || X(n, ys[j]) > w && X(n, ys[j + 1]) > w) continue; const odd = (n + j) & 1, z = r(); if (!odd && z > .3) continue; g.fillStyle = odd ? c.tile : c.tile2; g.globalAlpha = odd ? .6 + z * .3 : .35; g.beginPath(); g.moveTo(X(n, ys[j]), ys[j]); g.lineTo(X(n + 1, ys[j]), ys[j]); g.lineTo(X(n + 1, ys[j + 1]), ys[j + 1]); g.lineTo(X(n, ys[j + 1]), ys[j + 1]); g.fill(); }
    g.globalAlpha = 1; const d = g.createLinearGradient(0, F, 0, F + 7); d.addColorStop(0, c.contact); d.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = d; g.fillRect(0, F, w, 7);
    // reflections of the pilasters in the polish
    const e = g.createLinearGradient(0, F, 0, F + 30); e.addColorStop(0, c.refl); e.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = e; o.pil.forEach((x) => g.fillRect(x - 6, F, 12, 30));
    if (o.kx) { g.save(); g.translate(o.kx, 144); kiosk(g, c, c === P2); g.restore(); }
    if (c === P2) { const v = g.createLinearGradient(0, 0, 0, F); v.addColorStop(0, "rgba(6,8,20,.6)"); v.addColorStop(.42, "rgba(6,8,20,.12)"); v.addColorStop(1, "rgba(6,8,20,0)"); g.fillStyle = v; g.fillRect(0, 0, w, F); o.pil.forEach((x) => { g.save(); g.translate(x, 74); g.scale(1, 1.7); k.glow(g, 0, 0, 34, "#ff9f4a", .42); g.restore(); }); }
    // open the glass, then set the iron in
    g.save(); g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000"; glass(g, o); g.fill(); g.restore();
    wins.forEach((x) => { g.save(); g.translate(x, 0); bars(g, c.iron, c.ironHi); g.restore(); }); g.save(); g.translate(fx, 0); gate(g, c.iron, c.ironHi); g.restore(); };
  const P1 = { wall0: "#8d7552", wall1: "#c6a673", wall2: "#ac8a5c", line: "rgba(92,66,36,.2)", vault: "#6f6152", coffer: "#584d45", gild: "#e8bd68", trim: "#d8bb88", hi: "#f3deb0", shade: "#8f7148", dado: "#8c6d49", deep: "#4a372a", wood: "#6d4730", woodHi: "#b27c4c", office: "#3d3a3c", fl0: "#b69466", fl1: "#7d6146", tile: "#8a6a4a", tile2: "#d0b080", contact: "rgba(50,32,20,.5)", refl: "rgba(238,214,168,.3)", iron: "#3c342f", ironHi: "rgba(255,224,170,.4)" };
  const P2 = { wall0: "#1d2536", wall1: "#38435a", wall2: "#333a4c", line: "rgba(14,18,32,.3)", vault: "#171d2c", coffer: "#111623", gild: "#a5854f", trim: "#4b566d", hi: "#6d7a92", shade: "#242c3e", dado: "#282e40", deep: "#121623", wood: "#33292d", woodHi: "#6a5044", office: "#f0b767", fl0: "#363f55", fl1: "#1b2131", tile: "#232a3d", tile2: "#4a5672", contact: "rgba(6,8,18,.55)", refl: "rgba(120,138,170,.22)", iron: "#141926", ironHi: "rgba(150,170,205,.3)" };
  // a traveller, feet at 0,0, 30 tall. a = leg swing -1..1
  const person = (g, c, a, o) => {
    o = o || {}; g.fillStyle = c[1]; const L = 9.5; for (const s of [-1, 1]) { const f = a * s * 4.6; g.beginPath(); g.moveTo(-1.8 + s * .5, -13); g.lineTo(1.8 + s * .5, -13); g.lineTo(f + 1.2 + s * .8, 0); g.lineTo(f - 1.2 + s * .8, 0); g.fill(); g.fillRect(f + s * .8 - 1.2, -1.2, 3, 1.2); }
    g.fillStyle = c[0]; const hem = o.coat ? -6.6 : -12; g.beginPath(); g.moveTo(-1.5, -25); g.quadraticCurveTo(-4.2, -24.4, -4.1, -21); g.lineTo(o.coat ? -4.7 : -3.4, hem); g.lineTo(o.coat ? 4.7 : 3.4, hem); g.lineTo(4.1, -21); g.quadraticCurveTo(4.2, -24.4, 1.5, -25); g.fill();
    g.fillStyle = c[2]; g.fillRect(-.9, -26.2, 1.8, 2); g.beginPath(); g.ellipse(0, -27.7, 2, 2.4, 0, 0, 7); g.fill(); g.fillStyle = c[1]; if (o.hat) { g.fillRect(-3.6, -29, 7.2, .9); g.beginPath(); g.moveTo(-2.1, -28.8); g.lineTo(-1.8, -31.4); g.quadraticCurveTo(0, -32, 1.8, -31.4); g.lineTo(2.1, -28.8); g.fill(); } else if (o.hair) { g.beginPath(); g.arc(-.2, -28.2, 2.5, 2.6, 6.5); g.fill(); g.beginPath(); g.arc(-2.4, -27.8, 1.3, 0, 7); g.fill(); } else { g.beginPath(); g.arc(0, -28.4, 2.15, 3, 6.4); g.fill(); }
    if (o.bag) { g.fillStyle = o.bag; g.fillRect(3.4 + a, -9.8, 6.6, 5.2); g.fillStyle = c[1]; g.fillRect(5.6 + a, -11, 2.2, 1.2); } };
  // someone walking to the right, ph = place in the stride, feet at 0
  const walker = (g, c, ph, o) => {
    const leg = [0, Math.PI].map((f) => { const a = Math.sin(ph + f) * .5, b = Math.max(0, Math.cos(ph + f)) * .85, kx = Math.sin(a) * 6.6, ky = Math.cos(a) * 6.6; return [kx, ky, kx + Math.sin(a - b) * 6.6, ky + Math.cos(a - b) * 6.6, b]; }), low = Math.max(leg[0][3], leg[1][3]) + .9;
    const limb = (l, x, y, w) => { g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l[0], y + l[1]); g.lineTo(x + l[2], y + l[3]); g.stroke(); };
    g.save(); g.translate(0, -low); g.lineCap = "round"; g.lineJoin = "round";
    const arm = (d) => { const a = Math.sin(ph + (d > 0 ? Math.PI : 0)) * .55, l = [Math.sin(a) * 4.6, Math.cos(a) * 4.6, Math.sin(a) * 4.6 + Math.sin(a + .35) * 4.4, Math.cos(a) * 4.6 + Math.cos(a + .35) * 4.4]; limb(l, .5, -10.4, 1.9); g.fillStyle = c[2]; g.beginPath(); g.arc(.5 + l[2], -10.4 + l[3], .9, 0, 7); g.fill(); if (d > 0 && o.bag) { g.fillStyle = c[1]; g.fillRect(-.4 + l[2], -9.6 + l[3], 2, 1.4); g.fillStyle = o.bag; g.fillRect(-3 + l[2], -8.6 + l[3], 7, 5); g.fillStyle = "rgba(255,220,170,.35)"; g.fillRect(-3 + l[2], -8.6 + l[3], 7, .6); } };
    g.strokeStyle = c[1]; arm(-1); leg.forEach((l, i) => { g.strokeStyle = i ? c[1] : c[3]; limb(l, 0, 0, 2.3); g.save(); g.translate(l[2], l[3]); g.rotate(l[4] * .7); g.fillStyle = c[1]; g.fillRect(-1.1, -.5, 3.6, 1.4); g.restore(); });
    const hem = o.coat ? 5.6 : .8, sw = Math.sin(ph) * .5; g.fillStyle = c[0]; g.beginPath(); g.moveTo(-.6, -12.6); g.quadraticCurveTo(-2.9, -12, -3, -8.6); g.lineTo(-2.7, -3); g.lineTo(o.coat ? -4.4 - sw : -2.8, hem); g.lineTo(o.coat ? 3.5 + sw : 2.6, hem); g.lineTo(2.7, -4); g.lineTo(3.3, -9); g.quadraticCurveTo(3.2, -12, 1.7, -12.6); g.fill();
    g.fillStyle = "rgba(255,226,176,.2)"; g.fillRect(1.6, -11, 1, 9 + hem * .6); g.strokeStyle = c[3]; arm(1);
    g.fillStyle = c[2]; g.fillRect(-.1, -14, 1.7, 2.2); g.beginPath(); g.ellipse(1.1, -15.4, 1.9, 2.3, 0, 0, 7); g.fill(); g.fillStyle = c[1];
    if (o.hat) { g.fillRect(-2.1, -17, 6.6, .9); g.beginPath(); g.moveTo(-1, -16.8); g.lineTo(-.7, -19.2); g.quadraticCurveTo(1, -19.9, 2.7, -19.2); g.lineTo(3, -16.8); g.fill(); } else { g.beginPath(); g.arc(.7, -16, 2.2, 2.2, 6.2); g.fill(); if (o.hair) { g.beginPath(); g.ellipse(-1.2, -14.4, 1.3, 2.3, .2, 0, 7); g.fill(); } }
    if (o.scarf) { g.fillStyle = o.scarf; g.fillRect(-1, -13.2, 3.4, 1.3); g.beginPath(); g.moveTo(-.8, -13); g.lineTo(-5.4, -11.6 + sw); g.lineTo(-5, -10.2 + sw); g.lineTo(-.6, -11.8); g.fill(); }
    g.restore(); };
  // a round news stand of wood and glass, for the wide hall; x 0, foot at 0
  const kiosk = (g, c, night) => {
    const bx = (x, y, w, h, a, b, d) => { const e = g.createLinearGradient(x, 0, x + w, 0); e.addColorStop(0, a); e.addColorStop(.3, b); e.addColorStop(1, d); g.fillStyle = e; g.fillRect(x, y, w, h); };
    g.fillStyle = c.contact; g.beginPath(); g.ellipse(2, 0, 25, 3.4, 0, 0, 7); g.fill();
    bx(-17, -16, 34, 16, c.wood, c.woodHi, c.wood); g.fillStyle = c.deep; for (const x of [-14.5, -4.8, 5]) g.fillRect(x, -12.5, 9.4, 9.4); bx(-16.4, -12, 32.8, 8.4, c.wood, c.wood, c.deep); g.fillStyle = c.deep; g.fillRect(-18, -2, 36, 2); for (const x of [-5.4, 4.6]) g.fillRect(x, -13, .8, 11);
    g.fillStyle = night ? "#f3bd6c" : "#4a4140"; g.fillRect(-15, -33, 30, 16); const P = night ? ["#a8573e", "#d9935a", "#7c6a5a", "#fbe2ac"] : ["#b4573f", "#d8c9a2", "#5f7888", "#c79a52"]; for (let j = 0; j < 2; j++) for (let i = 0; i < 7; i++) { g.fillStyle = P[(i * 3 + j) % 4]; g.fillRect(-13.6 + i * 4, -31 + j * 6.4, 3, 4.4); } g.fillStyle = c.wood; g.fillRect(-15, -26.2, 30, .7);
    for (const x of [-15.6, -.5, 14]) { g.fillStyle = c.wood; g.fillRect(x, -34, 1.6, 18); } bx(-19, -18, 38, 2.2, c.woodHi, c.gild, c.wood);
    for (let i = 0; i < 9; i++) { g.fillStyle = i & 1 ? c.hi : night ? "#6b3436" : "#a5483a"; const a = -15 + i * 30 / 9, b = a + 30 / 9; g.beginPath(); g.moveTo(a, -39); g.lineTo(b, -39); g.lineTo(b * 1.42, -31.6); g.quadraticCurveTo((a + b) * .71, -29.6, a * 1.42, -31.6); g.fill(); }
    bx(-16, -41, 32, 2.4, c.wood, c.woodHi, c.wood); g.fillStyle = c.wood; g.beginPath(); g.moveTo(-14, -41); g.quadraticCurveTo(-8, -48, 0, -49); g.quadraticCurveTo(8, -48, 14, -41); g.fill(); g.fillStyle = c.gild; g.beginPath(); g.arc(0, -50, 1.4, 0, 7); g.fill(); };
  // trunks on a luggage trolley, dark, wheels at 0
  const trolley = (g) => {
    g.fillStyle = "rgba(10,8,12,.45)"; g.beginPath(); g.ellipse(2, 0, 40, 3, 0, 0, 7); g.fill();
    const box = (x, y, w, h, c, e) => { g.fillStyle = c; g.fillRect(x, y - h, w, h); g.fillStyle = e; g.fillRect(x, y - h, w, .8); g.fillRect(x, y - h, .8, h); g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(x + w * .24, y - h, 1.8, h); g.fillRect(x + w * .7, y - h, 1.8, h); g.fillStyle = "#c08c4c"; g.fillRect(x + w * .47, y - h * .6, 2.4, 1.8); };
    box(-29, -9, 34, 17, "#3b2a2a", "#8c6248"); box(6, -9, 23, 13, "#2f3440", "#69738a"); box(-24, -26, 26, 9, "#51362b", "#a87650"); box(9, -22, 15, 8, "#5a2f2b", "#a85f48");
    g.fillStyle = "#1e1a20"; g.fillRect(-34, -9, 68, 2.6); g.fillStyle = "#7d614c"; g.fillRect(-34, -9, 68, .6); g.strokeStyle = "#1e1a20"; g.lineWidth = 1.8; g.beginPath(); g.moveTo(33, -8); g.lineTo(37, -30); g.lineTo(42, -31); g.stroke();
    for (const x of [-22, 21]) { g.beginPath(); g.arc(x, -4.2, 4.2, 0, 7); g.fillStyle = "#1e1a20"; g.fill(); g.beginPath(); g.arc(x, -4.2, 2.6, 0, 7); g.strokeStyle = "#6d5748"; g.lineWidth = .7; g.stroke(); } };
  const column = (g, h, d) => { const e = g.createLinearGradient(-13, 0, 13, 0); e.addColorStop(d > 0 ? 0 : 1, "#1b171b"); e.addColorStop(.6, "#2b2425"); e.addColorStop(d > 0 ? 1 : 0, "#6b523c"); g.fillStyle = e; g.fillRect(-11, 0, 22, h); g.fillStyle = "rgba(10,8,12,.4)"; for (let i = -8; i < 11; i += 4) g.fillRect(i, 26, 1.2, 128); g.fillStyle = e; g.fillRect(-13, 156, 26, 4); g.fillRect(-15, 160, 30, h - 160); g.fillRect(-13, 20, 26, 4); g.fillStyle = "#8a6540"; g.fillRect(-13, 156, 26, .6); g.fillRect(-11, 24, 22, .8); };
  const setup = (W, H, u, k) => {
    const key = [W, H, u].join(); if (S && S.key === key) return S;
    const w = W / u, h = H / u, wide = w > 520, fx = Math.round(w * (wide ? .33 : .37)), wins = [], pil = [], kind = [], q = 2 * u;
    for (const s of [-1, 1]) for (let i = 0; i < 16; i++) { const x = fx + s * (81 + i * BAY); if (x > -40 && x < w + 40) { wins.push(x); kind.push(s > 0 ? [1, 0, 2][i % 3] : [0, 1, 2][i % 3]); pil.push(fx + s * (81 + BAY / 2 + i * BAY)); } } pil.push(fx - 54.5, fx + 54.5);
    const o = { key, w, h, wide, fx, wins, pil, kind, kx: wide ? fx + 81 + BAY / 2 + BAY * Math.max(1, Math.round((w * .6 - fx - 112) / BAY)) : 0 };
    o.day = make(w, h, q, (g) => hall(g, k, o, P1)); o.night = make(w, h, q, (g) => hall(g, k, o, P2));
    o.bars = make(44, 70, q, (g) => { g.translate(22, -36); bars(g, P1.iron, P1.ironHi); }); o.gate = make(90, 106, q, (g) => { g.translate(45, -31); gate(g, P1.iron, P1.ironHi); });
    // sunlight through glass, used flat on the floor
    const lit = (g, shape, iron) => { g.fillStyle = "#fff"; g.beginPath(); shape(g); g.fill(); g.globalCompositeOperation = "destination-out"; iron(g); };
    o.pWin = make(44, 70, 2, (g) => { g.translate(22, -36); lit(g, (z) => arch(z, 0, 17, 60, 100), (z) => bars(z, "#000")); });
    o.pGate = make(90, 106, 2, (g) => { g.translate(45, -31); lit(g, (z) => arch(z, 0, R, CY, F), (z) => { gate(z, "#000"); z.lineWidth = 2; z.beginPath(); z.arc(0, CY, CR, 0, 7); z.stroke(); for (let i = 0; i < 12; i++) { z.save(); z.translate(0, CY); z.rotate(i * T2 / 12); z.fillRect(-.9, -CR + 3, 1.8, 6); z.restore(); } }); });
    const tint = (c) => make(c.width / 2, c.height / 2, 2, (g) => { g.drawImage(c, 0, 0, c.width / 2, c.height / 2); g.globalCompositeOperation = "source-in"; g.fillStyle = "#ffd28a"; g.fillRect(0, 0, 200, 200); }); o.pWin = tint(o.pWin); o.pGate = tint(o.pGate);
    // clock face: milk glass, and the same lit from inside
    o.face = [["#fbf3dc", "#e2d2ac", .9], ["#fbe6b4", "#eab864", 1]].map((c) => make(80, 80, q, (g) => { g.translate(40, 40); const e = g.createRadialGradient(0, 0, 3, 0, 0, CR); e.addColorStop(0, c[0]); e.addColorStop(.75, c[0]); e.addColorStop(1, c[1]); g.globalAlpha = c[2]; g.fillStyle = e; g.beginPath(); g.arc(0, 0, CR, 0, 7); g.fill(); g.globalAlpha = 1;
      g.strokeStyle = "#2f2a2a"; g.lineWidth = 3.4; g.beginPath(); g.arc(0, 0, CR, 0, 7); g.stroke(); g.strokeStyle = "#d9a951"; g.lineWidth = 1; g.beginPath(); g.arc(0, 0, CR + .4, 0, 7); g.stroke(); g.strokeStyle = "rgba(70,54,44,.55)"; g.lineWidth = .5; g.beginPath(); g.arc(0, 0, CR - 3, 0, 7); g.moveTo(17, 0); g.arc(0, 0, 17, 0, 7); g.stroke();
      for (let i = 0; i < 60; i++) { g.save(); g.rotate(i * T2 / 60); g.fillStyle = "#35302f"; if (i % 5) g.fillRect(-.25, -CR + 3, .5, 1.8); else g.fillRect(-(i % 15 ? .8 : 1.3), -CR + 3, i % 15 ? 1.6 : 2.6, 7.4); g.restore(); } }));
    // clouds to drift behind the glass
    const r = k.rng(77); o.cl = make(400, 90, 1.5, (g) => { for (let i = 0; i < 17; i++) { const x = r() * 400, y = 12 + r() * 62, s = 14 + r() * 24; for (let j = 0; j < 6; j++) { const cx = x + (r() - .5) * s * 2, cy = y + (r() - .5) * 5, cr = s * (.4 + r() * .4); for (const d of [-400, 0, 400]) { if (cx + d + cr * 2.1 < 0 || cx + d - cr * 2.1 > 400) continue; g.save(); g.translate(cx + d, cy); g.scale(2.1, .55); k.glow(g, 0, 0, cr, "#fff4e2", .5, false); g.restore(); } } } });
    o.cl2 = make(400, 90, 1, (g) => { g.drawImage(o.cl, 0, 0, 400, 90); g.globalCompositeOperation = "source-in"; g.fillStyle = "#1c2430"; g.fillRect(0, 0, 400, 90); });
    // soft shafts: bright in the middle of each pane, nothing at the rim
    const shaft = (W2, H2, L) => make(W2, H2, 1, (g) => { for (let x = 0; x < W2; x += .5) { let a = 0; for (const [m, b, v] of L) { const z = (x - W2 / 2 - m) / b; a += v * Math.exp(-z * z * 1.6); } g.fillStyle = k.col("#ffdc9c", Math.min(1, a)); g.fillRect(x, 0, .5, H2); } g.globalCompositeOperation = "destination-in"; const e = g.createLinearGradient(0, 0, 0, H2); e.addColorStop(0, "rgba(0,0,0,0)"); e.addColorStop(.2, "rgba(0,0,0,.9)"); e.addColorStop(.55, "rgba(0,0,0,.5)"); e.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = e; g.fillRect(0, 0, W2, H2); });
    o.shW = shaft(64, 90, [[-10, 8, .7], [1, 8, 1], [11, 8, .75]]); o.shG = shaft(128, 96, [[-27, 17, .8], [0, 15, 1], [26, 18, .85]]);
    // a lamp mirrored in the polished floor, and lightning laid through a window
    o.streak = make(24, 44, 1.5, (g) => { g.save(); g.translate(12, 12); g.scale(.62, 1.9); k.glow(g, 0, 0, 17, "#ffb860", .8, false); g.restore(); g.globalCompositeOperation = "destination-out"; g.fillStyle = "rgba(0,0,0,.35)"; for (let y = 3; y < 44; y += 4.6) g.fillRect(0, y, 24, 1.2); });
    o.cold = make(44, 70, 2, (g) => { g.drawImage(o.pWin, 0, 0, 44, 70); g.globalCompositeOperation = "source-in"; g.fillStyle = "#bcd0ee"; g.fillRect(0, 0, 44, 70); });
    o.town = make(w, 26, q, (g) => { g.fillStyle = "#4b5a70"; const r = k.rng(12); for (let x = -5; x < w;) { const b = 6 + r() * 9, t = 5 + r() * 9; g.fillRect(x, 26 - t, b + .4, t); if (r() < .4) { g.beginPath(); g.moveTo(x, 26 - t); g.lineTo(x + b / 2, 21 - t); g.lineTo(x + b, 26 - t); g.fill(); } if (r() < .4) g.fillRect(x + b * .6, 22 - t, 1.4, 5); x += b; } });
    // hanging lamps between the bays
    const LX = pil.filter((x, i) => x > 8 && x < w - 8); o.LX = LX;
    o.lamp = make(16, 74, q, (g) => { g.translate(8, 0); g.fillStyle = "#2f2928"; g.fillRect(-.4, 0, .8, 52); g.fillStyle = "#b98d48"; g.fillRect(-2.2, 50, 4.4, 1.6); g.fillRect(-.8, 48, 1.6, 2); const e = g.createRadialGradient(-1.4, 55, .5, 0, 57, 6); e.addColorStop(0, "#fff6de"); e.addColorStop(1, "#c9b48a"); g.fillStyle = e; g.beginPath(); g.arc(0, 57, 5.4, 0, 7); g.fill(); g.fillStyle = "#b98d48"; g.fillRect(-1, 62, 2, 1.6); });
    o.halo = make(120, 120, 1, (g) => { k.glow(g, 60, 60, 60, "#ffb95e", .62); k.glow(g, 60, 60, 13, "#fff0c4", 1); }); o.pool = make(120, 40, 1, (g) => { g.scale(1, 1 / 3); k.glow(g, 60, 60, 60, "#ffb35c", .5); });
    // hurrying people, smeared by their own speed
    const C = [["#3a4058", "#211f29", "#8a624c", "#2b2e40"], ["#6d4a36", "#2a2023", "#94684f", "#4d3428"], ["#567089", "#262b38", "#a0775c", "#3f5468"], ["#a17e52", "#3a2c28", "#7d5846", "#7b5f3f"], ["#4a3a46", "#1c1920", "#a0775c", "#352a34"], ["#84473b", "#2c2024", "#94684f", "#61342d"], ["#7c8478", "#2c2f30", "#7d5846", "#5c645a"], ["#c0a67c", "#40332e", "#a0775c", "#94805f"]], CW = 46, CH = 37;
    const pq = Math.max(1, Math.round(q * .8 * 2) / 2), crisp = make(CW * 10, CH * 7, pq, (z) => { for (let i = 0; i < 7; i++) { const op = { coat: i % 3 !== 1, hat: i % 4 === 0, hair: i % 4 === 2, bag: i % 2 ? ["#5d3f2c", "#2f3a48", "#7d5334"][i % 3] : 0, scarf: i === 2 ? "#c9a25a" : i === 6 ? "#8c4a3a" : 0 }; for (let f = 0; f < 10; f++) { z.save(); z.translate(f * CW + 31, i * CH + 35.5); walker(z, C[i], f / 10 * T2, op); z.restore(); } } });
    o.ppl = make(CW * 10, CH * 7, pq, (g) => { for (let i = 0; i < 7; i++) for (let j = 5; j >= 0; j--) { const d = j * (2 + i % 3 * .5); g.globalAlpha = j ? .24 * Math.pow(1 - j / 6, 1.2) : .92; g.drawImage(crisp, 0, i * CH * pq, crisp.width, CH * pq, -d, i * CH, CW * 10, CH); } });
    o.ppl2 = make(CW * 10, CH * 7, pq, (g) => { g.drawImage(o.ppl, 0, 0, CW * 10, CH * 7); g.globalCompositeOperation = "source-in"; g.fillStyle = "#1a2136"; g.fillRect(0, 0, CW * 10, CH * 7); });
    const R2 = k.rng(41), n = Math.round(w / 14); o.crowd = []; for (let i = 0; i < n; i++) { const z = Math.pow(R2(), 1.25); o.crowd.push({ y: 137.5 + z * 38, x: (i * .7549 + R2() * .05) % 1, v: (30 + R2() * 46) * (.55 + z * .8) * (R2() < .5 ? -1 : 1), s: Math.floor(R2() * 7), rank: ((i * .618) % 1), b: R2() * 6 }); } o.crowd.sort((a, b) => a.y - b.y);
    o.mot = []; for (let i = 0; i < n * 2; i++) o.mot.push([R2(), R2(), R2(), R2()]);
    // the one who waits
    o.wait = make(40, 38, q, (g) => { g.translate(20, 35); g.fillStyle = "#6b4028"; g.fillRect(7, -8.6, 10, 8.2); g.fillStyle = "#b27a48"; g.fillRect(7, -8.6, 10, .8); g.fillStyle = "#3a2420"; g.fillRect(9, -8.6, 1.2, 8.2); g.fillRect(14, -8.6, 1.2, 8.2); g.fillRect(10.8, -10, 2.6, .9); person(g, ["#1f2430", "#14161f", "#54392f"], .18, { coat: 1 }); g.fillStyle = "#c4452f"; g.beginPath(); g.ellipse(0, -24.8, 2.7, 1.3, 0, 0, 7); g.fill(); g.fillStyle = "rgba(255,226,170,.5)"; g.fillRect(-4.3, -21, .7, 13); });
    o.sil = make(40, 38, 2, (g) => { g.drawImage(o.wait, 0, 0, 40, 38); g.globalCompositeOperation = "source-in"; g.fillStyle = "#2a1a1c"; g.fillRect(0, 0, 40, 38); });
    o.near = make(w, h, q, (g) => { g.save(); g.translate(1, 0); column(g, h, 1); g.restore(); g.save(); g.translate(w - 1, 0); column(g, h, -1); g.restore(); g.save(); g.translate(wide ? w * .8 : w - 66, 173); trolley(g); g.restore(); }); o.near2 = make(w, h, q, (g) => { g.drawImage(o.near, 0, 0, w, h); g.globalCompositeOperation = "source-atop"; g.fillStyle = "rgba(20,28,52,.6)"; g.fillRect(0, 0, w, h); });
    return S = o; };
  SC["one-more-hour"] = {
    cd: "tame-impala-the-slow-rush", song: /^one more hour/i,
    back(g, W, H, u, k) { const o = setup(W, H, u, k); g.save(); g.scale(u, u); k.sky(g, o.w, o.h, [[0, "#93aec4"], [.7, "#f8dda8"], [1, "#7d6146"]]); g.drawImage(o.day, 0, 0, o.w, o.h); g.restore(); },
    move(g, W, H, u, k, t, p) {
      p = k.cl(p, 0, 1); const o = setup(W, H, u, k), d = now(k, p), { w, h, fx, wins } = o, day = k.cl(p / .82, 0, 1), sh = Math.cos(day * Math.PI) * 1.25, dp = .52 - .16 * Math.sin(day * Math.PI), storm = k.ease((p - .53) / .08) * (1 - k.ease((p - .7) / .06));
      const hr = 6 + p * 15, hA = hr / 12 * T2, mA = (hr % 1) * T2, vis = (x) => x > -60 && x < w + 60, la = ((t / 9) % 1 + 1) % 1, fl = la < .16 ? Math.pow(Math.sin(la / .16 * Math.PI), 2) : 0;
      g.save(); g.scale(u, u);
      // the sky behind the glass
      g.save(); glass(g, o); g.clip(); let q = g.createLinearGradient(0, 36, 0, 128); q.addColorStop(0, d.top); q.addColorStop(1, d.low); g.fillStyle = q; g.fillRect(0, 34, w, 101);
      const sx = fx - Math.cos(day * Math.PI) * 135, sy = 112 - Math.sin(day * Math.PI) * 74; if (d.str > .05) { q = g.createRadialGradient(sx, sy, 0, sx, sy, 80); q.addColorStop(0, "rgba(255,250,226," + (.95 * d.str).toFixed(3) + ")"); q.addColorStop(.09, d.sun(.8 * d.str)); q.addColorStop(1, d.sun(0)); g.fillStyle = q; g.fillRect(sx - 80, sy - 80, 160, 160); }
      const night = k.ease((p - .84) / .12); g.globalAlpha = .55 - night * .43; for (let x = -((t * 5 + p * 900) % 400); x < w; x += 400) g.drawImage(o.cl, x, 34 + storm * 4, 400, 90);
      if (storm > .01) { g.globalAlpha = .75 * storm; for (let x = -((t * 9 + p * 900 + 130) % 400); x < w; x += 400) g.drawImage(o.cl2, x, 24, 400, 80); }
      g.globalAlpha = .5; g.drawImage(o.town, 0, 76, w, 26); g.globalAlpha = 1;
      if (storm > .01) { if (fl > 0) { g.fillStyle = k.col("#dfe8f4", .38 * fl * storm); g.fillRect(0, 34, w, 101); } g.strokeStyle = k.col("#cfdbe6", .42 * storm); g.lineWidth = .6; g.beginPath(); for (let i = 0; i < w / 3.4; i++) { const x = i * 3.4 + (i * 7.3 % 3), y = 34 + (((i * 37.7 + t * (150 + i % 5 * 18)) % 112) + 112) % 112 - 9; g.moveTo(x, y); g.lineTo(x - 2.2, y + 9); } g.stroke(); }
      if (night > .01) for (let i = 0; i < w / 9; i++) { const x = i * 9 + (i * 5.7 % 8), y = 42 + (i * 23.3 % 36); g.fillStyle = k.col("#f4ecd2", night * (.55 + .3 * Math.sin(t * 1.3 + i * 2))); g.fillRect(x, y, .9, .9); }
      g.restore();
      wins.forEach((x) => g.drawImage(o.bars, x - 22, 36, 44, 70)); g.drawImage(o.gate, fx - 45, 31, 90, 106);
      if (d.dark > .005) { g.globalAlpha = d.dark; g.drawImage(o.night, 0, 0, w, h); g.globalAlpha = 1; }
      // clock
      g.save(); g.translate(fx, CY); g.drawImage(o.face[0], -40, -40, 80, 80); g.globalAlpha = d.lamp; g.drawImage(o.face[1], -40, -40, 80, 80); g.globalAlpha = 1; g.fillStyle = "#262226";
      const hands = () => { g.save(); g.rotate(hA); g.beginPath(); g.moveTo(-1.3, 5); g.lineTo(-1.9, -12); g.lineTo(0, -19); g.lineTo(1.9, -12); g.lineTo(1.3, 5); g.fill(); g.restore(); g.save(); g.rotate(mA); g.beginPath(); g.moveTo(-.9, 7); g.lineTo(-1.2, -19); g.lineTo(0, -28); g.lineTo(1.2, -19); g.lineTo(.9, 7); g.fill(); g.restore(); }; hands();
      g.fillStyle = "#d9a951"; g.beginPath(); g.arc(0, 0, 1.9, 0, 7); g.fill(); g.restore();
      // glass mirrored in the polished floor
      q = g.createLinearGradient(0, F, 0, F + 42); q.addColorStop(0, d.lowA); q.addColorStop(1, d.low0); g.fillStyle = q; g.globalAlpha = .3; for (let j = 0; j < 4; j++) { wins.forEach((x) => g.fillRect(x - 17 + j * 2.6, F, 34 - j * 5.2, 30 - j * 3)); g.fillRect(fx - 42 + j * 3, F, 84 - j * 6, 42); } g.globalAlpha = 1;
      // sunlight lying on the floor: every window laid down along the light
      g.globalCompositeOperation = "lighter";
      if (d.str > .02) { g.save(); g.beginPath(); g.rect(0, F, w, h - F); g.clip(); const lay = (x, im, ox, oy, a, b) => { g.save(); g.transform(1, 0, -sh, -dp, x + sh * F, F + dp * F); g.drawImage(im, ox, oy, a, b); if (a > 60) { g.globalCompositeOperation = "source-over"; g.translate(0, CY); g.fillStyle = "#7a5a3c"; hands(); } g.restore(); }; g.globalAlpha = .62 * d.str; wins.forEach((x) => { if (vis(x + 70 * sh)) lay(x, o.pWin, -22, 36, 44, 70); }); lay(fx, o.pGate, -45, 31, 90, 106); g.restore(); }
      if (fl * storm > .01) { g.save(); g.beginPath(); g.rect(0, F, w, h - F); g.clip(); g.globalAlpha = .26 * fl * storm; wins.forEach((x) => { const s2 = -.55; g.save(); g.transform(1, 0, -s2, -.5, x + s2 * F, F * 1.5); g.drawImage(o.cold, -22, 36, 44, 70); g.restore(); }); g.restore(); }
      // lamps
      g.globalCompositeOperation = "source-over"; o.LX.forEach((x) => g.drawImage(o.lamp, x - 8, 0, 16, 74));
      if (d.lamp > .01) { g.globalCompositeOperation = "lighter"; o.LX.forEach((x, i) => { g.globalAlpha = d.lamp * (.8 + .05 * Math.sin(t * .9 + i * 2)); g.drawImage(o.halo, x - 50, 7, 100, 100); g.globalAlpha = d.lamp * .8; g.drawImage(o.pool, x - 46, 138, 92, 28); g.globalAlpha = d.lamp * d.dark * (.6 + .06 * Math.sin(t * 1.1 + i)); g.drawImage(o.streak, x - 12, F + 1, 24, 44); }); if (o.kx) { g.globalAlpha = d.lamp * d.dark * .6; g.drawImage(o.pool, o.kx - 40, 134, 80, 26); g.drawImage(o.halo, o.kx - 34, 86, 68, 68); } g.globalAlpha = d.lamp * .24; g.drawImage(o.halo, fx - 75, CY - 75, 150, 150); g.globalAlpha = d.lamp * .8; g.drawImage(o.pool, fx - 70, 134, 140, 38); g.globalCompositeOperation = "source-over"; }
      g.globalAlpha = 1;
      // people
      const wx = fx + 9, wy = 160, zs = (y) => .62 + (y - F) * .0165, span = w + 90; let done = false;
      const still = () => { done = true; const s = zs(wy), fr = k.ease((p - .865) / .06);
        const one = (x, im, dir) => { if (d.str > .03) { g.save(); g.globalAlpha = .5 * d.str; g.transform(s * dir, 0, -sh * s, -dp * s, x, wy); g.drawImage(o.sil, -20, -35, 40, 38); g.restore(); } g.globalAlpha = .3; g.fillStyle = "#120e14"; g.beginPath(); g.ellipse(x + 2 * dir, wy, 9, 1.7, 0, 0, 7); g.fill(); g.globalAlpha = .16; g.save(); g.translate(x, wy); g.scale(dir * s, -s * .8); g.drawImage(o.sil, -20, -35, 40, 38); g.restore(); g.globalAlpha = 1; };
        one(wx, 0, 1); g.save(); g.translate(wx, wy); g.scale(s, s); g.fillStyle = "#c4452f"; const b = Math.sin(t * 1.4) * .9; g.beginPath(); g.moveTo(-1.6, -25); g.quadraticCurveTo(-4.4, -22, -5.4 - b * .5, -17.5 + b * .3); g.lineTo(-3.4 - b * .4, -17); g.quadraticCurveTo(-2.4, -21, .4, -24); g.fill(); g.drawImage(o.wait, -20, -35, 40, 38); g.restore();
        if (p > .865) { const go = 1 - fr, x = wx - 12 - go * (wx + 30), st = Math.sin(go * (wx + 30) / 5.2) * k.cl(go * 14, 0, 1); g.globalAlpha = .3; g.fillStyle = "#120e14"; g.beginPath(); g.ellipse(x, wy + .6, 7, 1.6, 0, 0, 7); g.fill(); g.globalAlpha = 1; g.save(); g.translate(x, wy + .6); g.scale(s * .96, s * .96); person(g, ["#c8a468", "#3a2c28", "#8a6550"], st * .9 + .15 * (1 - k.cl(go * 14, 0, 1)), { coat: 1, hair: 1 }); g.restore(); } };
      o.crowd.forEach((c) => { if (!done && c.y > wy) still(); const a = k.cl((d.crowd * 1.12 - c.rank) / .12, 0, 1); if (a <= 0) return; const x = (((c.x * span + c.v * t) % span) + span) % span - 45, s = zs(c.y), dir = c.v < 0 ? -1 : 1, near = c.y > wy ? k.cl(Math.abs(x - wx) / 26, .32, 1) : 1;
        g.globalAlpha = .26 * a * near; g.fillStyle = "#1a1216"; g.beginPath(); g.ellipse(x + sh * 5 * d.str, c.y + 1, 12 * s, 1.9 * s, 0, 0, 7); g.fill(); g.globalAlpha = a * near; const ph = (((Math.abs(c.v) * t / (25 * s) + c.b) % 1) + 1) % 1, f = Math.floor(ph * 10) % 10, qx = o.ppl.width / 10, qy = o.ppl.height / 7; g.save(); g.translate(x, c.y); g.scale(s * dir, s); g.drawImage(o.ppl, f * qx, c.s * qy, qx, qy, -31, -35.5, 46, 37); if (d.dark > .02) { g.globalAlpha = a * near * d.dark * .5; g.drawImage(o.ppl2, f * qx, c.s * qy, qx, qy, -31, -35.5, 46, 37); } g.restore(); });
      if (!done) still(); g.globalAlpha = 1;
      // beams in the dusty air
      if (d.str > .02) { g.globalCompositeOperation = "lighter"; const cast = (im, x, y, a, b, i) => { g.save(); g.globalAlpha = k.cl(d.str * (.8 + .1 * Math.sin(t * .35 + i * 1.9)), 0, 1); g.transform(1, 0, sh, 1 + dp, x, y); g.drawImage(im, -a / 2, 0, a, b); g.restore(); }; wins.forEach((x, i) => cast(o.shW, x, 44, 64, 90, i)); cast(o.shG, fx, 38, 128, 96, 5);
        o.mot.forEach((m, i) => { const x = (m[0] * w + t * (1 + m[2] * 3)) % w, y = 48 + ((m[1] * 105 + t * (.6 + m[3])) % 105); g.fillStyle = d.sun(d.str * .7 * Math.pow(Math.sin(t * .4 + i * 1.7), 2) * Math.sin((y - 48) / 105 * Math.PI)); g.fillRect(x, y, .9, .9); }); }
      g.globalCompositeOperation = "source-over"; const edge = (im) => { const z = im.width / w, cut = (x, y, a, b) => g.drawImage(im, x * z, y * z, a * z, b * z, x, y, a, b), tx = Math.round(o.wide ? w * .8 : w - 66); cut(0, 0, 18, h); cut(tx - 42, 125, 90, h - 125); cut(w - 18, 0, 18, h); }; edge(o.near); if (d.dark > .01) { g.globalAlpha = d.dark; edge(o.near2); } g.restore(); } };
}
