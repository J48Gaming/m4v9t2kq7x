// ten small lasting details, one per most-played song. P[id](g, k, t, on): on 1 = that song is playing. Ground: origin = middle of the base. .sky: origin = the middle. top-10: origin = the middle, on a trunk
{
  const R = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const C = (g, c, x, y, r, ry) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, ry || r, 0, 0, 6.2832); g.fill(); };
  const F = (g, c, p) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.fill(); };
  const L = (g, c, w, p) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); };
  const heart = (g, s) => { g.beginPath(); g.moveTo(0, s); g.bezierCurveTo(-s * 1.7, -s * .15, -s * .95, -s * 1.25, 0, -s * .5); g.bezierCurveTo(s * .95, -s * 1.25, s * 1.7, -s * .15, 0, s); };
  // Posthumous Forgiveness: a stone bench, a lantern left burning on it
  P["top-1"] = (g, k, t, on = 0) => { const f = .5 + .5 * Math.sin(t * (on ? 7 : 1.6)) * Math.sin(t * 2.3);
    R(g, k.T("#6f7478"), -5.5, -4, 2.6, 4); R(g, k.T("#6f7478"), 2.9, -4, 2.6, 4); R(g, k.T("#8d9396"), -5.5, -4, 1, 4); R(g, k.T("#8d9396"), 2.9, -4, 1, 4);
    R(g, k.T("#8b9194"), -7, -5.8, 14, 2); R(g, k.T(k.snow > .3 ? "#eef4fa" : "#b9bfc0"), -7, -6.2, 14, .9); R(g, k.T("#6b7a5c"), -4.6, -4.9, 2, .7);
    k.glow(2.6, -9, on ? 13 : 8, "#ffc061", (on ? .6 : .32) + .12 * f);
    g.strokeStyle = k.T("#2c3136"); g.lineWidth = .6; g.beginPath(); g.arc(2.6, -13.2, 1.7, 3.3, 6.1); g.stroke();
    R(g, k.lit("#ffd98c"), 1, -11.4, 3.2, 4.4); C(g, k.lit("#fff6d8"), 2.6, -8.8, .7, 1.1 + .3 * f);
    R(g, k.T("#2c3136"), .5, -7.2, 4.2, 1); R(g, k.T("#2c3136"), .7, -11.4, .6, 4.4); R(g, k.T("#2c3136"), 3.9, -11.4, .6, 4.4); F(g, k.T("#3f464c"), [.3, -11.2, 1.7, -13, 3.5, -13, 4.9, -11.2]); };
  // Paranoid Android: a tiny old tin robot sitting and looking out, one eye lit
  P["top-2"] = (g, k, t, on = 0) => { const a = Math.sin(t * (on ? 1.1 : .3)), e = on ? .85 + .15 * Math.sin(t * 5) : .6 + .1 * Math.sin(t);
    R(g, k.T("#8fa0a3"), -4, -6.3, 4.6, 6.3); R(g, k.T("#b4c2c2"), -4, -6.3, 1.2, 6.3); R(g, k.T("#6d7a7e"), -.2, -6.3, .8, 6.3); R(g, k.T("#a8603c"), -2.3, -5.1, 1.5, 1.1);
    const kick = on ? .35 * Math.max(0, Math.sin(t * 3)) : 0; L(g, k.T("#566265"), 1.3, [0, -1.3, 3.2, -1.3 - kick]); L(g, k.T("#a3b2b4"), 1.2, [-1, -.7, 2.6, -.7]); R(g, k.T("#566265"), 3.1, -3.1 - kick, 1.3, 2.6); R(g, k.T("#8fa0a3"), 2.4, -2.6, 1.3, 2.6);
    L(g, k.T("#c2cecd"), 1, [-2.6, -5.4, -2.2, -3, .6, -1.9]);
    g.translate(-1.5, -6.3); g.rotate(a * (on ? .14 : .04) - .06); L(g, k.T("#6d7a7e"), .5, [-1.2, -4, -1.5, -5.2]); C(g, k.T("#c2563c"), -1.5, -5.2, .55);
    R(g, k.T("#9fb0b2"), -2.8, -4.2, 5.8, 3.9); R(g, k.T(k.snow > .3 ? "#eef4fa" : "#c9d5d4"), -2.8, -4.2, 5.8, .8); R(g, k.T("#74848a"), 2.3, -3.4, .7, 3.1);
    const x = a * (on ? .4 : .1) + .2; C(g, k.T("#3a464b"), x - 1.2, -2, .95); C(g, k.T("#3a464b"), x + 1.3, -2, .95); k.glow(x + 1.3, -2, on ? 6 : 3, "#ffcf5a", e * (on ? .8 : .5)); C(g, k.lit("#ffe08a", e), x + 1.3, -2, .8); };
  // ALL THE LOVE: a red heart balloon tied to a stick
  P["top-3"] = (g, k, t, on = 0) => { const s = Math.sin(t * (on ? 1.5 : .6)) * (on ? 1.3 : .6), x = .5 + s, y = -15.4 + (on ? .4 * Math.sin(t * 2.2) : 0);
    L(g, k.T("#7a5a3c"), 1.2, [-.6, 0, 0, -6.5]); L(g, k.T("#a07a52"), .4, [-.9, 0, -.3, -6.5]); if (k.snow > .3) C(g, k.T("#eef4fa"), 0, -6.7, .8, .5);
    g.strokeStyle = k.T("#e8e2d4", .1); g.lineWidth = .45; g.beginPath(); g.moveTo(-.1, -5.6); g.quadraticCurveTo(1 - s * .6, -8.6, x, y + 4.4); g.stroke();
    if (on) k.glow(x, y, 9, "#ff5a5a", .4 + .12 * Math.sin(t * 2.2));
    g.translate(x, y); g.rotate(s * .1); F(g, k.T("#8f1f2b"), [-.8, 4.9, 0, 3.8, .8, 4.9]); g.fillStyle = k.T("#a92534"); heart(g, 4.2); g.fill(); g.translate(-.45, -.35); g.fillStyle = k.T("#d8394a"); heart(g, 3.5); g.fill(); if (on) { g.fillStyle = k.lit("#ff4d5e", .55); g.fill(); }
    g.rotate(-.6); C(g, k.T("#ffb3b0"), -.5, -2.6, 1.1, .6); };
  // Dirty Diana: a vintage microphone on a stand, a thin spotlight when it plays
  P["top-4"] = (g, k, t, on = 0) => {
    if (on) { const q = g.createLinearGradient(0, -34, 0, 0); q.addColorStop(0, k.lit("#fff0c8", 0)); q.addColorStop(.4, k.lit("#fff0c8", .3)); q.addColorStop(1, k.lit("#fff0c8", .16)); const s = Math.sin(t * .7) * .8; F(g, q, [-3.4 + s, -34, -2 + s, -34, 5.5, 0, -5.5, 0]); C(g, k.lit("#fff0c8", .35), 0, -.3, 5.5, 1.1); }
    C(g, k.T("#23272b"), 0, -.6, 3.6, 1); C(g, k.T("#4b5258"), -.3, -1, 3, .7); R(g, k.T("#5d656c"), -.5, -11, 1, 10); R(g, k.T("#a9b2b8"), -.5, -11, .4, 10); R(g, k.T("#23272b"), -.9, -7, 1.8, 1);
    g.translate(0, -13.8); g.rotate(-.16 + (on ? .03 * Math.sin(t * 2) : 0)); L(g, k.T("#4b5258"), .8, [-2.9, .2, -2.5, 3, 2.5, 3, 2.9, .2]);
    g.fillStyle = k.T("#8d979e"); g.beginPath(); g.roundRect(-2.5, -4, 5, 7.2, 2.4); g.fill(); g.fillStyle = k.T("#c9d1d5"); g.beginPath(); g.roundRect(-2.5, -4, 3.2, 7.2, 2.2); g.fill(); if (on) { g.fillStyle = k.lit("#fff2d0", .5); g.fill(); }
    for (let i = -1.4; i < 1.8; i += 1.05) R(g, k.T("#3b4248"), -1.9, i - 1, 3.8, .45); R(g, k.T("#eef2f4"), -2.5, .9, 5, .8);
    if (on) k.glow(-1, -2.5, 5, "#fff0c8", .22 + .06 * Math.sin(t * 3)); };
  // Creep: one white feather floating
  P["top-5"] = (g, k, t, on = 0) => { const w = on ? 1 : .35, s = Math.sin(t * (on ? 1.1 : .5)); g.translate(s * 2.4 * w, (1 - s * s) * 1.8 * w - .4); g.rotate(-.3 + s * .5 * w); if (on) k.glow(0, 0, 8, "#dcecff", .22);
    const vane = () => { g.beginPath(); g.moveTo(-3.8, 1.5); g.bezierCurveTo(-3, -.6, .5, -3.2, 5.9, -2.6); g.bezierCurveTo(5.2, -.8, 3.9, .5, 2.5, 1.1); g.lineTo(1.9, .5); g.lineTo(1.5, 1.6); g.bezierCurveTo(0, 2.2, -2, 2.3, -3.8, 1.5); };
    g.fillStyle = k.T("#fbfcfd"); vane(); g.fill(); g.fillStyle = k.T("#c6d3df"); g.beginPath(); g.moveTo(-3.8, 1.5); g.quadraticCurveTo(1.6, .6, 5.9, -2.6); g.bezierCurveTo(5.2, -.8, 3.9, .5, 2.5, 1.1); g.lineTo(1.9, .5); g.lineTo(1.5, 1.6); g.bezierCurveTo(0, 2.2, -2, 2.3, -3.8, 1.5); g.fill();
    g.fillStyle = k.lit("#e4eefa", k.night * (on ? .6 : .25)); vane(); g.fill(); g.strokeStyle = k.T("#8495a6"); g.lineWidth = .35; g.beginPath(); g.moveTo(-6, 1.9); g.quadraticCurveTo(1.4, .8, 5, -2); g.stroke(); };
  // Fake Plastic Trees: a too regular little tree, flat shiny discs in a pot
  P["top-6"] = (g, k, t, on = 0) => { if (on) g.rotate(.02 * Math.sin(t * 1.7)); R(g, k.T("#9aa79a"), -.4, -15, .8, 12);
    F(g, k.T("#c9663e"), [-2.9, -3.6, 2.9, -3.6, 2.1, 0, -2.1, 0]); F(g, k.T("#e58a5c"), [-2.9, -3.6, -1.4, -3.6, -1.2, 0, -2.1, 0]); R(g, k.T(k.snow > .3 ? "#eef4fa" : "#eda077"), -3.3, -4.3, 6.6, 1.1);
    const D = [], wave = on ? (t * 5) % 18 - 9 : 99; for (let r = 0; r < 4; r++) { const n = [4, 4, 3, 2][r], y = -6.3 - r * 2.7; R(g, k.T("#9aa79a"), -(n - 1) * 1.5, y - .2, (n - 1) * 3, .4); for (let i = 0; i < n; i++) D.push((i - (n - 1) / 2) * 3, y); }
    const all = (c, r, dx, dy, f) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < D.length; i += 2) if (!f || f(D[i])) { g.moveTo(D[i] + dx + r, D[i + 1] + dy); g.arc(D[i] + dx, D[i + 1] + dy, r, 0, 6.2832); } g.fill(); };
    all(k.T("#1fae5e"), 1.32, 0, 0); if (on) all(k.lit("#3ddc84", .45), 1.32, 0, 0); all(k.lit("#eafff0", .75), 1.32, 0, 0, (x) => Math.abs(x - wave) < 1.2);
    g.strokeStyle = k.T("#c8ffd8", 0, .85); g.lineWidth = .5; g.beginPath(); for (let i = 0; i < D.length; i += 2) { g.moveTo(D[i] - .8, D[i + 1] + .1); g.lineTo(D[i] + .1, D[i + 1] - .8); } g.stroke(); };
  // The Windmills Of Your Mind: an old windmill far off, turning
  P["top-7"] = (g, k, t, on = 0) => { const f = .2, a = t * (on ? 1.3 : .22) + .35;
    F(g, k.T("#b9ab96", f), [-3.4, -19, 3.4, -19, 5.6, 0, -5.6, 0]); F(g, k.T("#ddd2bd", f), [-3.4, -19, -.6, -19, -1.4, 0, -5.6, 0]); F(g, k.T("#94866f", f), [1.9, -19, 3.4, -19, 5.6, 0, 3.2, 0]);
    R(g, k.T("#8b7d68", f), -4.3, -11.6, 8.6, .7); F(g, k.T("#6e4a3c", f), [-4.2, -18.6, -2.8, -21.8, 0, -23.2, 2.8, -21.8, 4.2, -18.6]); F(g, k.T(k.snow > .3 ? "#eef4fa" : "#916552", f), [-4.2, -18.6, -2.8, -21.8, 0, -23.2, -.8, -20.6]);
    R(g, k.T("#54463a", f), -1.2, -4, 2.4, 4); const c = on || k.night > .4; if (c) k.glow(0, -8.2, on ? 6 : 4, "#ffc061", on ? .6 : .3); R(g, c ? k.lit("#ffd27a", .9) : k.T("#54463a", f), -.8, -9.2, 1.6, 2);
    g.translate(0, -20); g.rotate(a); const all = (c, list) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < 4; i++) { g.rotate(1.5708); for (const q of list) g.rect(q[0], q[1], q[2], q[3]); } g.fill(); };
    all(k.T("#54463a", f), [[-.35, -13, .7, 13]]); all(k.T("#f1e8d6", f), [[.3, -12.6, 2.6, 9.2]]); all(k.T("#b3a48c", f), [[1.5, -12.6, .35, 9.2], [.3, -10.4, 2.6, .35], [.3, -8.1, 2.6, .35], [.3, -5.8, 2.6, .35]]); C(g, k.T("#43372e", f), 0, 0, 1.1); };
  // Sparks: a small campfire, a few sparks rising
  P["top-8"] = (g, k, t, on = 0) => { const w = Math.sin(t * 6) * .5 + Math.sin(t * 9.7) * .3, h = on ? 1.2 : .85; k.glow(0, -3.5, on ? 15 : 9, "#ff9a3c", (on ? .6 : .38) + .08 * w);
    for (const x of [-5, -2.7, 2.7, 5]) C(g, k.T(k.snow > .3 ? "#cdd6de" : "#7d8285"), x, -.6, 1, .8);
    L(g, k.T("#5a3a26"), 1.6, [-4, -.8, 3.4, -2.2]); L(g, k.T("#7d5335"), 1.6, [4, -.8, -3.4, -2.2]); C(g, k.T("#c99a6a"), 4, -.8, .7);
    const fl = (c, r, H, d) => { g.fillStyle = k.lit(c); g.beginPath(); g.moveTo(-r, -2.4); g.bezierCurveTo(-r * 1.2, -H * .55, -r * .1, -H * .6, w * d, -H); g.bezierCurveTo(r * .3, -H * .65, r * 1.3, -H * .5, r, -2.4); g.quadraticCurveTo(0, -.6, -r, -2.4); g.fill(); };
    fl("#e8622c", 3.1, 8.6 * h, 1); fl("#ffa63e", 2.1, 6.6 * h, -.8); fl("#ffe9a0", 1.1, 4.6 * h, .5);
    for (let i = 0, n = on ? 8 : 3; i < n; i++) { const p = (t * (on ? .55 : .25) + i * .377) % 1; C(g, k.lit("#ffd27a", Math.max(0, Math.sin(p * 3.1416))), Math.sin(i * 2.4 + p * 4) * (1 + p * 3), -5 - p * (on ? 14 : 7), .55 - p * .2); } };
  // Jigsaw Falling Into Place: one piece the colour of the sky; it settles into its gap when the song plays
  const jig = (g) => { const s = 3.3; g.beginPath(); g.moveTo(-s, -s); g.lineTo(-1, -s); g.arc(0, -s - .9, 1.35, 2.4, .74); g.lineTo(s, -s); g.lineTo(s, -1); g.arc(s + .9, 0, 1.35, 3.97, 2.31); g.lineTo(s, s); g.lineTo(1, s); g.arc(0, s - .9, 1.35, .74, 2.4, true); g.lineTo(-s, s); g.lineTo(-s, 1); g.arc(-s + .9, 0, 1.35, 2.31, 3.97, true); g.closePath(); };
  P["top-9"] = (g, k, t, on = 0) => { let x = 0, y = .4 * Math.sin(t * .5), a = t * .16, al = 1;
    if (on) { const c = (t % 11) / 11, p = Math.min(1, c / .55), e = 1 - p * p * (3 - 2 * p), o = Math.min(1, (1 - c) * 9); al = Math.min(1, c * 12, o); x = 1.6 - 6 * e; y = 1.4 - 5 * e + Math.sin(c * 16) * e; a = -2.4 * e;
      g.save(); g.translate(1.6, 1.4); jig(g); g.fillStyle = k.T("#33506e", .2, .45 * o); g.fill(); g.strokeStyle = k.lit("#dff0fb", .7 * o); g.lineWidth = .5; g.stroke(); g.restore(); if (p === 1) k.glow(1.6, 1.4, 10, "#cfeaff", .5 * o * Math.max(0, Math.min(1, (c - .55) * 9))); }
    g.globalAlpha *= Math.max(0, al); g.translate(x, y); g.rotate(a); g.save(); g.translate(Math.sin(a) * .6 + .1, Math.cos(a) * .6); jig(g); g.fillStyle = k.T("#5f93b8"); g.fill(); g.restore(); jig(g); g.fillStyle = k.T("#b5dcf2"); g.fill(); g.fillStyle = k.lit("#a9d4f0", k.night * (on ? .6 : .2)); g.fill(); g.strokeStyle = k.T("#e6f5fd"); g.lineWidth = .4; g.stroke(); };
  // Heartless: a small heart cut into bark, cracked through. Origin = its middle, on a trunk
  P["top-10"] = (g, k, t, on = 0) => { if (on) k.glow(0, 0, 6, "#ff8a4a", .45 + .15 * Math.sin(t * 2)); g.translate(0, .1); heart(g, 2.6); g.fillStyle = k.T("#c79a68"); g.fill(); g.strokeStyle = k.T("#2e1d13"); g.lineWidth = .6; g.stroke();
    g.save(); g.translate(.25, .3); heart(g, 2.5); g.strokeStyle = on ? k.lit("#ffb070", .75 + .2 * Math.sin(t * 2)) : k.T("#e6c090", 0, .5); g.lineWidth = .35; g.stroke(); g.restore();
    L(g, k.T("#2e1d13"), .6, [.3, -2, -.6, -.8, .6, .2, -.3, 1.2, .1, 2.8]); if (on) L(g, k.lit("#ffd9a0", .8), .3, [.3, -1.6, -.6, -.8, .6, .2, -.3, 1.2]); };
  P["top-5"].sky = P["top-9"].sky = true;
}
