// Original drawing; no cover art, logos, characters or lyrics.
{
  // lengths are in units of u; the courtyard wall meets the ground at y 150 of 182
  let S = null, L = null;
  const G = 150, EYE = 122, WG = 46, TAU = Math.PI * 2, BAR = TAU * 37 / 60 / 2;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.ceil(w * q); c.height = Math.ceil(h * q); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const poly = (g, c, a) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); };
  const oval = (g, c, x, y, a, b, r) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, r || 0, 0, 7); g.fill(); };
  const hm = (a, b, m) => "#" + [1, 3, 5].map((i) => { const p = parseInt(a.slice(i, i + 2), 16), q = parseInt(b.slice(i, i + 2), 16); return Math.round(p + (q - p) * m).toString(16).padStart(2, "0"); }).join("");
  const BR = ["#8e4a50", "#7c4456", "#9a5850", "#6f4258", "#a0625a"];

  // rooms: wall light above, below, curtain, what stands in them
  const ROOM = [["#ffdf98", "#ec9c4a", "#b84e48", 0], ["#f6b866", "#cf7440", "#e8c79a", 1], ["#ffe6b0", "#eeb060", "#83506e", 2], ["#f3a184", "#c65f56", "#f0cdb0", 0], ["#8d4a3e", "#5a2f40", "#a2584a", 4], ["#ffd17c", "#e28d42", "#6f7a86", 5], ["#e3cf90", "#b99a5c", "#5d7a70", 1], ["#f2ab58", "#bf663c", "#d98a5c", 7], ["#dc8a4c", "#9c4c42", "#5a4a70", 2], ["#ffecc0", "#f0b264", "#d8b9a0", 5], ["#a85c42", "#6e3844", "#cf9a78", 4]];
  const ARM = { 0: "#54253c", 1: "#30345a", 3: "#6a3a34", 5: "#33405a" }, mod = (x) => x - Math.floor(x);
  // where houses and windows are
  const plan = (w, k) => {
    if (L && L.w === w) return L;
    const r = k.rng(77), H = [], W = [], fx = w < 500 ? 100 : Math.round(w * .27), end = w - WG;
    const add = (x, wd, o) => H.push(Object.assign({ x, w: wd, c: BR[H.length % 5], top: 48, rows: 3, gap: 24, n: Math.max(2, Math.round(wd / 21)), i: H.length }, o));
    let n = Math.max(1, Math.round((fx - WG) / 62)), s = (fx - WG) / n;
    for (let i = 0; i < n; i++) (n - i) % 3 === 2 ? add(WG + i * s, s, { top: 73, rows: 2, low: 1 }) : add(WG + i * s, s, { top: 53 - (i % 2) * 7, gap: 23 + (i % 2) });
    add(fx, 84, { focal: 1, n: 3, c: BR[0], top: 45, gap: 25 }); const F = H[H.length - 1];
    add(fx + 84, 72, { top: 74, rows: 2, low: 1, n: 3, c: BR[3] });
    const x0 = fx + 156; n = Math.max(1, Math.round((end - x0) / 84)); s = (end - x0) / n;
    for (let i = 0; i < n; i++) i % 3 === 2 ? add(x0 + i * s, s, { top: 75, rows: 2, low: 1 }) : add(x0 + i * s, s, { top: 47 + (i % 2) * 6, gap: 24 - (i % 2), arch: i % 3 === 0 });
    const cx = fx + 42;
    H.forEach((b) => { for (let j = 0; j < b.rows; j++) for (let i = 0; i < b.n; i++) { const x = b.x + b.w * (i + .5) / b.n, y = 103 - j * b.gap; if (b.focal && j === 1 && i === 1) continue; W.push({ x, y, a: 1, b: 0, d: 1, sty: b.focal ? 0 : [1, 0, 2, 0, 1, 2, 0][b.i % 7], hue: b.i % 3 }); } });
    for (const sd of [0, 1]) for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) { const d = i ? 35 : 13, sc = 1 + .5 * (1 - d / WG), y0 = 103 - j * 24, x = sd ? w - d : d, sl = (y0 + 8 - EYE) * .5 / WG * (sd ? 1 : -1); W.push({ x, y: EYE + (y0 - EYE) * sc, a: .66 * sc, b: .66 * sc * sl, d: sc, wing: 1, sty: 0 }); }
    const far = Math.max(cx, w - cx);
    W.forEach((v) => { const q = Math.min(1, Math.hypot(v.x - cx, (v.y - 86) * 1.6) / far); v.on = .07 + .72 * Math.min(1, Math.max(0, Math.pow(q, .8) * .62 + r() * .4)); r(); r(); v.ph = r(); v.dx = (r() - .5) * 2.4; });
    // neighbours never share a room, a tone or a pose
    { const rk = k.rng(41), used = []; W.forEach((v) => { const near = used.filter((o) => Math.hypot(o.x - v.x, o.y - v.y) < 46), pick = (n, f) => { let c = 0; for (let i = 0; i < 14; i++) { c = Math.floor(rk() * n); if (!near.some((o) => f(o) === c)) break; } return c; }; v.st = pick(ROOM.length, (o) => o.st); v.who = pick(9, (o) => o.who); if (v.st === 7 || rk() < .07) v.who = -1; v.sz = .86 + rk() * .2; v.arm = [0, 1, 3, 5].includes(v.who) && rk() < .5; v.lv = .5 + rk() * .5; if (ROOM[v.st][3] === 4) v.lv *= .55; used.push(v); }); }
    W.sort((a, b) => a.on - b.on);
    const P = [], np = w < 500 ? 1 : 3; for (let i = 0; i < np; i++) P.push(np === 1 ? 226 : Math.round(fx + 126 + (end - fx - 126) * i / 2.75));
    if (np > 1) P.unshift(Math.round(fx * .56));
    const stars = []; for (let i = 0, n = Math.round(w / 9); i < n; i++) { const x = (i * 61.8 + (i * i) % 17) % w, y = 8 + (i * 37) % 31; if (x < WG || x > w - WG || Math.abs(x - fx - 128) < 13 || H.some((b) => x >= b.x && x <= b.x + b.w && y > b.top - 22)) continue; stars.push([x, y, i]); }
    const door = fx + 84 + 36, tree = w < 500 ? 318 : w - 122;
    return L = { w, H, W, stars, P, fx, cx, F, door, tree, mx: fx + 128 };
  };

  // one closed dark window, or its lit twin; origin top centre, 11 x 16
  const pane = (g, k, warm) => {
    g.fillStyle = k.mix("#2a2136", "#5d3336", warm * .8); g.fillRect(-6.4, -1.2, 12.8, 17.6);
    const q = g.createLinearGradient(-5, 0, 5, 16); q.addColorStop(0, "#44547c"); q.addColorStop(.45, "#232d50"); q.addColorStop(1, "#171c38"); g.fillStyle = q; g.fillRect(-5, 0, 10, 15.4);
    g.fillStyle = "rgba(170,195,235,.16)"; g.beginPath(); g.moveTo(-1, 0); g.lineTo(2.6, 0); g.lineTo(-3, 15.4); g.lineTo(-5, 15.4); g.lineTo(-5, 11); g.fill();
    g.fillStyle = k.mix("#7d7488", "#c99a86", warm); g.fillRect(-.4, 0, .8, 15.4); g.fillRect(-5, 5, 10, .7); g.fillRect(-5.5, -.4, .7, 16); g.fillRect(4.8, -.4, .7, 16);
    g.fillStyle = k.mix("#8d8296", "#dba78c", warm); g.fillRect(-7, 15.6, 14, 1.3); g.fillRect(-6.8, -2.4, 13.6, 1.4); g.fillStyle = "rgba(10,8,24,.4)"; g.fillRect(-6.4, 16.9, 13, .9);
  };
  const litPane = (g, k, i, w, h, open) => {
    const [c0, c1, cu, kind] = ROOM[i], a = w / 2, dim = kind === 4;
    const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, c0); q.addColorStop(1, c1); g.fillStyle = q; g.fillRect(-a, 0, w, h);
    g.fillStyle = "rgba(150,60,50,.13)"; if (i % 3) for (let x = -a + 1; x < a; x += 2) g.fillRect(x, 0, .8, h); else g.fillRect(-a, h * .55, w, h * .45);
    if (kind === 0) { g.fillStyle = "#a55f3c"; g.fillRect(-.15, 0, .3, 2.2); poly(g, "#fffbe0", [-1, 2, 1, 2, 2.2, 4, -2.2, 4]); }
    if (kind === 1) { g.fillStyle = "#9a5440"; g.fillRect(.4, 3, 3.2, 3); g.fillStyle = "#f7d8a4"; g.fillRect(.9, 3.5, 2.2, 2); g.fillStyle = "#7d8c70"; g.fillRect(.9, 4.6, 2.2, .9); }
    if (kind === 2) { g.fillStyle = "#8f4d3c"; for (const y of [3.6, 6.8]) { g.fillRect(-3.4, y, 6.8, .5); for (let x = -3.2, n = 0; x < 3; x += .8, n++) { g.fillStyle = ["#a8503f", "#5d5f7c", "#c98a4c", "#7a4256"][(n + i + y | 0) % 4]; g.fillRect(x, y - 1.6 - (n % 3) * .25, .65, 1.6 + (n % 3) * .25); } g.fillStyle = "#8f4d3c"; } }
    if (dim) { k.glow(g, 2.2, h * .62, 7, "#ffc070", .85); g.fillStyle = "#f3e3c0"; g.fillRect(1.8, h * .68, .8, 2.6); oval(g, "#fff6d0", 2.2, h * .63, .45, .9); }
    if (kind === 7) { for (let n = 0; n < 11; n++) oval(g, n % 3 ? "#5e4f3c" : "#7c6a42", 1.4 + Math.sin(n * 2.4) * 2.1, 9.2 + Math.cos(n * 1.9) * 2.4, 1.3, .7, n); poly(g, "#93493a", [-.2, 12.6, 3, 12.6, 2.6, h, .2, h]); oval(g, "#33202e", -2.4, 13.7, 1.3, 1.8); oval(g, "#33202e", -2.4, 11.4, 1, .9); poly(g, "#33202e", [-3.3, 11.2, -3.1, 9.8, -2.5, 10.7]); poly(g, "#33202e", [-2.3, 10.7, -1.7, 9.8, -1.5, 11.2]); }
    if (kind === 5) { g.fillStyle = cu; g.globalAlpha = .55; g.fillRect(-a, 0, w, h * .3); g.globalAlpha = .4; g.fillStyle = "#6e3c40"; for (let y = 1; y < h * .3; y += 1.2) g.fillRect(-a, y, w, .3); g.globalAlpha = 1; g.fillStyle = "#8a5046"; g.fillRect(-a, h * .3, w, .6); g.fillRect(-.15, h * .3, .3, 1.8); }
    else for (const s of [-1, 1]) { const o = i % 4 === 1 ? .62 : .36; g.fillStyle = cu; g.globalAlpha = dim ? .7 : .88; g.beginPath(); g.moveTo(s * a, 0); g.lineTo(s * a * o, 0); g.quadraticCurveTo(s * a * (o + .14), h * .5, s * a * .82, h * .62); g.lineTo(s * a * .72, h); g.lineTo(s * a, h); g.fill(); g.globalAlpha = .3; g.strokeStyle = "#fff0c8"; g.lineWidth = .4; g.beginPath(); g.moveTo(s * a * .7, 0); g.quadraticCurveTo(s * a * .74, h * .4, s * a * .92, h * .6); g.stroke(); g.globalAlpha = 1; }
    // casements folded open against the wall
    if (open) for (const s of [-1, 1]) { poly(g, "#e6ad82", [s * a, 0, s * (a + 3.4), -.8, s * (a + 3.4), h + .5, s * a, h]); poly(g, "#ffd592", [s * (a + .7), 1, s * (a + 2.7), .5, s * (a + 2.7), h * .3, s * (a + .7), h * .32]); poly(g, "#d6885a", [s * (a + .7), h * .37, s * (a + 2.7), h * .36, s * (a + 2.7), h - .6, s * (a + .7), h - .9]); }
    else for (const s of [-1, 1]) { g.fillStyle = "#c98a72"; g.fillRect(s * a - (s > 0 ? 0 : .7), -.4, .7, h + .6); }
    g.fillStyle = "#ffe0a6"; g.fillRect(-a - 1.6, h, w + 3.2, .9);
  };
  // people from the waist up, sill at y 13, middle at x 8
  const folk = (g, i) => {
    const one = (x, y, s, c, hair, o) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = c; g.beginPath(); g.moveTo(-3.3, 0); g.quadraticCurveTo(-3.5, -4.6, -2.3, -5.6); g.quadraticCurveTo(0, -6.8, 2.3, -5.6); g.quadraticCurveTo(3.5, -4.6, 3.3, 0); g.fill(); g.fillStyle = "#6b3338"; g.fillRect(-.7, -7, 1.4, 1.6); oval(g, "#7a3e3c", 0, -8.2, 1.65, 2); oval(g, hair, 0, -8.8, 1.85, 1.6); if (o === 1) oval(g, hair, .3, -10.7, 1, .9); if (o === 2) { oval(g, hair, -1.4, -7.2, .8, 2.2); oval(g, hair, 1.4, -7.2, .8, 2.2); } if (o === 3) poly(g, hair, [-1.9, -8.6, 1.9, -8.6, 1.6, -5.8, -1.6, -5.8]); g.strokeStyle = "rgba(255,214,140,.75)"; g.lineWidth = .35; g.beginPath(); g.moveTo(-3.2, -2); g.quadraticCurveTo(-3.4, -4.7, -2.2, -5.6); g.moveTo(3.2, -2); g.quadraticCurveTo(3.4, -4.7, 2.2, -5.6); g.stroke(); g.restore(); };
    [() => one(8, 13, 1, "#54253c", "#2a1526"), () => one(8, 13, .95, "#30345a", "#331a2a", 1), () => { one(6, 13, .92, "#5f2f38", "#2a1526"); one(10.3, 13, .85, "#3c3a56", "#40202c", 2); }, () => one(8, 13, .98, "#6a3a34", "#301a2a", 2), () => { one(6.4, 13, .95, "#3a2c4c", "#5d4044", 3); one(10.6, 13, .62, "#7a3440", "#2a1526"); }, () => one(8, 13, 1.02, "#33405a", "#4b3a42"), () => { one(9.4, 13, .9, "#5b2a48", "#2a1526", 1); g.fillStyle = "#2a1828"; oval(g, "#2a1828", 4.4, 11.4, 1.3, 1.7); oval(g, "#2a1828", 4.4, 9.2, 1, .9); poly(g, "#2a1828", [3.5, 9, 3.7, 7.6, 4.3, 8.5]); poly(g, "#2a1828", [4.5, 8.5, 5.1, 7.6, 5.3, 9]); },
      () => { one(9.8, 13, .98, "#2f4a58", "#33202e"); one(6.7, 13, .84, "#8a4048", "#4a2c30", 3); },
      () => { one(7.4, 13, .94, "#6b4a2e", "#c9b8b0", 1); g.fillStyle = "#6b4a2e"; g.fillRect(9.6, 8.6, 3, 1.1); oval(g, "rgba(255,200,110,.45)", 12.6, 5.6, 2, 2.4); g.fillStyle = "#f6e6c4"; g.fillRect(12.2, 6, .8, 3); oval(g, "#fff8d8", 12.6, 5.2, .45, .9); }][i]();
  };

  // the whole still place; m 0 = cold and dark, 1 = the houses warmed by all the lit windows
  const world = (g, k, w, h, m) => {
    const P = plan(w, k), r = k.rng(12), T = h - 182, nc = (c, d) => k.mix(hm(c, "#1a2048", .5 + (d || 0)), hm(c, d ? "#3a2040" : "#c8684c", d ? .4 : .16), m);
    k.sky(g, w, h, [[0, k.mix("#0b1030", "#1a1840", m)], [.28, k.mix("#1a2350", "#3a2b5c", m)], [.55, k.mix("#3a4374", "#8a5472", m)], [1, "#3a3560"]]);
    g.save(); g.translate(0, T);
    // milky band, moon
    for (let i = 0; i < w / 26; i++) { g.save(); g.translate(r() * w, 14 + r() * 40); g.scale(2.6, .6); k.glow(g, 0, 0, 12 + r() * 14, "#6a72ac", .16); g.restore(); }
    k.glow(g, P.mx, 44, 74, "#8fa4dc", .4); k.glow(g, P.mx, 44, 24, "#e8ecff", .4); oval(g, "#f6f1dc", P.mx, 44, 9, 9); g.globalAlpha = .2; oval(g, "#8f96b8", P.mx - 2.6, 41.6, 2.5, 1.9); oval(g, "#8f96b8", P.mx + 2.4, 45, 3, 2.2); oval(g, "#8f96b8", P.mx - 2, 48.4, 1.7, 1.2); g.globalAlpha = 1;
    // far roofs and a dome, seen over the low houses
    for (let j = 0; j < 2; j++) { const c = k.mix(["#323a68", "#262c55"][j], ["#694968", "#4c3656"][j], m); g.fillStyle = c; for (let x = -10; x < w; ) { const b = 13 + r() * 17, y = 61 + j * 6 + r() * 7; g.fillRect(x, y, b + .5, 60); if (r() < .6) poly(g, c, [x - 1, y + .3, x + b / 2, y - 5 - r() * 4, x + b + 1, y + .3]); g.fillRect(x + b * .7, y - 6, 2, 8); if (j) { g.fillStyle = "rgba(255,206,130," + (.35 + m * .4) + ")"; for (let i = 0; i < 2; i++) if (r() < .55) g.fillRect(x + 3 + r() * (b - 6), y + 2.5 + r() * 4, 1, 1.4); g.fillStyle = c; } x += b; } }
    // houses
    P.H.forEach((b) => {
      const { x, top } = b, bw = b.w, c = nc(b.c), sh = nc(b.c, .14), hi = k.mix("#8c9ac8", "#e8b09a", m * .8), st = k.mix("#5d587c", "#c08a7c", m);
      const slate = k.mix("#232848", "#513650", m), rf = b.low ? 14 : 9;
      // roof with chimneys
      for (const q of [.2, .78]) { const X = x + bw * q; g.fillStyle = sh; g.fillRect(X, top - rf - 8, 6, 14); g.fillStyle = st; g.fillRect(X - .7, top - rf - 9, 7.4, 1.6); g.fillStyle = hi; g.fillRect(X + (X < P.mx ? 5.3 : 0), top - rf - 7.4, .6, 8); for (const z of [.8, 3.4]) { g.fillStyle = sh; g.fillRect(X + z, top - rf - 11.6, 1.7, 2.8); } }
      poly(g, slate, [x, top, x + 4, top - rf, x + bw - 4, top - rf, x + bw, top]); g.strokeStyle = "rgba(140,155,205,.16)"; g.lineWidth = .4; for (let y = top - 2; y > top - rf; y -= 2.2) { g.beginPath(); g.moveTo(x + 2, y); g.lineTo(x + bw - 2, y); g.stroke(); }
      g.fillStyle = hi; g.globalAlpha = .75; g.fillRect(x + 4, top - rf - .4, bw - 8, .7); g.globalAlpha = 1;
      if (b.low) for (let i = 0; i < 2; i++) { const X = x + bw * (.34 + i * .34); poly(g, sh, [X - 5, top - 9, X, top - 13.6, X + 5, top - 9]); g.fillStyle = c; g.fillRect(X - 4, top - 9, 8, 8.4); g.fillStyle = "#26305a"; g.fillRect(X - 2.4, top - 7.6, 4.8, 6); g.fillStyle = st; g.fillRect(X - .25, top - 7.6, .5, 6); }
      // wall
      const q = g.createLinearGradient(0, top, 0, G); q.addColorStop(0, k.mix("#8791c0", "#ffc090", m, .13)); q.addColorStop(.5, "rgba(20,14,40,0)"); q.addColorStop(1, "rgba(14,10,34,.42)");
      g.fillStyle = c; g.fillRect(x, top, bw + .4, G - top); 
      for (let i = 0, n = bw * (G - top) / 15; i < n; i++) { const y = top + 3 + Math.floor(r() * (G - top - 4) / 1.7) * 1.7, X = x + 1 + r() * (bw - 5); g.fillStyle = r() < .55 ? "rgba(20,12,36,.17)" : k.mix("#a7a3cc", "#ffc79c", m, .13); g.fillRect(X, y, 2.8, 1.1); }
      g.fillStyle = q; g.fillRect(x, top, bw + .4, G - top);
      // cornice, bands, plinth, corner shade
      g.fillStyle = "rgba(12,8,28,.36)"; g.fillRect(x, top + 2.6, bw, 1.8); g.fillStyle = st; g.fillRect(x - .8, top - .6, bw + 1.6, 3); g.fillStyle = hi; g.fillRect(x - .8, top - .8, bw + 1.6, .7); g.fillStyle = sh; for (let X = x + 1; X < x + bw - 1; X += 3) g.fillRect(X, top + 1.1, 1.3, 1.3);
      g.fillStyle = st; g.globalAlpha = .7; g.fillRect(x, 124, bw, 1.4); g.globalAlpha = 1; g.fillStyle = "rgba(12,8,28,.3)"; g.fillRect(x, 125.4, bw, 1); g.fillStyle = sh; g.fillRect(x, 145, bw + .4, 5.4); g.fillStyle = "rgba(12,8,28,.4)"; g.fillRect(x, top, 1.6, G - top);
      // drainpipe
      g.fillStyle = k.mix("#1d2040", "#4b2d40", m); g.fillRect(x + bw - 3, top + 2, 1.7, G - top - 3); g.fillStyle = "rgba(160,175,225,.4)"; g.fillRect(x + bw - 3, top + 2, .4, G - top - 3); g.fillStyle = st; for (let y = top + 14; y < G; y += 22) g.fillRect(x + bw - 3.5, y, 2.7, 1);
      // ground floor: door or archway, small windows
      const dx = b.focal ? x + 20 : x + bw * .5, arch = b.arch || b.low;
      if (arch) { g.fillStyle = st; g.beginPath(); g.arc(dx, 137, 9.6, Math.PI, 0); g.lineTo(dx + 9.6, G); g.lineTo(dx - 9.6, G); g.fill(); g.fillStyle = "#0f1128"; g.beginPath(); g.arc(dx, 137, 7.8, Math.PI, 0); g.lineTo(dx + 7.8, G); g.lineTo(dx - 7.8, G); g.fill(); const e = g.createLinearGradient(0, 134, 0, G); e.addColorStop(0, "rgba(255,180,100,0)"); e.addColorStop(1, "rgba(255,180,100," + (.16 + .3 * m) + ")"); g.fillStyle = e; g.fillRect(dx - 4, 134, 8, 16); }
      else { g.fillStyle = st; g.fillRect(dx - 6.4, 127.5, 12.8, 22.5); g.fillStyle = k.mix("#1c3048", "#3f5058", m); g.fillRect(dx - 5, 129, 10, 21); g.fillStyle = "rgba(10,10,30,.4)"; for (const s of [-4.2, .6]) { g.fillRect(dx + s, 136, 3.6, 5); g.fillRect(dx + s, 143, 3.6, 5); } g.fillStyle = k.mix("#35436b", "#f0b468", m); g.fillRect(dx - 4.2, 130, 8.4, 4); g.fillStyle = "#c9a56a"; g.fillRect(dx + 3.2, 141.5, .9, .9); g.fillStyle = st; g.fillRect(dx - 8, 149, 16, 2.4); }
      for (const s of [-1, 1]) { const X = dx + s * bw * (b.focal ? .32 : .32); if (X < x + 9 || X > x + bw - 9) continue; g.fillStyle = st; g.fillRect(X - 5.4, 129.4, 10.8, 10.6); g.fillStyle = "#1b2245"; g.fillRect(X - 4.4, 130.4, 8.8, 8.4); g.fillStyle = "rgba(160,185,230,.2)"; poly(g, "rgba(160,185,230,.16)", [X, 130.4, X + 3, 130.4, X - 1, 138.8, X - 4, 138.8]); g.fillStyle = k.mix("#403a58", "#8c5a56", m); for (let z = -3.2; z < 4; z += 2.1) g.fillRect(X + z, 130.4, .6, 8.4); }
    });
    // ivy on the house beside the focal one
    { const b = P.H.find((z) => z.x > P.fx && !z.low) || P.H[0]; for (let i = 0; i < 520; i++) { const f = Math.pow(r(), .8), y = G - f * 88, X = b.x + 2 + Math.pow(r(), 1.7) * (15 - f * 7) + Math.sin(y * .13) * 2; oval(g, k.mix(["#1c3040", "#294650", "#365a5c"][i % 3], ["#33443f", "#56604a", "#7a7a50"][i % 3], m), X, y, 1.5, 1, r() * 3); } }
    // windows, dark
    const wins = (wing) => P.W.forEach((v) => { if (!!v.wing !== wing) return; g.save(); g.transform(v.a, v.b, 0, v.d, v.x, v.y); pane(g, k, m);
      if (v.sty === 1) for (const s of [-1, 1]) { const c = ["#3d6468", "#6a7a5a", "#5a5a8a"][v.hue], a = k.mix(hm(c, "#1a2048", .45), hm(c, "#c8684c", .2), m); g.fillStyle = "rgba(10,8,26,.35)"; g.fillRect(s > 0 ? 5.9 : -9.3, .4, 3.8, 16); g.fillStyle = a; g.fillRect(s > 0 ? 5.7 : -9.3, -.4, 3.6, 16); g.fillStyle = "rgba(10,8,26,.32)"; for (let y = .8; y < 15; y += 1.3) if (Math.abs(y - 7.3) > .7) g.fillRect(s > 0 ? 6.3 : -8.7, y, 2.4, .5); g.fillStyle = k.mix("#98a6d4", "#ffcaa0", m, .5); g.fillRect(s > 0 ? 5.7 : -9.3, -.4, 3.6, .4); }
      if (v.sty === 2) { const a = k.mix("#8d8296", "#dba78c", m); poly(g, a, [-7.6, -2.2, 0, -5.4, 7.6, -2.2]); poly(g, k.mix("#4a4468", "#96564e", m), [-5, -2.7, 0, -4.7, 5, -2.7]); g.fillStyle = "rgba(10,8,26,.3)"; g.fillRect(-7, -1.2, 14, .8); }
      if (v.ph < .42 && !wing) { g.fillStyle = k.mix("#59405a", "#a45a48", m); g.fillRect(-4.6, 17, 9.2, 2.4); for (let i = 0; i < 9; i++) { oval(g, i % 3 ? k.mix("#2b4a50", "#54704e", m) : k.mix("#a0526c", "#e8707a", m), -4.4 + i * 1.1, 17 + (i % 2) * .9, .95, .85); } } g.restore(); });
    wins(false);
    // ground: worn cobbles, damp in the middle
    { const q = g.createLinearGradient(0, G, 0, 182); q.addColorStop(0, k.mix("#20264a", "#70455a", m)); q.addColorStop(1, k.mix("#141735", "#3a2848", m)); g.fillStyle = q; g.fillRect(0, G, w, 40); let y = G + .6, d = 1; while (y < 183) { const cw = 3 + (y - G) * .16; for (let x = -r() * cw; x < w; x += cw * (.85 + r() * .3)) { const a = r(); g.fillStyle = a < .5 ? "rgba(8,8,26," + (.1 + a * .3) + ")" : k.mix("#8d9acb", "#ffb988", m, .06 + (a - .5) * .28); g.beginPath(); g.ellipse(x, y + d * .5, cw * .43, d * .42, 0, 0, 7); g.fill(); } y += d; d *= 1.09; }
      const e = g.createLinearGradient(0, G, 0, G + 6); e.addColorStop(0, "rgba(8,6,24,.55)"); e.addColorStop(1, "rgba(8,6,24,0)"); g.fillStyle = e; g.fillRect(0, G, w, 6);
      for (let i = 0; i * 235 + P.cx + 28 < w - 50; i++) { const X = P.cx + 28 + i * 235, Y = 169 - (i % 2) * 4; oval(g, k.mix("#33406f", "#a86a68", m), X, Y, 23, 3); oval(g, k.mix("#46568a", "#d99070", m), X + 2, Y + .3, 19, 2.2); g.fillStyle = "rgba(245,236,205,.55)"; if (!i) { g.fillRect(X - 3, Y - 1, 8, .7); g.fillRect(X - 1, Y + .3, 5, .6); g.fillRect(X - 2, Y + 1.4, 6, .5); } } }
    // side wings in perspective; the left one catches the moon
    for (const s of [0, 1]) { g.save(); const X = (v) => s ? w - v : v, c = k.mix(s ? "#2c2444" : "#3f3357", s ? "#6d3d4c" : "#824c54", m), Y = (y, v) => EYE + (y - EYE) * (1 + .5 * (1 - v / WG)); poly(g, c, [X(-1), -20, X(WG), -20, X(WG), G, X(-1), Y(G, 0) + .4]); g.beginPath(); g.moveTo(X(-1), -20); g.lineTo(X(WG), -20); g.lineTo(X(WG), G); g.lineTo(X(-1), Y(G, 0)); g.clip();
      g.lineWidth = .5; for (let i = 0; i < 520; i++) { const y0 = -4 + Math.floor(r() * 90) * 1.7, v = r() * WG, a = r(); g.strokeStyle = a < .5 ? "rgba(14,8,30,.3)" : k.mix("#98a0d0", "#ffc49a", m, s ? .1 : .2); g.lineWidth = 1; g.beginPath(); g.moveTo(X(v), Y(y0, v)); g.lineTo(X(v + 2.2), Y(y0, v + 2.2)); g.stroke(); }
      for (const y0 of [124, 50]) poly(g, k.mix("#5a5578", "#b57f76", m), [X(0), Y(y0, 0), X(WG), Y(y0, WG), X(WG), Y(y0 + 1.5, WG), X(0), Y(y0 + 1.5, 0)]);
      poly(g, k.mix("#151a38", "#3e2c40", m), [X(18), Y(129, 18), X(29), Y(129, 29), X(29), Y(G, 29), X(18), Y(G, 18)]); poly(g, k.mix("#2d3358", "#c88452", m), [X(19.4), Y(130.5, 19.4), X(27.6), Y(130.5, 27.6), X(27.6), Y(134, 27.6), X(19.4), Y(134, 19.4)]);
      const e = g.createLinearGradient(X(0), 0, X(WG), 0); e.addColorStop(0, "rgba(9,8,26,.62)"); e.addColorStop(.7, "rgba(9,8,26,.1)"); e.addColorStop(1, "rgba(9,8,26,.25)"); g.fillStyle = e; g.fillRect(s ? w - WG : 0, -20, WG, 220); g.restore(); g.fillStyle = k.mix("#1c1f40", "#472c40", m); g.fillRect(X(WG) - (s ? 0 : 1.6), -20, 1.6, G + 20); }
    wins(true);
    balcony(g, k, P, m); props(g, k, P, m, r, w);
    g.restore();
  };
  // French door and iron balcony of the lonely window; closed parts only
  const balcony = (g, k, P, m) => { const x = P.cx, st = k.mix("#7a7192", "#d9a088", m); g.fillStyle = st; g.fillRect(x - 9.6, 69.4, 19.2, 2); g.fillRect(x - 8.6, 71, 17.2, 26); g.fillStyle = "rgba(10,8,26,.35)"; g.fillRect(x - 14, 100, 30, 2.4); g.fillStyle = st; g.fillRect(x - 16, 97, 32, 2.6); g.fillStyle = "#c4cdf0"; g.fillRect(x - 16, 96.8, 32, .5); for (const s of [-12, 11]) poly(g, st, [x + s - 1, 99.6, x + s + 2, 99.6, x + s + .8, 103.6, x + s, 103.6]); };
  const tree = (g, k, m, seed) => { const x = 40, y = 78, r = k.rng(seed), ink = k.mix("#11142e", "#2c1c32", m); oval(g, "rgba(7,6,22,.5)", x - 5, y, 17, 2.2); g.strokeStyle = ink; g.lineCap = "round"; const br = (X, Y, a, l, wd) => { const x2 = X + Math.cos(a) * l, y2 = Y + Math.sin(a) * l; g.lineWidth = wd; g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X + Math.cos(a + .2) * l * .5, Y + Math.sin(a + .2) * l * .5, x2, y2); g.stroke(); if (wd > .8) { br(x2, y2, a - .3 - r() * .4, l * .76, wd * .64); br(x2, y2, a + .3 + r() * .4, l * .76, wd * .64); } else for (let i = 0; i < 9; i++) { const d = r(); oval(g, d < .45 ? k.mix("#1d3346", "#3c4640", m) : d < .8 ? k.mix("#2d4c5c", "#6d6848", m) : k.mix("#5b7e90", "#d8a45c", m), x2 + (r() - .5) * 11, y2 + (r() - .5) * 8, 1.7, 1, r() * 3); } }; br(x, y, -1.62, 21, 3.4); poly(g, ink, [x - 3, y + .5, x - 1.4, y - 7, x + 1.5, y - 7, x + 3, y + .5]); g.lineCap = "butt"; };
  const props = (g, k, P, m, r, w) => {
    const ink = k.mix("#11142e", "#2c1c32", m), rim = k.mix("#7f8dc0", "#ffc18a", m), sh = (x, y, a, b) => oval(g, "rgba(7,6,22,.5)", x, y, a, b);
    // bicycle against the wall
    const bike = (x, y) => { sh(x + 1, y + .3, 13, 1.3); g.strokeStyle = ink; g.lineWidth = 1; for (const s of [-7, 7]) { g.beginPath(); g.arc(x + s, y - 5, 4.8, 0, 7); g.stroke(); } g.strokeStyle = rim; g.lineWidth = .35; for (const s of [-7, 7]) { g.beginPath(); g.arc(x + s, y - 5, 5.2, 3.6, 5.9); g.stroke(); } g.strokeStyle = k.mix("#a85a68", "#e07a62", m); g.lineWidth = .95; g.beginPath(); g.moveTo(x - 7, y - 5); g.lineTo(x - 3.6, y - 11); g.lineTo(x + 4.6, y - 11.4); g.lineTo(x - .6, y - 4.8); g.closePath(); g.moveTo(x - 4.2, y - 12.6); g.lineTo(x - .6, y - 4.8); g.moveTo(x + 7, y - 5); g.lineTo(x + 4.2, y - 13.6); g.stroke(); g.strokeStyle = ink; g.beginPath(); g.moveTo(x + 2.4, y - 13.8); g.lineTo(x + 5.6, y - 13.8); g.moveTo(x - 6, y - 13); g.lineTo(x - 2.4, y - 13); g.stroke(); };
    const bench = (x, y) => { sh(x, y + .4, 14, 1.4); g.fillStyle = ink; for (const s of [-10, 9]) { g.fillRect(x + s, y - 12, 1.2, 12); g.fillRect(x + s * .8, y - 5, 1.2, 5.6); } for (const z of [12, 9.4]) { g.fillStyle = k.mix("#4a4266", "#96604e", m); g.fillRect(x - 13, y - z, 26, 1.7); g.fillStyle = rim; g.globalAlpha = .6; g.fillRect(x - 13, y - z, 26, .4); g.globalAlpha = 1; } g.fillStyle = k.mix("#575078", "#b0755a", m); g.fillRect(x - 13, y - 6, 26, 1.5); };
    const pump = (x, y) => { sh(x + 3, y + .3, 11, 1.6); g.fillStyle = ink; g.fillRect(x - 1.6, y - 17, 3.4, 17); oval(g, ink, x, y - 17, 2.6, 2); g.fillRect(x, y - 13, 6, 1.4); g.fillRect(x + 5, y - 13, 1.3, 3); g.strokeStyle = ink; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y - 15); g.quadraticCurveTo(x - 6, y - 15, x - 7, y - 7); g.stroke(); g.fillStyle = rim; g.fillRect(x + 1.2, y - 16, .5, 15); poly(g, k.mix("#4a5680", "#a88074", m), [x + 2.6, y - 5, x + 9, y - 5, x + 8.2, y, x + 3.4, y]); };
    bike(P.cx + 22, 153); bench(P.tree - 34 + (w < 500 ? 4 : 0), 157);
    if (w >= 500) { pump(P.P[2] + 42, 163); bench(P.P[0] + 48, 157); bike(P.P[1] + 112, 153); }
    // poles for the washing
    P.P.forEach((x) => { sh(x - 5, 170, 8, 1.2); g.fillStyle = ink; g.fillRect(x - 1.1, 111, 2.2, 59); g.fillStyle = rim; g.globalAlpha = .7; g.fillRect(x + .7, 112, .5, 57); g.globalAlpha = 1; g.fillStyle = ink; g.fillRect(x - 5, 113.4, 10, 1.6); });
    // near corners: tubs with plants, almost black
    for (const s of [0, 1]) { const x = s ? w - 20 : 17; sh(x, 178, 18, 2.4); poly(g, k.mix("#1b1a36", "#40263a", m), [x - 11, 164, x + 11, 164, x + 9, 179, x - 9, 179]); g.fillStyle = rim; g.globalAlpha = .45; g.fillRect(x - 11.6, 163.4, 23.2, .7); g.globalAlpha = 1; g.strokeStyle = k.mix("#101a30", "#26262f", m); for (let i = 0; i < 26; i++) { const a = -2.7 + r() * 2.2, l = 9 + r() * 13; g.lineWidth = 1.3; g.beginPath(); g.moveTo(x + (r() - .5) * 12, 164); const X = x + Math.cos(a) * l, Y = 164 + Math.sin(a) * l; g.quadraticCurveTo(x, 164 - l * .6, X, Y); g.stroke(); oval(g, i % 5 ? k.mix("#17273e", "#35382f", m) : k.mix("#7a4664", "#d4626c", m), X, Y, 2, 1.3, a); } }
  };
  const CLOTH = [
    [15, 17, (g) => { poly(g, "#d9cfd2", [0, 0, 15, 0, 15, 17, 0, 17]); g.fillStyle = "#b46a70"; g.fillRect(0, 13, 15, 1); g.fillRect(0, 14.8, 15, .5); g.fillStyle = "rgba(70,60,110,.2)"; g.fillRect(3, 0, 1.6, 17); g.fillRect(9.4, 0, 2.2, 17); }],
    [11, 12, (g) => { poly(g, "#a9545c", [2.4, 0, 8.6, 0, 11, 5, 9, 6, 8.4, 4.4, 8.4, 12, 2.6, 12, 2.6, 4.4, 2, 6, 0, 5]); g.fillStyle = "rgba(255,220,180,.3)"; g.fillRect(5.3, 0, .4, 12); }],
    [8, 14, (g) => poly(g, "#4b5a86", [.6, 0, 7.4, 0, 8, 14, 4.9, 14, 4, 4.4, 3.1, 14, 0, 14])],
    [10, 15, (g) => { poly(g, "#e0b078", [3, 0, 7, 0, 7, 5, 10, 15, 0, 15, 3, 5]); g.fillStyle = "#b5744e"; g.fillRect(2.8, 5, 4.4, .8); }],
    [7, 5, (g) => { for (const x of [0, 4]) poly(g, "#c98a9a", [x, 0, x + 1.6, 0, x + 1.6, 3, x + 3, 4, x + 2.6, 5, x, 4.8]); }]];

  const build = (w, h, q, k) => { const sq = Math.max(2, q) * 1.25;
    const c = document.createElement("canvas"), sg = c.getContext("2d"); c.width = Math.ceil(w); c.height = 200; sg.translate(0, 40); sg.globalCompositeOperation = "lighter";
    return { w, h, q, sum: { c, g: sg, n: 0 }, warm: make(w, h, q, (g) => world(g, k, w, h, 1)),
      win: [0, 1].map((o) => ROOM.map((_, i) => make(20, 19, sq, (g) => { g.translate(10, 1.5); litPane(g, k, i, 10, 15.4, !o); }))),
      big: make(24, 28, sq, (g) => { g.translate(12, 1.5); litPane(g, k, 0, 14, 25, true); }),
      folk: [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => make(16, 13, sq, (g) => folk(g, i))),
      tree: [5, 23].map((n) => [0, 1].map((m) => make(80, 82, q, (g) => tree(g, k, m, n)))),
      halo: make(64, 64, 1, (g) => k.glow(g, 32, 32, 32, "#ff9c50", .62, false)),
      mote: make(8, 8, 4, (g) => k.glow(g, 4, 4, 4, "#ffd890", 1, false)),
      puff: make(40, 40, 1, (g) => k.glow(g, 20, 20, 20, "#a9aed2", .5, false)),
      cloth: CLOTH.map((c) => make(c[0], c[1], sq, c[2])) }; };

  // a small standing figure, feet at 0,0, about 17 high. bow 1 = leaning on the rail, lift = arm raised, step = stride
  const person = (g, c, c2, bow, sway, lift, step) => {
    const X = sway + bow * 2.2, Y = -14.6 + bow * 1.6; g.lineCap = "round"; g.strokeStyle = c2; g.lineWidth = 1.7; g.beginPath(); g.moveTo(-.7, -7); g.lineTo(-.9 - step * 2, 0); g.moveTo(.7, -7); g.lineTo(.9 + step * 2, 0); g.stroke();
    g.fillStyle = c; g.beginPath(); g.moveTo(-2.3, -5); g.quadraticCurveTo(-2.6 + X * .5, -10, -2 + X * .8, -12 + bow); g.quadraticCurveTo(X * .9, -13.4 + bow, 2 + X * .8, -12 + bow); g.quadraticCurveTo(2.7 + X * .5, -9, 2.4, -5); g.fill();
    g.strokeStyle = c; g.lineWidth = 1.2; g.beginPath(); g.moveTo(1.8 + X * .8, -11.2 + bow); g.lineTo(3.4 + X * .8 + lift, -8.6 - lift * 4.6); g.lineTo(3.6 + bow * 1.6 + lift * 2, -7.4 - lift * 8.6); g.moveTo(-1.8 + X * .8, -11.2 + bow); g.lineTo(-3 + X * .7, -8.4); g.lineTo(-2.4 + bow * 5, -6.8 - bow * .6); g.stroke();
    oval(g, "#6b3338", X, Y - .2, 1.55, 1.9, bow * .4); oval(g, "#2a1526", X - .2, Y - .8, 1.75, 1.5, bow * .4); g.lineCap = "butt"; };

  SC["somebody-to-love"] = {
    cd: "queen-greatest-hits", song: /^somebody to love/i,
    back(g, W, H, u, k) { g.save(); g.scale(u, u); world(g, k, W / u, H / u, 0); g.restore(); },
    move(g, W, H, u, k, t, p) {
      g.save(); g.scale(u, u);
      const w = W / u, h = H / u, q = Math.min(5, g.getTransform().a || 2 * u); if (!S || S.w !== w || S.h !== h || Math.abs(S.q - q) > .01) S = build(w, h, q, k);
      const P = plan(w, k), all = k.ease((p - .08) / .78), full = k.ease((p - .7) / .2), T = h - 182;
      g.globalAlpha = all * .82; if (all > .004) g.drawImage(S.warm, 0, 0, w, h);
      g.translate(0, T);
      // stars, thin cloud over the moon, chimney smoke
      g.fillStyle = "#e6ebff"; for (const [x, y, i] of P.stars) { g.globalAlpha = .4 + .3 * Math.sin(t * (.6 + i % 5 * .2) + i * 2); const z = i % 6 ? .7 : 1.1; g.fillRect(x, y, z, z); }
      for (let i = 0; i < 4; i++) { const f = mod(t * .006 + i * .25), x = P.mx - 90 + f * 180; g.globalAlpha = Math.sin(f * Math.PI) * .42; g.drawImage(S.puff, x - 34, 38 + (i % 2) * 8, 68, 11); }
      P.H.forEach((b, n) => { if (n % 2) return; const x = b.x + b.w * .2 + 2, y = b.top - (b.low ? 26 : 21); for (let i = 0; i < 5; i++) { const f = mod(t * .055 + i / 5 + n * .13), z = 3 + f * 13; g.globalAlpha = .5 * (1 - f) * Math.min(1, f * 8); g.drawImage(S.puff, x + f * f * 20 + Math.sin(f * 5 + t * .4) * 1.4 - z / 2, y - f * 24 - z / 2, z, z); } });
      // glow on the bricks, then the lit windows, then their people
      const n = P.W.length; g.globalCompositeOperation = "lighter";
      const hum = .84 + .16 * Math.sin(t * BAR * 2), hal = (c, v, a) => { c.globalAlpha = a * v.lv * .5; c.drawImage(S.halo, v.x - 20 * v.a, v.y - 13, 40 * v.a, 42 * v.d); };
      // glows that no longer change are kept together on one small canvas
      let m = 0; while (m < n && p >= P.W[m].on + .014) m++;
      if (m < S.sum.n) { S.sum.g.clearRect(0, -40, w, 240); S.sum.n = 0; }
      while (S.sum.n < m) hal(S.sum.g, P.W[S.sum.n++], 1);
      if (m) { g.globalAlpha = hum; g.drawImage(S.sum.c, 0, -40, S.sum.c.width, 200); }
      for (let i = m; i < n; i++) { const v = P.W[i], a = k.ease((p - v.on) / .014); if (a <= 0) break; hal(g, v, a * hum); }
      g.globalAlpha = .75 + .08 * Math.sin(t * BAR * 2); g.drawImage(S.halo, P.cx - 34, 50, 68, 72);
      // the lit walls warm the cobbles
      if (all > .02) for (let x = WG + 40, i = 0; x < w - WG; x += 74, i++) { g.globalAlpha = k.ease((p - .12 - .5 * Math.abs(x - P.cx) / w) / .4) * (.3 + .05 * Math.sin(t * BAR + i)); g.drawImage(S.halo, x - 62, 141, 124, 38); }
      g.globalAlpha = .34 + .25 * full; g.drawImage(S.halo, P.cx - 40, 148, 84, 30);
      g.globalCompositeOperation = "source-over";
      for (let i = 0; i < n; i++) { const v = P.W[i], a = k.ease((p - v.on) / .014); if (a <= 0) break; const up = k.ease((p - v.on - .012) / .012);
        g.save(); g.transform(v.a, v.b, 0, v.d, v.x, v.y); g.globalAlpha = a; g.drawImage(S.win[v.sty ? 1 : 0][v.st], -10, -1.5, 20, 19);
        if (up > .02 && v.who >= 0) { const c = S.folk[v.who], sw = Math.sin(t * BAR + v.ph * .7) * (.35 + full * .75), hop = Math.abs(Math.cos(t * BAR + v.ph * .7)) * full * .7, vis = Math.min(1, up * (.94 + hop * .08)); g.globalAlpha = 1; g.transform(v.sz, 0, -sw * .1, v.sz, 0, 15.4); g.drawImage(c, 0, 0, c.width, Math.max(1, c.height * vis), -8 + v.dx * .4, -13 * vis, 16, 13 * vis);
          if (v.arm && full > .01) { const X = v.dx * .4, w1 = Math.sin(t * BAR * 2 + v.ph * 3) * .5 * full; g.strokeStyle = ARM[v.who]; g.lineWidth = 1.25; g.lineCap = g.lineJoin = "round"; g.beginPath(); const kd = Math.floor(v.ph * 37) % 3, wide = 1.3 + 1.9 * v.ph; for (const s of [-1, 1]) { if (kd < 2 && s === (kd ? 1 : -1)) continue; g.moveTo(X + s * 2.4, -4.5); g.lineTo(X + s * (2.8 + 1.5 * full), -4 - 1.7 * full); g.lineTo(X + s * (2.6 + wide * full) + w1, -3 - (6.2 + 1.9 * v.ph) * full); } g.stroke(); } }
        g.restore(); }
      // the first window: always awake
      g.globalAlpha = 1; g.drawImage(S.big, P.cx - 12, 70.5, 24, 28);
      const bow = 1 - k.ease((p - .3) / .3), sw = Math.sin(t * BAR) * (.3 + .8 * k.ease((p - .35) / .3)), hail = k.ease((p - .9) / .03);
      g.save(); g.translate(P.cx - 1, 97); g.scale(1.12, 1.12); person(g, "#43203c", "#251730", bow, sw, hail * (.85 + .15 * Math.sin(t * 3)), 0); g.restore();
      g.fillStyle = "#15132c"; const X = P.cx; g.fillRect(X - 15.6, 89, 31.2, 1); g.fillRect(X - 15.6, 95.4, 31.2, .7); for (let i = 0; i <= 14; i++) g.fillRect(X - 15.4 + i * 2.17, 89, .5, 8); g.fillStyle = "#ffcf8c"; g.fillRect(X - 9, 88.8, 18, .4);
      for (const s of [-12.6, 12.4]) { g.fillStyle = "#a45648"; g.fillRect(X + s - 2, 93.4, 4, 3.4); for (let i = 0; i < 5; i++) oval(g, i % 2 ? "#e07a78" : "#4c6a58", X + s - 2 + i, 92.6 - (i % 2) * 1.4 + Math.sin(t * 1.3 + i) * .15, 1.2, 1); }
      g.globalAlpha = 1; for (let i = 0; i < (w < 500 ? 1 : 2); i++) { const x = i ? P.P[0] - 38 : P.tree, y = 159 - i, s = Math.sin(t * .7 + i) * .012; g.save(); g.transform(1, 0, s, 1, x, y); g.drawImage(S.tree[i][0], -40, -78, 80, 82); g.globalAlpha = all * .9; g.drawImage(S.tree[i][1], -40, -78, 80, 82); g.restore(); }
      // washing between the walls and the poles
      const E = [WG - 5, ...P.P, w - WG + 5]; for (let j = 0; j < E.length - 1; j++) { const a = E[j], b = E[j + 1], d = b - a, sag = Math.min(9, d * .06), Y = (f) => 114 + sag * 4 * f * (1 - f); g.strokeStyle = k.mix("#a9b1d6", "#ffd9a8", all, .75); g.lineWidth = .5; g.beginPath(); g.moveTo(a, 114); g.quadraticCurveTo((a + b) / 2, 114 + sag * 2, b, 114); g.stroke();
        let x = a + 13, i = j * 2; while (x < b - 20) { const c = (i * 3 + j) % 5, z = CLOTH[c]; if (x + z[0] > b - 7) break; if (i % 6 !== 5) { const f = (x + z[0] / 2 - a) / d, wd = Math.sin(t * 1.15 - x * .035) * .1 + Math.sin(t * 2.3 + x * .3) * .035; g.save(); g.translate(x, Y(f) - .2); g.transform(1, (Y(f + .02) - Y(f - .02)) / (.04 * d), wd, 1 - Math.abs(wd) * .3, 0, 0); g.drawImage(S.cloth[c], 0, 0, z[0], z[1]); g.fillStyle = "#d9b98c"; g.fillRect(.8, -.9, .7, 1.9); g.fillRect(z[0] - 1.5, -.9, .7, 1.9); g.restore(); } x += z[0] + 5 + (i * 7) % 5; i++; } }
      // late on somebody walks in through the arch with a lantern and stops under the balcony
      const go = (p - .8) / .05; if (go > 0) { const e = k.cl(go, 0, 1), f = e < .85 ? e * 1.081 : .919 + .081 * (1 - Math.pow(1 - (e - .85) / .15, 2)), x = P.door - 82 * f, y = 151.5 + 11 * k.ease(f * 1.6), st = Math.sin(82 * f * .6) * (1 - k.ease((go - .88) / .12)), z = 1.08 + .14 * k.ease(f * 1.6); g.globalAlpha = k.ease(go * 8); const al = g.globalAlpha;
        oval(g, "rgba(8,6,22,.5)", x + 1, y + .3, 6, 1.1); g.globalCompositeOperation = "lighter"; g.globalAlpha = al * .8; g.drawImage(S.halo, x - 24, y - 7, 40, 14); g.drawImage(S.halo, x - 20, y - 23, 30, 30); g.globalCompositeOperation = "source-over"; g.globalAlpha = al;
        g.save(); g.translate(x, y); g.scale(-z, z); person(g, "#35406a", "#1b1a34", 0, Math.sin(t * BAR) * .4, 0, st); g.fillStyle = "#2a1c26"; g.fillRect(2.7, -7.4, 1.9, .6); g.fillStyle = "#fff0b8"; g.fillRect(2.8, -6.8, 1.7, 2.4); g.fillStyle = "#2a1c26"; g.fillRect(2.7, -4.4, 1.9, .5); g.restore(); }
      // sparks of light rise like the voices
      if (all > .05) { g.globalCompositeOperation = "lighter"; const c = Math.round(w / 15); for (let i = 0; i < c; i++) { const f = mod(t * (.035 + i % 4 * .007) + i * .618), x = WG + (i * 97.3) % (w - 2 * WG) + Math.sin(t * .5 + i * 1.7) * 5, z = 2 + i % 3; g.globalAlpha = k.cl(all * .85 * Math.sin(f * Math.PI), 0, 1); g.drawImage(S.mote, x - z / 2, 132 - f * 112, z, z); } g.globalCompositeOperation = "source-over"; }
      g.restore();
    }
  };
}
