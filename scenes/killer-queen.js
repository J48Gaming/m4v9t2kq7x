// Original drawing; no cover art, logos, characters or lyrics.
{
  // an extravagant salon through one night. Lengths are in units of u. Local colours are painted once, then multiplied by three light maps: dusk, candle gold, rose morning
  let S = null;
  const PI = Math.PI, PER = 108, G = "#e8b866", GH = "#fff0bd", GD = "#8c5c2e";
  const make = (w, h, q, f, solid) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d", { alpha: !solid }); g.scale(q, q); f(g); return c; };
  const lin = (g, x0, y0, x1, y1, cs) => { const q = g.createLinearGradient(x0, y0, x1, y1); cs.forEach((c, i) => q.addColorStop(i / (cs.length - 1), c)); return q; };
  const box = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const el = (g, c, x, y, a, b, r) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b == null ? a : b, r || 0, 0, 7); g.fill(); };
  const path = (g, d, c, sc, lw) => { const q = new Path2D(d); if (c) { g.fillStyle = c; g.fill(q); } if (sc) { g.strokeStyle = sc; g.lineWidth = lw || 1; g.stroke(q); } };
  const frame = (g, x, y, w, h, lw) => { g.lineWidth = lw; g.strokeStyle = GD; g.strokeRect(x + .5, y + .7, w, h); g.strokeStyle = G; g.strokeRect(x, y, w, h); g.lineWidth = lw * .35; g.strokeStyle = GH; g.strokeRect(x - lw * .25, y - lw * .25, w, h); };
  const shadow = (g, x, y, a, b, al) => { g.save(); g.translate(x, y); g.scale(1, b / a); const q = g.createRadialGradient(0, 0, 0, 0, 0, a); q.addColorStop(0, "rgba(16,8,18," + al + ")"); q.addColorStop(.6, "rgba(16,8,18," + al * .6 + ")"); q.addColorStop(1, "rgba(16,8,18,0)"); g.fillStyle = q; g.fillRect(-a, -a, 2 * a, 2 * a); g.restore(); };
  const arch = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x, y + h); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + w / 2, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h); g.closePath(); };

  const windowAt = (g, k, x, hy, m) => {   // glass and view only; painted after the light so it stays luminous
    const y = 38, b = hy - 8, w = 44; g.save(); arch(g, x - 22, y, w, b - y, 20); g.clip();
    g.fillStyle = lin(g, 0, y, 0, b, [["#26325f", "#75578c", "#e08a94", "#ffc79a"], ["#0a1736", "#12294e", "#22466a", "#35627a"], ["#8f8fc4", "#e29bb4", "#ffbfa6", "#ffe6bd"]][m]); g.fillRect(x - 22, y, w, b - y);
    const r = k.rng(77); if (m === 1) { for (let i = 0; i < 34; i++) el(g, k.col("#eaf2ff", .3 + r() * .6), x - 22 + r() * 44, y + r() * 60, .25 + r() * .35); k.glow(g, x + 7, y + 25, 20, "#bcd8f0", .4); el(g, "#f6efd4", x + 7, y + 25, 5.2); el(g, "#dcd5c0", x + 5.6, y + 24, 1.2); el(g, "#e4dcc4", x + 8.8, y + 27, .9); }
    if (m === 2) k.glow(g, x + 4, b - 22, 34, "#fff0c0", .7);
    const c = [["#8a5a80", "#4a3a62"], ["#1c3a56", "#0d2039"], ["#d28f9f", "#9a6c8c"]][m]; for (let j = 0; j < 2; j++) { g.fillStyle = c[j]; let X = x - 24; while (X < x + 24) { const bw = 4 + r() * 6, t = b - 16 + j * 8 - r() * 13; g.fillRect(X, t, bw + .3, 60); if (r() < .4) g.fillRect(X + bw * .4, t - 5, .9, 6); else if (r() < .4) { g.beginPath(); g.arc(X + bw / 2, t + .4, bw * .42, PI, 0); g.fill(); } if (m < 2) for (let i = 0; i < 5; i++) if (r() < (m ? .75 : .4)) { g.fillStyle = "#ffd890"; g.fillRect(X + 1 + r() * (bw - 2), t + 1.5 + r() * 14, .7, 1); g.fillStyle = c[j]; } X += bw; } }
    g.restore(); g.fillStyle = ["#6d6480", "#a08a62", "#e8c0a4"][m]; g.fillRect(x - .9, y, 1.8, b - y); for (const v of [.3, .55, .8]) g.fillRect(x - 22, y + (b - y) * v, w, 1.2); g.lineWidth = 2.4; g.strokeStyle = ["#7d7088", "#c39a58", "#f2cba4"][m]; arch(g, x - 22, y, w, b - y, 20); g.stroke();
  };
  const curtain = (g, x, hy, s) => {   // heavy velvet, tied back, s = side
    g.save(); g.translate(x, 0); g.scale(s, 1); const b = hy + 3, t = hy - 38;
    path(g, `M35 32L8 32C12 62 20 ${t - 12} 26 ${t}C21 ${t + 12} 20 ${b - 8} 19 ${b}L38 ${b}L37 ${t}Z`, lin(g, 8, 0, 38, 0, ["#c93d63", "#e76a86", "#8f2749", "#c94a6c", "#741d3c"]));
    g.lineWidth = .9; for (let i = 0; i < 6; i++) { const a = 11 + i * 4.3, m = 27 + i * 1.7, e = 21 + i * 2.9; path(g, `M${a} 32C${a + 3} 60 ${m - 4} ${t - 12} ${m} ${t}C${m - 3} ${t + 12} ${e} ${b - 14} ${e} ${b}`, null, i % 2 ? "rgba(255,170,180,.45)" : "rgba(70,8,34,.55)", i % 2 ? .7 : 1.3); }
    path(g, `M25 ${t - 1}Q31 ${t + 3} 38 ${t - 1}L38 ${t + 2}Q31 ${t + 6} 25 ${t + 2}Z`, G); path(g, `M28 ${t + 3}L27 ${t + 12}L30 ${t + 12}Z`, G); el(g, GH, 28.3, t + 4, 1.1); box(g, G, 19, b - 2, 19, 1); g.restore();
  };
  const valance = (g, x) => { path(g, `M${x - 38} 32L${x + 38} 32L${x + 38} 45Q${x + 32} 52 ${x + 26} 44Q${x + 13} 56 ${x} 44Q${x - 13} 56 ${x - 26} 44Q${x - 32} 52 ${x - 38} 45Z`, lin(g, 0, 32, 0, 52, ["#8d2446", "#d9506f", "#a83255"])); path(g, `M${x + 38} 45Q${x + 32} 52 ${x + 26} 44Q${x + 13} 56 ${x} 44Q${x - 13} 56 ${x - 26} 44Q${x - 32} 52 ${x - 38} 45`, null, G, 1.3); for (let j = -1; j < 2; j += 2) for (let i = 0; i < 3; i++) path(g, `M${x + j * 24} 34Q${x + j * 13} ${42 + i * 3} ${x + j * 3} 34`, null, "rgba(80,10,38,.4)", .8); box(g, lin(g, 0, 29, 0, 34, [GH, G, GD]), x - 40, 29.5, 80, 4); };

  const damask = (k) => make(18, 26, 4, (g) => { const m = (x, y) => { g.save(); g.translate(x, y); for (const s of [-1, 1]) { g.save(); g.scale(s, 1); path(g, "M0-9C3-6 4-3 1.5 0C5-2 7 0 6 3C5 6 2 5 0 8C1 4 0 2 0 0ZM1-10C3-12 5-10 4-8", "#58b8a6"); path(g, "M0 9C3 8 5 9 6 11", null, "#58b8a6", .6); g.restore(); } g.restore(); }; g.globalAlpha = .3; m(9, 13); m(0, 0); m(18, 0); m(0, 26); m(18, 26); });

  const bottle = (g, x, y, i, z) => {   // perfume bottles, five shapes
    const c = ["#f58aa4", "#ffd27a", "#5fd0c0", "#c79af0", "#ffb08a"][i % 5]; g.save(); g.translate(x, y); g.scale(z, z); const f = lin(g, -3, 0, 3, 0, ["#ffffff", c, c, "#6a3a50"]);
    if (i % 5 === 0) { el(g, f, 0, -3, 3, 3); box(g, G, -.8, -7.6, 1.6, 2); el(g, GH, 0, -8.4, 1.1); } else if (i % 5 === 1) { box(g, f, -2.3, -6, 4.6, 6); box(g, G, -1, -8, 2, 2); box(g, GH, -1.4, -9.4, 2.8, 1.6); } else if (i % 5 === 2) { path(g, "M-3 0L-1-8L1-8L3 0Z", f); el(g, G, 0, -9, 1.3); } else if (i % 5 === 3) { path(g, "M0 0L-3.4-3.5L0-7L3.4-3.5Z", f); box(g, G, -.7, -8.8, 1.4, 2); path(g, "M0-12L1.4-9.6L0-8.4L-1.4-9.6Z", GH); } else { path(g, "M-2 0C-4-4-1-5-1-7L1-7C1-5 4-4 2 0Z", f); box(g, G, -1.2, -8, 2.4, 1); el(g, c, 3.6, -8, 1.5); path(g, "M1-7.6L3-8", null, G, .5); }
    g.globalAlpha = .8; box(g, "#fff", -1.6, -4.4, .6, 2.6); g.restore();
  };
  const cabinet = (g, k, x, hy) => {
    const b = hy + 7, t = hy - 82, wd = (a, c) => lin(g, a, 0, c, 0, ["#b06a48", "#8a4a38", "#5c2c2c"]); shadow(g, x + 6, b, 36, 6, .75);
    path(g, `M${x - 25} ${t}C${x - 18} ${t - 1} ${x - 12} ${t - 9} ${x} ${t - 10}C${x + 12} ${t - 9} ${x + 18} ${t - 1} ${x + 25} ${t}Z`, wd(x - 25, x + 25), G, 1); path(g, `M${x - 6} ${t - 3}C${x - 4} ${t - 9} ${x + 4} ${t - 9} ${x + 6} ${t - 3}Q${x} ${t - 6} ${x - 6} ${t - 3}`, G);
    box(g, wd(x - 24, x + 24), x - 23, t, 46, 84); box(g, G, x - 25, t, 50, 2); box(g, GH, x - 25, t, 50, .6);
    box(g, "#30171f", x - 19.5, t + 6, 39, 53);
    box(g, wd(x - 26, x + 26), x - 26, t + 62, 52, 21); box(g, G, x - 27, t + 61, 54, 2); box(g, GH, x - 27, t + 61, 54, .6);
    for (const s of [-1, 1]) { frame(g, x + s * 12.5 - 9.5, t + 66, 19, 13, .7); el(g, GH, x + s * 3, t + 72, 1); path(g, `M${x + s * 24} ${b - 6}Q${x + s * 27} ${b - 2} ${x + s * 24} ${b + 1}L${x + s * 20} ${b + 1}L${x + s * 19} ${b - 5}Z`, GD); el(g, "rgba(232,184,102,.65)", x + s * 12.5, t + 72.5, 4, 2.4); }
  };
  const cabGlow = (g, k, x, hy, a) => {   // lit shelves
    const t = hy - 82; g.save(); g.globalAlpha = a; box(g, lin(g, 0, t + 6, 0, t + 59, ["#ffdca0", "#d98a62", "#8a4450"]), x - 19.5, t + 6, 39, 53); const r = k.rng(19);
    for (let j = 0; j < 3; j++) { const y = t + 22.5 + j * 17.5; for (let i = 0; i < 6; i++) bottle(g, x - 15.6 + i * 6.3, y, Math.floor(r() * 5), .82 + r() * .4); box(g, "#fff3cf", x - 19.5, y, 39, .7); box(g, "rgba(90,30,40,.5)", x - 19.5, y + .7, 39, 1.2); }
    g.globalAlpha = a * .16; path(g, `M${x - 17} ${t + 59}L${x - 5} ${t + 6}L${x} ${t + 6}L${x - 12} ${t + 59}ZM${x + 6} ${t + 59}L${x + 16} ${t + 6}L${x + 18} ${t + 6}L${x + 8} ${t + 59}Z`, "#fff"); g.globalAlpha = 1; for (const s of [-1, 1]) frame(g, x + s * 10 - 9.5, t + 6, 19, 53, 1); g.restore();
  };
  const screen = (g, k, x, hy) => {   // folding screen with a painted blossom branch
    const b = hy + 6, H = 78, n = 4, pw = 19.5; shadow(g, x + 4, b, 48, 5, .6); g.save(); g.beginPath();
    for (let i = 0; i < n; i++) { const X = x + (i - n / 2) * pw, o = i % 2 ? 3 : 0, e = i % 2 ? 0 : 3; g.moveTo(X, b - H + o); g.quadraticCurveTo(X + pw / 2, b - H - 7 + 1.5, X + pw, b - H + e); g.lineTo(X + pw, b - 3 + e * .6); g.lineTo(X, b - 3 + o * .6); }
    g.save(); g.clip(); for (let i = 0; i < n; i++) { const X = x + (i - n / 2) * pw; box(g, lin(g, X, 0, X + pw, 0, i % 2 ? ["#b98a50", "#e2bb7c"] : ["#ffe9b4", "#eccb8c"]), X, 0, pw + .2, 300); }
    const r = k.rng(4); for (let i = 0; i < 70; i++) { g.globalAlpha = .12; box(g, r() < .5 ? "#fff" : "#9a6230", x - 40 + r() * 80, b - H - 5 + r() * 80, 4 + r() * 6, 4 + r() * 5); } g.globalAlpha = 1;
    path(g, `M${x - 40} ${b - 44}C${x - 24} ${b - 48} ${x - 18} ${b - 62} ${x - 2} ${b - 60}C${x + 12} ${b - 59} ${x + 20} ${b - 72} ${x + 40} ${b - 70}M${x - 18} ${b - 56}C${x - 12} ${b - 68} ${x - 8} ${b - 70} ${x - 4} ${b - 77}M${x + 6} ${b - 60}C${x + 14} ${b - 52} ${x + 20} ${b - 54} ${x + 30} ${b - 48}`, null, "#5a3036", 1.5);
    const P = [[-32, -46], [-22, -54], [-15, -61], [-7, -71], [-2, -60], [8, -61], [15, -54], [21, -67], [28, -49], [33, -71], [-27, -50], [2, -63]]; P.forEach((q, i) => { const z = 1.5 + (i % 3) * .55, X = x + q[0], Y = b + q[1]; for (let j = 0; j < 5; j++) el(g, i % 2 ? "#ef7f98" : "#fff0ea", X + Math.cos(j * 1.257 + i) * z, Y + Math.sin(j * 1.257 + i) * z, z * .8); el(g, "#d99a2c", X, Y, z * .45); });
    for (let i = 0; i < 24; i++) { const X = x - 38 + r() * 76, Y = b - 74 + r() * 36; el(g, "#3f9a86", X, Y, 1.9, .8, r() * 3); }
    for (let i = 0; i < 4; i++) { const X = x - 34 + i * 21, Y = b - 34 + (i % 2) * 4; path(g, `M${X - 4} ${Y - 2}Q${X - 1} ${Y - 3} ${X} ${Y}Q${X + 2} ${Y - 4} ${X + 5} ${Y - 3}Q${X + 2} ${Y - 1} ${X} ${Y + 1}Z`, "#2f7a78"); } g.restore();
    for (let i = 0; i <= n; i++) { const X = x + (i - n / 2) * pw, o = i % 2 ? 3 : 0; box(g, GD, X - .9, b - H + o - 1, 1.8, H - 1); box(g, G, X - .9, b - H + o - 1, .8, H - 1); if (i < n) path(g, `M${X} ${b - H + o}Q${X + pw / 2} ${b - H - 5.5} ${X + pw} ${b - H + 3 - o}`, null, G, 1.5); } g.restore();
  };
  const sofa = (g, x, hy) => {
    const y = hy + 13; shadow(g, x + 2, y, 50, 6, .8); g.save(); g.translate(x, y);
    for (const s of [-34, -12, 12, 34]) path(g, `M${s - 2}-6Q${s + 2}-3 ${s - 1} 0L${s + 1.5} 0Q${s + 4}-3 ${s + 2.5}-6Z`, G);
    path(g, "M-40-8L-40-24C-40-32-31-31-27-34C-14-43 14-43 27-34C31-31 40-32 40-24L40-8Z", lin(g, 0, -42, 0, -8, ["#e2587c", "#b2335a", "#7d1f42"]), G, 1.5);
    const r = [[-20, -28], [-10, -31], [0, -32], [10, -31], [20, -28], [-15, -22], [-5, -24], [5, -24], [15, -22]]; for (const p of r) { path(g, `M${p[0] - 5} ${p[1] - 6}L${p[0]} ${p[1]}L${p[0] + 5} ${p[1] - 6}`, null, "rgba(70,8,36,.45)", .7); el(g, "#ffc4c8", p[0] - .3, p[1] - .4, .8); }
    path(g, "M-34-17Q0-22 34-17L35-9L-35-9Z", lin(g, 0, -20, 0, -8, ["#f77f98", "#c43f66", "#8a2448"])); path(g, "M0-19.3L0-9", null, "rgba(70,8,36,.5)", .8);
    for (const s of [-1, 1]) { g.save(); g.scale(s, 1); path(g, "M31-8L31-18C28-25 40-28 42-21C43-17 39-16 40-8Z", lin(g, 30, 0, 43, 0, ["#d24c70", "#8d274c"]), G, 1.1); el(g, G, 36.6, -20.6, 2.2); el(g, "#8d274c", 36.6, -20.6, 1); g.restore(); }
    path(g, "M-38-8.6L38-8.6L36-5Q18-3 0-6Q-18-3-36-5Z", G); box(g, GH, -38, -8.6, 76, .6);
    g.save(); g.translate(22, -20); g.rotate(.3); path(g, "M-6-6Q0-4.5 6-6Q4.5 0 6 6Q0 4.5-6 6Q-4.5 0-6-6Z", lin(g, -6, 0, 6, 0, ["#4fc0ae", "#1d6f70"])); path(g, "M0-3L3 0L0 3L-3 0Z", null, GH, .6); g.restore(); g.restore();
  };
  const chair = (g, x, y) => {   // the empty chair, feet at y
    shadow(g, x + 2, y - 1, 32, 5.5, .62); g.save(); g.translate(x, y);
    for (const s of [-1, 1]) { path(g, `M${s * 12}-16L${s * 14}-16C${s * 16}-11 ${s * 13}-6 ${s * 13.6} -4L${s * 11.4}-4Z`, GD); path(g, `M${s * 14}-18L${s * 18.6}-18C${s * 21}-11 ${s * 15.6}-5 ${s * 19.4} 0L${s * 16}0C${s * 13.6}-5 ${s * 17}-10 ${s * 14}-18Z`, G, GD, .4); }
    path(g, "M-13-22C-19-42-14-60 0-61C14-60 19-42 13-22Z", G, GD, .5); path(g, "M-11-22C-16-42-11.5-57 0-58C11.5-57 16-42 11-22Z", lin(g, -14, 0, 14, 0, ["#fff0e6", "#f8c4c0", "#d98a98"]));
    path(g, "M-12.6-24C-18-42-13.4-59 0-60", null, GH, .8); for (const p of [[0, -50], [-6, -45], [6, -45], [0, -40], [-6, -35], [6, -35]]) { path(g, `M${p[0] - 6} ${p[1] - 5}L${p[0]} ${p[1]}L${p[0] + 6} ${p[1] - 5}M${p[0]} ${p[1]}L${p[0]} ${p[1] + 1}`, null, "rgba(190,90,110,.4)", .7); el(g, "#c9677e", p[0], p[1], .85); }
    path(g, "M-6-60C-5-66-2-64 0-68C2-64 5-66 6-60Q0-63-6-60Z", G); el(g, GH, -.4, -63.5, 1.1);
    path(g, "M-17-22C-8-28 8-28 17-22L18.6-17L-18.6-17Z", lin(g, 0, -27, 0, -17, ["#fff4ea", "#f6b9ba", "#cf7c8e"])); path(g, "M-19.4-18.4Q0-16 19.4-18.4L18-14Q9-10.6 0-14Q-9-10.6-18-14Z", G, GD, .4); path(g, "M-19-18Q0-15.6 19-18", null, GH, .6); el(g, GD, 0, -14.8, 1.6, 1);
    for (const s of [-1, 1]) { path(g, `M${s * 14}-37C${s * 20}-38 ${s * 23}-35 ${s * 22}-33C${s * 19}-29 ${s * 18}-26 ${s * 18.6}-19`, null, GD, 2.6); path(g, `M${s * 14}-37.4C${s * 20}-38.4 ${s * 23}-35.4 ${s * 21.6}-33.2C${s * 18.6}-29 ${s * 17.6}-26 ${s * 18.2}-19`, null, G, 1.7); path(g, `M${s * 15}-38.6Q${s * 18}-39.8 ${s * 21}-37`, null, "#f6b9ba", 2); } g.restore();
  };
  const TIER = 5, GW = 9.4, GHt = 8.7, glasses = (A, ty, f) => { for (let i = 0; i < TIER; i++) for (let j = 0; j <= i; j++) f(A + (j - i / 2) * GW, ty - (TIER - 1 - i) * GHt, i, j); };
  const table = (g, A, hy) => {
    const t = hy - 4, b = hy + 24; shadow(g, A + 3, b - 2, 48, 9, .85);
    path(g, `M${A - 33} ${t}C${A - 33} ${t + 10} ${A - 37} ${b - 10} ${A - 38} ${b - 3}Q${A} ${b + 8} ${A + 38} ${b - 3}C${A + 37} ${b - 10} ${A + 33} ${t + 10} ${A + 33} ${t}Z`, lin(g, A - 36, 0, A + 36, 0, ["#e8cfae", "#fff2d8", "#fff6e2", "#e2bd98", "#a87c70"]));
    for (let i = 0; i < 15; i++) { const a = -1.35 + i * .193, x = A + Math.sin(a) * 33.5, e = A + Math.sin(a) * 38, yb = b - 3 + Math.cos(a) * 5; path(g, `M${x} ${t + 4 * Math.cos(a)}Q${x + 1} ${t + 14} ${e} ${yb}`, null, i % 2 ? "rgba(150,90,90,.34)" : "rgba(255,255,255,.7)", 1.3); }
    path(g, `M${A - 37.6} ${b - 5}Q${A} ${b + 6} ${A + 37.6} ${b - 5}`, null, G, 1.6);
    path(g, `M${A - 33.4} ${t + 1}${[0, 1, 2, 3].map((i) => `Q${A - 25 + i * 16.7} ${t + 21} ${A - 16.7 + i * 16.7} ${t + (i === 1 ? 5 : i === 3 ? 1 : 4)}`).join("")}Z`, lin(g, 0, t, 0, t + 14, ["#f79aa8", "#d95c7e"]));
    for (const s of [-16.7, 0, 16.7]) { el(g, "#f0728f", A + s, t + 5, 2.6); el(g, "#ffc0c4", A + s - .5, t + 4.4, 1.2); }
    el(g, "#e8c8b0", A, t + .7, 33.4, 5); el(g, "#fff8e8", A, t, 33.4, 5); el(g, G, A, t - .6, 27, 3.4); el(g, "#f8f0dc", A, t - .9, 26, 3);
  };
  const glass = (g, x, y) => { g.strokeStyle = "rgba(240,255,250,.85)"; g.lineWidth = .5; g.fillStyle = "rgba(205,240,232,.2)"; g.beginPath(); g.moveTo(x - 4.3, y - 8.6); g.quadraticCurveTo(x - 3.6, y - 4.8, x, y - 4.5); g.quadraticCurveTo(x + 3.6, y - 4.8, x + 4.3, y - 8.6); g.fill(); g.stroke(); g.beginPath(); g.ellipse(x, y - 8.6, 4.3, .8, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x, y - 4.5); g.lineTo(x, y - .5); g.moveTo(x - 2.4, y - .1); g.lineTo(x + 2.4, y - .1); g.stroke(); box(g, "#fff", x - 3.1, y - 7.7, .5, 1.7); };
  const cooler = (g, x, y) => { shadow(g, x + 1, y, 11, 2.6, .8); g.save(); g.translate(x, y); path(g, "M-1-18L-1-3L-7 0M1-18L1-3L7 0M0-17L0-1", null, G, 1.2); el(g, G, 0, -18, 6.5, 1.4);
    g.save(); g.rotate(.2); path(g, "M-3-25L-3-37C-3-41-1.3-42-1.3-46L1.7-46C1.7-42 3.4-41 3.4-37L3.4-25Z", lin(g, -3, 0, 3.4, 0, ["#5aa38a", "#1d5a4c", "#0d3532"])); box(g, G, -1.6, -50, 3.6, 6); el(g, GH, .2, -50, 1.8, 1.2); g.restore();
    path(g, "M-8-32L8-32C8-24 6-19 4-18.6L-4-18.6C-6-19-8-24-8-32Z", lin(g, -8, 0, 8, 0, ["#cfdedb", "#ffffff", "#8aa3a6", "#c8d4d0", "#54676e"])); el(g, "#eefaf6", 0, -32, 8, 1.7); for (let i = 0; i < 5; i++) box(g, i % 2 ? "#fff" : "#bfe2de", -6 + i * 2.4, -34 + (i % 2) * .6, 2.3, 2); for (const s of [-1, 1]) path(g, `M${s * 8}-29a1.8 2 0 1 0 .1 0`, null, G, .8); g.restore(); };
  const vase = (g, x, y, z) => { shadow(g, x, y, 16 * z, 4 * z, .7); g.save(); g.translate(x, y); g.scale(z, z); path(g, "M-4 0L4 0C4-3 11-8 10-18C9-25 4-25 4-30L-4-30C-4-25-9-25-10-18C-11-8-4-3-4 0Z", lin(g, -11, 0, 11, 0, ["#2d7f86", "#6fd0c4", "#1c5866", "#0c2c3c"])); path(g, "M-10-17Q0-13 10-17M-9-10Q0-6 9-10", null, G, .8); box(g, G, -5, -31, 10, 1.6); box(g, G, -5, -1, 10, 1.4); for (let i = -2; i < 3; i++) el(g, "#f58aa4", i * 3.6, -13 + Math.abs(i) * -.4, 1.3); g.restore(); };
  const feather = (k, z) => make(24, 66, z, (g) => { g.translate(12, 66); const r = k.rng(3); path(g, "M0 0C-1-20 1-40 0-54", null, "#8fae5a", .8); for (let i = 0; i < 44; i++) { const y = -8 - i * 1.05, l = 2 + 7 * Math.sin(Math.min(1, i / 44) * 1.8), s = i % 2 ? 1 : -1; g.globalAlpha = .75; path(g, `M0 ${y}Q${s * l * .6} ${y - 1} ${s * l} ${y - 4 - r() * 2}`, null, ["#2f9a80", "#1d6f74", "#7fae4a"][i % 3], .6); } g.globalAlpha = 1; el(g, "#8fae4a", 0, -53, 7, 9); el(g, "#d9a04a", 0, -53, 5.4, 7); el(g, "#2aa8a4", 0, -52, 4, 5); el(g, "#1b2a6a", 0, -51.4, 2.4, 3); el(g, "#6fe0d0", -1.4, -54.6, .9, 1.3); });
  const mirror = (g, k, x, hy) => { g.save(); arch(g, x - 24, 42, 48, hy - 82, 20); g.clip(); g.fillStyle = lin(g, x - 24, 40, x + 24, 110, ["#4f9a98", "#d8efe2", "#7ab8ae", "#3a7a7c"]); g.fillRect(x - 30, 30, 60, 100); g.restore(); g.lineWidth = 3; g.strokeStyle = G; arch(g, x - 24, 42, 48, hy - 82, 20); g.stroke(); g.lineWidth = .7; g.strokeStyle = GH; g.stroke(); path(g, `M${x - 10} 43Q${x - 6} 36 ${x} 34Q${x + 6} 36 ${x + 10} 43Q${x} 39 ${x - 10} 43Z`, G); };
  const hearth = (g, k, x, hy) => { mirror(g, k, x, hy); const m = lin(g, x - 34, 0, x + 34, 0, ["#fff4ea", "#f0d4cc", "#b88a90"]); shadow(g, x, hy + 6, 48, 6, .7); box(g, m, x - 32, hy - 32, 64, 38); box(g, "#fffaf0", x - 36, hy - 35, 72, 4); box(g, "#a87880", x - 36, hy - 31, 72, 1); box(g, "#2a1520", x - 18, hy - 23, 36, 29); path(g, `M${x - 18} ${hy - 14}Q${x} ${hy - 32} ${x + 18} ${hy - 14}L${x + 18} ${hy - 24}L${x - 18} ${hy - 24}Z`, m); path(g, `M${x - 17} ${hy - 14}Q${x} ${hy - 31} ${x + 17} ${hy - 14}`, null, G, 1.1); for (const s of [-1, 1]) { frame(g, x + s * 25 - 4, hy - 26, 8, 28, .7); bottle(g, x + s * 28, hy - 35, s + 1, 1.2); bottle(g, x + s * 20, hy - 35, s + 3, 1.3); }
    path(g, `M${x - 12} ${hy + 4}L${x + 12} ${hy + 4}M${x - 10} ${hy + 1}L${x + 9} ${hy + 3}M${x - 8} ${hy + 3}L${x + 10} ${hy}`, null, "#8a4a30", 2.4); };
  const harp = (g, x, y) => { shadow(g, x + 2, y, 24, 5, .8); g.save(); g.translate(x, y); g.lineWidth = .4; g.strokeStyle = "rgba(255,240,200,.75)"; g.beginPath(); for (let i = 0; i < 15; i++) { const f = i / 14; g.moveTo(-13 + f * 26, -66 + 12 * Math.sin(f * 3) + f * 3); g.lineTo(-10 + f * 25, -7 - f * 38); } g.stroke(); path(g, "M-14-4L-10-4L-13-66L-17-66Z", lin(g, -17, 0, -10, 0, [GH, G, GD])); path(g, "M-18-66C-14-76-6-70-1-60C4-52 10-56 17-60C19-56 17-53 14-52C6-48-1-50-6-58C-9-64-12-66-13-62Z", G, GD, .5); path(g, "M-12-4L-4-4C4-20 12-38 17-55L12-54C6-36-2-20-12-9Z", lin(g, -8, 0, 14, 0, [G, "#b5743c"]), GD, .4); path(g, "M-18-4L0-4L3 0L-20 0Z", G, GD, .4); el(g, GH, -16, -69, 1.8); g.restore(); };
  const consoleT = (g, k, x, hy) => { mirrorOval(g, x, hy - 66); shadow(g, x + 2, hy + 7, 36, 5, .7); box(g, "#fff0e6", x - 28, hy - 24, 56, 3); box(g, G, x - 27, hy - 21, 54, 4); for (const s of [-1, 1]) path(g, `M${x + s * 25} ${hy - 18}C${x + s * 27} ${hy - 8} ${x + s * 17} ${hy - 4} ${x + s * 21} ${hy + 7}`, null, G, 2.4); path(g, `M${x - 20} ${hy + 1}Q${x} ${hy - 7} ${x + 20} ${hy + 1}`, null, G, 1.4); [-20, -12, 13, 21].forEach((d, i) => bottle(g, x + d, hy - 24, i, 1.4)); path(g, `M${x - 3} ${hy - 24}L${x + 4} ${hy - 24}L${x + 5} ${hy - 33}L${x - 4} ${hy - 33}Z`, "#f7e4d8"); const r = k.rng(8); for (let i = 0; i < 16; i++) { const X = x + .5 + (r() - .5) * 17, Y = hy - 37 - r() * 9; el(g, ["#e4577c", "#f79aa8", "#fff0e6", "#2f8a70"][i % 4], X, Y, 2.2); el(g, "rgba(255,255,255,.35)", X - .5, Y - .6, .9); } };
  const mirrorOval = (g, x, y) => { el(g, GD, x + 1, y + 1, 19, 24); el(g, G, x, y, 19, 24); g.fillStyle = lin(g, x - 16, y - 20, x + 16, y + 20, ["#4a9894", "#d6eee2", "#5a9f9a"]); g.beginPath(); g.ellipse(x, y, 16, 21, 0, 0, 7); g.fill(); path(g, `M${x - 7} ${y - 23}Q${x} ${y - 32} ${x + 7} ${y - 23}Z`, G); };

  // chandelier, hung from 0,0. lit 0 or 1
  const ARMS = [-1, -.74, -.38, 0, .38, .74, 1];
  const chand = (k, lit, z) => make(110, 84, z, (g) => {
    g.translate(55, 2); const g1 = lit ? "#ffd98a" : "#a88a5c", g2 = lit ? "#fff6d0" : "#d0bc92", g3 = lit ? "#b87a3a" : "#5c4a3c", C = lit ? ["#ffffff", "#fff2c8", "#ffd0c8", "#d0fff0"] : ["#b8ccd0", "#8fa8b4", "#a090a8", "#7fa09c"]; let n = 0;
    const bead = (x, y, z) => { el(g, g3, x + .2, y + .25, z); el(g, C[n++ % 4], x, y, z); }, drop = (x, y, z) => { path(g, `M${x} ${y}L${x + z * .5} ${y + z * 1.3}L${x} ${y + z * 2.1}L${x - z * .5} ${y + z * 1.3}Z`, C[n++ % 4]); path(g, `M${x} ${y}L${x + z * .5} ${y + z * 1.3}L${x} ${y + z * 2.1}Z`, lit ? "rgba(226,140,90,.45)" : "rgba(40,50,70,.45)"); };
    const swag = (x0, y0, x1, y1, d, m, z) => { for (let i = 0; i <= m; i++) { const f = i / m; bead(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f + d * 4 * f * (1 - f), z); } };
    for (let i = 0; i < 6; i++) { g.lineWidth = .8; g.strokeStyle = i % 2 ? g2 : g1; g.beginPath(); g.ellipse(0, i * 2.6, i % 2 ? .5 : 1.1, 1.5, 0, 0, 7); g.stroke(); }
    // stem
    path(g, "M-2 14L2 14C2 18 5 19 4 23C3 26 1.6 26 1.8 31C2 36 6 37 6 42C6 47 2 48 0 50C-2 48-6 47-6 42C-6 37-2 36-1.8 31C-1.6 26-3 26-4 23C-5 19-2 18-2 14Z", lin(g, -5, 0, 5, 0, [g2, g1, g3]));
    for (const a of ARMS) swag(a * 11, 20, a * 41, 43 + 4 * (1 - Math.abs(a)), 5, 17, .62);
    // rings
    g.lineWidth = 1.7; g.strokeStyle = g3; g.beginPath(); g.ellipse(0, 45.5, 41, 4.5, 0, 0, 7); g.stroke(); g.strokeStyle = g1; g.beginPath(); g.ellipse(0, 45, 41, 4.5, 0, 0, 7); g.stroke(); g.lineWidth = .5; g.strokeStyle = g2; g.stroke(); g.lineWidth = 1.4; g.strokeStyle = g1; g.beginPath(); g.ellipse(0, 20, 12, 1.8, 0, 0, 7); g.stroke();
    for (let i = -5; i < 6; i++) drop(i * 2.3, 21.2 + (1 - Math.abs(i) / 6), 1.5);
    for (const a of ARMS) { const x = a * 41, y = 45 + 4.4 * Math.sqrt(Math.max(0, 1 - a * a)); path(g, `M0 44C${x * .4} ${54} ${x * .8} ${y + 8} ${x} ${y}`, null, g1, 1.1); }
    ARMS.forEach((a, i) => { const x = a * 41, y = 45 + 4.4 * Math.sqrt(Math.max(0, 1 - a * a)); el(g, g1, x, y - 2, 3, 1); box(g, lit ? "#fff6e0" : "#c9c0b8", x - 1.1, y - 10, 2.2, 8); drop(x, y + 1, 3); if (i < 6) { const b = ARMS[i + 1] * 41, yb = 45 + 4.4 * Math.sqrt(Math.max(0, 1 - ARMS[i + 1] ** 2)); swag(x, y, b, yb, 6, 9, .75); drop((x + b) / 2, (y + yb) / 2 + 6.4, 2.6); } });
    // basket of beads
    for (let i = -6; i < 7; i++) { const f = i / 6; for (let j = 0; j < 9; j++) { const v = j / 8; bead(f * 24 * Math.cos(v * 1.5), 51 + 17 * Math.sin(v * 1.5) + (1 - f * f) * 1.5, .8); } } el(g, g1, 0, 70, 2.6, 1.4); el(g, C[0], 0, 74, 2.9); el(g, C[2], .8, 74.8, 1.5); el(g, "#fff", -.9, 73, .8);
  });

  const paint = (g, k, s) => {
    const { w, h, hy, A } = s, N = []; for (let n = -4; n < 9; n++) if (A + n * PER > -60 && A + n * PER < w + 60) N.push(n);
    box(g, lin(g, 0, 0, 0, hy, ["#2f9088", "#2a867e", "#237068"]), 0, 0, w, hy); const dm = damask(k); for (let x = (A % 18) - 18; x < w; x += 18) for (let y = 34; y < hy - 30; y += 26) g.drawImage(dm, x, y, 18, 26);
    // ceiling edge
    box(g, lin(g, 0, 0, 0, 24, ["#b5cfc0", "#e6e0c4"]), 0, 0, w, 24); box(g, lin(g, 0, 22, 0, 32, [GH, G, GD]), 0, 22, w, 7); for (let x = A % 4; x < w; x += 4) { box(g, "#8c5c2e", x, 24.5, 1.4, 2.6); box(g, GH, x + 1.4, 24.5, .5, 2.6); } box(g, "rgba(10,30,40,.35)", 0, 29, w, 3);
    // panels, dado, pilasters
    box(g, lin(g, 0, hy - 30, 0, hy, ["#1f6e6b", "#175450"]), 0, hy - 30, w, 30); box(g, lin(g, 0, hy - 32, 0, hy - 28, [GH, G, GD]), 0, hy - 32, w, 3); box(g, G, 0, hy - 5, w, .8); box(g, "#134844", 0, hy - 4, w, 4);
    for (const n of N) { const x = A + n * PER; if (n !== -1 && n !== 3) { frame(g, x - 42, 38, 84, hy - 78, 1.4); g.globalAlpha = .7; frame(g, x - 38.5, 41.5, 77, hy - 85, .5); g.globalAlpha = 1; for (const a of [-42, 42]) for (const y of [38, hy - 40]) { el(g, G, x + a, y, 2.6); el(g, GH, x + a - .5, y - .5, 1); } } frame(g, x - 42, hy - 24, 84, 15, .8);
      const X = x + PER / 2; box(g, "rgba(8,40,44,.35)", X + 5, 32, 4, hy - 32); box(g, lin(g, X - 5, 0, X + 5, 0, ["#7fccb8", "#46a596", "#1e6460"]), X - 5, 32, 10, hy - 32); for (let i = 0; i < 3; i++) { box(g, "rgba(10,60,60,.5)", X - 3 + i * 2.5, 44, .8, hy - 56); } path(g, `M${X - 7} 32L${X + 7} 32L${X + 5} 40L${X - 5} 40Z`, lin(g, X - 7, 0, X + 7, 0, [GH, G, GD])); for (const e of [-1, 1]) { el(g, GD, X + e * 5.4, 35, 1.9); el(g, GH, X + e * 5.6, 34.8, 1); } path(g, `M${X - 4} 39Q${X} 30 ${X + 4} 39`, null, GD, .8); box(g, G, X - 6, 40, 12, 1.4); box(g, G, X - 6, hy - 9, 12, 1.6); box(g, "#2f8a80", X - 6, hy - 7.4, 12, 7.4); }
    for (const n of [-1, 3]) { const x = A + n * PER; if (x < w + 50) { g.save(); g.translate(0, 0); curtain(g, x, hy, 1); curtain(g, x, hy, -1); valance(g, x); g.restore(); } }
    if (A > 200) hearth(g, k, A - 2 * PER, hy);
    // floor
    const wall = make(w, h, 1, (o) => o.drawImage(g.canvas, 0, 0, w, h)); box(g, lin(g, 0, hy, 0, h, ["#a5654a", "#c07a52", "#8a4c40"]), 0, hy, w, h - hy);
    g.save(); g.beginPath(); g.rect(0, hy, w, h - hy); g.clip(); const vy = hy - 46, r = k.rng(12), rows = [0, 3, 7, 12.5, 20, 30, 44, 62]; for (let j = 0; j < 7; j++) { const y0 = hy + rows[j], y1 = hy + rows[j + 1], s0 = (y0 - vy) / 46, s1 = (y1 - vy) / 46, m = (s0 + s1) / 2; for (let i = -Math.ceil(A / 9) - 2; i < (w - A) / 9 + 2; i++) { const a = i * 9, d = j % 2 ? 4.5 : -4.5; g.fillStyle = k.col(r() < .5 ? "#ffcf98" : "#4a1f28", .05 + r() * .13); g.beginPath(); g.moveTo(A + a * s0, y0); g.lineTo(A + (a + 9) * s0, y0); g.lineTo(A + (a + 9 + d) * s1, y1); g.lineTo(A + (a + d) * s1, y1); g.fill(); g.lineWidth = .35; g.strokeStyle = "rgba(60,20,30,.4)"; g.stroke(); } }
    g.globalAlpha = .2; g.translate(0, 2 * hy); g.scale(1, -1); g.drawImage(wall, 0, 0, w, h); g.restore();
    box(g, "rgba(30,8,20,.35)", 0, hy, w, 1.6);
    // rug
    const rug = (x, a) => { [["#e8b866", 0], ["#8f2f52", 1.6], ["#e8b866", 5], ["#1f6e6e", 6], ["#c44f70", 11], ["#e58a98", 16]].forEach((c) => el(g, c[0], x, hy + 26, a - c[1], (a - c[1]) * .165)); for (let i = 0; i < 60; i++) { const q = i / 60 * 2 * PI; el(g, i % 2 ? "#ffd9a0" : "#6fd0b8", x + Math.cos(q) * (a - 8.5), hy + 26 + Math.sin(q) * (a - 8.5) * .165, 1.4, .5); } }; rug(A + 26, 98); if (w > 640) { rug(A + 3.4 * PER, 78); }
    screen(g, k, A + PER + 4, hy); cabinet(g, k, A + 2 * PER, hy); sofa(g, A + PER + 14, hy); if (w > 600) { harp(g, A + 3 * PER + 46, hy + 22); consoleT(g, k, A + 4 * PER, hy); }
    cooler(g, A - 48, hy + 22); table(g, A, hy); chair(g, A + 63, hy + 33); s.vases.forEach((v) => vase(g, v[0], hy + 36, v[1]));
    if (w > 640) { chair(g, A - 1.6 * PER, hy + 30); }
  };
  const light = (g, k, s, P, m) => {
    const { w, h, hy, A } = s; g.drawImage(P, 0, 0, w, h); const L = make(w, h, .5, (o) => {
      box(o, lin(o, 0, 0, 0, h, [["#26324e", "#36405c", "#3a3a56"], ["#4a3a30", "#5e4a3c", "#54383a"], ["#7a525c", "#8e646a", "#80525e"]][m]), 0, 0, w, h);
      for (const n of [-1, 3]) { const x = A + n * PER; k.glow(o, x, hy - 30, 150, ["#c08098", "#486a80", "#ffb09c"][m], [.75, .35, .6][m]); }
      s.ch.forEach((c, i) => { const R = i ? .75 : 1; k.glow(o, c[0], 56, 300 * R, ["#8a6040", "#ffd08c", "#ffb494"][m], [.4, .8, .45][m]); k.glow(o, c[0], hy + 6, 130 * R, ["#8a6040", "#ffdca0", "#ffc4a4"][m], [.25, .7, .45][m]); });
      if (A > 200) k.glow(o, A - 2 * PER, hy, 90, "#ff9a50", [.7, .5, .3][m]); });
    g.globalCompositeOperation = "multiply"; g.drawImage(L, 0, 0, w, h); g.globalCompositeOperation = "source-over";
    for (const n of [-1, 3]) { const x = A + n * PER; if (x > w + 40) continue; windowAt(g, k, x, hy, m); }
    // drapes again over the glass, in this light
    for (const n of [-1, 3]) { const x = A + n * PER; if (x > w + 40) continue; const d = make(84, h, 3, (o) => { o.translate(42 - x, 0); curtain(o, x, hy, 1); curtain(o, x, hy, -1); valance(o, x); o.globalCompositeOperation = "source-atop"; o.fillStyle = ["rgba(24,20,56,.55)", "rgba(50,14,30,.36)", "rgba(255,150,130,.14)"][m]; o.fillRect(x - 60, 0, 120, h); }); g.drawImage(d, x - 42, 0, 84, h);
      g.save(); g.globalCompositeOperation = "lighter"; const c = ["#a06a88", "#38586c", "#ffb48c"][m]; g.beginPath(); g.rect(0, hy + 1, w, h); g.clip(); g.fillStyle = lin(g, 0, hy, 0, h, [k.col(c, [.4, .22, .5][m]), k.col(c, 0)]); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(x + (e < 0 ? -19 : 2), hy + 1); g.lineTo(x + (e < 0 ? -2 : 19), hy + 1); g.lineTo(x + (e < 0 ? 18 : 48), h); g.lineTo(x + (e < 0 ? -10 : 22), h); g.fill(); } g.restore(); }
    if (n3(s)) { harpLit(g, k, s, m); }
    cabGlow(g, k, A + 2 * PER, hy, [.62, 1, .9][m]); k.glow(g, A + 2 * PER, hy - 48, 44, "#ffb070", [.16, .24, .16][m]);
    glasses(A, hy - 5, (x, y) => glass(g, x, y));
    s.ch.forEach((c) => k.glow(g, c[0], 52, 105 * c[1], ["#806050", "#ffb878", "#ffa890"][m], [.12, .27, .25][m]));
    if (A > 200) { const x = A - 2 * PER; k.glow(g, x, hy, 26, "#ff8a40", .7); }
    g.fillStyle = lin(g, 0, 0, w, 0, ["rgba(8,8,26,.5)", "rgba(8,8,26,0)", "rgba(8,8,26,0)", "rgba(8,8,26,0)", "rgba(8,8,26,0)", "rgba(8,8,26,0)", "rgba(8,8,26,.42)"]); g.globalAlpha = [1, .9, .5][m]; g.fillRect(0, 0, w, h); g.globalAlpha = 1;
  };
  const n3 = (s) => s.w > 600, harpLit = (g, k, s, m) => { const d = make(60, 90, 3, (o) => { harp(o, 28, 82); o.globalCompositeOperation = "source-atop"; o.fillStyle = ["rgba(20,22,52,.6)", "rgba(60,24,24,.22)", "rgba(200,100,100,.12)"][m]; o.fillRect(0, 0, 60, 90); }); g.drawImage(d, s.A + 3 * PER + 18, s.hy + 22 - 82, 60, 90); };

  const sprites = (s, k, z) => { const q = Math.max(1.2, Math.min(4.5, z * 1.25)); if (s.sq === q) return; s.sq = q;
    s.C = [chand(k, 0, q), chand(k, 1, q)]; s.F = feather(k, q); s.F2 = make(24, 66, q, (g) => { g.drawImage(s.F, 0, 0, 24, 66); g.globalCompositeOperation = "source-in"; box(g, "#141c3a", 0, 0, 24, 66); }); s.F3 = make(24, 66, q, (g) => { g.drawImage(s.F, 0, 0, 24, 66); g.globalAlpha = .25; g.drawImage(s.F2, 0, 0, 24, 66); });
    const dot = (c, e, r) => make(16, 16, Math.max(2, q), (g) => { const v = g.createRadialGradient(8, 8, 0, 8, 8, 8); v.addColorStop(0, c); v.addColorStop(r, e); v.addColorStop(1, "rgba(255,190,110,0)"); g.fillStyle = v; g.fillRect(0, 0, 16, 16); });
    s.glo = dot("rgba(255,244,205,1)", "rgba(255,196,110,.32)", .3);
    s.star = make(16, 16, Math.max(2, q), (g) => { path(g, "M8 0Q8.4 7.6 16 8Q8.4 8.4 8 16Q7.6 8.4 0 8Q7.6 7.6 8 0Z", "#fffdf0"); el(g, "#fff", 8, 8, 1.1); });
    s.bub = make(12, 12, Math.max(2, q), (g) => { const v = g.createRadialGradient(6, 6, 2, 6, 6, 5.4); v.addColorStop(0, "rgba(255,236,190,.05)"); v.addColorStop(.75, "rgba(255,226,180,.16)"); v.addColorStop(1, "rgba(255,240,205,.7)"); g.fillStyle = v; g.beginPath(); g.arc(6, 6, 5.4, 0, 7); g.fill(); path(g, "M2.6 5A3.8 3.8 0 0 1 5.4 2.4", null, "#fff", 1); el(g, "rgba(255,170,180,.8)", 8.6, 8.8, .8); });
  };
  // pixels per unit of the canvas we are drawn on: pictures are built at that size, so they stay sharp and are quick to lay down
  const scaleOf = (g) => { const m = g.getTransform(); return Math.max(.5, Math.min(3, Math.hypot(m.a, m.b) || 1)); };
  const setup = (g0, W, H, u, k, first) => {
    const key = W + "," + H + "," + u, dpr = scaleOf(g0); if (S && S.key === key && (!first || S.dpr === dpr)) { sprites(S, k, dpr * u); return S; } const w = W / u, h = H / u, hy = h - 46, A = w < 520 ? w * .355 : w * .36, s = { key, dpr, w, h, hy, A, vases: [[9, .95]] }; if (w > 600) s.vases.push([w - 20, 1.05]);
    s.ch = [w < 520 ? [A, .86, 9] : [A, .8, 7]]; if (w > 600) s.ch.push([A + 3 * PER, .7, 14]); if (A > 230) s.ch.push([A - 2 * PER, .62, 14]);
    const q = u * Math.max(1, Math.min(dpr, Math.sqrt(1.3e6 / (W * H)))), P = make(w, h, q, (g) => paint(g, k, s)); s.L = [0, 1, 2].map((m) => make(w, h, q, (g) => light(g, k, s, P, m), true)); sprites(s, k, dpr * u);
    const r = k.rng(41); s.B = []; for (let i = 0; i < Math.min(70, 34 + w / 14); i++) s.B.push([r(), r(), r(), r(), r()]); s.T = []; for (let i = 0; i < w / 12; i++) s.T.push([r() * w, 40 + r() * (hy - 46), r(), r()]);
    s.X = []; s.ch.forEach((c, n) => { for (let i = 0; i < (n ? 9 : 20); i++) { const f = r() * 2 - 1; s.X.push([n, f * 40, (r() < .3 ? 24 + r() * 16 : 48 + (1 - f * f) * r() * 24), r(), r()]); } }); return (S = s);
  };

  const fan = (g, x, y, open, wob, D) => {   // painted fan leaning in the chair
    const n = 13, a0 = -PI / 2 + .42 - open * 1.64 + wob, st = open * 2.24 / (n - 1); const c = ["#1f8f8c", "#167072", "#ffd27a", "#f58aa4", "#ffe2a0", "#fff0bd"].map(D); g.save(); g.translate(x, y); g.scale(.88, .88);
    for (let i = 0; i < n; i++) { const a = a0 + i * st, b = a + Math.max(st, .07); g.fillStyle = c[i % 2 ? 0 : 1]; g.beginPath(); g.moveTo(Math.cos(a) * 8, Math.sin(a) * 8); g.lineTo(Math.cos(a) * 19, Math.sin(a) * 19); g.lineTo(Math.cos((a + b) / 2) * 20, Math.sin((a + b) / 2) * 20); g.lineTo(Math.cos(b) * 19, Math.sin(b) * 19); g.lineTo(Math.cos(b) * 8, Math.sin(b) * 8); g.fill(); const m = (a + b) / 2; g.fillStyle = c[i % 3 === 1 ? 2 : 3]; g.beginPath(); g.arc(Math.cos(m) * 15, Math.sin(m) * 15, i % 3 === 1 ? 1.2 : .7, 0, 7); g.fill(); }
    g.strokeStyle = c[4]; g.lineWidth = .6; g.beginPath(); for (let i = 0; i <= n; i++) { const a = a0 + i * Math.max(st, .005); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 9, Math.sin(a) * 9); } g.stroke(); g.lineWidth = .9; g.beginPath(); g.arc(0, 0, 19.3, a0, a0 + n * st + .02); g.stroke(); g.fillStyle = c[5]; g.beginPath(); g.arc(0, 0, 1.2, 0, 7); g.fill(); g.restore();
  };

  SC["killer-queen"] = { cd: "queen-greatest-hits", song: /^killer queen/i,
    back(g, W, H, u, k) { const s = setup(g, W, H, u, k, true); g.imageSmoothingQuality = "high"; g.drawImage(s.L[0], 0, 0, W, H); },
    move(g, W, H, u, k, t, p) {
      const s = setup(g, W, H, u, k), { w, h, hy, A } = s, a = k.ease((p - .05) / .3), b = k.ease((p - .58) / .32), bt = k.beat(t, 117), sin = Math.sin;
      if (a > .004 && b < .997) { g.globalAlpha = a; g.drawImage(s.L[1], 0, 0, W, H); } if (b > .004) { g.globalAlpha = b; g.drawImage(s.L[2], 0, 0, W, H); } g.globalAlpha = 1; g.scale(u, u);
      const glo = (x, y, r, al) => { if (al <= .01) return; g.globalAlpha = Math.min(1, al); g.drawImage(s.glo, x - r, y - r, 2 * r, 2 * r); };
      // specks of crystal light wandering on the wall
      g.globalCompositeOperation = "lighter"; for (const q of s.T) { const al = (.05 + .22 * a) * (.5 + .5 * sin(t * (.5 + q[2] * .7) + q[3] * 9)), x = q[0] + sin(t * .13 + q[3] * 7) * 12, y = q[1] + sin(t * .17 + q[2] * 8) * 5; if (al > .035) glo(x, y, 2 + q[2] * 2.6, al - .025); }
      // champagne, tier after tier
      g.globalCompositeOperation = "source-over"; const lv = k.cl((p - .05) / .4, 0, 1) * TIER; const run = k.cl((p - .04) / .03, 0, 1);
      g.globalAlpha = 1; g.fillStyle = "#ffc65c"; g.beginPath(); const tops = []; glasses(A, hy - 5, (x, y, i) => { const f = k.cl(lv - i, 0, 1); if (f <= 0) return; const v = Math.min(1, f * 5), Y = y - 4.7 - f * 3.4, r = (1.6 + f * 2.35) * v; g.moveTo(x - r, Y); g.quadraticCurveTo(x - r * .8, y - 4.8, x, y - 4.6); g.quadraticCurveTo(x + r * .8, y - 4.8, x + r, Y); tops.push([x, Y, r, v]); }); g.fill();
      g.fillStyle = "#fff0b4"; g.beginPath(); for (const q of tops) { g.moveTo(q[0] + q[2], q[1]); g.ellipse(q[0], q[1], q[2], .65 * q[3], 0, 0, 7); } g.fill();
      if (run > 0) { g.strokeStyle = "#ffe6a0"; g.lineWidth = .7; g.setLineDash([3.2, 1.3]); g.lineDashOffset = -t * 14 % 4.5; for (let j = 0; j < TIER - 1; j++) { const al = run * .8 * k.ease((lv - j - .7) / .5); if (al <= 0) continue; g.globalAlpha = al; g.beginPath(); glasses(A, hy - 5, (x, y, i) => { if (i === j) for (const d of [-1, 1]) { g.moveTo(x + d * 4.2, y - 8.4); g.quadraticCurveTo(x + d * 5.2, y - 7, x + d * 5, y + .8); } }); g.stroke(); } g.setLineDash([]); }
      // small bubbles inside the glasses
      g.fillStyle = "#fffbe0"; g.globalAlpha = .9; g.beginPath(); tops.forEach((q, i) => { const f = (t * .9 + i * .37) % 1, e = .6 * sin(PI * f) * q[3]; g.rect(q[0] - 1 + (i % 3), q[1] + 2.6 - f * 2.4, e, e); }); g.fill();
      // chandeliers
      s.ch.forEach((c, n) => { g.save(); g.translate(c[0], c[2]); g.scale(c[1], c[1]); const sw = sin(t * .9 + n) * .012; g.rotate(sw); g.globalAlpha = 1; if (a < .99) g.drawImage(s.C[0], -55, -2, 110, 84); g.globalAlpha = a; if (a > .01) g.drawImage(s.C[1], -55, -2, 110, 84);
        ARMS.forEach((q, i) => { const on = k.ease((p - .012 - Math.abs(q) * .16) / .05); if (on <= 0) return; const x = q * 41, y = 34 + 4.4 * Math.sqrt(Math.max(0, 1 - q * q)), fl = .85 + .15 * sin(t * 7 + i * 2.3 + n) * sin(t * 4.3 + i); g.globalCompositeOperation = "lighter"; glo(x, y, 9 + 2 * a, on * .75 * fl); g.globalCompositeOperation = "source-over"; g.globalAlpha = on; g.fillStyle = "#fff4c4"; g.beginPath(); g.ellipse(x + sin(t * 3 + i) * .2, y - .6, 1, 2.3 * fl, 0, 0, 7); g.fill(); });
        // glints: a few on each beat, by turns
        for (let i = 0; i < s.X.length; i++) { const q = s.X[i]; if (q[0] !== n) continue; const turn = (i + bt.n) % 4 === 0 ? sin(PI * Math.min(1, bt.f * 1.15)) : 0, z = (1.2 + q[3] * 2.7) * (.4 + .6 * turn), al = (.12 + .88 * turn) * (.22 + .78 * a); g.globalAlpha = k.cl(al, 0, 1); g.drawImage(s.star, q[1] - z, q[2] - z, 2 * z, 2 * z); } g.restore(); });
      // glints on glass
      glasses(A, hy - 5, (x, y, i, j) => { const v = Math.pow(Math.max(0, sin(t * 1.6 + i * 2.1 + j * 1.7)), 8); if (v > .03) { g.globalAlpha = v * (.35 + .65 * a); g.drawImage(s.star, x - 6.4, y - 11, 7, 7); } });
      // the chair: the fan opens as the night goes on, pearls swing over the arm
      g.globalAlpha = 1; const cx = A + 63, cy = hy + 33, D = (c) => k.mix(c, "#2c2a4c", .5 * (1 - a)), pl = [D("#f3cfd0"), D("#fff6ea")]; g.globalAlpha = .32; g.fillStyle = "#5a2038"; g.beginPath(); g.ellipse(cx - 1.5, cy - 22, 5 + 6 * a, 1.5, 0, 0, 7); g.fill(); g.globalAlpha = 1; fan(g, cx - 3, cy - 23, .1 + .9 * k.ease((p - .06) / .36), sin(t * 1.22) * .035, D);
      const sw = sin(t * 1.5) * 1.1; for (let l = 0; l < 2; l++) for (let i = 0; i <= 24; i++) { const f = i / 24, e = 4 * f * (1 - f), x = cx + 15.6 + f * 7.4 - l * .9 + l * 1.8 * f + sw * e * (.7 + l * .3), y = cy - 37.4 + f * 2 + e * (13 + l * 7); g.fillStyle = pl[i % 3 ? 1 : 0]; g.beginPath(); g.arc(x, y, .78, 0, 7); g.fill(); }
      // peacock feathers near the edge
      s.vases.forEach((v, n) => { for (let i = 0; i < 5; i++) { g.save(); g.translate(v[0] + (i - 2) * 1.2, hy + 36 - 29 * v[1]); g.rotate((i - 2) * .23 + (n ? -.1 : .12) + sin(t * .8 + i * 1.3 + n) * .025); const z = v[1] * (.86 + (i % 2) * .16); g.scale(z, z); g.globalAlpha = 1; g.drawImage(a >= 1 ? s.F3 : s.F, -12, -66, 24, 66); if (a < 1) { g.globalAlpha = .55 - .3 * a; g.drawImage(s.F2, -12, -66, 24, 66); } g.restore(); } });
      // fire in the hearth
      if (A > 200) { const x = A - 2 * PER, fl = .85 + .1 * sin(t * 5.3) + .05 * sin(t * 8.1); g.globalCompositeOperation = "lighter"; glo(x, hy - 3, 24, .5 * fl); g.globalCompositeOperation = "source-over";
        [["#e8602c", 1, .85], ["#ffa04a", .72, .9], ["#fff0b0", .4, .9]].forEach((c, m) => { g.fillStyle = c[0]; g.globalAlpha = c[2]; g.beginPath(); for (let i = 0; i < 5; i++) { const X = x - 9.6 + i * 4.8, z = c[1], q = 1 - Math.abs(i - 2) * .17, T = (15 + 3.4 * sin(t * 4.6 + i * 1.9) + 2 * sin(t * 7.3 + i * 2.7)) * q * z, d = sin(t * 3.2 + i * 1.4) * 1.6 * z, r = 3.7 * z, y = hy + 2.6; g.moveTo(X, y); g.bezierCurveTo(X - r * 1.5, y - 1, X - r, y - T * .5, X + d, y - T); g.bezierCurveTo(X + r * .5 + d * .4, y - T * .55, X + r * 1.6, y - 1.5, X, y); } g.fill(); }); }
      // light runs over the harp strings
      if (w > 600) { const x = A + 3 * PER + 46, y = hy + 22; g.strokeStyle = "#fff4cc"; g.lineWidth = .6; for (let i = 0; i < 15; i++) { const v = Math.pow(Math.max(0, sin(t * 1.53 - i * .3)), 6); if (v < .02) continue; const f = i / 14; g.globalAlpha = v * (.35 + .5 * a); g.beginPath(); g.moveTo(x - 13 + f * 26, y - 66 + 12 * sin(f * 3) + f * 3); g.lineTo(x - 10 + f * 25, y - 7 - f * 38); g.stroke(); } }
      // bubbles rise from the tower and fill the room, petals come down late
      const many = .16 + .84 * k.ease((p - .1) / .75); s.B.forEach((q, i) => { const on = k.cl((many * s.B.length - i) / 3, 0, 1); if (on <= 0) return; const f = (t * (.035 + q[2] * .035) + q[1]) % 1, near = i % 3 !== 0, y = hy - 14 - f * (hy - 34), x0 = near ? A + (q[0] - .5) * 44 : q[0] * w, x = x0 + (near ? (q[0] - .5) * f * Math.min(w * .75, 360) : 0) + sin(t * (.5 + q[3]) + i) * 5 * f, z = (.9 + q[4] * q[4] * 3.4) * (.6 + .4 * f); g.globalAlpha = k.cl(on * Math.min(1, f * 8, (1 - f) * 5) * .9, 0, 1); g.drawImage(s.bub, x - z, y - z, 2 * z, 2 * z); });
      const pe = k.ease((p - .6) / .2); if (pe > .01) for (let i = 0; i < w / 13; i++) { const q = s.B[i % s.B.length], f = (t * (.04 + q[3] * .03) + q[4] + i * .137) % 1, x = (i + q[0]) * 13 + sin(t * .7 + i) * 9 * f, y = 26 + f * (hy + 6 + q[1] * 26 - 26), sp = t * (1 + q[2]) + i; g.globalAlpha = k.cl(pe * Math.min(1, f * 6, (1 - f) * 9), 0, 1); g.fillStyle = i % 3 ? "#ff9db0" : "#fff0e2"; g.beginPath(); g.ellipse(x, y, 1.7, .5 + 1.1 * Math.abs(sin(sp)), sp * .6, 0, 7); g.fill(); }
      g.globalAlpha = 1;
    } };
}
