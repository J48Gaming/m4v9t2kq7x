// Original drawing; no cover art, logos, characters or lyrics.
{ // two shores part; the river between them keeps running
  const VN = 25;
  let S = null;
  const sheet = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.ceil(w * q); c.height = Math.ceil(h * q); const x = c.getContext("2d"); x.scale(q, q); f(x); return c; };
  const line = (g, a) => { g.beginPath(); a.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); };
  // one shore, drawn with its tip at x = 0 and the river to the right
  const shore = (g, L, hy, H, W, u, k, z, seed) => {
    const r = k.rng(seed), D = H - hy, e = u * z, y0 = hy + 6 * u;
    const top = (x) => { const d = -x / e; return y0 - 7 * e * k.ease(d / 22) - 12 * e * k.ease((d - 48) / 90) - Math.sin(d * .11) * .8 * e; };
    const tree = (x, h, w) => { const b = top(x) + 1.5 * e; g.fillStyle = "#1a0b30"; g.fillRect(x - .5 * e, b - h * .5, e, h * .5);
      for (let i = 0; i < 46; i++) { const a = r() * 6.28, q = Math.sqrt(r()), px = x + Math.cos(a) * q * w, py = b - h * .62 + Math.sin(a) * q * h * .38, l = (px - x) / w - (py - b + h * .62) / h; g.fillStyle = k.mix("#1c0c33", "#6d2a62", l > .35 ? l * .75 : r() * .12); g.beginPath(); g.arc(px, py, (1 + r() * 1.3) * e, 0, 7); g.fill(); } };
    const pop = (x, h) => { const b = top(x) + 1.5 * e; for (const m of [0, 1]) { g.fillStyle = m ? "#54215a" : "#180a2d"; g.beginPath(); g.moveTo(x + m * .5 * e, b - h); g.quadraticCurveTo(x + 3.4 * e, b - h * .35, x + .8 * e, b); g.lineTo(x + m * 1.5 * e, b); g.quadraticCurveTo(x + (m ? 2.2 : -3.4) * e, b - h * .35, x + m * .5 * e, b - h); g.fill(); } };
    for (let x = -60 * e; x > -L; x -= (9 + r() * 15) * e) r() < .35 ? pop(x, (19 + r() * 8) * e) : tree(x, (12 + r() * 7) * e, (5 + r() * 4) * e);
    pop(-47 * e, 25 * e); pop(-42.5 * e, 19 * e);
    // land
    const bank = [[0, y0], [-.018 * W, hy + D * .15], [-.075 * W, hy + D * .24], [-.095 * W, hy + D * .36], [-.085 * W, hy + D * .48], [-.13 * W, hy + D * .62], [-.2 * W, hy + D * .75], [-.215 * W, hy + D * .9], [-.25 * W, H + 4]];
    const curve = () => { for (let i = 1; i < bank.length - 1; i++) g.quadraticCurveTo(bank[i][0], bank[i][1], (bank[i][0] + bank[i + 1][0]) / 2, (bank[i][1] + bank[i + 1][1]) / 2); };
    let q = g.createLinearGradient(0, hy - 14 * u, 0, H); q.addColorStop(0, "#4a1d58"); q.addColorStop(.3, "#2b1143"); q.addColorStop(1, "#0d0519"); g.fillStyle = q;
    g.beginPath(); g.moveTo(0, y0); curve(); g.lineTo(-L, H + 4); for (let x = -L; x < 0; x += 3 * u) g.lineTo(x, top(x)); g.closePath(); g.fill();
    g.save(); g.clip();
    for (let j = 1; j < 8; j++) { const m = Math.pow(j / 8, 1.35) * D * 1.15, f = (x) => top(x) + m * (1 + .22 * Math.sin(x / (46 * u) + j * 1.3)) - x / L * m * .25; g.beginPath(); g.moveTo(0, H + 9); for (let x = 0; x > -L; x -= 5 * u) g.lineTo(x, f(x)); g.lineTo(-L, H + 9); g.fillStyle = j % 2 ? "rgba(122,44,110,.17)" : "rgba(16,5,36,.34)"; g.fill();
      for (let i = 0; i < L / u / 7; i++) { const x = -r() * L, y = f(x) + r() * 3 * u, h = (1.6 + j * .75 + r() * 2) * u; g.strokeStyle = r() < .4 ? k.col("#c25a7c", .5 - j * .045) : k.col("#0d0419", .75); g.lineWidth = .7 * u; g.beginPath(); for (const n of [-1, 0, 1]) { g.moveTo(x + n * .7 * u, y); g.lineTo(x + n * h * .4 + .5 * u, y - h * (n ? .75 : 1)); } g.stroke(); } }
    g.strokeStyle = k.col("#ff9c78", .5); g.lineWidth = 1.3 * u; g.beginPath(); for (let x = 0; x > -L * .6; x -= 3 * u) g.lineTo(x, top(x)); g.stroke();
    k.glow(g, -20 * e, top(-20 * e) + 2 * e, 30 * e, "#ff9a4a", .5);
    g.strokeStyle = k.col("#e0905c", .5); g.lineWidth = 1.7 * e; g.beginPath(); g.moveTo(-23 * e, top(-23 * e)); g.quadraticCurveTo(-13 * e, y0 + 2 * e, -2 * e, y0 + .8 * e); g.stroke(); g.restore();
    g.strokeStyle = k.col("#ff9a6a", .75); g.lineWidth = 1.1 * u; g.beginPath(); g.moveTo(0, y0); curve(); g.stroke();
    // flat stones at the water's edge
    for (const [n, dx, R] of [[3, 4, 7], [3, 11, 3.6], [5, 5, 9], [6, 15, 4.6]]) { const x = bank[n][0] + dx * u, y = bank[n][1] + 2 * u, w = R * u; g.fillStyle = "rgba(8,6,30,.5)"; g.beginPath(); g.ellipse(x + w * .15, y + w * .1, w * 1.25, w * .3, 0, 0, 7); g.fill();
      g.fillStyle = "#1b0d33"; g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w * .8, y - w * .55, x - w * .1, y - w * .5); g.quadraticCurveTo(x + w * .8, y - w * .5, x + w, y); g.quadraticCurveTo(x, y + w * .22, x - w, y); g.fill();
      g.strokeStyle = "#f09a80"; g.lineWidth = .8 * u; g.beginPath(); g.moveTo(x - w * .3, y - w * .5); g.quadraticCurveTo(x + w * .7, y - w * .5, x + w * .95, y - w * .06); g.stroke(); }
    // reeds on the bank
    for (let i = 0; i < 46; i++) { const n = 2 + Math.floor(r() * 6), b = bank[n], x = b[0] - (r() * 13 - 1) * u, y = b[1] + (r() * 8 - 2) * u, h = (4 + n * 1.5 + r() * 5) * u; g.strokeStyle = r() < .25 ? "#7c2f63" : "#13081f"; g.lineWidth = .9 * u; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * .6, x + (1 + r() * 3) * u, y - h); g.stroke(); }
    // house: gable end faces the river
    const hx = -31 * e, by = top(-24 * e) + 1.2 * e;
    g.fillStyle = "rgba(8,2,16,.32)"; g.beginPath(); g.ellipse(hx + 8 * e, by + .4 * e, 12.5 * e, 1.2 * e, 0, 0, 7); g.fill();
    g.fillStyle = "#2c1240"; g.fillRect(hx - 5 * e, by - 9 * e, 14 * e, 9 * e);
    g.fillStyle = "#6b2c5c"; line(g, [[hx + 9 * e, by], [hx + 9 * e, by - 9 * e], [hx + 13.5 * e, by - 15.5 * e], [hx + 18 * e, by - 9 * e], [hx + 18 * e, by]]); g.fill();
    g.fillStyle = "#1a0a2e"; g.fillRect(hx - 1 * e, by - 19 * e, 2.6 * e, 6 * e); line(g, [[hx - 6.5 * e, by - 8.4 * e], [hx - 2.5 * e, by - 16 * e], [hx + 13.6 * e, by - 16 * e], [hx + 9 * e, by - 8.4 * e]]); g.fill();
    g.strokeStyle = "#ff9d63"; g.lineWidth = .9 * e; line(g, [[hx + 13.4 * e, by - 16 * e], [hx + 18.9 * e, by - 8.3 * e]]); g.stroke();
    g.fillStyle = "#ffd58c"; g.fillRect(hx + 11.7 * e, by - 9 * e, 3.6 * e, 4.4 * e); g.fillRect(hx - 2.6 * e, by - 6.4 * e, 2.6 * e, 3 * e); g.fillRect(hx + 3 * e, by - 6.4 * e, 2.6 * e, 3 * e);
    g.fillStyle = "#6b2c5c"; g.fillRect(hx + 13.2 * e, by - 9 * e, .6 * e, 4.4 * e); g.fillRect(hx + 11.7 * e, by - 7 * e, 3.6 * e, .5 * e);
    // jetty, someone at the end of it, a lamp
    const jy = y0 + .6 * e; g.fillStyle = "#12071f"; for (const x of [3, 10, 17, 23]) g.fillRect(x * e, jy, 1.2 * e, 5 * e); g.fillStyle = "#2d1238"; g.fillRect(-5 * e, jy - .3 * e, 31 * e, 1.8 * e); g.fillStyle = "#f08a5c"; g.fillRect(-1 * e, jy - .5 * e, 27 * e, .6 * e);
    g.fillStyle = "#12071f"; g.fillRect(23.4 * e, jy - 10 * e, .8 * e, 10 * e); g.fillRect(23.4 * e, jy - 10 * e, 2.8 * e, .7 * e);
    line(g, [[16.6 * e, jy - .4 * e], [17.2 * e, jy - 5.8 * e], [18.9 * e, jy - 5.8 * e], [19.7 * e, jy - .4 * e]]); g.fill(); g.beginPath(); g.arc(18.1 * e, jy - 7 * e, 1.25 * e, 0, 7); g.fill();
  };
  const make = (g, W, H, u, k) => {
    const q = g.canvas.width / W, id = W + "/" + H + "/" + q; if (S && S.id === id) return S;
    const hy = Math.round(H * .5), D = H - hy, L = .54 * W + 12 * u, r = k.rng(48), wide = W > 700, vx = W * .555;
    // rows of the river: closer together far away. l is the depth the light travels along, so speed grows towards the viewer
    const rows = []; for (let j = 0; j < VN; j++) { const v = .004 + 1.05 * Math.pow(j / (VN - 1), 1.5), n = Math.sqrt(v); rows.push({ y: hy + D * v, w: W * (.05 + .74 * Math.pow(v, .7)), c: vx + W * .085 * n * Math.sin(5.2 * n + .5), l: 4.4 * Math.log(v + .06) }); }
    const N = wide ? 54 : 42, cs = ["#24508c", "#2b8a9e", "#8a4596", "#f0645f", "#ff914f", "#ffbf66"], rib = [];
    for (let i = 0; i < N; i++) { const s = -1.15 + 2.3 * (i + .5 + (r() - .5) * .6) / N, m = Math.abs(s) * 1.25 + (r() - .5) * .45; rib.push({ s, a: 1.02 / N * (.4 + r() * .8), f: r() * 6.28, c: r() < .3 ? 0 : m < .15 ? 5 : m < .34 ? 4 : m < .52 ? 3 : m < .72 ? 2 : 1 }); }
    rib.sort((a, b) => a.c - b.c);
    // soft light, hills and stars made once, the sky layer twice a second
    const spot = (h) => sheet(64, 64, 1, (c) => k.glow(c, 32, 32, 32, h, 1, false)), sun = spot("#ffb060"), lamp = spot("#ffbc58");
    const hills = [["#a03c80", 15, 47, 0], ["#6a2670", 9, 29, 2]].map((m, n) => [-1, 1].map((d) => sheet(W * .7, 24 * u, q, (c) => { const w = W * .7; c.fillStyle = m[0]; c.beginPath(); c.moveTo(0, 24 * u); for (let x = 0; x <= w; x += 3 * u) c.lineTo(x, 23 * u - k.ease(x / (90 * u)) * (m[1] * .6 + Math.sin(x / (m[2] * u) + m[3] + d) * m[1] * .3 + Math.sin(x / (11 * u) + d) * .7) * u); c.lineTo(w, 24 * u); c.fill(); })));
    const sr = k.rng(9), stars = []; for (let i = 0; i < W / u / 12; i++) stars.push([sr() * W, (52 + sr() * 25) * u * (hy / (91 * u)), .35 + .4 * sr()]);
    const y = 58 * u * .8, land = (z, sd) => sheet(L + 40 * u, H - y, q, (c) => { c.translate(L, -y); shore(c, L, hy, H, W, u, k, z, sd); });
    const far = sheet(W, hy, q, () => {}), fg = far.getContext("2d");
    return S = { id, far, fg, key: "", hy, D, L, y, vx, rows, rib, cs, sun, lamp, hills, stars, a: land(1, 7), b: land(.8, 21) }; };
  const drawAt = (g, c, x, y, q) => g.drawImage(c, x, y, c.width / q, c.height / q);
  SC["eventually"] = { cd: "tame-impala-currents", song: /^eventually/i,
    back(g, W, H, u, k) { const o = make(g, W, H, u, k), h = o.hy / H;
      k.sky(g, W, H, [[0, "#1b0d3a"], [h * .55, "#4a1f78"], [h * .8, "#b03a86"], [h, "#ff9552"], [h + .001, "#d0607c"], [h + .07, "#5b3a86"], [h + .2, "#1f3a70"], [1, "#0c1c44"]]); },
    far(g, o, W, u, k, t, p, q) { const hy = o.hy, vx = o.vx, E = k.ease(p) * .6 + p * .4; g.clearRect(0, 0, W, hy);
      // sky: slow bands
      [["#6a2a90", .40], ["#a5358f", .45], ["#dc4d80", .5], ["#ff7d55", .55], ["#ffb36b", .6]].forEach((b, i) => { const y = hy - (39 - i * 8) * u; g.fillStyle = k.col(b[0], b[1] * (1 - p * .35)); g.beginPath(); g.moveTo(0, hy + 1); for (let x = 0; x <= W + 20; x += W / 26) g.lineTo(x, y + (Math.sin(x / (72 * u) + i * 1.9 + t * (.10 + i * .02)) * 2.6 + Math.sin(x / (31 * u) - t * .13 + i) * 1.1) * u + Math.abs(x - vx) / W * 7 * u); g.lineTo(W, hy + 1); g.fill(); });
      if (p > .02) { const n = g.createLinearGradient(0, 0, 0, hy); n.addColorStop(0, k.col("#150a38", .8 * p)); n.addColorStop(1, k.col("#3a1670", .3 * p)); g.fillStyle = n; g.fillRect(0, 0, W, hy);
      }
      g.globalCompositeOperation = "lighter"; g.globalAlpha = .75 - .3 * p; g.drawImage(o.sun, vx - 90 * u, hy - 90 * u, 180 * u, 180 * u); g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
      // far hills
      o.hills.forEach((h, n) => h.forEach((c, i) => { const d = i ? 1 : -1; g.save(); g.translate(vx + d * ((6 + n * 14) * u + E * W * .035 * (n + 1)), hy - 23 * u); g.scale(d, 1); drawAt(g, c, 0, 0, q); g.restore(); }));
    },
    move(g, W, H, u, k, t, p) {
      const o = make(g, W, H, u, k), q = g.canvas.width / W, hy = o.hy, D = o.D, E = k.ease(p) * .6 + p * .4, vx = o.vx, hit = .5 + .5 * Math.sin(t * 2.1), soft = (c, x, y, r, a) => { g.globalAlpha = k.cl(a, 0, 1); g.drawImage(c, x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };
      const key = Math.floor(t * 2) + "/" + Math.round(p * 400); if (o.key !== key) { this.far(o.fg, o, W, u, k, Math.floor(t * 2) / 2, Math.round(p * 400) / 400, q); o.key = key; }
      drawAt(g, o.far, 0, 0, q); if (p > .02) { g.fillStyle = "#ffe6d8"; o.stars.forEach((s, i) => { g.globalAlpha = k.cl(p * s[2] * (.75 + .25 * Math.sin(t * .8 + i * 2)), 0, 1); g.fillRect(s[0], s[1], u, u); }); g.globalAlpha = 1; }
      g.globalCompositeOperation = "lighter"; g.globalAlpha = .75 - .3 * p; g.drawImage(o.sun, 0, 32, 64, 32, vx - 90 * u, hy, 180 * u, 90 * u); g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
      // the currents: each lane is a chain of long lenses of light sliding downstream; the river widens as the shores part
      const R = o.rows, wd = .72 + .5 * E, A = R.map((w) => w.c + Math.sin(w.l * .55 - t * .5) * w.w * .02), M = R.map((w) => w.w * wd);
      let cur = -1; for (const b of o.rib) { if (b.c !== cur) { if (cur >= 0) g.fill(); cur = b.c; g.fillStyle = o.cs[cur]; g.beginPath(); } const back = [];
        for (let j = 0; j < VN; j++) { const w = R[j], z = .5 + .5 * Math.sin(w.l - t * 1.5 + b.f), a = b.a * (.05 + z * z), x = A[j] + (b.s + .022 * Math.sin(w.l * .45 - t * .4 + b.f * 2)) * M[j], h = a * M[j]; j ? g.lineTo(x - h, w.y) : g.moveTo(x - h, w.y); back.push(x + h, w.y); }
        for (let j = back.length - 2; j >= 0; j -= 2) g.lineTo(back[j], back[j + 1]); } g.fill();
      // dusk settles on the near water
      const n = g.createLinearGradient(0, hy, 0, H); n.addColorStop(0, k.col("#ffb070", .4 * (1 - p * .6))); n.addColorStop(.22, k.col("#2a2a70", .04 + .16 * p)); n.addColorStop(1, k.col("#081236", .3 + .2 * p)); g.fillStyle = n; g.fillRect(0, hy, W, D);
      // bright threads carried downstream
      g.lineCap = "round"; const nt = W > 700 ? 40 : 22, at = (v, s) => { const n = Math.sqrt(v); return vx + W * .085 * n * Math.sin(5.2 * n + .5) + s * W * (.05 + .74 * Math.pow(v, .7)) * wd; };
      for (let i = 0; i < nt; i++) { const f = (t * (.075 + (i % 5) * .009) + i * .618) % 1, s = -.95 + 1.9 * ((i * .381966) % 1), a = Math.sin(f * Math.PI); g.strokeStyle = k.col(Math.abs(s) < .5 ? "#ffe0b0" : "#9fe0dc", a * .7); g.lineWidth = (.4 + f * .75) * u; g.beginPath();
        for (let j = 0; j < 6; j++) { const v = .02 * Math.pow(52, f + j * .024); g.lineTo(at(v, s), hy + D * v); } g.stroke(); }
      // the two shores
      const side = (c, x, d, z, f) => { const e = u * z, y0 = hy + 6 * u, lx = x + d * 26 * e, ly = y0 - 8 * e, sw = Math.sin(t * 1.1 + f) * .7 * e;
        for (let i = 0; i < 9; i++) { const w = (5.5 - i * .3) * e * (.7 + .3 * Math.sin(t * 2 + i * 2.1 + f)); g.fillStyle = k.col("#ffe0a0", .85 - i * .085); g.fillRect(lx - w / 2 + Math.sin(t * 1.4 + i * 1.3 + f) * e, y0 + (4 + i * 3.1) * e, w, 1.2 * e); }
        g.save(); g.translate(x, 0); g.scale(d, 1); drawAt(g, c, -o.L, o.y, q); g.restore();
        for (let i = 0; i < 11; i++) { const a = (t * .06 + i / 11 + f) % 1; g.fillStyle = k.col("#e7a3b4", .17 * (1 - a) * Math.min(1, a * 6)); g.beginPath(); g.arc(x - d * 30.7 * e + (a * a * 15 + Math.sin(a * 6 + t * .5) * 1.4) * e, y0 - 26 * e - a * 17 * e, (1.1 + a * 3) * e, 0, 7); g.fill(); }
        g.globalCompositeOperation = "lighter"; soft(o.lamp, x - d * 17.5 * e, y0 - 13 * e, 24 * e, .6 + .05 * hit); soft(o.lamp, lx + sw, ly, 17 * e, .7 + .07 * hit); g.globalCompositeOperation = "source-over"; g.fillStyle = "#fff0c0"; g.beginPath(); g.arc(lx + sw, ly, 1.35 * e, 0, 7); g.fill(); };
      const br = Math.sin(t * .35) * .6 * u, mv = (a, b) => a + (b - a) * E; side(o.b, mv(vx + 30 * u, W * .885) - br, -1, .8, 2); side(o.a, mv(vx - 36 * u, W * .155) + br, 1, 1, 0);
    } };
}
