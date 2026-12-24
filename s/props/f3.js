{ // objects for his favourite songs, part 3
const C = {}, D = (s) => C[s] || (C[s] = new Path2D(s)), S = Math.sin, PI = Math.PI, cl = (x) => Math.max(0, Math.min(1, x)), ez = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
const F = (g, c, s) => { g.fillStyle = c; g.fill(D(s)); };
const L = (g, c, w, s) => { g.lineCap = g.lineJoin = "round"; g.strokeStyle = c; g.lineWidth = w; g.stroke(D(s)); };
const O = (g, c, x, y, a, b, r) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b == null ? a : b, r || 0, 0, 7); g.fill(); };
const R = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const at = (g, x, y, r, f) => { g.save(); g.translate(x, y); g.rotate(r); f(); g.restore(); };
const conf = (g, k, t, cs, n, top, sp) => { for (let i = 0; i < n; i++) { const u = (t * sp + i * .382) % 1, x = ((i * 13.7) % 42) - 21 + S(t * .9 + i * 2) * 1.8; g.globalAlpha = cl(S(u * PI) * 2.4); at(g, x, top * (1 - u), t * .8 + i, () => R(g, cs[i % cs.length], -.9, -.6 * Math.abs(S(t * 2 + i)) - .15, 1.8, 1.2 * Math.abs(S(t * 2 + i)) + .3)); } g.globalAlpha = 1; };

// Paint the Town Blue: a fresh blue splash that grows and runs down a low wall, spray cans beside it
P["fav-paint-blue"] = (g, k, t) => {
  const u = (t / 9) % 1, a = ez(u / .16) * (1 - ez((u - .9) / .1)), s = .25 + .75 * ez(u / .16), b = k.lit("#2f8dff"), m = k.T("#8a7568");
  O(g, "rgba(10,20,40,.25)", 0, .5, 21, 1.4); F(g, k.T("#b98f78"), "M-21-27H18V.4H-21Z"); F(g, k.T("#93695a"), "M15-27H18V.4H15Z");
  L(g, m, .5, "M-21-22.5H18M-21-18H18M-21-13.5H18M-21-9H18M-21-4.5H18M-14-27V-22.5M-4-27V-22.5M6-27V-22.5M-18-22.5V-18M-9-22.5V-18M1-22.5V-18M11-22.5V-18M-14-18V-13.5M-4-18V-13.5M6-18V-13.5M-18-13.5V-9M-9-13.5V-9M1-13.5V-9M11-13.5V-9M-14-9V-4.5M-4-9V-4.5M6-9V-4.5M-18-4.5V0M-9-4.5V0M1-4.5V0");
  F(g, k.T("#dcc4ae"), "M-22-29.4H19V-26.6H-22Z"); F(g, k.T("#a98c79"), "M-22-27.2H19V-26.4H-22Z"); if (k.snow > .3) F(g, k.T("#f4f8fc"), "M-22-29.2C-14-31.6 12-31.4 19-29.2Z");
  g.save(); g.globalAlpha = a; k.glow(-4, -16, 19, "#2f8dff", .28 + .25 * k.night);
  [-11.5, -7, -2.6, 1.6, 5].forEach((x, i) => { const l = ez((u - .12 - i * .03) / .62) * [8, 12.6, 9, 13.4, 6.6][i]; R(g, b, x - .8, -15, 1.6, l + 2); O(g, b, x, -13 + l, 1.15, 1.5); });
  at(g, -3.6, -17, 0, () => { g.scale(s, s); F(g, k.lit("#1767d8"), "M-11 3C-14 2-13-2-10-2C-14-5-11-9-7-6C-7-10-2-10.6-1-7C1-11 6-10 5-6C9-8 12-4 9-2C13-1 12 3.6 8 3.4C7 7-6 7.4-11 3Z"); F(g, b, "M-10 2C-12 1-11-2-8-2C-11-5-9-7.6-6-5C-6-8.6-2-9-1-5.6C1-9 5-8 4-5C8-6.4 10-3.6 8-1.6C10-1 10 2 7 2C5 5-5 5.6-10 2Z"); O(g, k.lit("#9fd0ff"), -3.6, -3, 2.8, 1, -.4); O(g, b, -14.4, -5, 1.1); O(g, b, 13.4, -6, 1.3); O(g, b, -9, -9, .8); O(g, b, 9.6, -8.4, .7); }); g.restore();
  const can = (x, y, c, d) => { F(g, k.T("#e9edf0"), `M${x - 1.2}${y - 13}h2.4v2h-2.4Z`); F(g, k.T("#aab4ba"), `M${x - 3}${y - 9}C${x - 3} ${y - 11.4} ${x + 3} ${y - 11.4} ${x + 3} ${y - 9}Z`); R(g, c, x - 3, y - 9, 6, 9); R(g, d, x + 1.2, y - 9, 1.8, 9); R(g, k.T("#f4f7f8", 0, .7), x - 2.2, y - 8.6, .8, 8); R(g, k.T("#cfd6da"), x - 3, y - .9, 6, .9); };
  can(12, 0, k.T("#e8527c"), k.T("#b0345a")); can(18.6, .8, k.T("#2f7fe8"), k.T("#1c56ae")); O(g, k.T("#2466c8"), -5, .4, 8 * a, .9);
};
P["fav-paint-blue"].cd = "arcane-league-of-legends-season-2-soundtrack"; P["fav-paint-blue"].song = /^paint the town blue/i;

// Around the World: the round stepped stage of the video, coloured discs behind it, lights chasing round
P["fav-around-world"] = (g, k, t) => {
  const co = ["#ff5a5a", "#ffb53a", "#58d86a", "#4ab4ff", "#c46aff"], c5 = co.map((c) => k.lit(c)), st = [[21, 0], [15.6, -5], [10, -10]];
  O(g, "rgba(10,14,30,.3)", 0, .8, 22, 3); k.glow(0, -20, 24, co[Math.floor(t * .8) % 5], .2 + .2 * k.night);
  F(g, k.T("#23283c"), "M-17-6V-32C-17-37-13-39.6-8-39.6H8C13-39.6 17-37 17-32V-6Z"); F(g, k.T("#3b4260"), "M-17-6V-32C-17-37-13-39.6-8-39.6H8C13-39.6 17-37 17-32H15.8C15.8-36 12.6-38.4 8-38.4H-8C-12.6-38.4-15.8-36-15.8-32V-6Z");
  for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) { const w = .5 + .5 * S(t * 3.2 - (Math.abs(i - 2) + r) * 1.1), x = (i - 2) * 6, y = -34.6 + r * 6; g.globalAlpha = .32 + .62 * w; O(g, c5[(i + r * 2) % 5], x, y, 1.7 + .7 * w); } g.globalAlpha = 1;
  st.forEach(([r, y], j) => { const h = r * .2, q = j * .4; g.fillStyle = k.T(["#8c93ad", "#a2a9c0", "#b9c0d4"][j]); g.beginPath(); g.ellipse(0, y - 1.6, r, h, 0, 0, PI); g.lineTo(-r, y - 5); g.ellipse(0, y - 5, r, h, 0, PI, 0, true); g.lineTo(r, y - 1.6); g.fill();
    O(g, k.T("#dfe4f0"), 0, y - 5, r, h); O(g, k.T(["#4c5474", "#5a6284", "#e9ecf5"][j]), 0, y - 5, r - 1, h - .3);
    const n = 8 - j * 2; for (let i = 0; i < n; i++) { const a = PI * (i + .5) / n, v = cl(S(t * 4 * (j % 2 ? -1 : 1) + a * 2 + q)); g.globalAlpha = .35 + .65 * v; O(g, c5[(i + j) % 5], Math.cos(a) * r * .96, y - 3.2 + S(a) * h, 1 + .5 * v); } g.globalAlpha = 1; });
  const a = t * 1.6; for (let i = 0; i < 5; i++) O(g, c5[i], Math.cos(a + i * 1.257) * 6.6, -15 + S(a + i * 1.257) * 1.1, 1.3, .55);
  k.glow(0, -15, 12, "#fff0d0", .3);
};
P["fav-around-world"].cd = "daft-punk-musique-vol-1-1993-2005"; P["fav-around-world"].song = /^around the world/i;

// Smells Like Teen Spirit: the janitor's mop and bucket, two red pompoms and a small amp in the hazy gym
P["fav-teen-spirit"] = (g, k, t) => {
  const d = k.T("#25262a"), y = k.T("#e9b52c"), y2 = k.T("#b78315");
  k.glow(-2, -20, 24, "#ffb648", .2 + .16 * k.night); O(g, "rgba(20,16,10,.28)", 0, .5, 21, 1.6);
  F(g, d, "M2-23H20V0H2Z"); F(g, k.T("#45474d"), "M2-23H20V-22H3V0H2Z"); F(g, k.T("#8d8a80"), "M3.6-17H18.4V-1.8H3.6Z"); O(g, k.T("#6b685f"), 11, -9.4, 6.2); O(g, k.T("#4a4842"), 11, -9.4, 2.4); L(g, k.T("#a9a69a"), .4, "M6-17V-1.8M8.5-17V-1.8M11-17V-1.8M13.5-17V-1.8M16-17V-1.8");
  L(g, k.T("#e6e2d4"), 1.5, "M5.4-19.6h.01M8-19.6h.01M10.6-19.6h.01M13.2-19.6h.01"); O(g, k.lit("#ff4a36"), 17.2, -19.6, .9 + .2 * S(t * 5)); L(g, d, 1, "M7-23C7-25.6 15-25.6 15-23"); if (k.snow > .3) F(g, k.T("#f4f8fc"), "M2-22.6C6-24.8 16-24.8 20-22.6Z");
  at(g, -12, -9, -.2 + S(t * .9) * .03, () => { L(g, k.T("#8a5a30"), 1.7, "M0 4V-30"); L(g, k.T("#d39a5c"), .8, "M-.4 4V-30"); F(g, k.T("#4d6f94"), "M-1.6-2.6H1.6V.6H-1.6Z"); L(g, k.T("#c9c2ae"), 1.6, "M-1.4 .6L-5 5M-.6 .6L-2 6M.6 .6L2 6M1.4 .6L5 5"); L(g, k.T("#f3eddb"), 1.1, "M-1 .6L-3.6 5.4M0 .6V6M1 .6L3.4 5.4"); });
  F(g, y2, "M-20-10H-4L-5.6 0H-18.4Z"); F(g, y, "M-20-10H-8L-9 0H-18.4Z"); F(g, k.T("#ffd968"), "M-20.6-11H-3.4V-9H-20.6Z"); L(g, k.T("#ffeaa0"), .8, "M-17.6-7.4L-16.8-2"); L(g, d, 1.6, "M-16.6 .4h.01M-7.4 .4h.01"); L(g, k.T("#8f969b"), .7, "M-19.6-9.6C-18-3-6-3-4.4-9.6");
  const pom = (x, y, r, q) => { const j = S(t * 9 + q) * .7 * cl(.35 + S(t * 1.3 + q)); at(g, x + j * .5, y - Math.abs(j), j * .14, () => { O(g, k.T("#a81a26"), 0, .2, r * .82); g.lineCap = "round"; g.lineWidth = .75; for (let c = 0; c < 4; c++) { g.strokeStyle = k.T(["#8f1420", "#c8222e", "#ea4048", "#ff8a80"][c]); g.beginPath(); for (let i = 0; i < 13; i++) { const a = i * .4833 + c * .29 + S(t * 8 + i * 1.7 + q) * .08, e = r * (1 - c * .17) * (.9 + .16 * S(i * 5 + c)), m = e * (c ? .45 : .6), ox = -c * .3, oy = -c * .35; g.moveTo(ox + Math.cos(a) * m, oy + S(a) * m); g.lineTo(ox + Math.cos(a + .2) * e, oy + S(a + .2) * e); } g.stroke(); } }); };
  pom(8.4, -4.4, 5, 2); pom(-1.6, -5, 5.8, 0);
  for (let i = 0; i < 3; i++) { const u = (t * .045 + i / 3) % 1; O(g, k.T("#f6e3bd", .1, .17 * S(u * PI)), -16 + u * 32, -13 - i * 8 + S(t * .5 + i) * 1.5, 13, 2.8); }
};
P["fav-teen-spirit"].cd = "nirvana-nevermind"; P["fav-teen-spirit"].song = /^smells? like teen spirit/i;

// Save Your Tears: a gold mask from the masked ball, a champagne coupe and slow confetti
P["fav-tears"] = (g, k, t) => {
  const a = k.T("#e0a636"), b = k.T("#a06a1c"), h = k.T("#ffeaa8"), M = "M-14-3C-15-9-9-10-5-8.4C-2-7.4 2-7.4 5-8.4C9-10 15-9 14-3C13.4 3 9 6.4 5 5.4C2 4.6 2 1 0 1S-2 4.6-5 5.4C-9 6.4-13.4 3-14-3Z", E = "M-10.6-1.4C-9-4.4-4.6-4-2.8-.8C-5 1.8-9 1.6-10.6-1.4ZM10.6-1.4C9-4.4 4.6-4 2.8-.8C5 1.8 9 1.6 10.6-1.4Z", e = (t * .22) % 1;
  O(g, "rgba(20,10,20,.28)", 0, .5, 19, 1.6); k.glow(-4, -24, 22, "#ffcf6a", .24 + .2 * k.night);
  F(g, k.T("#3a1620"), "M-12 .4C-12-3-9-3.6-5-4H-3C1-3.6 4-3 4 .4Z"); F(g, k.T("#6d2638"), "M-12-.6C-11-3-9-3.6-5-4H-3C-6-3-8-2-8.6-.6Z"); L(g, b, 1.8, "M-4-4V-20"); L(g, h, .6, "M-4.4-4V-20"); O(g, a, -4, -11, 1.8, 1.2);
  at(g, -4, -23, S(t * .8) * .06, () => {
    const p = S(t * 1.3) * .05; [-.62, -.32, 0, .32, .62].forEach((r, i) => at(g, r * 5, -7, r * 1.1 + p * (1 + i * .3), () => { F(g, k.T(i % 2 ? "#c22a44" : "#8f1a34"), "M0 1C-3.4-2-2.8-7 .4-10C3-7 2.8-2 0 1Z"); L(g, k.T("#f09a9a"), .4, "M0 0L.3-8.4"); }));
    at(g, .5, .8, 0, () => F(g, b, M)); F(g, a, M); F(g, k.T("#2a1420"), E); L(g, h, .7, "M-11.8-1.6C-9.4-5.6-4.4-5.4-2-1.2M11.8-1.6C9.4-5.6 4.4-5.4 2-1.2"); L(g, h, .9, "M-13.2-4C-13-8-9-8.8-5.4-7.4"); L(g, b, .5, "M-9 3.8C-7.4 4.4-5.6 3.6-5 2.6M9 3.8C7.4 4.4 5.6 3.6 5 2.6"); F(g, h, "M0-7L1.3-4.6L0-2.2L-1.3-4.6Z");
    O(g, k.lit("#bfe6ff", cl(S(e * PI) * 1.6)), 6.8, 1.8 + e * 9, .9, 1.4); });
  L(g, k.T("#e6f2f6"), .9, "M14-10V-.8M10.6 0H17.4"); F(g, k.T("#dceef4", 0, .55), "M7.4-17.4H20.6C20-12.4 17-10 14-10S8-12.4 7.4-17.4Z"); F(g, k.lit("#ffcf62", .92), "M8.2-15.4H19.8C19-12 16.6-10.6 14-10.6S9-12 8.2-15.4Z"); O(g, k.lit("#fff0b4"), 14, -15.4, 5.8, .8); L(g, k.T("#ffffff"), .6, "M7.4-17.4H20.6M9-14.6C9.6-12.8 10.6-12 11.4-11.6");
  for (let i = 0; i < 4; i++) { const u = (t * .5 + i * .27) % 1; O(g, k.lit("#fffbe4", .9), 11.6 + i * 1.5, -11 - u * 4.4, .4); }
  conf(g, k, t, [k.lit("#ffd76a"), k.lit("#ff6f86"), k.lit("#ffffff")], 12, -39, .07);
};
P["fav-tears"].cd = "the-weeknd-the-highlights"; P["fav-tears"].song = /^save your tears/i;

// Bohemian Rhapsody: the big gong that ends it, struck every five seconds
P["fav-gong"] = (g, k, t) => {
  const u = (t % 5) / 5, w = u * 5, hit = Math.exp(-w * 1.5), sw = S(w * 9) * .06 * hit, d = k.T("#5a1f1a"), r = k.T("#a63a2a"), q = w > 4.3 ? .88 * (1 - ((w - 4.3) / .7) ** 3) : w < 1.6 ? .88 * ez(w / 1.6) : .88 + .06 * S((w - 1.6) / 2.7 * PI * 2);
  O(g, "rgba(20,12,8,.28)", 0, .5, 21, 1.6); k.glow(-1, -18, 23, "#ffb84a", .16 + .16 * k.night + .4 * hit);
  F(g, d, "M-20 .4V-37H-16.6V.4ZM16.6 .4V-37H20V.4Z"); F(g, r, "M-20 .4V-37H-17.8V.4ZM16.6 .4V-37H18.6V.4Z"); F(g, d, "M-22-37.6C-10-35 10-35 22-37.6V-34.6C10-32.4-10-32.4-22-34.6Z"); F(g, r, "M-22-37.6C-10-35 10-35 22-37.6V-36C10-33.8-10-33.8-22-36Z"); F(g, d, "M-22.4 .8V-1.4H-14V.8ZM14 .8V-1.4H22.4V.8Z"); if (k.snow > .3) F(g, k.T("#f4f8fc"), "M-22-37.4C-10-37 10-37 22-37.4C10-34.6-10-34.6-22-37.4Z");
  at(g, 0, -34, sw, () => { L(g, k.T("#d8c08a"), .8, "M-8-.4L-6.6 5M8-.4L6.6 5"); O(g, k.T("#7a4a16"), .5, 17.5, 14.2); O(g, k.T("#c98a30"), 0, 17, 14); O(g, k.T("#a56a20"), 0, 17, 11.8); O(g, k.T("#d99c3c"), -.2, 16.8, 11.2); O(g, k.T("#eebb5a"), -1.4, 15.4, 7.8); O(g, k.T("#b47826"), .3, 17.3, 4.5); O(g, k.T("#f6d07a"), -.3, 16.7, 3.9); L(g, k.T("#fff0bc"), 1, "M-12.4 13C-11.4 8.4-7.6 5.2-3 4.4"); L(g, k.T("#fff0bc", 0, .6), .6, "M-9 14.4C-8.2 11-5.4 8.6-2 8"); });
  for (let i = 0; i < 3; i++) { const v = w * .75 - i * .28; if (v > 0 && v < 1) { g.strokeStyle = k.lit("#ffe39a", (1 - v) * .85); g.lineWidth = 1.3 - v * .7; g.beginPath(); g.arc(0, -17, 4 + v * 15, 0, 7); g.stroke(); } }
  if (hit > .3) O(g, k.lit("#fffbe6", cl(hit - .3)), 0, -17, 5);
  at(g, 17, 1, q - .75, () => { L(g, k.T("#7a4a26"), 1.6, "M0 0V-22"); L(g, k.T("#c98d50"), .7, "M-.4 0V-22"); O(g, k.T("#b9ac90"), .3, -23.2, 3.9, 3.2); O(g, k.T("#f2e8d0"), -.3, -23.7, 3.4, 2.6); L(g, k.T("#a5302c"), .9, "M-1.4-20.4H1.4"); });
};
P["fav-gong"].cd = "queen-greatest-hits"; P["fav-gong"].song = /^bohemian rhapsody/i;

// We Are the Champions: the cup on its plinth, a gleam going over it, a little gold confetti
P["fav-champions"] = (g, k, t) => {
  const s = k.T("#c3cdd6"), d = k.T("#7d8a98"), h = k.T("#f6fafc"), u = (t * .3) % 1, B = "M-8.6-37H8.6C8.6-28 6.6-20.6 1.6-18.6V-15C3-14 5-13.4 5.4-11.4H-5.4C-5-13.4-3-14-1.6-15V-18.6C-6.6-20.6-8.6-28-8.6-37Z";
  O(g, "rgba(10,16,30,.28)", 0, .6, 17, 1.6); k.glow(0, -27, 22, "#ffe2a0", .24 + .18 * k.night);
  F(g, k.T("#2f3c58"), "M-10-9H10V-1H-10Z"); F(g, k.T("#4a5b80"), "M-10-9H-3V-1H-10Z"); F(g, k.T("#6a7da4"), "M-11.4-11.4H11.4V-9H-11.4Z"); F(g, k.T("#3c4b6c"), "M-13-1.6H13V.6H-13Z"); F(g, k.T("#d9a53c"), "M-4.4-7.4H4.4V-3H-4.4Z"); F(g, k.T("#f6d684"), "M-4.4-7.4H4.4V-6.6H-4.4Z");
  L(g, d, 2, "M-7.6-34.4C-15.6-37-16-25.6-5.6-23.6M7.6-34.4C15.6-37 16-25.6 5.6-23.6"); L(g, h, .8, "M-8-34.8C-15.2-36.6-15.4-26.4-6-24M8-34.8C14.6-36.4 15-27.6 9-25");
  F(g, s, B); F(g, d, "M3-37H8.6C8.6-28 6.6-20.6 1.6-18.6V-15C3-14 5-13.4 5.4-11.4H1C1-14 .6-17 .4-19C2.4-23 3-30 3-37Z"); F(g, h, "M-6.6-36H-4C-4-29-3-23-1.6-20.4C-4.6-23-6.4-29-6.6-36Z");
  L(g, k.T("#e0b04c"), 1, "M-7.6-28.4C-3-27.4 3-27.4 7.6-28.4"); O(g, k.T("#5f6c7a"), 0, -37, 8.6, 1.5); L(g, h, .8, "M-8.6-37C-6-35 6-35 8.6-37"); O(g, s, 0, -17, 2.4, 1.1); O(g, h, -.6, -17.3, 1.2, .5);
  if (u < .5) { g.save(); g.clip(D(B)); at(g, -14 + u * 56, -26, .35, () => { R(g, k.lit("#ffffff", .75), -1.6, -16, 3, 32); R(g, k.lit("#ffffff", .5), 2.6, -16, 1, 32); }); g.restore(); }
  const z = cl(S((u - .4) / .3 * PI) * (u > .4 && u < .7 ? 1 : 0)) * 4.4; at(g, 7.4, -36, t * .4, () => { g.fillStyle = k.lit("#fffbe8"); g.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? z * .2 : z; g.lineTo(Math.cos(i * PI / 4) * r, S(i * PI / 4) * r); } g.fill(); });
  conf(g, k, t, [k.lit("#ffd255"), k.lit("#fff0b0"), k.lit("#e8a02c")], 12, -39, .1);
};
P["fav-champions"].cd = "queen-greatest-hits"; P["fav-champions"].song = /^we are the champions/i;

// Black: a canvas once full of colour, dark paint closing in from the edges, a small warm window left
P["fav-canvas"] = (g, k, t) => {
  const u = (t / 16) % 1, a = ez(u / .7) * (1 - ez((u - .9) / .1)), w = k.T("#7d5230"), l = k.T("#c48d54"), dk = k.T("#15161c"), dk2 = k.T("#2a2c38");
  O(g, "rgba(10,12,20,.28)", 0, .5, 19, 1.6); L(g, k.T("#5b3a22"), 1.6, "M0-36L3 0"); L(g, w, 2.2, "M-4-38L-15 .2M4-38L15 .2"); L(g, l, .8, "M-4.6-38L-15.6 0M3.4-38L14.4 0"); F(g, w, "M-2-40H2V-34H-2Z");
  F(g, k.T("#cfc4ad"), "M-17-35.4H17.6V-8H-17Z"); F(g, k.T("#f3ead6"), "M-17.6-36H16.6V-8.8H-17.6Z");
  g.save(); g.beginPath(); g.rect(-16.8, -35.2, 32.6, 25.6); g.clip();
  F(g, k.T("#e8a24a"), "M-17-36H17V-9H-17Z"); F(g, k.T("#f3c86c"), "M-17-36H17V-27C8-24-6-30-17-25Z"); F(g, k.T("#d8643c"), "M-17-19C-8-23 4-15 17-20V-9H-17Z"); F(g, k.T("#8c3f4c"), "M-17-13C-6-17 6-10 17-14V-9H-17Z"); O(g, k.lit("#fff0ba"), 0, -24.4, 3); k.glow(0, -23, 13, "#ffb654", .3 + .25 * k.night + .08 * S(t * 1.4));
  const rx = 17.5 - a * 11.6, ry = 14.6 - a * 9.4; for (let p = 0; p < 2; p++) { g.fillStyle = p ? dk : dk2; g.beginPath(); g.rect(-18, -37, 36, 29); for (let i = 0; i <= 20; i++) { const an = -i * PI / 10, m = Math.max(Math.abs(Math.cos(an)), Math.abs(S(an))), e = (1 + .1 * S(i * 4.4) + (p ? .12 : 0) + .025 * S(t * 1.1 + i * 2)) / (m * .55 + .45), x = Math.cos(an) * rx * e, y = -22.6 + S(an) * ry * e; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.fill("evenodd"); }
  L(g, k.T("#4a4d5e", 0, .7 * a), .6, "M-15.6-31C-12-33-9-32-5-33.4M-15.4-14C-12-12-9-13-6-11.6M6-33C9-32 12-33 14.6-31M7-11.8C10-13 12-12 14.8-14"); g.restore();
  [[-10, 5], [2.4, 7], [11, 4]].forEach(([x, n]) => { const v = n * ez(a * 1.4 - .4); if (v > .2) { R(g, dk, x - .6, -10, 1.2, v + 1); O(g, dk, x, -9 + v, .9, 1.1); } });
  F(g, w, "M-18.6-8.8H18.6V-6H-18.6Z"); F(g, l, "M-18.6-8.8H18.6V-7.8H-18.6Z"); if (k.snow > .3) F(g, k.T("#f4f8fc"), "M-17.6-35.8C-8-37.6 8-37.6 16.6-35.8Z");
  const b = t * .9, e = 1 - ez((u - .7) / .08), bx = Math.cos(b) * (rx + 3.4), by = -22.6 + S(b) * (ry + 3); if (e > .02) { g.save(); g.globalAlpha = e * cl(u * 20); at(g, Math.max(-14, Math.min(14, bx)), Math.max(-33, Math.min(-12, by)), .7 + S(t * 3) * .12, () => { F(g, dk, "M-1.4-3C-1.6-1-.6 .4 0 1.4C.6 .4 1.6-1 1.4-3Z"); F(g, k.T("#c9d0d4"), "M-1.4-5H1.4V-3H-1.4Z"); F(g, k.T("#c2452f"), "M-1-5L-.6-14H.6L1-5Z"); }); g.restore(); }
};
P["fav-canvas"].cd = "pearl-jam-ten"; P["fav-canvas"].song = /^black/i;

// Starlight: the ship far out at sea under one very bright star
P["fav-starlight"] = (g, k, t) => {
  const p = .8 + .2 * S(t * 2.2), wv = (y, h, sp, c) => { g.fillStyle = c; g.beginPath(); for (let x = -22; x <= 22; x += 2) { const e = 1 - (x / 22) ** 4; g.lineTo(x, y * e + S(x * .42 + t * sp) * h * e); } g.quadraticCurveTo(0, 4.6, -22, 0); g.fill(); };
  k.glow(7, -33, 25, "#bfdcff", .5 * p + .1); O(g, k.T("#16325a", 0, .16 + .1 * k.night), 0, -5, 22, 5);
  at(g, 7, -33, 0, () => { g.fillStyle = k.lit(k.lt ? "#fff3b8" : "#ffffff"); const n = 8; for (let j = 0; j < 2; j++) { g.beginPath(); for (let i = 0; i < n; i++) { const a = i * PI / 4 + j * PI / 4, r = i % 2 ? .9 : (j ? 3 : i % 4 ? 6.8 : 5.4) * p; g.lineTo(S(a) * r, Math.cos(a) * r); } g.fill(); } O(g, k.lit("#ffffff"), 0, 0, 1.7); });
  wv(-6.4, .9, .9, k.T("#2d5f8e"));
  at(g, -1 + S(t * .3) * .8, -4 + S(t * 1.1) * .7, S(t * .9) * .035, () => {
    F(g, k.T("#1b2230"), "M-19-7H-6L-5-5.4H12L14-8.4H20.4L16 4H-16.6Z"); F(g, k.T("#8c2f2c"), "M-17.4 0H17.4L16 4H-16.6Z"); L(g, k.T("#4b5a72"), .7, "M-19-7H-6L-5-5.4H12L14-8.4H20.4");
    F(g, k.T("#39455c"), "M-17-7V-15H-8.6V-7Z"); F(g, k.T("#5a6a86"), "M-17-7V-15H-15.4V-7Z"); F(g, k.T("#4a5872"), "M-18-17.8H-8V-15H-18Z"); F(g, k.T("#242c3c"), "M-15.4-17.8V-22.6H-11.6V-17.8Z"); F(g, k.T("#a63c34"), "M-15.4-21.6H-11.6V-19.8H-15.4Z"); L(g, k.lit("#ffd98a"), 1, "M-16-16.4h.01M-13.8-16.4h.01M-11.6-16.4h.01M-9.4-16.4h.01M-14-12h.01M-11-12h.01M-14-9.4h.01");
    [["#46607e", -4, -9.6], ["#7a4a44", 1.4, -9.6], ["#3f6a68", 6.8, -9.6], ["#6a5a48", -1.4, -13.6], ["#46607e", 4, -13.6]].forEach(([c, x, y]) => { R(g, k.T(c), x, y, 5, 4); R(g, k.T("#0e1420", 0, .35), x + 3.8, y, 1.2, 4); }); L(g, k.T("#39455c"), .8, "M17-8.4V-16M17-13.6L14-9"); O(g, k.lit("#ff6a5a", .4 + .6 * cl(S(t * 3))), 17, -16.4, .8);
    for (let i = 0; i < 4; i++) { const u = (t * .16 + i * .25) % 1; O(g, k.T("#aeb8c6", .2, .4 * (1 - u)), -13.5 - u * 7, -23.4 - u * 9, 1 + u * 2.4); } });
  wv(-3.2, 1, 1.4, k.T("#1f4a78")); g.globalAlpha = .7 * p; for (let i = 0; i < 4; i++) R(g, k.lit("#dcecff"), 7 - (3.4 - i * .5) + S(t * 1.6 + i * 2) * 1.2, -2.8 + i * 1.1, 6.8 - i, .5); g.globalAlpha = 1; wv(-.6, .7, -1.2, k.T("#17395f", 0, .8));
};
P["fav-starlight"].cd = "muse-black-holes-revelations"; P["fav-starlight"].song = /^starlight/i;
}
