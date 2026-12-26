// Original drawing; no cover art, logos, characters or lyrics.
{
  // all lengths are in units of u. An electrical shop at night: the wall of sets gives the cold and pink light, the store room the warm one
  let S = null;
  const BPM = 134, V = 6.5 * BPM / 60;   // two workers take one step every second beat
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const lin = (g, x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach((s) => q.addColorStop(s[0], s[1])); return q; };
  const box = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const shade = (g, x, y, rx, ry, a) => { g.save(); g.translate(x, y); g.scale(1, ry / rx); const q = g.createRadialGradient(0, 0, 0, 0, 0, rx); q.addColorStop(0, "rgba(6,7,18," + a + ")"); q.addColorStop(.6, "rgba(6,7,18," + a * .6 + ")"); q.addColorStop(1, "rgba(6,7,18,0)"); g.fillStyle = q; g.fillRect(-rx, -rx, rx * 2, rx * 2); g.restore(); };
  const TINT = ["#ff6f9f", "#48d3ea", "#a884ff", "#ff9a7a", "#4fe0d0"];
  const CASE = [["#6d4632", "#8f6044", "#4a2e25"], ["#2a2c40", "#3d4058", "#1b1c2c"], ["#c3b7a5", "#ded3bf", "#8d8279"], ["#b65a72", "#d57c8e", "#7d3b52"], ["#3f7580", "#5b98a0", "#295059"], ["#7b5038", "#a06d4c", "#523427"]];
  const layout = (w, h) => {
    const fy = h - 42, ex = Math.max(0, w - 390), L = { fy };
    let x = 24;
    if (w > 620) { L.win = [30, 104]; x = 152; }
    L.tx = x; L.tw = Math.max(110, Math.min(200, w - 190)) + Math.min(100, ex * .2); x += L.tw + 11;
    L.fr = []; for (let i = 0, n = w > 620 ? 4 : 3; i < n; i++) { L.fr.push(x); x += 23.5; }
    L.door = [x + 9, 56]; x += 76; L.wash = [];
    while (x < w - 104 && L.wash.length < 5) { L.wash.push(x + 4); x += 27; }
    L.pile = x + (L.wash.length ? 14 : 4); return L;
  };
  // the sets: three rows, packed like bricks
  const sets = (k, L) => { const r = k.rng(77), A = [];
    [[-5, 27], [-39, 26], [-72, 25]].forEach((row, j) => { const n = Math.round(L.tw / 41) + (j === 1 ? 1 : 0), ws = []; let sum = 0; for (let i = 0; i < n; i++) { const v = 30 + r() * 13; ws.push(v); sum += v; }
      const f = (L.tw - 12 - (n - 1) * 3) / sum; let x = L.tx + 6; ws.forEach((v, i) => { const tw = v * f, th = row[1] - r() * 4, y = L.fy + row[0] - th, side = r() < .55, c = CASE[(i * 2 + j * 3 + Math.floor(r() * 2)) % 6];
        A.push({ x, y, w: tw, h: th, side, c, j, sx: x + 2.6, sy: y + 2.6, sw: tw - (side ? 11.5 : 5.2), sh: th - (side ? 5.2 : 8.4), a: r() }); x += tw + 3; }); });
    // order in which they come on: neighbours do not follow each other
    const o = A.map((v, i) => i).sort((a, b) => ((a * 7 + 3) % 17) - ((b * 7 + 3) % 17) || a - b);
    o.forEach((i, n) => { A[i].on = n < 3 ? -1 : .055 + (n - 3) / (A.length - 3) * .72; }); return A; };
  const glass = (g, s, r) => { rr(g, s.sx, s.sy, s.sw, s.sh, r); };
  const cases = (g, k, T) => T.forEach((s, i) => {
    const [m, hi, lo] = s.c;
    if (s.j === 2 && i % 2 === 0) { const ax = s.x + s.w * .5; g.strokeStyle = "#8790ab"; g.lineWidth = .6; g.beginPath(); g.moveTo(ax - 8 - s.a * 3, s.y - 11); g.lineTo(ax, s.y); g.lineTo(ax + 7, s.y - 12 + s.a * 3); g.stroke(); box(g, ax - 8.6 - s.a * 3, s.y - 11.6, 1.2, 1.2, "#aab2cc"); box(g, ax + 6.4, s.y - 12.6 + s.a * 3, 1.2, 1.2, "#aab2cc"); rr(g, ax - 3, s.y - 1.6, 6, 2.4, 1); g.fillStyle = lo; g.fill(); }
    rr(g, s.x, s.y, s.w, s.h, 2.2); g.fillStyle = lin(g, 0, s.y, 0, s.y + s.h, [[0, hi], [.12, m], [1, lo]]); g.fill();
    box(g, s.x + 2, s.y + .3, s.w - 4, .6, k.col("#ffffff", .22));
    rr(g, s.sx - 1, s.sy - 1, s.sw + 2, s.sh + 2, 3.4); g.fillStyle = "#11121e"; g.fill();
    if (s.side) { const px = s.sx + s.sw + 4.6; g.fillStyle = lo; rr(g, px - 2.8, s.y + 2.4, 5.8, s.h - 4.8, 1); g.fill(); [4.8, 9.6].forEach((d) => { g.fillStyle = "#1a1a26"; g.beginPath(); g.arc(px, s.y + d + .5, 1.9, 0, 7); g.fill(); g.fillStyle = "#d8d2c6"; g.beginPath(); g.arc(px, s.y + d, 1.5, 0, 7); g.fill(); box(g, px - .3, s.y + d - 1.4, .6, 1.5, "#4b4650"); }); for (let y = s.y + 13; y < s.y + s.h - 4; y += 1.7) box(g, px - 2, y, 4, .7, "#15151f"); }
    else { const y = s.y + s.h - 3.3; for (let q = 0; q < 6; q++) box(g, s.x + 4 + q * 1.8, y - 1, 1, 2, "#15151f"); [6, 10, 14].forEach((d) => { g.fillStyle = "#d8d2c6"; g.beginPath(); g.arc(s.x + s.w - d, y, 1.1, 0, 7); g.fill(); }); }
  });
  // seamless strips the sets look at: abstract shapes only, period 160
  const strips = (k) => [0, 1, 2, 3].map((n) => make(240, 60, 2, (g) => { const r = k.rng(n + 40), each = (f) => { for (let d = -160; d <= 240; d += 160) { g.save(); g.translate(d, 0); f(); g.restore(); } };
    if (n === 0) { box(g, 0, 0, 240, 60, lin(g, 0, 0, 0, 60, [[0, "#5b2a86"], [.45, "#ff5f98"], [.75, "#ffc08a"], [1, "#ffd9a0"]])); each(() => { g.fillStyle = "#fff2cf"; [40, 118].forEach((x, i) => { g.beginPath(); g.arc(x, 27 + i * 5, 12, 0, 7); g.fill(); }); }); [["#c43f86", 34, 5, 2], ["#5a2f92", 42, 5, 3], ["#223a80", 51, 3, 5]].forEach((v) => { g.fillStyle = v[0]; g.beginPath(); g.moveTo(0, 60); for (let x = 0; x <= 240; x += 3) g.lineTo(x, v[1] + Math.sin(x / 160 * 6.2832 * v[3] + v[1]) * v[2]); g.lineTo(240, 60); g.fill(); }); }
    if (n === 1) { box(g, 0, 0, 240, 60, "#123a6b"); each(() => { [[36, 28], [92, 34], [142, 24]].forEach((c, j) => { for (let q = 6; q > 0; q--) { g.fillStyle = [["#0f7fae", "#48d9ec"], ["#d8488c", "#ffd3dd"], ["#0f8f9e", "#9df3ec"]][j][q % 2]; g.beginPath(); g.arc(c[0], c[1], q * 4.4, 0, 7); g.fill(); } }); }); }
    if (n === 2) { box(g, 0, 0, 240, 60, "#3a2a86"); each(() => { ["#ff6aa6", "#8a62f2", "#3fd0ea", "#f8e2f4", "#5a3cc0", "#ff9c86", "#2f8be0", "#c062ea"].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.moveTo(i * 20, 60); g.lineTo(i * 20 + 34, 0); g.lineTo(i * 20 + 34 + (i % 2 ? 7 : 12), 0); g.lineTo(i * 20 + (i % 2 ? 7 : 12), 60); g.fill(); }); }); }
    if (n === 3) { box(g, 0, 0, 240, 60, lin(g, 0, 0, 0, 60, [[0, "#ff7d8a"], [1, "#8c3f9c"]])); const B = []; for (let i = 0; i < 20; i++) B.push([r() * 160, r() * 60, 5 + r() * 10, ["#ffd2a6", "#ff5b8e", "#56cfe6", "#6a3bb0", "#fff0dc"][i % 5]]); each(() => B.forEach((b) => { g.fillStyle = b[3]; g.beginPath(); g.ellipse(b[0], b[1], b[2] * 1.5, b[2] * .7, -.5, 0, 7); g.fill(); })); }
  }));
  // the one large picture that all sets share in the end: two layers of ribbons, period P
  const ribbons = (P, more, H, list, bg) => { const E = P + more + 4; return make(E, H, 2, (g) => { if (bg) box(g, 0, 0, E, H, bg(g)); list.forEach((v) => { const y = (x) => H * v[1] + Math.sin(x / P * 6.2832 * v[2] + v[3]) * H * v[4] + Math.sin(x / P * 6.2832 * (v[2] + 2) + v[3] * 2) * H * .025, th = (x) => H * v[5] * (.65 + .35 * Math.sin(x / P * 6.2832 * (v[2] + 1) + v[3])); g.fillStyle = v[0]; g.beginPath(); for (let x = 0; x <= E; x += 3) g.lineTo(x, y(x) - th(x)); for (let x = E; x >= 0; x -= 3) g.lineTo(x, y(x) + th(x)); g.fill(); }); }); };
  const FR = [["#d9d2c4", "#f4eedf", "#928d94"], ["#6fb0ac", "#9ad4cc", "#40707a"], ["#d98a98", "#f4b4b8", "#8f5268"], ["#d9c08c", "#f3dfb2", "#947a60"]];
  // round-shouldered fridge, foot at 0,0
  const fridge = (g, k, c, h) => { const w = 20.5;
    box(g, -8, -2, 3, 2, "#14141f"); box(g, 5, -2, 3, 2, "#14141f"); rr(g, -w / 2, -h, w, h - 1.6, 4); g.fillStyle = lin(g, -w / 2, 0, w / 2, 0, [[0, c[1]], [.18, c[0]], [.8, c[0]], [1, c[2]]]); g.fill();
    g.save(); g.clip(); box(g, -w / 2, -h * .68, w, .9, c[2]); box(g, -w / 2, -h * .68 + .9, w, .5, c[1]); box(g, -w / 2, -5.4, w, 4, k.col(c[2], .75)); g.fillStyle = lin(g, 0, -h, 0, 0, [[0, "rgba(255,255,255,.16)"], [.2, "rgba(255,255,255,0)"], [.6, "rgba(20,16,50,0)"], [1, "rgba(20,16,50,.35)"]]); g.fillRect(-w / 2, -h, w, h); g.restore();
    box(g, -7.6, -h * .68 - 6, 1.3, 4.6, "#f3f1ea"); box(g, -7.6, -h * .68 + 3, 1.3, 9, "#f3f1ea"); box(g, -6.3, -h * .68 + 3.4, .6, 9, k.col("#000000", .25)); rr(g, 2, -h + 5, 5, 1.6, .8); g.fillStyle = k.col("#ffffff", .5); g.fill(); };
  const carton = (g, k, x, y, w, h, m) => { const a = k.mix("#c08a58", "#5a4250", m), b = k.mix("#deaa72", "#7a5a5e", m), d = k.mix("#8a5c40", "#3a2c40", m);
    box(g, x, y - h, w, h, lin(g, x, 0, x + w, 0, [[0, b], [.2, a], [1, d]])); box(g, x, y - h, w, .7, k.col("#ffe0ae", .45 * (1 - m * .7))); box(g, x + w * .43, y - h, w * .14, h * .36, k.col("#f0cc98", .5 * (1 - m * .6))); box(g, x, y - h * .02 - .6, w, .8, k.col("#1a1020", .5)); g.fillStyle = k.col("#4e3230", .5); if (w > 11) { box(g, x + w - 5.4, y - 4.6, 3.6, .7, g.fillStyle); box(g, x + w - 5.4, y - 3.2, 2.4, .7, g.fillStyle); } };
  const pendant = (g, k, x, y, c, lit) => { box(g, x - .3, 0, .6, y, "#0e0f1c"); g.fillStyle = lin(g, x - 9, 0, x + 9, 0, [[0, c[1]], [.35, c[0]], [1, c[2]]]); g.beginPath(); g.moveTo(x - 2, y); g.lineTo(x + 2, y); g.quadraticCurveTo(x + 8, y + 2, x + 9, y + 9); g.lineTo(x - 9, y + 9); g.quadraticCurveTo(x - 8, y + 2, x - 2, y); g.fill(); g.fillStyle = lit ? "#fff0c4" : "#11121f"; g.beginPath(); g.ellipse(x, y + 9, 9, 1.5, 0, 0, 7); g.fill(); if (lit) { k.glow(g, x, y + 10, 34, "#ffb866", .5); } };

  const room = (g, k, s) => {
    const { w, h, L, T } = s, fy = L.fy, r = k.rng(9);
    // wall, ceiling, coving
    box(g, 0, 0, w, h, lin(g, 0, 0, 0, fy, [[0, "#1b1c36"], [.4, "#2b2b50"], [1, "#33315a"]]));
    for (let x = 6; x < w; x += 14) { box(g, x, 20, 5, fy - 20, k.col("#6a5f9a", .07)); }
    box(g, 0, 0, w, 19, "#151629"); box(g, 0, 19, w, 1.6, "#3d3b66"); box(g, 0, 20.6, w, 4, k.col("#080914", .35));
    for (let x = 30; x < w; x += 96) { box(g, x, 13.4, 52, 3, "#4a4b70"); box(g, x + 2, 16.4, 48, 1.1, "#6e7196"); }
    box(g, 0, fy - 34, w, 34, k.col("#1b1c38", .5)); box(g, 0, fy - 35, w, 1.4, "#4a4676"); box(g, 0, fy - 5, w, 5, "#171830"); box(g, 0, fy - 5, w, .6, "#4e4a78");
    // floor: big vinyl tiles, one vanishing point behind the sets
    box(g, 0, fy, w, h - fy, lin(g, 0, fy, 0, h, [[0, "#2a2c4c"], [1, "#1a1b33"]]));
    const vx = L.tx + L.tw * .55, vy = fy - 46, ys = [0, 5, 11.5, 20, 31, 45].map((v) => fy + v), px = (n, y) => vx + n * 19 * (y - vy) / 46; g.fillStyle = k.col("#4f5686", .26);
    for (let j = 0; j < 5; j++) for (let n = -45; n < 45; n++) if ((n + j) % 2 === 0) { g.beginPath(); g.moveTo(px(n, ys[j]), ys[j]); g.lineTo(px(n + 1, ys[j]), ys[j]); g.lineTo(px(n + 1, ys[j + 1]), ys[j + 1]); g.lineTo(px(n, ys[j + 1]), ys[j + 1]); g.fill(); }
    box(g, 0, fy, w, 3, k.col("#080914", .4));
    // window to the street
    if (L.win) { const [x, ww] = L.win, y0 = 34, hh = fy - 24 - y0; box(g, x - 3, y0 - 3, ww + 6, hh + 6, "#4b4570"); g.save(); g.beginPath(); g.rect(x, y0, ww, hh); g.clip(); box(g, x, y0, ww, hh, lin(g, 0, y0, 0, y0 + hh, [[0, "#111a3c"], [.7, "#27406c"], [1, "#35507a"]]));
      let q = x - 4; while (q < x + ww) { const bw = 14 + r() * 14, bh = 26 + r() * 26; box(g, q, y0 + hh - 19 - bh, bw, bh, r() < .5 ? "#162247" : "#1b2a52"); for (let a = q + 3; a < q + bw - 3; a += 5) for (let b = y0 + hh - 15 - bh; b < y0 + hh - 26; b += 7) if (r() < .3) box(g, a, b, 2.2, 3.4, r() < .7 ? "#e8b070" : "#5e87b0"); q += bw + 1; }
      box(g, x, y0 + hh - 19, ww, 19, "#131a34"); box(g, x, y0 + hh - 19, ww, .8, "#4a5a86");
      const lx = x + ww * .73; box(g, lx, y0 + 20, 1.3, hh - 34, "#0b1024"); box(g, lx - 7, y0 + 19, 8.3, 1.2, "#0b1024"); box(g, lx - 9, y0 + 20, 5, 1.6, "#ffe2a4"); k.glow(g, lx - 6.5, y0 + 21, 26, "#ffb060", .6); g.fillStyle = "rgba(255,190,110,.35)"; g.beginPath(); g.ellipse(lx - 7, y0 + hh - 13, 16, 2, 0, 0, 7); g.fill();
      // delivery van at the kerb
      const b = y0 + hh - 13, v = x + 10; g.fillStyle = "#33507a"; rr(g, v, b - 24, 34, 21, 2); g.fill(); g.beginPath(); g.moveTo(v + 33, b - 21); g.lineTo(v + 41, b - 21); g.lineTo(v + 47, b - 12); g.lineTo(v + 48, b - 3); g.lineTo(v + 33, b - 3); g.fill(); g.fillStyle = "#86a8c4"; g.beginPath(); g.moveTo(v + 35, b - 19); g.lineTo(v + 40.4, b - 19); g.lineTo(v + 44.6, b - 12); g.lineTo(v + 35, b - 12); g.fill(); box(g, v + 2, b - 23.6, 30, .8, "#7d9cbc"); box(g, v, b - 9, 48, 1, "#c97a86"); [8, 39].forEach((d) => { g.fillStyle = "#0a0d1d"; g.beginPath(); g.arc(v + d, b - 2.4, 4, 0, 7); g.fill(); g.fillStyle = "#58688a"; g.beginPath(); g.arc(v + d, b - 2.4, 1.7, 0, 7); g.fill(); });
      g.restore(); box(g, x + ww / 2 - 1, y0, 2, hh, "#4b4570"); g.fillStyle = "rgba(190,210,255,.05)"; g.beginPath(); g.moveTo(x + 8, y0 + hh); g.lineTo(x + 40, y0); g.lineTo(x + 58, y0); g.lineTo(x + 26, y0 + hh); g.fill();
      // sill bench with radios
      box(g, x - 8, y0 + hh + 3, ww + 16, 2.4, "#7b5340"); box(g, x - 8, y0 + hh + 5.4, ww + 16, 1.6, "#2b1d2c"); [x - 3, x + ww].forEach((a) => box(g, a, y0 + hh + 5, 3, fy - y0 - hh - 5, "#4a3036")); shade(g, x + ww / 2, fy + 1, ww * .6, 4, .5);
      [[4, "#a55468", "#d9808e"], [34, "#3f7580", "#68a9ae"], [70, "#8a5c42", "#b98060"]].forEach((d) => { const a = x + d[0], b2 = y0 + hh + 3; rr(g, a, b2 - 12, 21, 12, 2); g.fillStyle = d[1]; g.fill(); box(g, a + 1.6, b2 - 11.8, 18, .7, d[2]); g.fillStyle = "#1c1a2c"; g.beginPath(); g.arc(a + 6, b2 - 5.6, 4, 0, 7); g.fill(); g.fillStyle = "#4a4660"; g.beginPath(); g.arc(a + 6, b2 - 5.6, 1.5, 0, 7); g.fill(); box(g, a + 12, b2 - 9.4, 7, 3, "#e8d9b0"); [13.4, 17.4].forEach((e) => { g.fillStyle = "#e4dccb"; g.beginPath(); g.arc(a + e, b2 - 3.4, 1.2, 0, 7); g.fill(); }); });
      [0, 1, 2].forEach((i) => carton(g, k, x + 6 + i * 31, fy + 1, 22, 13 + (i % 2) * 4, .55)); }
    // store room door, warm
    const [dx, dw] = L.door, dt = fy - 79; box(g, dx - 4, dt - 4, dw + 8, fy - dt + 4, "#4a4168"); box(g, dx - 4, dt - 4, dw + 8, .9, "#7a6a94"); g.save(); g.beginPath(); g.rect(dx, dt, dw, fy - dt); g.clip();
    box(g, dx, dt, dw, fy - dt, lin(g, 0, dt, 0, fy, [[0, "#7a4a3a"], [.45, "#c07c4c"], [1, "#8a5440"]])); const fl = fy - 9; box(g, dx, fl, dw, 9, "#a06a48"); box(g, dx, fl, dw, 1.2, "#5a3432");
    for (let y = 0; y < 3; y++) { const b = fl - 1 - y * 21; let a = dx - 3; while (a < dx + dw) { const q = 11 + r() * 9; carton(g, k, a, b, q, 10 + r() * 6.5, .05 + r() * .2); a += q + 1; } box(g, dx, b, dw, 1.8, "#5b3634"); box(g, dx, b, dw, .5, "#e0a870"); }
    [dx + 2, dx + dw - 4].forEach((a) => box(g, a, dt, 2, fl - dt, "#4e2e30")); const bx = dx + dw / 2; box(g, bx - .3, dt, .6, 13, "#2c1a22"); k.glow(g, bx, dt + 15, 62, "#ffbb66", .75); g.fillStyle = "#fff6da"; g.beginPath(); g.arc(bx, dt + 15, 2.5, 0, 7); g.fill();
    g.restore(); shade(g, dx + 14, fy - 2, 14, 3, .4); [[4, 18, 15], [6, 14, 12]].reduce((b, v) => { carton(g, k, dx + v[0], b, v[1], v[2], .02); return b - v[2]; }, fy - 1);
    // door leaf standing open towards us
    g.fillStyle = "#3a3560"; g.beginPath(); g.moveTo(dx + dw + 1, dt); g.lineTo(dx + dw + 10, dt - 5); g.lineTo(dx + dw + 10, fy + 7); g.lineTo(dx + dw + 1, fy); g.fill(); g.fillStyle = k.col("#ffb676", .5); g.beginPath(); g.moveTo(dx + dw + .4, dt); g.lineTo(dx + dw + 1.6, dt - .6); g.lineTo(dx + dw + 1.6, fy + .6); g.lineTo(dx + dw + .4, fy); g.fill(); box(g, dx + dw + 7, fy - 36, 1.4, 4, "#d8a870");
    // warm light on the floor
    g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = lin(g, 0, fy, 0, h, [[0, "rgba(255,160,84,.5)"], [1, "rgba(255,130,80,.04)"]]); g.beginPath(); g.moveTo(dx, fy); g.lineTo(dx + dw, fy); g.lineTo(dx + dw + 26, h); g.lineTo(dx - 30, h); g.fill(); g.restore();
    // fridges for sale, lit from the left by the sets
    L.fr.forEach((x, i) => { shade(g, x + 11, fy + 2, 15, 3.4, .75); g.save(); g.translate(x + 10.5, fy + 2.4); fridge(g, k, FR[(i + 1) % 4], 50 + (i * 5) % 8); g.fillStyle = "rgba(30,22,66,.26)"; rr(g, -10.25, -(50 + (i * 5) % 8), 20.5, 48 + (i * 5) % 8, 4); g.fill(); g.restore(); });
    const lc = [["#4f8d92", "#7fc0bc", "#2a4f5c"], ["#a9566c", "#d98694", "#643448"], ["#b98a56", "#e2b87e", "#6c4a40"]];
    [[8, 38], [33, 30], [58, 45], [81, 33]].slice(0, L.fr.length + 1).forEach((v, i) => { if (L.fr[0] + v[0] < dx - 8) pendant(g, k, L.fr[0] + v[0], v[1] - (182 - h) * .6, lc[i % 3], false); });
    // washing machines and a shelf of small things
    if (L.wash.length) { const a = L.wash[0], b = L.wash[L.wash.length - 1] + 24, sy = fy - 53; L.wash.forEach((x, i) => { shade(g, x + 12, fy + 2, 17, 3.4, .7); rr(g, x, fy - 29, 24, 31, 1.6); g.fillStyle = lin(g, x, 0, x + 24, 0, [[0, "#b9b4c4"], [.3, "#9a96b0"], [1, "#6e6a8c"]]); g.fill(); box(g, x, fy - 23, 24, .8, "#5a567a"); box(g, x + 2, fy - 27.4, 7, 2.6, "#4a4668"); [13, 17, 21].forEach((d) => { g.fillStyle = d === 21 ? "#e98a8a" : "#4a4668"; g.beginPath(); g.arc(x + d, fy - 26, 1.2, 0, 7); g.fill(); }); g.fillStyle = "#dcd8e2"; g.beginPath(); g.arc(x + 12, fy - 11, 8.4, 0, 7); g.fill(); g.fillStyle = "#1c2040"; g.beginPath(); g.arc(x + 12, fy - 11, 6.4, 0, 7); g.fill(); g.fillStyle = "rgba(140,190,220,.35)"; g.beginPath(); g.arc(x + 12, fy - 11, 5.4, 3.3, 4.6); g.lineTo(x + 12, fy - 11); g.fill(); box(g, x + 1, fy - .6, 22, 2.6, "#3a3758"); });
      box(g, a - 2, sy, b - a + 4, 2.2, "#7b5340"); box(g, a - 2, sy + 2.2, b - a + 4, 3, "rgba(8,8,22,.35)"); for (let x = a + 3; x < b - 14; x += 23) { const m = Math.round(x) % 3, c = lc[(Math.floor(x / 23)) % 3]; g.fillStyle = c[0]; if (m === 0) { rr(g, x, sy - 10, 16, 10, 3); g.fill(); box(g, x + 3, sy - 10, 10, 1, "#1b1b2c"); box(g, x + 1, sy - 7, .8, 5, c[1]); box(g, x + 15.4, sy - 7, 2, 1.4, "#1b1b2c"); } else if (m === 1) { g.beginPath(); g.moveTo(x + 1, sy); g.quadraticCurveTo(x + 1, sy - 12, x + 7, sy - 12.6); g.quadraticCurveTo(x + 13, sy - 12, x + 13, sy); g.fill(); g.strokeStyle = "#1b1b2c"; g.lineWidth = 1.3; g.beginPath(); g.arc(x + 7, sy - 12, 4.4, 3.2, 6.2); g.stroke(); box(g, x + 13, sy - 8, 3, 1.6, c[0]); box(g, x + 3, sy - 8, .9, 6, c[1]); } else { g.fillStyle = "#cfc6b8"; g.beginPath(); g.arc(x + 7, sy - 9, 7, 0, 7); g.fill(); g.fillStyle = c[2]; g.beginPath(); g.arc(x + 7, sy - 9, 5.8, 0, 7); g.fill(); for (let e = 0; e < 3; e++) { g.fillStyle = c[1]; g.beginPath(); g.ellipse(x + 7 + Math.cos(e * 2.1) * 2.6, sy - 9 + Math.sin(e * 2.1) * 2.6, 2.8, 1.5, e * 2.1, 0, 7); g.fill(); } box(g, x + 3, sy - 1.6, 8, 1.6, "#cfc6b8"); } }
      for (let x = a + 14, i = 1; x < w - 30; x += 38, i++) pendant(g, k, x, [28, 40, 32][i % 3], lc[i % 3], false); }
    // cartons waiting
    const P = L.pile; shade(g, P + 30, fy + 5, 48, 5, .7); for (let x = P, i = 0; x < w + 10; x += 27, i++) { let b = fy + 3; for (let j = 0; j < 3 - (i % 2); j++) { const bw = 25 - j * 2 - r() * 3, bh = 15 + r() * 6; carton(g, k, x + r() * 3, b, bw, bh, .12 + i * .12); b -= bh; } }
    // the rack for the sets
    const { tx, tw } = L; shade(g, tx + tw / 2, fy + 2, tw * .56, 6, .8); box(g, tx, fy - 104, tw, 104, "#14152a"); for (let x = tx + 2; x < tx + tw; x += 5) box(g, x, fy - 103, .7, 100, "rgba(120,110,190,.07)");
    [-5, -39, -72].forEach((d) => { box(g, tx - 1, fy + d, tw + 2, 2.6, "#7b5340"); box(g, tx - 1, fy + d, tw + 2, .6, "#b98260"); box(g, tx, fy + d + 2.6, tw, 2, "rgba(4,4,14,.5)"); }); box(g, tx - 1, fy - 2.4, tw + 2, 3, "#2a1c2a"); [tx - 2, tx + tw - 1].forEach((x) => { box(g, x, fy - 104, 3, 105, "#5d3c34"); box(g, x, fy - 104, .7, 105, "#a4745a"); }); box(g, tx - 2, fy - 105.5, tw + 4, 2, "#8a5e48");
    cases(g, k, T); T.forEach((s2) => { glass(g, s2, 2.8); g.fillStyle = lin(g, s2.sx, s2.sy, s2.sx + s2.sw, s2.sy + s2.sh, [[0, "#3a4260"], [.4, "#20243c"], [1, "#171a2e"]]); g.fill(); g.fillStyle = "rgba(200,215,255,.10)"; g.beginPath(); g.ellipse(s2.sx + s2.sw * .3, s2.sy + s2.sh * .26, s2.sw * .2, s2.sh * .1, -.3, 0, 7); g.fill(); });
  };
  // light that the whole wall of sets throws on the room, faded in with their number
  const wash = (g, k, s) => { const { w, h, L } = s, fy = L.fy, cx = L.tx + L.tw / 2; g.globalCompositeOperation = "lighter";
    g.save(); g.translate(cx, fy - 48); g.scale(1.75 * L.tw / 200, 1); k.glow(g, 0, 0, 122, "#9a58d8", .56); g.restore(); g.save(); g.translate(cx, fy + 5); g.scale(L.tw / 90, .36); k.glow(g, -10, 0, 82, "#f0689f", .72); k.glow(g, 14, 10, 82, "#3ab4e4", .68); g.restore();
    L.fr.forEach((x, i) => { const hh = 50 + (i * 5) % 8, a = 1 - i * .17; g.fillStyle = lin(g, x, 0, x + 15, 0, [[0, k.col("#ff8ab8", .55 * a)], [.35, k.col("#8a70d8", .28 * a)], [1, "rgba(80,90,200,0)"]]); rr(g, x + .3, fy + 2.4 - hh, 20.4, hh - 2, 4); g.fill(); });
    L.wash.forEach((x, i) => { g.fillStyle = lin(g, x, 0, x + 12, 0, [[0, k.col("#7a80e0", .3 - i * .04)], [1, "rgba(80,90,200,0)"]]); g.fillRect(x, fy - 29, 24, 29); });
    box(g, L.tx - 10, 18.6, L.tw + 20, 1.4, "rgba(200,120,220,.35)"); };

  // a worker, feet at 0,0, looking to the right; ph: walked cycles, m: 0 standing 1 walking, hx hy: where the hands hold, b: nod
  const worker = (g, k, c, ph, m, hx, hy, b) => {
    const foot = (q) => { q -= Math.floor(q); return q < .5 ? [(6.5 - 26 * q) * m, 0] : [(-6.5 + 13 * k.ease(q * 2 - 1)) * m, -Math.sin((q * 2 - 1) * Math.PI) * 3 * m]; };
    const bob = Math.sin(ph * 12.566) * .5 * m + b * .5, hipY = -20.5 + bob, lean = 2.6 * m, shX = lean, shY = -34.5 + bob; g.lineCap = g.lineJoin = "round";
    const leg = (q, col, o) => { const f = foot(q), kx = (f[0] + o) / 2 + 1.6 * m + (f[1] < 0 ? 1.8 : 0), ky = (hipY - 2 + f[1]) / 2; g.strokeStyle = col; g.lineWidth = 4.6; g.beginPath(); g.moveTo(o * .5, hipY); g.lineTo(kx, ky); g.lineTo(f[0] + o, f[1] - 3); g.stroke(); g.fillStyle = "#15131f"; rr(g, f[0] + o - 2.4, f[1] - 2.8, 6.6, 2.8, 1.2); g.fill(); };
    const arm = (col, o) => { const ex = (shX + hx) / 2 - .6, ey = (shY + hy) / 2 + 2.6; g.strokeStyle = col; g.lineWidth = 3.2; g.beginPath(); g.moveTo(shX + o, shY + 1.6); g.lineTo(ex + o, ey); g.lineTo(hx + o * .4, hy); g.stroke(); g.fillStyle = c[4]; g.beginPath(); g.arc(hx + o * .4, hy, 1.6, 0, 7); g.fill(); };
    arm(c[1], 1.6); leg(ph + .5, c[3], -1.2 * (1 - m)); leg(ph, c[2], 1.4 * (1 - m));
    g.fillStyle = c[0]; g.beginPath(); g.moveTo(-3.8, hipY + 1); g.quadraticCurveTo(-5.4 + shX * .5, -28, shX - 4.4, shY + .4); g.quadraticCurveTo(shX, shY - 2.4, shX + 3.8, shY + .4); g.quadraticCurveTo(shX + 4.6, -27, 3.8, hipY + 1); g.fill();
    g.fillStyle = c[2]; g.beginPath(); g.moveTo(-4, hipY + 2.4); g.lineTo(-4.1 + shX * .4, hipY - 6); g.lineTo(4 + shX * .4, hipY - 6); g.lineTo(4, hipY + 2.4); g.fill(); g.strokeStyle = c[2]; g.lineWidth = 1.3; g.beginPath(); g.moveTo(shX * .4 - 2.4, hipY - 5); g.lineTo(shX - 1.8, shY - .4); g.moveTo(shX * .4 + 2.4, hipY - 5); g.lineTo(shX + 1.9, shY - .4); g.stroke();
    const X = shX + 1 * m, Y = shY - 5.6 + b * .5; g.fillStyle = c[4]; g.fillRect(X - 1.4, Y + 1.6, 2.8, 4); g.beginPath(); g.ellipse(X, Y, 3.4, 3.9, 0, 0, 7); g.fill(); g.fillStyle = c[5]; g.beginPath(); g.ellipse(X - .3, Y - .9, 3.8, 3.7, 0, Math.PI - .15, 6.45); g.fill(); g.fillRect(X - 3.9, Y - 1.2, 3.4, 2.4 - m);
    // edge light from the sets
    g.strokeStyle = "#ffa3cc"; g.lineWidth = .7; g.beginPath(); g.arc(X - .3, Y - .9, 3.6, 3.5, 5.6); g.stroke(); g.strokeStyle = "#8fe2f2"; g.beginPath(); g.moveTo(shX - 4.2, shY + 1); g.quadraticCurveTo(shX - 2.4, shY - 1.6, shX + 2.8, shY - .6); g.stroke();
    arm(c[0], -.8); };
  const MEN = [["#d9964e", "#8f5c38", "#5a5470", "#3c3852", "#7a4a3e", "#2a2233"], ["#d9d3cc", "#8f8a98", "#3f7078", "#28495a", "#c08868", "#6b3f34"]];
  // the pair fetch a fridge from the store room, stop before the sets, find it is the wrong one and take it back; the next one has another colour
  // d: way walked from the hidden corner of the store room, f: 1 facing left, -1 facing right, grip: hands on the load
  const trip = (s, t, k) => { const L = s.L, X0 = L.door[0] + L.door[1] + 48, D = X0 - L.tx - L.tw * .52, R = 1.6, P = 17, T = D / V + R / 2, C = T * 2 + P + 1.5; t += T - 7; const n = Math.floor(t / C); t -= n * C;
    const ramp = (q) => q < R ? D - V * q * q / (2 * R) : D + V * R / 2 - V * q;
    if (t < T) return { n, X0, d: Math.max(0, ramp(T - t)), m: Math.min(1, (T - t) / R), f: 1, grip: 1 }; t -= T;
    if (t < P) return { n, X0, d: D, m: 0, f: Math.cos(Math.PI * k.ease((t - 12.6) / .7)), f2: Math.cos(Math.PI * k.ease((t - 13.4) / .7)), grip: 1 - k.ease((t - .3) / .9) + k.ease((t - 15.4) / 1.1) }; t -= P;
    return { n, X0, d: Math.max(0, ramp(t)), m: Math.min(1, t / R), f: -1, grip: 1 }; };
  // a point of their way: along the store room, out through the door, down to the front of the shop
  const way = (s, k, x) => { const L = s.L, a = L.door[0] + L.door[1] - 8, e = k.ease((a - x) / 84), y0 = L.fy - 3; return { x, y: y0 + (s.h - 15 - y0) * e, z: .88 + .12 * e }; };

  const build = (W, H, u, k) => { const w = W / u, h = H / u, L = layout(w, h), T = sets(k, L), s = { key: W + "|" + H + "|" + u, w, h, L, T }, q = Math.min(3, 2 * u); s.q = q;
    s.ox = L.tx - 4; s.oy = L.fy - 122; s.ow = L.tw + 8; s.oh = 122;
    s.front = make(s.ow, s.oh, q, (g) => { g.translate(-s.ox, -s.oy); cases(g, k, T); g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000"; T.forEach((v) => { glass(g, v, 2.8); g.fill(); }); g.globalCompositeOperation = "source-over";
      T.forEach((v) => { g.save(); glass(g, v, 2.8); g.clip(); for (let y = v.sy; y < v.sy + v.sh; y += 1.5) box(g, v.sx, y, v.sw, .5, "rgba(14,10,40,.17)"); const cx = v.sx + v.sw / 2, cy = v.sy + v.sh / 2, e = g.createRadialGradient(cx, cy, v.sh * .3, cx, cy, v.sw * .62); e.addColorStop(0, "rgba(12,8,40,0)"); e.addColorStop(1, "rgba(12,8,40,.5)"); g.fillStyle = e; g.fillRect(v.sx, v.sy, v.sw, v.sh); g.fillStyle = "rgba(255,255,255,.2)"; g.beginPath(); g.ellipse(v.sx + v.sw * .26, v.sy + v.sh * .2, v.sw * .15, v.sh * .07, -.25, 0, 7); g.fill(); g.restore(); }); });
    s.st = strips(k); s.P = 240; s.jh = 100;
    // width: one period and the whole wall, so one draw always covers it
    s.ra = ribbons(s.P, L.tw, s.jh, [["#a83aa8", .13, 1, .4, .06, .1], ["#ff4f92", .33, 1, 1.3, .08, .1], ["#7a48e0", .56, 1, 2.6, .09, .08], ["#2456c8", .72, 1, 3.6, .07, .1]], (g) => lin(g, 0, 0, 0, s.jh, [[0, "#43207e"], [.45, "#c03a90"], [.7, "#3a2a90"], [1, "#143a80"]]));
    s.rb = ribbons(s.P, L.tw, s.jh, [["#ff8f78", .6, 1, 5.2, .1, .05], ["#22b4dc", .75, 1, 1.4, .09, .07], ["#fff0dc", .68, 1, 1.6, .1, .012], ["#1a78c4", .93, 1, 3, .05, .1], ["#8cf4ee", .85, 1, 3.2, .06, .014]]);
    s.sun = make(100, 100, 2, (g) => { [[49, "rgba(255,120,130,.3)"], [42, "rgba(255,110,120,.4)"], [35, "rgba(255,128,96,.75)"]].forEach((v) => { g.fillStyle = v[1]; g.beginPath(); g.arc(50, 50, v[0], 0, 7); g.fill(); }); g.fillStyle = lin(g, 0, 22, 0, 78, [[0, "#fff0c0"], [.5, "#ffc56e"], [1, "#ff8468"]]); g.beginPath(); g.arc(50, 50, 28, 0, 7); g.fill(); });
    s.wall = make(L.tw, s.jh, 2, () => {}); s.tiny = make(20, 10, 1, () => {});
    // the light of the picture in the room: wall above, its mirror on the floor, soft towards all sides
    s.ax = L.tx - 70; s.aw = L.tw + 200; s.aura = make(s.aw, h, .5, () => {});
    s.mask = make(s.aw, h, .5, (g) => { box(g, 0, 0, s.aw, h, lin(g, 0, 0, 0, h, [[0, "rgba(0,0,0,0)"], [.14, "rgba(0,0,0,.3)"], [.35, "rgba(0,0,0,.62)"], [L.fy / h - .02, "rgba(0,0,0,.6)"], [L.fy / h + .03, "rgba(0,0,0,1)"], [1, "rgba(0,0,0,.35)"]])); g.globalCompositeOperation = "destination-in"; const a = 70 / s.aw, b = 1 - 130 / s.aw, q = lin(g, 0, 0, s.aw, 0, [[0, "rgba(0,0,0,0)"], [a * .5, "rgba(0,0,0,.3)"], [a * 1.3, "#000"], [b - .06, "#000"], [b + (1 - b) * .4, "rgba(0,0,0,.4)"], [1, "rgba(0,0,0,0)"]]); box(g, 0, 0, s.aw, h, q); });
    s.gl = TINT.map((c) => make(64, 64, 1, (g) => k.glow(g, 32, 32, 32, c, 1, false)));
    s.wash = make(w, h, 1, (g) => wash(g, k, s));
    s.cargo = FR.map((c) => make(24, 48, q, (g) => { g.translate(12, 46); fridge(g, k, c, 43); g.fillStyle = lin(g, 0, -43, 0, -30, [[0, "rgba(255,150,200,.4)"], [1, "rgba(255,150,200,0)"]]); rr(g, -10.2, -43, 20.4, 40, 4); g.fill(); box(g, -10.3, -17, 20.6, 1.8, "#c96a3c"); box(g, 1, -17.6, 3.4, 3, "#e8d8b0"); }));
    // dark near things at both edges
    s.near = (g) => { const d = (x, y, bw, bh) => { box(g, x, y - bh, bw, bh, "#15132a"); box(g, x, y - bh, bw, .7, "#5a4a78"); box(g, x + bw * .42, y - bh, bw * .16, bh * .3, "#221e3c"); }; d(-6, h, 24, 17); d(-8, h - 17, 19, 14); d(w - 20, h, 28, 14); d(w - 13, h - 14, 22, 15); box(g, 0, 0, 5, h, "#11101f"); box(g, 5, 0, .6, h, "#3c3660"); box(g, w - 5, 0, 5, h, "#11101f"); };
    return s; };
  const get = (W, H, u, k) => S && S.key === W + "|" + H + "|" + u ? S : (S = build(W, H, u, k));

  SC["money-for-nothing"] = {
    cd: "dire-straits-brothers-in-arms", song: /^money for nothing/i,
    back(g, W, H, u, k) { const s = get(W, H, u, k); g.scale(u, u); room(g, k, s); },
    move(g, W, H, u, k, t, p) {
      const s = get(W, H, u, k), { w, h, L, T } = s, fy = L.fy, B = { hit: Math.pow(.5 + .5 * Math.cos(t * BPM / 2 / 60 * 6.283185), 3) }, join = k.ease((p - .58) / .26), hash = (a) => { const x = Math.sin(a * 12.9898) * 43758.5453; return x - Math.floor(x); }; g.scale(u, u);
      let on = 0; T.forEach((v) => { v.r = k.cl((p - v.on) / .012, 0, 1); on += v.r; }); on /= T.length;
      // rain on the street
      if (L.win) { g.fillStyle = "rgba(170,200,240,.4)"; for (let i = 0; i < 16; i++) { const y = (t * (50 + i % 4 * 9) / 70 + hash(i)) % 1; g.fillRect(L.win[0] + 1 + hash(i + 50) * (L.win[1] - 3), 34 + y * (fy - 64), .5, 5); } }
      g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = k.cl(.12 + on * .82 + B.hit * .05 * on, 0, 1); g.drawImage(s.wash, 0, 0, w, h); g.restore();
      if (L.wash.length > 1) { const x = L.wash[1] + 12, y = fy - 11; [["#d98694", 0], ["#7fc0bc", 2.1], ["#e2b87e", 4.2]].forEach((c) => { const a = t * 1.9 + c[1]; g.fillStyle = k.col(c[0], .75); g.beginPath(); g.ellipse(x + Math.cos(a) * 2.9, y + Math.sin(a) * 2.9, 2.7, 1.7, a + 1.57, 0, 7); g.fill(); }); }
      const Q = 2, mod = (a, b) => a - Math.floor(a / b) * b, y0 = fy - 102;
      if (join > 0) {
        // one sunrise over moving water, painted once and shared out to the sets
        const c = s.wall.getContext("2d"), z = 84 + 2.5 * Math.sin(t * .8), im = (a, v) => c.drawImage(a, -mod(t * v, s.P), 0, a.width / Q, s.jh); im(s.ra, 7); c.drawImage(s.sun, L.tw * .5 - z / 2, 46 - z / 2 + Math.sin(t * .35) * 2, z, z); im(s.rb, 15);
        const m = s.tiny.getContext("2d"); m.imageSmoothingQuality = "high"; m.drawImage(s.wall, 0, 0, 20, 10);
        const a = s.aura.getContext("2d"); a.globalCompositeOperation = "copy"; a.drawImage(s.tiny, 0, 0, 20, 10, 0, fy - 150, s.aw, 150); a.globalCompositeOperation = "source-over"; a.save(); a.translate(0, fy); a.scale(1, -1); a.drawImage(s.tiny, 0, 0, 20, 10, 0, -62, s.aw, 62); a.restore(); a.globalCompositeOperation = "destination-in"; a.drawImage(s.mask, 0, 0, s.aw, h);
        g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = join * (.5 + .04 * B.hit); g.drawImage(s.aura, s.ax, 0, s.aw, h); g.restore();
      }
      // flip: the soft picture on the polished floor
      const picture = (v, i, a, flip) => {
        const e = k.ease(v.r), sh = v.sh * Math.max(.06, e), sy = v.sy + (v.sh - sh) / 2, put = (im, ax, ay, aw, ah, al) => { if (al <= .004) return; g.globalAlpha = al; if (flip) g.drawImage(im, ax * Q, ay * Q, aw * Q, ah * Q, v.sx, fy + (fy - sy - sh) * .8, v.sw, sh * .62); else g.drawImage(im, ax * Q, ay * Q, aw * Q, ah * Q, v.sx, sy, v.sw, sh); };
        const du = 8 + (i % 5) * 1.7, c = t / du + i * .37, n = Math.floor(c), x = k.ease((c - n - .93) / .07), one = (m, al) => { const pr = Math.floor(hash(i * 7 + m * 3 + 1) * 5) % 5; v.p = pr;
          if (pr < 4) { const dir = (i + m) % 2 ? 1 : -1, ox = (((t * (5 + i % 4 * 2) * dir + i * 31) % 160) + 160) % 160; put(s.st[pr], ox, 30 - v.sh * .75 + Math.sin(t * .5 + i) * 6, v.sw * 1.5, v.sh * 1.5, al); }
          else if (!flip) { g.globalAlpha = al; g.fillStyle = "#10324e"; g.fillRect(v.sx, sy, v.sw, sh); for (let b = 0; b < 6; b++) { const bh = sh * k.cl(.22 + .3 * hash(b + i) + .22 * Math.sin(t * (1.6 + b * .23) + b * 2 + i) + .16 * B.hit, .06, .95); g.fillStyle = ["#ff6fa8", "#ff9c86", "#ffd9a0", "#8cf0dc", "#4fd0ec", "#9a7cf4"][b]; g.fillRect(v.sx + 1.5 + b * (v.sw - 3) / 6, sy + sh - bh, (v.sw - 3) / 6 - .8, bh); } }
          else put(s.st[1], 20, 10, v.sw, v.sh, al); };
        // the picture spreads from the middle of the wall
        const far = Math.hypot((v.sx + v.sw / 2 - L.tx) / L.tw - .5, (v.sy - y0) / 300 - .13), jo = k.ease((p - .58 - far * .3) / .11);
        if (jo < 1) { one(n, a); if (x > 0) one(n + 1, a * x); } if (jo > .5) v.p = v.j === 0 ? 1 : v.j === 1 ? 3 : 0;
        if (jo > 0) put(s.wall, v.sx - L.tx, v.sy - y0, v.sw, v.sh, a * jo);
        if (!flip && v.r < 1) { g.globalAlpha = (1 - v.r) * .8; g.fillStyle = "#eefaff"; g.fillRect(v.sx, sy, v.sw, sh); } };
      T.forEach((v, i) => { if (v.r > 0) { if (v.j < 2) picture(v, i, (v.j ? .13 : .26) * v.r, true); picture(v, i, 1, false); } });
      g.globalAlpha = 1; g.drawImage(s.front, s.ox, s.oy, s.ow, s.oh);
      g.globalCompositeOperation = "lighter"; T.forEach((v, i) => { if (v.r > 0) { g.globalAlpha = k.cl(v.r * (.27 + .05 * Math.sin(t * 1.3 + i * 2) + .06 * B.hit), 0, 1); const R = v.sw * 1.05; g.drawImage(s.gl[v.p], v.sx + v.sw / 2 - R, v.sy + v.sh / 2 - R, R * 2, R * 2); } }); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
      // the two and their trolley, each on his own point of the way
      const q = trip(s, t, k), X = q.X0 - q.d, dr = L.door[0] + L.door[1], mv = q.m, nod = (1 - mv) * B.hit, fA = q.f, fB = q.f2 === undefined ? q.f : q.f2, at = way(s, k, X), hold = k.cl(q.grip, 0, 1);
      const put = (o, rx, f) => { if (o.x > dr + 34) return; g.save(); if (o.y < fy) { g.beginPath(); g.rect(L.door[0], 0, L.door[1], h); g.clip(); } g.translate(o.x, o.y); g.scale(o.z, o.z); g.fillStyle = "rgba(6,6,18,.3)"; g.beginPath(); g.ellipse(0, .4, rx * 1.35, 3.2, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(0, .4, rx * .8, 2, 0, 0, 7); g.fill(); f(); g.restore(); };
      const man = (c, o, f, ph, tx, ty) => put(o, 10, () => { const v = Math.abs(f) < .12 ? (f < 0 ? -.12 : .12) : f, hx = (tx - o.x) / o.z * -v, hy = k.cl((ty - o.y) / o.z, -33, -14); g.scale(-v, 1); worker(g, k, c, ph, mv, 3.5 + (hx - 3.5) * hold, -21 + (hy + 21) * hold, nod); });
      const way1 = q.f < 0 ? -1 : 1, step = way1 * q.d / 26;
      man(MEN[1], way(s, k, X - 34), fB, step + .25, at.x - 22.5 * at.z, at.y - 29 * at.z);
      put(at, 17, () => { g.scale(-1, 1); const jig = Math.sin(q.d / 26 * 12.566) * .25 * mv, ro = -q.d / 2.3;
        g.drawImage(s.cargo[mod(q.n * 3 + 2, 4)], -2, -51.4 + jig, 24, 48);
        g.strokeStyle = "#8f98b8"; g.lineWidth = 1.5; g.lineCap = "round"; g.beginPath(); g.moveTo(-3, -5); g.lineTo(-5.6, -27); g.lineTo(-7.4, -28); g.stroke(); box(g, -4, -6.2, 28, 2, "#c4566e"); box(g, -4, -6.2, 28, .6, "#f2a0b0");
        for (const x of [0, 20]) { g.fillStyle = "#0e0e1a"; g.beginPath(); g.arc(x, -2.2, 2.3, 0, 7); g.fill(); g.strokeStyle = "#9aa2c0"; g.lineWidth = .7; g.beginPath(); g.moveTo(x - Math.cos(ro) * 1.4, -2.2 + Math.sin(ro) * 1.4); g.lineTo(x + Math.cos(ro) * 1.4, -2.2 - Math.sin(ro) * 1.4); g.stroke(); } });
      man(MEN[0], way(s, k, X + 16), fA, step, at.x + 7.4 * at.z, at.y - 28 * at.z);
      s.near(g);
    }
  };
}
