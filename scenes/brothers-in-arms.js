// Original drawing; no cover art, logos, characters or lyrics.
{
  // lengths are in units of u; the scene scales the canvas first. Three light states (night, first light, sunrise) are painted once and melted into each other.
  let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g, c); return c; };
  const P = [
    { sky: [[0, "#0b1226"], [.3, "#121d39"], [.55, "#20304f"], [.72, "#36486a"], [1, "#465a7a"]],
      L: [["#2a3a59", "#3d5071", "#4d6386", "#1f2c49"], ["#1b2944", "#2f4160", "#33466a", "#142038"], ["#111c31", "#202f49", "#1f2f4b", "#0d1628"]],
      haze: "#5a6f90", water: "#1b2a45", glint: "#8fa6c6", g0: "#1c2438", g1: "#0a0f1a", tuft: ["#2b2d48", "#38314f", "#1d2a38", "#443a5c"], rim: "#4b5c80",
      tl: "#4a5675", ts: "#27314c", tf: "#353f5e", pine: ["#0a101d", "#101a2b", "#1b2a42"] },
    { sky: [[0, "#1f2c4c"], [.25, "#3a4a70"], [.45, "#66709a"], [.6, "#a28fae"], [.68, "#d3a9ae"], [1, "#e6bfae"]],
      L: [["#5c6690", "#8f8fb0", "#8488ae", "#4c5680"], ["#3f4a72", "#707aa0", "#5a6590", "#333d63"], ["#29344f", "#4d5a7a", "#3b4869", "#212b45"]],
      haze: "#a9a9c4", water: "#4a5880", glint: "#e9c9c4", g0: "#3c3d5a", g1: "#151929", tuft: ["#58496f", "#6d527c", "#38475a", "#80608a"], rim: "#a58aa6",
      tl: "#a39aac", ts: "#4c5272", tf: "#6c6c8a", pine: ["#121828", "#1c2639", "#3a4258"] },
    { sky: [[0, "#415a86"], [.2, "#6d83aa"], [.4, "#b3a9bb"], [.53, "#eebf9f"], [.63, "#ffd9a0"], [1, "#ffe6b8"]],
      L: [["#7a6c98", "#c09aa6", "#ffb981", "#5f5a8a"], ["#54507e", "#9a809c", "#e59a7e", "#444371"], ["#373b5c", "#73688a", "#a8767f", "#2c3050"]],
      haze: "#f0c6ae", water: "#7d7796", glint: "#ffe2ae", g0: "#5d4b66", g1: "#1d1b2c", tuft: ["#7e557f", "#a06a92", "#55586a", "#c98a94"], rim: "#ffc391",
      tl: "#f0c79c", ts: "#6d5f80", tf: "#957f92", pine: ["#1a1a2a", "#2a2a3d", "#7a5a5e"] }];
  const build = (W, H, u, k, q) => {
    const w = W / u, h = H / u, hz = h - 66, wide = w > 560, fx = wide ? w * .3 : 142, sx = wide ? w * .63 : w * .745, r0 = k.rng(77), V = Array.from({ length: 4096 }, r0);
    const n1 = (x, s) => { const i = Math.floor(x), f = x - i, e = f * f * (3 - 2 * f), a = V[(i + s * 97) & 4095], b = V[(i + 1 + s * 97) & 4095]; return a + (b - a) * e; };
    const n2 = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, l = y - j, e = f * f * (3 - 2 * f), m = l * l * (3 - 2 * l), v = (a, b) => V[(a * 57 + b * 131) & 4095]; const a = v(i, j), b = v(i + 1, j), c = v(i, j + 1), d = v(i + 1, j + 1); return a + (b - a) * e + (c - a + (a - b - c + d) * e) * m; };
    // ridges: [offset from the sun gap, height, half width]
    const PK = [[[-92, 72, 98], [-140, 50, 60], [70, 56, 74], [112, 46, 60], [-214, 54, 84], [-318, 68, 104], [-405, 48, 80], [-500, 62, 100], [190, 66, 96], [275, 50, 80], [360, 60, 90], [-600, 50, 90]],
      [[-160, 44, 100], [-232, 52, 90], [120, 42, 88], [-40, 17, 70], [-350, 36, 90], [-450, 50, 110], [220, 34, 80], [310, 46, 90], [-560, 42, 90], [30, 14, 60]],
      [[-250, 26, 120], [-110, 15, 80], [150, 24, 90], [-400, 20, 120], [-540, 28, 100], [270, 28, 110], [20, 7, 90]]];
    const ridge = PK.map((pk, j) => { const R = new Float32Array(Math.ceil(w) * 2 + 40); for (let i = 0; i < R.length; i++) { const x = i / 2 - 10; let y = 3; pk.forEach((p) => { const d = 1 - Math.abs(x - sx - p[0]) / p[2]; if (d > 0) y = Math.max(y, p[1] * (j === 2 ? d * d * (3 - 2 * d) : Math.pow(d, 1.15))); });
      y += (n1(x * .06, j + 3) - .5) * [9, 8, 5][j] + (n1(x * .19, j + 7) - .5) * [4.6, 3.4, 1.6][j] + (n1(x * .6, j + 11) - .5) * [1.5, 1.1, .8][j]; R[i] = hz - Math.max(1.5, y); } return R; });
    const at = (j, x) => ridge[j][Math.max(0, Math.min(ridge[j].length - 1, Math.round((x + 10) * 2)))];
    // shaded faces: spurs run down from every top, right sides face the coming sun
    const mq = Math.min(q, 1.1), mh = 90, masks = ridge.map((R, j) => { const mw = Math.round(w * mq), mhh = Math.round(mh * mq), A = new ImageData(mw, mhh), B = new ImageData(mw, mhh), sl = new Float32Array(R.length); for (let i = 5; i < R.length - 5; i++) sl[i] = (R[i + 5] - R[i - 5]) / 5;
      for (let a = 0; a < mw; a++) { const x = a / mq, top = at(j, x); for (let b = Math.max(0, Math.floor((top - hz + mh) * mq)); b < mhh; b++) { const d = b / mq + hz - mh - top, xs = x + (n2(x * .028 + j * 9, d * .06 + 3) - .5) * d * 1.5; const i = Math.max(0, Math.min(sl.length - 1, ((xs + 10) * 2) | 0));
        const v = sl[i] * 1.15 + (n2((x + d * .35) * .15 + 40, d * .055 + j * 5) - .5) * 1.5, o = (b * mw + a) * 4 + 3; A.data[o] = 255 * k.ease((v - .12) / .32); B.data[o] = 255 * k.ease((-v - .1) / .4); } }
      return [A, B].map((D) => { const c = document.createElement("canvas"); c.width = mw; c.height = mhh; c.getContext("2d").putImageData(D, 0, 0); return c; }); });
    const lin = (g, y0, y1, st) => { const e = g.createLinearGradient(0, y0, 0, y1); st.forEach((s) => e.addColorStop(s[0], s[1])); return e; };
    const bankY = (x) => h - 43 + Math.sin(x * .021 + 1) * 2.4 + Math.sin(x * .053) * 1.1 - 5 * Math.exp(-Math.pow((x - 8) / 60, 2)) - 4 * Math.exp(-Math.pow((x - w + 5) / 70, 2));
    const tmp = make(w, mh, mq, () => {}), tg = tmp.getContext("2d");
    const tint = (g, m, fill) => { tg.globalCompositeOperation = "copy"; tg.drawImage(m, 0, 0, w, mh); tg.globalCompositeOperation = "source-in"; tg.fillStyle = fill; tg.fillRect(0, 0, w, mh); g.drawImage(tmp, 0, hz - mh, w, mh); };
    // pictures are painted in small steps, so the next light state can be prepared a little per frame
    const lazy = (f) => { const a = [], j = (i) => a[i] || (a[i] = f(P[i], i)), one = (v) => { v.ok = v.it.next().done; }, A = (i) => { const v = j(i); while (!v.ok) one(v); return v.c; }; A.step = (i) => { const v = j(i); if (v.ok) return false; one(v); return true; }; return A; };
    const job = (w, h, q, f) => { let it; const c = make(w, h, q, (g, cv) => { it = f(g, cv); }); return { c, it, ok: false }; };
    const memo = {}, tone = (c, i, a) => { const n = Math.round(k.cl(a, 0, 1) * 20), y = c + n; return memo[y] || (memo[y] = k.col(c, n / 20)); };
    const far = lazy((c, s) => job(w, h, q, function* (g, cv) {
      g.fillStyle = lin(g, 0, h, c.sky); g.fillRect(0, 0, w, h);
      const r = k.rng(5);
      if (s === 0) { for (let i = 0; i < 260; i++) g.fillStyle = k.col("#8ea4cf", .035), g.beginPath(), (() => { const a = r() * w, z = (r() + r() + r()) / 3; g.ellipse(a, 66 - a * (52 / w) + (z - .5) * 56, 6 + r() * 16, 3 + r() * 5, -.12, 0, 7); g.fill(); })();
        for (let i = 0; i < w * .62; i++) { const a = r() * w, b = r() * r() * 96 + 6, z = .3 + r() * r() * .75; g.fillStyle = k.col(r() < .2 ? "#ffdcb8" : "#dfe9ff", .25 + r() * .6); g.beginPath(); g.arc(a, b, z * .62, 0, 7); g.fill(); } }
      else { k.glow(g, sx, hz - 26, s === 1 ? 170 : 200, s === 1 ? "#f0a090" : "#ffc070", s === 1 ? .34 : .24);
        // long thin clouds, lit from below
        for (let i = 0; i < w / 13; i++) { const a = r() * w, b = 27 + r() * 50, L = 20 + r() * 58, th = .7 + r() * 1.7, near = Math.exp(-Math.pow((a - sx) / 160, 2)); for (let n = 0; n < 4; n++) { const xx = a + (r() - .5) * L, yy = b + (r() - .5) * 3; g.fillStyle = k.mix(s === 1 ? "#7f7ba2" : "#a59ab4", s === 1 ? "#dc9ca4" : "#ffd0a2", near * .6 + b / 170, .28); g.beginPath(); g.ellipse(xx, yy, L * (.25 + r() * .4), th, -.02, 0, 7); g.fill(); } } }
      yield; const paint = (R, j) => { const [a, b, lit, dk] = c.L[j], y0 = hz - [72, 52, 28][j];
        g.save(); g.beginPath(); g.moveTo(-10, hz + 1); for (let i = 0; i < R.length; i++) g.lineTo(i / 2 - 10, R[i]); g.lineTo(w + 10, hz + 1); g.closePath(); g.fillStyle = lin(g, y0, hz, [[0, a], [.45, a], [1, b]]); g.fill(); g.clip();
        tint(g, masks[j][1], lin(tg, mh - (hz - y0), mh, [[0, k.col(dk, .85)], [.6, k.col(dk, .45)], [1, k.col(dk, 0)]]));
        // sunrise reaches only the upper slopes
        const st = s === 2 ? [[0, k.col(lit, 1)], [[.42, .36, .3][j], k.col(lit, .85)], [[.66, .6, .6][j], k.col(k.mix ? lit : lit, .16)], [1, k.col(lit, 0)]] : [[0, k.col(lit, .75)], [.6, k.col(lit, .35)], [1, k.col(lit, 0)]];
        tint(g, masks[j][0], lin(tg, mh - (hz - y0), mh, st));
        g.fillStyle = lin(g, hz - [40, 26, 13][j], hz, [[0, k.col(c.haze, 0)], [1, k.col(c.haze, [.75, .62, .5][j])]]); g.fillRect(0, hz - 50, w, 52); g.restore();
        if (s) { g.lineWidth = .5; for (let i = 1; i < R.length; i++) { const f = R[i] - R[i - 1]; if (f < .02) continue; const n = Math.exp(-Math.pow((i / 2 - 10 - sx) / 190, 2)); g.strokeStyle = k.col(s === 2 ? "#ffe3b4" : "#e8b6b4", (s === 2 ? .75 : .4) * (.35 + .65 * n) * (j === 2 ? .5 : 1)); g.beginPath(); g.moveTo(i / 2 - 10.5, R[i - 1]); g.lineTo(i / 2 - 10, R[i]); g.stroke(); } } }; for (let j = 0; j < 3; j++) { paint(ridge[j], j); yield; }
      // pine woods along the far shore
      const pr = k.rng(19); for (let x = 0; x < w; x += .9 + pr() * 1.8) { const den = n1(x * .022, 21); if (den < .43) continue; const z = (1.8 + pr() * 4.2) * (.5 + (den - .43) * 1.5), b = hz + .5; g.fillStyle = k.mix(c.L[2][3], c.L[2][1], pr() * .35); g.beginPath(); g.moveTo(x - z * .24, b); g.lineTo(x, b - z * 1.35); g.lineTo(x + z * .24, b); g.fill(); }
      yield;
      // loch: the valley upside down, calm
      g.fillStyle = c.water; g.fillRect(0, hz, w, h - hz); g.save(); g.globalAlpha = .74; g.translate(0, hz); g.scale(1, -1); const bs = cv.width / w, up = document.createElement("canvas"), uy = Math.floor((hz - 84) * bs); up.width = cv.width; up.height = Math.ceil(hz * bs) - uy; up.getContext("2d").drawImage(cv, 0, -uy); for (let i = 0; i < 27; i++) { const wob = Math.sin(i * 1.9) * i * .035; g.drawImage(up, 0, (hz - (i + 1) * 3) * bs - uy, cv.width, 3 * bs, wob, -(i + 1), w, 1.06); } g.restore();
      g.fillStyle = lin(g, hz, hz + 26, [[0, k.col(c.haze, .4)], [.3, k.col(c.haze, .05)], [1, k.col(c.water, .5)]]); g.fillRect(0, hz, w, h - hz);
      const lr = k.rng(41); for (let i = 0; i < w * .42; i++) { const y = hz + 1 + lr() * lr() * 24, x = lr() * w, L = 3 + lr() * 14; g.fillStyle = k.col(lr() < .5 ? c.glint : c.L[1][0], .1 + lr() * .16); g.fillRect(x, y, L, .4); }
      g.fillStyle = k.col(c.glint, .5); g.fillRect(0, hz + .2, w, .5); }));

    // tents: [x, foot y, size, facing]
    const T = [[fx - 66, h - 33, 1, 1], [fx + 84, h - 34.5, .92, 1], [fx + 142, h - 38, .7, 1]]; if (wide) T.push([fx - 142, h - 37, .74, 1], [fx + 292, h - 38.5, .7, 1], [fx + 392, h - 34, .92, 1]);
    const tent = (g, c, x, y, z, s) => { g.save(); g.translate(x, y); g.scale(z, z);
      g.fillStyle = k.col(c.g1, .5); g.beginPath(); g.ellipse(4, .6, 32, 3.2, 0, 0, 7); g.fill();
      g.strokeStyle = k.mix(c.ts, c.tl, .5, .8); g.lineWidth = .4; [[-9, -26, -27, 1.5], [23, -23, 38, -2]].forEach((v) => { g.beginPath(); g.moveTo(v[0], v[1]); g.lineTo(v[2], v[3]); g.stroke(); g.fillStyle = c.g1; g.fillRect(v[2] - .5, v[3] - 1.4, 1, 2.2); });
      // sunny side panel, sagging a little
      let e = g.createLinearGradient(0, -26, 14, 0); e.addColorStop(0, c.tl); e.addColorStop(1, k.mix(c.tl, c.ts, .55)); g.fillStyle = e; g.beginPath(); g.moveTo(-9, -26); g.quadraticCurveTo(8, -22.4, 23, -23.4); g.quadraticCurveTo(26, -12, 32, -2.4); g.quadraticCurveTo(20, .2, 7, 0); g.quadraticCurveTo(-3, -12, -9, -26); g.fill();
      g.strokeStyle = k.col(c.ts, .55); g.lineWidth = .4; [[.33, 1], [.66, 1]].forEach((v) => { const a = -9 + 32 * v[0], b = 7 + 25 * v[0]; g.beginPath(); g.moveTo(a, -24.6 + v[0]); g.quadraticCurveTo(a + 4, -12, b, -.6); g.stroke(); });
      g.fillStyle = k.col(c.ts, .22); for (let n = 0; n < 3; n++) { g.beginPath(); g.moveTo(-6 + n * 11, -22); g.quadraticCurveTo(-1 + n * 11, -12, 9 + n * 9, -1); g.quadraticCurveTo(1 + n * 10, -11, -6 + n * 11, -22); g.fill(); }
      // front, one flap tied back
      g.fillStyle = c.tf; g.beginPath(); g.moveTo(-9, -26); g.quadraticCurveTo(-14, -11, -23, .4); g.lineTo(7, .2); g.quadraticCurveTo(-3, -12, -9, -26); g.fill();
      g.fillStyle = k.mix(c.g1, c.ts, .25); g.beginPath(); g.moveTo(-9, -23); g.quadraticCurveTo(-11, -10, -14.5, .3); g.lineTo(1, .2); g.quadraticCurveTo(-5.5, -10, -9, -23); g.fill();
      g.fillStyle = c.ts; g.beginPath(); g.moveTo(-9, -23); g.quadraticCurveTo(-11, -10, -14.5, .3); g.lineTo(-18, .3); g.quadraticCurveTo(-13.4, -8, -9, -23); g.fill(); g.fillStyle = k.mix(c.tf, c.tl, .5); g.beginPath(); g.moveTo(-9, -23); g.quadraticCurveTo(-5.5, -14, .2, -7.6); g.lineTo(3.4, .2); g.lineTo(5.4, .2); g.quadraticCurveTo(-3.4, -11, -9, -23); g.fill();
      g.fillStyle = c.pine[1]; g.fillRect(-9.5, -27.4, 1, 27.6); g.strokeStyle = k.col(c.rim, .9); g.lineWidth = .6; g.beginPath(); g.moveTo(-9, -26.1); g.quadraticCurveTo(8, -22.6, 23, -23.5); g.quadraticCurveTo(26, -12, 32, -2.6); g.stroke();
      // the canvas meets the heather
      const r = k.rng(3 + Math.round(x)); for (let n = 0; n < 40; n++) { const a = -24 + r() * 57, l = 1 + r() * 2.4; g.fillStyle = c.tuft[(r() * 4) | 0]; g.beginPath(); g.moveTo(a - .7, 1.4 - (a > 20 ? 2.4 : 0)); g.lineTo(a + r() - .5, 1 - l - (a > 20 ? 2.4 : 0)); g.lineTo(a + .7, 1.4 - (a > 20 ? 2.4 : 0)); g.fill(); }
      g.restore(); };
    const pine = (g, c, x, y, z, seed, lean) => { const r = k.rng(seed); g.save(); g.translate(x, y); g.scale(z, z);
      const px = (v) => lean * v * v * 16 + Math.sin(v * 4 + seed) * 1.6 * v;
      g.fillStyle = c.pine[0]; g.beginPath(); for (let v = 0; v <= 1; v += .1) g.lineTo(px(v) - 2.6 * (1 - v * .75) - (v < .05 ? 1.5 : 0), -v * 104); for (let v = 1; v > -.01; v -= .1) g.lineTo(px(v) + 2.6 * (1 - v * .75) + (v < .05 ? 1.5 : 0), -v * 104); g.fill();
      g.strokeStyle = c.pine[2]; g.lineWidth = .8; g.globalAlpha = .75; g.beginPath(); for (let v = .04; v <= .95; v += .06) g.lineTo(px(v) + 2.2 * (1 - v * .75), -v * 104); g.stroke(); g.globalAlpha = 1;
      const C = [[-20, .7, 13], [19, .66, 13], [-13, .84, 13], [15, .86, 14], [1, .99, 14], [25, .77, 8], [-26, .58, 7]];
      C.forEach((v) => { const bx = px(v[1]) + v[0], by = -v[1] * 104 - 2, a = Math.max(.3, v[1] - .13); g.strokeStyle = c.pine[0]; g.lineWidth = 1.3; g.beginPath(); g.moveTo(px(a), -a * 104); g.quadraticCurveTo(px(a) + v[0] * .5, by + 7, bx, by + 1); g.stroke(); });
      C.forEach((v) => { const bx = px(v[1]) + v[0], by = -v[1] * 104 - 2; for (let n = 0; n < 95; n++) { const a = r() * 6.28, d = Math.sqrt(r()), ex = Math.cos(a) * d, ey = Math.sin(a) * d * (Math.sin(a) > 0 ? .5 : 1), lit = ex * .7 - ey * .8 + (r() - .5) * .5; g.fillStyle = n < 26 ? c.pine[0] : lit > .55 ? c.pine[2] : lit > .05 ? c.pine[1] : c.pine[0]; g.beginPath(); g.ellipse(bx + ex * v[2], by + ey * v[2] * .45, .8 + r() * 1.7, .6 + r() * .8, -.2, 0, 7); g.fill(); } }); g.restore(); };
    const ny = 26, near = lazy((c) => job(w, h - ny, q, function* (g) { g.translate(0, -ny);
      g.beginPath(); g.moveTo(-5, h + 5); for (let x = -5; x <= w + 5; x += 3) g.lineTo(x, bankY(x)); g.lineTo(w + 5, h + 5); g.closePath(); g.fillStyle = lin(g, h - 46, h, [[0, c.g0], [.55, k.mix(c.g0, c.g1, .55)], [1, c.g1]]); g.fill();
      // pebbly waterline
      const r = k.rng(12); for (let x = 0; x < w; x += 1 + r() * 4.5) { const z = r() * r(); g.fillStyle = k.mix(c.g0, c.rim, r() * .26); g.beginPath(); g.ellipse(x, bankY(x) + .2 + r() * 1.3, .4 + z * 1.7, .25 + z * .7, 0, 0, 7); g.fill(); }
      const tufts = function* (y0, y1, n, z) { const b = []; for (let i = 0; i < n; i++) b.push([r() * w, y0 + r() * (y1 - y0), r(), r(), r()]); b.sort((a, e) => a[1] - e[1]); for (let m = 0; m < b.length; m++) { if (m % 500 === 499) yield; const v = b[m], y = Math.max(v[1], bankY(v[0]) + 1), f = (y - h + 46) / 46, a = (1 + f * 2.6) * z, path = Math.exp(-Math.pow((v[0] - fx - 6) / 40, 2) - Math.pow((y - h + 25) / 8, 2)); if (v[4] < path * 1.2) continue; const d = n1(v[0] * .045 + y * .1, 30); g.fillStyle = tone(c.tuft[d > .52 ? (v[2] < .5 ? 1 : v[2] < .8 ? 0 : 3) : v[2] < .7 ? 2 : 0], 0, .85 - f * .45); const tp = a * (.7 + v[3] * .9), sw = (v[2] - .4) * a * .6; g.beginPath(); g.moveTo(v[0] - a * .16, y); g.lineTo(v[0] - a * .75, y - tp * .6); g.lineTo(v[0] - a * .05, y - tp * .3); g.lineTo(v[0] + sw, y - tp); g.lineTo(v[0] + a * .12, y - tp * .3); g.lineTo(v[0] + a * .7, y - tp * .7); g.lineTo(v[0] + a * .16, y); g.fill(); } };
      yield; yield* tufts(h - 46, h - 32, w * 2.6, .9); yield;
      T.slice().sort((a, b) => a[1] - b[1]).forEach((t) => tent(g, c, ...t)); yield;
      yield* tufts(h - 31, h - 4, w * 3.2, .95); yield;
      // trodden ground, stones round the fire, the log
      g.fillStyle = k.mix(c.g0, c.rim, .12, .55); g.beginPath(); g.ellipse(fx + 8, h - 24.5, 40, 5, 0, 0, 7); g.fill();
      for (let i = 0; i < 9; i++) { const a = Math.PI + i / 8 * Math.PI; stone(g, c, fx - 11 + Math.cos(a) * 8, h - 25.5 + Math.sin(a) * 2, 1.7); }
      // boulders and pines frame the place
      const rock = (x, y, z, sd) => { const q = k.rng(sd), o = []; for (let i = 0; i <= 10; i++) { const a = Math.PI * (1 - i / 10); o.push([Math.cos(a) * (13 + q() * 2.5), -Math.pow(Math.sin(a), .72) * (8 + q() * 3.4) + 1.5]); } const dk = k.mix(c.g1, c.L[2][3], .55), md = k.mix(c.L[2][3], c.g0, .5);
        g.save(); g.translate(x, y); g.scale(x > sx ? -z : z, z); g.fillStyle = k.col(c.g1, .55); g.beginPath(); g.ellipse(-1, 2, 17, 2.6, 0, 0, 7); g.fill();
        const path = () => { g.beginPath(); g.moveTo(-14, 2.6); o.forEach((v, i) => { const n = o[i + 1] || [14, 2.6]; g.quadraticCurveTo(v[0], v[1], (v[0] + n[0]) / 2, (v[1] + n[1]) / 2); }); g.quadraticCurveTo(0, 4, -14, 2.6); }; g.fillStyle = dk; path(); g.fill(); g.clip();
        // planes: top and sunward side catch the sky, cracks and lichen break them up
        g.fillStyle = md; g.beginPath(); g.moveTo(-6, -12); g.lineTo(-2, -5.5); g.lineTo(3.5, -4.2); g.lineTo(6, 4); g.lineTo(18, 4); g.lineTo(18, -14); g.fill(); g.fillStyle = k.mix(c.L[2][3], c.rim, .4); g.beginPath(); g.moveTo(-5, -12); g.lineTo(-1.5, -7.4); g.lineTo(4.5, -6.2); g.lineTo(9.5, -2.6); g.lineTo(18, -1); g.lineTo(18, -14); g.fill();
        for (let i = 0; i < 20; i++) { g.fillStyle = q() < .5 ? k.col(c.rim, .13) : k.col(c.g1, .2); g.beginPath(); g.ellipse(-13 + q() * 26, -10 + q() * 12, .3 + q() * 1.1, .2 + q() * .4, q() - .5, 0, 7); g.fill(); }
        g.strokeStyle = k.col(c.g1, .6); g.lineWidth = .45; g.beginPath(); g.moveTo(-1.5, -7.4); g.lineTo(-3, -3); g.lineTo(-1.8, 2); g.moveTo(4.5, -6.2); g.lineTo(5.4, -1); g.stroke(); g.restore();
        for (let i = 0; i < 26; i++) { const a = x + (q() - .5) * 30 * z, l = 1.4 + q() * 2.6, b = y + 2.6 * z + q() * 1.4; g.fillStyle = c.tuft[(q() * 4) | 0]; g.beginPath(); g.moveTo(a - .8, b); g.lineTo(a + q() - .5, b - l); g.lineTo(a + .8, b); g.fill(); } };
      rock(w - 39, h - 23, .72, 3); rock(w - 13, h - 20, 1.3, 8); if (wide) rock(fx + 210, h - 25, .8, 5); yield;
      pine(g, c, 17, h - 24, 1.05, 4, .5); yield; if (wide) { pine(g, c, 62, h - 34, .74, 9, .3); yield; pine(g, c, w - 40, h - 33, .82, 14, -.4); yield; pine(g, c, w - 84, h - 38, .6, 23, .2); }
      yield;
      // bracken at the very front, almost black
      for (let i = 0; i < w * .5; i++) { const x = r() * w, e = Math.min(x, w - x), z = (4 + 15 * Math.exp(-e / 40)) * (.5 + r() * .7), l = (r() - .5) * z * .9; g.fillStyle = k.mix(c.g1, c.pine[1], r()); g.beginPath(); g.moveTo(x - .9, h); g.quadraticCurveTo(x, h - z * .7, x + l, h - 4 - z); g.quadraticCurveTo(x + 1, h - z * .6, x + 1.1, h); g.fill(); } }));
    // mist, one tile that repeats, in cool and warm
    const tw = 460, mist = lazy((_, n) => job(tw, 44, .75, function* (g) { const c = ["#8ea3c2", "#ccbfd2", "#ffe0c4"][n]; const r = k.rng(60); for (let i = 0; i < 95; i++) { if (i % 32 === 31) yield; const x = r() * tw, f = r(), rx = 22 + r() * 50, y = 25 + (f - .5) * 17, ry = 4 + r() * 7; for (const o of [-tw, 0, tw]) { g.save(); g.translate(x + o, y); g.scale(1, ry / rx); k.glow(g, 0, 0, rx, c, .2 + r() * .001, false); g.restore(); } } }));
    const spr = (c) => make(64, 64, 1, (g) => k.glow(g, 32, 32, 32, c, 1, false));
    return { w, h, q, hz, fx, sx, wide, far, near, ny, T, tw, mist, gapY: at(0, sx), fire: spr("#ff8a3c"), sun: spr("#ffdf9e"), smoke: spr("#a9b0c4"), at };
  };
  const stone = (g, c, x, y, z) => { g.fillStyle = c.g1; g.beginPath(); g.ellipse(x, y, z, z * .75, 0, 0, 7); g.fill(); g.fillStyle = c.ts; g.beginPath(); g.ellipse(x + .1, y - .4, z * .75, z * .4, 0, 0, 7); g.fill(); };
  const wrap = (a, n) => ((a % n) + n) % n;
  const get = (g, W, H, u, k, bk) => { const key = W + "," + H + "," + u, m = g.getTransform(), q = Math.max(1, Math.min(2.6, Math.hypot(m.a, m.b) * u)); if (!S || S.key !== key || (bk && S.q !== q)) { S = build(W, H, u, k, q); S.key = key; S.q = q; } return S; };
  // the friends: origin on the log, about 19 high. fire = light from the left, dawn = light from the right
  const tube = (g, c, w, a) => { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = "round"; g.beginPath(); g.moveTo(a[0], a[1]); for (let i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.stroke(); };
  const blob = (g, c, x, y, a, b, r) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, r || 0, 0, 7); g.fill(); };
  const DK = "rgba(6,8,18,.34)";
  // side view, bent towards the fire with both hands out
  const warmer = (g, x, y, z, br, o) => { g.save(); g.translate(x, y); g.scale(z, z);
    tube(g, o.leg2, 2.3, [-.6, -1.4, -6.2, -2.6, -6.6, 3.2]); tube(g, o.boot, 1.7, [-6.8, 4, -8.4, 4.3]);
    tube(g, o.arm2, 1.8, [-2.6, -9.6 - br, -5, -5.8, -9.4, -7.2]); blob(g, o.skin, -10, -7.5, .9, .7, -.3);
    // coat: long curved back, hem on the log
    const coat = () => { g.beginPath(); g.moveTo(3.3, .7); g.bezierCurveTo(4.4, -4, 3.4, -9.6 - br, .2, -12 - br); g.quadraticCurveTo(-1.6, -13 - br, -3.2, -11.6 - br); g.bezierCurveTo(-4.4, -8.6, -3.4, -4, -3.6, -.5); g.quadraticCurveTo(0, 1.3, 3.3, .7); };
    g.fillStyle = o.coat; coat(); g.fill(); g.fillStyle = o.fire; g.beginPath(); g.moveTo(-3.2, -11.6 - br); g.bezierCurveTo(-4.4, -8.6, -3.4, -4, -3.6, -.5); g.lineTo(-1.9, -.2); g.bezierCurveTo(-2, -4, -2.8, -8, -1.9, -11.6 - br); g.fill();
    g.fillStyle = o.dawn; g.beginPath(); g.moveTo(3.3, .7); g.bezierCurveTo(4.4, -4, 3.4, -9.6 - br, .2, -12 - br); g.bezierCurveTo(2.2, -9.6, 3.1, -5, 2.4, .8); g.fill();
    // near leg and boot
    tube(g, o.leg, 2.8, [.4, -.6, -5.4, -1.7, -5.3, 3.3]); tube(g, o.fire, .6, [-5.9, -2.8, -6.6, -1.4, -6.5, 3]); tube(g, o.boot, 2.1, [-5.4, 4, -7.5, 4.4]);
    // near arm
    tube(g, DK, 2.9, [-.2, -9.6 - br, -1.6, -4.6]); tube(g, o.arm, 2.4, [-.7, -9.9 - br, -2.7, -5.2, -7.6, -6.2]); tube(g, o.fire, .6, [-3.5, -6, -7.6, -7.1]); blob(g, o.skin, -8.9, -6.6, 1, .75, -.2);
    // head: neck, face towards the flames, cap with a rolled edge
    g.translate(-3, -14.6 - br); g.rotate(o.nod); tube(g, o.skin2, 1.9, [.5, 1.2, 1.2, 3]); blob(g, o.scarf, .9, 2.7, 2.2, 1.1, .35); blob(g, o.skin2, 0, 0, 2.25, 2.7, .1); g.fillStyle = o.skin; g.beginPath(); g.moveTo(-1.2, -1.9); g.lineTo(-2.3, -.5); g.lineTo(-2.95, .45); g.lineTo(-2.2, .8); g.quadraticCurveTo(-2, 2.6, -.5, 2.6); g.quadraticCurveTo(-1, .6, -1.2, -1.9); g.fill();
    g.fillStyle = o.cap; g.beginPath(); g.moveTo(-2.6, -.8); g.bezierCurveTo(-2.7, -4.9, 2.7, -4.6, 2.6, .5); g.fill(); tube(g, o.cap, 1.2, [-2.3, -.9, 2.3, .3]); tube(g, DK, .35, [-2.4, -1.5, 2.3, -.3]); g.restore(); };
  // seen from behind. armL, armR: elbow bent forward on that side
  const rear = (g, x, y, z, br, o) => { g.save(); g.translate(x, y); g.scale(z, z); const s = -10.8 - br;
    if (o.armL) { tube(g, o.arm, 2.5, [-4.4, s + 1.1, -5.9, -5.2, -4.2, -2.6]); tube(g, o.fire, .6, [-5.4, s + 1, -6.9, -5.2]); }
    if (o.armR) { tube(g, o.arm, 2.5, [4.4, s + 1.1, 5.9, -5.2, 4.2, -2.6]); tube(g, o.dawn, .6, [5.4, s + 1, 6.9, -5.2, 6.2, -3.8]); }
    tube(g, o.skin2, 2.2, [0, s - .4, o.hx * .4, s - 3]);
    // shoulders, waist, coat hem over the log
    g.fillStyle = o.coat; g.beginPath(); g.moveTo(-4.7, 1.5); g.bezierCurveTo(-4.9, -1, -3.6, -3.4, -3.9, -5.4); g.quadraticCurveTo(-5.7, s + 3, -5.1, s + .9); g.quadraticCurveTo(-4.2, s - .6, -1.5, s - 1.6); g.lineTo(1.5, s - 1.6); g.quadraticCurveTo(4.2, s - .6, 5.1, s + .9); g.quadraticCurveTo(5.7, s + 3, 3.9, -5.4); g.bezierCurveTo(3.6, -3.4, 4.9, -1, 4.7, 1.5); g.quadraticCurveTo(0, 2.6, -4.7, 1.5); g.fill();
    [[-1, o.fire], [1, o.dawn]].forEach((v) => { const d = v[0]; g.fillStyle = v[1]; g.beginPath(); g.moveTo(d * 1.7, s - 1.5); g.quadraticCurveTo(d * 4.2, s - .6, d * 5.1, s + .9); g.quadraticCurveTo(d * 5.7, s + 3, d * 3.9, -5.4); g.bezierCurveTo(d * 3.6, -3.4, d * 4.9, -1, d * 4.7, 1.5); g.lineTo(d * 3.8, 1.7); g.bezierCurveTo(d * 3.9, -1, d * 2.5, -3.6, d * 2.9, -5.4); g.quadraticCurveTo(d * 4.4, s + 3, d * 3.9, s + 1.3); g.fill(); });
    // back seam, belt, creases
    tube(g, DK, .4, [0, s + .6, 0, -4.6]); tube(g, DK, .7, [-3.6, -4.3, 0, -3.9, 3.6, -4.3]); tube(g, DK, .4, [-1.4, -3.2, -1.8, 1.6]); tube(g, DK, .4, [1.5, -3.2, 2, 1.6]);
    tube(g, o.scarf, 1.7, [-1.6, s - 1.4, 1.6, s - 1.4]);
    g.translate(o.hx, s - 4.7); g.rotate(o.nod); blob(g, o.skin2, -2.35, .5, .6, .95); blob(g, o.skin2, 2.35, .5, .6, .95); blob(g, o.skin2, 0, .4, 2.1, 2.6);
    if (o.knit) { g.fillStyle = o.cap; g.beginPath(); g.moveTo(-2.6, .4); g.bezierCurveTo(-2.7, -4.7, 2.7, -4.7, 2.6, .4); g.fill(); tube(g, o.cap, 1.3, [-2.1, .3, 2.1, .3]); tube(g, DK, .35, [-2.4, -.5, 2.4, -.5]); } else { g.fillStyle = o.cap; g.beginPath(); g.moveTo(-2.3, .6); g.bezierCurveTo(-3, -4.2, 3, -4.2, 2.3, .6); g.quadraticCurveTo(1.8, 2.5, .9, 2.4); g.lineTo(-.9, 2.4); g.quadraticCurveTo(-1.8, 2.5, -2.3, .6); g.fill(); }
    [[-1, o.fire], [1, o.dawn]].forEach((v) => { const d = v[0]; g.fillStyle = v[1]; g.beginPath(); g.moveTo(d * 2.3, .8); g.bezierCurveTo(d * 2.8, -2, d * 1.8, -3.4, d * .5, -3.5); g.bezierCurveTo(d * 1.5, -2.6, d * 1.9, -1, d * 1.5, .9); g.fill(); }); g.restore(); };
  SC["brothers-in-arms"] = { cd: "dire-straits-brothers-in-arms", song: /^brothers in arms/i,
    back(g, W, H, u, k) { const s = get(g, W, H, u, k, 1); g.drawImage(s.far(0), 0, 0, W, H); g.drawImage(s.near(0), 0, s.ny * u, W, H - s.ny * u); },
    move(g, W, H, u, k, t, p) {
      const s = get(g, W, H, u, k), { w, h, hz, fx, sx, tw } = s, m1 = k.ease(p / .5), m2 = k.ease((p - .46) / .44), sin = Math.sin;
      g.scale(u, u); g.lineCap = "round";
      const c3 = (a, b, c, al) => p < .48 ? k.mix(a, b, m1, al) : k.mix(b, c, m2, al);
      // only the parts of each layer that hold something and can be seen; the seam sits on a whole pixel
      const E = .004, M = g.getTransform(), ky = Math.abs(M.d) || 1, cut = Math.round((h - 65) * ky) / ky;
      const cutout = (c, y0, x, y, cw, ch) => g.drawImage(c, x * s.q, (y - y0) * s.q, cw * s.q, ch * s.q, x, y, cw, ch);
      const farL = (i) => cutout(s.far(i), 0, 0, 0, w, h - 37), nearL = (i) => { const c = s.near(i), y = s.ny; cutout(c, y, 0, cut, w, h - cut); cutout(c, y, 0, y, s.wide ? 118 : 74, cut - y); if (s.wide) cutout(c, y, w - 126, y, 126, cut - y); };
      const img = (f) => { if (m2 < 1 - E) { if (m1 < 1 - E) f(0); if (m1 > E) { g.globalAlpha = m1 < 1 - E ? m1 : 1; f(1); } } if (m2 > E) { g.globalAlpha = m2 < 1 - E ? m2 : 1; f(2); } g.globalAlpha = 1; };
      const spot = (I, x, y, rx, ry, a) => { if (a <= .004) return; g.globalAlpha = Math.min(1, a); g.drawImage(I, x - rx, y - ry, rx * 2, ry * 2); g.globalAlpha = 1; };
      img(farL);
      // a few stars that twinkle, gone by first light
      if (m1 < .9) for (let i = 0; i < w / 26; i++) { const x = (i * 61.8 + 23) % w, y = 28 + (i * 37 % 29), a = (1 - m1 / .9) * (.45 + .4 * sin(t * (.7 + i % 5 * .23) + i * 2)); g.fillStyle = k.col("#f2f5ff", a); g.beginPath(); g.arc(x, y, .75, 0, 7); g.fill(); }
      // sun breaks in the gap
      const br = k.ease((p - .62) / .34); if (br > 0) { g.globalCompositeOperation = "lighter"; const f = 1 + .03 * sin(t * .8), y = s.gapY + 1 - br * 3; spot(s.sun, sx, y, 105 * f, 74 * f, br * .2); spot(s.sun, sx, y, 27 * f, 20 * f, br * .55); spot(s.sun, sx, y, 9 * br, 8 * br, br);
        for (let i = 0; i < 7; i++) { const a = .28 + i * .43 + sin(t * .11 + i) * .05, d = .035 + .02 * sin(i * 2.3), L = 92 + 26 * sin(i * 1.7), e = br * (.042 + .016 * sin(t * .5 + i * 1.9)); g.fillStyle = k.col("#ffd9a0", e); g.beginPath(); g.moveTo(sx, y); g.lineTo(sx + Math.cos(a - d) * L * 1.5, y + sin(a - d) * L * .75); g.lineTo(sx + Math.cos(a + d) * L * 1.5, y + sin(a + d) * L * .75); g.fill(); } g.globalCompositeOperation = "source-over"; }
      // light on the loch
      for (let i = 0; i < 26; i++) { const y = hz + 2 + (i * 7.3 % 20), f = (y - hz) / 20, x = sx + sin(i * 4.7) * (5 + f * 20) + sin(t * .5 + i) * 1.6, L = (2 + f * 6) * (.6 + .4 * sin(t * 1.1 + i * 2.1)); g.fillStyle = c3("#9fb4d2", "#f3c9c0", "#ffedc2", (.12 + .3 * m1 + .38 * m2) * (.6 + .4 * sin(t * .9 + i * 1.3))); g.fillRect(x - L, y, L * 2, .6); }
      // mist: lies on the water, lifts and thins out as light comes
      const fog = (y, hh, v, a, o) => { if (a <= .01) return; const x0 = -((((t * v + o) % tw) + tw) % tw); const lay = (I, al) => { if (al <= .004) return; g.globalAlpha = Math.min(1, al); for (let x = x0; x < w; x += tw) g.drawImage(s.mist(I), x, y, tw, hh); }; lay(0, a * (1 - m1)); lay(1, a * m1 * (1 - m2)); lay(2, a * m2); g.globalAlpha = 1; };
      fog(hz - 25 - 24 * k.ease(p), 34, 1.5, .5 - .2 * p, 120); fog(hz - 21 - 9 * p, 38 - 6 * p, -2.4, .85 - .35 * p, 300);
      // geese, first light onwards
      const ga = k.ease((p - .36) / .14); if (ga > 0) { const gx = wrap(t * 7 + 120, w + 140) - 70, gy = 45 + sin(t * .12) * 5; g.strokeStyle = c3("#2a3350", "#3b4164", "#54486a", ga * .85); g.lineWidth = .8; g.beginPath(); for (let i = 0; i < 7; i++) { const j = (i + 1) >> 1, d = i % 2 ? 1 : -1, x = gx - j * 7.5, y = gy + (d > 0 ? j * 3.4 : -j * 2) + sin(t * .7 + i) * .5, f = sin(t * 5 - j * .8) * 1.5; g.moveTo(x - 1.5, y - 1 - f); g.quadraticCurveTo(x - .4, y - .6, x, y); g.quadraticCurveTo(x + .6, y - .6, x - .3, y - 1.2 - f); g.moveTo(x - 1, y + .2); g.lineTo(x + 1.8, y - .2); } g.stroke(); }
      img(nearL);
      // lantern inside two tents, turned down before dawn
      const ln = 1 - k.ease((p - .2) / .3); g.globalCompositeOperation = "lighter"; if (ln > 0) s.T.forEach((v, i) => { if (i % 3 !== 1) return; const z = v[2], a = ln * (.8 + .05 * sin(t * 2.3 + i)); g.fillStyle = k.col("#ff9e4a", a * .7); g.beginPath(); g.moveTo(v[0] - 9 * z, v[1] - 22 * z); g.quadraticCurveTo(v[0] - 11 * z, v[1] - 10 * z, v[0] - 14.3 * z, v[1]); g.lineTo(v[0] + .8 * z, v[1]); g.quadraticCurveTo(v[0] - 5.6 * z, v[1] - 10 * z, v[0] - 9 * z, v[1] - 22 * z); g.fill(); spot(s.fire, v[0] + 4 * z, v[1] - 11 * z, 30 * z, 19 * z, a * .3); spot(s.fire, v[0] - 7 * z, v[1] + 2, 17 * z, 4 * z, a * .4); });
      g.globalCompositeOperation = "source-over"; fog(h - 49 + 4 * p, 24, 3.4, .26 * (1 - k.ease((p - .3) / .6)) + .04, 40); g.globalCompositeOperation = "lighter";
      // campfire
      const life = 1 - .93 * k.ease((p - .1) / .75), fl = .9 + .06 * sin(t * 5.1) + .04 * sin(t * 8.3 + 1), bx = fx - 11, by = h - 25.5, em = .3 + .7 * life;
      spot(s.fire, bx + 4, by + 1, 70, 13, .62 * em * fl); spot(s.fire, bx, by - 8, 46 * em, 34 * em, .5 * em * fl); g.globalCompositeOperation = "source-over";
      // smoke, more of it when the flames are low
      for (let i = 0; i < 9; i++) { const f = wrap(t * .055 + i / 9, 1), x = bx + sin(f * 5 + t * .25) * 4 * f + f * f * 30, y = by - 8 - f * 88; spot(s.smoke, x, y, 3 + f * 13, 5 + f * 11, sin(f * 3.14) * (.13 + .17 * (1 - life))); }
      g.strokeStyle = "#1a1420"; g.lineWidth = 1.9; g.beginPath(); g.moveTo(bx - 5.5, by + .6); g.lineTo(bx + 3, by - 3.4); g.moveTo(bx + 5.5, by + .6); g.lineTo(bx - 3, by - 3.4); g.moveTo(bx - 4, by + 1); g.lineTo(bx + 5, by - .6); g.stroke();
      g.strokeStyle = k.col("#ff6a2c", (.55 + .25 * sin(t * 1.3)) * (.5 + .5 * life)); g.lineWidth = .7; g.beginPath(); g.moveTo(bx - 3, by - .2); g.lineTo(bx + 2, by - 2.6); g.moveTo(bx + 3.4, by); g.lineTo(bx - 1.6, by - 2.4); g.stroke();
      [["#f0602a", 1, 0], ["#ffa03e", .72, 1], ["#ffe39a", .42, 2]].forEach((v) => { g.fillStyle = v[0]; for (let i = -1; i <= 1; i++) { const a = v[1] * (i ? .62 : 1) * life * (1 + .14 * sin(t * (6 + i) + i * 2 + v[2] * .6)), x = bx + i * 2.7 * (.5 + .5 * life), hh = 15 * a, ww = 3.3 * Math.sqrt(a * life), sw = sin(t * 4.2 + i * 1.7) * 1.3 * a; if (hh < .8) continue; g.beginPath(); g.moveTo(x, by - .4); g.bezierCurveTo(x - ww * 1.6, by - 1.5, x - ww * .8, by - hh * .55, x + sw, by - hh); g.bezierCurveTo(x + ww * .5, by - hh * .6, x + ww * 1.6, by - 1.5, x, by - .4); g.fill(); } });
      for (let i = 0; i < 6; i++) { const f = wrap(t * (.2 + i * .017) + i * .37, 1); g.fillStyle = k.col("#ffb45c", Math.min(1, f * 7) * (1 - f) * life * .9); g.beginPath(); g.arc(bx + sin(f * 6 + i * 2) * 3.5 + f * 5, by - 8 - f * 34, .55, 0, 7); g.fill(); }
      for (let i = 0; i < 7; i++) { const a = i / 6 * Math.PI; stoneF(g, bx + Math.cos(a) * 8.5, by + .8 + sin(a) * 2, c3("#1d2236", "#343650", "#4c4258"), k.mix("#6a4a4a", "#ff9a55", life * .9)); }
      // the log and three friends, shoulder to shoulder
      const lx = fx + 20, ly = h - 21.5; g.fillStyle = "rgba(6,8,16,.45)"; g.beginPath(); g.ellipse(lx + 1, ly + 3.2, 29, 2.6, 0, 0, 7); g.fill();
      const br1 = (i) => sin(t * .9 + i * 1.1) * .012, fr = "rgba(255," + Math.round(150 + 20 * fl) + ",80,", dn = (a) => c3("#6f86b0", "#d9aeb8", "#ffdca6", a * (.22 + .3 * m1 + .4 * m2));
      const lg = (y, hh, c) => { g.fillStyle = c; g.fillRect(lx - 25, y, 50, hh); }; lg(ly - 1.6, 4.4, c3("#1b1a29", "#322d42", "#483a4c")); lg(ly - 1.6, .7, c3("#3c3a50", "#6d6078", "#b98a84")); g.fillStyle = k.mix("#5a4a56", "#e08a50", life * .8); g.beginPath(); g.ellipse(lx - 25, ly + .6, 1.4, 2.2, 0, 0, 7); g.fill(); g.fillStyle = c3("#262536", "#463e54", "#7d6066"); g.beginPath(); g.ellipse(lx + 25, ly + .6, 1.4, 2.2, 0, 0, 7); g.fill();
      const fi = (a) => fr + (a * (.06 + .94 * life)).toFixed(3) + ")", sk = k.mix("#a87a70", "#f0935a", life), sk2 = c3("#33303f", "#5c4a58", "#7d5c5a"), boot = "#15121c", bre = (i) => .22 * sin(t * .9 + i * 1.1);
      rear(g, lx + 14.6, ly - 1.9, .98, bre(2), { hx: -.9 + .12 * sin(t * .23), nod: -.13 + .02 * sin(t * .23), armR: 1, coat: c3("#2c3a44", "#3f5058", "#566260"), arm: c3("#25323c", "#374850", "#4c5856"), scarf: c3("#5b4a5e", "#80657a", "#a27d84"), cap: c3("#191823", "#2a2430", "#3b2c34"), skin2: sk2, fire: fi(.16), dawn: dn(1) });
      rear(g, lx + 3.4, ly - 1.8, 1.04, bre(1), { hx: .3, nod: .05 + .03 * sin(t * .19 + 1), armL: 1, coat: c3("#343c5a", "#48527a", "#606a8c"), arm: c3("#2c3450", "#3f496e", "#555f80"), scarf: c3("#2a304a", "#3c4566", "#515a78"), cap: c3("#465470", "#64769a", "#8492ac"), knit: 1, skin2: sk2, fire: fi(.7), dawn: dn(.45) });
      // his arm rests round the next one's shoulders
      const ay = ly - 13.4 - bre(1.5); tube(g, DK, 2.6, [lx + 8, ay + 2, lx + 13, ay + 2.6, lx + 18.4, ay + 2.5]); tube(g, c3("#343c5a", "#48527a", "#606a8c"), 2.5, [lx + 7.2, ay + 1.2, lx + 12.6, ay + 1.5, lx + 17.6, ay + 1.7]); tube(g, dn(.7), .6, [lx + 8, ay + .3, lx + 12.6, ay + .5, lx + 17.4, ay + .7]); blob(g, sk2, lx + 19.2, ay + 2.2, 1.2, .95, .4);
      warmer(g, lx - 10.4, ly - 1.7, 1.08, bre(0), { nod: .04 + .05 * sin(t * .17), coat: c3("#4a2e3c", "#69424e", "#87555a"), arm: c3("#563546", "#784c58", "#966066"), arm2: c3("#33202c", "#4c303c", "#643f46"), leg: c3("#292c40", "#3c4058", "#50506a"), leg2: c3("#1e2032", "#2e3046", "#3e3e56"), boot, skin: sk, skin2: sk2, scarf: c3("#6b5a40", "#8f785a", "#b0926c"), cap: c3("#7a3f38", "#9c564a", "#bd6d56"), fire: fi(.85), dawn: dn(.7) });
      // paint the next light state a little at a time, long before it is needed
      if (!s.ready) { s.ready = true; for (const n of [1, 2]) if (s.far.step(n) || s.near.step(n) || s.mist.step(n)) { s.ready = false; break; } }
    } };
  const stoneF = (g, x, y, a, b) => { g.fillStyle = a; g.beginPath(); g.ellipse(x, y, 1.9, 1.4, 0, 0, 7); g.fill(); g.fillStyle = b; g.beginPath(); g.ellipse(x, y - .75, 1.2, .5, 0, 0, 7); g.fill(); };
}
