// Original drawing; no cover art, logos, characters or lyrics.
{
  // a sweet shop at street level with a secret dance cellar below, cut open. All lengths are in units of u; x 0 is the left edge of the phone picture
  let S = null;
  const BPM = 123, GY = 87, CT = 95, CF = 147, CB = 160, TAU = Math.PI * 2;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.ceil(w * q); c.height = Math.ceil(h * q); const g = c.getContext("2d"); g.scale(q, q); f(g); return { c, w, h }; };
  const put = (g, s, x, y, a, w, h) => { if (a <= .004) return; g.globalAlpha = Math.min(1, a); g.drawImage(s.c, x, y, w || s.w, h || w || s.h); g.globalAlpha = 1; };
  const R = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const RR = (g, c, x, y, w, h, r) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  const EL = (g, c, x, y, a, b) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); };
  const PG = (g, c, P) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < P.length; i += 2) g.lineTo(P[i], P[i + 1]); g.closePath(); g.fill(); };
  const LG = (g, x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach((s) => q.addColorStop(s[0], s[1])); return q; };
  const LN = (g, c, w, P) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); for (let i = 0; i < P.length; i += 2) g.lineTo(P[i], P[i + 1]); g.stroke(); };
  const SW = ["#ef5b98", "#7fdcc0", "#ffc85e", "#f58a5a", "#b48be8", "#fff0d8", "#d8385f"];
  const offset = (w) => w < 390 ? (w - 390) * .5 : (w - 390) * .36;

  // ---------- small things ----------
  const jar = (g, x, y, w, h, c, r) => {   // glass jar full of sweets, foot at x (centre), y
    RR(g, "rgba(255,246,220,.28)", x - w / 2, y - h, w, h, 1.3); g.save(); g.beginPath(); g.roundRect(x - w / 2 + .4, y - h * .8, w - .8, h * .8 - .4, 1); g.clip(); R(g, c, x - w / 2, y - h, w, h);
    for (let i = 0; i < 9; i++) EL(g, i % 3 ? "rgba(255,255,255,.3)" : "rgba(70,10,50,.28)", x - w / 2 + r() * w, y - r() * h * .8, .75, .75); g.restore();
    R(g, "rgba(255,255,255,.6)", x - w / 2 + .9, y - h * .82, .6, h * .6); RR(g, "#8d4a3c", x - w / 2 + .5, y - h - 1.2, w - 1, 1.8, .6); R(g, "rgba(255,220,150,.7)", x - w / 2 + 1, y - h - 1.2, w - 2, .5); };
  const bricks = (g, k, x0, y0, x1, y1, a, b, seed, bh) => { const r = k.rng(seed); bh = bh || 4; for (let y = y0, j = 0; y < y1; y += bh, j++) for (let x = x0 - (j % 2) * 4.5; x < x1; x += 9) { const q = r(), xa = Math.max(x, x0), xb = Math.min(x + 8.3, x1); if (xb > xa) R(g, k.mix(a, b, q * q), xa, y, xb - xa, Math.min(bh - .7, y1 - y)); } };
  const lamp = (g, k, x) => { R(g, "#15122c", x - .7, 46, 1.4, 41); R(g, "#15122c", x - 2, 84, 4, 3); PG(g, "#15122c", [x - 3.4, 40, x + 3.4, 40, x + 2, 38, x - 2, 38]); PG(g, "#ffdf9a", [x - 2.8, 40.4, x + 2.8, 40.4, x + 1.7, 46, x - 1.7, 46]); };
  const tree = (g, k, x, s, seed) => { const r = k.rng(seed); g.lineCap = "round"; LN(g, "#1a1533", 2.2 * s, [x, 87, x + .5, 70, x - 1, 58]); LN(g, "#1a1533", 1.1 * s, [x, 70, x + 6 * s, 60]); LN(g, "#1a1533", 1.1 * s, [x, 68, x - 6 * s, 59]);
    for (let i = 0; i < 90; i++) { const an = r() * TAU, d = Math.sqrt(r()), px = x + Math.cos(an) * d * 14 * s, py = 54 + Math.sin(an) * d * 11 * s; EL(g, k.mix("#1c2147", "#33507a", Math.max(0, (54 - py) / 14 + .35) * r()), px, py, 1.6 + r() * 1.7, 1.3 + r()); } };
  // closed neighbours on the street
  const house = (g, k, x, w, top, c, seed) => { const r = k.rng(seed), rf = "#17132d", lit = "#ffc873";
    if (seed % 2) { PG(g, rf, [x - 2, top, x + w / 2, top - 15, x + w + 2, top]); R(g, rf, x + w * .72, top - 15, 4, 12); } else { PG(g, rf, [x - 1, top, x + 4, top - 9, x + w - 4, top - 9, x + w + 1, top]); R(g, rf, x + 8, top - 15, 4, 8); }
    g.fillStyle = LG(g, 0, top, 0, 87, [[0, k.mix(c, "#4a4480", .25)], [1, k.mix(c, "#0f0c22", .35)]]); g.fillRect(x, top, w, 87 - top); R(g, "rgba(170,160,230,.22)", x, top, w, .7); R(g, "rgba(12,8,30,.35)", x + w - 3, top, 3, 87 - top);
    const n = Math.max(2, Math.floor(w / 15)), st = w / n; for (let i = 0; i < n; i++) { const wx = x + st * (i + .5) - 3.2, on = r() < .3; R(g, "rgba(10,8,28,.6)", wx - .8, top + 5.2, 8, 12.4); R(g, on ? lit : "#2b3263", wx, top + 6, 6.4, 10.4); if (on) R(g, "rgba(255,245,210,.5)", wx, top + 6, 6.4, 4); R(g, k.mix(c, "#0f0c22", .3), wx + 2.9, top + 6, .6, 10.4); R(g, k.mix(c, "#0f0c22", .3), wx, top + 10, 6.4, .6); R(g, "rgba(170,160,230,.35)", wx - 1.2, top + 17, 8.8, .8); }
    // closed front: shutter, door, awning
    const sh = 87 - 21; R(g, "rgba(10,8,28,.5)", x + 3, sh, w - 6, 21); for (let y = sh + 1; y < 85; y += 1.8) R(g, k.mix(c, "#6a62a0", .22), x + 4, y, w - 21, 1); R(g, "#241c40", x + w - 14, sh + 2, 8.6, 19); R(g, on2(seed) ? "#e8a860" : "#2d3568", x + w - 12.6, sh + 4, 5.8, 6); EL(g, "#c9a15e", x + w - 7, sh + 12, .6, .6);
    for (let i = 0; i < (w - 4) / 5; i++) PG(g, i % 2 ? k.mix(c, "#8a80b8", .35) : k.mix(c, "#0f0c22", .2), [x + 2 + i * 5, sh - 3, Math.min(x + w - 2, x + 7 + i * 5), sh - 3, Math.min(x + w - 1, x + 7.4 + i * 5), sh + 1.5, x + 1.6 + i * 5, sh + 1.5]); };
  const on2 = (s) => s % 3 === 0;
  const awning = (g) => { for (let i = 0; i < 5; i++) PG(g, i % 2 ? "#ffe9d0" : "#e0447f", [42, 44 + i * 1.4, 42, 45.4 + i * 1.4, 22 + i * .2, 54.2 + i * 1.1, 22, 53.1 + i * 1.1]); for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? "#ffe9d0" : "#e0447f"; g.beginPath(); g.moveTo(22 + i * 4, 58.4 - i * 1.5); g.arc(24 + i * 4, 58.2 - i * 1.5, 2, 0, Math.PI); g.fill(); } LN(g, "#241735", .8, [42, 61, 24, 57]); };
  // everything that stands against the sky (also used as the mask for the dawn)
  const street = (g, k, x0, x1) => { const r = k.rng(5);
    for (let x = x0 - 10; x < x1 + 10;) { const w = 9 + r() * 15, y = 60 + r() * 12, c = "#2c2a5e"; R(g, c, x, y, w + .5, 30); if (r() < .45) PG(g, c, [x, y, x + w / 2, y - 7, x + w, y]); else if (r() < .3) PG(g, c, [x + 3, y, x + 5, y - 13, x + 7, y]); for (let i = 0; i < 4; i++) if (r() < .5) R(g, "rgba(255,200,125,.5)", x + 2 + r() * (w - 4), y + 3 + r() * 14, 1, 1.5); x += w; }
    [[-82, 56, 45, "#3a2f60", 3], [-146, 60, 41, "#2f3563", 4], [-222, 72, 47, "#3e2c58", 7], [-300, 66, 42, "#2f3563", 6], [420, 58, 45, "#3a2f60", 6], [478, 50, 40, "#4a2d58", 9], [576, 64, 46, "#2f3563", 11], [640, 58, 41, "#3a2f60", 8], [760, 70, 44, "#4a2d58", 3], [830, 60, 47, "#2f3563", 12]].forEach((h) => { if (h[0] < x1 && h[0] + h[1] > x0) house(g, k, ...h); });
    [[-178 + 24, 1, 2], [393, 1, 4], [548, 1.05, 9], [722, 1, 6]].forEach((v) => { if (v[0] > x0 - 20 && v[0] < x1 + 20) tree(g, k, ...v); });
    [16, -94, -230, 372, 528, 702].forEach((x) => lamp(g, k, x)); R(g, "#2a1c3c", 42, 0, 314, 87); R(g, "#5e4470", 39, 33, 320, 2.2); awning(g); };

  // ---------- people ----------
  const limb = (g, x1, y1, x2, y2, l, b) => { const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy) || .01, m = Math.min(1, 1.98 * l / d), ex = x1 + dx * m, ey = y1 + dy * m, dd = Math.min(d, 1.98 * l), q = Math.sqrt(Math.max(0, l * l - dd * dd / 4)) * b; g.moveTo(x1, y1); g.lineTo((x1 + ex) / 2 - dy / d * q, (y1 + ey) / 2 + dx / d * q); g.lineTo(ex, ey); return [ex, ey]; };
  // hand targets from the shoulder: left x, y, right x, y
  const POSE = [[-4, -8, 4, -8], [-5, 5, 4.5, -8.4], [-3.4, 1.4, 3.4, 1.4], [-8.4, -1, 8.4, -1], [-5.4, -7, 2.6, 5], [-4.4, 6, 4.4, 6], [-6.5, -5, 6.5, -5]];
  const SK = ["#8a4a48", "#c07c62", "#633444", "#d99a78"], CL = [["#ee4b92", "#5a2a6e", 1], ["#6fdcc0", "#2c2c66", 0], ["#ffc45a", "#3b2560", 0], ["#8d62d8", "#8d62d8", 1], ["#f6e6e4", "#33306e", 0], ["#d8385f", "#d8385f", 1], ["#3fa59c", "#251f4c", 0], ["#f5905c", "#43306e", 1]];
  // one figure: x, y feet, s size, t time, i who, wk 0 dancing .. 1 walking, d walked length, f facing, ly side the light comes from
  const person = (g, x, y, s, t, i, wk, d, f, ly) => {
    const bt = t * BPM / 60, c = CL[(i * 5 + (i >> 3)) % 8], skin = SK[(i * 3 + 1) % 4], hr = (i * 7 + (i >> 2)) % 5, hair = ["#1d1230", "#2a1428", "#3c1d30", "#1a1433"][i % 4], da = 1 - wk;
    const sg = i % 2 ? 1 : -1, sway = Math.sin(Math.PI * bt) * sg, bo = .5 - .5 * Math.cos(TAU * bt + (i % 3) * .5), st = Math.sin(d * .4), ct = Math.cos(d * .4);
    const hx = sway * 1.7 * da, hy = -13.1 + bo * 1.4 * da + Math.abs(ct) * .5 * wk, sx = hx * .35 - sway * .5 * da + f * .5 * wk, sy = hy - 8.8 + bo * .3;
    g.save(); g.translate(x, y); g.scale(s, s); g.lineCap = g.lineJoin = "round";
    const f1 = [(-2.8 - .3 * sway) * da + st * 4 * wk, -Math.max(0, sway) * 1.7 * da - Math.max(0, ct) * 1.8 * wk], f2 = [(2.8 - .3 * sway) * da - st * 4 * wk, -Math.max(0, -sway) * 1.7 * da - Math.max(0, -ct) * 1.8 * wk];
    g.strokeStyle = c[2] ? skin : c[1]; g.lineWidth = c[2] ? 1.7 : 2.3; g.beginPath(); limb(g, hx - 1.1, hy, f1[0], f1[1] - .8, 6.4, da * .62 - f * .8 * wk); limb(g, hx + 1.1, hy, f2[0], f2[1] - .8, 6.4, -da * .62 - f * .8 * wk); g.stroke();
    g.strokeStyle = "#160e26"; g.lineWidth = 1.5; const tw = f * wk; g.beginPath(); g.moveTo(f1[0] - .3, f1[1] - .5); g.lineTo(f1[0] - 1.1 * da + tw * 1.6, f1[1] - .4); g.moveTo(f2[0] + .3, f2[1] - .5); g.lineTo(f2[0] + 1.1 * da + tw * 1.6, f2[1] - .4); g.stroke();
    // arms ease from one move to the next every eight beats
    const m = bt / 8 + i * .37, n = Math.floor(m), e0 = Math.min(1, Math.max(0, (m - n - .8) * 5)), e = e0 * e0 * (3 - 2 * e0), P = POSE[(((n * 3 + i) % 7) + 7) % 7], Q = POSE[(((n * 3 + 3 + i) % 7) + 7) % 7], hd = P.map((v, j) => v + (Q[j] - v) * e), w = Math.sin(TAU * bt / 2 + i) * 1.5, v = -bo * 1.6;
    const ax = (hd[0] + w) * da - st * 3.6 * wk, ay = (hd[1] + v) * da + 7.6 * wk, bx = (hd[2] + w) * da + st * 3.6 * wk, by = (hd[3] + v * .7) * da + 7.6 * wk;
    g.strokeStyle = skin; g.lineWidth = 1.55; g.beginPath(); limb(g, sx - 2.6, sy + .6, sx - 2.6 + ax, sy + ay, 4.4, .75 * da + .5 * f * wk); limb(g, sx + 2.6, sy + .6, sx + 2.6 + bx, sy + by, 4.4, -.75 * da + .5 * f * wk); g.stroke();
    // long hair behind, body, skirt
    if (hr === 3) { g.fillStyle = hair; g.beginPath(); g.ellipse(sx - sway * .7 * da - f * wk, sy - 1, 2.7, 4.6, -sway * .12, 0, 7); g.fill(); }
    g.strokeStyle = skin; g.lineWidth = 1.7; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx * 1.05, sy - 2.4); g.stroke();
    g.fillStyle = c[0]; g.beginPath(); g.moveTo(sx - 3, sy + .8); g.quadraticCurveTo(sx - 2.6, sy - .7, sx, sy - .6); g.quadraticCurveTo(sx + 2.6, sy - .7, sx + 3, sy + .8); g.quadraticCurveTo(hx + 1.7, hy - 4, hx + 2.3, hy + .6);
    if (c[2]) { const fl = -sway * 1.4 * da - st * .4 * wk; g.quadraticCurveTo(hx + 4 + fl, hy + 3, hx + 4.2 + fl, hy + 5.4); g.quadraticCurveTo(hx + fl, hy + 6.4, hx - 4.2 + fl, hy + 5.4); g.quadraticCurveTo(hx - 4 + fl, hy + 3, hx - 2.3, hy + .6); } else g.lineTo(hx - 2.3, hy + .6);
    g.quadraticCurveTo(hx - 1.7, hy - 4, sx - 3, sy + .8); g.fill();
    g.strokeStyle = "rgba(255,214,236,.62)"; g.lineWidth = .55; g.beginPath(); g.moveTo(hx + ly * 2, hy - 1); g.quadraticCurveTo(hx + ly * 1.5, hy - 4, sx + ly * 2.8, sy + .8); g.stroke();
    const X = 0, Y = -2.6; g.translate(sx * 1.1 + f * .4 * wk, sy - 2); g.rotate(sway * .07 * da); g.scale(1.24, 1.2); g.fillStyle = skin; g.beginPath(); g.ellipse(X, Y, 2.15, 2.65, 0, 0, 7); g.fill();
    g.fillStyle = hair; g.beginPath(); if (hr === 1) g.arc(X, Y - 1.1, 3.5, 2.6, 6.85); else { g.ellipse(X - f * .4 * wk, Y - .8, 2.5, 2.4, 0, Math.PI * .93, TAU + .22); if (hr === 0) { g.moveTo(X + 1.4, Y - 3.6); g.arc(X, Y - 3.7, 1.5, 0, 7); } if (hr === 4) { g.moveTo(X - 1, Y - 2); g.quadraticCurveTo(X - f * 5 + sway * da, Y - 2, X - f * 4 + sway * 1.6 * da, Y + 3.4); g.quadraticCurveTo(X - f * 3, Y, X - f * 1.4, Y - .4); } } g.fill();
    g.strokeStyle = "rgba(255,214,236,.62)"; g.lineWidth = .5; g.beginPath(); g.moveTo(X + ly * (hr === 1 ? 3.3 : 2.3), Y - .4); g.quadraticCurveTo(X + ly * (hr === 1 ? 3.4 : 2.4), Y - (hr === 1 ? 3.6 : 2.7), X + ly * .9, Y - (hr === 1 ? 4.3 : 2.9)); g.stroke(); g.restore(); };

  // ---------- fixed picture ----------
  const cellarRoom = (g, k, x, w, a, b, seed) => { R(g, "#1b1230", x - 4, 91, w + 8, CB + 4 - 91); bricks(g, k, x, CT, x + w, CF, a, b, seed); g.fillStyle = LG(g, 0, CT, 0, CF, [[0, "rgba(14,8,30,.72)"], [.45, "rgba(14,8,30,.12)"], [1, "rgba(14,8,30,.45)"]]); g.fillRect(x, CT, w, CF - CT); R(g, "#2a1b3d", x, CF, w, CB - CF); };
  const barrel = (g, x, y, s) => { RR(g, "#5a3540", x - 6 * s, y - 14 * s, 12 * s, 14 * s, 3 * s); R(g, "rgba(255,190,150,.18)", x - 3.6 * s, y - 13.4 * s, 2.4 * s, 13 * s); [-11, -4].forEach((v) => R(g, "#241a38", x - 6.2 * s, y + v * s, 12.4 * s, 1.3 * s)); };
  const sack = (g, x, y, s) => { g.fillStyle = "#8d7290"; g.beginPath(); g.moveTo(x - 5 * s, y); g.quadraticCurveTo(x - 7 * s, y - 8 * s, x - 2 * s, y - 10 * s); g.lineTo(x - 2.6 * s, y - 12.4 * s); g.lineTo(x + 2.6 * s, y - 12.4 * s); g.lineTo(x + 2 * s, y - 10 * s); g.quadraticCurveTo(x + 7 * s, y - 8 * s, x + 5 * s, y); g.fill(); R(g, "#d8385f", x - 2.2 * s, y - 10.6 * s, 4.4 * s, 1 * s); g.fillStyle = "rgba(30,16,50,.35)"; g.beginPath(); g.ellipse(x + 3 * s, y - 4 * s, 2.4 * s, 4 * s, 0, 0, 7); g.fill(); };
  const speaker = (g, x, y, w, h) => { R(g, "#0f0a1e", x, y - h, w, h); R(g, "#2c2145", x + .7, y - h + .7, w - 1.4, h - 1.4); R(g, "#6a4a86", x, y - h, w, .7); };
  const back = (g, W, H, u, k) => {
    const w = W / u, h = H / u, ox = offset(w), x0 = -ox, x1 = w - ox, r = k.rng(77); g.scale(u, u); g.translate(ox, 0); g.lineJoin = "round";
    // sky
    g.fillStyle = LG(g, 0, 0, 0, 88, [[0, "#12122f"], [.5, "#252556"], [.8, "#4a3a74"], [1, "#7a4a80"]]); g.fillRect(x0, 0, w, 90);
    for (let i = 0; i < w / 5; i++) EL(g, k.col("#e8e4ff", .25 + r() * .6), x0 + r() * w, 14 + r() * 46, .35 + r() * .35, .35 + r() * .3);
    const mx = x1 - 17 - (w - 390) * .3; if (w > 500) { k.glow(g, mx, 47, 30, "#ffe9c0", .4); EL(g, "#fff1d2", mx, 47, 6.4, 6.4); EL(g, "rgba(214,180,170,.45)", mx - 2, 45.6, 1.7, 1.3); EL(g, "rgba(214,180,170,.4)", mx + 2, 49, 1.3, 1); }
    street(g, k, x0, x1); [16, -94, -230, 372, 528, 702].forEach((x) => { k.glow(g, x, 43, 26, "#ffcf80", .5); });
    // earth
    g.fillStyle = LG(g, 0, 87, 0, h, [[0, "#352548"], [.35, "#261a3a"], [1, "#150e26"]]); g.fillRect(x0, 87, w, h - 87);
    for (let j = 0; j < 4; j++) { g.fillStyle = ["rgba(90,60,100,.22)", "rgba(20,12,36,.35)", "rgba(80,50,96,.18)", "rgba(16,10,30,.4)"][j]; g.beginPath(); for (let x = x0; x <= x1 + 8; x += 8) g.lineTo(x, 102 + j * 17 + Math.sin(x * .03 + j * 2) * 4 + Math.sin(x * .011 + j) * 5); for (let x = x1 + 8; x >= x0 - 8; x -= 8) g.lineTo(x, 110 + j * 17 + Math.sin(x * .025 + j * 3) * 4); g.fill(); }
    for (let i = 0; i < w / 5; i++) { const x = x0 + r() * w, y = 97 + r() * 80, a = 1 + r() * 3; EL(g, "rgba(14,8,28,.5)", x + .4, y + .7, a, a * .65); EL(g, k.mix("#4a3860", "#7a5f86", r() * .8), x, y, a, a * .62); EL(g, "rgba(200,170,210,.22)", x - a * .25, y - a * .25, a * .5, a * .2); }
    // roots under the trees, a pipe
    g.lineCap = "round"; [393, 548, 722, -154].forEach((x) => { for (let i = -2; i < 3; i++) { g.strokeStyle = "#1a1230"; g.lineWidth = 1.7 - Math.abs(i) * .35; g.beginPath(); g.moveTo(x + i, 88); g.bezierCurveTo(x + i * 4, 98, x + i * 5 + 4, 104, x + i * 9 - 3, 116 - Math.abs(i) * 4); g.stroke(); } });
    LN(g, "#120c24", 5, [x0 - 5, 169, 60, 169, x1 + 5, 169]); LN(g, "#4d4470", 3.4, [x0 - 5, 168.6, x1 + 5, 168.6]); LN(g, "#8a7fae", .7, [x0 - 5, 167.7, x1 + 5, 167.7]); for (let x = Math.ceil(x0 / 47) * 47; x < x1; x += 47) { R(g, "#39315a", x, 166, 4, 5.4); R(g, "#a093c0", x, 166.6, 4, .6); }
    // pavement
    R(g, "#6a5a86", x0, 86, w, 1.6); R(g, "#463961", x0, 87.6, w, 3.6); for (let x = Math.ceil(x0 / 13) * 13; x < x1; x += 13) R(g, "#2d2246", x, 86, .7, 5.2);
    [16, -94, -230, 372, 528, 702].forEach((x) => { g.save(); g.translate(x, 87); g.scale(1, .13); k.glow(g, 0, 0, 30, "#ffcf80", .75); g.restore(); });
    // left neighbour: sugar store. right: lounge bar, then a barrel vault
    if (x0 < -30) { cellarRoom(g, k, -118, 92, "#33284e", "#4a3a62", 21); [-109, -94].forEach((x) => { R(g, "#241a38", x, 104, 1.4, 45); }); R(g, "#241a38", -109, 118, 34, 1.5); R(g, "#241a38", -109, 131, 34, 1.5); R(g, "#241a38", -76.5, 104, 1.4, 45); for (let i = 0; i < 8; i++) jar(g, -104 + (i % 4) * 7.6, i < 4 ? 118 : 131, 5, 7, k.mix(SW[i % 7], "#33284e", .45), r); [[-104, 151, 1], [-91, 152, 1.05], [-98, 155, 1.05], [-66, 152, 1], [-52, 154, 1.1], [-59, 157, 1.1]].forEach((v) => { EL(g, "rgba(8,4,20,.45)", v[0] + 2, v[1], 8, 1.6); sack(g, ...v); }); R(g, "#120c24", -43, 95, .5, 9); k.glow(g, -43, 107, 34, "#ffb860", .42); EL(g, "#ffe2a4", -43, 106, 1.5, 1.8); }
    if (x1 > 560) { cellarRoom(g, k, 556, 104, "#33284e", "#4a3a62", 23); for (let i = 0; i < 3; i++) { const x = 574 + i * 24; EL(g, "rgba(8,4,20,.4)", x + 2, 153, 13, 2.4); EL(g, "#241a38", x, 140, 12.2, 12.6); EL(g, "#6a4048", x, 140, 11, 11.4); for (let j = -3; j < 4; j++) R(g, "rgba(30,14,34,.5)", x + j * 3.1, 140 - Math.sqrt(125 - j * j * 9.6), .6, 2 * Math.sqrt(125 - j * j * 9.6)); R(g, "#3a2338", x - 10, 138.4, 20, 2.4); EL(g, "#c99860", x, 147, 1.2, 1.2); } sack(g, 645, 155, 1.1); R(g, "#120c24", 606, 95, .5, 9); k.glow(g, 606, 107, 36, "#ffb860", .4); EL(g, "#ffe2a4", 606, 106, 1.5, 1.8); }
    if (x1 > 390) {   // lounge, joined to the cellar by an arch
      cellarRoom(g, k, 381, 128, "#4a2558", "#7a3a72", 25); g.fillStyle = "rgba(20,10,40,.6)"; g.beginPath(); g.roundRect(424, 104, 62, 30, [9, 9, 0, 0]); g.fill(); k.glow(g, 455, 122, 46, "#58e0c0", .5);
      for (let j = 0; j < 2; j++) { R(g, "#d9fff0", 427, 117.4 + j * 12.4, 56, .5); R(g, "#24143a", 426, 118 + j * 12.4, 58, 1.4); for (let i = 0; i < 12; i++) { const c = ["#7fe6c8", "#ff7db4", "#ffce70", "#b48be8"][(i * 3 + j) % 4], x = 429 + i * 4.6, y = 118 + j * 12.4, a = 5 + r() * 2.4; RR(g, k.col(c, .85), x, y - a, 2.5, a, .6); R(g, k.col(c, .85), x + .8, y - a - 2, .9, 2.4); } }
      EL(g, "rgba(8,4,20,.5)", 456, 151, 38, 2.6); g.fillStyle = LG(g, 0, 136, 0, 151, [[0, "#8a3a70"], [1, "#401f50"]]); g.fillRect(420, 136, 70, 15); for (let i = 0; i < 9; i++) R(g, "rgba(30,10,44,.45)", 423 + i * 7.8, 138.5, .8, 11); R(g, "#ffb0cf", 418, 134.6, 74, 1.6); [430, 448, 466, 482].forEach((x) => { EL(g, "rgba(8,4,20,.5)", x, 157, 4, .9); R(g, "#1a1030", x - .5, 146, 1, 11); R(g, "#1a1030", x - 2.6, 156, 5.2, .9); RR(g, "#58d0b4", x - 3.4, 144, 6.8, 2, 1); }); }
    // ---- the shop building: section of the walls, back walls
    R(g, "#2a1c3c", 42, 0, 314, 95); for (let y = 6; y < 33; y += 3.6) R(g, "rgba(90,60,110,.25)", 42, y, 314, .7);
    for (let i = 0; i < 7; i++) { const x = 55 + i * 43; R(g, "#120c24", x - 1.6, 1, 21, 27); R(g, "#28305e", x, 2, 17.8, 25); R(g, "#120c24", x + 8.4, 2, 1, 25); R(g, "#120c24", x, 13, 17.8, 1); R(g, "#7a5f86", x - 3, 27.6, 24, 1.6); for (let j = 0; j < 9; j++) EL(g, [ "#d8487f", "#3f8f80", "#2f6a68"][j % 3], x - 1 + j * 2.4, 26.8 - r() * 1.6, 1.5, 1.2); }
    R(g, "#5e4470", 39, 33, 320, 2.2); R(g, "#a87c98", 39, 33, 320, .6); R(g, "#1c122e", 42, 35.2, 314, 3.4);
    g.fillStyle = LG(g, 0, 38, 0, 84, [[0, "#6fae98"], [.5, "#a4d0ae"], [1, "#7fb8a0"]]); g.fillRect(47, 38.6, 240, 46); for (let x = 50; x < 286; x += 6) R(g, "rgba(235,255,225,.2)", x, 38.6, 2.4, 34);
    R(g, "#c98a5e", 47, 72, 240, 12.6); R(g, "#f2c48a", 47, 71.4, 240, 1); for (let x = 50; x < 286; x += 8) R(g, "rgba(120,60,60,.3)", x, 73.4, 6, 9.4);
    PG(g, "#e8c890", [47, 83, 288, 83, 288, 87, 47, 87]); for (let i = 0; i < 31; i++) if (i % 2) PG(g, "#7fb59c", [48 + i * 7.8, 83, 55.8 + i * 7.8, 83, 55 + i * 7.9, 87, 47 + i * 7.9, 87]);
    // sweet shelves (the jars themselves shake in move)
    R(g, "#7a4038", 99, 41, 164, 43); R(g, "#5a2c34", 101, 43, 160, 39); [54, 67].forEach((y) => { R(g, "#2c1428", 101, y + 1.8, 160, 1.6); R(g, "#d08a58", 99, y, 164, 2); R(g, "#ffd596", 99, y, 164, .6); }); [139, 180, 221].forEach((x) => R(g, "#96513e", x, 43, 1.6, 40)); PG(g, "#d08a58", [96, 41.4, 266, 41.4, 264, 39.4, 98, 39.4]); R(g, "#ffd596", 97, 39.4, 168, .6);
    // round window, sweet machine, stool of lollipops by the door
    EL(g, "#96513e", 76, 56, 9.6, 9.6); EL(g, "#2a2c5c", 76, 56, 8, 8); EL(g, "#4a3a74", 76, 60, 6, 3.4); R(g, "#96513e", 75.5, 48, 1, 16); R(g, "#96513e", 68, 55.5, 16, 1); EL(g, "#fff1d2", 79.6, 52, 1.3, 1.3);
    EL(g, "rgba(70,30,50,.4)", 72, 85, 5.6, 1); R(g, "#96513e", 70.8, 78, 2, 7); R(g, "#7a3a3c", 68.4, 84, 6.8, 1.2); PG(g, "#d8385f", [68, 74, 76, 74, 77, 79, 67, 79]); EL(g, "rgba(255,250,230,.45)", 72, 70, 4.8, 4.8); for (let i = 0; i < 26; i++) { const a = r() * TAU, d = Math.sqrt(r()) * 3.6; EL(g, SW[i % 7], 72 + Math.cos(a) * d, 70.8 + Math.sin(a) * d * .85, .95, .95); } EL(g, "rgba(255,255,255,.6)", 70.2, 68, .8, 1.4); R(g, "#d8385f", 69.6, 64.6, 4.8, 1.4);
    k.glow(g, 175, 60, 120, "#ffca70", .34); k.glow(g, 85, 56, 50, "#ffca70", .2);
    // stairwell behind the swung open shelf
    g.fillStyle = LG(g, 284, 0, 351, 0, [[0, "#3a1f4c"], [1, "#2b1840"]]); g.fillRect(284, 38.6, 67, 57); for (let y = 42; y < 95; y += 4) for (let x = 285 + (y % 8 ? 4 : 0); x < 349; x += 9) R(g, "rgba(150,70,130,.2)", x, y, 7.6, 3);
    [[303, 57, 10, 12, 0], [320, 66, 11, 9, 1], [337, 76, 9, 13, 2]].forEach((v) => { const [x, y, a, b, n] = v; R(g, "rgba(12,4,26,.5)", x - a / 2 + 1, y - b / 2 + 1.4, a, b); R(g, "#d08a58", x - a / 2, y - b / 2, a, b); R(g, ["#3f2a66", "#2c5a66", "#6a2a58"][n], x - a / 2 + 1, y - b / 2 + 1, a - 2, b - 2); if (n === 1) { EL(g, "#ffc85e", x + 1.6, y - .6, 1.7, 1.7); PG(g, "#7fdcc0", [x - 4.5, y + 3.5, x - 1.5, y, x + 1, y + 2, x + 4.5, y + 3.5]); } else { EL(g, n ? "#ffc85e" : "#ef5b98", x, y - 1, 2.3, 2.3); R(g, "#fff0d8", x - .25, y + 1.2, .5, 3.2); } });
    g.strokeStyle = "#160d28"; g.lineWidth = .5; g.beginPath(); g.moveTo(285, 42); g.quadraticCurveTo(302, 53, 318, 42); g.quadraticCurveTo(335, 53, 350, 42); g.stroke(); for (let i = 0; i < 10; i++) { const m = ((i % 5) + .5) / 5, x = 285 + (i > 4 ? 33 : 0) + m * 33, y = 42 + 22 * m * (1 - m); k.glow(g, x, y + 1, 7, "#ffc070", .5); EL(g, "#ffe6b0", x, y + 1, .8, 1); }
    // cellar walls
    cellarRoom(g, k, 25, 348, "#4a2358", "#83396f", 31); R(g, "#1b1230", 47, 87, 242, 8);
    R(g, "#2b1840", 289, 87, 59, 9); bricks(g, k, 289, 87, 348, 95, "#371c48", "#4e2658", 6); 
    // blind arches with a soft light in each
    for (let i = 0; i < 6; i++) { const x = 55 + i * 58; if (i === 5) break; g.fillStyle = "#2c1540"; g.beginPath(); g.moveTo(x - 20, CF); g.lineTo(x - 20, 121); g.arc(x, 121, 20, Math.PI, 0); g.lineTo(x + 20, CF); g.fill(); g.save(); g.clip(); bricks(g, k, x - 20, 101, x + 20, CF, "#351a48", "#542860", 40 + i); k.glow(g, x, 148, 34, i % 2 ? "#50e0c0" : "#ff5aa8", .42); g.restore(); for (let j = 0; j < 15; j++) { const a = Math.PI + (j + .5) * Math.PI / 15; g.save(); g.translate(x + Math.cos(a) * 21.6, 121 + Math.sin(a) * 21.6); g.rotate(a); R(g, k.mix("#8f4478", "#b8608a", r()), -2, -1.9, 4.4, 3.4); g.restore(); } for (let y = 122; y < CF; y += 4) { R(g, "#8f4478", x - 24, y, 4, 3.3); R(g, "#7a3a6c", x + 20, y, 4, 3.3); } }
    // cellar floor
    g.fillStyle = LG(g, 0, CF, 0, CB, [[0, "#3a2050"], [1, "#5a2e68"]]); g.fillRect(25, CF, 348, CB - CF); for (let i = 0; i < 40; i++) LN(g, "rgba(24,10,40,.4)", .6, [174 + (i - 20) * 8.6, CF, 174 + (i - 20) * 9.8, CB]); R(g, "rgba(20,8,36,.5)", 25, CF, 348, 1.2);
    // stairs down
    PG(g, "#2a163c", [288, 88, 346, 157, 346, 158.6, 337, 158.6, 286, 96]); for (let i = 0; i < 12; i++) { const x = 288 + i * 4.7, y = 87 + i * 5.75; PG(g, "#8d4a74", [x, y, x + 5, y, x + 5, y + 6.4, x + 4, y + 9, x, y + 4.4]); R(g, "rgba(40,16,56,.5)", x + 4.4, y + 1, .6, 5); R(g, "#ffb6c8", x - .3, y, 5.6, 1.1); }
    EL(g, "rgba(10,4,24,.5)", 332, 158, 14, 1.6); sack(g, 296, 154, 1.05); barrel(g, 309, 155, 1); sack(g, 303, 157.4, .95);
    // section edges: floor between shop and cellar with its joists, outer walls, footing
    R(g, "#5c3150", 47, 87, 240, 2); R(g, "#ffce8c", 47, 86.8, 240, .7); for (let x = 51; x < 284; x += 14) { R(g, "#80465a", x, 89, 5, 6); R(g, "#b06a68", x, 89, 5, .7); R(g, "#3a1c3c", x + 4, 89, 1, 6); } R(g, "#9a4a78", 25, 95, 264, .7);
    const wall = (x, y, ww, hh) => { R(g, "#241735", x, y, ww, hh); bricks(g, k, x + .6, y, x + ww - .6, y + hh, "#3d2850", "#5a3b66", x | 0, 4); R(g, "rgba(255,190,210,.35)", x, y, .5, hh); };
    wall(42, 36, 5, 19); wall(351, 36, 5, 51); wall(19, 91, 6, 73); if (x1 <= 390) wall(373, 91, 6, 73); else { wall(373, 91, 7, 22); PG(g, "#5a3b66", [373, 113, 380, 113, 380, 116, 377, 117, 373, 116]); bricks(g, k, 373, 117, 381, CF, "#3c1d4c", "#5e2c60", 8); R(g, "#5a2e68", 373, CF, 8, 13); wall(509, 91, 6, 73); }
    R(g, "#241735", 19, CB, x1 > 390 ? 496 : 360, 4.4); R(g, "#c06a98", 25, CB - .3, x1 > 390 ? 484 : 348, .8); [287, 348].forEach((x) => R(g, "#5a3b66", x, 87, 2, 8));
    // open door, awning over the pavement
    PG(g, "#96513e", [47, 56, 54, 58.6, 54, 86.4, 47, 87]); PG(g, "#ffdf9a", [48.6, 59.6, 52.6, 60.8, 52.6, 74, 48.6, 74.4]); R(g, "#f2c48a", 41.6, 54.4, 6, 1.2);
    awning(g);
    // hanging sign shaped like a wrapped sweet
    k.glow(g, 47, 78, 30, "#ffca70", .35); g.save(); g.translate(44, 87); g.scale(1, .12); k.glow(g, -10, 0, 34, "#ffca70", .8); g.restore();
    // the shelf that is a secret door, swung open
    EL(g, "rgba(40,14,40,.5)", 279, 86.4, 9, 1); PG(g, "#5a2c34", [270, 41, 284, 38.8, 284, 88, 270, 84]); PG(g, "#96513e", [271.4, 42.6, 282.6, 41, 282.6, 85.6, 271.4, 82.4]); PG(g, "#421e30", [272.6, 44, 281.6, 42.8, 281.6, 84, 272.6, 81.4]); for (let j = 0; j < 4; j++) { const y = 53 + j * 9.4; PG(g, "#d08a58", [272.4, y, 281.8, y + .5, 281.8, y + 2, 272.4, y + 1.2]); [274.6, 279.4].forEach((x, i) => jar(g, x, y + .2 + i * .3, 3.7, 5.4, SW[(j * 2 + i * 3) % 7], r)); } R(g, "#ff8fc0", 283.4, 40, .7, 47.6);
    // DJ corner: riser, speaker stacks, lamp bar
    EL(g, "rgba(10,4,24,.5)", 66, 156, 40, 2.4); R(g, "#24143a", 48, 151.6, 40, 4); R(g, "#ff7db4", 48, 151.4, 40, .7); speaker(g, 29, 156, 17, 42); speaker(g, 90, 156, 15, 34);
    R(g, "#15102a", 110, 99, 160, 1.2); R(g, "#7a5f96", 110, 98.8, 160, .4); [116, 189, 262].forEach((x) => R(g, "#15102a", x, 95, .8, 4)); };

  // ---------- sprites ----------
  const build = (W, H, u, k) => {
    const w = W / u, ox = offset(w), q = Math.min(4.2, u * 3), r = k.rng(12), s = { key: W + "|" + H + "|" + u, w, h: H / u, ox };
    const gl = (h, a) => make(64, 64, 1.5, (g) => k.glow(g, 32, 32, 32, h, a, false)); s.pink = gl("#ff4fa0", 1); s.mint = gl("#4fe6c4", 1); s.gold = gl("#ffc866", 1); s.white = gl("#ffe8f4", 1);
    const beam = (c) => make(40, 76, q, (g) => { g.fillStyle = LG(g, 0, 0, 0, 74, [[0, k.col(c, .75)], [.5, k.col(c, .26)], [1, k.col(c, 0)]]); [[1, .5], [.72, .45], [.45, .5]].forEach((v) => { g.globalAlpha = v[1]; g.beginPath(); g.moveTo(19, 0); g.lineTo(21, 0); g.lineTo(20 + 18 * v[0], 76); g.lineTo(20 - 18 * v[0], 76); g.fill(); }); }); s.beams = [beam("#ff5aa8"), beam("#5ff0d0"), beam("#ffc866"), beam("#b480ff")];
    const ray = (c) => make(5, 34, q, (g) => { g.fillStyle = LG(g, 0, 0, 0, 34, [[0, k.col(c, 0)], [.7, k.col(c, .4)], [1, k.col(c, 1)]]); g.beginPath(); g.moveTo(0, 0); g.lineTo(5, 0); g.lineTo(3, 34); g.lineTo(2, 34); g.fill(); }); s.rays = [ray("#ff62ac"), ray("#7df2d6")];
    // jars in twelve groups, so that every group rattles a little differently
    s.jars = []; [54, 67, 82].forEach((y, j) => { for (let c = 0; c < 4; c++) s.jars.push({ x: 101 + c * 41, y: y - 13, n: j * 4 + c, s: make(40, 14, q, (g) => { let x = 4; while (x < 37) { const a = 5 + r() * 2.4; if (x + a / 2 > 38.6) break; jar(g, x + a / 2 - 1.4, 13, a, 7 + r() * 2.6, SW[Math.floor(r() * 7)], r); x += a + 1.4; } }) }); });
    s.counter = make(120, 24, q, (g) => { g.translate(3, 3); EL(g, "rgba(60,24,50,.45)", 57, 19.6, 57, 1.2); R(g, "#a85a44", 0, 1, 112, 18); R(g, "#ffe0a4", -2, 0, 116, 1.8); R(g, "#7a3a3c", -2, 1.8, 116, .8); R(g, "#5a2c3c", 5, 4, 66, 12); R(g, "rgba(255,226,160,.55)", 5, 4, 66, 12); for (let j = 0; j < 2; j++) { R(g, "#fff0d0", 5, 9.4 + j * 6, 66, .6); for (let i = 0; i < 16; i++) { const x = 7.5 + i * 4.1, y = 9.4 + j * 6, c = SW[(i * 2 + j * 3) % 7]; if (i % 3) EL(g, c, x, y - 1.5, 1.5, 1.5); else { PG(g, "#f6d8a8", [x - 1.6, y, x + 1.6, y, x + 1.1, y - 2.2, x - 1.1, y - 2.2]); EL(g, c, x, y - 2.8, 1.5, 1.1); } } } R(g, "rgba(255,255,255,.4)", 5, 4, 66, .5); PG(g, "rgba(255,255,255,.2)", [20, 4, 27, 4, 20, 16, 13, 16]); [76, 88, 100].forEach((x) => { R(g, "#8a4438", x, 4, 9.6, 12); R(g, "#c47a54", x, 4, 9.6, .7); }); });
    s.cj = [0, 1, 2, 3].map((i) => make(9, 14, q, (g) => jar(g, 4.5, 13, 6.6, 9.5, SW[[0, 2, 1, 4][i]], r)));
    s.shade = make(14, 9, q, (g) => { R(g, "#5a2c3c", 6.7, 0, .6, 3); g.fillStyle = "#e0447f"; g.beginPath(); g.moveTo(1, 7.6); g.quadraticCurveTo(2, 2.6, 7, 2.4); g.quadraticCurveTo(12, 2.6, 13, 7.6); g.fill(); g.strokeStyle = "rgba(255,220,220,.7)"; g.lineWidth = .6; g.beginPath(); g.moveTo(2.2, 6.4); g.quadraticCurveTo(3, 3.6, 6, 3.2); g.stroke(); });
    s.ball = make(20, 20, q * 1.3, (g) => { const b = g.createRadialGradient(7, 6, 1, 10, 10, 9); b.addColorStop(0, "#fff4fa"); b.addColorStop(.5, "#c08cc8"); b.addColorStop(1, "#4a2a68"); EL(g, b, 10, 10, 8.6, 8.6); g.save(); g.beginPath(); g.arc(10, 10, 8.6, 0, 7); g.clip(); g.strokeStyle = "rgba(50,20,70,.55)"; g.lineWidth = .4; for (let i = -4; i < 5; i++) { const y = 10 + 8.6 * Math.sin(i * .34); g.beginPath(); g.moveTo(0, y); g.lineTo(20, y); g.stroke(); } g.restore(); });
    s.win = make(18, 25, q, (g) => { g.fillStyle = LG(g, 0, 0, 0, 25, [[0, "#ffe2a4"], [1, "#f5a860"]]); g.fillRect(0, 0, 17.8, 25); g.clearRect(8.4, 0, 1, 25); g.clearRect(0, 11, 17.8, 1); g.fillStyle = "rgba(200,70,110,.55)"; g.beginPath(); g.moveTo(0, 0); g.lineTo(5, 0); g.quadraticCurveTo(4, 14, 0, 20); g.moveTo(17.8, 0); g.lineTo(12.8, 0); g.quadraticCurveTo(14, 14, 17.8, 20); g.fill(); });
    s.dark = make(348, 66, 1, (g) => { g.fillStyle = LG(g, 0, 0, 348, 0, [[0, "rgba(22,10,48,.9)"], [.1, "rgba(22,10,48,.72)"], [.4, "rgba(22,10,48,.5)"], [.75, "rgba(22,10,48,.75)"], [1, "rgba(22,10,48,.95)"]]); g.fillRect(0, 0, 348, 66); });
    s.desk = make(44, 26, q, (g) => { R(g, "#1d1232", 4, 7, 34, 17); g.fillStyle = LG(g, 0, 7, 0, 24, [[0, "#8d3a80"], [1, "#3a1c54"]]); g.fillRect(5, 8.4, 32, 15); for (let i = 0; i < 5; i++) PG(g, i % 2 ? "rgba(127,230,200,.55)" : "rgba(255,190,110,.6)", [8 + i * 5.6, 21.6, 10.4 + i * 5.6, 10.4, 12.8 + i * 5.6, 21.6]); R(g, "#ffb0cf", 3, 6.6, 36, 1.2); [11, 31].forEach((x) => { EL(g, "#120c24", x, 5.8, 5.6, 1.3); EL(g, "#6a4a86", x, 5.6, 1.8, .5); }); R(g, "#2c2145", 18.4, 4.4, 5.4, 2.2); });
    // dawn: everything but the houses
    s.dawn = make(w, 88, Math.min(3, u * 2), (g) => { g.translate(ox, 0); street(g, k, -ox, w - ox); g.globalCompositeOperation = "source-out"; g.fillStyle = LG(g, 0, 10, 0, 88, [[0, "#3a3a7c"], [.4, "#8a62a4"], [.72, "#ee8f9c"], [1, "#ffd09a"]]); g.fillRect(-ox, 0, w, 88); });
    s.cat = make(14, 10, q, (g) => { g.fillStyle = "#2a1830"; g.beginPath(); g.ellipse(7.4, 7, 5, 2.8, 0, 0, 7); g.fill(); EL(g, "#2a1830", 3.4, 6, 2.2, 1.9); PG(g, "#2a1830", [1.6, 5, 1.9, 2.8, 3.2, 4.4]); PG(g, "#2a1830", [3.6, 4.4, 5, 2.9, 5.2, 5.2]); g.strokeStyle = "rgba(255,205,130,.7)"; g.lineWidth = .5; g.beginPath(); g.ellipse(7.6, 7, 4.8, 2.6, 0, 3.7, 5.9); g.stroke(); });
    // guests: place on the floor, share of the song when they arrive there
    // small groups with floor between them; the last number is the order of arrival
    const G = [[131, 150.4, 1.06, 5, 6], [174, 150, 1.06, 9, 1], [197, 150.6, 1.06, 3, 9], [242, 150.2, 1.06, 12, 4], [289, 150.4, 1.06, 6, 11], [142, 154.4, 1.17, 14, 8], [186, 154, 1.17, 1, 5], [230, 154.6, 1.17, 8, 2], [276, 154.2, 1.17, 10, 7], [118, 158.4, 1.28, 2, 3], [162, 158.8, 1.28, 13, 10], [209, 158.6, 1.28, 11, 0], [255, 158.4, 1.28, 7, 12]].map((v) => ({ x: v[0], y: v[1], z: v[2], id: v[3], n: v[4] }));
    G.forEach((v) => { v.keep = v.n === 9; v.at = v.n < 4 ? -1 : .1 + (v.n - 4) * .098; const a = v.keep ? 168 : -ox - 12, P = [[a, v.keep ? 84.6 : 86.4], [286, 86.4], [342, 155.6], [v.x, v.y]]; let L = 0; v.seg = P.slice(1).map((b, i) => { const l = Math.hypot(b[0] - P[i][0], b[1] - P[i][1]), o = { a: P[i], b, s: L, l }; L += l; return o; }); v.L = L; v.dur = L / 8200; });
    s.guests = G.sort((a, b) => a.y - b.y); return s; };

  const move = (g, W, H, u, k, t, p) => {
    if (!S || S.key !== W + "|" + H + "|" + u) S = build(W, H, u, k); const s = S, { cl, ease } = k, bt = t * BPM / 60, B = k.beat(t, BPM), fr = bt - Math.floor(bt);
    const kick = Math.exp(-fr * 5) * Math.min(1, fr * 14), slow = .5 + .5 * Math.cos(Math.PI * bt);   // slow: one swell every two beats, used for light
    const full = ease((p + .02) / .8), dim = ease((p - .56) / .2), shop = 1 - dim * .62, dawn = ease((p - .74) / .24), end = s.w - s.ox;
    g.save(); g.scale(u, u); g.translate(s.ox, 0); g.lineCap = "round";
    if (dawn > 0) { g.globalAlpha = dawn * .95; g.drawImage(s.dawn.c, -s.ox, 0, s.w, 88); g.globalAlpha = 1; }
    // neighbours upstairs wake up one by one
    for (let i = 0; i < 7; i++) { const a = [.3, 0, .62, .16, .48, .8, .7][i], v = ease((p - a) / .03) * (i === 1 ? 1 - ease((p - .4) / .03) : 1); put(g, s.win, 55 + i * 43, 2, (i === 1 && p < .03 ? 1 : v) * .92); }

    // ---- shop
    g.globalCompositeOperation = "source-over"; const amp = .35 + full * .75;
    for (const j of s.jars) { const o = Math.sin(j.n * 2.3), y = -Math.max(0, kick) * amp * (.7 + .5 * o), x = Math.sin(bt * TAU * 3 + j.n) * kick * .35 * amp; g.drawImage(j.s.c, j.x + x, j.y + y, 40, 14); }
    const where = (v) => { const d = cl(1 - (v.at - p) / v.dur, 0, 1) * v.L; for (const e of v.seg) if (d <= e.s + e.l || e === v.seg[2]) { const m = cl((d - e.s) / e.l, 0, 1); return { x: e.a[0] + (e.b[0] - e.a[0]) * m, y: e.a[1] + (e.b[1] - e.a[1]) * m, d, n: v.seg.indexOf(e), f: e === v.seg[2] ? 1 - 2 * ease((d - e.s) / 12) : 1, on: d - e.s, left: v.L - d }; } };
    const side = (a, x) => cl((a - x) / 14, -1, 1), up = [], down = []; for (const v of s.guests) { if (!v.keep && p < v.at - v.dur) continue; const o = where(v); o.v = v; (o.n === 0 ? up : down).push(o); }
    for (const o of up) if (o.v.keep) { const wk = cl(o.d / 6, 0, 1); person(g, o.x, o.y, .98, t, o.v.id, .35 + .65 * wk, o.d, 1, -1); }
    g.drawImage(s.counter.c, 117, 64, 120, 24); s.cj.forEach((c, i) => g.drawImage(c.c, 124 + i * 9 + (i > 1 ? 56 : 0), 54.2 - kick * amp * (.6 + .3 * Math.sin(i * 2)), 9, 14));
    g.drawImage(s.cat.c, 178, 58.4 + Math.sin(t * 1.3) * .12, 14, 9.4 - Math.sin(t * 1.3) * .12); g.strokeStyle = "#2a1830"; g.lineWidth = 1.3; g.beginPath(); g.moveTo(190, 66.4); g.quadraticCurveTo(194, 67.6, 194.6, 71); g.quadraticCurveTo(194.8, 74, 196.4 + Math.sin(t * 1.1) * 1.4, 74.6 + Math.cos(t * 1.1) * .5); g.stroke();
    for (const o of up) if (!o.v.keep) { g.fillStyle = k.col("#321432", .4 * cl((286 - o.x) / 10, 0, 1)); g.beginPath(); g.ellipse(o.x, 86.6, 4.6, .9, 0, 0, 7); g.fill(); person(g, o.x, o.y, .98, t, o.v.id, 1, o.d, 1, side(160, o.x)); }
    // pendant lamps
    for (let i = 0; i < 4; i++) { const x = 92 + i * 55, a = Math.sin(t * 1.1 + i * 1.7) * .05 + Math.sin(bt * TAU) * .012 * full; g.save(); g.translate(x, 38.6); g.rotate(a); g.drawImage(s.shade.c, -7, 0, 14, 9); g.fillStyle = k.mix("#7a4a50", "#fff2c4", shop); g.beginPath(); g.ellipse(0, 8, 2.6, 1.5, 0, 0, 7); g.fill(); g.globalCompositeOperation = "lighter"; put(g, s.gold, -26, -18, shop * .5, 52); g.restore(); }
    if (dim > 0) { g.fillStyle = k.col("#1e0c40", dim * .46); g.fillRect(47, 38.6, 237, 48.2);
      g.globalCompositeOperation = "lighter"; g.save(); g.beginPath(); g.rect(47, 38.6, 237, 48.2); g.clip(); put(g, s.gold, 92, 40, dim * .46, 130, 72); put(g, s.pink, 214, 44, dim * .24, 140, 86); put(g, s.gold, 8, 38, dawn * .5, 84, 84); g.restore();
      if (dawn > 0) { g.fillStyle = k.col("#ff9a78", dawn * .55); g.beginPath(); g.ellipse(76, 56, 8, 8, 0, 0, 7); g.fill(); g.fillStyle = k.col("#ffb080", dawn * .3); g.beginPath(); g.moveTo(47, 82); g.lineTo(108, 84.4); g.lineTo(122, 87); g.lineTo(47, 87); g.fill(); g.globalCompositeOperation = "source-over"; g.fillStyle = k.col("#96513e", dawn); g.fillRect(75.5, 48, 1, 16); g.fillRect(68, 55.5, 16, 1); }
      g.globalCompositeOperation = "source-over"; }
    // light through the floor boards
    g.globalCompositeOperation = "lighter"; for (let i = 0; i < 17; i++) { const x = 49 + i * 14 + (i % 3) * 1.2, a = (.1 + .62 * full) * (.55 + .3 * Math.sin(i * 1.9 + t * .8) + .15 * slow) * (.55 + .45 * dim), c = s.rays[i % 4 === 2 ? 1 : 0], hh = 20 + 20 * full; g.globalAlpha = cl(a, 0, 1); g.drawImage(c.c, x - 2.5, 87.4 - hh, 5, hh); g.fillStyle = i % 4 === 2 ? "#7df2d6" : "#ff62ac"; g.fillRect(x - .35, 87, .7, 8); }
    g.globalAlpha = cl(.42 + full * .5, 0, 1); g.save(); g.beginPath(); g.rect(284, 38.6, 67, 56.4); g.clip(); g.drawImage(s.pink.c, 258, 46, 120, 100); g.restore(); g.globalAlpha = 1;

    // ---- cellar
    g.globalCompositeOperation = "source-over"; put(g, s.dark, 25, 95, 1 - full * .92);
    if (end > 392) { g.fillStyle = k.col("#160a30", (1 - full) * .5); g.fillRect(381, 95, 128, 65); }
    g.globalCompositeOperation = "lighter";
    // dance floor panes, drawn as one low perspective grid
    for (let j = 0; j < 3; j++) for (let i = 0; i < 12; i++) { const y0 = CF + 1.6 + [0, 3.2, 7][j], y1 = CF + 1.6 + [2.9, 6.6, 11.2][j], z0 = 1 + j * .035, z1 = 1.03 + j * .038, a = (.09 + .45 * full) * (.5 + .5 * Math.sin(bt * Math.PI / 4 + i * 1.7 + j * 2.6 + Math.sin(i * j) * 2)) + .04, L = (i - 6) * 14; g.fillStyle = k.col(["#ff4fa0", "#4fe6c4", "#ffc866", "#a066ff"][(i + j * 2) % 4], a); g.beginPath(); g.moveTo(190 + L * z0, y0); g.lineTo(190 + (L + 13.2) * z0, y0); g.lineTo(190 + (L + 13.2) * z1, y1); g.lineTo(190 + L * z1, y1); g.fill(); }
    // specks of the mirror ball crossing the bricks
    const bx = 158, by = 111; for (let i = 0; i < 44; i++) { const h1 = (i * .618) % 1, a = (h1 + t * .021) % 1, an = (a - .5) * 2.7, y = 98 + ((i * .37) % 1) * 47, x = bx + Math.tan(an * .84) * 62 + Math.sin(i * 7) * 3; if (x < 27 || x > 371) continue; g.fillStyle = k.col(i % 3 ? "#ffd0e8" : "#a8ffe8", (.12 + .5 * full) * Math.min(1, a * 7, (1 - a) * 7) * Math.cos(an * .8) * (.7 + .3 * Math.sin(i * 3 + t))); g.beginPath(); g.ellipse(x, y, 1 + Math.abs(an) * .9, .8, 0, 0, 7); g.fill(); }
    for (let i = 0; i < 5; i++) { const x = 122 + i * 34, a = Math.sin(t * (.5 + i * .07) + i * 1.9) * .42; g.save(); g.translate(x, 100); g.rotate(a); g.globalAlpha = cl((.16 + .6 * full) * (.75 + .25 * Math.sin(bt * Math.PI / 2 + i * 2)), 0, 1); g.drawImage(s.beams[i % 4].c, -20, 1, 40, 58); g.restore(); }
    put(g, s.pink, 28, 90, (.1 + full * .25) * (.7 + .3 * slow)); g.globalAlpha = 1;
    g.globalCompositeOperation = "source-over"; for (let i = 0; i < 5; i++) { g.save(); g.translate(122 + i * 34, 100); g.rotate(Math.sin(t * (.5 + i * .07) + i * 1.9) * .42); g.fillStyle = "#120c24"; g.fillRect(-2, -1, 4, 4); g.fillStyle = ["#ffc0dc", "#c8fff0", "#ffe8b8", "#dcc8ff"][i % 4]; g.fillRect(-1.6, 2.6, 3.2, .8); g.restore(); }
    // mirror ball: tiles light up as it turns
    g.fillStyle = "#120c24"; g.fillRect(bx - .3, 95, .6, 9); g.drawImage(s.ball.c, bx - 10, by - 10, 20, 20); for (let j = -3; j < 4; j++) { const y = by + 8.6 * Math.sin(j * .34 + .17), rr = 8.6 * Math.cos(j * .34 + .17); for (let i = 0; i < 7; i++) { const f = ((i / 7 + t * .06 + j * .11) % 1 + 1) % 1, x = bx - rr * Math.cos(f * Math.PI); g.fillStyle = k.col(i % 3 ? "#ffffff" : i % 2 ? "#ff9cc8" : "#a8ffe8", Math.sin(f * Math.PI) * (.25 + .55 * Math.pow(.5 + .5 * Math.sin(f * 14 + j * 2), 3))); g.fillRect(x - .8 * Math.sin(f * Math.PI), y - .9, 1.6 * Math.sin(f * Math.PI), 1.7); } }
    g.globalCompositeOperation = "lighter"; put(g, s.white, bx - 32, by - 32, .22 + .2 * full); g.globalCompositeOperation = "source-over";
    // DJ, desk, speaker cones
    person(g, 68, 152.4, 1, t, 9, 0, 0, 1, 1); g.drawImage(s.desk.c, 47, 130, 44, 26);
    for (const c of [[37.5, 121, 5], [37.5, 134, 6.4], [37.5, 148, 6.4], [97.5, 129, 4.2], [97.5, 143, 5.8]]) { const e = 1 + kick * .1 * amp; EL(g, "#0c0818", c[0], c[1], c[2], c[2]); EL(g, "#5a4478", c[0], c[1], c[2] * .84 * e, c[2] * .84 * e); EL(g, "#2a1d44", c[0], c[1], c[2] * .7 * e, c[2] * .7 * e); EL(g, "#ff8fc0", c[0], c[1], c[2] * .24 * e, c[2] * .24 * e); }
    // guests on the stairs, then row by row
    for (const o of down) if (o.n === 1) person(g, o.x, o.y, .98, t, o.v.id, 1, o.d, 1, -1);
    g.strokeStyle = "#c77a9c"; g.lineWidth = .9; g.beginPath(); g.moveTo(288, 74); g.lineTo(343, 142); for (let i = 0; i < 7; i++) { const x = 288 + i * 9.16, y = 74 + i * 11.33; g.moveTo(x, y); g.lineTo(x, y + 14); } g.stroke();
    for (const o of down) if (o.n === 2) { const wk = ease(o.left / 14), z = .98 + (o.v.z - .98) * ease(1 - o.left / 60); g.fillStyle = k.col("#140424", .5 * cl(o.on / 8, 0, 1)); g.beginPath(); g.ellipse(o.x, o.y - .1, 5.4 * z, 1.1, 0, 0, 7); g.fill(); person(g, o.x, o.y, z, t, o.v.id, wk, o.d, o.f, side(bx, o.x)); }
    // lounge guests on the wide picture
    if (end > 420) { const n = [[439, 0, 12], [474, .2, 5], [492, .5, 14], [404, .35, 3], [416, .66, 8]]; g.fillStyle = "rgba(20,4,36,.45)"; for (const v of n) { const a = ease((p - v[1]) / .02 + (v[1] ? 0 : 1)); if (a <= 0) continue; g.globalAlpha = a; g.beginPath(); g.ellipse(v[0], 156.6, 5, 1, 0, 0, 7); g.fill(); person(g, v[0], 156.6, .98, t, v[2], v[0] > 430 ? .55 : 0, 0, 1, v[0] < 455 ? 1 : -1); g.globalAlpha = 1; } }
    // coloured sweet wrappers come down late in the night
    const cf = ease((p - .5) / .3); if (cf > 0) for (let i = 0; i < 46; i++) { const v = (i * .618 + t * (.05 + (i % 5) * .009)) % 1, x = 108 + ((i * .377) % 1) * 172 + Math.sin(t * 1.2 + i) * 4, a = t * (1.5 + i % 4 * .5) + i; g.save(); g.translate(x, 98 + v * 60); g.rotate(a * .4); g.fillStyle = k.col(SW[i % 6], cf * .95 * Math.min(1, v * 10, (1 - v) * 10)); g.fillRect(-1.2, -.7 * Math.cos(a), 2.4, 1.4 * Math.cos(a)); g.restore(); }
    // air vent in the pavement breathes club light onto the street
    g.globalCompositeOperation = "lighter"; g.globalAlpha = cl(.12 + full * .33, 0, 1); for (let i = 0; i < 3; i++) g.drawImage(s.rays[0].c, 23 + i * 4, 58, 9, 29); g.globalAlpha = 1; g.restore(); };
  SC["dont-stop-music"] = { cd: "rihanna-good-girl-gone-bad-reloaded", song: /^don.?t stop the music/i, back, move };
}
