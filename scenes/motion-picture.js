// Original drawing; no cover art, logos, characters or lyrics.
{
  // lengths are in units of u; the scene scales the canvas first. Heights are counted from the bottom edge.
  let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const SW = 53, ST = 98, SB = 55, EDGE = 84;                       // screen half width, top, bottom; edge of the stage arch
  const near = (d) => 1 + Math.max(0, Math.abs(d) - EDGE) / 250;     // the side walls sweep round towards us
  // palettes: 0 lamp light, 1 film light, 2 star light
  const PAL = [
    { wall: ["#1c0c14", "#3a1822"], pan: "#4c202a", dk: "#12070d", gold: "#a87c42", goldD: "#5c3c26", hi: "#e8bd78", red: "#7a1d2c", redD: "#350c18", redH: "#b8404a", floor: ["#2a0e18", "#12060c"], seat: "#4c1420", seatD: "#1d0810", rim: "#e39a88", ri: .62, reach: 200 },
    { wall: ["#141220", "#393044"], pan: "#4b3c52", dk: "#0d0a14", gold: "#a8977c", goldD: "#574a48", hi: "#f1ead6", red: "#7c2a3c", redD: "#351424", redH: "#cf8a94", floor: ["#4a3442", "#140b14"], seat: "#5a2030", seatD: "#1e0c17", rim: "#f1e9ea", ri: 1, reach: 330 },
    { wall: ["#101834", "#29335a"], pan: "#37416a", dk: "#0a1024", gold: "#8b8a90", goldD: "#3f466a", hi: "#dbe2ee", red: "#5a2442", redD: "#26163a", redH: "#a37c9c", floor: ["#33375c", "#0d1024"], seat: "#45203c", seatD: "#160f24", rim: "#c9d6f2", ri: .82, reach: 420 }];
  const ROWS = [5, 6, 7.2, 8.7, 10.5, 12.7, 15.4, 18.8].map((z, i) => ({ z, y: [48, 45, 41.2, 36.8, 31.4, 25, 17.4, 8.6][i], i }));
  const lift = (r, d) => r.z * .8 * Math.pow(d / (r.z * 22), 2);
  const aisle = (j) => { const a = Math.abs(j + .5); return (a > 7 && a < 9) || (a > 22 && a < 24); };

  // the back of one velvet seat, feet at 0, top at -1.2
  const seat = (g, k, z, c, lit) => {
    const w = z * .45, tp = -z * 1.16, body = (o) => { g.beginPath(); g.moveTo(-w + o, z * .3); g.lineTo(-w * .98 + o, tp + z * .3 + o); g.bezierCurveTo(-w * .95 + o, tp + z * .05 + o, -w * .5, tp + o, 0, tp + o); g.bezierCurveTo(w * .5, tp + o, w * .95 - o, tp + z * .05 + o, w * .98 - o, tp + z * .3 + o); g.lineTo(w - o, z * .3); g.closePath(); g.fill(); };
    if (lit) { const e = g.createLinearGradient(0, tp, 0, tp + z * .5); e.addColorStop(0, c.rim); e.addColorStop(.35, k.mix(c.rim, c.redH, .6, .85)); e.addColorStop(1, k.col(c.redH, 0)); g.fillStyle = e; body(0); g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000"; const o = Math.max(.45, z * .045); g.globalAlpha = .9; body(o); g.globalCompositeOperation = "source-over"; const f = g.createLinearGradient(0, tp, 0, tp + z * .62); f.addColorStop(0, k.col(c.redH, .5)); f.addColorStop(1, k.col(c.redH, 0)); g.globalAlpha = .7; g.fillStyle = f; body(o); return; }
    g.fillStyle = c.goldD; for (const s of [-1, 1]) g.fillRect(s * z * .5 - z * .05, -z * .45, z * .1, z * .7);
    const e = g.createLinearGradient(0, tp, 0, z * .1); e.addColorStop(0, c.seat); e.addColorStop(1, c.seatD); g.fillStyle = e; body(0);
    if (z > 8) { g.strokeStyle = k.col(c.dk, .55); g.lineWidth = z * .03; g.beginPath(); for (const x of [-.22, 0, .22]) { g.moveTo(x * z, tp + z * .22 + Math.abs(x) * z * .2); g.lineTo(x * z * .92, z * .1); } g.stroke(); g.fillStyle = c.goldD; g.fillRect(-w * .3, -z * .12, w * .6, z * .05); }
  };

  const sky = (g, k, s) => {
    const { w, h, cx } = s, r = k.rng(12);
    k.sky(g, w, h, [[0, "#070b20"], [(h - 108) / h, "#0d1738"], [(h - 78) / h, "#1c2f60"], [(h - 50) / h, "#46608f"], [1, "#46608f"]]);
    g.save(); g.translate(cx + 120, h - 92); g.rotate(-.2 * Math.min(1, 460 / w));           // the milky way, low across the hall
    for (let i = 0; i < w * .22; i++) { const x = (r() - .5) * w * 1.7, y = (r() + r() + r() - 1.5) * 20; g.save(); g.translate(x, y); g.scale(1.9, .6); k.glow(g, 0, 0, 8 + r() * 15, ["#8fa6de", "#b9a5cf", "#6f8dd0"][i % 3], .2); g.restore(); }
    for (let i = 0; i < w * .9; i++) { g.globalAlpha = .2 + r() * .45; g.fillStyle = "#dfe8ff"; g.fillRect((r() - .5) * w * 1.7, (r() + r() + r() - 1.5) * 19, .5, .5); }
    g.restore(); g.fillStyle = "#eef3ff";
    for (let i = 0; i < w * .75; i++) { const y = h - 125 + 72 * r(), a = r(); g.globalAlpha = (.25 + a * .6) * k.cl((h - 46 - y) / 30, 0, 1); g.beginPath(); g.arc(r() * w, y, .28 + a * a * .5, 0, 7); g.fill(); } g.globalAlpha = 1;
  };

  // side walls: arches with a carved box in each, pilasters and lamps between them
  const walls = (g, k, s, c, m) => {
    const { w, h, cx } = s, hy = h - 62;
    for (const d of [-1, 1]) {
      const X = (a) => cx + d * a, Y = (a, v) => hy - v * near(a), far = (d < 0 ? cx : w - cx) + 60;
      const poly = (q) => { g.beginPath(); q.forEach((v, i) => i ? g.lineTo(X(v[0]), Y(v[0], v[1])) : g.moveTo(X(v[0]), Y(v[0], v[1]))); g.closePath(); g.fill(); };
      const band = (a, b, y0, y1, col) => { g.fillStyle = col; poly([[a, y0], [b, y0], [b, y1], [a, y1]]); };
      let e = g.createLinearGradient(X(EDGE), 0, X(EDGE + 330), 0); e.addColorStop(0, c.wall[1]); e.addColorStop(1, c.wall[0]); band(EDGE - 6, far, -10.5, 130, e);
      band(EDGE, far, -10.5, -8, c.dk); band(EDGE, far, -2.6, -2, c.goldD); band(EDGE, far, 36, 37, c.goldD); band(EDGE, far, 38.4, 39, c.goldD); 
      let a = EDGE + 3; s.lamps = s.lamps || [];
      for (let n = 0; a < far; n++) {
        const z = near(a), pw = 5 * z, bw = 34 * z, x0 = a + pw, x1 = x0 + bw, mid = (x0 + x1) / 2, dim = 1 - k.cl((a - EDGE) / 900, 0, .42), G = k.mix(c.dk, c.gold, dim), H = k.mix(c.dk, c.hi, dim), GD = k.mix(c.dk, c.goldD, dim), R = k.mix(c.dk, c.red, dim), RD = k.mix(c.dk, c.redD, dim);
        // pilaster, its lit side turned to the screen
        band(a, a + pw, -8, 36, k.mix(c.dk, c.pan, dim)); band(a, a + pw * .18, -8, 36, G); band(a + pw * .45, a + pw * .55, -5, 32, GD); band(a - .8, a + pw + .8, 32, 33.6, G); band(a - .5, a + pw + .5, -8, -6, GD);
        // recess
        const arch = (o, top) => { const q = [[x0 + 2 + o, 0]]; for (let i = 0; i <= 14; i++) { const f = Math.PI * i / 14; q.push([mid - Math.cos(f) * (bw / 2 - 2 - o), 17 + Math.sin(f) * (top - o * .5)]); } q.push([x1 - 2 - o, 0]); poly(q); };
        g.fillStyle = G; arch(0, 13); g.fillStyle = c.dk; arch(1.2 * z, 12.4);
        g.save(); arch(1.2 * z, 12.4); g.clip(); // drapes inside the box
        for (let i = 0; i < 6; i++) { const f = i / 6, q = x0 + bw * (.03 + f * .27); g.fillStyle = i % 2 ? R : RD; poly([[q, 31], [q + bw * .05, 31], [q + bw * .05 * (1 - f), 8], [q - bw * f * .12, 8]]); const v = x1 - bw * (.03 + f * .27); g.fillStyle = i % 2 ? RD : k.mix(c.dk, c.red, dim * .7); poly([[v, 31], [v - bw * .05, 31], [v - bw * .05 * (1 - f), 8], [v + bw * f * .12, 8]]); }
        g.fillStyle = RD; poly([[x0, 31], [x1, 31], [x1, 25], [mid + bw * .2, 22.6], [mid, 25.4], [mid - bw * .2, 22.6], [x0, 25]]);
        g.restore();
        // the box: bulging carved front with rail, swags and a tapering underside
        const bulge = (f) => Math.sin(Math.PI * f), curve = (lo, hi, b, i0, col) => { g.fillStyle = col; const q = []; for (let i = 0; i <= 12; i++) { const f = i / 12; q.push([x0 - i0 + f * (bw + i0 * 2), hi - bulge(f) * b]); } for (let i = 12; i >= 0; i--) { const f = i / 12; q.push([x0 - i0 + f * (bw + i0 * 2), lo - bulge(f) * b]); } poly(q); };
        g.fillStyle = "rgba(0,0,0,.35)"; poly([[x0 + 1, 0], [x1 + 3 * z, 0], [x1 - bw * .2, -7.6], [mid, -8]]);
        g.fillStyle = GD; { const q = []; for (let i = 0; i <= 12; i++) { const f = i / 12; q.push([x0 + f * bw, -.5 - bulge(f) * 1.6]); } q.push([mid + bw * .16, -4.4], [mid, -6.4], [mid - bw * .16, -4.4]); poly(q); }
        curve(-.8, 10, 1.5, .5 * z, k.mix(c.dk, c.pan, dim)); curve(-.8, .6, 1.5, .8 * z, G); curve(8.6, 10.4, 1.5, 1.2 * z, G); curve(10.1, 10.8, 1.5, 1.2 * z, H);
        for (let i = 0; i < 5; i++) { const f = (i + .5) / 5, ax = x0 + f * bw, ay = Y(ax, 4.6 - bulge(f) * 1.5), q = z * (1 + .1 * f); g.fillStyle = G; g.beginPath(); g.ellipse(X(ax), ay, 1.7 * q, 2.6 * q, 0, 0, 7); g.fill(); g.fillStyle = i === 2 ? R : k.mix(c.dk, c.wall[1], dim); g.beginPath(); g.ellipse(X(ax), ay, 1 * q, 1.8 * q, 0, 0, 7); g.fill(); g.strokeStyle = G; g.lineWidth = .5 * z; g.beginPath(); if (i < 4) { const bx = ax + bw / 5; g.moveTo(X(ax + 2 * q), Y(ax, 6.6 - bulge(f) * 1.5)); g.quadraticCurveTo(X((ax + bx) / 2), Y(ax, 3.8 - bulge(f + .1) * 1.5), X(bx - 2 * q), Y(bx, 6.6 - bulge(f + .2) * 1.5)); g.stroke(); } }
        // lamp on the pilaster: bracket and two small shades
        const lx = X(a + pw / 2), ly = Y(a, 15); g.strokeStyle = G; g.lineWidth = .7 * z; g.beginPath(); g.moveTo(lx, ly + 5 * z); g.lineTo(lx, ly); g.moveTo(lx - 2.4 * z, ly); g.quadraticCurveTo(lx, ly + 3.4 * z, lx + 2.4 * z, ly); g.stroke();
        g.fillStyle = m ? k.mix(c.dk, c.hi, dim * .55) : "#ffdf9f"; for (const v of [-2.4, 2.4]) { g.beginPath(); g.moveTo(lx + (v - 1.5) * z, ly); g.lineTo(lx + (v - .9) * z, ly - 3.4 * z); g.lineTo(lx + (v + .9) * z, ly - 3.4 * z); g.lineTo(lx + (v + 1.5) * z, ly); g.fill(); }
        if (!m) { s.lamps.push([lx, ly - 1.5 * z, z]); k.glow(g, lx, ly - 2 * z, 21 * z, "#e08a3c", .34); }
        a = x1;
      }
    }
  };

  const stage = (g, k, s, c, m) => {
    const { h, cx } = s, R = (col, x, y, ww, hh) => { g.fillStyle = col; g.fillRect(cx + x, h - y, ww, hh); };
    { const e = g.createLinearGradient(0, h - 107, 0, h - 104); e.addColorStop(0, c.wall[1]); e.addColorStop(1, c.dk); g.fillStyle = e; g.fillRect(cx - EDGE - 1, 0, EDGE * 2 + 2, h - 51); }
    // the host fades the top of both canvases, so the lamp-lit upper walls would shine through the later night: keep them dim
    if (m === 0 && s.w > 500) { const e = g.createLinearGradient(0, h - 122, 0, h - 98); e.addColorStop(0, k.col(c.dk, .85)); e.addColorStop(1, k.col(c.dk, 0)); g.fillStyle = e; g.fillRect(0, 0, s.w, h - 98); }
    // curtains drawn aside in folds
    for (const d of [-1, 1]) for (let i = 0; i < 11; i++) { const x = SW + 1 + i * 2.15, l = 1 - i / 12, e = g.createLinearGradient(cx + d * x, 0, cx + d * (x + 2.3), 0); e.addColorStop(0, k.mix(c.red, c.redH, l * (m ? .75 : .5))); e.addColorStop(.45, c.red); e.addColorStop(1, c.redD); g.fillStyle = e; g.beginPath(); g.moveTo(cx + d * x, h - 112); g.lineTo(cx + d * (x + 2.5), h - 112); g.quadraticCurveTo(cx + d * (x + 3), h - 76, cx + d * (x + 2.3 + i * .05), h - 51.4); g.lineTo(cx + d * x, h - 51.4); g.fill(); g.fillStyle = c.gold; g.fillRect(cx + d * x - (d < 0 ? 2.1 : 0), h - 53, 2.1, 1.1); }
    // pelmet in swags
    for (let i = -4; i <= 4; i++) { const x = cx + i * 17; g.fillStyle = c.goldD; g.beginPath(); g.ellipse(x, h - 106, 9, 4.8, 0, 0, 3.15); g.fill(); g.fillStyle = i % 2 ? c.red : k.mix(c.red, c.redD, .3); g.beginPath(); g.ellipse(x, h - 106.7, 9, 4.6, 0, 0, 3.15); g.fill(); }
    // carved lintel with a shell in the middle
    R(c.goldD, -EDGE - 1, 113.5, EDGE * 2 + 2, 7); R(c.gold, -EDGE - 1, 113.5, EDGE * 2 + 2, 1); R(c.gold, -EDGE - 1, 107.6, EDGE * 2 + 2, .8); g.fillStyle = c.gold; for (let x = -78; x <= 78; x += 6) { g.beginPath(); g.arc(cx + x, h - 110.2, 1.5, 0, 7); g.fill(); } g.beginPath(); g.ellipse(cx, h - 108.6, 9, 7, 0, 3.14, 6.29); g.fill(); g.strokeStyle = c.goldD; g.lineWidth = .7; g.beginPath(); for (let i = 1; i < 7; i++) { const f = Math.PI * i / 7; g.moveTo(cx, h - 108.6); g.lineTo(cx - Math.cos(f) * 8.4, h - 108.6 - Math.sin(f) * 6.4); } g.stroke();
    // columns of the arch
    for (const d of [-1, 1]) { const x = d < 0 ? -EDGE - 2 : EDGE - 6; const e = g.createLinearGradient(cx + x, 0, cx + x + 8, 0); const v = [c.hi, c.gold, c.goldD]; if (d < 0) v.reverse(); v.forEach((q, i) => e.addColorStop([d < 0 ? 0 : .04, .5, d < 0 ? .96 : 1][i], q)); g.fillStyle = e; g.fillRect(cx + x, h - 108, 8, 57); g.fillStyle = k.col(c.dk, .45); for (let i = 1; i < 4; i++) g.fillRect(cx + x + i * 2 - .2, h - 96, .6, 41); R(c.goldD, x - 1.2, 100, 10.4, 2.6); R(c.gold, x - 1.2, 100.4, 10.4, 1); R(c.goldD, x - 1.4, 55, 10.8, 4.4); R(c.gold, x - 1.4, 55.4, 10.8, 1); g.fillStyle = c.gold; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(cx + x + 1.4 + i * 2.6, h - 98.6 + (i % 2) * .8, 1.3, 0, 7); g.fill(); } }
    // stage lip
    R(c.goldD, -EDGE - 3, 51.4, EDGE * 2 + 6, 6); R(m ? c.hi : c.gold, -EDGE - 3, 51.6, EDGE * 2 + 6, .9); g.fillStyle = k.col(c.dk, .6); for (let x = -EDGE; x < EDGE; x += 6) g.fillRect(cx + x, h - 49.4, 4.6, 3);
    R("#0a0a10", -SW - 1.6, ST + 1.6, SW * 2 + 3.2, ST - SB + 3.2); 
  };

  const hall = (k, s, m) => make(s.w, s.h, s.q, (g) => {
    const { w, h, cx } = s, c = PAL[m], hy = h - 62;
    if (m === 2) sky(g, k, s); else k.sky(g, w, h, [[0, c.dk], [1, c.wall[0]]]);
    const W2 = make(w, h, s.q, (o) => { walls(o, k, s, c, m); stage(o, k, s, c, m);
      if (m === 2) { o.globalCompositeOperation = "destination-out"; o.fillStyle = "rgba(0,0,0,.26)"; // the building melts upwards into the night
        for (let n = 0; n < 16; n++) { o.beginPath(); o.moveTo(-9, -9); for (let x = -9; x <= w + 9; x += 5) { const d = Math.abs(x - cx), f = k.ease((d - 86) / 44); o.lineTo(x, hy - (39.5 + (10.2 - 39.5) * f) * near(d) - n * (.9 + .75 * f) - Math.sin(x * .045 + n * .1) * 1.6 * f); } o.lineTo(w + 9, -9); o.fill(); } } });
    g.drawImage(W2, 0, 0, w, h);
    // floor
    const floorY = (d) => hy + 10.5 * near(d); let e = g.createLinearGradient(0, h - 52, 0, h - 8); e.addColorStop(0, c.floor[0]); e.addColorStop(1, c.floor[1]); g.fillStyle = e; g.beginPath(); g.moveTo(cx - EDGE - 3, h - 45.5); g.lineTo(cx + EDGE + 3, h - 45.5); for (let x = cx + EDGE + 3; x < w + 20; x += 20) g.lineTo(x, floorY(x - cx)); g.lineTo(w + 20, h + 2); g.lineTo(-20, h + 2); for (let x = -20; x < cx - EDGE - 3; x += 20) g.lineTo(x, floorY(x - cx)); g.fill();
    g.save(); g.translate(cx, h - 45); g.scale(2.6, .5); k.glow(g, 0, 0, 52, m ? "#cdd3e4" : "#c08a80", m ? .5 : .28); g.restore();
    // rows, far to near
    ROWS.forEach((r) => {
      const z = r.z, q = s.q, a = make(z * 1.2, z * 1.6, q, (o) => { o.translate(z * .6, z * 1.25); seat(o, k, z, c, 0); }), b = make(z * 1.2, z * 1.6, q, (o) => { o.translate(z * .6, z * 1.25); seat(o, k, z, c, 1); }), n0 = -Math.ceil(cx / z) - 1, n1 = Math.ceil((w - cx) / z) + 1;
      for (let j = n0; j <= n1; j++) { const d = (j + .5) * z, x = cx + d, y = h - r.y + z * 1.16 - lift(r, d); if (y - z * .1 < floorY(d) + 1) continue;
        if (aisle(j)) { if (!aisle(j + (j < 0 ? 1 : -1))) { const lx = x - Math.sign(d) * z * .42; g.fillStyle = m ? k.col(c.hi, .4) : "#ffc67a"; g.fillRect(lx - z * .06, y - z * .22, z * .12, z * .1); if (!m) k.glow(g, lx, y - z * .1, z * .75, "#ff9a48", .4); } continue; }
        g.fillStyle = k.col(c.dk, .35); g.fillRect(x - z * .5, y - z * .95, z, z * 1.3);
        g.drawImage(a, x - z * .6, y - z * 1.25, z * 1.2, z * 1.6);
        const L = c.ri * (.2 + .8 * Math.exp(-Math.pow(d / (c.reach * (.55 + z * .03)), 2))) * (1 - r.i * .075) * (.86 + .14 * Math.sin(j * 7.3 + r.i * 3)); if (L > .03) { g.globalAlpha = Math.min(1, L); g.drawImage(b, x - z * .6, y - z * 1.25, z * 1.2, z * 1.6); g.globalAlpha = 1; } }
      g.fillStyle = k.col(c.dk, .07); g.fillRect(0, h - r.y - lift(r, w), w, h);
    });
    // the far corners and the near edge stay dark
    for (const d of [-1, 1]) { const X = d < 0 ? 0 : w; e = g.createLinearGradient(X, 0, X - d * 70, 0); e.addColorStop(0, k.col(c.dk, m === 2 ? .35 : .5)); e.addColorStop(1, k.col(c.dk, 0)); g.fillStyle = e; g.fillRect(d < 0 ? 0 : w - 70, 0, 70, h); }
    e = g.createLinearGradient(0, h - 26, 0, h); e.addColorStop(0, k.col(c.dk, 0)); e.addColorStop(1, k.col(c.dk, .75)); g.fillStyle = e; g.fillRect(0, h - 26, w, 26);
  });

  // one strip of black-and-white cloud that repeats every 220 units
  const cloud = (k, seed, n, y0, sp, size, cols) => make(220, 40, 4, (g) => {
    const r = k.rng(seed), B = [];
    for (let i = 0; i < n; i++) { const x = r() * 220, z = size * (.6 + r() * .8), y = y0 + (r() - .5) * sp; for (let j = 0; j < 13; j++) { const f = j / 12 * 2 - 1; B.push([x + f * z * 2.6, y - (1 - f * f) * z * (.35 + r() * .55), z * (.3 + (1 - f * f) * (.25 + r() * .35))]); } }
    cols.forEach((c, i) => { g.fillStyle = c; B.forEach((b) => { for (const o of [-220, 0, 220]) { if (b[0] + o < -30 || b[0] + o > 250) continue; g.beginPath(); g.ellipse(b[0] + o - i * .5, b[1] + i * b[2] * .3, b[2] * (1.12 - i * .1), b[2] * (.8 - i * .12), 0, 0, 7); g.fill(); } }); });
    g.globalCompositeOperation = "destination-out"; const e = g.createLinearGradient(0, y0 - size * .1, 0, y0 + size * .75 + sp * .5); e.addColorStop(0, "rgba(0,0,0,0)"); e.addColorStop(1, "#000"); g.fillStyle = e; g.fillRect(0, 0, 220, 40);
  });

  const build = (W, H, u, k, z) => {
    const w = W / u, h = H / u, r = k.rng(41), s = S = { key: W + "/" + H + "/" + u, w, h, cx: Math.round(w * (w > 500 ? .36 : .385)), z, q: u * z };
    s.halls = [hall(k, s, 0)]; s.hall = (m) => s.halls[m] || (s.halls[m] = hall(k, s, m));
    const sw = SW * 2, sh = ST - SB;
    s.film = make(sw, sh, 4, (g) => { k.sky(g, sw, sh, [[0, "#3d434d"], [.35, "#7d848e"], [.62, "#d9dcdf"], [.64, "#aab0b8"], [.72, "#6d747f"], [1, "#272c36"]]); k.glow(g, 36, sh * .55, 44, "#ffffff", .5); });
    s.c1 = cloud(k, 9, 9, 22, 7, 4.2, ["#eef0f1", "#cfd3d7", "#b4b9c0"]); s.c2 = cloud(k, 23, 6, 16, 12, 9, ["#f8f8f6", "#d5d8dc", "#a3a9b2", "#7d848f"]);
    s.vig = make(sw, sh, 2, (g) => { g.save(); g.translate(sw / 2, sh / 2); g.scale(sw / sh, 1); const e = g.createRadialGradient(0, 0, sh * .3, 0, 0, sh * .78); e.addColorStop(0, "rgba(12,14,22,0)"); e.addColorStop(1, "rgba(12,14,22,.6)"); g.fillStyle = e; g.fillRect(-sh, -sh, sh * 2, sh * 2); g.restore(); });
    // the film ends: first a soft glow, then the screen is only a window on the same night
    const soft = (stops) => (g) => { g.fillStyle = stops[stops.length - 1][1]; g.fillRect(0, 0, sw, sh); g.translate(sw / 2, sh * .6); g.scale(sw / sh * 1.05, 1); const e = g.createRadialGradient(0, 0, 0, 0, 0, sh * .8); stops.forEach((v) => e.addColorStop(v[0], v[1])); g.fillStyle = e; g.fillRect(-sh, -sh, sh * 2, sh * 2); };
    s.white = make(sw, sh, 3, soft([[0, "#dfe0e4"], [.3, "#c3cadb"], [.65, "#8694bb"], [1, "#4d5c8c"]]));
    s.last = make(sw, sh, 4, (g) => { k.sky(g, sw, sh, [[0, "#121d44"], [.55, "#24386c"], [1, "#4e689c"]]); k.glow(g, sw / 2, sh * 1.05, 46, "#9db4e4", .4); const q = k.rng(8); g.fillStyle = "#eef3ff"; for (let i = 0; i < 46; i++) { const y = q() * sh * .9, a = q(); g.globalAlpha = (.3 + a * .65) * (1 - y / sh * .7); g.beginPath(); g.arc(q() * sw, y, .22 + a * a * .42, 0, 7); g.fill(); } });
    s.ax = Math.min(235, w - s.cx - 6); s.ay = h - 140;               // the beam comes from above and behind us, on the right
    s.beam = make(s.ax + SW, 100, 2, (g) => { const T = 140 - ST, B = 140 - SB, L = s.ax + SW, e = g.createRadialGradient(L, 0, 10, L, 0, L); [[0, 0], [.1, .1], [.26, .1], [.55, .05], [1, .018]].forEach((v) => e.addColorStop(v[0], "rgba(218,226,242," + v[1] + ")")); g.fillStyle = e; const R = SW * 2;
      for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(L, 0); g.lineTo(0, T + i * 1.6); g.lineTo(0, B); g.lineTo(R, B - i * 3.4); g.fill(); } for (const v of [.12, .3, .42, .66, .84]) { const y = T + (B - T) * v; g.beginPath(); g.moveTo(L, 0); g.lineTo(0, y - 2.5); g.lineTo(0, y + 2.5); g.fill(); }
      g.globalAlpha = 1; g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000"; g.globalAlpha = .75; g.fillRect(0, T, R, B - T); });
    s.wisp = [3, 14].map((n) => make(130, 44, 1.5, (g) => { const q = k.rng(n); for (let i = 0; i < 34; i++) { const f = (i + q()) / 34; g.save(); g.translate(18 + f * 94, 22 + (q() - .5) * 15 * Math.sin(f * 3.14)); g.scale(1.7, .55); k.glow(g, 0, 0, 8 + q() * 9, "#dfe6f6", .08); g.restore(); } }));
    s.halo = make(300, 150, 1, (g) => { g.translate(150, 75); g.scale(1, .5); k.glow(g, 0, 0, 150, "#cfdaf4", .8, false); });
    s.lampG = make(48, 48, 2, (g) => k.glow(g, 24, 24, 24, "#ff9c48", .5, false));
    s.dust = []; for (let i = 0; i < 64; i++) s.dust.push([r(), r(), r() * 6.3, .3 + r() * r() * .75, r()]);
    s.star = []; for (let i = 0; i < w * .15; i++) { const x = r() * w, d = Math.abs(x - s.cx), top = r(), lo = d < 92 ? 102 : Math.max(102 - (d - 92) * 1.1, 66 + 11 * near(d)); if (lo < 112) s.star.push([x, h - 118 + top * (118 - lo), .45 + r() * r() * .75, r() * 6.3, .3 + r() * .7, top]); }
    s.ys = ROWS[4]; return s; };

  const scale = (g) => Math.max(1, Math.min(3, g.getTransform().a || 1));

  SC["motion-picture"] = { cd: "radiohead-kid-a", song: /^motion picture soundtrack/i,
    back(g, W, H, u, k) { const z = scale(g), s = S && S.key === W + "/" + H + "/" + u && S.z >= z ? S : build(W, H, u, k, z); g.drawImage(s.halls[0], 0, 0, W, H); },
    move(g, W, H, u, k, t, p) {
      const s = S && S.key === W + "/" + H + "/" + u ? S : build(W, H, u, k, scale(g)), { w, h, cx } = s, E = (a, b) => k.ease((p - a) / (b - a));
      const lit = E(.1, .46), night = E(.42, .76), white = E(.72, .86), dim = E(.87, .99), lamp = 1 - E(.08, .42), calm = 1 - E(.8, .95) * .85, br = Math.sin(t * .42) * .5 + .5, B = 1 - dim * .62;
      g.scale(u, u);
      if (s.rest === undefined) s.rest = 0; else if (s.rest < 40 && ++s.rest % 20 === 0) s.hall(s.rest / 20); // the two later moods are painted one by one, soon after the start
      if (lit > 0 && night < 1) { g.globalAlpha = lit; g.drawImage(s.hall(1), 0, 0, w, h); }
      if (night > 0) { g.globalAlpha = night; g.drawImage(s.hall(2), 0, 0, w, h); }
      if (dim > 0) { g.globalAlpha = dim * .2; g.fillStyle = "#070c22"; g.fillRect(0, 0, w, h); }
      // stars come out from the top downwards
      g.fillStyle = "#f2f5ff"; if (p > .42) s.star.forEach((c) => { const v = k.ease((p - .43 - c[5] * .25) / .16); if (v <= 0) return; const a = v * (.66 + .34 * Math.sin(t * c[4] + c[3])), q = c[2]; g.globalAlpha = a; g.beginPath(); g.arc(c[0], c[1], q, 0, 7); g.fill(); if (q > .85) { g.globalAlpha = a * .4; g.fillRect(c[0] - q * 3.4, c[1] - .16, q * 6.8, .32); g.fillRect(c[0] - .16, c[1] - q * 3.4, .32, q * 6.8); } });
      // now and then one falls, high over the hall
      { const n = Math.floor(t / 13), f = (t / 13 - n) * 13 / 1.5; if (night > .9 && f < 1) { const q = Math.sin(n * 12.9898) * 43758.5453, m = q - Math.floor(q), x = w * (.1 + m * .75) + f * 46, y = h - 114 + (m * 7 % 1) * 6 + f * 13; g.strokeStyle = "#f2f5ff"; g.lineCap = "round"; for (let i = 0; i < 4; i++) { g.globalAlpha = Math.sin(f * 3.1416) * .26 * (night - .9) * 10; g.lineWidth = .35 + i * .16; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 19 + i * 4.8, y - 5.4 + i * 1.36); g.stroke(); } g.lineCap = "butt"; } }
      g.globalAlpha = 1; g.globalCompositeOperation = "lighter";
      if (lamp > 0) s.lamps.forEach((c, i) => { const q = 17 * c[2]; g.globalAlpha = lamp * (.55 + .16 * Math.sin(t * .7 + i * 1.9)); g.drawImage(s.lampG, c[0] - q, c[1] - q, q * 2, q * 2); });
      // light leaving the frame
      const spill = (.2 + .62 * E(.12, .55) + .3 * white) * B * (.93 + .07 * br), hs = 1 + .75 * E(.2, .6);
      g.globalAlpha = Math.min(1, spill * .62); g.drawImage(s.halo, cx - 150 * hs, h - 76 - 75 * hs, 300 * hs, 150 * hs);
      const wv = E(.2, .45) * (1 - E(.74, .92)); if (wv > 0) for (let i = 0; i < 8; i++) { const f = (i / 8 + t * .011) % 1, d = i % 2 ? 1 : -1, x = cx + d * (SW - 10 + f * 165), z = .55 + f * .8; g.globalAlpha = wv * .42 * Math.sin(f * 3.14); g.drawImage(s.wisp[i >> 1 & 1], x - 65 * z, h - 74 - f * 17 + Math.sin(t * .2 + i) * 2 - 22 * z + (i % 4) * 4, 130 * z, 44 * z); }
      g.globalCompositeOperation = "source-over";
      // the film
      const x0 = cx - SW, y0 = h - ST, sw = SW * 2, sh = ST - SB, sea = y0 + sh * .635;
      g.save(); g.beginPath(); g.rect(x0, y0, sw, sh); g.clip(); g.globalAlpha = 1; g.drawImage(s.film, x0, y0, sw, sh);
      const run = (c, v, y, a) => { const o = (t * v + 60) % 220; g.globalAlpha = a; g.drawImage(c, x0 - o, y, 220, 40); if (o > 220 - sw) g.drawImage(c, x0 - o + 220, y, 220, 40); };
      g.save(); g.beginPath(); g.rect(x0, y0, sw, sea - y0); g.clip(); run(s.c1, .9, y0 - 1, .9); run(s.c2, 2.1, y0 - 4, .95); g.restore();
      for (let i = 0; i < 6; i++) { const v = (i / 6 + t * .028) % 1, y = sea + .4 + Math.pow(v, 1.7) * (sh * .37), a = Math.sin(v * 3.14); g.globalAlpha = a * .5; g.strokeStyle = "#e6e9ec"; g.lineWidth = .3 + v * .7; g.beginPath(); for (let x = 0; x < sw + 6; x += 6) g.lineTo(x0 + x, y + Math.sin(x * .11 + i * 2.2 + t * .3) * v * 1.3 + Math.sin(x * .043 - t * .2 + i) * v * 1.2); g.stroke(); g.globalAlpha = a * .4; g.strokeStyle = "#1f242e"; g.translate(0, .8 + v); g.stroke(); g.translate(0, -.8 - v); }
      g.fillStyle = "#ffffff"; for (let i = 0; i < 24; i++) { const v = (i + .5) / 24, q = Math.sin(t * (.7 + i % 5 * .17) + i * 2.3); if (q > 0) { g.globalAlpha = q * .8; const l = 1.5 + v * 5; g.fillRect(x0 + 36 + Math.sin(i * 5.1) * (3 + v * 12) - l / 2, sea + .4 + v * v * sh * .34, l, .35 + v * .45); } }
      g.globalAlpha = 1 - white; g.drawImage(s.vig, x0, y0, sw, sh);
      if (white < 1) { g.globalAlpha = .1 * (1 - white); g.fillRect(x0 + 71 + Math.sin(t * .31) * 14, y0, .3, sh); }
      if (white > 0) { g.globalAlpha = white; g.drawImage(s.white, x0, y0, sw, sh); }
      if (dim > 0) { g.globalAlpha = dim; g.drawImage(s.last, x0, y0, sw, sh); }
      g.restore();
      // beam and its dust
      const beam = (1 - E(.8, .97)) * (.86 + .08 * Math.sin(t * .9) + .06 * Math.sin(t * 2.3)), ax = cx + s.ax;
      g.globalCompositeOperation = "lighter";
      if (beam > 0) { g.globalAlpha = beam * (.8 - .25 * night); g.drawImage(s.beam, x0, s.ay, s.ax + SW, 100); }
      g.fillStyle = "#fff6e4"; s.dust.forEach((c) => { const f = (c[0] + t * .006 * (.5 + c[4])) % 1, v = c[1] + Math.sin(t * .13 + c[2]) * .08, T = .1 + f * .8, tx = cx + SW - (1 - v) * SW, ty = h - ST + v * sh, x = ax + (tx - ax) * T + Math.sin(t * .21 + c[2]) * 3 * calm, y = s.ay + (ty - s.ay) * T + Math.sin(t * .17 + c[2] * 2) * 2 * calm, a = Math.sin(f * 3.14) * (.35 + .5 * Math.sin(t * .5 + c[2])); if (a > 0) { g.globalAlpha = a * (.25 + .75 * beam) * B; g.beginPath(); g.arc(x, y, c[3], 0, 7); g.fill(); } });
      g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
      // the one who stayed: looks at the film, then up
      { const r = s.ys, z = r.z, d = 1.5 * z, up = E(.56, .8), y = h - r.y - lift(r, d) + .35 + Math.sin(t * .9) * .12;
        const who = (o) => { g.beginPath(); g.moveTo(-4.2, 1.1); g.bezierCurveTo(-4.3, -2.4, -2.6, -3.1, -1.2, -3.7); g.lineTo(-1, -5); g.lineTo(1, -5); g.lineTo(1.2, -3.7); g.bezierCurveTo(2.6, -3.1, 4.3, -2.4, 4.2, 1.1); g.quadraticCurveTo(3, 0, 0, 0); g.quadraticCurveTo(-3, 0, -4.2, 1.1); g.fill(); g.beginPath(); g.ellipse(up * .25, -6.5 + up * .7, 2.35 + o, 2.8 - up * .25 + o, 0, 0, 7); g.fill(); };
        g.translate(cx + d, y); g.save(); g.translate(-.35, -.6); g.fillStyle = k.mix("#f0b9a2", "#eef2fb", lit, .95 * B + .05); who(.1); g.restore(); g.fillStyle = "#140a14"; who(0); }
    } };
}
