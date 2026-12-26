// Original drawing; no cover art, logos, characters or lyrics.
{
  // lengths in units of u: the scene scales the canvas first
  let S = null;
  const make = (w, h, q, f, cpu) => { const c = document.createElement("canvas"); c.width = Math.ceil(w * q); c.height = Math.ceil(h * q); const g = c.getContext("2d", cpu ? { willReadFrequently: true } : undefined); g.scale(q, q); f(g); return c; };
  const poly = (g, c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach((v, i) => i ? g.lineTo(v[0], v[1]) : g.moveTo(v[0], v[1])); g.closePath(); g.fill(); };
  // [lit rim, light, body, shade, deep] before dawn and in the open light
  const DUSK = ["#c08496", "#80587f", "#5b3e6c", "#432d58", "#2d1d42"], GOLD = ["#fffbe9", "#ffe3b4", "#f8bd90", "#d98b8c", "#9a5f86"];
  // repeat a seamless tile far enough that one single draw covers the screen at any drift: no joint to be seen
  const twice = (a, T, q, w) => { const c = document.createElement("canvas"), n = Math.round(T * q); c.width = Math.ceil((T + w) * q); c.height = a.height; const g = c.getContext("2d"); g.drawImage(a, 0, 0, n, a.height, 0, 0, n, a.height); g.drawImage(a, 0, 0, n, a.height, n, 0, n, a.height); return c; };
  const puff = (k, z, m, dep, C) => make(2.5, 2.1, z, (g) => { const e = g.createLinearGradient(1.8, .1, .9, 1.75);
    e.addColorStop(0, k.mix(C[0], C[1], m * .9 + dep * .1, .98)); e.addColorStop(.28, k.mix(C[1], C[2], .15 + m * .6, .9)); e.addColorStop(.62, k.mix(C[2], C[3], m * .8, .5)); e.addColorStop(1, k.mix(C[2], C[3], m, 0));
    g.fillStyle = e; g.beginPath(); g.ellipse(1.25, 1.05, 1.2, 1, 0, 0, 7); g.fill(); }, 1);
  const swell = (g, k, R, c, a) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, R); q.addColorStop(0, k.col(c, a)); q.addColorStop(.5, k.col(c, a * .5)); q.addColorStop(1, k.col(c, 0)); g.fillStyle = q; g.fillRect(-R, -R, R * 2, R * 2); };
  // the same cloud before dawn: every tone of the golden one is looked up in the dark row, by its green value
  const darken = (a) => { const n = (h, i) => parseInt(h.slice(i, i + 2), 16), T = new Uint32Array(256);
    for (let v = 0; v < 256; v++) { let i = 0; while (i < 3 && v < n(GOLD[i + 1], 3)) i++; const p = n(GOLD[i], 3), q = n(GOLD[i + 1], 3), f = Math.max(0, Math.min(1, (p - v) / (p - q))), m = (j) => Math.round(n(DUSK[i], j) + (n(DUSK[i + 1], j) - n(DUSK[i], j)) * f); T[v] = m(1) | m(3) << 8 | m(5) << 16; }
    const d = a.getContext("2d").getImageData(0, 0, a.width, a.height), b = new Uint32Array(d.data.buffer); for (let i = 0; i < b.length; i++) { const v = b[i]; if (v) b[i] = (v & 0xff000000) | T[v >> 8 & 255]; }
    const c = document.createElement("canvas"); c.width = a.width; c.height = a.height; c.getContext("2d").putImageData(d, 0, 0); return c; };
  // a seamless strip of heaped cloud, light from the upper right. Rows of heaps from back to front, each heap built of puffs.
  const cloud = (k, w, o, C) => make(w + 2, o.h, o.q, (g) => {
    const r = k.rng(o.seed), rows = o.rows, LV = 7, body = g.createRadialGradient(0, 0, 0, 0, 0, 1); [[0, 1], [.33, .62], [.6, .4], [.9, .06], [1, 0]].forEach((v) => body.addColorStop(v[0], k.col(C[2], v[1])));
    for (let j = 0; j < rows; j++) {
      const dep = j / rows, sp = [32, 10].map((z) => Array.from({ length: LV }, (_, i) => puff(k, z, i / (LV - 1), dep, C))), y0 = o.top + j * (o.h - o.top) * .62 / rows, hs = [];
      for (let x = r() * 30; x < w - 12; x += o.size * (.75 + r() * 1.15)) hs.push([x, o.size * (.5 + r() * .75), .35 + r() * r() * .95]);
      const q = g.createLinearGradient(0, y0 - 6, 0, y0 + o.h * .45); q.addColorStop(0, k.col(C[2], .0)); q.addColorStop(.25, k.mix(C[2], C[3], dep, .9)); q.addColorStop(1, k.mix(C[3], C[4], dep, .95)); g.fillStyle = q; g.fillRect(0, y0 - 6, w + 2, j < rows - 1 ? o.h * .3 + 6 : o.h);
      hs.forEach((h) => { // a soft body first, then puffs with a crisp lit crown whose lower left side dissolves
        const P = [], n = Math.round((11 + h[1] * .6) * (.7 + h[2] * .5)), hh = h[2] * o.lift;
        for (const d of [-w, 0, w]) { const x = h[0] + d; if (x + h[1] < 0 || x - h[1] > w + 2) continue; g.save(); g.translate(x, y0 + 6 - hh * .3); g.scale(h[1] * .92, hh * .62 + 5); g.fillStyle = body; g.fillRect(-1, -1, 2, 2); g.restore(); }
        for (let i = 0; i < n; i++) { const a = r() * 2 - 1, up = Math.pow(1 - a * a, .8) * hh, v = i < n * .5 ? .82 + r() * .18 : r() * .9; P.push([h[0] + a * h[1], y0 + 5 - up * v, (1.7 + (1 - Math.abs(a)) * 3.4 * h[2] + r() * r() * 4.4 + (1 - v) * 2.2) * o.puff * 1.06]); }
        P.sort((a, b) => a[1] - b[1]);
        P.forEach((b) => { const m = k.cl((b[1] - y0 + hh * .95) / (hh + 7), 0, 1);
          for (const d of [-w, 0, w]) { const x = b[0] + d, y = b[1], R = b[2]; if (x + R * 1.5 < 0 || x - R * 1.5 > w + 2) continue;
            g.drawImage(sp[R * o.q > 12 ? 0 : 1][Math.round(m * (LV - 1))], x - R * 1.25, y - R * 1.05, R * 2.5, R * 2.1); } });
      });
    }
    // broad drifts of light and shadow over the heaps, so the deck is no even carpet
    g.globalCompositeOperation = "source-atop"; for (let i = 0, n = Math.round(w / 48); i < n; i++) { const x = (i + r() * .9) / n * w, y = o.top + (.1 + r() * .8) * (o.h - o.top) * .75, R = o.size * (.9 + r() * .9); for (const d of [-w, 0, w]) { if (x + d + R * 1.7 < 0 || x + d - R * 1.7 > w + 2) continue; g.save(); g.translate(x + d, y); g.scale(1.7, .62); swell(g, k, R, i % 2 ? C[1] : C[3], i % 2 ? .32 : .5); g.restore(); } }
    g.globalCompositeOperation = "destination-out"; const f = g.createLinearGradient(0, o.h * o.fade, 0, o.h); f.addColorStop(0, "rgba(0,0,0,0)"); f.addColorStop(1, "#000"); g.fillStyle = f; g.fillRect(0, o.h * o.fade, w + 2, o.h);
  }, 1);
  // thin veil that slides in front of the balloon
  const veil = (k, w) => make(w + 2, 110, 1, (g) => { const r = k.rng(77); for (let i = 0; i < 60; i++) { const x = r() * w, y = 55 + (r() - .5) * 46, R = 14 + r() * 26, c = r() < .5 ? "#ffd9b4" : "#eda795"; for (const d of [-w, 0, w]) { g.save(); g.translate(x + d, y); g.scale(2.2, .55); k.glow(g, 0, 0, R, c, .3, false); g.restore(); } } });
  // one mountain: shadow face left, lit face right, snow ribs
  const peak = (g, k, r, x, y, b, hw, C) => {
    const L = [], R = [], M = [], n = 13;
    for (let i = 0; i <= n; i++) { const f = i / n, yy = y + (b - y) * f, s = i ? 1 : 0, w = hw * (Math.pow(f, 1.12)); L.push([x - w * (1 + s * (r() - .5) * .22), yy + s * r() * 2]); R.push([x + w * 1.08 * (1 + s * (r() - .5) * .22), yy + s * r() * 2]); M.push([x + (i % 2 ? 1 : -.55) * w * .16 + w * .08 + s * (r() - .5) * 3, yy]); }
    poly(g, C.dark, L.concat(R.slice().reverse())); poly(g, C.lit, M.concat(R.slice().reverse()));
    const H = b - y;
    for (let i = 0; i < 9; i++) { const f = .02 + i * .055, w = hw * Math.pow(f, 1.12), yy = y + H * f; // ribs of snow run down from the crest
      poly(g, C.snow, [[x + w * .1, yy - 1], [x + w * (.75 + r() * .25), yy + H * .02], [x + w * 1.1 + 2.5, yy + H * (.06 + r() * .06)], [x + w * .5 + 1, yy + H * .035]]);
      poly(g, C.snowD, [[x - w * .05, yy - 1], [x - w * (.6 + r() * .35), yy + H * .025], [x - w * 1.05 - 1, yy + H * (.05 + r() * .07)], [x - w * .4, yy + H * .045]]); }
    poly(g, C.snow, [[x, y], [x + hw * .075, y + H * .09], [x + hw * .02, y + H * .12], [x - hw * .01, y + H * .06]]);
  };
  const range = (k, w, C, gold) => make(w, 130, 2 * k.u, (g) => {
    const r = k.rng(12), wide = w > 500, far = { dark: C.fd, lit: C.fl, snow: C.fs, snowD: C.fd };
    for (let x = -20; x < w + 40; x += 34 + r() * 30) peak(g, k, r, x, 36 + r() * 20, 130, 60 + r() * 26, far);
    const q = g.createLinearGradient(0, 30, 0, 100); q.addColorStop(0, k.col(C.haze, 0)); q.addColorStop(1, k.col(C.haze, .75)); g.globalCompositeOperation = "source-atop"; g.fillStyle = q; g.fillRect(0, 0, w, 130); g.globalCompositeOperation = "source-over";
    (wide ? [[.06, 26, 74], [.19, 44, 60], [.44, 38, 66], [.52, 48, 54], [.8, 10, 88], [.89, 34, 66], [.985, 22, 80]] : [[.05, 26, 70], [.17, 44, 56], [.86, 10, 82], [.985, 32, 62]]).forEach((m) => peak(g, k, r, m[0] * w, m[1], 130, m[2], C));
    g.globalCompositeOperation = "source-atop"; const e = g.createLinearGradient(0, 55, 0, 120); e.addColorStop(0, k.col(C.haze, 0)); e.addColorStop(1, k.col(C.haze, gold ? .85 : .7)); g.fillStyle = e; g.fillRect(0, 0, w, 130);
  });
  const pine = (g, x, y, h, c, hi) => { const w = h * .23; g.fillStyle = c; g.fillRect(x - h * .02, y - h * .1, h * .04, h * .12); for (let i = 0; i < 6; i++) { const f = i / 6, ty = y - h + f * h * .86, ww = w * (.28 + f * .8); poly(g, c, [[x, ty - h * .02], [x + ww, ty + h * .2], [x + ww * .3, ty + h * .17], [x - ww * .3, ty + h * .18], [x - ww, ty + h * .2]]); if (hi) poly(g, hi, [[x + ww * .25, ty + h * .05], [x + ww, ty + h * .2], [x + ww * .5, ty + h * .165]]); } };
  const person = (g, x, y, s, c, arm) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y - 7.2 * s, .95 * s, 1.1 * s, 0, 0, 7); g.fill(); g.fillRect(x - 1.2 * s, y - 6 * s, 2.4 * s, 3.4 * s); g.fillRect(x - 1.1 * s, y - 3 * s, .9 * s, 3 * s); g.fillRect(x + .2 * s, y - 3 * s, .9 * s, 3 * s); if (arm) { g.strokeStyle = c; g.lineWidth = .7 * s; g.beginPath(); g.moveTo(x + s, y - 5.6 * s); g.lineTo(x + 2.4 * s, y - 8.6 * s); g.stroke(); } };
  const hillY = (x, bx) => 150 + Math.sin(x * .017 + 1) * 3 - Math.exp(-Math.pow((x - bx) / 60, 2)) * 2;
  const valley = (k, w, bx) => make(w, 120, 2 * k.u, (g) => { // drawn with y 90 at its top edge
    g.translate(0, -90); const r = k.rng(5);
    const hill = (f, a, b, y1) => { const q = g.createLinearGradient(0, 118, 0, y1); q.addColorStop(0, a); q.addColorStop(1, b); g.fillStyle = q; g.beginPath(); g.moveTo(0, 215); for (let x = 0; x <= w; x += 4) g.lineTo(x, f(x)); g.lineTo(w, 215); g.fill(); };
    const h1 = (x) => 121 + Math.sin(x * .021 + .4) * 6 + Math.sin(x * .05) * 1.6, h2 = (x) => 133 + Math.sin(x * .026 + 3) * 5 + Math.sin(x * .061) * 1.2;
    hill(h1, "#5c3d68", "#3d2750", 160); for (let x = 2; x < w; x += 2.2 + r() * 3) pine(g, x, h1(x) + 1.5, 3 + r() * 4, "#4a3059");
    // river bright with the sky
    const rx = bx + 105, rv = g.createLinearGradient(0, 124, 0, 160); rv.addColorStop(0, "#f0a988"); rv.addColorStop(1, "#8a5a80");
    hill(h2, "#432b56", "#2c1b3f", 165);
    g.fillStyle = rv; g.beginPath(); g.moveTo(rx + 34, 127); g.bezierCurveTo(rx + 70, 136, rx - 30, 137, rx + 12, 146); g.bezierCurveTo(rx + 40, 152, rx + 70, 156, rx + 58, 170); g.lineTo(rx + 104, 170); g.bezierCurveTo(rx + 96, 152, rx + 44, 150, rx + 30, 145); g.bezierCurveTo(rx - 2, 138, rx + 84, 137, rx + 38, 127); g.fill();
    for (let x = 4; x < w; x += 3 + r() * 7) if (Math.abs(x - rx - 25) > 46) pine(g, x, h2(x) + 2 + r() * 5, 6 + r() * 6, "#35214a", "#543a62");
    // village
    const vs = w > 500 ? [rx - 34, rx + 260, bx - 150] : [rx - 34];
    vs.forEach((vx) => { for (let i = 0; i < 9; i++) { const x = vx + i * 6.4 - 26 + r() * 3, y = h2(x) + 6 + (i % 3) * 2.2, a = 4 + r() * 2, b = 3 + r(); g.fillStyle = "#4e3358"; g.fillRect(x, y - b, a, b); poly(g, "#23152f", [[x - .8, y - b], [x + a * .4, y - b - 2.6], [x + a + .8, y - b]]); g.fillStyle = "#ffcf85"; g.fillRect(x + .9, y - b + 1, .9, 1.1); if (r() < .7) g.fillRect(x + a - 1.8, y - b + 1, .9, 1.1); k.glow(g, x + a / 2, y - 1.5, 6, "#ff9f55", .22); } });
    // launch meadow
    hill((x) => hillY(x, bx), "#37224a", "#170d22", 182);
    g.strokeStyle = "#5d3e66"; g.lineWidth = .5; for (let i = 0; i < w * 1.3; i++) { const x = r() * w, y = hillY(x, bx) + r() * r() * 26; g.globalAlpha = .55 - (y - 148) / 70; if (g.globalAlpha > 0) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + .8, y - 1.6 - r() * 1.4); g.stroke(); } } g.globalAlpha = 1;
    k.glow(g, bx, 155, 40, "#ff9a5c", .3); g.fillStyle = "rgba(18,8,28,.45)"; g.beginPath(); g.ellipse(bx - 4, 154, 15, 2, 0, 0, 7); g.fill();
    [[-30, 1], [-24, 0], [28, 0], [34, 1], [39, 0]].forEach((v, i) => { const x = bx + v[0], y = hillY(x, bx) + 3 + i % 2; g.fillStyle = "rgba(15,6,25,.5)"; g.beginPath(); g.ellipse(x + (v[0] < 0 ? -3 : 3), y, 4, .7, 0, 0, 7); g.fill(); person(g, x, y, i === 4 ? .75 : 1.05, "#1c1029", v[1]); });
    // near pines frame both sides
    for (let x = -6; x < w + 8; x += 7 + r() * 9) { const d = Math.min(x, w - x), n = Math.exp(-Math.pow(d / (w > 500 ? 85 : 38), 2)); if (n < .12) continue; pine(g, x, 180 + r() * 8, 24 + n * 34 + r() * 14, "#150b20"); }
  });
  // envelope half profile: [half width, y]
  const PR = []; for (let a = 0; a <= 120; a += 12) PR.push([22 * Math.sin(a * Math.PI / 180), -23 * Math.cos(a * Math.PI / 180)]); PR.push([16.4, 17.6], [12.2, 23.6], [8, 28.4], [5, 31.4]);
  const outline = (g) => { g.beginPath(); PR.forEach((v) => g.lineTo(v[0], v[1])); for (let i = PR.length - 1; i >= 0; i--) g.lineTo(-PR[i][0], PR[i][1]); g.closePath(); };
  const shade = (k, day) => make(50, 60, 4 * k.u, (g) => { g.translate(25, 26); outline(g); g.clip();
    if (!day) { g.fillStyle = "rgba(52,24,74,.56)"; g.fillRect(-25, -26, 50, 60); return; }
    let q = g.createRadialGradient(9, -9, 2, 2, -2, 31); q.addColorStop(0, "rgba(255,250,225,.5)"); q.addColorStop(.3, "rgba(255,226,170,.12)"); q.addColorStop(.6, "rgba(120,50,100,.16)"); q.addColorStop(1, "rgba(70,24,84,.72)"); g.fillStyle = q; g.fillRect(-25, -26, 50, 60);
    q = g.createLinearGradient(0, 10, 0, 32); q.addColorStop(0, "rgba(80,24,70,0)"); q.addColorStop(1, "rgba(80,24,70,.5)"); g.fillStyle = q; g.fillRect(-25, 8, 50, 26);
    g.strokeStyle = "rgba(255,244,210,.5)"; g.lineWidth = .9; g.beginPath(); PR.slice(1, 9).forEach((v) => g.lineTo(v[0] - .3, v[1])); g.stroke(); });
  const basket = (k, day) => make(24, 24, 5 * k.u, (g) => { g.translate(12, 2); // y 0 is the mouth of the envelope
    const c = day ? ["#7a4636", "#c98350", "#f5c17c", "#4a2536"] : ["#3d2338", "#6d4146", "#9d6552", "#25142c"];
    person(g, -2, 16, .92, c[3]); person(g, 1.7, 16, .85, c[3], 1);
    g.strokeStyle = c[3]; g.lineWidth = .4; g.beginPath(); for (const s of [-1, 1]) { g.moveTo(s * 5, -.6); g.lineTo(s * 4, 11); g.moveTo(s * 3, .4); g.lineTo(s * 3.6, 11); } g.moveTo(-4.2, 5.2); g.lineTo(4.2, 5.2); g.stroke(); g.fillStyle = c[3]; g.fillRect(-1.5, 4, 3, 1.6);
    poly(g, c[1], [[-4.6, 11], [4.6, 11], [4, 17.6], [-4, 17.6]]); poly(g, c[0], [[-4.6, 11], [-.4, 11], [-.4, 17.6], [-4, 17.6]]);
    g.strokeStyle = c[3]; g.globalAlpha = .4; g.lineWidth = .3; for (let y = 12.2; y < 17.4; y += 1.1) { g.beginPath(); g.moveTo(-4.4, y); g.lineTo(4.4, y); g.stroke(); } for (let x = -3; x < 4; x += 1.5) { g.beginPath(); g.moveTo(x, 11); g.lineTo(x * .9, 17.6); g.stroke(); } g.globalAlpha = 1;
    g.fillStyle = c[2]; g.fillRect(-5, 10.4, 10, 1.1); g.fillRect(3.5, 11.5, .7, 6); g.fillStyle = c[3]; g.fillRect(-4.2, 17.2, 8.4, .8); for (const x of [-3.2, 2.2]) { g.beginPath(); g.ellipse(x + .5, 14, .9, 1.3, 0, 0, 7); g.fill(); } });
  const GORE = ["#fff1d2", "#ef8a62", "#a4406c", "#ef8a62"], BAND = ["#a4406c", "#fff1d2", "#ffc36e", "#fff1d2"];
  const strip = (g, a, b, i0, i1, c) => { g.fillStyle = c; g.beginPath(); for (let i = i0; i <= i1; i++) g.lineTo(PR[i][0] * a, PR[i][1]); for (let i = i1; i >= i0; i--) g.lineTo(PR[i][0] * b, PR[i][1]); g.fill(); };
  const envelope = (g, turn) => { const n = 16, st = Math.PI * 2 / n, off = ((turn % (st * 4)) + st * 4) % (st * 4);
    for (let i = -9; i < 9; i++) { const a = Math.max(-Math.PI / 2, i * st + off - st * 2), b = Math.min(Math.PI / 2, (i + 1) * st + off - st * 2); if (b <= a) continue; const sa = Math.sin(a), sb = Math.sin(b) + (b < 1.5 ? .012 : 0), m = ((i % 4) + 4) % 4; strip(g, sa, sb, 0, PR.length - 1, GORE[m]); strip(g, sa, sb, 7, 9, BAND[m]); } };
  const mini = (k, a, b) => make(16, 22, 4 * k.u, (g) => { g.translate(8, 8); g.save(); g.scale(.3, .3); outline(g); g.clip(); for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? a : b; g.fillRect(-24 + i * 8, -30, 8.2, 70); } g.drawImage(S.day, -25, -26, 50, 60); g.restore(); g.fillStyle = "#4d2a48"; g.fillRect(-1.2, 12, 2.4, 1.9); g.fillRect(-1.2, 9.5, .25, 3); g.fillRect(.95, 9.5, .25, 3); });
  const get = (W, H, u, k) => { const key = W + "|" + H + "|" + u; if (S && S.key === key) return S; const w = W / u, h = H / u, bx = Math.round(w * (w > 500 ? .32 : .35)), r = k.rng(3);
    S = { key, w, h, bx, sx: w * (w > 500 ? .62 : .69), T: w + 60, day: shade(k, 1), night: shade(k, 0), bk: [basket(k, 0), basket(k, 1)] };
    const L = [{ seed: 4, h: 56, top: 14, rows: 3, size: 15, lift: 10, puff: .55, fade: .55, q: 1.6 * u }, { seed: 21, h: 88, top: 36, rows: 3, size: 30, lift: 24, puff: 1, fade: .55, q: 1.1 * u }, { seed: 9, h: 184, top: 54, rows: 5, size: 46, lift: 34, puff: 1.5, fade: .72, q: 1.05 * u }];
    S.cl = L.map((o) => { const a = cloud(k, S.T, o, GOLD); return { h: o.h, top: o.top, d: twice(darken(a), S.T, o.q, w), g: twice(a, S.T, o.q, w) }; }); S.veil = twice(veil(k, S.T), S.T, 1, w);
    S.r0 = range(k, w, { dark: "#4b3160", lit: "#7c5278", snow: "#c98b94", snowD: "#6a4a78", fd: "#6b4775", fl: "#8a5d82", fs: "#b57d90", haze: "#8d5c80" }, 0);
    S.r1 = range(k, w, { dark: "#8f5c86", lit: "#dc9187", snow: "#fff0d0", snowD: "#b98aa8", fd: "#d59a9c", fl: "#eeb69c", fs: "#ffe2bd", haze: "#ffd3a4" }, 1);
    S.rb = {}; S.val = valley(k, w, bx); S.stars = Array.from({ length: Math.round(w / 6) }, () => [r() * w, 14 + r() * r() * 62, .35 + r() * .6, r() * 6]);
    S.rays = make(300, 300, 1, (g) => { g.translate(150, 150); for (let i = 0; i < 15; i++) { const a = i / 15 * 6.283 + r() * .25, b = .035 + r() * .07, q = g.createRadialGradient(0, 0, 14, 0, 0, 148); q.addColorStop(0, "rgba(255,238,196,.34)"); q.addColorStop(1, "rgba(255,226,170,0)"); g.fillStyle = q; for (const m of [1, .6, .3]) { g.globalAlpha = .45; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 150, a - b * m, a + b * m); g.fill(); } } });
    S.sun = make(280, 280, 1, (g) => { k.glow(g, 140, 140, 140, "#ffcf8c", .8, false); k.glow(g, 140, 140, 60, "#fff0cc", .9, false); });
    S.shd = make(60, 60, 1, (g) => { g.translate(30, 30); swell(g, k, 30, "#7d3f72", 1); });
    S.warm = make(80, 80, 2, (g) => k.glow(g, 40, 40, 40, "#ffb45e", 1, false));
    S.cir = make(w, 60, 1.5 * u, (g) => { for (let i = 0; i < w / 26; i++) { const x = r() * w, y = 8 + r() * 44, l = 24 + r() * 50; for (let j = 0; j < 5; j++) { const q = g.createLinearGradient(x - l, 0, x + l, 0); q.addColorStop(0, "rgba(255,240,214,0)"); q.addColorStop(.6, "rgba(255,240,214,.34)"); q.addColorStop(1, "rgba(255,240,214,0)"); g.strokeStyle = q; g.lineWidth = .5 + r() * 1.3; g.beginPath(); g.moveTo(x - l, y + j * 1.8 + 3); g.quadraticCurveTo(x, y + j * 1.5 - 3, x + l, y + j * 1.1 - 4); g.stroke(); } } });
    S.mini = [mini(k, "#ffe0a8", "#c2566e"), mini(k, "#f7f0dc", "#e8965a"), mini(k, "#ffc573", "#83467c")];
    return S; };
  const SK = [[0, "#1c1236", "#8d5b8e"], [.3, "#3f2658", "#d98d92"], [.52, "#985476", "#f9bf92"], [.68, "#f2a07c", "#ffe3b0"], [1, "#ffcf98", "#fff2d2"]];
  const paintSky = (g, k, s, m) => { const q = g.createLinearGradient(0, 0, 0, s.h); SK.forEach((c) => q.addColorStop(c[0], k.mix(c[1], c[2], m))); g.fillStyle = q; g.fillRect(0, 0, s.w, s.h); };
  // dark and gold pictures are blended once per small step of daylight, not at every frame
  const blend = (o, a, b, n) => { if (n <= 0) return a; if (n >= 96) return b; if (o.n !== n) { if (!o.c) { o.c = document.createElement("canvas"); o.c.width = a.width; o.c.height = a.height; } const g = o.c.getContext("2d"); g.globalCompositeOperation = "copy"; g.globalAlpha = 1; g.drawImage(a, 0, 0); g.globalCompositeOperation = "source-atop"; g.globalAlpha = n / 96; g.drawImage(b, 0, 0); o.n = n; } return o.c; };
  const lay = (g, im, T, x, y, h, a) => { if (a <= .004) return; x = -(((x % T) + T) % T); g.globalAlpha = Math.min(1, a); g.drawImage(im, x, y, T + S.w, h); g.globalAlpha = 1; };
  SC["higher"] = {
    cd: "creed-human-clay", song: /^higher/i,
    back(g, W, H, u, k) { const s = get(W, H, u, k); g.scale(u, u); paintSky(g, k, s, 0); g.fillStyle = "#3d2650"; g.fillRect(0, s.h - 24, s.w, 25); },
    move(g, W, H, u, k, t, p) {
      const s = get(W, H, u, k), w = s.w, h = s.h, P = k.cl(p, 0, 1), c = P * .4 + k.ease(P) * .6, day = k.ease((P - .16) / .56), lerp = (a, b) => a + (b - a) * c, cn = 1 - (1 - c) * (1 - c), soon = (a, b) => a + (b - a) * cn;
      g.scale(u, u); g.translate(0, h - 182 > 0 ? 0 : (h - 182) * .5);
      const top = (182 - h) * .5; g.save(); g.translate(0, Math.max(0, top)); paintSky(g, k, s, day); g.restore();
      // stars
      if (day < .8) { g.fillStyle = "#ffeeda"; for (const v of s.stars) { g.globalAlpha = k.cl(v[2] * (1 - day * 1.3) * (.72 + .28 * Math.sin(t * 1.3 + v[3])) * (1 - v[1] / 95), 0, 1); g.fillRect(v[0], v[1] + c * 8, .9, .9); } g.globalAlpha = 1; }
      if (day > 0) { g.globalAlpha = day * .9; g.drawImage(s.cir, 0, lerp(-10, 26), w, 60); g.globalAlpha = 1; }
      // sun
      const sy = soon(134, 62), br = 1 + Math.sin(t * .5) * .03;
      g.globalAlpha = .62 + .38 * day; g.drawImage(s.sun, s.sx - 140 * br, sy - 140 * br, 280 * br, 280 * br);
      if (day > 0) for (const d of [1, -1]) { g.save(); g.translate(s.sx, sy); g.rotate(t * .012 * d + d); g.globalAlpha = day * (.55 + .2 * Math.sin(t * .4 * d)); g.drawImage(s.rays, -170, -170, 340, 340); g.restore(); }
      g.globalAlpha = 1; g.fillStyle = k.mix("#ffd9a0", "#fffdf2", day); g.beginPath(); g.arc(s.sx, sy, 11.5, 0, 7); g.fill();
      // mountains
      const my = lerp(52, 72); const N = (i) => Math.floor(day * 96 + i * .25); g.drawImage(blend(s.rb, s.r0, s.r1, N(0)), 0, my, w, 130);
      // valley sinks away under haze
      const vy = 90 + c * 105; if (vy < 184) g.drawImage(s.val, 0, vy, w, 120);
      const hz = k.cl(c * 2.6, 0, 1); if (hz > 0) { const q = g.createLinearGradient(0, 105, 0, 182); q.addColorStop(0, k.mix("#8d5c80", "#ffd3a4", day, 0)); q.addColorStop(.5, k.mix("#6d4574", "#eda68f", day, hz * .8)); q.addColorStop(1, k.mix("#3d2650", "#b87089", day, hz)); g.fillStyle = q; g.fillRect(0, 105, w, 80); }
      const deck = (i, y, x, a) => { const o = s.cl[i], y1 = y - o.top; if (y1 + o.h > 0) lay(g, blend(o, o.d, o.g, N(i + 1)), s.T, x, y1, o.h, a); };
      const bob = (n) => Math.sin(t * .35 + n) * 1.2;
      deck(0, lerp(82, 121), t * .5, .55 + .45 * k.ease(c * 2));
      // small balloons far off
      const far = w > 500 ? [[.47, 92, 58, 1, 0], [.72, 104, 84, .8, 1], [.9, 98, 50, 1.1, 2], [.1, 112, 78, .9, 1], [.2, 120, 52, .7, 2]] : [[.56, 104, 82, .8, 1], [.9, 98, 48, .95, 2]];
      far.forEach((f, i) => { const x = f[0] * w + Math.sin(t * .07 + i * 2) * 5, y = lerp(f[1], f[2]) + Math.sin(t * .3 + i * 1.7) * 2, z = f[3]; g.globalAlpha = .9; g.drawImage(s.mini[f[4]], x - 8 * z, y - 8 * z, 16 * z, 22 * z); }); g.globalAlpha = 1;
      deck(1, lerp(20, 141) + bob(1), t * 1.3 + 40, .5 + .5 * k.ease(c * 1.8));
      // geese
      const fl = k.ease((P - .3) / .2); if (fl > 0) { const span = w + 160, gx = w + 50 - ((t * 7) % span), gy = 50 + Math.sin(t * .2) * 5; g.strokeStyle = k.mix("#4a2c58", "#8b5273", day, fl * .9); g.lineWidth = 1; g.beginPath(); for (let i = 0; i < 9; i++) { const j = Math.ceil(i / 2), sd = i % 2 ? 1 : -.55, x = gx + j * 6.5, y = gy + j * 2.7 * sd, f = Math.sin(t * 5 - j * .8 + i) * 1.6; g.moveTo(x - 1, y - 1.2 - f); g.quadraticCurveTo(x + .3, y - .6, x + .4, y); g.quadraticCurveTo(x + 1.2, y - .8, x + 3.2, y - .8 - f); } g.stroke(); }
      const y2 = -104 + 230 * k.ease((P - .1) / .36) + 37 * k.ease(P);
      deck(2, y2 + bob(2.4), t * 2.6 + 90, .97);
      // the hidden sun warms the crest it is about to clear
      const bl = k.cl(1 - Math.abs(y2 - sy + 6) / 70, 0, 1); if (bl > 0) { g.globalCompositeOperation = "lighter"; g.globalAlpha = .4 * k.ease(bl); g.drawImage(s.warm, s.sx - 170, sy - 105, 340, 220); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; }
      // balloon
      const sway = Math.sin(t * .42), bx = s.bx + sway * 2.4 + Math.sin(t * .17) * 2, by = lerp(102, 78) + Math.sin(t * .55) * 1.8, x4 = (t * 78 / 60 / 4), f4 = x4 - Math.floor(x4), burn = k.ease(f4 / .1) * (1 - k.ease((f4 - .32) / .3)), nt = 1 - day;
      if (day > .5) { g.globalAlpha = (day - .5) * .9; g.drawImage(s.shd, bx - 66, 153 + bob(2.4) * .6, 58, 15); g.globalAlpha = 1; }
      g.globalCompositeOperation = "lighter"; g.globalAlpha = (.18 + .3 * burn) * (.35 + .65 * nt); g.drawImage(s.warm, bx - 58, by - 52, 116, 116); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
      g.save(); g.translate(bx, by - 23); g.rotate(sway * .022); g.translate(0, 23); g.scale(1.12, 1.12);
      envelope(g, t * .05); if (nt > 0) { g.globalAlpha = nt; g.drawImage(s.night, -25, -26, 50, 60); g.globalAlpha = 1; }
      g.drawImage(s.day, -25, -26, 50, 60);
      g.save(); outline(g); g.clip(); g.globalCompositeOperation = "lighter"; g.globalAlpha = (.3 + .5 * burn) * (.22 + .78 * nt); g.drawImage(s.warm, -30, -13, 60, 66); g.restore();
      g.fillStyle = "#4a1f3c"; g.beginPath(); g.ellipse(0, 31.3, 5, 1, 0, 0, 7); g.fill();
      if (burn > .02) { const fh = (7 + Math.sin(t * 17) * .5) * burn; g.fillStyle = "#ffb04a"; g.beginPath(); g.moveTo(-1.2, 35.6); g.quadraticCurveTo(-1.7, 35.6 - fh * .5, 0, 35.6 - fh); g.quadraticCurveTo(1.7, 35.6 - fh * .5, 1.2, 35.6); g.fill(); g.fillStyle = "#fff6da"; g.beginPath(); g.ellipse(0, 35 - fh * .25, .7, fh * .3, 0, 0, 7); g.fill(); }
      if (day < 1) g.drawImage(s.bk[0], -12, 29.6, 24, 24); g.globalAlpha = day; g.drawImage(s.bk[1], -12, 29.6, 24, 24); g.globalAlpha = 1;
      g.restore();
      // veil passes in front on the way up
      const va = k.cl(1 - Math.abs(c - .32) / .24, 0, 1); lay(g, s.veil, s.T, t * 5, -40 + c * 400, 110, va * .6);
    }
  };
}
