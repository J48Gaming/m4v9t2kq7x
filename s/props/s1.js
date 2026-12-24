{ // song details, set 1: P[id](g, k, t, on), on 0..1
const C = {}, D = (s) => C[s] || (C[s] = new Path2D(s)), S = Math.sin;
const F = (g, c, s) => { g.fillStyle = c; g.fill(D(s)); };
const L = (g, c, w, s) => { g.lineCap = g.lineJoin = "round"; g.strokeStyle = c; g.lineWidth = w; g.stroke(D(s)); };
const O = (g, c, x, y, a, b, r) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b == null ? a : b, r || 0, 0, 7); g.fill(); };
const at = (g, x, y, r, f) => { g.save(); g.translate(x, y); g.rotate(r); f(); g.restore(); };
const U = (on) => Math.max(0, Math.min(1, on || 0));

// Instant Crush: two wax figures under museum glass, melting into one
P["song-instant-crush"] = (g, k, t, on) => {
  const o = U(on), wx = k.T("#f3dcbc"), hi = k.lit("#fff6e0", .9), wl = k.lit("#ffd49c", .6 * o);
  O(g, "rgba(10,20,10,.2)", 0, .3, 9, 1.1);
  F(g, k.T("#424b59"), "M-7.6 .6V-1.4H7.6V.6ZM-6-1.4V-6H6V-1.4Z"); F(g, k.T("#66717f"), "M-7.6-.4V-1.4H5V-.4ZM-6-1.4V-6H2.6V-1.4Z"); F(g, k.T("#c2973f"), "M-1.8-4H1.6V-2.6H-1.8Z");
  F(g, k.T("#4a3830"), "M-7.4-6V-7.6H7.4V-6Z"); F(g, k.T("#7b5d4a"), "M-7.4-7H6V-7.6H-7.4Z");
  F(g, k.T("#dcf0f6", 0, .3), "M-6.6-7.6V-15C-6.6-23 6.6-23 6.6-15V-7.6Z"); if (o) k.glow(0, -13, 13, "#ffb45e", .62 * o + .06 * o * S(t * 2.3));
  if (o) { O(g, wx, 0, -7.7, 5.8 * o, .9); O(g, wl, 0, -7.7, 5.8 * o, .9); }
  for (const m of [-1, 1]) at(g, m * 2.8, -7.5, m * -(.13 + .1 * o + S(t * .9) * .015 * o), () => {
    g.scale(1.14 + .1 * o, 1.16 - .1 * o);
    F(g, wx, "M-2.7 0C-2.8-2.4-1-2.6-.9-3.8V-5H.9V-3.8C1-2.6 2.8-2.4 2.7 0Z"); if (o) F(g, wl, "M-2.7 0C-2.8-2.4-1-2.6-.9-3.8V-5H.9V-3.8C1-2.6 2.8-2.4 2.7 0Z"); F(g, k.T("#c99a76"), "M.3 0C1.4-1.4 .2-2.6 .1-4.6H.9V-3.8C1-2.6 2.8-2.4 2.7 0Z");
    O(g, wx, 0, -6.7, 1.7, 2.1); if (o) O(g, wl, 0, -6.7, 1.7, 2.1); F(g, k.T(m < 0 ? "#6d4a38" : "#b5683f"), m < 0 ? "M-1.9-6.2C-2.4-9.6 1.8-9.9 1.7-7.6C.6-8-.6-7.8-.8-6.4L-1.2-5.4Z" : "M-1.6-7.4C-1.4-9.8 2.5-9.8 2.2-6.4C2.2-4.8 2.4-3.8 1.7-3.2C.8-4 1.4-6 .8-7.4C0-7.9-.8-7.8-1.6-7.4Z");
  });
  if (o) {
    O(g, wx, 0, -15.2, 1.2 * o, 1.2 * o); O(g, wl, 0, -15.2, 1.2 * o, 1.2 * o); g.strokeStyle = wx; g.lineCap = "round"; g.lineWidth = 1.3; g.beginPath();
    [[-5, 2.6], [-2.6, 1.3], [.2, 3.4], [3, 1.8], [5.2, 3]].forEach(([x, l], i) => { g.moveTo(x, -7.5); g.lineTo(x, -7.3 + l * o * (.82 + .18 * S(t * .8 + i * 2))); }); g.stroke(); g.strokeStyle = wl; g.stroke();
    O(g, hi, -5, -7.5 + 2.4 * o, .35); O(g, hi, .1, -7.3 + 3 * o, .35);
  }
  L(g, k.T("#f4fbfd", 0, .75), .55, "M-6.6-7.8V-15C-6.6-23 6.6-23 6.6-15V-7.8"); L(g, k.T("#ffffff", 0, .85), .8, "M-5-10V-15C-5-17-4-18.4-3-19"); O(g, k.T("#c2973f"), 0, -21.4, .9);
};

// Giorgio by Moroder: a wall of modular synth, its steps locked to the click (113 bpm)
P["song-giorgio"] = (g, k, t, on) => {
  const o = U(on), b = t * 113 / 60, st = Math.floor(b * 2) % 8, cl = o * (1 - b % 1);
  O(g, "rgba(10,20,10,.22)", 0, .4, 11.4, 1.2);
  F(g, k.T("#6a3d22"), "M-10 .4V-25.4H10V.4Z"); F(g, k.T("#a9683a"), "M-10 .4V-25.4H9V-24.4H-8.7V.4Z"); F(g, k.T("#23262c"), "M-8.6-1V-24.3H8.6V-1Z");
  F(g, k.T("#c9ccc8"), "M-8.2-17.4V-24H-3V-17.4ZM-2.6-17.4V-24H2.6V-17.4ZM3-17.4V-24H8.2V-17.4Z"); F(g, k.T("#8d9396"), "M-8.2-10V-17H-.2V-10ZM.2-10V-17H8.2V-10Z"); F(g, k.T("#f0f1ea"), "M-8.2-23.4V-24H-3V-23.4ZM-2.6-23.4V-24H2.6V-23.4ZM3-23.4V-24H8.2V-23.4Z");
  g.fillStyle = k.T("#25282e"); g.beginPath(); for (const x of [-6.9, -4.3, -1.3, 1.3, 4.3, 6.9]) { g.moveTo(x + 1, -21.6); g.arc(x, -21.6, 1, 0, 7); g.moveTo(x + .7, -18.9); g.arc(x, -18.9, .65, 0, 7); } for (const x of [-6.6, -4.2, -1.8, 1.8, 4.2, 6.6]) for (const y of [-15.4, -11.8]) { g.moveTo(x + .65, y); g.arc(x, y, .65, 0, 7); } g.fill();
  L(g, k.T("#ffffff"), .45, "M-6.9-21.6L-7.4-22.3M-4.3-21.6L-3.8-22.3M-1.3-21.6V-22.5M1.3-21.6L.6-22M4.3-21.6L4.9-22.2M6.9-21.6L6.4-22.4");
  L(g, k.T("#e2503f"), .95, "M-6.6-15.4C-6-8.6 1-8.6 1.8-15.4"); L(g, k.T("#f2bd3a"), .95, "M-4.2-18.9C-4-10 4-9 4.2-15.4"); L(g, k.T("#3f9fcf"), .95, "M-1.8-11.8C0-7.4 6-8 6.6-15.4"); L(g, k.T("#58b368"), .95, "M6.9-18.9C9.4-16 8.8-12 4.2-11.8");
  L(g, k.T("#5c3a34"), 1.5, "M-7.35-7.4H-7.3M-5.25-7.4H-5.2M-3.15-7.4H-3.1M-1.05-7.4H-1M1.05-7.4H1.1M3.15-7.4H3.2M5.25-7.4H5.3M7.35-7.4H7.4");
  if (o) { const x = -7.35 + st * 2.1; L(g, k.lit("#e0522e", .5 * o), 1.5, "M-7.35-7.4H-7.3M-5.25-7.4H-5.2M-3.15-7.4H-3.1M-1.05-7.4H-1M1.05-7.4H1.1M3.15-7.4H3.2M5.25-7.4H5.3M7.35-7.4H7.4"); O(g, k.lit("#fff0b8", o), x, -7.4, 1.05); k.glow(x, -7.4, 6, "#ff9a3c", .9 * o); }
  F(g, k.T("#a9683a"), "M-10-5.4H10V-1.4H-10Z"); F(g, k.T("#f4efe2"), "M-8.8-4.8H8.8V-2.2H-8.8Z"); L(g, k.T("#25282e"), .8, "M-7.4-4.6V-3.6M-5.6-4.6V-3.6M-2.8-4.6V-3.6M-1-4.6V-3.6M.8-4.6V-3.6M3.6-4.6V-3.6M5.4-4.6V-3.6M7.6-4.6V-3.6");
  if (o) { O(g, k.lit("#ff4a36", .35 * o + .6 * cl), 0, -16.4, .8); }
  if (k.snow > .3) F(g, k.T("#f4f8fc"), "M-10.4-25C-7-27.4 7-27.2 10.4-25Z");
};

// Lose Yourself to Dance: a square of disco floor, new colours on every beat (100 bpm)
P["song-lose-yourself"] = (g, k, t, on) => {
  const o = U(on), b = t * 100 / 60, n = Math.floor(b), p = 1 - (b % 1) * .45, c = ["#ff4f8b", "#ffc53a", "#38c6e8", "#8a5cf0", "#ff7a34"], d = ["#8a5468", "#94814f", "#4f7f8c", "#685c8a", "#8f6549"];
  O(g, "rgba(10,20,10,.22)", 0, -1.6, 13.6, 4); if (o) k.glow(0, -4, 17, c[n % 5], (.16 + .16 * k.night) * p * o);
  F(g, k.T("#2a2c36"), "M-13-4L0 0L13-4V-2.6L0 1.6L-13-2.6Z"); F(g, k.T("#565a68"), "M-13-4L0 0V1.6L-13-2.6Z"); F(g, k.T("#1d1f28"), "M0-8L13-4L0 0L-13-4Z");
  for (let i = 0; i < 16; i++) {
    const u = i % 4, v = i >> 2, x = (u - v) * 3.25, y = -7 + (u + v), q = (u * 2 + v * 3 + n * (1 + i % 2)) % 5, w = (u + v + n) % 2;
    g.beginPath(); g.moveTo(x, y - .86); g.lineTo(x + 2.8, y); g.lineTo(x, y + .86); g.lineTo(x - 2.8, y); if (o < 1) { g.fillStyle = k.T(d[(u * 2 + v * 3) % 5]); g.fill(); } if (o) { g.fillStyle = k.lit(c[q], o * (w ? p : .7)); g.fill(); }
  }
  if (o) { g.fillStyle = k.lit("#ffffff", .6 * o * p); g.beginPath(); for (let i = 0; i < 16; i++) { const u = i % 4, v = i >> 2, x = (u - v) * 3.25, y = -7.1 + u + v; if ((u + v + n) % 2) { g.moveTo(x + 1.1, y); g.ellipse(x, y, 1.1, .36, 0, 0, 7); } } g.fill(); }
  L(g, k.T("#d5d9e2", 0, .7), .4, "M-13-4L0-8L13-4");
};

// Everything in Its Right Place: an electric piano, one lemon dead centre
P["song-right-place"] = (g, k, t, on) => {
  const o = U(on);
  O(g, "rgba(10,20,10,.2)", 0, .4, 10, 1.1);
  L(g, k.T("#7f878d"), .7, "M-5-7L-6.4 0M5-7L6.4 0"); L(g, k.T("#c7ced2"), .95, "M-8-7L-9.6 .4M8-7L9.6 .4"); L(g, k.T("#7f878d"), .4, "M0-7V-.4"); F(g, k.T("#4b5157"), "M-1.6 .5L-1-.7H1L1.6 .5Z");
  F(g, k.T("#23262b"), "M-10-6.4V-10.4L-8.8-12.6H8.8L10-10.4V-6.4Z"); F(g, k.T("#4a5058"), "M-10-10.4L-8.8-12.6H8.8L10-10.4Z"); F(g, k.T("#868f97"), "M-8.8-12.6H8.8L9-12.1H-9.1Z");
  F(g, k.T("#f6f1e4"), "M-8.8-9.8H8.8V-7.4H-8.8Z"); F(g, k.T("#c9c2b2"), "M-8.8-7.9H8.8V-7.4H-8.8Z"); L(g, k.T("#23262b"), .8, "M-7.6-9.6V-8.9M-6-9.6V-8.9M-3.4-9.6V-8.9M-1.8-9.6V-8.9M-.2-9.6V-8.9M2.4-9.6V-8.9M4-9.6V-8.9M6.6-9.6V-8.9M8-9.6V-8.9"); L(g, k.T("#c7ced2"), .5, "M-9.8-6.5H9.8");
  if (o) { g.lineWidth = .7; for (let i = 0; i < 3; i++) { const u = (t * .28 + i / 3) % 1; g.strokeStyle = k.lit("#ffe88a", .85 * o * (1 - u) * Math.min(1, u * 5)); g.beginPath(); g.ellipse(0, -14.2, 3 + u * 8.6, 2 + u * 4.4, 0, 0, 7); g.stroke(); } k.glow(0, -14.2, 9, "#ffe05a", .5 * o); }
  const y = o ? k.lit("#ffd81f") : k.T("#f7cf1c"); O(g, "rgba(0,0,0,.3)", .3, -12.3, 2.5, .5);
  F(g, k.T("#d79a12"), "M-3.4-14.2C-2.6-14.6-2.4-16.2 0-16.2S2.4-14.8 3.5-14.2C2.6-13.6 2.2-12.2 0-12.2S-2.6-13.8-3.4-14.2Z"); F(g, y, "M-3.4-14.2C-2.6-14.6-2.4-16.2 0-16.2S2.4-14.8 3.5-14.2C1.8-13.4 .6-12.8-.6-12.8S-2.6-13.8-3.4-14.2Z"); O(g, k.lit("#fff6b4", .9), -.9, -15.2, .8, .4, -.3);
};
}
