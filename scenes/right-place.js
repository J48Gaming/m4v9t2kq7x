// Original drawing; no cover art, logos, characters or lyrics.
{
  // A dry stone garden at blue dusk. Lengths are in units of u: the scene scales the canvas first.
  // Ground is a true plane: X sideways, Z away from the eye; at Z = F one ground unit is one unit on screen.
  let S = null;
  const F = 220, GAP = 10.6;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const poly = (g, P, x, y, w, h) => { g.beginPath(); P.forEach((a, i) => g[i ? "lineTo" : "moveTo"](x + a[0] * w, y + a[1] * h)); g.closePath(); };
  const soft = (g, P, x, y, w, h) => { const n = P.length, X = (i) => x + P[i % n][0] * w, Y = (i) => y + P[i % n][1] * h; g.beginPath(); g.moveTo((X(0) + X(n - 1)) / 2, (Y(0) + Y(n - 1)) / 2); for (let i = 0; i < n; i++) { const mx = (X(i) + X(i + 1)) / 2, my = (Y(i) + Y(i + 1)) / 2; g.lineTo(X(i) * .6 + (i ? (X(i) + X(i - 1)) / 2 : (X(0) + X(n - 1)) / 2) * .4, Y(i) * .6 + (i ? (Y(i) + Y(i - 1)) / 2 : (Y(0) + Y(n - 1)) / 2) * .4); g.quadraticCurveTo(X(i), Y(i), X(i) * .6 + mx * .4, Y(i) * .6 + my * .4); g.lineTo(mx, my); } g.closePath(); };
  // rock shapes: outline, then planes [tone 0 dark .. 1 light, points]
  const SH = [
    { o: [[-.5, .02], [-.49, -.3], [-.36, -.66], [-.2, -.93], [.02, -1], [.17, -.86], [.3, -.55], [.45, -.3], [.5, .02]], f: [[.12, [[-.6, .1], [-.6, -.4], [-.2, -1.1], [-.13, -.86], [-.2, -.5], [-.1, -.2], [-.16, .1]]], [.42, [[-.13, -.86], [-.2, -.5], [-.1, -.2], [-.16, .1], [.16, .1], [.12, -.35], [.06, -.72]]], [.92, [[-.2, -1.1], [.3, -1.1], [.2, -.8], [.06, -.72], [-.13, -.86]]], [.7, [[.06, -.72], [.3, -1], [.7, -.2], [.6, .1], [.16, .1], [.12, -.35]]]] },
    { o: [[-.5, .03], [-.5, -.36], [-.38, -.72], [-.14, -.9], [.14, -1], [.36, -.82], [.48, -.42], [.5, .03]], f: [[.16, [[-.6, .1], [-.6, -.6], [-.36, -.74], [-.2, -.52], [-.24, .1]]], [.36, [[-.2, -.52], [-.24, .1], [.2, .1], [.24, -.55]]], [.95, [[-.42, -.74], [-.14, -1.1], [.4, -1.1], [.42, -.76], [.24, -.55], [-.2, -.52]]], [.66, [[.24, -.55], [.42, -.76], [.6, -.6], [.6, .1], [.2, .1]]]] },
    { o: [[-.5, .03], [-.42, -.34], [-.18, -.6], [.06, -.94], [.24, -1], [.4, -.7], [.46, -.3], [.5, .03]], f: [[.14, [[-.6, .1], [-.5, -.45], [.04, -.95], [.02, -.52], [-.12, .1]]], [.45, [[.02, -.52], [.04, -.95], [.22, -.8], [.2, .1], [-.12, .1]]], [.85, [[.02, -1.1], [.4, -1.1], [.46, -.7], [.22, -.8], [.04, -.95]]], [.68, [[.22, -.8], [.46, -.7], [.6, .1], [.2, .1]]]] }];
  const rock = (g, k, sh, x, y, w, h, seed) => {
    const r = k.rng(seed), s = SH[sh]; g.save(); soft(g, s.o, x, y, w, h); g.fillStyle = "#3a4058"; g.fill(); g.clip();
    s.f.forEach((f) => { poly(g, f[1], x, y, w, h); g.fillStyle = k.mix("#231f3c", "#aba3b2", f[0]); g.fill(); });
    for (let i = 0; i < w * h * .16; i++) { const a = x + (r() - .5) * w, b = y - r() * h; g.globalAlpha = .1 + r() * .22; g.fillStyle = r() < .5 ? "#1d2036" : "#c5c8cf"; g.fillRect(a, b, .4 + r() * 1.7, .35 + r() * .4); }
    g.globalAlpha = .45; g.strokeStyle = "#1b1e33"; g.lineWidth = .4; for (let i = 0; i < 4; i++) { let a = x + (r() - .5) * w * .8, b = y - h * (.5 + r() * .4); g.beginPath(); g.moveTo(a, b); for (let j = 0; j < 4; j++) { a += (r() - .4) * w * .12; b += h * .12; g.lineTo(a, b); } g.stroke(); }
    // moss creeping up from the foot, damp shade below
    g.globalAlpha = 1; for (let i = 0; i < w * 3.4; i++) { const f = (r() - .5), v = r() * r(); g.globalAlpha = .75 * (1 - v); g.fillStyle = r() < .5 ? "#3c4c40" : r() < .6 ? "#566a4c" : "#2b3a38"; g.beginPath(); g.ellipse(x + f * w, y - v * h * (.32 + .22 * Math.sin(f * 9 + seed)), .5 + r(), .4 + r() * .6, 0, 0, 7); g.fill(); }
    g.globalAlpha = 1; const q = g.createLinearGradient(0, y - h * .3, 0, y); q.addColorStop(0, "rgba(20,22,42,0)"); q.addColorStop(1, "rgba(20,22,42,.6)"); g.fillStyle = q; g.fillRect(x - w, y - h, w * 2, h * 1.1);
    g.restore(); g.save(); g.beginPath(); g.rect(x - w * .22, y - h * 1.1, w, h * .92); g.clip(); soft(g, s.o, x, y, w, h); g.strokeStyle = "#e6cfd2"; g.globalAlpha = .75; g.lineWidth = .7; g.stroke(); g.restore();
  };
  // needle pad of a cloud-pruned pine
  const pad = (g, r, x, y, a, b, dk, md, hi) => {
    g.fillStyle = dk; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(x + (i - 2) * a * .36, y - b * (.25 + .3 * (1 - Math.abs(i - 2) / 2)), a * .34, b * .6, 0, 0, 7); g.fill(); }
    g.lineWidth = .5; for (let j = 0; j < 3; j++) { g.strokeStyle = [dk, md, hi][j]; g.beginPath(); for (let i = 0; i < a * [3.4, 2.6, 1][j]; i++) { const f = (r() * 2 - 1) * (j > 1 ? .75 : 1), e = Math.sqrt(1 - f * f), X = x + f * a, Y = y - b * .1 - e * b * (.25 + r() * .75), l = 1.6 + r() * 2; for (let n = -1; n <= 1; n++) { g.moveTo(X, Y); g.lineTo(X + (n * .75 + f * .5) * l, Y - l * (1 - Math.abs(n) * .3)); } } g.stroke(); }
  };
  const pine = (g, r, x, y, H, d, c) => {
    g.strokeStyle = c[3]; g.lineCap = "round"; const P = (f) => [x + d * Math.sin(f * 4.2) * H * .13 + d * f * H * .12, y - f * H];
    for (let i = 0; i < 12; i++) { const a = P(i / 12), b = P((i + 1) / 12); g.lineWidth = H * .06 * (1.15 - i / 12); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }
    [[.36, -1, .4], [.5, 1, .42], [.64, -1, .33], [.78, 1, .28], [1, 0, .27]].forEach((q) => { const a = P(q[0] - .06), s = q[1] * d, X = a[0] + s * H * .27, Y = y - q[0] * H; g.lineWidth = H * .022; g.beginPath(); g.moveTo(...a); g.quadraticCurveTo(a[0] + s * H * .1, Y + 1, X, Y); g.stroke(); pad(g, r, X, Y, H * q[2] * .72, H * .105, c[0], c[1], c[2]); });
  };
  const lamp = (g, k, lit) => {   // paper floor lantern, feet at 0,0
    const wd = lit ? "#4a2c2a" : "#1b1a2b", e = lit ? "#8a5136" : "#3d3f58"; let q = g.createLinearGradient(0, -27, 0, -5);
    (lit ? ["#f7b565", "#ffe3a4", "#fff3cf", "#f6a955"] : ["#6d7288", "#81869a", "#7b8094", "#5b6078"]).forEach((c, i) => q.addColorStop([0, .4, .66, 1][i], c));
    g.fillStyle = q; g.fillRect(-8, -27, 16, 22); g.fillStyle = lit ? "rgba(190,96,50,.28)" : "rgba(30,34,60,.35)"; g.fillRect(-8, -27, 3.4, 22);
    g.fillStyle = wd; g.fillRect(-9, -28.4, 1.5, 28.4); g.fillRect(7.5, -28.4, 1.5, 28.4); g.fillRect(-10, -29, 20, 1.6); g.fillRect(-9, -5.6, 18, 1.5); g.fillRect(-4.8, -27.5, .7, 22); g.fillRect(-9, -20.2, 18, .6); g.fillRect(-9, -12.8, 18, .6); g.fillStyle = e; g.fillRect(-10, -29, 20, .5); g.fillRect(8.5, -28, .5, 27); g.fillRect(-7.5, -5.6, 15, .4);
  };
  const setup = (k, W, H, u) => {
    if (S && S.W === W && S.H === H && S.u === u) return S;
    const w = W / u, h = H / u, wide = w > 560, yh = h - 122, ny = h - 23, by = h - 78, D = ny - yh, cx = w * .46, Q = u * 3;
    const s = S = { W, H, u, w, h, wide, yh, ny, by, D, cx }, r = k.rng(77);
    const sX = s.sX = (X, Z) => cx + X * F / Z, sY = s.sY = (Z) => yh + D * F / Z, at = (x, y) => { const z = F * D / (y - yh); return [(x - cx) * z / F, z]; };
    // rock islands: screen place, ring radius, moss radius, rocks [shape, dx, dy, w, h] at screen size, far ones first
    const big = [[2, -21, -3.5, 23, 17], [0, 2, -1, 30, 37], [1, 25, 1.5, 27, 14], [1, -12, 5, 15, 7]], two = [[0, -5, 0, 15, 17], [1, 8, 1.5, 17, 8]], flat = [[1, 0, 0, 25, 9], [2, -11, 1.5, 10, 6]], tri = [[2, 7, -1, 17, 15], [1, -9, 1, 23, 10]];
    s.G = (wide ? [[.33, 24.5, 93, 45, big], [.075, 40, 74, 34, tri], [.515, 45, 54, 26, flat], [.72, 34, 80, 34, two.map((a) => a.map((v, i) => i ? v * 1.35 : v))], [.93, 43, 62, 29, flat.map((a) => a.map((v, i) => i ? v * 1.1 : v))]] : [[.345, 24.5, 93, 45, big], [.79, 41, 62, 29, two], [.02, 44, 46, 24, flat]]).map((a, i) => { const q = at(w * a[0], ny - a[1] - 3); return { sx: w * a[0], sy: ny - a[1] - 3, X: q[0], Z: q[1], R: a[2], r0: a[3], rk: a[4], e: 1.22 }; });
    const M = s.G[0], maxd = w * .95 + 60, inside = (X, Z) => s.G.some((q) => Math.hypot((X - q.X) / q.e, Z - q.Z) < q.R);
    // segments of raked line, each with its own disorder and its own moment to heal
    s.seg = []; const add = (P, link) => { if (P.length < 2) return; const n = P.length, a = new Float32Array(n), b = new Float32Array(n), ph = new Float32Array(n), m = P[n >> 1]; P.forEach((c, i) => { a[i] = c[0]; b[i] = c[1]; ph[i] = Math.hypot(c[0] - M.X, (c[1] - M.Z) * 1.3) * .036; });
      const ds = Math.hypot(m[0] - M.X, m[1] - M.Z) / maxd; s.seg.push({ a, b, ph, n, X: m[0], Z: m[1], link, dx: (r() - .5) * 54, dz: (r() - .5) * 36, rot: (r() - .5) * (r() < .4 ? 2 : .8), bend: (r() - .5) * .006, cut: r() * .42, T: .07 + Math.min(1, ds) * .56 + r() * .13, band: m[1] < 262 ? 0 : m[1] < 318 ? 1 : m[1] < 392 ? 2 : 3 }); };
    const zf = F * D / (by + 2 - yh);
    for (let Z0 = F + 5; Z0 < zf + 8; Z0 += GAP) { const zz = (X) => Z0 + 8.5 * Math.sin(X * .041), lo = -cx * (Z0 + 9) / F - 30, hi = (w - cx) * (Z0 + 9) / F + 30; let P = [], len = 50 + r() * 100, link = false, was = true, px = lo;
      for (let X = lo; X < hi; X += 7.5) { const inn = inside(X, zz(X)); if (inn !== was) { let a = px, b = X; for (let i = 0; i < 9; i++) { const m = (a + b) / 2; if (inside(m, zz(m)) === was) a = m; else b = m; } const e = was ? b : a; if (inn) { P.push([e, zz(e)]); add(P, link); P = []; } else { P = [[e, zz(e)]]; link = false; } }
        if (!inn) { P.push([X, zz(X)]); if (X - P[0][0] > len) { add(P, link); P = [[X, zz(X)]]; link = true; len = 50 + r() * 120; } } was = inn; px = X; } add(P, link); }
    s.G.forEach((q) => { for (let R = q.R - 1; R > q.r0 + 4; R -= GAP * .82) { const n = 3 + Math.floor(r() * 3), o = r() * 7; for (let j = 0; j < n; j++) { const P = [], st = Math.ceil(R * 6.283 / n / 6); for (let i = 0; i <= st; i++) { const a = o + (j + i / st) * 6.2832 / n; P.push([q.X + Math.cos(a) * R * q.e, q.Z + Math.sin(a) * R]); } add(P, j > 0); } } });
    // small stones: home is an even border round each moss island
    s.st = []; s.G.forEach((q, j) => { const n = [15, 9, 7, 9, 7][j]; for (let i = 0; i < n; i++) { const a = -Math.PI * (-.1 + 1.2 * (i + .5) / n), y = by + 7 + r() * (ny - by - 13), x = Math.max(5, Math.min(w - 5, q.sx + (r() - .5) * (j ? 190 : 330))), p0 = at(x, y); const dX = (p0[0] - q.X) / q.e, dZ = p0[1] - q.Z, R0 = Math.max(q.r0 + 5, Math.hypot(dX, dZ)); let A0 = Math.atan2(dZ, dX), da = a - A0; da -= Math.round(da / 6.28319) * 6.28319; s.st.push({ q, A0, da, R0, R1: q.r0 + 1, a: r() * 6, k: Math.floor(r() * 4), z: .85 + r() * .3 }); } });
    const ord = s.st.map((e, i) => i).sort(() => r() - .5); ord.forEach((j, i) => { s.st[j].T = .1 + .68 * i / ord.length; });
    s.lf = []; for (let i = 0; i < w * .13; i++) { const p0 = at(r() * w, by + 5 + r() * (ny - by - 9)); s.lf.push({ X: p0[0], Z: p0[1], T: .16 + r() * .56, a: r() * 6.3, k: Math.floor(r() * 3), f: r() * 6 }); }
    s.peb = make(4 * 12, 10, u * 4, (g) => { for (let i = 0; i < 4; i++) { const x = i * 12 + 5.5, a = 3.6 + (i % 2) * .5, b = 2.3 + (i > 1 ? .3 : 0); g.fillStyle = "rgba(22,24,46,.5)"; g.beginPath(); g.ellipse(x - .9, 6.9, a + .5, b * .62, 0, 0, 7); g.fill(); g.fillStyle = "#4c5169"; g.beginPath(); g.ellipse(x, 5.4, a, b, 0, 0, 7); g.fill(); g.fillStyle = ["#868b9e", "#7b8196", "#8f909e", "#777c90"][i]; g.beginPath(); g.ellipse(x + .3, 4.9, a * .88, b * .74, 0, 0, 7); g.fill(); g.fillStyle = "#c3c6cf"; g.beginPath(); g.ellipse(x + 1.1, 4.1, a * .45, b * .28, .1, 0, 7); g.fill(); } });
    s.leaf = make(3 * 10, 8, u * 4, (g) => { for (let i = 0; i < 3; i++) { g.save(); g.translate(i * 10 + 5, 4); g.fillStyle = ["#b8605a", "#93466a", "#c98a5c"][i]; g.beginPath(); for (let n = 0; n < 5; n++) { const a = -2.5 + n * .95; g.moveTo(-1, 0); g.quadraticCurveTo(Math.cos(a - .42) * 2.7, Math.sin(a - .42) * 2.4, Math.cos(a) * 4, Math.sin(a) * 3.2); g.quadraticCurveTo(Math.cos(a + .42) * 2.7, Math.sin(a + .42) * 2.4, -1, 0); } g.fill(); g.restore(); } });
    // scuffed, trodden gravel: each patch is smoothed over in its turn
    s.scf = make(90, 24, Q, (g) => { const n = k.rng(8); for (let i = 0; i < 330; i++) { const a = n() * 6.3, f = Math.sqrt(n()) * n(), x = 45 + Math.cos(a) * 41 * f, y = 12 + Math.sin(a) * 10 * f; g.globalAlpha = .1 + .2 * (1 - f); g.fillStyle = "#29244a"; g.beginPath(); g.ellipse(x, y, 1.5 + n() * 3.6, .6 + n(), .2 - n() * .4, 0, 7); g.fill(); if (i % 3 === 0) { g.fillStyle = "#c9bfcb"; g.fillRect(x - 1, y - 1, 1 + n() * 2, .5); } } });
    s.sc = []; const nS = Math.round(w / 48); for (let i = 0; i < nS; i++) { const v = r(); s.sc.push({ x: (i + .2 + r() * .6) * w / nS, y: by + 9 + v * (ny - by - 17), z: .55 + v * .75, T: .08 + .5 * r() }); }
    // rock islands as sprites, dusk and lantern-warmed
    s.G.forEach((q, j) => { const z = F / q.Z, a = q.r0 * q.e * z + 7, bk = sY(q.Z + q.r0) - q.sy, fr = sY(q.Z - q.r0) - q.sy; q.ox = a + 20; q.oy = 46; q.sw = a * 2 + 26; q.shh = 46 + fr + 5;
      q.c = make(q.sw, q.shh, Q, (g) => { g.translate(q.ox, q.oy); const m = (bk + fr) / 2, v = (fr - bk) / 2, A = a - 8, n = k.rng(j * 9 + 4);
        for (let i = 0; i < 4; i++) { g.fillStyle = "rgba(30,20,52,.15)"; g.beginPath(); g.ellipse(-4 - i * 2.6, m + .4, A - 1 + i * .8, v * (.96 - i * .1), 0, 0, 7); g.fill(); } g.fillStyle = "rgba(26,22,52,.45)"; g.beginPath(); g.ellipse(-1.5, m + 1.2, A + 1.6, v + .8, 0, 0, 7); g.fill(); g.fillStyle = "#253a38"; g.beginPath(); g.ellipse(0, m, A, v, 0, 0, 7); g.fill();
        for (let i = 0; i < A * v * 2.6; i++) { const t = n() * 6.3, f = Math.sqrt(n()), x = Math.cos(t) * f * A, y = m + Math.sin(t) * f * v, l = .5 + .5 * Math.cos(t + .7) * f; g.globalAlpha = .55; g.fillStyle = k.mix(n() < .5 ? "#2f4a3c" : "#44623f", "#8f9f5c", l * n()); g.beginPath(); g.ellipse(x, y - .4, .5 + n() * .9, .4 + n() * .4, 0, 0, 7); g.fill(); } g.globalAlpha = 1;
        q.rk.forEach((b) => { g.save(); g.globalAlpha = .5; g.fillStyle = "#151a2b"; g.beginPath(); g.ellipse(b[1] - b[3] * .16, b[2] + .5, b[3] * .62, 1.2 + b[3] * .06, 0, 0, 7); g.fill(); g.restore(); rock(g, k, b[0], b[1], b[2] + 1, b[3], b[4], j * 7 + b[4] * 3 | 0); }); }); q.d = make(q.sw, q.shh, Q, (g) => { g.drawImage(q.c, 0, 0, q.sw, q.shh); g.globalCompositeOperation = "source-in"; g.fillStyle = "#171640"; g.fillRect(0, 0, q.sw, q.shh); }); });
    // pine branch reaching in from the veranda corner
    s.br = make(140, 70, Q, (g) => { const n = k.rng(12); g.strokeStyle = "#0a0c18"; g.lineCap = "round"; [[5, [-6, 6, 26, 14, 52, 22]], [3.2, [50, 21, 76, 29, 104, 26]], [2.6, [28, 14, 40, 30, 58, 41]], [2, [76, 27, 90, 36, 100, 42]]].forEach((b) => { g.lineWidth = b[0]; g.beginPath(); g.moveTo(b[1][0], b[1][1]); g.quadraticCurveTo(b[1][2], b[1][3], b[1][4], b[1][5]); g.stroke(); }); [[18, 9, 15, 7], [47, 18, 14, 6], [78, 24, 14, 6], [109, 26, 17, 6.5], [61, 42, 15, 5.5], [102, 43, 11, 4.5]].forEach((b) => pad(g, n, ...b, "#0a0e1c", "#111828", "#26324a")); });
    s.mist = make(260, 26, 1, (g) => { const n = k.rng(3); for (let i = 0; i < 16; i++) { g.save(); g.translate(50 + n() * 160, 10 + n() * 7); g.scale(3.6, .55); k.glow(g, 0, 0, 13, "#aeb4cc", .17, false); g.restore(); } });
    s.lx = w * (wide ? .605 : .685); s.ly = h - 11.5; s.lamp = make(26, 34, u * 3, (g) => { g.translate(13, 32); lamp(g, k, true); });
    s.dim = make(26, 34, u * 3, (g) => { g.translate(13, 32); lamp(g, k, false); });
    s.warm = make(300, 120, 1, (g) => { g.save(); g.translate(150, 74); g.scale(1, .36); k.glow(g, 0, 0, 146, "#ff9a48", .62, false); g.restore(); k.glow(g, 150, 56, 50, "#ffb45e", .5); });
    const stg = k.rng(41); s.star = []; for (let i = 0; i < w * .06; i++) s.star.push([stg() * w, h * .3 + stg() * 26, .5 + stg() * .6, stg() * 6]);
    return s;
  };
  SC["right-place"] = { cd: "radiohead-kid-a", song: /^everything in its right place/i,
    back(g, W, H, u, k) {
      const s = setup(k, W, H, u), { w, h, by, ny, yh, cx } = s, r = k.rng(19), wt = by - 25; g.save(); g.scale(u, u);
      k.sky(g, w, h, [[0, "#1c1f42"], [(wt - 40) / h, "#403f74"], [(wt - 20) / h, "#86659a"], [(wt - 5) / h, "#e09a9c"], [1, "#eeb193"]]);
      g.save(); g.translate(w * .8, wt + 4); g.scale(2.6, .55); k.glow(g, 0, 0, 74, "#f0a08c", .5, false); g.restore();
      // far hill, wood in haze, then the pines behind the wall
      [["#7f6491", 11, .012, 1], ["#54497a", 6, .03, 4]].forEach((c, j) => { g.fillStyle = c[0]; g.beginPath(); g.moveTo(0, wt + 8); for (let x = 0; x <= w + 2; x += 1.6) g.lineTo(x, wt - c[1] - Math.sin(x * c[2] + c[3]) * 5 - Math.sin(x * c[2] * 2.7) * 2 - (j ? Math.abs(Math.sin(x * .55 + Math.sin(x * .13) * 3)) * 3.4 : 0)); g.lineTo(w + 2, wt + 8); g.fill(); });
      const c1 = ["#46466f", "#525a7a", "#7a7a94", "#403a62"], c2 = ["#1c3040", "#2f4d4b", "#6c8064", "#221d38"];
      for (let x = 14; x < w + 20; x += 34 + r() * 40) pine(g, r, x, wt + 9, 30 + r() * 12, r() < .5 ? 1 : -1, c1);
      (s.wide ? [.02, .13, .235, .43, .53, .66, .8, .885, .985] : [.16, .5, .635, .93]).forEach((f, i) => pine(g, r, w * f, wt + 10, [44, 36, 48, 33][i % 4], i % 2 ? 1 : -1, c2));
      // clay wall with a tiled cap
      let q = g.createLinearGradient(0, wt, 0, by); q.addColorStop(0, "#3c3159"); q.addColorStop(.32, "#7d6885"); q.addColorStop(.72, "#75607f"); q.addColorStop(1, "#3d3656"); g.fillStyle = q; g.fillRect(0, wt, w, by - wt);
      for (let i = 0; i < w * 1.1; i++) { const x = r() * w, d = r(); g.globalAlpha = .05 + r() * .1; g.fillStyle = d < .5 ? "#3f4060" : d < .8 ? "#b9afb4" : "#7c5f77"; g.fillRect(x, wt + 5 + r() * 14, .5 + r() * (d < .5 ? 1 : 9), 1 + r() * (d < .5 ? 9 : 1.5)); }
      for (let i = 0; i < w * 1.3; i++) { const v = r() * r(), x = r() * w; g.globalAlpha = .4 * (1 - v); g.fillStyle = r() < .6 ? "#3e4d47" : "#2d3645"; g.beginPath(); g.ellipse(x, by - v * (6 + 3 * Math.sin(x * .07)), .6 + r() * 1.6, .5 + r() * .7, 0, 0, 7); g.fill(); } g.globalAlpha = 1;
      g.fillStyle = "#1c2038"; g.fillRect(0, wt + 1.5, w, 2.2); q = g.createLinearGradient(0, wt - 6, 0, wt + 2); q.addColorStop(0, "#4a4570"); q.addColorStop(1, "#221f3e"); g.fillStyle = q; g.fillRect(0, wt - 5, w, 6.6);
      for (let x = 1; x < w + 6; x += 4.4) { const d = (x - cx) * .012; g.strokeStyle = "#1d213a"; g.lineWidth = .8; g.beginPath(); g.moveTo(x, wt - 4.6); g.lineTo(x + d, wt + 1.4); g.stroke(); g.strokeStyle = "#8f84ac"; g.lineWidth = .5; g.beginPath(); g.moveTo(x + 1.4, wt - 4.6); g.lineTo(x + 1.4 + d, wt + .8); g.stroke(); g.fillStyle = "#737a9a"; g.beginPath(); g.arc(x + 1.4 + d, wt + 1.5, 1.05, 0, 7); g.fill(); g.fillStyle = "#2a2e4b"; g.beginPath(); g.arc(x + 1.4 + d, wt + 1.7, .5, 0, 7); g.fill(); }
      g.fillStyle = "#30365a"; g.fillRect(0, wt - 6.6, w, 2.2); g.fillStyle = "#d3a4ae"; g.fillRect(0, wt - 6.8, w, .6);
      // gravel
      q = g.createLinearGradient(0, by, 0, ny); q.addColorStop(0, "#665f80"); q.addColorStop(.35, "#625f82"); q.addColorStop(1, "#413f64"); g.fillStyle = q; g.fillRect(0, by, w, h - by);
      g.save(); g.beginPath(); g.rect(0, by, w, ny - by); g.clip(); g.translate(w * .78, by + 8); g.scale(3, .5); k.glow(g, 0, 0, 62, "#d99a98", .34, false); g.restore();
      for (let i = 0; i < w * 9; i++) { const v = Math.pow(r(), 1.3), y = by + 2 + v * (ny - by); g.globalAlpha = .1 + r() * .24; g.fillStyle = r() < .5 ? "#b9bbc6" : "#3b405c"; g.fillRect(r() * w, y, .5 + v * .7, .35 + v * .4); } g.globalAlpha = 1;
      // kerb of long stones at the wall foot, and the wall's own shade
      for (let x = -4; x < w;) { const l = 11 + r() * 13; g.fillStyle = k.mix("#4a4f69", "#6f748b", r()); g.fillRect(x, by - 1.6, l - .7, 3); g.fillStyle = "#9a9db0"; g.fillRect(x, by - 1.6, l - .9, .6); x += l; }
      q = g.createLinearGradient(0, by + 1.4, 0, by + 7); q.addColorStop(0, "rgba(30,33,60,.6)"); q.addColorStop(1, "rgba(30,33,60,0)"); g.fillStyle = q; g.fillRect(0, by + 1.4, w, 6);
      // planting at the wall foot: a moss bank, clipped azaleas, ferny grass and garden pines trained low
      const mr = k.rng(58), bank = (x) => 1.6 + 1.6 * Math.max(0, Math.sin(x * .031 + 1) + .5 * Math.sin(x * .083)); g.fillStyle = "#26393a"; g.beginPath(); g.moveTo(-2, by + 1.9); for (let x = -2; x < w + 4; x += 2) g.lineTo(x, by + .6 - bank(x)); g.lineTo(w + 4, by + 1.9); g.fill();
      for (let i = 0; i < w * 3; i++) { const x = mr() * w, v = mr(); g.globalAlpha = .7; g.fillStyle = k.mix("#2b4540", "#76874f", v * v); g.beginPath(); g.ellipse(x, by + 1.2 - v * (bank(x) + .8), .5 + mr() * 1.1, .4 + mr() * .4, 0, 0, 7); g.fill(); } g.globalAlpha = 1;
      const bush = (x, a, b, tone) => { const y = by + 1.6, hi = tone ? "#a87a72" : "#93a062";
        g.fillStyle = "rgba(28,18,46,.42)"; g.beginPath(); g.ellipse(x - a * .22, y + .3, a * 1.1, 1.9, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x - a * .4, y - b * .42, a * .94, b * .56, 0, 0, 7); g.fill();
        g.save(); g.beginPath(); g.moveTo(x - a, y); g.bezierCurveTo(x - a * 1.12, y - b * .8, x - a * .6, y - b * 1.05, x, y - b); g.bezierCurveTo(x + a * .7, y - b * 1.04, x + a * 1.1, y - b * .7, x + a, y); g.closePath(); g.fillStyle = tone ? "#372a45" : "#1f3338"; g.fill(); g.clip();
        for (let i = 0; i < a * b * 2.4; i++) { const f = mr() * 2 - 1, v = mr(), l = Math.max(0, Math.min(1, v * .75 + f * .38 - .12 + (mr() - .5) * .3)); g.globalAlpha = .8; g.fillStyle = k.mix(tone ? "#432f4c" : "#25413f", hi, l * l); g.beginPath(); g.ellipse(x + f * a, y - v * b * 1.02, .5 + mr() * .7, .35 + mr() * .4, mr() * 3, 0, 7); g.fill(); } g.restore(); };
      const tuft = (x, l) => { g.lineWidth = .55; for (let i = 0; i < 17; i++) { const f = i / 8 - 1, e = l * (.65 + mr() * .4); g.strokeStyle = ["#24403d", "#3f5f49", "#7f8c58"][i % 3]; g.beginPath(); g.moveTo(x + f * 1.4, by + 1.5); g.quadraticCurveTo(x + f * l * .4, by - e, x + f * l * .95, by - e * (.95 - .5 * Math.abs(f))); g.stroke(); } };
      const tree = (x, H, d) => { g.fillStyle = "rgba(28,18,46,.4)"; g.beginPath(); g.ellipse(x - 7, by + 2, H * .42, 2, 0, 0, 7); g.fill(); pine(g, mr, x, by + 1, H, d, ["#18302f", "#35573f", "#8c9a5e", "#2a1c30"]); };
      (s.wide ? [[.012, 15, 13, 0], [.05, 9, 8, 1], [.135, 17, 11, 0], [.19, 10, 14, 0], [.4, 11, 9, 1], [.435, 18, 14, 0], [.565, 13, 9, 0], [.625, 10, 8, 1], [.655, 17, 13, 0], [.765, 13, 9, 0], [.845, 11, 9, 1], [.875, 19, 14, 0], [.975, 14, 12, 0]] : [[.03, 13, 10, 0], [.115, 9, 7, 1], [.17, 14, 12, 0], [.475, 10, 8, 1], [.53, 16, 12, 0], [.69, 9, 7, 0], [.93, 16, 13, 0], [.875, 9, 7, 1]]).forEach((b, i) => { if (i % 3 === 1) tuft(w * b[0] + b[1] + 3, 7); bush(w * b[0], b[1], b[2], b[3]); });
      (s.wide ? [[.25, 38, -1], [.475, 42, 1], [.8, 40, -1]] : [[.6, 40, 1]]).forEach((b) => { tree(w * b[0], b[1], b[2]); tuft(w * b[0] - 6, 6); });
      // veranda boards
      q = g.createLinearGradient(0, ny - 5, 0, ny); q.addColorStop(0, "rgba(22,24,46,0)"); q.addColorStop(1, "rgba(22,24,46,.6)"); g.fillStyle = q; g.fillRect(0, ny - 5, w, 5);
      q = g.createLinearGradient(0, ny, 0, h); q.addColorStop(0, "#494862"); q.addColorStop(.4, "#33324c"); q.addColorStop(1, "#191a2e"); g.fillStyle = q; g.fillRect(0, ny, w, h - ny);
      const vy = ny - 46; for (let i = -40; i < 41; i++) { const x0 = cx + i * 23, f = (h - vy) / (ny - vy), x1 = cx + i * 23 * f, x2 = cx + (i + 1) * 23; g.fillStyle = r() < .5 ? "#6a6480" : "#16172a"; g.globalAlpha = r() * .16; poly(g, [[x0, ny], [x2, ny], [cx + (i + 1) * 23 * f, h], [x1, h]], 0, 0, 1, 1); g.fill(); g.globalAlpha = .9; g.strokeStyle = "#141526"; g.lineWidth = .9; g.beginPath(); g.moveTo(x0, ny); g.lineTo(x1, h); g.stroke(); g.globalAlpha = .22; g.strokeStyle = "#9c94aa"; g.lineWidth = .4; g.beginPath(); g.moveTo(x0 + .8, ny); g.lineTo(x1 + 1, h); g.stroke(); for (let j = 0; j < 3; j++) { const e = r(); g.strokeStyle = "#141526"; g.beginPath(); g.moveTo(x0 + 23 * e, ny + 1); g.lineTo(x0 + (x1 - x0) * .7 + 23 * e * (1 + (f - 1) * .7), ny + (h - ny) * .7); g.stroke(); } }
      g.globalAlpha = 1; g.fillStyle = "#8d8aa2"; g.fillRect(0, ny - .2, w, .9); g.fillStyle = "#211f36"; g.fillRect(0, ny + .8, w, .7);
      // a cushion and a cup beside the lantern
      const lx = s.lx, ly = s.ly; g.fillStyle = "rgba(12,12,28,.5)"; g.beginPath(); g.ellipse(lx - 40, ly + .6, 20, 2.6, 0, 0, 7); g.fill(); g.fillStyle = "#4a2744"; g.beginPath(); g.moveTo(lx - 58, ly); g.quadraticCurveTo(lx - 59, ly - 4.6, lx - 54, ly - 5); g.lineTo(lx - 26, ly - 5); g.quadraticCurveTo(lx - 21, ly - 4.4, lx - 22, ly); g.quadraticCurveTo(lx - 40, ly + 2, lx - 58, ly); g.fill(); g.fillStyle = "#8a4a62"; g.beginPath(); g.ellipse(lx - 40, ly - 4.6, 15.5, 1.3, 0, 0, 7); g.fill();
      g.fillStyle = "rgba(12,12,28,.5)"; g.beginPath(); g.ellipse(lx - 1, ly + .4, 13, 2, 0, 0, 7); g.fill(); g.fillStyle = "#8b8fa3"; g.beginPath(); g.moveTo(lx + 15.5, ly - 4.6); g.lineTo(lx + 21, ly - 4.6); g.quadraticCurveTo(lx + 21, ly, lx + 18.2, ly); g.quadraticCurveTo(lx + 15.5, ly, lx + 15.5, ly - 4.6); g.fill(); g.fillStyle = "#3b3d55"; g.beginPath(); g.ellipse(lx + 18.2, ly - 4.6, 2.7, .7, 0, 0, 7); g.fill();
      g.save(); g.translate(lx, ly); lamp(g, k, false); g.restore();
      // veranda post
      const px = w - 13; q = g.createLinearGradient(px, 0, w, 0); q.addColorStop(0, "#4a4762"); q.addColorStop(.16, "#29283f"); q.addColorStop(1, "#121324"); g.fillStyle = q; g.fillRect(px, 0, 15, h - 9); g.fillStyle = "#0f1020"; g.globalAlpha = .5; for (let i = 0; i < 6; i++) g.fillRect(px + 2 + r() * 10, r() * 80, .5, 50 + r() * 60); g.globalAlpha = 1; g.fillStyle = "#33324a"; g.fillRect(px - 2.5, h - 13, 18, 5);
      g.restore();
    },
    move(g, W, H, u, k, t, p) {
      const s = setup(k, W, H, u), { w, h, by, ny } = s, cl = k.cl, ez = k.ease, wt = by - 25; p = cl(p, 0, 1); g.save(); g.scale(u, u);
      // evening settles
      g.fillStyle = k.col("#121a44", .3 * ez((p - .25) / .7)); g.fillRect(0, 0, w, h);
      g.save(); g.beginPath(); g.rect(0, 0, w - 13, h); g.clip();   // the post stands in front of all this
      const sa = ez((p - .45) / .4); if (sa > 0) { g.fillStyle = "#e6e8f4"; for (const e of s.star) { g.globalAlpha = sa * (.35 + .3 * Math.sin(t * .8 + e[3])); g.fillRect(e[0], e[1] - 10, e[2], e[2]); } }
      for (let i = 0; i < (s.wide ? 5 : 3); i++) { const L = w + 260, x = ((i * L / (s.wide ? 5 : 3) + t * (2 + i % 2)) % L + L) % L - 260; g.globalAlpha = .5 - .15 * sa; g.drawImage(s.mist, x, wt - 24 + (i % 2) * 5, 260, 22); } g.globalAlpha = 1;
      // raked lines
      g.save(); g.beginPath(); g.rect(0, by + 1.6, w, ny - by - 1.8); g.clip();
      for (const e of s.sc) { const a = 1 - ez((p - e.T) / .2); if (a > 0) { g.globalAlpha = a; g.drawImage(s.scf, e.x - 45 * e.z, e.y - 12 * e.z, 90 * e.z, 24 * e.z); } } g.globalAlpha = 1;
      const B = [0, 1, 2, 3].map(() => new Path2D()), hi = new Path2D(), amp = 1.7 + .7 * Math.sin(t * .55), cx = s.cx, yh = s.yh, DF = s.D * F; let pm = 1, pb = -1, wob = t * 1.05;
      for (const e of s.seg) { const m = 1 - ez((p - e.T) / .15), P = B[e.band], n = e.n; const c = m > .002 ? (n - 1) * e.cut * m / 2 : 0, i0 = Math.floor(c), i1 = Math.ceil(n - 1 - c); let on = !(e.link && m <= .002 && pm <= .002 && e.band === pb), lv = 0, lx = 0, ly = 0;
        for (let i = i0; i <= i1; i++) { let X = e.a[i], Z = e.b[i], h = e.ph[i]; const o = i < c ? c - i : i > n - 1 - c ? n - 1 - c - i : 0;   // ends shrink by fractions, never by whole steps
          if (o) { const j = o > 0 ? i + 1 : i - 1, q = Math.abs(o); X += (e.a[j] - X) * q; Z += (e.b[j] - Z) * q; h += (e.ph[j] - h) * q; }
          const v = Math.sin(h - wob); if (m > 0) { const a = X - e.X, b = Z - e.Z; X += m * (e.dx - e.rot * b); Z += m * (e.dz + e.rot * a + e.bend * a * a); } Z += v * amp; if (Z < 150) Z = 150; const f = F / Z, x = cx + X * f, y = yh + DF / Z; if (on) P.moveTo(x, y); else P.lineTo(x, y);
          if (i > i0 && (v > .72 || lv > .72)) { const q = (.72 - lv) / (v - lv); if (lv <= .72) { hi.moveTo(lx + (x - lx) * q, ly + (y - ly) * q); hi.lineTo(x, y); } else { if (i === i0 + 1) hi.moveTo(lx, ly); if (v > .72) hi.lineTo(x, y); else hi.lineTo(lx + (x - lx) * q, ly + (y - ly) * q); } } on = false; lv = v; lx = x; ly = y; }
        pm = m; pb = e.band; }
      g.lineJoin = "round"; const o = ez(p / .9);
      [[1.5, 1], [1.15, .92], [.8, .8], [.5, .62]].forEach((b, i) => { g.lineWidth = b[0]; g.strokeStyle = k.col("#251f47", b[1] * .85); g.stroke(B[i]); g.save(); g.translate(0, b[0] * .72); g.lineWidth = b[0] * .62; g.strokeStyle = k.mix("#a79fb8", "#efe3e2", o, b[1] * (.7 + .2 * o)); g.stroke(B[i]); g.restore(); });
      g.save(); g.translate(0, .7); g.lineWidth = .6; g.strokeStyle = k.col("#f0eef0", .3 + .2 * o); g.stroke(hi); g.restore(); g.restore();
      // leaves lie about, then the breeze takes them along the ground one by one
      for (const e of s.lf) { const f = cl((p - e.T) / .12, 0, 1); if (f >= 1) continue; const d = f * f, z = e.Z + d * 40, q = F / z, x = s.sX(e.X + d * 190, z), y = Math.max(by + 3, s.sY(z)), a = e.a + d * 9 + .12 * Math.sin(t * 1.3 + e.f); g.save(); g.globalAlpha = 1 - ez((f - .6) / .4); g.translate(x, y); g.scale(q, q * .55); g.fillStyle = "rgba(24,26,48,.4)"; g.beginPath(); g.ellipse(-.6, 1.6, 3.6, 1.8, 0, 0, 7); g.fill(); g.rotate(a); g.drawImage(s.leaf, e.k * s.leaf.width / 3, 0, s.leaf.width / 3, s.leaf.height, -5, -4, 10, 8); g.restore(); }
      // island, then the stones around it; those still travelling too, far ones first
      const cw = s.peb.width / 4, L = s.st.map((e) => { const f = ez((p - e.T) / .13), a = e.A0 + e.da * f, R = e.R0 + (e.R1 - e.R0) * f; return [e, e.q.X + Math.cos(a) * R * e.q.e, Math.max(F + 2, e.q.Z + Math.sin(a) * R), f]; }), dk = .42 * ez((p - .25) / .7);
      for (const q of s.G) L.push([null, q, q.Z]); L.sort((a, b) => b[2] - a[2]);
      for (const [e, X, Z, o] of L) { if (!e) { g.drawImage(X.c, X.sx - X.ox, X.sy - X.oy, X.sw, X.shh); if (dk > 0) { g.globalAlpha = dk; g.drawImage(X.d, X.sx - X.ox, X.sy - X.oy, X.sw, X.shh); g.globalAlpha = 1; } continue; } const f = F / Z * e.z; g.drawImage(s.peb, e.k * cw, 0, cw, s.peb.height, s.sX(X, Z) + o * (e.q.sx - s.sX(e.q.X, Z)) - 5.5 * f, s.sY(Z) - 6.4 * f, 12 * f, 10 * f); }
      // branch, breathing with the air
      g.save(); g.translate(-4, wt - 36); g.rotate(.012 * Math.sin(t * .7) + .006 * Math.sin(t * 1.9)); g.drawImage(s.br, 0, 0, s.wide ? 140 : 119, s.wide ? 70 : 59.5); g.restore();
      g.drawImage(s.dim, s.lx - 13, s.ly - 32, 26, 34); g.restore();
      // the lantern
      const l = ez((p - .66) / .16); if (l > 0) { const fl = l * (.93 + .04 * Math.sin(t * 2.3) + .03 * Math.sin(t * 5.1 + 1)); g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = fl * .8; g.drawImage(s.warm, s.lx - 150, s.ly - 72, 300, 120); g.restore(); g.globalAlpha = l; g.drawImage(s.lamp, s.lx - 13, s.ly - 32, 26, 34); g.globalAlpha = fl * .5; g.fillStyle = "#ffb469"; g.fillRect(w - 13, h - 78, .8, 64); g.globalAlpha = 1; }
      g.restore();
    } };
}
