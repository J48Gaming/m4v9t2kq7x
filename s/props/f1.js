{ // objects for eight of his favourite songs
const C = {}, D = (s) => C[s] || (C[s] = new Path2D(s)), S = Math.sin, A = Math.abs, N = Math.min, X = Math.max, R = Math.PI / 180;
const F = (g, c, s) => { g.fillStyle = c; g.fill(D(s)); };
const L = (g, c, w, s) => { g.lineCap = g.lineJoin = "round"; g.strokeStyle = c; g.lineWidth = w; g.stroke(D(s)); };
const O = (g, c, x, y, a, b, r) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b == null ? a : b, r || 0, 0, 7); g.fill(); };
const at = (g, x, y, r, f, sx, sy) => { g.save(); g.translate(x, y); if (r) g.rotate(r); if (sx != null) g.scale(sx, sy == null ? sx : sy); f(); g.restore(); };

// Highway to Hell: the road runs to a glowing point, low fire on both sides
P["fav-highway"] = (g, k, t) => {
  const y = (s) => 1 - 33 * (1 - s), fl = ["#e0431c", "#ff9a2c", "#ffe58a"].map((c) => k.lit(c));
  k.glow(0, -31, 19, "#ff6a2a", .5 + .12 * S(t * 1.7) + .15 * k.night);
  F(g, k.T("#4a2420"), "M0-33L22 1.4H-22Z"); F(g, k.T("#6d3226"), "M0-33L-15 1.4H-22Z");
  F(g, k.T("#3a3d45"), "M-.5-32.4H.5L14 1.4H-14Z"); F(g, k.T("#50545d"), "M-.5-32.4H0L-4 1.4H-14Z");
  L(g, k.T("#e9dcc0"), .7, "M-.6-31L-12.6 1M.6-31L12.6 1");
  g.fillStyle = k.T("#ffd25a"); for (let i = 0; i < 6; i++) { const z = i * .9 + .9 - (t * .8) % .9 - .35, a = N(1, 1 / (1 + X(0, z))), b = 1 / (1 + X(0, z) + .42); g.beginPath(); g.moveTo(-a, y(a)); g.lineTo(a, y(a)); g.lineTo(b, y(b)); g.lineTo(-b, y(b)); g.fill(); }
  O(g, k.lit("#ffd98a", .9), 0, -32, 2.6, 1.3);
  for (let i = 5; i >= 0; i--) for (let e = -1; e < 2; e += 2) {
    const s = 1 / (1 + i * .36), p = i * 2.1 + e, h = s * (.95 + .2 * S(t * 5.3 + p) + .1 * S(t * 8.7 + p * 2)), w = S(t * 3.1 + p) * .22;
    g.save(); g.transform(s * 1.05, 0, -w * s, h, e * 17.6 * s, y(s) + .2);
    F(g, fl[0], "M-3.6 0C-5-3.6-2.6-5-2.8-8C-1-7-.6-6-.4-4.8C.6-6.8 .6-9.4-.2-12C3-9.6 3.4-6.6 3-4.6C3.8-5 4-6 4-6.8C5.2-4 4.6-1.6 3.4 0Z"); F(g, fl[1], "M-2.6 0C-3.6-2.6-1.8-3.8-1.9-5.4C-.4-4.6-.4-3.4-.2-2.8C1.2-4.6 1.2-6.4 .9-8C2.8-5.8 3.6-2 2.5 0Z"); F(g, fl[2], "M-1.3 0C-1.8-1.6-.4-2.2 .2-4.2C1.4-2.6 1.9-1.2 1.3 0Z"); g.restore(); }
  for (let i = 0; i < 5; i++) { const u = (t * .3 + i * .21) % 1, e = i % 2 ? 1 : -1; O(g, k.lit("#ffb04a", (1 - u) * .9), e * (15 - i * 2 + S(t * 2 + i) * 1.4), -8 - i * 2 - u * 15, .55); }
};
P["fav-highway"].cd = "ac-dc-iron-man-2"; P["fav-highway"].song = /^highway to hell/i;

// The Man Who Sold the World: the old globe still turns, with a price tag on it
const W = [[-165, 65, -95, 72, -60, 50, -82, 28, -98, 17, -110, 25, -125, 45], [-80, 8, -50, 3, -36, -8, -55, -35, -70, -54, -72, -20], [-16, 15, -8, 34, 30, 31, 50, 10, 38, -18, 20, -34, 10, 0], [-8, 38, 5, 60, 40, 70, 100, 76, 175, 66, 140, 48, 120, 28, 105, 8, 95, 20, 80, 9, 68, 24, 45, 14, 35, 34], [114, -22, 130, -12, 145, -15, 152, -30, 135, -34, 116, -34], [-50, 60, -20, 72, -30, 82, -60, 78]];
P["fav-sold-world"] = (g, k, t) => {
  const b = k.T("#c9963c"), bd = k.T("#8a5f20"), bh = k.T("#f4d68c"), w = k.T("#5a3320"), r = 11.4, q = t * 26;
  O(g, "rgba(10,14,20,.25)", 1, .4, 13, 1.5);
  F(g, w, "M-10 .6V-1.6C-10-3.6-4-4-2.4-5.4C-1.4-7-1.4-9-1.2-11H1.2C1.4-9 1.4-7 2.4-5.4C4-4 10-3.6 10-1.6V.6Z"); F(g, k.T("#8a5534"), "M-10-1.6C-10-3.6-4-4-2.4-5.4C-1.4-7-1.4-9-1.2-11H-.2C-.6-7.6-.6-5.4-2.4-3.8C-4-2.6-7-2.4-10-1.6Z"); L(g, b, .8, "M-9.6-.8H9.6M-1.8-7.4H1.8");
  at(g, 0, -24, .41, () => {
    L(g, bd, 1.9, "M0-13.4A13.4 13.4 0 0 1 0 13.4"); L(g, bh, .6, "M.4-13.7A13.7 13.7 0 0 1 9.7-9.7"); L(g, bd, 1.4, "M0-14.4V14.4");
    g.save(); g.beginPath(); g.arc(0, 0, r, 0, 7); g.clip(); g.fillStyle = k.T("#6f9a98"); g.fillRect(-12, -12, 24, 24);
    g.strokeStyle = k.T("#a9c4b4", 0, .5); g.lineWidth = .35; for (let i = 0; i < 6; i++) { const x = S((q + i * 30) % 180 * R - 1.5708) * r; g.beginPath(); g.ellipse(0, 0, A(x), r, 0, x < 0 ? 1.57 : -1.57, x < 0 ? 4.72 : 1.57); g.stroke(); } L(g, k.T("#a9c4b4", 0, .5), .35, "M-12 0H12M-12-5.7H12M-12 5.7H12");
    const c = k.T("#d9b26a"), e = k.T("#94692f"); for (const p of W) { let v = 0; g.beginPath(); for (let i = 0; i < p.length; i += 2) { const o = (p[i] + q) * R, a = p[i + 1] * R; let x = S(o) * Math.cos(a) * r, y = -S(a) * r; if (Math.cos(o) > 0) v = 1; else { const m = r * 1.04 / Math.hypot(x, y); x *= m; y *= m; } i ? g.lineTo(x, y) : g.moveTo(x, y); } if (!v) continue; g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = e; g.lineWidth = .45; g.stroke(); }
    g.restore(); O(g, b, 0, -13.6, 1.3); O(g, b, 0, 13.6, 1.3); });
  at(g, 0, -24, 0, () => { F(g, "rgba(30,20,30,.3)", "M8-8.1A11.4 11.4 0 0 1-8.1 8A14 14 0 0 0 8-8.1Z"); O(g, "rgba(255,248,220,.3)", -4.6, -5.6, 4, 2.4, -.8); });
  at(g, 12.2, -18.6, S(t * 1.9) * .3, () => { L(g, k.T("#efe2c4"), .6, "M0 0L0 5.4"); F(g, k.T("#c9ab74"), "M-2.9 7.4L-.6 4.6H1.6L3.9 7.4V16.2H-2.9Z"); F(g, k.T("#fbf0d2"), "M-3.4 7.2L-1 4.4H1L3.4 7.2V15.8H-3.4Z"); O(g, k.T("#a5402c"), 0, 6.5, .95); L(g, k.T("#c8563c"), .6, "M-2.4 8.8H2.4M-2.4 14.6H2.4"); });
  if (k.snow > .3) F(g, k.T("#f4f8fc"), "M-3-35.2C0-37 7-36.6 9-32.6C5-34.4 1-35-3-35.2Z");
};
P["fav-sold-world"].cd = "nirvana-mtv-unplugged-in-new-york"; P["fav-sold-world"].song = /^the man who sold the world/i;

// Wind of Change: the wall is open, two doves go through, a candle for the night
P["fav-wind-of-change"] = (g, k, t) => {
  const c = k.T("#a3a5a2"), d = k.T("#72767a"), h = k.T("#c9c9c2"), f = .85 + .15 * S(t * 6.3) * S(t * 2.1), s = S(t * 1.3) * .6;
  O(g, "rgba(10,14,20,.25)", 0, .5, 22, 1.3);
  F(g, c, "M-22 .6V-25H-9L-7.4-21.6L-9.4-19L-6.4-15.4L-8-12L-4.6-8.6L-5.4-5L-3 .6Z"); F(g, d, "M-9-25H-7.4L-5.6-21.6L-7.6-19L-4.6-15.4L-6.2-12L-2.8-8.6L-3.6-5L-1.4 .6H-3L-5.4-5L-4.6-8.6L-8-12L-6.4-15.4L-9.4-19L-7.4-21.6Z");
  F(g, c, "M22 .6V-25H11.6L9-22L10.6-18.4L7.6-15L9-11L6.4-7L8 .6Z"); F(g, d, "M22 .6V-25H20.4V.6Z");
  F(g, k.T("#4f8fa8", 0, .8), "M-22-17C-19-19-16-14-13-16.4C-12-13-14-9-17-9.6C-19-8-21-10-22-9.4Z"); F(g, k.T("#d2644a", 0, .8), "M-20-8C-17-10-13-9-12-5.4C-14-3-18-3-20-4.6Z"); F(g, k.T("#e2b04c", 0, .8), "M13-19C16-21 19-18 20.4-19V-12C18-10 14-12 12.6-14.6Z"); F(g, k.T("#7a9a5c", 0, .8), "M11-7C14-10 18-9 20.4-7.4V-3C17-1.6 13-2 11-4Z");
  L(g, d, .5, "M-15-24V-20.4L-13.6-18M15-24L14-21M-22-2.4H-5M8.4-2.4H20"); L(g, k.T("#7d4a34"), .7, "M-7-20.4L-3.6-21.4M-5-13.6L-1.6-13M8.6-16.6L5-17.4M7.8-9L4.4-8");
  F(g, d, "M-22-23.6V-26C-22-28.4-8.6-28.4-7.6-26V-23.6ZM22-23.6V-26C22-28.4 12-28.4 11-26V-23.6Z"); F(g, k.snow > .3 ? k.T("#f4f8fc") : h, "M-22-26C-22-28.6-8.6-28.6-7.6-26ZM22-26C22-28.6 12-28.6 11-26Z"); L(g, h, .7, "M-21.6-22V0M11.8-22L10-19");
  F(g, d, "M-9 .8L-7.4-2L-4-1.4L-3 .8ZM7 .8L9-1.8L12.4-.8L13 .8Z"); F(g, h, "M-9 .8L-7.4-2L-5.4-1.6L-7 .8ZM7 .8L9-1.8L10-1.4L9 .8Z");
  k.glow(1.6, -6.4, 13, "#ffb658", (.42 + .25 * k.night) * f); F(g, k.T("#f6ecd4"), "M.2 .8V-4.4H3V.8Z"); F(g, k.T("#d4c19c"), "M2 .8V-4.4H3V.8Z"); at(g, 1.6, -4.6, s * .25, () => { F(g, k.lit("#ffae3a"), "M0 .4C-1.9-.8-1.1-2.8 0-5C1.1-2.8 1.9-.8 0 .4Z"); F(g, k.lit("#fff4c6"), "M0 .2C-.9-.6-.5-1.7 0-2.8C.5-1.7 .9-.6 0 .2Z"); });
  for (let i = 0; i < 2; i++) { const u = (t * .11 + .2 + i * .5) % 1, z = .55 + u * .5, w = S(t * 9 + i * 2), e = i ? -1 : 1;
    g.save(); g.globalAlpha *= X(0, N(1, u * 7, (1 - u) * 7)); at(g, e * (-3 + u * 17) + 1, -13 - u * 21 + w * .5, -.3 * e, () => {
      at(g, .6, -.8, .3, () => F(g, k.T("#c3cedb"), "M1.6 0C1.6-4-1-7.6-5-9C-4.4-6-4-3-2.2 0Z"), 1, w * .8 + .1); F(g, k.T("#fbfcff"), "M-4.4 .8C-3-1.6 1-2.4 3-1.8C3.6-3.2 5.6-3 5.8-1.6L6.8-1.1L5.6-.7C4.2 1.9-.6 2.5-3 1.4L-7.6 2.8L-7.8 .2Z"); F(g, k.T("#c9d6e4"), "M5.4 .1C3.4 2.1-.6 2.5-3 1.4L-7.6 2.8L-7.7 1.6C-3 .6 2 1.4 5.4 .1Z");
      at(g, 0, -.6, 0, () => F(g, k.T("#ffffff"), "M2 0C2.2-5-1-8.6-6-10C-5.6-6.6-5-3-2.6 .2Z"), 1, w * .85 + .12); O(g, k.T("#e29a4a"), 6.4, -1.1, .6, .35); }, z * e, z); g.restore(); }
};
P["fav-wind-of-change"].cd = "scorpions-scorpions-1998-compilation"; P["fav-wind-of-change"].song = /^winds? of change/i;

// Talking to the Moon: a chair on the roof and a tin-can line to the moon
P["fav-talking-moon"] = (g, k, t) => {
  const w = k.T("#8a4f2e"), wh = k.T("#c98850"), m = S(t * .7) * .7, mx = 15.4, my = -33.4 + m, a = S(t * 1.5) * 2.6 + S(t * 2.7) * .8, x0 = -8.6, y0 = -21.6, cx = 4, cy = -16.5 + a, tin = k.T("#b9c2c8"), td = k.T("#7f8a92");
  k.glow(mx, my, 17, "#fff0b8", .4 + .2 * k.night + .06 * S(t * 1.1));
  F(g, k.T("#8f4c3c"), "M-20 .8V-11H14V.8Z"); F(g, k.T("#6c372e"), "M8 .8V-11H14V.8Z"); L(g, k.T("#b06a54"), .4, "M-19-8.4H-13M-10-6H-5M-19-3.6H-14M0-8.4H5M2-3.4H7M-7-1.4H-2M-17-1H-12");
  F(g, k.T("#4a2a28"), "M-12.4-8H-6.6V-1.6H-12.4Z"); F(g, k.lit("#ffcf7a", .35 + .6 * k.night), "M-11.8-7.4H-7.2V-2.2H-11.8Z"); L(g, k.T("#4a2a28"), .6, "M-9.5-7.6V-2M-12-4.8H-7");
  F(g, k.T("#5c4a48"), "M-22-11H16V-9.4H-22Z"); F(g, k.T("#cdb9a2"), "M-22-13.2H16V-11H-22Z"); F(g, k.snow > .3 ? k.T("#f4f8fc") : k.T("#ecdcc4"), "M-22-13.6H16V-12.6H-22Z");
  g.translate(-3.6, 0); L(g, k.T("#5f3420"), 1.2, "M-13.6-19.6V-13.6M-6.4-19.6V-13.6"); L(g, w, 1.4, "M-15.4-31L-15-13.6M-8-19.4L-7.6-13.6"); L(g, w, 1.1, "M-15.4-29.6H-12.6M-15.2-26.6H-12.4M-15.2-23.6H-12.4M-14.8-16.4H-7.8"); L(g, k.T("#5f3420"), 1.1, "M-12.6-30.6L-12.4-20"); L(g, wh, .5, "M-15.8-30.6L-15.4-14");
  F(g, w, "M-15.8-20.6L-13.4-21.8H-5.6L-7-18.8H-15.8Z"); F(g, wh, "M-15.8-20.6L-13.4-21.8H-5.6L-7-20.2H-15.8Z"); g.translate(3.6, 0);
  O(g, k.lit("#fff3c4"), mx, my, 5.6); O(g, k.lit("#ffe39a", .7), mx + 1.2, my + 1, 4); O(g, k.lit("#fff9e0"), mx - 1, my - 1, 4); O(g, k.lit("#ecca80", .75), mx + 2, my - 1.4, 1.1); O(g, k.lit("#ecca80", .7), mx - .8, my + 2.2, 1.3, 1); O(g, k.lit("#ecca80", .6), mx - 2.4, my - 1.8, .8);
  const ex = mx - 5.6, ey = my + 4.6; g.strokeStyle = k.lt ? k.T("#9a7f58") : k.T("#f6ead0"); g.lineWidth = .7; g.beginPath(); g.moveTo(x0 + 1, y0 - 1.4); g.quadraticCurveTo(cx, cy, ex, ey); g.stroke();
  const can = "M-1.9-2.3C-1-2.9 1-2.9 1.9-2.3V2.3C1 2.9-1 2.9-1.9 2.3Z"; at(g, x0 - 2.4, y0 - 2.6, 1.9, () => { F(g, tin, can); F(g, td, "M.6-2.7L1.9-2.3V2.3L.6 2.7Z"); L(g, td, .35, "M-1.8-.8H1.8M-1.8 .8H1.8"); O(g, k.T("#e8eef0"), 0, -2.3, 1.9, .7); }, 1.15); at(g, ex + .7, ey - .7, .8, () => { F(g, tin, can); F(g, td, "M.6-2.7L1.9-2.3V2.3L.6 2.7Z"); O(g, k.T("#e8eef0"), 0, -2.3, 1.9, .7); }, .72);
  for (let i = 0; i < 2; i++) { const u = (t * .4 + i * .5) % 1, v = 1 - u; O(g, k.lit("#ffe07a", S(u * 3.14) * .95), v * v * (x0 + 1) + 2 * u * v * cx + u * u * ex, v * v * (y0 - 1.4) + 2 * u * v * cy + u * u * ey, .95); }
};
P["fav-talking-moon"].cd = "bruno-mars-doo-wops-hooligans"; P["fav-talking-moon"].song = /^talking to the moon/i;

// Plug In Baby: a silver guitar wired straight into the power
P["fav-plug-in"] = (g, k, t) => {
  const p = .5 + .5 * S(t * 4), d = k.T("#25272d"), s = k.T("#b4bdc8"), sd = k.T("#6d7784"), sh = k.T("#eef4fa"), B = "M0 0C-6.4 .4-9-3-7.8-7C-7.2-9-5.6-9.6-5.8-11.4C-6-13.6-8-15.4-6.6-17.6C-5.4-18.4-3-16.6-2-14.4H2C2.8-16 4.8-17.6 6-16.6C7-15 5.4-13.4 5.4-11.4C5.4-9.6 7.2-9 7.8-7C9-3 6.4 .4 0 0Z";
  O(g, "rgba(10,14,20,.25)", -4, .5, 15, 1.4); k.glow(16, -9.4, 15, "#5fd0ff", .3 + .35 * p);
  L(g, d, 1.4, "M-8-9L-15 .4M-8-9L-1 .4M-8-22V-4M-13.4-4.2L-15-5.4M-2.6-4.2L-1-5.4");
  at(g, -8, -3, .06 + S(t * 1.2) * .012, () => {
    F(g, sd, B); at(g, -.5, -.6, 0, () => { g.scale(.92, .94); F(g, s, B); }); F(g, sh, "M-7-6.4C-6.4-8.6-4.8-9.4-5-11.4C-5.2-13.4-7-15.2-6-16.8C-4.4-16.4-3.2-14.4-3-12C-3-9-5-7-5.4-3C-6.8-3.8-7.2-5-7-6.4Z"); F(g, k.T("#ffffff", 0, .55), "M1-1.4L5.6-9.6L6.6-7.4L3.4-1.8Z");
    F(g, k.T("#54301f"), "M-1.2-11H1.2L.9-32H-.9Z"); L(g, k.T("#d8dbe0"), .45, "M-.8-14H.8M-.8-17H.8M-.8-20H.8M-.8-23H.8M-.8-26H.8M-.8-29H.8"); F(g, s, "M-1-31.6L-1.8-36.4L2-37.6L1-31.6Z"); F(g, sh, "M-1-31.6L-1.8-36.4L-.2-36.9L0-31.6Z"); L(g, d, 1.1, "M-2.4-33.4h.01M-2.6-35.2h.01M2.2-33.6h.01M2.4-35.6h.01");
    F(g, d, "M-2.6-10.8H2.6V-9H-2.6ZM-2.6-6.8H2.6V-5H-2.6Z"); F(g, d, "M-2.2-3.6H2.2V-2.4H-2.2Z"); L(g, sh, .3, "M-.5-3V-31M.5-3V-31"); O(g, d, 4.4, -4.6, .8); O(g, d, 5.2, -6.8, .8); O(g, k.lit("#6fd8ff", .5 + .5 * p), -4.6, -4.8, .7); });
  const c = "M-1.6-4.6C2-3.6 1.6 .4 5 .2C9 0 7.6-3.8 4.8-2.6C2.6-1.2 7.6 1.4 11 .2C14.6-1 12-5 16-5.4"; L(g, k.lt ? k.T("#3a4a60") : k.T("#17191f"), 1.5, c);
  g.save(); g.setLineDash([2.4, 6.6]); g.lineDashOffset = (t * 9) % 9; L(g, k.lit("#7fe0ff", .95), .9, c); g.restore();
  F(g, sd, "M14.6 .8V-4H17.6V.8Z"); F(g, sd, "M10.6-15.6C10.6-16.4 11-16.8 11.8-16.8H20.6C21.4-16.8 21.8-16.4 21.8-15.6V-4.8C21.8-4 21.4-3.6 20.6-3.6H11.8C11-3.6 10.6-4 10.6-4.8Z"); F(g, k.T("#f1f3f2"), "M10.6-15.6C10.6-16.4 11-16.8 11.8-16.8H20C20.6-16.8 21-16.4 21-15.6V-5.4C21-4.8 20.6-4.4 20-4.4H11.8C11-4.4 10.6-4.8 10.6-5.4Z");
  F(g, k.T("#c9d0d4"), "M12.4-15.4H16.2V-13.8H12.4Z"); F(g, k.T("#ffffff"), "M14.4-15.4H16.2V-13.8H14.4Z"); O(g, k.lit("#58d0ff", .5 + .5 * p), 19, -14.6, .9);
  O(g, k.lit("#58c8ff", .45 + .55 * p), 15.8, -8.9, 4.2); O(g, k.T("#dfe5e8"), 15.8, -8.9, 3.2); F(g, d, "M13.4-10.6H18.2V-7.4L16.8-5.6V-4H14.8V-5.6L13.4-7.4Z"); F(g, sd, "M13.4-10.6H18.2V-9.8H13.4Z");
  g.globalAlpha *= X(0, S(t * 4 - .6)); L(g, k.lit("#dff8ff"), .8, "M10-10.4L8.4-11.6L8.6-13L6.4-14.4M10-7.4L8-7.8L7-9.4M15-17.6L15.6-19.2L14.6-20L15.4-22"); if (k.snow > .3) { g.globalAlpha = 1; F(g, k.T("#f4f8fc"), "M10.6-16.4C13-18 19-18 21.4-16.4Z"); }
};
P["fav-plug-in"].cd = "muse-origin-of-symmetry"; P["fav-plug-in"].song = /^plug.?in baby/i;

// Motion Picture Soundtrack: an old projector running to the end of the film
P["fav-motion-picture"] = (g, k, t) => {
  const d = k.T("#23272b"), b = k.T("#5a6a66"), bd = k.T("#3a4644"), bh = k.T("#8ea39b"), f = .88 + .08 * S(t * 11) + .04 * S(t * 17), q = g.createLinearGradient(3, 0, 22, 0);
  q.addColorStop(0, k.lit("#fff2c4", .75 * f)); q.addColorStop(.6, k.lit("#ffe9ac", .32 * f)); q.addColorStop(1, k.lit("#ffe9ac", 0)); F(g, q, "M3-19.6L22-29V-6L3-16.4Z"); k.glow(4, -18, 10, "#ffe6a0", .5 * f);
  O(g, "rgba(10,14,20,.25)", -8, .5, 13, 1.4); L(g, d, 1.5, "M-9-10L-17 .4M-9-10L-1 .4M-9-10V.2"); L(g, k.T("#7b6a52"), .5, "M-9.4-10L-17.2-.2M-14-3.6H-4");
  F(g, bd, "M-17-23.4H-2.4C-1.6-23.4-1-22.8-1-22V-11.4C-1-10.4-1.6-10-2.4-10H-17C-18-10-18.6-10.4-18.6-11.4V-22C-18.6-22.8-18-23.4-17-23.4Z"); F(g, b, "M-17-23.4H-3.4V-11.4H-18.6V-22C-18.6-22.8-18-23.4-17-23.4Z"); L(g, bh, .7, "M-18-12V-22.8H-4");
  F(g, d, "M-1-20.6H2V-21.2H4V-14.8H2V-15.4H-1Z"); L(g, k.T("#c9a24e"), .8, "M2-21V-15"); O(g, k.lit("#fffbe6"), 4, -18, .9, 2.8);
  L(g, d, 1.3, "M-15-23L-14.6-31M-5-23L-2.6-30.6"); L(g, k.T("#a37b4c"), .8, "M-20.4-31C-20-26-16-25-12.4-22.6L-9.4-20.6V-16M-9.4-20.6C-7-22 2-24 3.4-29");
  [[-14, -31.4, 6.8, 1], [-2, -31.6, 5.8, 1.25]].forEach(([x, y, r, v]) => at(g, x, y, t * 1.5 * v, () => { O(g, d, 0, 0, r); O(g, k.T("#aeb9b8"), 0, 0, r - .7); O(g, k.T("#6b4b34"), 0, 0, r * .74); O(g, k.T("#aeb9b8"), 0, 0, r * .4); g.strokeStyle = k.T("#d3dcda"); g.lineWidth = 1.5; g.beginPath(); for (let i = 0; i < 3; i++) { const c = Math.cos(i * 2.094) * (r - .8), s = S(i * 2.094) * (r - .8); g.moveTo(0, 0); g.lineTo(c, s); } g.stroke(); O(g, d, 0, 0, 1.1); }));
  O(g, d, -9.4, -16.6, 3); at(g, -9.4, -16.6, t * 3, () => { O(g, bh, 0, 0, 2.3); L(g, d, .8, "M-1.8 0H1.8M0-1.8V1.8"); }); L(g, d, .7, "M-17-20H-14.4M-17-18.4H-14.4M-17-16.8H-14.4"); O(g, k.lit("#ff8a4a"), -15.6, -13.6, .7); O(g, k.T("#c9a24e"), -5.4, -13.4, .8);
  for (let i = 0; i < 9; i++) { const u = (t * .05 + i * .11) % 1, x = 5 + u * 16; O(g, k.lit("#fffdf0", S(u * 3.14) * .95), x, -18 + S(i * 2.3 + t * .5) * (1 + u * 8), .45 + (i % 3) * .12); }
};
P["fav-motion-picture"].cd = "radiohead-kid-a"; P["fav-motion-picture"].song = /^motion picture soundtrack/i;

// Breakin' Dishes: she is up all night, one plate after another
P["fav-dishes"] = (g, k, t) => {
  const e = k.T("#f7f3ea"), m = k.T("#a9b2bd"), u = (t * .3) % 1, n = 11, H = [k.T("#4f86b8"), k.T("#d9604a"), k.T("#e0a83e")], wx = (i) => (S(t * 2.1 + i * .12) * .042 + S(t * 3.3 + i * .2) * .012) * i * i - 5, y = (i) => -1.2 - i * 2.75;
  const m2 = k.T("#7f8996"), m3 = k.T("#d5dae0"), pl = (i) => { O(g, m2, 0, .75, 9.8, 2); O(g, e, 0, -.2, 10, 2); if (i < n - 1) return L(g, H[i % 3], .55, "M-9.4 .5C-6 2 6 2 9.4 .5"); O(g, H[i % 3], 0, -.2, 8.6, 1.55); O(g, e, 0, -.15, 7.6, 1.25); O(g, m3, .5, .05, 5.4, .8); };
  O(g, "rgba(10,14,20,.28)", -3, .7, 13, 1.5);
  for (let i = 0; i < n; i++) at(g, wx(i), y(i), S(t * 2.1 + i * .12) * .006 * i, () => pl(i));
  const x1 = wx(n), y1 = y(n); // the top plate: lands, waits, slides off, falls and breaks
  if (u < .5) { g.save(); g.globalAlpha *= N(1, u * 12); const s = X(0, (u - .34) / .16); at(g, x1 + s * s * 9, y1 - X(0, .1 - u) * 26 + s * s * .8, s * s * .42 + S(t * 9) * .02, () => pl(n)); g.restore(); }
  else if (u < .68) { const v = (u - .5) / .18; at(g, x1 * (1 - v) + 9 + v * 5.4, y1 + .8 + v * v * (-y1 - 3), .42 + v * 1.5, () => pl(n)); }
  else { const v = (u - .68) / .32, o = 1 - (1 - v) * (1 - v); g.save(); g.globalAlpha *= N(1, (1 - v) * 2.4); for (let i = 0; i < 7; i++) { const a = (i - 3) / 3, h = X(0, S(N(1, v * 2.4) * 3.14)) * (5 + (i * 5 % 4) * 1.6); at(g, 14 + a * o * 7.6, -.4 - h, i * 1.9 + a * o * 4, () => { F(g, m, "M-2 .9L.2-1.7L2.4 .3L.6 1.5Z"); F(g, e, "M-2 .4L.2-2.1L2.4-.2L.6 1Z"); L(g, H[n % 3], .6, "M-1.6 .1L.2-1.7"); }); } if (v < .3) { g.strokeStyle = k.T("#fff6dc", 0, 1 - v * 3.3); g.lineWidth = .8; g.beginPath(); for (let i = 0; i < 5; i++) { const a = -.4 - i * .58, c = Math.cos(a), s = S(a); g.moveTo(14 + c * (3 + v * 12), -1 + s * (3 + v * 12)); g.lineTo(14 + c * (5 + v * 18), -1 + s * (5 + v * 18)); } g.stroke(); } g.restore(); }
  F(g, m, "M7 .9L8.6-.8L10.4 .4L9.6 1.2ZM17.6 1L18.6-.4L20.4 .9Z"); F(g, e, "M7 .6L8.6-1.1L10.4 .1L9.4 .7ZM17.6 .7L18.6-.7L20.4 .6Z");
};
P["fav-dishes"].cd = "rihanna-good-girl-gone-bad-reloaded"; P["fav-dishes"].song = /^breakin.? dishes/i;

// Don't Stop the Music: a big boombox that keeps the floor going
P["fav-music"] = (g, k, t) => {
  const b = Math.pow(1 - (t * 2.04) % 1, 2), d = k.T("#22242c"), s = k.T("#c2c9d2"), sd = k.T("#7e8793"), sh = k.T("#eff4f8"), p = k.T("#c23a6a");
  O(g, "rgba(10,14,20,.3)", 1, .6, 22, 1.5); k.glow(0, -13, 26, "#ff4fa0", .1 + .22 * b + .1 * k.night);
  L(g, sd, .8, "M14-25L20.4-38"); O(g, sh, 20.4, -38, .9); L(g, d, 2.4, "M-13-24V-30C-13-31.4-12.4-32-11-32H11C12.4-32 13-31.4 13-30V-24"); L(g, sd, .7, "M-13.4-25V-30C-13.4-32-12.4-32.6-11-32.6H10");
  at(g, 0, .4, 0, () => {
    F(g, sd, "M-20-25H20C21.4-25 22-24.4 22-23V-1.6C22-.4 21.4 0 20 0H-20C-21.4 0-22-.4-22-1.6V-23C-22-24.4-21.4-25-20-25Z"); F(g, s, "M-20-25H20C21-25 21.4-24.4 21.4-23V-2.4C21.4-1.4 21-1 20-1H-20C-21.4-1-22-1.4-22-2.4V-23C-22-24.4-21.4-25-20-25Z"); F(g, k.snow > .3 ? k.T("#f4f8fc") : sh, "M-20-25H20C21-25 21.4-24.6 21.4-23.8H-22C-22-24.6-21.4-25-20-25Z"); F(g, p, "M-22-18.4H21.4V-17.4H-22Z");
    F(g, d, "M-7-23H7V-19.4H-7Z"); for (let i = 0; i < 9; i++) { const v = A(S(t * (2.6 + i % 3) + i * 1.7)) * .55 + b * .45, h = Math.ceil(v * 4); for (let j = 0; j < h; j++) { g.fillStyle = k.lit(j > 2 ? "#ff5a4a" : j > 1 ? "#ffc84a" : "#5fe88a"); g.fillRect(-6.4 + i * 1.44, -20.3 - j * .8, 1.1, .6); } }
    O(g, d, -17.8, -21.2, 1.7); O(g, sh, -18, -21.4, 1.1); O(g, d, -13, -21.2, 1.7); O(g, sh, -13.2, -21.4, 1.1); F(g, d, "M10-22.4H20V-20H10Z"); L(g, k.lit("#ff8a4a"), .6, "M15-22.2V-20.2"); L(g, sh, .3, "M11-20.6V-21.4M13-20.6V-21.4M17-20.6V-21.4M19-20.6V-21.4");
    for (const x of [-13.4, 12.8]) { O(g, sd, x, -9.2, 7.9); O(g, sh, x - .2, -9.4, 7.5); O(g, d, x, -9.2, 6.9); const r = 5.6 + b * .7; O(g, k.T("#4a4e5a"), x, -9.2, r); O(g, k.T("#343843"), x + .3, -8.9, r - 1.1); O(g, k.lit("#ff5fa8", .25 + .6 * b), x, -9.2, 2.9 + b * .6); O(g, d, x, -9.2, 2.1 + b * .5); O(g, k.T("#8b92a0"), x - .7, -10, .8); }
    F(g, d, "M-5-15.6H4.4V-6.6H-5Z"); F(g, k.T("#e8b04a"), "M-4-14.4H3.4V-8.4H-4Z"); F(g, k.T("#fff0c8"), "M-4-14.4H3.4V-12.8H-4Z"); for (const x of [-2.2, 1.6]) at(g, x, -10.8, t * 2.4, () => { O(g, d, 0, 0, 1.4); L(g, sh, .5, "M-1 0H1M0-1V1"); }); L(g, d, 1.4, "M-4.2-4H-3M-1.4-4H-.2M1.4-4H2.6"); L(g, p, 1.4, "M4-4h.01"); }, 1 + b * .012, 1 + b * .03);
  g.lineWidth = .9; for (let e = -1; e < 2; e += 2) { const u = (t * 1.02 + (e > 0 ? .5 : 0)) % 1; g.strokeStyle = k.lit("#ff7fb8", (1 - u) * .8); g.beginPath(); g.arc(e * 13, -26 - u * 9, 1.6 + u * 2.6, 3.6, 5.8); g.stroke(); }
};
P["fav-music"].cd = "rihanna-good-girl-gone-bad-reloaded"; P["fav-music"].song = /^don.?t stop the music/i;
}
