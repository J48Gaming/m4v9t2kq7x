// Original drawing; no cover art, logos, characters or lyrics.
{
  // lengths are in units of u: the scene scales the canvas first. HX,HY = where the hole hangs, in group units (group = the 390 wide phone picture)
  let S = null, HOLE = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const poly = (g, c, a) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.fill(); };
  const ell = (g, c, x, y, a, b) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); };
  const SI = Math.sin(1.396), CI = Math.cos(1.396), HX = 264, ROLL = -.2;
  // where light from disc radius r, angle f lands on the picture (light bending round a hole; units of its mass; f = PI/2 is the near side)
  const pt = (r, f) => { const x = Math.cos(f), s = Math.sin(f), cp = SI * s, sp = Math.sqrt(Math.max(1e-6, 1 - cp * cp)), e = 1 - 2 / r, ca = 1 - (1 - cp) * e, b = r * Math.sqrt(Math.max(0, 1 - ca * ca)) / Math.sqrt(e) / sp; return [b * x, b * s * CI]; };
  const heat = [[5.6, "#000000"], [6, "#ffd9a0"], [7, "#ffe6b4"], [8.6, "#ffae4c"], [10.8, "#f8742a"], [13.4, "#d8432c"], [15.6, "#7a1f58"], [18.4, "#1c0a34"], [19.4, "#000000"]];
  const tint = (k, r, m) => { let i = 0; while (i < heat.length - 2 && heat[i + 1][0] < r) i++; const a = heat[i], b = heat[i + 1], n = (s, j) => parseInt(s.slice(j, j + 2), 16), f = k.cl((r - a[0]) / (b[0] - a[0]), 0, 1); return "rgb(" + [1, 3, 5].map((j) => Math.round(Math.min(255, (n(a[1], j) * (1 - f) + n(b[1], j) * f) * m))) + ")"; };
  const hole = (k) => {
    const q = 16, w = 40, h = 24, cx = 20, cy = 14.5, N = 132, R = 40, rnd = k.rng(5), band = []; for (let i = 0; i <= R; i++) band.push(.68 + rnd() * .36);
    const disc = make(w, h, q, (g) => {
      g.fillStyle = "#000"; g.fillRect(0, 0, w, h); g.translate(cx, cy);
      // light that went once round: thin ring, strongest underneath
      [[5.72, .5, "#7a2c1c"], [5.5, .3, "#e07a34"], [5.32, .15, "#ffe6b8"]].forEach((a) => { g.strokeStyle = a[2]; g.lineWidth = a[1]; g.beginPath(); g.arc(0, 0, a[0], 0, 7); g.stroke(); });
      const ang = (j) => { const s = j / N * 2 - 1; return -Math.PI / 2 + Math.sign(s) * Math.pow(Math.abs(s), 1.5) * Math.PI; };
      const order = []; for (let j = 0; j < N; j++) order.push(j); order.sort((a, b) => Math.sin(ang(a + .5)) - Math.sin(ang(b + .5)));
      order.forEach((j) => { const f0 = ang(j) - .004, f1 = ang(j + 1) + .012, fm = ang(j + .5), dop = Math.pow(1 - .3 * Math.cos(fm), 1.5) * .9;
        for (let i = R - 1; i >= 0; i--) { const r0 = 5.7 + i * 13.7 / R, r1 = r0 + 13.7 / R + .1, a = pt(r0, f0), b = pt(r1, f0), c = pt(r1, f1), d = pt(r0, f1); g.fillStyle = tint(k, r0 + .17, dop * band[i]); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(c[0], c[1]); g.lineTo(d[0], d[1]); g.fill(); } });
    });
    // bloom: the same picture made tiny, then stretched soft; edges faded so no box shows
    const step = (src, W, H) => { const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(src, 0, 0, W, H); return c; };
    const pad = make(80, 56, 2, (g) => { g.fillStyle = "#000"; g.fillRect(0, 0, 80, 56); g.drawImage(step(step(disc, 240, 144), 80, 48), 20, 13.5, w, h); });
    const t1 = step(step(pad, 40, 28), 20, 14), bloom = make(80, 56, 3, (g) => { g.imageSmoothingQuality = "high"; g.fillStyle = "#000"; g.fillRect(0, 0, 80, 56); g.globalCompositeOperation = "lighter"; for (let i = 0; i < 12; i++) { g.globalAlpha = .1; g.drawImage(t1, Math.cos(i * .524) * 2.6, Math.sin(i * .524) * 2.6, 80, 56); } });
    const soft = make(64, 64, 2, (g) => { const a = g.createRadialGradient(32, 32, 0, 32, 32, 32); [[0, 1], [.2, .62], [.45, .25], [.72, .06], [1, 0]].forEach((s) => a.addColorStop(s[0], k.col("#ff7a34", s[1]))); g.fillStyle = a; g.fillRect(0, 0, 64, 64); });
    // black becomes clear, so the sky behind keeps showing
    [disc, bloom].forEach((c) => { const g = c.getContext("2d"), I = g.getImageData(0, 0, c.width, c.height), d = I.data, lo = c === bloom ? 5 : 0; for (let i = 0; i < d.length; i += 4) { const m = Math.max(d[i], d[i + 1], d[i + 2]), a = Math.max(0, m - lo); if (!a) { d[i + 3] = 0; continue; } const f = 255 / m; d[i] *= f; d[i + 1] *= f; d[i + 2] *= f; d[i + 3] = a; } g.putImageData(I, 0, 0); });
    return { disc, bloom, soft };
  };
  // everything that stands on the ground, L = 0 by starlight, L = 1 by the light of the disc
  const land = (g, k, w, h, L) => {
    const ox = (w - 390) / 2, by = h - 22, c = (a, b) => L ? b : a, x0 = -ox, x1 = 390 + ox, side = (x) => x < HX ? 1 : -1;
    const lin = (ya, yb, a, b) => { const q = g.createLinearGradient(0, ya, 0, yb); q.addColorStop(0, a); q.addColorStop(1, b); return q; };
    g.save(); g.translate(ox, 0);
    // ridges, each with facets turned to the light and mist at its foot
    const ridge = (seed, base, amp, st, body, foot, face, fa) => { const r = k.rng(seed), P = [];
      for (let x = -330, up = 0; x < 740; x += st * (.5 + r() * .8), up ^= 1) P.push([x, base - (up ? amp * (.45 + r() * .55) : amp * r() * .3)]);
      g.fillStyle = lin(base - amp, base + 16, body, foot); g.beginPath(); g.moveTo(-340, h); P.forEach((p) => g.lineTo(p[0], p[1])); g.lineTo(750, h); g.fill();
      for (let i = 1; i < P.length - 1; i++) if (P[i][1] < P[i - 1][1] && P[i][1] < P[i + 1][1]) { const s = side(P[i][0]), n = s > 0 ? P[i + 1] : P[i - 1], p = P[i], dx = n[0] - p[0], dy = n[1] - p[1];
        g.globalAlpha = fa; poly(g, face, [p[0], p[1], p[0] + dx * .5, p[1] + dy * .5, n[0], n[1], p[0] + dx * .62, p[1] + dy + 3, p[0] + dx * .42, p[1] + dy * .72, p[0] + dx * .12, p[1] + dy * .9]); g.globalAlpha = fa * .5; poly(g, face, [p[0], p[1], p[0] - dx * .12, p[1] + dy * .4, p[0] + dx * .1, p[1] + dy * .6]); }
      g.globalAlpha = 1; return P; };
    ridge(11, by - 32, 26, 30, c("#31204f", "#8a4058"), c("#4a2c62", "#d0704e"), c("#46306a", "#f09a5c"), .55);
    const mid = ridge(29, by - 20, 24, 38, c("#1f1539", "#532747"), c("#34204f", "#94484f"), c("#33235a", "#cc6a48"), .5);
    // small far observatories on the middle ridge
    mid.forEach((p, i) => { if (i % 4 !== 1 || p[0] < 60 || Math.abs(p[0] - HX) < 34 || Math.abs(p[0] - 150) < 34) { if (!(i % 4 === 1 && p[0] < -60)) return; } const x = p[0], y = p[1] + 1.6, s = side(x); poly(g, c("#241843", "#5c2b48"), [x - 6, y, x + 6, y, x + 15, y + 11, x - 15, y + 11]); g.fillStyle = c("#150d29", "#33172f"); g.fillRect(x - 4, y - 5, 8, 5.4); g.beginPath(); g.arc(x, y - 5, 4.4, Math.PI, 0); g.fill(); g.strokeStyle = c("#6a5790", "#ffb878"); g.lineWidth = .7; g.beginPath(); g.arc(x, y - 5, 4.1, s > 0 ? -1.4 : -3, s > 0 ? -.1 : -1.7); g.stroke(); g.fillStyle = "#ffd28a"; g.fillRect(x - .6, y - 8.8, 1.2, 3); g.fillRect(x - 2.6, y - 2.8, 1, 1.4); });
    ridge(47, by - 8, 14, 26, c("#140d28", "#2d1733"), c("#1a1132", "#46223c"), c("#21163e", "#7a3a40"), .5);
    // terrace floor: slabs running to a point under the hole
    g.fillStyle = lin(by - 7, h, c("#2c2148", "#8a4c48"), c("#0f0a1d", "#25122a")); g.fillRect(x0, by - 7, w, h - by + 7);
    g.strokeStyle = c("#1a1231", "#4a2438"); g.lineWidth = .7; g.beginPath(); for (let i = -40; i <= 40; i++) { g.moveTo(HX + i * 17, by - 7); g.lineTo(HX + i * 42, h); } [by - 3.4, by + 2, by + 10].forEach((y) => { g.moveTo(x0, y); g.lineTo(x1, y); }); g.stroke();
    if (L) { const q = g.createRadialGradient(HX, by - 6, 0, HX, by - 6, 120); q.addColorStop(0, k.col("#ffb070", .5)); q.addColorStop(1, k.col("#ffb070", 0)); g.fillStyle = q; g.fillRect(x0, by - 7, w, 29); }
    // balustrade
    const st = c("#43355f", "#9a5a50"), sd = c("#281d42", "#54293e"), hi = c("#76659c", "#ffc084"), rt = by - 24;
    for (let x = -308; x < 700; x += 7) { const s = side(x); g.fillStyle = sd; g.fillRect(x - .9, rt + 3, 1.8, 14); ell(g, sd, x, rt + 11.6, 2.1, 3.6); g.fillStyle = hi; g.globalAlpha = .55; g.fillRect(x + (s > 0 ? .9 : -1.5), rt + 9.4, .6, 4); g.globalAlpha = 1; }
    g.fillStyle = sd; g.fillRect(x0, rt + 16.4, w, 3); g.fillStyle = st; g.fillRect(x0, rt, w, 3.4); g.fillStyle = hi; g.fillRect(x0, rt - .2, w, .8); g.globalAlpha = .4; g.fillRect(x0, rt + 16.2, w, .6); g.globalAlpha = 1;
    for (let x = -315 + 56; x < 700; x += 77) { const s = side(x); g.fillStyle = st; g.fillRect(x - 4.4, rt - 1.6, 8.8, 21); g.fillStyle = sd; g.fillRect(x - 2.6, rt + 4, 5.2, 11); g.fillStyle = st; g.fillRect(x - 5.6, rt - 3, 11.2, 2.4); ell(g, st, x, rt - 6.4, 3.6, 3.6); g.fillStyle = hi; g.fillRect(x - 5.6, rt - 3.2, 11.2, .6); g.fillRect(x + (s > 0 ? 3.9 : -4.5), rt, .7, 19); g.strokeStyle = hi; g.lineWidth = .9; g.beginPath(); g.arc(x, rt - 6.4, 3.1, s > 0 ? -1.5 : -3.1, s > 0 ? 0 : -1.6); g.stroke(); }
    const shade = (x, y, a, b) => ell(g, "rgba(8,4,18,.55)", x - side(x) * a * .35, y, a, b);
    // observatory with copper dome; its slit is open
    const tower = (x, R, door) => { const s = side(x), top = by - 12 - R * 1.35, y = by + 1;
      shade(x, y, R * 1.45, 3); const q = g.createLinearGradient(x - s * R, 0, x + s * R, 0); q.addColorStop(0, c("#160f2b", "#1f1029")); q.addColorStop(.6, c("#2d2148", "#5e3042")); q.addColorStop(1, c("#4e3f70", "#d07e58")); g.fillStyle = q; g.fillRect(x - R, top, R * 2, y - top);
      g.strokeStyle = c("#1a1230", "#38192f"); g.lineWidth = .5; g.beginPath(); for (let i = 0, yy = top + 8; yy < y; yy += 7, i++) { g.moveTo(x - R, yy); g.lineTo(x + R, yy); for (let xx = -R + (i % 2 ? 6 : 12); xx < R; xx += 12) { g.moveTo(x + xx, yy); g.lineTo(x + xx, Math.min(y, yy + 7)); } } g.stroke();
      const d = g.createRadialGradient(x + s * R * .55, top - R * .6, R * .05, x, top, R * 1.25); d.addColorStop(0, c("#7a6ba0", "#ffcf92")); d.addColorStop(.35, c("#4b3d72", "#c8694e")); d.addColorStop(1, c("#1a1232", "#2a1431")); g.fillStyle = d; g.beginPath(); g.arc(x, top - 2, R + 2, Math.PI, 0); g.fill();
      g.strokeStyle = c("#1d1436", "#4a2037"); g.lineWidth = .6; [-.75, -.4, .4, .75].forEach((m) => { g.beginPath(); g.ellipse(x, top - 2, (R + 2) * Math.abs(m), R + 2, 0, m < 0 ? Math.PI : -Math.PI / 2, m < 0 ? Math.PI * 1.5 : 0); g.stroke(); });
      const e = R * .12; g.fillStyle = "#1a0d1c"; g.beginPath(); g.moveTo(x + s * e, top - 6); g.quadraticCurveTo(x + s * e, top - R * .8, x + s * e * .6, top - R - 3.4); g.lineTo(x + s * e * 3, top - R - 1.4); g.quadraticCurveTo(x + s * e * 4.2, top - R * .7, x + s * e * 4.3, top - 6); g.fill(); g.fillStyle = lin(top - R, top - 6, "#8a4a34", "#ffc877"); g.globalAlpha = .85; g.beginPath(); g.moveTo(x + s * e * 1.4, top - 6); g.quadraticCurveTo(x + s * e * 1.4, top - R * .8, x + s * e, top - R - 1.6); g.lineTo(x + s * e * 2.6, top - R - .4); g.quadraticCurveTo(x + s * e * 3.8, top - R * .7, x + s * e * 3.9, top - 6); g.fill(); g.globalAlpha = 1;
      g.fillStyle = st; g.fillRect(x - R - 3.4, top - 4, R * 2 + 6.8, 4.4); g.fillStyle = hi; g.fillRect(x - R - 3.4, top - 4.2, R * 2 + 6.8, .8); g.fillStyle = sd; g.fillRect(x - R - 1.6, top + .4, R * 2 + 3.2, 1.6); g.fillStyle = st; g.fillRect(x - R - 2, y - 4, R * 2 + 4, 4); g.fillStyle = hi; g.fillRect(x - R - 2, y - 4, R * 2 + 4, .6);
      const dx = x + door, ds = R > 30 ? 1.3 : 1; g.save(); g.translate(dx, y); g.scale(ds, ds); g.translate(-dx, -y); g.fillStyle = st; g.beginPath(); g.moveTo(dx - 8.4, y); g.lineTo(dx - 8.4, y - 23); g.arc(dx, y - 23, 8.4, Math.PI, 0); g.lineTo(dx + 8.4, y); g.fill(); g.fillStyle = lin(y - 30, y, "#ffd994", "#d9793c"); g.beginPath(); g.moveTo(dx - 6, y); g.lineTo(dx - 6, y - 23); g.arc(dx, y - 23, 6, Math.PI, 0); g.lineTo(dx + 6, y); g.fill();
      g.fillStyle = "#6a3328"; g.fillRect(dx - 6, y - 23.4, 12, .8); g.fillRect(dx - .4, y - 29, .8, 6); g.fillRect(dx - 4.6, y - 11, 5, .8); g.fillRect(dx - 4.4, y - 14, 1, 3); g.fillRect(dx - 3, y - 15, 1.2, 4); g.fillRect(dx - 1.4, y - 13.6, 1, 2.6); g.fillRect(dx - 4.2, y - 10, .8, 10); poly(g, "#4a2230", [dx + 2.6, y - 28, dx + 6, y - 23, dx + 6, y, dx + 2.6, y + 1]);
      g.globalCompositeOperation = "lighter"; poly(g, k.col("#ff9a4a", .22), [dx - 6, y, dx + 5, y, dx + 14, y + 13, dx - 10, y + 13]); g.globalCompositeOperation = "source-over"; g.restore(); };
    tower(4, 38, 24); tower(540, 25, -9);
    // clipped cypress in a stone pot
    const cyp = (x, H) => { const s = side(x), y = by + 3; shade(x, y, 10, 2); poly(g, st, [x - 6.4, y - 11, x + 6.4, y - 11, x + 4.4, y, x - 4.4, y]); poly(g, sd, [x - s * 6.4, y - 11, x - s * 1, y - 11, x - s * 1, y, x - s * 4.4, y]); g.fillStyle = hi; g.fillRect(x - 7, y - 12, 14, 1.6);
      const r = k.rng(Math.round(x + 900)); g.fillStyle = c("#120c25", "#1e1026"); g.beginPath(); g.moveTo(x, y - H); g.bezierCurveTo(x + 8, y - H * .6, x + 7.6, y - 18, x + 3, y - 12); g.lineTo(x - 3, y - 12); g.bezierCurveTo(x - 7.6, y - 18, x - 8, y - H * .6, x, y - H); g.fill(); g.lineWidth = .8; for (let i = 0; i < 46; i++) { const m = r(), yy = y - 14 - m * (H - 18), ww = 5.6 * Math.sin(Math.min(1, (1 - m) * 1.5 + .06) * 1.6), q = r(); g.strokeStyle = q > .45 ? c("#2c2149", "#7d4038") : c("#241a40", "#56293a"); g.beginPath(); g.moveTo(x + s * ww * (q * 1.5 - .6), yy); g.lineTo(x + s * ww * (q * 1.4 - .6) - s * .4, yy - 3.4); g.stroke(); } };
    cyp(-66, 58); cyp(-164, 50); cyp(434, 54); cyp(486, 46);
    // armillary sphere on a pedestal
    const br = c("#8a6a5a", "#ffbe6a"), bd = c("#4c3644", "#a8562e"), arm = (x) => { const y = by + 3, cy = y - 36, s = side(x); shade(x, y, 12, 2.2); g.fillStyle = st; g.fillRect(x - 8, y - 3, 16, 3); g.fillRect(x - 5, y - 19, 10, 16); g.fillRect(x - 7, y - 21, 14, 2.6); g.fillStyle = sd; g.fillRect(x + (s > 0 ? -5 : 1), y - 18.4, 4, 15.4); g.fillStyle = hi; g.fillRect(x - 7, y - 21.2, 14, .7); g.fillRect(x - 8, y - 3.2, 16, .6); poly(g, bd, [x - 3, y - 21, x + 3, y - 21, x + .8, y - 25, x - .8, y - 25]);
      g.lineWidth = 1.5; g.strokeStyle = bd; g.beginPath(); g.arc(x, cy, 11, 0, 7); g.stroke(); g.strokeStyle = br; g.lineWidth = .9; g.beginPath(); g.arc(x, cy, 11.3, s > 0 ? -2 : -3.9, s > 0 ? .8 : -1.1); g.stroke(); [[.35, -.5], [.35, .9], [.7, .2]].forEach((e, i) => { g.strokeStyle = i ? bd : br; g.lineWidth = 1; g.beginPath(); g.ellipse(x, cy, 10.8, 10.8 * e[0], e[1], 0, 7); g.stroke(); }); g.strokeStyle = br; g.lineWidth = .7; g.beginPath(); g.moveTo(x - 9, cy + 11); g.lineTo(x + 9, cy - 11); g.stroke(); ell(g, br, x, cy, 2.2, 2.2); };
    arm(346); arm(-114);
    // chart table with lantern, stool
    { const x = 206, y = by + 5; shade(x, y, 21, 2.2); shade(x + 27, y, 6, 1.4); g.strokeStyle = c("#1c122c", "#3c1a2a"); g.lineWidth = 1.5; g.beginPath(); g.moveTo(x - 14, y); g.lineTo(x - 11, y - 14); g.moveTo(x + 14, y); g.lineTo(x + 11, y - 14); g.moveTo(x - 13, y - 5); g.lineTo(x + 13, y - 5); g.moveTo(x + 23, y); g.lineTo(x + 24.6, y - 8); g.moveTo(x + 31, y); g.lineTo(x + 29.4, y - 8); g.stroke(); g.fillStyle = c("#3f2a44", "#8a4838"); g.fillRect(x - 17, y - 16, 34, 2.6); g.fillRect(x + 22, y - 9.4, 10, 2); g.fillStyle = hi; g.fillRect(x - 17, y - 16.2, 34, .6); g.fillRect(x + 22, y - 9.6, 10, .5);
      poly(g, c("#a497b8", "#ffe2b4"), [x - 5, y - 16.4, x + 13, y - 16.4, x + 15, y - 14.6, x + 14.4, y - 11, x + 11.6, y - 14.6, x - 4, y - 14.8]); g.fillStyle = c("#7a6a90", "#d99a6a"); g.fillRect(x + 1, y - 18, 11, 1.8); g.fillStyle = "#2a1626"; g.fillRect(x - 13, y - 17.4, 5.4, 1.4); g.fillRect(x - 12.6, y - 24, 4.6, 1.2); g.fillStyle = "#ffcf80"; g.fillRect(x - 12.2, y - 22.8, 3.8, 5.4); g.fillStyle = "#fff4d2"; g.fillRect(x - 11, y - 21.4, 1.4, 3.6); g.strokeStyle = "#2a1626"; g.lineWidth = .6; g.beginPath(); g.arc(x - 10.3, y - 24.4, 2, Math.PI, 0); g.stroke(); k.glow(g, x - 10.3, y - 20, 17, "#ff9c48", .5); }
    // telescope's stone pier and cast shadow
    { const x = 109, y = by + 5; if (L) { g.globalAlpha = .4; poly(g, "#12081a", [x - 9, y, x + 9, y, x - 34, y + 17, x - 84, y + 17]); g.globalAlpha = 1; } shade(x, y, 19, 2.8); g.fillStyle = st; g.fillRect(x - 14, y - 4, 28, 4); poly(g, st, [x - 7, y - 35, x + 7, y - 35, x + 10, y - 4, x - 10, y - 4]); poly(g, sd, [x - 7, y - 35, x - 1, y - 35, x - 2, y - 4, x - 10, y - 4]); g.fillStyle = hi; g.fillRect(x - 14, y - 4.2, 28, .7); poly(g, hi, [x + 6.2, y - 35, x + 7, y - 35, x + 10, y - 4, x + 9, y - 4]); g.fillStyle = st; g.fillRect(x - 9, y - 37.6, 18, 3); g.fillStyle = hi; g.fillRect(x - 9, y - 37.8, 18, .7); }
    // near dark leaves frame the corners
    const leaf = (x, s, n) => { const r = k.rng(Math.round(x * 3 + 4000)); for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + s * (r() * 1.25 - .15), l = 16 + r() * 24, bx = x + (r() - .5) * 24, ex = bx + Math.cos(a) * l, ey = h + 2 + Math.sin(a) * l, nx = -Math.sin(a) * 2.2, ny = Math.cos(a) * 2.2, mx = (bx + ex) / 2, my = (h + 2 + ey) / 2 - 3; g.fillStyle = i % 4 ? c("#090614", "#0e0716") : c("#120b22", "#3a1a2a"); g.beginPath(); g.moveTo(bx, h + 2); g.quadraticCurveTo(mx + nx, my + ny, ex, ey); g.quadraticCurveTo(mx - nx, my - ny, bx, h + 2); g.fill(); } };
    leaf(x0 + 4, 1, 16); leaf(x1 - 4, -1, 20);
    g.restore();
  };
  // brass telescope lying along +x, pivot at 0,0
  const scope = (g, k, L) => {
    const tube = (x, y, w, h, m) => { const q = g.createLinearGradient(0, y - h, 0, y + h), P = L ? ["#ffe9b0", "#f2a548", "#a34f28", "#4a1f28"] : ["#a990a0", "#7a5a5c", "#48303f", "#1f1428"]; [0, .3, .7, 1].forEach((s, i) => q.addColorStop(s, m ? k.mix(P[i], "#2a1838", m) : P[i])); g.fillStyle = q; g.fillRect(x, y - h, w, h * 2); };
    tube(-7, 6, 14, 5); ell(g, L ? "#c06a34" : "#4a3344", 0, 8, 5, 5); ell(g, L ? "#ffcf80" : "#8a6c74", 0, 8, 2, 2);
    tube(-30, 0, 34, 5.2); tube(2, 0, 44, 6.4); tube(44, 0, 11, 8.2); tube(-37, 0, 8, 3.6, .3); tube(-43, 0, 7, 2.2); tube(-46, 0, 3.4, 3, .5);
    [-30, -12, 1, 21, 43, 53].forEach((x, i) => tube(x, 0, 2.2, [6, 6, 7.4, 7.2, 8.8, 8.8][i])); tube(-26, -9.4, 30, 1.6); tube(2, -9.4, 6, 2.2); tube(-23, -7, 1.6, 2.2); tube(-3, -7, 1.6, 2.2);
    g.fillStyle = L ? "#fff1cf" : "#9a8fc4"; g.fillRect(55, -7.4, 1, 14.8);
  };
  const setup = (g, W, H, u, k) => {
    // sprites are as sharp as the host canvas needs; a finer canvas rebuilds them once, a coarser one keeps them
    const m = g.getTransform(), z = k.cl(Math.ceil(Math.hypot(m.a, m.b) * 2 - .01) / 2, 1, 3), key = W + "," + H + "," + u; if (S && S.key === key && S.z >= z) return S; if (!HOLE) HOLE = hole(k);
    const w = W / u, h = H / u, q = Math.min(u * z, 3000 / w), r = k.rng(77), stars = []; for (let i = 0; i < Math.round(w * .5); i++) { const m = r(); stars.push([r() * (w + 40), r() * r() * 34 + r() * (h - 62), .45 + m * m * m * 1.1, i % 6, r() * 6.3]); }
    const y0 = 34, lit = make(w, h - y0, q, (g) => { g.translate(0, -y0); land(g, k, w, h, 1); });
    const sc = [0, 1].map((L) => make(112, 40, u * z, (g) => { g.translate(50, 20); scope(g, k, L); }));
    return S = { key, z, w, h, y0, lit, sc, stars, ox: (w - 390) / 2, by: h - 22 };
  };
  const STARC = ["#ffffff", "#cfc4ff", "#ffd9b0", "#b79cff", "#ffffff", "#ffc48a"];

  SC["supermassive"] = {
    cd: "muse-black-holes-revelations", song: /^supermassive black hole/i,
    back(g, W, H, u, k) {
      const s = setup(g, W, H, u, k), w = s.w, h = s.h; g.save(); g.scale(u, u);
      k.sky(g, w, h, [[0, "#07040f"], [.3, "#120a28"], [.55, "#291449"], [.72, "#4d2059"], [1, "#6b2c58"]]);
      // river of star dust falling across the sky
      const r = k.rng(12); for (let i = 0; i < 26 + w / 14; i++) { const x = r() * (w + 60) - 30, y = 96 - (x - s.ox) * .13 + Math.sin(x * .021) * 13 + (r() - .5) * 40; k.glow(g, x, y, 16 + r() * 36, ["#5a2c94", "#7a2f80", "#3a2c8c", "#8c3560"][i % 4], .07 + r() * .11); }
      for (let i = 0; i < w * 1.1; i++) { const x = r() * w, y = 92 - (x - s.ox) * .13 + Math.sin(x * .021) * 13 + (r() + r() + r() - 1.5) * 36; g.fillStyle = k.col("#d8c2ff", .1 + r() * .25); g.fillRect(x, y, .5, .5); }
      land(g, k, w, h, 0); g.restore();
    },
    move(g, W, H, u, k, t, p) {
      const s = setup(g, W, H, u, k), h = s.h, ox = s.ox, by = s.by, e = k.ease(p), b2 = k.beat(t, 60), b1 = k.beat(t, 120), hit2 = Math.max(b2.hit, k.ease((b2.f - .84) / .16)), hit1 = Math.max(b1.hit, k.ease((b1.f - .72) / .28)), puls = hit2 * .7 + hit1 * .3;
      const M = 2.7 + 2.5 * e + .05 * puls, hx = ox + HX, hy = 80 - 1.5 * e + Math.sin(t * .23) * .8, E = M * 10.6, E2 = E * E, cr = Math.cos(ROLL), sr = Math.sin(ROLL);
      g.save(); g.scale(u, u); g.lineCap = "round";
      // glow over the hills, growing
      g.globalCompositeOperation = "lighter"; g.globalAlpha = .1 + .36 * e + .06 * puls; const gw = 210 + 130 * e; g.drawImage(HOLE.soft, hx - gw, by - 40 - gw * .42, gw * 2, gw * .84);
      g.globalCompositeOperation = "source-over";
      // stars drift; near the hole their light is pushed outwards and drawn out into arcs
      g.lineWidth = .6;
      for (const a of s.stars) { const L = s.w + 40, x = ((a[0] + t * .7) % L + L) % L - 20, dx = x - hx, dy = a[1] - hy, d = Math.max(.6, Math.hypot(dx, dy)), n = (d + Math.sqrt(d * d + 4 * E2)) / 2, m = n / d, px = hx + dx * m, py = hy + dy * m; if (py > by - 54 || py < 0) continue;
        // not in front of the domes, nor of the disc
        const tx = px - ox; if (Math.hypot(tx - 4, py - by + 65) < 43 || (Math.abs(tx - 4) < 43 && py > by - 68) || Math.hypot(tx - 540, py - by + 48) < 30) continue;
        const A = Math.atan2(dy, dx), l = m > 1.22 ? Math.min(.24, (m - 1) * 1.5 / d + (m - 1) * .05) : 0; let hid = k.cl((n / M - 10.4) * 1.5, 0, 1);
        for (let j = l ? -1 : 0; j <= (l ? 1 : 0) && hid; j++) { const c = Math.cos(A + j * l) * n, v = Math.sin(A + j * l) * n, rx = c * cr + v * sr, ry = v * cr - c * sr; hid *= k.cl((Math.hypot(rx / 19.5, ry / (ry < 0 ? 11.5 : 7)) / M - 1) * 5, 0, 1); } if (!hid) continue;
        const al = Math.min(1, (.5 + .3 * Math.sin(t * (.6 + a[2]) + a[4])) * (a[2] > .8 ? 1.2 : 1) * Math.min(1, (by - 54 - py) / 16)) * hid; g.globalAlpha = Math.max(0, al);
        if (l) { g.strokeStyle = STARC[a[3]]; g.beginPath(); g.arc(hx, hy, n, A - l, A + l); g.stroke(); }
        else { g.fillStyle = STARC[a[3]]; g.fillRect(px - a[2] / 2, py - a[2] / 2, a[2], a[2]); if (a[2] > 1.25) { g.globalAlpha *= .4; g.fillRect(px - 2, py - .2, 4, .4); g.fillRect(px - .2, py - 2, .4, 4); } } }
      // the hole: a black disc, then light only added
      g.globalAlpha = 1; g.save(); g.translate(hx, hy); g.rotate(ROLL); g.scale(M, M);
      g.globalCompositeOperation = "lighter"; g.globalAlpha = Math.min(1, .42 + .16 * e + .26 * puls); g.drawImage(HOLE.bloom, -40, -28, 80, 56); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; ell(g, "#040208", 0, 0, 5.8, 5.8); g.globalCompositeOperation = "lighter"; g.drawImage(HOLE.disc, -20, -14.5, 40, 24);
      // gas racing round, fastest inside
      for (let i = 0; i < 54; i++) { const r = 6.5 + ((i * .618) % 1) * 9.6, w = 1.5 * Math.pow(6 / r, 1.5), f = i * 2.4 - t * w, n = 9, len = .5 + (i % 5) * .12; g.globalAlpha = .16 + .2 * ((i * 7) % 5) / 5; g.strokeStyle = r < 9 ? "#fff0cc" : r < 12.5 ? "#ffb050" : "#e2506a"; g.lineWidth = .16 + (i % 3) * .07; g.beginPath(); let o = pt(r, f); g.moveTo(o[0], o[1]); for (let j = 1; j <= n; j++) { const q = pt(r, f + j / n * len); g.quadraticCurveTo(o[0], o[1], (o[0] + q[0]) / 2, (o[1] + q[1]) / 2); o = q; } g.stroke(); }
      // a wave runs out through the disc every second beat
      { const r = 6.4 + b2.f * 10.5, a = Math.sin(b2.f * Math.PI); g.globalAlpha = .5 * a; g.strokeStyle = "#ffc47c"; g.lineWidth = .5; g.beginPath(); for (let j = 0; j <= 72; j++) { const m = j / 36 - 1, q = pt(r, -Math.PI / 2 + Math.sign(m) * Math.pow(Math.abs(m), 1.5) * Math.PI); g.lineTo(q[0], q[1]); } g.stroke(); }
      g.restore();
      // land lit by the disc
      const li = k.cl(.1 + .74 * e + .13 * puls * (.5 + .5 * e), 0, 1); g.globalAlpha = li; g.drawImage(s.lit, 0, s.y0, s.w, h - s.y0);
      g.save(); g.translate(ox, 0);
      // mist sliding between the hills
      g.globalCompositeOperation = "lighter"; for (let i = 0; i < 5; i++) { const L = s.w + 240, x = ((i * L / 5 + t * (1.6 + i * .5)) % L + L) % L - 120 - ox; g.globalAlpha = .07 + .08 * e; g.drawImage(HOLE.soft, x - 90, by - 39 + (i % 3) * 4, 180, 15); }
      g.globalCompositeOperation = "source-over";
      // telescope follows the hole
      const px = 109, py = by - 42, an = Math.atan2(hy - py, HX - px) - .05; g.save(); g.translate(px, py); g.rotate(an); g.globalAlpha = 1; g.drawImage(s.sc[0], -50, -20, 112, 40); g.globalAlpha = li; g.drawImage(s.sc[1], -50, -20, 112, 40);
      g.globalAlpha = (.15 + .5 * e) * (.6 + .4 * puls); g.globalCompositeOperation = "lighter"; g.drawImage(HOLE.soft, 45, -11, 22, 22); g.restore();
      // astronomer leaning to the eyepiece, one hand on the focus, notes in the other; nods with the beat, coat pulled towards the hole late in the song
      { const ex = px - 48 * Math.cos(an), ey = py - 48 * Math.sin(an), nod = hit1 * .6, X = ex - 4.6, Y = ey - .6 + nod, fx = ex - 12, fy = by + 5, wind = Math.sin(t * 2.1) * .7 + 4.5 * e, sw = Math.sin(t * 2.6);
        const dark = k.mix("#1a1030", "#2a1226", li), coat = k.mix("#46356e", "#7a3f5a", li), fold = k.mix("#2c2050", "#4c2444", li), rim = k.mix("#9a88c8", "#ffc47c", li), skin = k.mix("#a87a86", "#f0a878", li), red = k.mix("#b83a48", "#ee5240", li);
        const line = (c, w, a) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(a[0], a[1]); for (let i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.stroke(); };
        g.globalAlpha = 1; g.lineJoin = "round"; ell(g, "rgba(8,4,18,.6)", fx - 3, fy + .3, 13, 2);
        line(dark, 3.2, [fx - 1.4, fy - 12, fx - 3.6, fy - 1.6]); line(dark, 3.2, [fx + 2, fy - 12, fx + 4, fy - 1.6]); line(dark, 2.2, [fx - 3.8, fy - .9, fx - 1, fy - .9]); line(dark, 2.2, [fx + 4, fy - .9, fx + 7, fy - .9]);
        // far arm with the notes
        line(fold, 2.6, [X - 1, Y + 9, fx + 6.4, Y + 16, fx + 11, Y + 14.4]); poly(g, k.mix("#a99cc4", "#ffe6bc", li), [fx + 10, Y + 11.6, fx + 16, Y + 10, fx + 17, Y + 14, fx + 11, Y + 15.8]);
        // coat
        const hem = fy - 8.6; g.fillStyle = coat; g.beginPath(); g.moveTo(X - 2, Y + 4); g.quadraticCurveTo(X - 8.4, Y + 5.4, fx - 5, Y + 14); g.quadraticCurveTo(fx - 5.4, hem - 6, fx - 7.4, hem); g.quadraticCurveTo(fx, hem + 2, fx + 6.4 + wind, hem - .2 - e); g.quadraticCurveTo(fx + 5, hem - 7, fx + 5.4, Y + 15); g.quadraticCurveTo(X + 2.6, Y + 9, X + 1.4, Y + 4.6); g.fill();
        g.fillStyle = fold; g.beginPath(); g.moveTo(X - 6.6, Y + 8); g.quadraticCurveTo(fx - 5, Y + 11, fx - 5, Y + 14); g.quadraticCurveTo(fx - 5.4, hem - 6, fx - 7.4, hem); g.quadraticCurveTo(fx - 4.4, hem + .9, fx - 1.8, hem + .8); g.quadraticCurveTo(fx - 2.6, hem - 7, fx - 1.6, Y + 15); g.fill();
        line(dark, 1.1, [fx - 4.8, Y + 16.4, fx + 5.2, Y + 16.6]); g.strokeStyle = rim; g.lineWidth = .7; g.beginPath(); g.moveTo(fx + 6 + wind, hem - .6 - e); g.quadraticCurveTo(fx + 4.8, hem - 7, fx + 5.1, Y + 17.4); g.stroke();
        // near arm
        line(coat, 3.1, [X - 2.6, Y + 8, X + 2.4, Y + 13, ex + 7, ey + 4]); line(rim, .6, [X + 3.4, Y + 11, ex + 6.4, ey + 3]); ell(g, skin, ex + 8, ey + 2.8, 1.5, 1.4);
        // scarf, head, hair in a knot
        g.strokeStyle = red; g.lineWidth = 2; g.beginPath(); g.moveTo(X - 3.4, Y + 5); g.quadraticCurveTo(X - 8.6, Y + 7 + sw * .3, X - 9.4 + sw * .8, Y + 14.4 - e); g.stroke(); line(red, 2.7, [X - 3.4, Y + 4.8, X + .8, Y + 5]);
        ell(g, skin, X + .6, Y + .4, 3.3, 3.8); poly(g, skin, [X + 3.2, Y - .8, X + 4.7, Y + 1, X + 3.2, Y + 1.5]); ell(g, dark, X - 6, Y - 2.6, 2, 2); g.fillStyle = dark; g.beginPath(); g.moveTo(X + 3.4, Y - 1.9); g.bezierCurveTo(X + 2, Y - 5.4, X - 5, Y - 5.4, X - 4.8, Y + .2); g.quadraticCurveTo(X - 4.4, Y + 3.6, X - 1.6, Y + 3.6); g.quadraticCurveTo(X - .8, Y - .8, X + 3.4, Y - 1.9); g.fill(); g.strokeStyle = rim; g.lineWidth = .7; g.beginPath(); g.moveTo(X + 3, Y - 2.4); g.bezierCurveTo(X + 1.6, Y - 4.6, X - 1.4, Y - 4.8, X - 3, Y - 3.6); g.stroke(); }
      // cat on the rail, tail swinging
      { const x = 302, y = by - 24, tw = Math.sin(t * 1.6) * 3; g.fillStyle = "#120a1e"; g.beginPath(); g.moveTo(x + 4.6, y); g.quadraticCurveTo(x + 5, y - 6, x - .4, y - 8.6); g.lineTo(x - 3, y - 7); g.quadraticCurveTo(x - 2.6, y - 3, x - 3, y); g.fill(); ell(g, "#120a1e", x - 2.2, y - 9.6, 2.5, 2.2); poly(g, "#120a1e", [x - 4.4, y - 10.4, x - 4, y - 13.2, x - 2.4, y - 11.4, x - 1, y - 13.2, x, y - 10.2]); g.strokeStyle = "#120a1e"; g.lineWidth = 1.3; g.beginPath(); g.moveTo(x + 4, y - .6); g.quadraticCurveTo(x + 8.4, y + 2, x + 7 + tw * .4, y + 8); g.quadraticCurveTo(x + 6.4 + tw, y + 11, x + 8.6 + tw, y + 12); g.stroke(); g.strokeStyle = k.mix("#6a5890", "#ffb468", li); g.lineWidth = .6; g.beginPath(); g.moveTo(x - 4.6, y - 9.4); g.quadraticCurveTo(x - 4.2, y - 11, x - 3.9, y - 12.8); g.moveTo(x - 3.2, y - 6.6); g.lineTo(x - 3.2, y - .4); g.stroke(); }
      // later, dust lifts off the terrace and bends towards the hole
      const du = k.ease((p - .3) / .5); if (du > 0) { g.globalCompositeOperation = "lighter"; g.lineWidth = .8; for (let i = 0; i < 34; i++) { const f = ((t * (.05 + (i % 5) * .008) + i * .618) % 1 + 1) % 1, sx = HX + (((i * .381) % 1) - .5) * 460, q = f * f, at = (m) => [sx + (HX - sx) * m * .62 + Math.sin(i * 2 + m * 5) * 5, by + 8 - (by - 72) * m * (.5 + (i % 4) * .1)], A = at(q), B = at(Math.max(0, q - .012 - .016 * f)); g.globalAlpha = du * .75 * Math.sin(f * Math.PI); g.strokeStyle = i % 3 ? "#ffb060" : "#ffe2b0"; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1] + .4); g.stroke(); } }
      g.restore(); g.restore();
    },
  };
}
