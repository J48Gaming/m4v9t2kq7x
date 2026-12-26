// Original drawing; no cover art, logos, characters or lyrics.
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
