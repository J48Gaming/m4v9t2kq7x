// Original drawing; no cover art, logos, characters or lyrics.
{
  // lengths are in units of u; the scene scales the canvas first. Two ships talk with lamps over a wide night sea.
  let S = null;
  const SEA = [["#2a5c88", "#265480", "#214b77", "#1d426d", "#193a63", "#153258", "#122b4e", "#0f2444", "#0b1b36", "#071229"], ["#7a7e9c", "#69769a", "#566b92", "#466088", "#38527b", "#2b456c", "#20385c", "#162b4b", "#0e1f3a", "#08142b"]];
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.ceil(w * q); c.height = Math.ceil(h * q); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const dot = (k, hex) => make(96, 96, 1, (g) => { const q = g.createRadialGradient(48, 48, 0, 48, 48, 48); for (let i = 0; i <= 12; i++) q.addColorStop(i / 12, k.col(hex, Math.pow(1 - i / 12, 2.3))); g.fillStyle = q; g.fillRect(0, 0, 96, 96); });
  const put = (g, d, x, y, rx, ry, a) => { if (a <= .004) return; g.globalAlpha = Math.min(1, a); g.drawImage(d, x - rx, y - ry, rx * 2, ry * 2); };
  const poly = (g, c, a) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.fill(); };
  const box = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const line = (g, c, lw, ...a) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); for (let i = 0; i < a.length; i += 4) { g.moveTo(a[i], a[i + 1]); g.lineTo(a[i + 2], a[i + 3]); } g.stroke(); };
  const place = (W, H, u) => { const w = W / u, h = H / u, big = w > 560; return { w, h, big, hz: h * .6, ax: big ? w * .35 : w * .335, bx0: big ? w * .8 : w * .9, bx1: big ? w * .35 + 232 : w * .775, mx: big ? w * .35 + 285 : w * .76 }; };

  // three-island tramp steamer, bow to the right, waterline at y 0. Light comes from the upper right.
  const deck = (x) => x > 45 ? -19 - (x - 45) * .13 : x > -14 && x < 22 ? -17 : x < -46 ? -17.5 - (-46 - x) * .06 : -12;
  const hull = (g, k) => {
    const H = () => { g.beginPath(); g.moveTo(-66, -18.6); g.quadraticCurveTo(-65, -9, -57, -4); g.lineTo(-55, 7); g.lineTo(58, 7); g.quadraticCurveTo(61, -6, 70, -22.4); g.lineTo(45, -19); g.lineTo(43, -12.4); g.lineTo(23, -12); g.lineTo(22, -17); g.lineTo(-14, -17); g.lineTo(-15, -12); g.lineTo(-45, -12.4); g.lineTo(-46.5, -17.4); g.closePath(); };
    H(); const q = g.createLinearGradient(0, -22, 0, 6); q.addColorStop(0, "#35527e"); q.addColorStop(.35, "#203658"); q.addColorStop(1, "#0b1730"); g.fillStyle = q; g.fill();
    g.save(); H(); g.clip();
    const s = g.createLinearGradient(20, 0, 70, 0); s.addColorStop(0, "rgba(130,170,220,0)"); s.addColorStop(1, "rgba(130,170,220,.34)"); g.fillStyle = s; g.fillRect(-70, -26, 142, 34);
    box(g, "#5a3140", -70, -1.7, 140, 9); box(g, "rgba(190,214,240,.4)", -70, -2, 140, .4);
    g.globalAlpha = .16; for (let x = -60; x < 66; x += 9.5) box(g, "#040a18", x, -20, .35, 26); box(g, "#040a18", -70, -8, 140, .35);
    const r = k.rng(5); for (let i = 0; i < 26; i++) { g.globalAlpha = .1 + r() * .22; box(g, "#8a5a4c", -62 + r() * 122, -10 + r() * 3, .5 + r() * .5, 2 + r() * 6); } g.globalAlpha = 1; g.restore();
    // lit upper edge
    g.strokeStyle = "#a9c4e2"; g.lineWidth = .7; g.beginPath(); g.moveTo(-66, -18.6); g.lineTo(-46.5, -17.4); g.moveTo(-45, -12.4); g.lineTo(-15, -12); g.moveTo(-14, -17); g.lineTo(22, -17); g.moveTo(23, -12); g.lineTo(43, -12.4); g.moveTo(45, -19); g.lineTo(70, -22.4); g.stroke();
    for (let x = -10; x < 22; x += 5) { box(g, "#ffd48a", x, -14.4, 1.3, 1.3); } for (const x of [-60, -55.5, -51, 49, 53.5]) box(g, "#e2ac6a", x, -14.2, 1.1, 1.1);
    line(g, "#0a1428", 1, 60, -15.6, 59.4, -11.5); line(g, "#0a1428", .8, 57.9, -12, 61, -11.4);
  };
  const rail = (g, a, b, y) => { g.globalAlpha = .75; line(g, "#93aecb", .35, a, y - 2.6, b, y - 2.6, a, y - 1.4, b, y - 1.4); for (let x = a; x <= b + .1; x += 2.6) line(g, "#93aecb", .3, x, y, x, y - 2.6); g.globalAlpha = 1; };
  const mast = (g, x, y, top) => {
    line(g, "#152743", 1.5, x, y, x, top); line(g, "#86a4c6", .5, x + .6, y, x + .6, top + 1); line(g, "#152743", .8, x - 4, top + 7, x + 4, top + 7);
    line(g, "#1c3252", 1, x - 1, y - 3, x - 15, y - 17, x + 1, y - 3, x + 14.5, y - 18); line(g, "#6e8cb0", .3, x - 15, y - 17.4, x - 1, y - 3.4, x + 14.5, y - 18.4, x + 1, y - 3.4);
    g.globalAlpha = .6; line(g, "#5d7a9e", .3, x, top + 6, x - 15, y - 17, x, top + 6, x + 14.5, y - 18, x, top, x - 9, y, x, top, x + 9, y); g.globalAlpha = 1; };
  const hatch = (g, x, w) => { box(g, "#182b49", x, -14.6, w, 2.6); box(g, "#6f8fb4", x, -15, w, .6); };
  const house = (g, x, y, w, h, n) => { const q = g.createLinearGradient(x, 0, x + w, 0); q.addColorStop(0, "#4b668e"); q.addColorStop(.75, "#7f9dc0"); q.addColorStop(1, "#c2d6ea"); g.fillStyle = q; g.fillRect(x, y - h, w, h); box(g, "#dfeaf6", x - .8, y - h - .6, w + 1.8, .8); box(g, "rgba(10,22,46,.45)", x, y - h + .2, w, .8); for (let i = 0; i < n; i++) box(g, i % 4 === 2 ? "#3b4d6c" : "#ffd992", x + 1.6 + i * (w - 3) / n, y - h + 2.2, (w - 3) / n - 1.1, 1.9); };
  const funnel = (g, x, y, h) => { poly(g, "#1b2f50", [x - 4, y, x + 4, y, x + 3.2, y - h, x - 4.6, y - h]); poly(g, "#d8934a", [x - 4.3, y - h * .5, x + 3.6, y - h * .5, x + 3.4, y - h * .74, x - 4.4, y - h * .74]); poly(g, "rgba(200,222,246,.55)", [x + 2.8, y, x + 4, y, x + 3.2, y - h, x + 2.2, y - h]); box(g, "#0a1326", x - 4.9, y - h - 1, 8.4, 1.3); };
  const boat = (g, x, y) => { g.fillStyle = "#a9bed6"; g.beginPath(); g.moveTo(x - 4, y); g.quadraticCurveTo(x - 3, y + 2.2, x, y + 2.2); g.quadraticCurveTo(x + 3.4, y + 2.2, x + 4.4, y - .3); g.fill(); line(g, "#294365", .4, x - 3, y - 3, x - 3, y, x + 3, y - 3, x + 3, y); };
  const shipA = (g, k) => {
    g.globalAlpha = .55; line(g, "#5d7a9e", .3, -31, -48, 33, -50, 33, -50, 69, -23, -31, -48, -64, -19); g.globalAlpha = 1;
    mast(g, -31, -12, -48); mast(g, 33, -12, -50); hatch(g, -42, 9); hatch(g, -27, 9); hatch(g, 25, 6); hatch(g, 36, 6);
    funnel(g, -5, -23, 16); house(g, -13, -17, 33, 6.6, 9); house(g, -1, -23.6, 19, 5.6, 5); house(g, 5, -29.8, 11, 5.4, 4);
    rail(g, -13, -2, -23.8); boat(g, -9, -24.6); line(g, "#1c3252", .8, 7, -35.6, 7, -45); line(g, "#6e8cb0", .3, 5, -42, 9, -42);
    // open bridge wing with the signaller and lamp
    box(g, "#c2d6ea", 15, -30.4, 8.6, .8); line(g, "#4b668e", .6, 22, -30, 18, -24); rail(g, 16, 18.6, -30.4);
    box(g, "#071022", 18.1, -35.4, 1.8, 5); g.fillStyle = "#071022"; g.beginPath(); g.arc(19, -36.5, 1.15, 0, 7); g.fill(); line(g, "#071022", .7, 19.4, -34.5, 21.6, -34.2);
    line(g, "#0a1428", .8, 22.4, -30.4, 22.4, -33.4); box(g, "#0a1428", 21.2, -36, 2.6, 3); box(g, "#ffe9bd", 23.4, -35.6, .8, 2.2);
    house(g, -61, -17.8, 11, 4.6, 3); rail(g, 47, 63, -19.6); box(g, "#1c3252", 50, -21.4, 4, 2.2); hull(g, k); };
  // the other one: small coaster, house aft, a tall lamp platform in front of it
  const shipB = (g, k) => {
    g.globalAlpha = .55; line(g, "#5d7a9e", .3, 18, -46, 69, -23, 18, -46, -40, -42); g.globalAlpha = 1;
    mast(g, 18, -12, -46); hatch(g, -9, 14); hatch(g, 4, 10); hatch(g, 24, 16);
    funnel(g, -52, -24, 13); house(g, -61, -17, 27, 7, 7); house(g, -48, -24, 14, 6, 4); house(g, -44, -30.5, 9, 5, 3); line(g, "#1c3252", .8, -42, -36, -42, -47);
    box(g, "#c2d6ea", -35, -31, 7, .8); line(g, "#0a1428", .8, -29, -31, -29, -34); box(g, "#0a1428", -30.4, -36.4, 2.6, 3); box(g, "#fff1d6", -28, -36, .8, 2.2); box(g, "#071022", -33.4, -36, 1.8, 5); g.fillStyle = "#071022"; g.beginPath(); g.arc(-32.5, -37, 1.1, 0, 7); g.fill();
    rail(g, 47, 63, -19.6); hull(g, k); };

  // a bell buoy, waterline at y 0
  const buoy = (g) => { g.fillStyle = "#1a2c4a"; g.beginPath(); g.ellipse(0, -.6, 6.6, 2.6, 0, 0, 7); g.fill(); poly(g, "#5a3140", [-6.4, -3.4, 6.4, -3.4, 6.6, -.4, -6.6, -.4]); poly(g, "rgba(150,190,230,.4)", [-6.4, -3.4, -3.6, -3.4, -3.8, -.4, -6.6, -.4]); g.fillStyle = "#8a5560"; g.beginPath(); g.ellipse(0, -3.4, 6.4, 1.5, 0, 0, 7); g.fill();
    line(g, "#22395c", .9, -4, -3.4, -1.5, -17, 4, -3.4, 1.5, -17, 0, -2.4, 0, -17); line(g, "#8fb0d2", .35, -4.3, -3.4, -1.8, -17); line(g, "#22395c", .5, -3.2, -8, 3.2, -8, -2.4, -12.4, 2.4, -12.4, -3.2, -8, 2.4, -12.4, 3.2, -8, -2.4, -12.4);
    g.fillStyle = "#b98f5c"; g.beginPath(); g.moveTo(-1.6, -8.4); g.quadraticCurveTo(-1.2, -11.6, 0, -11.6); g.quadraticCurveTo(1.2, -11.6, 1.6, -8.4); g.fill(); box(g, "#a9c4e2", -2.4, -17.6, 4.8, .8); box(g, "#22395c", -1.1, -20.6, 2.2, 3); box(g, "#ffd9a0", -.8, -20.2, 1.6, 2.2); box(g, "#a9c4e2", -1.4, -21.2, 2.8, .7); };
  // far coast on the wide screen: three ridges in the haze, a village by the water
  const coast = (g, k, w, hz, x0) => { const L = w + 6 - x0, r = k.rng(41);
    [["#24476f", "#2f6089", 23, .0, 1.3], ["#1a3b62", "#24517a", 17, .16, 4.1], ["#112e52", "#1c456c", 11, .36, 7.7]].forEach(([c, c2, top, a, sd], n) => {
      const f = (x) => { const e = k.cl((x - a) / (1 - a), 0, 1), up = Math.pow(k.ease(e * 1.35), 1.1); return hz + 1 - up * top * (.74 + .2 * Math.sin(x * 9 + sd) + .1 * Math.sin(x * 23 + sd * 2) + .035 * Math.sin(x * 71 + sd * 3) + .02 * Math.sin(x * 160 + sd)); };
      const q = g.createLinearGradient(0, hz - top, 0, hz); q.addColorStop(0, c); q.addColorStop(1, c2); g.fillStyle = q; g.beginPath(); g.moveTo(x0 + a * L, hz + 2); for (let x = a; x <= 1.004; x += .004) g.lineTo(x0 + x * L, f(x)); g.lineTo(w + 6, hz + 2); g.fill();
      if (n === 2) { for (let i = 0; i < 26; i++) { const x = .5 + r() * .5, e = .1 + r() * .5, y = hz - (hz - f(x)) * e; box(g, r() < .5 ? "#24486f" : "#1b3a5e", x0 + x * L - 1.4, y - 1.3, 2.8, 1.8); poly(g, "#0c2342", [x0 + x * L - 1.8, y - 1.2, x0 + x * L, y - 2.5, x0 + x * L + 1.8, y - 1.2]); if (r() < .62) box(g, r() < .25 ? "#fff0cf" : "#ffc272", x0 + x * L - .9 + r(), y - .8, .7, .7); } line(g, "#0c2342", .8, x0 + .47 * L, hz + .1, x0 + .6 * L, hz + .1); } }); };

  const prep = (W, H, u, k) => {
    const key = W + "/" + H + "/" + u; if (S && S.key === key) return S;
    const P = place(W, H, u), { w, h, hz, mx, big } = P, q = u * 2, D = {};
    for (const [n, c] of [["white", "#eaf4ff"], ["blue", "#5f93e0"], ["violet", "#7d6fc4"], ["deep", "#040a1c"], ["navy", "#0a1734"], ["amber", "#ffb454"], ["pale", "#ffe6b8"], ["teal", "#4fa9b8"], ["rose", "#d08a9a"], ["slate", "#2b4470"], ["lite", "#5b7cae"]]) D[n] = dot(k, c);
    // Milky Way: bends up from the horizon behind the far light towards the upper left
    const lean = big ? 330 : 215, mid = (s) => [mx + 14 - lean * Math.pow(s, 1.25), hz + 6 - (hz + 16) * s];
    const way = make(w, hz, q, (g) => { const r = k.rng(77), G = () => (r() + r() + r() - 1.5) / 1.5;
      g.globalCompositeOperation = "lighter";
      for (let i = 0; i < 260; i++) { const s = r() * 1.1, m = mid(s), sp = 20 + s * 26, o = G(); put(g, D[r() < .3 ? "violet" : r() < .85 ? "blue" : "teal"], m[0] + o * sp * 1.4, m[1] + G() * 14, 14 + r() * 26, 10 + r() * 14, .15 * (.4 + .6 * Math.min(1, s * 2)) * (1 - Math.abs(o) * .5)); }
      for (let i = 0; i < 170; i++) { const s = r(), m = mid(s), o = G() * .5; put(g, D[r() < .3 ? "pale" : "white"], m[0] + o * 34, m[1] + G() * 8, 6 + r() * 13, 5 + r() * 8, .13 * (.3 + .7 * Math.min(1, s * 1.8))); }
      g.globalCompositeOperation = "source-over";
      for (let i = 0; i < 420; i++) { const s = r(), m = mid(s), v = Math.sin(s * 9) * 5 + 3, z = .6 + s * .7; put(g, D.navy, m[0] + v + G() * 11 * z, m[1] + v * .4 + G() * 6 * z, (3 + r() * 9) * z, (2 + r() * 4) * z, .13 + r() * .14); }
      for (let i = 0; i < 1100; i++) { const s = r() * 1.05, m = mid(s), o = G(), z = .25 + r() * r() * .55; g.globalAlpha = .25 + r() * .6; g.fillStyle = r() < .15 ? "#ffdcae" : "#e6f1ff"; g.fillRect(m[0] + o * (40 + s * 26), m[1] + G() * 14, z, z); } });
    const mir = make(w, h - hz, u, (g) => { g.globalAlpha = .9; g.translate(0, (h - hz)); g.scale(1, -(h - hz) / hz); g.drawImage(way, 0, 0, w, hz); });
    // storm cloud halves: heaps of soft puffs, pale on the side of the light, flat and dark below
    const cloud = (seed) => make(w * .8 + 90, hz, Math.min(1.5, u), (g) => { const r = k.rng(seed), cw = w * .8 + 90;
      for (let L = 0; L < 3; L++) { const y0 = [24, 48, 74][L]; for (let c = 0; c < cw / [62, 54, 74][L]; c++) { const cx = 45 + r() * (cw - 90), cwid = 26 + r() * 34, cy = y0 + r() * 12;
        for (let i = 0; i < 26; i++) { const o = r() * 2 - 1, up = (1 - o * o) * (8 + r() * 13), x = cx + o * cwid; put(g, D.lite, x + 2, cy - up - 2, 7 + r() * 7, 5 + r() * 4, .2); put(g, D.slate, x, cy - up * .8, 9 + r() * 8, 6 + r() * 4, .5); put(g, D.navy, x - 2, cy - up * .4 + 3, 12 + r() * 9, 5 + r() * 4, .62); }
        put(g, D.deep, cx, cy + 5, cwid * 1.3, 6, .5); } }
      g.globalAlpha = 1; g.globalCompositeOperation = "destination-in"; const e = g.createLinearGradient(0, 0, cw, 0); e.addColorStop(0, "rgba(0,0,0,0)"); e.addColorStop(.14, "#000"); e.addColorStop(.86, "#000"); e.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = e; g.fillRect(0, 0, cw, hz); });
    const ship = (f) => make(148, 64, q * 1.5, (g) => { g.translate(74, 54); f(g, k); });
    const r = k.rng(19), tw = [], gl = [];
    for (let i = 0; i < Math.round(w / 11); i++) { const y = 6 + r() * (hz - 22); tw.push([r() * w, y, .5 + r() * r() * 1.1, .6 + r() * 1.7, r() * 7, r() < .2]); }
    for (let i = 0; i < Math.round(w / 1.9); i++) { const d = Math.pow(r(), 1.5), near = r() < .5; gl.push([near ? mx + (r() + r() - 1) * (40 + d * 60) : r() * w, d, .7 + r() * 1.6, r() * 7, near ? 1 : .55, r()]); }
    // the lamp beam: a soft cone, bright and narrow at the lamp, dying into the air
    const ray = make(256, 64, 1, (g) => { for (let x = 0; x < 256; x++) { const e = x / 255, R = 3 + 27 * Math.pow(e, .8), a = .8 * Math.pow(1 - e, 1.5) * Math.min(1, .35 + e * 9), q = g.createLinearGradient(0, 32 - R, 0, 32 + R); for (let i = 0; i <= 12; i++) { const v = i / 6 - 1; q.addColorStop(i / 12, "rgba(255,214,150," + (a * Math.pow(1 - v * v, 2.6)).toFixed(3) + ")"); } g.fillStyle = q; g.fillRect(x, 32 - R, 1, R * 2); } });
    // the ship upside down in the water, torn sideways by ripples and fading out
    const refl = (img) => make(156, 44, q, (g) => { for (let y = 0; y < 44; y += .5) { const e = y / 44, sy = (54 - y * 1.2) / 64 * img.height; if (sy < 1) break; g.globalAlpha = Math.pow(1 - e, 1.4); g.drawImage(img, 0, sy, img.width, Math.min(q * .9, img.height - sy), 4 + Math.sin(y * 1.9) * (.3 + e * 2.6) + Math.sin(y * .83) * e * 2, y, 148, .55); } g.globalAlpha = 1; g.globalCompositeOperation = "source-atop"; box(g, "rgba(9,24,54,.55)", 0, 0, 156, 44); });
    const A = ship(shipA), B = ship(shipB), x0 = w * .78, land = big && make(w + 6 - x0, 32, q * 1.5, (g) => { g.translate(-x0, 30 - hz); coast(g, k, w, hz, x0); });
    const buo = big && make(20, 28, q * 1.5, (g) => { g.translate(10, 24); buoy(g); });
    return S = Object.assign(P, { key, x0, land, buo, ray, RA: refl(A), RB: refl(B), D, way, mir, cl: [cloud(4), cloud(23)], A, B, tw, gl });
  };
  // height of the swell at x; d is nearness 0..1
  const swell = (x, d, t, R) => { const z = 1 / (.16 + d); return (Math.sin(x * .021 * z + t * .62 + d * 19) * .6 + Math.sin(x * .047 * z - t * .85 + d * 41) * .28 + Math.sin(x * .11 * z + t * 1.3 + d * 7) * .12) * (.35 + d * 7) * R; };
  const pulse = (b) => { let v = 0; for (const [a, e] of [[0, 2.4], [3.4, 4.6], [5.6, 7.6]]) v = Math.max(v, Math.min(1, Math.max(0, (b - a) / .45)) * Math.min(1, Math.max(0, (e + .45 - b) / .45))); return v * v * (3 - 2 * v); };

  SC["starlight"] = { cd: "muse-black-holes-revelations", song: /^starlight/i,
    back(g, W, H, u, k) {
      const s = prep(W, H, u, k), { w, h, hz, mx, D } = s, r = k.rng(3); g.scale(u, u);
      k.sky(g, w, h, [[0, "#050b22"], [.2, "#0a1a40"], [.44, "#143362"], [.6, "#2a5c88"], [.601, "#1b426c"], [.75, "#0c2148"], [1, "#040b1f"]]);
      g.save(); g.beginPath(); g.rect(0, 0, w, hz); g.clip();
      g.globalCompositeOperation = "lighter"; put(g, D.teal, mx, hz, 210, 40, .34); put(g, D.blue, mx - 60, hz - 40, 230, 80, .2); g.globalCompositeOperation = "source-over";
      for (let i = 0; i < w * 1.1; i++) { const y = Math.pow(r(), 1.2) * hz, z = .3 + r() * r() * .8; g.globalAlpha = (.25 + r() * .6) * (1 - y / hz * .55); g.fillStyle = r() < .12 ? "#ffd9a8" : "#dcebff"; g.fillRect(r() * w, y, z, z); }
      // thin far cloud bars lying on the horizon
      for (let i = 0; i < w / 15; i++) { const x = r() * w, y = hz - 2 - r() * r() * 17, l = 14 + r() * 40; put(g, D.slate, x, y, l, 1.6 + r() * 2, .55); put(g, D.lite, x + 4, y - 1.2, l * .8, .8, .4); }
      g.restore(); g.globalAlpha = 1; },
    move(g, W, H, u, k, t, p) {
      const s = prep(W, H, u, k), { w, h, hz, D, ax, mx } = s, sd = h - hz; g.scale(u, u); p = k.cl(p, 0, 1);
      const open = k.ease((p + .06) / .58), R = 1.15 - .6 * k.ease(p / .85), dawn = k.ease((p - .55) / .45), meet = k.ease(p * .94 + .02), hold = k.ease((p - .8) / .14);
      const b = t * 122 / 60, c = ((b % 16) + 16) % 16, la = .16 + .84 * Math.max(pulse(c), hold * .85), lb = .2 + .8 * Math.max(pulse(c - 8), hold * .85);
      // sky
      g.globalAlpha = .25 + .75 * open - .28 * dawn; g.drawImage(s.way, 0, 0, w, hz);
      g.globalCompositeOperation = "lighter"; g.save(); g.beginPath(); g.rect(0, 0, w, hz); g.clip();
      put(g, D.violet, mx - 20, hz - 8, w * .8, 95, dawn * .5); put(g, D.rose, mx, hz + 4, w * .8, 52, dawn * .62); put(g, D.pale, mx, hz + 3, w * .5, 16, dawn * .26); g.restore();
      for (const q of s.tw) { const a = (.45 + .4 * Math.sin(t * q[3] + q[4])) * (.35 + .65 * open); put(g, q[5] ? D.pale : D.white, q[0], q[1], q[2] * 2.6, q[2] * 2.6, a); if (q[2] > 1.05) { g.globalAlpha = a * .5; g.fillStyle = "#eaf4ff"; g.fillRect(q[0] - q[2] * 3, q[1] - .15, q[2] * 6, .3); g.fillRect(q[0] - .15, q[1] - q[2] * 3, .3, q[2] * 6); } }
      // a falling star about every 13 seconds
      const n = Math.floor(t / 13), f = (t / 13 - n) * 13; if (f < 1.1) { const e = k.rng(n + 9), x = w * (.45 + e() * .45) - f * 60, y = 22 + e() * 26 + f * 22; const q = g.createLinearGradient(x, y, x + 34, y - 12.5); q.addColorStop(0, "rgba(234,244,255,.9)"); q.addColorStop(1, "rgba(234,244,255,0)"); g.globalAlpha = Math.sin(f / 1.1 * Math.PI) * open; line(g, q, .7, x, y, x + 34, y - 12.5); }
      g.globalCompositeOperation = "source-over";
      const cw = w * .8 + 90, a0 = 1 - .8 * k.ease((p - .1) / .6);
      g.globalAlpha = a0; g.drawImage(s.cl[0], -90 - open * w * .5 - Math.sin(t * .03) * 5, 4 - open * 6, cw, hz); g.drawImage(s.cl[1], w * .2 + open * w * .62 + Math.sin(t * .026) * 5, 2 - open * 4, cw, hz);
      if (s.land) { g.globalAlpha = 1; g.drawImage(s.land, s.x0, hz - 30, w + 6 - s.x0, 32); g.globalCompositeOperation = "lighter"; g.save(); g.beginPath(); g.rect(0, 0, w, hz); g.clip(); put(g, D.rose, s.x0 + 20, hz + 3, w * .3, 22, dawn * .5); put(g, D.blue, w * .93, hz + 1, w * .16, 9, .3); g.restore(); g.globalCompositeOperation = "source-over"; }
      // sea in rows, far to near
      const rows = (i0, i1) => { for (let i = i0; i < i1; i++) { const d = Math.pow(i / 10, 1.7), y = hz + d * sd, q = g.createLinearGradient(0, y - 5 * d * R - .4, 0, y + 3 + 13 * d);
        q.addColorStop(0, k.mix(SEA[0][i], SEA[1][i], dawn, .85)); q.addColorStop(1, k.mix("#0a1d42", "#050d24", d, i > 6 ? .75 : .12)); g.globalAlpha = 1; g.fillStyle = q; g.beginPath(); g.moveTo(-4, h); const st = 4 + d * 5; for (let x = -4; x < w + st; x += st) g.lineTo(x, y + swell(x, d, t, R)); g.lineTo(w + 10, h); g.fill(); } };
      const shine = (x, y0, y1, a, hex, z) => { g.globalCompositeOperation = "lighter"; g.fillStyle = hex; const N = 17; for (let i = 0; i < N; i++) { const e = i / N, y = y0 + e * (y1 - y0), d = (y - hz) / sd, l = (1.5 + e * 11) * z * (.65 + .35 * Math.sin(t * 2.1 + i * 2.4)); g.globalAlpha = k.cl(a * (1 - e * .8) * (.6 + .4 * Math.sin(t * 1.7 + i * 1.9)), 0, 1); g.beginPath(); g.ellipse(x + Math.sin(t * 1.2 + i * 1.7) * (.5 + e * 5) * z * R, y + swell(x, d, t, R) * .6, l, .35 + d * .75, 0, 0, 7); g.fill(); } g.globalCompositeOperation = "source-over"; };
      const glint = (d0, d1) => { g.globalCompositeOperation = "lighter"; for (const q of s.gl) { if (q[1] < d0 || q[1] >= d1) continue; const v = Math.sin(t * q[2] + q[3]); if (v < 0) continue; const l = .5 + q[1] * 3.4 * (.4 + q[5]); g.globalAlpha = v * q[4] * (.25 + .7 * open) * (1 - q[1] * .35); g.fillStyle = q[5] < .15 ? "#ffdcae" : "#cfe4ff"; g.beginPath(); g.ellipse(q[0] + Math.sin(t * .5 + q[3]) * 2, hz + q[1] * sd + swell(q[0], q[1], t, R), l, .22 + q[1] * .3, 0, 0, 7); g.fill(); } g.globalCompositeOperation = "source-over"; };
      // a ship is cut off along the moving water, with a dark mirror and a foam line below it
      const sail = (img, x, y, z, flip, a, tilt) => { const d = (y - hz) / sd, bob = swell(x, d, t, R) * .55, L = 70 * z;
        g.globalAlpha = a * .6; g.drawImage(D.deep, x - L * 1.15, y + bob - 5 * z, L * 2.3, 15 * z);
        g.save(); g.beginPath(); g.moveTo(x - L * 1.2, y - 70 * z); g.lineTo(x + L * 1.2, y - 70 * z); for (let i = 12; i >= -12; i--) g.lineTo(x + i * L * .1, y + bob * .6 + Math.sin(i * 1.1 + t * 1.4) * .7 * z * R); g.clip();
        g.translate(x, y + bob); g.rotate(tilt * R); g.scale(flip * z, z); g.globalAlpha = a; g.drawImage(img, -74, -54, 148, 64); g.restore();
        g.globalCompositeOperation = "lighter"; g.fillStyle = "#a9cdf0"; for (let i = -11; i < 13; i++) { const bow = i * flip > 8; const sl = (((t * 3 + i * 1.7) % 4) + 4) % 4; g.globalAlpha = a * (bow ? .6 : .3) * Math.sin(sl * Math.PI / 4) * (.6 + .4 * Math.sin(t * 2 + i * 2.2)); g.beginPath(); g.ellipse(x + i * L * .078 - flip * sl * z, y + bob * .6 + (bow ? .3 : .8) * z, (bow ? 4.4 : 3.2) * z, (bow ? 1 : .5) * z, 0, 0, 7); g.fill(); } g.globalCompositeOperation = "source-over"; return bob; };
      const zB = .07 + .55 * Math.pow(meet, 1.5), bx = s.bx0 + (s.bx1 - s.bx0) * meet, by = hz + .4 + 27 * zB, xA = ax + (p - .5) * 10, ay = hz + 29, tA = Math.sin(t * .55) * .016, tB = Math.sin(t * .6 + 2) * .016;
      rows(0, 5); g.globalCompositeOperation = "lighter"; g.globalAlpha = .3 + .5 * open; g.drawImage(s.mir, Math.sin(t * .4) * 1.5, hz, w, sd); g.save(); g.beginPath(); g.rect(0, hz, w, sd); g.clip(); put(g, D.rose, mx, hz, w * .6, 34, dawn * .42); g.restore(); g.globalCompositeOperation = "source-over";
      glint(0, .3);
      const bobB = sail(s.B, bx, by, zB, -1, .35 + .65 * k.ease(meet * 2), tB);
      g.save(); g.translate(bx, by + bobB * .6 + .4 * zB); g.scale(-zB, zB); g.globalAlpha = .45 * k.ease(meet * 2); g.drawImage(s.RB, -78, 0, 156, 44); g.restore();
      // village lights trembling in the water
      if (s.land) { g.globalCompositeOperation = "lighter"; g.fillStyle = "#ffbf70"; for (let i = 0; i < 9; i++) { g.globalAlpha = .26 + .2 * Math.sin(t * (1 + i * .13) + i * 2.3); g.fillRect(s.x0 + (w - s.x0) * (.56 + i * .049) + Math.sin(t * .9 + i) * .5, hz + .7 + (i * 7 % 4) * .3, 1.2, 1.4 + i * 5 % 3 * .7); } g.globalCompositeOperation = "source-over"; }
      // lamps: position follows the roll of each ship
      const lx = xA + 24 - tA * R * -34, Lb = [bx + 28 * zB, by + bobB - 35 * zB];
      shine(Lb[0], by + 1.5, h - 14, lb * (.55 + .3 * meet), "#ffcf8c", .55 + zB * .7);
      rows(5, 7); glint(.3, .52);
      // smoke, leaning back over the stern
      for (let i = 0; i < 11; i++) { const e = (t * .075 + i / 11) % 1; put(g, D.lite, xA - 6 - e * 78, ay - 40 - Math.pow(e, .6) * 25 + Math.sin(e * 9 + t * .3) * 2.5, 3 + e * 14, 2.4 + e * 7, .62 * (1 - e) * Math.min(1, e * 9)); }
      const bobA = sail(s.A, xA, ay, 1, 1, 1, tA), La = [lx, ay + bobA - 34.4 + tA * R * 24];
      shine(La[0] + 3, ay + 3, h - 6, la * .8, "#ffb454", 1);
      rows(7, 10);
      const under = (img, x, y, z, flip, a) => { g.save(); g.translate(x, y); g.transform(1, 0, Math.sin(t * .7 + x) * .05, 1, 0, 0); g.scale(flip * z, z * (1 + .05 * Math.sin(t * .9))); g.globalAlpha = a; g.drawImage(img, -78, 0, 156, 44); g.restore(); };
      under(s.RA, xA, ay + bobA * .6 + .6, 1, 1, .5);
      if (s.buo) { const x = w * .885, y = hz + 43, d = 43 / sd, sw = swell(x, d, t, R) * .7, tl = Math.sin(t * .9 + 1) * .09 * R, v = .35 + .3 * Math.sin(t * .8), Q = [x + Math.sin(tl) * 19, y + sw - Math.cos(tl) * 19];
        put(g, D.deep, x, y + sw + 1.5, 15, 5, .75); g.save(); g.translate(x, y + sw); g.rotate(tl); g.globalAlpha = 1; g.drawImage(s.buo, -10, -24, 20, 28); g.restore();
        g.globalCompositeOperation = "lighter"; put(g, D.amber, Q[0], Q[1], 13, 13, v * .8); put(g, D.pale, Q[0], Q[1], 3.4, 3.4, v + .25); g.fillStyle = "#a9cdf0"; for (let i = 0; i < 5; i++) { g.globalAlpha = .28 + .16 * Math.sin(t * 1.8 + i * 2); g.beginPath(); g.ellipse(x + (i - 2) * 3.6, y + sw + 1.3 + (i % 2) * .5, 3, .5, 0, 0, 7); g.fill(); } g.globalCompositeOperation = "source-over"; shine(x, y + 3, h - 5, v * .5, "#ffb454", .55); }
      glint(.52, 1.01);
      shine(La[0] + 3, ay + 20, h - 4, la * .4, "#ffb454", 1.3);
      // beams and halos
      g.globalCompositeOperation = "lighter";
      const beam = (a, o, m, wd) => { g.save(); g.translate(a[0], a[1]); g.rotate(Math.atan2(o[1] - a[1], o[0] - a[0])); g.globalAlpha = k.cl(m, 0, 1); g.drawImage(s.ray, 0, -wd, Math.hypot(o[0] - a[0], o[1] - a[1]) * 1.06, wd * 2); g.restore(); };
      beam(La, Lb, la * .8, 15); beam(Lb, La, lb * (.2 + .3 * meet), 12);
      const lamp = (q, m, z) => { put(g, D.amber, q[0], q[1], 36 * z, 36 * z, m * .8); put(g, D.pale, q[0], q[1], 10 * z, 10 * z, m); put(g, D.white, q[0], q[1], 3.2 * z, 3.2 * z, .3 + m * .7); g.globalAlpha = m * .55; g.fillStyle = "#ffe6b8"; g.beginPath(); g.ellipse(q[0], q[1], 17 * z, .4, 0, 0, 7); g.ellipse(q[0], q[1], .4, 10 * z, 0, 0, 7); g.fill(); };
      lamp(La, la, 1); lamp(Lb, lb * (1 - .25 * meet), .5 + .28 * meet);
      g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; } };
}
