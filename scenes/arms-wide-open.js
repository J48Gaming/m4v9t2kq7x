// Original drawing; no cover art, logos, characters or lyrics.
{
  // Lengths are in units of u. Three light states (before dawn, pink dawn, sunrise) are painted once and melted into each other.
  let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const poly = (g, a, c) => { g.beginPath(); for (let i = 0; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); if (c) { g.fillStyle = c; g.fill(); } };
  const P = [
    { sky: [[0, "#101a33"], [.3, "#1f2f52"], [.62, "#43577f"], [.85, "#7f7d9c"], [1, "#b0909f"]], cb: "#2a3a5e", cl: "#75799d", ca: .55,
      far: ["#46567b", "#334466"], f0: "#4b5570", f1: "#161e30", tk: ["#5d6480", "#39435f", "#6f7189", "#2a334b"], path: "#5c617c", yard: "#26344a",
      wall: "#46567a", wall2: "#55658a", end: "#6c7797", roof: "#1d2841", roof2: "#2b3956", trim: "#7482a3", dark: "#111a2e", rim: "#8a8ba8", tree: ["#131d32", "#1c2942", "#33415f"], st: "#465069", ear: "#5f6782", hi: "#9591a6", fr: ["#0c1322", "#141d30", "#27324a"], win: 1 },
    { sky: [[0, "#33507f"], [.28, "#667ba6"], [.55, "#b697b3"], [.8, "#f0aaa6"], [1, "#ffd0a8"]], cb: "#6f749f", cl: "#ffb3a6", ca: .7,
      far: ["#a88fae", "#7c739b"], f0: "#c79a88", f1: "#3f3549", tk: ["#d9aa8c", "#94737c", "#eebc98", "#6b566a"], path: "#dcae9a", yard: "#55586e",
      wall: "#77809f", wall2: "#8c91ad", end: "#e5b3ac", roof: "#3a4364", roof2: "#59597c", trim: "#c9b4bf", dark: "#262c47", rim: "#ffc3ad", tree: ["#2c3350", "#48486a", "#a77f8c"], st: "#a67f74", ear: "#d39f80", hi: "#ffcfa2", fr: ["#231f33", "#3a3047", "#7d5b60"], win: .8 },
    { sky: [[0, "#4a86bd"], [.28, "#8fb3d3"], [.55, "#e8bfc0"], [.8, "#ffbb98"], [1, "#ffdf9e"]], cb: "#a9a4c0", cl: "#ffdcb8", ca: .8,
      far: ["#e0b4ae", "#ac94a4"], f0: "#f6cb80", f1: "#6d4a3c", tk: ["#ffd98c", "#c68e54", "#fff0b4", "#9c6a48"], path: "#ffe0ae", yard: "#8b8a66",
      wall: "#a3a6b8", wall2: "#bdbbc6", end: "#ffe2ba", roof: "#55587a", roof2: "#82758f", trim: "#f2dcc6", dark: "#3c3c56", rim: "#fff0c4", tree: ["#474a50", "#6d6a58", "#d9ac6e"], st: "#c08c4a", ear: "#e9b45c", hi: "#fff0ae", fr: ["#3d2a2c", "#66442f", "#b07a42"], win: .4 }];
  const build = (W, H, u, k, q) => {
    const w = W / u, h = H / u, wide = w > 560, hz = h - 64, x1 = wide ? w * .27 : 84, sx = wide ? x1 + 236 : Math.min(w * .69, x1 + 190), gy = hz + 33;
    const top = (x) => hz - 9 * Math.exp(-(((x - sx) / 105) ** 2)) + 1.6 * Math.sin(x * .021 + 1) + .5 * Math.sin(x * .09);
    const A = [x1 + 2, gy + 8], B = [x1 + 70, gy + 21], C = [sx + 52, hz + 24], D = [sx, top(sx) + 1];
    const way = (s) => { const r = 1 - s, a = r * r * r, b = 3 * r * r * s, c = 3 * r * s * s, d = s * s * s; return [a * A[0] + b * B[0] + c * C[0] + d * D[0], a * A[1] + b * B[1] + c * C[1] + d * D[1]]; };
    const wd = (s) => 9.5 - 7.4 * s, PT = Array.from({ length: 81 }, (_, i) => way(i / 80));
    const onPath = (x, y, m) => PT.some((c, i) => Math.abs(x - c[0]) < wd(i / 80) * 1.25 + m && Math.abs(y - c[1]) < 2.4 + m * .3);
    const inYard = (x, y) => ((x - x1 + 46) / 100) ** 2 + ((y - gy - 1) / 13) ** 2 < 1;
    // the wheat blades and the clouds are drawn once as plain shapes and then tinted for each light, so nothing swaps places while the light melts
    const fy = hz - 14, fh = h - fy, mr = k.rng(43), nb = Math.round(w * 9);
    const blades = [0, 1, 2, 3].map(() => make(w, fh, Math.min(q, 1.8), (g) => { g.translate(0, -fy); for (let z = 0; z < 4; z++) { g.strokeStyle = k.col("#ffffff", .5 - z * .04); g.lineWidth = .45 + z * .2; g.beginPath(); for (let i = 0; i < nb / 16; i++) { const d = (z + mr()) / 4, x = mr() * w, y0 = top(x), y = y0 + 1 + d * d * (h - y0 + 6), l = 1.3 + d * 7; g.moveTo(x, y); g.lineTo(x + (mr() - .3) * l * .5, y - l); if (i % 40 === 39) { g.stroke(); g.beginPath(); } } g.stroke(); } }));
    const PF = [], c = k.rng(907);
    for (let i = 0, n = Math.round(w / 11); i < n; i++) {
      const e = Math.pow(c(), .8), y = hz - 13 - e * (hz - 34), x = c() * w, len = (15 + 44 * e) * (.6 + c() * .8), th = 1.1 + 4.2 * e, tilt = (x - sx) / w * -.22 * e, near = k.cl(1 - Math.abs(x - sx) / 330, .15, 1), pf = [];
      for (let j = 0; j < 15; j++) { const d = c() * 2 - 1, f = 1 - d * d; const rr = len * (.13 + .15 * c()), ty = th * (.3 + f * .7) * (.6 + c() * .5); pf.push([d * len, rr, ty, (c() - .6) * th * f]); }
      PF.push([x, y, tilt, near, pf]); }
    const cloud = (lit) => make(w, hz, Math.min(q, 1.6), (g) => PF.forEach(([x, y, tilt, near, pf]) => { g.save(); g.translate(x, y); g.rotate(tilt); g.fillStyle = k.col("#ffffff", lit ? .29 * near : .288); pf.forEach(([lx, rr, ty, oy]) => { g.beginPath(); if (lit) g.ellipse(lx + (x < sx ? 1.5 : -1.5), oy + ty * .5, rr * .85, ty * .48, 0, 0, 7); else g.ellipse(lx, oy, rr, ty, 0, 0, 7); g.fill(); }); g.restore(); }));
    const cloudA = cloud(0), cloudB = cloud(1);
    const pad = {}, tint = (g, m, col, a, y, hh) => { const id = m.width + "," + m.height, n = pad[id] || (pad[id] = make(m.width, m.height, 1, () => {})), o = n.getContext("2d"); o.globalCompositeOperation = "copy"; o.drawImage(m, 0, 0); o.globalCompositeOperation = "source-in"; o.fillStyle = col; o.fillRect(0, 0, n.width, n.height); g.globalAlpha = a; g.drawImage(n, 0, y, w, hh); g.globalAlpha = 1; };
    const paint = (g, L) => {
      const r = k.rng(41); k.sky(g, w, hz + 4, L.sky); g.fillStyle = L.f1; g.fillRect(0, hz + 4, w, h);
      const rs = k.rng(47); if (L === P[0]) for (let i = 0; i < w * .2; i++) { const y = rs() * hz * .62; g.fillStyle = k.col("#dfe6ff", (.75 - y / hz) * (.35 + rs() * .65)); const z = rs() < .12 ? 1.3 : .7; g.fillRect(rs() * w, y, z, z); }
      k.glow(g, sx, hz, 170, L.sky[4][1], L === P[0] ? .28 : .42);
      // long clouds that fan out from the place where the sun comes up
      tint(g, cloudA, L.cb, L.ca / .8, 0, hz); tint(g, cloudB, L.cl, L.ca / .8, 0, hz);
      // far hills with tree lines
      L.far.forEach((fc, j) => { const r2 = k.rng(300 + j); g.fillStyle = fc; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w + 2; x += 2) g.lineTo(x, hz - (j ? 3.5 : 9) - (j ? 2.5 : 5) * Math.sin(x * (j ? .023 : .013) + j * 2 + 2) - (j ? 1.6 * r2() : .3 * r2())); g.lineTo(w, h); g.fill(); });
      // a windpump and barn a long way off
      const bx = wide ? w * .735 : w * .925, by = top(bx) + 1; g.strokeStyle = L.tree[1]; g.lineWidth = .7; g.beginPath(); g.moveTo(bx - 3, by); g.lineTo(bx, by - 25); g.lineTo(bx + 3, by); g.moveTo(bx - 2.2, by - 7); g.lineTo(bx + 1.2, by - 14); g.moveTo(bx + 2.2, by - 7); g.lineTo(bx - 1.2, by - 14); g.stroke();
      poly(g, [bx - 27, by + 1, bx - 27, by - 8, bx - 24, by - 12, bx - 19, by - 14.5, bx - 14, by - 12, bx - 11, by - 8, bx - 11, by + 1], L.tree[1]); poly(g, [bx - 27, by - 8, bx - 24, by - 12, bx - 19, by - 14.5, bx - 19, by - 13.5, bx - 23.4, by - 11, bx - 26, by - 7.4], L.rim);
      // the field
      const q1 = g.createLinearGradient(0, hz - 9, 0, h); q1.addColorStop(0, L.f0); q1.addColorStop(.35, k.mix(L.f0, L.f1, .38)); q1.addColorStop(1, L.f1); g.fillStyle = q1; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w + 2; x += 2) g.lineTo(x, top(x)); g.lineTo(w, h); g.fill();
      const lit = g.createRadialGradient(sx, hz, 0, sx, hz, 150); lit.addColorStop(0, k.col(L.hi, .5)); lit.addColorStop(1, k.col(L.hi, 0)); g.fillStyle = lit; g.save(); g.clip(); g.fillRect(sx - 150, hz - 12, 300, h); g.restore();
      g.lineCap = "round"; blades.forEach((m, b) => tint(g, m, L.tk[b], 1, fy, fh));
      // yard and the trodden path
      g.fillStyle = k.col(L.yard, .95); g.beginPath(); g.ellipse(x1 - 46, gy + 1, 100, 12, 0, 0, 7); g.fill();
      [[1.35, L.f1, .35], [1, L.path, .8], [.45, L.hi, .28]].forEach((o) => { g.fillStyle = k.col(o[1], o[2]); g.beginPath(); PT.forEach((c, i) => g.lineTo(c[0] - wd(i / 80) * o[0], c[1])); for (let i = 80; i >= 0; i--) g.lineTo(PT[i][0] + wd(i / 80) * o[0], PT[i][1] + (1 - i / 80) * 1.5); g.fill(); });
      for (let b = 0; b < 3; b++) { g.strokeStyle = k.col([L.tree[2], L.yard, L.rim][b], .55); g.lineWidth = .6; g.beginPath(); for (let i = 0; i < 170; i++) { const a = r() * 6.3, d = Math.sqrt(r()), x = x1 - 46 + Math.cos(a) * 100 * d, y = gy + 1 + Math.sin(a) * 12 * d; if (onPath(x, y, 0)) continue; g.moveTo(x, y); g.lineTo(x + r() * 1.4, y - 1.5 - r() * 2.4); } g.stroke(); }
      // trees: [x, ground, size]
      const tree = (tx, ty, z, sd) => { const o = k.rng(sd); g.fillStyle = k.col(L.dark, .35); g.beginPath(); g.ellipse(tx - z * .25, ty, z * .75, z * .06, 0, 0, 7); g.fill(); g.strokeStyle = L.tree[0]; g.lineCap = "round"; [[0, 0, 0, -.55, .1], [0, -.35, -.3, -.75, .05], [0, -.4, .3, -.8, .05]].forEach((s) => { g.lineWidth = z * s[4]; g.beginPath(); g.moveTo(tx + s[0] * z, ty + s[1] * z); g.lineTo(tx + s[2] * z, ty + s[3] * z); g.stroke(); });
        const bl = Array.from({ length: 120 }, () => { const a = o() * 6.3, d = Math.sqrt(o()); return [tx + Math.cos(a) * d * z * .6, ty - z * .88 + Math.sin(a) * d * z * .36, z * (.05 + o() * .08)]; }), sd2 = tx < sx ? 1 : -1;
        [[0, 0, 1, 4], [.05, 1, .8, 4], [.07, 2, .34, 7]].forEach((m) => { g.fillStyle = m[1] === 2 ? k.mix(L.tree[1], L.tree[2], .5) : L.tree[m[1]]; g.beginPath(); bl.forEach((b, i) => { const e = (b[0] - tx) * sd2 / z - (b[1] - ty + z * .88) / z * .8; if (m[1] === 2 && e < .1 && i % 3) return; for (let j = 0; j < m[3]; j++) { const sp = m[1] === 2 ? 2.3 : 1.35, rx = b[2] * m[2] * (.45 + o() * .5), X = b[0] + sd2 * m[0] * z + (o() - .5) * b[2] * sp, Y = b[1] - m[0] * z * .5 + (o() - .5) * b[2] * sp, an = o() * 3; g.moveTo(X + Math.cos(an) * rx, Y + Math.sin(an) * rx); g.ellipse(X, Y, rx, rx * .6, an, 0, 6.2832); } if (i % 6 === 5) { g.fill(); g.beginPath(); } }); g.fill(); }); };
      if (wide) { tree(x1 - 150, gy - 1, 62, 12); tree(x1 - 196, gy - 6, 44, 15); tree(w - 62, hz + 20, 74, 21); }
      // farmhouse, its gable end turned to the sunrise
      const x0 = x1 - 122, ey = gy - 50, ry = gy - 82, xe = x1 + 21, fl = gy - 6; g.fillStyle = k.col(L.dark, .4); g.beginPath(); g.ellipse(x1 - 60, gy + 1, 92, 4.5, 0, 0, 7); g.fill();
      const cx = x1 - 34; g.fillStyle = L.roof; g.fillRect(cx, ry - 11, 9, 16); g.fillStyle = L.end; g.fillRect(cx + 9, ry - 11, 3.4, 14); g.fillStyle = L.trim; g.fillRect(cx - 1, ry - 12.4, 14.4, 2); 
      g.fillStyle = L.wall; g.fillRect(x0, ey - 2, x1 - x0, gy - ey + 1); poly(g, [x1, gy, x1, ey - 2, x1 + 10, ry + 2, xe, ey + 1, xe, gy - 3], L.end);
      g.fillStyle = k.col(L.dark, .13); for (let y = ey; y < gy; y += 3) g.fillRect(x0, y, x1 - x0, .7); for (let y = ry + 9; y < gy - 3; y += 3) { const f = y < ey ? (y - ry - 2) / (ey - ry - 2) : 1; g.fillRect(x1 + 10 - 10 * f, y, 21 * f - (f < 1 ? 0 : 0), .6); }
      const win = (x, y, a, b, on) => { g.fillStyle = L.trim; g.fillRect(x - 1.3, y - 1.5, a + 2.6, b + 3.2); if (on) { const z = g.createLinearGradient(0, y, 0, y + b); z.addColorStop(0, k.mix(L.sky[1][1], "#ffd07a", L.win + .2)); z.addColorStop(1, k.mix(L.sky[1][1], "#ffaf52", L.win + .2)); g.fillStyle = z; } else g.fillStyle = k.mix(L.dark, L.sky[1][1], .45); g.fillRect(x, y, a, b);
        if (on) { g.fillStyle = k.col("#fff0c8", .5); poly(g, [x, y, x + a * .36, y, x + a * .1, y + b * .8, x, y + b * .8]); g.fill(); poly(g, [x + a, y, x + a * .64, y, x + a * .9, y + b * .8, x + a, y + b * .8]); g.fill(); g.fillStyle = "#8a4c2c"; g.fillRect(x + a * .42, y + b - 4, 3, 4); g.fillStyle = "#5d6b3c"; g.beginPath(); g.ellipse(x + a * .42 + 1.5, y + b - 5.5, 2.6, 2.3, 0, 0, 7); g.fill(); }
        g.fillStyle = L.trim; g.fillRect(x + a / 2 - .4, y, .8, b); g.fillRect(x, y + b * .45, a, .8); };
      win(x1 + 7.6, ey - 12, 4.6, 9, 0); win(x1 + 7, gy - 34, 6, 15, 0);
      // front roof and dormer
      poly(g, [x0 - 6, ey, x0 + 8, ry, x1 + 10, ry, x1 + 3, ey], L.roof); g.strokeStyle = k.col(L.roof2, .7); g.lineWidth = .5; g.beginPath(); for (let i = 1; i < 11; i++) { const f = i / 11; g.moveTo(x0 - 6 + 14 * f, ey + (ry - ey) * f); g.lineTo(x1 + 3 + 7 * f, ey + (ry - ey) * f); } g.stroke();
      const rg = g.createLinearGradient(x1 - 80, 0, x1 + 10, 0); rg.addColorStop(0, k.col(L.roof2, 0)); rg.addColorStop(1, k.col(L.roof2, .8)); poly(g, [x0 - 6, ey, x0 + 8, ry, x1 + 10, ry, x1 + 3, ey], rg);
      g.strokeStyle = L.rim; g.lineWidth = 1.1; g.beginPath(); g.moveTo(x0 + 8, ry); g.lineTo(x1 + 10, ry); g.lineTo(xe + 2.5, ey + 3); g.stroke(); g.strokeStyle = L.trim; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x1 + 10, ry + .8); g.lineTo(x1 + 2.6, ey + .6); g.stroke();
      const dx = x1 - 72; poly(g, [dx, ey - 4, dx, ry + 13, dx + 10, ry + 4, dx + 20, ry + 13, dx + 20, ey - 4], L.wall2); poly(g, [dx + 10, ry + 2, dx + 34, ry + 2, dx + 27, ry + 9, dx + 22.5, ry + 14], L.roof2); poly(g, [dx - 2.5, ry + 14, dx + 10, ry + 2, dx + 22.5, ry + 14, dx + 20.5, ry + 14.6, dx + 10, ry + 4.8, dx - .5, ry + 14.6], L.trim); win(dx + 6, ry + 13, 8, 10, 0);
      // porch: shade, lit window, door, floor, posts, rail, steps
      const px0 = x0 - 4, px1 = x1 - 1, pt = gy - 42; g.fillStyle = k.col(L.dark, .42); g.fillRect(x0, pt, x1 - x0, 36);
      win(x1 - 63, gy - 32, 17, 16, 1); if (wide) win(x1 - 105, gy - 32, 14, 16, 0);
      g.fillStyle = L.trim; g.fillRect(x1 - 31.5, gy - 34, 15, 28); g.fillStyle = k.mix(L.dark, "#8d3f38", .45); g.fillRect(x1 - 30, gy - 32.5, 12, 26.5); g.fillStyle = k.mix(L.dark, "#ffc56e", .3 + .3 * L.win); g.fillRect(x1 - 27.5, gy - 30, 7, 9); g.fillStyle = L.rim; g.fillRect(x1 - 20, gy - 19, 1, 1.4);
      g.fillStyle = L.wall2; g.fillRect(px0, fl, px1 - px0, 2); g.fillStyle = L.dark; g.fillRect(px0, fl + 2, px1 - px0, 5); g.fillStyle = L.wall; for (let x = px0; x < px1; x += 3) g.fillRect(x, fl + 2, 1, 4.6);
      g.fillStyle = k.col("#ffc46c", .4 * L.win); poly(g, [x1 - 62, fl, x1 - 46, fl, x1 - 40, fl + 2, x1 - 66, fl + 2]); g.fill();
      // rocking chair
      g.strokeStyle = L.dark; g.lineWidth = 1.2; const ch = x1 - 78; g.beginPath(); g.moveTo(ch - 1, fl - 15); g.lineTo(ch + 2, fl - 6); g.lineTo(ch + 10, fl - 6.5); g.moveTo(ch + 2, fl - 6); g.lineTo(ch + 1, fl - 1); g.moveTo(ch + 9, fl - 6); g.lineTo(ch + 10, fl - 1); g.moveTo(ch + 1, fl - 10); g.lineTo(ch + 9, fl - 10); g.lineTo(ch + 9, fl - 6); g.moveTo(ch - 3, fl - 2); g.quadraticCurveTo(ch + 5, fl + 1.4, ch + 13, fl - 2); g.stroke();
      poly(g, [px0 - 4, pt + 4, px0 + 2, pt - 7, x1, pt - 7, x1 + 5, pt + 4], L.roof); poly(g, [px0 + 40, pt + 4, px0 + 60, pt - 7, x1, pt - 7, x1 + 5, pt + 4], k.col(L.roof2, .75)); g.fillStyle = L.trim; g.fillRect(px0 - 4, pt + 3.4, x1 + 9 - px0, 1.8); g.fillStyle = L.rim; g.fillRect(x1 - 70, pt - 7.4, 70, .7);
      const posts = [x1 - 3, x1 - 38, x1 - 73, x1 - 108]; posts.forEach((x) => { g.fillStyle = L.trim; g.fillRect(x, pt + 5, 2.6, 32); g.fillStyle = L.rim; g.fillRect(x + 1.8, pt + 5, .9, 32); g.fillStyle = L.trim; g.fillRect(x - 1, pt + 5, 4.6, 1.6); });
      g.fillStyle = L.trim; g.fillRect(px0, fl - 10, x1 - 36 - px0, 1.2); g.fillRect(px0, fl - 2.4, x1 - 36 - px0, .8); for (let x = px0; x < x1 - 38; x += 3.5) g.fillRect(x, fl - 10, .8, 8);
      [0, 1, 2].forEach((i) => { g.fillStyle = [L.wall2, L.trim, L.trim][i]; g.fillRect(x1 - 33 - i, fl + 1.6 + i * 2.6, 26 + i * 3, 1.3); g.fillStyle = L.wall; g.fillRect(x1 - 33 - i, fl + 2.9 + i * 2.6, 26 + i * 3, 1.5); });
      // foundation plants and a fence that ties house and field
      const o = k.rng(5); for (let i = 0; i < 330; i++) { const x = o() < .78 ? x0 + o() * 87 : x1 - 2 + o() * 25, d = o(), y = gy + 1.5 - d * (4.5 + 2 * Math.sin(x * .5)); g.fillStyle = L.tree[d > .7 && o() < .6 ? 2 : o() < .5 ? 0 : 1]; g.beginPath(); g.ellipse(x, y, 1.1, .7, o() * 3, 0, 7); g.fill(); }
      const fence = (a, b, f) => { let pv = null; for (let x = a; x <= b; x += 17) { const y = f(x), z = 11; g.fillStyle = k.col(L.dark, .85); g.fillRect(x, y - z, 1.8, z); g.fillStyle = L.rim; g.fillRect(x + (x < sx ? 1.3 : 0), y - z, .6, z); if (pv) { g.strokeStyle = k.col(L.dark, .8); g.lineWidth = .9; [.82, .42].forEach((m) => { g.beginPath(); g.moveTo(pv[0], pv[1] - z * m); g.lineTo(x, y - z * m); g.stroke(); }); } pv = [x + 1, y]; } };
      if (wide) { fence(-6, x1 - 126, () => gy + 2); fence(sx + 175, w + 10, (x) => hz + 21 - (x - sx - 175) * .012); }
    };
    const st = [];
    // bundles of wheat, root at the middle of the lower edge
    const clump = (st1, ear, hi, sd) => make(30, 40, q * 1.1, (g) => { const r = k.rng(sd); g.translate(15, 40); g.lineCap = "round"; for (let i = 0; i < 9; i++) { const bx = (r() - .5) * 11, l = 24 + r() * 11, ex = bx + (r() - .42) * 9, a = Math.atan2(ex - bx, l) * 1.7 + .14; g.strokeStyle = st1; g.lineWidth = .8; g.beginPath(); g.moveTo(bx, 0); g.quadraticCurveTo(bx, -l * .6, ex, -l + 6); g.stroke(); if (i % 3 === 0) { g.beginPath(); g.moveTo(bx, -l * .4); g.quadraticCurveTo(bx + 3, -l * .6, bx + 6, -l * .45); g.stroke(); }
      g.save(); g.translate(ex, -l + 6); g.rotate(a); g.strokeStyle = ear; g.lineWidth = .35; g.beginPath(); for (let j = -2; j <= 2; j++) { g.moveTo(0, -4); g.lineTo(j * 1.3, -10.5); } g.stroke(); for (let j = 0; j < 4; j++) { g.fillStyle = ear; g.beginPath(); g.ellipse(-.8, -j * 1.8, 1, 1.5, -.4, 0, 7); g.fill(); g.fillStyle = hi; g.beginPath(); g.ellipse(.8, -j * 1.8 - .5, .85, 1.35, .4, 0, 7); g.fill(); } g.restore(); } });
    const mid = P.map((L) => [1, 2, 3].map((i) => clump(L.st, L.ear, k.mix(L.ear, L.hi, L === P[0] ? .3 : .6), i * 7))), fr = P.map((L) => [1, 2, 3].map((i) => clump(L.fr[0], L.fr[1], L.fr[2], i * 11)));
    const r = k.rng(66), M = [], F = [];
    for (let i = 0; i < w * .4; i++) { const x = r() * w, d = .25 + r() * .75, y = top(x) + 6 + d * d * 50, z = .2 + (y - hz) / 56 * .5; if (y > h + 6 || inYard(x, y - 4) || (x < x1 + 40 && x > x1 - 150 && y > gy - 14) || (y - z * 30 < gy && x > x1 - 125 && x < x1 + 24 && y < gy + 14) || onPath(x, y, 3) || onPath(x, y - 6, 2)) continue; M.push([x, y, z, i % 3]); }
    M.sort((a, b) => a[1] - b[1]);
    const still = (c) => c[2] < .31 && !onPath(c[0], c[1], 16), MM = M.filter((c) => !still(c));
    // each light is painted when it is first needed, or a moment after the scene has started
    const need = (j) => { if (!st[j]) { const c = st[j] = make(w, h, q, (g) => paint(g, P[j])), g = c.getContext("2d"); M.filter(still).forEach((m) => { g.setTransform(q, 0, -.09 * q, q, m[0] * q, m[1] * q); g.drawImage(mid[j][m[3]], -15 * m[2], -40 * m[2], 30 * m[2], 40 * m[2]); }); } return st[j]; }; need(0);
    for (let x = -4, i = 0; x < w + 10; x += 10, i++) { const e = Math.pow(k.cl(x / w, 0, 1), 3), e2 = wide ? Math.pow(1 - k.cl(x / w, 0, 1), 6) : 0; F.push([x + r() * 5, h + 13 + 11 * Math.exp(-(((x - x1 - 62) / 66) ** 2)) - r() * 5 - 9 * Math.max(e, e2), .85 + r() * .25 + .4 * Math.max(e, e2), i % 3]); }
    const x0 = x1 - 122, ey = gy - 50, ry = gy - 82, sk = new Path2D(); sk.moveTo(-1, -1); sk.lineTo(w + 1, -1); for (let x = Math.ceil(w) + 1; x > x1 + 21; x -= 3) sk.lineTo(x, top(x)); [x1 + 21, ey + 1, x1 + 10, ry, x1 - 21, ry, x1 - 21, ry - 12, x1 - 35, ry - 12, x1 - 35, ry, x0 + 8, ry, x0 - 6, ey, x0 - 6, hz].forEach((v, i, a) => { if (i % 2) sk.lineTo(a[i - 1], v); }); sk.lineTo(-1, hz); sk.closePath();
    const sun = make(120, 120, q, (g) => { const a = g.createRadialGradient(60, 60, 0, 60, 60, 60); [[0, "#fffbe6", 1], [.31, "#fff6d0", 1], [.335, "#ffd488", .75], [.45, "#ffc98c", .32], [1, "#ffb08c", 0]].forEach((s) => a.addColorStop(s[0], k.col(s[1], s[2]))); g.fillStyle = a; g.fillRect(0, 0, 120, 120); });
    const lamp = make(80, 80, 1, (g) => k.glow(g, 40, 40, 40, "#ffb75c", .55)), puff = make(20, 20, q, (g) => { const a = g.createRadialGradient(10, 10, 0, 10, 10, 10); a.addColorStop(0, "rgba(214,206,222,.5)"); a.addColorStop(1, "rgba(214,206,222,0)"); g.fillStyle = a; g.fillRect(0, 0, 20, 20); });
    const like = (c) => { const n = document.createElement("canvas"); n.width = c.width; n.height = c.height; return n; };
    return { f: -1, now: like(st[0]), nm: mid[0].map(like), nf: fr[0].map(like), bx: wide ? w * .735 : w * .925, key: [W, H, u].join(), w, h, hz, x1, sx, gy, ry, wide, top, way, need, calls: 0, mid, fr, M: MM, F, q, sk, sun, lamp, puff };
  };
  const get = (g, W, H, u, k) => { const q = Math.max(1, Math.min(3, (g.getTransform().a || 1) * u)); if (!S || S.key !== [W, H, u].join() || q > S.q + .01) S = build(W, H, u, k, q); return S; };
  // a small standing figure, z = full height, feet at 0,0. sw = step -1..1, arm = 0 at the side .. 1 stretched out
  const body = (g, z, sw, c, rim, kid, al, ar, top) => {
    const hr = z * (kid ? .125 : .078), hy = -z + hr, sh = -z * (kid ? .7 : .81), hip = -z * .46, b = z * (kid ? .15 : .115);
    g.strokeStyle = c; g.lineCap = "round"; g.lineWidth = z * (kid ? .11 : .085); g.beginPath(); g.moveTo(-b * .4, hip); g.lineTo(-b * .45 - sw * z * .045, -Math.max(0, sw) * z * .07); g.moveTo(b * .4, hip); g.lineTo(b * .45 + sw * z * .045, -Math.max(0, -sw) * z * .07); g.stroke();
    g.fillStyle = top; g.beginPath(); g.moveTo(-b * .8, sh); g.quadraticCurveTo(0, sh - z * .05, b * .8, sh); g.lineTo(b * 1.12, -z * (kid ? .3 : .4)); g.lineTo(-b * 1.12, -z * (kid ? .3 : .4)); g.fill();
    g.fillStyle = c; g.beginPath(); g.arc(0, hy, hr, 0, 7); g.fill(); g.fillRect(-hr * .4, hy, hr * .8, sh - hy);
    g.strokeStyle = top;    g.lineWidth = z * .055; const ln = z * (kid ? .33 : .37), arm = (s, a) => { const e = -.12 + a * 1.95; g.beginPath(); g.moveTo(s * b * .75, sh + z * .02); g.lineTo(s * (b * .75 + Math.sin(e + .18) * ln * .5), sh + z * .02 + Math.cos(e + .18) * ln * .5); g.lineTo(s * (b * .75 + Math.sin(e + .18) * ln * .5 + Math.sin(e + .3) * ln * .5), sh + z * .02 + Math.cos(e + .18) * ln * .5 + Math.cos(e + .3) * ln * .5); g.stroke(); }; arm(-1, al); arm(1, ar);
    if (rim) { g.strokeStyle = rim; g.lineWidth = Math.max(.5, z * .025); g.beginPath(); g.arc(0, hy, hr, -1.5, .7); g.moveTo(b * .8, sh); g.lineTo(b * 1.1, -z * .42); g.stroke(); } };
  SC["arms-wide-open"] = { cd: "creed-human-clay", song: /^with arms wide open/i,
    back(g, W, H, u, k) { const s = get(g, W, H, u, k); g.drawImage(s.need(0), 0, 0, W, H); },
    move(g, W, H, u, k, t, p) {
      const s = get(g, W, H, u, k), { w, h, hz, x1, sx, gy } = s; g.save(); g.scale(u, u);
      const f0 = p < .5 ? k.cl((p - .02) / .48, 0, 1) : 1 + k.cl((p - .5) / .4, 0, 1), f = Math.round(f0 * 160) / 160, i0 = Math.min(1, Math.floor(f)), m = f - i0, A = (v) => k.cl(v, 0, 1);
      // the light of this moment is melted once and kept until it has moved on a little
      if (++s.calls === 12) s.need(1); else if (s.calls === 24) s.need(2);
      if (s.f !== f) { s.f = f; const mel = (c, a, b) => { const o = c.getContext("2d"); o.setTransform(1, 0, 0, 1, 0, 0); o.globalCompositeOperation = "copy"; o.globalAlpha = 1 - m; o.drawImage(a, 0, 0); if (!m) return; o.globalCompositeOperation = "lighter"; o.globalAlpha = m; o.drawImage(b, 0, 0); };
        mel(s.now, m < 1 ? s.need(i0) : s.now, m > 0 ? s.need(i0 + 1) : 0); for (let i = 0; i < 3; i++) { mel(s.nm[i], s.mid[i0][i], s.mid[i0 + 1][i]); mel(s.nf[i], s.fr[i0][i], s.fr[i0 + 1][i]); } }
      g.drawImage(s.now, 0, 0, w, h);
      // sun and its opening rays
      const up = k.ease((p - .36) / .54), ra = k.ease((p - .22) / .6), cy = hz + 14 - 33 * up;
      g.save(); g.clip(s.sk);
      if (up > 0) { g.globalAlpha = A(up * 4); g.drawImage(s.sun, sx - 60, cy - 60, 120, 120); }
      if (ra > 0) { const R = 90 + 330 * ra, q = g.createRadialGradient(sx, cy, 12, sx, cy, R); q.addColorStop(0, k.mix("#d08a90", "#ffe9b8", ra * 1.3, .23)); q.addColorStop(.5, k.mix("#c08098", "#ffdcb8", ra * 1.3, .135)); q.addColorStop(1, k.col("#ffd0c0", 0)); g.fillStyle = q; g.globalAlpha = 1;
        for (let i = 0; i < 11; i++) { const a = -Math.PI * (.045 + i * .091) + .035 * Math.sin(t * .11 + i * 2.1), wv = (.034 + .024 * ((i * 7) % 5) / 4) * (.4 + .6 * ra); g.globalAlpha = A((.62 + .38 * Math.sin(t * .23 + i * 1.7)) * ra); for (let j = 1; j < 4; j++) { const e = wv * j * .46; g.beginPath(); g.moveTo(sx, cy); g.lineTo(sx + Math.cos(a - e) * R, cy + Math.sin(a - e) * R); g.lineTo(sx + Math.cos(a + e) * R, cy + Math.sin(a + e) * R); g.fill(); } } }
      g.restore();
      // chimney smoke leaning with the wind
      for (let i = 0; i < 8; i++) { const a = (t * .07 + i / 8) % 1, z = 4 + a * 15; g.globalAlpha = A(Math.sin(a * Math.PI) * .55); g.drawImage(s.puff, x1 - 28 + a * a * 38 + Math.sin(t * .5 + a * 5) * 2 * a - z / 2, s.ry - 13 - a * 27 - z / 2, z, z); }
      // the windpump turns
      const by = s.top(s.bx) - 25; g.globalAlpha = 1; g.strokeStyle = k.mix("#1c2942", "#6d5a58", p); g.lineWidth = .9; g.beginPath(); for (let i = 0; i < 8; i++) { const a = t * .8 + i * .785; g.moveTo(s.bx + Math.cos(a) * 1.2, by + Math.sin(a) * 1.4); g.lineTo(s.bx + Math.cos(a) * 4.6, by + Math.sin(a) * 5.4); } g.moveTo(s.bx, by); g.lineTo(s.bx + 7, by + .4); g.stroke();
      // window light
      g.globalCompositeOperation = "lighter"; g.globalAlpha = A((.95 - .7 * p) * (.94 + .06 * Math.sin(t * 1.9))); g.drawImage(s.lamp, x1 - 54.5 - 36, gy - 24 - 32, 72, 64);
      const pl = 1 - k.ease((p - .1) / .4); if (pl > 0) { g.globalAlpha = A(pl * .9); g.drawImage(s.lamp, x1 - 24, gy - 56, 56, 56); g.globalAlpha = A(pl * .75); g.drawImage(s.lamp, x1 - 45, gy - 7, 150, 34); }
      // wind runs over the wheat as bands of light
      g.fillStyle = k.mix("#8f94b8", "#ffe7a6", p); for (let i = 0; i < 6; i++) { const a = (t * .045 + i / 6) % 1, x = -60 + a * (w + 120), d = .25 + ((i * 5) % 6) / 7; if (x < x1 + 60 && d > .3) continue; const y = s.top(x) + 5 + d * d * 42; g.globalAlpha = A(.075 * Math.sin(a * Math.PI) * A((x - x1 - 60) / 50 + (d <= .3 ? 1 : 0))); g.beginPath(); g.ellipse(x, y, 26 + d * 40, 1.2 + d * 3.4, -.05, 0, 7); g.fill(); g.beginPath(); g.ellipse(x + 6, y, 15 + d * 24, .7 + d * 2, -.05, 0, 7); g.fill(); }
      g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
      g.fillStyle = k.mix("#1a243c", "#5a4a50", p); g.fillRect(x1 + 1.4, gy - 31, 3, 1); g.fillRect(x1 + 2, gy - 25.4, 2, .8); g.fillStyle = k.mix("#ffe2a0", "#d9d3cc", k.ease((p - .1) / .4)); g.fillRect(x1 + 1.9, gy - 30, 2.2, 4.6);
      // the swing under the big tree
      if (s.wide) { const X = w - 87, Y = hz - 30, a = .09 * Math.sin(t * 1.3) + .03 * Math.sin(t * .47), L = 31, ex = Math.sin(a) * L, ey = Math.cos(a) * L; g.strokeStyle = k.mix("#111a2e", "#3c3c56", p); g.lineWidth = .6; g.beginPath(); g.moveTo(X - 3, Y); g.lineTo(X - 3 + ex, Y + ey); g.moveTo(X + 3, Y); g.lineTo(X + 3 + ex, Y + ey); g.stroke(); g.fillStyle = k.mix("#7482a3", "#f2dcc6", p); g.fillRect(X - 4.5 + ex, Y + ey - .4, 9, 1.4); }
      const wind = (x, z) => .09 + .07 * Math.sin(t * 1.15 - x * .028) + .035 * Math.sin(t * 2.3 - x * .07 + z * 9);
      const stalk = (c, set, lift) => { g.save(); g.translate(c[0], c[1]); g.transform(1, 0, -wind(c[0], c[2]) * lift, 1, 0, 0); g.drawImage(set[c[3]], -15 * c[2], -40 * c[2], 30 * c[2], 40 * c[2]); g.restore(); };
      // the walk: from the porch steps up to the crest
      const go = k.cl((p - .015) / .85, 0, 1), sp = .1 + .9 * (1 - Math.pow(1 - go, 1.25)), at = s.way(sp), z = 27 - 8.5 * sp, walk = go < 1 ? A((1 - go) * 25) : 0, op = k.ease((p - .87) / .055), ph = t * 5.2;
      let done = false; const people = () => { done = true;
        const c = k.mix("#10182b", "#3a2430", p), rim = k.mix("#8d8ea9", "#ffdf9c", p, .95), dusk = 1 - k.ease(p / .42), hx = "#" + [[16, 58], [24, 36], [43, 48]].map((e) => Math.round(e[0] + (e[1] - e[0]) * A(p)).toString(16).padStart(2, "0")).join(""), t1 = k.mix(hx, "#93a0c6", .85 * dusk), t2 = k.mix(hx, "#d5cbd6", .9 * dusk), sw = Math.sin(ph) * walk, s2 = Math.sin(ph * 1.5 + 1) * walk, kx = z * (.36 + .22 * op), kz = z * .5;
        g.save(); g.translate(at[0] - z * .16, at[1]); const dx = (at[0] - sx) * .1 - 2, ln = z * (.25 + .85 * k.ease((p - .2) / .6)), sc = (a) => k.mix("#0a1020", "#4a2424", p, a);
        [[0, z], [kx, kz]].forEach(([X, y]) => { const len = ln * y / z, v = g.createLinearGradient(0, 0, 0, len); v.addColorStop(0, sc(.5)); v.addColorStop(.5, sc(.2)); v.addColorStop(1, sc(0)); g.fillStyle = v; g.beginPath(); g.moveTo(X - y * .1, 0); g.lineTo(X + y * .1, 0); g.lineTo(X + y * .17 + dx * y / z, len); g.lineTo(X - y * .17 + dx * y / z, len); g.fill(); g.fillStyle = sc(.4); g.beginPath(); g.ellipse(X, .2, y * .17, y * .035, 0, 0, 7); g.fill(); });
        g.save(); g.translate(0, -Math.abs(sw) * z * .015); body(g, z, sw, c, rim, 0, .1 + 1.02 * op - sw * .05 + .04 * op * Math.sin(t * .9), .13 + 1 * op + .04 * op * Math.sin(t * .9 + .5), t1); g.restore();
        g.save(); g.translate(kx, -Math.abs(s2) * z * .025); body(g, kz, s2, c, rim, 1, .93 + (.2 + .06 * Math.sin(t * 2)) * op, .1 + 1.05 * op + s2 * .07, t2); g.restore(); g.restore(); };
      s.M.forEach((c) => { if (!done && c[1] > at[1] + 1) people(); stalk(c, s.nm, 1); }); if (!done) people();
      // swallows from under the eaves, more of them as light comes
      const nb = s.wide ? 13 : 8; for (let i = 0; i < nb; i++) { const a = A((p - .1 - i * .045) * 9); if (a <= 0) continue; const w1 = .17 + (i % 4) * .028, o = i * 2.4, rx = 46 + (i * 29) % 70, ry = 10 + (i * 7) % 15, cx = s.wide ? x1 + 60 + (i * 97) % (w - x1 - 110) : 205 + (i * 37) % 100, cc = 62 + (i * 13) % 20, X = cx + Math.sin(t * w1 + o) * rx, Y = cc + Math.sin(t * w1 * 2 + o * 1.7) * ry, vx = Math.cos(t * w1 + o) * rx, vy = 2 * Math.cos(t * w1 * 2 + o * 1.7) * ry, z = 1.5 + (i % 3) * .5, fl = Math.sin(t * (7 + i % 3) + i) * A(.5 + Math.sin(t * .9 + i * 2)) , d = vx < 0 ? -1 : 1, fx = .45 + .55 * A(Math.abs(vx) / 25);
        g.save(); g.translate(X, Y); g.scale(d * fx, 1); g.rotate(Math.atan2(vy, Math.abs(vx) + 12) * .8); g.globalAlpha = a; g.fillStyle = k.mix("#141d33", "#43344c", p); g.beginPath(); g.moveTo(z * 1.1, 0); g.quadraticCurveTo(0, -z * .42, -z * .8, -z * .05); g.lineTo(-z * 2.1, -z * .5); g.lineTo(-z * 1.1, z * .06); g.lineTo(-z * 2, z * .4); g.lineTo(-z * .5, z * .22); g.quadraticCurveTo(z * .5, z * .3, z * 1.1, 0); g.fill();
        [-1, .55].forEach((e) => { const ty = -z * (1.1 + 1.1 * fl) * (e < 0 ? 1 : .75); g.beginPath(); g.moveTo(z * .55, 0); g.quadraticCurveTo(z * (.5 + e * .1), ty * .75, -z * (1.1 + e * .5), ty * 1.25); g.quadraticCurveTo(-z * .1, ty * .45, -z * .35, z * .05); g.fill(); }); g.restore(); }
      // chaff glinting in the new light
      const ch = A((p - .5) * 3); if (ch > 0) { g.fillStyle = "#fff2c0"; for (let i = 0; i < (s.wide ? 34 : 18); i++) { const a = (t * (.02 + (i % 5) * .005) + i * .381) % 1, x = x1 + 30 + a * (w - x1), y = hz + 38 - ((i * 23) % 50) - 9 * Math.sin(t * .5 + i); g.globalAlpha = A(ch * .8 * Math.sin(a * Math.PI) * (.55 + .45 * Math.sin(t * 1.4 + i * 3))); g.fillRect(x, y, 1, 1); } }
      g.globalAlpha = 1; s.F.forEach((c) => stalk(c, s.nf, .7)); g.restore(); } };
}
