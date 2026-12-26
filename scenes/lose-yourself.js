// Original drawing; no cover art, logos, characters or lyrics.
{
  // lengths in units of u. The hall is a real perspective: eye 1 world unit above the floor, d = F / Z = pixels per world unit, floor at y = hor + d
  const F = 330, ZC = 7.6, ZW = 13.6, R0 = 2.9; let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  // place on the oval track: q = 0..1 round the loop, r = lane radius. All lanes share one clock, so the gaps between skaters hold. Front goes right, back goes left
  const track = (s, q, r) => { q -= Math.floor(q); const L = s.L, P = Math.PI * R0, T = 4 * L + 2 * P; let e = q * T; if (e < 2 * L) return [e - L, ZC - r, 1, 0]; e -= 2 * L; if (e < P) { const a = e / R0 - Math.PI / 2; return [L + r * Math.cos(a), ZC + r * Math.sin(a), -Math.sin(a), Math.cos(a)]; } e -= P; if (e < 2 * L) return [L - e, ZC + r, -1, 0]; const a = (e - 2 * L) / R0 + Math.PI / 2; return [-L + r * Math.cos(a), ZC + r * Math.sin(a), -Math.sin(a), Math.cos(a)]; };
  const oval = (g, s, r) => { g.beginPath(); for (let i = 0; i <= 120; i++) { const c = track(s, i / 120, r), d = F / c[1]; g.lineTo(s.w / 2 + c[0] * d, s.hor + d); } g.closePath(); };
  const bayX = (s, i) => s.bx + (i - s.nb) * 78;

  const wall = (g, k, s, lit) => {
    const { w, hor, wb } = s, C = (a, b) => lit ? b : a, R = (c, x, y, a, b) => { g.fillStyle = c; g.fillRect(x, y, a, b); };
    k.sky(g, w, wb, [[0, C("#0d0817", "#1e0f28")], [.45, C("#1b1129", "#47203f")], [.8, C("#2f1c3b", "#7c3a4c")], [1, C("#38213f", "#8e4550")]]);
    // roof trusses
    g.lineWidth = 1.6; g.strokeStyle = C("#120b1d", "#331730"); for (let y = 20; y < 58; y += 15) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    for (let i = -1; bayX(s, i) < w + 90; i++) { const x = bayX(s, i); g.beginPath(); g.moveTo(x, 58); g.lineTo(x + 39, 20); g.lineTo(x + 78, 58); g.stroke(); }
    // painted stripes run along the wall, then sweep up to the roof
    ["#2f8a86", "#f0b04e", "#d9693c"].forEach((c, i) => { g.strokeStyle = k.mix(c, "#2b1938", C(.6, .06)); g.lineWidth = 3; const y = wb - 18.5 - i * 3.6, r = 24 - i * 3.6, x = s.bx - 8 - i * 3.6; g.beginPath(); g.moveTo(-4, y); g.lineTo(x - r, y); g.arc(x - r, y - r, r, Math.PI / 2, 0, true); g.lineTo(x, 0); g.stroke(); });
    // timber boarding on the lower wall
    let q = g.createLinearGradient(0, wb - 15, 0, wb); q.addColorStop(0, C("#46293d", "#b5683f")); q.addColorStop(1, C("#2a1930", "#7a3c38")); g.fillStyle = q; g.fillRect(0, wb - 15, w, 15);
    g.globalAlpha = .3; for (let x = 2; x < w; x += 4) R(C("#1a1024", "#4d2433"), x, wb - 14, .5, 14); g.globalAlpha = 1; R(C("#7a5250", "#ffcb7e"), 0, wb - 15.6, w, .9); R(C("#1a1024", "#55283a"), 0, wb - 14.7, w, .7);
    for (let i = -1; bayX(s, i) < w + 90; i++) { const x = bayX(s, i), hatch = i === s.nb;
      // window or skate counter in the bay
      if (hatch) { const X = x + 14, Y = wb - 37, bw = 50; k.glow(g, X + 25, Y + 12, 52, "#ffa94e", C(.3, .4));
        R(C("#7a4a42", "#d98c4c"), X - 2, Y - 2, bw + 4, 27); q = g.createLinearGradient(0, Y, 0, Y + 23); q.addColorStop(0, C("#d99548", "#ffd88c")); q.addColorStop(1, C("#8c4a3a", "#e08c4c")); g.fillStyle = q; g.fillRect(X, Y, bw, 23);
        for (let r = 0; r < 3; r++) { R("#6e3436", X, Y + 6.6 + r * 6.4, bw, .9); for (let n = 0; n < 9; n++) { if ((n * 5 + r * 3) % 7 === 0) continue; const a = X + 1.6 + n * 5.4, b = Y + 6.4 + r * 6.4; g.fillStyle = ["#5c2438", "#256a6c", "#f8e6c0", "#8a3a34"][(n + r * 2) % 4]; g.fillRect(a, b - 4.3, 1.7, 3); g.fillRect(a, b - 2.6, 3.4, 1.4); R("#33182c", a + .1, b - 1, 1, 1); R("#33182c", a + 2.2, b - 1, 1, 1); } }
        R(C("#53304a", "#7c3c48"), X - 4, Y + 23, bw + 8, 15); R(C("#d99a5c", "#ffe0a0"), X - 5, Y + 22.4, bw + 10, 1.5); for (let n = 0; n < 5; n++) { R(C("#3d2238", "#a4583f"), X - 1.5 + n * 10.8, Y + 26, 9, 9.5); }
      } else { const X = x + 23, Y = wb - 54, bw = 32; R(C("#53364a", "#b06a4a"), X - 1.8, Y - 1.8, bw + 3.6, 28.6); q = g.createLinearGradient(0, Y, 0, Y + 25); q.addColorStop(0, C("#1f5668", "#2a5668")); q.addColorStop(1, C("#5fa39f", "#6a9c98")); g.fillStyle = q; g.fillRect(X, Y, bw, 25);
        // roofs outside
        g.fillStyle = C("#173544", "#23404e"); const m = (i + 9) * 7; for (let n = 0; n < 5; n++) { const a = 5 + (m * (n + 3)) % 8; g.fillRect(X + n * 6.4, Y + 25 - a, 6.4, a); } R("#ffd27a", X + 8, Y + 21, 1.1, 1.3); R("#ffd27a", X + 21, Y + 19.5, 1.1, 1.3);
        for (let n = 1; n < 4; n++) R(C("#53364a", "#b06a4a"), X + n * bw / 4 - .5, Y, 1, 25); R(C("#53364a", "#b06a4a"), X, Y + 11, bw, 1); R(C("#80606a", "#ffc987"), X - 3, Y + 25.4, bw + 6, 1.4); }
      // pillar with a globe lamp
      R(C("#21142e", "#5c2c40"), x - 4, 0, 8, wb); R(C("#442b46", "#a85d4c"), x - 3, 0, 1.2, wb); R(C("#160d20", "#3e1d34"), x + 2.6, 0, 1.4, wb); R(C("#3a2340", "#8c4a48"), x - 5, wb - 5, 10, 5);
      R("#c98a4a", x - .6, wb - 33, 1.2, 5); k.glow(g, x, wb - 36, C(26, 46), "#ffab52", C(.42, .6)); g.fillStyle = C("#e8a455", "#ffedbd"); g.beginPath(); g.arc(x, wb - 36, 3.1, 0, 7); g.fill(); g.fillStyle = C("#ffd084", "#fffbe6"); g.beginPath(); g.arc(x - .8, wb - 36.8, 1.4, 0, 7); g.fill();
      // bench against the boards
      if (!hatch) { const X = x + 19, c = C("#80544a", "#f0b064"), dk = C("#1c1127", "#54283a"); R(dk, X + 1, wb - 1, 38, 1.6); R(C("#5b3a45", "#c07a48"), X, wb - 9.5, 40, 1.3); R(C("#5b3a45", "#c07a48"), X, wb - 7.4, 40, 1.1); R(c, X - 1, wb - 4.7, 42, 1.3); for (const n of [2, 19, 36]) R(dk, X + n, wb - 9.5, 1.3, 9.5); }
    }
  };

  const world = (g, k, s, lit) => {
    const { w, h, hor, wb, q } = s, r = k.rng(12), C = (a, b) => lit ? b : a, cx = w / 2, W2 = make(w, wb, q, (o) => wall(o, k, s, lit));
    let e = g.createLinearGradient(0, wb, 0, h); [[0, C("#6b4244", "#eda450")], [.28, C("#5e3840", "#dc8b40")], [.62, C("#43283a", "#b56238")], [1, C("#1c1126", "#5f2d34")]].forEach((v) => e.addColorStop(v[0], v[1])); g.fillStyle = e; g.fillRect(0, wb, w, h - wb);
    // boards, running towards us
    const d0 = wb - hor, d1 = h - hor, bw = .17, n = Math.ceil(cx / d0 / bw) + 1;
    for (let i = -n; i < n; i++) { const X = i * bw; for (let a = d0; a < d1;) { const Z = F / a, b = Math.min(d1, F / Math.max(1, Z - 1.4 - r() * 3.2)); g.fillStyle = r() < .5 ? C("#8c5a4c", "#ffcb70") : C("#1f1228", "#7c3a30"); g.globalAlpha = .03 + r() * .17; g.beginPath(); g.moveTo(cx + X * a, hor + a); g.lineTo(cx + (X + bw) * a, hor + a); g.lineTo(cx + (X + bw) * b, hor + b); g.lineTo(cx + X * b, hor + b); g.fill(); g.globalAlpha = .28; g.fillStyle = C("#180d20", "#5a2628"); g.fillRect(cx + X * b, hor + b, bw * b, .35); a = b; }
      g.globalAlpha = C(.4, .34); g.strokeStyle = C("#1a0f22", "#6a2e2c"); g.lineWidth = .45; g.beginPath(); g.moveTo(cx + X * d0, wb); g.lineTo(cx + X * d1, h); g.stroke(); }
    g.globalAlpha = 1;
    // painted island and lines in the middle of the oval
    g.save(); oval(g, s, .85); g.fillStyle = C("#2a6468", "#2c8480"); g.globalAlpha = C(.32, .5); g.fill(); g.globalAlpha = C(.6, .85); g.strokeStyle = C("#a87a5c", "#ffe2a0"); g.lineWidth = 1; g.stroke(); oval(g, s, .62); g.globalAlpha *= .5; g.lineWidth = .6; g.stroke(); oval(g, s, 3.25); g.globalAlpha = C(.4, .6); g.strokeStyle = C("#4d8f8c", "#37938c"); g.lineWidth = 1.3; g.stroke(); g.restore();
    // the wall mirrored in the varnish, broken up by the boards
    const M = make(w, h - wb, q, (o) => { o.translate(0, wb * 1.15); o.scale(1, -1.15); o.drawImage(W2, 0, 0, w, wb); o.setTransform(q, 0, 0, q, 0, 0); o.globalCompositeOperation = "destination-in"; const f = o.createLinearGradient(0, 0, 0, h - wb); [[0, .62], [.3, .42], [.75, .16], [1, 0]].forEach((v) => f.addColorStop(v[0], "rgba(0,0,0," + v[1] + ")")); o.fillStyle = f; o.fillRect(0, 0, w, h - wb); });
    g.save(); for (const o of [-1.2, 0, 1.2]) { g.globalAlpha = C(.3, .24); g.drawImage(M, o, wb, w, h - wb); }
    // long lamp streaks
    g.globalCompositeOperation = "lighter"; for (let i = -1; bayX(s, i) < w + 90; i++) { const x = bayX(s, i); for (const v of [[3, .34], [7, .2], [15, .14]]) { g.save(); g.globalAlpha = 1; g.translate(x, wb + 30); g.scale(v[0] / 40, 1); k.glow(g, 0, 0, 40, "#ffb35a", v[1] * C(.75, 1)); g.restore(); } } { const x = s.bx + 39; g.save(); g.globalAlpha = 1; g.translate(x, wb + 12); g.scale(1, .5); k.glow(g, 0, 0, 52, "#ffa04a", C(.34, .4)); g.restore(); }
    g.restore();
    for (let i = 0; i < w * .7; i++) { const v = r(), y = wb + 3 + v * (h - wb); g.globalAlpha = .05 + r() * .13; g.fillStyle = C("#d09a78", "#fff0bc"); g.fillRect(r() * w, y, 2 + v * 9 * r(), .4); } g.globalAlpha = 1;
    // pool of light under the ball
    g.save(); g.translate(s.mx, s.hor + 44); g.scale(1, .24); k.glow(g, 0, 0, C(90, 165), C("#ff9c4c", "#ffd37c"), C(.3, .5)); g.restore();
    g.drawImage(W2, 0, 0, w, wb); e = g.createLinearGradient(0, wb, 0, wb + 5); e.addColorStop(0, "rgba(20,8,24,.55)"); e.addColorStop(1, "rgba(20,8,24,0)"); g.fillStyle = e; g.fillRect(0, wb, w, 5);
  };
  // low rail along the back of the rink, over the people who watch
  const backRail = (g, s, lit) => { const y = s.wb + 2.5, w = s.w, c = lit ? ["#ffd48a", "#c4773f", "#5a2a38"] : ["#a57560", "#64404a", "#1d1228"]; g.fillStyle = c[2]; g.globalAlpha = .4; g.fillRect(0, y, w, 1.6); g.globalAlpha = 1; for (let x = 6; x < w; x += 13) { g.fillStyle = c[2]; g.fillRect(x, y - 8, 1.7, 8.6); g.fillStyle = c[1]; g.fillRect(x, y - 8, .7, 8); } g.fillStyle = c[1]; g.fillRect(0, y - 4.6, w, 1); g.fillStyle = c[2]; g.fillRect(0, y - 8, w, 1.6); g.fillStyle = c[0]; g.fillRect(0, y - 8.8, w, 1.1); };
  // near rail: dark frame, bends back at both ends, with a pair of skates hung on it
  const nearY = (s, x) => { const e = Math.max(0, 1 - Math.min(x, s.w - x) / 110); return s.h - 17 - 17 * e * e; };
  const nearRail = (g, k, s, lit) => { const { w, h } = s, dk = lit ? "#2c1228" : "#0f0818", hi = lit ? "#f0a050" : "#805650", line = (o, lw, c) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); for (let x = -4; x <= w + 4; x += 4) g.lineTo(x, nearY(s, k.cl(x, 0, w)) + o); g.stroke(); };
    const n = Math.round(w / 66); for (let i = 0; i <= n; i++) { const x = 14 + i * (w - 28) / n, y = nearY(s, x); g.fillStyle = dk; g.fillRect(x - 2, y, 4, h - y + 2); g.fillStyle = hi; g.globalAlpha = .5; g.fillRect(x < s.mx ? x + 1.2 : x - 2, y + 2, .8, h - y); g.globalAlpha = 1; }
    line(9, 1.8, dk); line(0, 4, dk); line(-1.7, .8, hi);
    const x = w - 43, y = nearY(s, x); g.lineWidth = .7; g.strokeStyle = "#f2dcb0"; g.beginPath(); g.moveTo(x - 5, y + 6); g.quadraticCurveTo(x - 2, y - 5, x, y - 2.4); g.quadraticCurveTo(x + 2, y - 4, x + 5, y + 9); g.stroke();
    [[-9, 4], [2, 7]].forEach((c, i) => { g.save(); g.translate(x + c[0], y + c[1]); g.rotate(i ? .12 : -.08); g.fillStyle = lit ? "#2f8784" : "#1f5560"; g.beginPath(); g.moveTo(0, 0); g.lineTo(5, 0); g.lineTo(5.4, 5); g.quadraticCurveTo(10, 5.4, 10.4, 9); g.lineTo(0, 9); g.fill(); g.fillStyle = "#f2dcb0"; g.fillRect(0, 0, 5, 1); g.fillRect(0, 8.6, 10.4, 1); g.fillStyle = lit ? "#e87a42" : "#93503e"; for (const a of [2, 8]) { g.beginPath(); g.arc(a, 11, 1.7, 0, 7); g.fill(); } g.restore(); }); };

  // one skater, feet at 0,0, one unit tall. hx = heading sideways, wd = how much we see them from front or back, P = stride -1..1, up = arms up 0..1
  // cols = [body, far arm, legs, far leg, boots]
  const skater = (g, c, hx, wd, P, up, cols) => {
    const E = [Math.pow(Math.max(0, -P), 1.5), Math.pow(Math.max(0, P), 1.5)], low = c.st === 1 ? .035 : 0, hy = -.488 + low + .02 * Math.abs(P), px = -hx * (.03 + low), sx = px + hx * (.13 + low), sy = hy - .285, tw = .062 + .035 * wd;
    g.lineCap = g.lineJoin = "round";
    const leg = (i) => { const v = i ? 1 : -1, e = E[i], ax = hx * (.05 + v * .045 - (.37 + v * .045) * e) + v * wd * (.055 + .17 * e), ay = -.1 - .075 * e, ox = px + v * wd * .035, dx = ax - ox, dy = ay - hy, D = Math.hypot(dx, dy), m = Math.sqrt(Math.max(0, .053 - D * D / 4)) / D, kx = ox + dx / 2 + (dy * hx + v * wd * .05) * m, ky = hy + dy / 2 - dx * hx * m;
      g.strokeStyle = g.fillStyle = cols[i ? 2 : 3]; g.lineWidth = .098; g.beginPath(); g.moveTo(ox, hy); g.lineTo(kx, ky); g.stroke(); g.lineWidth = .07; g.beginPath(); g.moveTo(kx, ky); g.lineTo(ax, ay); g.stroke();
      if (c.flare) { const l = Math.hypot(ax - kx, ay - ky) || 1, nx = -(ay - ky) / l, ny = (ax - kx) / l; g.beginPath(); g.moveTo(kx + nx * .035, ky + ny * .035); g.lineTo(ax + nx * .072, ay + ny * .072); g.lineTo(ax - nx * .072, ay - ny * .072); g.lineTo(kx - nx * .035, ky - ny * .035); g.fill(); }
      // boot: ankle, toe pointing the way they go, two wheels
      const T = .035 + .07 * Math.abs(hx), dir = hx < 0 ? -1 : 1; g.save(); g.translate(ax, ay); g.rotate(hx * e * .75 - v * wd * e * .35); g.scale(dir, 1); g.fillStyle = cols[4]; g.beginPath(); g.moveTo(-.036, -.01); g.lineTo(.036, -.01); g.lineTo(.04, .025); g.lineTo(T, .035); g.lineTo(T, .062); g.lineTo(-.042, .062); g.fill(); g.beginPath(); g.arc(-.024, .08, .02, 0, 7); g.arc(T - .02, .08, .02, 0, 7); g.fill(); g.restore(); };
    // arm: swings against the leg of its side, spreads for balance, or goes up
    const arm = (i) => { const v = i ? 1 : -1, sw = P * v, u2 = i === c.arm || c.both ? up : 0, o = c.st === 1 ? .55 : 0, A = (sw * .85 + v * o) * (1 - u2) + (2.75 + v * .3) * u2, B = A + (.75 - o * .8) * (1 - u2) + .22 * u2, q = Math.sin(u2 * 2.7), S1 = v * wd * (.45 + o * .5 + .4 * q), S2 = v * wd * (.25 + o * .7 + .5 * q), x = sx + v * wd * .085, y = sy + .035, ex = x + .145 * (hx * Math.sin(A) + S1), ey = y + .145 * Math.cos(A) * (1 - .25 * Math.abs(S1)), X = ex + .14 * (hx * Math.sin(B) + S2), Y = ey + .14 * Math.cos(B) * (1 - .25 * Math.abs(S2));
      g.strokeStyle = cols[i ? 0 : 1]; g.lineWidth = .058; g.beginPath(); g.moveTo(x, y); g.lineTo(ex, ey); g.lineTo(X, Y); g.stroke(); g.fillStyle = cols[3]; g.beginPath(); g.arc(X, Y, .031, 0, 7); g.fill(); };
    arm(0); leg(0); leg(1);
    g.fillStyle = cols[0]; g.beginPath(); g.moveTo(px - tw * .85, hy + .045); g.lineTo(sx - tw, sy + .035); g.quadraticCurveTo(sx, sy - .045, sx + tw, sy + .035); g.lineTo(px + tw * .85, hy + .045); g.quadraticCurveTo(px, hy + .07, px - tw * .85, hy + .045); g.fill();
    if (c.skirt) { g.beginPath(); g.moveTo(px - .055, hy - .05); g.lineTo(px + .058, hy - .05); g.lineTo(px + .125 - hx * .05, hy + .14); g.quadraticCurveTo(px - hx * .06, hy + .17, px - .125 - hx * .07, hy + .13); g.fill(); }
    const X = sx + hx * .045, Y = sy - .115; g.strokeStyle = g.fillStyle = cols[2]; g.lineWidth = .05; g.beginPath(); g.moveTo(sx, sy + .01); g.lineTo(X, Y); g.stroke(); g.beginPath(); g.ellipse(X, Y, .056, .07, hx * .12, 0, 7); g.fill();
    if (c.hair) { g.beginPath(); if (c.hair === 1) g.arc(X - hx * .018, Y - .02, .095, 0, 7); else if (c.hair === 2) { g.arc(X - hx * .02, Y - .015, .07, 0, 7); g.moveTo(X - hx * .05, Y - .04); g.quadraticCurveTo(X - hx * .16, Y - .03, X - hx * .2 + P * .02, Y + .1); g.lineTo(X - hx * .1, Y + .04); } else { g.arc(X - hx * .02, Y - .01, .073, 0, 7); g.rect(X - hx * .03 - .055, Y, .09, .08); } g.fill(); }
    arm(1); };

  const build = (W, H, u, k, z) => {
    const w = W / u, h = H / u, s = S = { key: W + "/" + H + "/" + u, w, h, hor: h - 98, q: u * z }, q = s.q, r = k.rng(41);
    s.wb = s.hor + F / ZW; s.mx = w * .33; s.my = h - 94; s.nb = Math.floor(w * .67 / 78); s.bx = w * .67; s.L = Math.max(.35, (w / 2 - 34) / (F / ZC) - R0);
    s.dark = make(w, h, q, (g) => { world(g, k, s, 0); }); s.gold = make(w, h, q, (g) => { world(g, k, s, 1); });
    s.br = [0, 1].map((l) => make(w, 14, q, (g) => { g.translate(0, -(s.wb - 8)); backRail(g, s, l); })); s.nr = [0, 1].map((l) => make(w, 40, q, (g) => { g.translate(0, 40 - h); nearRail(g, k, s, l); }));
    s.dot = ["#ffd583", "#ffb052", "#7fd8cc"].map((c) => make(32, 32, 1, (g) => { const e = g.createRadialGradient(16, 16, 0, 16, 16, 16); e.addColorStop(0, k.col(c, 1)); e.addColorStop(.5, k.col(c, .72)); e.addColorStop(.75, k.col(c, .2)); e.addColorStop(1, k.col(c, 0)); g.fillStyle = e; g.fillRect(0, 0, 32, 32); }));
    s.soft = ["#ffbf62", "#58c4b8"].map((c) => make(64, 64, 1, (g) => k.glow(g, 32, 32, 32, c, 1, false)));
    s.ray = make(120, 24, 1, (g) => { const e = g.createLinearGradient(0, 0, 120, 0); e.addColorStop(0, "rgba(255,214,140,.55)"); e.addColorStop(1, "rgba(255,190,110,0)"); g.fillStyle = e; for (let i = 1; i < 5; i++) { g.globalAlpha = .3; g.beginPath(); g.moveTo(0, 12 - i * .3); g.lineTo(120, 12 - i * 2.8); g.lineTo(120, 12 + i * 2.8); g.lineTo(0, 12 + i * .3); g.fill(); } });
    s.rays = []; for (let j = 0; j < 7; j++) { const n = 9 + j * 2, el = .95 - j * .15; for (let i = 0; i < n; i++) s.rays.push([(i + (j % 2) * .5 + r() * .25) / n * 6.283, Math.tan(el + r() * .05), r(), (i * 3 + j) % 7 === 0 ? 2 : i % 2]); }
    // the crowd: every skater keeps a slot of their own on the loop, two lanes in turn, so nobody runs into anybody
    s.crowd = []; const N = w > 560 ? 17 : 6, TN = ["#4a1f3c", "#8a3a3c", "#1f5a64", "#6a2f62", "#9a5236", "#3d2d66"]; for (let i = 0; i < N; i++) s.crowd.push({ r: i % 2 ? 2.02 : 2.45, f: (i + 1) / (N + 1), j: .1 / N, ph: i * 2.4, hair: 1 + (i * 2 + (i >> 2)) % 3, skirt: i % 3 === 1, flare: i % 3 !== 1, st: i % 4 === 2 ? 1 : 0, arm: i % 2, both: i % 5 < 2, c: TN[(i * 5 + (i >> 2)) % 6], z: .94 + r() * .12, o: .1 + (i * .618 + .3) % 1 * .6 });
    s.watch = []; for (let x = 14; x < w - 8; x += 13 + r() * 22) if (Math.abs(x - s.mx) > 12) s.watch.push([x, r() * .5 + .28, r() < .5, TN[Math.floor(r() * 6)], .9 + r() * .2]);
    // strings of bulbs from above the ball to both sides
    s.bulbs = []; const span = (x0, x1) => { const n = Math.round(Math.abs(x1 - x0) / 10); for (let i = 1; i < n; i++) { const f = i / n; s.bulbs.push([x0 + (x1 - x0) * f, h - 128 + 4 * 17 * f * (1 - f)]); } }; s.spans = []; for (const v of [-1, 1]) for (let x = s.mx; v < 0 ? x > 0 : x < w; x += v * 124) { span(x, x + v * 124); s.spans.push([x, x + v * 124]); }
    return s; };

  SC["lose-yourself"] = { cd: "daft-punk-random-access-memories", song: /^lose yourself/i,
    back(g, W, H, u, k) { const s = build(W, H, u, k, g.getTransform().a || 1); g.drawImage(s.dark, 0, 0, W, H); },
    move(g, W, H, u, k, t, p) {
      const s = S && S.key === W + "/" + H + "/" + u ? S : build(W, H, u, k, 2), { w, h, hor, wb, mx, my } = s, a = k.ease((p - .06) / .8), bt = t * 100 / 60, hit = .5 + .5 * Math.cos(bt * 6.283), cx = w / 2;
      const z = g.getTransform().a, fit = Math.abs(z * u - s.q) < .01, M0 = g.getTransform(), blit = (c, y, al, ww, hh) => { if (al <= 0) return; g.globalAlpha = al; if (fit) { g.save(); g.setTransform(1, 0, 0, 1, M0.e, M0.f); g.drawImage(c, 0, Math.round(y * s.q)); g.restore(); } else g.drawImage(c, 0, y, ww, hh); g.globalAlpha = 1; };
      g.scale(u, u); blit(s.gold, 0, a, w, h);
      // people at the rail
      s.watch.forEach((c, i) => { const v = k.ease((p - c[1]) / .05); if (v <= 0) return; const b = Math.abs(Math.sin(bt * Math.PI + i * .3)), x = c[0] + Math.sin(bt * Math.PI + i) * .5, y = wb - 5, e = 9 * c[4] - b * .7; g.globalAlpha = v; g.fillStyle = k.mix("#140b1e", c[3], .25 + a * .5); g.beginPath(); g.moveTo(x - 2.1, y); g.lineTo(x - 2, y - e + 4.2); g.quadraticCurveTo(x, y - e + 2.2, x + 2, y - e + 4.2); g.lineTo(x + 2.1, y); g.fill(); g.fillStyle = "#2b1230"; g.beginPath(); g.arc(x, y - e + 1.2, c[2] ? 1.9 : 1.5, 0, 7); g.fill(); g.strokeStyle = k.mix("#a57560", "#ffce84", a); g.lineWidth = .45; g.beginPath(); g.arc(x, y - e + 1.2, c[2] ? 1.9 : 1.5, x < mx ? -1.3 : 3.2, x < mx ? .2 : 4.6); g.stroke(); }); g.globalAlpha = 1;
      const ry = Math.round((wb - 8) * s.q) / s.q; blit(s.br[0], ry, 1, w, 14); blit(s.br[1], ry, a, w, 14);
      // two wide pools of light wander over the floor
      g.save(); g.globalCompositeOperation = "lighter"; const n = w > 560 ? 4 : 2; for (let i = 0; i < n; i++) { const X = w * (i + .5) / n + Math.sin(t * .31 + i * 2.2) * w * .3 / n * 1.4, d = 46 + Math.sin(t * .23 + i * 1.7) * 14, R = d * 1.5; g.globalAlpha = (.16 + .3 * a) * (.85 + .15 * hit); g.drawImage(s.soft[i % 2], X - R, hor + d - R * .22, R * 2, R * .44); }
      // spots thrown by the ball: every ray lands on the floor, or on the wall if it gets there first
      const ZB = ZC, D = F / ZB, XB = (mx - cx) / D, YB = 1 - (my - hor) / D, on = .34 + .5 * a; s.rays.forEach((c) => { const f = c[0] + t * .13, co = Math.cos(f), si = Math.sin(f), L = YB / c[1]; let X, Y, rx, r2, al = on * (.55 + .45 * c[2]) * (.88 + .12 * hit); const Z = ZB + L * si;
        if (Z < ZW) { if (Z < 3.4) return; const d = F / Z; X = cx + (XB + L * co) * d; Y = hor + d; rx = d * (.07 + L * .008); r2 = rx * (d / F * 1.6 + .08); al *= k.cl((Z - 3.4) * 2, 0, 1); } else { const m = (ZW - ZB) / si, d = F / ZW; X = cx + (XB + m * co) * d; Y = hor + d * (1 - YB + m * c[1]); rx = 2.5 + m * .06; r2 = 2.1; al *= .8; }
        if (X < -12 || X > w + 12) return; g.globalAlpha = al; g.drawImage(s.dot[c[3]], X - rx, Y - r2, rx * 2, r2 * 2); });
      g.restore();
      // skaters, far ones first
      const T0 = 4 * s.L + 6.283 * R0, q1 = t * .98 / T0 % 1 + .02, meet = k.ease((p - .08) / .62), list = [], gap = .56 + (.8 / T0 - .56) * meet, add = (c, q, r, al) => { const v = track(s, q, r), d = F / v[1]; list.push([d, cx + v[0] * d, v[2], v[3], c, al, v[0]]); };
      add({ hair: 3, skirt: true, flare: false, arm: 0, both: false, c: "#e89a3c", z: 1, ph: 0, hero: 1 }, q1, R0, 1); add({ hair: 1, flare: true, arm: 1, both: false, c: "#2f8f8c", z: 1.07, ph: 0, hero: 2 }, q1 + gap, R0 - .5 * meet, 1);
      s.crowd.forEach((c) => { const v = k.ease((p - c.o) / .014); if (v > 0) add(c, q1 + gap + (1 - gap) * c.f + c.j * Math.sin(t * .37 + c.ph), c.r + .07 * Math.sin(t * .29 + c.ph * 2), v); }); list.sort((x, y) => x[0] - y[0]);
      const sil = k.mix("#150b1f", "#2a1029", a), rim = k.mix("#c98a5c", "#ffdc94", a), late = k.ease((p - .6) / .25);
      list.forEach((o) => { const d = o[0], x = o[1], c = o[4], y = hor + d, e = d * .5 * c.z, hx = o[2], wd = Math.abs(o[3]), P = Math.sin(bt * Math.PI + c.ph), sw = -Math.sin(bt * Math.PI + c.ph) * .06 + hx * .05 - (o[6] > s.L ? 1 : o[6] < -s.L ? -1 : 0) * Math.abs(o[3]) * .09, to = k.cl((mx - x) / 40, -1, 1), up = c.hero ? 0 : late * (.88 + .12 * Math.sin(bt * Math.PI + c.ph)), body = k.mix(c.c, "#1a0d24", c.hero ? .32 - a * .3 : .5 - a * .32), far = k.mix(c.c, "#1a0d24", c.hero ? .55 - a * .2 : .68 - a * .25), leg2 = k.mix("#24142f", "#44203a", a), cs = [body, far, leg2, sil, k.mix("#8c6a58", "#fbe4b0", a)], rs = [rim, rim, rim, rim, rim];
        g.fillStyle = "#1c0a1e"; g.globalAlpha = o[5] * .34; g.beginPath(); g.ellipse(x - to * e * .16, y, e * .3, e * .035, 0, 0, 7); g.fill(); g.globalAlpha = o[5] * .3; g.beginPath(); g.ellipse(x, y, e * .17, e * .028, 0, 0, 7); g.fill();
        g.save(); g.translate(x, y); g.save(); g.globalAlpha = o[5] * .26; g.scale(e, -e * .85); g.rotate(-sw); skater(g, c, hx, wd, P, up, [body, far, sil, sil, sil]); g.restore();
        g.globalAlpha = o[5]; g.scale(e, e); g.rotate(sw); g.save(); g.translate(to * .028, -.012); skater(g, c, hx, wd, P, up, rs); g.restore(); skater(g, c, hx, wd, P, up, cs); g.restore(); });
      g.globalAlpha = 1;
      // bulbs come on one by one, outwards from the ball
      g.strokeStyle = k.mix("#1a0f22", "#4a2036", a); g.lineWidth = .6; g.beginPath(); s.spans.forEach((v) => { g.moveTo(v[0], h - 128); g.quadraticCurveTo((v[0] + v[1]) / 2, h - 94, v[1], h - 128); }); g.stroke();
      s.bulbs.forEach((v, i) => { const on2 = k.ease((p * 1.5 - .12 - Math.abs(v[0] - mx) / w) / .06), b = .75 + .25 * Math.cos(bt * Math.PI + (i % 2) * Math.PI); g.fillStyle = k.mix("#5d3b48", "#ffe6a6", on2 * b); g.beginPath(); g.arc(v[0], v[1] + 1.6, 1.25, 0, 7); g.fill(); if (on2 > 0) { g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = .42 * on2 * b; g.drawImage(s.soft[0], v[0] - 8, v[1] - 6.4, 16, 16); g.restore(); } });
      // the ball: haze, rays, then little mirrors on a turning sphere
      const R = 12.5; g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = .4 + .28 * a + .06 * hit; g.drawImage(s.soft[0], mx - 48, my - 48, 96, 96); for (let i = 0; i < 9; i++) { const f = i * .698 + t * .07 + Math.sin(i * 5) * .2, l = 80 + 45 * a + 14 * Math.sin(i * 3 + t * .4); g.save(); g.translate(mx, my); g.rotate(f); g.globalAlpha = (.2 + .22 * a) * (.7 + .3 * Math.sin(t * .6 + i * 2)); g.drawImage(s.ray, R * .7, -12, l, 24); g.restore(); } g.restore();
      g.fillStyle = "#1a0e22"; g.fillRect(mx - .5, 0, 1, my - R); g.fillStyle = "#c58a4e"; g.fillRect(mx - 2.4, my - R - 2, 4.8, 2.6); g.fillStyle = k.mix("#2a1836", "#6a3440", a); g.beginPath(); g.arc(mx, my, R, 0, 7); g.fill();
      const pal = s.pal && s.pa === a ? s.pal : (s.pa = a, s.pal = [0, .14, .28, .42, .56, .7, .85, 1].map((v) => { const n = (x, y, z) => x + (y - x) * a + (z - x - (y - x) * a) * Math.abs(v * 2 - 1), e = v < .5 ? [56, 34, 74] : [255, 243, 204]; return "rgb(" + [n(168, 217, e[0]), n(104, 138, e[1]), n(76, 72, e[2])].map(Math.round) + ")"; }));
      for (let j = 0; j < 9; j++) { const la = (j - 4) * .335, cl = Math.cos(la), N = Math.max(6, Math.round(20 * cl)), y = my + Math.sin(la) * R, th = 3.5 * Math.max(.35, cl); for (let i = 0; i < N; i++) { const f = ((i + t * .42 * N / 6.283) % N) / N * 6.283 - Math.PI; if (Math.cos(f) < .12) continue; const X = Math.sin(f), id = (i * 7 + j * 13) % 11, L = .56 + .12 * a - .26 * X * cl * .6 - Math.sin(la) * .42 + (id / 11 - .5) * .5 + .4 * Math.pow(Math.max(0, Math.sin(f * 3 + id + j)), 6), ww = 6.283 / N * Math.cos(f) * cl * R * .84; g.fillStyle = pal[Math.round(k.cl(L, 0, 1) * 7)]; g.fillRect(mx + X * cl * R - ww / 2, y - th / 2, ww, th * .84); } }
      const gl = .5 + .5 * Math.sin(t * 1.3), gx = mx - 4.5, gy = my - 5; g.fillStyle = "#fffbe8"; g.globalAlpha = .5 + .4 * gl; const q = 5 + 3 * gl; g.beginPath(); g.moveTo(gx - q, gy); g.lineTo(gx, gy - .6); g.lineTo(gx + q, gy); g.lineTo(gx, gy + .6); g.moveTo(gx, gy - q); g.lineTo(gx + .6, gy); g.lineTo(gx, gy + q); g.lineTo(gx - .6, gy); g.fill(); g.globalAlpha = 1;
      const ny = Math.round((h - 40) * s.q) / s.q; blit(s.nr[0], ny, 1, w, 40); blit(s.nr[1], ny, a, w, 40);
    } };
}
