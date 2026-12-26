// Original drawing; no cover art, logos, characters or lyrics.
{
  // lengths are in units of u: the scene scales the canvas first
  let S = null;
  const make = (w, h, q, f, solid) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d", { alpha: !solid }); g.scale(q, q); f(g); return c; };
  const line = (g, c, lw, ...p) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); };
  const lg = (g, x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach((s) => q.addColorStop(s[0], s[1])); return q; };
  const dot = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  // leaves in clumps, dark low left, bright high right
  const LEAF = ["#143528", "#1f4e30", "#347035", "#5d9a37", "#9ac83e", "#d2ec62"];
  const bush = (g, k, x, y, rx, ry, seed, lift) => {
    const r = k.rng(seed), n = Math.round(14 + rx * ry * .75);
    g.fillStyle = LEAF[0]; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; g.beginPath(); g.ellipse(x + Math.cos(a) * rx * .6, y + Math.sin(a) * ry * .6, rx * .45, ry * .45, 0, 0, 7); g.fill(); }
    for (let i = 0; i < n; i++) {
      const a = r() * 6.28, d = Math.sqrt(r()) * .95, dx = Math.cos(a) * d, dy = Math.sin(a) * d, f = i / n, v = k.cl((dx * .45 - dy * .75) * .55 + .35 + f * .3 + (r() - .5) * .3 + (lift || 0), 0, .99);
      g.fillStyle = LEAF[Math.floor(v * 6)]; g.beginPath(); g.ellipse(x + dx * rx, y + dy * ry, 1 + r() * 1.1, .6 + r() * .5, r() * 3, 0, 7); g.fill(); }
  };
  const tree = (g, k, x, y, h, s, seed) => {
    g.fillStyle = "rgba(8,14,18,.45)"; g.beginPath(); g.ellipse(x - 3, y + .4, 8, 1.4, 0, 0, 7); g.fill();
    g.fillStyle = "#7d4a4a"; g.beginPath(); g.moveTo(x - 4.4, y - 6); g.lineTo(x + 4.4, y - 6); g.lineTo(x + 3.4, y); g.lineTo(x - 3.4, y); g.fill(); g.fillStyle = "#c98274"; g.fillRect(x - 4.9, y - 6.8, 9.8, 1.3); g.fillStyle = "#b06e64"; g.fillRect(x + 1.8, y - 5.5, 1.7, 5);
    line(g, "#3a2c2a", 1.5, x, y - 6, x + .5, y - h * .6); line(g, "#3a2c2a", .8, x + .3, y - h * .5, x - 4, y - h * .75); line(g, "#3a2c2a", .8, x + .3, y - h * .45, x + 4, y - h * .72);
    bush(g, k, x - s * .4, y - h * .72, s * .75, s * .55, seed, -.08); bush(g, k, x + s * .4, y - h * .78, s * .72, s * .55, seed + 1); bush(g, k, x, y - h, s * .7, s * .55, seed + 2, .08);
  };
  const bed = (g, k, x, y, w, seed) => {
    const r = k.rng(seed); g.fillStyle = "rgba(8,14,18,.4)"; g.fillRect(x - 3, y, w + 3, 1.2); g.fillStyle = "#5e3d3c"; g.fillRect(x, y - 4.5, w, 4.5); g.fillStyle = "#a86c58"; g.fillRect(x, y - 5, w, 1); for (let i = 6; i < w; i += 7) { g.fillStyle = "rgba(20,14,20,.35)"; g.fillRect(x + i, y - 4, .5, 4); }
    for (let i = 2; i < w - 1; i += 2.6) { const hh = 3 + r() * 5, c = LEAF[2 + Math.floor(r() * 3.6)], b = (r() - .5) * 2; line(g, c, .8, x + i, y - 5, x + i + b, y - 5 - hh); g.fillStyle = c; for (let j = 0; j < 4; j++) { g.beginPath(); g.ellipse(x + i + b * j / 4 + (j % 2 ? 1.1 : -1.1), y - 6 - hh * j / 4, 1.3, .6, j % 2 ? -.5 : .5, 0, 7); g.fill(); } if (r() < .4) { g.fillStyle = r() < .5 ? "#f2a08e" : "#f6e58a"; dot(g, x + i + b, y - 5.6 - hh, 1); } }
  };
  // tiny person, feet at x,y. a = arms 0 down .. 1 up, b = knee bend
  const man = (g, x, y, s, c, d, a, b, lean) => {
    g.save(); g.translate(x, y); g.scale(s, s); g.lineCap = "round"; const hy = -7 + b, sx = lean, sy = -12.4 + b;
    line(g, "#1d2430", 1.5, -.7, hy, -1.7 - b * .5, hy / 2, -1.5, 0); line(g, "#1d2430", 1.5, .7, hy, 1.9 + b * .5, hy / 2, 1.7, 0);
    line(g, c, 3, 0, hy, sx, sy + .8); line(g, d, .8, 1.1, hy, sx + 1.3, sy + .6);
    line(g, c, 1.1, sx - 1.2, sy + .4, sx - 3.2, sy + 2.6 - a * 3.4, sx - 3.4 + a * .6, sy + 5.4 - a * 9.6); line(g, c, 1.1, sx + 1.2, sy + .4, sx + 3.3, sy + 2.6 - a * 2.4, sx + 3.6, sy + 5.4 - a * 7.6);
    g.fillStyle = "#2a2230"; dot(g, sx * 1.15, sy - 2.9, 1.75); g.fillStyle = d; g.beginPath(); g.arc(sx * 1.15, sy - 2.9, 1.75, -1.1, .9); g.fill(); g.lineCap = "butt"; g.restore();
  };
  const mast = (g, x, y, h, s) => { // lattice tower
    const a = 8 * s, b = 1.3 * s, X = (f, e) => x + e * (a + (b - a) * f), n = 5; g.fillStyle = "rgba(8,14,18,.45)"; g.beginPath(); g.ellipse(x - 3, y + .5, a + 4, 1.6, 0, 0, 7); g.fill();
    for (let i = 0; i < n; i++) { const f = i / n, e = (i + 1) / n; line(g, "#54606a", .6 * s, X(f, -1), y - h * f, X(e, 1), y - h * e); line(g, "#6d7a80", .6 * s, X(f, 1), y - h * f, X(e, -1), y - h * e); line(g, "#8b969a", .7 * s, X(e, -1), y - h * e, X(e, 1), y - h * e); }
    line(g, "#87939a", 1.3 * s, X(0, -1), y, X(1, -1), y - h); line(g, "#c9d0c4", 1.3 * s, X(0, 1), y, X(1, 1), y - h); line(g, "#97a29f", .7 * s, x, y - h, x, y - 6 * s);
  };
  const wheel = (g, x, y, s, a, yaw) => {
    g.save(); g.translate(x, y); g.fillStyle = "#4f5c63"; g.fillRect(-13 * s, -.6 * s, 13 * s, 1.2 * s); g.beginPath(); g.moveTo(-11 * s, -.7 * s); g.lineTo(-20 * s, -5 * s); g.lineTo(-22 * s, 0); g.lineTo(-20 * s, 5 * s); g.lineTo(-11 * s, .7 * s); g.fillStyle = "#c77f73"; g.fill(); g.fillStyle = "#e6a390"; g.beginPath(); g.moveTo(-11 * s, -.7 * s); g.lineTo(-20 * s, -5 * s); g.lineTo(-21 * s, -2 * s); g.fill();
    g.scale(yaw, 1); g.rotate(a); g.drawImage(S.rot, -20 * s, -20 * s, 40 * s, 40 * s); g.restore();
  };
  const rail = (g, x0, x1, y) => { g.fillStyle = "#76858a"; g.fillRect(x0, y - 5, x1 - x0, .6); g.fillRect(x0, y - 2.6, x1 - x0, .4); for (let x = x0; x <= x1; x += 9) g.fillRect(x, y - 5, .6, 5); };
  const layout = (w, h) => {
    const cx = Math.max(142, w * .35), G = h - 43, L = { w, h, cx, G, m0: cx - 103, m1: cx + 106, near: [] }, ys = [66, 52, 78, 58, 70, 49, 74, 60], ws = [60, 72, 54, 66, 58, 76, 62, 56];
    let x = L.m1 + 9, i = 0; while (x < w) { L.near.push({ x, w: ws[i % 8], y: h - ys[i % 8], v: i % 4, seed: 40 + i * 7 }); x += ws[i % 8] + 8; i++; }
    x = L.m0 - 9; i = 2; while (x > 0) { L.near.push({ x: x - ws[i % 8], w: ws[i % 8], y: h - ys[i % 8], v: (i + 1) % 4, seed: 90 + i * 7 }); x -= ws[i % 8] + 8; i++; }
    const D = (b) => Math.max(b.x - L.m1, L.m0 - b.x - b.w, 0), o = L.near.slice().sort((a, b) => D(a) - D(b)); o.forEach((b, j) => { b.at = .1 + .62 * j / Math.max(1, o.length - 1); b.q = Math.min(1, D(b) / 300); b.wh = false; }); const wb = o.find((b) => b.v % 2 === 0); if (wb) wb.wh = true;
    L.moon = [w * .86, 45]; return L;
  };
  const paint = (g, k, L, m, F) => {
    const { w, h, cx, G } = L, M = (a, b, al) => k.mix(a, b, m, al), H = h + 1;
    g.fillStyle = lg(g, 0, 0, 0, h, [[0, M("#262d37", "#10263a")], [.3, M("#39414c", "#1d4152")], [.55, M("#5b5a64", "#58667a")], [.78, M("#85706f", "#c98584")], [1, M("#8d7470", "#eaa58e")]]); g.fillRect(0, 0, w, H);
    let r = k.rng(5);
    if (m) for (let i = 0; i < w / 4; i++) { g.fillStyle = k.col("#f2f6e2", .25 + r() * .65); const q = r() < .12 ? .75 : .42; dot(g, r() * w, 10 + Math.pow(r(), 1.3) * 72, q); }
    const [ox, oy] = L.moon; k.glow(g, ox, oy, 62, m ? "#d8e6b4" : "#a9a49c", .42); g.fillStyle = M("#b9b2a6", "#f6f3d2"); dot(g, ox, oy, 11); g.fillStyle = M("#a29d96", "#dbdcb6"); dot(g, ox - 3.5, oy - 2, 2.6); dot(g, ox + 2.6, oy + 4, 1.9); dot(g, ox + 3, oy - 4.6, 1.2); dot(g, ox - 3, oy + 5, 1);
    r = k.rng(12); for (let i = 0; i < w / 26; i++) { const x = r() * w, y = 26 + r() * 54, a = 24 + r() * 52, b = 1.6 + r() * 3; g.fillStyle = r() < .5 ? M("#6d6a72", "#c58d95", m ? .3 : .34) : M("#2f3642", "#24485a", .42); g.beginPath(); for (let j = 0; j < 6; j++) { const f = (j - 2.5) / 2.5, X = x + f * a * .62, Y = y + Math.sin(j * 2.3 + i) * b * .45, R = a * (.34 - Math.abs(f) * .1); g.moveTo(X + R, Y); g.ellipse(X, Y, R, b * (.95 - Math.abs(f) * .5), 0, 0, 7); } g.fill(); }
    // tower layers
    const LAY = [
      { s: 21, top: [44, 40], w0: 17, w1: 20, c: ["#5f6069", "#7a7488"], e: ["#73707a", "#a88c98"], z: ["#81727a", "#cf8f8c"], ph: 3.4, pv: 4.4, ww: 1.3, wh: 1.7, on: [.2, .42], al: .56 },
      { s: 33, top: [58, 40], w0: 25, w1: 25, c: ["#3d444f", "#3d4c62"], e: ["#535a65", "#6f7488"], z: ["#5d565e", "#9a6b77"], ph: 4.5, pv: 5.8, ww: 2, wh: 2.6, on: [.27, .5], al: .78 }];
    LAY.forEach((c, li) => {
      r = k.rng(c.s); let x = -8;
      while (x < w) {
        const tw = c.w0 + r() * c.w1; let y = c.top[0] + r() * c.top[1]; const mid = x + tw / 2, dn = Math.abs(mid - cx) - tw / 2; if (dn < 34) y = Math.max(y, 100 + li * 6 + r() * 9); else if (dn < 60) y = Math.max(y, 78 + r() * 10); if (Math.abs(mid - ox) < 20 + tw / 2) y = Math.max(y, 67 + li * 11);
        const sw = tw * (.2 + r() * .1), fx = x + tw - sw, kd = r(), kind = Math.abs(mid - ox) < 45 ? .2 : kd, pink = r() < .28;
        const A = pink ? M("#5c4a4f", "#7a4f5a") : M(...c.c), B = pink ? M("#755d5e", "#b8766f") : M(...c.e);
        g.fillStyle = lg(g, 0, y, 0, h, [[0, A], [1, M(...c.z)]]); g.fillRect(x, y, tw - sw + .3, H - y); g.fillStyle = lg(g, 0, y, 0, h, [[0, B], [1, M(...c.z)]]); g.fillRect(fx, y, sw, H - y);
        // tops: machine rooms, tanks, masts
        if (kind < .4) { g.fillStyle = A; g.fillRect(x + tw * .2, y - 5, tw * .32, 5.2); g.fillStyle = B; g.fillRect(x + tw * .52, y - 5, tw * .1, 5.2); } else if (kind < .7) { g.fillStyle = A; g.fillRect(x + tw * .3, y - 3, tw * .3, 3.2); line(g, A, .7, x + tw * .45, y, x + tw * .45, y - 13); line(g, A, .5, x + tw * .45 - 2, y - 9, x + tw * .45 + 2, y - 9); if (li && !m) F.red.push([x + tw * .45, y - 13.4]); } else { g.fillStyle = A; g.fillRect(x + tw * .5, y - 8, 6, 5); g.fillRect(x + tw * .5 + .6, y - 3, .7, 3); g.fillRect(x + tw * .5 + 4.6, y - 3, .7, 3); g.fillStyle = B; g.fillRect(x + tw * .5 + 4, y - 8, 2, 5); }
        g.fillStyle = B; g.fillRect(x, y, tw, .8);
        for (let yy = y + 4; yy < h - 34; yy += c.pv) { const row = r();
          for (let xx = x + 1.8; xx < fx - c.ww - .3; xx += c.ph) { const a = r() * .8 + row * .2, b = r(), hz = 1 - .55 * (yy - y) / (h - y); if (a < c.on[m]) { g.fillStyle = m ? (b < .16 ? k.col("#c8f07a", c.al * hz) : b < .3 ? k.col("#ffb7a0", c.al * hz) : k.col("#ffe3a0", c.al * hz * (.6 + b * .4))) : b < .1 ? k.col("#cfe08a", c.al * hz * .85) : k.col("#cfd3c6", c.al * hz * (.35 + b * .4)); } else { g.fillStyle = "rgba(22,28,40," + (.34 * hz).toFixed(2) + ")"; if (li && !m && b < .17 && a > .7) F.win.push([xx, yy, c.ww, c.wh, hz, b * 5.9]); } g.fillRect(xx, yy, c.ww, c.wh); }
          g.fillStyle = "rgba(20,26,38,.16)"; g.fillRect(fx + 1, yy, sw - 2, c.wh * .8); }
        if (m && li && kd < .5) { bush(g, k, x + tw * .26, y - .6, tw * .2, 1.7, 300 + Math.round(x), -.3); bush(g, k, x + tw * .74, y - .8, tw * .13, 2.5, 500 + Math.round(x), -.26); }
        x += tw + (r() < .3 ? 5 : .8);
      }
      g.fillStyle = lg(g, 0, 70, 0, h, [[0, M("#8b757a", "#e79a8c", 0)], [1, M("#8b757a", "#ea9f8c", li ? .5 : .36)]]); g.fillRect(0, 70, w, H);
    });
    // near blocks
    const block = (b, main) => {
      const far = b.q || 0;
      const pk = main || b.v % 2 === 0, A = pk ? M("#5b3f46", "#7c4b52") : M("#313a46", "#34485a"), B = pk ? M("#8a5e5c", "#c57f73") : M("#525e69", "#708797"), D = M("#1b2029", "#1f2937"), y = b.y;
      g.fillStyle = lg(g, 0, y, 0, h, [[0, A], [1, D]]); g.fillRect(b.x, y, b.w, H - y); r = k.rng(b.seed);
      if (pk) for (let yy = y + 5; yy < h; yy += 2.2) for (let xx = b.x + r() * 5; xx < b.x + b.w - 5; xx += 4 + r() * 9) { g.fillStyle = r() < .5 ? "rgba(255,190,170,.07)" : "rgba(15,10,20,.13)"; g.fillRect(xx, yy, 3, 1.3); }
      const n = Math.floor((b.w - 6) / 12.5), st = (b.w - 4) / n;
      for (let yy = y + 9; yy < h; yy += 15) for (let i = 0; i < n; i++) { const xx = b.x + 2 + st * (i + .5) - 3.2, a = r(), e = r(), on = a < (m ? (main ? .74 : .7 - .34 * far) : main ? .45 : .28);
        g.fillStyle = "rgba(14,16,26,.75)"; g.fillRect(xx - .7, yy - .7, 7.8, 10.2); g.fillStyle = on ? (e < .2 ? "#cde37e" : e < .4 ? "#f3a68f" : "#ffdc94") : M("#2d3845", "#3a4f60"); g.globalAlpha = on ? (m ? .95 : .72) : 1; g.fillRect(xx, yy, 6.4, 8.8); g.globalAlpha = 1;
        if (on && e > .7) { g.fillStyle = "rgba(60,34,40,.7)"; dot(g, xx + 3.5, yy + 4.4, 1.1); g.fillRect(xx + 2.1, yy + 5.6, 2.8, 3.2); } else if (on) { g.fillStyle = "rgba(150,70,60,.32)"; g.fillRect(xx, yy, 1.6, 8.8); }
        g.fillStyle = "rgba(20,20,30,.7)"; g.fillRect(xx + 2.9, yy, .6, 8.8); g.fillStyle = B; g.fillRect(xx - 1.2, yy + 9.2, 8.8, 1); if (m && e < .5 - .42 * far) bush(g, k, xx + 3.2, yy + 8.6, 4, 1.6, b.seed * 9 + i); }
      g.fillStyle = B; g.fillRect(b.x + b.w - 2.2, y, 2.2, H - y); g.fillStyle = "rgba(10,12,20,.3)"; g.fillRect(b.x, y + 2.6, b.w, 2.4);
      if (!main) { // roof lip and bare roof things, facade shade
        g.fillStyle = B; g.fillRect(b.x - 1.5, y - 1, b.w + 3, 3.6); g.fillStyle = M("#a9a19c", "#ffd3b4"); g.fillRect(b.x - 1.5, y - 1, b.w + 3, .8);
        const vx = b.x + 6; g.fillStyle = "#3b444f"; g.fillRect(vx, y - 7, 11, 6); g.fillStyle = "#6a747c"; g.fillRect(vx + 8.6, y - 7, 2.4, 6); g.fillStyle = "#232a34"; dot(g, vx + 4.4, y - 4, 2.1); g.fillStyle = "#7c868c"; g.fillRect(vx - .5, y - 7.6, 12, .9);
        const px = b.x + b.w - 14; line(g, "#4c5661", .8, px, y - 1, px, y - 16); line(g, "#4c5661", .6, px - 4, y - 14, px + 4, y - 14); line(g, "#4c5661", .6, px - 3, y - 11, px + 3, y - 11); }
    };
    // farther roofs sink into the night air, warm light stands behind the garden
    L.near.forEach((b) => { block(b); g.fillStyle = M("#2c3540", "#23394b", (m ? .1 : .04) + (m ? .36 : .16) * b.q); g.fillRect(b.x - 1.5, b.y - 1, b.w + 3, H - b.y + 1); });
    k.glow(g, cx + 6, G - 16, 150, "#ffab66", m ? .26 : .12);
    // the garden roof
    const x0 = L.m0, x1 = L.m1, T = G - 10; block({ x: x0, w: x1 - x0, y: G, seed: 3 }, true);
    g.fillStyle = lg(g, x0, 0, x1, 0, [[0, "#2c5131"], [.45, "#5e8f3b"], [1, "#3d6c38"]]); g.beginPath(); g.moveTo(x0 + 6, T); g.lineTo(x1 - 6, T); g.lineTo(x1, G); g.lineTo(x0, G); g.fill();
    r = k.rng(77); for (let i = 0; i < 520; i++) { const f = r(), yy = T + f * 9.6, xx = x0 + 7 - f * 6 + r() * (x1 - x0 - 14 + f * 12); line(g, LEAF[1 + Math.floor(r() * 4.2)], .5, xx, yy, xx + (r() - .5), yy - 1 - r() * 1.6); }
    g.fillStyle = "#cbb898"; [0, 1, 2, 3, 4, 5, 6].forEach((i) => { g.beginPath(); g.ellipse(cx - 24 + i * 11, G - 3.2 + (i % 2) * 1.5, 3.6, 1, 0, 0, 7); g.fill(); });
    k.glow(g, cx + 52, T, 62, "#ffc46a", .34); k.glow(g, cx - 58, T, 54, "#e4e86a", .24);
    rail(g, x0 + 6, x1 - 6, T);
    // glasshouse, back right
    const hx = cx + 63, hy = T + 4, gw = 34; g.fillStyle = "rgba(8,14,18,.4)"; g.fillRect(hx - 3, hy, gw + 3, 1.6);
    const roof = () => { g.beginPath(); g.moveTo(hx, hy); g.lineTo(hx, hy - 15); g.lineTo(hx + gw / 2, hy - 24); g.lineTo(hx + gw, hy - 15); g.lineTo(hx + gw, hy); g.closePath(); };
    g.save(); roof(); g.fillStyle = lg(g, 0, hy - 24, 0, hy, [[0, "#c9d987"], [.5, "#f5e59a"], [1, "#d6b765"]]); g.fill(); g.clip(); for (let i = 0; i < 5; i++) bush(g, k, hx + 3 + i * 7, hy - 3 - (i % 2) * 4, 5, 6, 60 + i, -.2); g.fillStyle = "rgba(255,240,170,.22)"; g.fillRect(hx, hy - 25, gw, 25); g.restore();
    roof(); g.strokeStyle = "#e9eadb"; g.lineWidth = 1; g.stroke(); for (let i = 1; i < 5; i++) { const q = hx + gw * i / 5, tp = hy - 15 - 9 * (1 - Math.abs(i / 5 - .5) * 2); line(g, "#dfe3cf", .55, q, hy, q, tp); } line(g, "#e9eadb", .7, hx, hy - 15, hx + gw, hy - 15); line(g, "#dfe3cf", .5, hx, hy - 7.5, hx + gw, hy - 7.5);
    // round water tank under the pump
    const tx = cx + 14, ty = T + 6; g.fillStyle = "rgba(8,14,18,.45)"; g.beginPath(); g.ellipse(tx - 2, ty + .6, 12, 2, 0, 0, 7); g.fill(); g.fillStyle = lg(g, tx - 10, 0, tx + 10, 0, [[0, "#3d4a55"], [.7, "#8c9a9a"], [1, "#c5cdbd"]]); g.beginPath(); g.moveTo(tx - 10, ty - 9); g.lineTo(tx + 10, ty - 9); g.lineTo(tx + 10, ty); g.quadraticCurveTo(tx, ty + 2.4, tx - 10, ty); g.fill(); g.fillStyle = "#1d3f4a"; g.beginPath(); g.ellipse(tx, ty - 9, 10, 2, 0, 0, 7); g.fill(); g.strokeStyle = "#d7dccb"; g.lineWidth = .7; g.stroke(); line(g, "#39444e", .5, tx - 10, ty - 5, tx + 10, ty - 5);
    tree(g, k, x0 + 14, T + 6, 28, 12, 200); tree(g, k, cx - 25, T + 4, 24, 9, 210); tree(g, k, x1 - 7, T + 6, 23, 8, 220);
    mast(g, cx, T + 4, 57, 1); line(g, "#b7bfb4", 1.3, cx, T - 2, cx + 7, T - 9 + 3, cx + 9, T - 6);
    // hammock posts, washing line posts, lamp strings
    [[cx - 75, 21], [cx - 38, 21]].forEach((q) => { line(g, "#2e2a2e", 1.7, q[0], T + 7, q[0], T + 7 - q[1]); line(g, "#c79a72", .6, q[0] + .7, T + 7, q[0] + .7, T + 7 - q[1]); });
    line(g, "#2e2a2e", 1.4, cx + 30, T + 4, cx + 30, T - 30); line(g, "#c79a72", .5, cx + 30.6, T + 4, cx + 30.6, T - 30); line(g, "#2e2a2e", 1.4, cx + 60, T + 4, cx + 60, T - 30); line(g, "#c79a72", .5, cx + 60.6, T + 4, cx + 60.6, T - 30);
    F.strings.forEach((q) => { g.strokeStyle = "#2a2c33"; g.lineWidth = .5; g.beginPath(); g.moveTo(q[0], q[1]); g.quadraticCurveTo((q[0] + q[2]) / 2, (q[1] + q[3]) / 2 + q[4] * 2, q[2], q[3]); g.stroke(); });
    // front lip and plants on it
    g.fillStyle = M("#a27468", "#dd9a84"); g.fillRect(x0 - 2, G - 1, x1 - x0 + 4, 3.8); g.fillStyle = "#ffcfb0"; g.fillRect(x0 - 2, G - 1, x1 - x0 + 4, .8);
    bed(g, k, x0 + 3, G - 1, 33, 9); bed(g, k, x1 - 50, G - 1, 46, 19);
    r = k.rng(66); for (let i = 0; i < 15 + m * 16; i++) { const xx = x0 + 2 + r() * (x1 - x0 - 6), n = 3 + r() * (m ? 14 : 7); for (let j = 0; j < n; j++) { g.fillStyle = LEAF[1 + Math.floor(r() * 4.4)]; g.beginPath(); g.ellipse(xx + Math.sin(j * .7 + i) * 1.5, G + 1 + j * 1.7, 1.5, .8, r() * 3, 0, 7); g.fill(); } }
    // street air and dark lower edge
    g.fillStyle = lg(g, 0, h - 36, 0, h, [[0, "rgba(12,16,24,0)"], [1, "rgba(12,16,24,.62)"]]); g.fillRect(0, h - 36, w, 37);
  };
  // small gardens for the other roofs, base line at y 50
  const plot = (g, k, b) => {
    const w = b.w, s = b.seed, y = 50; k.glow(g, w / 2 + 6, y - 6, 34, "#ffcf72", .4 - .2 * b.q); const ppl = b.q < .45;
    g.fillStyle = "#4b7d38"; g.fillRect(2, y - 1.6, w - 4, 1.8); rail(g, 2, w - 2, y - 1);
    if (b.v === 0) { if (b.wh) mast(g, w * .7, y, 27, .55); else bed(g, k, w * .54, y, w * .27, s + 2); tree(g, k, w * .2, y, 20, 8, s); if (b.wh) bed(g, k, w * .36, y, 15, s); if (ppl) man(g, w * .9, y, .85, "#c66f68", "#ffd9a8", .1, 0, 0); }
    if (b.v === 1) { tree(g, k, w * .82, y, 23, 9, s); bed(g, k, w * .08, y, w * .28, s); if (ppl) man(g, w * .48, y, .85, "#6d8f4a", "#ffe6a8", .8, .5, .4); if (ppl) man(g, w * .6, y, .85, "#a65e74", "#ffd9a8", .3, .3, -.4); }
    if (b.v === 2) { tree(g, k, w * .17, y, 18, 7, s); if (b.wh) { mast(g, w * .52, y, 25, .5); tree(g, k, w * .83, y, 21, 8, s + 4); } else bed(g, k, w * .46, y, w * .42, s + 2); if (ppl) man(g, w * .36, y, .8, "#d8a45c", "#ffe9b8", .2, 0, .3); }
    if (b.v === 3) { bed(g, k, w * .56, y, w * .38, s); tree(g, k, w * .15, y, 22, 9, s); if (ppl) man(g, w * .37, y, .85, "#5c7f94", "#ffe6b8", .5, .2, 0); if (ppl) man(g, w * .48, y, .7, "#d88a72", "#ffe6b8", .9, .3, 0); }
    if (b.v % 2) { const a = w * .3, c = w * .72; line(g, "#2a2c33", .9, a, y, a, y - 21); line(g, "#2a2c33", .9, c, y, c, y - 21); g.strokeStyle = "#2a2c33"; g.lineWidth = .4; g.beginPath(); g.moveTo(a, y - 21); g.quadraticCurveTo(w * .51, y - 12, c, y - 21); g.stroke(); for (let i = 1; i < 6; i++) { const f = i / 6, X = a + (c - a) * f, Y = y - 21 + 18 * f * (1 - f) + .8; k.glow(g, X, Y, 4, "#ffd676", .6); g.fillStyle = "#fff0b8"; dot(g, X, Y, .8); } }
    const r = k.rng(s + 5); for (let i = 0; i < 9; i++) { const X = 2 + r() * (w - 4), n = 2 + r() * 7; for (let j = 0; j < n; j++) { g.fillStyle = LEAF[1 + Math.floor(r() * 4.4)]; g.beginPath(); g.ellipse(X + Math.sin(j + i), y + 1 + j * 1.6, 1.4, .8, r() * 3, 0, 7); g.fill(); } }
    g.globalCompositeOperation = "source-atop"; g.fillStyle = k.col("#23394b", .08 + .4 * b.q); g.fillRect(-10, 0, w + 20, 70); g.globalCompositeOperation = "source-over";
    if (b.v % 2) for (let i = 1; i < 6; i++) { const f = i / 6; g.fillStyle = k.col("#ffe9a8", .95 - .3 * b.q); dot(g, w * (.3 + .42 * f), y - 20.2 + 18 * f * (1 - f), .8); }
  };
  // caches match the pixels of the host canvas, and only ever get finer for one size
  const setup = (k, W, H, u, g0) => {
    const key = W + "|" + H + "|" + u, tr = g0.getTransform(), D = k.cl(Math.ceil(Math.hypot(tr.a, tr.b) - .01), 1, 3); if (S && S.key === key && S.D >= D) return S;
    const w = W / u, h = H / u, q = D * u, qs = Math.max(2, D) * u, L = layout(w, h), c = L.cx, T = L.G - 10, F = { win: [], red: [], strings: [[c - 75, T - 14, c - 38, T - 14, -2.4], [c + 30, T - 30, c + 60, T - 30, 3], [c + 2, T - 26, c + 30, T - 30, 3], [c + 60, T - 30, L.m1 - 7, T - 23, 4]] };
    F.strings[0] = [L.m0 + 16, T - 25, c - 2, T - 26, 6];
    S = { key, D, L, F, w, h, q, qs };
    S.rot = make(40, 40, qs, (g) => { g.translate(20, 20); for (let i = 0; i < 16; i++) { g.save(); g.rotate(i * Math.PI / 8); g.fillStyle = i % 4 === 0 ? "#b9d95a" : "#e3e2cb"; g.beginPath(); g.moveTo(-1, -6); g.lineTo(1.3, -6); g.lineTo(3, -18.4); g.lineTo(-2, -18.4); g.fill(); g.fillStyle = "rgba(60,70,84,.42)"; g.beginPath(); g.moveTo(-1, -6); g.lineTo(-.1, -6); g.lineTo(-.4, -18.4); g.lineTo(-2, -18.4); g.fill(); g.restore(); } g.strokeStyle = "#76838a"; g.lineWidth = .7; g.beginPath(); g.arc(0, 0, 14, 0, 7); g.stroke(); g.beginPath(); g.arc(0, 0, 7, 0, 7); g.stroke(); for (let i = 0; i < 4; i++) { g.rotate(Math.PI / 4); g.fillStyle = "#76838a"; g.fillRect(-14, -.3, 28, .6); } g.fillStyle = "#c77f73"; dot(g, 0, 0, 2.4); g.fillStyle = "#f2c3a6"; dot(g, .5, -.5, 1); });
    S.gl = make(24, 24, 3, (g) => k.glow(g, 12, 12, 12, "#ffd980", .8, false)); S.gg = make(24, 24, 3, (g) => k.glow(g, 12, 12, 12, "#d8f56a", .85, false));
    S.fog = make(190, 34, q, (g) => { g.scale(190 / 120, 34 / 120); k.glow(g, 60, 60, 60, "#cf9c96", .5, false); });
    S.A = make(w, h, q, (g) => paint(g, k, L, 0, F), true); S.B = make(w, h, q, (g) => paint(g, k, L, 1, F), true); S.M = make(w, h, q, () => {}, true); S.me = 0;
    L.near.forEach((b) => { b.im = make(b.w + 20, 70, qs, (g) => { g.translate(10, 0); plot(g, k, b); }); });
    S.bulb = []; F.strings.forEach((s) => { const n = Math.round(Math.abs(s[2] - s[0]) / 6.5); for (let i = 1; i < n; i++) { const f = i / n; S.bulb.push([s[0] + (s[2] - s[0]) * f, s[1] + (s[3] - s[1]) * f + 4 * f * (1 - f) * s[4] + 1]); } });
    const hid = (x, y) => (x > L.m0 - 4 && x < L.m1 + 2 && y > L.G - 38) || L.near.some((b) => x > b.x - 4 && x < b.x + b.w + 2 && y > b.y - 32);
    F.win = F.win.filter((v) => !hid(v[0], v[1])); F.red = F.red.filter((v) => !hid(v[0], v[1])); const st = Math.max(1, F.win.length / 90); F.win = F.win.filter((x, i) => Math.floor(i / st) !== Math.floor((i - 1) / st)); return S;
  };
  const plant = (g, s, b) => { g.drawImage(b.im, Math.round(-10 * s.q) / s.q, Math.round(-50 * s.q) / s.q, b.im.width / s.qs, b.im.height / s.qs); };
  const garden = (g, s, b) => { const x = Math.round(b.x * s.q) / s.q, y = Math.round((b.y - 1) * s.q) / s.q; g.translate(x, y); plant(g, s, b); g.translate(-x, -y); };
  const cloth = (g, x, y, w, l, c, d, t) => {
    const s = Math.sin(t * 1.9 + x * .09) * 1.8 + Math.sin(t * .7) * 1.4 + 1.6, v = Math.sin(t * 2.7 + x * .3) * .8; g.fillStyle = c; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.quadraticCurveTo(x + w + s * .2, y + l * .5, x + w + s, y + l - v); g.quadraticCurveTo(x + w * .5 + s, y + l + v * 1.6, x + s, y + l + v * .4); g.quadraticCurveTo(x + s * .2, y + l * .5, x, y); g.fill();
    g.fillStyle = d; g.beginPath(); g.moveTo(x + w * .66, y); g.lineTo(x + w, y); g.quadraticCurveTo(x + w + s * .2, y + l * .5, x + w + s, y + l - v); g.lineTo(x + w * .72 + s, y + l + v * .4); g.quadraticCurveTo(x + w * .6 + s * .2, y + l * .5, x + w * .66, y); g.fill();
  };
  SC["feel-good"] = { cd: "gorillaz-demon-days", song: /^feel good inc/i,
    back(g, W, H, u, k) { const s = setup(k, W, H, u, g); g.drawImage(s.A, 0, 0, W, H); },
    move(g, W, H, u, k, t, p) {
      const s = setup(k, W, H, u, g), { L, F, w, h } = s, cx = L.cx, T = L.G - 10, G = L.G, e = k.ease((p - .06) / .84), B = k.beat(t, 139), sl = Math.sin(t * 139 / 60 * Math.PI);
      // the slow change goes in the 255 steps a screen can show: blended about once a second, plain copy in between.
      // the first part fades in over back, so the soft page edges change evenly too
      const e8 = Math.round(k.cl(e, .125, 1) * 255), r8 = Math.min(1, e * 8);
      // the blend has exactly the pixels of the moving canvas, whatever scale that has
      let baked = [];
      if (e > .0005) {
        const tr = g.getTransform(), mw = Math.max(1, Math.round(W * tr.a)), mh = Math.max(1, Math.round(H * tr.d));
        // gardens that have fully grown become part of the picture
        baked = r8 < 1 ? [] : L.near.filter((b) => p >= b.at + .15); const key = e8 + "|" + baked.map((b) => b.seed).join();
        if (s.me !== key || s.M.width !== mw || s.M.height !== mh) {
          if (s.M.width !== mw || s.M.height !== mh) { s.M.width = mw; s.M.height = mh; }
          const m = s.M.getContext("2d"); m.setTransform(1, 0, 0, 1, 0, 0); m.imageSmoothingQuality = "high"; m.globalAlpha = 1; m.drawImage(s.A, 0, 0, mw, mh); m.globalAlpha = e8 / 255; m.drawImage(s.B, 0, 0, mw, mh); s.me = key;
          m.globalAlpha = 1; m.setTransform(tr.a * u, 0, 0, tr.d * u, 0, 0); for (const b of baked) garden(m, s, b);
        }
        g.globalAlpha = r8; g.drawImage(s.M, 0, 0, W, H); g.globalAlpha = 1;
      }
      g.save(); g.scale(u, u);
      // windows flicker, slow warning lamps on masts
      g.fillStyle = k.mix("#dfe4d2", "#ffe6a2", e); for (const v of F.win) { const a = k.ease(Math.sin(t * (.35 + v[5] * .5) + v[0] * 1.7 + v[1]) * 2.2); if (a > .02) { g.globalAlpha = a * .8 * v[4]; g.fillRect(v[0], v[1], v[2], v[3]); } }
      F.red.forEach((v, i) => { g.fillStyle = "#ff8a78"; g.globalAlpha = .25 + .6 * k.ease(Math.sin(t * 1.5 + i * 1.3) * .9 + .3); dot(g, v[0], v[1], .9); }); g.globalAlpha = 1;
      // gardens rise on the other roofs
      for (const b of L.near) { const a = k.ease((p - b.at) / .15), done = baked.includes(b); if (a < .003 || (done && !b.wh)) continue; g.save(); g.translate(Math.round(b.x * s.q) / s.q, Math.round((b.y - 1) * s.q) / s.q); if (a < 1) g.transform(1, 0, 0, .15 + .85 * a, 0, 0); g.globalAlpha = Math.min(1, a * 2); if (!done) plant(g, s, b); if (b.wh) wheel(g, b.w * (b.v ? .52 : .7), b.v ? -26 : -28, .5, t * 1.5 + b.seed, .84); g.restore(); }
      // drifting street air behind nothing but the towers, very thin
      g.globalAlpha = .3 - .12 * e; for (let i = 0; i < Math.ceil(w / 420) + 1; i++) { const sp = w + 260, x = (((i * 390 + t * (3 + i % 3)) % sp) + sp) % sp - 200; g.drawImage(s.fog, x, 82 + (i * 37 % 30), 190, 34); } g.globalAlpha = 1;
      // washing
      const ly = T - 20; line(g, "#dcd8c8", .5, cx + 30, ly, cx + 45, ly + 1.4, cx + 60, ly); cloth(g, cx + 32, ly + .4, 7, 12, "#e8dcc6", "#fff3d4", t); cloth(g, cx + 41, ly + 1.2, 5.6, 9, "#c96f68", "#ee9c84", t); cloth(g, cx + 49, ly + .8, 8, 13, "#8fb04a", "#c9e06a", t);
      // wheel, pump rod, water in the tank
      wheel(g, cx, T + 4 - 59, 1, t * .95 + Math.sin(t * .4) * .3, .86 + Math.sin(t * .23) * .05);
      const dr = (t * 1.16) % 1, d1 = dr < 0 ? dr + 1 : dr; line(g, "rgba(190,232,226,.85)", .8, cx + 9, T - 6, cx + 9.6, T - 3.4); g.strokeStyle = "rgba(200,240,226," + (.8 * (1 - d1) * Math.min(1, d1 * 8)).toFixed(3) + ")"; g.lineWidth = .5; g.beginPath(); g.ellipse(cx + 11, T - 3, 1 + d1 * 6, .3 + d1 * 1.2, 0, 0, 7); g.stroke();
      // hammock with a sleeper
      const a0 = cx - 75, a1 = cx - 38, hy = T - 9, sw = Math.sin(t * 1.15) * 2, my = hy + 12.6 - sw * sw * .12, mx = (a0 + a1) / 2 + sw; g.fillStyle = "rgba(8,18,14,.34)"; g.beginPath(); g.ellipse(mx - 2, T + 7.4, 14, 1.5, 0, 0, 7); g.fill();
      line(g, "#e5d9bd", .5, a0, hy, a0 + 7 + sw * .5, hy + 4.4); line(g, "#e5d9bd", .5, a1, hy, a1 - 7 + sw * .5, hy + 4.4); const l = a0 + 7 + sw * .5, q = a1 - 7 + sw * .5;
      g.lineCap = "round"; line(g, "#4b5f86", 2.6, l + 6, hy + 5.4, mx + 1, hy + 6.6); line(g, "#263043", 2, mx + 1, hy + 6.6, mx + 5, hy + 3.7, q - 1.6, hy + 4.8); line(g, "#b67a62", 1, l + 7, hy + 4.4, l + 3.4, hy + 1.8, l + 2.2, hy + 3); g.lineCap = "butt"; g.fillStyle = "#2a2230"; dot(g, l + 3.4, hy + 3.6, 1.9); g.fillStyle = "#e9a184"; g.beginPath(); g.arc(l + 3.4, hy + 3.6, 1.9, -1.4, .7); g.fill();
      g.fillStyle = "#d47c70"; g.beginPath(); g.moveTo(l, hy + 4.2); g.quadraticCurveTo(mx, my + 1.6, q, hy + 4.2); g.quadraticCurveTo(mx, my + 8, l, hy + 4.2); g.fill(); g.strokeStyle = "#ffd3a8"; g.lineWidth = .7; g.beginPath(); g.moveTo(l, hy + 4.2); g.quadraticCurveTo(mx, my + 1.6, q, hy + 4.2); g.stroke();
      // people: dancers near the washing, one tending the bed
      const bb = Math.abs(sl), fr = k.ease((p - .15) / .2), fr2 = k.ease((p - .45) / .2), P = (x, y, c, d, a, b, n, al) => { if (al < .01) return; g.globalAlpha = al * .4; g.fillStyle = "#08120e"; g.beginPath(); g.ellipse(x - 2, y + .3, 4.4, .9, 0, 0, 7); g.fill(); g.globalAlpha = al; man(g, x, y, 1, c, d, a, b, n); g.globalAlpha = 1; };
      P(cx + 36, G - 3, "#d99a4e", "#ffe7a6", .35 + .3 * sl, bb * 1.1, sl * .9, 1); P(cx + 47, G - 2.4, "#5d8a8c", "#f7e3b0", .5 - .35 * sl, bb * 1.1, -sl * .9, 1);
      P(cx - 16, G - 2.5, "#c4676a", "#ffd0a6", .6 + .3 * Math.sin(t * 3.64), bb, sl * .7, fr); P(cx - 28, G - 2, "#8aa64c", "#f3efac", .3 + .25 * sl, bb * .9, -sl * .6, fr2);
      // bulbs breathe with the beat, one after another
      s.bulb.forEach((v, i) => { const a = .62 + .3 * Math.sin(t * 3.64 - i * .7); g.globalAlpha = a; g.drawImage(s.gl, v[0] - 4.5, v[1] - 4.5, 9, 9); g.globalAlpha = 1; g.fillStyle = "#fff2c0"; dot(g, v[0], v[1], .95); });
      // lit seeds blow from the garden over to the other roofs
      const N = Math.round(Math.min(34, 14 + w / 45)); for (let i = 0; i < N; i++) { const z = i * .618 % 1, life = 13 + z * 9, f0 = t / life + i * .371, f = f0 - Math.floor(f0), on = k.ease((p + .12 - i / N * .75) * 6); if (on < .01) continue; const dir = i % 4 === 0 ? -1 : 1, rch = dir > 0 ? w - cx + 10 : cx + 10, x = cx + dir * f * rch * (.35 + .65 * (.3 + .7 * (i * .447 % 1))) + Math.sin(t * .8 + i) * 4, y = T - 6 - Math.sin(f * Math.PI) * (26 + z * 46) + Math.sin(t * 1.3 + i * 2) * 3, a = Math.sin(f * Math.PI) * on * (.6 + .3 * Math.sin(t * 2 + i * 3)); if (a < .02) continue; g.globalAlpha = k.cl(a, 0, 1); g.drawImage(s.gg, x - 3.6, y - 3.6, 7.2, 7.2); g.fillStyle = "#f4ffc0"; g.beginPath(); g.ellipse(x, y, 1.1, .55, t * .9 + i, 0, 7); g.fill(); } g.globalAlpha = 1;
      g.restore();
    } };
}
