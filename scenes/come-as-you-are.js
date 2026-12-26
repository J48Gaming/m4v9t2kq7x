// Original drawing; no cover art, logos, characters or lyrics.
{
  // a flooded ballroom. All lengths are in units of u. Eye level at y 88; the back wall meets the floor at y 122 (14 units = 1 m there);
  // a thing standing s times nearer has its floor at 88 + 34 s, and water d metres deep reaches it at 88 + (34 - 14 d) s
  const EY = 88, FL = 122, TAU = Math.PI * 2;
  const fr = (x) => x - Math.floor(x);
  let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); if (f) f(g); return c; };
  const P = [
    { hi: "#34686a", wall: "#21494f", lo: "#122e38", trim: "#5b918b", gold: "#6f7552", goldHi: "#b9b98a", sky: ["#12303f", "#2f6a76", "#8cc0b6"], hill: "#2c6068", tree: "#17404a", lake: ["#7fb5ae", "#275962"], air: "#6fb5ac", dark: "#0a1f28", ink: "#0d2730", paper: "#a9cfc6" },
    { hi: "#7cbcac", wall: "#4d9187", lo: "#2a6565", trim: "#b4e2cf", gold: "#a89252", goldHi: "#f1e2a6", sky: ["#5fb0b8", "#92d0c8", "#cfecd8"], hill: "#8cc3b6", tree: "#5a9f94", lake: ["#c3e8d6", "#5fa8a2"], air: "#d2f5e4", dark: "#123f45", ink: "#17434a", paper: "#fbfdf0" },
    { hi: "#a89f6a", wall: "#6c7a58", lo: "#3a4f45", trim: "#e2cf8e", gold: "#bd8a35", goldHi: "#ffe7a2", sky: ["#6f9c8e", "#dfb064", "#f8d48a"], hill: "#b9a468", tree: "#6d7a50", lake: ["#f3cd84", "#a98448"], air: "#ffdc92", dark: "#1e332f", ink: "#26352f", paper: "#fff3d2" }];
  const arch = (g, x, hw, top, bot) => { g.beginPath(); g.moveTo(x - hw, bot); g.lineTo(x - hw, top + hw); g.arc(x, top + hw, hw, Math.PI, 0); g.lineTo(x + hw, bot); g.closePath(); };
  const poly = (g, a) => { g.beginPath(); for (let i = 0; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); };
  const lin = (g, x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach((s) => q.addColorStop(s[0], s[1])); return q; };
  const bays = (w, fx) => { const L = [{ x: fx, door: 1 }]; for (let i = 1; i < 20; i++) for (const s of [-1, 1]) { const x = fx + s * (7 + 52 * i); if (x > -30 && x < w + 30) L.push({ x, mirror: (i === 5 && s > 0) || (i === 4 && s < 0) || i === 9, i: i * s }); } return L; };
  const pils = (w, fx) => { const L = []; for (let i = 0; i < 20; i++) for (const s of [-1, 1]) { const x = fx + s * (33 + 52 * i); if (x > -12 && x < w + 12) L.push(x); } return L; };

  const outside = (g, k, w, fx, c, ph) => {
    g.fillStyle = lin(g, 0, 34, 0, EY, [[0, c.sky[0]], [.6, c.sky[1]], [1, c.sky[2]]]); g.fillRect(0, 30, w, 60);
    if (ph === 0) { k.glow(g, fx + 66, 65, 26, "#bfe6da", .5); g.fillStyle = "#e2f3e6"; g.beginPath(); g.arc(fx + 66, 65, 4.2, 0, 7); g.fill(); const r = k.rng(5); for (let i = 0; i < w / 5; i++) { g.fillStyle = k.col("#dff5ec", .2 + r() * .6); g.fillRect(r() * w, 36 + r() * 34, .8, .8); } }
    if (ph === 1) k.glow(g, fx, 78, 60, "#fffbe0", .3);
    if (ph === 2) { k.glow(g, fx, 81, 120, "#ffd67e", .3); k.glow(g, fx, 81, 26, "#fff0b8", .6); g.fillStyle = "#fffbe6"; g.beginPath(); g.arc(fx, 81, 6.4, 0, 7); g.fill(); }
    // far hills, then trees on a far shore
    g.fillStyle = k.col(c.hill, ph === 2 ? .75 : .85); g.beginPath(); g.moveTo(0, EY); for (let x = 0; x <= w; x += 3) { const e = Math.min(1, Math.abs(x - fx) / 46); g.lineTo(x, EY - 1 - e * (7 + 4 * Math.sin(x * .037 + 1) + 2.5 * Math.sin(x * .09))); } g.lineTo(w, EY); g.fill();
    const r = k.rng(77); g.fillStyle = c.tree; for (let x = -4; x < w + 4; x += 2.4 + r() * 3) { const e = Math.min(1, Math.max(0, (Math.abs(x - fx) - 13) / 22)); if (!e) continue; const h = (2.5 + r() * 6) * e; g.beginPath(); g.ellipse(x, EY - h * .5, 1.6 + r() * 2, h * .62, 0, 0, 7); g.fill(); }
    g.fillStyle = lin(g, 0, EY, 0, FL, [[0, c.lake[0]], [1, c.lake[1].slice(0, 7)]]); g.fillRect(0, EY - .4, w, FL - EY + 4);
    if (ph === 2) for (let i = 0; i < 16; i++) { g.fillStyle = k.col("#fffbe0", .85 - i * .03); const l = 5 + i * .7 + r() * 5; g.fillRect(fx - l / 2 + (r() - .5) * 3, EY + 1 + i * 2, l, .8); }
    g.fillStyle = k.col(c.tree, .3); g.fillRect(0, EY, w, 1);
  };

  const room = (g, k, w, fx, ph) => {
    const c = P[ph], B = bays(w, fx), Q = pils(w, fx), r = k.rng(21);
    g.fillStyle = lin(g, 0, 30, 0, FL, [[0, c.hi], [.45, c.wall], [1, c.lo]]); g.fillRect(0, 0, w, 135);
    // old paint: big soft clouds of damp, then flaked places with a light lip
    for (let i = 0; i < w / 5; i++) { const x = r() * w, y = 34 + r() * 88, q = 5 + r() * 14; k.glow(g, x, y, q, r() < .55 ? c.lo : c.hi, .32, false); }
    for (let i = 0; i < w / 9; i++) { const x = r() * w, y = 38 + r() * 76, q = 1 + r() * 3.4; g.beginPath(); for (let a = 0; a < 9; a++) { const l = q * (.5 + r() * .7); g.lineTo(x + Math.cos(a * .7) * l * .8, y + Math.sin(a * .7) * l * 1.3); } g.closePath(); g.fillStyle = k.col(c.trim, .22); g.fill(); g.save(); g.translate(.5, .6); g.fillStyle = k.col(c.lo, .4); g.fill(); g.restore(); }
    // ceiling: a painted cove whose ribs run towards the eye
    g.fillStyle = lin(g, 0, 0, 0, 30, [[0, c.lo], [1, c.wall]]); g.fillRect(0, 0, w, 30);
    const px = (x, y) => fx + (x - fx) * (1 + (29 - y) * .012);
    Q.forEach((x, i) => { g.fillStyle = k.col(c.hi, .55); poly(g, [px(x - 3, 29), 29, px(x + 3, 29), 29, px(x + 3.4, 0), 0, px(x - 3.4, 0), 0]); g.fillStyle = k.col(c.goldHi, .5); poly(g, [px(x - 3, 29), 29, px(x - 2.4, 29), 29, px(x - 2.6, 0), 0, px(x - 3.4, 0), 0]); });
    B.forEach((b) => { const hw = b.door ? 24 : 17; for (const o of [0, 2.4]) { g.strokeStyle = o ? k.col(c.lo, .55) : k.col(c.gold, .8); g.lineWidth = o ? 1.6 : .7; g.beginPath(); g.moveTo(px(b.x - hw + o, 25 - o), 25 - o); g.lineTo(px(b.x + hw - o, 25 - o), 25 - o); g.lineTo(px(b.x + hw - o, 3), 3); g.lineTo(px(b.x - hw + o, 3), 3); g.closePath(); g.stroke(); } });
    // cornice with teeth
    g.fillStyle = k.col(c.dark, .5); g.fillRect(0, 35.4, w, 2.2); g.fillStyle = c.hi; g.fillRect(0, 28, w, 7.4); g.fillStyle = c.trim; g.fillRect(0, 28, w, .9); g.fillStyle = k.col(c.gold, .9); g.fillRect(0, 30, w, 1); g.fillStyle = k.col(c.dark, .45); for (let x = 1; x < w; x += 3.2) g.fillRect(x, 32, 1.5, 2.2); g.fillStyle = k.col(c.goldHi, .5); g.fillRect(0, 34.7, w, .6);
    // openings
    const out = make(w, 135, g.canvas.width / w, (o) => outside(o, k, w, fx, c, ph));
    B.forEach((b, n) => {
      const hw = b.door ? 22 : 15.5, top = b.door ? 40 : 46, bot = b.door ? FL + 3 : 116, x = b.x;
      g.fillStyle = k.col(c.dark, .35); arch(g, x + 1, hw + 4.4, top - 3.4, bot); g.fill();
      g.fillStyle = c.hi; arch(g, x, hw + 3.6, top - 3.6, bot); g.fill(); g.fillStyle = c.gold; arch(g, x, hw + 2, top - 2, bot); g.fill(); g.fillStyle = k.col(c.goldHi, .8); arch(g, x, hw + 1.2, top - 1.2, bot); g.fill(); g.fillStyle = c.dark; arch(g, x, hw + .7, top - .7, bot); g.fill();
      g.save(); arch(g, x, hw, top, bot); g.clip();
      if (b.mirror) { // an old mirror: dim room, silver gone at the edges
        g.fillStyle = lin(g, x - hw, 40, x + hw, 116, [[0, k.mix(c.wall, c.air, .5)], [.45, k.mix(c.wall, c.air, .12)], [.5, k.mix(c.wall, c.air, .4)], [1, c.lo]]); g.fillRect(x - hw, 40, hw * 2, 80); for (let i = 0; i < 26; i++) { const a = r() * 7; k.glow(g, x + Math.cos(a) * hw, 82 + Math.sin(a) * 36, 3 + r() * 5, c.dark, .4, false); }
      } else {
        g.drawImage(out, 0, 0, w, 135);
        const bar = ph === 0 ? c.dark : k.mix(c.lo, c.dark, .35); g.strokeStyle = bar; g.fillStyle = bar; g.lineWidth = .9; const cy = top + hw;
        g.fillRect(x - hw, cy - .8, hw * 2, 1.8); g.beginPath(); g.arc(x, cy, hw * .45, Math.PI, 0); for (let i = 1; i < 6; i++) { const a = Math.PI * (1 + i / 6); g.moveTo(x + Math.cos(a) * hw * .45, cy + Math.sin(a) * hw * .45); g.lineTo(x + Math.cos(a) * hw, cy + Math.sin(a) * hw); } g.stroke();
        if (!b.door) { g.fillRect(x - .9, cy, 1.8, 70); g.fillRect(x - hw, cy, 1, 70); g.fillRect(x + hw - 1, cy, 1, 70); for (const o of [-.5, .5]) g.fillRect(x + o * hw - .35, cy, .7, 70); for (let y = cy + 11; y < 106; y += 11) g.fillRect(x - hw, y, hw * 2, .7); g.fillRect(x - hw, 107, hw * 2, 9); g.fillStyle = k.col(c.hi, .5); g.fillRect(x - hw + 2, 109, hw - 4, 4.4); g.fillRect(x + 2, 109, hw - 4, 4.4);
          // dusty or missing panes
          for (let i = 0; i < 9; i++) { const a = Math.floor(r() * 4), v = Math.floor(r() * 4); g.fillStyle = r() < .6 ? k.col(c.wall, .3) : k.col("#ffffff", ph ? .28 : .1); g.fillRect(x - hw + a * hw / 2 + .7, cy + 1 + v * 11, hw / 2 - 1.2, 9.8); } g.fillStyle = k.col("#ffffff", ph ? .16 : .06); poly(g, [x - hw, cy + 30, x + hw, cy + 4, x + hw, cy + 12, x - hw, cy + 40]); }
      }
      g.restore();
      if (b.door) for (const s of [-1, 1]) { // the two glass doors stand open into the room
        const X = (v) => x + s * v, pt = (a, v) => { const z = 1 + a * .24; return [X(22 + a * 9), EY - (EY - 62 - v * 60) * z]; }; g.fillStyle = k.mix(c.lo, c.dark, .4); poly(g, [...pt(0, 0), ...pt(1, 0), ...pt(1, 1.06), ...pt(0, 1.02)]);
        for (let i = 0; i < 4; i++) for (const e of [0, 1]) { const a = .1 + e * .44, v = .04 + i * .185; g.fillStyle = k.mix(c.wall, c.air, .5 - i * .06, .95); poly(g, [...pt(a, v), ...pt(a + .36, v), ...pt(a + .36, v + .16), ...pt(a, v + .16)]); } g.fillStyle = c.goldHi; g.fillRect(X(29.6) - .5, 96, 1.1, 3); g.fillStyle = k.col(c.air, .8); poly(g, [...pt(0, 0), X(22.5), 62, X(22.5), 122, ...pt(0, 1)]); }
      else { g.fillStyle = k.col(c.trim, .9); g.fillRect(x - hw - 4.6, 116, hw * 2 + 9.2, 1.1); g.fillStyle = c.wall; g.fillRect(x - hw - 4, 117, hw * 2 + 8, 1.8); }
      // carved shell above, leaves to both sides
      const ky = top - 3.4, z = b.door ? 1.5 : 1; g.fillStyle = c.gold; for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(x + s * (3.4 + i * 2.5) * z, ky + (i * i * .36 - .4) * z, 1.9 * z, .85 * z, s * (.5 - i * .1), 0, 7); g.fill(); } for (let i = -3; i <= 3; i++) { g.fillStyle = i % 2 ? c.gold : c.goldHi; g.beginPath(); g.ellipse(x + i * .8 * z, ky - (1.5 - Math.abs(i) * .22) * z, .75 * z, 2.5 * z, i * .24, 0, 7); g.fill(); }
    });
    // fluted pilasters, gold capitals
    Q.forEach((x) => {
      g.fillStyle = k.col(c.dark, .4); g.fillRect(x + 5, 40, 2, 84); g.fillStyle = lin(g, x - 5, 0, x + 5, 0, [[0, k.mix(c.hi, c.trim, .55)], [.3, c.hi], [1, c.wall]]); g.fillRect(x - 5, 38, 10, 88);
      for (let i = 0; i < 4; i++) { g.fillStyle = k.col(c.lo, .65); g.fillRect(x - 3.8 + i * 2.1, 50, 1, 62); g.fillStyle = k.col(c.trim, .5); g.fillRect(x - 2.8 + i * 2.1, 50, .4, 62); }
      g.fillStyle = c.gold; poly(g, [x - 6.6, 38, x + 6.6, 38, x + 4.8, 46, x - 4.8, 46]); g.fillStyle = c.goldHi; g.fillRect(x - 6.8, 37.4, 13.6, 1.1); g.fillRect(x - 5.2, 46, 10.4, .9); for (let i = -2; i <= 2; i++) { g.beginPath(); g.ellipse(x + i * 2.2, 43.4, .8, 2.3, i * .16, 0, 7); g.fill(); } g.fillStyle = k.col(c.dark, .35); g.fillRect(x - 5, 47, 10, 1.6);
      g.fillStyle = c.hi; g.fillRect(x - 6.4, 113, 12.8, 12); g.fillStyle = c.trim; g.fillRect(x - 6.4, 113, 12.8, .9);
    });
    // marks where water stood before, darker and greener below
    for (const v of [[107, .1], [111, .2], [115, .24]]) { g.fillStyle = k.col("#1c4a40", v[1]); g.beginPath(); g.moveTo(0, 130); for (let x = 0; x <= w; x += 4) g.lineTo(x, v[0] + Math.sin(x * .11 + v[0]) * .8 + Math.sin(x * .031) * .8); g.lineTo(w, 130); g.fill(); }
    // creepers that came in from the roof
    [-46, 90, 196, 330, 418, -150, -236].forEach((o, n) => { const x = fx + o; if (x < 4 || x > w - 4) return; for (let j = 0; j < 4; j++) { const l = 9 + r() * 26, x0 = x + j * 4 - 6 + r() * 3; g.strokeStyle = k.mix(c.dark, "#2d6b48", .5); g.lineWidth = .6; g.beginPath(); g.moveTo(x0, 34); g.quadraticCurveTo(x0 + 2, 34 + l * .5, x0 + Math.sin(j * 2 + n) * 2, 34 + l); g.stroke(); for (let y = 0; y < l; y += 1.7) { g.fillStyle = k.mix(c.dark, r() < .4 ? c.trim : "#3f8a58", .3 + r() * .45); g.beginPath(); g.ellipse(x0 + (r() - .5) * 3.6, 34 + y, 1.5, .9, r() * 3, 0, 7); g.fill(); } } });
    // air: window light hangs in the room
    B.forEach((b) => { if (!b.mirror) k.glow(g, b.x, 86, b.door ? 74 : 42, c.air, [.12, .1, b.door ? .17 : .12][ph]); });
  };

  // floor tiles seen through the water
  const floor = (g, k, w, fx, h) => { const R = [1, 1.16, 1.36, 1.6, 1.9, 2.3, 2.85, 3.6]; for (let j = 0; j < 7; j++) for (let i = -40; i < 40; i++) { if ((i + j) & 1) continue; const X = (a, s) => fx + a * 15 * s; if (X(i + 1, R[j]) < -40 || X(i, R[j]) > w + 40) continue; g.fillStyle = "rgba(225,240,214,.8)"; poly(g, [X(i, R[j]), EY + 34 * R[j], X(i + 1, R[j]), EY + 34 * R[j], X(i + 1, R[j + 1]), EY + 34 * R[j + 1], X(i, R[j + 1]), EY + 34 * R[j + 1]]); } };

  // furniture, feet at 0,0, light from behind
  const sofa = (g, k, c) => { // a carved salon sofa: high wavy back, buttoned velvet, rolled arms
    const V = k.mix(c.ink, c.wall, .42), Vd = k.mix(c.ink, c.wall, .12), Vh = k.mix(c.wall, c.air, .38), G = c.gold, H = c.goldHi;
    const back = (o) => { g.beginPath(); g.moveTo(-19.5 + o, -9); g.lineTo(-20 + o, -19); g.bezierCurveTo(-19.6 + o, -25 + o, -12, -23.6 + o, -8.6, -25 + o); g.bezierCurveTo(-5, -28.4 + o, 5, -28.4 + o, 8.6, -25 + o); g.bezierCurveTo(12, -23.6 + o, 19.6 - o, -25 + o, 20 - o, -19); g.lineTo(19.5 - o, -9); g.closePath(); };
    g.fillStyle = k.col(c.dark, .55); g.fillRect(-18, -6, 36, 5); // shade underneath
    back(0); g.fillStyle = G; g.fill(); g.strokeStyle = H; g.lineWidth = .5; g.stroke(); back(1.3); g.fillStyle = lin(g, 0, -26, 0, -9, [[0, k.mix(c.wall, c.air, .16)], [.35, V], [1, Vd]]); g.fill();
    g.save(); g.clip(); for (let n = 0; n < 3; n++) for (let i = -4; i <= 4; i++) { const x = (i + (n & 1) * .5) * 5, y = -21.6 + n * 3.9; g.strokeStyle = k.col(c.dark, .38); g.lineWidth = .45; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 1, y + 2.2, x + 2.5, y + 3.9); g.moveTo(x, y); g.quadraticCurveTo(x - 1, y + 2.2, x - 2.5, y + 3.9); g.stroke(); g.fillStyle = k.col(Vh, .15); g.beginPath(); g.ellipse(x, y - 1.7, 1.6, .8, 0, 0, 7); g.fill(); g.fillStyle = k.mix(V, G, .7); g.beginPath(); g.arc(x, y, .36, 0, 7); g.fill(); } g.restore();
    for (let i = -3; i <= 3; i++) { g.fillStyle = i & 1 ? G : H; g.beginPath(); g.ellipse(i * .95, -28.2 + Math.abs(i) * .42, .7, 1.7, i * .3, 0, 7); g.fill(); }
    // two seat cushions, a loose pillow, the gilt rail and bowed legs
    for (const q of [-1, 1]) { g.fillStyle = lin(g, 0, -12.6, 0, -7.6, [[0, Vh], [.28, k.mix(c.ink, c.wall, .62)], [1, Vd]]); g.beginPath(); g.roundRect(q < 0 ? -16.6 : .15, -12.6, 16.4, 5.2, 1.5); g.fill(); }
    g.save(); g.translate(10.4, -14.4); g.rotate(.3); g.fillStyle = k.mix(c.paper, G, .55); g.beginPath(); g.moveTo(-3.6, -3.4); g.quadraticCurveTo(0, -2.7, 3.6, -3.4); g.quadraticCurveTo(3, 0, 3.6, 3.4); g.quadraticCurveTo(0, 2.8, -3.6, 3.4); g.quadraticCurveTo(-3, 0, -3.6, -3.4); g.fill(); g.fillStyle = k.col(c.dark, .25); poly(g, [-3.2, 3, 3.4, 3.2, 3, -.4]); g.restore();
    g.fillStyle = G; g.beginPath(); g.moveTo(-18.6, -7.6); g.lineTo(18.6, -7.6); g.lineTo(18.6, -5.8); g.quadraticCurveTo(9, -5.6, 4, -4.4); g.quadraticCurveTo(0, -3.4, -4, -4.4); g.quadraticCurveTo(-9, -5.6, -18.6, -5.8); g.fill(); g.fillStyle = H; g.fillRect(-18.6, -7.7, 37.2, .5);
    for (const q of [-1, 1]) { g.fillStyle = G; g.beginPath(); g.moveTo(q * 19.6, -7); g.quadraticCurveTo(q * 20.6, -3.4, q * 18, -1.4); g.lineTo(q * 19.4, 0); g.lineTo(q * 17, 0); g.quadraticCurveTo(q * 17.8, -4, q * 15.6, -6.2); g.fill();
      g.fillStyle = lin(g, q * 16.4, 0, q * 21.6, 0, [[0, V], [1, Vd]]); g.beginPath(); g.moveTo(q * 16.6, -7.2); g.lineTo(q * 16.6, -15); g.lineTo(q * 21, -15); g.lineTo(q * 20, -7.2); g.fill(); g.fillStyle = G; g.beginPath(); g.arc(q * 19.2, -15.8, 3, 0, 7); g.fill(); g.fillStyle = V; g.beginPath(); g.arc(q * 19.2, -15.8, 2.3, 0, 7); g.fill(); g.fillStyle = H; g.beginPath(); g.arc(q * 19.2, -15.8, .7, 0, 7); g.fill(); g.strokeStyle = c.air; g.lineWidth = .6; g.beginPath(); g.arc(q * 19.2, -15.8, 2.9, 3.6, 5.8); g.stroke(); }
  };
  const gramo = (g, k, c) => { // a gramophone on a small round table
    const D = k.mix(c.ink, c.wall, .22), G = c.gold, H = c.goldHi;
    g.fillStyle = D; g.beginPath(); g.moveTo(-1.2, -15); g.lineTo(1.2, -15); g.quadraticCurveTo(.9, -10, 1.9, -7.6); g.quadraticCurveTo(1.2, -5, 1.4, -3.6); g.quadraticCurveTo(5, -2.6, 6.8, 0); g.lineTo(5.2, 0); g.quadraticCurveTo(3, -1.8, 0, -1.9); g.quadraticCurveTo(-3, -1.8, -5.2, 0); g.lineTo(-6.8, 0); g.quadraticCurveTo(-5, -2.6, -1.4, -3.6); g.quadraticCurveTo(-1.2, -5, -1.9, -7.6); g.quadraticCurveTo(-.9, -10, -1.2, -15); g.fill();
    g.fillStyle = D; g.beginPath(); g.ellipse(0, -15, 9, 1.7, 0, 0, 7); g.fill(); g.fillStyle = k.mix(D, c.air, .42); g.beginPath(); g.ellipse(0, -15.5, 9, 1.5, 0, 0, 7); g.fill(); g.fillStyle = k.col(c.dark, .45); g.beginPath(); g.ellipse(.3, -15.3, 7, .9, 0, 0, 7); g.fill();
    g.fillStyle = k.mix(D, G, .28); poly(g, [-6, -20, 6, -20, 6.6, -15.3, -6.6, -15.3]); g.fillStyle = G; g.fillRect(-6.8, -16, 13.6, .8); g.fillStyle = H; g.fillRect(-6.3, -20.4, 12.6, .7); g.fillStyle = k.col(c.dark, .4); g.fillRect(-4.6, -18.8, 9.2, 2); g.strokeStyle = G; g.lineWidth = .6; g.beginPath(); g.moveTo(6.4, -17.8); g.lineTo(8.6, -17.8); g.lineTo(8.6, -16.4); g.stroke();
    g.fillStyle = c.ink; g.beginPath(); g.ellipse(-.6, -20.9, 5.2, 1, 0, 0, 7); g.fill(); g.strokeStyle = k.col(c.air, .6); g.lineWidth = .3; g.beginPath(); g.ellipse(-.6, -21, 4.4, .75, 0, 3.4, 5.6); g.stroke();
    // bent neck, then the flower horn, its mouth to the left and a little up
    g.lineCap = "round"; g.strokeStyle = G; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-2.6, -21.4); g.lineTo(2.6, -22.6); g.bezierCurveTo(7.6, -23, 7.8, -27, 4.4, -28.4); g.stroke();
    g.fillStyle = lin(g, -2, -38, 3, -25, [[0, H], [.4, G], [1, k.mix(G, c.dark, .55)]]); g.beginPath(); g.moveTo(5.6, -29.4); g.bezierCurveTo(1, -32, -1, -36, -2.4, -41.4); g.lineTo(-7.4, -26.4); g.bezierCurveTo(-3, -28.6, 1, -28, 4.6, -27.2); g.fill();
    g.save(); g.translate(-5, -33.8); g.rotate(.32); const lip = (R) => { g.beginPath(); for (let i = 0; i <= 48; i++) { const a = i / 48 * TAU, m = R * (1 + .06 * Math.cos(a * 8)); g.lineTo(Math.cos(a) * 4.7 * m, Math.sin(a) * 8 * m); } g.closePath(); };
    lip(1.06); g.fillStyle = H; g.fill(); lip(.97); const q = g.createRadialGradient(1.3, .4, .4, 0, 0, 8); q.addColorStop(0, c.dark); q.addColorStop(.35, k.mix(G, c.dark, .6)); q.addColorStop(1, k.mix(G, H, .25)); g.fillStyle = q; g.fill(); g.strokeStyle = k.col(c.dark, .3); g.lineWidth = .35; g.beginPath(); for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * TAU; g.moveTo(1.3, .4); g.quadraticCurveTo(Math.cos(a) * 2 + .7, Math.sin(a) * 4, Math.cos(a) * 4.4, Math.sin(a) * 7.4); } g.stroke(); g.restore();
  };
  const harp = (g, k, c) => { const G = c.gold, H = c.goldHi; g.strokeStyle = k.col(c.paper, .5); g.lineWidth = .3; g.beginPath(); for (let i = 0; i < 13; i++) { const f = i / 12; g.moveTo(-7 + f * 14, -36 + Math.sin(f * 5.2) * 3 + f * 3); g.lineTo(-5.4 + f * 14.6, -5 - f * 24); } g.stroke();
    g.lineCap = "round"; g.strokeStyle = k.mix(G, c.dark, .35); g.lineWidth = 3; g.beginPath(); g.moveTo(-7, -3); g.quadraticCurveTo(4, -14, 10.4, -32); g.stroke(); g.strokeStyle = G; g.lineWidth = 2.4; g.beginPath(); g.moveTo(-9, -3); g.lineTo(-9, -39); g.stroke(); g.lineWidth = 2.6; g.beginPath(); g.moveTo(-9, -39); g.bezierCurveTo(-4, -44, 0, -30, 5, -31); g.quadraticCurveTo(8, -31, 10.4, -33); g.stroke(); g.strokeStyle = H; g.lineWidth = .7; g.beginPath(); g.moveTo(-9.8, -4); g.lineTo(-9.8, -39); g.bezierCurveTo(-4, -45, 0, -31, 5, -32); g.stroke(); g.fillStyle = H; g.beginPath(); g.arc(-9, -41, 1.9, 0, 7); g.fill(); g.fillRect(-11, -36, 4, .8); g.fillRect(-11, -8, 4, .8); g.fillStyle = G; g.fillRect(-12, -3, 9, 3); };
  const chair = (g, k, c) => { const G = c.gold, H = c.goldHi; g.fillStyle = k.mix(G, c.dark, .4); g.fillRect(-4, -9, 1, 9); g.fillRect(3.4, -9, 1, 9); g.fillStyle = G; poly(g, [-6, -10, -4.8, -10, -5, 0, -6, 0]); poly(g, [5, -10, 6.2, -10, 6, 0, 5, 0]); g.beginPath(); g.ellipse(0, -18, 5, 6.4, 0, 0, 7); g.fill(); g.fillStyle = k.mix(c.wall, c.dark, .3); g.beginPath(); g.ellipse(0, -18, 3.7, 5, 0, 0, 7); g.fill(); g.strokeStyle = H; g.lineWidth = .7; g.beginPath(); g.ellipse(0, -18, 4.8, 6.2, 0, 3.3, 6.1); g.stroke(); g.fillStyle = k.mix(c.lo, c.trim, .35); g.beginPath(); g.ellipse(0, -10.6, 6.4, 1.9, 0, 0, 7); g.fill(); g.fillStyle = G; g.fillRect(-6.2, -10.4, 12.4, 1.3); };
  const table = (g, k, c) => { g.fillStyle = k.mix(c.paper, c.wall, .45); g.beginPath(); g.moveTo(-13, -15); g.lineTo(13, -15); g.quadraticCurveTo(13, -6, 15, 0); g.lineTo(-15, 0); g.quadraticCurveTo(-13, -6, -13, -15); g.fill(); g.strokeStyle = k.col(c.lo, .4); g.lineWidth = .8; for (let i = -5; i <= 5; i++) { g.beginPath(); g.moveTo(i * 2.3, -14); g.lineTo(i * 2.7, 0); g.stroke(); } g.fillStyle = c.paper; g.beginPath(); g.ellipse(0, -15, 13.2, 2, 0, 0, 7); g.fill(); g.strokeStyle = c.gold; g.lineWidth = 1; g.beginPath(); g.moveTo(-1, -15); g.lineTo(-1, -27); g.moveTo(-6, -26); g.quadraticCurveTo(-1, -19, 4, -26); g.stroke(); g.fillStyle = c.paper; for (const x of [-6.6, -1.6, 3.4]) g.fillRect(x, -30, 1.2, 4); g.fillStyle = k.col(c.trim, .85); g.beginPath(); g.ellipse(7, -17, 2, 2.4, 0, 0, 7); g.fill(); };
  // the near columns that frame the picture
  const column = (g, k, c) => { g.fillStyle = lin(g, -11, 0, 11, 0, [[0, k.mix(c.dark, c.air, .5)], [.12, k.mix(c.dark, c.wall, .55)], [.5, c.dark], [.86, k.mix(c.dark, c.wall, .3)], [1, k.mix(c.dark, c.air, .32)]]); g.fillRect(-10, -170, 20, 160); g.fillStyle = k.col(c.dark, .6); for (let i = -3; i <= 3; i++) g.fillRect(Math.sin(i * .42) * 10.4 - .6, -166, 1.2, 152); g.fillStyle = k.mix(c.dark, c.wall, .35); g.fillRect(-12.4, -13, 24.8, 4); g.fillRect(-14, -9, 28, 9); g.fillStyle = k.mix(c.dark, c.air, .4); g.fillRect(-12.4, -13, 24.8, .8); g.fillRect(-14, -9, 28, .7); };

  // chandelier, hung at 0,0; candle places are shared with move
  const CN = []; for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + .3; CN.push([Math.cos(a) * 14, 33 + Math.sin(a) * -2.4, Math.sin(a)]); } for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + .16; CN.push([Math.cos(a) * 29, 49 - Math.sin(a) * 4.4, Math.sin(a)]); }
  const chand = (g, k, c) => {
    const D = k.mix(c.ink, c.gold, .4), G = c.gold, H = c.goldHi, cr = k.mix(c.air, "#ffffff", .35, .9);
    g.strokeStyle = D; g.lineWidth = .9; for (let y = -8; y < 14; y += 2.6) { g.beginPath(); g.ellipse(0, y, .8, 1.5, 0, 0, 7); g.stroke(); }
    const beads = (x0, y0, x1, y1, sag, n, s) => { for (let i = 0; i <= n; i++) { const f = i / n, x = x0 + (x1 - x0) * f, y = y0 + (y1 - y0) * f + sag * 4 * f * (1 - f); g.fillStyle = i % 3 ? k.col(c.air, .75) : cr; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); } };
    const arm = (n) => { g.strokeStyle = n[2] > 0 ? D : G; g.lineWidth = 1.1; const up = n[1] < 40 ? 28 : 47; g.beginPath(); g.moveTo(0, up + 4); g.bezierCurveTo(n[0] * .35, up + 13, n[0] * .9, n[1] + 8, n[0], n[1]); g.stroke(); };
    CN.filter((n) => n[2] > 0).forEach(arm);
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; beads(Math.cos(a) * 3.6, 16, Math.cos(a) * 14, 33 - Math.sin(a) * 2.4, 3.4, 12, .5); beads(Math.cos(a) * 14, 34 - Math.sin(a) * 2.4, Math.cos(a) * 27, 49 - Math.sin(a) * 4.2, 3, 12, .52); }
    // glass basket below
    for (let i = 0; i < 14; i++) { const x = Math.cos(i / 14 * Math.PI) * 19; beads(x, 51, x * .1, 63, Math.abs(x) * .16, 13, .55); }
    g.fillStyle = G; for (const s of [[18, 3.4, 1.6], [22, 1.6, 2.6], [27, 2.8, 2], [31, 1.7, 3], [38, 2.6, 3], [43, 1.6, 3], [47, 3.6, 2.2]]) { g.beginPath(); g.ellipse(0, s[0], s[1], s[2], 0, 0, 7); g.fill(); } g.fillRect(-.9, 14, 1.8, 36); g.fillStyle = H; g.fillRect(-.9, 16, .6, 32); g.fillStyle = G; g.beginPath(); g.moveTo(-5, 17); g.lineTo(5, 17); g.lineTo(6.4, 13); g.lineTo(3, 15); g.lineTo(0, 12); g.lineTo(-3, 15); g.lineTo(-6.4, 13); g.fill();
    for (const v of [[14, 33, 2.4], [28, 49.6, 4.4], [19.4, 51.6, 2.6]]) { g.strokeStyle = D; g.lineWidth = 1.6; g.beginPath(); g.ellipse(0, v[1], v[0], v[2], 0, 0, 7); g.stroke(); g.strokeStyle = H; g.lineWidth = .6; g.beginPath(); g.ellipse(0, v[1] - .3, v[0], v[2], 0, .1, 3); g.stroke(); }
    CN.filter((n) => n[2] <= 0).forEach(arm);
    for (let i = 0; i < 26; i++) { const a = i / 26 * TAU, x = Math.cos(a) * 28, y = 50.6 - Math.sin(a) * 4.4; g.fillStyle = i % 2 ? cr : k.col(c.air, .6); poly(g, [x, y, x + .8, y + 2.2, x, y + 4, x - .8, y + 2.2]); }
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, x = Math.cos(a) * 14, y = 34 - Math.sin(a) * 2.4; g.fillStyle = cr; poly(g, [x, y, x + .6, y + 1.6, x, y + 3, x - .6, y + 1.6]); }
    CN.forEach((n) => { g.fillStyle = G; g.beginPath(); g.ellipse(n[0], n[1], 2.1, .9, 0, 0, 7); g.fill(); g.fillStyle = c.paper; g.fillRect(n[0] - .65, n[1] - 5, 1.3, 5); g.fillStyle = k.col(c.ink, .3); g.fillRect(n[0] + .15, n[1] - 5, .5, 5); });
    g.fillStyle = cr; g.beginPath(); g.arc(0, 64, 1.7, 0, 7); g.fill(); poly(g, [0, 64, 1.2, 67, 0, 70, -1.2, 67]);
  };

  // folding net of light, tiles in both directions
  const net = (n, seed) => { const c = document.createElement("canvas"); c.width = c.height = n; const g = c.getContext("2d"), D = g.createImageData(n, n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const px = x / n * TAU - 250, py = y / n * TAU - 250; let i = px, j = py, s = 1; for (let m = 0; m < 4; m++) { const T = seed * (1 - 3.5 / (m + 1)), a = px + Math.cos(T - i) + Math.sin(T + j), b = py + Math.sin(T - j) + Math.cos(T + i); i = a; j = b; s += 1 / Math.hypot(px / (Math.sin(i + T) / .005), py / (Math.cos(j + T) / .005)); } s = 1.17 - Math.pow(s / 4, 1.4); const v = Math.pow(Math.abs(s), 8), o = (y * n + x) * 4; D.data[o] = D.data[o + 1] = D.data[o + 2] = 255; D.data[o + 3] = Math.min(255, 26 + v * 255); } g.putImageData(D, 0, 0); return c; };

  const get = (g, W, H, u, k) => {
    const key = W + "|" + H + "|" + u; if (S && S.key === key) return S;
    const w = W / u, h = H / u, q = Math.min(2, 2.6 / Math.sqrt(u) * (w > 500 ? .72 : 1)) * u, fx = Math.round(w * .37), s = { key, w, h, q, fx, at: -1 }; S = s;
    s.room = P.map((c, i) => make(w, FL + 3, q, (o) => room(o, k, w, fx, i))); s.now = make(w, FL + 3, q); s.floor = make(w, 80, q, (o) => { o.translate(0, -110); floor(o, k, w, fx, h); });
    s.ob = []; s.set = []; const kinds = new Map(); const add = (f, x, z, l, r, t) => { if (x < -20 || x > w + 20) return; const e = { x, z, l: l * z, t: t * z, w: (l + r) * z, h: t * z }; const id = f.name + z; let v = kinds.get(id); if (!v) { v = { sp: P.map((c) => make(e.w, e.h, q, (o) => { o.translate(e.l, e.t); o.scale(z, z); f(o, k, c); })), now: make(e.w, e.h, q) }; kinds.set(id, v); s.set.push(v); } e.now = v.now; s.ob.push(e); };
    if (w > 500) { add(table, fx - 176, 1.3, 17, 17, 34); add(chair, fx - 210, 1.36, 8, 8, 26); add(chair, fx - 143, 1.4, 8, 8, 26); add(table, fx + 318, 1.3, 17, 17, 34); add(chair, fx + 284, 1.4, 8, 8, 26); add(chair, fx + 352, 1.36, 8, 8, 26); }
    add(harp, fx - 84, 1.42, 15, 15, 46); add(chair, fx - 62, 1.36, 8, 8, 26); add(sofa, fx + 130, 1.55, 24, 24, 31); add(gramo, fx + 80, 1.56, 12, 11, 44); add(chair, fx + 184, 1.4, 8, 8, 26); add(column, w - 9, 2.05, 15, 15, 90); add(column, w > 500 ? 12 : 2, 2.05, 15, 15, 90);
    s.ch = [[fx, 1.0, 5]]; if (w > 500) s.ch.push([fx + 235, .72, 14], [fx - 200, .72, 14], [fx + 420, .72, 14]); s.ch = s.ch.filter((c) => c[0] > 20 && c[0] < w - 20); s.cs = P.map((c) => make(76, 84, q, (o) => { o.translate(38, 10); chand(o, k, c); }));  s.cn = make(76, 84, q);
    s.flame = make(16, 16, q, (o) => { k.glow(o, 8, 8, 8, "#ffb84a", .75); k.glow(o, 8, 8, 3, "#fff2c4", .9); }); s.star = make(12, 12, q, (o) => { k.glow(o, 6, 6, 3, "#ffffff", .9); o.fillStyle = "rgba(255,255,255,.85)"; poly(o, [6, 0, 6.4, 6, 6, 12, 5.6, 6]); poly(o, [0, 6, 6, 5.6, 12, 6, 6, 6.4]); });
    s.warm = make(120, 120, 1, (o) => k.glow(o, 60, 60, 60, "#ffc25e", .6));
    // shafts: from the upper windows down to the right, wider and softer as they come nearer
    const B = bays(w, fx); s.sh = ["#aeeade", "#ffd98a"].map((cc) => make(w, h, 1, (o) => { o.globalCompositeOperation = "lighter"; B.forEach((b) => { if (b.mirror) return; const n = b.door ? 20 : 13; for (let j = 0; j < 5; j++) { const e = n * (1 - j * .16), x = b.x; o.fillStyle = lin(o, x, 50, x + 48, 160, [[0, k.col(cc, 0)], [.18, k.col(cc, b.door ? .025 : .06)], [1, k.col(cc, 0)]]); poly(o, [x - e, 50, x + e, 46, x + 50 + e * 1.8, 165, x + 40 - e * 1.7, 165]); } }); }));
    // light net: only on masonry, brightest high up
    const n1 = net(128, 1.3), n2 = net(128, 7.9); s.net = make(w, 118, .6); const ng = s.net.getContext("2d"); s.p1 = ng.createPattern(n1, "repeat"); s.p2 = ng.createPattern(n2, "repeat");
    s.mask = make(w, 118, 1, (o) => { o.fillStyle = lin(o, 0, 0, 0, 118, [[0, "rgba(0,0,0,.95)"], [.4, "rgba(0,0,0,.8)"], [1, "rgba(0,0,0,.6)"]]); o.fillRect(0, 0, w, 118); o.globalCompositeOperation = "destination-out"; B.forEach((b) => { arch(o, b.x, b.door ? 23 : 16.5, b.door ? 39 : 45, 118); o.fillStyle = b.mirror ? "rgba(0,0,0,.4)" : "#000"; o.fill(); }); });
    s.vig = make(w, h, 1, (o) => { const e = Math.min(90, w * .2); o.fillStyle = lin(o, 0, 0, e, 0, [[0, "rgba(5,20,24,.5)"], [1, "rgba(5,20,24,0)"]]); o.fillRect(0, 0, e, h); o.fillStyle = lin(o, w, 0, w - e, 0, [[0, "rgba(5,20,24,.5)"], [1, "rgba(5,20,24,0)"]]); o.fillRect(w - e, 0, e, h); o.fillStyle = lin(o, 0, h - 34, 0, h, [[0, "rgba(5,24,28,0)"], [1, "rgba(5,24,28,.5)"]]); o.fillRect(0, h - 34, w, 34); });
    const r = k.rng(9); s.gl = []; for (let i = 0; i < 46 + w / 10; i++) { const z = 1.02 + r() * r() * 1.6, near = i < 30; s.gl.push([near ? fx + (r() + r() - 1) * 20 * z : r() * w, z, r() * 7, 2 + r() * 5, near]); }
    s.dr = []; for (let i = 0; i < Math.max(4, w / 100); i++) s.dr.push([w > 500 ? (i + .2 + r() * .6) / Math.ceil(w / 100) * w : [fx - 40, fx + 52, fx + 178, fx - 108][i], 1.35 + r() * .8, i * 1.5 % 4, r()]);
    return s;
  };
  const A = (k, p) => ({ a: k.ease((p - .05) / .36), b: k.ease((p - .54) / .3) });
  const melt = (dst, sp, m) => { const g = dst.getContext("2d"); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, dst.width, dst.height); if (m.b < 1) { if (m.a < 1) g.drawImage(sp[0], 0, 0); if (m.a > 0) { g.globalAlpha = m.a; g.drawImage(sp[1], 0, 0); } } if (m.b > 0) { g.globalAlpha = m.b; g.drawImage(sp[2], 0, 0); } g.restore(); };

  SC["come-as-you-are"] = {
    cd: "nirvana-nevermind", song: /^come as you are/i,
    back(g, W, H, u, k) { const s = get(g, W, H, u, k); g.fillStyle = "#12343c"; g.fillRect(0, 0, W, H); g.drawImage(s.room[0], 0, 0, W, (FL + 3) * u); },
    move(g, W, H, u, k, t, p) {
      const s = get(g, W, H, u, k), { w, h, q, fx } = s; p = k.cl(p, 0, 1); const Z = Math.round(p * 500), m = A(k, Z / 500);
      if (s.at !== Z) { s.at = Z; melt(s.now, s.room, m); s.set.forEach((o) => melt(o.now, o.sp, m)); melt(s.cn, s.cs, m); }
      const c3 = (a, b, c, al) => { const x = m.b > 0 ? [b, c, m.b] : [a, b, m.a]; return k.mix(x[0], x[1], x[2], al); };
      // the water climbs to the middle of the song, then runs out through the doors
      const d = .4 + .5 * k.ease((p - .04) / .46) - .74 * k.ease((p - .56) / .4), wl = (z) => EY + (34 - 14 * d) * z, yw = wl(1);
      g.save(); g.scale(u, u); g.drawImage(s.now, 0, 0, w, FL + 3);

      // light thrown up by the water
      const ng = s.net.getContext("2d"), nh = 118, pat = (pt, x, y, zx, zy) => { ng.save(); ng.translate(x, y); ng.scale(zx, zy); ng.fillStyle = pt; ng.fillRect(-x / zx, -y / zy, w / zx + 1, nh / zy + 1); ng.restore(); };
      ng.globalCompositeOperation = "copy"; ng.fillStyle = "#000"; ng.clearRect(0, 0, w, nh); ng.globalCompositeOperation = "source-over";
      pat(s.p1, Math.sin(t * .21) * 14 + t * 2.2 % 102.4 - 102.4, Math.sin(t * .33) * 5 - 20, .8, .52); ng.globalCompositeOperation = "lighter"; ng.globalAlpha = .7; pat(s.p2, Math.sin(t * .17 + 2) * 16 - (t * 1.7 % 121.6), Math.cos(t * .29) * 6 - 30, .95, .6); ng.globalAlpha = 1;
      ng.globalCompositeOperation = "destination-in"; ng.drawImage(s.mask, 0, 0, w, nh); ng.globalCompositeOperation = "source-in"; ng.fillStyle = c3("#7fd8cc", "#dcfff0", "#ffe09a"); ng.fillRect(0, 0, w, nh); ng.globalCompositeOperation = "source-over";
      const br = .9 + .1 * Math.sin(t * Math.PI / 2); g.globalCompositeOperation = "lighter"; g.globalAlpha = (.3 + .32 * m.a * (1 - m.b) + .1 * m.b) * br; g.drawImage(s.net, 0, 0, w, 118); g.globalAlpha = 1; g.globalCompositeOperation = "source-over";

      // water: colour, floor below, then the room upside down in thin sliding bands
      g.fillStyle = lin(g, 0, yw, 0, h, [[0, c3("#2a5f66", "#6fb9ab", "#a08c54")], [.4, c3("#143f49", "#2f7f7c", "#50664f")], [1, c3("#0b2832", "#17545a", "#1f3f3c")]]); g.fillRect(0, yw, w, h - yw);
      const fa = k.cl(.07 + .1 * m.a + .22 * m.b - .1 * d, .03, .4);
      for (let y = yw, i = 0; y < h; i++) { const z = (y - EY) / (yw - EY), e = (.7 + z * .3) * (w > 500 ? 1.3 : 1), am = (z - .92) * .85, dx = am * (Math.sin(y * .95 / z + t * 1.5) + .6 * Math.sin(y * .47 - t * 1.05 + 2) + .5 * Math.sin(y * 2.3 / z + t * 2.3)), sy = yw - (y - yw) - e + Math.sin(y * 1.25 / z - t * 1.9) * am * .6;
        const fn = w > 500 ? 2 : 1; if (i % fn === 0) { g.globalAlpha = fa; g.drawImage(s.floor, 0, (y - 110 - 14 * d * (z - 1) * .4) * q, s.floor.width, e * fn * q, dx * 1.6, y, w, e * fn + .3); }
        if (sy > 0) { g.globalAlpha = k.cl(.94 - (z - 1) * .3, 0, 1); g.drawImage(s.now, 0, sy * q, s.now.width, e * q, dx - 3, y, w + 6, e + .25); } y += e; }
      g.globalAlpha = 1; g.fillStyle = c3("#bfe9df", "#ffffff", "#fff0c0", .5); g.fillRect(0, yw - .3, w, .6);

      // long slow swell lines
      for (let i = 0; i < 9; i++) { const f = fr(i / 9 + t * .012), z = 1.05 + f * f * 1.7, y = wl(z), al = Math.sin(f * Math.PI) * .2; g.strokeStyle = c3("#a5ddd2", "#f0fff6", "#ffe7ae", al); g.lineWidth = .35 * z; g.beginPath(); for (let x = -10; x <= w + 24; x += 24) { const v = y + Math.sin(x * .021 + i * 2.4 + t * .5) * .9 * z; x < 0 ? g.moveTo(x, v) : g.lineTo(x, v); } g.stroke(); }
      g.fillStyle = c3("#d5fff2", "#ffffff", "#fff3c4"); s.gl.forEach((o) => { const v = Math.sin(t * 1.7 + o[2] * 3), a = v * v * v * (o[4] ? .85 : .4) * (.55 + .45 * m.a); if (a < .04) return; g.globalAlpha = Math.min(1, a); const l = o[3] * o[1] * .8; g.fillRect(o[0] - l / 2 + Math.sin(t * .6 + o[2]) * 2, wl(o[1]), l, .32 * o[1]); }); g.globalAlpha = 1;

      // small far chandeliers, then the great one: hardly swinging
      for (let i = s.ch.length - 1; i >= 0; i--) { const c = s.ch[i], z = c[1], sw = .014 * Math.sin(t * .8 + i * 2); g.save(); g.translate(c[0], c[2]); g.rotate(sw); g.scale(z, z); g.drawImage(s.cn, -38, -10, 76, 84);
        let sum = 0; g.globalCompositeOperation = "lighter"; CN.forEach((n, j) => { const a = k.ease((p - .5 - ((j * 7) % 15) * .017 - i * .02) / .05); if (a <= 0) return; sum += a; const f = 1 + .1 * Math.sin(t * 7 + j * 2.1) + .06 * Math.sin(t * 11.3 + j); g.globalAlpha = k.cl(a * (.62 + .1 * Math.sin(t * 5 + j * 3)), 0, 1); g.drawImage(s.flame, n[0] - 8 * f, n[1] - 14.4 - (f - 1) * 6, 16 * f, 16 * f); });
        if (sum > 0) { g.globalAlpha = sum / 15 * .32; g.drawImage(s.warm, -60, -18, 120, 120); }
        // cut glass catches the light
        for (let j = 0; j < 9; j++) { const v = Math.sin(t * (.9 + j * .13) + j * 2.4), a = v > .75 ? (v - .75) * 3.4 : 0; if (!a) continue; const x = Math.cos(j * 2.4) * (j % 2 ? 27 : 15), y = j % 2 ? 53 + Math.sin(j) * 3 : 57 - Math.abs(x) * .2; g.globalAlpha = k.cl(a * (.5 + .4 * m.a), 0, 1); g.drawImage(s.star, x - 4, y - 4, 8, 8); }
        g.restore();
        if (sum > 0) { g.save(); g.globalCompositeOperation = "lighter"; const y0 = wl(1.25 * z); for (let j = 0; j < 14; j++) { const y = y0 + j * 3.4; if (y > h) break; g.fillStyle = k.col("#ffcf73", sum / 15 * .2 * (1 - j / 16)); const l = (20 + 12 * Math.sin(j * 1.9 + t * 1.6)) * z; g.fillRect(c[0] - l / 2 + Math.sin(j * 2.3 - t * 1.2) * 3, y, l, 1.3); } g.restore(); } }

      // furniture: cut at its own waterline, mirrored below it
      const stand = (o) => { const yl = wl(o.z), top = EY + 34 * o.z - o.h, vis = yl - top, c = o.now, X = o.x - o.l; g.drawImage(c, 0, 0, c.width, vis * q, X, top, o.w, vis); const n = o.z > 2 ? 2.4 : w > 500 ? 2 : 1.2; for (let y = 0; y < vis && yl + y < h; y += n) { const sy = vis - y - n; if (sy < 0) break; g.globalAlpha = k.cl(.62 - y / vis * .3, 0, 1); g.drawImage(c, 0, sy * q, c.width, n * q, X + Math.sin(y * .55 - t * 1.6 + o.x) * (.25 + y * .03), yl + y, o.w, n + .2); } g.globalAlpha = 1; g.strokeStyle = c3("#bfe9df", "#ffffff", "#fff0c0", .35); g.lineWidth = .5; g.beginPath(); g.ellipse(o.x, yl + .3, o.w * .46 + Math.sin(t * 1.3 + o.x) * .8, 1 * o.z, 0, 0, 7); g.stroke(); };
      s.ob.forEach((o) => { if (o.z < 2) stand(o); });

      // drips: fall from the ceiling every other bar, each leaves widening rings
      s.dr.forEach((o) => { const T = ((t + o[2]) % 4 + 4) % 4, yl = wl(o[1]), x = o[0]; if (T < .6) { const f = T / .6, y = 26 + (yl - 26) * f * f; g.fillStyle = c3("#cdf5ea", "#ffffff", "#fff2c8", .8); g.fillRect(x - .4, y - 1 - 5 * f, .8, 1.5 + 5 * f); } else { const e = T - .6; if (e < .35) { const j = Math.sin(e / .35 * Math.PI); g.fillStyle = c3("#cdf5ea", "#ffffff", "#fff2c8", .8); g.fillRect(x - .4, yl - 6 * j, .8, 6 * j); g.fillRect(x - 2.4 - e * 6, yl - 4 * j, .8, .8); g.fillRect(x + 2 + e * 7, yl - 3.4 * j, .8, .8); } for (let j = 0; j < 4; j++) { const v = e - j * .3; if (v <= 0) continue; const f = v / 3.4, R = (2 + 24 * Math.sqrt(f)) * o[1] * .72; g.strokeStyle = c3("#c4f3e7", "#ffffff", "#fff0c0", Math.pow(1 - f, 1.6) * .62); g.lineWidth = .75 * (1 - f * .5); g.beginPath(); g.ellipse(x, yl, R, R * .25, 0, 0, 7); g.stroke(); } } });

      // lost sheets of music lie on the water
      for (let i = 0; i < 5; i++) { const x = fx + 62 + i * 19 + Math.sin(t * .1 + i * 2) * 5, z = 1.75 + .24 * Math.sin(i * 2.7), y = wl(z) + Math.sin(t * .9 + i) * .4, a = i * 1.3 + Math.sin(t * .13 + i) * .3; g.save(); g.translate(x, y); g.scale(1, .3); g.rotate(a); g.fillStyle = c3("#6f9d98", "#c5e0d2", "#d9c48d", .85); g.fillRect(-3.4, -4.6, 6.8, 9.2); g.strokeStyle = c3("#2b5a5c", "#4b857e", "#7c6a3e", .55); g.lineWidth = .5; g.beginPath(); for (let j = -3; j < 4; j += 1.5) { g.moveTo(-2.5, j); g.lineTo(2.5, j); } g.stroke(); g.restore(); }

      // the paper boat: from the near water, under the chandelier, out through the doors
      const z = 2.05 * Math.pow(.42, k.cl((p - .02) / .96, 0, 1) * .98 + .02 * Math.sin(t * .2)) + .02, bx = fx + ((p < .9 ? Math.sin((1 - p) * 4.6) * 30 * (.9 - p) * 1.1 : 0) - 15 * (1 - p) * (1 - p)) * z + Math.sin(t * .35) * 1.6 * z, by = wl(z) + Math.sin(t * 1.4) * .35 * z, R = Math.sin(t * 1.1) * .06;
      g.save(); g.translate(bx, by); g.scale(z * .92, z * .92);
      g.strokeStyle = c3("#c4f3e7", "#ffffff", "#fff0c0", .4); g.lineWidth = .4; for (let i = 1; i < 4; i++) { const f = fr(i / 3 + t * .22); g.globalAlpha = 1 - f; g.beginPath(); g.ellipse(0, .4, 8 + f * 11, 1.2 + f * 2.6, 0, 0, 7); g.stroke(); } g.globalAlpha = 1;
      const boat = (al, f) => { const L = c3("#e4f5ec", "#fdfff6", "#fffbea", al), M2 = c3("#9cc9c2", "#86bdb4", "#b98248", al), Dk = c3("#5f938f", "#3f7f7e", "#6b4d28", al); g.save(); g.scale(1, f); g.rotate(R * f); g.fillStyle = M2; poly(g, [-4.4, -3.6, 0, -9.6, 0, -2]); g.fillStyle = L; poly(g, [0, -9.6, 4.4, -3.6, 0, -2]); g.fillStyle = Dk; poly(g, [-9, -4.4, 0, -2.8, 9, -4.4, 4, -1.6, -4, -1.6]); g.fillStyle = L; poly(g, [-9, -4.4, 0, -2.7, 0, .5, -5.4, .5]); g.fillStyle = M2; poly(g, [9, -4.4, 0, -2.7, 0, .5, 5.4, .5]); g.restore(); };
      boat(.35, -.9); g.fillStyle = c3("#0b2832", "#17545a", "#4a4a30", .4); g.beginPath(); g.ellipse(0, .6, 6, .9, 0, 0, 7); g.fill(); boat(1, 1); g.restore();

      // shafts of light and slow dust in them
      g.globalCompositeOperation = "lighter"; const sh = .82 + .18 * Math.sin(t * .4); g.globalAlpha = k.cl((.22 + .6 * m.a) * (1 - m.b) * sh, 0, 1); g.drawImage(s.sh[0], 0, 0, w, h); if (m.b > 0) { g.globalAlpha = m.b * .85 * sh; g.drawImage(s.sh[1], 0, 0, w, h); } g.globalCompositeOperation = "source-over";
      g.fillStyle = c3("#c4f3e7", "#ffffff", "#ffeab4"); for (let i = 0; i < w / 13; i++) { const x = fr((i * 61.8 + t * (1 + i % 3)) / w) * w, y = 42 + (i * 37.7 + Math.sin(t * .2 + i) * 9) % 80; g.globalAlpha = (.12 + .26 * Math.pow(Math.sin(t * .5 + i * 1.7), 2)) * (.5 + .5 * m.a); g.fillRect(x, y, .8, .8); } g.globalAlpha = 1;

      s.ob.forEach((o) => { if (o.z >= 2) stand(o); }); g.drawImage(s.vig, 0, 0, w, h); g.restore();
    }
  };
}
