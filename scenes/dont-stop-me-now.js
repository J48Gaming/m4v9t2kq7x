// Original drawing; no cover art, logos, characters or lyrics.
{
  // Lengths are in units of u: the scene scales the canvas first. A night pier with a looping coaster.
  let S = null, Q = 1;   // Q: finest pixel scale asked for so far
  const DK = 149, LOW = 126, HZ = 130, SEA = 155;   // deck, lowest track, horizon, water line under the pier
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const line = (g, a) => { g.beginPath(); a.forEach((v, i) => i ? g.lineTo(v[0], v[1]) : g.moveTo(v[0], v[1])); g.stroke(); };
  // the track: flat joints, hills of even arcs and straights, teardrop loops made by turning the heading a full circle
  const layout = (cx) => {
    const P = [], loops = [], hills = []; let x = cx - 560, y = LOW;
    const flat = (d) => { for (let i = 0; i < d; i++) P.push([x + i, y]); x += d; };
    // the heading turns evenly, holds, and turns back: no kink or tight spot anywhere
    const slope = (d, to) => { const y0 = y, h = Math.abs(to - y0), sg = to > y0 ? 1 : -1, run = (m, N, f) => { let X = 0, Y = 0; for (let i = 0; i < N; i++) { const v = (i + .5) / N, a = m * Math.min(1, v / .3, (1 - v) / .3); X += Math.cos(a); Y += Math.sin(a); if (f) f(X, Y); } return [X, Y]; };
      let lo = 0, hi = 1.5; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2, e = run(m, 70); if (e[1] / e[0] < h / d) lo = m; else hi = m; } const N = 400, e = run(lo, N), c = d / e[0], cy = h / e[1], st = Math.max(1, Math.floor(1 / c)); let i = 0; P.push([x, y0]); run(lo, N, (X, Y) => { if (++i % st === 0 && i < N - st / 2) P.push([x + X * c, y0 + sg * Y * cy]); }); x += d; y = to; };
    const hill = (d, h) => { hills.push([x, x + d]); slope(d / 2, LOW - h); slope(d / 2, LOW); };
    const loop = (R) => { const e = .32, x0 = x, n = Math.round(R * 7), f = (a) => x0 + R * (Math.sin(a) + e * a / 2 + e * Math.sin(2 * a) / 4), v = (a) => y - R * ((1 - Math.cos(a)) + e * (1 - Math.cos(2 * a)) / 4); for (let i = 0; i < n; i++) { const a = 6.28319 * i / n; P.push([f(a), v(a)]); } x = f(6.28319); loops.push({ x: (x0 + x) / 2, R, w: R * .77, top: y - 2 * R }); };
    flat(170); hills.push([cx - 390, cx - 32]); const lift = x; slope(225, LOW - 90); slope(cx - 29 - x, LOW); flat(8); loop(42); flat(9); hill(116, 53); flat(9); loop(31); flat(9); hill(138, 71); hill(92, 30); flat(12); loop(36); flat(10); hill(140, 72); flat(400);
    return { P, loops, hills, lift };
  };
  const measure = (P, spd) => { let s = 0, t = 0; const T = [0], L = [0]; for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); s += d; t += d / spd(P[i]); L.push(s); T.push(t); } return { P, T, L, dur: t, len: s }; };
  const find = (A, v) => { let a = 0, b = A.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (A[m] <= v) a = m; else b = m; } return a + Math.max(0, Math.min(1, (v - A[a]) / (A[b] - A[a] || 1))); };
  const at = (R, s) => { const f = find(R.L, s), i = Math.min(R.P.length - 2, Math.floor(f)), m = f - i, a = R.P[i], b = R.P[i + 1], c = R.P[Math.min(i + 2, R.P.length - 1)], a1 = Math.atan2(b[1] - a[1], b[0] - a[0]); let d = Math.atan2(c[1] - b[1], c[0] - b[0]) - a1; d = Math.atan2(Math.sin(d), Math.cos(d)); return [a[0] + (b[0] - a[0]) * m, a[1] + (b[1] - a[1]) * m, a1 + d * m]; };
  const car = (g, lead) => {   // wheels touch 0,0; travels right; narrower at the top so neighbours never touch inside a loop
    g.fillStyle = "#1d1726"; for (const x of [-3, 3]) { g.beginPath(); g.arc(x, -1, 1.15, 0, 7); g.fill(); } g.fillRect(-5.6, -2.3, 11, .8); g.fillStyle = "#c98a72"; for (const x of [-3, 3]) { g.beginPath(); g.arc(x, -1, .45, 0, 7); g.fill(); }
    [-2, 1.9].forEach((x, i) => { g.strokeStyle = "#f0b48c"; g.lineWidth = .7; line(g, [[x - .7, -6.2], [x - 1.3, -8], [x - 1.1, -10.2]]); line(g, [[x + .8, -6.2], [x + 1.2, -8], [x + .8, -10.4]]); g.fillStyle = i ? "#ffe2b4" : "#2f7f88"; g.beginPath(); g.moveTo(x - 1.3, -4.6); g.lineTo(x - 1.1, -6.6); g.quadraticCurveTo(x, -7.3, x + 1.1, -6.6); g.lineTo(x + 1.3, -4.6); g.fill(); g.fillStyle = "#f3b98f"; g.beginPath(); g.arc(x + .15, -8.1, 1.15, 0, 7); g.fill(); g.fillStyle = i ? "#3a1e2c" : "#6e3a2c"; g.beginPath(); g.arc(x - .1, -8.3, 1.2, 2.2, 5.6); g.fill(); });
    const q = g.createLinearGradient(0, -6, 0, -1.6); q.addColorStop(0, "#ff6a6c"); q.addColorStop(.45, "#dc2742"); q.addColorStop(1, "#8a1534"); g.fillStyle = q;
    g.beginPath(); g.moveTo(-4.3, -6.7); g.quadraticCurveTo(-5.5, -4.4, -5, -1.7); g.lineTo(4.9, -1.7); if (lead) { g.quadraticCurveTo(8.8, -1.8, 9, -3.1); g.quadraticCurveTo(7.6, -5.2, 4.2, -5.7); } else g.quadraticCurveTo(5.3, -3.6, 4.3, -5.3); g.lineTo(-3.5, -5.2); g.fill();
    g.fillStyle = "#ffe9c4"; g.fillRect(-4.9, -3.5, lead ? 12.8 : 9.8, .8); g.fillStyle = "#ffd0b0"; g.fillRect(-3.5, -5.4, 7.8, .4);
    if (lead) { g.fillStyle = "#fffbe6"; g.beginPath(); g.arc(8, -3.4, 1, 0, 7); g.fill(); } };
  const booth = (g, x, w, a, b) => {
    g.fillStyle = "rgba(6,12,24,.5)"; g.fillRect(x - w / 2 - 2, DK - 1, w + 5, 1.6);
    g.fillStyle = "#5a2233"; g.fillRect(x - w / 2, DK - 15, w, 15); const q = g.createLinearGradient(0, DK - 13, 0, DK - 5); q.addColorStop(0, "#ffe0a0"); q.addColorStop(1, "#f29a5c"); g.fillStyle = q; g.fillRect(x - w / 2 + 1.5, DK - 13, w - 3, 8);
    g.fillStyle = "#8a4a44"; g.fillRect(x - w / 2 + 1.5, DK - 9.6, w - 3, .5); for (let i = 0; i < (w - 5) / 2.6; i++) { g.fillStyle = [a, "#2f8a92", "#fff2d2"][i % 3]; g.beginPath(); g.arc(x - w / 2 + 3.5 + i * 2.6, DK - 10.6, .85, 0, 7); g.fill(); }
    g.fillStyle = "#38424e"; g.fillRect(x + w * .14, DK - 9, 2.8, 4); g.beginPath(); g.arc(x + w * .14 + 1.4, DK - 10.2, 1.5, 0, 7); g.fill();
    g.fillStyle = "#a8354a"; g.fillRect(x - w / 2, DK - 5, w, 5); g.fillStyle = "#ffe2b8"; g.fillRect(x - w / 2 - .6, DK - 5.6, w + 1.2, 1);
    const n = Math.round(w / 3.4), s = (w + 3) / n; for (let i = 0; i < n; i++) { const l = x - w / 2 - 1.5 + i * s; g.fillStyle = i % 2 ? b : a; g.beginPath(); g.moveTo(l + s * .12 + (x - l) * .12, DK - 20); g.lineTo(l + s + (x - l - s) * .12, DK - 20); g.lineTo(l + s, DK - 14.4); g.arc(l + s / 2, DK - 14.4, s / 2, 0, Math.PI); g.fill(); }
    g.fillStyle = "rgba(255,255,255,.3)"; g.fillRect(x - w / 2 + .6, DK - 20, w - 1.2, .6); };
  const build = (W, H, u, k, g0) => {
    const m0 = g0.getTransform ? g0.getTransform() : null; if (m0) Q = Math.max(Q, Math.min(3, Math.ceil(Math.hypot(m0.a, m0.b) - .01) || 1)); const key = W + "|" + H + "|" + u + "|" + Q; if (S && S.key === key) return S;
    const w = W / u, h = H / u, q = Q * u, qs = Math.max(2, Q) * u, cx = w < 520 ? w * .325 : w * .34, o = { key, w, h, cx }, r = k.rng(77);
    const Y = layout(cx), F = Y.P.filter((v) => v[0] > -90 && v[0] < w + 260), top = LOW - 90;
    o.fr = measure(F, (v) => v[0] < cx - 165 ? 70 : Math.sqrt(4900 + 2 * 98 * Math.max(0, v[1] - top)));
    const by = (x) => 112 - 9 * Math.cos((x - cx) / 31) - 4 * Math.sin((x - cx) / 17), B = []; for (let x = w + 90; x > -240; x -= 1.5) B.push([x, by(x)]);
    o.bk = measure(B, () => 105); o.dur = o.fr.dur + o.bk.dur; o.N = Math.max(2, Math.round(o.dur / 5.6));
    o.loops = Y.loops.filter((l) => l.x > -60 && l.x < w + 60); o.wheel = w > 640 ? { x: cx + 374, y: 88, R: 32 } : null;
    // bulbs: along the track, and along the edge of the deck
    o.bulbs = []; for (let s = 0, n = 0; s < o.fr.len; s += 8.5, n++) { const v = at(o.fr, s); if (v[0] > -4 && v[0] < w + 4) o.bulbs.push([v[0] - Math.sin(v[2]) * 4.6, v[1] + Math.cos(v[2]) * 4.6, n]); }
    o.edge = []; for (let x = (cx % 9) - 9, n = 0; x < w + 9; x += 9, n++) o.edge.push([x, DK + 3.4, n]);
    o.struct = make(w, h, q, (g) => {
      g.lineCap = "round"; g.lineJoin = "round";
      // back track, small and cool
      g.strokeStyle = "#2b5966"; for (let x = -8; x < w + 10; x += 13) { g.lineWidth = .9; line(g, [[x, by(x) + 2], [x, DK]]); g.lineWidth = .45; line(g, [[x, by(x) + 5], [x + 13, DK - 6]]); }
      g.strokeStyle = "#7f4a5c"; g.lineWidth = 1.5; line(g, B); g.strokeStyle = "#3c6a76"; g.lineWidth = .7; line(g, B.map((v) => [v[0], v[1] + 2.4]));
      // timber and steel under the front track
      const tr = document.createElement("canvas"); tr.width = g.canvas.width; tr.height = Math.ceil(DK * q); const G = tr.getContext("2d"); G.scale(q, q); G.lineCap = "round";
      const yAt = (x) => { let b = LOW; for (const v of F) if (Math.abs(v[0] - x) < 1.2) { b = v[1]; break; } return b; };
      Y.hills.forEach((v) => { const n = Math.max(2, Math.round((v[1] - v[0]) / 11)), d = (v[1] - v[0]) / n; let pv = null;
        for (let i = 0; i <= n; i++) { const x = v[0] + d * i; if (x < -20 || x > w + 20) { pv = null; continue; } const y = yAt(x) + 3; G.strokeStyle = "#c9b394"; G.lineWidth = 1.15; line(G, [[x, y], [x, DK]]); G.strokeStyle = "#fff0d0"; G.lineWidth = .35; line(G, [[x - .4, y], [x - .4, DK]]);
          if (pv) for (let L = DK - 15, j = 0; L > Math.min(y, pv[1]) - 14; L -= 15, j++) { const c = (a) => Math.max(a[1], L), a = [pv[0], c(pv)], b = [x, c([x, y])]; G.strokeStyle = "#b39c82"; G.lineWidth = .7; if (a[1] <= L + 1 && b[1] <= L + 1) line(G, [a, b]); const e = L + 15; G.strokeStyle = "#927f72"; G.lineWidth = .5; if (Math.max(a[1], b[1]) < e) { line(G, [[pv[0], e], b]); line(G, [a, [x, e]]); } }
          pv = [x, y]; } });
      o.loops.forEach((l) => { const T = l.top - 7, hw = l.w + 13, m = l.w * .62;   // portal frame that carries a loop
        for (const s of [-1, 1]) { const A = [l.x + s * hw, DK], C = [l.x + s * m, T], n = 9, p0 = (f, z) => [A[0] + (C[0] - A[0]) * f + s * z, A[1] + (C[1] - A[1]) * f]; G.strokeStyle = "#d3bd9c"; G.lineWidth = 1.2; line(G, [p0(0, 0), p0(1, 0)]); line(G, [p0(0, 5), p0(1, 3)]); G.strokeStyle = "#a08d7c"; G.lineWidth = .55; const zz = []; for (let i = 0; i <= n * 2; i++) zz.push(p0(i / n / 2, i % 2 ? 5 - i / n : 0)); line(G, zz);
          for (const f of [.42, .62, .82]) { const a = p0(f, 0); let bx = null; for (const v of F) if (Math.abs(v[1] - a[1]) < 1.4 && Math.abs(v[0] - l.x) < l.R + 4 && s * (v[0] - l.x) > 0 && s * (a[0] - v[0]) > 0 && (bx == null || s * v[0] > s * bx)) bx = v[0]; if (bx != null) { G.strokeStyle = "#cdb798"; G.lineWidth = .9; line(G, [a, [bx, a[1]]]); } } }
        G.strokeStyle = "#d3bd9c"; G.lineWidth = 1.2; line(G, [[l.x - m - 3, T], [l.x + m + 3, T]]); line(G, [[l.x - m, T + 4], [l.x + m, T + 4]]); G.lineWidth = .5; const z = []; for (let i = 0; i <= 10; i++) z.push([l.x - m + 2 * m * i / 10, T + (i % 2) * 4]); line(G, z); });
      G.globalCompositeOperation = "source-atop"; let e = G.createLinearGradient(0, 30, 0, DK); e.addColorStop(0, "rgba(34,86,104,.72)"); e.addColorStop(.5, "rgba(44,84,100,.5)"); e.addColorStop(1, "rgba(255,176,110,.22)"); G.fillStyle = e; G.fillRect(0, 28, w, DK - 28);
      g.drawImage(tr, 0, 0, tr.width / q, tr.height / q);
      // rails and ties of the front track
      g.strokeStyle = "#8a2440"; g.lineWidth = .7; g.lineCap = "butt"; g.beginPath(); for (let s = 0; s < o.fr.len; s += 3.4) { const v = at(o.fr, s); if (v[0] < -5 || v[0] > w + 5) continue; g.moveTo(v[0], v[1]); g.lineTo(v[0] - Math.sin(v[2]) * 3, v[1] + Math.cos(v[2]) * 3); } g.stroke(); g.lineCap = "round";
      const off = (d) => F.map((v, i) => { const a = F[Math.max(0, i - 1)], b = F[Math.min(F.length - 1, i + 1)], c = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [v[0] - (b[1] - a[1]) / c * d, v[1] + (b[0] - a[0]) / c * d]; });
      g.strokeStyle = "#7c1a38"; g.lineWidth = 1.5; line(g, off(3)); g.strokeStyle = "#e23b50"; g.lineWidth = 1.5; line(g, off(.7)); g.strokeStyle = "#ffc9a8"; g.lineWidth = .5; line(g, off(.2));
      g.fillStyle = "#b98a68"; o.bulbs.forEach((b) => { g.beginPath(); g.arc(b[0], b[1], .8, 0, 7); g.fill(); });
      // stalls stand on the deck between the legs
      o.loops.forEach((l, i) => booth(g, l.x + (i ? 0 : 4), i ? 24 : 31, i % 2 ? "#1f7f88" : "#d8314a", "#fff0d2")); if (o.wheel) { booth(g, o.wheel.x - 3, 24, "#d8314a", "#fff0d2"); booth(g, cx - 218, 27, "#1f7f88", "#fff0d2"); }
      // deck, fascia, piles
      const pile = (x, a, wd) => { const z = g.createLinearGradient(x - wd / 2, 0, x + wd / 2, 0); z.addColorStop(0, "#5b3a44"); z.addColorStop(.35, "#3a2836"); z.addColorStop(1, "#141726"); g.globalAlpha = a; g.fillStyle = z; g.fillRect(x - wd / 2, SEA, wd, h - SEA - 4 - (a < 1 ? 8 : 0)); g.globalAlpha = 1; };
      for (let x = (cx % 29) - 29; x < w + 29; x += 29) { pile(x + 13, .7, 2); pile(x, 1, 4); g.strokeStyle = "#251e30"; g.lineWidth = 1; line(g, [[x, SEA], [x + 13, SEA + 13]]); line(g, [[x + 13, SEA], [x + 26, SEA + 13]]); }
      e = g.createLinearGradient(0, DK - 1, 0, SEA + 1); e.addColorStop(0, "#f0a873"); e.addColorStop(.22, "#b0644f"); e.addColorStop(.3, "#7a2c42"); e.addColorStop(1, "#3b1a30"); g.fillStyle = e; g.fillRect(0, DK - .6, w, SEA - DK + 1.4);
      g.fillStyle = "rgba(30,10,24,.45)"; for (let x = 0; x < w; x += 4.5) g.fillRect(x, DK + .8, .5, SEA - DK); g.fillStyle = "#ffd9a6"; g.fillRect(0, DK - .8, w, .5);
      g.fillStyle = "#c99a78"; o.edge.forEach((b) => { g.beginPath(); g.arc(b[0], b[1], .9, 0, 7); g.fill(); });
    });
    // upside-down picture of it all for the water, squeezed to the strip under the pier
    o.rh = h - SEA; o.refl = make(w, o.rh, 2, (g) => { g.save(); g.translate(0, 0); g.scale(1, -o.rh / 118); g.translate(0, -SEA); for (const d of [-1.2, 0, 1.2]) { g.globalAlpha = .4; g.drawImage(o.struct, d, 0, w, h); } g.restore(); g.globalAlpha = 1; g.globalCompositeOperation = "destination-in"; const z = g.createLinearGradient(0, 0, 0, o.rh); z.addColorStop(0, "#000"); z.addColorStop(1, "rgba(0,0,0,.25)"); g.fillStyle = z; g.fillRect(0, 0, w, o.rh); });
    const spot = (n, c0, c1) => make(n * 2, n * 2, qs, (g) => { const z = g.createRadialGradient(n, n, 0, n, n, n); z.addColorStop(0, k.col(c0, 1)); z.addColorStop(.15, k.col(c1, .85)); z.addColorStop(.4, k.col(c1, .22)); z.addColorStop(1, k.col(c1, 0)); g.fillStyle = z; g.fillRect(0, 0, n * 2, n * 2); });
    o.bulb = spot(6, "#fffbe8", "#ffc878"); o.halo = spot(16, "#ffffff", "#c8fff2"); o.warm = make(100, 100, 1, (g) => k.glow(g, 50, 50, 50, "#ff8c6a", .9, false));
    o.lead = make(20, 16, qs * 1.5, (g) => { g.translate(8, 14); car(g, 1); }); o.car = make(20, 16, qs * 1.5, (g) => { g.translate(8, 14); car(g, 0); });
    o.beam = make(46, 24, qs, (g) => { const z = g.createLinearGradient(0, 0, 46, 0); z.addColorStop(0, k.col("#fff0c0", .5)); z.addColorStop(.4, k.col("#ffe6b0", .16)); z.addColorStop(1, k.col("#ffe6b0", 0)); g.fillStyle = z; for (let i = 1; i < 9; i++) { g.globalAlpha = .28; g.beginPath(); g.moveTo(0, 11.6); g.lineTo(46, 12 - i * 1.4); g.lineTo(46, 12 + i * 1.4); g.lineTo(0, 12.4); g.fill(); } });
    // comet, head at the right end
    o.comet = make(240, 40, qs, (g) => { const tail = (n, len, c, a, y1) => { const z = g.createLinearGradient(228 - len, 0, 228, 0); z.addColorStop(0, k.col(c, 0)); z.addColorStop(.6, k.col(c, a * .3)); z.addColorStop(1, k.col(c, a)); g.fillStyle = z; g.beginPath(); g.moveTo(228, 20 - n * .3); g.quadraticCurveTo(170, 20 - n * .6 + y1 * .3, 228 - len, 20 - n + y1); g.lineTo(228 - len, 20 + n + y1); g.quadraticCurveTo(170, 20 + n * .6 + y1 * .3, 228, 20 + n * .3); g.arc(228, 20, n * .3, 1.57, -1.57, true); g.fill(); };
      g.globalCompositeOperation = "lighter"; tail(13, 226, "#2f9fae", .22, 0); tail(9, 205, "#4cc6c4", .25, 2); tail(6, 180, "#ffd9b0", .32, -2); tail(3.4, 130, "#fff2d8", .55, 0); tail(1.6, 80, "#ffffff", .8, 0); const l = k.rng(5); for (let i = 0; i < 46; i++) { const d = l() * 190; g.fillStyle = k.col("#fff1d6", .55 * (1 - d / 200)); g.fillRect(225 - d, 20 + (l() - .5) * (4 + d * .08), .5 + l() * 3, .4); } k.glow(g, 228, 20, 12, "#dffff6", 1); g.fillStyle = "#fff"; g.beginPath(); g.arc(228, 20, 2.1, 0, 7); g.fill(); });
    o.late = make(4, HZ, 1, (g) => { const z = g.createLinearGradient(0, 0, 0, HZ); [[0, "#0d4a66"], [.45, "#1c8a94"], [.8, "#58c4b4"], [1, "#ffc49a"]].forEach((s) => z.addColorStop(s[0], s[1])); g.fillStyle = z; g.fillRect(0, 0, 4, HZ); });
    o.stars = []; for (let i = 0; i < w / 14; i++) o.stars.push([r() * w, 22 + r() * 70, .5 + r() * .7, r() * 6, .6 + r() * 1.6]);
    // people on the deck: behind nothing, in front of the stalls, never two on one spot
    o.folk = []; const pc = [["#2a6470", "#173c4a"], ["#f0d4ae", "#5a3448"], ["#b83450", "#3a2038"], ["#e09a5c", "#2c2c44"], ["#4a3a64", "#241d38"]]; for (let x = 8 + r() * 6; x < w - 4; x += 7 + r() * 17) o.folk.push([x, pc[Math.floor(r() * 5)], .86 + r() * .24, r(), r() < .38]);
    return S = o; };
  SC["dont-stop-me-now"] = { cd: "queen-greatest-hits", song: /^don.?t stop me now/i,
    back(g, W, H, u, k) {
      const o = build(W, H, u, k, g), w = o.w, h = o.h, r = k.rng(12); g.save(); g.scale(u, u);
      k.sky(g, w, HZ + 1, [[0, "#06121f"], [.3, "#0a2438"], [.65, "#11485a"], [.9, "#2a7a80"], [1, "#5a9c92"]]);
      for (let i = 0; i < w * .42; i++) { const y = Math.pow(r(), 1.4) * 100; g.fillStyle = k.col(r() < .2 ? "#ffe2c0" : "#d8fbf4", (.2 + r() * .6) * (1 - y / 125)); const s = r() < .1 ? 1.1 : .6; g.fillRect(r() * w, y, s, s); }
      for (let i = 0; i < w / 26; i++) { const x = r() * w, y = 92 + r() * 30, l = 20 + r() * 55; g.fillStyle = k.col(i % 2 ? "#174f60" : "#3f8a8c", .4); g.beginPath(); g.ellipse(x, y, l, 1 + r() * 1.8, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x + l * .2, y - 1.6, l * .5, 1.7, 0, 0, 7); g.fill(); }
      // far headlands with a town
      [["#1b5564", 11, 61, .7], ["#0f3b4b", 7, 37, 2.2]].forEach((c, j) => { const yy = (x) => HZ - Math.max(0, c[1] * (.45 + .4 * Math.sin(x / c[2] + c[3]) + .25 * Math.sin(x / c[2] * 2.3 + j))); g.fillStyle = c[0]; g.beginPath(); g.moveTo(0, HZ + 1); for (let x = 0; x <= w + 3; x += 3) g.lineTo(x, yy(x)); g.lineTo(w, HZ + 1); g.fill(); for (let i = 0; i < w * .35; i++) { const x = r() * w, d = HZ - yy(x); if (d > 1.5) { g.fillStyle = k.col(r() < .3 ? "#ff9f86" : "#ffdca0", .35 + r() * .5); g.fillRect(x, HZ - r() * d * .8, .8, .7); } } });
      g.save(); g.translate(0, HZ); k.sky(g, w, h - HZ, [[0, "#3f8a8a"], [.12, "#1c5f6c"], [.45, "#0d3a4c"], [1, "#061826"]]); g.restore();
      for (let i = 0; i < w * .8; i++) { const f = r(), y = HZ + 1 + f * f * (h - HZ); g.fillStyle = k.col(r() < .4 ? "#8fd6c8" : "#062030", .1 + r() * .22); g.fillRect(r() * w, y, 3 + f * 16, .4 + f * .6); }
      g.restore(); },
    move(g, W, H, u, k, t, p) {
      const o = build(W, H, u, k, g), w = o.w, h = o.h; p = k.cl(p, 0, 1); const E = k.ease, on = E((p + .12) / .55), fin = E((p - .45) / .5), b = k.beat(t, 78), pul = .86 + .14 * b.hit; g.save(); g.scale(u, u); g.lineCap = "round";
      const glow = (im, x, y, r, a) => { if (a > .01) { g.globalAlpha = Math.min(1, a); g.drawImage(im, x - r, y - r, r * 2, r * 2); } };
      // the sky grows lighter
      g.globalAlpha = .1 * on + .42 * fin; g.drawImage(o.late, 0, 0, w, HZ);
      g.fillStyle = "#eafff8"; o.stars.forEach((s) => { g.globalAlpha = .25 + .55 * (.5 + .5 * Math.sin(t * s[4] + s[3])); g.fillRect(s[0] - s[2] / 2, s[1] - s[2] / 2, s[2], s[2]); });
      g.globalCompositeOperation = "lighter";
      // comet and, later, small ones beside it
      const c = E(p) * .5 + p * .5, hx = w * (.5 + .35 * c), hy = 33 + 24 * c * c + Math.sin(t * .7) * .5, sc = .42 + .62 * c, tilt = .05 + .19 * c;
      glow(o.halo, hx, hy, (15 + 26 * c) * (1 + .05 * Math.sin(t * 5)), .3 + .4 * c); g.save(); g.translate(hx, hy); g.rotate(tilt); g.scale(sc * (w > 520 ? 1.25 : 1), sc); g.globalAlpha = .75 + .25 * c; g.drawImage(o.comet, -228, -20, 240, 40);
      g.fillStyle = "#fff4da"; for (let i = 0; i < 9; i++) { const f = (t * (.22 + i % 3 * .06) + i * .37) % 1; g.globalAlpha = (1 - f) * Math.min(1, f * 8) * .9; g.fillRect(-f * 170, Math.sin(i * 2.4) * (1 + f * 7), 2.4, .7); } g.restore();
      if (fin > .02) for (let i = 0; i < 5; i++) { const q = t / (3.1 + i * .7) + i * .43, n = Math.floor(q), f = (q - n) * 2.6; if (f < 1) { const x = w * ((n * .381 + i * .21) % 1) + f * 60, y = 26 + (n * 17 + i * 11) % 26 + f * 20; g.globalAlpha = Math.sin(f * 3.1416) * fin * .8; g.strokeStyle = "#e8fff4"; g.lineWidth = .7; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 14, y - 4.7); g.stroke(); } }
      // warmth above the pier
      o.loops.forEach((l) => { g.globalAlpha = (.16 + .16 * on + .1 * fin) * pul; g.drawImage(o.warm, l.x - 125, 78, 250, 112); });
      g.globalCompositeOperation = "source-over";
      if (o.wheel) { const v = o.wheel, a0 = t * (.12 + 0 * p) + p * 14; g.globalAlpha = 1; g.strokeStyle = "#8d8a86"; g.lineWidth = 1.6; g.beginPath(); g.moveTo(v.x - 15, DK); g.lineTo(v.x, v.y); g.lineTo(v.x + 15, DK); g.stroke(); g.strokeStyle = "#a2978a"; g.lineWidth = .9; g.beginPath(); g.arc(v.x, v.y, v.R, 0, 7); g.moveTo(v.x + v.R - 4, v.y); g.arc(v.x, v.y, v.R - 4, 0, 7); g.stroke(); g.lineWidth = .4; g.beginPath(); for (let i = 0; i < 12; i++) { const a = a0 + i * .5236; g.moveTo(v.x, v.y); g.lineTo(v.x + Math.cos(a) * v.R, v.y + Math.sin(a) * v.R); } g.stroke();
        for (let i = 0; i < 12; i++) { const a = a0 + i * .5236, x = v.x + Math.cos(a) * v.R, y = v.y + Math.sin(a) * v.R; g.fillStyle = i % 2 ? "#d8314a" : "#ffe6be"; g.beginPath(); g.arc(x, y + 3.4, 2.8, 0, 3.1416); g.fill(); g.fillStyle = i % 2 ? "#ffe6be" : "#d8314a"; g.fillRect(x - 2.8, y + .6, 5.6, 1); } }
      // reflection, bent by the swell
      g.globalAlpha = .5 + .25 * on; const im = o.refl, n = 13, sh = im.height / n, dh = o.rh / n; for (let i = 0; i < n; i++) g.drawImage(im, 0, i * sh, im.width, sh, Math.sin(t * 1.9 + i * .95) * (.4 + i * .17) + Math.sin(t * 1.1 + i * 2.3) * .6, SEA + i * dh, w, dh + .2);
      // trains: every car is a point on the true track; hills slow it, dips speed it up
      const ph = t * .72 + 30 * p * p, warmth = .55 + .45 * on;
      const train = (back) => { for (let j = 0; j < o.N; j++) { const T = (((ph + j * o.dur / o.N) % o.dur) + o.dur) % o.dur, inF = T < o.fr.dur; if (inF === back) continue; const R = inF ? o.fr : o.bk, f = find(R.T, inF ? T : T - o.fr.dur), i0 = Math.floor(f), s = R.L[i0] + (R.L[Math.min(i0 + 1, R.L.length - 1)] - R.L[i0]) * (f - i0), z = back ? .68 : 1.18, gap = 10.6 * z, cars = 6;
        g.globalCompositeOperation = "lighter"; const len = (back ? 40 : 60) + 90 * p; let pv = null; for (let i = 0; i <= 14; i++) { const d = s - gap * (cars - .6) - len * i / 14; if (d < 0) break; const v = at(R, d), up = (back ? -1 : 1) * 3 * z, x = v[0] + Math.sin(v[2]) * up, y = v[1] - Math.cos(v[2]) * up; if (pv) { const a = 1 - i / 15; for (const l of [[4.2, "#ff4a4e", .22], [1.3, "#ffd08a", .7]]) { g.globalAlpha = a * a * l[2] * (.5 + .5 * p) * (back ? .5 : 1); g.strokeStyle = l[1]; g.lineWidth = l[0] * z; g.beginPath(); g.moveTo(pv[0], pv[1]); g.lineTo(x, y); g.stroke(); } } pv = [x, y]; }
        g.globalCompositeOperation = "source-over"; for (let i = cars - 1; i >= 0; i--) { const d = s - i * gap; if (d < 0) continue; const A = at(R, Math.max(0, d - 3 * z)), D = at(R, d + 3 * z), vx = (A[0] + D[0]) / 2, vy = (A[1] + D[1]) / 2; if (vx < -20 || vx > w + 20) continue; g.save(); g.translate(vx, vy); g.rotate(Math.atan2(D[1] - A[1], D[0] - A[0])); g.scale(z, back ? -z : z); g.globalAlpha = 1; g.drawImage(i ? o.car : o.lead, -8, -14, 20, 16); if (!i) { g.globalCompositeOperation = "lighter"; glow(o.bulb, 8, -3.4, 9 + 4 * p, 1); g.globalAlpha = .4 + .3 * p; g.drawImage(o.beam, 8, -15.4, 46, 24); } g.restore(); } } };
      train(true); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; g.drawImage(o.struct, 0, 0, w, h);
      // people come to watch and bounce with the song
      const bt = k.beat(t, 156); o.folk.forEach((v, i) => { const a = E((p - v[3] * .75 + .3) / .12); if (a <= 0) return; const s = v[2], up = Math.abs(Math.sin((t * 1.3 + (i % 3) * .08) * 3.1416)) * (.4 + 1.3 * p) * (i % 4 ? 1 : .3), x = v[0], y = DK - .4; g.globalAlpha = a * .45; g.fillStyle = "#1a0c1c"; g.fillRect(x - 2.6, y - .2, 5.6, .9); g.globalAlpha = a; g.fillStyle = v[1][1]; g.fillRect(x - 1.3 * s, y - 4.4 * s - up, 1.1 * s, 4.4 * s); g.fillRect(x + .2 * s, y - 4.4 * s - up, 1.1 * s, 4.4 * s); g.fillStyle = v[1][0]; g.fillRect(x - 1.6 * s, y - 8.4 * s - up, 3.2 * s, 4.4 * s); if (v[4]) { g.strokeStyle = v[1][0]; g.lineWidth = .8; g.beginPath(); g.moveTo(x - 1.4 * s, y - 8 * s - up); g.lineTo(x - 2.8 * s, y - 11.6 * s - up); g.moveTo(x + 1.4 * s, y - 8 * s - up); g.lineTo(x + 2.9 * s, y - 11.4 * s - up); g.stroke(); } g.fillStyle = "#33202e"; g.beginPath(); g.arc(x, y - 10 * s - up, 1.45 * s, 0, 7); g.fill(); g.fillStyle = "#ffcf9a"; g.fillRect(x + 1.2 * s, y - 8.2 * s - up, .4, 3.8 * s); });
      // bulbs: a wave of light runs along the track, more of them as the song goes on
      g.globalCompositeOperation = "lighter"; const run = t * 1.3; o.bulbs.forEach((v) => { const wv = .5 + .5 * Math.cos((v[2] / 9 - run) * 6.2832), have = E((on * 1.25 - ((v[2] * .618) % 1)) / .25); glow(o.bulb, v[0], v[1], 3.6 + 1.6 * wv + fin, (.12 + have * .3 + have * .55 * wv) * warmth + .1 * fin); });
      o.edge.forEach((v) => { const wv = .5 + .5 * Math.cos((v[2] / 6 + run) * 6.2832); glow(o.bulb, v[0], v[1], 5, .5 + .4 * wv); });
      if (o.wheel) { const v = o.wheel, a0 = t * .12 + p * 14; for (let i = 0; i < 24; i++) { const a = a0 + i * .2618; glow(o.bulb, v.x + Math.cos(a) * v.R, v.y + Math.sin(a) * v.R, 4.5, (.35 + .3 * Math.cos((i / 8 - run) * 6.2832)) * (.6 + .4 * on)); } glow(o.bulb, v.x, v.y, 9, .8); }
      train(false);
      // its light slides over the water below
      for (let j = 0; j < o.N; j++) { const T = (((ph + j * o.dur / o.N) % o.dur) + o.dur) % o.dur; if (T >= o.fr.dur) continue; const f = find(o.fr.T, T), i = Math.floor(f), a = o.fr.P[i], c = o.fr.P[Math.min(i + 1, o.fr.P.length - 1)], x = a[0] + (c[0] - a[0]) * (f - i) - 12, y = a[1] + (c[1] - a[1]) * (f - i); if (x < -60 || x > w + 60) continue; g.globalCompositeOperation = "lighter"; g.globalAlpha = .2 + .35 * k.cl((y - 30) / 96, 0, 1); g.drawImage(o.warm, x - 45, SEA - 7, 90, 26); }
      // swell round the piles and a dark near edge
      g.globalCompositeOperation = "source-over"; g.lineWidth = .8; for (let j = 0; j < 3; j++) { const y = 163 + j * 5.5, sp = (j % 2 ? -1 : 1) * (5 + j * 3), L = 34 + j * 13, m = ((t * sp) % L + L) % L; g.strokeStyle = ["#8fdccb", "#ffc890", "#5fb4b4"][j]; g.globalAlpha = .34 + .16 * on; g.beginPath(); for (let x = m - L; x < w + L; x += L) { const yy = y + Math.sin(t * 1.4 + x * .05 + j) * .9; g.moveTo(x, yy); g.quadraticCurveTo(x + L * .22, yy - 2.4, x + L * .5, yy); } g.stroke(); }
      g.globalAlpha = .5; g.fillStyle = "#9fe6d6"; for (let x = (o.cx % 29) - 29; x < w + 29; x += 29) { const d = 2.6 + Math.sin(t * 1.7 + x) * .9; g.fillRect(x - d - 1, 170.5 + Math.sin(t * 1.3 + x * .3) * .7, d * 2 + 2, .7); }
      g.restore(); } };
}
