// Original drawing; no cover art, logos, characters or lyrics.
{
  // lengths in units of u. The street is drawn twice from the same plan: m 0 soot, m 1 paint. move() uncovers the paint copy through splash shapes.
  let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); if (f) f(g); return c; };
  const plan = (W, H, u) => { const w = W / u, h = H / u, gy = h - 47; return { w, h, gy, hy: gy - 26, ax: w > 560 ? w * .33 : w * .37 }; };
  const quad = (g, a) => { g.beginPath(); g.moveTo(a[0], a[1]); for (let i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); };
  const line = (g, a, lw, c) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(a[0], a[1]); for (let i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.stroke(); };
  const lin = (g, x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach((s) => q.addColorStop(s[0], s[1])); return q; };
  const sky = (g, k, P, m) => {
    g.fillStyle = lin(g, 0, 0, 0, P.gy, m ? [[0, "#070b3c"], [.35, "#10249a"], [.7, "#2a63f4"], [1, "#7fd6ff"]] : [[0, "#12141a"], [.35, "#20242d"], [.7, "#434954"], [1, "#7b828c"]]); g.fillRect(0, 0, P.w, P.h);
    const r = k.rng(5); for (let i = 0; i < P.w / 9; i++) { g.save(); g.translate(r() * P.w, 12 + r() * 62); g.scale(3.4, .8); k.glow(g, 0, 0, 7 + r() * 12, m ? (r() < .2 ? "#ff4fae" : "#3f86ff") : (r() < .5 ? "#0f1116" : "#5d646f"), m ? .22 : .3, false); g.restore(); }
    k.glow(g, P.ax + 3, 66, 74, m ? "#8fe4ff" : "#c3cbd4", m ? .55 : .42);
  };
  // tall stacks: x, top y, half width at the top
  const stacks = (P) => { const a = [[P.ax + 5, 45, 2.6], [P.ax + 116, 31, 4]]; for (let x = P.ax + 330; x < P.w; x += 235) a.push([x, 33, 4]); for (let x = P.ax - 172; x > 0; x -= 220) a.push([x, 34, 4]); return a; };
  const lamps = (P) => { const a = [P.ax + 56]; for (let x = P.ax + 206; x < P.w + 20; x += 150) a.push(x); for (let x = P.ax - 124; x > -20; x -= 150) a.push(x); return a; };
  const tubes = (P) => { const a = []; for (let x = P.ax + 120; x < P.w; x += 300) a.push(x); for (let x = P.ax - 193; x > 20; x -= 300) a.push(x); return a; };
  const street = (g, k, P, m) => {
    const { w, h, gy, hy, ax } = P, r = k.rng(77), c = (a, b) => (m ? b : a), wh = m ? "#7fe0ff" : "#aab3bd", ink = m ? "#07135c" : "#0f1116";
    // far roofs in the haze
    g.fillStyle = c("#3a4049", "#1f55dc"); for (let x = -10; x < w; ) { const q = 16 + r() * 26, y = 60 + r() * 20; g.fillRect(x, y, q + 1, gy - y); if (r() < .6) quad(g, [x, y, x + q, y, x + q, y - 7]); x += q; }
    for (const s of stacks(P)) { const far = s[2] < 3; g.fillStyle = lin(g, s[0] - s[2] * 1.5, 0, s[0] + s[2] * 1.5, 0, far ? [[0, c("#5b626c", "#3f86ff")], [1, c("#3a4049", "#1b48cc")]] : [[0, c("#4a4f59", "#3b7cff")], [1, c("#23262d", "#0d2a9c")]]); quad(g, [s[0] - s[2], s[1], s[0] + s[2], s[1], s[0] + s[2] * 1.6, gy, s[0] - s[2] * 1.6, gy]); g.fillStyle = c("#1b1e24", "#0b2288"); g.fillRect(s[0] - s[2] - .8, s[1], s[2] * 2 + 1.6, 1.6); g.fillRect(s[0] - s[2] - .5, s[1] + 5, s[2] * 2 + 1, .9); }
    // floor: wet setts running to one vanishing point
    g.fillStyle = lin(g, 0, hy + 8, 0, h, [[0, c("#6d747e", "#4fb4ff")], [.2, c("#3b4048", "#1f62f0")], [1, c("#17191e", "#0b279c")]]); g.fillRect(0, hy + 6, w, h);
    for (let s = .4; s < 3; s *= 1.085) { const y = hy + 26 * s, dy = 26 * s * .085, st = 7.2 * s, o = (Math.round(Math.log(s) / .0816) & 1) * .5; for (let n = Math.floor(-ax / st) - 1; n < (w - ax) / st + 1; n++) { const x = ax + (n + o) * st, q = r(); if (s < 1 && Math.abs(x - ax) > 46 * s) continue; g.fillStyle = q < .5 ? k.col(ink, .16 + q * .4) : k.col(wh, (q - .5) * (.3 + .3 * Math.max(0, 1 - Math.abs(x - ax) / 130))); g.fillRect(x + .35 * s, y + .2 * s, st - .7 * s, dy - .4 * s); if (q > .7) { g.fillStyle = k.col(wh, .3); g.fillRect(x + st * .2, y + .25 * s, st * .5, .35 * s); } } }
    // alley walls and stair well, X = +-43 at s 1
    const V = (sd, s, Y) => [ax + sd * 43 * s, hy + Y * s], Q = (sd, a, b, y0, y1) => [...V(sd, a, y0), ...V(sd, b, y0), ...V(sd, b, y1), ...V(sd, a, y1)];
    for (const sd of [-1, 1]) {
      const T = sd < 0 ? -74 : -64;
      g.fillStyle = lin(g, ax + sd * 43, 0, ax + sd * 11, 0, [[0, c(sd < 0 ? "#2b2e36" : "#23262d", sd < 0 ? "#1744cc" : "#1136b0")], [1, c(sd < 0 ? "#69707a" : "#4d535d", sd < 0 ? "#46a0ff" : "#2c76fa")]]); quad(g, Q(sd, 1, .27, T, 26));
      for (let Y = T + 3; Y < 26; Y += 3.4) line(g, [...V(sd, 1, Y), ...V(sd, .27, Y)], .35, k.col(ink, .3));
      for (let i = 0; i < 130; i++) { const a = .3 + r() * .68, Y = T + 3 + Math.floor(r() * (22 - T) / 3.4) * 3.4; g.fillStyle = r() < .5 ? k.col(ink, .22) : k.col(wh, .13); quad(g, Q(sd, a, a - .05 * a, Y + .3, Y + 3.1)); }
      for (const [a, b] of [[.9, .75], [.66, .55], [.49, .42]]) for (const y0 of [-54, -20]) { g.fillStyle = c("#5a606a", "#5cb8ff"); quad(g, Q(sd, a + .012, b - .012, y0 - 1.6, y0 + 25)); g.fillStyle = c("#14161b", "#0a1d84"); quad(g, Q(sd, a, b, y0, y0 + 23)); g.fillStyle = k.col(wh, .2); quad(g, Q(sd, a, (a + b) / 2, y0, y0 + 9)); for (const f of [.33, .66]) line(g, [...V(sd, a + (b - a) * f, y0), ...V(sd, a + (b - a) * f, y0 + 23)], .5, c("#4a505a", "#3f8cff")); line(g, [...V(sd, a, y0 + 11), ...V(sd, b, y0 + 11)], .5, c("#4a505a", "#3f8cff")); }
      line(g, [...V(sd, 1, T), ...V(sd, .27, T)], 1.4, c("#7a818b", "#8adcff")); for (const Y of [-26, -23.4]) line(g, [...V(sd, 1, Y), ...V(sd, .3, Y)], Y < -25 ? 1.3 : .7, c("#15171c", "#0a2290"));
    }
    // stairs, wide at the foot
    const by = hy + 11.5; for (let i = 0; i < 9; i++) { const y = by - i * 3, q = 18.6 - i * .75; g.fillStyle = c(k.mix("#30343c", "#59606a", i / 9), k.mix("#1540c8", "#2f86ff", i / 9)); g.fillRect(ax - q, y - 3, q * 2, 3.1); g.fillStyle = c("#a2aab4", "#a4ecff"); g.fillRect(ax - q, y - 3, q * 2, .8); }
    line(g, [ax + 15.8, by - 9, ax + 11, by - 37], .8, ink); for (let i = 0; i < 6; i++) { const f = i / 5; line(g, [ax + 15.8 - 4.8 * f, by - 9 - 28 * f, ax + 15.8 - 4.8 * f, by - 1 - 24 * f], .5, ink); }
    // front houses
    const win = (x, y, a, b) => { g.fillStyle = c("#4b5059", "#3f8cff"); g.fillRect(x - 1.4, y - 1.4, a + 2.8, b + 2.8); g.fillStyle = c("#777e88", "#9be6ff"); g.fillRect(x - 2.4, y + b + 1, a + 4.8, 1.5); g.fillStyle = lin(g, x, y, x + a * .5, y + b, [[0, c("#272b33", "#1c55e2")], [1, c("#101216", "#0a1c7c")]]); g.fillRect(x, y, a, b); g.fillStyle = k.col(wh, .13); quad(g, [x + a * .15, y, x + a * .5, y, x + a * .2, y + b, x - 0, y + b, x, y + b * .5]); const nx = Math.round(a / 5.5), ny = Math.round(b / 6.5); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) if (r() < .16) { const v = r(); g.fillStyle = v < .5 ? (m && v < .24 ? "#ff4fa6" : k.col(wh, .28)) : k.col(ink, .7); g.fillRect(x + i * a / nx, y + j * b / ny, a / nx, b / ny); } g.fillStyle = c("#50565f", "#3a80fa"); for (let i = 1; i < nx; i++) g.fillRect(x + i * a / nx - .3, y, .6, b); for (let j = 1; j < ny; j++) g.fillRect(x, y + j * b / ny - .3, a, .6); g.fillStyle = k.col(ink, .5); g.fillRect(x, y, a, 1.4); };
    const house = (x, q, top, kind) => {
      g.fillStyle = lin(g, 0, top, 0, gy, [[0, c("#40444d", "#2b68f2")], [1, c("#25282f", "#1238ba")]]); g.fillRect(x, top, q, gy - top);
      for (let y = top + 5, j = 0; y < gy - 3; y += 3.2, j++) { g.fillStyle = k.col(ink, .2); g.fillRect(x, y, q, .4); for (let b = x + (j & 1) * 3.2; b < x + q - 6; b += 6.4) { const v = r(); if (v < .34) { g.fillStyle = v < .17 ? k.col(ink, .1 + v) : k.col(wh, (v - .15) * .55); g.fillRect(b, y + .4, 6, 2.8); } } }
      if (kind === 1) for (let i = 0, n = Math.round(q / 30); i < n; i++) { const a = x + i * q / n, b = q / n; g.fillStyle = c("#2a2d35", "#1846d0"); quad(g, [a, top + .5, a + b, top + .5, a + b, top - 14]); g.fillStyle = c("#828a95", "#7fdcff"); quad(g, [a, top, a + b, top - 14, a + b, top - 12.4, a + 2.6, top + .4]); g.fillStyle = c("#14161b", "#0b2084"); quad(g, [a + b * .55, top - 1.5, a + b - 3, top - 1.5, a + b - 3, top - 9.5, a + b * .55, top - 5.2]); }
      g.fillStyle = c("#565c66", "#4fa8ff"); g.fillRect(x - 1, top - 1, q + 2, 3.6); g.fillStyle = c("#8b929c", "#a8ecff"); g.fillRect(x - 1, top - 1.2, q + 2, .8); g.fillStyle = k.col(ink, .45); g.fillRect(x, top + 2.6, q, 1.6);
      g.fillStyle = k.col(ink, .35); g.fillRect(x, gy - 5, q, 5); };
    const shutter = (x, a) => { const y = gy - 41; g.fillStyle = c("#5a606a", "#4b9cff"); g.fillRect(x - 2.4, y - 5, a + 4.8, 46); g.fillStyle = ink; g.fillRect(x, y, a, 41); for (let i = 0; i < 13; i++) { g.fillStyle = lin(g, 0, y + i * 2.7, 0, y + i * 2.7 + 2.7, [[0, c("#555b65", "#3c8aff")], [1, c("#262930", "#1238b8")]]); g.fillRect(x, y + i * 2.7, a, 2.4); } };
    const door = (x) => { g.fillStyle = c("#5a606a", "#4b9cff"); g.fillRect(x - 2, gy - 37, 20, 37); g.fillStyle = c("#1a1c22", "#0c2796"); g.fillRect(x, gy - 35, 16, 35); g.fillStyle = c("#2d3139", "#1b4fd6"); g.fillRect(x + 2, gy - 32, 5, 13); g.fillRect(x + 9, gy - 32, 5, 13); g.fillRect(x + 2, gy - 16, 12, 12); g.fillStyle = wh; g.fillRect(x + 12.6, gy - 18, 1.4, 1.4); g.fillStyle = c("#4b5059", "#3f8cff"); g.fillRect(x - 3, gy - 1.6, 22, 2.8); };
    const pipe = (x, top) => { g.fillStyle = lin(g, x, 0, x + 3.4, 0, [[0, c("#767d87", "#8ae0ff")], [.4, c("#444952", "#2d74f6")], [1, c("#15171c", "#0a2390")]]); g.fillRect(x, top, 3.2, gy - top - 3); g.fillStyle = c("#565c66", "#54aaff"); for (let y = top + 12; y < gy; y += 26) g.fillRect(x - .8, y, 4.8, 1.6); };
    const escape = (x, y, a) => { g.fillStyle = k.col(ink, .3); g.fillRect(x + 2, y + 3, a, 5); const o = c("#0c0e12", "#06125a"); g.fillStyle = o; g.fillRect(x, y, a, 1.8); for (let i = 0; i <= a; i += 3) g.fillRect(x + i, y - 11, .6, 11); g.fillRect(x, y - 11.4, a, 1); line(g, [x + 4, y, x + a - 8, y + 27], 1.1, o); line(g, [x + 9, y, x + a - 3, y + 27], 1.1, o); for (let i = 1; i < 10; i++) { const f = i / 10; line(g, [x + 4 + (a - 12) * f, y + 27 * f, x + 9 + (a - 12) * f, y + 27 * f], .8, o); } };
    // each block has its own width and furniture; the two at the alley are fixed
    const block = (x, v) => { const n = (v % 4 + 4) % 4, q = [118, 126, 104, 132][n], top = [50, 43, 38, 53][n]; return [q, () => {
      house(x, q, top, n === 0 || n === 3 ? 1 : 0); const y2 = top + 11;
      if (n === 0) { win(x + 24, y2, 24, 22); win(x + 56, y2, 24, 22); win(x + 88, y2, 20, 22); door(x + 25); shutter(x + 55, 44); pipe(x + 111, top + 4); }
      if (n === 1) { for (let i = 0; i < 4; i++) win(x + 9 + i * 28, y2, 19, 26); shutter(x + 12, 38); win(x + 62, gy - 34, 22, 18); door(x + 98); escape(x + 60, top + 41, 46); pipe(x + 54, top + 4); }
      if (n === 2) { for (let i = 0; i < 3; i++) win(x + 10 + i * 31, y2 + 1, 22, 28); door(x + 12); win(x + 46, gy - 36, 44, 20); pipe(x + 36, top + 4); }
      if (n === 3) { win(x + 12, y2, 48, 22); win(x + 72, y2, 48, 22); shutter(x + 16, 42); door(x + 74); win(x + 100, gy - 34, 22, 18); pipe(x + 64, top + 4); } }]; };
    let x = ax + 43; for (let v = 0; x < w; v++) { const b = block(x, v); b[1](); x += b[0]; }
    x = ax - 43; for (let v = 5; x > 0; v++) { const b = block(0, v)[0]; block(x - b, v)[1](); x -= b; }
    // stone corners of the alley, a cable with its shade
    for (const sd of [-1, 1]) for (let y = sd < 0 ? 46 : 54, i = 0; y < gy; y += 6, i++) { const q = i & 1 ? 5 : 8; g.fillStyle = c(i & 1 ? "#646b75" : "#727983", i & 1 ? "#4ea6ff" : "#6cc6ff"); g.fillRect(sd < 0 ? ax - 43 - q : ax + 43, y, q, 5.4); }
    // wires over the road
    g.strokeStyle = c("#0d0f13", "#06125a"); g.lineWidth = .7; for (const o of [0, 5]) { g.beginPath(); g.moveTo(ax - 46, 60 + o); g.quadraticCurveTo(ax, 74 + o, ax + 46, 62 + o); g.stroke(); }
    // lamps on brackets
    for (const l of lamps(P)) { const y = gy - 45; line(g, [l - 5, y + 6, l - 5, y - 6, l + 1, y - 9, l + 6, y - 6], 1.3, ink); g.fillStyle = ink; quad(g, [l + 4.6, y - 6.4, l + 7.4, y - 6.4, l + 11, y - 1.5, l + 1, y - 1.5]); }
    // barrels and crates, feet on y
    const barrel = (x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = k.col(ink, .55); g.beginPath(); g.ellipse(4, 0, 10, 2.4, 0, 0, 7); g.fill(); g.fillStyle = lin(g, -6, 0, 6, 0, [[0, c("#2c3038", "#1a4cd6")], [.28, c("#7b828d", "#74d4ff")], [.5, c("#474c56", "#2c72f4")], [1, c("#14161b", "#0a1f88")]]); g.beginPath(); g.moveTo(-6, -16); g.lineTo(6, -16); g.lineTo(6, -1); g.quadraticCurveTo(0, 2, -6, -1); g.fill(); g.fillStyle = c("#22252c", "#0e2ea6"); for (const b of [-11.4, -6]) { g.beginPath(); g.moveTo(-6.4, b); g.quadraticCurveTo(0, b + 2.4, 6.4, b); g.lineTo(6.4, b + 1.1); g.quadraticCurveTo(0, b + 3.5, -6.4, b + 1.1); g.fill(); } g.fillStyle = c("#8a919b", "#9be8ff"); g.beginPath(); g.ellipse(0, -16, 6.2, 1.9, 0, 0, 7); g.fill(); g.fillStyle = c("#2a2e36", "#1b55e2"); g.beginPath(); g.ellipse(0, -15.8, 5.2, 1.4, 0, 0, 7); g.fill(); g.restore(); };
    const crate = (x, y, a) => { g.fillStyle = k.col(ink, .5); g.beginPath(); g.ellipse(x + a / 2 + 3, y, a * .66, 2.4, 0, 0, 7); g.fill(); g.fillStyle = c("#3d424b", "#245fec"); g.fillRect(x, y - a, a, a); g.fillStyle = c("#23262d", "#1036b4"); for (let i = 1; i < 4; i++) g.fillRect(x, y - a + i * a / 4 - .4, a, .8); line(g, [x + 1, y - 1, x + a - 1, y - a + 1], 1.6, c("#565c66", "#4fa6ff")); g.fillStyle = c("#666d77", "#69c4ff"); g.fillRect(x, y - a, a, 1.3); g.fillRect(x, y - a, 1.4, a); g.fillStyle = ink; g.fillRect(x + a - 1, y - a, 1, a); };
    barrel(ax - 58, gy + 5, 1.05); barrel(ax - 73, gy + 6, 1.05); barrel(ax - 65, gy + 12, 1.25);
    crate(ax + 148, gy + 8, 19); crate(ax + 170, gy + 9, 15); crate(ax + 152, gy - 11, 14); barrel(ax + 196, gy + 9, 1.15);
    for (let x = ax + 330, i = 0; x < w; x += 128, i++) if (i & 1) { crate(x, gy + 8, 18); barrel(x + 30, gy + 9, 1.15); } else { barrel(x, gy + 7, 1.1); barrel(x + 15, gy + 9, 1.15); }
    for (let x = ax - 196; x > -10; x -= 130) { barrel(x, gy + 7, 1.1); crate(x + 14, gy + 8, 17); }
    // a gully cover in the road, and dark at both ends
    g.fillStyle = k.col(ink, .8); g.beginPath(); g.ellipse(ax + 82, gy + 22, 12, 3.2, 0, 0, 7); g.fill(); g.fillStyle = c("#4a4f59", "#3b86ff"); for (let i = -3; i < 4; i++) g.fillRect(ax + 81 + i * 3, gy + 20.6, 1.2, 2.8);
  };
  const shade = (g, k, P) => { const { w, h, gy } = P; g.fillStyle = lin(g, 0, 0, w, 0, [[0, "rgba(5,6,12,.62)"], [Math.min(.12, 60 / w), "rgba(5,6,12,0)"], [1 - Math.min(.12, 60 / w), "rgba(5,6,12,0)"], [1, "rgba(5,6,12,.62)"]]); g.fillRect(0, 0, w, h); g.fillStyle = lin(g, 0, gy + 18, 0, h, [[0, "rgba(5,6,12,0)"], [1, "rgba(5,6,12,.5)"]]); g.fillRect(0, gy + 18, w, h); };
  const build = (k, W, H, u, q) => {
    const P = plan(W, H, u), { w, h, gy, hy, ax } = P, r = k.rng(21);
    const paint = make(w, h, q, (g) => { street(g, k, P, 1); g.globalCompositeOperation = "source-atop"; const e = g.createRadialGradient(ax, hy, 0, ax, hy, 120); g.fillStyle = lin(g, 0, 30, 0, gy, [[0, "rgba(3,5,48,.1)"], [.4, "rgba(3,5,48,.5)"], [1, "rgba(3,5,48,.66)"]]); g.fillRect(0, 0, w, gy); g.fillStyle = lin(g, 0, gy, 0, h, [[0, "rgba(3,5,48,.34)"], [1, "rgba(3,5,48,.62)"]]); g.fillRect(0, gy, w, h); for (const l of lamps(P)) { k.glow(g, l + 6, gy - 40, 70, "#48b4ff", .95, false); g.save(); g.translate(l + 6, gy + 12); g.scale(1, .3); k.glow(g, 0, 0, 62, "#49b4ff", .7); g.restore(); } for (const x of tubes(P)) { k.glow(g, x, gy - 46, 46, "#ff3f9e", .85, false); g.save(); g.translate(x, gy + 15); g.scale(1, .36); k.glow(g, 0, 0, 44, "#ff3f9e", .8, false); g.restore(); } g.globalCompositeOperation = "source-atop"; e.addColorStop(0, "rgba(150,235,255,.38)"); e.addColorStop(1, "rgba(150,235,255,0)"); g.fillStyle = e; g.fillRect(0, 0, w, h); shade(g, k, P); });
    // street() leaves the sky open, so its copy cuts the sky
    const heaven = () => make(w, h, Math.min(q, 2), (g) => { sky(g, k, P, 1); g.globalCompositeOperation = "destination-out"; g.drawImage(paint, 0, 0, w, h); });
    // splash shapes, 2 x 2 units wide, centre in the middle
    const shape = [0, 1, 2, 3, 4].map((n) => { const r = k.rng(90 + n), N = 13, a = [], g = new Path2D(); for (let i = 0; i < N; i++) { const l = i & 1 ? .56 + r() * .1 : .74 + r() * .3; a.push([Math.cos(i / N * 6.283 + r() * .2) * l, Math.sin(i / N * 6.283 + r() * .2) * l]); } for (let i = 0; i < N; i++) { const b = a[i], d = a[(i + 1) % N]; if (!i) g.moveTo((a[N - 1][0] + b[0]) / 2, (a[N - 1][1] + b[1]) / 2); g.quadraticCurveTo(b[0] * 1.12, b[1] * 1.12, (b[0] + d[0]) / 2, (b[1] + d[1]) / 2); } g.closePath(); for (let i = 0; i < 11; i++) { const e = r() * 6.283, l = .95 + r() * .42, x = Math.cos(e) * l, y = Math.sin(e) * l, z = .03 + r() * .07; g.moveTo(x + Math.cos(e) * z, y + Math.sin(e) * z); g.ellipse(x, y, z, .025 + r() * .03, e, 0, 6.2832); } return g; });
    const splat = shape.map((f) => make(3, 3, 60, (g) => { g.translate(1.5, 1.5); g.fillStyle = "#fff"; g.fill(f); }));
    const L = [], far = Math.max(ax, w - ax);
    const add = (x, y, R, fl) => { const d = Math.min(1, Math.hypot(x - ax, fl ? 0 : (gy - y) * .7) / far); L.push({ x, y, R, fl, n: Math.floor(r() * 5), a: (r() - .5) * .8, s: Math.min(.82, .012 + .85 * Math.pow(Math.pow(d, .9) * .55 + r() * .45, .95)), d: [r() * 1.1 - .55, r() * .9 - .45, r() * .8 - .4], l: [16 + r() * 34, 8 + r() * 26, 5 + r() * 44] }); };
    for (let x = 4; x < w + 14; x += 25) { for (let y = 40; y < gy + 2; y += 25) add(x + r() * 14 - 7, y + r() * 12 - 6, 23 + r() * 9, 0); for (const y of [gy + 9, gy + 31]) add(x + r() * 14 - 7, y + r() * 6, 30 + r() * 12, 1); }
    L.sort((a, b) => a.s - b.s);
    // pink throws land on the blue in the later half
    const pinks = [], n = Math.max(2, Math.round((w - 100) / 125)), roof = (x) => { let a = x < ax ? ax - 43 : ax + 43; for (let v = x < ax ? 5 : 0; ; v++) { const z = [118, 126, 104, 132][v % 4]; if (x < ax ? x > a - z : x < a + z) return [[50, 43, 38, 53][v % 4], x < ax ? a - z : a, x < ax ? a : a + z]; a += x < ax ? -z : z; } };
    for (let i = 0; i < n; i++) { let x = (i + .3 + r() * .4) * w / n; if (Math.abs(x - ax) < 75) x = ax + (x < ax ? -75 : 90); const f = roof(x), m = 6 + Math.floor(r() * 4), a = []; let X = 0; for (let j = 0; j < m; j++) { const c = .5 + 1.1 * r() * r(); X += c + .6 + 1.7 * r(); a.push([X, c, (3 + 46 * Math.pow(r(), 1.8)) * (j === 0 || j === m - 1 ? .4 : 1), r() * .03]); X += c + .6; }
      x = Math.max(f[1] + 1, Math.min(f[2] - X - 1, x - X / 2)); pinks.push({ x, y: f[0] - 1, X, a, s: .4 + .42 * ((i * .618 + .3) % 1) }); if (i % 2 === 0) pinks.push({ fl: 1, x: x + 20 + r() * 20, y: gy + 13 + r() * 14, R: 11 + r() * 6, n: Math.floor(r() * 5), s: .5 + .36 * ((i * .618 + .6) % 1) }); }
    const pinkS = splat.map((im) => make(3, 3, 60, (g) => { const lay = (dx, dy, st) => { const o = tint(im, "#fff"), c = o.getContext("2d"); c.globalCompositeOperation = "source-in"; c.fillStyle = lin(c, 0, 0, 0, 180, st); c.fillRect(0, 0, 180, 180); g.drawImage(o, dx, dy, 3, 3); }; lay(.07, .09, [[0, "rgba(4,6,60,.7)"], [1, "rgba(4,6,60,.7)"]]); lay(-.03, -.04, [[0, "#ffc4e2"], [.6, "#ff5fb0"], [1, "#d0207f"]]); lay(.03, .04, [[.1, "#ff4fa8"], [.55, "#ea2389"], [1, "#a80f68"]]); }));
    const puff = [["#7d8590"], ["#4fa6ff"], ["#ff5fb4"]].map((c) => make(40, 40, 2, (g) => { const r = k.rng(3); for (let i = 0; i < 9; i++) k.glow(g, 20 + (r() - .5) * 17, 20 + (r() - .5) * 15, 11, c[0], .34, false); }));
    const light = ["#dff4ff", "#7fdcff", "#ff3f9e"].map((c) => make(40, 40, 2, (g) => k.glow(g, 20, 20, 20, c, 1, false)));
    // what lies in the shade of the paint edge
    return { P, q, paint, heaven: null, sky: heaven, calls: 0, shape, splat, L, pinks, pinkP: pinkS, puff, light, base: make(w, h, q), done: 0, mask: make(w, h, q), out: make(w, h, q), small: make(w, h, q / 3), mini: make(w, h, q / 9), key: "", mp: -1 };
  };
  // the stream: foot of the sky gap, down the stairs, through the alley, over the road
  const flow = (P, f) => { const { ax, hy, h } = P, by = hy + 11.5; if (f < .3) { const v = f / .3; return [ax - 1, by - 27 + 27 * v, 2.6 + 3 * v]; } const v = (f - .3) / .7, y = by + (h - by) * v * (.35 + .65 * v), s = (y - hy) / 26; return [ax - 1 + Math.sin(v * 4.4) * 9 * s * v, y, 5.6 + (s - .44) * 9]; };
  // Full grown throws are kept in S.base. Only the places where something still grows are drawn again.
  const G = .13, grow = (k, o, p) => o.R * (1.15 * (1 - Math.pow(1 - Math.min(1, (p - o.s) / .035), 3)) + .8 * k.ease((p - o.s - .02) / (G - .02)));
  const throwOn = (g, S, k, o, p) => { const z = grow(k, o, p), { gy } = S.P; if (z < .5) return; g.save(); g.translate(o.x, o.y); if (o.fl) g.scale(1, .34); else g.rotate(o.a); g.scale(z, z); g.fill(S.shape[o.n]); g.restore();
    if (!o.fl) for (let i = 0; i < 3; i++) { const l = o.l[i] * k.ease((p - o.s - .008) / .09), x = o.x + o.d[i] * z, y1 = Math.min(gy + 1, o.y + z * .5 + l); g.lineWidth = 1.5 + i * .5; g.beginPath(); g.moveTo(x, o.y); g.lineTo(x, y1); g.stroke(); g.beginPath(); g.arc(x, y1, 1.1 + i * .3, 0, 7); g.fill(); } };
  const cover = (S, k, p) => {
    const { P, L, q, pinks } = S, { w, h, gy } = P, from = S.mp, all = from < 0 || p < from || p - from > .02, g = S.mask.getContext("2d"), O = S.out.getContext("2d"), B = S.base.getContext("2d"), n = S.mini.getContext("2d"), sm = S.small.getContext("2d");
    for (const c of [g, B]) { c.fillStyle = c.strokeStyle = "#fff"; c.lineCap = "round"; }
    if (p < from) { B.clearRect(0, 0, w, h); S.done = 0; }
    const box = []; if (!all) { const add = (x0, y0, x1, y1) => box.push([Math.floor(x0 * q) - 3, Math.floor(y0 * q) - 3, Math.ceil(x1 * q) + 3, Math.ceil(y1 * q) + 3]);
      for (const o of L) { if (o.s > p) break; if (o.s + G <= from) continue; const z = grow(k, o, p) * 1.5; if (o.fl) add(o.x - z, o.y - z * .34, o.x + z, o.y + z * .34); else add(o.x - z * 1.2, o.y - z * 1.2, o.x + z * 1.2, Math.max(o.y + z * 1.2, Math.min(gy + 4, o.y + z + o.l[0] + o.l[1] + o.l[2]))); }
      for (const o of pinks) if (o.s <= p && o.s + .18 > from) { if (o.fl) add(o.x - 26, o.y - 9, o.x + 26, o.y + 9); else add(o.x - 3, o.y - 1, o.x + o.X + 3, o.y + 60); } if (from < .43) add(P.ax - 100, P.hy - 18, P.ax + 100, h); }
    const cut = (c, m) => { c.save(); if (all) return; c.setTransform(1, 0, 0, 1, 0, 0); c.beginPath(); for (const b of box) c.rect(Math.floor(b[0] / m), Math.floor(b[1] / m), Math.ceil(b[2] / m) - Math.floor(b[0] / m), Math.ceil(b[3] / m) - Math.floor(b[1] / m)); c.clip(); c.scale(q / m, q / m); };
    while (S.done < L.length && L[S.done].s + G <= p) throwOn(B, S, k, L[S.done++], p);
    cut(g, 1); g.clearRect(0, 0, w, h); g.drawImage(S.base, 0, 0, w, h);
    const e = Math.min(1, .3 + p * 4.2), wd = .45 + 1.3 * k.ease(p * 2.4), A = [], C = []; for (let i = 0; i <= 26; i++) { const f = e * i / 26, a = flow(P, f), v = a[2] * wd * (1 + .16 * Math.sin(i * 1.9)) * (e < 1 && i > 23 ? Math.sqrt((26.4 - i) / 3.4) : 1); A.push(a[0] - v, a[1]); C.unshift(a[0] + v * (1 + .1 * Math.sin(i * 2.7)), a[1]); } quad(g, A.concat(C));
    for (let i = S.done; i < L.length && L[i].s <= p; i++) throwOn(g, S, k, L[i], p);
    // out = bright wet rim, the painted street inside, pink on top
    cut(O, 1); O.clearRect(0, 0, w, h); O.drawImage(S.mask, 0, 0, w, h); O.globalCompositeOperation = "source-in"; O.drawImage(S.paint, 0, 0, w, h); O.globalCompositeOperation = "source-atop"; O.lineCap = "round";
    for (const o of pinks) { if (o.s > p) continue; if (o.fl) { const z = o.R * k.ease((p - o.s) / .08); if (z < .3) continue; O.save(); O.translate(o.x, o.y); O.scale(1, .3); O.drawImage(S.pinkP[o.n], -1.5 * z, -1.5 * z, 3 * z, 3 * z); O.restore(); continue; }
      const v = k.ease((p - o.s) / .03); O.fillStyle = "#c81c7c"; O.beginPath(); O.moveTo(o.x - 2, o.y); O.lineTo(o.x + o.X + 2, o.y); for (let i = 8; i >= 0; i--) O.lineTo(o.x - 2 + (o.X + 4) * i / 8, o.y + v * (i % 8 ? 3 + 1.2 * Math.sin(i * 2.3 + o.x) : .4)); O.fill(); const run = (d, c, lw) => { O.fillStyle = c; for (const [X, a, l, e] of o.a) { const y = 1 + 3 * v + l * k.ease((p - o.s - .01 - e) / .13), z = a * v * lw; O.beginPath(); O.moveTo(o.x + X - (a + 1.5) * v + d, o.y); O.quadraticCurveTo(o.x + X - z + d, o.y + 2.4, o.x + X - z + d, o.y + Math.min(6, y)); O.lineTo(o.x + X - z + d, o.y + y); O.arc(o.x + X + d, o.y + y, z * 1.12, Math.PI, 0, true); O.lineTo(o.x + X + z + d, o.y + Math.min(6, y)); O.quadraticCurveTo(o.x + X + z + d, o.y + 2.4, o.x + X + (a + 1.5) * v + d, o.y); O.fill(); } };
      run(1, "rgba(3,5,48,.45)", 1); run(0, "#c81c7c", 1); run(-.25, "#ff58ac", .42); }
    g.globalCompositeOperation = "destination-in"; g.drawImage(S.paint, 0, 0, w, h);   // no paint in the open sky
    g.globalCompositeOperation = "source-in"; g.fillStyle = "#9cecff"; g.fillRect(0, 0, w, h);
    O.globalCompositeOperation = "destination-over"; O.drawImage(S.mask, -.7, -.7, w, h); O.restore(); g.restore();
    // bloom: the picture times itself, so only the bright parts swell
    cut(sm, 3); sm.clearRect(0, 0, w, h); sm.drawImage(S.out, 0, 0, w, h); sm.restore(); n.clearRect(0, 0, w, h); n.globalCompositeOperation = "source-over"; n.drawImage(S.small, 0, 0, w, h); n.globalCompositeOperation = "multiply"; n.drawImage(S.small, 0, 0, w, h);
  };
  SC["paint-blue"] = { cd: "arcane-league-of-legends-season-2-soundtrack", song: /^paint the town blue/i,
    back(g, W, H, u, k) { const P = plan(W, H, u); g.save(); g.scale(u, u); sky(g, k, P, 0); street(g, k, P, 0); for (const l of lamps(P)) { k.glow(g, l + 6, P.gy - 40, 42, "#c9dcea", .34); g.save(); g.translate(l + 6, P.gy + 10); g.scale(1, .24); k.glow(g, 0, 0, 52, "#c9dcea", .4); g.restore(); } shade(g, k, P); g.restore(); },
    move(g, W, H, u, k, t, p) {
      const T = g.getTransform ? g.getTransform().a : 2, q = Math.max(1, Math.min(2, T || 1)) * u, key = [W, H, u, q].join(); p = k.cl(p || 0, 0, 1);
      if (!S || S.key !== key) { S = build(k, W, H, u, q); S.key = key; }
      const mp = Math.round(p * 1400) / 1400; if (S.mp !== mp) { cover(S, k, mp); S.mp = mp; }
      const { P, L, light, puff } = S, { w, h, gy, hy, ax } = P, b = k.beat(t, 120), hit = b.n % 2 ? b.hit * .6 : b.hit, on = k.ease(p * 1.15), dot = (n, x, y, R, a, sy) => { if (a <= 0) return; g.globalAlpha = Math.min(1, a); const z = sy || 1; g.drawImage(light[n], x - R, y - R * z, 2 * R, 2 * R * z); };
      g.save(); g.scale(u, u);
      const sk = k.ease((p - .22) / .62); if (sk > 0) { g.globalAlpha = sk; g.drawImage(S.heaven || (S.heaven = S.sky()), 0, 0, w, h); } else if (!S.heaven && ++S.calls > 5) S.heaven = S.sky();
      // smoke leaves the stacks grey, later blue with a breath of pink
      stacks(P).forEach((s, j) => { for (let i = 0; i < 7; i++) { const f = ((t * .05 + i / 7 + j * .37) % 1), z = (s[2] < 3 ? 5 : 8) + f * 24, x = s[0] + f * (44 + j % 3 * 8) + Math.sin(f * 7 + j + t * .3) * 2.5, y = s[1] - 1 - z * .25 - 20 * Math.pow(f, .7), a = Math.min(1, f * 9) * (1 - f) * .75, m = k.ease((p - .12 - j % 4 * .06) / .3); if (m < 1) { g.globalAlpha = a * (1 - m); g.drawImage(puff[0], x - z, y - z * .8, z * 2, z * 1.6); } if (m > 0) { g.globalAlpha = a * m; g.drawImage(puff[(i + j) % 7 === 2 ? 2 : 1], x - z, y - z * .8, z * 2, z * 1.6); } } });
      g.globalAlpha = 1; g.drawImage(S.out, 0, 0, w, h);
      g.globalCompositeOperation = "lighter"; g.globalAlpha = .18 + .17 * hit; g.drawImage(S.mini, 0, 0, w, h);
      // lamps with their wet mirror
      for (const l of lamps(P)) { dot(0, l + 6, gy - 46, 9, .95); dot(1, l + 6, gy - 44, 26, .3 + .1 * hit); dot(0, l + 6, gy + 18, 5, .34, 3.2); }
      // pink tubes: a bent line over the doors, dim at first
      const pk = .3 + .5 * on + .2 * hit * on; for (const x of tubes(P)) tube(g, x, gy - 48, pk, dot, gy);
      dot(2, ax, hy - 24, 17, .3 + .4 * on); dot(1, ax, hy - 8, 34, .25 + .3 * on + .15 * hit);
      // light running down the stream
      g.globalAlpha = 1; g.lineCap = "round"; const e = Math.min(1, .3 + p * 4.2);
      for (let i = 0; i < 18; i++) { const f = ((i * .618 + t * .11) % 1), o = f + .025; if (o > e) continue; const a = flow(P, f), c = flow(P, o), sd = ((i * 5 % 18) / 17 - .5) * (.9 + 2.6 * k.ease(p * 2.4)); line(g, [a[0] + sd * a[2], a[1], c[0] + sd * c[2], c[1]], .4 + a[2] * .025, k.col("#d8f8ff", .75 * Math.sin(f * 3.14))); }
      // beads slide down the runs
      let N = 0; while (N < L.length && L[N].s < p) N++; const Nc = N + (N && N < L.length ? k.cl((p - L[N - 1].s) / Math.max(1e-6, L[N].s - L[N - 1].s), 0, 1) - 1 : 0);
      g.fillStyle = "#e2fbff"; for (let i = Math.max(0, N - 46); i < N; i++) { const o = L[i]; if (o.fl) continue; const f = (t * .23 + i * .37) % 1, y0 = o.y + o.R * .4, y1 = Math.min(gy, o.y + o.R * .5 + o.l[2] * k.ease((p - o.s - .008) / .09)); if (y1 <= y0) continue; g.globalAlpha = .7 * Math.sin(f * 3.1415) * k.cl((i - Nc + 46) / 8, 0, 1); g.fillRect(o.x + o.d[2] * o.R - .5, y0 + (y1 - y0) * f * f, 1, 3.4); }
      g.globalCompositeOperation = "source-over";
      // on each beat fresh throws hit the wall near the edge of the paint, drops fly and fall
      const st = p / .04, s0 = Math.floor(st), sf = k.ease((st - s0) * 5); for (let v = 0; v < 2; v++) { const am = v ? 1 - sf : sf; let M = 0; while (M < L.length && L[M].s < (s0 - v) * .04) M++; if (am > 0 && M) for (let j = 0; j < (w > 560 ? 4 : 2); j++) for (let c = 0; c < 2; c++) { const n = b.n - c, r = k.rng(n * 31 + j * 977), age = (b.f + c) / 2, o = L[Math.max(0, M - 1 - Math.floor(r() * Math.min(M, 12 + p * 26)))], pink = r() < .24, x = o.x + r() * 16 - 8, y = Math.max(70, Math.min(o.y, gy + 14)), z = (7 + r() * 6) * (1 - Math.pow(1 - Math.min(1, age * 3), 3));
        g.globalAlpha = Math.pow(1 - age, 1.5) * .85 * am; if (z > .4) { g.save(); g.translate(x, y); if (o.fl) g.scale(1, .36); g.drawImage(S[pink ? "pinkS" : "cyanS"] || (S[pink ? "pinkS" : "cyanS"] = tint(S.splat[1], pink ? "#ff3f9e" : "#8deaff")), -1.5 * z, -1.5 * z, 3 * z, 3 * z); g.restore(); }
        g.fillStyle = pink ? "#ff6db6" : "#a9f0ff"; g.globalAlpha = Math.min(1, (1 - age) * 2.4) * am; for (let i = 0; i < 9; i++) { const a = -2.9 + r() * 2.7, v = 22 + r() * 34, s = .7 + r() * 1.1, dx = x + Math.cos(a) * v * age, dy = y + Math.sin(a) * v * age + 62 * age * age; if (dy > gy + 34) continue; g.beginPath(); g.ellipse(dx, dy, s * .8, s * (1 + age * .7), 0, 0, 7); g.fill(); } } }
      g.restore();
    } };
  const tint = (im, c) => { const o = document.createElement("canvas"); o.width = im.width; o.height = im.height; const g = o.getContext("2d"); g.drawImage(im, 0, 0); g.globalCompositeOperation = "source-in"; g.fillStyle = c; g.fillRect(0, 0, o.width, o.height); return o; };
  const tube = (g, x, y, a, dot, gy) => { dot(2, x, y, 24, a * .6); dot(2, x, gy + 15, 17, a * .45, .8); g.globalAlpha = Math.min(1, a + .15); g.lineCap = "round"; g.lineJoin = "round"; const p = [x - 13, y + 2, x - 7, y - 3, x - 1, y + 2, x + 5, y - 3, x + 13, y - 3]; line(g, p, 1.9, "#ff2f92"); line(g, p, .7, "#ffd3e8"); };
}
