// Original drawing; no cover art, logos, characters or lyrics.
{
  // lengths are in units of u: the scene scales the canvas first. The hotel floor and the sea are the same plane, eye level HY.
  const HY = 104, WB = 140, CB = 165, WT = 48;
  let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const lin = (g, x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach((s) => q.addColorStop(s[0], s[1])); return q; };
  const poly = (g, c, a) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < a.length; i += 2) i ? g.lineTo(a[i], a[i + 1]) : g.moveTo(a[i], a[i + 1]); g.fill(); };
  const box = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const rr = (g, c, x, y, w, h, r) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };

  // kind 0: deep night, 1: blue hour, 2: first light
  const sea = (g, k, w, h, kind, sx) => {
    const r = k.rng(17), P = [["#17212e", "#26364a", "#40556a", "#334658", "#15202c"], ["#26374d", "#4a6279", "#9fb2bb", "#7f95a3", "#22333f"], ["#7088a6", "#b9c3cd", "#f6cbb7", "#e6c2b6", "#566d83"]][kind];
    k.sky(g, w, h, kind < 2 ? [[0, P[0]], [.36, P[1]], [HY / h, P[2]], [1, P[2]]] : [[0, "#5f7a9b"], [.2, "#8199b2"], [.38, "#bcc5cd"], [.5, "#ead7cc"], [HY / h, P[2]], [1, P[2]]]);
    if (kind < 2) for (let i = 0; i < w * .22; i++) { const y = 14 + r() * r() * 66; box(g, "rgba(226,238,246," + (.18 + r() * .4) * (1 - y / 90) + ")", r() * w, y, .8, .8); }
    if (kind === 2) { k.glow(g, sx, HY, 170, "#ff9f86", .2); k.glow(g, sx, HY, 70, "#ffd2b0", .3); }
    // long flat cloud bars low over the horizon, lit from beneath
    for (let i = 0; i < w / 13; i++) { const v = r(), y = HY - 5 - v * 44, L = 16 + r() * 50, x = r() * w; g.globalAlpha = (.12 + r() * .24) * (kind ? 1 : .3); g.fillStyle = kind === 2 ? (v < .55 ? "#fff0e2" : "#8fa0b8") : (v < .4 ? "#c5d2d6" : "#263b50"); g.beginPath(); g.ellipse(x, y, L, .7 + r() * 1.5 + v, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x + L * .3, y - .9 - v, L * .5, .7 + r() * 1.2 + v, 0, 0, 7); g.fill(); }
    g.globalAlpha = 1;
    g.fillStyle = lin(g, 0, HY, 0, h, kind === 2 ? [[0, "#d9bdb8"], [.12, "#d8c0bc"], [.42, "#a3aebb"], [1, "#4c6379"]] : [[0, P[3]], [.35, k.mix(P[3], P[4], .5)], [1, P[4]]]); g.fillRect(0, HY, w, h - HY);
    if (kind === 2) { g.save(); g.beginPath(); g.rect(0, HY, w, h); g.clip(); g.translate(sx, HY); g.scale(.45, 1); k.glow(g, 0, 0, 78, "#ffcfae", .5); g.restore(); }
    for (let i = 0; i < w * .8; i++) { const v = Math.pow(r(), 1.7), y = HY + .8 + v * (h - HY), L = 5 + v * 60 * r(); g.globalAlpha = .06 + r() * .15; g.fillStyle = r() < .5 ? ["#5d7488", "#b7c8cf", "#fff0e8"][kind] : ["#101a26", "#2c4254", "#5d7690"][kind]; g.beginPath(); g.ellipse(r() * w, y, L, .25 + v * 1.1, 0, 0, 7); g.fill(); }
    g.globalAlpha = 1; box(g, ["#51677a", "#b9c8cd", "#fff1e6"][kind], 0, HY - .3, w, .6);
  };

  const picture = (g, x, y, w, h) => { box(g, "rgba(8,12,18,.4)", x + 1.2, y + 1.6, w, h); box(g, "#59616a", x, y, w, h); box(g, "#7d8488", x, y, w, .7); box(g, "#2b3641", x + 1.6, y + 1.6, w - 3.2, h - 3.2); box(g, "#4a5a68", x + 2.6, y + 2.6, w - 5.2, (h - 5.2) * .55); poly(g, "#36434f", [x + 2.6, y + h * .55, x + w * .4, y + h * .38, x + w * .7, y + h * .56, x + w - 2.6, y + h * .48, x + w - 2.6, y + h - 2.6, x + 2.6, y + h - 2.6]); };
  const door = (g, x) => { box(g, "#3b4753", x - 2, 68, 32, 72); box(g, "#1b242e", x, 70, 28, 70); box(g, "#29343f", x + .8, 70.8, 26.4, 69.2); for (const a of [[4, 75, 20, 24], [4, 104, 20, 30]]) { box(g, "#1d2731", x + a[0], a[1], a[2], a[3]); box(g, "#33404c", x + a[0] + 1, a[1] + 1.2, a[2] - 1, a[3] - 1.2); box(g, "#2a3641", x + a[0] + 2, a[1] + 2, a[2] - 4, a[3] - 4); } box(g, "#a8a59c", x + 23.4, 107, 2.4, 1); box(g, "#a8a59c", x + 23.6, 105, .9, 4.6); };
  const wardrobe = (g, x) => { box(g, "rgba(6,10,15,.45)", x + 42, 72, 5, 68); poly(g, "#161e27", [x + 40, 71, x + 45, 74, x + 45, 139, x + 40, 141]); box(g, "#313b46", x, 71, 40, 70); box(g, "#48535d", x - 1.5, 69, 44, 2.6); box(g, "#6b757c", x - 1.5, 69, 44, .6); for (const d of [1.6, 20.6]) { box(g, "#242e38", x + d, 74, 17.8, 60); box(g, "#3a4651", x + d + 1, 75, 15.8, 58); box(g, "#2d3843", x + d + 3, 77.4, 11.8, 53); for (let i = 0; i < 9; i++) box(g, i % 2 ? "rgba(120,140,155,.09)" : "rgba(8,12,18,.16)", x + d + 3.4 + i * 1.25, 78, .6, 52); } box(g, "#a9a69a", x + 18, 103, .9, 5); box(g, "#a9a69a", x + 21.2, 103, .9, 5); box(g, "#1a222b", x, 136, 40, 1); };
  const lamp = (g, k, x, y) => { g.fillStyle = "#6e6a69"; g.beginPath(); g.ellipse(x, y - 4, 2.4, 3.6, 0, 0, 7); g.fill(); box(g, "#4b4b50", x - 3, y - 1, 6, 1); box(g, "#8b8580", x - .4, y - 10, .8, 4); poly(g, "#e0a48f", [x - 3.6, y - 18, x + 3.6, y - 18, x + 6.6, y - 8.4, x - 6.6, y - 8.4]); poly(g, "#f4cdb5", [x - 2.2, y - 15, x + 2.2, y - 15, x + 4.4, y - 8.4, x - 4.4, y - 8.4]); box(g, "#b97c6c", x - 6.6, y - 8.9, 13.2, .6); if (k) k.glow(g, x, y - 12, 34, "#f2a085", .34); };
  const night = (g, X, shade) => {
    if (shade) box(g, "rgba(5,8,13,.5)", X(259), 139.4, 20, 2.4);
    box(g, "#38434d", X(260), 123, 17, 17); box(g, "#5e676c", X(259), 122, 19, 1.3); box(g, "#29333d", X(261.4), 125, 14.2, 6); box(g, "#29333d", X(261.4), 132, 14.2, 6); box(g, "#a59f92", X(267.4), 127.6, 2.2, .8); box(g, "#a59f92", X(267.4), 134.6, 2.2, .8);
  };
  const bed = (g, vx, X, shade) => {
    const e = 1.72, B = (x, z) => vx + (X(x) - vx) * (1 + (e - 1) * z), by = (z, H2) => HY + (36 - H2 * 1) * (1 + (e - 1) * z), a = 284, b = 338;
    rr(g, "#404c57", X(a - 2), 105, b - a + 4, 35, [7, 7, 0, 0]); rr(g, "#2d3843", X(a + 1), 108, b - a - 2, 30, [5, 5, 0, 0]); for (let i = 0; i < 8; i++) box(g, "#3a4651", X(a + 4 + i * 6.3), 109, .8, 14);
    if (shade) poly(g, "rgba(5,8,13,.55)", [B(a, 0) - 3, by(0, 0), B(a, 1) - 8, by(1, 0) + 2, B(b, 1) + 6, by(1, 0) + 3, B(b, 0), by(0, 0)]);
    poly(g, "#1e2832", [B(a, 0), by(0, 16), B(a, 1), by(1, 16), B(a, 1), by(1, 2), B(a, 0), by(0, 2)]); poly(g, "#2a3641", [B(a, 1), by(1, 16), B(b, 1), by(1, 16), B(b, 1), by(1, 2), B(a, 1), by(1, 2)]);
    poly(g, "#53626f", [B(a, 0), by(0, 17), B(b, 0), by(0, 17), B(b, 1), by(1, 17), B(a, 1), by(1, 17)]); poly(g, "#6e7d88", [B(a, 0), by(0, 17), B(b, 0), by(0, 17), B(b, .3), by(.3, 17.5), B(a, .3), by(.3, 17.5)]); poly(g, "#93a0a7", [B(a, .27), by(.27, 17.7), B(b, .27), by(.27, 17.7), B(b, .33), by(.33, 17.5), B(a, .33), by(.33, 17.5)]);
    poly(g, "#8f7474", [B(a, .7), by(.7, 17.4), B(b, .7), by(.7, 17.4), B(b, .92), by(.92, 17.4), B(a, .92), by(.92, 17.4)]); poly(g, "#5a4a50", [B(a, .7), by(.7, 17.4), B(a, .92), by(.92, 17.4), B(a, .92), by(.92, 6), B(a, .7), by(.7, 6)]);
    for (const px of [a + 3, a + 28]) { rr(g, "#7b8992", X(px), 115, 23, 8.6, 3.4); rr(g, "#a3afb4", X(px) + .6, 114.6, 21.6, 6.4, 3); }
  };
  // what the still water shows of the bed: its near faces upside down
  const bedDown = (g, vx, X) => { const e = 1.72, B = (x, z) => vx + (X(x) - vx) * (1 + (e - 1) * z), by = (z, d) => HY + (36 + d) * (1 + (e - 1) * z), a = 284, b = 338;
    poly(g, "#1e2832", [B(a, 0), by(0, 0), B(a, 1), by(1, 0), B(a, 1), by(1, 16), B(a, 0), by(0, 16)]); poly(g, "#2a3641", [B(a, 1), by(1, 0), B(b, 1), by(1, 0), B(b, 1), by(1, 16), B(a, 1), by(1, 16)]); poly(g, "#5a4a50", [B(a, .7), by(.7, 5), B(a, .92), by(.92, 5), B(a, .92), by(.92, 16), B(a, .7), by(.7, 16)]); poly(g, "#53626f", [B(a, 1), by(1, 15), B(b, 1), by(1, 15), B(b, 1), by(1, 17), B(a, 1), by(1, 17)]); };
  // the same thing at first light: lifted to blue pearl, warm along the top
  const dawn = (g, w, h) => { g.globalCompositeOperation = "source-atop"; g.fillStyle = lin(g, 0, 0, 0, h, [[0, "rgba(226,196,188,.5)"], [.45, "rgba(150,164,184,.46)"], [1, "rgba(84,108,136,.44)"]]); g.fillRect(-2000, -2000, 5000, 5000); g.globalCompositeOperation = "source-over"; };
  const room = (g, k, s) => {
    const { w, h, O } = s, r = k.rng(3), X = (x) => O + x, vx = w / 2;
    k.sky(g, w, h, [[0, "#141b24"], [.2, "#1b242e"], [.2001, "#26313d"], [.5, "#2d3a47"], [WB / h, "#232e39"], [1, "#232e39"]]);
    // ceiling edge, wallpaper
    for (let x = (O % 7) - 7; x < w; x += 7) { box(g, "rgba(150,172,188,.055)", x, 40, 3.4, 78); g.fillStyle = "rgba(168,188,200,.13)"; for (let y = 47 + ((Math.round((x - O) / 7) & 1) * 4); y < 116; y += 8) { g.beginPath(); g.ellipse(x + 1.7, y, .75, 1.5, 0, 0, 7); g.fill(); box(g, "rgba(168,188,200,.09)", x + .3, y + 2, 2.8, .5); } }
    box(g, "#36434f", 0, 33.5, w, 3.4); box(g, "#56636d", 0, 33.5, w, .6); box(g, "#1a232c", 0, 36.9, w, 1.1); box(g, "#3d4a55", 0, 38, w, .9);
    // wainscot
    box(g, "#212b36", 0, 119, w, 18); box(g, "#4a5762", 0, 117.6, w, 1.5); box(g, "#141c25", 0, 119.1, w, .8);
    for (let x = (O % 24) - 24; x < w; x += 24) { box(g, "#18212a", x + 2, 122, 20, 12); box(g, "#384551", x + 2.8, 122.8, 19.2, 11.2); box(g, "#27323d", x + 2.8, 122.8, 18.4, 10.6); }
    box(g, "#36434f", 0, 136, w, 4); box(g, "#53606b", 0, 136, w, .6);
    // carpet with a quiet lozenge, in true perspective
    g.fillStyle = lin(g, 0, WB, 0, h, [[0, "#1c2732"], [.3, "#263340"], [1, "#121a23"]]); g.fillRect(0, WB, w, h - WB); box(g, "rgba(6,10,15,.5)", 0, WB, w, 1.4);
    const pr = (a, z) => [vx + a / z, HY + 36 / z];
    for (let zi = 0; zi < 9; zi++) for (let a = -Math.ceil(w / 26); a <= w / 26; a++) { const z = 1 - zi * .068, o = (zi & 1) * 6.5, q1 = pr(a * 13 + o, z), q2 = pr(a * 13 + 4.6 + o, z - .032), q3 = pr(a * 13 + o, z - .064), q4 = pr(a * 13 - 4.6 + o, z - .032); poly(g, "rgba(132,156,174,.1)", [...q1, ...q2, ...q3, ...q4]); }
    // furniture on the wall
    wardrobe(g, X(10)); if (O > 40) { door(g, X(-44)); picture(g, X(-92), 78, 32, 23); g.save(); poly(g, "#1c252f", [X(-118), 124, X(-62), 124, X(-62), 127, X(-118), 127]); for (let i = 0; i < 12; i++) { rr(g, "#3f4c57", X(-94) + i * 3, 121, 2.2, 17, 1); box(g, "#5c6973", X(-94) + i * 3, 122, .6, 14); } g.restore(); }
    picture(g, X(292), 72, 36, 25);
    night(g, X, 1); lamp(g, k, X(268.5), 122); bed(g, vx, X, 1);
    // further along the wide room: writing desk and mirror, second window, wardrobe
    if (w > 500) { k.glow(g, X(268), 112, 60, "#c98876", .12);
      g.fillStyle = "#5b666e"; g.beginPath(); g.ellipse(X(462), 88, 15, 20, 0, 0, 7); g.fill(); g.fillStyle = lin(g, X(450), 70, X(474), 106, [[0, "#42566a"], [.5, "#6d8292"], [.52, "#3a4c5d"], [1, "#2b3a49"]]); g.beginPath(); g.ellipse(X(462), 88, 13, 18, 0, 0, 7); g.fill();
      box(g, "rgba(5,8,13,.45)", X(432), 139, 60, 3); box(g, "#5e686e", X(430), 117, 62, 1.6); box(g, "#343f4a", X(432), 118.6, 58, 6.4); for (let i = 0; i < 3; i++) { box(g, "#27313b", X(434 + i * 19), 119.6, 16, 4.4); box(g, "#a59f92", X(441 + i * 19), 121.4, 2, .8); } for (const lx of [433, 487]) poly(g, "#2d3742", [X(lx), 125, X(lx + 2.4), 125, X(lx + 1.8), 140, X(lx + .6), 140]);
      lamp(g, k, X(438), 117); box(g, "#8fa0a8", X(470), 115.6, 12, 1.4); box(g, "#6b4f52", X(471), 114.4, 10, 1.3);
      poly(g, "#1b242d", [X(452), 128, X(474), 128, X(475), 131, X(451), 131]); for (const lx of [452, 472]) box(g, "#1b242d", X(lx), 131, 1.6, 15); rr(g, "#3a4651", X(453), 112, 20, 13, 3); box(g, "#1b242d", X(454), 124, 1.4, 6); box(g, "#1b242d", X(470.6), 124, 1.4, 6); picture(g, X(384), 78, 24, 30); wardrobe(g, X(642)); }
    // corners of the room lie in the dark
    g.fillStyle = lin(g, 0, 0, w, 0, [[0, "rgba(9,14,21,.72)"], [Math.min(.2, 60 / w), "rgba(9,14,21,.1)"], [1 - Math.min(.25, 90 / w), "rgba(9,14,21,0)"], [1, "rgba(9,14,21,.6)"]]); g.fillRect(0, 0, w, h);
    void r;
  };

  // tall balcony window that keeps standing: opening 62 x 92, foot on 0,0 at the middle
  const FW = 78, FH = 100, frame = (g, day) => { const c = day ? "#8d9bab" : "#46535f", hi = day ? "#fff0e4" : "#7d8f9b", dk = day ? "#5f7187" : "#28333d";
    g.translate(FW / 2, FH - 3); for (const s of [-1, 1]) { box(g, c, s > 0 ? 30 : -34, -93, 4, 93); box(g, s > 0 ? dk : hi, s > 0 ? 33 : -30.8, -92, .8, 92); }
    box(g, c, -35, -95, 70, 4); box(g, hi, -36, -96, 72, 1); box(g, dk, -30, -91, 60, .9); box(g, c, -30, -76, 60, 2.2); box(g, hi, -30, -74.2, 60, .5); box(g, c, -1.4, -91, 2.8, 91); box(g, hi, .9, -91, .5, 91); for (const x of [-15.6, 15]) box(g, c, x, -91, 1, 15);
    box(g, c, -30, -2.2, 60, 2.2); box(g, hi, -30, -2.4, 60, .5); for (const s of [-1, 1]) { box(g, c, s > 0 ? 1.4 : -30, -28, 28.6, 1.2); box(g, dk, s * 3.4 - .4, -44, .8, 6); } };
  const RODW = 112, rod = (g, day) => { box(g, day ? "#77879a" : "#59656f", 3, 2, RODW - 6, 1.3); box(g, day ? "#ffeadc" : "#94a2aa", 3, 2, RODW - 6, .4); for (const x of [2.6, RODW - 2.6]) { g.fillStyle = day ? "#77879a" : "#7b868c"; g.beginPath(); g.arc(x, 2.6, 1.9, 0, 7); g.fill(); } };
  const CW = 26, CH = 96, curtain = (g, k, day) => { const c = day ? ["#9fafbf", "#dfe1e2", "#fff3ea"] : ["#3a4855", "#5d6e7b", "#8496a1"];
    g.beginPath(); g.moveTo(3, 0); g.lineTo(CW - 3, 0); g.quadraticCurveTo(CW - 3, 60, CW, CH - 1); for (let i = 0; i <= 6; i++) g.lineTo(CW - i * CW / 6, CH - (i & 1 ? 0 : 1.6)); g.quadraticCurveTo(3, 60, 3, 0); g.clip(); box(g, c[1], 0, 0, CW, CH);
    for (let i = 0; i < 6; i++) { const x = i * CW / 6, m = (v) => 3 + (v / CW) * (CW - 6); poly(g, c[0], [m(x), 0, m(x) + 1.3, 0, x + 1.9, CH, x, CH]); poly(g, c[2], [m(x) + 2, 0, m(x) + 2.6, 0, x + 3.2, CH, x + 2.2, CH]); }
    g.fillStyle = lin(g, 0, 0, 0, CH, [[0, day ? "rgba(90,110,135,.35)" : "rgba(14,20,28,.6)"], [.25, "rgba(20,28,38,0)"], [.8, "rgba(20,28,38,0)"], [1, day ? "rgba(90,110,135,.25)" : "rgba(14,20,28,.45)"]]); g.fillRect(0, 0, CW, CH); };
  // club chair and sitter from behind, feet at 36,70
  const HW = 72, HH = 74, chair = (g, k, day) => {
    const M = day ? { b: "#4d5f76", d: "#34455a", h: "#7d8fa3", rim: "#ffd9c6", p: "#2c3a4d", leg: "#26323f" } : { b: "#2b3946", d: "#19232d", h: "#41525f", rim: "#a9c6d4", p: "#0d141b", leg: "#0c1218" };
    g.translate(36, 70);
    for (const s of [-1, 1]) { poly(g, M.leg, [s * 21, -5, s * 17, -5, s * 19.4, 0, s * 20.8, 0]); }
    // sitter: neck, head, shoulders
    g.fillStyle = M.p; g.beginPath(); g.moveTo(-13.5, -40); g.quadraticCurveTo(-12, -48.4, -4, -49.8); g.lineTo(-2.6, -54); g.lineTo(3, -54); g.lineTo(4.2, -49.8); g.quadraticCurveTo(12, -48.4, 13.5, -40); g.fill(); g.beginPath(); g.moveTo(-5.1, -58); g.bezierCurveTo(-5.8, -65.6, 6.2, -66, 5.5, -58); g.bezierCurveTo(5.2, -53, 2.6, -51.2, .3, -51.2); g.bezierCurveTo(-2.2, -51.2, -4.8, -53, -5.1, -58); g.fill(); g.beginPath(); g.ellipse(-5, -57, .9, 1.5, 0, 0, 7); g.ellipse(5.5, -57, .9, 1.5, 0, 0, 7); g.fill();
    g.strokeStyle = M.rim; g.lineWidth = .8; g.lineCap = "round"; g.globalAlpha = .85; g.beginPath(); g.moveTo(1, -63.3); g.bezierCurveTo(4.8, -63, 6, -59, 5, -55.6); g.stroke(); g.beginPath(); g.moveTo(5.4, -49.2); g.quadraticCurveTo(11.6, -47.6, 13, -42.4); g.stroke(); g.globalAlpha = 1;
    // arms of the chair, then its broad back
    for (const s of [-1, 1]) { g.fillStyle = M.d; g.beginPath(); g.moveTo(s * 17, -4); g.lineTo(s * 25.4, -4); g.lineTo(s * 26, -24); g.bezierCurveTo(s * 27.6, -32, s * 19, -33, s * 17, -28); g.fill(); g.strokeStyle = s > 0 ? M.rim : M.h; g.lineWidth = .7; g.globalAlpha = s > 0 ? .9 : .7; g.beginPath(); g.moveTo(s * 18.6, -30.2); g.bezierCurveTo(s * 22, -32, s * 26.6, -30, s * 25.7, -24); g.lineTo(s * 25.2, -6); g.stroke(); g.globalAlpha = 1; }
    // a sleeve resting on the right arm
    g.fillStyle = M.p; g.beginPath(); g.ellipse(21.4, -31.6, 4.2, 1.9, .1, 0, 7); g.fill(); box(g, M.rim, 19.6, -33.5, 4.4, .5);
    const back = () => { g.beginPath(); g.moveTo(-20, -3.4); g.lineTo(-21, -32); g.bezierCurveTo(-21.4, -42, -15, -44.6, 0, -44.6); g.bezierCurveTo(15, -44.6, 21.4, -42, 21, -32); g.lineTo(20, -3.4); g.closePath(); };
    g.save(); back(); g.fillStyle = lin(g, -21, 0, 21, -8, [[0, M.d], [.45, M.b], [.85, M.h], [1, M.b]]); g.fill(); g.clip(); g.fillStyle = lin(g, 0, -45, 0, -3, [[0, "rgba(255,255,255,.08)"], [.3, "rgba(0,0,0,0)"], [1, "rgba(4,10,18,.45)"]]); g.fillRect(-22, -46, 44, 46);
    g.strokeStyle = M.d; g.lineWidth = .7; for (const x of [-10.5, 0, 10.5]) { g.beginPath(); g.moveTo(x, -44); g.quadraticCurveTo(x * 1.08, -24, x, -9); g.stroke(); } box(g, M.d, -21, -9.4, 42, .9); g.restore();
    g.strokeStyle = M.rim; g.lineWidth = .9; g.globalAlpha = .9; g.beginPath(); g.moveTo(-14, -43.4); g.bezierCurveTo(-8, -44.8, 6, -44.6, 10, -44); g.bezierCurveTo(18, -43, 21, -40, 20.6, -30); g.stroke(); g.globalAlpha = .4; g.beginPath(); g.moveTo(20.6, -30); g.lineTo(19.8, -5); g.stroke(); g.globalAlpha = 1; };
  // small round table: water glass and telephone; foot at 14,46
  const table = (g, k, day) => { const c = day ? "#46586e" : "#1b2530", h = day ? "#ffdccb" : "#7f98a6", d = day ? "#33445a" : "#111922"; g.translate(14, 46); poly(g, d, [-7, 0, -1, -4, 1, -4, 7, 0, 5, 0, 0, -2, -5, 0]); box(g, c, -1, -25, 2, 22); box(g, h, .5, -25, .5, 20); g.fillStyle = c; g.beginPath(); g.ellipse(0, -25.4, 12, 2.4, 0, 0, 7); g.fill(); g.fillStyle = day ? "#8093a6" : "#3b4b58"; g.beginPath(); g.ellipse(0, -26.2, 12, 2.2, 0, 0, 7); g.fill(); g.strokeStyle = h; g.lineWidth = .5; g.beginPath(); g.ellipse(0, -26.2, 12, 2.2, 0, -.9, 2); g.stroke();
    poly(g, d, [-8.6, -27, -7, -31, -1.6, -31, 0, -27]); rr(g, d, -9.4, -33, 10.2, 2, 1); box(g, h, -8, -33.1, 7.6, .5); g.fillStyle = h; g.beginPath(); g.arc(-4.3, -29, 1.1, 0, 7); g.fill(); g.globalAlpha = .5; box(g, day ? "#e8eef0" : "#8fb0c0", 4, -33, 4, 6.6); g.globalAlpha = .95; box(g, h, 7.6, -33, .5, 6.6); box(g, h, 4, -30.6, 4, .5); g.globalAlpha = 1; };
  // television on thin legs; foot at 20,46. The screen is painted live
  const tv = (g, k, day) => { const c = day ? "#5a6675" : "#303a44", h = day ? "#ffdccb" : "#7a8b96", d = day ? "#39485a" : "#141b23"; g.translate(20, 46); for (const s of [-1, 1]) poly(g, d, [s * 13, -14, s * 10.6, -14, s * 14.6, 0, s * 15.6, 0]); g.strokeStyle = h; g.lineWidth = .6; g.beginPath(); g.moveTo(-1, -38); g.lineTo(-8, -45.6); g.moveTo(1, -38); g.lineTo(7, -45); g.stroke(); rr(g, d, -3, -39, 6, 2, 1); rr(g, c, -18, -37.4, 36, 24.4, 3); rr(g, d, -15.8, -35.4, 25.6, 20.2, 3.4); box(g, h, -15.6, -37.4, 31.2, .6); for (let i = 0; i < 5; i++) box(g, d, 11.8, -22 + i * 1.5, 4, .6); g.fillStyle = h; g.beginPath(); g.arc(13.8, -32, 1.5, 0, 7); g.arc(13.8, -27.4, 1.2, 0, 7); g.fill(); };
  const blob = (g, k) => { g.translate(40, 8); g.scale(1, .2); const q = g.createRadialGradient(0, 0, 2, 0, 0, 40); q.addColorStop(0, "rgba(8,14,24,.85)"); q.addColorStop(.55, "rgba(8,14,24,.5)"); q.addColorStop(1, "rgba(8,14,24,0)"); g.fillStyle = q; g.fillRect(-40, -40, 80, 80); };

  // how far from the nearest window, 0..1
  const PX = 37, PS = 88, far = (s, x) => { let d = 1e9; for (const v of s.wins) d = Math.min(d, Math.abs(x - s.O - v)); return Math.min(1, d / (s.w > 500 ? 235 : 250)); };
  const fr = (v) => v - Math.floor(v), sm = (v) => v <= 0 ? 0 : v >= 1 ? 1 : v * v * (3 - 2 * v);
  const build = (g, W, H, u, k) => {
    const q = Math.min(3, Math.max(1, g.getTransform().a)) * u, key = [W, H, u, q.toFixed(3)].join(); if (S && S.key === key) return S;
    const w = W / u, h = H / u, O = w < 500 ? (w - 390) * .3 : w * .3 - 120, s = { key, w, h, O, q, wins: w > 500 ? [139, 578] : [139], sx: O + (w < 500 ? 272 : 392) };
    const two = (a, b, f) => [make(a, b, q, (o) => f(o, 0)), make(a, b, q, (o) => f(o, 1))], bq = Math.min(q, 2), blue = make(w, h, bq, (o) => sea(o, k, w, h, 1, s.sx)); s.blue = blue; s.day = make(w, h, bq, (o) => sea(o, k, w, h, 2, s.sx));
    // the wall goes in cloud shaped pieces, each a soft cut out of the sky behind it; those by the windows first
    const cols = Math.ceil(w / PX) + 1, rows = 5, aq = Math.min(q, 1.6), puff = [0, 1, 2].map((n) => make(PS, PS, aq, (o) => { const r = k.rng(60 + n), dot = (x, y, R, a) => { const e = o.createRadialGradient(x, y, R * .45, x, y, R); e.addColorStop(0, "rgba(0,0,0," + a + ")"); e.addColorStop(1, "rgba(0,0,0,0)"); o.fillStyle = e; o.fillRect(x - R, y - R, 2 * R, 2 * R); }; dot(PS / 2, PS / 2, 30, 1); for (let i = 0; i < 9; i++) { const a = i * .7 + r() * .4; dot(PS / 2 + Math.cos(a) * 24, PS / 2 + Math.sin(a) * 19, 11 + r() * 6, .8); } }));
    s.puffs = []; s.aq = aq; const rp = k.rng(77);
    s.atlas = make(cols * PS, rows * PS, aq, (o) => { for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const cx = i ? i * PX + (j & 1 ? 0 : PX / 2) - 4 + (rp() - .5) * 13 : j & 1 ? -6 : 7, cy = 10 + j * 30 + (rp() - .5) * 10, X0 = i * PS, Y0 = j * PS; o.globalCompositeOperation = "source-over"; o.drawImage(puff[(i * 2 + j) % 3], X0, Y0, PS, PS);
      const l = Math.max(0, cx - PS / 2), tp = Math.max(0, cy - PS / 2), rt = Math.min(w, cx + PS / 2), bt = Math.min(h, cy + PS / 2), f = blue.width / w; if (rt > l) { o.globalCompositeOperation = "source-atop"; o.drawImage(blue, l * f, tp * f, (rt - l) * f, (bt - tp) * f, X0 + l - cx + PS / 2, Y0 + tp - cy + PS / 2, rt - l, bt - tp); }
      s.puffs.push([cx, cy, X0, Y0, far(s, cx) * .8 + Math.abs(cy - 78) / 78 * .05 + (.5 + .27 * Math.sin(cx * .043 + cy * .061) + .23 * Math.sin(cx * .029 - cy * .088 + 2)) * .15 + rp() * .03, rp(), rp()]); } });
    // printed leaves near each patch, on the very spots where the paper has them
    s.puffs.forEach((q) => { q[7] = []; for (let i = 0; i < 5; i++) { const c = Math.round((q[0] + (rp() - .5) * 52 - (O % 7) + 7) / 7), x = (O % 7) - 7 + 7 * c, y = 47 + (Math.round((x - O) / 7) & 1) * 4 + 8 * Math.round((q[1] + (rp() - .5) * 36 - 49) / 8); if (y > 46 && y < 116) q[7].push([x + 1.7, y, rp() * .1, rp() * 7, .6 + rp() * .8, rp() < .2]); } });
    // furniture that stays standing in the sea
    const Xo = (x) => O + x, vx = w / 2, bx = s.bx = Math.floor(vx + (Xo(284) - vx) * (vx > Xo(284) ? 1.72 : 1)) - 6, bw = s.bw = Math.ceil(Math.max(vx + (Xo(338) - vx) * 1.72, Xo(340))) + 6 - bx;
    s.bed = two(bw, 66, (o, d) => { o.translate(-bx, -100); bed(o, vx, Xo, 0); if (d) { o.setTransform(q, 0, 0, q, 0, 0); dawn(o, bw, 66); } });
    s.bedR = two(bw, 60, (o, d) => { o.translate(-bx, -138); bedDown(o, vx, Xo); if (d) dawn(o, bw, 198); });
    s.night = two(28, 40, (o, d) => { o.translate(-(O + 255), -100.5); night(o, Xo, 0); o.save(); lamp(o, null, Xo(268.5), 122); o.restore(); if (d) { o.setTransform(q, 0, 0, q, 0, 0); dawn(o, 28, 60); } });
    s.door = O > 40 ? two(36, 74, (o, d) => { o.translate(4, -67); door(o, 0); if (d) { o.setTransform(q, 0, 0, q, 0, 0); dawn(o, 36, 74); } }) : null;
    s.coral = make(90, 90, 1, (o) => k.glow(o, 45, 45, 45, "#f2a085", .8, false));
    // thin veil of mist: long soft streaks around a faint shine
    s.tuft = make(130, 44, 1, (o) => { const r = k.rng(23), st = (x, y, rx, ry, c, a) => { o.save(); o.translate(x, y); o.scale(1, ry / rx); const e = o.createRadialGradient(0, 0, 0, 0, 0, rx); e.addColorStop(0, k.col(c, a)); e.addColorStop(.5, k.col(c, a * .42)); e.addColorStop(1, k.col(c, 0)); o.fillStyle = e; o.fillRect(-rx, -rx, 2 * rx, 2 * rx); o.restore(); }; st(65, 22, 64, 21, "#b4cede", .3); for (let i = 0; i < 13; i++) { const v = r() - .5, L = 16 + r() * 26; st(65 + (r() - .5) * 2 * (62 - L), 22 + v * 28, L, 1.4 + r() * 2.6, r() < .75 ? "#e2edf2" : "#a9c0cf", .2 + r() * .24); } });
    s.pane = s.wins.map((x) => make(62, 93, q, (o) => o.drawImage(blue, -(O + x - 31), -(WB - 93), w, h)));
    s.frame = two(FW, FH, frame); s.rod = two(RODW, 6, rod); s.cur = two(CW, CH, (o, d) => curtain(o, k, d)); s.chair = two(HW, HH, (o, d) => chair(o, k, d)); s.table = two(28, 50, (o, d) => table(o, k, d)); s.tv = two(40, 50, (o, d) => tv(o, k, d)); s.blob = make(80, 16, q, (o) => blob(o, k));
    s.tvg = make(120, 120, 1, (o) => k.glow(o, 60, 60, 60, "#a9cfe0", .8, false)); s.warm = make(120, 120, 1, (o) => k.glow(o, 60, 60, 60, "#ffd9bd", .9, false));
    s.patch = make(120, 46, .34, (o) => { o.fillStyle = lin(o, 0, 0, 0, 44, [[0, "rgba(176,204,218,.55)"], [1, "rgba(176,204,218,0)"]]); const f = (a, b) => { o.beginPath(); o.moveTo(60 + a, 0); o.lineTo(60 + b, 0); o.lineTo(60 + b * 1.9, 44); o.lineTo(60 + a * 1.9, 44); o.fill(); }; f(-29, -1.6); f(1.6, 29); });
    s.cloud = make(150, 22, q, (o) => { const r = k.rng(9); for (let i = 0; i < 26; i++) { const x = 20 + r() * 110, v = Math.abs(x - 75) / 75; o.globalAlpha = .1 + r() * .16; o.fillStyle = r() < .6 ? "#fff4ec" : "#f3cfc2"; o.beginPath(); o.ellipse(x, 14 - r() * 7 * (1 - v), 8 + r() * 24 * (1 - v), .8 + r() * 2.4 * (1 - v), 0, 0, 7); o.fill(); } });
    s.sun = make(24, 24, q, (o) => { o.fillStyle = lin(o, 0, 2, 0, 22, [[0, "#fffef8"], [1, "#fff2da"]]); o.beginPath(); o.arc(12, 12, 9.4, 0, 7); o.fill(); });
    s.ship = make(34, 18, q, (o) => { o.translate(0, 16); poly(o, "#43566c", [1, -4, 33, -4.4, 30, 0, 4, 0]); box(o, "#8395a6", 7, -6.4, 20, 2.4); box(o, "#9babb8", 9, -8.4, 15, 2.2); box(o, "#8395a6", 19, -10, 4, 1.8); poly(o, "#c98d80", [12, -8, 12.6, -12.6, 15.2, -12.6, 15, -8]); box(o, "#43566c", 12.6, -13.2, 2.6, 1); box(o, "#56687a", 26.6, -11.4, .5, 6); box(o, "#56687a", 4, -9.4, .4, 5.4); o.fillStyle = "#ffe9cf"; for (let i = 0; i < 9; i++) o.fillRect(8 + i * 2, -5.6, .9, .7); for (let i = 0; i < 6; i++) o.fillRect(10 + i * 2.2, -7.6, .9, .7); });
    const r = k.rng(41); s.gl = []; for (let i = 0; i < w * .16; i++) { const v = Math.pow(r(), 1.6); s.gl.push([r() * w, HY + 1.6 + v * (h - HY), 3 + v * 26 * (.4 + r()), .35 + v * .7, r() * 7, .5 + r() * .8, r() < .4]); }
    s.path = []; for (let i = 0; i < 26; i++) { const v = i / 26; s.path.push([(r() - .5) * (8 + v * 34), HY + 1.4 + v * v * 62, 3 + v * 11 * (.5 + r()), .5 + v * .8, r() * 7, .7 + r()]); }
    s.dust = []; for (let i = 0; i < 16; i++) s.dust.push([r(), r(), r() * 7, .5 + r()]);
    return (S = s);
  };

  // pieces that stay: mirrored in the water in thin slices that slide a little
  const mirror = (g, img, x, foot, w, h, base, max, a, t, s) => { if (a <= .002) return; const n = Math.ceil(Math.min(max, foot) / 2), fy = img.height / h; for (let i = 0; i < n; i++) { const v = i * 2; g.globalAlpha = a * (1 - i / n * .75); g.drawImage(img, 0, Math.max(0, (foot - v - 2) * fy), img.width, 2 * fy, x + Math.sin(t * 1.3 + i * .9 + s) * (.25 + v * .035), base + v, w, 2.1); } g.globalAlpha = 1; };
  const mir2 = (g, im, d, x, foot, w, h, base, max, a, t, s) => { if (d < 1) mirror(g, im[0], x, foot, w, h, base, max, a * (1 - d), t, s); if (d > 0) mirror(g, im[1], x, foot, w, h, base, max, a * d, t, s); };
  // night piece under the day piece: it leaves softly in the last sixth, so nothing jumps when dawn is full
  const und = (d) => Math.min(1, (1 - d) * 6), both = (g, im, x, y, w, h, d, a) => { if (d < 1) { g.globalAlpha = a * und(d); g.drawImage(im[0], x, y, w, h); } if (d > 0) { g.globalAlpha = a * d; g.drawImage(im[1], x, y, w, h); } g.globalAlpha = 1; };

  SC["comfortably-numb"] = {
    cd: "pink-floyd-the-wall", song: /^comfortably numb/i,
    back(g, W, H, u, k) { const s = build(g, W, H, u, k); g.scale(u, u); room(g, k, s); const n = make(s.w, s.h, 1.5, (o) => sea(o, k, s.w, s.h, 0, s.sx)); s.wins.forEach((x) => { g.save(); g.beginPath(); g.rect(s.O + x - 31, WB - 93, 62, 93); g.clip(); g.drawImage(n, 0, 0, s.w, s.h); g.restore(); }); },
    move(g, W, H, u, k, t, p) {
      const s = build(g, W, H, u, k), { w, h, O } = s, E = (a, b) => k.ease((p - a) / (b - a)); g.scale(u, u); p = k.cl(p, 0, 1);
      const A = E(-.05, .26), C = E(.52, .6), D = E(.5, .92), rise = E(.6, 1), cx = O + 120, tx = O + 208, wide = w > 500;
      // M: the wall opening, F: the tide on the carpet. edge(x) is where the water ends on the floor
      const M = k.cl((p - .13) / .4, 0, 1) * 1.28, wall = (x) => sm((M - far(s, x) * .8 - .06) / .22), F = k.cl((p - .12) / .43, 0, 1);
      const edge = (x) => { const a = Math.max(0, F * 1.75 - far(s, x) * .75) * (h + 14 - WB), z = Math.min(1, a / 9); return WB + a + z * (1.5 * Math.sin(t * .75 + x * .021) + 1.1 * Math.sin(x * .083 - t * .5) + .6 * Math.sin(x * .19 + t * .9)) * (.7 + a * .025); };
      const wetAt = (x, y) => C >= 1 ? 1 : sm((edge(x) - y + 2) / 9), wTv = wetAt(tx, 149), wCh = wetAt(cx, CB), wTb = wetAt(O + 80, 160), wet = wetAt(O + 139, 146);
      // outside comes in: panes, then around the windows, then everywhere
      if (D < 1) {
        if (C < 1) {
          g.globalAlpha = A; s.wins.forEach((x, i) => g.drawImage(s.pane[i], O + x - 31, WB - 93, 62, 93));
          if (M > 0) {
            g.save(); g.beginPath(); g.rect(0, 0, w, WB); g.clip(); const f = s.aq;
            for (const q of s.puffs) { const v = sm((M - q[4]) / .24); if (v > 0) { const z = PS * (.72 + .28 * v); g.globalAlpha = v; if (v < 1) g.drawImage(s.atlas, q[2] * f + PS * f * (1 - z / PS) / 2, q[3] * f + PS * f * (1 - z / PS) / 2, z * f, z * f, q[0] - z / 2, q[1] - z / 2, z, z); else g.drawImage(s.atlas, q[2] * f, q[3] * f, PS * f, PS * f, q[0] - PS / 2, q[1] - PS / 2, PS, PS); } }
            // the paper thins to mist along the opening; its printed leaves light up, let go and rise like sparks
            for (const q of s.puffs) { const v = (M - q[4] + .1) / .5; if (v <= 0 || v >= 1 || q[6] < .25 || q[1] > 122) continue; const e = Math.sin(v * Math.PI), z = .75 + q[5] * .5, sx = z * (.8 + v * .55); g.globalAlpha = e * e * (.34 + q[6] * .3); g.drawImage(s.tuft, q[0] - 65 * sx + (v - .4) * 14 + Math.sin(t * .23 + q[5] * 7) * 3, q[1] - 22 * z - v * 5, 130 * sx, 44 * z); }
            for (const c of [0, 1]) { g.fillStyle = c ? "#f4c9b8" : "#e4eff4"; for (const q of s.puffs) { const v0 = M - q[4] + .16; if (v0 <= 0 || v0 >= .86) continue; for (const l of q[7]) { if (l[5] !== !!c) continue; const v = (v0 - l[2]) / .74; if (v <= 0 || v >= 1) continue; const m = Math.max(0, v - .16) / .84, up = m * m * (3 - 2 * m), a = Math.min(1, v * 7) * (1 - m) * (l[4] * .7) * (.66 + .24 * Math.sin(t * l[4] * 1.6 + l[3])); g.globalAlpha = a; const x = l[0] + up * (Math.sin(t * .5 * l[4] + l[3]) * 9 + 14 * l[4]), y = l[1] - up * 46 * l[4], z = 1 + .25 * Math.sin(m * Math.PI); g.beginPath(); g.ellipse(x, y, (.5 + l[4] * .2) * z, (.9 + l[4] * .4 - up * .5) * z, Math.min(1, m * 5) * (l[3] - 3.5 + Math.sin(t * .6 + l[3]) * .7), 0, 7); g.fill(); } } }
            g.restore();
          }
          if (F > 0) {
            // tide: damp carpet, a clear shallow lip, then deep water, and a thread of foam
            const pt = []; for (let x = -6; x <= w + 12; x += 7) pt.push(x, edge(x)); const line = (d) => { for (let i = 0; i < pt.length; i += 2) { const y = Math.max(WB, pt[i + 1] - d * Math.min(1, (pt[i + 1] - WB) / 14)); i ? g.lineTo(pt[i], y) : g.moveTo(pt[i], y); } };
            const f = s.blue.width / w, pool = (d, a) => { g.save(); g.beginPath(); line(d); g.lineTo(w + 12, WB); g.lineTo(-6, WB); g.closePath(); g.clip(); g.globalAlpha = a; g.drawImage(s.blue, 0, WB * f, w * f, (h - WB) * f, 0, WB, w, h - WB); g.restore(); };
            g.save(); g.beginPath(); line(-3.2); g.lineTo(w + 12, WB); g.lineTo(-6, WB); g.closePath(); g.globalAlpha = .34; g.fillStyle = "#070c12"; g.fill(); g.restore();
            pool(0, .5); pool(3.5, .5); pool(8, .8); pool(13, 1);
            const on = Math.min(1, F * 6); g.beginPath(); g.rect(0, WB + .8, w, h); g.save(); g.clip(); g.lineJoin = "round"; g.strokeStyle = "#e6f0f3"; g.lineWidth = .9; g.globalAlpha = .62 * on; g.beginPath(); line(.3); g.stroke(); g.lineWidth = .5; g.globalAlpha = .26 * on; g.beginPath(); line(4.4 + Math.sin(t * .75) * 1.2); g.stroke(); g.globalAlpha = .14 * on; g.beginPath(); line(9 + Math.sin(t * .6 + 1) * 1.5); g.stroke(); g.restore();
          }
        }
        if (C > 0) { g.globalAlpha = C; g.drawImage(s.blue, 0, 0, w, h); }
      }
      if (D > 0) { g.globalAlpha = D; g.drawImage(s.day, 0, 0, w, h); }
      g.globalAlpha = 1;
      if (D > .02) { for (let i = 0; i < Math.ceil(w / 130) + 1; i++) { const L = w + 190, x = fr((i * 137 + t * (.9 + (i % 3) * .35)) / L) * L - 190, z = .75 + (i * .37 % .5); g.globalAlpha = D * .8; g.drawImage(s.cloud, x, 34 + (i * 23 % 38), 150 * z, 22 * z); } g.globalAlpha = 1; }
      if (rise > 0) { const y = HY + 11 - rise * 18; g.globalAlpha = rise * .55; g.drawImage(s.warm, s.sx - 70, HY - 74, 140, 140); g.save(); g.beginPath(); g.rect(s.sx - 20, 60, 40, HY - 60); g.clip(); g.globalAlpha = Math.min(1, rise * 2); g.drawImage(s.sun, s.sx - 12, y - 12, 24, 24); g.restore(); g.globalAlpha = 1; }
      // a far ship: first seen through the panes, later in the open
      const shx = O + 150 + (w < 500 ? 176 : 330) * E(.2, 1.12), shA = Math.max(A * .9 * sm((O + 172 - shx) / 6), C >= 1 ? 1 : wall(shx) * .95); if (shA > .01) { g.globalAlpha = shA * .9; g.drawImage(s.ship, shx - 9, HY - 8.6, 18.4, 9.7); g.globalAlpha = shA * .22; g.fillStyle = "#e8e4e2"; for (let i = 0; i < 5; i++) { const f = fr((i + t * .22) / 5) * 5; g.globalAlpha = shA * .2 * (1 - f / 5) * Math.min(1, f * 2); g.beginPath(); g.ellipse(shx - 1.6 - f * 3.4, HY - 8 - f * .9, 1.2 + f * 1.1, .6 + f * .35, 0, 0, 7); g.fill(); } g.globalAlpha = shA * .3; g.fillStyle = "#3d5067"; g.fillRect(shx - 7.6, HY + .5, 15.6, .8); g.fillRect(shx - 6 + Math.sin(t) * .4, HY + 1.9, 11, .5); g.globalAlpha = 1; }
      // light on the swell
      if (F > .01) { const gc = k.mix("#c9dbe2", "#fff1e8", D); s.gl.forEach((q) => { const a = .5 + .5 * Math.sin(t * q[5] + q[4]), x = fr((q[0] + t * (.6 + q[3])) / (w + 90)) * (w + 90) - 45; const on = C >= 1 ? 1 : q[1] < WB ? wall(x) : wetAt(x, q[1] + 6); if (on < .02) return; g.globalAlpha = on * a * a * .34; g.fillStyle = q[6] ? "#3c556a" : gc; g.beginPath(); g.ellipse(x, q[1], q[2] * (.7 + a * .3), q[3], 0, 0, 7); g.fill(); }); }
      if (rise > 0) { g.fillStyle = "#fff0d8"; s.path.forEach((q) => { const a = .5 + .5 * Math.sin(t * q[5] * 1.4 + q[4]); g.globalAlpha = rise * (.2 + .6 * a); g.beginPath(); g.ellipse(s.sx + q[0] + Math.sin(t * .6 + q[4]) * 1.4, q[1], q[2] * (.5 + .5 * a), q[3], 0, 0, 7); g.fill(); }); }
      g.globalAlpha = 1;
      // window light on the carpet, before the carpet is water
      const dry = 1 - E(.13, .3); if (dry > .01) { g.globalAlpha = dry * (.25 + .6 * A); s.wins.forEach((x) => g.drawImage(s.patch, O + x - 60, WB, 120, 40)); }
      // the set: a slow uneven glimmer
      const fl = .72 + .12 * Math.sin(t * 1.7) + .09 * Math.sin(t * 2.9 + 1) + .07 * Math.sin(t * 4.3 + 2), tl = 1 - D * .75; g.globalCompositeOperation = "lighter"; g.globalAlpha = fl * .95 * tl * (1 - wall(tx) * .6); g.drawImage(s.tvg, tx - 82, 40, 164, 156); g.globalAlpha = fl * .95 * tl * (1 - wTv * .4); g.drawImage(s.tvg, tx - 66, 137, 132, 36); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
      // bed, night table and a door keep standing. On the phone the bed is carried off to the right before the sun comes
      const stay = E(.04, .13), gone = wide ? 0 : E(.52, .8), off = gone * 175, bob = Math.sin(t * .7) * .5 * E(.45, .6), wb = wetAt(O + 300, 150);
      if (stay > 0 && gone < 1) {
        const bx = s.bx + off, im = (a, x, y, ww, hh) => { for (let d = 0; d < 2; d++) if (d ? D > 0 : D < 1) { g.globalAlpha = stay * (d ? D : und(D)); g.drawImage(a[d], x, y, ww, hh); } g.globalAlpha = 1; };
        if (wb > .01) for (let d = 0; d < 2; d++) { if (d ? D <= 0 : D >= 1) continue; const R = s.bedR[d], f = R.height / 60; for (let n = 0; n < 24; n++) { g.globalAlpha = (d ? D : 1 - D) * wb * .6 * (1 - n / 24 * .8); g.drawImage(R, 0, n * 2.5 * f, R.width, 2.5 * f, bx + Math.sin(t * 1.3 + n * .9) * (.3 + n * .05), 138 + n * 2.5, s.bw, 2.6); } }
        mir2(g, s.night, D, O + 255 + off, 40, 28, 40, WB, 34, wb * .5 * stay, t, 4);
        im(s.night, O + 255 + off, 100.5 + bob * .4, 28, 40); im(s.bed, bx, 100 + bob, s.bw, 66);
        g.globalCompositeOperation = "lighter"; const lg = stay * (1 - D * .55) * (.62 + .04 * Math.sin(t * 1.1)); g.globalAlpha = lg * wall(O + 268); g.drawImage(s.coral, O + 231.5 + off, 72, 74, 74); g.globalAlpha = lg * wb * .8; g.drawImage(s.coral, O + 254 + off + Math.sin(t * .9), 138, 29, 38); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
      }
      if (s.door && stay > 0) { const x = O - 48, wd = wetAt(O - 30, 146); mir2(g, s.door, D, x, 73, 36, 74, WB, 34, wd * .5 * stay, t, 8); both(g, s.door, x, 67, 36, 74, D, stay); }
      // windows with their curtains
      s.wins.forEach((x, i) => { const c = O + x, op = i ? .55 : .25 + .75 * E(0, .3), wind = .5 + 1.3 * E(.25, .9); mir2(g, s.frame, D, c - FW / 2, FH - 3, FW, FH, WB, 38, wet * .5, t, i); both(g, s.frame, c - FW / 2, WB - FH + 3, FW, FH, D, 1);
        for (const sd of [-1, 1]) { const cw = CW * (1.3 - .3 * op), x0 = sd < 0 ? c - 49 : c + 49 - cw, inn = (1 - op) * 5 * -sd, sl = 30, dh = (CH + .5) / sl; for (let n = 0; n < sl; n++) { const v = (n + .5) / sl, dx = inn + wind * Math.pow(v, 1.7) * (2.6 + 3.4 * Math.sin(t * .8 - v * 2.4 + i * 2 + (sd > 0 ? .9 : 0)) + 1.1 * Math.sin(t * 1.9 - v * 5)), ex = Math.pow(v, 2) * wind * 1.6; for (let d = 0; d < 2; d++) { if (d ? D <= 0 : D >= 1) continue; const im = s.cur[d], sh = im.height / sl; g.globalAlpha = d ? D * .94 : .94 * (1 - D) / (1 - .94 * D); g.drawImage(im, 0, n * sh, im.width, sh, x0 + dx - ex / 2, WB - 97 + n * dh, cw + ex, dh + .25); if (wet > .02 && v > .62) { g.globalAlpha = (d ? D : 1 - D) * wet * .34 * (v - .5) * 2; g.drawImage(im, 0, n * sh, im.width, sh, x0 + dx - ex / 2 + Math.sin(t * 1.3 + n) * .7, WB + (sl - 1 - n) * dh, cw + ex, dh + .25); } } } }
        both(g, s.rod, c - RODW / 2, WB - 99, RODW, 6, D, 1); });
      // television, table, chair: shadow or mirror below, then the thing itself
      const sh = (x, y, sw, a) => { g.globalAlpha = a; g.drawImage(s.blob, x - sw / 2, y - sw * .1, sw, sw * .2); g.globalAlpha = 1; };
      sh(tx, 149, 48, .8 - wTv * .4); mir2(g, s.tv, D, tx - 20, 46, 40, 50, 149, 28, wTv * .55, t, 3);
      both(g, s.tv, tx - 20, 103, 40, 50, D, 1);
      { const x = tx - 14.8, y = 114.6, sw = 23.6, shh = 18.2; g.save(); g.beginPath(); g.roundRect(x, y, sw, shh, 3); g.clip(); g.fillStyle = k.mix("#7fa6b8", "#d6e6ea", fl * .8); g.fillRect(x, y, sw, shh); for (let i = 0; i < 6; i++) { const f = fr(i / 6 + t * (.05 + (i % 3) * .017)); g.globalAlpha = .28 * Math.sin(f * Math.PI) * (1 - D); g.fillStyle = i & 1 ? "#f4fbfa" : "#3f6478"; g.fillRect(x, y + f * shh, sw, 2.2 + (i % 3)); }
        const hz = E(.45, .8); if (hz > 0) { g.globalAlpha = hz; g.fillStyle = "#dfe3e4"; g.fillRect(x, y, sw, 10); g.fillStyle = "#f2c6b6"; g.fillRect(x, y + 7, sw, 3); g.fillStyle = "#8ba0b2"; g.fillRect(x, y + 10, sw, 9); g.fillStyle = "#fff3e4"; for (let i = 0; i < 4; i++) g.fillRect(x + 9 + Math.sin(t + i) * 1.2 - i * .4, y + 11 + i * 1.8, 5 + i * .8, .6); }
        g.globalAlpha = .3; g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 9, y); g.lineTo(x + 3, y + shh); g.lineTo(x, y + shh); g.fill(); g.restore(); g.globalAlpha = 1; }
      if (dry > .02) { g.fillStyle = "#d5e6ec"; s.dust.forEach((q) => { const f = fr(q[0] + t * .012 * q[3]); g.globalAlpha = dry * .5 * Math.sin(f * Math.PI) * (.5 + .5 * Math.sin(t * q[3] + q[2])); g.fillRect(tx - 60 + q[1] * 96 + Math.sin(t * .3 + q[2]) * 5, 142 - f * 70, .8, .8); }); g.globalAlpha = 1; }
      sh(O + 80, 160, 26, .8 - wTb * .35); mir2(g, s.table, D, O + 66, 46, 28, 50, 160, 18, wTb * .5, t, 6); both(g, s.table, O + 66, 114, 28, 50, D, 1);
      // slow rings where the chair stands in the water
      if (wTv > .05) { g.lineWidth = .7; g.strokeStyle = k.mix("#c3d6de", "#fff4ec", D); for (let i = 0; i < 3; i++) { const f = fr(t * .11 + i / 3); const ra = .45 * Math.sin(f * Math.PI) * (1 - f * .5); g.globalAlpha = wCh * ra; g.beginPath(); g.ellipse(cx, CB, 24 + f * 40, 3.4 + f * 8, 0, 0, 7); g.stroke(); g.globalAlpha = wTv * ra * .7; g.beginPath(); g.ellipse(tx, 149, 15 + f * 20, 2 + f * 3.4, 0, 0, 7); g.stroke(); } g.globalAlpha = 1; }
      sh(cx, CB, 66, 1 - wCh * .3); mir2(g, s.chair, D, cx - 36, 70, HW, HH, CB, 16, wCh * .6, t, 9);
      const br = Math.sin(t * 1.15) * .35; for (let d = 0; d < 2; d++) { if (d ? D <= 0 : D >= 1) continue; const im = s.chair[d], f = im.height / HH; g.globalAlpha = d ? D : und(D); g.drawImage(im, 0, 0, im.width, 26 * f, cx - 36, CB - 70 - br, HW, 26.2 + br); g.drawImage(im, 0, 26 * f, im.width, 48 * f, cx - 36, CB - 44, HW, 48); }
      g.globalAlpha = 1;
    }
  };
}
