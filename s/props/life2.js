{ // things that pass through the landscape now and then; .speed = px per second (the caller moves them)
const C = {}, D = (s) => C[s] || (C[s] = new Path2D(s)), S = Math.sin, TAU = 6.2832;
const F = (g, c, s) => { g.fillStyle = c; g.fill(D(s)); };
const L = (g, c, w, s) => { g.lineCap = g.lineJoin = "round"; g.strokeStyle = c; g.lineWidth = w; g.stroke(D(s)); };
const O = (g, c, x, y, a, b, r) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b == null ? a : b, r || 0, 0, 7); g.fill(); };
const at = (g, x, y, r, f) => { g.save(); g.translate(x, y); g.rotate(r); f(); g.restore(); };
const cl = (x) => Math.max(0, Math.min(1, x));

// a steam train far away, running right: engine, tender, four coaches
P["life-train"] = (g, k, t) => {
  const f = .3, n = k.night, T = (h, a) => k.T(h, f, a), d = T("#20262b"), a = t * 15;
  const puffs = (c, z, e) => { const q = g.createLinearGradient(-9, 0, 34, 0); q.addColorStop(0, T(c, 0)); q.addColorStop(.45, T(c, e * .5)); q.addColorStop(1, T(c, e)); g.fillStyle = q; g.beginPath(); for (let i = 0; i < 13; i++) { const u = (t * .5 + i / 13) % 1, r = (.7 + u * 2.6) * z * cl(u * 14), x = 33.4 - u * 41 - (1 - z) * r, y = -7.6 - Math.sqrt(u) * 5 + S(i * 2.3 + u * 4) * .7 - (1 - z) * r * 1.6; g.moveTo(x + r * 1.3, y); g.ellipse(x, y, r * 1.3, r, 0, 0, 7); } g.fill(); };
  puffs("#d3dce2", 1, .8); puffs("#ffffff", .62, .6);
  L(g, d, .7, "M-36-1.3H34");
  const c0 = T("#7c2f2b"), c1 = T("#a8483a"), c2 = T("#e2c48c"), c3 = T("#4b5055"), c4 = T("#8c949a"), c5 = T("#cfe0e4"), c6 = T("#f4f8fc");
  for (let i = 0; i < 4; i++) at(g, -37 + i * 13.6, 0, 0, () => {
    F(g, c0, "M.4-5.2H12.8V-1.3H.4Z"); F(g, c1, "M.4-5.2H12.8V-4.5H.4Z"); F(g, c2, "M.4-2.3H12.8V-1.9H.4Z"); F(g, c3, "M.1-5.2C.6-6.2 1.4-6.3 2-6.3H11.2C12-6.3 12.6-6.2 13.1-5.2Z"); F(g, c4, "M1.6-6.3H11.6V-5.9H1.2Z");
    const w = "M1.4-4.3H2.9V-2.7H1.4ZM3.8-4.3H5.3V-2.7H3.8ZM6.2-4.3H7.7V-2.7H6.2ZM8.6-4.3H10.1V-2.7H8.6ZM11-4.3H12.2V-2.7H11Z"; F(g, c5, w); if (n > .05) { F(g, k.lit("#ffc766", cl(n * 1.05)), w); k.glow(6.8, -3.2, 8, "#ffb04a", .3 * n); }
    if (k.snow > .3) F(g, c6, "M1-6C2-6.9 11-6.9 12.2-6Z");
  });
  F(g, T("#2c4a3c"), "M17.8-4.6H22V-1.3H17.8Z"); F(g, T("#15181a"), "M18-4.6C19-5.8 21-5.6 21.8-4.6Z");
  F(g, T("#2c4a3c"), "M22.8-6H26.2V-1.4H22.8Z"); F(g, d, "M22.3-6.9H26.8V-6.1H22.3Z"); F(g, n > .05 ? k.lit("#ffb655") : T("#cfe0e4"), "M23.7-5.4H25.4V-3.9H23.7Z"); if (n > .05) k.glow(24, -4.4, 6, "#ff9a3c", (.45 + .1 * S(t * 9)) * n);
  F(g, T("#2c4a3c"), "M26-4.9H34.4V-1.8H26Z"); F(g, T("#5f8a72"), "M26-4.9H34.4V-4.2H26Z"); F(g, d, "M34.2-5.1H35.6V-1.6H34.2ZM32.6-7.3H34.5L34.2-4.9H32.9ZM34.4-1.6H36.2L37 0H35Z"); F(g, T("#d9a94e"), "M28.6-4.9C28.6-6.3 30.6-6.3 30.6-4.9ZM27.9-4.9H28.2V-1.8H27.9ZM31.3-4.9H31.6V-1.8H31.3Z");
  g.fillStyle = d; g.beginPath(); for (const x of [-34.8, -32.8, -28, -26, -21.2, -19.2, -14.4, -12.4, -7.6, -5.6, -.8, 1.2, 6, 8, 12.8, 14.8, 18.8, 21, 33.6]) { g.moveTo(x + .85, -.8); g.arc(x, -.8, .85, 0, 7); } for (const x of [25, 27.8, 30.6]) { g.moveTo(x + 1.35, -1.3); g.arc(x, -1.3, 1.35, 0, 7); } g.fill();
  g.strokeStyle = T("#c9544a"); g.lineWidth = .4; g.beginPath(); for (const x of [25, 27.8, 30.6]) for (const q of [0, 1.571]) { const c = Math.cos(a + q), s = S(a + q); g.moveTo(x - c, -1.3 - s); g.lineTo(x + c, -1.3 + s); } g.stroke();
  const c = Math.cos(a) * .8, s = S(a) * .8; g.strokeStyle = T("#e3e7e8"); g.lineWidth = .5; g.beginPath(); g.moveTo(25 + c, -1.3 + s); g.lineTo(30.6 + c, -1.3 + s); g.lineTo(33.4, -1.7); g.stroke();
  O(g, k.lit("#fff0bd", .4 + .6 * n), 35.9, -4.2, .55); if (n > .05) k.glow(36.6, -4, 9, "#ffe19a", .6 * n);
};
P["life-train"].speed = 20;

// a striped balloon, its burner lit in short bursts
P["life-balloon"] = (g, k, t) => {
  const n = k.night, b = cl((S(t * 1.4) - .55) * 4) * (.86 + .14 * S(t * 23)), E = "M0-11C5-11 7.5-7.6 7.5-3.8C7.5 0 4 2.6 2 5.4H-2C-4 2.6-7.5 0-7.5-3.8C-7.5-7.6-5-11 0-11Z", gl = cl(.5 * n + b * (.25 + .3 * n));
  g.translate(0, S(t * .9) * 1.1); g.rotate(S(t * .6) * .035);
  k.glow(0, -3, 17, "#ff9d45", .34 * n + b * (.12 + .3 * n));
  [["#c23b2b", 1], ["#f6e3b8", .76], ["#d9512f", .5], ["#fbeccb", .2]].forEach(([c, w]) => { g.save(); g.scale(w, 1); F(g, k.T(c), E); g.restore(); });
  F(g, k.T("#5a1a2c", 0, .3), "M2.4-10.5C5.6-9.8 7.5-7.2 7.5-3.8C7.5 0 4 2.6 2 5.4H.6C3.6 1.6 5.6-1 5.4-4.4C5.3-7 4.4-9.2 2.4-10.5Z"); F(g, k.T("#ffffff", 0, .3), "M-2.6-9.9C-5-8.6-6.3-6.4-6.3-4C-5.4-6.2-4.2-8.4-2.6-9.9Z");
  const q = g.createRadialGradient(0, 3.6, 0, 0, 1, 13); q.addColorStop(0, k.lit("#ffe08a", gl)); q.addColorStop(.5, k.lit("#ff9a3e", gl * .7)); q.addColorStop(1, k.lit("#e0502a", gl * .3)); F(g, q, E);
  F(g, k.T("#8c2a26"), "M-2.6 4.4H2.6L2 5.6H-2Z"); L(g, k.T("#4d3a2c"), .35, "M-1.9 5.4L-1.7 8.2M1.9 5.4L1.7 8.2M-.6 5.5V8M.6 5.5V8");
  O(g, k.T("#2d2623"), -.7, 7.4, .6, .8); O(g, k.T("#e0b48c"), -.7, 6.7, .5);
  F(g, k.T("#8a5a30"), "M-2.2 8H2.2L1.8 11H-1.8Z"); F(g, k.T("#c08a4e"), "M-2.2 8H-.2V11H-1.8Z"); L(g, k.T("#e0b878"), .6, "M-2.2 8H2.2"); L(g, k.T("#5e3a1e"), .3, "M-1.9 9.4H1.9");
  O(g, k.lit("#ffd27a", .5 + .5 * n), 1.7, 8.9, .45); if (n > .05) k.glow(1.7, 8.9, 5, "#ffc062", .5 * n);
  if (b > .02) { g.save(); g.translate(0, 6.9); g.scale(.8 + .2 * b, .4 + b * .8); F(g, k.lit("#ff9a35", .95), "M-.9 0C-1.2-1.6-.4-2.6 0-4C.4-2.6 1.2-1.6 .9 0Z"); F(g, k.lit("#fff5c8"), "M-.45 0C-.6-1 0-1.6 0-2.4C0-1.6 .6-1 .45 0Z"); g.restore(); k.glow(0, 5.2, 8, "#ffc05a", .7 * b); }
};
P["life-balloon"].sky = true; P["life-balloon"].speed = 4;

// a rowing boat with a lantern at the bow; origin = the waterline
P["life-boat"] = (g, k, t) => {
  const n = k.night, r = S(t * 1.1) * .05, w = t * 1.5, f = .88 + .12 * S(t * 6.1) * S(t * 2.3), y = S(t * 1.3) * .25;
  O(g, k.T("#1d3a4c", 0, .4), -.2, 1.5, 6.2, 1.1);
  for (let i = 0; i < 4; i++) { const u = (t * .22 + i / 4) % 1; g.strokeStyle = k.T("#d8ecf4", 0, S(u * 3.14) * .55); g.lineWidth = .45; g.beginPath(); g.ellipse(0, .9, 6 + u * 5, .7 + u * 1.7, 0, i % 2 ? .1 : 1.9, i % 2 ? 1.3 : 3.05); g.stroke(); }
  g.lineWidth = .7; g.lineCap = "round"; for (let i = 0; i < 5; i++) { const q = .5 + .5 * S(t * 2.2 + i * 1.7), v = 1.5 - i * .2; g.strokeStyle = k.lit("#ffcf78", (.3 + .55 * n) * (1 - i * .16) * (.5 + .5 * q)); g.beginPath(); g.moveTo(5.4 - v + S(t * 1.7 + i) * .5, 1.3 + i * 1.05); g.lineTo(5.4 + v + S(t * 1.7 + i) * .5, 1.3 + i * 1.05); g.stroke(); }
  k.glow(5.4, -5, 11, "#ffc062", (.2 + .42 * n) * f);
  at(g, 0, y, r, () => {
    const a = S(w) * .42, h = Math.cos(w) * .16, lean = S(w) * .16;
    F(g, k.T("#5b3520"), "M-6.4-2.6L6.4-3.2C6-2.4 5.6-1.8 5-1.6H-5.4Z");
    at(g, -1, -1.8, lean, () => { F(g, k.T("#31506b"), "M-1.5 0C-1.6-2.4-1.2-3.9 0-4C1.2-3.9 1.5-2.4 1.4 0Z"); F(g, k.T("#5a7f9c"), "M-1.5 0C-1.6-2.4-1.2-3.9 0-4C-.6-3-.6-1.4-.4 0Z"); O(g, k.T("#dba880"), -.1, -4.9, .95); F(g, k.T("#d8b25e"), "M-1.9-5.1C-1.2-5.4-1.1-6.4 0-6.4S1.1-5.4 1.8-5.1Z"); });
    F(g, k.T("#9a4a2c"), "M-6.6-2.7C-4-1.9 3-2 6.6-3.6C6.4-1.2 5 .7 3.4 .8H-4.4C-5.8 .6-6.5-1-6.6-2.7Z"); F(g, k.T("#d07c48"), "M-6.6-2.7C-4-1.9 3-2 6.6-3.6L6.5-2.8C3-1.2-4-1.1-6.5-1.9Z"); L(g, k.T("#6b2f1c"), .35, "M-6-.6C-3 .1 2 .1 5.6-1.1");
    L(g, k.T("#3a2c22"), .5, "M5.4-3V-6.6H4.6"); F(g, k.T("#2c2622"), "M4.6-6.2H6.2V-5.7H4.6ZM4.6-3.7H6.2V-3.2H4.6Z"); g.fillStyle = k.lit("#ffd98a"); g.fillRect(4.7, -5.7, 1.4, 2); O(g, k.lit("#fffbe4"), 5.4, -4.6, .45, .7);
    at(g, -.2, -2.2, 1.05 + a * .75 + h, () => { L(g, k.T("#e4c690"), .6, "M-2.4 0H4"); F(g, k.T("#f0d8a6"), "M3.6-.5L5.8-.7V.7L3.6 .5Z"); });
  });
  const o = cl(Math.cos(w) * 1.6); if (o > 0) O(g, k.T("#eef8fc", 0, o * .7), 2.6 - S(w) * 2, 1.5, 1.4, .35);
};
P["life-boat"].speed = 2;

// a snowman with a crooked hat, his scarf in the wind
P["life-snowman"] = (g, k, t) => {
  const s = k.T("#a9bfd6"), m = k.T("#dfeaf4"), h = k.T("#ffffff"), d = k.T("#25282d"), r = k.T("#c9392f"), w = (x) => S(t * 3.4 - x * .75) * (.2 + x * .17);
  O(g, "rgba(20,40,70,.22)", 1.4, .3, 7, 1.1);
  L(g, k.T("#5d4029"), .6, "M-3-9L-6.4-11.6M-5.4-10.8L-6.8-10.4M-5.6-11L-5.6-12.6M3-8.8L6.2-6.4M5.2-7.2L6.6-7.4M5.4-7L5.6-5.4");
  [[0, -4.4, 5.4, 4.7], [0, -9, 3.8, 3.4], [0, -12.6, 2.6, 2.5]].forEach(([x, y, a, b]) => { O(g, s, x, y, a, b); O(g, m, x - a * .09, y - b * .07, a * .9, b * .92); O(g, h, x - a * .24, y - b * .24, a * .6, b * .62); });
  O(g, h, 0, 0, 6, .8); O(g, d, .5, -8.4, .42); O(g, d, .6, -6.4, .42); O(g, d, .5, -4.2, .42);
  O(g, d, -.6, -13.2, .38, .45); O(g, d, 1.1, -13.2, .38, .45); F(g, k.T("#e8792b"), "M.1-12.9L3.4-12L.1-11.9Z");
  g.fillStyle = k.T("#a52a26"); g.beginPath(); g.moveTo(-1.8, -10.9); for (let i = 0; i <= 6; i++) g.lineTo(-1.8 - i, -10.9 + i * .22 + w(i)); for (let i = 6; i >= 0; i--) g.lineTo(-1.8 - i, -9.3 + i * .3 + w(i)); g.fill();
  g.strokeStyle = k.T("#f3d9a4"); g.lineWidth = .7; g.beginPath(); for (const i of [2.4, 4.6]) { g.moveTo(-1.8 - i, -10.7 + i * .22 + w(i)); g.lineTo(-1.8 - i, -9.5 + i * .3 + w(i)); } g.stroke();
  F(g, r, "M-2.5-11.2C-1.4-10.4 1.4-10.4 2.5-11.2L2.8-9.8C1.4-8.8-1.6-8.8-2.8-9.8Z"); L(g, k.T("#ef6a55"), .5, "M-2.3-10.8C-1.2-10.1 .6-10 1.4-10.3");
  at(g, .3, -14.4, .2 + S(t * 1.7) * .035, () => { F(g, d, "M-1.9 0L-1.7-3.6H1.8L1.9 0Z"); F(g, k.T("#4b5058"), "M-1.9 0L-1.7-3.6H-.8V0Z"); F(g, r, "M-1.9-1.2H1.9V-.2H-1.9Z"); O(g, d, 0, 0, 3.2, .6); if (k.snow > .3) O(g, h, 0, -3.7, 1.8, .5); });
};
P["life-snowman"].speed = 0;

// a scarecrow; every 12 seconds the crow on his arm takes a turn in the air
P["life-scarecrow"] = (g, k, t) => {
  const w = S(t * 2.1) + .5 * S(t * 3.7), st = k.T("#e3bd5c"), st2 = k.T("#b98a35"), c1 = k.T("#4a6d8c"), c2 = k.T("#34506b"), c3 = k.T("#7298b4");
  O(g, "rgba(20,30,20,.22)", 1, .3, 6.5, .9); L(g, k.T("#6d4c30"), 1.1, "M0 .4V-12"); L(g, k.T("#8f6a45"), .8, "M-6.2-11.4H6.2");
  at(g, 0, -11, w * .02, () => {
    L(g, st, .5, "M-5.8-.4L-7.4 .4M-5.8-.2L-7 1.2M5.8-.4L7.4 .3M5.8-.2L7.1 1.1");
    for (const q of [-1, 1]) { const v = w * .7 + S(t * 4.3 + q) * .3; g.fillStyle = q < 0 ? c1 : c2; g.beginPath(); g.moveTo(q * 1.6, -1.5); g.lineTo(q * 6, -1.3); g.quadraticCurveTo(q * 6.2 + v * .3, .6, q * 5.4 + v, 2.4); g.quadraticCurveTo(q * 4.2 + v * .6, 1.2, q * 2, 2.4); g.fill(); }
    L(g, st, .5, "M-1.6 6L-2 7.8M-.6 6V8.2M.6 6L.8 7.9M1.6 6L2.2 7.7");
    g.fillStyle = c1; g.beginPath(); g.moveTo(-2.3, -1.6); g.lineTo(2.3, -1.6); g.lineTo(2.2, 3); g.quadraticCurveTo(2.4 + w * .4, 5, 2.9 + w * .7, 6.4); g.lineTo(1 + w * .6, 5.8); g.lineTo(-.6 + w * .5, 6.8); g.lineTo(-2.8 + w * .5, 6); g.lineTo(-2.2, 3); g.fill();
    F(g, c2, "M1-1.6H2.3L2.2 5H1.2Z"); L(g, c3, .5, "M-5.8-1.1L-2-1.3M-1.9-1L-1.8 4"); L(g, k.T("#7a5230"), .6, "M-2.2 3H2.2"); F(g, k.T("#c9553a"), "M-1.2 .4H.4V1.9H-1.2Z");
    F(g, k.T("#c9553a"), "M-2-1.9H2L.4-.4L.2 .8L-.6-.4Z");
  });
  at(g, 0, -12.6, w * .035, () => {
    O(g, k.T("#cda66f"), 0, -1.6, 2, 2.1); O(g, k.T("#e6c793"), -.4, -1.9, 1.4, 1.5); O(g, k.T("#4a3524"), -.6, -1.6, .3); O(g, k.T("#4a3524"), .9, -1.6, .3); L(g, st, .45, "M-1.7-2.2L-2.6-.6M-1.4-2L-2-.2M1.7-2.2L2.5-.6");
    F(g, st2, "M-3.8-2.5C-2-3.4 2-3.4 3.8-2.5C2-1.9-2-1.9-3.8-2.5Z"); F(g, st, "M-1.9-2.8C-1.6-4.8-.6-6 .7-5.8C1.5-5 1.6-3.8 1.9-2.8Z"); L(g, k.T("#8c3b2c"), .6, "M-1.8-3C-.6-2.7 .6-2.7 1.8-3"); if (k.snow > .3) F(g, k.T("#f4f8fc"), "M-1.5-4C-1-6 0-6.4 .8-6C1.3-5.6 1.4-4.8 1.6-4.2Z");
  });
  g.strokeStyle = st2; g.lineWidth = .55; g.beginPath(); for (let i = 0; i < 9; i++) { const x = -6.6 + i * 1.65, h = 3 + (i * 7 % 4) * .6, b = w * .5 + S(t * 2.6 - i * .7) * .4; g.moveTo(x, .8); g.quadraticCurveTo(x, -h * .5, x + b, -h); } g.stroke();
  g.fillStyle = st; for (let i = 0; i < 9; i++) { const x = -6.6 + i * 1.65, h = 3 + (i * 7 % 4) * .6, b = w * .5 + S(t * 2.6 - i * .7) * .4; g.beginPath(); g.ellipse(x + b, -h, .45, 1, b * .3, 0, 7); g.fill(); }
  const u = cl(((t / 12) % 1 - .4) / .6), a = u * u * (3 - 2 * u) * TAU, fly = cl(Math.min(u, 1 - u) * 14), co = Math.cos(a), B = k.T("#22242b"), B2 = k.T("#4a5266"), fx = Math.max(.35, Math.min(1, Math.abs(co) * 3)) * (co < 0 ? -1 : 1);
  g.save(); g.translate(5 + S(a) * 9, -12.4 - (1 - co) * 6); g.scale(fx, 1); g.rotate(-.35 * S(a) * fly * (co < 0 ? -1 : 1) + (1 - fly) * cl(S(t * 2.6) * 3 - 2) * .4);
  F(g, B, "M2.5-1.9L1.6-1.2C1.2 .1-.4 .5-1.4 .1L-3.6 .9L-3-.3C-1.8-1.5-.4-1.6 .4-2C.9-2.9 1.9-2.7 2-2.1Z"); L(g, k.T("#d9a441"), .4, "M2.1-1.9L2.8-1.7"); if (fly < .5) { L(g, B2, .5, "M-1.6-.4C-.8-.4-.2-.7 .2-1.2"); L(g, B, .3, "M-.2 .2V.8M.4 .1V.8"); }
  else { const v = S(t * 13) * 3; g.fillStyle = B2; g.beginPath(); g.moveTo(.8, -1.3); g.quadraticCurveTo(.2, -1.4 - v, -1.4, -1.4 - v * 1.25); g.quadraticCurveTo(-1.6, -1 - v * .4, -1.1, -.5); g.fill(); g.fillStyle = B; g.beginPath(); g.moveTo(1, -1.2); g.quadraticCurveTo(1.4, -1.2 - v, -.1, -1.2 - v * 1.45); g.quadraticCurveTo(-.9, -.8 - v * .5, -.9, -.4); g.fill(); }
  g.restore();
};
P["life-scarecrow"].speed = 0;
}
