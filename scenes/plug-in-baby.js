// Original drawing; no cover art, logos, characters or lyrics.
{
  // drawn in units of u, in a space 182 high whose floor is fixed to the bottom of the strip
  let S = null;
  const FY = 140, VY = 116, LIME = "#c4ff2e", TAU = 6.2832;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  // smooth line through points, as evenly spaced samples
  const curve = (P) => {
    const raw = [], n = P.length;
    for (let i = 0; i < n - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(n - 1, i + 2)];
      for (let j = 0; j < 14; j++) { const s = j / 14, f = (q) => .5 * (2 * b[q] + (c[q] - a[q]) * s + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * s * s + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * s * s * s); raw.push([f(0), f(1)]); } }
    raw.push(P[n - 1]);
    const L = [0]; for (let i = 1; i < raw.length; i++) L.push(L[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]));
    const len = L[L.length - 1], m = Math.max(4, Math.round(len / 3)), out = []; let j = 0;
    for (let i = 0; i <= m; i++) { const d = len * i / m; while (j < L.length - 2 && L[j + 1] < d) j++; const s = (d - L[j]) / (L[j + 1] - L[j] || 1); out.push([raw[j][0] + (raw[j + 1][0] - raw[j][0]) * s, raw[j][1] + (raw[j + 1][1] - raw[j][1]) * s]); }
    out.len = len; return out; };
  const trace = (g, Q, dx, dy, a, b) => { g.beginPath(); for (let i = a || 0; i <= (b == null ? Q.length - 1 : b); i++) g.lineTo(Q[i][0] + dx, Q[i][1] + dy); };

  // ---- flower heads. Foot at 0,0, growing up. o: 0 bud, 1 full bloom
  const collar = (g, s) => { const q = g.createLinearGradient(-5 * s, 0, 5 * s, 0); q.addColorStop(0, "#3a2a34"); q.addColorStop(.35, "#e0a070"); q.addColorStop(.55, "#a86444"); q.addColorStop(1, "#2a2038"); g.fillStyle = q;
    g.beginPath(); g.moveTo(-3 * s, 1); g.lineTo(-5 * s, -7 * s); g.lineTo(5 * s, -7 * s); g.lineTo(3 * s, 1); g.fill(); g.fillStyle = "rgba(20,14,40,.6)"; for (let i = 1; i < 4; i++) g.fillRect(-4.6 * s, -i * 1.8 * s, 9.2 * s, .6 * s); };
  const petal = (g, k, a, L, w, bend, e, al, back) => {
    g.save(); g.translate(0, -6); g.rotate(a);
    const q = g.createLinearGradient(0, 0, 0, -L); q.addColorStop(0, k.mix("#2c5c50", "#fbffe0", e, al)); q.addColorStop(.3, k.mix("#1f4a50", back ? "#b8f030" : "#dcff62", e, al)); q.addColorStop(.72, k.mix("#17384c", back ? "#5fae2c" : "#a4ea28", e, al)); q.addColorStop(1, k.mix("#2b6a5c", back ? "#2f8450" : "#5cbc3c", e, al));
    g.fillStyle = q; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-w, -L * .3, -w * 1.05, -L * .78, bend, -L); g.bezierCurveTo(w * .95, -L * .8, w, -L * .3, 0, 0); g.fill();
    g.strokeStyle = k.mix("#5c9c84", "#f4ffc0", e, al * .8); g.lineWidth = .55; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-w, -L * .3, -w * 1.05, -L * .78, bend, -L); g.stroke();
    g.lineWidth = .35; g.strokeStyle = k.mix("#3d7c74", "#ffffff", e, al * .45); for (const v of [-.45, 0, .45]) { g.beginPath(); g.moveTo(0, -3); g.quadraticCurveTo(v * w * 1.2, -L * .5, bend * .7 + v * w * .25, -L * .86); g.stroke(); }
    g.restore(); };
  const lily = (g, k, o) => {
    const e = .14 + .86 * k.ease(o * 1.25), sp = .1 + o * 1.3, L = 30 + o * 10;
    for (let i = 0; i < 6; i++) { const v = (i / 5 - .5) * 2; petal(g, k, v * sp, L * (1 - Math.abs(v) * .1), 4.2 + o * 4.4, v * 9 * o, e * .82, .96, true); }
    if (o > .04) { k.glow(g, 0, -17, 10 + o * 18, "#f4ffb0", .75 * e);
      for (let i = -3; i <= 3; i++) { const a = i * .19 * o, l = (26 + (3 - Math.abs(i)) * 3.4) * (.75 + .25 * o), x = Math.sin(a) * l, y = -6 - Math.cos(a) * l; g.strokeStyle = k.col("#ffffff", .85 * e); g.lineWidth = .7; g.beginPath(); g.moveTo(0, -8); g.quadraticCurveTo(x * .25, y * .6, x, y); g.stroke(); g.fillStyle = k.col("#ffffff", e); g.beginPath(); g.ellipse(x, y, 1.5, 2, a, 0, TAU); g.fill(); k.glow(g, x, y, 6, "#ffffff", .7 * e); } }
    for (const v of [-1, 1, -.42, .42]) petal(g, k, v * (sp * .84 + .05), L * (Math.abs(v) < .5 ? .62 : .8), 4.4 + o * 4, v * 8 * o, e, .93);
    collar(g, 1); };
  const puff = (g, k, o) => {   // globe of glass fibres
    const e = .16 + .84 * k.ease(o * 1.2), r = 7 + o * 21, r0 = k.rng(5), cy = -8 - r * .8;
    k.glow(g, 0, cy, r * 1.25, "#7fd0ff", .55 * e);
    for (let i = 0; i < 54; i++) { const a = i * 2.39996, d = Math.sqrt((i + .5) / 54) * r * (.92 + r0() * .1), x = Math.cos(a) * d, y = cy + Math.sin(a) * d * .94; if (y > -7) continue;
      g.strokeStyle = k.mix("#2c5480", "#a8e4ff", e, .34); g.lineWidth = .4; g.beginPath(); g.moveTo(0, -6); g.quadraticCurveTo(x * .3, cy * .8, x, y); g.stroke();
      g.fillStyle = k.mix("#3f78a4", i % 3 ? "#e6f9ff" : "#dcff80", e); g.beginPath(); g.arc(x, y, .75 + o * .75, 0, TAU); g.fill(); }
    k.glow(g, 0, cy, r * .6, "#ffffff", .5 * e); collar(g, .8); };
  const bell = (g, k, o) => {   // glass bell with a filament (hung upside down in the roof)
    const e = .12 + .88 * k.ease(o * 1.2), w = 7 + o * 8, h = 24 + o * 6;
    if (o > .05) k.glow(g, 0, -h * .7, 22, "#e8ff90", .6 * e);
    const q = g.createLinearGradient(0, 0, 0, -h); q.addColorStop(0, k.mix("#1b4258", "#9ce82c", e, .95)); q.addColorStop(.6, k.mix("#17384c", "#d8ff70", e, .8)); q.addColorStop(1, k.mix("#2f6c70", "#fbffe4", e, .9)); g.fillStyle = q;
    g.beginPath(); g.moveTo(-4, -5); g.bezierCurveTo(-8 - o * 2, -10, -6 - o, -h * .7, -w, -h); for (let i = 0; i < 4; i++) { const x = -w + (i + .5) * w / 2; g.quadraticCurveTo(x, -h - 4 - o * 2, x + w / 4, -h); } g.bezierCurveTo(6 + o, -h * .7, 8 + o * 2, -10, 4, -5); g.fill();
    g.strokeStyle = k.mix("#5c9c94", "#ffffff", e, .6); g.lineWidth = .45; for (const v of [-.9, -.3, .3, .9]) { g.beginPath(); g.moveTo(v * 4, -6); g.quadraticCurveTo(v * 7.5, -h * .5, v * w, -h); g.stroke(); }
    g.strokeStyle = k.col("#ffffff", e); g.lineWidth = .8; g.beginPath(); g.moveTo(-1.4, -8); g.lineTo(-2.4, -h - 3); g.moveTo(1.4, -8); g.lineTo(2.4, -h - 3); g.stroke(); g.fillStyle = k.col("#ffffff", e); for (const s of [-1, 1]) { g.beginPath(); g.arc(s * 2.4, -h - 4, 1.5, 0, TAU); g.fill(); }
    collar(g, .85); };

  const dome = (g, x, y) => { g.beginPath(); g.moveTo(x - 19, y - 10); g.lineTo(x - 19, y - 42); g.bezierCurveTo(x - 19, y - 66, x + 19, y - 66, x + 19, y - 42); g.lineTo(x + 19, y - 10); };
  // part of a cable between two places on it that need not be whole samples
  const part = (g, Q, a, b) => { const n = Q.length - 1, at = (v) => { const i = Math.min(n - 1, Math.floor(v)), f = v - i; g.lineTo(Q[i][0] + (Q[i + 1][0] - Q[i][0]) * f, Q[i][1] + (Q[i + 1][1] - Q[i][1]) * f); }; a = Math.max(0, a); g.beginPath(); at(a); for (let i = Math.floor(a) + 1; i < b; i++) g.lineTo(Q[i][0], Q[i][1]); at(b); };

  // ---- the place, painted twice: moonlit (l = 0) and in the light of the flowers (l = 1)
  const place = (g, k, w, D, l) => {
    const c = (a, b, al) => k.mix(a, b, l, al), fx = D.fx, r = k.rng(77), HW = 82, SP = 84, AP = 25;
    const iron = c("#081230", "#0e2238"), rim = c("#4a78bc", "#b9ee46"), dim = c("#1a3160", "#33624e");
    const line = (x1, y1, x2, y2, lw, col) => { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); };
    let q = g.createLinearGradient(0, 0, 0, FY); q.addColorStop(0, c("#050a26", "#081640")); q.addColorStop(.5, c("#0b1d50", "#103066")); q.addColorStop(1, c("#26599a", "#3f8ca0")); g.fillStyle = q; g.fillRect(0, -12, w, 200);
    for (let i = 0; i < w / 3.4; i++) { g.fillStyle = k.col("#dcecff", (.25 + r() * .6) * (1 - l * .45)); const s = r() < .12 ? 1.1 : .6; g.fillRect(r() * w, r() * 96, s, s); }
    // moon and trees behind the glass
    const mx = fx + 141, my = 49; k.glow(g, mx, my, 46, "#9cc8ff", .5 - l * .2); g.fillStyle = "#eaf4ff"; g.beginPath(); g.arc(mx, my, 8.5, 0, TAU); g.fill(); g.fillStyle = "rgba(150,185,225,.5)"; for (const m of [[-3, -2, 2.2], [2.5, 1.5, 1.6], [-.5, 4, 1.3]]) { g.beginPath(); g.arc(mx + m[0], my + m[1], m[2], 0, TAU); g.fill(); }
    [[c("#1d4682", "#2b6a86"), 108, 13], [c("#122c60", "#184866"), 119, 15]].forEach((T) => { g.fillStyle = T[0]; g.fillRect(0, T[1] + 2, w, 30); for (let x = -10; x < w + 10; x += 3 + r() * 5) { const h = T[2] * (.5 + r() * r() * 1.5), y = T[1] + 4 - h, b = h * .3 + 1.5; if (r() < .6) { for (let n = 0; n < 4; n++) { const a = y + n * h * .24; g.beginPath(); g.moveTo(x, a - h * .1); g.lineTo(x + b * (.35 + n * .24), a + h * .34); g.lineTo(x - b * (.35 + n * .24), a + h * .34); g.fill(); } } else { g.beginPath(); g.arc(x, y + h * .75, h * .45, 0, TAU); g.arc(x + h * .35, y + h * .95, h * .4, 0, TAU); g.fill(); } } });
    // panes: a few catch more light
    const out = (x, y) => [fx + (x - fx) * (1 + (74 - y) / 74 * .55), y], bay = 46;
    const bays = []; for (const s of [-1, 1]) for (let i = 0; ; i++) { const x = fx + s * (HW + i * bay); if (x < -60 || x > w + 60) break; bays.push([x, s]); }
    g.save(); g.beginPath(); g.rect(-5, -12, w + 10, 200); g.moveTo(fx + HW, 134); g.lineTo(fx + HW, SP); g.ellipse(fx, SP, HW, SP - AP, 0, 0, Math.PI, true); g.lineTo(fx - HW, 134); g.clip("evenodd");
    for (const b of bays) for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) { const x = b[0] + b[1] * i * bay / 2, x2 = x + b[1] * bay / 2, y = 74 - j * 27, A = out(x, y), B = out(x2, y), C = out(x2, y - 27), E = out(x, y - 27); g.fillStyle = r() < .5 ? c("#6ea4e8", "#a8e860", .03 + r() * .09) : k.col("#02061c", r() * .2); g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); g.lineTo(C[0], C[1]); g.lineTo(E[0], E[1]); g.fill(); }
    // roof of the wings
    for (const b of bays) for (let i = 0; i < 4; i++) { const x = b[0] + b[1] * i * bay / 4, A = out(x, 74), B = out(x, -10); line(A[0], A[1], B[0], B[1], i ? .8 : 3, i ? dim : iron); if (!i) line(A[0] - b[1] * 1.3, A[1], B[0] - b[1] * 1.3, B[1], .6, rim); }
    for (const y of [47, 20]) { line(0, y, w, y, 1.8, iron); line(0, y + .9, w, y + .9, .4, rim); }
    // wing wall: arched windows
    for (const b of bays) { const x = b[1] > 0 ? b[0] : b[0] - bay, m = x + bay / 2;
      g.fillStyle = iron; g.beginPath(); g.rect(x, 74, bay, 62); g.moveTo(x + 3, 134); g.lineTo(x + 3, 98); g.ellipse(m, 98, bay / 2 - 3, 18, 0, Math.PI, 0); g.lineTo(x + bay - 3, 134); g.fill("evenodd");
      g.strokeStyle = rim; g.lineWidth = .5; g.globalAlpha = .75; g.beginPath(); g.moveTo(x + 3, 132); g.lineTo(x + 3, 98); g.ellipse(m, 98, bay / 2 - 3, 18, 0, Math.PI, 0); g.lineTo(x + bay - 3, 132); g.stroke(); g.globalAlpha = 1;
      for (const v of [-10, 0, 10]) line(m + v, 134, m + v, 98, .8, dim); for (const v of [98, 116]) line(x + 3, v, x + bay - 3, v, .8, dim); for (const a of [.8, 1.57, 2.34]) line(m, 98, m + Math.cos(a) * 19, 98 - Math.sin(a) * 17.4, .8, dim);
      g.strokeStyle = dim; g.beginPath(); g.ellipse(m, 98, 9, 8, 0, Math.PI, 0); g.stroke(); }
    g.fillStyle = iron; g.fillRect(0, 71.5, w, 4); g.fillStyle = rim; g.fillRect(0, 75.2, w, .5); for (let x = 3; x < w; x += 5) { g.beginPath(); g.arc(x, 78, 1, 0, TAU); g.fillStyle = dim; g.fill(); }
    g.restore();
    // the nave: arches running away from us towards the moonlit end
    const arch = (s) => { const y = (v) => VY + (v - VY) * s; g.beginPath(); g.moveTo(fx - HW * s, y(FY)); g.lineTo(fx - HW * s, y(SP)); g.ellipse(fx, y(SP), HW * s, (SP - AP) * s, 0, Math.PI, 0); g.lineTo(fx + HW * s, y(FY)); };
    const sc = [.34, .42, .53, .7, 1];
    for (let i = 0; i <= 12; i++) { const a = Math.PI * i / 12, P = (s) => [fx - Math.cos(a) * HW * s, VY + (SP - Math.sin(a) * (SP - AP) - VY) * s], A = P(.34), B = P(1); line(A[0], A[1], B[0], B[1], .7, dim); }
    for (const y of [102, 120]) for (const s of [-1, 1]) line(fx + s * HW * .34, VY + (y - VY) * .34, fx + s * HW, y, .7, dim);
    for (const a of [.4, .8, 1.2, 1.57, 1.94, 2.34, 2.74]) line(fx, VY + (SP - VY) * .34, fx + Math.cos(a) * HW * .34, VY + (SP - VY) * .34 - Math.sin(a) * (SP - AP) * .34, .6, dim);
    for (const v of [-18, -9, 0, 9, 18]) line(fx + v, VY - 11, fx + v, VY + 8, .6, dim);
    sc.forEach((s, i) => { arch(s); g.strokeStyle = i < 4 ? c(["#234680", "#1c3a72", "#142c5c", "#0d1e46"][i], ["#4a8c78", "#3a7468", "#285658", "#18384a"][i]) : iron; g.lineWidth = [1, 1.4, 2, 3, 6][i]; g.stroke(); arch(s * (1 - .012 - i * .006)); g.strokeStyle = rim; g.globalAlpha = .3 + i * .16; g.lineWidth = .35 + i * .12; g.stroke(); g.globalAlpha = 1; });
    // low stone wall and floor
    const wall = (a, b) => { q = g.createLinearGradient(0, 129, 0, FY); q.addColorStop(0, c("#1b2f5c", "#38604e")); q.addColorStop(1, c("#0b1636", "#152c38")); g.fillStyle = q; g.fillRect(a, 129, b - a, FY - 129); g.fillStyle = rim; g.globalAlpha = .7; g.fillRect(a, 128.6, b - a, .7); g.globalAlpha = 1; for (let x = a + 4; x < b; x += 13) line(x, 131, x, FY, .5, c("#081230", "#0f2430")); };
    wall(0, fx - HW + 2); wall(fx + HW - 2, w);
    const fl = (y0) => { q = g.createLinearGradient(0, y0, 0, 182); q.addColorStop(0, c("#1d3c74", "#3c7468")); q.addColorStop(.35, c("#10234e", "#1c4450")); q.addColorStop(1, c("#060c22", "#0a1a2a")); g.fillStyle = q; };
    fl(124); g.beginPath(); g.moveTo(fx - 28, 124); g.lineTo(fx + 28, 124); g.lineTo(fx + HW, FY); g.lineTo(w, FY); g.lineTo(w, 183); g.lineTo(0, 183); g.lineTo(0, FY); g.lineTo(fx - HW, FY); g.fill();
    const ys = [127, 131, 136, 143, 152, 164, 178];
    for (let j = 0; j < 6; j++) for (let i = -40; i < 40; i++) { if (r() < .55) continue; const f = (x, y) => fx + x * 20 * (y - VY) / 24, y1 = ys[j], y2 = ys[j + 1]; if (y1 < FY && Math.abs(i + .5) > 3.4) continue; if (f(i + 1, y2) < -9 || f(i, y2) > w + 9) continue; g.fillStyle = r() < .5 ? c("#5c90d8", "#b4f04c", .03 + r() * .07) : k.col("#02061c", r() * (j > 3 ? .1 : .2)); g.beginPath(); g.moveTo(f(i, y1), y1); g.lineTo(f(i + 1, y1), y1); g.lineTo(f(i + 1, y2), y2); g.lineTo(f(i, y2), y2); g.fill(); }
    g.save(); g.beginPath(); g.rect(0, FY, w, 60); g.clip(); for (let i = -40; i <= 40; i++) line(fx + i * 20 * (124 - VY) / 24, 124, fx + i * 20 * (190 - VY) / 24, 190, .5, c("#081230", "#0f2834", .8)); g.restore();
    for (const y of ys.slice(3)) line(0, y, w, y, .5, c("#081230", "#0f2834", .8));
    // light that lies on things once the flowers burn
    if (l) { k.glow(g, fx, 62, 120, "#9ce03a", .32); g.save(); g.translate(fx, 160); g.scale(1, .16); k.glow(g, 0, 0, 170, "#c8ff50", .5); g.restore(); }
    // benches with instruments
    const shadow = (x, y, a, b, al) => { g.fillStyle = k.col("#01040f", al); g.beginPath(); g.ellipse(x, y, a, b, 0, 0, TAU); g.fill(); };
    const glass = c("#5f9cd8", "#cdf97c", .38), gr = c("#a4d0ff", "#f4ffc8", .85);
    D.benches.forEach((B, n) => { const x = B, y = 139, bw = 40; shadow(x + bw / 2, 152, bw * .58, 2.2, .5); g.fillStyle = c("#091430", "#12283a"); for (const v of [1.5, bw - 3.5]) g.fillRect(x + v, y, 2, 13); g.fillRect(x + 2, y + 8, bw - 4, 1); g.fillStyle = c("#16294f", "#2a4a48"); g.fillRect(x - 1, y - 1, bw + 2, 2.8); g.fillStyle = rim; g.fillRect(x - 1, y - 1.3, bw + 2, .5);
      const put = [(x) => { g.fillStyle = glass; g.beginPath(); g.moveTo(x - 1.4, y - 14); g.lineTo(x - 1.4, y - 9); g.lineTo(x - 5, y - 1.5); g.lineTo(x + 5, y - 1.5); g.lineTo(x + 1.4, y - 9); g.lineTo(x + 1.4, y - 14); g.fill(); g.strokeStyle = gr; g.lineWidth = .5; g.stroke(); g.fillStyle = c("#2f7c8c", "#b4f02c", .8); g.beginPath(); g.moveTo(x - 3.4, y - 5); g.lineTo(x - 5, y - 1.5); g.lineTo(x + 5, y - 1.5); g.lineTo(x + 3.4, y - 5); g.fill(); },
        (x) => { g.fillStyle = "#3a2838"; g.fillRect(x - 5, y - 2.6, 10, 1.6); g.fillStyle = c("#5a3c3c", "#b87848"); g.fillRect(x - 2.4, y - 14, 4.8, 11.4); g.fillStyle = c("#8a6250", "#ffc890"); for (let i = 0; i < 6; i++) g.fillRect(x - 2.4, y - 13.4 + i * 1.9, 4.8, .6); g.fillStyle = c("#4a6ea4", "#dff8b0"); g.beginPath(); g.ellipse(x, y - 15.4, 4.4, 1.9, 0, 0, TAU); g.fill(); },
        (x) => { g.fillStyle = c("#1c325c", "#34564e"); g.fillRect(x - 6, y - 11, 12, 10); g.fillStyle = c("#7c9cc4", "#f0ffd0"); g.beginPath(); g.arc(x, y - 5, 4, Math.PI, 0); g.fill(); line(x, y - 5, x + 2, y - 8, .5, "#1a1a2c"); g.fillStyle = "#e09868"; g.fillRect(x - 4, y - 3.4, 1.4, 1.4); g.fillRect(x + 2.6, y - 3.4, 1.4, 1.4); },
        (x) => { g.strokeStyle = c("#1f5c58", "#74c038"); g.lineWidth = .9; g.beginPath(); g.moveTo(x, y - 2); g.quadraticCurveTo(x - 1.5, y - 6, x + .6, y - 10); g.stroke(); g.fillStyle = c("#2c7468", "#d4ff50"); g.beginPath(); g.ellipse(x + .6, y - 11, 1.5, 2.4, .1, 0, TAU); g.fill(); g.fillStyle = glass; g.beginPath(); g.moveTo(x - 5, y - 1.5); g.lineTo(x - 5, y - 11); g.arc(x, y - 11, 5, Math.PI, 0); g.lineTo(x + 5, y - 1.5); g.fill(); g.strokeStyle = gr; g.lineWidth = .45; g.stroke(); g.fillStyle = c("#5a3c3c", "#b87848"); g.fillRect(x - 6, y - 2.2, 12, 1.2); }];
      for (let i = 0; i < 3; i++) put[(n * 3 + i + (n >> 1)) % 4](x + 7 + i * 13); });
    // generator cabinets
    D.gens.forEach((x) => { const y = 157; shadow(x, y, 21, 2.8, .6); q = g.createLinearGradient(x - 16, 0, x + 16, 0); const near = x > fx; q.addColorStop(near ? 0 : 1, c("#28467c", "#5c8856")); q.addColorStop(near ? 1 : 0, c("#0c1836", "#142c38")); g.fillStyle = q; g.beginPath(); g.moveTo(x - 16, y); g.lineTo(x - 16, y - 34); g.quadraticCurveTo(x, y - 43, x + 16, y - 34); g.lineTo(x + 16, y); g.fill(); g.strokeStyle = rim; g.lineWidth = .6; g.beginPath(); g.moveTo(x - 16, y - 34); g.quadraticCurveTo(x, y - 43, x + 16, y - 34); g.stroke();
      g.fillStyle = "#0a142c"; g.fillRect(x - 12, y - 14, 24, 11); for (let i = 0; i < 6; i++) { g.fillStyle = c("#1e365e", "#46705a"); g.fillRect(x - 11, y - 13 + i * 1.8, 22, .6); }
      g.fillStyle = "#1a1428"; g.beginPath(); g.arc(x, y - 26, 8.4, 0, TAU); g.fill(); g.fillStyle = c("#7a5648", "#e8a870"); g.beginPath(); g.arc(x, y - 26, 7.6, 0, TAU); g.fill(); g.fillStyle = c("#a8c4e8", "#f6ffdc"); g.beginPath(); g.arc(x, y - 26, 6.4, 0, TAU); g.fill(); for (let i = 0; i < 9; i++) { const a = Math.PI * (.85 + i * 1.3 / 8); line(x + Math.cos(a) * 4.8, y - 26 + Math.sin(a) * 4.8, x + Math.cos(a) * 6, y - 26 + Math.sin(a) * 6, .5, "#1a2038"); }
      for (const v of [-1, 1]) { g.fillStyle = c("#6e90b8", "#eaf8d0"); g.fillRect(x + v * 9 - 1.6, y - 45, 3.2, 8); g.fillStyle = c("#46648c", "#a4c490"); for (let i = 0; i < 3; i++) g.fillRect(x + v * 9 - 2.6, y - 44 + i * 2.4, 5.2, 1); } });
    // cables: soft shadow, sheath, light along the upper edge
    D.cab.forEach((C) => { g.lineCap = "round"; g.lineJoin = "round"; if (C.floor) { trace(g, C.q, .5, 1.6); g.strokeStyle = k.col("#01040f", .5); g.lineWidth = C.w * 1.3; g.stroke(); }
      trace(g, C.q, 0, 0); g.strokeStyle = c("#040a1e", "#07141f"); g.lineWidth = C.w + 1; g.stroke(); g.strokeStyle = c("#1c3a6c", "#2c5a48"); g.lineWidth = C.w; g.stroke(); g.strokeStyle = c("#0f2348", "#17382f"); g.lineWidth = C.w * .9; g.setLineDash([.7, 2.6]); g.lineCap = "butt"; g.stroke(); g.setLineDash([]);
      trace(g, C.q, -C.w * .22, -C.w * .22); g.strokeStyle = c("#6c9cdc", "#d0ff66", .85); g.lineWidth = Math.max(.4, C.w * .2); g.stroke(); });
    // little copper leaves on the climbing cables
    D.leaves.forEach((L) => { g.save(); g.translate(L[0], L[1]); g.rotate(L[2]); g.fillStyle = c("#1a4a54", "#4c9c3c"); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L[3] * .5, -L[3] * .42, L[3], 0); g.quadraticCurveTo(L[3] * .5, L[3] * .3, 0, 0); g.fill(); g.strokeStyle = c("#4c9090", "#d4ff74", .8); g.lineWidth = .45; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L[3] * .5, -L[3] * .42, L[3], 0); g.stroke(); g.restore(); });
    // pots with copper windings
    D.pots.forEach((P) => { const x = P[0], y = P[1], s = P[2]; shadow(x, y, 13 * s, 2.6 * s, .65); q = g.createLinearGradient(x - 10 * s, 0, x + 10 * s, 0); const side = Math.abs(x - fx) < 9 ? .45 : x > fx ? .12 : .88; q.addColorStop(0, c("#12204a", "#1c3a44")); q.addColorStop(side, c("#3a5c98", "#82b060")); q.addColorStop(1, c("#0a1430", "#10262f")); g.fillStyle = q; g.beginPath(); g.moveTo(x - 10 * s, y - 16 * s); g.lineTo(x + 10 * s, y - 16 * s); g.lineTo(x + 7.6 * s, y); g.quadraticCurveTo(x, y + 2 * s, x - 7.6 * s, y); g.fill();
      for (let i = 0; i < 5; i++) { const v = 9.2 - i * .36; q = g.createLinearGradient(x - v * s, 0, x + v * s, 0); q.addColorStop(0, c("#3c2834", "#64403a")); q.addColorStop(side, c("#a87058", "#ffc88c")); q.addColorStop(1, c("#2a1c30", "#4a3038")); g.fillStyle = q; g.fillRect(x - v * s, y - (12.6 - i * 2) * s, v * 2 * s, 1.3 * s); }
      g.fillStyle = c("#22407a", "#5c8c50"); g.fillRect(x - 11.4 * s, y - 18 * s, 22.8 * s, 3 * s); g.fillStyle = rim; g.fillRect(x - 11.4 * s, y - 18.2 * s, 22.8 * s, .6); });
    // low tanks, and the foot of the glass jars
    const block = (x, y, a, b, h) => { q = g.createLinearGradient(x - a, 0, x + a, 0); const lt = x > fx; q.addColorStop(lt ? 0 : 1, c("#335590", "#76a45c")); q.addColorStop(lt ? 1 : 0, c("#0b1634", "#122a34")); g.fillStyle = q; g.beginPath(); g.moveTo(x - a, y - h); g.lineTo(x + a, y - h); g.lineTo(x + b, y); g.lineTo(x - b, y); g.fill(); };
    const copper = (x, y, a, h) => { const lt = x > fx; q = g.createLinearGradient(x - a, 0, x + a, 0); q.addColorStop(lt ? 0 : 1, c("#a87058", "#ffc88c")); q.addColorStop(lt ? 1 : 0, c("#2a1c30", "#4a3038")); g.fillStyle = q; g.fillRect(x - a, y, a * 2, h); };
    D.tubs.forEach(([x, y]) => { shadow(x, y, 25, 2.8, .65); block(x, y, 21, 19.5, 13); copper(x, y - 9.6, 20.6, 1.2); copper(x, y - 4.4, 20, 1.2); g.fillStyle = c("#22407a", "#5c8c50"); g.fillRect(x - 22, y - 14.6, 44, 2.4); g.fillStyle = rim; g.fillRect(x - 22, y - 14.8, 44, .6); });
    D.jars.forEach(([x, y]) => { shadow(x, y, 25, 2.8, .65); block(x, y, 19, 21, 8); copper(x, y - 10, 21, 2.4); q = g.createLinearGradient(x - 20, 0, x + 20, 0); q.addColorStop(0, c("#8cc0f4", "#d8ff90", .26)); q.addColorStop(.3, c("#8cc0f4", "#d8ff90", .05)); q.addColorStop(.75, c("#8cc0f4", "#d8ff90", .04)); q.addColorStop(1, c("#8cc0f4", "#d8ff90", .2)); g.fillStyle = q; dome(g, x, y); g.fill(); });
    // a step ladder for the roof lamps
    D.ladders.forEach((x) => { const y = 154; shadow(x, y, 13, 1.8, .5); const wood = c("#2c4470", "#6c7c50"), dk = c("#142550", "#2c4a40"); line(x + 2, y - 38, x + 11, y - 2, 1.5, dk); line(x - 2, y - 38, x + 5, y - 2, 1.5, dk); for (let i = 1; i < 6; i++) line(x - 3.6 - i * 1.3, y - 38 + i * 6.2, x + 2.6 - i * .5, y - 38 + i * 6.2, 1.5, wood); line(x - 3, y - 38, x - 11, y, 1.7, wood); line(x + 3, y - 38, x, y, 1.7, wood); g.fillStyle = wood; g.fillRect(x - 5, y - 39.5, 10, 2); g.fillStyle = rim; g.fillRect(x - 5, y - 39.8, 10, .5); });
    // somebody small, looking up
    { const x = D.man, y = 164; g.save(); g.translate(x, y); shadow(2, 0, 7, 1.5, .6); if (l) { g.fillStyle = "rgba(2,8,20,.35)"; g.beginPath(); g.moveTo(-3, 0); g.lineTo(3, 0); g.lineTo(26, 7); g.lineTo(16, 8); g.fill(); }
      g.fillStyle = "#0a1026"; g.fillRect(-2.6, -9, 2.1, 9); g.fillRect(.7, -9, 2.1, 9); g.fillRect(-3.6, -1, 3.2, 1.2); g.fillRect(-.2, -1, 3.2, 1.2); g.fillStyle = c("#5a78a8", "#8ca888"); g.beginPath(); g.moveTo(-3, -23); g.quadraticCurveTo(0, -25, 3, -23); g.lineTo(4.4, -6.5); g.lineTo(-4.2, -6.5); g.fill(); g.fillStyle = c("#35507e", "#4a6a68"); g.beginPath(); g.moveTo(1, -24); g.lineTo(3, -23); g.lineTo(4.4, -6.5); g.lineTo(1.4, -6.5); g.fill(); g.strokeStyle = c("#46628f", "#64847a"); g.lineWidth = 1.7; g.beginPath(); g.moveTo(2, -21.5); g.lineTo(3.6, -16); g.lineTo(1.4, -12.6); g.stroke();
      g.fillStyle = "#0c1228"; g.beginPath(); g.ellipse(-.5, -27.4, 2.5, 3, -.25, 0, TAU); g.fill(); g.fillRect(-.9, -25.4, 1.9, 2.4); g.strokeStyle = c("#8cb4ec", "#e8ffa0"); g.lineWidth = .7; g.beginPath(); g.moveTo(-3, -28); g.quadraticCurveTo(-3.2, -26, -1.6, -24.8); g.moveTo(-3.2, -22.6); g.lineTo(-4.3, -7); g.stroke(); g.restore(); } };

  const near = (g, k, w, l) => {   // dark leaves and a cable loop close to us
    const r = k.rng(12), ed = k.mix("#2c5288", "#96cc40", l, .75);
    const fan = (x, y, d, n, s) => { for (let i = 0; i < n; i++) { const a = -1.5 + d * (i / (n - 1) * 1.25 - .1), L = s * (.75 + r() * .4), X = x + Math.cos(a) * L, Y = y + Math.sin(a) * L, nx = -Math.sin(a) * L * .13, ny = Math.cos(a) * L * .13; g.fillStyle = k.mix("#040920", "#050f1c", l); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + X) / 2 + nx, (y + Y) / 2 + ny - 5, X, Y); g.quadraticCurveTo((x + X) / 2 - nx, (y + Y) / 2 - ny - 1, x, y); g.fill(); g.strokeStyle = ed; g.lineWidth = .5; g.beginPath(); g.moveTo((x + X) / 2 + nx * .5, (y + Y) / 2 + ny * .5 - 2.6); g.quadraticCurveTo((x + X * 3) / 4 + nx * .6, (y + Y * 3) / 4 + ny * .6 - 1.6, X, Y); g.stroke(); } };
    fan(-6, 186, 1, 7, 44); fan(w + 6, 186, -1, 7, 50); };

  const setup = (W, H, u, k, g) => {
    const px = Math.min(3, Math.max(1, Math.ceil(g.getTransform().a * 4 - .01) / 4 || 1)), key = W + "/" + H + "/" + u, same = S && S.key === key;
    if (same && S.px >= px) return S;
    const w = W / u, dy = H / u - 182, fx = Math.round(w * .36), r = k.rng(4), D = { fx, cab: [], pots: [], leaves: [], gens: [], benches: [], tubs: [], jars: [], ladders: [], man: fx + 57 }, F = [], q = px * u;
    const cable = (P, wd, st, floor) => { const C = { q: curve(P), w: wd, st, floor, ph: r() }; D.cab.push(C); return C; };
    const head = (x, y, a, s, ty, st, fl) => F.push({ x, y, a, s, ty, st, fl: fl || 0, ph: r() * 6 });
    const leaf = (C, from, to, n, s) => { for (let i = 0; i < n; i++) { const j = Math.floor((from + (to - from) * (i + .5) / n) * (C.q.length - 1)), P = C.q[j], N = C.q[Math.min(C.q.length - 1, j + 1)], a = Math.atan2(N[1] - P[1], N[0] - P[0]) + (i % 2 ? .95 : -.95); D.leaves.push([P[0], P[1], a, s * (.8 + r() * .5)]); } };
    const far = Math.max(fx, w - fx), when = (x) => .02 + Math.abs(x - fx) / far * .5;
    // wings: every stretch has its own mix of plants, tubs, jars and machines (distances from the great plant)
    const G = [[128, 384, 700], [254, 560]], TALL = [], PL = [[[163, "lily"], [225, "puff"], [286, "arch"], [337, "tub"], [430, "jar"], [488, "crown"], [541, "puff"], [606, "tub"], [650, "puff"]], [[104, "puff"], [166, "lily"], [212, "tub"], [299, "arch"], [360, "crown"], [420, "puff"], [480, "jar"]]];
    [1, -1].forEach((s, e) => {
      const ok = (d, m) => { const x = fx + s * d; return x > -m && x < w + m; };
      for (const d of G[e]) if (ok(d, 30)) D.gens.push(fx + s * d);
      for (let i = 0; i < 12; i++) { const d = 128 + i * 62; if (ok(d, 30) && !G[e].some((v) => Math.abs(v - d) < 34)) D.benches.push(fx + s * d - 20); }
      if (ok(465, 0)) D.ladders.push(fx + s * 465);
      PL[e].forEach(([d, ty], i) => { const x = fx + s * d; if (x < 8 || x > w - 6) return;
        const y = 161 + (i % 3) * 2, t0 = when(x), tall = ty === "lily";
        cable([[fx + s * 12, 160], [fx + s * d * .5, 173 + (i % 3)], [x - s * 14, y + 5], [x - s * 5, y - 1]], 2, t0 - .06, 1);
        if (tall || ty === "puff") { const top = tall ? 92 : 116, l = s * (tall ? 5 : -4), h = y - 16 - top;
          const C = cable([[x, y - 16], [x + l, y - 16 - h * .35], [x - l * .6, y - 16 - h * .72], [x + l * .3, top]], 2.6, t0); leaf(C, .1, .85, tall ? 5 : 3, 9); D.pots.push([x, y, .82]); head(x + l * .3, top, l * .02, tall ? .66 : .56, tall ? 0 : 1, t0, y);
          if (tall) { TALL.push(s * d); const b = C.q[Math.floor(C.q.length * .42)]; cable([b, [b[0] - s * 9, b[1] - 6], [b[0] - s * 17, b[1] - 12]], 1.6, t0 + .1); head(b[0] - s * 17, b[1] - 12, -s * .35, .36, 1, t0 + .1); } }
        else if (ty === "arch") { const v = e ? 1 : s; TALL.push(s * d, s * d + v * 30); D.pots.push([x, y, .92]);   // bows over like a street lamp, three bells hang from it
          const C = cable([[x, y - 16], [x - v * 5, 122], [x + v * 1, 98], [x + v * 9, 81], [x + v * 25, 73], [x + v * 42, 79], [x + v * 46, 89]], 2.8, t0); leaf(C, .08, .62, 7, 9); head(x + v * 46, 88, Math.PI - v * .08, .44, 2, t0 + .02, 0);
          [[.56, 9, .4], [.75, 13, .52]].forEach((b, n) => { const P = C.q[Math.floor(C.q.length * b[0])]; cable([P, [P[0] + v, P[1] + b[1] * .5], [P[0], P[1] + b[1]]], 1.4, t0 + .06 + n * .05); head(P[0], P[1] + b[1], Math.PI + v * .05, b[2], 2, t0 + .06 + n * .05); }); }
        else if (ty === "tub") { D.tubs.push([x, y]);   // a low tank with a small bed of flowers
          [[-15, 131, 1, .32], [-6, 121, 0, .36], [5, 130, 0, .27], [14, 119, 1, .38]].forEach((b, n) => { const X = x + s * b[0]; const C = cable([[X * .7 + x * .3, y - 15], [X - 2.5, (y - 15 + b[1]) / 2 + 2], [X + s * b[0] * .12, b[1]]], 1.5, t0 + n * .04); leaf(C, .15, .7, 2, 6.5); head(X + s * b[0] * .12, b[1], s * b[0] * .018, b[3], b[2], t0 + n * .04, n === 1 ? y : 0); }); }
        else if (ty === "jar") { D.jars.push([x, y]); const C = cable([[x, y - 13], [x - 3, y - 21], [x + 2.5, y - 28], [x, y - 35]], 1.8, t0); leaf(C, .1, .8, 4, 7); head(x, y - 35, 0, .37, 0, t0, y); }
        else { TALL.push(s * d); D.pots.push([x, y, 1]);   // a small tree of light with three crowns
          const C = cable([[x, y - 17], [x + 4, 128], [x - 3, 108], [x + 1, 90]], 3.2, t0); leaf(C, .08, .5, 4, 9); head(x + 1, 90, 0, .64, 1, t0, y);
          [[-1, .42, 22, 107, .4], [1, .56, 23, 100, .46]].forEach((b, n) => { const P = C.q[Math.floor(C.q.length * b[1])], X = x + b[0] * b[2]; leaf(cable([P, [P[0] + b[0] * 10, P[1] - 2], [X - b[0] * 3, b[3] + 7], [X, b[3]]], 1.9, t0 + .05 + n * .05), .3, .7, 2, 7); head(X, b[3], b[0] * .3, b[4], 1, t0 + .05 + n * .05); }); } }); });
    // climbers on the two great pillars, bending into the nave
    for (const s of [-1, 1]) { const x = fx + s * 83; const C = cable([[fx + s * 13, 160], [fx + s * 34, 167], [fx + s * 66, 168], [x - s * 3, 157], [x, 142], [x + s * 3, 124], [x - s * 3, 104], [x + s * 2, 82], [x - s * 6, 60], [x - s * 20, 45], [x - s * 31, 50]], 2.4, .2 + (s > 0 ? .06 : 0)); leaf(C, .42, .86, 8, 9); head(x - s * 31, 50, Math.PI + s * .25, .5, 2, .22 + (s > 0 ? .08 : 0));
      const b = C.q[Math.floor(C.q.length * (s > 0 ? .54 : .6))]; cable([b, [b[0] - s * 9, b[1] - 7], [b[0] - s * 15, b[1] - 5]], 1.5, .4); head(b[0] - s * 15, b[1] - 5, -s * .7, .3, 1, .4); }
    // bells hanging from the roof of the wings
    for (const s of [-1, 1]) for (let i = 0; ; i++) { const x = fx + s * (118 + i * 44); if (x < 4 || x > w - 4) break; if (TALL.some((d) => Math.abs(x - fx - d) < 28)) continue; const y = 34 + [6, 20, 0, 13][i % 4], x2 = x + s * 7; cable([[x2 + s * 8, -12], [x2 + s * 4, 8], [x - s * 2, y - 12], [x, y]], 1.7, .4 + r() * .3); head(x, y, Math.PI + s * .06, .52, 2, .42 + ((i * 5 + (s > 0 ? 2 : 0)) % 7) * .06); }
    // the great plant
    const by = 163; cable([[fx + 4, by - 20], [fx + 10, 128], [fx - 7, 112], [fx + 5, 97], [fx + 1, 84]], 3.4, -1); const T = cable([[fx - 4, by - 20], [fx - 10, 130], [fx + 7, 112], [fx - 5, 98], [fx - 1, 84]], 3.4, -1); const T3 = cable([[fx, by - 20], [fx + 1, 130], [fx + 1, 110], [fx, 84]], 3, -1);
    leaf(T, .12, .8, 5, 12); D.pots.push([fx, by, 1.35]);
    const B = (P, a, s, ty, st) => { const C = cable(P, 2.1, st); leaf(C, .25, .8, 3, 8); const e = P[P.length - 1]; head(e[0], e[1], a, s, ty, st); };
    B([[fx - 3, 126], [fx - 20, 119], [fx - 36, 106], [fx - 42, 95]], -.32, .56, 0, .05); B([[fx + 3, 122], [fx + 20, 117], [fx + 40, 108], [fx + 47, 97]], .28, .6, 1, -.04); B([[fx - 2, 136], [fx - 16, 134], [fx - 28, 127]], -.8, .38, 1, .2); B([[fx + 2, 136], [fx + 15, 132], [fx + 25, 124]], .75, .4, 0, .3);
    head(fx, 85, 0, 1.18, 0, -1, by);
    // sprites
    const N = [12, 8, 8], SP = [lily, puff, bell].map((f, ty) => Array.from({ length: N[ty] }, (_, i) => make(110, 76, ty ? q * .72 : q * 1.2, (g) => { g.translate(55, 66); f(g, k, i / (N[ty] - 1)); })));
    const spot = (hex) => make(64, 64, 1, (g) => { const a = g.createRadialGradient(32, 32, 0, 32, 32, 32); a.addColorStop(0, k.col(hex, .9)); a.addColorStop(.25, k.col(hex, .4)); a.addColorStop(.6, k.col(hex, .1)); a.addColorStop(1, k.col(hex, 0)); g.fillStyle = a; g.fillRect(0, 0, 64, 64); });
    const full = (l) => make(w, H / u, W > 700 ? u * Math.min(px, l ? 1.5 : 2) : q, (g) => { g.translate(0, dy); place(g, k, w, D, l); });
    const R = k.rng(9), dust = Array.from({ length: Math.round(w / 9) }, () => [R() * w, R(), 5 + R() * 9, R() * 6, .4 + R() * .7]);
    S = { key, px, w, dy, D, F, N, SP, lime: spot("#b8ff3c"), ice: spot("#8cd4ff"), white: spot("#ffffff"), full, lit: full(1), dust, near: [0, 1].map((l) => [0, w - 72].map((x) => make(72, 74, q, (g) => { g.translate(-x, -108); near(g, k, w, l); }))) };
    return S; };

  SC["plug-in-baby"] = {
    cd: "muse-origin-of-symmetry", song: /^plug in baby/i,
    back(g, W, H, u, k) { const s = setup(W, H, u, k, g); g.drawImage(s.full(0), 0, 0, W, H); },
    move(g, W, H, u, k, t, p) {
      const s = setup(W, H, u, k, g), D = s.D, fx = D.fx, b = k.beat(t, 68), up = k.ease(b.f / .12), hit = up * Math.pow(1 - b.f, 2), all = k.ease((p - .55) / .4);
      const L = k.cl(.05 + .87 * k.ease((p - .02) / .93) * (.8 + .2 * all) + .05 * hit, 0, 1);
      g.globalAlpha = L; g.drawImage(s.lit, 0, 0, W, H); g.globalAlpha = 1;
      g.save(); g.scale(u, u); g.translate(0, s.dy);
      // needles of the generators
      g.strokeStyle = "#b4242c"; g.lineWidth = .9; g.beginPath(); for (const x of D.gens) { const a = Math.PI * (.95 + p * .9 + .12 * hit + .015 * Math.sin(t * 9 + x)); g.moveTo(x, 131); g.lineTo(x + Math.cos(a) * 5.4, 131 + Math.sin(a) * 5.4); } g.stroke();
      // current in the cables: each beat pushes the pulses one step on
      g.lineCap = "round"; g.lineJoin = "round"; const step = b.n + k.ease(b.f * 1.15);
      for (const C of D.cab) { const on = k.ease((p - C.st + .05) / .08); if (on <= 0) continue; const n = C.q.length - 1, gap = Math.max(46, C.q.len), m = Math.max(1, Math.round(C.q.len / 60)), z = Math.max(2, Math.round(9 / (C.q.len / n)));
        for (let j = 0; j < m; j++) { const v = (((step * 34 / gap + C.ph + j / m) % 1) + 1) % 1, i = Math.floor(v * n), al = on * Math.min(1, v * 9, (1 - v) * 9), P = C.q[i], X = C.q[Math.min(n, i + 1)], f = v * n - i, x = P[0] + (X[0] - P[0]) * f, y = P[1] + (X[1] - P[1]) * f;
          g.globalAlpha = al * .55; g.strokeStyle = LIME; g.lineWidth = C.w * .8; part(g, C.q, v * n - z, v * n); g.stroke(); g.globalAlpha = al; g.strokeStyle = "#fbffe0"; g.lineWidth = C.w * .4; part(g, C.q, v * n - z / 2, v * n); g.stroke(); g.globalCompositeOperation = "lighter"; g.globalAlpha = al * .7; g.drawImage(s.lime, x - 8, y - 8, 16, 16); g.globalCompositeOperation = "source-over"; } }
      // flowers, glow first
      const big = .46 + .54 * k.ease(p / .62);
      for (const f of s.F) f.o = f.st < -.5 ? big : k.ease((p - f.st) / .2);
      g.globalCompositeOperation = "lighter";
      for (const f of s.F) { if (f.o < .02) continue; const c = 24 * f.s, x = f.x + Math.sin(f.a) * c, y = f.y - Math.cos(f.a) * c, R = (52 + 14 * f.o) * f.s * (1 + .07 * hit); g.globalAlpha = f.o * (.4 + .2 * hit); g.drawImage(f.ty === 1 ? s.ice : s.lime, x - R, y - R, R * 2, R * 2); if (f.fl) { g.globalAlpha = f.o * (.26 + .12 * hit); g.drawImage(s.lime, f.x - R * 1.1, f.fl - 5, R * 2.2, 17); } }
      g.globalCompositeOperation = "source-over";
      for (const f of s.F) { const N = s.N[f.ty] - 1, i = Math.min(N - 1, Math.floor(f.o * N)), m = f.o * N - i, z = f.s * (1 + .025 * hit * f.o); g.save(); g.translate(f.x, f.y); g.rotate(f.a + Math.sin(t * .8 + f.ph) * .045); g.scale(z, z); g.globalAlpha = Math.min(1, 2 - m * 2); if (m < .995) g.drawImage(s.SP[f.ty][i], -55, -66, 110, 76); if (m > .005) { g.globalAlpha = Math.min(1, m * 2); g.drawImage(s.SP[f.ty][i + 1], -55, -66, 110, 76); } g.restore(); }
      g.globalCompositeOperation = "lighter"; g.globalAlpha = k.cl(big * (.3 + .3 * hit), 0, 1); g.drawImage(s.white, fx - 22, 44, 44, 36);
      if (D.jars.length) { g.globalCompositeOperation = "source-over"; g.lineCap = "round"; for (const [x, y] of D.jars) { g.strokeStyle = "#d8f4ff"; g.globalAlpha = .34 + .3 * L; g.lineWidth = .7; dome(g, x, y); g.stroke(); g.globalAlpha = .4; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x - 15.5, y - 18); g.lineTo(x - 15.5, y - 41); g.quadraticCurveTo(x - 15, y - 50, x - 9, y - 54); g.stroke(); } g.globalCompositeOperation = "lighter"; }
      // thin arcs from the great flower to its neighbours when the house hums
      if (all > 0) { g.lineWidth = .7; g.strokeStyle = "#e4ffc0"; for (const e of [[-52, 63], [52, 63]]) { g.globalAlpha = all * (.3 + .4 * hit); g.beginPath(); for (let i = 0; i <= 30; i++) { const v = i / 30, w = Math.sin(v * Math.PI); g.lineTo(fx + e[0] * (.38 + v * .62), 48 + (e[1] - 48) * v - w * 9 + w * (Math.sin(i * .62 + t * 5) * 1.8 + Math.sin(i * 1.45 - t * 7) * 1)); } g.stroke(); } }
      if (all > 0) { g.globalAlpha = all * (.3 + .06 * hit); g.drawImage(s.lime, fx - 190, -40, 380, 230); for (const x of D.gens) { g.globalAlpha = all * (.4 + .3 * hit); g.drawImage(s.ice, x - 19, 102, 20, 20); g.drawImage(s.ice, x - 1, 102, 20, 20); } }
      // charged pollen
      const nd = Math.round(s.dust.length); for (let i = 0; i < nd; i++) { const d = s.dust[i], show = k.ease((p * 1.15 + .22 - i / nd) * 6); if (show <= 0) continue; const y = 1 - ((t / d[2] * .35 + d[1]) % 1), z = 2 + d[4] * 2.4; g.globalAlpha = show * Math.sin(y * Math.PI) * (.6 + .3 * Math.sin(t * 1.7 + d[3])); g.drawImage(i % 4 ? s.lime : s.ice, d[0] + Math.sin(t * .5 + d[3]) * 7 - z, 24 + y * 134 - z, z * 2, z * 2); }
      g.globalCompositeOperation = "source-over";
      // two moths round the great flower
      for (let i = 0; i < 2; i++) { const a = t * (.7 + i * .22) + i * 2.6, x = fx + Math.cos(a) * (40 + i * 8), y = 54 + Math.sin(a * 1.6) * 14, f = .35 + .65 * Math.abs(Math.sin(t * 11 + i)); g.globalAlpha = .9; g.fillStyle = "#e6f2ff"; g.beginPath(); g.ellipse(x - 1.3 * f, y, 1.6 * f, 1.1, .5, 0, TAU); g.ellipse(x + 1.3 * f, y, 1.6 * f, 1.1, -.5, 0, TAU); g.fill(); }
      g.restore();
      g.globalAlpha = 1; for (const l of [0, 1]) { g.globalAlpha = l ? L : 1; for (const e of [0, 1]) g.drawImage(s.near[l][e], e ? (s.w - 72) * u : 0, (108 + s.dy) * u, 72 * u, 74 * u); } g.globalAlpha = 1;
    } };
}
