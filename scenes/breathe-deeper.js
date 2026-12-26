// Original drawing; no cover art, logos, characters or lyrics.
{
  // under water, all lengths in units of u. Two gradings of the same reef are cached: "deep" is the still back, "bright" is melted over it as the song goes on
  let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.round(w * q); c.height = Math.round(h * q); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const SUN = .66, BR = 7;
  const CORAL = ["#ff7d6b", "#ffb05c", "#f4679a", "#b98be0", "#ffd98a", "#ff9a86", "#7fd6b0"];
  const lin = (g, a, b, st) => { const q = g.createLinearGradient(0, a, 0, b); st.forEach((s) => q.addColorStop(s[0], s[1])); return q; };
  // --- corals: foot at x,y, size s. c(hex, dark) gives a graded colour
  const branch = (g, x, y, s, r, c, h, fine) => {
    const L = []; const go = (x, y, a, l, n) => { const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l; L.push([x, y, x2, y2, n]); if (n > 0) { const m = r() < .35 ? 3 : 2; for (let i = 0; i < m; i++) go(x2, y2, a + (i - (m - 1) / 2) * (.62 + r() * .3) + (r() - .5) * .3, l * (.68 + r() * .2), n - 1); } };
    go(x, y + 1, -1.57 + (r() - .5) * .3, s * .3, fine ? 5 : 3); g.lineCap = "round";
    [[c(h, .45), 1, .5, .3], [c(h, 0), .78, 0, 0], [c(h, -.4), .28, -.28, -.2]].forEach((v, j) => { g.strokeStyle = v[0]; for (let n = 0; n <= 5; n++) { g.lineWidth = (fine ? .35 + n * .22 : .9 + n * .65) * v[1] * (s / 13); g.beginPath(); L.forEach((e) => { if (e[4] === n) { g.moveTo(e[0] - v[2], e[1] + v[3]); g.lineTo(e[2] - v[2], e[3] + v[3]); } }); g.stroke(); } if (fine && j === 1) return; });
  };
  const dome = (g, x, y, s, r, c, h) => {
    g.save(); g.beginPath(); g.ellipse(x, y + 1, s * .62, s * .55, 0, Math.PI, 0); g.closePath(); g.fillStyle = c(h, .3); g.fill(); g.clip();
    g.fillStyle = c(h, 0); g.beginPath(); g.ellipse(x + s * .14, y - s * .08, s * .54, s * .46, 0, 0, 7); g.fill(); g.fillStyle = c(h, -.3); g.beginPath(); g.ellipse(x + s * .22, y - s * .28, s * .3, s * .2, .3, 0, 7); g.fill();
    g.strokeStyle = c(h, .42); g.lineWidth = .5; for (let i = -4; i <= 4; i++) { g.beginPath(); for (let j = 0; j <= 9; j++) { const a = j / 9, xx = x + Math.sin(i * .36) * s * .62 * Math.sin(a * 1.57) + Math.sin(j * 2 + i) * .6, yy = y + 1 - Math.cos(a * 1.57) * s * .55; j ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); } g.restore(); };
  const tubes = (g, x, y, s, r, c, h) => { const n = 3 + Math.floor(r() * 3); for (let i = 0; i < n; i++) { const px = x + (i - n / 2 + .5) * s * .24, l = s * (.5 + r() * .55), w = s * .13, tx = px + (i - n / 2 + .5) * s * .07; g.fillStyle = c(h, .32); g.beginPath(); g.moveTo(px - w * .7, y + 1); g.lineTo(tx - w, y - l); g.lineTo(tx + w, y - l); g.lineTo(px + w * .7, y + 1); g.fill(); g.fillStyle = c(h, -.05); g.beginPath(); g.moveTo(px, y + 1); g.lineTo(tx, y - l); g.lineTo(tx + w, y - l); g.lineTo(px + w * .7, y + 1); g.fill(); g.fillStyle = c(h, -.4); g.beginPath(); g.ellipse(tx, y - l, w * 1.1, w * .5, 0, 0, 7); g.fill(); g.fillStyle = c(h, .65); g.beginPath(); g.ellipse(tx, y - l + .1, w * .7, w * .28, 0, 0, 7); g.fill(); } };
  const table = (g, x, y, s, r, c, h) => { g.fillStyle = c(h, .55); g.beginPath(); g.moveTo(x - s * .12, y + 1); g.quadraticCurveTo(x - s * .05, y - s * .3, x - s * .4, y - s * .42); g.lineTo(x + s * .4, y - s * .42); g.quadraticCurveTo(x + s * .05, y - s * .3, x + s * .12, y + 1); g.fill(); g.fillStyle = c(h, .3); g.beginPath(); g.ellipse(x, y - s * .42, s * .78, s * .13, 0, 0, 7); g.fill(); g.fillStyle = c(h, -.1); g.beginPath(); g.ellipse(x + .5, y - s * .47, s * .75, s * .1, 0, 0, 7); g.fill(); g.fillStyle = c(h, -.45); for (let i = 0; i < 12; i++) g.fillRect(x + (r() - .4) * s * 1.1, y - s * (.5 + r() * .06), 1.1, .6); };
  const tuft = (g, x, y, s, r, c, h) => { g.lineCap = "round"; g.lineWidth = .8; for (let i = 0; i < 11; i++) { const a = (i / 10 - .5) * 1.7, l = s * (.35 + r() * .25); g.strokeStyle = c(h, i % 3 === 0 ? -.3 : i % 3 === 1 ? .1 : .4); g.beginPath(); g.moveTo(x + a * 1.6, y + 1); g.quadraticCurveTo(x + a * s * .2, y - l * .6, x + Math.sin(a) * l, y - Math.cos(a) * l); g.stroke(); } };
  const KIND = [branch, dome, tubes, table, tuft, (g, x, y, s, r, c, h) => branch(g, x, y, s * 1.25, r, c, h, true)];
  // a mound of rock grown over with coral
  const mound = (g, k, cx, by, rw, rh, seed, c, big) => {
    const r = k.rng(seed), top = (x) => { const d = (x - cx) / rw; return Math.abs(d) >= 1 ? by : by - rh * Math.pow(1 - d * d, .62) * (.8 + .2 * Math.sin(x * .13 + seed)) - Math.sin(x * .41 + seed) * 1.3 * (1 - d * d); };
    g.fillStyle = c("#1d5066", .35); g.globalAlpha = .45; g.beginPath(); g.ellipse(cx - 7, by + 1, rw * 1.08, 4.5, 0, 0, 7); g.fill(); g.globalAlpha = 1;
    g.save(); g.beginPath(); g.moveTo(cx - rw, by + 3); for (let x = cx - rw; x <= cx + rw; x += 2) g.lineTo(x, top(x)); g.lineTo(cx + rw, by + 3); g.quadraticCurveTo(cx, by + 7, cx - rw, by + 3); g.fillStyle = lin(g, by - rh, by + 4, [[0, c("#7d8a86", 0)], [.45, c("#4f6c78", 0)], [1, c("#2d4c62", .15)]]); g.fill(); g.clip();
    for (let i = 0; i < rw * 1.5; i++) { const x = cx + (r() * 2 - 1) * rw, y = top(x) + r() * r() * rh, lit = x > cx - rw * .3 && r() < .6; g.fillStyle = lit ? c("#b9b295", 0) : c("#24435c", .1); g.globalAlpha = lit ? .4 : .5; g.beginPath(); g.ellipse(x, y + 2, 1.5 + r() * 4, .7 + r() * 1.6, r() - .5, 0, 7); g.fill(); }
    g.globalAlpha = 1; g.restore();
    // three rows, back to front
    for (let row = 0; row < 3; row++) { const n = Math.round(rw / (row ? 8.5 : 7)); for (let i = 0; i < n; i++) { const x = cx + ((i + .25 + r() * .5) / n * 2 - 1) * rw * .9, y = top(x) + row * rh * .3 + r() * 2; if (y > by + 2) { r(); continue; } const kd = Math.floor(r() * 6), h = CORAL[Math.floor(r() * 7)], s = (row === 0 ? 11 + r() * 9 : 6 + r() * 6) * big; KIND[kd](g, x, y, s * (kd === 4 ? .8 : 1), r, c, h); } }
  };
  const kelpStatic = (g, x, by, r, col, sc) => { g.strokeStyle = g.fillStyle = col; g.lineWidth = .8 * sc; const ph = r() * 6, f = (y) => x + Math.sin(y * .03 + ph) * 5 * sc; g.beginPath(); g.moveTo(f(by), by); for (let y = by; y > -6; y -= 6) g.lineTo(f(y), y); g.stroke(); g.beginPath(); let s = 1; for (let y = by - 8; y > -6; y -= 5.5 * sc) { s = -s; const X = f(y), l = (8 + r() * 6) * sc; g.moveTo(X, y); g.quadraticCurveTo(X + s * l * .5, y - l * .5, X + s * l, y - l * .25); g.quadraticCurveTo(X + s * l * .5, y + l * .02, X, y); } g.fill(); };
  // the whole still reef, b = 0 deep, 1 bright
  const reef = (g, k, w, h, b) => {
    const deep = "#0b3355", wat = b ? "#49bcc8" : "#114a70";
    const hx = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
    const mixh = (p, q, m) => { p = hx(p); q = hx(q); return "#" + p.map((v, i) => Math.round(v + (q[i] - v) * m).toString(16).padStart(2, "0")).join(""); };
    const C = (haze) => (hex, d) => { let v = d > 0 ? mixh(hex, "#173a5c", d) : mixh(hex, "#fff6d8", -d); if (!b) v = mixh(mixh(v, deep, .56), "#2f86a8", .1); return mixh(v, wat, haze); };
    g.fillStyle = lin(g, 0, h, b ? [[0, "#d2f7ea"], [.2, "#96e6e0"], [.48, "#4fc4cf"], [.8, "#2ea2ba"], [1, "#2490ad"]] : [[0, "#2a7fa6"], [.25, "#1a628c"], [.55, "#104468"], [.85, "#0a2d4c"], [1, "#08253f"]]); g.fillRect(0, 0, w, h);
    g.save(); g.translate(w * SUN, 0); g.scale(1.7, 1); k.glow(g, 0, -4, 150, b ? "#fffbe0" : "#6fd0dc", b ? .5 : .42); k.glow(g, 0, 4, 54, b ? "#fffdf0" : "#c4f3ec", b ? .6 : .34); g.restore();
    const r = k.rng(77);
    // far ridges, further = closer to the water colour
    [[118, 15, .035, b ? "#58c1cb" : "#175478"], [129, 11, .052, b ? "#3ba9bb" : "#124566"]].forEach((v, j) => {
      const f = (x) => v[0] - Math.sin(x * v[2] + j * 2 + 1) * v[1] * .55 - Math.sin(x * v[2] * .43 + j) * v[1] - Math.sin(x * .31 + j) * 1.3;
      if (j === 0) for (let i = 0; i < w / 15; i++) { const x = r() * w, d = Math.abs(x / w - SUN + .04) * w; if (d > 58) kelpStatic(g, x, 140, r, k.col(b ? "#4db6be" : "#16557a", .75), .8 + r() * .4); }
      g.fillStyle = lin(g, v[0] - 26, 152, [[0, v[3]], [1, wat]]); g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w + 3; x += 3) g.lineTo(x, f(x)); g.lineTo(w, h); g.fill();
      for (let i = 0; i < w / 9; i++) { const x = r() * w, y = f(x) + 1, s = 2 + r() * 5 + j * 1.5; g.fillStyle = v[3]; g.beginPath(); if (r() < .5) g.ellipse(x, y, s, s * .8, 0, 0, 7); else { g.moveTo(x - 1, y + 1); g.lineTo(x - s * .7, y - s * 1.2); g.lineTo(x - .3, y - s * .6); g.lineTo(x + s * .2, y - s * 1.6); g.lineTo(x + .7, y - s * .5); g.lineTo(x + s * .9, y - s); g.lineTo(x + 1.4, y + 1); } g.fill(); }
    });
    // sand floor
    const sf = (x) => 143 + Math.sin(x * .021 + 1) * 3 + Math.sin(x * .06) * 1;
    g.fillStyle = lin(g, 138, h, b ? [[0, "#63c3c4"], [.35, "#b9dcbf"], [1, "#d9d6aa"]] : [[0, "#164f70"], [.4, "#1f5b76"], [1, "#1b4a63"]]); g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w + 4; x += 4) g.lineTo(x, sf(x)); g.lineTo(w, h); g.fill();
    for (let i = 0; i < 13; i++) { const y = 147 + i * i * .22 + i * .9; for (let x = -20 + r() * 20; x < w; x += 24 + r() * 26) { const l = 14 + r() * 20; g.lineWidth = .4 + i * .06; g.strokeStyle = b ? k.col("#5fa9a4", .5) : k.col("#0c3350", .6); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y - 2, x + l, y + .4); g.stroke(); g.strokeStyle = b ? k.col("#fffbe0", .6) : k.col("#4b93a8", .35); g.beginPath(); g.moveTo(x, y + .8); g.quadraticCurveTo(x + l / 2, y - 1.2, x + l, y + 1.2); g.stroke(); } }
    // middle reefs: hazy ones further back, then the main ones
    const n = Math.max(1, Math.round((w - 200) / 190));
    for (let i = 0; i <= n; i++) mound(g, k, w * SUN + 8 + (i - Math.round(n * SUN)) * 178, 149, 30 + (i % 3) * 8, 13 + (i % 2) * 6, 40 + i * 7, C(.42), .62);
    mound(g, k, w * .33, 163, 66, 30, 5, C(.06), 1); mound(g, k, w - 30, 164, 50, 35, 11, C(.06), 1);
    if (w > 600) { mound(g, k, w * .6, 165, 48, 21, 23, C(.06), .95); mound(g, k, w * .1, 163, 44, 26, 31, C(.06), 1); mound(g, k, w * .78, 158, 34, 16, 37, C(.2), .8); }
    // starfish, shells and stones on the open sand
    const c = C(.08); for (let i = 0; i < w / 14; i++) { const x = r() * w, y = 156 + r() * 14, s = .8 + r() * 2; g.fillStyle = c("#2a5a6c", .2); g.globalAlpha = .5; g.beginPath(); g.ellipse(x - s * .7, y + s * .5, s * 1.5, s * .5, 0, 0, 7); g.fill(); g.globalAlpha = 1; g.fillStyle = c("#a9a48e", .2); g.beginPath(); g.ellipse(x, y, s * 1.2, s * .8, 0, 0, 7); g.fill(); g.fillStyle = c("#e6dcb8", 0); g.beginPath(); g.ellipse(x + s * .3, y - s * .25, s * .7, s * .35, 0, 0, 7); g.fill(); }
    [[.565, 164], [.13, 168], [.72, 167]].forEach((v) => { g.fillStyle = c("#ff8a5c", 0); g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * .628 + .3, q = i % 2 ? 1.5 : 4.6; g.lineTo(v[0] * w + Math.cos(a) * q, v[1] + Math.sin(a) * q * .55); } g.fill(); });
  };
  const caustic = (k, w, seed) => make(w, 46, 1.6, (g) => { const r = k.rng(seed), P = [], N = Math.ceil(w / 15) + 2, R = 9; for (let j = 0; j < R; j++) { P.push([]); for (let i = 0; i < N; i++) P[j].push([(i - .5 + (j % 2) * .5 + (r() - .5) * .75) * 15, 7 + j * j * .5 + j * 1.3 + (r() - .5) * (1.6 + j * .4)]); }
    g.strokeStyle = "#fffbe2"; const e = (a, b, j) => { g.lineWidth = (.3 + r() * .8) * (.5 + j * .1); g.globalAlpha = .4 + r() * .6; g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo((a[0] + b[0]) / 2 + (r() - .5) * 5, (a[1] + b[1]) / 2 + (r() - .5) * 2.4, b[0], b[1]); g.stroke(); };
    for (let j = 0; j < R; j++) for (let i = 0; i < N; i++) { if (i + 1 < N && r() < .85) e(P[j][i], P[j][i + 1], j); if (j + 1 < R && r() < .8) e(P[j][i], P[j + 1][i], j); }
    g.globalAlpha = 1; g.globalCompositeOperation = "destination-in"; g.fillStyle = lin(g, 4, 46, [[0, "rgba(0,0,0,0)"], [.25, "rgba(0,0,0,.8)"], [1, "#000"]]); g.fillRect(0, 0, w, 46); });
  const build = (w, h, u, k) => {
    const q = u < 1.2 ? 3 : u * 2, r = k.rng(19), s = { key: w + "|" + h + "|" + u };
    s.deep = make(w, h, q, (g) => reef(g, k, w, h, 0)); s.lit = make(w, h, q, (g) => reef(g, k, w, h, 1));
    s.ca = [caustic(k, w, 3), caustic(k, w, 8), caustic(k, w, 21)];
    s.beam = make(40, 200, 1, (g) => { const a = g.createLinearGradient(0, 0, 40, 0); [[0, 0], [.25, .16], [.42, .75], [.55, 1], [.66, .6], [.82, .14], [1, 0]].forEach((v) => a.addColorStop(v[0], "rgba(226,255,240," + v[1] + ")")); g.fillStyle = a; g.fillRect(0, 0, 40, 200); g.globalCompositeOperation = "destination-in"; g.fillStyle = lin(g, 0, 200, [[0, "#000"], [.35, "rgba(0,0,0,.75)"], [1, "rgba(0,0,0,0)"]]); g.fillRect(0, 0, 40, 200); });
    // the skin of the water from below: long ripples, bigger overhead
    s.top = make(w + 60, 50, 2, (g) => { for (let i = 0; i < w * .7; i++) { const d = r(), y = 46 - d * d * 46, l = 3 + d * 20, x = r() * (w + 60), f = r(); g.globalAlpha = (.25 + .5 * r()) * (.35 + d * .65); g.fillStyle = f < .62 ? "#ffffff" : "#4cbfca"; g.beginPath(); g.moveTo(x - l, y); g.quadraticCurveTo(x - l * .2, y - 1 - d * 2.4, x + l, y + (f - .5) * 2); g.quadraticCurveTo(x + l * .1, y + .3 + d * 1.2, x - l, y); g.fill(); } });
    // near dark edge
    s.near = make(w, 60, q, (g) => { const f = "#07243b"; const rock = (x0, x1, ht, sd) => { const rr = k.rng(sd), y = (x) => 60 - ht * Math.pow(Math.max(0, 1 - Math.pow((x * 2 - x0 - x1) / (x1 - x0), 2)), .7) - Math.sin(x * .3) * .9; g.fillStyle = f; g.beginPath(); g.moveTo(x0, 60); for (let x = x0; x <= x1; x += 2) g.lineTo(x, y(x)); g.lineTo(x1, 60); g.fill(); const c = (h, d) => (d < 0 ? "#1b5872" : d > 0 ? "#061d31" : "#0b2f49"); for (let x = x0 + 9; x < x1 - 8; x += 8 + rr() * 6) KIND[[0, 2, 4, 5][Math.floor(rr() * 4)]](g, x, y(x) + 1, 11 + rr() * 9, rr, c, f); };
      rock(-46, 66, 17, 4); rock(w - 74, w + 50, 13, 9); if (w > 600) { rock(w * .44, w * .57, 8, 14); } });
    s.kelp = []; const add = (x, by, sc) => s.kelp.push({ x, by, sc, ph: r() * 6.3, ln: Array.from({ length: 34 }, () => .75 + r() * .5) });
    [6, 24, 41, 63].forEach((x, i) => add(x, 157 + (i % 2) * 5, .82 + (i % 3) * .13)); [w - 62, w - 36, w - 14].forEach((x, i) => add(x, 160 - (i % 2) * 5, .85 + i * .1));
    if (w > 600) [.105, .13, .165, .515, .545, .805, .84].forEach((f, i) => add(w * f, 156 + (i % 3) * 3, .78 + (i % 3) * .14));
    s.sh = Array.from({ length: Math.round(50 + w * .03) }, () => { const a = r() * 6.3, d = Math.sqrt(r()); return [Math.cos(a) * d * 44, Math.sin(a) * d * 16, 1.1 + r() * .7, r() * 6]; });
    s.sm = Array.from({ length: Math.round(w / 17) }, () => [r(), r(), .8 + r() * .6, r() * 6]);
    s.dust = Array.from({ length: Math.round(w / 9) }, () => [r() * w, r() * 150, .3 + r() * .7, r() * 6]);
    s.beams = []; for (let x = -30; x < w + 40; x += 34 + r() * 26) s.beams.push([x, 12 + r() * 30, r() * 6, .1 + r() * .16, .5 + r() * .5]);
    return s; };
  const get = (W, H, u, k) => { const w = W / u, h = H / u; if (!S || S.key !== w + "|" + h + "|" + u) S = build(w, h, u, k); return S; };
  // one swaying strand: blades go into path a (away from the sun) or b (towards it)
  const strand = (e, t, sun, a, b, st) => { const f = (y) => { const q = (e.by - y) / 150; return e.x + Math.sin(y * .024 + e.ph - t * .42) * 7 * Math.pow(Math.max(0, q), 1.1) + Math.sin(t * .23 + e.ph) * 5 * q; }; st.moveTo(e.x, e.by); for (let y = e.by; y > -10; y -= 9) st.lineTo(f(y), y); let s = e.ph > 3 ? 1 : -1, i = 0; const to = sun > e.x ? 1 : -1;
    for (let y = e.by - 9; y > -6; y -= 6.2 * e.sc) { s = -s; const X = f(y), l = 17 * e.sc * e.ln[i++ % 34] * Math.min(1, .45 + (e.by - y) / 60), w = Math.sin(t * .9 - y * .05 + e.ph) * .22, tx = X + s * l * (1 - w * w * .5), ty = y - l * (.38 + w * s * .6 + (e.ln[(i * 7) % 34] - 1) * .9), P = s === to ? b : a; P.moveTo(X, y); P.quadraticCurveTo(X + s * l * .42, y - l * .58, tx, ty); P.quadraticCurveTo(X + s * l * .5, y + l * .1, X, y); P.moveTo(X + s * 2.6, y - .8); P.arc(X + s * 1.6, y - .8, 1.05, 0, 7); } };
  const fish = (g, x, y, s, d, a) => { const c = Math.cos(a) * d, n = Math.sin(a); const X = (p, q) => x + (p * c) * s, Y = (p, q) => y + (q + p * n) * s; g.moveTo(X(3), Y(3, 0)); g.quadraticCurveTo(X(.6), Y(.6, -1.7), X(-2.2), Y(-2.2, -.2)); g.lineTo(X(-3.7), Y(-3.7, -1.3)); g.lineTo(X(-3.2), Y(-3.2, 0)); g.lineTo(X(-3.7), Y(-3.7, 1.3)); g.lineTo(X(-2.2), Y(-2.2, .2)); g.quadraticCurveTo(X(.6), Y(.6, 1.6), X(3), Y(3, 0)); };
  const shoal = (g, L, cx, cy, ax, sp, t, sc, top, bel) => { const A = new Path2D(), B = new Path2D(); L.forEach((f) => { const T = t * sp - f[0] * .004 * (sp / .12), vx = Math.cos(T), d = Math.max(-1, Math.min(1, vx * 3.2)), x = cx + Math.sin(T) * ax + f[0] * (1 + .12 * Math.sin(t * .4 + f[3])), y = cy + Math.sin(T * 2.3) * 6 + f[1] + Math.sin(t * .8 + f[3]) * 1.2, s = f[2] * sc, D = Math.abs(d) < .16 ? (d < 0 ? -.16 : .16) : d; fish(A, x, y, s, D, Math.cos(T * 2.3) * .12); fish(B, x + .2 * s * D, y + .5 * s, s * .72, D, Math.cos(T * 2.3) * .12); }); g.fillStyle = top; g.fill(A); g.fillStyle = bel; g.fill(B); };
  // a manta seen from a little above, gliding left: both wing tips rise and sink together, the tips a beat late
  const ray = (g, k, x, y, s, t, m) => { const f = Math.sin(t * 1.3), l = Math.sin(t * 1.3 - .9), a = 2 * f, b = 6 * l; g.save(); g.translate(x, y + f * 1.4); g.rotate(.05 * Math.cos(t * .3)); g.scale(s, s); const dk = k.mix("#0f3d60", "#2a7893", m), md = k.mix("#1b5c82", "#4497ae", m), hi = k.mix("#5fb0c6", "#d6f8ef", m);
    g.strokeStyle = dk; g.lineWidth = .9; g.beginPath(); g.moveTo(11, 0); g.quadraticCurveTo(17, .6 + f * .6, 23, -.4 - l); g.stroke();
    g.fillStyle = md; g.beginPath(); g.moveTo(-10, -2.5); g.bezierCurveTo(-7, -7 - a, -2, -11 - a, 13, -17 - b); g.bezierCurveTo(7, -11 - b * .6, 5, -6 - a * .5, 11, -1); g.lineTo(0, 1); g.fill();
    g.fillStyle = dk; g.beginPath(); g.moveTo(-10, 2.5); g.bezierCurveTo(-8, 9 - a, -2, 15 - a, 14, 21 - b); g.bezierCurveTo(8, 14 - b * .6, 5, 7 - a * .5, 11, 1); g.lineTo(0, -1); g.fill();
    g.beginPath(); g.moveTo(-11.5, -2.6); g.bezierCurveTo(-6, -5.6, 4, -4.4, 12, 0); g.bezierCurveTo(4, 5.4, -6, 6, -11.5, 2.8); g.quadraticCurveTo(-10.2, 0, -11.5, -2.6); g.fill();
    for (const z of [-1, 1]) { g.beginPath(); g.moveTo(-9.5, z * 3.6); g.quadraticCurveTo(-14, z * 4.4, -16, z * 1.9); g.quadraticCurveTo(-13.4, z * 2.6, -10.8, z * 1.2); g.fill(); }
    g.fillStyle = hi; g.globalAlpha = .55; g.beginPath(); g.moveTo(-6.5, -3.6); g.quadraticCurveTo(-3, -7.4 - a, 3, -9 - a); g.quadraticCurveTo(-1, -6 - a * .5, -2.2, -3); g.fill(); g.beginPath(); g.moveTo(-6.5, 3.8); g.quadraticCurveTo(-4, 8 - a, 2, 10.5 - a); g.quadraticCurveTo(-1, 7 - a * .5, -2.2, 3.4); g.fill();
    g.strokeStyle = hi; g.globalAlpha = .8; g.lineWidth = .6; g.beginPath(); g.moveTo(-10, -2.9); g.bezierCurveTo(-7, -7 - a, -2, -11 - a, 13, -17 - b); g.stroke(); g.globalAlpha = 1; g.restore(); };
  const breath = (t) => { const f = t / BR - Math.floor(t / BR); return .5 - .5 * Math.cos(f < .4 ? f / .4 * Math.PI : Math.PI + (f - .4) / .6 * Math.PI); };   // lungs: 0 empty, 1 full
  const dpos = (t, w, m) => [w * (.31 + .07 * m) + Math.sin(t * .13) * 9, 98 - 14 * m + 3 - breath(t - .8) * 6, -.1 - .07 * Math.sin(t * .17) - .05 * m];
  const DS = 1.32;
  const diver = (g, k, t, x, y, a, m) => {
    const suit = k.mix("#0a2238", "#17405c", m), suit2 = k.mix("#15405e", "#2b6a86", m), rim = k.mix("#7cc9d6", "#eafff2", m), acc = k.mix("#d9704f", "#ff8a5a", m), acc2 = k.mix("#f7b07a", "#ffd9a0", m), dark = k.mix("#7d3b3c", "#c45745", m);
    g.save(); g.translate(x, y); g.rotate(a); g.scale(DS, DS); g.lineCap = g.lineJoin = "round";
    const leg = (ph, far) => { const s = Math.sin(t * 1.5 + ph), s2 = Math.sin(t * 1.5 + ph - .8), s3 = Math.sin(t * 1.5 + ph - 1.6), a1 = Math.PI + .1 - s * .2, a2 = a1 - .12 + s2 * .22, a3 = a2 + s3 * .3; const hx = -6, hy = .6, kx = hx + Math.cos(a1) * 10, ky = hy + Math.sin(a1) * 10, fx = kx + Math.cos(a2) * 9.5, fy = ky + Math.sin(a2) * 9.5, tx = fx + Math.cos(a3) * 13, ty = fy + Math.sin(a3) * 13, nx = -Math.sin(a3), ny = Math.cos(a3);
      g.strokeStyle = far ? suit2 : suit; g.lineWidth = 4.4; g.beginPath(); g.moveTo(hx, hy); g.lineTo(kx, ky); g.stroke(); g.lineWidth = 3.1; g.beginPath(); g.moveTo(kx, ky); g.lineTo(fx, fy); g.stroke();
      if (!far) { g.strokeStyle = rim; g.globalAlpha = .7; g.lineWidth = .5; g.beginPath(); g.moveTo(hx, hy - 2.1); g.lineTo(kx, ky - 1.9); g.lineTo(fx, fy - 1.4); g.stroke(); g.globalAlpha = 1; }
      g.fillStyle = far ? dark : acc; g.beginPath(); g.moveTo(fx + 1.5 - nx * 1.5, fy - ny * 1.5); g.quadraticCurveTo(fx - 6 - nx, fy - ny * 2, tx - nx * 2.6, ty - ny * 2.6); g.lineTo(tx + 1.2, ty); g.lineTo(tx + nx * 2.4, ty + ny * 2.4); g.quadraticCurveTo(fx - 5, fy + ny * 1.6, fx + 1.5 + nx * 1.5, fy + ny * 1.5); g.fill(); if (!far) { g.strokeStyle = acc2; g.lineWidth = .5; g.beginPath(); g.moveTo(fx - nx * 1.1, fy - ny * 1.1); g.lineTo(tx - nx * 2.2, ty - ny * 2.2); g.stroke(); } };
    // far arm, held out for balance
    const ar = Math.sin(t * .5) * 1.2; g.strokeStyle = suit2; g.lineWidth = 2.6; g.beginPath(); g.moveTo(9, 1); g.lineTo(13, 6 + ar * .4); g.lineTo(20, 6.5 + ar); g.stroke();
    leg(3.14, 1); leg(0, 0);
    // tank on the back
    g.fillStyle = acc; g.beginPath(); g.moveTo(-6, -7.6); g.lineTo(6.5, -8); g.quadraticCurveTo(9.3, -7.8, 9.3, -5.7); g.quadraticCurveTo(9.3, -3.7, 6.5, -3.4); g.lineTo(-6, -3); g.quadraticCurveTo(-8, -3.2, -8, -5.3); g.quadraticCurveTo(-8, -7.4, -6, -7.6); g.fill(); g.fillStyle = dark; g.fillRect(-7, -4.5, 15, 1.5); g.fillStyle = acc2; g.fillRect(-5.5, -7.1, 12.5, .9); g.fillStyle = suit; g.fillRect(-2.4, -8, 1.2, 5); g.fillRect(3.4, -8.1, 1.2, 5); g.fillStyle = rim; g.fillRect(9.2, -6.6, 1.8, 1.7);
    // body, the chest swells a little with the breath
    const c = breath(t) * .8; g.fillStyle = suit; g.beginPath(); g.moveTo(-8, -2); g.quadraticCurveTo(0, -4, 9.5, -3.6); g.quadraticCurveTo(13, -3, 13, 0); g.quadraticCurveTo(11.5, 4 + c, 5, 4.4 + c); g.quadraticCurveTo(-2, 3.8, -8, 3); g.quadraticCurveTo(-9.6, .5, -8, -2); g.fill(); g.fillStyle = suit2; g.beginPath(); g.moveTo(-5, 1.6); g.quadraticCurveTo(3, 1.2, 11.5, .8); g.quadraticCurveTo(10, 3.2 + c, 5, 3.6 + c); g.quadraticCurveTo(-1, 3.2, -5, 1.6); g.fill(); g.fillStyle = acc; g.fillRect(-4.6, -3, 1.3, 6.6);
    // head, mask, regulator, hose
    g.fillStyle = suit; g.beginPath(); g.ellipse(16.4, -2.2, 4.1, 3.7, -.1, 0, 7); g.fill(); g.fillRect(11, -3.6, 4, 4.4); g.strokeStyle = rim; g.lineWidth = .6; g.beginPath(); g.ellipse(16.4, -2.2, 3.9, 3.5, -.1, 3.6, 5.6); g.stroke(); g.fillStyle = acc; g.beginPath(); g.ellipse(19.3, -2.6, 1.6, 2.1, -.15, 0, 7); g.fill(); g.fillStyle = k.mix("#9fe6ea", "#f2fffb", m); g.beginPath(); g.ellipse(19.8, -2.8, 1, 1.45, -.15, 0, 7); g.fill(); g.fillStyle = k.mix("#071a2c", "#123349", m); g.beginPath(); g.ellipse(19.4, .7, 1.5, 1.2, 0, 0, 7); g.fill(); g.strokeStyle = g.fillStyle; g.lineWidth = 1; g.beginPath(); g.moveTo(10, -5.6); g.bezierCurveTo(13, -8, 14, 3.4, 19, 1); g.stroke();
    // near arm with a small torch
    g.strokeStyle = suit; g.lineWidth = 3; g.beginPath(); g.moveTo(9, .4); g.lineTo(12, 6.4 + ar * .3); g.stroke(); g.lineWidth = 2.4; g.beginPath(); g.moveTo(12, 6.4 + ar * .3); g.lineTo(19.5, 7.4 + ar * .5); g.stroke(); g.fillStyle = acc2; g.fillRect(19.5, 6.4 + ar * .5, 4.2, 1.9); g.restore(); };
  SC["breathe-deeper"] = { cd: "tame-impala-the-slow-rush", song: /^breathe deeper/i,
    back(g, W, H, u, k) { const s = get(W, H, u, k); g.drawImage(s.deep, 0, 0, W, H); },
    move(g, W, H, u, k, t, p) {
      const s = get(W, H, u, k), w = W / u, h = H / u, m = k.ease((p - .06) / .8), sun = w * SUN; g.scale(u, u); g.lineCap = "round";
      if (m > 0) { g.globalAlpha = m; g.drawImage(s.lit, 0, 0, w, h);
        g.globalAlpha = m * .6; const o = 30 + Math.sin(t * .16) * 28; g.drawImage(s.top, -o, 0, w + 60, 50); g.globalAlpha = m * (.32 + .12 * Math.sin(t * .7)); g.drawImage(s.top, o - 60, Math.sin(t * .5) * 1.5, w + 60, 50); }
      // the dive boat waits above: only the hull and its little ladder hang below the skin of the water
      const bm = k.ease((m - .3) / .5); if (bm > 0) { g.save(); g.translate(sun + (w > 600 ? 66 : 16) + Math.sin(t * .2) * 2, 30 + Math.sin(t * .8) * .8); g.rotate(Math.sin(t * .6) * .015); g.globalAlpha = bm;
        g.fillStyle = "#3f97aa"; g.beginPath(); g.moveTo(-30, -1); g.bezierCurveTo(-22, 7, -10, 9.5, 4, 9.5); g.quadraticCurveTo(20, 9.5, 25, 6); g.lineTo(26, -1); g.fill();
        g.fillStyle = "#1f6a82"; g.beginPath(); g.moveTo(-24, 3.6); g.bezierCurveTo(-14, 8, -6, 9.5, 4, 9.5); g.quadraticCurveTo(20, 9.5, 25, 6); g.lineTo(25.4, 3); g.bezierCurveTo(12, 6.4, -8, 6.6, -24, 3.6); g.fill(); g.beginPath(); g.moveTo(-9, 9); g.lineTo(17, 9); g.lineTo(16, 11.6); g.lineTo(1, 11.6); g.fill();
        g.strokeStyle = "#1f6a82"; g.lineWidth = .7; g.beginPath(); g.moveTo(22, 8); g.lineTo(22, 11.4); g.moveTo(20.4, 9.2); g.lineTo(23.6, 13.4); g.moveTo(23.6, 9.2); g.lineTo(20.4, 13.4); g.moveTo(28, -1); g.lineTo(28.6, 14); g.moveTo(31, -1); g.lineTo(31.6, 14); for (let i = 0; i < 4; i++) { g.moveTo(28.2 + i * .13, 2.5 + i * 3.4); g.lineTo(31.2 + i * .13, 2.5 + i * 3.4); } g.stroke();
        g.fillStyle = "#f4fffa"; g.beginPath(); g.moveTo(-40, -1); g.quadraticCurveTo(-28, -3.4, 0, -3); g.quadraticCurveTo(30, -3.4, 42, -.6); g.quadraticCurveTo(30, 1.4 + Math.sin(t * 1.1) * .4, 14, .4); g.quadraticCurveTo(-4, 1.8, -18, .5); g.quadraticCurveTo(-30, 1.6, -40, -1); g.fill(); g.restore(); }
      // light nets on the floor, three pictures melting into each other
      g.globalCompositeOperation = "lighter"; for (let i = 0; i < 3; i++) { const a = Math.max(0, Math.cos(t * .75 - i * 2.094)); if (a > .01) { g.globalAlpha = a * (.1 + .42 * m); g.drawImage(s.ca[i], 0, 136, w, 46); } }
      // swinging shafts, fanned out from the sun
      s.beams.forEach((b, i) => { const a = (.5 + .5 * Math.sin(t * b[3] * 1.7 + b[2])) * b[4], an = -(b[0] - sun) / (w * .55 + 140) * .62 + Math.sin(t * .15 + b[2]) * .045; g.globalAlpha = a * (.36 - .06 * m) * Math.max(.3, 1 - Math.abs(b[0] - sun) / 420); g.save(); g.translate(b[0], -8); g.rotate(an); g.drawImage(s.beam, -b[1] * .5, 0, b[1], 176); g.restore(); });
      g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
      // a ray crosses the open water now and then
      const rt = ((t + 10) % 57 + 57) % 57 / 32; if (rt > 0 && rt < 1) ray(g, k, w * 1.12 + 20 - rt * (w * 1.24 + 60), 60 - Math.sin(rt * 3.14) * 9, .92, t, m);
      // the silver shoal turns as one
      shoal(g, s.sh, w * (w > 600 ? .6 : .72), 98, 34, .19, t, 1, k.mix("#2d7596", "#2c89a4", m), k.mix("#9fd9df", "#f4fff6", m)); if (w > 600) shoal(g, s.sh, w * .87, 78, 30, .15, t + 9, .7, k.mix("#246585", "#4aa9bb", m), k.mix("#5fa9bc", "#d8f8ee", m));
      // kelp
      const A = new Path2D(), B = new Path2D(), T = new Path2D(); s.kelp.forEach((e) => strand(e, t, sun, A, B, T)); g.strokeStyle = k.mix("#1c4a4c", "#6f7a2c", m); g.lineWidth = 1.3; g.stroke(T); g.fillStyle = k.mix("#123f4c", "#5c7a34", m); g.fill(A); g.fillStyle = k.mix("#2c6a5c", "#b9a83e", m); g.fill(B);
      // reef fish in coral orange, over the main reef
      const O = new Path2D(); s.sm.forEach((f, i) => { const x0 = i % 3 ? w * .33 + (f[0] - .5) * 130 : f[0] * w, T = t * .34 + f[3], x = x0 + Math.sin(T) * 9, y = 113 + f[1] * 22 + Math.sin(T * 1.7) * 2, d = Math.cos(T) * 3; fish(O, x, y, f[2] * .95, Math.abs(d) < .18 ? (d < 0 ? -.18 : .18) : k.cl(d, -1, 1), 0); }); g.fillStyle = k.mix("#c9705c", "#ff8748", m); g.fill(O);
      // torch cone, strong in the deep, lost in daylight
      const D = dpos(t, w, m), ca = Math.cos(D[2]) * DS, sa = Math.sin(D[2]) * DS, at = (P, a, b) => { const c = Math.cos(P[2]) * DS, n = Math.sin(P[2]) * DS; return [P[0] + a * c - b * n, P[1] + a * n + b * c]; };
      const to = 1 - k.ease(m / .75); if (to > .01) { const q = at(D, 24, 7.4); g.save(); g.translate(q[0], q[1]); g.rotate(.34 + Math.sin(t * .4) * .06); g.globalCompositeOperation = "lighter"; const L = g.createLinearGradient(0, 0, 82, 0); L.addColorStop(0, k.col("#ffe3a8", .24 * to)); L.addColorStop(.3, k.col("#ffd890", .085 * to)); L.addColorStop(1, k.col("#ffd890", 0)); g.fillStyle = L; for (const z of [1, .84, .68, .5, .3]) { g.beginPath(); g.moveTo(0, -.8); g.lineTo(82, -17 * z); g.quadraticCurveTo(88, 0, 82, 17 * z); g.lineTo(0, .8); g.fill(); } g.restore(); }
      diver(g, k, t, D[0], D[1], D[2], m);
      // bubbles leave on every slow breath out, spread and flatten on the way up
      const n0 = Math.floor(t / BR), ring = new Path2D(), dot = new Path2D(); for (let n = n0 - 2; n <= n0; n++) for (let i = 0; i < 20; i++) { const t0 = (n + .42) * BR + i * .15 + .08 * Math.sin(i * 7.1 + n), a = t - t0; if (a < 0 || a > 9) continue; const q = at(dpos(t0, w, m), 20, 1.4), z = .55 + .45 * Math.sin(i * 12.99 + n * 4.1), r = (.7 + z * 1.9) * (.6 + Math.min(1, a / 5) * .75) * Math.min(1, .2 + a * 4), y = q[1] - a * (11 + z * 5) + 2 * Math.exp(-a * 3), x = q[0] + 5 * (1 - Math.exp(-a * 2)) * (.4 + z * .6) + Math.sin(a * 2.2 + i * 1.9) * (1 + a * .55) + Math.sin(i * 5.3) * a * .9; if (y < 10) continue; ring.moveTo(x + r * 1.15, y); ring.ellipse(x, y, r * 1.15, r * .88, 0, 0, 6.2832); dot.moveTo(x + r * .8, y - r * .3); dot.arc(x + r * .4, y - r * .3, r * (.32 + .1 * m), 0, 7); }
      g.fillStyle = k.mix("#8fdbe6", "#5fc3d2", m, .24 + .3 * m); g.fill(ring); g.lineWidth = .7; if (m > .02) { g.strokeStyle = k.col("#176f8c", .9 * m); g.stroke(ring); } g.save(); g.translate(-.35 * m, -.4 * m); g.strokeStyle = k.mix("#a9e6ec", "#ffffff", m, .9); g.lineWidth = .55; g.stroke(ring); g.restore(); g.fillStyle = "#ffffff"; g.fill(dot);
      // drifting specks
      g.fillStyle = k.mix("#a5dbe0", "#ffffff", m, .5); g.beginPath(); s.dust.forEach((d) => { const x = (d[0] + t * 1.6 * d[2]) % w, v = (d[1] + t * .9 * d[2]) % 150, y = 12 + v + Math.sin(t * .5 + d[3]) * 2, z = d[2] * k.cl(Math.min(v, 150 - v) / 8, 0, 1); g.rect(x, y, z, z); }); g.fill();
      g.drawImage(s.near, 0, h - 60, w, 60);
    } };
}
