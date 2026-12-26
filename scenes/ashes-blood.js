// Original drawing; no cover art, logos, characters or lyrics.
{
  // lengths are in units of u; the scene scales the canvas first
  let S = null;
  const HY = 92, CAM = 90;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.ceil(w * q); c.height = Math.ceil(h * q); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const poly = (g, a) => { g.beginPath(); a.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); };
  const PAL = [
    { sky: [[0, "#1d2024"], [.2, "#34353a"], [.36, "#5b4f4e"], [.47, "#96654f"], [.54, "#dd8b56"], [.62, "#8a5f52"], [1, "#2a2a2f"]], sun: "#ffb070", core: "#ffe0b0", far: "#8a6558", near: "#33343a", mist: "#8f7468", cl: "#26282d", clit: "#c07a58", dk: "#1b1c20", mid: "#4d4a4b", lit: "#c98d68", gate: "#2b2a2e", fg: "#111316" },
    { sky: [[0, "#082029"], [.2, "#103a44"], [.36, "#2a6a6c"], [.47, "#7fae98"], [.54, "#f3dfa4"], [.62, "#6fa092"], [1, "#0f323a"]], sun: "#ffe7a0", core: "#fffbe0", far: "#5e958c", near: "#123c45", mist: "#a3c9b4", cl: "#17444d", clit: "#d8d6a8", dk: "#0c262d", mid: "#28545a", lit: "#d6d3a0", gate: "#17404a", fg: "#061a20" }];
  const layout = (w, h, k) => {
    const wide = w > 520, hw = wide ? 196 : 168, cx = w * .36, P = (X, s, y) => [cx + X * s, HY + (CAM - y) * s], r = k.rng(77);
    const poles = []; [.2, .275, .385, .56, .84].forEach((s, i) => [-1, 1].forEach((d) => { if (i === 2 && d < 0) return; poles.push({ d, s, lean: d * (r() - .4) * .09, hgt: 118 + r() * 8, tint: (i + (d > 0 ? 1 : 0)) % 2, ph: r() * 6, len: 50 + r() * 18, cut: [0, 1, 2, 3, 4, 5, 6, 7].map(() => r()), bare: i === 3 && d > 0 }); }));
    const plants = []; for (let i = 0; i < (wide ? 46 : 38); i++) { const e = r() < .55, s = .24 + Math.pow(r(), .8) * .76, X = e ? (r() < .5 ? -1 : 1) * (hw - 6 - r() * 26) : (r() - .5) * hw * 1.5; plants.push({ X, s, ty: Math.floor(r() * 4), z: .75 + r() * .6, at: .1 + r() * .6, ph: r() * 6, f: r() < .5 ? -1 : 1 }); }
    plants.push({ X: 34, s: .6, ty: 4, z: 1.45, at: .2, ph: 1, f: 1 }); plants.sort((a, b) => a.s - b.s);
    // the old tree on the rock at the right edge
    const br = [], tips = [], bx = w - (wide ? 62 : 15), by = wide ? 136 : 142, grow = (x, y, a, l, q) => { const m = a + (r() - .5) * .3, X = x + Math.cos(m) * l, Y = y + Math.sin(m) * l; br.push([x, y, X, Y, q, (r() - .5) * l * .3]); if (q < .8) { tips.push([X, Y, r()]); if (q < .5) return; } if (q < 1.7) tips.push([X + (r() - .5) * 6, Y + (r() - .5) * 5, r()]); grow(X, Y, a - .25 - r() * .4, l * (.68 + r() * .16), q * .68); grow(X, Y, a + .2 + r() * .45, l * (.62 + r() * .18), q * .62); };
    grow(bx, by, wide ? -1.75 : -1.95, 20, 5.2);
    return { w, h, wide, hw, cx, P, poles, plants, br, tips, bx, by };
  };
  const ridge = (g, L, y, amp, seed, k) => { const r = k.rng(seed), f = [r() * 6, r() * 6, r() * 6]; g.beginPath(); g.moveTo(0, L.h + 9); for (let x = 0; x <= L.w + 3; x += 3) g.lineTo(x, y - amp * (.5 + .5 * Math.sin(x * .021 + f[0])) - amp * .5 * Math.sin(x * .053 + f[1]) - amp * .16 * Math.sin(x * .19 + f[2]) - r() * amp * .12); g.lineTo(L.w + 3, L.h + 9); g.fill(); };
  const vgrad = (g, a, b, st) => { const q = g.createLinearGradient(0, a, 0, b); st.forEach((s) => q.addColorStop(s[0], s[1])); return q; };
  const paint = (g, L, k, n) => {
    const C = PAL[n], { w, h, cx, hw, P } = L; let r = k.rng(5);
    k.sky(g, w, h, C.sky);
    if (n) { const q = k.rng(99); for (let i = 0; i < w / 6; i++) { g.fillStyle = k.col("#eafbe8", .15 + q() * .6); const z = .5 + q() * .7; g.fillRect(q() * w, 14 + q() * 38, z, z); } }
    k.glow(g, cx, 88, 190, C.sun, .55); k.glow(g, cx, 90, 80, C.sun, .7);
    // cloud shelves, under-lit from the horizon
    for (let i = 0; i < w / 21; i++) { const y = 66 - Math.pow(r(), .8) * 50, x = (i + r()) * 21 * 1.02, a = 20 + r() * 42, b = 1.2 + (66 - y) * .05 + r() * 1.6, d = Math.min(1, Math.abs(x - cx) / 250), E = [[0, 0, a, b * .8]]; for (let j = 0; j < 9; j++) { const f = (r() - .5) * 1.7; E.push([a * f, -b * (.3 + r() * .7) * (1 - f * f * .7), a * (.12 + r() * .2), b * (.6 + r() * .8) * (1 - f * f * .6)]); }
      const put = (dy, gr, c) => { g.fillStyle = c; g.beginPath(); E.forEach((e) => { g.moveTo(x + e[0] + e[2] * gr, y + e[1] + dy); g.ellipse(x + e[0], y + e[1] + dy, e[2] * gr, e[3], 0, 0, 7); }); g.fill(); };
      put(1.1, 1, k.mix(C.clit, C.cl, .25 + d * .6, .5)); put(0, .985, k.mix(C.cl, C.sky[2][1], .15 + .45 * (y / 66), .95)); }
    g.fillStyle = k.col(C.core, .95); g.beginPath(); g.arc(cx, 88, 13, 0, 7); g.fill();
    // far land, a ruined city on it, then the gorge
    g.fillStyle = k.mix(C.far, C.clit, .35); ridge(g, L, 94, 13, 4, k);
    g.fillStyle = k.mix(C.far, C.near, .12);
    for (let x = 4; x < w; x += 4 + r() * 11) { const a = 3 + r() * 6, t = 8 + r() * 20 + 9 * Math.sin(x * .03 + 1), y = 100 - t, m = r(); g.beginPath(); g.moveTo(x, 112); g.lineTo(x, y + (m < .5 ? r() * 5 : 0)); if (m > .65) g.lineTo(x + a / 2, y - 6); else g.lineTo(x + a * .55, y + 1.5); g.lineTo(x + a, y + (m > .3 ? 0 : 5)); g.lineTo(x + a, 112); g.fill(); }
    ridge(g, L, 103, 7, 8, k);
    g.fillStyle = vgrad(g, 92, 126, [[0, k.col(C.mist, 0)], [1, k.col(C.mist, .75)]]); g.fillRect(0, 92, w, h);
    // old viaduct over the gorge, one span lost
    const vy = 113, vc = k.mix(C.far, C.near, .5), gap = L.wide ? cx + 306 : cx + 172;
    g.fillStyle = vc;
    for (let i = 0; i * 25 < w + 25; i++) { const x = (cx % 25) + i * 25 - 25, lost = Math.abs(x + 12 - gap) < 13; g.fillRect(x - 2.6, vy, 5.2, 70); g.fillRect(x - 3.4, vy + 9, 6.8, 1.4);
      if (lost) { poly(g, [[x + 2, vy - 1], [x + 7, vy - 1], [x + 5.5, vy + 2], [x + 2, vy + 9]]); poly(g, [[x + 23, vy - 1], [x + 20, vy - 1], [x + 21, vy + 3], [x + 23, vy + 8]]); continue; }
      g.beginPath(); g.moveTo(x - .2, vy - 2.6); g.lineTo(x + 25.2, vy - 2.6); g.lineTo(x + 25.2, vy + 14); g.lineTo(x + 22.4, vy + 14); g.arc(x + 12.5, vy + 13, 9.9, 0, Math.PI, true); g.lineTo(x - .2, vy + 14); g.fill();
      g.fillStyle = k.col(C.lit, .55); g.fillRect(x, vy - 3, 25, .7); g.fillStyle = k.col(C.lit, .22); g.fillRect(x + (x < cx ? 1.6 : -2.6), vy + 11, 1, 50); g.fillStyle = vc; }
    g.fillStyle = vgrad(g, 114, 150, [[0, k.col(C.mist, .05)], [1, k.col(C.mist, .85)]]); g.fillRect(0, 114, w, h);
    g.fillStyle = k.mix(C.near, C.mist, .42); ridge(g, L, 158, 13, 21, k); g.fillStyle = vgrad(g, 140, 178, [[0, k.col(C.mist, 0)], [1, k.col(C.mist, .5)]]); g.fillRect(0, 140, w, h);
    g.fillStyle = k.mix(C.near, C.mist, .12); ridge(g, L, 176, 11, 33, k);
    // rocks that carry the gate
    g.fillStyle = k.mix(C.gate, C.far, .25);
    [-1, 1].forEach((d) => { poly(g, [[cx, 104], [cx + d * 50, 103], [cx + d * 66, 106], [cx + d * 74, 112], [cx + d * 71, 122], [cx + d * 80, 136], [cx + d * 78, 160], [cx + d * 88, 190], [cx, 190]]); });
    for (let i = 0; i < 46; i++) { const d = r() < .5 ? -1 : 1, x = cx + d * (44 + r() * 34), y = 106 + r() * 60; g.fillStyle = r() < .5 ? k.col(C.lit, .16) : k.col(C.dk, .25); poly(g, [[x, y], [x + 4 + r() * 4, y + 1], [x + 3, y + 5 + r() * 9]]); }
    // deck beyond and up to us
    const q0 = P(-hw, .06, 0), q1 = P(hw, .06, 0), e0 = P(-hw, 1.25, 0), e1 = P(hw, 1.25, 0);
    g.fillStyle = C.dk; poly(g, [q0, q1, e1, e0]);
    for (let i = 0, z = .8; z < 9; i++) { const dz = .115 + z * .035, a = 1 / z, b = 1 / (z + dz); let X = -hw - r() * 20; while (X < hw) { const ww = 26 + r() * 26, x0 = Math.max(-hw, X + .9), x1 = Math.min(hw, X + ww - .9); X += ww; if (x1 <= x0) continue; const mX = (x0 + x1) / 2, c = 1 - Math.abs(mX) / hw, m = .1 + .62 * Math.pow(1 - a, 1.3) * (.4 + .6 * c) + .2 * c * c + (r() - .5) * .17, g1 = 1.2 * a, A = P(x0, b, 0), B = P(x1, b, 0), D = P(x1, a, 0), E = P(x0, a, 0);
        g.fillStyle = m < .5 ? k.mix(C.dk, C.mid, .25 + m * 1.5) : k.mix(C.mid, C.lit, (m - .5) * 1.5); poly(g, [A, B, [D[0], D[1] - g1], [E[0], E[1] - g1]]);
        g.fillStyle = k.col(C.lit, .12 + .4 * Math.max(0, m)); g.fillRect(A[0], A[1], B[0] - A[0], Math.max(.25, .75 * a));
        if (a > .3) { for (let j = 0; j < 5; j++) { const f = r(), v = r(), px = A[0] + (B[0] - A[0]) * f, py = A[1] + (D[1] - g1 - A[1]) * v; g.fillStyle = r() < .5 ? k.col(C.dk, .35) : k.col(C.lit, .16); g.fillRect(px, py, 1 + r() * 3 * a, .5 + a * .4); }
          if (r() < .2) { g.strokeStyle = k.col(C.dk, .75); g.lineWidth = .8 * a; let px = A[0] + (B[0] - A[0]) * r(), py = A[1]; g.beginPath(); g.moveTo(px, py); for (let j = 1; j < 5; j++) { px += (r() - .5) * 9 * a; py += (D[1] - A[1]) / 4; g.lineTo(px, py); } g.stroke(); } } }
      z += dz; }
    // light lying along the deck
    g.save(); g.beginPath(); [q0, q1, e1, e0].forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.clip(); g.translate(cx, 104); g.scale(1, .95); k.glow(g, 0, 0, 78, C.sun, .75); g.scale(.45, 1); k.glow(g, 0, 22, 74, C.sun, .4); g.restore();
    // drifts of ash, later moss
    { const q = k.rng(41); for (let i = 0; i < 60; i++) { const s = .25 + q() * .75, d = q() < .5 ? -1 : 1, X = d * (hw - Math.pow(q(), 2) * 70), p = P(X, s, 0), a = (8 + q() * 20) * s; g.save(); g.translate(p[0] - d * a * .3, p[1]); g.scale(1, .2); k.glow(g, 0, 0, a * 1.5, (n ? ["#2f7a5c", "#5d9560", "#86aa64"] : ["#77716f", "#958c86", "#b3a79f"])[Math.floor(q() * 3)], .6, false); g.restore(); } }
    // parapets: far to near, blocks with worn or missing ones
    [-1, 1].forEach((d) => { for (let z = 8, i = 0; z > .84; i++) { const dz = .1 + z * .07, a = 1 / z, b = 1 / Math.max(.82, z - dz), gone = r() < .13 && b < .62 ? 14 + r() * 9 : r() * 1.6, H = 34 - gone, br = gone > 10, m = Math.pow(1 - a, 1.5) * .75 + (r() - .5) * .12, T = H - (br ? 0 : 7), F0 = P(d * hw, a, T), F1 = P(d * hw, b, T), G0 = P(d * hw, a, 0), G1 = P(d * hw, b, 0);
        g.fillStyle = C.dk; poly(g, [F0, F1, G1, G0]);
        for (let v = 0; v < 2; v++) { const y0 = T * v / 2 + .6, y1 = T * (v + 1) / 2 - .4, sp = v ? .5 : .0, zz = [a + (b - a) * .03, a + (b - a) * (.5 + sp * .5), b - (b - a) * .03]; for (let j = 0; j < (v ? 1 : 2); j++) { const s0 = zz[v ? 0 : j] + (j ? (b - a) * .03 : 0), s1 = v ? zz[2] : zz[j + (j ? 1 : 1)]; const mm = m + (r() - .5) * .16; g.fillStyle = mm < .4 ? k.mix(C.dk, C.mid, .3 + mm * 1.6) : k.mix(C.mid, C.lit, (mm - .4) * 1.2); poly(g, [P(d * hw, s0, y1), P(d * hw, s1, y1), P(d * hw, s1, y0), P(d * hw, s0, y0)]); g.fillStyle = k.col(C.lit, .2 + .35 * Math.max(0, m)); const l = P(d * hw, s0, y1), l2 = P(d * hw, s0, y0); poly(g, [l, [l[0] + d * .8 * a, l[1]], [l2[0] + d * .8 * a, l2[1]], l2]); } }
        const T2 = P(d * (hw + 16), a, H), T3 = P(d * (hw + 16), b, H), t0 = P(d * (hw - 3), a, H), t1 = P(d * (hw - 3), b, H);
        if (!br) { g.fillStyle = k.mix(C.dk, C.mid, .55 + m * .5); poly(g, [t0, t1, P(d * (hw - 3), b, T), P(d * (hw - 3), a, T)]); }
        g.fillStyle = k.mix(C.mid, C.lit, .22 + m * .85); poly(g, [t0, T2, T3, t1]); g.fillStyle = k.col(C.lit, .5); poly(g, [t0, t1, [t1[0], t1[1] + .8 * b], [t0[0], t0[1] + .8 * a]]); g.fillStyle = k.col(C.dk, .6); poly(g, [t1, T3, [T3[0], T3[1] - .8 * b], [t1[0], t1[1] - .8 * b]]);
        if (n && r.iv === undefined) { const q = k.rng(900 + i * 7 + d); if (b > .22 && q() < .62) for (let j = 0; j < 26; j++) { const s = a + (b - a) * q(), p = P(d * (hw - 3), s, H + 1 - Math.pow(q(), 1.6) * 34); g.fillStyle = k.mix("#1d5a4c", "#a9c06c", q() * q()); g.beginPath(); g.ellipse(p[0], p[1], 2.5 * s, 1.7 * s, q() * 3, 0, 7); g.fill(); } }
        z -= dz; } });
    // ruined gate, light behind it
    { const y0 = 110, gc = C.gate, W0 = hw * .2; k.glow(g, cx, 90, 46, C.sun, .55);
      g.fillStyle = gc; g.beginPath(); g.moveTo(cx - W0 - 21, y0); g.lineTo(cx - W0 - 20, 42); g.lineTo(cx - W0 - 22, 41); g.lineTo(cx - W0 - 22, 37); [-17, -13, -9, -5].forEach((x, i) => { g.lineTo(cx - W0 + x, 37); g.lineTo(cx - W0 + x, i % 2 ? 37 : 40.5); }); g.lineTo(cx - W0 + 2, 36); g.lineTo(cx - W0 + 2, 41); g.lineTo(cx - W0, 42); g.lineTo(cx - W0, 57); g.lineTo(cx - 12, 57); g.lineTo(cx - 9, 60); g.lineTo(cx - 3, 59); g.lineTo(cx + 2, 64); g.lineTo(cx + 9, 63); g.lineTo(cx + 13, 68); g.lineTo(cx + W0 - 6, 66); g.lineTo(cx + W0, 60); g.lineTo(cx + W0 + 1, 53); g.lineTo(cx + W0 + 7, 50); g.lineTo(cx + W0 + 9, 55); g.lineTo(cx + W0 + 15, 58); g.lineTo(cx + W0 + 17, 66); g.lineTo(cx + W0 + 20, 69); g.lineTo(cx + W0 + 21, y0);
      g.lineTo(cx + W0 - 4, y0); g.lineTo(cx + W0 - 4, 92); g.bezierCurveTo(cx + W0 - 5, 77, cx + 12, 71, cx, 70); g.bezierCurveTo(cx - 12, 71, cx - W0 + 5, 77, cx - W0 + 4, 92); g.lineTo(cx - W0 + 4, y0); g.fill();
      // reveal of the arch catches the light
      g.strokeStyle = k.mix(C.mid, C.lit, .8); g.lineWidth = 1.6; g.beginPath(); g.moveTo(cx + W0 - 4.6, y0); g.lineTo(cx + W0 - 4.6, 92); g.bezierCurveTo(cx + W0 - 5.6, 77.6, cx + 12, 71.6, cx, 70.6); g.bezierCurveTo(cx - 12, 71.6, cx - W0 + 5.6, 77.6, cx - W0 + 4.6, 92); g.lineTo(cx - W0 + 4.6, y0); g.stroke();
      for (let i = 0; i < 120; i++) { const d = i % 2 ? 1 : -1, x = cx + d * (W0 + 1 + r() * 17), y = (d > 0 ? 70 : 44) + r() * (d > 0 ? 38 : 64); g.fillStyle = r() < .5 ? k.col(C.lit, .14) : k.col(C.dk, .4); g.fillRect(x, y, 2 + r() * 3, .9); }
      g.fillStyle = k.col(C.dk, .5); g.fillRect(cx - W0 - 21, 70, 21, 1.2); g.fillRect(cx + W0, 74, 20, 1.2); g.fillStyle = k.col(C.lit, .3); g.fillRect(cx - W0 - 21, 69.2, 21, .7); g.fillRect(cx + W0, 73.2, 20, .7); g.fillRect(cx - W0 - 22, 40.8, 24, .6);
      g.fillStyle = k.col(C.core, .85); [[-11.5, 52], [-11.5, 84], [10, 85]].forEach((o) => { g.beginPath(); g.ellipse(cx + (o[0] < 0 ? -W0 : W0) + o[0] * 1, o[1], 1.1, 3, 0, 0, 7); g.fill(); });
      if (n) { const q = k.rng(12); for (let i = 0; i < 150; i++) { const l = q() < .6, x = l ? cx + W0 + 1 + q() * 19 : cx - W0 + q() * W0 * 1.6, y = (l ? 58 + (x - cx - W0) * .4 : 58 + (x - cx + W0) * .13) + Math.pow(q(), 2) * (l ? 46 : 9); g.fillStyle = k.mix("#1c5647", "#93b26a", q() * q()); g.beginPath(); g.arc(x, y, .6 + q() * .9, 0, 7); g.fill(); } } }
    // rubble, each piece with a shadow falling towards us
    { const q = k.rng(63); const R = []; for (let i = 0; i < 24; i++) { const d = q() < .5 ? -1 : 1; R.push([d * (hw - 12 - Math.pow(q(), 1.7) * 90), .27 + q() * .68, 5 + q() * 13, q(), q()]); } R.sort((a, b) => a[1] - b[1]).forEach((o) => { const s = o[1], z = o[2] * s, p = P(o[0], s, 0), x = p[0], y = p[1], hh = z * (.5 + o[3] * .4), sk = z * .35; g.fillStyle = k.col(C.dk, .6); poly(g, [[x - z, y - z * .1], [x + z, y - z * .1], [x + z * 1.15 + (x - cx) * .05, y + z * .55], [x - z * .85 + (x - cx) * .05, y + z * .55]]); g.fillStyle = k.mix(C.dk, C.mid, .55 + o[4] * .25); poly(g, [[x - z, y], [x - z * .92, y - hh], [x + z * .95, y - hh * .9], [x + z, y + z * .06]]); g.fillStyle = k.mix(C.mid, C.lit, .35 + o[3] * .3); poly(g, [[x - z * .92, y - hh], [x - z * .92 + sk, y - hh - z * .34], [x + z * .7, y - hh - z * .3], [x + z * .95, y - hh * .9]]); if (n && o[4] < .7) { g.fillStyle = k.col("#7da566", .7); g.beginPath(); g.ellipse(x - z * .2, y - hh * .98 - z * .1, z * .6, z * .16, 0, 0, 7); g.fill(); } }); }
    // lamp posts with cross arms
    L.poles.forEach((o) => { const s = o.s, b = P(o.d * (hw - 9), s, 0); g.save(); g.translate(b[0], b[1]); g.scale(s, s); g.fillStyle = k.col(C.dk, .5); g.beginPath(); g.ellipse(o.d * 5, 2, 15, 3.5, 0, 0, 7); g.fill(); const f = Math.pow(1 - s, 1.3), m = k.mix(C.dk, C.gate, f), li = k.col(C.lit, .45 + f * .3);
      g.fillStyle = m; g.fillRect(-7, -6, 14, 7); g.fillRect(-5, -12, 10, 7); g.fillStyle = li; g.fillRect(-7, -6.6, 14, 1); g.fillRect(-o.d * 7 - .7, -6, 1.4, 7);
      g.rotate(o.lean); g.fillStyle = m; poly(g, [[-2.6, -10], [-1.7, -o.hgt], [1.7, -o.hgt], [2.6, -10]]); g.fillStyle = li; g.fillRect(-o.d * 2 - .5, -o.hgt, 1, o.hgt - 12); g.fillStyle = m; g.fillRect(-3.4, -48, 6.8, 2.6); g.fillRect(o.d > 0 ? -37 : -4, -103, 41, 2.6); g.fillStyle = li; g.fillRect(o.d > 0 ? -37 : -4, -103.4, 41, .8); g.strokeStyle = m; g.lineWidth = 1.4; g.beginPath(); g.moveTo(0, -84); g.quadraticCurveTo(-o.d * 5, -98, -o.d * 17, -102); g.stroke();
      // lantern, glass gone
      g.translate(0, -o.hgt); g.rotate(-o.d * .1 + (o.bare ? .35 : 0)); g.fillStyle = m; g.fillRect(-5, -2, 10, 2.4); poly(g, [[-8, -17], [8, -17], [3, -23], [0, -27], [-3, -23]]); g.lineWidth = 1.2; g.beginPath(); g.moveTo(-4.6, -1); g.lineTo(-7, -17); g.moveTo(4.6, -1); g.lineTo(7, -17); g.moveTo(0, -1); g.lineTo(0, -6); g.stroke(); g.fillStyle = k.col(C.lit, .3); poly(g, [[-4, -3], [1, -3], [-2, -8], [-5.4, -11]]); g.fillStyle = li; g.fillRect(-8, -17.6, 16, .9); g.restore(); });
    // near rock with the old tree
    { const x = L.wide ? w - 150 : w - 44, y = L.wide ? 138 : 146; g.fillStyle = C.fg; g.beginPath(); g.moveTo(x - 26, h + 9); g.lineTo(x - 8, 172); g.lineTo(x, 162); g.lineTo(x + 9, 159); g.lineTo(x + 16, y + 5); g.lineTo(x + 28, y - 1); if (L.wide) { g.lineTo(x + 44, y + 1); g.lineTo(x + 58, y - 4); g.lineTo(x + 74, y - 3); } g.lineTo(L.bx + 5, L.by - 1); if (L.wide) { g.lineTo(L.bx + 16, L.by - 2); g.lineTo(L.bx + 24, L.by - 10); g.lineTo(L.bx + 38, L.by - 13); g.lineTo(L.bx + 46, L.by - 22); } g.lineTo(w + 5, L.wide ? y - 26 : y - 6); g.lineTo(w + 5, h + 9); g.fill(); g.strokeStyle = k.col(C.lit, .4); g.lineWidth = .8; g.beginPath(); g.moveTo(x - 8, 172); g.lineTo(x, 162); g.lineTo(x + 9, 159); g.lineTo(x + 16, y + 5); g.lineTo(x + 28, y - 1); if (L.wide) { g.lineTo(x + 44, y + 1); g.lineTo(x + 58, y - 4); g.lineTo(x + 74, y - 3); } g.lineTo(L.bx, L.by); g.stroke();
      const q = k.rng(8); for (let i = 0; i < (L.wide ? 40 : 14); i++) { const X = x + 8 + q() * (w - x), Y = 164 + q() * 16; g.fillStyle = k.col(C.lit, .08); poly(g, [[X, Y], [X + 7, Y - 3], [X + 5, Y + 6]]); }
      g.lineCap = "round"; L.br.forEach((b) => { const mx = (b[0] + b[2]) / 2 + b[5], my = (b[1] + b[3]) / 2; g.strokeStyle = C.fg; g.lineWidth = b[4]; g.beginPath(); g.moveTo(b[0], b[1]); g.quadraticCurveTo(mx, my, b[2], b[3]); g.stroke(); if (b[4] > .9) { const o = b[4] * .42; g.strokeStyle = k.col(C.lit, .5); g.lineWidth = .6; g.beginPath(); g.moveTo(b[0] - o, b[1]); g.quadraticCurveTo(mx - o, my, b[2] - o * .7, b[3]); g.stroke(); } }); }
    // shade at the near edge
    g.fillStyle = vgrad(g, 150, h, [[0, k.col(C.fg, 0)], [1, k.col(C.fg, .5)]]); g.fillRect(0, 150, w, h - 150);
    const s = g.createLinearGradient(0, 0, w, 0); s.addColorStop(0, k.col(C.fg, .55)); s.addColorStop(.14, k.col(C.fg, 0)); s.addColorStop(.85, k.col(C.fg, 0)); s.addColorStop(1, k.col(C.fg, .4)); g.fillStyle = s; g.fillRect(0, 0, w, h);
  };
  // plants, foot at 30,46 in a 60 x 50 box, light from behind
  const plant = (k, ty, q) => make(60, 50, q, (g) => { const r = k.rng(ty * 13 + 3); g.translate(30, 46); g.fillStyle = "rgba(5,24,28,.45)"; g.beginPath(); g.ellipse(0, .8, 11, 2.2, 0, 0, 7); g.fill(); g.lineCap = "round";
    const leaf = (x, y, a, l, c) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = c; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * .5, -l * .34, l, 0); g.quadraticCurveTo(l * .5, l * .3, 0, 0); g.fill(); g.restore(); };
    if (ty === 0 || ty === 3) for (let i = 0; i < 17; i++) { const x = (r() - .5) * 11, l = 9 + r() * 13, e = x * 1.3 + (r() - .5) * 9; g.fillStyle = k.mix("#1e6652", "#c5d27c", r() * .85); g.beginPath(); g.moveTo(x - .8, 0); g.quadraticCurveTo(x, -l * .7, x + e, -l); g.quadraticCurveTo(x + 1.3, -l * .6, x + .9, 0); g.fill(); }
    if (ty === 1) for (let i = 0; i < 6; i++) { const d = (i - 2.5) / 2.5, e = d * 17, y = -20 + Math.abs(d) * 11; for (let j = 1; j < 10; j++) { const f = j / 10, X = 2 * f * (1 - f) * d * 5 + f * f * e, Y = 2 * f * (1 - f) * -20 + f * f * y, l = 5.4 * (1.1 - f); leaf(X, Y, -.5 + d * .5, l, k.mix("#1c6450", "#b5cd78", f * .8)); leaf(X, Y, Math.PI + .5 + d * .5, l, k.mix("#17564a", "#8fb56c", f * .8)); } }
    if (ty === 2 || ty === 3) for (let i = 0; i < 6; i++) { const x = (r() - .5) * 21, y = -12 - r() * 17; g.strokeStyle = "#3f8a62"; g.lineWidth = .8; g.beginPath(); g.moveTo(x * .3, 0); g.quadraticCurveTo(x * .35, y * .6, x, y); g.stroke(); leaf(x * .4, y * .35, x > 0 ? -.5 : -2.6, 7, k.mix("#26755a", "#a8c674", r())); const c = ty === 2 ? "#fff3d2" : "#ff9a62"; g.fillStyle = c; for (let j = 0; j < 5; j++) { g.beginPath(); g.ellipse(x + Math.cos(j * 1.257) * 1.7, y + Math.sin(j * 1.257) * 1.3, 1.4, 1.1, j * 1.257, 0, 7); g.fill(); } g.fillStyle = ty === 2 ? "#f2a94e" : "#ffe6a0"; g.beginPath(); g.arc(x, y, .9, 0, 7); g.fill(); }
    if (ty === 4) { g.strokeStyle = "#5b4a3c"; g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-3, -16, 1, -34); g.stroke(); for (let i = 0; i < 7; i++) { const y = -13 - i * 3.6, d = i % 2 ? 1 : -1, l = 14 - i * 1.3, X = d * l, Y = y - 6; g.lineWidth = .8; g.beginPath(); g.moveTo(-1, y); g.quadraticCurveTo(d * 4, y - 1, X, Y); g.stroke(); for (let j = 0; j < 6; j++) { const f = .3 + j * .14; leaf(X * f, y + (Y - y) * f, (d > 0 ? -.4 : -2.7) + (j % 2 ? .9 : -.8), 6.2, k.mix("#4d9c68", "#eef0a0", .2 + r() * .8)); } } leaf(1, -34, -1.9, 7, "#d9e08a"); leaf(1, -34, -1, 6, "#a4c874"); } });
  const get = (W, H, u, k) => { const key = W + "|" + H + "|" + u; if (S && S.key === key) return S; const w = W / u, h = H / u, L = layout(w, h, k), q = 2 * u;
    const dot = (c, a) => make(20, 20, q, (g) => { k.glow(g, 10, 10, 10, a, .55); k.glow(g, 10, 10, 4, a, .8); g.fillStyle = c; g.beginPath(); g.arc(10, 10, 1.3, 0, 7); g.fill(); });
    const puff = (c) => make(120, 40, 1, (g) => { const r = k.rng(3); for (let i = 0; i < 16; i++) { g.save(); g.translate(28 + r() * 64, 20 + (r() - .5) * 8); g.scale(2, .8); k.glow(g, 0, 0, 13, c, .28, false); g.restore(); } });
    const leaf = make(12, 10, q * 1.4, (g) => { const r = k.rng(6); for (let i = 0; i < 9; i++) { g.fillStyle = k.mix("#14493f", "#c9d57e", r() * r() * 1.1); g.beginPath(); g.ellipse(3 + r() * 6, 3 + r() * 4, 1.9, 1.05, r() * 3, 0, 7); g.fill(); } });
    return S = { key, L, late: make(w, h, q, (g) => paint(g, L, k, 1)), plants: [0, 1, 2, 3, 4].map((i) => plant(k, i, q * 1.2)), ember: dot("#ffe2b0", "#ff6a2a"), fly: dot("#fdffd8", "#c8ee6a"), glow: make(80, 80, 1, (g) => k.glow(g, 40, 40, 40, "#ffffff", 1)), warm: make(80, 80, 1, (g) => k.glow(g, 40, 40, 40, "#ffb56a", 1)), gold: make(80, 80, 1, (g) => k.glow(g, 40, 40, 40, "#f4ec9a", 1)), smoke: puff("#33333a"), fog: puff("#cfd8c4"), leaf, R: (() => { const r = k.rng(17), a = []; for (let i = 0; i < 700; i++) a.push(r()); return a; })() }; };
  const fr = (x) => x - Math.floor(x), A = (x) => Math.max(0, Math.min(1, x));
  SC["ashes-blood"] = { cd: "arcane-league-of-legends-season-2-soundtrack", song: /^to ashes and blood/i,
    back(g, W, H, u, k) { S = null; const s = get(W, H, u, k); g.scale(u, u); paint(g, s.L, k, 0); },
    move(g, W, H, u, k, t, p) {
      const s = get(W, H, u, k), L = s.L, { w, h, cx, hw, P } = L, R = s.R, m = k.ease((p - .06) / .82), old = 1 - k.ease((p - .3) / .5); g.scale(u, u);
      g.globalAlpha = A(m); g.drawImage(s.late, 0, 0, w, h);
      // smoke above the far city thins out, mist wanders in the gorge
      for (let i = 0; i < 6; i++) { const x = fr(i * .171 + t * .0035) * (w + 240) - 120, f = A(Math.min(x + 120, w + 120 - x) / 120); g.globalAlpha = A(.75 * old * f); g.drawImage(s.smoke, x - 90, 34 + (i * 17 % 30), 180, 34); }
      g.save(); g.beginPath(); [-1, 1].forEach((d) => { const a = P(d * (hw + 16), .3, 34), b = P(d * (hw + 16), 1.22, 34); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(d < 0 ? -9 : w + 9, h + 40); g.lineTo(d < 0 ? -9 : w + 9, a[1]); }); g.clip();
      for (let i = 0; i < 5; i++) { const x = fr(i * .23 + t * .006 * (1 + i % 2 * .5)) * (w + 200) - 100, f = A(Math.min(x + 100, w + 100 - x) / 90); g.globalAlpha = A((.3 + .12 * Math.sin(t * .3 + i)) * f); g.drawImage(s.fog, x - 90, 116 + i * 9 % 32, 180, 34); } g.restore();
      // light in the gate breathes
      g.globalCompositeOperation = "lighter"; const pu = .5 + .5 * Math.sin(t * 1.3); g.globalAlpha = A((.2 + .12 * pu) * (1 - m)); g.drawImage(s.warm, cx - 70, 26, 140, 124); g.globalAlpha = A((.09 + .08 * pu) * m); g.drawImage(s.gold, cx - 80, 18, 160, 140); g.globalCompositeOperation = "source-over";
      // tree comes into leaf
      L.tips.forEach((o, i) => { const f = k.ease((p - .34 - o[2] * .32) / .24); if (f <= 0) return; const z = (7 + o[2] * 5) * f, x = o[0] + Math.sin(t * 1.1 + i) * .5; g.globalAlpha = 1; g.drawImage(s.leaf, x - z / 2, o[1] - z * .4 + Math.sin(t * .9 + i * 2) * .3, z, z * .83); });
      // banners, far to near
      g.globalAlpha = 1; L.poles.forEach((o) => { if (o.bare) return; const b = P(o.d * (hw - 9), o.s, 0), z = o.s; g.save(); g.translate(b[0], b[1]); g.scale(z, z); g.rotate(o.lean); g.translate(o.d > 0 ? -35 : 7, -100.5);
        const c0 = o.tint ? k.mix("#3a4448", "#0f4048", m) : k.mix("#53262a", "#5c2a2c", m), c1 = o.tint ? k.mix("#8d8a84", "#4f9a92", m) : k.mix("#c4583a", "#d97a50", m), n = 8, ww = 28 / n;
        const X = (c, v) => c * ww * (1 - v * .06) + v * v * (5 * Math.sin(t * .8 + o.ph) + 4) + v * 1.6 * Math.sin(t * 1.9 + o.ph + v * 4);
        for (let c = 0; c < n; c++) { const l = o.len * (.72 + .28 * o.cut[c]) + (c % 3 === 1 ? 5 : 0), w0 = Math.sin(t * 1.7 + o.ph - c * .85), sh = A(.42 + .36 * w0); g.fillStyle = sh > .5 ? c1 : c0; const Y = (v) => l * v + Math.sin(t * 1.5 + c * .7 + o.ph) * v; g.beginPath(); g.moveTo(X(c, 0) - .2, 0); g.quadraticCurveTo(X(c, .5) - .2, Y(.5), X(c, 1) - .2, Y(1) - o.cut[(c + 3) % 8] * 7); g.lineTo(X(c + .45, 1), Y(1) + 2 + o.cut[c] * 4); g.lineTo(X(c + 1, 1) + .2, Y(1) - o.cut[(c + 5) % 8] * 8); g.quadraticCurveTo(X(c + 1, .5) + .2, Y(.5), X(c + 1, 0) + .2, 0); g.fillStyle = c1; g.fill(); g.globalAlpha = A(1 - sh * 1.15); g.fillStyle = c0; g.fill(); g.globalAlpha = 1; }
        g.fillStyle = c0; g.fillRect(-1, -.6, 30, 3); g.restore(); });
      // broken lamps: a dying spark, later a home for fireflies
      g.globalCompositeOperation = "lighter"; L.poles.forEach((o, i) => { const b = P(o.d * (hw - 9), o.s, 0), y = -o.hgt - 9, x = b[0] - Math.sin(o.lean) * y * o.s, Y = b[1] + Math.cos(o.lean) * y * o.s, z = o.s * 46, f = k.ease((p - .35 - i * .035) / .2), a = .22 * old * (.6 + .4 * Math.sin(t * 2.1 + i * 2)); if (a > .01) { g.globalAlpha = A(a); g.drawImage(s.warm, x - z / 2, Y - z / 2, z, z); } if (f > 0) { g.globalAlpha = A(f * (.62 + .16 * Math.sin(t * 1.1 + i))); g.drawImage(s.gold, x - z * .8, Y - z * .8, z * 1.6, z * 1.6); for (let j = 0; j < 3; j++) { const q = 13 * o.s; g.globalAlpha = A(f * (.6 + .4 * Math.sin(t * 1.7 + j * 2 + i))); g.drawImage(s.fly, x + Math.sin(t * (.9 + j * .3) + j * 2) * 4 * o.s - q / 2, Y + Math.cos(t * (1.1 + j * .2) + j) * 5 * o.s - q / 2, q, q); } } });
      g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
      // life between the stones
      L.plants.forEach((o) => { const f = k.ease((p - o.at) / .3); if (f <= .01) return; const b = P(o.X, o.s, 0), z = o.s * o.z * (o.ty === 2 || o.ty === 3 ? .74 : 1) * (.25 + .75 * f), sw = Math.sin(t * 1.2 + o.ph) * .07 + .02; g.save(); g.translate(b[0], b[1]); g.transform(z * o.f, 0, sw * z, z * (.4 + .6 * f), 0, 0); g.globalAlpha = A(f * 3); g.drawImage(s.plants[o.ty], -30, -46, 60, 50); g.restore(); });
      // falling ash
      const nA = Math.round(w / 4.2); for (let i = 0; i < nA; i++) { const a = R[i], b = R[i + 210], c = R[i + 420], f = A((old * 1.25 - c) * 5); if (f <= 0) continue; const v = fr(b + t * (.03 + a * .045)), y = 12 + v * (h - 6), x = fr(a + t * .009 * (1 + b) + Math.sin(t * .7 + i) * .006) * (w + 10) - 5, z = .7 + c * c * 2.1; g.globalAlpha = A(f * (.35 + .5 * b) * Math.min(1, v * 6, (1 - v) * 7)); g.fillStyle = i % 3 ? "#c9beb5" : "#80797a"; const e = z * (.45 + .5 * Math.abs(Math.sin(t * 1.3 + i))); g.fillRect(x, y, z, e); }
      // embers ride the wind, one by one they settle into slow fireflies
      g.globalCompositeOperation = "lighter"; const nE = Math.round(w / 6.5); for (let i = 0; i < nE; i++) { const a = R[i + 60], b = R[i + 260], c = R[i + 460], d = R[i + 160], f = k.ease((p - .12 - d * .5) / .2);
        if (f < 1) { const v = fr(c + t * (.035 + b * .04)), x = fr(a + v * .16) * w + Math.sin(t * 1.1 + i) * 5, y = 172 - v * 140, z = 5 + b * 9; g.globalAlpha = A((1 - f) * Math.min(1, v * 6, (1 - v) * 3) * (.65 + .35 * Math.sin(t * 2.3 + i * 3))); g.drawImage(s.ember, x - z / 2, y - z / 2, z, z); }
        if (f > 0) { const x = a * w + Math.sin(t * .31 + i) * 13 + Math.sin(t * .83 + i * 2) * 4, y = 78 + Math.pow(c, .8) * 90 + Math.sin(t * .47 + i * 1.7) * 8, z = 6 + b * 11; g.globalAlpha = A(f * (.5 + .5 * Math.sin(t * (.8 + b * .7) + i * 2.4))); g.drawImage(s.fly, x - z / 2, y - z / 2, z, z); } }
      g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
    } };
}
