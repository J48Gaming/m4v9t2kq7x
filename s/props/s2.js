{ // songs, part 2. on 0..1 = that song is playing. Speeds never depend on `on`, so nothing jumps while it eases in
const C = {}, D = (s) => C[s] || (C[s] = new Path2D(s)), S = Math.sin, A = (v) => Math.max(0, Math.min(1, v));
const F = (g, c, s) => { g.fillStyle = c; g.fill(D(s)); };
const L = (g, c, w, s) => { g.lineCap = g.lineJoin = "round"; g.strokeStyle = c; g.lineWidth = w; g.stroke(D(s)); };
const O = (g, c, x, y, a, b, r) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b == null ? a : b, r || 0, 0, 7); g.fill(); };
const at = (g, x, y, r, z, f) => { g.save(); g.translate(x, y); g.rotate(r); g.scale(z, z); f(); g.restore(); };

// Posthumous Forgiveness: the father's empty chair, the guitar he taught him on, a lantern left burning
P["song-posthumous"] = (g, k, t, on) => {
  on = A(on || 0); const w = k.T("#8a5a38"), h = k.T("#b98352"), d = k.T("#54331f"), f = .9 + .1 * S(t * 7) * S(t * 2.3);
  O(g, "rgba(10,20,10,.22)", 0, 0, 9, 1);
  L(g, d, 1, "M-3.6-8V-1.6M3-8V-1.6"); L(g, w, 1.2, "M-4-8L-4.6-19.4M3-8L3.4-19.4"); L(g, h, .4, "M-4.4-8.6L-5-19.4");
  F(g, w, "M-5.2-19.6C-2-20.6 1-20.6 4-19.6L3.9-17.2C1-18-2-18-5.1-17.2Z"); F(g, h, "M-5.2-19.6C-2-20.6 1-20.6 4-19.6L4-19C1-19.9-2-19.9-5.2-19Z"); L(g, w, .9, "M-3-17.4V-9M-.6-17.6V-9M1.6-17.4V-9");
  F(g, h, "M-4.6-9.6H3.4L4.8-7.4H-5.8Z"); F(g, d, "M-5.8-7.4H4.8V-6.2H-5.8Z"); L(g, w, 1.2, "M-5.2-6.4V-.2M4.2-6.4V-.2"); L(g, d, .7, "M-5-3.4H4");
  at(g, 6, -.2, -.24, 1, () => {   // the guitar
    F(g, k.T("#7a3d1a"), "M.4 0C-3.4 0-4-2.4-3.4-4.2C-3-5.4-2.2-5.8-2.4-6.8C-2.8-9 -1.4-10 .2-10S3-9 2.6-6.8C2.4-5.8 3.4-5.4 3.8-4.2C4.4-2.4 3.8 0 .4 0Z");
    F(g, k.T("#e0a052"), "M0-.4C-3.2-.4-3.7-2.4-3.1-4.1C-2.7-5.2-1.9-5.7-2.1-6.8C-2.4-8.8-1.2-9.6 0-9.6S2.4-8.8 2.1-6.8C1.9-5.7 2.7-5.2 3.1-4.1C3.7-2.4 3.2-.4 0-.4Z");
    O(g, k.T("#f4c680"), -1.3, -3.4, 1.1, 1.7, .3); O(g, k.T("#3c2012"), 0, -5.9, 1.05); L(g, k.T("#3c2012"), .8, "M-1-2.4H1"); L(g, k.T("#4a2a18"), 1.1, "M0-7V-16.4"); F(g, k.T("#4a2a18"), "M-.9-16.2L-1.1-19H1.1L.9-16.2Z"); L(g, k.T("#f6ead0", 0, .8), .3, "M0-2.4V-17");
  });
  k.glow(-7, -2.6, 7 + 8 * on, "#ffb454", A((.22 + .2 * k.night + .45 * on) * f));   // the lantern
  L(g, k.T("#33302e"), .5, "M-8.3-4.4C-8.3-7-5.7-7-5.7-4.4"); F(g, k.lit("#ffb648", .55 + .45 * on), "M-8.4-4.2H-5.6V-1H-8.4Z"); O(g, k.lit("#fff2c4"), -7, -2.3, .6, .9 + .3 * on * f); F(g, k.T("#33302e"), "M-8.6-4.2L-7.8-5.2H-6.2L-5.4-4.2ZM-8.9-1H-5.1V0H-8.9Z");
  if (on > .02) for (let i = 0; i < 6; i++) { const u = (t * .11 + i / 6) % 1, a = S(u * 3.14159) * on; O(g, k.lit("#ffdc94", A(a)), -6.6 + u * (3 + i * 1.7) + S(t * .8 + i * 2) * .9, -5 - u * 15, .55 + (i % 3) * .12); }
  if (k.snow > .3) F(g, k.T("#f4f8fc"), "M-5.3-19.5C-2-21.4 1-21.4 4.1-19.5C1-20.2-2-20.2-5.3-19.5Z");
};

// Bring Me to Life: a heart frozen in ice and thorns, until it is woken
P["song-bring-me"] = (g, k, t, on) => {
  on = A(on || 0); const q = (t * 1.15) % 1, b = (Math.exp(-90 * (q - .12) * (q - .12)) + .6 * Math.exp(-110 * (q - .4) * (q - .4))) * on;
  O(g, "rgba(10,20,10,.2)", 0, 0, 7.4, 1);
  F(g, k.T("#7fa9c4"), "M-6.6 0L-7-9.6L-4.4-14.4L2.6-15.4L6.6-11.4L7 0Z"); F(g, k.T("#b9d9e8"), "M-6.6 0L-7-9.6L-4.4-14.4L-3-11.4L-3.6 0Z"); F(g, k.T("#dff1f8"), "M-7-9.6L-4.4-14.4L2.6-15.4L6.6-11.4L3.6-10.8L-3-11.4Z"); F(g, k.T("#5a86a6"), "M3.6-10.8L6.6-11.4L7 0H4.2Z");
  k.glow(0, -6.4, 9 + 4 * b, "#ff3a3a", A(on * (.35 + .4 * b)));
  at(g, 0, -6, .08, 1.12 + .16 * b, () => {
    const p = "M0 4C-5.6 0-4.8-4.2-2.3-4.2C-1-4.2-.2-3.4 0-2.5C.2-3.4 1-4.2 2.3-4.2C4.8-4.2 5.6 0 0 4Z";
    F(g, k.T("#4d3f5c"), p); if (on > 0) F(g, k.lit("#d8202c", on), p); F(g, k.T("#7c6b8c", 0, 1 - on), "M-3.6-1C-3.6-3-2.6-3.6-1.6-3.2C-2.6-2.6-2.8-1.6-2.6 0Z"); if (on > 0) F(g, k.lit("#ff8a78", on), "M-3.6-1C-3.6-3-2.6-3.6-1.6-3.2C-2.6-2.6-2.8-1.6-2.6 0Z");
  });
  F(g, k.T("#e8f6fc", 0, .28), "M-5-1L-1.4-11.2H1L-2.4-1Z");
  const c = "M2.6-15.4L1-12.4L2.4-10.4L.6-7.6L1.8-5.4L.4-3M2.4-10.4L5.4-8.4M.6-7.6L-3.4-8.6L-6.9-7M1.8-5.4L5-3.4";
  L(g, k.T("#f2fbff", 0, .9), .5, c); if (on > 0) L(g, k.lit("#ff6a50", A(on * (.55 + .45 * b))), .6, c);
  L(g, k.T("#2a2228"), .75, "M-7 .4C-7.4-3.4-3-2.4 0-2.2C4-2 7.6-3.2 6.8-6.4C6.4-8 5-7.6 5.2-6.6M-7-1.4C-8-4.4-6.6-6-5.4-5.4"); L(g, k.T("#2a2228"), .5, "M-4.8-2.6L-5.2-4M-1.6-2.3L-1-3.6M2-2.2L1.6-.8M4.8-3L5.6-1.8M6.8-5.2L7.8-5.6M-7.2-3L-8-3.2");
  if (k.snow > .3) F(g, k.T("#f8fbfe"), "M-4.8-14.1L2.6-15.8L6.8-11.6C4-13.4 0-13.4-4.8-14.1Z");
};

// Yellow: look how they shine
const star = "M0-3.4L1-1.3L3.2-1L1.6 .6L2 2.8L0 1.7L-2 2.8L-1.6 .6L-3.2-1L-1-1.3Z";
P["song-yellow"] = (g, k, t, on) => {
  on = A(on || 0);
  [[-9, -2.4, .95, -.2], [-3, 4.2, .7, .3], [.6, -4, 1.15, .1], [6.4, 2.6, .85, -.1], [10.4, -4.4, .62, .25]].forEach(([x, y, z, r], i) => {
    const w = .5 + .5 * S(t * (1.7 + i * .37) + i * 2.1), v = .35 * (1 - on) + on * (.55 + .45 * w);
    at(g, x, y + S(t * .5 + i) * .25, r + S(t * .6 + i * 1.7) * .08, z * (1 + on * .16 * w), () => {
      k.glow(0, 0, 5.4 + 2.6 * on, "#ffd23c", A(.08 + .62 * v * on + .14 * k.night)); g.lineJoin = "round"; g.lineWidth = 1; g.strokeStyle = g.fillStyle = k.lit("#f3bd35", .72 + .28 * on); g.fill(D(star)); g.stroke(D(star));
      F(g, k.lit("#fff0a4", A(.4 + .6 * v)), "M0-3.4L1-1.3L0 0L-1.6 .6L-3.2-1L-1-1.3Z"); if (on > 0) { g.globalAlpha = A(on * w * w * .6); L(g, k.lit("#fff8d2"), .3, "M0-5.4V-4.4M-5-.6H-4.2M4.2-.6H5"); g.globalAlpha = 1; }
    });
  });
};
P["song-yellow"].sky = true;

// City of Stars: the pier at dusk, one street lamp, nobody there
P["song-city-of-stars"] = (g, k, t, on) => {
  on = A(on || 0); const w = k.T("#8a6248"), h = k.T("#c09468"), d = k.T("#4b3530"), m = k.T("#2f3b42"), v = .3 + .3 * k.night + .4 * on;
  L(g, d, 1.1, "M-10.6-4V.6M-4.6-4V1.4M2-4V1.6M8.6-4V1.8"); L(g, d, .5, "M-10.6-.6L-4.6-3.4M-4.6-.4L2-3.4M2-.2L8.6-3.4");
  F(g, w, "M-13-5.4H12.6V-3.4H-13Z"); F(g, h, "M-13-5.8H12.8V-4.8H-13Z"); L(g, d, .35, "M-10-4.8V-3.5M-6.8-4.8V-3.5M-3.6-4.8V-3.5M-.4-4.8V-3.5M2.8-4.8V-3.5M6-4.8V-3.5M9.2-4.8V-3.5");
  L(g, w, .9, "M-11.6-5.6V-13.6M-6-5.6V-9.6M-.4-5.6V-9.6M11.8-5.6V-9.8"); L(g, h, .8, "M-11.6-9.4H11.8"); L(g, w, .5, "M-11.6-7.5H11.8");
  L(g, m, 1.1, "M6-5.6V-20"); L(g, m, 2, "M6-5.8V-8"); L(g, m, .7, "M4.4-18.4H7.6");
  k.glow(6, -21.4, 9 + 4 * on, "#ffd27c", A(v * (.95 + .05 * S(t * 5)))); O(g, k.lit("#ffe6a6"), 6, -21.6, 1.9, 2.1); O(g, k.lit("#fffbe8"), 5.5, -22, .9); F(g, m, "M4.6-23.2C5-24.6 7-24.6 7.4-23.2ZM4.9-20H7.1L6.7-19.2H5.3Z");
  L(g, m, .35, "M-11.6-13.4C-7-10.4 1-12 6-18.4");
  for (let i = 0; i < 6; i++) { const u = (i + .8) / 6.6, n = 1 - u, x = -11.6 * n * n * n - 21 * n * n * u + 3 * n * u * u + 6 * u * u * u, y = -13.4 * n * n * n - 31.2 * n * n * u - 36 * n * u * u - 18.4 * u * u * u + .7, s = .5 + .5 * S(t * 2.6 + i * 1.9), c = ["#ffd98a", "#ffb0a0", "#b8d4ff"][i % 3]; if (on > 0) { O(g, k.lit(c, A(on * (.08 + .14 * s))), x, y, 2.5); O(g, k.lit(c, A(on * (.12 + .24 * s))), x, y, 1.5); } O(g, k.lit(c, A(.65 + .35 * on * s)), x, y, .62 + .22 * on * s); }
  g.fillStyle = k.lit("#ffd98a", A(.18 + .5 * on)); for (let i = 0; i < 3; i++) { const l = 3.4 - i * .8 + S(t * 1.8 + i * 2) * .7; g.fillRect(6 - l / 2 + S(t * 1.3 + i) * .5, -1.6 + i * 1.2, l, .45); }
  if (k.snow > .3) L(g, k.T("#f4f8fc"), .7, "M-12.8-6H-7M-5-6H4.6M7.6-6H12.4");
};

// Ma Meilleure Ennemie: two lights that cannot leave each other and never touch
P["song-ennemie"] = (g, k, t, on) => {
  on = A(on || 0);
  const pair = (sp, al, sz) => { for (let j = 0; j < 2; j++) {
    const c = j ? "#ff6fb4" : "#58b4ff", e = j ? "#ffd9ec" : "#dcf1ff", pos = (b) => { const a = b * sp + j * Math.PI, r = .82 + .18 * S(b * sp * .31), x = Math.cos(a) * 7.8 * r, y = S(a) * 4.8 * r; return [x * .966 + y * .26, y * .966 - x * .26]; };
    let p = pos(t); g.lineCap = "round"; g.strokeStyle = k.lit(c); k.glow(p[0], p[1], 3.6 + 2.6 * sz, c, A(al * (.4 + .4 * sz))); const [x, y] = p;
    for (let i = 1; i < 10; i++) { const n = pos(t - i * .17 / sp), f = 1 - i / 10; g.globalAlpha = A(al * f * (.55 + .35 * sz)); g.lineWidth = .3 + 1.5 * f; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(n[0], n[1]); g.stroke(); p = n; }
    g.globalAlpha = al; O(g, k.lit(c), x, y, 1.35 + .25 * sz); O(g, k.lit(e), x, y, .75 + .25 * sz); g.globalAlpha = 1; } };
  if (on < 1) pair(.8, 1 - on, 0); if (on > 0) pair(2.6, on, 1);   // slow pair fades into the fast one
};
P["song-ennemie"].sky = true;
}
