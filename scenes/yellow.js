// Original drawing; no cover art, logos, characters or lyrics.
{
  // a flower field under a wide sky; yellow spreads in waves from two people on the crest. Lengths are in units of u.
  let S = null;
  const N = 12, BAR = 4 * 60 / 86.5, TAU = 6.2832;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const dot = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
  const geo = (w, h) => {
    const fx = w * .335, dy = h - 182;
    const bump = (x, c, s, a) => a * Math.exp(-Math.pow((x - c) / s, 2));
    const crest = (x) => 131 + dy - bump(x, fx + 8, 82, 13) + Math.sin(x * .021 + 1) * 2.2 - bump(x, w * .93, 120, 5);
    const mid = (x) => 148 + dy + Math.sin(x * .017 + 2.2) * 4.5 - bump(x, w * .86, 90, 6);
    const near = (x) => 163 + dy + Math.sin(x * .014 + .3) * 4 + bump(x, fx, 60, 3);
    const path = (y) => { const s = (y - crest(fx)) / (h - crest(fx)); return [fx + 3 + Math.sin(s * 4.4) * 19 * (.35 + s) + s * 12, .9 + s * 7.5]; };
    return { w, h, fx, dy, crest, mid, near, path, fy: crest(fx) };
  };
  const dist = (G, x, y) => { const dx = Math.abs(x - G.fx) / Math.max(G.fx, G.w - G.fx), dy = (y - G.fy) / (y < G.fy ? 175 : 130); return Math.min(1, Math.hypot(dx, dy) / 1.12); };
  // cloud banks: flat foot, heaped top
  const cloudSet = (G, k) => { const r = k.rng(77), out = [];
    const add = (cx, base, len, tall, far) => { const P = []; const n = Math.round(len / 5); for (let i = 0; i <= n; i++) { const s = i / n * 2 - 1, env = Math.pow(1 - s * s, .6) * (.62 + .38 * Math.sin(i * 1.3 + cx)), q = 3 + tall * .3 * env * (.7 + r() * .6); P.push([cx + s * len / 2, base - q * .55, q * 1.15]); if (env > .35) P.push([cx + s * len * .47 + r() * 4, base - tall * env * (.5 + r() * .35), q * .95]); } out.push({ P, base, tall, cx, len, far }); };
    const y = 104 + G.dy;
    for (let x = G.fx + 78, i = 0; x < G.w + 60; x += 112 + r() * 46, i++) { const v = i > 1 ? r() : -1; add(x + (v < 0 ? 0 : r() * 30 - 8), y - 2 - (i % 2) * 7 - (v > .6 ? 5 : 0), v < 0 ? 96 + r() * 50 : 62 + v * 116, v < 0 ? 28 + (i % 2 ? 0 : 15) + r() * 5 : 15 + v * 27, 0); }
    for (let x = G.fx - 92, i = 0; x > -60; x -= 108 + r() * 30, i++) add(x, y - 1 - (i % 2) * 8, 94 + r() * 30, 25 + r() * 11, 0);
    for (let x = G.w * .06 + 22; x < G.w; x += 168 + r() * 60) { const len = 66 + r() * 50, base = 60 + r() * 13, P = [], n = Math.round(len / 1.6); for (let i = 0; i <= n; i++) { const s = i / n * 2 - 1, e = Math.pow(1 - s * s, .8) * (.72 + .28 * Math.sin(i * .19 + x)); P.push([x + s * len / 2, base - 2 - e * 1.6 + Math.sin(s * 2 + x), .5 + e * 2.9]); } out.unshift({ P, base, tall: 7, cx: x, len, far: 1 }); }
    return out; };
  const inCloud = (C, x, y) => C.some((c) => c.P.some((b) => Math.hypot(x - b[0], y - b[1]) < b[2] + .8));
  const TREE = [[0, -33, 11], [-10, -27, 9], [10, -28, 9.5], [-15, -20, 6.5], [16, -21, 7], [4, -40, 8], [-6, -38, 7.5], [0, -23, 10]];
  const paint = (g, G, k, C, warm, px) => {
    const { w, h, fx, dy } = G, pick = (a, b) => warm ? b : a, r = k.rng(5);
    k.sky(g, w, h, warm ? [[0, "#0b1238"], [.2, "#1c2354"], [.36, "#4a4068"], [.48, "#a87650"], [.57, "#eeb63e"], [.66, "#ffe45e"], [1, "#ffe45e"]] : [[0, "#060b20"], [.25, "#0c1738"], [.45, "#173059"], [.6, "#2c5480"], [.7, "#4a7a9c"], [1, "#4a7a9c"]]);
    // the milky way leans up from behind the hill towards the right
    const mx = (s) => [fx - 34 + s * 215, 100 + dy - s * 112];
    for (let i = 0; i < 74; i++) { const s = r() * 1.15, m = mx(s), o = (r() - .5) * 30; g.save(); g.translate(m[0] + o * .5, m[1] + o); g.rotate(-.48); g.scale(2, .7); k.glow(g, 0, 0, 9 + r() * 13, pick(r() < .3 ? "#7a78c8" : "#4f7ec4", r() < .4 ? "#ffcf5a" : "#d99a6a"), pick(.1, .13)); g.restore(); }
    for (let i = 0; i < 12; i++) { const m = mx(.12 + i * .08); g.save(); g.translate(m[0] + 5, m[1] + 4 + Math.sin(i * 2) * 3); g.rotate(-.5); g.scale(2.4, .5); k.glow(g, 0, 0, 7 + r() * 5, pick("#0a1430", "#33305a"), .34, false); g.restore(); }
    if (warm) { g.save(); g.translate(fx, 118 + dy); g.scale(1.9, 1); k.glow(g, 0, 0, 84, "#fff0a0", .5); g.restore(); }
    // clouds, lit from below by the field once it glows
    C.forEach((c) => { const x0 = c.cx - c.len / 2 - 20, cw = c.len + 40, top = c.base - c.tall - 24, ch = c.tall + 34, q = Math.min(3, px);
      const spr = make(cw, ch, q, (o) => { o.translate(-x0, -top); o.fillStyle = "#000"; c.P.forEach((b) => dot(o, b[0], b[1], b[2])); o.globalCompositeOperation = "source-atop";
        const e = o.createLinearGradient(0, c.base - c.tall, 0, c.base + 2); (warm ? [[0, "#7d5a72"], [.4, "#c98a5c"], [.8, "#ffd257"], [1, "#fff09a"]] : [[0, "#6f94b8"], [.45, "#426a94"], [1, "#2c5079"]]).forEach((v) => e.addColorStop(v[0], v[1])); o.fillStyle = e; o.fillRect(x0, top, cw, ch);
        if (!c.far) c.P.forEach((b, i) => { const s = warm ? .45 : -.45; k.glow(o, b[0] + (fx > b[0] ? .3 : -.3) * b[2], b[1] + b[2] * s, b[2] * 1.05, warm ? "#ffe27a" : "#a5c6dd", .3, false); if (i % 2) k.glow(o, b[0], b[1] - b[2] * s * 1.5, b[2] * .9, warm ? "#8d5f70" : "#1f416b", .3, false); });
        o.globalCompositeOperation = "destination-out"; const f = o.createLinearGradient(0, c.base - 5, 0, c.base + 7); f.addColorStop(0, "rgba(0,0,0,0)"); f.addColorStop(1, "#000"); o.fillStyle = f; o.fillRect(x0, top, cw, ch); });
      g.globalAlpha = c.far ? .34 : .9; g.drawImage(spr, x0, top, cw, ch); g.globalAlpha = 1; });
    // three far ranges with air between them
    [[107, 8, .019, "#3b688c", "#efbd4c"], [113, 6, .027, "#28527a", "#c99a42"], [120, 5, .023, "#1b3f60", "#948038"]].forEach((L, j) => { const f = (x) => L[0] + dy - Math.sin(x * L[2] + j * 2.4) * L[1] * .6 - Math.sin(x * L[2] * 2.3 + j) * L[1] * .4;
      const e = g.createLinearGradient(0, L[0] + dy - 8, 0, L[0] + dy + 16); e.addColorStop(0, pick(L[3], L[4])); e.addColorStop(1, k.mix(pick(L[3], L[4]), pick("#5b87a6", "#ffe680"), .45)); g.fillStyle = e; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w + 4; x += 4) g.lineTo(x, f(x)); g.lineTo(w + 4, h); g.fill();
      if (j) for (let x = r() * 9; x < w; x += 3 + r() * (r() < .3 ? 34 : 7)) { const q = 1 + r() * 1.5 * j; g.fillStyle = k.mix(pick(L[3], L[4]), "#0c1c30", pick(.3, .34)); g.beginPath(); g.ellipse(x, f(x) - q * .5, q * 1.1, q, 0, 0, TAU); g.fill(); }
      if (j === 2) for (let hx = w * .8; hx > fx + 140; hx -= 330) { const y = f(hx) + 1; g.fillStyle = pick("#12293f", "#5d4a30"); g.fillRect(hx - 6, y - 6, 12, 7); g.beginPath(); g.moveTo(hx - 7.4, y - 5.6); g.lineTo(hx - 4, y - 10); g.lineTo(hx + 4, y - 10); g.lineTo(hx + 7.4, y - 5.6); g.fill(); g.fillRect(hx + 2, y - 12.4, 1.8, 4); g.fillStyle = "#ffd66a"; g.fillRect(hx - 3.6, y - 4, 1.8, 2); g.fillRect(hx + 1.6, y - 4, 1.8, 2); k.glow(g, hx, y - 3, 11, "#ffc34a", .32); } });
    // the field: three swells
    [[G.crest, "#2f6068", "#173a4c", "#b9a436", "#6f7428"], [G.mid, "#24515c", "#102f40", "#a3952e", "#565f24"], [G.near, "#1a4050", "#081a2a", "#87802a", "#262f1c"]].forEach((L, j) => { const y0 = 120 + dy + j * 16; const line = (o) => { g.beginPath(); g.moveTo(0, h + 2); for (let x = 0; x <= w + 3; x += 3) g.lineTo(x, L[0](x) + o); g.lineTo(w + 3, h + 2); g.fill(); };
      g.fillStyle = k.col(pick("#5f98a0", "#ffeb84"), j ? .28 : .9); line(-.5); const e = g.createLinearGradient(0, y0 - 4, 0, y0 + 32); e.addColorStop(0, pick(L[1], L[3])); e.addColorStop(1, pick(L[2], L[4])); g.fillStyle = e; line(.35);
      const B = {}; for (let i = 0; i < w * 1.5; i++) { const x = r() * w, y = L[0](x) + 1 + r() * 22, z = .5 + (y - 118 - dy) / 26, n = (r() < .5 ? 0 : 100) + Math.round(z * 3); (B[n] = B[n] || []).push([x, y, x + (r() - .35) * 2 * z, y - 1.6 * z - r() * z]); }
      for (const n in B) { g.strokeStyle = n < 100 ? k.col(pick("#4d8a8c", "#ddc84c"), .32) : k.col(pick("#0a2232", "#39461c"), .4); g.lineWidth = .3 + (n % 100) * .073; g.beginPath(); B[n].forEach((v) => { g.moveTo(v[0], v[1]); g.lineTo(v[2], v[3]); }); g.stroke(); } });
    // trodden path from the front to the pair
    { const y0 = G.fy + 1.5, L = [], R = []; for (let y = y0; y <= h + 2; y += 2) { const p = G.path(y); L.push([p[0] - p[1], y]); R.unshift([p[0] + p[1], y]); } g.beginPath(); L.concat(R).forEach((v) => g.lineTo(v[0], v[1])); const e = g.createLinearGradient(0, y0, 0, h); e.addColorStop(0, pick("#5f8c92", "#ffe998")); e.addColorStop(1, pick("#1b3f4e", "#8a7434")); g.fillStyle = e; g.globalAlpha = .7; g.fill(); g.globalAlpha = 1; for (let i = 0; i < 170; i++) { const y = y0 + 1 + r() * (h - y0), p = G.path(y), s = r() < .5 ? -1 : 1, z = .5 + (y - y0) / 26; g.strokeStyle = k.col(pick("#173848", "#5a5a22"), .8); g.lineWidth = .35 * z; g.beginPath(); g.moveTo(p[0] + s * p[1] * (.85 + r() * .3), y + 1); g.lineTo(p[0] + s * p[1] * (.6 + r() * .4), y - 2.4 * z); g.stroke(); } }
    // the lone tree on the crest
    { const tx = fx + 47, ty = G.crest(tx) + 1.2; g.fillStyle = k.col(pick("#071827", "#4d4716"), .4); g.beginPath(); g.ellipse(tx + 7, ty + 1.2, 21, 2, .06, 0, TAU); g.fill();
      const tk = pick("#0b1c2e", "#3a2a1c"); g.fillStyle = tk; g.beginPath(); g.moveTo(tx - 3.6, ty + .6); g.quadraticCurveTo(tx - 1.4, ty - 4, tx - 1.5, ty - 20); g.lineTo(tx + 1.3, ty - 20); g.quadraticCurveTo(tx + 1.2, ty - 4, tx + 3.4, ty + .6); g.fill(); g.strokeStyle = tk; g.lineWidth = 1.2; g.beginPath(); g.moveTo(tx, ty - 11); g.lineTo(tx - 10, ty - 22); g.moveTo(tx, ty - 13); g.lineTo(tx + 11, ty - 23); g.stroke(); g.fillStyle = k.col(pick("#6fa0ac", "#ffd860"), .75); g.fillRect(tx - 1.7, ty - 17, .6, 14);
      const leaf = (n, a, b, sx, sy) => { for (let i = 0; i < n; i++) { const c = TREE[i % TREE.length], an = r() * TAU, d = Math.sqrt(r()) * c[2]; g.fillStyle = k.mix(a, b, r()); g.beginPath(); g.ellipse(tx + c[0] + Math.cos(an) * d + sx, ty + c[1] + Math.sin(an) * d * .85 + sy, .8 + r() * 1.3, .6 + r() * .6, r() * 3, 0, TAU); g.fill(); } };
      g.fillStyle = pick("#0d2538", "#4a3f1e"); TREE.forEach((c) => { g.beginPath(); g.ellipse(tx + c[0], ty + c[1], c[2] * .93, c[2] * .8, 0, 0, TAU); g.fill(); });
      leaf(420, pick("#0c2236", "#4d431e"), pick("#1c4554", "#8f7826"), 1.6, 1.4); leaf(280, pick("#1f4c5b", "#a5862a"), pick("#3c7580", "#e8bd3a"), -2.4, -.6); leaf(90, pick("#4d8a90", "#ffd552"), pick("#7fb3b0", "#fff08c"), -4, 0); }
  };
  // flower heads: 0 cup, 1 daisy seen from the side, 2 open face
  const head = (g, kind, c) => { // c: petal shade, petal, light, heart
    if (kind === 2) { for (let i = 0; i < 8; i++) { g.save(); g.rotate(i * TAU / 8 + .2); g.fillStyle = i % 2 ? c[0] : c[1]; g.beginPath(); g.ellipse(0, -2.7, 1.25, 2.3, 0, 0, TAU); g.fill(); g.fillStyle = c[2]; g.beginPath(); g.ellipse(-.25, -3.2, .5, 1.4, 0, 0, TAU); g.fill(); g.restore(); } g.fillStyle = c[3]; dot(g, 0, 0, 1.4); g.fillStyle = c[2]; dot(g, -.4, -.4, .45); }
    else if (kind === 1) { for (let i = -3; i <= 3; i++) { g.save(); g.rotate(i * .42); g.fillStyle = i % 2 ? c[0] : c[1]; g.beginPath(); g.ellipse(0, -2.7, 1, 2.5, 0, 0, TAU); g.fill(); g.restore(); } g.fillStyle = c[3]; g.beginPath(); g.ellipse(0, -.4, 1.7, 1.1, 0, 0, TAU); g.fill(); }
    else { g.fillStyle = c[0]; g.beginPath(); g.moveTo(0, .8); g.bezierCurveTo(-4, .4, -3.6, -4, -2.6, -5.4); g.lineTo(2.6, -5.4); g.bezierCurveTo(3.6, -4, 4, .4, 0, .8); g.fill(); g.fillStyle = c[1]; g.beginPath(); g.moveTo(0, .8); g.bezierCurveTo(-2.6, -.6, -2, -4.4, 0, -6); g.bezierCurveTo(2, -4.4, 2.6, -.6, 0, .8); g.fill(); g.fillStyle = c[2]; g.beginPath(); g.ellipse(-2, -3, .5, 1.7, .15, 0, TAU); g.fill(); } };
  const COLD = ["#6f98b8", "#a3c4d8", "#d8ebf2", "#4a6f92"], GOLD = ["#f2ac1c", "#ffd52e", "#fff7ae", "#d97a14"];
  const build = (W, H, u, k, hs) => {
    const w = W / u, h = H / u, G = geo(w, h), C = cloudSet(G, k), q = u * (W > 700 ? Math.min(2, hs) : hs), r = k.rng(2024);
    const pts = [], tx = G.fx + 47, ty = G.crest(tx) + 1.2;
    // stars, kept clear of cloud and tree
    for (let i = 0; i < w * 1.5; i++) { let x = r() * w, y = 8 + Math.pow(r(), 1.15) * (94 + G.dy); if (i % 3 === 0) { const s = r() * 1.1; x = G.fx - 34 + s * 215 + (r() - .5) * 26; y = 100 + G.dy - s * 112 + (r() - .5) * 30; } if (x > w || y < 4 || y > 104 + G.dy || inCloud(C, x, y) || TREE.some((c) => Math.hypot(x - tx - c[0], y - ty - c[1]) < c[2] + 3)) continue; const b = r(); pts.push({ s: 1, x, y, z: .32 + b * b * b * .95, a: .45 + b * .55 }); }
    const stars = pts.slice(), big = []; stars.forEach((s) => { if (s.z > .8 && s.y > 20 && big.every((b) => Math.hypot(b.x - s.x, b.y - s.y) > 21)) big.push(s); });
    // flowers, far to near
    const fl = []; for (let i = 0; i < w * 2.6; i++) { const x = r() * w, v = Math.pow(r(), 1.45), y0 = G.crest(x) + .8, y = y0 + v * (h - y0), P = G.path(y); if (Math.abs(x - P[0]) < P[1] + .5) continue; const hide = (y > G.mid(x) - 1 && y < G.mid(x) + 1.6) ? 1 : 0; fl.push({ x, y: y - hide, z: .13 + Math.pow((y - 117 - G.dy) / 65, 1.15) * .95, kind: r() < .45 ? 2 : r() < .5 ? 1 : 0, l: (r() - .5) * .7 }); }
    fl.sort((a, b) => a.y - b.y); fl.forEach((f) => pts.push(f));
    for (let i = 0; i < 90; i++) { const c = TREE[i % 8], a = r() * TAU, d = Math.sqrt(r()) * c[2]; pts.push({ leaf: 1, x: tx + c[0] + Math.cos(a) * d, y: ty + c[1] + Math.sin(a) * d * .85, z: .5 + r() * .7 }); }
    const HS = [0, 1, 2].map((n) => [COLD, GOLD].map((c) => make(12, 12, 6, (o) => { o.translate(6, 7); head(o, n, c); })));
    const flower = (g, f, gold) => { const s = f.z, hy = f.y - 5 * s;
      if (s < .3) { g.fillStyle = gold ? (f.kind ? "#ffdc3c" : "#fff08a") : k.col("#a9cbd8", .62); g.beginPath(); g.ellipse(f.x, f.y - .8, s * 3.1, s * 2, 0, 0, TAU); g.fill(); return; }
      g.strokeStyle = gold ? "#7f8a26" : "#1c4a50"; g.lineWidth = .7 * s; g.beginPath(); g.moveTo(f.x, f.y + 3 * s); g.quadraticCurveTo(f.x, f.y - 2 * s, f.x + f.l * 3 * s, hy); g.stroke(); g.save(); g.translate(f.x + f.l * 3 * s, hy); g.rotate(f.l); g.scale(s, s * (f.kind === 2 ? .82 : 1)); g.globalAlpha = gold ? 1 : .6; g.drawImage(HS[f.kind][gold ? 1 : 0], -6, -7, 12, 12); g.restore(); };
    // golden twin of every star, flower and leaf, sorted into rings round the pair
    const jit = k.rng(9), R = Array.from({ length: N * 4 }, () => []); pts.forEach((p) => { const d = k.cl(dist(G, p.x, p.y) + (jit() - .5) * .1, 0, .9999); p.d = d; R[Math.floor(d * N) * 4 + (p.x > G.fx ? 2 : 0) + (p.s || p.leaf ? 0 : 1)].push(p); });
    const halo = make(20, 20, 6, (g) => k.glow(g, 10, 10, 10, "#ffc21e", 1, false));
    const rings = R.map((P, i) => { if (!P.length) return null; let a = 1e9, b = -1e9, c = 1e9, d = -1e9; P.forEach((p) => { const m = p.s ? 7 : 9 * p.z + 3; a = Math.min(a, p.x - m); b = Math.max(b, p.x + m); c = Math.min(c, p.y - m); d = Math.max(d, p.y + m); }); a = Math.max(0, a); c = Math.max(0, c); b = Math.min(w, b); d = Math.min(h, d); if (b <= a || d <= c) return null; a = Math.floor(a * q) / q; c = Math.floor(c * q) / q; b = Math.ceil(b * q) / q; d = Math.ceil(d * q) / q;
      return { i: i >> 2, x: a, y: c, w: b - a, h: d - c, bmp: null, im() { return this.bmp || (this.bmp = make(b - a, d - c, q, (g) => { g.translate(-a, -c);
        P.forEach((p) => { if (p.s) { if (p.z > .55) { const z = p.z * 6; g.globalAlpha = .5; g.globalCompositeOperation = "lighter"; g.drawImage(halo, p.x - z, p.y - z, z * 2, z * 2); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; } g.fillStyle = p.z > .6 ? "#fff3a0" : k.col("#ffd94a", p.a); dot(g, p.x, p.y, p.z * 1.18); } });
        g.globalAlpha = .2; P.forEach((p) => { if (!p.s && !p.leaf && p.z > .2) { const z = 7 * p.z + 1.5; g.drawImage(halo, p.x - z * 1.7, p.y - 2 * p.z - z * .8, z * 3.4, z * 1.6); } }); g.globalAlpha = 1;
        P.forEach((p) => { if (p.leaf) { g.fillStyle = "#ffdf4e"; g.beginPath(); g.ellipse(p.x, p.y, p.z * 1.3, p.z * .7, p.x, 0, TAU); g.fill(); } else if (!p.s) flower(g, p, 1); }); })); } }; }).filter(Boolean);
    const coldDots = (g) => { stars.forEach((p) => { g.fillStyle = k.col(p.z > .7 ? "#ffffff" : "#c4dcf6", p.a); dot(g, p.x, p.y, p.z); if (p.z > .8) k.glow(g, p.x, p.y, p.z * 5, "#8fc0ff", .4); }); fl.forEach((f) => flower(g, f, 0)); };
    let wm = null; const warm = () => wm || (wm = make(w, h, q, (g) => { paint(g, G, k, C, true, q); }));
    const spark = ["#d8ecff", "#ffe25a"].map((c) => make(20, 20, 4, (g) => { g.translate(10, 10); k.glow(g, 0, 0, 8, c, .55); g.fillStyle = "#fffbe4"; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * TAU / 8, d = i % 2 ? .7 : 6; g.lineTo(Math.cos(a) * d, Math.sin(a) * d); } g.fill(); }));
    const mote = make(12, 12, 4, (g) => { k.glow(g, 6, 6, 6, "#ffd23a", .7); g.fillStyle = "#fff6b8"; dot(g, 6, 6, .9); });
    // big blooms right at the front, thickest in the corners
    const front = []; for (let x = -4; x < w + 8; x += 9 + r() * 15) { const o = Math.abs(x - G.path(h)[0]); if (o < 17) continue; const edge = Math.max(0, 1 - Math.min(x, w - x) / 60); front.push({ x, z: 1.25 + r() * .5 + edge * .6, y: h - 13 - r() * 9 - edge * 15, kind: Math.floor(r() * 3), f: r() * 6, d: dist(G, x, h - 14) }); }
    const lit = make(w, h, q, () => {});
    return { key: W + "|" + H + "|" + u, hs, w, h, G, C, q, rings, warm, coldDots, spark, mote, front, big, HS, lit, halo, at: [] };
  };
  // layers are made at the finest scale the page has asked for, so they land pixel on pixel
  const get = (g, W, H, u, k) => { const m = g.getTransform(), hs = Math.max(1, Math.min(3, Math.ceil(Math.hypot(m.a, m.b) * 2 - .01) / 2)); return (S && S.key === W + "|" + H + "|" + u && S.hs >= hs) ? S : (S = build(W, H, u, k, hs)); };
  // how golden a place at distance d is, at point p of the song
  const gold = (k, d, p) => k.ease((-.01 + p * 1.3 - d) / .17 + .35);
  // a tiny person seen from behind, feet at 0,0
  const person = (g, girl, b, c, rim, sw) => { const y = -b * .25;
    g.fillStyle = c; g.fillRect(-1.9, -7, 1.5, 7); g.fillRect(.4, -7, 1.5, 7); g.fillRect(-2.2, -.7, 1.9, .9); g.fillRect(.4, -.7, 1.9, .9);
    g.beginPath(); if (girl) { g.moveTo(-1.7, -14 + y); g.quadraticCurveTo(0, -15 + y, 1.7, -14 + y); g.quadraticCurveTo(1.5, -10.5, 3.6 + sw, -4.8); g.quadraticCurveTo(0, -4, -3 + sw, -4.8); g.quadraticCurveTo(-1.5, -10.5, -1.7, -14 + y); } else { g.moveTo(-2.5, -14.6 + y); g.quadraticCurveTo(0, -16.2 + y, 2.5, -14.6 + y); g.lineTo(2.4, -6.4); g.lineTo(-2.4, -6.4); } g.fill();
    g.fillRect(-.6, -16.4 + y, 1.2, 2); g.beginPath(); g.ellipse(0, -17.6 + y, 1.65, 2, 0, 0, TAU); g.fill();
    if (girl) { g.beginPath(); g.moveTo(-1.8, -18.2 + y); g.quadraticCurveTo(0, -20.6 + y, 1.8, -18.2 + y); g.quadraticCurveTo(1.7, -14, 2.6 + sw, -12.4 + y); g.lineTo(-1.4 + sw * .5, -12.6 + y); g.fill(); }
    g.strokeStyle = rim; g.lineWidth = .55; g.beginPath(); g.moveTo(-1.6, -18.4 + y); g.quadraticCurveTo(-.6, -20 + y, 1, -19.4 + y); g.moveTo(girl ? -1.7 : -2.5, -13.8 + y); g.lineTo(girl ? -1.8 : -2.4, -8); g.stroke(); };
  SC["yellow"] = { cd: "coldplay-parachutes", song: /^yellow/i,
    back(g, W, H, u, k) { const s = get(g, W, H, u, k); g.save(); g.scale(u, u); paint(g, s.G, k, s.C, false, s.q); s.coldDots(g); g.restore(); },
    move(g, W, H, u, k, t, p) { const s = get(g, W, H, u, k), { w, h, G } = s; p = k.cl(p, 0, 1);
      // slow golden state is composed now and then, waves run live on top
      const o = s.lit.getContext("2d"), cols = 12, cw = Math.ceil(s.lit.width / cols);
      for (let c = 0; c < cols; c++) { const at = Math.round(p * 500 + ((c * 5) % cols + .5) / cols - .5); if (s.at[c] === at) continue; s.at[c] = at; const v = k.cl(at / 500, 0, 1), x0 = c * cw / s.q, x1 = x0 + cw / s.q;
        o.save(); o.beginPath(); o.rect(x0, 0, cw / s.q, h + 1); o.clip(); o.clearRect(x0, 0, cw / s.q, h + 1); o.drawImage(s.warm(), 0, 0, s.lit.width / s.q, s.lit.height / s.q);
        // the warm light opens outwards from the pair with a soft edge
        const sx = Math.max(G.fx, w - G.fx) * 1.12; o.save(); o.globalCompositeOperation = "destination-in"; o.translate(G.fx, G.fy); o.scale(sx, 185); const e = o.createRadialGradient(0, 0, 0, 0, 0, 1.25); for (let i = 0; i <= 16; i++) e.addColorStop(i / 16, k.col("#000000", k.ease((v * 1.62 - .06 - i / 16 * 1.25) / .46 + .12) * k.ease(v * 3.2 + .1))); o.fillStyle = e; o.fillRect((x0 - G.fx) / sx, -9, cw / s.q / sx, 18); o.restore();
        s.rings.forEach((R) => { if (R.x > x1 || R.x + R.w < x0) return; const a = gold(k, (R.i + .5) / N, v); if (a > .004) { o.globalAlpha = a; o.drawImage(R.im(), R.x, R.y, R.w, R.h); } }); o.restore(); }
      g.save(); g.scale(u, u); g.drawImage(s.lit, 0, 0, s.lit.width / s.q, s.lit.height / s.q);
      // every bar a wave of light leaves the pair and crosses field and sky, a little further than the gold has reached
      g.globalCompositeOperation = "lighter"; const ph = t / BAR / 2; s.rings.forEach((R) => { const d = (R.i + .5) / N; let x = ph - d; x = x - Math.floor(x); const wv = Math.exp(-Math.pow((x - .3) / .07, 2)), reach = gold(k, d - .16, p); const a = wv * reach * .52 - .015; if (a > 0) { g.globalAlpha = a; g.drawImage(R.im(), R.x, R.y, R.w, R.h); } });
      // the brightest stars twinkle
      s.big.forEach((b, i) => { const a = Math.pow(.5 + .5 * Math.sin(t * (.7 + i % 5 * .17) + i * 2.4), 3) - .02; if (a <= 0) return; const m = gold(k, b.d, p), z = (.28 + b.z * .5) * (.75 + a * .35 + m * .25); g.globalAlpha = a * .9; g.drawImage(s.spark[m > .5 ? 1 : 0], b.x - 10 * z, b.y - 10 * z, 20 * z, 20 * z); });
      // a falling star now and then
      for (let j = 0; j < 2; j++) { const T = t + j * 5.2, n = Math.floor(T / 11), f = (T - n * 11) / 1.3, late = j ? k.ease((p - .7) / .2) : 1; if (f < 1 && late > 0) { const r = k.rng(n * 7 + 3 + j * 500), x = w * (.42 + r() * .5) - f * 62, y = 30 + r() * 14 + f * 23, a = Math.sin(f * Math.PI) * late, e = g.createLinearGradient(x, y, x + 34, y - 12.6); e.addColorStop(0, k.col("#fff8d0", a)); e.addColorStop(1, "rgba(255,220,110,0)"); g.globalAlpha = 1; g.strokeStyle = e; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 34, y - 12.6); g.stroke(); } }
      // pollen lights rise from golden flowers towards the stars
      const fin = k.ease((p - .66) / .3); if (fin > 0) { g.globalAlpha = fin * (.24 + .06 * Math.sin(t * .8)); g.drawImage(s.halo, G.fx - 120, G.fy - 78, 240, 140); }
      const M = Math.min(60, Math.round(w / 9)); for (let i = 0; i < M; i++) { const a0 = (i * .618) % 1, x0 = a0 * w, sp = .045 + (i % 7) * .006, c = t * sp + i * .37, f = c - Math.floor(c), y = G.crest(x0) + 34 - (i % 5) * 6 - f * (52 + i % 4 * 12), m = gold(k, dist(G, x0, G.fy + 12) + .05, p), a = m * Math.sin(f * Math.PI) * .85; if (a < .03) continue; const z = .4 + (i % 4) * .13; g.globalAlpha = a; g.drawImage(s.mote, x0 + Math.sin(t * .5 + i) * 5 + f * 9 - 6 * z, y - 6 * z, 12 * z, 12 * z); }
      if (fin > 0) for (let i = 0; i < M; i++) { const a0 = (i * .618 + .31) % 1, c = t * (.03 + i % 5 * .005) + i * .73, f = c - Math.floor(c), x0 = a0 * w, a = fin * Math.min(1, f * 6) * (1 - f) * .95; if (a < .01) continue; const z = .5 + (i % 5) * .13; g.globalAlpha = a; g.drawImage(s.mote, x0 + Math.sin(t * .4 + i * 1.7) * 7 + f * 26 - 6 * z, G.crest(x0) + 22 - f * (118 + G.dy) - 6 * z, 12 * z, 12 * z); }
      g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
      // the pair, hand in hand
      { const x = G.fx, y = G.fy + 2.2, c = k.mix("#081426", "#33241f", p), rim = k.mix("#8fb6cc", "#ffe884", p * 3), b = Math.sin(t * 1.1), sw = Math.sin(t * 1.6) * .5 + .5, l = k.ease((p - .55) / .35);
        g.fillStyle = k.mix("#06131f", "#5a4d14", p, .45); g.beginPath(); g.ellipse(x + 3, y + .4, 9, 1.3, .04, 0, TAU); g.fill();
        const gap = 3.9 - l * 1.3; g.save(); g.translate(x - gap, y); g.rotate(l * .035); person(g, 0, b, c, rim, 0); g.restore(); g.save(); g.translate(x + gap, y + .3); g.scale(.9, .9); g.rotate(-l * .05); person(g, 1, -b, c, rim, sw); g.restore();
        g.strokeStyle = c; g.lineWidth = 1; g.lineCap = "round"; g.beginPath(); g.moveTo(x - gap + 2, y - 13.4); g.lineTo(x - .2, y - 7.4); g.lineTo(x + gap - 1.3, y - 12); g.moveTo(x - gap - 2.1, y - 13.6); g.lineTo(x - gap - 3, y - 7.4); g.moveTo(x + gap + 1.4, y - 12); g.lineTo(x + gap + 2.5 + sw * .3, y - 7); g.stroke(); }
      // near blooms bend in the wind
      s.front.forEach((f) => { const m = gold(k, f.d, p), a = Math.sin(t * .9 + f.f * .25 - f.x * .018) * .07 + Math.sin(t * 1.7 + f.f) * .025, L = h - f.y + 6, x = f.x + Math.sin(a) * L; g.strokeStyle = k.mix("#0a2230", "#3f4a18", p); g.lineWidth = 1.1; g.beginPath(); g.moveTo(f.x, h + 6); g.quadraticCurveTo(f.x, h - L * .5, x, f.y); g.stroke(); g.fillStyle = g.strokeStyle; g.beginPath(); g.moveTo(f.x, h + 4); g.quadraticCurveTo(f.x + 6, h - 6, f.x + 9 + a * 30, h - 13); g.quadraticCurveTo(f.x + 3, h - 8, f.x, h + 4); g.fill();
        g.save(); g.translate(x, f.y); g.rotate(a * 2.4 + (f.f - 3) * .06); g.scale(f.z, f.z * (f.kind === 2 ? .9 : 1)); if (m < 1) { g.globalAlpha = .85; g.drawImage(s.HS[f.kind][0], -6, -7, 12, 12); } if (m > 0) { g.globalAlpha = m; g.drawImage(s.HS[f.kind][1], -6, -7, 12, 12); } g.restore(); });
      g.restore(); } };
}
