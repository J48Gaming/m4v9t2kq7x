// Original drawing; no cover art, logos, characters or lyrics.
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
