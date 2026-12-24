{ // objects for his favourite songs, set 2
const C = {}, D = (s) => C[s] || (C[s] = new Path2D(s)), S = Math.sin, N = Math.cos, PI = Math.PI;
const F = (g, c, s) => { g.fillStyle = c; g.fill(D(s)); };
const L = (g, c, w, s) => { g.lineCap = g.lineJoin = "round"; g.strokeStyle = c; g.lineWidth = w; g.stroke(D(s)); };
const O = (g, c, x, y, a, b, r) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b == null ? a : b, r || 0, 0, 7); g.fill(); };
const at = (g, x, y, r, f, sx, sy) => { g.save(); g.translate(x, y); g.rotate(r); if (sx) g.scale(sx, sy || sx); f(); g.restore(); };
const poly = (g, c, p) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); g.fill(); };
const curve = (g, p) => { const n = p.length; g.lineTo(p[0], p[1]); for (let i = 2; i < n - 2; i += 2) g.quadraticCurveTo(p[i], p[i + 1], (p[i] + p[i + 2]) / 2, (p[i + 1] + p[i + 3]) / 2); g.lineTo(p[n - 2], p[n - 1]); };
const cl = (x, a, b) => Math.max(a, Math.min(b, x));
const on = (id, cd, song) => { P[id].cd = cd; P[id].song = song; };

// Wish You Were Here: two lost souls swimming in a fish bowl
P["fav-fishbowl"] = (g, k, t) => {
  const w = S(t * 1.3) * .5;
  O(g, "rgba(10,14,20,.25)", 0, .4, 16, 1.5);
  L(g, k.T("#5a3620"), 2, "M-10-11L-12.6 0M10-11L12.6 0"); L(g, k.T("#8a5a34"), .8, "M-10.6-11L-13.2 0M9.4-11L12 0"); F(g, k.T("#6b4226"), "M-12.6-11.6H12.6V-8.6H-12.6Z");
  F(g, k.T("#a8713f"), "M-16-14H16V-11.6H-16Z"); F(g, k.T("#d29a5e"), "M-16-14H16V-13.2H-16Z");
  k.glow(0, -25, 20, "#6fd0ea", .16 + .22 * k.night);
  F(g, k.T("#cfeaf2", 0, .45), "M-7-38.4C-15-34-15.6-19-7-14H7C15.6-19 15-34 7-38.4Z");
  F(g, k.lit("#3f9fc4", .8), "M-11.8-31.4C-14.4-25-12.6-17.4-7-14H7C12.6-17.4 14.4-25 11.8-31.4Z"); F(g, k.lit("#7fd0e4", .5), "M-11.8-31.4C-14.4-25-12.6-17.4-7-14C-9.4-20-8.6-27-4-31.4Z");
  O(g, k.lit("#a9e4ee"), 0, -31.4, 11.8, 1.6 + w * .2);
  F(g, k.T("#d9b483"), "M-10.4-17C-6-19-1-16.4 3-17.6C6-18.4 9-17.8 10.4-17C9.4-15.6 8.4-14.8 7-14H-7C-8.4-14.8-9.4-15.6-10.4-17Z");
  L(g, k.T("#3f9a55"), 1.1, w > 0 ? "M7.6-17C6.8-20 8.8-22 7.8-25M9-17C9.8-19 9-20 10-22" : "M7.6-17C6.6-20 8.4-22 7.2-25M9-17C9.6-19 8.6-20 9.4-22");
  for (let i = 0; i < 2; i++) { const p = t * .75 + i * PI, x = S(p) * 6.4, c = N(p) * 3, d = cl(Math.abs(c), .3, 1) * (c < 0 ? -1 : 1), y = (i ? -21 : -26.4) + S(t * 1.7 + i * 2) * .8, a = i ? "#ff9a3c" : "#f2622e", q = S(t * 9 + i) * .9;
    at(g, x, y, 0, () => { poly(g, k.lit(i ? "#ffc27a" : "#ff9a5c"), [-2.6, 0, -6.6, -2.8 + q * .5, -5.4, q * .4, -6.6, 2.8 + q * .5]); F(g, k.lit(a), "M4.2 0C3-2.6-1-3-3.4 0C-1 2.8 3 2.4 4.2 0ZM-1.4-1.8L.2-3.9L1.6-1.8Z"); F(g, k.lit("#ffd9a0", .9), "M3.6 .8C2 2.2-1 2.4-3 .4C-1 1 1.6 1 3.6 .8Z"); O(g, "#1c1a22", 2.5, -.6, .55); }, d, 1); }
  for (let i = 0; i < 3; i++) { const u = (t * .3 + i / 3) % 1; O(g, k.lit("#e8fbff", .8), -5 + S(u * 9 + i) * .6 + i * 3, -18 - u * 13, .55); }
  L(g, k.lit("#f2fcff", .75), 1.1, "M-11.4-30C-12.8-26-12.4-22-10.6-19"); L(g, k.lit("#f2fcff", .5), .6, "M11.8-28C12.4-25 12-22 10.8-19.6"); g.strokeStyle = k.T("#e6f6fa"); g.lineWidth = .9; g.beginPath(); g.ellipse(0, -38.2, 7.2, 1.3, 0, 0, 7); g.stroke();
};
on("fav-fishbowl", "pink-floyd-delicate-sound-of-thunder", /^wish you were here/i);

// Shine On You Crazy Diamond
P["fav-diamond"] = (g, k, t) => {
  const n = 8, R = 15, b = .5 + .5 * S(t * 1.1); k.glow(0, -2, 26, "#bfe6ff", .3 + .12 * b + .16 * k.night);
  at(g, 0, -1, t * .12, () => { for (let i = 0; i < 12; i++) { const l = (i % 2 ? 19 : 23) + S(t * 1.4 + i * 2.1) * 2; g.rotate(PI / 6); poly(g, k.lit("#eaf7ff", .3 + .2 * S(t * 1.9 + i * 1.7)), [0, -.7, l, 0, 0, .7]); } }, 1, .62);
  at(g, 0, 0, S(t * .5) * .06, () => {
    F(g, k.lit("#5b9fd6"), "M-15-5.4L-8.4-12H8.4L15-5.4L0 13.6Z");
    for (let i = 0; i < n; i++) { const a = t * .45 + i * PI * 2 / n, c = a + PI * 2 / n, m = a + PI / n; if (S(m) < -.1) continue;
      const x = N(a) * R, X = N(c) * R, y = -5.4 + S(a) * 1.1, Y = -5.4 + S(c) * 1.1, f = Math.pow(.5 + .5 * S(m * 3 + t * .8), 4), h = N(m) < -.35 ? "#d8f1ff" : N(m) < .3 ? "#8fcdf2" : "#4f8fce", xm = (x + X) / 2;
      poly(g, k.lit(h), [x, y, X, Y, 0, 13.6]); poly(g, k.lit("#ffffff", .16 + .7 * f), [xm, (y + Y) / 2, X, Y, 0, 13.6]);
      poly(g, k.lit(N(m) < 0 ? "#f0faff" : "#a9d8f4"), [x, y, X, Y, X * .56, -12, x * .56, -12]); poly(g, k.lit("#6fb2e2", .75), [x, y, x * .56, -12, xm, (y + Y) / 2]); poly(g, k.lit("#ffffff", f * .8), [X, Y, X * .56, -12, xm, (y + Y) / 2]); }
    O(g, k.lit("#f6fcff"), 0, -12, 8.4, 1.1); L(g, k.lit("#ffffff", .8), .5, "M-15-5.4L-8.4-12M-15-5.4L0 13.6");
  });
  for (let i = 0; i < 3; i++) { const s = Math.pow(cl(S(t * 1.6 + i * 2.1), 0, 1), 5) * 6; if (s > .2) at(g, [-9, 8, 2][i], [-9, -5, 5][i], 0, () => F(g, k.lit("#ffffff"), "M0-1L.16-.16L1 0L.16 .16L0 1L-.16 .16L-1 0L-.16-.16Z"), s); }
};
P["fav-diamond"].sky = true; on("fav-diamond", "pink-floyd-delicate-sound-of-thunder", /^shine on/i);

// Money: the register that rings through the song
P["fav-money"] = (g, k, t) => {
  const u = t % 4 / 4, o = u < .1 ? 0 : u < .2 ? (u - .1) * 10 : u < .82 ? 1 : u < .94 ? (.94 - u) / .12 : 0, e = o * o * (3 - 2 * o), br = k.T("#c98f35"), hi = k.T("#f3cf7c"), dk = k.T("#7d4f1a"), wd = k.T("#5a3220"), ky = k.T("#f6ecd6"), kr = k.T("#c8402e"), c1 = k.T("#ffd45c"), c2 = k.T("#e8a93a");
  O(g, "rgba(10,14,20,.28)", 0, .6, 21, 1.6); F(g, wd, "M-19-3H19V.8H-19Z"); F(g, k.T("#8a5534"), "M-19-3H19V-2H-19Z");
  F(g, dk, "M-17-12H17V-3H-17Z");
  F(g, br, "M-16-12C-16-19-13.6-22-12.6-30H12.6C13.6-22 16-19 16-12Z"); F(g, hi, "M-16-12C-16-19-13.6-22-12.6-30H-10.6C-11.4-22-13.4-19-13.6-12Z"); F(g, dk, "M16-12C16-19 13.6-22 12.6-30H10.8C11.6-22 13.4-19 13.6-12Z");
  F(g, dk, "M-12.4-13.4L-10.4-25H10.4L12.4-13.4Z");
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const w = 7.6 + r * .9, x = -w + i * w * .4, y = -23 + r * 3.7 + (e > 0 && (i * 5 + r * 7) % 18 === 9 ? 1 : 0); O(g, i === 5 ? kr : ky, x, y, 1.25, 1.1); }
  F(g, br, "M-14.4-28H14.4V-26H-14.4Z"); F(g, hi, "M-14.4-28H14.4V-27.3H-14.4Z");
  F(g, br, "M-13-28V-35C-9-35-7-36-5-38.4C-3-40.4 3-40.4 5-38.4C7-36 9-35 13-35V-28Z"); F(g, hi, "M-13-35C-9-35-7-36-5-38.4C-3-40.4 3-40.4 5-38.4C7-36 9-35 13-35V-34.2C8-34.2 6-35.4 4.4-37.4C3-39.2-3-39.2-4.4-37.4C-6-35.4-8-34.2-13-34.2Z");
  F(g, k.T("#2a2a30"), "M-10.6-33.4H10.6V-29.2H-10.6Z"); g.fillStyle = k.lit("#fff2c8", .75 + .25 * e); g.fillRect(-7, -32.8 + (1 - e) * 2.2, 4, 3.2 - (1 - e) * 2); g.fillRect(-1.6, -32.8 + (1 - e) * 2.2, 4, 3.2 - (1 - e) * 2); O(g, k.T("#c8402e"), 0, -37, 1.1);
  L(g, dk, .7, "M-9.6-35.6C-8-37.6-6.8-35.4-8.4-35M9.6-35.6C8-37.6 6.8-35.4 8.4-35");
  L(g, dk, 1.6, "M15.6-17H16.6"); at(g, 16.6, -17, e * 1.1, () => { L(g, hi, 1.4, "M0 0V-4.6"); O(g, k.T("#3a2320"), 0, -5.4, 1.4, 1.7); });
  F(g, k.T("#2b1a14"), "M-16-11.6H16V-4H-16Z"); if (e > .05) for (let i = 0; i < 9; i++) O(g, i % 2 ? c1 : c2, -12.6 + i * 3.15, -11 + e * 2.4, 1.9, 1);
  at(g, 0, -11.6 + e * 4.8, 0, () => { F(g, br, "M-17 0H17V7.6H-17Z"); F(g, hi, "M-17 0H17V1H-17Z"); F(g, dk, "M-17 6.8H17V7.6H-17Z"); L(g, dk, .6, "M-14 2.6H-6C-4 2.6-4 5.4-6 5.4H-14ZM14 2.6H6C4 2.6 4 5.4 6 5.4H14Z"); O(g, dk, 0, 4, 2.2, 1.6); O(g, hi, 0, 3.7, 1.6, 1); }, 1 + e * .08, 1);
  if (u > .18 && u < .84) for (let i = 0; i < 5; i++) { const v = ((u - .18) * 6 + i * .41) % 1, h = 4 * v * (1 - v); O(g, k.lit("#b9781c"), -12 + i * 6 + (v - .5) * 3, -9 - h * (9 + i * 3 % 7), .5 + 1.7 * Math.abs(N(v * 9 + i)), 1.9); O(g, k.lit("#ffd65e"), -12.2 + i * 6 + (v - .5) * 3, -9.2 - h * (9 + i * 3 % 7), .3 + 1.4 * Math.abs(N(v * 9 + i)), 1.6); }
  k.glow(0, -10, 16, "#ffcf5a", .22 * e); if (k.snow > .3) F(g, k.T("#f4f8fc"), "M-5-38.4C-3-41 3-41 5-38.4C3-39.2-3-39.2-5-38.4Z");
};
on("fav-money", "pink-floyd-delicate-sound-of-thunder", /^money/i);

// Comfortably Numb: is there anybody in there? An empty room, a chair and the TV left on
P["fav-numb"] = (g, k, t) => {
  const f = cl(.72 + .16 * S(t * 11) * S(t * 3.1) + .12 * S(t * 5.3), 0, 1), d = k.T("#2c2320"), n = k.night, r = (t * .45) % 1;
  O(g, k.T("#6a3b45"), 1, 0, 21, 2); O(g, k.T("#8d5560"), 1, -.3, 18, 1.3); k.glow(17, -33, 15, "#ffc879", .34 + .2 * n);
  L(g, d, 1.1, "M17.4 0V-31"); F(g, d, "M13.8 .4C14.6-1.2 20.2-1.2 21 .4Z"); F(g, k.lit("#ffd890"), "M14.6-38.6H20.2L22-30.6H12.8Z"); F(g, k.lit("#fff1c6"), "M14.6-38.6H17L16-30.6H12.8Z"); L(g, k.T("#b98645"), .6, "M12.8-30.6H22M14.6-38.6H20.2");
  L(g, d, 1.3, "M-19-7L-20.4 .2M-10-7L-8.4 .2"); F(g, k.T("#4e2e1c"), "M-21.6-24L-18-25.4L-7-23V-6.6L-18-6L-21.6-8Z"); F(g, k.T("#8f5c36"), "M-18-25.4L-7-23V-6.6L-18-6Z"); F(g, k.T("#b98050"), "M-18-25.4L-7-23V-22.2L-18-24.4Z");
  F(g, k.lit(f > .74 ? "#c4e8ff" : "#93c4ea"), "M-16.6-22.4C-13-22.4-11-21.8-8.4-21C-8-17-8-14-8.4-10.6C-11-10-14-9.6-16.6-9.6C-17-14-17-18-16.6-22.4Z");
  g.fillStyle = k.lit("#eefaff", .75); g.fillRect(-16.2, -21 + r * 9.6, 7.6, 1.2); g.fillStyle = k.lit("#4a7fae", .5); for (let i = 0; i < 4; i++) g.fillRect(-16 + S(t * 13 + i * 4) * .8, -20 + i * 2.7, 7, .7);
  L(g, k.T("#e0c090"), 1, "M-15-7.8h.01M-12.6-7.9h.01"); L(g, k.T("#aab0b6"), .5, "M-14-25L-18.6-34M-13.4-25L-7.6-33");
  F(g, k.lit("#a8dcff", .1 + .14 * f), "M-8.4-21L13-27V0H-4L-8.4-10.6Z"); k.glow(-9, -15, 21, "#7fc4ff", (.26 + .26 * n) * f);
  L(g, d, 1.5, "M-.6-2V0M12.4-2V0"); F(g, k.T("#5d2530"), "M6-8C6.6-15 7.4-22 9.6-25C11.4-27 15-26 15.2-22.6C15.4-16 15-8 14-1.6H4Z"); F(g, k.T("#8d3a44"), "M6-8C6.6-15 7.4-22 9.6-25C10.8-26.4 12.4-26.2 13-25C10.6-21 10-14 10-8Z");
  F(g, k.T("#b85a5c"), "M-1-10.4C1-11.4 6-11.4 8-10V-7H-1.6Z"); F(g, k.T("#8d3a44"), "M-2-7.4H9V-1.6H-2Z"); F(g, k.T("#a3474f"), "M-2.8-12C-2.8-14.8 1-15.2 2.4-14.4L11-13.4C13-13 13-10.8 11-10.6L1.4-10.4V-1.6H-2.4V-10C-2.8-10.6-2.8-11.4-2.8-12Z");
  L(g, k.lit("#bfe6ff", .35 + .5 * f), .8, "M-2.6-11V-2M-2-13.8C-1-14.8 1-14.8 2.4-14.2M7-15C7.4-19 8.2-22.6 9.8-24.8");
};
on("fav-numb", "pink-floyd-the-wall", /^comfortably numb/i);

// The Thing That Should Not Be: something old wakes under the black water
P["fav-tentacle"] = (g, k, t) => {
  k.glow(0, -8, 24, "#3fae9c", .16 + .2 * k.night);
  O(g, k.T("#5c6a62"), 0, -.4, 22, 2.8); O(g, k.T("#0d1a22"), 0, -.6, 20.4, 2.2); O(g, k.T("#2d5560"), -5, -1.3, 11, .6);
  const pk = k.T("#d99aa6"), arm = (x, len, a, curl, w, ph, c1, c2) => {
    const up = .84 + .16 * S(t * .6 + ph), n = 12, l = len * up / n, A = [], B = []; let X = x, Y = -.4, an = a + S(t * .7 + ph) * .1;
    for (let i = 0; i <= n; i++) { const s = i / n, q = w * (1 - s) + .35; A.push(X + N(an) * q, Y + S(an) * q); B.push(X - N(an) * q, Y - S(an) * q); an += curl * (.015 + s * s * s * 1.4) + S(t * 1.5 + ph - s * 4) * .05; X += S(an) * l; Y -= N(an) * l; }
    const sd = curl > 0 ? A : B, R = [], M = []; for (let i = n; i >= 0; i--) R.push(B[i * 2], B[i * 2 + 1]); for (let i = 0; i < A.length; i++) M.push(B[i] * .8 + A[i] * .2); g.fillStyle = c1; g.beginPath(); curve(g, A); curve(g, R); g.fill();
    g.lineCap = "round"; g.strokeStyle = c2; g.lineWidth = w * .3; g.beginPath(); curve(g, M); g.stroke();
    for (let i = 2; i < n - 1; i++) O(g, pk, sd[i * 2] * .8 + (curl > 0 ? B : A)[i * 2] * .2, sd[i * 2 + 1] * .8 + (curl > 0 ? B : A)[i * 2 + 1] * .2, w * .27 * (1 - i / n) + .25);
    g.strokeStyle = k.lit("#8fd0cc", .55); g.lineWidth = .5; g.beginPath(); g.ellipse(x, -.4, w * 1.6 + S(t * 2 + ph) * .5, .9, 0, 0, 7); g.stroke(); };
  arm(-6, 42, -.16, -1, 2.4, 1, k.T("#29404c"), k.T("#4d7480")); arm(7, 38, .22, 1, 2.3, 3.4, k.T("#29404c"), k.T("#4d7480"));
  arm(-13.6, 26, -.08, -1.15, 1.9, 5, k.T("#38586a"), k.T("#6fa0a8")); arm(14.6, 22, .08, 1.2, 1.7, 2.2, k.T("#38586a"), k.T("#6fa0a8"));
  arm(.4, 50, -.08, 1, 3.2, 0, k.T("#38586a"), k.T("#78acb2"));
};
on("fav-tentacle", "metallica-master-of-puppets", /^the thing that should/i);

// War Pigs: treating people just like pawns in chess
P["fav-chess"] = (g, k, t) => {
  const X = (u, v) => (u - v) * 5.3, Y = (u, v) => -2.4 + (u + v - 8) * 1.7, q = (c, u, v) => poly(g, c, [X(u, v), Y(u, v), X(u + 1, v), Y(u + 1, v), X(u + 1, v + 1), Y(u + 1, v + 1), X(u, v + 1), Y(u, v + 1)]);
  O(g, "rgba(10,14,20,.25)", 0, .2, 13, 1.7); poly(g, k.T("#7a4a2a"), [-21.6, -9.2, 0, -2, 0, 1.4, -21.6, -6]); poly(g, k.T("#4a2a1a"), [21.6, -9.2, 0, -2, 0, 1.4, 21.6, -6]); poly(g, k.T("#9c6238"), [-21.9, -9.2, 0, -16.4, 21.9, -9.2, 0, -1.8]);
  for (let i = 0; i < 16; i++) q(k.T((i + (i >> 2)) % 2 ? "#6b3b2c" : "#ecd3a4"), i >> 2, i % 4);
  const s = .5 + .5 * S(t * .9), e = s * s * (3 - 2 * s), kx = X(1.5, .5), ky = Y(1.5, .5) + .4; poly(g, "rgba(20,10,14,.38)", [kx - 3, ky, kx + 3, ky + .8, kx + 15, ky + 5, kx + 11, ky + 5.6]);
  k.glow(kx, -26, 15, "#ff5a34", .2 + .1 * S(t * 1.7) + .14 * k.night);
  at(g, kx, ky, S(t * .9 - .6) * .025, () => {
    F(g, k.T("#27222c"), "M-4.6 0C-4.8-2.4-3.6-3-3.4-4C-1.8-6-1.7-11-2-15.4H2C1.7-11 1.8-6 3.4-4C3.6-3 4.8-2.4 4.6 0C3 1.2-3 1.2-4.6 0ZM-3.2-15.2C-3.4-16.6 3.4-16.6 3.2-15.2ZM-2.2-16L-3.6-21.4C-2-22.8 2-22.8 3.6-21.4L2.2-16ZM-.75-22V-23.7H-2.2V-25.1H-.75V-26.6H.75V-25.1H2.2V-23.7H.75V-22Z");
    F(g, k.T("#6b5f74"), "M-3.9-.6C-4-2.2-2.8-3-2.6-4C-1.2-6-1.1-11-1.4-15H-.5C-.4-10-.6-5-1.6-3.4C-2.4-2.4-2.4-1.2-2.4 0ZM-1.7-16.4L-2.9-21.2L-1.6-21.8L-.8-16.4Z"); L(g, k.T("#8d8096"), .7, "M-3-15.6H1.6M-3.3-3.4H1.4"); L(g, k.lit("#ff7a4a", .55), .5, "M4 -.6C4-2 3.1-2.6 2.8-4M3.2-21.2L2-16.6"); });
  for (let i = 0; i < 4; i++) { const v = 2.5 + (i === 0 ? e : 0), x = X(i + .5, v), y = Y(i + .5, v) + .3; O(g, "rgba(20,10,14,.35)", x + 1.6, y + .3, 3, .9);
    at(g, x, y, i === 0 ? N(t * .9) * -.05 : 0, () => { F(g, k.T("#c9ab7e"), "M-2.5 0C-2.6-1.4-1.6-1.8-1.4-2.8L-.8-5.6H.8L1.4-2.8C1.6-1.8 2.6-1.4 2.5 0C1.4 .8-1.4 .8-2.5 0ZM-1.7-5.2H1.7V-6H-1.7Z"); O(g, k.T("#c9ab7e"), 0, -7.4, 1.9); O(g, k.T("#fbf0d6"), -.4, -7.7, 1.35); F(g, k.T("#fbf0d6"), "M-2.1-.2C-2-1.4-1.2-1.8-1-2.8L-.5-5.6H.1L-.2-2.6C-.4-1.6-.6-1-.6 .2Z"); }); }
};
on("fav-chess", "black-sabbath-paranoid", /^war pigs/i);

// Wake Me Up When September Ends: an alarm set for the last leaf
P["fav-september"] = (g, k, t) => {
  const v = Math.pow(cl(S(t * .8), 0, 1), 10), j = S(t * 27) * v, cs = ["#e2762b", "#c8402a", "#eab03c", "#a8552a"], lf = "M0-2.8C1.8-2 2.4 0 0 2.6C-2.4 0-1.8-2 0-2.8Z";
  const vn = k.T("#6b3318", 0, .7), leaf = (x, y, r, i, a, sx) => at(g, x, y, r, () => { F(g, k.T(cs[i % 4], 0, a), lf); if (a > .6) L(g, vn, .4, "M0-2V3.6"); }, sx, 1.1);
  O(g, "rgba(10,14,20,.25)", 0, .4, 17, 1.5);
  const fall = (a, b) => { for (let i = a; i < b; i++) { const u = (t * .11 + i * .143) % 1; leaf(cl(-17 + i * 37 % 35 + S(u * 9 + i) * 3.4, -20, 20), -38 + u * 37, S(u * 8 + i * 2) * 1.2, i, cl(S(u * PI) * 4, 0, 1), .45 + .75 * Math.abs(N(t * 1.3 + i))); } };
  fall(0, 4);
  at(g, j * .7, -Math.abs(j) * .7, j * .07, () => {
    const m = k.T("#2f6f78"), h = k.T("#6db3b4"), d = k.T("#1d444e"), y = k.T("#d9a441"), z = k.T("#fbe09a");
    L(g, d, 2.2, "M-7-5L-10-.4M7-5L10-.4"); L(g, d, 1.3, "M-6-23L-8-27M6-23L8-27"); L(g, d, 1.2, "M-5.4-31.4C-4-37 4-37 5.4-31.4");
    at(g, -7.4, -27, -.5, () => { F(g, y, "M-5.4 1C-5.4-6 5.4-6 5.4 1Z"); F(g, z, "M-4.6 .2C-4.6-4-2-4.6 0-4.4C-2-3.6-3-2-3 .2Z"); O(g, y, 0, -4.8, 1); }); at(g, 7.4, -27, .5, () => { F(g, y, "M-5.4 1C-5.4-6 5.4-6 5.4 1Z"); F(g, z, "M-4.2 .2C-4-3-2-4.2-.4-4C-2-3-2.6-1.6-2.6 .2Z"); O(g, y, 0, -4.8, 1); });
    at(g, 0, -24, S(t * 31) * v * .35, () => { L(g, d, .9, "M0 0V-6"); O(g, d, 0, -6.6, 1.7, 1.3); });
    O(g, d, .5, -13.6, 12, 12); O(g, m, 0, -14, 12, 12); O(g, h, -.7, -14.6, 11, 11); O(g, m, 0, -14, 10.4, 10.4); O(g, k.T("#fdf3da"), 0, -14, 9.2, 9.2); k.glow(0, -14, 15, "#ffe2a0", .22 * k.night);
    at(g, 0, -14, 0, () => { L(g, k.T("#5a4636"), .8, "M0-7.8V-6.6M7.8 0H6.6M0 7.8V6.6M-7.8 0H-6.6M3.9-6.7L3.5-6M6.7-3.9L6-3.5M6.7 3.9L6 3.5M3.9 6.7L3.5 6M-3.9 6.7L-3.5 6M-6.7 3.9L-6 3.5M-6.7-3.9L-6-3.5M-3.9-6.7L-3.5-6"); });
    at(g, 0, -14, t * .1, () => L(g, k.T("#33241c"), 1.6, "M0 .8V-4.2")); at(g, 0, -14, t * 1.2, () => L(g, k.T("#33241c"), 1.1, "M0 1.2V-6.6")); O(g, k.T("#c8402a"), 0, -14, 1.1);
  });
  if (v > .2) { g.globalAlpha = cl(v, 0, 1); L(g, k.T("#e8b44c"), .9, "M-15-32L-17-34M-16-28.6L-18.8-29M15-32L17-34M16-28.6L18.8-29"); g.globalAlpha = 1; }
  fall(4, 7); [-16, -12, -7.4, 6, 11.4, 16.4].forEach((x, i) => leaf(x, -.8 + i % 2 * .5, 1.2 + i * 1.3, i, 1, 1));
};
on("fav-september", "green-day-american-idiot", /^wake me up when/i);

// The Less I Know the Better: the school gym from its video, one shot on repeat
P["fav-hoop"] = (g, k, t) => {
  const u = t % 3.8, hop = (a, d, h, x0, x1) => { const w = (u - a) / d; return [x0 + (x1 - x0) * w, -3 - 4 * h * w * (1 - w)]; };
  const p = u < 1 ? [-17 + 20 * u, -3 - 102.3 * u + 79.3 * u * u] : u < 1.4 ? [3, -26 + 23 * ((u - 1) * 1.25 + (u - 1) * (u - 1) * 3.125)] : u < 2.3 ? hop(1.4, .9, 15, 3, -7) : u < 2.9 ? hop(2.3, .6, 7, -7, -13) : u < 3.3 ? hop(2.9, .4, 2.4, -13, -17) : [-17, -3];
  const w = u > 1 && u < 2 ? S((u - 1) * 16) * (2 - u) : 0, d = k.T("#4a3a5e"), h = k.T("#8f78ac"), x = p[0], y = p[1], c = cl(1 + y / 40, .2, 1);
  O(g, k.T("#c98a4e"), 0, 0, 22, 2.2); O(g, k.T("#e6b273"), -2, -.3, 18, 1.4); O(g, "rgba(30,14,20," + (.4 * c).toFixed(2) + ")", x, .1, 3.4 * c, .8 * c);
  L(g, d, 2.8, "M18.4 0V-22C18.4-26 17-27.6 12.6-28.4"); L(g, h, .9, "M17.8-1V-22C17.8-25.4 16.4-27 12.6-27.8"); L(g, d, 1.2, "M18.4-20L12.6-24"); F(g, k.T("#b03a78"), "M16-14H20.8V-1.4H16Z"); F(g, k.T("#e06aa4"), "M16-14H17.4V-1.4H16Z"); F(g, d, "M13.6 .8C14-1.4 22-1.4 22 .8Z");
  F(g, k.T("#b9c2d0"), "M9.4-38.8L14.4-40V-22.6L9.4-24Z"); F(g, k.T("#f4f5fa"), "M8.6-38.6L13.4-39.8V-23L8.6-24.2Z"); L(g, k.T("#d8447c"), .8, "M10-33.4L12.2-34V-27.4L10-27.8Z");
  g.lineWidth = 1.3; g.strokeStyle = k.T("#a83c1c"); g.beginPath(); g.ellipse(3, -25, 5.4, 1.5, 0, PI, 7 - .7); g.stroke();
  at(g, x, y, -t * 3, () => { O(g, k.T("#b8501c"), 0, 0, 3.3); O(g, k.T("#ee8a38"), 0, 0, 2.95); L(g, k.T("#5a2412"), .5, "M-3.1 0H3.1M0-3.1V3.1M-2.2-2.2C-.7-1-.7 1-2.2 2.2M2.2-2.2C.7-1 .7 1 2.2 2.2"); }); O(g, k.lit("#ffd9a0", .45 * k.up + .15), x - 1.1, y - 1.3, .9, .7);
  g.strokeStyle = k.T("#ffffff"); g.lineWidth = .7; g.lineCap = "round"; g.beginPath(); for (let i = 0; i < 6; i++) { const a = -5.2 + i * 2.08, b = -3 + i * 1.2; g.moveTo(3 + a, -24.6); g.quadraticCurveTo(3 + a * .7 + w, -20, 3 + b + w * 1.4, -15.4 - w); } for (let i = 0; i < 3; i++) { const r = 4.4 - i * .7; g.moveTo(3 - r + w * i * .5, -22 + i * 2.6); g.quadraticCurveTo(3 + w * i, -20.6 + i * 2.6, 3 + r + w * i * .5, -22 + i * 2.6); } g.stroke();
  L(g, k.T("#f0602c"), 1.4, "M-2.4-25C-2-23 8-23 8.4-25H9.4");
  if (k.snow > .3) F(g, k.T("#f4f8fc"), "M8.4-38.4L13.4-39.8L14.6-40L14.4-39L8.6-37.4Z");
};
on("fav-hoop", "tame-impala-currents", /^the less i know/i);
}
