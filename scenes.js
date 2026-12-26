// One whole scene for each of his favourite songs, shown while that song plays (loaded by index.html after the page is up).
// Original drawings; no cover art, logos, characters or lyrics.
// helpers every song scene gets as k
function skit(u) {
  const cl = (x, a, b) => Math.max(a, Math.min(b, x)), hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), rgba = (c, a) => "rgba(" + c.map((v) => Math.round(cl(v, 0, 255))) + "," + (a == null ? 1 : cl(a, 0, 1)).toFixed(3) + ")";
  const col = (h, a) => rgba(hex(h), a), mix = (a, b, m, al) => { const p = hex(a), q = hex(b); return rgba(p.map((v, i) => v + (q[i] - v) * cl(m, 0, 1)), al); }, ease = (x) => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
  const rng = (h) => () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const glow = (g, x, y, r, h, a, add) => { if (r <= 0 || a <= 0) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col(h, a)); q.addColorStop(.35, col(h, a * .38)); q.addColorStop(1, col(h, 0)); g.save(); if (add !== false) g.globalCompositeOperation = "lighter"; g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); };
  const sky = (g, W, H, stops) => { const q = g.createLinearGradient(0, 0, 0, H); stops.forEach((s) => q.addColorStop(s[0], s[1])); g.fillStyle = q; g.fillRect(0, 0, W, H); };
  const beat = (t, bpm) => { const x = t * bpm / 60; return { n: Math.floor(x), f: x - Math.floor(x), hit: Math.pow(1 - (x - Math.floor(x)), 3) }; };   // hit: 1 on the beat, fading to 0
  return { u, cl, col, mix, ease, rng, glow, sky, beat, top: u > 1.2 ? 76 : 58 }; }
function fadeEdges(g, W, H, u) {   // the host does this: the picture melts into the page above and below
  g.save(); g.setTransform(g.canvas.width / W, 0, 0, g.canvas.height / H, 0, 0); g.globalCompositeOperation = "destination-out"; const T = 24 * u; let q = g.createLinearGradient(0, 0, 0, T); q.addColorStop(0, "#000"); q.addColorStop(.4, "rgba(0,0,0,.6)"); q.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = q; g.fillRect(0, 0, W, T); q = g.createLinearGradient(0, H - 11 * u, 0, H); q.addColorStop(0, "rgba(0,0,0,0)"); q.addColorStop(1, "#000"); g.fillStyle = q; g.fillRect(0, H - 11 * u, W, 11 * u); g.restore(); }
const SC = {};
{
  // A fishing harbour from the last blue minutes of night to full morning. Lengths are in units of u.
  // It is a small 3D model: P(X, Y, Z) projects it, X right, Y up from the eye, Z depth (1 = the near corner of the row, 200 px per unit).
  // The sun stands over the sea, right of the vanishing point and behind the place. So: faces turned right catch it, faces turned to us
  // or left never do, and every ground shadow runs away from the point under the sun.
  let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const rgb = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), str = (c, a) => "rgba(" + c.map((v) => Math.round(Math.max(0, Math.min(255, v)))) + "," + (a == null ? 1 : Math.max(0, Math.min(1, a)).toFixed(3)) + ")", lerp = (a, b, m) => a.map((v, i) => v + (b[i] - v) * m);
  // light per state: 0 night, 1 dawn before the sun reaches the town, 2 dawn in the sun, 3 morning. f = faces to us, s = faces to the right, t = tops
  const LT = [{ f: [.17, .25, .46], s: [.21, .31, .54], t: [.23, .34, .58] }, { f: [.42, .4, .59], s: [.54, .5, .67], t: [.56, .52, .7] }, { f: [.52, .44, .58], s: [1.12, .84, .6], t: [1.02, .78, .6] }, { f: [.62, .75, .86], s: [1.07, 1.03, .96], t: [1, .99, .93] }];
  const sh = (hex, kind, st) => { const L = LT[st][kind]; return rgb(hex).map((v, i) => v * L[i]); };
  const poly = (g, c, p) => { g.fillStyle = c; g.beginPath(); p.forEach((q) => g.lineTo(q[0], q[1])); g.fill(); };
  const WALL = ["#f7f1e4", "#e9a06f", "#f3ead9", "#e8c987", "#d9775a", "#f7f3ea", "#8fc4c2", "#f0d9b8", "#e6b0a0", "#f5efe2"], SHUT = ["#2f8c94", "#4d7a5a", "#c2402f", "#2f6f9c", "#efe6d2", "#2f8c94", "#c2402f", "#4d7a5a", "#2f6f9c", "#c2402f"], ROOF = ["#c9643f", "#b8583a", "#d0724a"];

  const layout = (w, h) => {
    const hy = Math.round(h * .6), vx = Math.min(w * .545, 212 + (w - 390) * .36), so = 90 + Math.max(0, w - 390) * .1, sx = vx + so;
    const s = { w, h, hy, vx, sx, so, P: (X, Y, Z) => [vx + X / Z, hy - Y / Z] };
    // windows: list of { q(s, Y, out) } so the same leaf can swing on a side wall or on a front wall
    const W = s.win = [], H = s.houses = [], r = ((n) => () => (n = (n * 16807) % 2147483647) / 2147483647)(77);
    const row = (D, g0, z, dz, n, e0, tier) => { for (let i = 0; i < n; i++) { const e = e0 + [4, -3, 6, 0, 8, -2, 5, 1, 7, 2][(i + tier * 3) % 10], c = (i * 3 + tier * 4) % 10, o = { D, g: g0, z0: z, z1: z + dz * (.9 + r() * .2), e, r: 8 + r() * 3, wall: WALL[c], roof: ROOF[i % 3], tier, i };
      const fl = tier ? 1 : 3, step = (e - g0) / 3.15; for (let f = 0; f < fl; f++) for (let j = 0; j < 2; j++) { if (!f && !tier && j === i % 2) { o.door = z + (o.z1 - z) * (.27 + j * .46); continue; } W.push({ side: 1, D, c: z + (o.z1 - z) * (.27 + j * .46), hw: .021, y0: tier ? e - 13 : g0 + 6 + f * step, y1: tier ? e - 4 : g0 + 6 + f * step + step * .6, col: SHUT[c], at: r(), lamp: !tier && i === 1 && f === 1 && j === 0 }); }
      H.push(o); z = o.z1; } };
    row(252, 22, 1.14, .27, 10, 56, 1); row(188, -34, 1, .24, 10, 15, 0);
    // rows that face us, left of the corner, only seen on wide screens
    s.front = []; let x = -214; for (let i = 0; vx + x > -5; i++) { const ww = 34 + r() * 12, e = 10 + r() * 12, c = (i * 3 + 4) % 10, o = { x1: x, x0: x - ww, g: -34, e, r: 9, wall: WALL[c], roof: ROOF[i % 3], z: 1 }; s.front.push(o); for (let f = 0; f < 3; f++) for (let j = 0; j < 3; j++) { if (!f && j === 1) { o.door = x - ww * .5; continue; } W.push({ side: 0, z: 1, c: x - ww * (.2 + j * .3), hw: 2.6, y0: -28 + f * (e + 34) / 3.15, y1: -28 + (f + .6) * (e + 34) / 3.15, col: SHUT[c], at: r() }); } x -= ww; }
    // sheds on the far side of the harbour, wide screens only
    s.shed = []; if (w > 560) { for (let i = 0, X = (sx + 118 - vx) * 1.5; vx + X / 1.5 < w + 20; i++) { const ww = 40 + r() * 14; s.shed.push({ x0: X, x1: X + ww, g: -34, e: i % 3 === 1 ? 17 + r() * 5 : 1 + r() * 8, r: i % 3 === 1 ? 13 : 10, loft: i % 3 === 1, roof: ROOF[(i + 1) % 3] }); X += ww + (i % 3 === 2 ? 34 : 3); } }
    W.forEach((q) => { q.p = q.side ? (a, Y, o) => s.P(-q.D + o, Y, a) : (a, Y, o) => s.P(a, Y, q.z - o / 200); q.k = q.side ? 200 : 1; const c = q.p(q.c, (q.y0 + q.y1) / 2, 0); q.x = c[0]; q.y = c[1]; q.cs = [0, 1, 2, 3].map((st) => sh(q.col, q.side ? "s" : "f", st)); q.leaf = [0, 1, 2, 3].map((st) => sh(q.col, q.side ? "f" : "s", st)); q.gl = [0, 1, 2, 3].map((st) => sh(q.side ? "#3f5a68" : "#5a7480", "f", st)); q.at = .4 + .44 * q.at; });
    s.quayX = (y) => y < hy + 14.5 ? vx + 41 : vx - 150 * (y - hy) / 44;   // where open water begins on a given line
    return s;
  };

  const world = (g, k, s, st) => {
    const { w, h, hy, vx, sx, P } = s, r = k.rng(9), C = (c, f, a) => str(sh(c, f, st), a), lit = st > 1, day = st === 3, pick = (a) => a[[0, 1, 1, 2][st]];
    const foot = [sx, hy], sunY = day ? hy - 27 : hy - 9;
    // ground shadow tip: the line sun - top meets the line foot - base
    const tip = (b, t) => { const m = Math.min(5, (t[0] - sx) && Math.abs((b[1] - t[1]) / Math.max(.5, (hy - sunY) * ((b[1] - hy) / 60 + .35)))); return [b[0] + (b[0] - foot[0]) * m * .3, b[1] + (b[1] - foot[1]) * m * .3]; };
    const shade = str(pick([[8, 16, 40], [54, 44, 84], [38, 84, 112]]), lit ? .42 : .22);
    const cast = (x0, x1, y, ht) => { const a = tip([x0, y], [x0, y - ht]), b = tip([x1, y], [x1, y - ht]); poly(g, shade, [[x0, y], [x1, y], b, a]); };
    k.sky(g, w, h, pick([[[0, "#081230"], [.38, "#12275a"], [.52, "#2c5686"], [.6, "#6f9cb4"], [1, "#6f9cb4"]], [[0, "#33508c"], [.34, "#6d84b6"], [.46, "#c9a2b0"], [.55, "#f7b48c"], [.6, "#ffdba6"], [1, "#ffdba6"]], [[0, "#2489ba"], [.34, "#41abcb"], [.48, "#74c8d3"], [.6, "#c6e9dc"], [1, "#c6e9dc"]]]));
    if (!st) { k.glow(g, sx, hy + 4, 120, "#6fa6c4", .3); }
    else { k.glow(g, sx, hy - 4, 150, day ? "#ffd890" : "#ff8a4c", day ? .07 : .34); }
    // clouds: thin bars, their undersides and sunward ends catch the light
    const rc = k.rng(21); for (let i = 0; i < w / 26; i++) { const x = rc() * w, y = hy - 12 - rc() * 36, l = 16 + rc() * 34, near = Math.exp(-Math.pow((x - sx) / 150, 2)); for (let j = 0; j < 5; j++) { const xx = x + (rc() - .5) * l, ll = l * (.3 + rc() * .4), yy = y - j * .7; g.fillStyle = k.col(pick(["#41638f", j < 2 ? "#ffd3a0" : "#b78ba6", j < 2 ? "#fffbe8" : "#dff4f2"]), pick([.3, .26 + near * .4, .42])); g.beginPath(); g.ellipse(xx, yy, ll, 1.3 - j * .12, 0, 0, 7); g.fill(); } }
    // far coast on the right, two tones of air
    [[sx + 34, 5, .55, 1], [Math.min(w - 60, sx + 96), 11, .34, 4]].forEach((q, n) => { g.fillStyle = pick([["#466f92", "#2c5079"], ["#dd9c94", "#a87590"], ["#8ecbcb", "#5fa9ad"]])[n]; g.beginPath(); g.moveTo(q[0], hy + .5); for (let x = q[0]; x < w + 4; x += 2) { const f = Math.min(1, (x - q[0]) / 90); g.lineTo(x, hy - q[1] * Math.pow(f, .6) * (.8 + .2 * Math.sin(x * .05 + q[3])) - Math.sin(x * .6) * .35); } g.lineTo(w + 4, hy + .5); g.fill(); });
    // sea
    let q = g.createLinearGradient(0, hy, 0, h); pick([["#6c98b2", "#2b527c", "#0f2550"], ["#f6bf97", "#8a83a8", "#3d5583"], ["#c4ebe0", "#3cb2bf", "#127f9a"]]).forEach((c, i) => q.addColorStop([0, .3, 1][i], c)); g.fillStyle = q; g.fillRect(0, hy, w, h - hy);
    // the hill, falling to the harbour mouth
    const hill = (x) => { const d = vx - 2 - x; return d < 0 ? 0 : 64 * (1 - Math.exp(-d / 95)) + 1.2 * Math.sin(x * .09) + .8 * Math.sin(x * .31); };
    q = g.createLinearGradient(vx - 210, 0, vx, 0); q.addColorStop(0, C("#6d8f5c", "s")); q.addColorStop(1, C("#b5a878", "s")); g.fillStyle = q; g.beginPath(); g.moveTo(-4, hy + 12); for (let x = -4; x <= vx; x += 2) g.lineTo(x, hy - Math.max(0, hill(x))); g.lineTo(vx + 2, hy + 10); g.fill();
    for (let i = 0; i < vx / 2.2; i++) { const x = r() * (vx - 12), y = hy - hill(x) * (.25 + r() * .72), z = .8 + r() * 1.6; g.fillStyle = C("#3f6848", "f", .8); g.beginPath(); g.ellipse(x, y, z * 1.25, z, 0, 0, 7); g.fill(); g.fillStyle = C("#86a85e", "s", .9); g.beginPath(); g.ellipse(x + z * .4, y - z * .3, z * .7, z * .55, 0, 0, 7); g.fill(); }
    // mole from the end of the quay to the light, rough stone
    poly(g, C("#a99a86", "f"), [P(-190, -30, 3.4), P(116, -30, 3.1), P(126, -46, 3.1), P(-190, -46, 3.4)]); poly(g, C("#d9cbb2", "t"), [P(-190, -30, 3.7), P(112, -30, 3.35), P(116, -30, 3.1), P(-190, -30, 3.4)]); poly(g, C("#e8d9bd", "s"), [P(116, -30, 3.1), P(112, -30, 3.35), P(122, -45, 3.35), P(126, -46, 3.1)]);
    for (let i = 0; i < 60; i++) { g.fillStyle = C(r() < .5 ? "#877866" : "#c2b299", "f", .7); g.fillRect(vx - 55 + r() * 93, hy + 10 + r() * 4, 1 + r() * 2.4, .7); }

    // one house of the row along the quay. Far ones are painted first
    const quad = (o, a, b, y0, y1, out) => [P(-o.D + (out || 0), y0, a), P(-o.D + (out || 0), y1, a), P(-o.D + (out || 0), y1, b), P(-o.D + (out || 0), y0, b)];
    const house = (o, g) => {
      const X = -o.D, z = o.z0, z1 = o.z1, m = X - 13, dz = z1 - z;
      poly(g, C(o.wall, "f"), [P(X - 26, o.g, z), P(X - 26, o.e, z), P(m, o.e + o.r, z), P(X, o.e, z), P(X, o.g, z)]);
      poly(g, C(o.roof, "s"), [P(X + 2, o.e - 1.2, z - .008), P(m, o.e + o.r, z - .008), P(m, o.e + o.r, z1), P(X + 2, o.e - 1.2, z1)]);
      g.lineWidth = .35; g.strokeStyle = C("#7d3626", "s", .55); g.beginPath(); for (let i = 1; i < 13; i++) { const a = z + dz * i / 13, p = P(X + 2, o.e - 1.2, a), e = P(m, o.e + o.r, a); g.moveTo(p[0], p[1]); g.lineTo(e[0], e[1]); } g.stroke();
      poly(g, C("#8a4230", "f"), [P(X - 26, o.e - 1, z - .008), P(m, o.e + o.r, z - .008), P(X + 2, o.e - 1.2, z - .008), P(X + 2, o.e - 2.4, z - .008), P(m, o.e + o.r - 1.6, z - .008), P(X - 26, o.e - 2.4, z - .008)]);
      if (o.i % 2 === 1) { const c = z + dz * .55, y = o.e + o.r * .5; poly(g, C("#efe3cf", "f"), [P(X - 10, y, c), P(X - 10, y + 10, c), P(X - 6, y + 10, c), P(X - 6, y - 2, c)]); poly(g, C("#efe3cf", "s"), [P(X - 6, y - 2, c), P(X - 6, y + 10, c), P(X - 6, y + 10, c + .03), P(X - 6, y - 2, c + .03)]); }
      poly(g, C(o.wall, "s"), quad(o, z, z1, o.g, o.e)); poly(g, C("#a88f78", "s", .5), quad(o, z, z1, o.g, o.g + 4)); poly(g, C("#ffffff", "s", .5), quad(o, z, z1, o.e - 3.4, o.e - 2.4)); poly(g, shade, quad(o, z, z1, o.e - 2.4, o.e)); poly(g, C("#ffffff", "s", .28), quad(o, z1 - .012, z1, o.g, o.e - 2.4));
      if (o.door) { const c = o.door; poly(g, C("#4a3a38", "f"), quad(o, c - .026, c + .026, o.g, o.g + 12)); if (o.i % 3 !== 2) { poly(g, shade, quad(o, c - .075, c + .035, o.g + 8, o.g + 14)); const a = c - .045, b = c + .045; poly(g, C(o.i % 2 ? "#d2452f" : "#f2e6cf", "s"), [P(X, o.g + 16, a), P(X, o.g + 16, b), P(X + 8, o.g + 11, b), P(X + 8, o.g + 11, a)]); poly(g, C("#8f3428", "f"), [P(X, o.g + 16, a), P(X + 8, o.g + 11, a), P(X, o.g + 11, a)]); } }
    };
    const face = (o, g) => { const z = o.z, a = P(o.x0, o.g, z), b = P(o.x1, o.e, z), ww = b[0] - a[0], d = .035, A = P(o.x0 - 1, o.e - 1, z), B = P(o.x1 + 1, o.e - 1, z), D = P(o.x1 + 1, o.e + o.r, z + d), F = P(o.x0 - 1, o.e + o.r, z + d);
      poly(g, C(o.wall, "s"), [P(o.x1, o.e - 4, z), P(o.x1, o.e, z), P(o.x1, o.e + o.r - 1, z + d), P(o.x1, o.e, z + 2 * d), P(o.x1, o.e - 4, z + 2 * d)]);
      { const x = a[0] + ww * (.3 + .4 * (o.x0 * .37 - Math.floor(o.x0 * .37))) + 6, y = D[1]; g.fillStyle = C("#efe3cf", "f"); g.fillRect(x, y - 5.5, 4, 8); g.fillStyle = C("#efe3cf", "s"); g.fillRect(x + 4, y - 5.5, 1, 8); g.fillStyle = C("#8a4230", "f"); g.fillRect(x - .5, y - 6.3, 6, 1); }
      g.fillStyle = C(o.wall, "f"); g.fillRect(a[0], b[1], ww, a[1] - b[1]); g.fillStyle = C("#8a7466", "f", .45); g.fillRect(a[0], a[1] - 4, ww, 4); poly(g, C(o.roof, "f"), [A, F, D, B]); tiles(g, A, B, D, F, 16);
      g.fillStyle = C("#f0b083", "s", lit ? .95 : .4); g.fillRect(F[0], F[1] - .4, D[0] - F[0], .8); g.fillStyle = C("#ffffff", "s", lit ? .8 : .25); g.fillRect(b[0] - .7, b[1], .7, a[1] - b[1]); g.fillStyle = shade; g.fillRect(a[0], b[1], ww, 1.8);
      if (o.door) { const d = P(o.door, o.g, z); g.fillStyle = C("#fff8ea", "f", .75); g.fillRect(d[0] - 3.8, d[1] - 13.8, 7.6, 13.8); g.fillStyle = C("#4a3a38", "f"); g.fillRect(d[0] - 3, d[1] - 13, 6, 13); g.fillStyle = C("#c9b79c", "t"); g.fillRect(d[0] - 4.6, d[1] - .9, 9.2, 1.3); } };
    const tiles = (g, A, B, D, F, n) => { g.lineWidth = .35; g.strokeStyle = C("#5f2a20", "f", .5); g.beginPath(); for (let i = 1; i < n; i++) { const m = i / n; g.moveTo(A[0] + (B[0] - A[0]) * m, A[1] + (B[1] - A[1]) * m); g.lineTo(F[0] + (D[0] - F[0]) * m, F[1] + (D[1] - F[1]) * m); } g.stroke(); };
    // working sheds of the wharf: long ones with their eaves to us, and taller net lofts with a gable, a loft door and a hoist
    const SZ = 1.75, SW = ["#f0d9b8", "#f7f1e4", "#d9775a", "#8fc4c2", "#e6b0a0", "#e8c987"];
    const shed = (o, i, g) => { const Q = (x, Y, d) => P(x * SZ / 1.5 , Y, SZ + d), a = Q(o.x0, o.g, 0), b = Q(o.x1, o.e, 0), x = a[0], y = a[1], ww = b[0] - x, top = b[1], wall = SW[i % 6], F = (c, X, Y, W, H, al) => { g.fillStyle = C(c, "f", al); g.fillRect(X, Y, W, H); }, m = (o.x0 + o.x1) / 2, mx = x + ww / 2, pk = Q(m, o.e + o.r, 0);
      const pane = (X, Y, W, H, sh) => { F("#fff8ea", X - .7, Y - .7, W + 1.4, H + 1.4, .85); F("#3f5a68", X, Y, W, H); F("#8fb2b8", X, Y, W, H * .35, .5); F("#fff8ea", X + W / 2 - .25, Y, .5, H); F("#fff8ea", X, Y + H * .5 - .25, W, .5); if (sh) { F(sh, X - W * .5 - .9, Y - .5, W * .5, H + 1); F(sh, X + W + .9, Y - .5, W * .5, H + 1); } F("#c9b79c", X - 1.2, Y + H + .6, W + 2.4, .7); };
      const leaf = (X, Y, W, H, c) => { F("#fff8ea", X - .8, Y - .8, W + 1.6, H + .8, .7); F(c, X, Y, W, H); g.strokeStyle = C("#1d2a33", "f", .4); g.lineWidth = .35; g.beginPath(); for (let v = 1.6; v < W; v += 1.6) { g.moveTo(X + v, Y); g.lineTo(X + v, Y + H); } g.stroke(); F("#1d2a33", X + W / 2 - .3, Y, .6, H, .75); F("#fff8ea", X + .6, Y + H * .25, W - 1.2, .6, .4); F("#fff8ea", X + .6, Y + H * .72, W - 1.2, .6, .4); };
      const side = C(lerp(rgb(wall), [70, 66, 84], .15).reduce((q, v) => q + Math.round(v).toString(16).padStart(2, "0"), "#"), "f");
      if (o.loft) { poly(g, side, [Q(o.x0, o.g, 0), Q(o.x0, o.e, 0), Q(o.x0, o.e, .24), Q(o.x0, o.g, .24)]); const A = Q(o.x0 - 1.6, o.e - 1.4, -.01), B = Q(o.x0 - 1.6, o.e - 1.4, .24), D = Q(m, o.e + o.r + 1, .24), E = Q(m, o.e + o.r + 1, -.01); poly(g, C(o.roof, "f"), [A, B, D, E]); tiles(g, A, B, D, E, 9);
        poly(g, C(wall, "f"), [a, [x, top], pk, b, [b[0], y]]); }
      else { poly(g, side, [Q(o.x0, o.g, 0), Q(o.x0, o.e, 0), Q(o.x0, o.e + o.r - 1, .1), Q(o.x0, o.e, .2), Q(o.x0, o.g, .2)]); g.fillStyle = C(wall, "f"); g.fillRect(x, top, ww, y - top); }
      const e = g.createLinearGradient(0, top - 6, 0, y); e.addColorStop(0, str([20, 24, 60], .16)); e.addColorStop(1, str([255, 240, 215], lit ? .1 : .03)); g.fillStyle = e; g.fillRect(x, top, ww, y - top);
      for (let n = 0; n < ww * .9; n++) F(r() < .5 ? "#ffffff" : "#6d5545", x + r() * (ww - 3), top + 2 + r() * (y - top - 5), .8 + r() * 2.2, .5, .16);
      F("#8a7466", x, y - 3.2, ww, 3.2, .55);
      if (o.loft) { g.lineWidth = 1.3; g.lineJoin = "miter"; g.strokeStyle = C("#8a4230", "f"); g.beginPath(); g.moveTo(x - 1.2, top + 1); g.lineTo(pk[0], pk[1] - .5); g.lineTo(b[0] + 1.2, top + 1); g.stroke(); g.lineWidth = .6; g.strokeStyle = C("#f0b083", "s", lit ? .95 : .4); g.beginPath(); g.moveTo(pk[0], pk[1] - 1.2); g.lineTo(b[0] + 1.4, top + .3); g.stroke();
        leaf(mx - 3, top + 1.4, 6, 8, "#4d7a5a"); F("#4d443f", mx - .7, top - 3.4, 1.4, 1.6); F("#4d443f", mx + .1, top - 2, .35, 5); F("#c2402f", mx - .4, top + 2.6, 1.3, 1.2);
        pane(x + ww * .16 - 1, top + 3, 3.6, 4.6, "#2f6f9c"); pane(x + ww * .84 - 2.6, top + 3, 3.6, 4.6, "#2f6f9c"); leaf(mx - 6, y - 11.5, 12, 11.5, "#2f6f9c"); F("#fff8ea", mx - 8, y - 14, 16, 1.3, .8); pane(x + 2.2, y - 10, 3, 4.2); pane(b[0] - 5.2, y - 10, 3, 4.2);
        if (st < 2) { const lx = mx + 9.2, ly = y - 14; F("#33424c", lx - .8, ly - 1.4, 1.6, .8); k.glow(g, lx, ly + 1, 13, "#ffb45c", st ? .35 : .7); g.fillStyle = st ? "#ffdf9c" : "#ffe9b0"; g.fillRect(lx - .6, ly - .6, 1.2, 1.5); } else F("#33424c", mx + 8.4, y - 15.4, 1.6, 2.4); }
      else { const A = Q(o.x0 - 1.5, o.e - 1.2, -.01), B = Q(o.x1 + 1.5, o.e - 1.2, -.01), D = Q(o.x1 + 1.5, o.e + o.r, .1), E = Q(o.x0 - 1.5, o.e + o.r, .1); const cx = E[0] + (D[0] - E[0]) * (i % 2 ? .3 : .66); F("#efe3cf", cx, D[1] - 5, 3.4, 7); g.fillStyle = C("#efe3cf", "s"); g.fillRect(cx + 3.4, D[1] - 5, .8, 6); F("#8a4230", cx - .5, D[1] - 5.8, 5.2, .9);
        poly(g, C(o.roof, "f"), [A, E, D, B]); tiles(g, A, B, D, E, 24); [.2, .55].forEach((v) => { const M = (q, n) => { const l = [A[0] + (B[0] - A[0]) * q, A[1]], t = [E[0] + (D[0] - E[0]) * q, E[1]]; return [l[0] + (t[0] - l[0]) * n, l[1] + (t[1] - l[1]) * n]; }; poly(g, C("#8fb2b8", "s", .7), [M(v, .3), M(v, .72), M(v + .1, .72), M(v + .1, .3)]); });
        g.fillStyle = C("#f0b083", "s", lit ? .95 : .4); g.fillRect(E[0], E[1] - .4, D[0] - E[0], .8); g.fillStyle = shade; g.fillRect(x, top + .8, ww, 1.5); const c = ["#3c6f78", "#2f6f9c", "#7a4a3a"][i % 3], dw = Math.min(13, ww * .36); leaf(x + ww * .39, y - 12.5, dw, 12.5, c); F("#c2402f", x + ww * .39 - 1.4, y - 14.6, dw + 2.8, 1.6); pane(x + ww * .13, y - 11.5, 3.6, 5, i % 2 ? 0 : "#4d7a5a"); pane(b[0] - 5.4, y - 11.5, 3.6, 5); }
      g.fillStyle = C("#ffffff", "s", lit ? .8 : .25); g.fillRect(b[0] - .6, top, .6, y - top); };
    const shut = (v, g) => { const a = v.c - v.hw, b = v.c + v.hw, n = v.side ? "s" : "f"; const R = (a, b, y0, y1, c) => poly(g, c, [v.p(a, y0, .2), v.p(a, y1, .2), v.p(b, y1, .2), v.p(b, y0, .2)]); const d = v.hw * .18; R(a - d, b + d, v.y0 - 1.2, v.y1 + 1, C("#fff8ea", n, .75)); if (lit && v.side) R(a - v.hw * .75, a - d, v.y0 - 2, v.y1 - 1, shade); R(a, b, v.y0, v.y1, str(v.cs[st])); R(v.c - d * .4, v.c + d * .4, v.y0, v.y1, C("#2a3a40", n, .55)); };

    // mirror of the row in the harbour: same model with Y turned over at the water line
    const mir = make(w, h, 2, (g) => { s.houses.filter((o) => !o.tier).sort((a, b) => b.z0 - a.z0).forEach((o) => { const M = (Y) => -88 - Y, X = -o.D; poly(g, C(o.wall, "s", pick([.4, .5, .5])), [P(X, M(o.g), o.z0), P(X, M(o.e), o.z0), P(X, M(o.e), o.z1), P(X, M(o.g), o.z1)]); poly(g, C(o.roof, "s", .5), [P(X, M(o.e), o.z0), P(X - 13, M(o.e + o.r), o.z0), P(X - 13, M(o.e + o.r), o.z1), P(X, M(o.e), o.z1)]); });
      g.globalCompositeOperation = "destination-out"; const e = g.createLinearGradient(0, hy + 12, 0, h); e.addColorStop(0, "rgba(0,0,0,.1)"); e.addColorStop(1, "rgba(0,0,0,.85)"); g.fillStyle = e; g.fillRect(0, 0, w, h); });
    g.save(); g.beginPath(); g.moveTo(vx - 40, hy + 13.4); g.lineTo(vx + 60, hy + 14); g.lineTo(vx + 60, h); g.lineTo(vx - 150 * (h - hy) / 44, h); g.clip();
    for (let y = Math.floor(hy + 12); y < h - .5; y += .5) { const v = (y - hy) / (h - hy), dx = (Math.sin(y * 2.3) + Math.sin(y * 1.27 + 1) + Math.sin(y * 4.1)) * v * 1.9; g.drawImage(mir, 0, y * 2, mir.width, 1, dx, y, w, .5); }
    g.restore();
    // short ripple strokes over all the water, longer and further apart towards us
    for (let i = 0; i < w * 1.5; i++) { const v = Math.pow(r(), 1.7), y = hy + 1 + v * (h - hy), x = r() * w; if (x < s.quayX(y) + 2) continue; g.fillStyle = r() < .55 ? str(pick([[126, 170, 200], [255, 206, 164], [214, 248, 240]]), .1 + r() * .22) : str(pick([[10, 28, 66], [70, 72, 120], [10, 104, 130]]), .08 + r() * .2); g.beginPath(); g.ellipse(x, y, 2 + v * 11 * r() + 1, .3 + v * .6, 0, 0, 7); g.fill(); }

    s.houses.filter((o) => o.tier).sort((a, b) => b.z0 - a.z0).forEach((o) => { house(o, g); s.win.forEach((v) => { if (v.side && v.D === o.D && v.c > o.z0 && v.c < o.z1) shut(v, g); }); });
    // bell tower with its sunny side
    { const z = 1.95, X = -226, B = (y0, y1, d, c) => { poly(g, C(c, "f"), [P(X - 13 - d, y0, z), P(X - 13 - d, y1, z), P(X + d, y1, z), P(X + d, y0, z)]); poly(g, C(c, "s"), [P(X + d, y0, z), P(X + d, y1, z), P(X + d, y1, z + .1), P(X + d, y0, z + .1)]); }; B(10, 70, 0, "#f4ead6"); B(68, 71, 1.5, "#e0c9a6"); g.fillStyle = C("#33424c", "f"); const c = P(X - 6.5, 64, z); g.beginPath(); g.arc(c[0], c[1], 1.7, 3.14, 6.29); g.lineTo(c[0] + 1.7, c[1] + 5); g.lineTo(c[0] - 1.7, c[1] + 5); g.fill(); poly(g, C("#c9643f", "f"), [P(X - 15, 71, z), P(X - 5, 84, z + .05), P(X + 2, 71, z)]); poly(g, C("#d0724a", "s"), [P(X + 2, 71, z), P(X - 5, 84, z + .05), P(X + 2, 71, z + .1)]); }
    // cypresses between the tiers
    for (let i = 0; i < 7; i++) { const z = 1.25 + i * .33, p = P(-224, 14, z), a = 34 / z, b = 5 / z; g.fillStyle = C("#2f5a48", "f"); g.beginPath(); g.ellipse(p[0], p[1] - a / 2, b, a / 2, 0, 0, 7); g.fill(); g.fillStyle = C("#7fa05a", "s", .85); g.beginPath(); g.ellipse(p[0] + b * .45, p[1] - a / 2, b * .5, a * .44, 0, 0, 7); g.fill(); }
    // quay: paving, edge stones, wall down to the water
    poly(g, C("#c9b79c", "t"), [P(-150, -34, 3.5), P(-150, -34, .4), [-60, h + 20], [-60, hy + 34], P(-188, -34, 1), P(-188, -34, 3.5)]);
    g.save(); g.beginPath(); [P(-150, -34, 3.5), P(-150, -34, .4), [-60, h + 20], [-60, hy + 34], P(-188, -34, 1), P(-188, -34, 3.5)].forEach((p) => g.lineTo(p[0], p[1])); g.clip();
    for (let i = 0; i < 260 + w * .4; i++) { const z = .44 + r() * r() * 2.4, p = P(-150 - r() * (z < 1 ? 60 + vx * .9 : 38), -34, z); g.fillStyle = C(r() < .5 ? "#a8947b" : "#e6d8bf", "t", .5); g.fillRect(p[0], p[1], 4.2 / z, .8 / z); }
    // the houses stand against the sun, so their own shade lies on the paving in front of them
    { const x = P(-188, -34, 1)[0], e = g.createLinearGradient(0, hy + 34, 0, hy + 47); e.addColorStop(0, str(pick([[8, 16, 40], [54, 44, 84], [38, 84, 112]]), lit ? .5 : .3)); e.addColorStop(1, str(pick([[8, 16, 40], [54, 44, 84], [38, 84, 112]]), 0)); poly(g, e, [[-64, hy + 34], [x, hy + 34], [x - 14, hy + 47], [-64, hy + 47]]); }
    // long shadows on the paving
    if (lit) { [[-156, .72, 3.4, 7], [-156, 1.35, 3.4, 7], [-156, 1.95, 3.4, 7]].forEach((c) => { const p = P(c[0], -34, c[1]); cast(p[0] - c[2] / c[1] / 2, p[0] + c[2] / c[1] / 2, p[1], c[3] / c[1]); }); [1.12, 1.56].forEach((z) => { const p = P(-163, -34, z); cast(p[0] - .7, p[0] + .7, p[1], 28 / z); }); const p = P(-176, -34, .86); cast(p[0] - 8, p[0] + 9, p[1], 9); }
    g.restore();
    poly(g, C("#b7a58c", "s"), [P(-150, -34, 3.5), P(-150, -34, .4), P(-150, -44.5, .4), P(-150, -44.5, 3.5)]); poly(g, C("#57705e", "s", .8), [P(-150, -41, 3.5), P(-150, -41, .4), P(-150, -44.5, .4), P(-150, -44.5, 3.5)]); poly(g, C("#f3e7cf", "s"), [P(-150, -34, 3.5), P(-150, -34, .4), P(-150, -35.4, .4), P(-150, -35.4, 3.5)]);
    g.strokeStyle = C("#7d6c58", "s", .6); g.lineWidth = .45; g.beginPath(); for (let z = .5; z < 3.4; z += .085) { const a = P(-150, -35.4, z), b = P(-150, -40.6, z); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); } g.stroke();

    s.front.slice().reverse().forEach((o) => face(o, g)); s.win.forEach((v) => { if (!v.side) shut(v, g); });
    s.houses.filter((o) => !o.tier).sort((a, b) => b.z0 - a.z0).forEach((o) => { house(o, g); s.win.forEach((v) => { if (v.side && v.D === o.D && v.c > o.z0 && v.c < o.z1) shut(v, g); }); });
    // things on the quay: bollards, drying posts, fish boxes under the corner house
    [.72, 1.35, 1.95].forEach((z) => { const p = P(-156, -34, z), n = 1 / z; g.fillStyle = C("#3e4a55", "f"); g.fillRect(p[0] - 1.6 * n, p[1] - 6 * n, 3.2 * n, 6 * n); g.beginPath(); g.ellipse(p[0], p[1] - 6 * n, 2.6 * n, 1.3 * n, 0, 0, 7); g.fill(); g.fillStyle = C("#c9b9a4", "s"); g.fillRect(p[0] + .8 * n, p[1] - 6 * n, .9 * n, 6 * n); });
    [1.12, 1.56].forEach((z) => { const p = P(-163, -34, z), n = 1 / z; g.fillStyle = C("#6d5545", "f"); g.fillRect(p[0] - .8 * n, p[1] - 28 * n, 1.6 * n, 28 * n); g.fillStyle = C("#e0c19a", "s"); g.fillRect(p[0] + .3 * n, p[1] - 28 * n, .5 * n, 28 * n); });
    { const p = P(-176, -34, .86); [[-9, 0, 10, 4.4, "#3f8fa0"], [2, 0, 9, 4.4, "#c2402f"], [-7, -4.6, 10, 4.4, "#d9a45a"]].forEach((b) => { g.fillStyle = C(b[4], "f"); g.fillRect(p[0] + b[0], p[1] + b[1] - b[3], b[2], b[3]); g.fillStyle = C(b[4], "s"); g.fillRect(p[0] + b[0] + b[2] - 1.4, p[1] + b[1] - b[3], 1.4, b[3]); g.fillStyle = C("#fff2dc", "t", .7); g.fillRect(p[0] + b[0], p[1] + b[1] - b[3] - .3, b[2], .7); g.fillStyle = C("#1e2a33", "f", .6); g.fillRect(p[0] + b[0] + 1, p[1] + b[1] - 2.3, b[2] - 3.4, .6); }); }

    // the far wharf with its sheds
    if (s.shed.length) { const a = s.shed[0], X = a.x0 - 46, z = 1.5, p = P(X, -34, z), b = P(X, -45, z); 
      // its mirror image, broken up and fading towards us
      const wa = str(pick([[14, 34, 74], [76, 76, 120], [20, 112, 134]]), 1); for (let y = 0; y < 24; y += .8) { const f = 1 - y / 24, j = (n) => (Math.sin(y * 2.7 + n) + Math.sin(y * 1.3 + n * 2)) * (.4 + y * .07); g.globalAlpha = .55 * f; g.fillStyle = wa; g.fillRect(p[0] + 1 + j(1), b[1] + y, w, .8); s.shed.forEach((o, i) => { const T = (o.e + 34) / SZ; if (y < 6 || y - 6 > T * .6) return; g.globalAlpha = .34 * f; g.fillStyle = C(SW[i % 6], "f"); g.fillRect(vx + o.x0 / 1.5 + j(i), b[1] + y, (o.x1 - o.x0) / 1.5, .8); }); } g.globalAlpha = 1;
      poly(g, C("#a99a86", "f"), [p, [w + 9, p[1]], [w + 9, b[1]], b]); poly(g, C("#c9b79c", "t"), [p, P(X, -34, z + .5), [w + 9, P(0, -34, z + .5)[1]], [w + 9, p[1]]]); poly(g, C("#877866", "f"), [p, P(X, -34, z + .5), P(X, -45, z + .5), b]); g.fillStyle = C("#57705e", "f"); g.fillRect(p[0], b[1] - 2, w, 2); g.fillStyle = C("#f3e7cf", "t"); g.fillRect(p[0], p[1] - .3, w, .9); for (let i = 0; i < 90; i++) { g.fillStyle = C(r() < .5 ? "#7d6c58" : "#c9b79c", "f", .5); g.fillRect(p[0] + 2 + r() * (w - p[0]), p[1] + 1.4 + r() * 4, 2 + r() * 4, .5); }
      const gy = P(0, -34, SZ)[1]; s.shed.slice().reverse().forEach((o, n) => { if (lit) { g.save(); g.beginPath(); g.rect(p[0], gy, w, p[1] - gy); g.clip(); cast(vx + o.x0 / 1.5, vx + o.x1 / 1.5, gy, 20); g.restore(); } shed(o, s.shed.length - 1 - n, g); g.fillStyle = str([14, 18, 40], .3); g.fillRect(vx + o.x0 / 1.5, gy - .2, (o.x1 - o.x0) / 1.5, .9); });
      // gear along the edge: barrels, boxes, a net on its rack, a hull on trestles in each gap
      const base = p[1] - .7, B = (c, f, X, Y, W, H, al) => { g.fillStyle = C(c, f, al); g.fillRect(X, Y, W, H); }, foot2 = (X, W) => { g.fillStyle = str([14, 18, 40], .32); g.beginPath(); g.ellipse(X + W / 2 + .6, base, W * .62, .9, 0, 0, 7); g.fill(); };
      const barrel = (X) => { foot2(X, 4); B("#8a5a3c", "f", X, base - 5.4, 4, 5.4); B("#33424c", "f", X - .2, base - 4.4, 4.4, .6); B("#33424c", "f", X - .2, base - 1.7, 4.4, .6); B("#e0b080", "s", X + 3.3, base - 5.4, .7, 5.4, .9); }, box = (X, Y, W, c) => { B(c, "f", X, base - Y - 3.2, W, 3.2); B("#1e2a33", "f", X + 1, base - Y - 2, W - 2, .5, .6); B("#fff2dc", "t", X, base - Y - 3.4, W, .5, .8); B(c, "s", X + W - .8, base - Y - 3.2, .8, 3.2); };
      s.shed.forEach((o, i) => { const L = vx + o.x0 / 1.5, Rr = vx + o.x1 / 1.5; if (i % 3 === 0) { barrel(Rr - 3); barrel(Rr + 1.6); foot2(L + 1, 8); box(L + 1, 0, 8, "#3f8fa0"); box(L + 2.4, 3.4, 7, "#d9a45a"); } else if (i % 3 === 1) { foot2(Rr - 9, 7); box(Rr - 8, 0, 7, "#c2402f"); }
        else { const X = Rr + 3; foot2(X, 18); [3, 13].forEach((v) => B("#5d4438", "f", X + v, base - 3, 1.2, 3)); g.fillStyle = C("#2f8c9c", "f"); g.beginPath(); g.moveTo(X - 1, base - 8); g.quadraticCurveTo(X + 8, base - 6, X + 18, base - 9); g.quadraticCurveTo(X + 16, base - 3, X + 13, base - 2.6); g.lineTo(X + 3, base - 2.6); g.quadraticCurveTo(X, base - 4, X - 1, base - 8); g.fill(); g.lineWidth = .7; g.strokeStyle = C("#fff0d0", "s"); g.beginPath(); g.moveTo(X - 1, base - 8); g.quadraticCurveTo(X + 8, base - 6, X + 18, base - 9); g.stroke(); } });
      { const X = p[0] + 9; foot2(X, 17); [0, 16].forEach((v) => B("#5d4438", "f", X + v, base - 11, 1, 11)); g.save(); g.beginPath(); g.moveTo(X, base - 10.4); g.quadraticCurveTo(X + 8, base - 8.8, X + 17, base - 10.4); g.lineTo(X + 16, base - 3); g.quadraticCurveTo(X + 12, base - 1, X + 8, base - 3.4); g.quadraticCurveTo(X + 4, base - 1.2, X + 1, base - 3.6); g.fillStyle = C("#3f8fa0", "f", .4); g.fill(); g.clip(); g.lineWidth = .3; g.strokeStyle = C("#d8efe8", "f", .85); g.beginPath(); for (let v = -12; v < 28; v += 1.7) { g.moveTo(X + v, base - 12); g.lineTo(X + v + 11, base); g.moveTo(X + v + 11, base - 12); g.lineTo(X + v, base); } g.stroke(); g.restore(); [2, 6, 10, 14].forEach((v) => { g.fillStyle = C("#d9775a", "f"); g.beginPath(); g.arc(X + v, base - 9.6 + (v > 3 && v < 13 ? .6 : 0), .9, 0, 7); g.fill(); }); }
      for (let i = 0; i < 6; i++) B("#4d443f", "f", p[0] + 4 + i * 47, p[1] - 3.2, 2, 3.4); }

    // lighthouse: a round tower, so the light slides off from right to left
    { const b = P(88, -30, 3.2), x = b[0], y = b[1] + .4, H = 37, T = (y0, y1, a0, a1, c) => { const e = g.createLinearGradient(x - a0, 0, x + a0, 0); e.addColorStop(0, C(c, "f")); e.addColorStop(.5, C(c, "f")); e.addColorStop(.72, str(lerp(sh(c, "f", st), sh(c, "s", st), .6))); e.addColorStop(.9, C(c, "s")); e.addColorStop(1, C(c, "s")); poly(g, e, [[x - a0, y - y0], [x + a0, y - y0], [x + a1, y - y1], [x - a1, y - y1]]); };
      s.lamp = [x, y - H - 4]; poly(g, shade, [[x - 5, y], [x + 4, y], [x - 9, y + 1.8], [x - 22, y + 1.8]]); T(0, 7, 13, 13, "#f3ead9"); T(7, 10, 13.6, 10, "#c9643f"); g.fillStyle = C("#3c4d55", "f"); g.fillRect(x - 9, y - 4.6, 2.2, 2.6); g.fillRect(x + 5, y - 5, 2.4, 5);
      T(0, H, 6, 3.7, "#fbf6ea"); T(H * .36, H * .6, 5.2, 4.65, "#cf3f2e"); g.fillStyle = C("#33424c", "f"); [9, 19, 29].forEach((v) => g.fillRect(x - 1.7, y - v - 3, 1.3, 2.4)); T(H, H + 1.4, 5.6, 5.6, "#e8dcc6"); T(H + 1.4, H + 7, 2.8, 2.8, "#8fb2b8"); T(H + 7, H + 11, 3.8, .3, "#cf3f2e"); g.fillStyle = C("#33424c", "f"); g.fillRect(x - .25, y - H - 14, .5, 3.4); g.fillRect(x - 5.6, y - H - 3.6, 11.2, .4); for (let i = 0; i < 7; i++) g.fillRect(x - 5.5 + i * 1.8, y - H - 3.6, .35, 2.4); g.fillRect(x - .2, y - H - 7, .4, 5.6); }

    // near edge: the lip of our own quay with pots, rope and a post, dark against the water, bright along the sunny rims
    s.near.forEach((n) => { const y = h - 15, [x0, x1] = n; poly(g, C("#5c5550", "f"), [[x0, y], [x1, y], [x1, h + 4], [x0 - 7, h + 4]]); poly(g, C("#b9a88f", "t"), [[x0, y], [x1, y], [x1, y + 3], [x0 - 1.5, y + 3]]); g.save(); g.beginPath(); g.rect(x0 - 8, y, x1 - x0 + 9, 3); g.clip(); if (lit) n[2].forEach((o) => cast(x0 + o[1] - 6, x0 + o[1] + 6, y + .8, 12)); g.restore();
      n[2].forEach((o) => { const x = x0 + o[1], b = y + 2; if (o[0] === "pot") { g.fillStyle = C("#4c3f3c", "f"); g.beginPath(); g.moveTo(x - 8, b); g.lineTo(x - 8, b - 5); g.quadraticCurveTo(x - 8, b - 11, x, b - 11); g.quadraticCurveTo(x + 8, b - 11, x + 8, b - 5); g.lineTo(x + 8, b); g.fill(); g.lineWidth = .5; g.strokeStyle = C("#b08a62", "f"); g.beginPath(); for (let i = -6; i <= 6; i += 2.4) { g.moveTo(x + i, b - .6); g.lineTo(x + i, b - 9.6 + Math.abs(i) * .25); } for (let i = 2.4; i < 10; i += 2.4) { g.moveTo(x - 7.6, b - i); g.lineTo(x + 7.6, b - i); } g.stroke(); g.lineWidth = .9; g.strokeStyle = C("#ffd7a0", "s"); g.beginPath(); g.moveTo(x - 1, b - 11); g.quadraticCurveTo(x + 8, b - 11, x + 8, b - 5); g.lineTo(x + 8, b); g.stroke(); }
        else if (o[0] === "rope") { for (let i = 0; i < 4; i++) { g.lineWidth = 1.5; g.strokeStyle = C("#9a7f5e", "f"); g.beginPath(); g.ellipse(x, b - 1 - i * 1.5, 6.6 - i * .4, 1.8, 0, 0, 7); g.stroke(); g.lineWidth = .7; g.strokeStyle = C("#ffe2b0", "s"); g.beginPath(); g.ellipse(x, b - 1.4 - i * 1.5, 6.8 - i * .4, 1.8, 0, -1.2, .9); g.stroke(); } }
        else { g.fillStyle = C("#4a4a52", "f"); g.fillRect(x - 3, b - 12, 6, 12); g.beginPath(); g.ellipse(x, b - 12, 4.6, 2, 0, 0, 7); g.fill(); g.fillStyle = C("#ffd7a0", "s"); g.fillRect(x + 1.9, b - 11, 1.1, 11); g.beginPath(); g.ellipse(x + 2.4, b - 12.7, 2.2, .7, 0, 0, 7); g.fill(); } }); });
  };

  // wooden boat, bow to the right, waterline at 0, about 34 long. The side to us is in shade, bow and rims in the sun, the sail lets light through
  const boat = (g, st, n) => {
    const C = (c, f, a) => str(sh(c, f, st), a), hull = ["#f4ecdc", "#2f8c9c", "#cf4a34"][n], band = ["#cf4a34", "#f4ecdc", "#f4ecdc"][n];
    const H = (y, d) => { g.beginPath(); g.moveTo(-17 + d, -6.5 + y); g.quadraticCurveTo(0, -3.2 + y, 18 - d, -8.6 + y); g.quadraticCurveTo(15.5, -2, 11, 1); g.lineTo(-13, 1); g.quadraticCurveTo(-16.5, -2, -17 + d, -6.5 + y); };
    if (n < 2) { g.fillStyle = C("#6d4c3c", "f"); g.fillRect(-1, -33, 1.2, 29); g.fillStyle = C("#e8b98a", "s"); g.fillRect(-.2, -33, .5, 29);
      const e = g.createLinearGradient(-12, 0, 13, 0); const a = n ? "#e2654a" : "#fdf3df"; e.addColorStop(0, C(a, "f")); e.addColorStop(.45, str(lerp(sh(a, "f", st), sh(a, "s", st), .55))); e.addColorStop(1, C(a, "s")); g.fillStyle = e; g.beginPath(); g.moveTo(-.2, -32); g.quadraticCurveTo(11, -21, 13.5, -10.5); g.quadraticCurveTo(6, -8.6, .6, -9.4); g.fill(); g.beginPath(); g.moveTo(-1.4, -30); g.quadraticCurveTo(-9, -20, -13, -10); g.quadraticCurveTo(-6, -8, -1.4, -9); g.fill(); g.strokeStyle = C("#8b6a58", "f", .35); g.lineWidth = .4; g.beginPath(); [.35, .65].forEach((v) => { g.moveTo(.6, -32 + 23 * v); g.lineTo(13.5 * v, -31.5 + 21 * v); g.moveTo(-1.6, -30 + 21 * v); g.lineTo(-12 * v, -29 + 20 * v); }); g.stroke(); }
    g.fillStyle = C("#5d4438", "f"); H(-.4, 0); g.fill();
    if (n < 2) { g.fillStyle = C("#26313c", "f"); g.beginPath(); g.ellipse(-8.6, -8, 1.7, 3, 0, 0, 7); g.fill(); g.beginPath(); g.arc(-8.4, -12, 1.25, 0, 7); g.fill(); g.fillStyle = C("#ffd9a8", "s"); g.fillRect(-7.4, -10, .5, 4); }
    else { g.fillStyle = C("#a87a55", "f"); g.fillRect(-9, -5.6, 5, 1); g.fillRect(3, -5.8, 5, 1); }
    g.save(); g.beginPath(); g.moveTo(-17, -6.5); g.quadraticCurveTo(0, -1.8, 18, -8.6); g.quadraticCurveTo(15.5, -2, 11, 1); g.lineTo(-13, 1); g.quadraticCurveTo(-16.5, -2, -17, -6.5); g.clip(); g.fillStyle = C(hull, "f"); g.fillRect(-18, -9, 37, 11); g.strokeStyle = C(band, "f"); g.lineWidth = 1.3; g.beginPath(); g.moveTo(-17, -4.2); g.quadraticCurveTo(0, .4, 18, -6.2); g.stroke(); const e = g.createLinearGradient(8, 0, 17, 0); e.addColorStop(0, C(hull, "s", 0)); e.addColorStop(1, C(hull, "s")); g.fillStyle = e; g.fillRect(8, -9, 11, 11); g.fillStyle = C("#3b3036", "f", .7); g.fillRect(-18, -.4, 37, 2); g.restore();
    g.strokeStyle = C("#fff0d0", "s"); g.lineWidth = .7; g.beginPath(); g.moveTo(-17, -6.6); g.quadraticCurveTo(0, -1.9, 18, -8.7); g.stroke();
  };

  const build = (W, H, u, k) => {
    const w = W / u, h = H / u, q = (w < 560 ? 3 : 2) * u, key = [W, H, u].join(); if (S && S.key === key) return S;
    const s = layout(w, h), r = k.rng(4); s.key = key;
    s.near = [[w - 74, w + 6, [["pot", 34], ["pot", 51], ["rope", 15]]]]; if (w > 560) { s.near[0][0] = w - 210; s.near[0][2] = [["post", 14], ["rope", 34], ["pot", 86], ["pot", 104], ["post", 168]]; }
    s.im = [0, 1, 2, 3].map((st) => make(w, h, q, (g) => world(g, k, s, st)));
    s.boats = [0, 1, 2].map((n) => [0, 1, 3].map((st) => make(40, 40, 3 * u, (g) => { g.translate(20, 36); boat(g, st, n); })));
    s.flare = make(64, 64, 2, (g) => k.glow(g, 32, 32, 32, "#ffffff", 1, false)); const tint = (c) => make(64, 64, 2, (g) => { g.drawImage(s.flare, 0, 0, 64, 64); g.globalCompositeOperation = "source-in"; g.fillStyle = c; g.fillRect(0, 0, 64, 64); }); s.gW = tint("#ffb45c"); s.gR = tint("#ff9a5a"); s.gD = tint("#fff0c0"); s.gH = tint("#ffeeb4"); s.gS = tint("#dfe6ee");
    // the disc: a warm rim, so it keeps an edge against its own glow
    s.sun = ["#fffbd6", "#ffeeb0"].map((c, i) => make(20, 20, 4 * u, (g) => { const e = g.createRadialGradient(10, 10, 0, 10, 10, 7.6); e.addColorStop(0, "#fffef2"); e.addColorStop(.7, i ? "#fffbe2" : "#fffbe0"); e.addColorStop(1, c); g.fillStyle = e; g.beginPath(); g.arc(10, 10, 7.6, 0, 7); g.fill(); }));
    // glitter: depth, sideways place, length, phase, speed. It spreads in a wedge under the sun
    s.gl = []; for (let i = 0; i < 150; i++) { const v = Math.pow(r(), 1.35); s.gl.push([v, (r() + r() + r() - 1.5) * (7 + v * 40), 1.6 + v * 6 * (.4 + r()), r() * 6.28, .7 + r() * 1.5]); } s.gl.sort((a, b) => a[0] - b[0]);
    s.wv = []; for (let i = 0; i < w / 7; i++) { const v = Math.pow(r(), 1.5); s.wv.push([r(), v, r() * 6.28, 4 + v * 15]); }
    s.stars = []; for (let i = 0; i < w / 6; i++) s.stars.push([r() * w, 52 + r() * r() * 42, r() * 6, .5 + r() * .5]);
    return S = s;
  };

  SC["brand-new-day"] = { cd: "sting-brand-new-day", song: /^brand new day/i,
    back(g, W, H, u, k) { const s = build(W, H, u, k); g.drawImage(s.im[0], 0, 0, W, H); },
    move(g, W, H, u, k, t, p) {
      const s = build(W, H, u, k), { w, h, hy, vx, sx, P } = s, E = k.ease, TAU = 6.283; p = k.cl(p, 0, 1); g.save(); g.scale(u, u);
      const a = E((p - .07) / .27), L = k.cl((p - .37) / .33, 0, 1), b = E((p - .6) / .27), rise = p < .33 ? -10 : -10 + 38 * Math.pow((p - .33) / .67, .72), edge = 56 + L * 128;   // edge: the sunlight has come down to this height
      const at = (y) => k.cl((edge - y) / 14, 0, 1), light = (c, y) => { let v = a < 1 ? lerp(c[0], c[1], a) : c[1]; const m = at(y); if (m > 0) v = lerp(v, c[2], m); return b > 0 ? lerp(v, c[3], b) : v; }, tri = (x, y, z) => lerp(lerp(x, y, a), z, b);
      const full = (im, o) => { if (o <= 0) return; g.globalAlpha = Math.min(1, o); g.drawImage(im, 0, 0, w, h); g.globalAlpha = 1; };
      if (b < 1) { if (L >= 1) full(s.im[2], 1); else { full(s.im[1], a); if (L > 0) { const im = s.im[2], q = im.height / h, sl = (y0, y1, o) => { y0 = Math.max(0, y0); y1 = Math.min(h, y1); if (y1 <= y0 || o <= 0) return; g.globalAlpha = o; g.drawImage(im, 0, y0 * q, im.width, (y1 - y0) * q, 0, y0, w, y1 - y0); }; const e = Math.round(edge * q) / q; sl(0, e - 14, 1); for (let i = 0; i < 14; i++) sl(e - 14 + i, e - 13 + i, 1 - (i + .5) / 14); g.globalAlpha = 1; } } }
      full(s.im[3], b);
      // stars that still twinkle, then the sun
      if (a < 1) { g.fillStyle = "#eaf2ff"; s.stars.forEach((c) => { if (c[1] > hy - 50 && c[0] < vx - 60 || c[0] < vx - 110) return; g.globalAlpha = (1 - a) * c[3] * (.65 + .35 * Math.sin(t * 1.3 + c[2])); g.fillRect(c[0], c[1], c[3], c[3]); }); g.globalAlpha = 1; }
      const up = k.cl((rise + 8) / 8, 0, 1), sy = hy - rise;
      if (up > 0) { g.save(); g.beginPath(); g.rect(0, 0, w, hy); g.clip(); g.globalCompositeOperation = "lighter"; const R = 62 + Math.sin(t * .5) * 2; const G = (im, r, o) => { if (o > 0) { g.globalAlpha = o; g.drawImage(im, sx - r, sy - r, 2 * r, 2 * r); } };
        G(s.gR, R, up * .3 * (1 - b)); G(s.gW, 24, up * .3 * (1 - b)); g.globalCompositeOperation = "source-over"; G(s.gH, R, up * b * .5); G(s.gH, 23, up * b * .8); g.globalAlpha = 1; g.beginPath(); g.rect(sx - 20, 0, 40, hy + .3); g.clip(); g.drawImage(s.sun[0], sx - 10, sy - 10, 20, 20); if (b > 0) { g.globalAlpha = b; g.drawImage(s.sun[1], sx - 10, sy - 10, 20, 20); } g.restore(); }
      // swell: every crest is brighter on the side of the sun, and brighter still when it lies towards it
      const cr = tri([140, 184, 212], [255, 206, 164], [226, 252, 244]), dk = tri([12, 32, 72], [74, 76, 124], [12, 108, 134]); s.wv.forEach((c) => { const y = hy + 2 + c[1] * (h - hy - 4), x = (((c[0] * w - t * (1 + c[1] * 2.4)) % w) + w) % w, l = c[3]; let e = Math.min(x - l - s.quayX(y) - 3, w - x); if (y > h - 30) s.near.forEach((n) => { e = Math.min(e, n[0] - 8 - x - l); }); if (s.shed.length && y < hy + 32) e = Math.min(e, vx + (s.shed[0].x0 - 46) / 1.5 - x - l); const f = Math.sin(t * .7 + c[2]) * Math.min(1, e / 12); if (f <= 0 || e <= 0) return; const n = up * Math.exp(-Math.pow((x - sx) / 130, 2)); g.fillStyle = str(dk, f * .3); g.beginPath(); g.ellipse(x, y + .7 + c[1] * .8, l, .5 + c[1] * .7, 0, 0, 7); g.fill(); g.fillStyle = str(cr, f * (.3 + .4 * n)); g.beginPath(); g.ellipse(x + (x < sx ? l * .2 : -l * .2), y, l * .75, .35 + c[1] * .5, 0, 0, 7); g.fill(); });
      if (up > 0) { const reach = k.cl((rise + 4) / 14, 0, 1); g.fillStyle = k.mix("#ffd691", "#fffbe2", b); s.gl.forEach((c) => { const q = k.cl((reach * 1.2 - c[0]) * 6, 0, 1), y = hy + .7 + c[0] * (h - hy); if (q <= 0) return; const x0 = sx + c[1], x = x0 + Math.sin(t * .5 + c[3]) * 1.2; if (s.near.some((n) => y > h - 16 && x0 + c[2] / 2 > n[0] - 9 || n[2].some((o) => y > h - 28 && Math.abs(x0 - n[0] - o[1]) < 11 + c[2] / 2))) return; g.globalAlpha = q * (.22 + .68 * Math.pow(.5 + .5 * Math.sin(t * c[4] + c[3]), 2)); g.fillRect(x - c[2] / 2, y, c[2], .5 + c[0] * .9); }); g.globalAlpha = 1; }

      // lighthouse: two beams turning flat over the sea, seen from the side, so they shorten and swell as they come round. It goes out in daylight
      const on = 1 - E((p - .34) / .12), [lx, ly] = s.lamp;
      if (on > 0) { const th = t * .8; g.save(); g.globalCompositeOperation = "lighter"; for (let i = 0; i < 2; i++) { const c = Math.cos(th + i * 3.1416), z = Math.sin(th + i * 3.1416), l = 175 * c, wd = 5 + 6 * (1 + z) * .5 + 3 * Math.abs(c), dy = 5 * z; if (Math.abs(l) < 2) continue; const q = g.createLinearGradient(lx, 0, lx + l, 0), o = on * (.5 + .16 * z) * (1 - .5 * a) * E((Math.abs(c) - .04) / .4); q.addColorStop(0, k.col("#ffeebc", o)); q.addColorStop(.35, k.col("#cfe0e8", o * .42)); q.addColorStop(1, k.col("#a8cbe6", 0)); g.fillStyle = q; g.beginPath(); g.moveTo(lx, ly - 1); g.lineTo(lx + l, ly + dy - wd); g.lineTo(lx + l, ly + dy + wd); g.lineTo(lx, ly + 1); g.fill(); }
        const f = Math.pow(Math.abs(Math.sin(th)), 6), R = 11 + 9 * f; g.globalAlpha = on * (.65 + .3 * f) * (1 - .4 * a); g.drawImage(s.gD, lx - R, ly - R, 2 * R, 2 * R); g.globalAlpha = on * .28; for (let i = 0; i < 6; i++) { const y = hy + 16 + i * 5; g.fillStyle = "#ffe9b0"; g.fillRect(lx - 3 - i * .5 + Math.sin(t * 1.4 + i * 2) * 1.6, y, 6 + i, .8); } g.restore(); g.globalAlpha = 1; }

      // shutters swing on their hinges, one by one
      s.win.forEach((v) => { const lamp = v.lamp, f = lamp ? 1 : E((p - v.at) / .018); if (f <= 0) return; const y = v.y, m = v.side ? light(v.cs, y) : null, c = m || lerp(lerp(v.cs[0], v.cs[1], a), v.cs[3], b); const R = (x0, x1, y0, y1, o0, o1, cc) => { const A = v.p(x0, y0, o0), B = v.p(x0, y1, o0), D = v.p(x1, y1, o1), F = v.p(x1, y0, o1); g.fillStyle = cc; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); g.lineTo(D[0], D[1]); g.lineTo(F[0], F[1]); g.fill(); };
        const gl = v.side ? light(v.gl, y) : lerp(lerp(v.gl[0], v.gl[1], a), v.gl[3], b); R(v.c - v.hw, v.c + v.hw, v.y0, v.y1, .2, .2, str(lamp ? lerp([255, 196, 104], gl, E((p - .3) / .2)) : gl)); if (v.x > 0 && v.hw * 188 / v.c > 1.6 || !v.side) { const d = v.hw * .1, fr = str(lerp(gl, [255, 248, 232], .5)); R(v.c - d, v.c + d, v.y0, v.y1, .3, .3, fr); const my = v.y0 + (v.y1 - v.y0) * .6; R(v.c - v.hw, v.c + v.hw, my - .3, my + .3, .3, .3, fr); }
        const ph = f * 3.0, co = Math.cos(ph) * v.hw, out = Math.sin(ph) * v.hw * v.k, lc = lerp(c, [30, 40, 60], .3 * Math.sin(ph)), z = str(lc); R(v.c - v.hw, v.c - v.hw + co, v.y0, v.y1, .4, .4 + out, z); R(v.c + v.hw, v.c + v.hw - co, v.y0, v.y1, .4, .4 + out, z); });
      // the one lit window: its glow on the wall, the paving and the water
      const lw = 1 - E((p - .24) / .22); if (lw > 0) { const v = s.win.find((x) => x.lamp); g.save(); g.globalCompositeOperation = "lighter"; const br = .92 + .05 * Math.sin(t * 1.7) + .03 * Math.sin(t * 4.1); g.globalAlpha = lw * .75 * br; g.drawImage(s.gW, v.x - 21, v.y - 21, 42, 42); g.globalAlpha = lw * .3; const c = P(-170, -34, v.c); g.drawImage(s.gW, c[0] - 19, c[1] - 5, 38, 10); g.fillStyle = "#ffbe6c"; const z = v.c, m = P(-188, -88 - (v.y0 + v.y1) / 2, z); for (let i = 0; i < 5; i++) { g.globalAlpha = lw * (.34 - i * .045); g.fillRect(m[0] - 3 + Math.sin(t * 1.1 + i * 1.9) * 1.5, m[1] - 5 + i * 2.6, 6, 1); } g.restore(); g.globalAlpha = 1; }

      // chimney smoke, leaning with the sea air
      { const o = s.houses.find((x) => !x.tier && x.i === 1), c = P(-196, o.e + o.r * .5 + 11, o.z0 + (o.z1 - o.z0) * .55); for (let i = 0; i < 10; i++) { const f = ((t * .07 + i / 10) % 1), q = E((p - .1) / .12) * Math.sin(f * 3.14) * .3; const rx = 2.4 + f * 8, ry = 2.2 + f * 5; g.globalAlpha = k.cl(q * (.8 + .7 * b), 0, 1); g.drawImage(s.gS, c[0] - f * f * 20 + Math.sin(f * 6 + t * .3) * 1.5 - rx, c[1] - f * 21 - ry, 2 * rx, 2 * ry); } g.globalAlpha = 1; }

      // washing on the quay, hung out piece by piece, blowing towards the houses
      { const n = 6, top = -7, ln = (f) => P(-163, top - 3 * Math.sin(f * 3.1416), 1.12 + .44 * f); g.strokeStyle = str(tri([70, 96, 140], [120, 96, 110], [90, 110, 120]), .9); g.lineWidth = .45; g.beginPath(); for (let i = 0; i <= 10; i++) { const c = ln(i / 10); g.lineTo(c[0], c[1]); } g.stroke();
        const col = ["#fbf6ea", "#d2452f", "#fbf6ea", "#3f9fae", "#f3dfb8", "#fbf6ea"]; for (let i = 0; i < n; i++) { const g0 = E((p - .43 - i * .018) / .025); if (g0 <= 0) continue; const f0 = (i + .16) / n, f1 = (i + .88) / n, z = 1.12 + .44 * f0, len = (i % 2 ? 11 : 14.5) * g0, w1 = Math.sin(t * 2.1 - i * .8), w2 = Math.sin(t * 2.9 - i * .8 + 1.2), A = ln(f0), B = ln(f1), kk = 1 / z, bl = -(2.6 + 1.7 * w1) * kk, y0 = len * kk; const cs = [0, 1, 2, 3].map((st) => sh(col[i], "s", st)), c = light(cs, A[1]); g.fillStyle = str(c); g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); g.quadraticCurveTo(B[0] + bl * .1, B[1] + y0 * .55, B[0] + bl, B[1] + y0 * .93 + w2 * .5); g.quadraticCurveTo((A[0] + B[0]) / 2 + bl, A[1] + y0 * (.92 + .1 * w2), A[0] + bl * 1.1, A[1] + y0); g.quadraticCurveTo(A[0] + bl * .15, A[1] + y0 * .5, A[0], A[1]); g.fill(); g.strokeStyle = str(lerp(c, [50, 70, 110], .4), .5); g.lineWidth = .7 * kk; const mx = (A[0] + B[0]) / 2; g.beginPath(); g.moveTo(mx, A[1] + 1); g.quadraticCurveTo(mx + bl * .2, A[1] + y0 * .5, mx + bl + w2 * .4, A[1] + y0 * .88); g.stroke(); } }

      // boats: X, Z on the water, so size follows from distance
      const put = (n, X, Z, ph, go) => { const c = P(X, -44, Z), kk = 1 / Z, x = c[0], y = c[1] + Math.sin(t * 1.1 + ph) * .5 * kk, im = s.boats[n], rock = Math.sin(t * .9 + ph) * .028; if (x < -30 || x > w + 30) return;
        const each = (f) => { if (b < 1) { if (a < 1) { g.globalAlpha = f; g.drawImage(im[0], -20, -36, 40, 40); } if (a > 0) { g.globalAlpha = f * a; g.drawImage(im[1], -20, -36, 40, 40); } } if (b > 0) { g.globalAlpha = f * b; g.drawImage(im[2], -20, -36, 40, 40); } };
        g.save(); g.translate(x, y + .5 * kk); g.scale(kk, -kk * .7); g.transform(1, 0, rock * 3 - (x - sx) / 2600, 1, 0, 0); each(.32); g.restore(); g.save(); g.translate(x, y); g.rotate(rock); g.scale(kk, kk); each(1); g.restore(); g.globalAlpha = 1;
        g.fillStyle = str(cr, .5); g.fillRect(x - 15 * kk, y + .6 * kk, 28 * kk, .6 * kk); if (go > 0) { for (let i = 0; i < 4; i++) { g.fillStyle = str(cr, go * (.5 - i * .1)); g.fillRect(x - (20 + i * 8 + (t * 3 + i) % 3) * kk, y + (.6 + i * .3) * kk, 7 * kk, .55 * kk); } } };
      const way = (a0, a1) => k.cl((p - a0) / (a1 - a0), 0, 1), run = (A, B, f) => { const e = f * f * (3 - 2 * f); return [A[0] + (B[0] - A[0]) * e, 1 / (1 / A[1] + (1 / B[1] - 1 / A[1]) * e)]; }, mv = (f) => Math.min(1, 8 * f * (1 - f));
      const f1 = way(.34, 1.08), f2 = way(.24, .9), A = run([-124, 1.95], [s.so * 5.2 * .62, 5.2], f2), B = run([-122, 1.36], [210, 2.5], f1);
      put(1, A[0], A[1], 1, mv(f2)); if (s.shed.length) { const f3 = way(.3, 1.02), X = s.shed[0].x0, D = run([X - 126, 1.46], [X - 80, 1.46], f3); put(0, D[0], D[1], 4, 0); put(1, X * 1.32 - 38, 1.36, 2.2, 0); put(2, X * 1.62, 1.3, 3.3, 0); }
      put(0, B[0], B[1], 0, mv(f1)); { const X = s.shed.length ? -26 : -16, c = P(X, -44, .92); g.strokeStyle = str(tri([60, 88, 130], [98, 82, 112], [40, 92, 108]), .8); g.lineWidth = .5; g.beginPath(); g.moveTo(c[0] - 17, c[1] - 6); const e = P(-150, -34.6, 1.02); g.quadraticCurveTo((c[0] + e[0]) / 2 - 8, c[1] + 1 + Math.sin(t * .9) * .8, e[0], e[1]); g.stroke(); put(2, X, .92, 5, 0); }

      // gulls wheel over the harbour mouth; the wing towards the sun is the bright one
      const gu = E((p - .3) / .12); if (gu > 0) for (let i = 0; i < 6; i++) { const th = t * (.2 + i * .012) + i * 1.9, c = Math.cos(th), z = Math.sin(th), big = 1.15 + .35 * z, x = lx - 8 + (i % 3 - 1) * 30 + c * (30 + i * 5) + (w > 560 ? (i % 2) * 90 : 0), y = hy - 25 - (i * 5) % 14 + z * 5 - (1 - gu) * 6, fl = Math.sin(t * 5.2 + i * 2) * (.5 + .5 * Math.sin(t * .6 + i * 1.7)), wy = -1.6 - fl * 1.7; g.lineWidth = 1 * big; g.lineCap = "round"; const cA = tri([60, 80, 120], [104, 82, 118], [110, 146, 164]), cB = tri([60, 80, 120], [255, 222, 184], [255, 255, 250]); g.strokeStyle = str(cA, gu); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 1.8 * big, y + wy * big, x - 4.4 * big, y + (wy * .4 + .4) * big); g.stroke(); g.strokeStyle = str(cB, gu); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 1.8 * big, y + wy * big, x + 4.4 * big, y + (wy * .4 + .4) * big); g.stroke(); g.lineCap = "butt"; }
      g.restore();
    } };
}
{
  // one ruined nave, painted twice (frozen / thawed) from the same shapes; a small heat map (altar first, then pillar by pillar) reveals the thawed one
  const mk = (w, h) => { const c = document.createElement("canvas"); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };
  const poly = (g, a, f) => { g.beginPath(); a.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fillStyle = f; g.fill(); };
  const lin = (g, x0, y0, x1, y1, s) => { const q = g.createLinearGradient(x0, y0, x1, y1); s.forEach((e) => q.addColorStop(e[0], e[1])); return q; };
  const NOTCH = [[-50, 150], [-43, 118], [-34, 108], [-31, 97], [-21, 92], [-17, 78], [-6, 73], [3, 62], [13, 65], [18, 80], [28, 86], [31, 101], [42, 106], [47, 124], [52, 150]];
  const broken = (i) => i === 2 || i === 6, px = (i) => i > 0 ? 52 + 92 * (i - 1) : -52 + 92 * i;   // pillar places, in u from the altar
  function paint(g, W, H, u, k, w) {
    const r = k.rng(48), fx = W * .335, X = (x) => fx + x * u, Y = (y) => H - y * u, c = (a, b) => w ? b : a;
    const R = Math.ceil((W - fx) / u / 92) + 1, L = -Math.ceil(fx / u / 92);
    // night outside, with the moon behind the window
    k.sky(g, W, H, [[0, c("#04070f", "#0a0812")], [.42, c("#14284a", "#35294e")], [.62, c("#4a739f", "#94626f")], [.8, c("#86abcc", "#eeb283")], [1, c("#86abcc", "#eeb283")]]);
    g.fillStyle = "#e6f2ff"; for (let i = 0; i < W / u / 5; i++) { g.globalAlpha = .25 + r() * .5; g.fillRect(r() * W, r() * Y(92), u * .8, u * .8); } g.globalAlpha = 1;
    k.glow(g, X(8), Y(92), 80 * u, c("#bfe0ff", "#ffd2a6"), c(.5, .4)); g.fillStyle = "#f3f9ff"; g.beginPath(); g.arc(X(10), Y(94.5), 5.6 * u, 0, 7); g.fill();
    // far wall with its openings
    g.beginPath(); g.moveTo(0, Y(38)); g.lineTo(0, 0); for (let i = 2; i <= R + 2; i += 4) NOTCH.forEach((q) => g.lineTo(X(px(i) + q[0]), Math.max(-9, Y(q[1])))); g.lineTo(W + 200, 0); g.lineTo(W + 200, Y(38)); g.closePath();
    const lan = []; for (let i = L - 1; i <= R; i++) { if (!i) { lan.push([-37, 3.4, 60, 84], [37, 3.4, 60, 84]); } const m = i > 0 ? px(i) + 46 : px(i) - 46; lan.push([m - 9, 5.2, 57, 84], [m + 9, 5.2, 57, 84]); }
    const lp = (q, d) => { const a = q[1] + d; g.moveTo(X(q[0] - a), Y(q[2] - d)); g.lineTo(X(q[0] - a), Y(q[3])); g.quadraticCurveTo(X(q[0] - a), Y(q[3] + a * 1.3), X(q[0]), Y(q[3] + a * 2.2)); g.quadraticCurveTo(X(q[0] + a), Y(q[3] + a * 1.3), X(q[0] + a), Y(q[3])); g.lineTo(X(q[0] + a), Y(q[2] - d)); g.closePath(); };
    lan.forEach((q) => lp(q, 0)); g.moveTo(X(21), Y(86)); g.arc(X(0), Y(86), 21 * u, 0, 7);
    g.fillStyle = lin(g, 0, Y(125), 0, Y(38), [[0, c("#080f1d", "#180f1c")], [.5, c("#14223c", "#432426")], [1, c("#2b4468", "#a05a36")]]); g.fill("evenodd");
    g.save(); g.clip("evenodd");   // stone courses, only on the wall
    g.lineWidth = .7 * u; for (let y = 41; y < 122; y += 5) for (let x = -(y % 2) * 6 * u; x < W; x += (9 + r() * 9) * u) { g.fillStyle = r() < .5 ? c("rgba(150,190,235,.05)", "rgba(255,190,120,.09)") : c("rgba(2,6,16,.17)", "rgba(20,4,8,.2)"); g.fillRect(x, Y(y), (6 + r() * 9) * u, 4.3 * u); }
    g.beginPath(); lan.forEach((q) => lp(q, 1.3)); g.strokeStyle = c("rgba(160,200,240,.35)", "rgba(255,185,120,.5)"); g.stroke(); g.restore();
    // mullions and frost sills in the lancets
    lan.forEach((q) => { g.fillStyle = c("#1b2d4c", "#4a2c30"); g.fillRect(X(q[0]) - .5 * u, Y(q[3] + q[1] * 2), u, (q[3] + q[1] * 2 - q[2]) * u); g.fillRect(X(q[0] - q[1]), Y(q[2] + 13), q[1] * 2 * u, .8 * u); g.fillStyle = c("rgba(222,240,255,.85)", "rgba(255,206,150,.6)"); g.fillRect(X(q[0] - q[1] - 1), Y(q[2]), (q[1] * 2 + 2) * u, 1.3 * u); });
    // rose window: left over glass, stone petals, one bite missing
    g.save(); g.translate(X(0), Y(86)); g.scale(u, u); const st = c("#16263f", "#43262a"), glass = ["#2f62a0", "#4d86bd", "#27477f", "#6fa9d2", "#3a5794"];
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, out = i === 10 || i === 11, C = Math.cos, S = Math.sin; if (!out && i !== 4 && i !== 8) { g.fillStyle = glass[i % 5]; g.globalAlpha = .82; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 19, a, a + .524); g.fill(); g.globalAlpha = 1; }
      if (i === 11) continue; g.strokeStyle = st; g.lineWidth = 1.5; g.beginPath(); g.moveTo(C(a) * 6, S(a) * 6); g.lineTo(C(a) * (i === 10 ? 11 : 19), S(a) * (i === 10 ? 11 : 19)); g.stroke(); if (out) continue; g.lineWidth = 1.1; g.beginPath(); g.arc(C(a + .262) * 15.2, S(a + .262) * 15.2, 3.5, 0, 7); g.stroke(); }
    g.fillStyle = "#8fc0e6"; g.beginPath(); g.arc(0, 0, 5.4, 0, 7); g.fill(); g.strokeStyle = st; g.lineWidth = 1.5; g.stroke(); g.lineWidth = .9; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(Math.cos(i * 1.047) * 2.9, Math.sin(i * 1.047) * 2.9, 1.7, 0, 7); g.stroke(); }
    g.lineWidth = 2.6; g.beginPath(); g.arc(0, 0, 20.6, 0, 5.3); g.stroke(); g.beginPath(); g.arc(0, 0, 20.6, 6.16, 6.3); g.stroke(); g.strokeStyle = c("rgba(190,222,250,.6)", "rgba(255,190,125,.75)"); g.lineWidth = .8; g.beginPath(); g.arc(0, 0, 22.6, 3.3, 5.2); g.stroke(); g.restore();
    // floor: black ice, or wet stone
    g.fillStyle = lin(g, 0, Y(40), 0, H, [[0, c("#587ea6", "#b0683c")], [.3, c("#33557f", "#6e3826")], [1, c("#0b1628", "#1c0e14")]]); g.fillRect(0, Y(40), W, 40 * u);
    g.save(); g.beginPath(); g.rect(0, Y(40), W, 40 * u); g.clip(); g.strokeStyle = c("rgba(12,26,50,.45)", "rgba(30,8,8,.5)"); g.lineWidth = .7 * u; g.beginPath(); for (let i = -40; i < 60; i++) { g.moveTo(X(i * 13), Y(40)); g.lineTo(X(i * 44), H); } [37, 33, 27.5, 20, 10].forEach((y) => { g.moveTo(0, Y(y)); g.lineTo(W, Y(y)); }); g.stroke();
    lan.forEach((q) => { g.fillStyle = lin(g, 0, Y(38), 0, Y(14), [[0, "rgba(190,222,250," + c(.34, .1) + ")"], [1, "rgba(190,222,250,0)"]]); g.fillRect(X(q[0] - q[1]), Y(38), q[1] * 2 * u, 24 * u); });
    g.save(); g.translate(X(0), Y(31)); g.scale(1.25, 1); k.glow(g, 0, 0, 34 * u, c("#a9d2ff", "#ffab58"), c(.5, .8)); g.restore();
    g.strokeStyle = c("rgba(220,240,255,.3)", "rgba(255,200,130,.12)"); g.lineWidth = .6 * u; for (let i = 0; i < W / u / 16; i++) { let x = r() * W, y = Y(8 + r() * 24); g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 4; j++) g.lineTo(x += (r() * 12 - 3) * u, y += (r() * 3 - 1.3) * u); g.stroke(); } g.restore();
    const drift = (x, y, a, h) => { g.fillStyle = lin(g, 0, Y(y + h), 0, Y(y - 1), [[0, c("#dcecfb", "#c98d68")], [1, c("#5b82ac", "#6a3a2c")]]); g.beginPath(); g.moveTo(X(x - a), Y(y)); g.bezierCurveTo(X(x - a * .5), Y(y), X(x - a * .4), Y(y + h), X(x), Y(y + h)); g.bezierCurveTo(X(x + a * .35), Y(y + h), X(x + a * .5), Y(y + h * .2), X(x + a), Y(y)); g.quadraticCurveTo(X(x), Y(y - 2.5), X(x - a), Y(y)); g.fill(); };
    const ice = (x, y, h, a) => poly(g, [[X(x - a), Y(y)], [X(x + a), Y(y)], [X(x + a * .2), Y(y - h)]], c("rgba(206,232,252,.85)", "rgba(255,206,150,.55)"));
    for (let i = 2; i <= R + 2; i += 4) { drift(px(i) + 4, 38, 48, c(13, 9)); drift(px(i) - 26, 36, 30, 5); }
    // altar on three steps
    [[34, 40, 3], [41, 37, 3.4], [49, 33.6, 4]].forEach((s, i) => { g.fillStyle = "rgba(3,8,20,.35)"; g.beginPath(); g.ellipse(X(0), Y(s[1] - s[2]), (s[0] + 4) * u, 1.8 * u, 0, 0, 7); g.fill(); g.fillStyle = lin(g, X(-s[0]), 0, X(s[0]), 0, [[0, c("#1d3150", "#4c2520")], [.5, c("#40618a", "#b4683a")], [1, c("#1d3150", "#4c2520")]]); g.fillRect(X(-s[0]), Y(s[1]), s[0] * 2 * u, s[2] * u); g.fillStyle = c("#b9d6ef", "#ffc27c"); g.fillRect(X(-s[0]), Y(s[1]) - .6 * u, s[0] * 2 * u, 1.1 * u); });
    g.fillStyle = lin(g, X(-13), 0, X(13), 0, [[0, c("#16263f", "#4a2320")], [.5, c("#2c486d", "#8f4c30")], [1, c("#16263f", "#4a2320")]]); g.fillRect(X(-13), Y(51), 26 * u, 11 * u); g.fillStyle = c("rgba(8,16,32,.6)", "rgba(40,10,12,.6)"); [-9, -3, 3, 9].forEach((x) => { g.beginPath(); g.moveTo(X(x - 2), Y(41.5)); g.lineTo(X(x - 2), Y(46)); g.quadraticCurveTo(X(x - 1.6), Y(48.3), X(x), Y(49)); g.quadraticCurveTo(X(x + 1.6), Y(48.3), X(x + 2), Y(46)); g.lineTo(X(x + 2), Y(41.5)); g.fill(); });
    g.fillStyle = c("#a9cbe8", "#ffcf8e"); g.fillRect(X(-15), Y(53), 30 * u, 2 * u); if (!w) for (let x = -14.5; x < 15; x += 1.9) ice(x, 51.2, 1.5 + r() * 5, .8);
    poly(g, [[X(-4.6), Y(56)], [X(4.6), Y(56)], [X(2), Y(53)], [X(-2), Y(53)]], c("#1a2c48", "#54281f"));   // the bowl
    // pillars and the arches they carry
    for (let i = L - 1; i <= R + 1; i++) { const n = i, x = px(n), s = x > 0 ? 1 : -1, h = broken(n) ? 27 : 60, y = 29, e = X(x - s * 7), o = X(x + s * 7);
      g.fillStyle = lin(g, 0, Y(y), 0, Y(y - 24), [[0, "rgba(4,10,24,.6)"], [1, "rgba(4,10,24,0)"]]); poly(g, [[X(x - 9), Y(y)], [X(x + 9), Y(y)], [X(x + 11 + s * 7), Y(y - 26)], [X(x - 11 + s * 7), Y(y - 26)]], g.fillStyle);
      const body = lin(g, e, 0, o, 0, [[0, c("#86abd0", "#ffb469")], [.16, c("#45678f", "#b05c34")], [.55, c("#1a2c49", "#4b2425")], [1, c("#0b1526", "#1d1019")]]);
      if (!broken(n)) { const sp = (d) => { const cut = broken(n + d), a = X(x + d * 6.5); g.quadraticCurveTo(a, Y(118), X(x + d * (cut ? 17 : 24)), Y(cut ? 118 : 128)); if (cut) { g.lineTo(X(x + d * 23), Y(121)); g.lineTo(X(x + d * 22), Y(130)); g.lineTo(X(x + d * 30), Y(136)); } else g.quadraticCurveTo(X(x + d * 33), Y(141), X(x + d * 47), Y(150)); };
        g.beginPath(); g.moveTo(X(x - 6.5), Y(88)); sp(-1); g.lineTo(X(x - (broken(n - 1) ? 22 : 47)), Y(200)); g.lineTo(X(x + (broken(n + 1) ? 22 : 47)), Y(200)); g.lineTo(X(x + 30), Y(broken(n + 1) ? 136 : 143)); if (broken(n + 1)) [[22, 130], [23, 121], [17, 118]].forEach((v) => g.lineTo(X(x + v[0]), Y(v[1]))); else g.quadraticCurveTo(X(x + 27), Y(135), X(x + 24), Y(128)); g.quadraticCurveTo(X(x + 6.5), Y(118), X(x + 6.5), Y(88)); g.closePath();
        g.fillStyle = lin(g, 0, Y(125), 0, Y(86), [[0, c("#1a2c4a", "#4a2628")], [1, c("#34557f", "#8a4830")]]); g.fill();
        g.strokeStyle = c("rgba(160,200,238,.6)", "rgba(255,176,104,.8)"); g.lineWidth = u; g.beginPath(); g.moveTo(X(x - s * 6), Y(90)); g.quadraticCurveTo(X(x - s * 6), Y(117), X(x - s * (broken(n - s) ? 16 : 23.4)), Y(broken(n - s) ? 117 : 127.4)); g.stroke(); g.strokeStyle = c("rgba(5,11,24,.6)", "rgba(28,8,12,.6)"); g.beginPath(); [-1, 1].forEach((d) => { if (broken(n + d)) return; g.moveTo(X(x + d * 3.4), Y(92)); g.quadraticCurveTo(X(x + d * 3.6), Y(120), X(x + d * 22), Y(131)); }); g.stroke(); if (!broken(n - s)) for (let j = 1; j < 7; j++) { const v = j * .13; ice(x - s * (6.2 + 17.5 * v * v), 88 + 60 * v - 20 * v * v, c(2.5 + r() * 5, 1), .8); } }
      const top = broken(n) ? [[7, y + h - 6], [4, y + h - 2], [1, y + h - 5], [-2, y + h + 3], [-5, y + h], [-7, y + h - 4]] : [[7, y + h], [-7, y + h]]; poly(g, [[X(x - 7), Y(y)], [X(x + 7), Y(y)]].concat(top.map((q) => [X(x + q[0]), Y(q[1])])), body);
      g.fillStyle = "rgba(4,8,20,.34)"; [-3.6, 0, 3.4].forEach((d) => g.fillRect(X(x + d), Y(y + h - 5), 1.1 * u, (h - 5) * u)); g.fillStyle = c("rgba(170,206,240,.22)", "rgba(255,186,120,.28)"); [-2.4, 1.2].forEach((d) => g.fillRect(X(x + d), Y(y + h - 5), .7 * u, (h - 5) * u));
      const band = (a, b, d) => { g.fillStyle = lin(g, X(x - s * a), 0, X(x + s * a), 0, [[0, c("#a8cae8", "#ffc583")], [.25, c("#4d7199", "#b9643a")], [1, c("#0c172a", "#22121a")]]); g.fillRect(X(x - a), Y(b), a * 2 * u, d * u); }; band(8.6, y + 4, 3); band(10, y + 1.4, 2.4); if (!broken(n)) { band(8.2, 89.5, 2.2); band(9.6, 92, 2.6); for (let j = 0; j < 9; j++) ice(x - 9 + j * 2.2, 89.6, c(3 + r() * 9, 1 + r() * 2), .95); }
      if (!w) { poly(g, [[X(x - 8.4), Y(y + 3)], [X(x - 7), Y(y + 12 + r() * 6)], [X(x - 4), Y(y + 8)], [X(x - 1), Y(y + 14 + r() * 5)], [X(x + 3), Y(y + 6)], [X(x + 7), Y(y + 9)], [X(x + 8.6), Y(y + 3)]], lin(g, 0, Y(y + 17), 0, Y(y), [[0, "rgba(214,236,253,.1)"], [1, "rgba(214,236,253,.6)"]])); } drift(x - s * 3, y - 1.6, 17, c(4.6, 1.6)); if (broken(n)) { [[16, 26, 5], [25, 24.5, 3.4], [-15, 25.5, 4]].forEach((q) => { poly(g, [[X(x + q[0] - q[2]), Y(q[1])], [X(x + q[0] - q[2] * .8), Y(q[1] + q[2])], [X(x + q[0] + q[2] * .3), Y(q[1] + q[2] * 1.35)], [X(x + q[0] + q[2]), Y(q[1] + q[2] * .5)], [X(x + q[0] + q[2] * 1.1), Y(q[1] - 1)]], c("#1a2c49", "#43231f")); poly(g, [[X(x + q[0] - q[2]), Y(q[1] + q[2] * .7)], [X(x + q[0] + q[2] * .3), Y(q[1] + q[2] * 1.5)], [X(x + q[0] + q[2]), Y(q[1] + q[2] * .5)], [X(x + q[0]), Y(q[1] + q[2] * .85)]], c("#cfe3f6", "#d58d5a")); }); } }
    // near edge: a dark bank of fallen stone, higher toward the sides, with a column drum lying on it
    const nk = c("#050a14", "#0a060d"), rim = c("rgba(150,190,232,.5)", "rgba(255,150,80,.8)"), bank = (x) => { const d = Math.abs(x - fx) / u, e = Math.min(x, W - x) / u; return d < 62 ? 0 : (Math.min(1, (d - 62) / 40) * (6 + 4 * Math.sin(x / u / 31 + 1)) + 11 * Math.exp(-e / 26)) * u; }, P = [];
    const dx = W - 74 * u, dy = H - 9 * u; g.save(); g.translate(dx, dy); g.rotate(-.16); g.fillStyle = nk; g.fillRect(-26 * u, -9 * u, 46 * u, 18 * u); g.strokeStyle = rim; g.lineWidth = .9 * u; g.beginPath(); g.moveTo(-26 * u, -9 * u); g.lineTo(20 * u, -9 * u); g.stroke(); g.globalAlpha = .3; g.beginPath(); [-5.5, -1.5].forEach((y) => { g.moveTo(-24 * u, y * u); g.lineTo(20 * u, y * u); }); g.stroke(); g.globalAlpha = 1; g.fillStyle = c("#1d3252", "#5a2d24"); g.beginPath(); g.ellipse(-26 * u, 0, 4 * u, 9 * u, 0, 0, 7); g.fill(); g.stroke(); g.restore();
    for (let x = 0; x < W + 20 * u;) { const a = (7 + r() * 11) * u, h = bank(x + a / 2), v = h * (.7 + r() * .5); P.push([x, H - v * .72], [x + a * .3, H - v], [x + a * .85, H - v * .9]); x += a; }
    poly(g, [[0, H]].concat(P, [[W + 20 * u, H]]), nk); g.strokeStyle = rim; g.lineWidth = .8 * u; g.beginPath(); for (let i = 0; i < P.length - 2; i += 3) if (bank(P[i][0]) > 4 * u) { const q = P[i][0] < fx ? 1 : 0; g.moveTo(P[i + q][0], P[i + q][1]); g.lineTo(P[i + q + 1][0], P[i + q + 1][1]); } g.stroke();
    [[0, 46 * u], [W, W - 46 * u]].forEach((q) => { g.fillStyle = lin(g, q[0], 0, q[1], 0, [[0, "rgba(4,7,15,.6)"], [1, "rgba(4,7,15,0)"]]); g.fillRect(Math.min(q[0], q[1]), 0, 46 * u, H); });
  }
  let kit = null;
  const build = (g, W, H, u, k) => { const z = g.canvas.width / W, key = W + "|" + H + "|" + z; if (kit && kit.key === key) return kit; const fx = W * .335, full = mk(W * z, H * z), f = full.getContext("2d"); f.scale(z, z); paint(f, W, H, u, k, 1);
    const fog = mk(128, 32), q = fog.getContext("2d"); q.scale(1, .25); k.glow(q, 64, 64, 64, "#cfe6fb", .5, false);
    const mote = mk(24, 24), mg = mote.getContext("2d"); k.glow(mg, 12, 12, 12, "#ffc983", .9); k.glow(mg, 12, 12, 5, "#fff3d6", 1);
    const gl = ["#ff7a34", "#ffd48a"].map((c) => { const a = mk(128, 128); k.glow(a.getContext("2d"), 64, 64, 64, c, 1); return a; });
    const far = (W - fx) / u, pil = []; for (let i = -Math.ceil(fx / u / 92) - 1; i <= Math.ceil(far / 92) + 1; i++) { const x = px(i), d = k.cl((Math.abs(x) - 52) / (far - 52), 0, 1); pil.push({ x, i, s: x > 0 ? 1 : -1, t0: .24 + .47 * d + (x < 0 ? .05 : 0) }); }
    const nx = Math.ceil(W / u / 8), mask = mk(nx, 20);
    return kit = { key, z, full, fog, mote, gl, pil, nx, mask, mg: mask.getContext("2d"), out: mk(W * z, H * z), wat: mk(W * z, 26 * u * z), at: -1, old: null, hot: [0, 0] }; };
  // how warm the hall is at x, y (in u from the altar, y up) when the song is at p
  const heat = (s, k, x, y, p) => { const A = k.ease((p - .15) / .22); if (A <= 0) return 0; const L = s.pil; let i = 0; while (i < L.length - 2 && L[i + 1].x < x) i++; const m = k.ease((x - L[i].x) / (L[i + 1].x - L[i].x)), q = (e) => k.ease((p - e.t0 - y * .0005) / .13), bay = q(L[i]) * (1 - m) + q(L[i + 1]) * m;
    const pool = A * k.ease(1.15 - Math.hypot(x / (44 + 56 * A), (y - 42) / (36 + 34 * A))), last = k.ease((p - .74) / .15); return 1 - (1 - pool * .95) * (1 - bay * (.86 + .14 * last)); };
  const POOL = [[-9, 28.5], [-24, 26], [-18, 22.5], [-44, 19.5], [-66, 15], [-40, 11.5], [-30, 8], [4, 6.5], [30, 9], [70, 11], [58, 15], [30, 17], [20, 20.5], [11, 23], [9, 28]], PUD = [[-15, .2], [-9, 1.9], [3, 1.4], [13, 2.2], [21, .3], [12, -1.5], [2, -1.1], [-8, -2.2]];
  const blob = (g, a, X, Y) => { const n = a.length, m = (i) => { const p = a[i % n], q = a[(i + 1) % n]; return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; }, o = m(n - 1); g.moveTo(X(o[0]), Y(o[1])); for (let i = 0; i < n; i++) { const e = m(i); g.quadraticCurveTo(X(a[i][0]), Y(a[i][1]), X(e[0]), Y(e[1])); } g.closePath(); };
  const fc = (e) => e.i === 2 || e.i === 6 ? 20.5 : 23.6;
  // redone only when p has moved a little, and only the columns that changed
  const thaw = (s, k, W, H, u, p) => { const n = Math.round(k.cl(p, 0, 1) * 500); if (s.at === n) return; s.at = n; const N = s.nx, z = s.z, P = n / 500, a = new Uint8ClampedArray(N * 20); let lo = N, hi = -1, h0 = N, h1 = -1;
    for (let j = 0; j < 20; j++) for (let i = 0; i < N; i++) { const v = a[j * N + i] = 255 * heat(s, k, ((i + .5) / N * W - W * .335) / u, (1 - (j + .5) / 20) * H / u, P); if (!s.old || s.old[j * N + i] !== v) { lo = Math.min(lo, i); hi = Math.max(hi, i); } if (v) { h0 = Math.min(h0, i); h1 = Math.max(h1, i); } }
    s.old = a; const cw = s.out.width / N, c0 = (i) => Math.floor(Math.max(0, i - 1) * cw), c1 = (i) => Math.ceil(Math.min(N, i + 2) * cw); s.hot = h1 < 0 ? [0, 0] : [c0(h0), c1(h1)];
    if (hi >= 0) { const d = s.mg.createImageData(N, 20), o = s.out.getContext("2d"), x = c0(lo), w = c1(hi) - x; a.forEach((v, i) => { d.data[i * 4 + 3] = v; }); s.mg.putImageData(d, 0, 0); o.save(); o.beginPath(); o.rect(x, 0, w, s.out.height); o.clip(); o.clearRect(x, 0, w, s.out.height); o.drawImage(s.mask, 0, 0, s.out.width, s.out.height); o.globalCompositeOperation = "source-in"; o.drawImage(s.full, x, 0, w, s.out.height, x, 0, w, s.out.height); o.restore(); }
    // meltwater: one pool before the steps and one at the foot of each thawed pillar, still and dark
    const g = s.wat.getContext("2d"), X = (x) => W * .335 + x * u, Y = (y) => (30 - y) * u, w = k.ease((P - .15) / .4), q0 = k.ease((P - .2) / .5); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, s.wat.width, s.wat.height); g.scale(z, z); g.beginPath(); if (q0 > 0) blob(g, POOL.map((a) => [a[0] * q0, 28.5 + (a[1] - 28.5) * q0]), X, Y);
    s.pil.forEach((e) => { const q = k.ease((P - e.t0 - .03) / .22); if (q > 0) blob(g, PUD.map((a) => [e.x - e.s * 2 + a[0] * q * 1.15, fc(e) + a[1] * q]), X, Y); });
    g.fillStyle = lin(g, 0, Y(28), 0, Y(6), [[0, k.mix("#6f8fb0", "#c98f72", w, .8)], [.3, k.mix("#2c4a70", "#4d5273", w, .85)], [1, "rgba(16,30,58,.88)"]]); g.fill(); g.strokeStyle = k.mix("#bcdcf6", "#ffd9ae", w, .24); g.lineWidth = .5 * u; g.stroke(); };
  SC["bring-me"] = { cd: "evanescence-fallen", song: /^bring me to life/i,
    back(g, W, H, u, k) { paint(g, W, H, u, k, 0); build(g, W, H, u, k); },
    move(g, W, H, u, k, t, p) {
      const s = build(g, W, H, u, k), fx = W * .335, X = (x) => fx + x * u, Y = (y) => H - y * u, w = k.ease((p - .15) / .4), a2 = k.ease((p - .28) / .6), fin = k.ease((p - .68) / .22);
      const b = k.beat(t, 47.5).f, hump = (c, d) => Math.exp(-Math.pow((b - c) / d, 2)), hb = hump(.14, .07) + .6 * hump(.4, .09), pulse = 1 + hb * (.1 + .18 * w);
      if (p > .15) { thaw(s, k, W, H, u, p); const a = s.hot[0], b = s.hot[1] - a; if (b > 0) g.drawImage(s.out, a, 0, b, s.out.height, a / s.z, 0, b / s.z, H); }
      // moonlight falling in from the window
      const m = (.17 + .04 * Math.sin(t * .5)) * (1 + .35 * fin), mc = k.mix("#a9d2ff", "#ffc98c", a2); g.globalCompositeOperation = "lighter"; const bm = lin(g, 0, Y(98), 0, Y(12), [[0, mc.replace("1.000)", (m * .45).toFixed(3) + ")")], [1, mc.replace("1.000)", "0)")]]); [0, 5, 10].forEach((d) => poly(g, [[X(-15 + d), Y(96)], [X(18 - d * .6), Y(96)], [X(112 - d * 2.4), Y(10)], [X(30 + d * 2.4), Y(10)]], bm));
      g.globalCompositeOperation = "source-over"; for (let i = 0; i < 5; i++) { const x = ((i * .23 + t * (.006 + i * .0012)) % 1.3 - .2) * W; g.globalAlpha = (.5 - .06 * i) * (1 - .92 * a2); g.drawImage(s.fog, x, Y(43 - i * 5), 130 * u, 16 * u); } g.globalAlpha = 1;
      // the water mirrors the light above it: the flame breaks into slow ripples, wider as they come nearer
      if (p > .2) { g.drawImage(s.wat, 0, Y(30), W, s.wat.height / s.z); const q0 = k.ease((p - .2) / .5), wet = []; s.pil.forEach((e) => { const q = k.ease((p - e.t0 - .03) / .22); if (q > .01 && e.x > -fx / u - 20 && e.x < (W - fx) / u + 20) wet.push([e, q]); });
        const dash = (x, y, a, c, h) => { g.fillStyle = c; g.beginPath(); g.ellipse(X(x), Y(y), a * u, h * u, 0, 0, 7); g.fill(); };
        for (let j = 0; j < 9; j++) { const y = 27.4 - j * 2.3 * q0, a = (3.4 + j * 1.25) * q0 * (.8 + .2 * Math.sin(t * 1.7 + j * 1.9)) * (1 + .12 * hb), x = Math.sin(t * 1.1 + j * 2.3) * (.4 + j * .16); dash(x, y, a * 1.9, k.mix("#9cc8f2", "#ff9d52", w, .34 * q0), .95); dash(x, y, a * .8, k.mix("#e6f4ff", "#ffe9bd", w, .85 * q0 * (1 - j * .07)), .5); }
        for (let j = 0; j < 8; j++) { const v = (t * .05 + j * .37) % 1; dash([-46, 34, -30, 52, -18, 44, -56, 24][j] * q0 + Math.sin(t * .4 + j) * 2 * q0, 28.5 + ([15, 13, 10.5, 11.8, 20, 14, 14, 10.5][j] - 28.5) * q0, (4 + j % 3 * 2) * q0, k.mix("#a9cbea", j % 2 ? "#ffc58a" : "#9db8da", w, .5 * Math.sin(Math.PI * v) * q0), .3); }
        wet.forEach((e, n) => { const c = fc(e[0]); for (let j = 0; j < 3; j++) dash(e[0].x - e[0].s * (5 - j * .8) + Math.sin(t * 1.3 + j * 2 + n) * .5, c + (1.2 - j * 1.1) * e[1], (3 + j + .8 * Math.sin(t * 1.9 + j + n)) * e[1], k.col("#ffd59c", .62 * e[1] * (1 - j * .2)), .42); });
        // drops from the thawing capitals, each into its own pool
        wet.forEach((e, n) => { if (e[0].i === 2 || e[0].i === 6) return; const x = X(e[0].x - e[0].s * 9), f = (t * .36 + n * .37) % 1, y = 87, end = 23.8, al = e[1] * (1 - .5 * fin); if (f < .55) { const q = f / .55; g.fillStyle = k.col("#ffe2b4", al * .9); g.fillRect(x, Y(y - (y - end) * q * q), .9 * u, (1.4 + 3 * q) * u); } else { const q = (f - .55) / .45; g.strokeStyle = k.col("#ffe6c2", al * (1 - q) * .8); g.lineWidth = .6 * u; g.beginPath(); g.ellipse(x, Y(end), (1 + 7 * q) * u, (.3 + 1.5 * q) * u, 0, 0, 7); g.stroke(); } }); }
      // the light on the altar: a frozen spark, then a flame
      const ex = X(0), ey = Y(57.5); k.glow(g, ex, ey, 24 * u * pulse, "#79b4ff", .75 * (1 - w)); if (w > 0) { g.globalCompositeOperation = "lighter"; [[(30 + 50 * w + 50 * fin) * u * pulse, .62 * w], [(12 + 10 * w) * u * pulse, .9 * w]].forEach((e, i) => { g.globalAlpha = e[1]; g.drawImage(s.gl[i], ex - e[0], ey - 3 * u - e[0], e[0] * 2, e[0] * 2); }); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; }
      const h = (2.2 + 9.5 * w) * pulse * u, v = Math.sin(t * 5.1) * .7 * w * u + Math.sin(t * 8.3) * .4 * w * u, fl = (n, c) => { const a = (1.5 + 1.7 * w) * n * u, y = ey + 1.6 * u; g.fillStyle = c; g.beginPath(); g.moveTo(ex, y); g.bezierCurveTo(ex - a * 1.5, y, ex - a, y - h * n * .5, ex + v * n, y - h * n); g.bezierCurveTo(ex + a, y - h * n * .5, ex + a * 1.5, y, ex, y); g.fill(); }; fl(1, k.mix("#9accff", "#ffa040", w)); fl(.62, k.mix("#e8f5ff", "#fffbea", w));
      const sh = 1 - k.ease((p - .15) / .27); if (sh > 0) [[-4, 5, -5.5], [4, 6.5, 5], [-1.6, 9.5, -2.4], [2, 8, 3]].forEach((q, i) => poly(g, [[X(q[0] - 1.8), Y(55.6)], [X(q[2] - .8), Y(55 + q[1] * sh)], [X(q[2] + .3), Y(56 + q[1] * sh)], [X(q[0] + 1.8), Y(55.6)]], k.col(i % 2 ? "#cfe8ff" : "#8dbbe8", .5 * sh)));
      // someone small at the foot of the steps
      const mx = 21, my = 25.5, sw = (Math.sin(t * 1.3) * .8 + Math.sin(t * 2.1) * .4) * (.15 + w); poly(g, [[X(mx - 2), Y(my)], [X(mx + 3), Y(my)], [X(mx + 25 + 9 * w), Y(my - 11)], [X(mx + 15 + 9 * w), Y(my - 13)]], k.col("#050812", .3 + .25 * w));
      const cl = (dx, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(X(mx + dx - 2.6), Y(my)); g.quadraticCurveTo(X(mx + dx - 2.2), Y(my + 8), X(mx + dx - 1.4), Y(my + 11.4)); g.lineTo(X(mx + dx + 1.2), Y(my + 11.4)); g.quadraticCurveTo(X(mx + dx + 2.4), Y(my + 7), X(mx + dx + 4 + sw), Y(my + .2)); g.quadraticCurveTo(X(mx + dx), Y(my - 1), X(mx + dx - 2.6), Y(my)); g.fill(); g.beginPath(); g.ellipse(X(mx + dx), Y(my + 13), 1.65 * u, 2 * u, 0, 0, 7); g.fill(); }; cl(-.6, k.mix("#a9cbea", "#ffbd74", w)); cl(.1, k.mix("#0a1424", "#1d0c12", w));
      // snow; where the hall is warm the same flakes come down as soft light
      const N = Math.min(130, Math.round(W / u / 6.5)); g.fillStyle = "#eaf5ff"; for (let i = 0; i < N; i++) { const z = .5 + (i * 7 % 10) / 10, y = ((i * .618 + t * .028 * z) % 1), x = (((i * .3819 + Math.sin(t * .4 + i) * .012 - t * .008 * z) % 1) + 1) % 1 * W, yy = 122 - 104 * y, h = heat(s, k, (x - fx) / u, yy, p), e = Math.min(1, (1 - y) * 6, y * 8), q = z * u;
        if (h < .98) { g.globalAlpha = k.cl((.35 + .4 * (z - .5)) * (1 - h) * e, 0, 1); g.fillRect(x, Y(yy), q, q); } if (h > .02) { g.globalAlpha = k.cl(h * e * (.3 + .45 * fin) * (.8 + .2 * Math.sin(t * .9 + i * 2)), 0, 1); const r = (1.6 + 2.6 * z * (.5 + .5 * fin)) * u; g.drawImage(s.mote, x - r, Y(yy) - r, r * 2, r * 2); } }
      if (w > 0) for (let i = 0; i < 16; i++) { const f = (t * (.1 + i % 4 * .02) + i * .618) % 1; g.globalAlpha = w * Math.sin(Math.PI * f) * .9; g.fillStyle = i % 3 ? "#ffb45e" : "#ffe6b0"; g.fillRect(ex + (Math.sin(i * 5 + t * .7 + f * 4) * (3 + 20 * f)) * u, ey - (6 + 52 * f) * u, 1.1 * u, 1.1 * u); }
      g.globalAlpha = 1;
    } };
}
{
  const TAU = 6.2832, BPM = 91, INK = "#0d4650", TEAL = "#13787a", MINT = "#8fe0d2", CREAM = "#fff2d6", CORAL = "#ee4b3a", SUN = "#ffcb2e", RED = "#b92f2c", WOOD = "#e8a860";
  let c, sh = null;   // sh: one flat colour while the shadow pass is drawn
  const cl = (x) => Math.max(0, Math.min(1, x)), ez = (x) => { x = cl(x); return x * x * (3 - 2 * x); }, mod4 = (x) => ((x % 4) + 4) % 4;
  const F = (a) => { c.fillStyle = sh || a; }, R = (a, x, y, w, h) => { F(a); c.fillRect(x, y, w, h); };
  const P = (a, ...q) => { F(a); c.beginPath(); for (let i = 0; i < q.length; i += 2) c.lineTo(q[i], q[i + 1]); c.closePath(); c.fill(); };
  const C = (a, x, y, r, r2) => { F(a); c.beginPath(); c.ellipse(x, y, r, r2 || r, 0, 0, TAU); c.fill(); };
  const L = (a, w, ...q) => { c.strokeStyle = sh || a; c.lineWidth = w; c.beginPath(); for (let i = 0; i < q.length; i += 2) c.lineTo(q[i], q[i + 1]); c.stroke(); };
  const at = (x, y, a, f, sy) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (sy) c.scale(2 - sy, sy); f(); c.restore(); };
  // the machine is a row of stations, each two beats long; the ball goes down, up, down, up. A new ball every four beats.
  const setup = (W, H, u) => { const n = Math.max(3, Math.round(W / u / 97.5)), s = Math.min(1.04 * u, W / n / 97.5), M = W / s / n, seq = n < 6 ? ["pail", "wheel", "lamp", "chair", "pail"] : ["lamp", "chair", "pail", "wheel", "brolly", "plank", "lamp", "chair", "pail", "wheel", "brolly", "plank"]; return { n, s, M, seq, len: W / s, oy: H - 10 * u - 172 * s }; };
  const enter = (g, S) => { c = g; g.translate(0, S.oy); g.scale(S.s, S.s); g.lineCap = g.lineJoin = "round"; };
  // [beat, x, y, height of the arc on the way here]
  const PATH = {
    pail: [[0, 0, 86], [.62, 41, 88], [1, 51, 104, 3], [1.2, 51, 104.5], [1.4, 63, 112], [1.6, 72, 128.4, 3], [2, 97.5, 134]],
    wheel: [[0, 0, 134], [.5, 25.7, 133.3], [1.5, 72.3, 86.7], [2, 97.5, 86]],
    lamp: [[0, 0, 86], [.42, 23, 87], [.6, 34, 88, .8], [.95, 44, 96], [1.25, 56, 103.5, 4], [1.5, 68, 113.5, 6], [1.75, 80, 123.5, 6], [2, 97.5, 134, 5]],
    chair: [[0, 0, 134], [.5, 25, 138.5, 1], [1, 56, 123.5, 14], [1.9, 91, 86, 15], [2, 97.5, 86]],
    brolly: [[0, 0, 86], [.5, 31, 88], [.75, 54, 95.7, 2], [1.25, 77, 108.3, 2.2], [1.5, 87, 131, 5], [2, 97.5, 134]],
    plank: [[0, 0, 134], [.5, 22, 140, 1], [1.02, 24, 140.4], [1.92, 91, 86, 24], [2, 97.5, 86]] };
  const HI = { pail: 38, lamp: 21, brolly: 27 };   // where the hanging pipe of a downhill station ends
  const spin = (f) => 3.1416 * (ez(f - .5) + ez(f - 2.5));
  const ballAt = (kind, f, M) => {
    if (kind == "wheel" && f > .5 && f < 1.5) { const a = 2.3562 + spin(f); return [49 + 33 * Math.cos(a), 110 + 33 * Math.sin(a)]; }
    const q = PATH[kind]; let i = 1; while (i < q.length - 1 && f > q[i][0]) i++; const a = q[i - 1], b = q[i], m = cl((f - a[0]) / (b[0] - a[0])), bx = i == q.length - 1 ? M : b[1];
    return [a[1] + (bx - a[1]) * m, a[2] + (b[2] - a[2]) * m - (b[3] || 0) * 4 * m * (1 - m)];
  };
  const ball = (x, y, a) => { C("#fffaf0", x, y, 4.6); if (sh) return; c.save(); c.translate(x, y); c.rotate(a); F("#e23a32"); c.beginPath(); c.arc(0, 0, 4.6, -.62, .62); c.arc(0, 0, 4.6, 2.52, 3.76); c.fill(); c.restore(); c.strokeStyle = "rgba(90,30,50,.3)"; c.lineWidth = 1.2; c.beginPath(); c.arc(x, y, 4, -.2, 1.9); c.stroke(); C("#ffffff", x - 1.6, y - 1.9, 1.1); };
  const pipe = (a, hi, x0, y0, x1, y1) => { L(a, 3.8, x0, y0, x1, y1); if (!sh) { L(hi, .9, x0, y0 - 1.3, x1, y1 - 1.3); L("rgba(10,40,50,.25)", .8, x0, y0 + 1.4, x1, y1 + 1.4); } };
  const leg = (x, y) => { R(CREAM, x - .9, y, 1.8, 150 - y); R(CREAM, x - 3.4, 148.6, 6.8, 1.6); if (!sh) R("rgba(120,60,40,.3)", x + .3, y + 2, .6, 146 - y); };
  const tin = (x, y, w, h, a) => { R(a, x - w / 2, y - h, w, h); if (sh) return; R("rgba(255,255,255,.4)", x - w / 2 + 1, y - h, 1.2, h); R("rgba(60,10,40,.2)", x + w / 2 - 2.2, y - h, 2.2, h); R(CREAM, x - w / 2, y - h * .66, w, h * .3); R("#d9e4df", x - w / 2 - .5, y - h - .8, w + 1, 1.5); };

  // everything that holds still
  const fixed = (S, kind, i) => {
    const { M, seq } = S, before = seq[(i + seq.length - 1) % seq.length], lo = (to) => { const x0 = i ? { pail: 64 - M, lamp: 87 - M, brolly: 82 - M }[before] : -9; if (before == "pail" && i) pipe(SUN, "#fff3b0", x0, 131.4, 0, 138.6); pipe(SUN, "#fff3b0", before == "pail" ? 0 : x0, 138.6, to, 138.6); leg(to - 5, 140); if (before == "pail" && i) leg(70 - M, 134); };
    const shelf = (x) => { R(CREAM, x, 103, 36, 2.2); P(WOOD, x + 4, 105, x + 7, 105, x + 4, 110); P(WOOD, x + 29, 105, x + 32, 105, x + 29, 110); tin(x + 7, 103, 8, 9, CORAL); tin(x + 16.5, 103, 7, 7, TEAL); R(MINT, x + 23, 93, 3, 10); R(SUN, x + 26.2, 91.5, 2.6, 11.5); P(INK, x + 29.2, 103, x + 32, 92.5, x + 34.4, 93.2, x + 31.8, 103); };
    const tools = (x) => { R(CREAM, x, 77, 30, 1.8); for (const q of [4, 15, 25]) R(INK, x + q - .5, 78, 1, 3);
      R(WOOD, x + 3, 80, 2.2, 15); P(INK, x - .5, 79.5, x + 8, 79.5, x + 8, 83, x + 1.5, 83.6);
      P(CORAL, x + 11.5, 80, x + 18.5, 80, x + 18, 86, x + 12, 86); P("#dcebe5", x + 12, 86, x + 18, 86, x + 16.6, 104, x + 14.6, 104);
      R(SUN, x + 24, 80, 2, 11); R("#dcebe5", x + 23, 90.5, 4, 2.4); P(INK, x + 23, 93, x + 27, 93, x + 26.4, 98, x + 25, 99.6, x + 23.6, 98); };
    if (kind == "pail") { tools(65); L(CORAL, 2.4, 51, 107, 51, 149); L(CORAL, 2, 44, 149, 51, 140, 58, 149); tin(13, 150, 13, 12, SUN); tin(27.5, 150, 13, 12, CORAL); }
    if (kind == "wheel") { lo(19); L(CORAL, 2.6, 36, 149.4, 49, 110, 62, 149.4); L(CORAL, 1.6, 41, 134, 57, 134); R(CREAM, 67, 139, 14, 11); if (!sh) { R("rgba(90,40,40,.18)", 78, 139, 3, 11); for (let j = 0; j < 4; j++) R(TEAL, 74 + j * 1.3, 142, .6, 5); } P(CORAL, 86, 140, 97, 140, 95.4, 150, 87.6, 150); R("#ff7a5e", 85.4, 138.6, 12.2, 2.4); }
    if (kind == "lamp") { C("#fffaf0", 79, 87, 9.8); if (!sh) { c.strokeStyle = INK; c.lineWidth = 1.7; c.beginPath(); c.arc(79, 87, 9.6, 0, TAU); c.stroke(); for (let j = 0; j < 12; j++) at(79, 87, j * TAU / 12, () => R(INK, -.35, -7.9, .7, j % 3 ? 1.1 : 2)); }
      for (const [x, y] of [[50, 128], [62, 138], [74, 148]]) { R(WOOD, x, y, 12, 150 - y); if (!sh) { R("#ffd596", x, y, 12, 1.2); for (let q = y + 5; q < 149; q += 5) R("rgba(110,50,30,.35)", x, q, 12, .8); R("rgba(110,50,30,.22)", x + 10, y, 2, 150 - y); } }
      R(CORAL, 16, 147, 16, 3); C(CORAL, 24, 147, 5, 2.4); }
    if (kind == "chair") { lo(17); shelf(3); tin(25, 150, 13, 6.6, CORAL); R(CREAM, 18, 142.6, 14, 1.8); }
    if (kind == "brolly") { tools(66); L(CREAM, 1.8, 50, 100, 50, 145); tin(50, 150, 14, 11, TEAL); tin(18, 150, 13, 12, CORAL); tin(18, 138, 11, 9, SUN); }
    if (kind == "plank") { lo(14); shelf(6); C(CREAM, 48, 142.4, 7.6); if (!sh) { C(CORAL, 48, 142.4, 5.2); C(INK, 48, 142.4, 2.4); } }
  };
  // hop of a thing struck at beat h: a squash, a jump, a small jump, then little skips that grow with the song
  const hop = (f, h, p) => { const q = mod4(f - h), s = (a, b) => Math.sin(3.1416 * cl((q - a) / b)); return { y: 5.5 * s(.1, .55) + 2 * s(.65, .35) + (q > 1 ? 2.6 * p * Math.sin(3.1416 * (q % 1)) : 0), sq: 1 - .22 * s(0, .16), r: .16 * s(.1, .9) }; };
  const ring = (f, h, w, d) => { const q = mod4(f - h); return Math.sin(q * w) * Math.exp(-q * d); };
  const bottle = (a, x, y, h) => at(x, y - h.y, h.r, () => { F(a); c.beginPath(); c.moveTo(-4.2, 0); c.lineTo(-4.2, -10); c.quadraticCurveTo(-4.2, -14, -1.7, -15.6); c.lineTo(-1.7, -18); c.lineTo(1.7, -18); c.lineTo(1.7, -15.6); c.quadraticCurveTo(4.2, -14, 4.2, -10); c.lineTo(4.2, 0); c.fill(); R(CORAL, -2.4, -20, 4.8, 2.8); if (!sh) { R("rgba(255,255,255,.75)", -3, -10.5, 1.1, 8.5); R("rgba(10,60,80,.2)", 2.4, -11, 1.8, 11); R("rgba(255,255,255,.5)", -4.2, -7.5, 8.4, 3); } }, h.sq);

  const moving = (S, kind, i, X, p) => {
    const f = mod4(X - 2 * i), { M, seq } = S, before = seq[(i + seq.length - 1) % seq.length];
    if (HI[kind]) { const x0 = i && before == "wheel" ? 78 - M : 85 - M, x1 = HI[kind], w = 1.7 * ring(f, 3.85, 4.4, .8); at(w, 0, 0, () => { for (const x of [x0 + 5, x1 - 5]) L(CREAM, .8, x - w, -30, x, 91); pipe(TEAL, MINT, x0, 90.9, x1, 92.5); for (const x of [x0 + 5, x1 - 5]) R(CORAL, x - 1.2, 88.4, 2.4, 6); }); }
    if (i >= S.n) return;
    const on = f < 2 ? ballAt(kind, f, M) : null, roll = on ? (i * M + on[0]) / 4.6 : 0;
    if (kind == "wheel") { L(sh || INK, .8, 50, 106, 75, 140); L(sh || INK, .8, 47, 113, 72, 146); const s = spin(f), T = (a, r) => [49 + r * Math.cos(a), 110 + r * Math.sin(a)]; c.beginPath(); c.arc(49, 110, 30, 0, TAU); c.strokeStyle = sh || INK; c.lineWidth = 3.4; c.stroke(); if (!sh) { c.beginPath(); c.arc(49, 110, 27.6, 0, TAU); c.strokeStyle = CREAM; c.lineWidth = 1.4; c.stroke(); c.beginPath(); c.arc(49, 110, 30.6, 3.3, 4.9); c.strokeStyle = "#4fa8a4"; c.lineWidth = .9; c.stroke(); }
      c.strokeStyle = sh || CREAM; c.lineWidth = .55; c.beginPath(); for (let j = 0; j < 18; j++) { const a = s + j * TAU / 18, q = T(a, 27.6), z = T(a + (j % 2 ? .9 : -.9), 3); c.moveTo(q[0], q[1]); c.lineTo(z[0], z[1]); } c.stroke(); C(CORAL, 49, 110, 4.4); if (!sh) C(CREAM, 49, 110, 1.6); C(CORAL, 73.6, 143.2, 3.6); }
    if (kind == "chair") { const r = .17 * ring(f, 1, 5, .95); at(58 + r * 40, 110, r, () => {
        L("#a8432f", 1.8, -3, 16, -4.6, 36); L("#a8432f", 1.8, 16, 16, 17.6, 34); L("#a8432f", 2, 15.5, 16, 20, -10);
        for (const y of [-8, -1.5, 5]) L(CREAM, 2.4, 14.6 - y * .17, y + 2, 18.4 - y * .17, y);
        c.strokeStyle = sh || INK; c.lineWidth = 2.4; c.beginPath(); c.arc(0, 0, 38.8, 1.03, 2.12); c.stroke();
        L(CORAL, 2.2, -10, 20, -12, 36.6); L(CORAL, 2.2, 9.5, 20, 11.6, 36.6); L(CORAL, 2.4, 9.6, 19, 14.6, -7.6); P(CORAL, -13, 20.6, 11, 20.6, 17, 17.6, -7, 17.6); P(SUN, -11, 19.6, 9, 19.6, 14, 17.4, -6, 17.4); R("#c93a30", -13, 20.4, 24, 1.8); }); }
    if (kind == "lamp") { const q = f - .95, d = f < .6 ? 0 : q < 0 ? ez((f - .6) / .35) : Math.exp(-1.5 * q) * Math.cos(6.3 * q), y = 97 + 6 * d; L(CORAL, 2.2, 24, 146, 11 - d, 119 + d, 33, y - 1); C(CREAM, 11 - d, 119 + d, 2.3); at(34, y, .1 + .34 * d, () => { C("#fff0a8", 0, 6, 4.4, 3.6); P(INK, -5, -5, 5, -5, 11.4, 6, -11.4, 6); if (!sh) { P("#4fa8a4", -4.4, -4.6, -2.6, -4.6, -7.6, 5.4, -10.2, 5.4); R(CORAL, -5.4, -5.8, 10.8, 1.8); } }); }
    if (kind == "brolly") { const d = Math.max(0, ring(f, .75, 4.5, 1.6)) * 3, tw = 1.5708 * ez((f - .75) / 1.4); at(50, 100 + d, .05 * ring(f, .75, 4.5, 1), () => { R(CREAM, -.7, -4, 1.4, 5); for (let j = 0; j < 8; j++) { const a = tw + j * .7854 - 3.1416, b = a + .7854; if (Math.cos(a) <= 0 && Math.cos(b) <= 0) continue; const e = (z) => 28 * (Math.cos(z) > 0 ? Math.sin(z) : Math.sin(z) > 0 ? 1 : -1), x = e(a), z = e(b); F(j % 2 ? CREAM : CORAL); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(x * .82, 1, x, 14); c.quadraticCurveTo((x + z) / 2, 11, z, 14); c.quadraticCurveTo(z * .82, 1, 0, 0); c.fill(); } }); }
    if (kind == "plank") { const back = ez((f - 2.7) / .9), a = f < 1 ? .2 : .2 - .4 * cl((f - 1) / .1) + .4 * back, up = f < .7 ? 0 : f < 1 ? (f - .7) / .3 : 1, y = f < 1 ? 111 + 23.6 * up * up : f < 1.1 ? 134.6 + 96 * (f - 1) : 144.2 - 33.2 * ez((f - 2.1) / 1.5);
      at(48, 134, -a, () => { R(SUN, -29, -1.2, 58, 2.8); if (!sh) R("#fff3b0", -29, -1.2, 58, .8); }); L(CREAM, .8, 72, -30, 72, y - 24); const k0 = y - 8; c.strokeStyle = sh || INK; c.lineWidth = 1.5; c.beginPath(); c.arc(72, k0 - 9, 6, 3.3, 6.12); c.stroke(); P(TEAL, 63, k0 - 4, 57, k0 - 9, 58.6, k0 - 10, 65, k0 - 7); P(TEAL, 66, k0 - 9.4, 78, k0 - 9.4, 81, k0, 63, k0); R(INK, 67, k0 - 10.6, 10, 1.6); C(CORAL, 72, k0 - 11.6, 1.6); if (!sh) P(MINT, 67, k0 - 8.6, 68.4, k0 - 8.6, 66.4, k0 - 1, 64.6, k0 - 1); }
    if (on) { if (!sh) for (const q of [.13, .065]) if (f > q) { const b = ballAt(kind, f - q, M); C("rgba(255,250,240," + (.3 - q).toFixed(2) + ")", b[0], b[1], 4.2); } ball(on[0], on[1], roll); }
    if (kind == "pail") { const a = 1.95 * (ez((f - 1.05) / .3) - ez((f - 1.75) / .5)) + (f > 2.2 ? .2 * ring(f, 2.2, 7, 1.6) : 0), h = hop(f, 1, p); at(51, 105 + (f > 1 && f < 1.05 ? 1 : 0), a, () => { P(SUN, -8.6, -8, 8.6, -8, 6.6, 9, -6.6, 9); if (!sh) { P("#fff3b0", -7, -7, -5, -7, -4, 8.4, -5.4, 8.4); P("rgba(170,70,20,.3)", 5, -7, 8.4, -7, 6.5, 9, 3.8, 9); } if (!sh) { R("#e39a1c", -7.7, -1.6, 15.4, .9); R("#e39a1c", -7.1, 4.4, 14.2, .9); } R(CREAM, -9.4, -9.4, 18.8, 2.2); c.strokeStyle = sh || INK; c.lineWidth = 1.1; c.beginPath(); c.arc(0, -7.6, 8.4, .1, 3.04); c.stroke(); }); at(20, 137.2 - h.y, h.r, () => tin(0, 0, 13, 11, MINT), h.sq); }
    if (kind == "wheel") { const s = spin(f); for (let j = 0; j < 6; j++) { const a = 2.3562 + s + j * TAU / 6, x = 49 + 33 * Math.cos(a), y = 110 + 33 * Math.sin(a); F(j % 2 ? SUN : CREAM); c.beginPath(); c.arc(x, y + .8, 5.8, 0, 3.1416); c.fill(); if (!sh) R(j % 2 ? "#fff3b0" : "#ffffff", x - 5.8, y + .4, 11.6, 1); }
      for (let j = 0; j < 7; j++) { const a = -1.5708 + (j - 3) * .42 + .07 * Math.sin(X * 1.5708 + j), l = 23 - Math.abs(j - 3) * 2.6, x = 91.5 + Math.cos(a) * l, y = 139 + Math.sin(a) * l; F(j % 2 ? INK : "#1c8f80"); c.beginPath(); c.moveTo(91.5, 139); c.quadraticCurveTo((91.5 + x) / 2 - 3.4, (139 + y) / 2, x, y); c.quadraticCurveTo((91.5 + x) / 2 + 3.4, (139 + y) / 2, 91.5, 139); c.fill(); } }
    if (kind == "lamp") { bottle(MINT, 56, 128, hop(f, 1.25, p)); bottle(CREAM, 68, 138, hop(f, 1.5, p)); bottle(SUN, 80, 148, hop(f, 1.75, p)); const h = 10 + 5 * p; if (!sh) { at(79, 87, h * TAU / 12, () => R(INK, -.8, -5, 1.6, 6)); at(79, 87, h * TAU, () => R(INK, -.5, -7.4, 1, 8.6)); C(CORAL, 79, 87, 1.4); } }
    if (kind == "chair") { [CORAL, SUN, MINT, CREAM].forEach((a, j) => { const x = 82.4 + j * 3.3, y = 133 - (j * 5) % 4 - (3 + 5 * p) * Math.abs(Math.sin(3.1416 * (X * .5 + j * .25))); R(a, x - 1.2, y, 2.4, 16); P("#ffe0ae", x - 1.2, y, x, y - 4, x + 1.2, y); if (!sh) P(INK, x - .4, y - 2.7, x, y - 4, x + .4, y - 2.7); }); tin(87.4, 150, 14, 12, TEAL); }
  };

  SC["cant-stop"] = { cd: "red-hot-chili-peppers-by-the-way", song: /^can['\u2019]?t stop/i,
    back(g, W, H, u, k) {
      const S = setup(W, H, u), r = k.rng(91), { n, M, len } = S; sh = null;
      g.fillStyle = "#f29446"; g.fillRect(0, 0, W, H); g.save(); enter(g, S);
      let q = g.createLinearGradient(0, 50, 0, 124); q.addColorStop(0, "#e67f34"); q.addColorStop(1, "#ffb566"); g.fillStyle = q; g.fillRect(0, -60, len, 184);
      for (let i = 0; i < len / 3; i++) { g.fillStyle = r() < .5 ? "rgba(255,226,170,.16)" : "rgba(190,80,30,.09)"; g.fillRect(r() * len, 50 + r() * 72, 1 + r() * 5, .6); }
      // panelling, rail, skirting, boards
      q = g.createLinearGradient(0, 124, 0, 146); q.addColorStop(0, "#1b8f8c"); q.addColorStop(1, "#27a39b"); g.fillStyle = q; g.fillRect(0, 122, len, 24);
      for (let x = 4; x < len; x += 8.2) { R("rgba(8,62,72,.42)", x, 124, .8, 18); R("rgba(190,255,235,.28)", x + .8, 124, .6, 18); }
      R("rgba(8,62,72,.35)", 0, 124, len, 2); R(CREAM, 0, 121, len, 3); R("rgba(150,80,50,.28)", 0, 123.2, len, .8); R(CREAM, 0, 141.4, len, 4.6); R("rgba(150,80,50,.22)", 0, 142.8, len, .6);
      q = g.createLinearGradient(0, 146, 0, 182); q.addColorStop(0, "#f7c987"); q.addColorStop(.6, "#e79f5a"); q.addColorStop(1, "#a85a35"); g.fillStyle = q; g.fillRect(0, 146, len, 60); R("rgba(120,50,30,.3)", 0, 146, len, 1);
      for (const [y, h] of [[149.4, .5], [154, .6], [160, .7], [168, .8]]) { R("rgba(130,60,30,.38)", 0, y, len, h); for (let x = r() * 60; x < len; x += 50 + r() * 60) R("rgba(130,60,30,.38)", x, y - (y - 146) * .3, .7, (y - 146) * .3); }
      // crisp shadows of the machine, all thrown right and down
      const all = () => { for (let i = 0; i < n; i++) { g2.save(); g2.translate(i * M, 0); fixed(S, S.seq[i], i); g2.restore(); } }, z = Math.max(1, g.getTransform().a / S.s), cv = document.createElement("canvas"); cv.width = W * z; cv.height = H * z; let g2 = cv.getContext("2d"); g2.scale(z, z); enter(g2, S); sh = "#6a2438"; g2.translate(5, 4); all(); sh = null; c = g;
      g.save(); g.scale(1 / S.s, 1 / S.s); g.translate(0, -S.oy); g.globalAlpha = .32; g.drawImage(cv, 0, 0, W, H); g.restore();
      g2 = g; all();
      // the glass pipe that brings the ball back
      R("rgba(90,35,40,.3)", 0, 169, len, 2.4); R("#1f8d8b", 0, 157, len, 12.4); R("#56bdb1", 0, 157, len, 5); R("#38a59d", 0, 162, len, 3); R("rgba(255,255,255,.8)", 0, 158, len, 1); R("rgba(10,60,72,.55)", 0, 168.4, len, 1);
      for (let x = M * .5; x < len; x += M) { R(CORAL, x - 3, 155.8, 6, 14.8); R("#ff8a6e", x - 3, 156.6, 6, 1.4); R("rgba(90,10,40,.25)", x + 1.4, 155.8, 1.6, 14.8); }
      g.restore();
    },
    move(g, W, H, u, k, t, p) {
      const S = setup(W, H, u), { n, M, len, seq } = S, X = t * BPM / 60; p = cl(p); g.save(); enter(g, S);
      // morning sun through a tall window behind us: the light walks along the wall and turns golden
      sh = null; g.fillStyle = k.mix("#fff6cc", "#ffd978", p, .27);
      for (let x = -150 + 95 * p; x < len; x += 214) for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const a = x + i * 25, y = 16 + j * 36, h = 33.4, s = (y - 52) * .62; g.beginPath(); g.moveTo(a + s, y); g.lineTo(a + 22 + s, y); g.lineTo(a + 22 + s + h * .62, y + h); g.lineTo(a + s + h * .62, y + h); g.fill(); }
      const each = () => { for (let i = 0; i <= n; i++) { g.save(); g.translate(i * M, 0); moving(S, seq[i % seq.length], i, X, p); g.restore(); } };
      sh = "rgba(106,36,56,.25)"; g.save(); g.translate(5, 4); each(); g.restore(); sh = null; each();
      const m = Math.max(2, Math.round(n / 2)), f = mod4(X - 2 * n - .3) / 4; for (let j = 0; j < m; j++) { const x = len * (1.03 - 1.06 * (f + j) / m); ball(x, 163.4, x / 4.6); }
      for (let x = M * .5; x < len; x += M) { R(CORAL, x - 3, 158, 6, 10.4); R("#cf4038", x + 1.4, 158, 1.6, 10.4); } R("rgba(255,255,255,.35)", 0, 159.4, len, 1.2);
      g.fillStyle = k.col("#ff7a28", .13 * p); g.fillRect(0, -60, len, 260); g.restore();
    } };
}
{
  // a river city before dawn that the mist takes away. All lengths are in units of u: the scene scales the canvas first
  let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const lin = (g, x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach((s) => q.addColorStop(s[0], s[1])); return q; };
  const HALF = 47;                                                         // half the width of the river mouth where the bridge stands
  const sc = (d) => .3 + .7 * (1 - Math.exp(-Math.max(0, d - HALF) / 92));  // size of the banks: small at the bridge, full size where they come near
  const poly = (g, a) => { g.beginPath(); a.forEach((v, i) => i ? g.lineTo(v[0], v[1]) : g.moveTo(v[0], v[1])); g.fill(); };

  // one bank: a terrace of brick houses on a stone quay. side -1 goes left from the river mouth, 1 goes right
  const terrace = (g, k, s, side) => {
    const { w, hy, cx } = s, r = k.rng(side < 0 ? 77 : 41), X = (d) => cx + side * d, P = (d, v) => [X(d), hy - v * sc(d)];
    const quad = (d0, d1, a, b, c) => { g.fillStyle = c; poly(g, [P(d0, a), P(d1, a), P(d1, b), P(d0, b)]); };
    const brick = ["#5b4c49", "#4b4a4a", "#6a5751", "#54504c", "#64605a", "#4d4442", "#6d5d53"], shop = ["#2f4a47", "#38424a", "#4a3a3a", "#2b3d3b", "#55564c"];
    const end = Math.max(cx, w - cx) + 30; let d = HALF + 2, n = 0, last = -1;
    while (d < end) {
      const z = sc(d), bw = (15 + r() * 7) * Math.pow(z, 1.25), d1 = d + bw, H = 25.5 + r() * 7.5, far = 1 - z;
      let bi = Math.floor(r() * brick.length); if (bi === last) bi = (bi + 1) % brick.length; last = bi;
      const air = Math.pow(far, 1.15) * .95, tone = (c) => k.mix(c, "#80928e", air), base = brick[bi];
      // slate roof behind the parapet, and chimneys
      quad(d + bw * .06, d1 - bw * .06, H, H + 2.4, tone("#2e3a3d"));
      for (const f of [.02, .84]) if (r() < .8) { const c0 = d + bw * f, c1 = c0 + bw * .15; quad(c0, c1, H, H + 6.4, tone("#443c3b")); quad(c0 - bw * .015, c1 + bw * .015, H + 5.8, H + 6.6, tone("#6b6660")); for (let i = 0; i < 3; i++) { const e = c0 + bw * (.012 + i * .05); quad(e, e + bw * .028, H + 6.6, H + 8.2, tone("#8a6552")); } }
      // wall, darker upstairs, warm at street level
      const x0 = X(d), x1 = X(d1);
      g.fillStyle = lin(g, 0, hy - H * z, 0, hy + 4 * z, [[0, tone(k ? base : base)], [.55, tone(base)], [1, k.mix(base, "#b8965c", .42 * (1 - air))]]);
      poly(g, [P(d, H), P(d1, H), P(d1, -4), P(d, -4)]);
      // brick courses, a hint
      if (z > .6) { g.globalAlpha = .16; for (let v = 0; v < H - 2; v += 1.5) quad(d, d1, v, v + .4, r() < .5 ? "#1e2020" : "#a08e80"); g.globalAlpha = 1; }
      quad(d, d1, H - 1, H + .5, tone("#8f938b")); quad(d, d1, H - 1.7, H - 1, k.col("#141b1c", .4));   // stone parapet
      quad(side < 0 ? d1 - bw * .035 : d, side < 0 ? d1 : d + bw * .035, -4, H, k.col("#10181a", .4));       // seam between houses
      // sash windows, tall on the first floor and smaller to the top
      const cols = bw / z > 17.5 ? 4 : 3, fl = [[7.6, 5.6], [15, 4.4], [21, 2.9]];
      fl.forEach((f, j) => { if (f[0] + f[1] > H - 2) return; for (let i = 0; i < cols; i++) { const a = d + bw * ((i + .5) / cols - .3 / cols), b = d + bw * ((i + .5) / cols + .3 / cols), on = r() < .085;
        quad(a - bw * .01, b + bw * .01, f[0] - .7, f[0], tone("#a3a59b")); quad(a, b, f[0], f[0] + f[1], on ? k.mix("#f1c878", "#9fae9f", air) : tone("#1d2a2e"));
        if (z > .5) { quad(a, b, f[0] + f[1] * .5 - .18, f[0] + f[1] * .5 + .18, tone(on ? "#8b6b42" : "#8d978f")); quad((a + b) / 2 - bw * .006, (a + b) / 2 + bw * .006, f[0], f[0] + f[1], tone(on ? "#8b6b42" : "#77837d")); if (!on) quad(a, b, f[0] + f[1] * .55, f[0] + f[1] * .92, k.col("#93aca7", .18 + r() * .2)); }
        quad(a - bw * .012, b + bw * .012, f[0] + f[1], f[0] + f[1] + .8, tone("#7d706a")); } });
      // street level: shopfront, or a door under a fanlight
      if (r() < .5) { const c = shop[Math.floor(r() * shop.length)]; quad(d + bw * .05, d1 - bw * .05, -4, 5.2, tone(c)); quad(d + bw * .03, d1 - bw * .03, 4.4, 5.8, tone("#8b8c7f")); quad(d + bw * .12, d + bw * .56, -2, 3.6, r() < .3 ? k.mix("#d9ae66", "#9fae9f", air) : tone("#17211f")); quad(d + bw * .66, d + bw * .86, -4, 3.6, tone("#1a2322")); }
      else { quad(d + bw * .1, d + bw * .34, -4, 4.6, tone("#a8a598")); quad(d + bw * .135, d + bw * .305, -4, 2.4, tone(["#7a3a34", "#2f5a55", "#33465a", "#8a7a3c"][n % 4])); quad(d + bw * .135, d + bw * .305, 2.8, 4.1, k.mix("#f0cc84", "#9fae9f", air)); for (let i = 1; i < cols; i++) { const a = d + bw * ((i + .5) / cols - .25 / cols); quad(a, a + bw * .5 / cols, -1, 3.8, tone("#1d2a2e")); quad(a, a + bw * .5 / cols, 1.3, 1.6, tone("#8d978f")); } }
      d = d1; n++;
    }
    // quay: pavement edge, parapet, stone wall down to the water
    const step = 4;
    for (let a = HALF - 1; a < end; a += step) { const b = a + step + .3, z = sc(a), air = Math.pow(1 - z, 1.15) * .9, t = (c) => k.mix(c, "#80928e", air);
      quad(a, b, -5.6, -4, t("#8c8a7a")); quad(a, b, -6.4, -5.6, t("#aeb0a2")); quad(a, b, -10.5, -6.4, t(["#54615e", "#4c5856", "#5a6662"][Math.floor(r() * 3)])); quad(a, b, -13.2, -10.5, t(["#33423f", "#2c3b38"][Math.floor(r() * 2)])); g.globalAlpha = .4; quad(a, b, -8.6, -8.3, "#27302f"); if (r() < .6) quad(a + r() * 3, a + r() * 3 + .5, -8.4, -6.5, "#27302f"); g.globalAlpha = 1; }
  };
  const bridge = (g, k, s) => {
    const { hy, cx } = s, top = (x) => hy - 5.4 - 3.4 * (1 - Math.pow((x - cx) / HALF, 2)), wl = hy + 4.4, L = cx - HALF - 3, R = cx + HALF + 3;
    g.fillStyle = lin(g, 0, hy - 9, 0, wl, [[0, "#929f99"], [.45, "#76857f"], [1, "#4d5e5a"]]);
    g.beginPath(); g.moveTo(L, wl); for (let x = L; x <= R; x += 2) g.lineTo(x, top(x)); g.lineTo(R, wl);
    const A = [[-30, 11.5, 6.6], [0, 13.6, 8.6], [30, 11.5, 6.6]];
    A.forEach((a) => { g.moveTo(cx + a[0] + a[1], wl); g.ellipse(cx + a[0], wl, a[1], a[2], 0, 0, Math.PI, true); g.closePath(); });
    g.fill("evenodd");
    A.forEach((a) => { g.strokeStyle = "#a9b3aa"; g.lineWidth = .9; g.beginPath(); g.ellipse(cx + a[0], wl, a[1] + .5, a[2] + .5, 0, Math.PI, 0); g.stroke(); g.strokeStyle = "#3a4a48"; g.lineWidth = .8; g.beginPath(); g.ellipse(cx + a[0], wl, a[1] - .4, a[2] - .4, 0, Math.PI, 0); g.stroke(); g.fillStyle = "#bcc4b9"; g.fillRect(cx + a[0] - .7, wl - a[2] - 1.7, 1.4, 1.8); });
    g.lineWidth = .8; g.strokeStyle = "#b7c1b7"; g.beginPath(); for (let x = L; x <= R; x += 2) g.lineTo(x, top(x)); g.stroke();
    g.lineWidth = .5; g.strokeStyle = "#46565399"; g.beginPath(); for (let x = L; x <= R; x += 2) g.lineTo(x, top(x) + 2.5); g.stroke();
    for (const x of [-15, 15]) { g.fillStyle = "#87958f"; poly(g, [[cx + x - 1.7, wl + .6], [cx + x - 1.2, wl - 5], [cx + x + 1.2, wl - 5], [cx + x + 1.7, wl + .6]]); }
  };
  const city = (g, k, s) => {
    const { hy, cx } = s;
    // far roofs, a green dome and a church spire, all pale with distance
    const r = k.rng(9); g.fillStyle = "#83958f"; for (let x = cx - HALF - 14; x < cx + HALF + 14; ) { const b = 4 + r() * 6, h = 5 + r() * 5; g.fillRect(x, hy - h - 4, b + .3, h + 9); if (r() < .5) g.fillRect(x + 1, hy - h - 6, 1.2, 3); x += b; }
    const dx = cx - 25; g.fillStyle = "#6f8781"; g.fillRect(dx - 9, hy - 13, 18, 14); g.fillRect(dx - 6.6, hy - 21, 13.2, 9); g.beginPath(); g.ellipse(dx, hy - 21, 7.4, 7.6, 0, Math.PI, 0); g.fill(); g.fillRect(dx - 1.2, hy - 31, 2.4, 3.6); g.fillStyle = "#93a69e"; for (let i = -3; i <= 3; i++) g.fillRect(dx + i * 1.9 - .3, hy - 19.8, .6, 6.4); g.fillRect(dx - 7.6, hy - 21.6, 15.2, .8); g.globalAlpha = .5; g.beginPath(); g.ellipse(dx + 2.6, hy - 22, 2, 5.4, .2, Math.PI, 0); g.fill(); g.globalAlpha = 1;
    const sx = cx + 29; g.fillStyle = "#738a85"; g.fillRect(sx - 2.6, hy - 20, 5.2, 20); poly(g, [[sx - 2.8, hy - 20], [sx, hy - 35], [sx + 2.8, hy - 20]]);
    g.fillStyle = "#8b9d97"; g.fillRect(cx - HALF - 6, hy - 2.5, 2 * HALF + 12, 4);
    bridge(g, k, s); terrace(g, k, s, -1); terrace(g, k, s, 1);
    // slim iron lamp posts on the far quays and the bridge
    s.lamps.forEach((l) => { g.fillStyle = l.b ? "#3c4b49" : k.mix("#141d1f", "#80928e", (1 - l.z) * .7); g.fillRect(l.x - .5 * l.z, l.y, l.z, l.f - l.y); g.fillRect(l.x - 1.4 * l.z, l.y + 2 * l.z, 2.8 * l.z, .6 * l.z); g.fillRect(l.x - l.z, l.f - 2 * l.z, 2 * l.z, 2 * l.z); });
  };
  const edgeY = (s, x) => { const d = Math.abs(x - s.cx); return d < HALF ? s.hy + 4.4 : s.hy + 13.2 * sc(d); };

  // the near side: a low granite wall along the water, wet paving, lamps, a bench and a bare tree
  const nearLamp = (g, x, f, top) => {
    g.fillStyle = "rgba(5,10,11,.45)"; g.beginPath(); g.ellipse(x, f, 6, 1.3, 0, 0, 7); g.fill();
    g.fillStyle = "#101a1c"; g.fillRect(x - 3, f - 2, 6, 2.2); g.fillRect(x - 2.2, f - 8, 4.4, 6.4); g.fillRect(x - 2.7, f - 9, 5.4, 1.3); poly(g, [[x - 1.5, f - 9], [x - .85, top + 9], [x + .85, top + 9], [x + 1.5, f - 9]]); g.fillRect(x - 1.7, f - 24, 3.4, 1.1); g.fillRect(x - 1.6, top + 14, 3.2, 1);
    g.fillRect(x - 5.4, top + 11.4, 10.8, .8); g.beginPath(); g.arc(x - 5.4, top + 11.8, .9, 0, 7); g.arc(x + 5.4, top + 11.8, .9, 0, 7); g.fill();
    g.fillStyle = "#56706b"; g.fillRect(x - .85, top + 12, .5, f - top - 22); g.fillStyle = "#101a1c"; poly(g, [[x - 2, top + 9.2], [x - 3.4, top], [x + 3.4, top], [x + 2, top + 9.2]]);
    g.fillStyle = "#fff0b8"; poly(g, [[x - 1.5, top + 8.4], [x - 2.7, top + .8], [x - .3, top + .8], [x - .3, top + 8.4]]); poly(g, [[x + 1.5, top + 8.4], [x + 2.7, top + .8], [x + .3, top + .8], [x + .3, top + 8.4]]);
    g.fillStyle = "#101a1c"; poly(g, [[x - 4, top + .3], [x - 1.4, top - 3], [x + 1.4, top - 3], [x + 4, top + .3]]); g.fillRect(x - .5, top - 5.2, 1, 2.4);
  };
  const tree = (g, k, x, f, dir) => {
    const r = k.rng(23), br = (x0, y0, a, l, t, n) => { const x1 = x0 + Math.cos(a) * l, y1 = y0 + Math.sin(a) * l, b = (r() - .5) * l * .3; g.lineWidth = t; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2 + b, (y0 + y1) / 2 - Math.abs(b) * .4, x1, y1); g.stroke(); if (n) { const m = n > 3 ? 3 : 2; for (let i = 0; i < m; i++) br(x1, y1, a + (i - (m - 1) / 2) * (.55 + r() * .3) + (r() - .5) * .3, l * (.62 + r() * .2), t * .62, n - 1); } };
    g.fillStyle = "rgba(5,10,11,.45)"; g.beginPath(); g.ellipse(x, f, 11, 1.8, 0, 0, 7); g.fill();
    g.strokeStyle = "#0f191b"; g.lineCap = "round"; br(x, f, -Math.PI / 2 + dir * .07, 32, 3.6, 5); g.fillStyle = "#0f191b"; g.beginPath(); g.moveTo(x - 4.4, f + .7); g.quadraticCurveTo(x - 1.9, f - .4, x - 1.8, f - 4); g.lineTo(x + 1.6, f - 4); g.quadraticCurveTo(x + 1.9, f - .4, x + 4.6, f + .7); g.fill(); };
  const bench = (g, x, f) => { g.fillStyle = "rgba(5,10,11,.4)"; g.fillRect(x - 15, f - .6, 30, 1.6); g.fillStyle = "#142022"; for (const a of [-11.5, 10.5]) { g.fillRect(x + a, f - 5, 1.2, 5.2); g.fillRect(x + a - .2, f - 12, 1, 8); } g.fillStyle = "#33443f"; for (const y of [-12, -10, -8]) g.fillRect(x - 14, f + y, 28, 1.3); g.fillStyle = "#53665f"; g.fillRect(x - 14.6, f - 5.6, 29.2, 1.2); g.fillStyle = "#1d2b2b"; g.fillRect(x - 14.6, f - 4.4, 29.2, .8); };
  const near = (g, k, s) => {
    const { w, h, wy } = s, r = k.rng(3), py = wy + 9;
    g.fillStyle = lin(g, 0, py, 0, h, [[0, "#57655f"], [.35, "#3f4d4a"], [1, "#121b1d"]]); g.fillRect(0, py - 1, w, h - py + 1);
    // flagstones running to the river mouth
    g.strokeStyle = "rgba(14,24,25,.55)"; g.lineWidth = .6; const rows = [py, py + 3, py + 7, py + 12.4, py + 20]; g.beginPath();
    rows.forEach((y, i) => { g.moveTo(0, y); g.lineTo(w, y); const y2 = rows[i + 1] || h, vy = s.hy - 30; if (i < 4) for (let x = -400 + (i % 2) * 13; x < w + 400; x += 26) { const f = (y - vy) / (py - vy), f2 = (y2 - vy) / (py - vy), X = (q) => s.cx + (x - s.cx) * q; g.moveTo(X(f), y); g.lineTo(X(f2), y2); } }); g.stroke();
    for (let i = 0; i < w * .8; i++) { const v = r(); g.globalAlpha = .05 + r() * .13; g.fillStyle = r() < .6 ? "#a9bcb2" : "#0f1a1b"; g.fillRect(r() * w, py + 1 + v * 21, 2 + r() * 9 * (.5 + v), .5 + v * .6); } g.globalAlpha = 1;
    // lamp light lying on the wet stone
    s.posts.forEach((x) => { g.save(); g.translate(x, py + 7); g.scale(1, .17); k.glow(g, 0, 0, 66, "#f3cc7a", .62); g.restore(); g.save(); g.beginPath(); g.rect(0, py, w, h); g.clip(); g.translate(x, py + 9); g.scale(.09, 1); k.glow(g, 0, 0, 20, "#ffe2a0", .5); g.restore(); });
    // the wall: blocks, a worn coping catching the light
    g.fillStyle = "rgba(8,14,15,.5)"; g.fillRect(0, py - .4, w, 1.6);
    for (let x = -6; x < w; ) { const b = 11 + r() * 9; g.fillStyle = ["#46544f", "#3f4c49", "#4c5a55"][Math.floor(r() * 3)]; g.fillRect(x, wy + 2, b, 4); x += b; g.fillStyle = "#26312f"; g.fillRect(x - .5, wy + 2, .5, 4); }
    for (let x = -12; x < w; ) { const b = 11 + r() * 9; g.fillStyle = ["#3b4845", "#35423f", "#414e4a"][Math.floor(r() * 3)]; g.fillRect(x, wy + 5.7, b, 3.6); x += b; g.fillStyle = "#222d2b"; g.fillRect(x - .5, wy + 5.7, .5, 3.6); }
    g.fillStyle = "#222d2b"; g.fillRect(0, wy + 5.5, w, .4); g.fillStyle = "#75857d"; g.fillRect(0, wy, w, 2.2); g.fillStyle = "#a3b1a6"; g.fillRect(0, wy - .3, w, .7); g.fillStyle = "#28332f"; g.fillRect(0, wy + 2.1, w, .5); for (let x = 9; x < w; x += 23 + r() * 8) { g.fillStyle = "#4a5853"; g.fillRect(x, wy - .2, .5, 2.4); }
    g.save(); g.beginPath(); g.rect(0, wy - .3, w, 9.4); g.clip(); s.posts.forEach((x) => { g.save(); g.translate(x, wy + 3); g.scale(1, .3); k.glow(g, 0, 0, 52, "#f0c574", .42); g.restore(); }); g.restore();
    s.benches.forEach((x) => bench(g, x, py + 3.6)); s.posts.forEach((x) => nearLamp(g, x, py + 3.4, s.lt));
    tree(g, k, w - 13, py + 9, -1); if (w > 600) tree(g, k, 22, py + 10, 1);
  };

  // the walker, seen from the side and facing right, feet at 0,0. ph is a whole stride 0..1, m how much he is walking (0 stands still), rl and rr the lamp light on his back and front
  const walker = (g, ph, m, rl, rr) => {
    const a = ph * Math.PI * 2, bob = Math.abs(Math.cos(a)) * .5 * m, leg = (o, c) => { const sw = Math.sin(a + o) * .42 * m + (o ? .05 : -.05) * (1 - m), lift = Math.max(0, Math.cos(a + o)) * .55 * m, hx = 0, hyy = -12 + bob, kx = hx + Math.sin(sw + lift * .55) * 6, ky = hyy + Math.cos(sw + lift * .55) * 6, fx = kx + Math.sin(sw - lift) * 5.4, fy = Math.min(-.5, ky + Math.cos(sw - lift) * 5.4); g.strokeStyle = c; g.lineCap = "round"; g.lineJoin = "round"; g.lineWidth = 2.1; g.beginPath(); g.moveTo(hx, hyy); g.lineTo(kx, ky); g.lineTo(fx, fy); g.stroke(); g.lineWidth = 1.5; g.beginPath(); g.moveTo(fx - .4, fy); g.lineTo(fx + 1.9, fy + .05); g.stroke(); };
    leg(Math.PI, "#0d1517"); leg(0, "#131d20"); const sway = Math.sin(a * 2) * .5 * m; g.translate(0, bob);
    g.fillStyle = "#1c292c"; g.beginPath(); g.moveTo(-1.6, -22.6); g.quadraticCurveTo(-3.4, -21.6, -3.3, -17); g.quadraticCurveTo(-3.4, -11, -4.4 - sway, -6.4); g.quadraticCurveTo(-.4, -5.4, 3.6 + sway * .6, -6.8); g.quadraticCurveTo(3, -12, 2.9, -17); g.quadraticCurveTo(3, -21.4, 1.4, -22.6); g.fill();
    g.strokeStyle = "#101a1c"; g.lineWidth = .5; g.beginPath(); g.moveTo(-.9, -12); g.lineTo(-1.4 - sway * .5, -6.2); g.stroke();
    g.strokeStyle = "#26363a"; g.lineWidth = 2; g.beginPath(); g.moveTo(-.3, -20.6); g.quadraticCurveTo(-1.6, -17, -.6, -14.6); g.lineTo(1.7, -12.9); g.stroke();
    g.strokeStyle = "#d8b36c"; g.lineWidth = .55;
    if (rr > .01) { g.globalAlpha = rr; g.beginPath(); g.moveTo(1.7, -22.3); g.quadraticCurveTo(3.1, -21, 3, -17); g.quadraticCurveTo(3.1, -12, 3.6 + sway * .6, -7); g.stroke(); }
    if (rl > .01) { g.globalAlpha = rl; g.beginPath(); g.moveTo(-1.8, -22.2); g.quadraticCurveTo(-3.3, -21.4, -3.2, -17); g.quadraticCurveTo(-3.3, -11, -4.2 - sway, -6.7); g.stroke(); } g.globalAlpha = 1;
    g.fillStyle = "#5f8a80"; g.beginPath(); g.ellipse(0, -22.7, 2, 1.15, 0, 0, 7); g.fill(); g.fillStyle = "#1a2325"; g.beginPath(); g.ellipse(.25, -25.4, 1.95, 2.35, 0, 0, 7); g.fill(); g.strokeStyle = "#d8b36c"; g.lineWidth = .45; if (rr > .01) { g.globalAlpha = rr; g.beginPath(); g.arc(.3, -25.4, 1.95, -1.1, .7); g.stroke(); } if (rl > .01) { g.globalAlpha = rl; g.beginPath(); g.arc(.2, -25.4, 1.95, 2.4, 4.2); g.stroke(); } g.globalAlpha = 1;
  };

  // seamless strip of mist: thin and torn at the top, thick below, soft at the bottom
  const TW = 460, TH = 100;
  const mist = (k, q, seed, lo, hi) => make(TW, TH, q, (g) => {
    const r = k.rng(seed), puff = (x, y, rx, ry, c, a) => { for (const o of [-TW, 0, TW]) if (x + o + rx > 0 && x + o - rx < TW) { g.save(); g.translate(x + o, y); g.scale(1, ry / rx); k.glow(g, 0, 0, rx, c, a, false); g.restore(); } };
    for (let i = 0; i < 46; i++) { const x = r() * TW, v = r(); puff(x, 34 + v * 40, 40 + r() * 46, 11 + r() * 9, k.mix(lo, hi, .3) && (r() < .6 ? lo : hi), .55); }
    for (let i = 0; i < 40; i++) { const x = r() * TW, y = 14 + r() * r() * 34 + Math.sin(x / TW * Math.PI * 4 + seed) * 6; puff(x, y, 16 + r() * 40, 3 + r() * 5, hi, .4); }
    g.globalCompositeOperation = "destination-out"; g.fillStyle = lin(g, 0, 60, 0, TH, [[0, "rgba(0,0,0,0)"], [1, "#000"]]); g.fillRect(0, 60, TW, 40); g.fillStyle = lin(g, 0, 0, 0, 14, [[0, "#000"], [1, "rgba(0,0,0,0)"]]); g.fillRect(0, 0, TW, 14); });

  const get = (W, H, u, k) => {
    if (S && S.W === W && S.H === H && S.u === u) return S;
    const w = W / u, h = H / u, hy = h - 74, wy = h - 31, cx = Math.round(w * (w > 600 ? .495 : .66)), s = { W, H, u, w, h, hy, wy, cx, lt: h - 88 }; S = s;
    const q = u > 1.2 ? 2.7 : 3, r = k.rng(12);
    s.wx = w * (w > 600 ? .335 : .27); s.posts = []; const gap = w > 600 ? 205 : 230, p0 = s.wx + 27; for (let x = p0 - gap * 3; x < w + 20; x += gap) if (x > 40 && x < w - 40) s.posts.push(x);
    s.benches = [p0 + 78]; if (w > 600) s.benches.push(p0 + 78 + 2 * gap, p0 - 104);
    s.lamps = []; for (const d of [-22, 0, 22]) { const y = hy - 5.4 - 3.4 * (1 - d * d / HALF / HALF); s.lamps.push({ x: cx + d, y: y - 6, f: y, z: .5, b: 1 }); }
    for (const side of [-1, 1]) for (let d = HALF + 7; d < w; ) { const z = sc(d), x = cx + side * d; if (x > -20 && x < w + 20) s.lamps.push({ x, y: hy - 10 * z, f: hy + 4.6 * z, z }); d += 50 * z; }
    s.lamps.forEach((l) => { l.e = edgeY(s, l.x); l.o = r() * 9; });
    s.city = make(w, hy + 20, q, (g) => city(g, k, s)); s.near = make(w, h - s.lt + 40, q, (g) => { g.translate(0, 40 - s.lt); near(g, k, s); });
    s.fog = [mist(k, u, 4, "#8ba09a", "#b9c8c1"), mist(k, u, 15, "#9cb0a9", "#cfdad2"), mist(k, u, 28, "#a9bab2", "#dfe7df")];
    s.man = make(24, 32, 4.5, () => {});   // one small canvas the walker is redrawn on, so that he fades as one piece
    // the same city and quay as flat shapes in haze: what is left of them late in the song
    const flat = (c, y, hh, st) => make(w, hh, 1.2 * u, (g) => { g.drawImage(c, 0, 0, w, hh); g.globalCompositeOperation = "source-atop"; g.fillStyle = lin(g, 0, 0, 0, hh, st); g.fillRect(0, 0, w, hh); });
    s.cityF = flat(s.city, 0, hy + 20, [[0, "#5f7a76"], [(hy - 26) / (hy + 20), "#5f7a76"], [1, "#8ba39a"]]);
    { const g = s.cityF.getContext("2d"), wl = hy + 4.4; for (const a of [[-30, 11.1, 6.2], [0, 13.2, 8.2], [30, 11.1, 6.2]]) { g.fillStyle = "#cbd7c9"; g.beginPath(); g.ellipse(cx + a[0], wl, a[1], a[2], 0, Math.PI, 0); g.fill(); g.strokeStyle = "#56706b"; g.lineWidth = .7; g.beginPath(); g.ellipse(cx + a[0], wl, a[1], a[2], 0, Math.PI, 0); g.stroke(); } }
    s.nearF = flat(s.near, 0, h - s.lt + 40, [[0, "#6f8a84"], [.6, "#7d968e"], [1, "#6d877f"]]);
    const gl = (c, a) => make(64, 64, 2, (g) => k.glow(g, 32, 32, 32, c, a, false));
    s.gold = gl("#f7cf80", .85); s.pale = gl("#e8efe6", .8); s.core = gl("#fff3c8", 1);
    return s;
  };

  SC["disappear"] = { cd: "radiohead-kid-a", song: /^how to disappear/i,
    back(g, W, H, u, k) {
      const s = get(W, H, u, k), { w, h, hy, cx } = s, r = k.rng(6); g.scale(u, u);
      k.sky(g, w, h, [[0, "#1a2528"], [(hy - 48) / h, "#31434a"], [(hy - 26) / h, "#526a6b"], [(hy - 8) / h, "#8a9f98"], [hy / h, "#a4b5a9"], [1, "#a4b5a9"]]);
      // long flat clouds, lit from behind the bridge where day will come
      for (let i = 0; i < 26 + w / 14; i++) { const x = r() * w, y = hy - 22 - r() * 46; g.save(); g.translate(x, y); g.scale(1, .075 + r() * .05); k.glow(g, 0, 0, 34 + r() * 60, r() < .5 ? "#8ea39f" : "#22323a", .34, false); g.restore(); }
      g.save(); g.translate(cx, hy - 5); g.scale(1.7, .62); k.glow(g, 0, 0, 82, "#e9e7c4", .5); g.restore();
      g.drawImage(s.city, 0, 0, w, hy + 20);
      // water, then the city upside down in it, column by column from each point of the quay
      g.fillStyle = lin(g, 0, hy + 4, 0, h, [[0, "#93a79c"], [.18, "#6d8a82"], [.42, "#43625d"], [1, "#1f3534"]]); g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w + 2; x += 2) g.lineTo(x, edgeY(s, x)); g.lineTo(w + 2, h); g.fill();
      const q = s.city.width / w; g.save(); g.scale(1, -1); g.globalAlpha = .42; for (let x = 0; x < w; x += 2) { const e = edgeY(s, x), z = Math.abs(x - cx) < HALF ? .55 : sc(Math.abs(x - cx)), up = Math.min(e, 46 * z), j = Math.sin(x * 1.7) * .6; g.drawImage(s.city, x * q, (e - up) * q, 2 * q, up * q, x, -e - up * .72 - j, 2.05, up * .72 + j); } g.restore();
      g.save(); g.beginPath(); g.rect(0, hy + 4.4, w, h); g.clip(); g.translate(cx, hy + 5); g.scale(.62, .5); k.glow(g, 0, 0, 80, "#e6e8cc", .42); g.restore();
      g.fillStyle = "rgba(20,34,34,.55)"; for (let x = 0; x < w; x += 2) { const d = Math.abs(x - cx); if (d > HALF) g.fillRect(x, edgeY(s, x) - .2, 2.05, 1.1); }
      for (let i = 0; i < w * 1.5; i++) { const x = r() * w, v = Math.pow(r(), 1.3), e = edgeY(s, x) + 1, y = e + v * (s.wy - e), z = .35 + (y - hy) / 40; g.globalAlpha = .07 + r() * .2; g.fillStyle = r() < .5 ? "#b9cbbd" : "#1d3533"; g.fillRect(x, y, (3 + r() * 13) * z, .35 + z * .35); } g.globalAlpha = 1;
    },
    move(g, W, H, u, k, t, p) {
      const s = get(W, H, u, k), { w, h, hy, wy, cx } = s, E = (a, b) => k.ease((p - a) / (b - a)), cl = (x) => k.cl(x, 0, 1), sin = Math.sin; g.save(); g.scale(u, u); const dpx = g.getTransform().a || 2 * u;
      const eF = E(0, .82), eR = E(.08, .85), eV = E(.42, .94), eN = E(.5, 1);
      const spr = (c, x, y, rw, rh, a) => { if (a > .003) { g.globalAlpha = cl(a); g.drawImage(c, x - rw, y - rh, rw * 2, rh * 2); } };
      const strip = (c, top, hh, v, a) => { if (a <= .003) return; g.globalAlpha = cl(a); const n = Math.round(TW * dpx) / dpx; let x = Math.round(((t * v) % n) * dpx) / dpx; if (x > 0) x -= n; for (; x < w; x += n) g.drawImage(c, x, top, n, hh); };
      // the day behind the mist
      if (eV > 0) { g.globalAlpha = cl(eV * .74); g.fillStyle = lin(g, 0, 0, 0, h, [[0, "rgba(60,78,80,.6)"], [(hy - 46) / h, "rgba(104,126,124,.86)"], [(hy - 14) / h, "rgba(168,186,177,.95)"], [(hy + 8) / h, "rgba(194,206,194,.97)"], [(hy + 17) / h, "rgba(176,193,182,.8)"], [(hy + 34) / h, "rgba(118,147,138,.62)"], [1, "rgba(80,110,104,.5)"]]); g.fillRect(0, 0, w, h); }
      // first the bridge and the far streets go
      spr(s.pale, cx, hy - 5, 95 + eF * 75, 17 + eF * 24, eF * .74); spr(s.pale, cx + sin(t * .07) * 14, hy - 1, 62 + eF * 30, 9 + eF * 10, .1 + eF * .5);
      strip(s.fog[0], hy + 5 - eR * 58, 66 + eR * 34, 1.5, .3 + eR * .42);
      // bridge arches, dome and roofs stay on as pale shapes
      if (eV > 0) { g.globalAlpha = cl(eV * .54); g.drawImage(s.cityF, 0, 0, w, hy + 20); }
      // far lamps: small and sharp in clear air, wide and soft in mist
      const soft = E(.05, .9);
      s.lamps.forEach((l, i) => { const keep = l.b ? 1 - .35 * E(.3, .7) : i % 2 ? 1 - .35 * E(.6, .92) : 1, br = (.94 + .06 * sin(t * .9 + l.o)) * keep, R = (7 + soft * 13) * (.35 + l.z * .65); spr(s.gold, l.x, l.y - .6, R, R, (.62 + soft * .16) * br); spr(s.core, l.x, l.y - .6, (2.1 + soft * 2.6) * l.z, (2.3 + soft * 2.6) * l.z, br * (1 - soft * .3)); l.br = br; });
      // mist climbs off the water in front of the houses
      strip(s.fog[1], hy + 8 - eR * 48, 34 + eR * 48, -2.3, .34 + E(.15, .75) * .34 - eV * .22);
      // slow water: long broken lamp reflections, then pale ripples sliding down the river
      s.lamps.forEach((l) => { const y0 = l.e + .8, L = (wy - y0) * (l.b ? .3 : .55 + l.z * .4), n = l.b ? 5 : 11; spr(s.gold, l.x, y0 + L * .42, 3.6 * l.z + 1.4, L * .6, l.br * (.5 + eV * .3)); g.fillStyle = "#ffe3a0"; for (let i = 0; i < n; i++) { const f = i / n, a = .5 + .5 * sin(t * (.8 + f * .5) + i * 2.3 + l.o), ww = (1 + f * 3.4) * (.45 + a * .7) * (.4 + l.z * .6); g.globalAlpha = cl(l.br * (1 - f * .8) * (.3 + a * .5) * (1 - soft * .1)); g.fillRect(l.x - ww / 2 + sin(t * .7 + i * 1.7 + l.o) * (.3 + f * 1.8), y0 + f * L, ww, .55 + f * .35); } });
      const M = Math.round(w / 8.5); for (let i = 0; i < M; i++) { const a = (i * .618034) % 1, v = (i * .414214 + .07) % 1, z = .3 + v * .9, x = ((a * (w + 60) - t * (1.2 + z * 3.2)) % (w + 60) + w + 60) % (w + 60) - 30, y = edgeY(s, x) + 3 + v * (wy - edgeY(s, x) - 5), sh = .5 + .5 * sin(t * .55 + i * 2.1); g.globalAlpha = cl((.08 + sh * .24) * (.8 - eV * .2) * cl((x + 30) / 30) * cl((w + 30 - x) / 30)); if (i % 3 === 0) g.globalAlpha *= 1 - eV * .85; g.fillStyle = i % 3 ? "#dfebe0" : "#183230"; g.fillRect(x, y, (8 + a * 18) * z, .4 + z * .45); }
      // the near quay, last to go
      g.globalAlpha = 1; g.drawImage(s.near, 0, s.lt - 40, w, h - s.lt + 40); if (eN > 0) { g.globalAlpha = eN * .38; g.drawImage(s.nearF, 0, s.lt - 40, w, h - s.lt + 40); }
      s.posts.forEach((x, i) => { const b = .95 + .05 * sin(t * 1.1 + i * 2), y = s.lt + 4.6; spr(s.gold, x, y, 27 + soft * 14, 27 + soft * 14, (.5 + soft * .1) * b); spr(s.core, x, y, 6 + soft * 4, 7 + soft * 4, .85 * b); });
      // the walker: one slow walk along the quay with the song, a rest under the lamp, one past the bench, then on into the mist for good
      const sol = 1 - E(.47, .555);
      if (sol > .004) {
        const L = s.wx + 27, go = (a, b) => { const z = cl((p - a) / (b - a)), R = .1, I = (v) => R * (v * v * v - v * v * v * v / 2); return [(z < R ? I(z / R) : z > 1 - R ? 1 - R - I((1 - z) / R) : z - R / 2) / (1 - R), k.ease(z / R) * k.ease((1 - z) / R)]; };
        const a = go(-.02, .07), b = go(.2, .3), c = go(.46, .56), x = L - 128 + a[0] * 116 + b[0] * 130 + c[0] * 110, m = a[1] + b[1] + c[1], fy = wy + 18;
        let n = s.posts[0]; s.posts.forEach((v) => { if (Math.abs(v - x) < Math.abs(n - x)) n = v; }); const side = cl((x - n) / 24 * .5 + .5), near = Math.exp(-Math.abs(x - n) / 62), hz = E(.26, .55), rim = near * (1 - hz * .6), away = side * 2 - 1;
        g.globalAlpha = cl(.42 * sol); g.fillStyle = "#060c0d"; g.beginPath(); g.ellipse(x, fy + .2, 6.5, 1.1, 0, 0, 7); g.fill(); g.globalAlpha = cl(.3 * sol * near); g.beginPath(); g.ellipse(x + away * 8, fy + 1.2, 11, 1.2, away * .08, 0, 7); g.fill();
        const v = s.man.getContext("2d"); v.setTransform(4.5, 0, 0, 4.5, 0, 0); v.globalAlpha = 1; v.globalCompositeOperation = "source-over"; v.clearRect(0, 0, 24, 32); v.save(); v.translate(12, 30); walker(v, ((x - L) / 10.4 % 1 + 1) % 1, m, rim * side, rim * (1 - side)); v.restore();
        if (hz > 0) { v.globalCompositeOperation = "source-atop"; v.globalAlpha = hz * .55; v.fillStyle = "#6b827b"; v.fillRect(0, 0, 24, 32); }
        g.globalAlpha = cl(sol); g.drawImage(s.man, x - 12, fy - 30, 24, 32);
      }
      // and the last mist passes in front of everything
      strip(s.fog[2], wy - 6 - eN * 34, 44 + eN * 32, 3.4, .1 + E(.2, .95) * .36);
      g.globalAlpha = 1; g.restore();
    } };
}
{
const GR = "#63e6a4", MG = "#ea5aa8", RD = "#ff3b2a", C = {};
const R = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const P = (g, c, a) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.fill(); };
const S = (g, c, lw, a) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); for (let i = 0; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.stroke(); };
const lin = (g, x, y, X, Y, s) => { const q = g.createLinearGradient(x, y, X, Y); s.forEach((e) => q.addColorStop(e[0], e[1])); return q; };
const cab = (o, n, s) => n ? [o.a + 4 + (o.b - o.a - 4) * s, 134 - 27 * s + 30 * s * (1 - s)] : [o.a + (o.b - o.a) * s, 101 + 34 * s * (1 - s)];
const EL = (g, c, x, y, a, b, half) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, half ? Math.PI : 0, half ? 0 : 7); g.fill(); };
// the plan, in units, the same for back and move. x is local to a side (the right side is mirrored); lamps are kept in picture coordinates
const plan = (w, k) => {
  if (C[w]) return C[w];
  if (Object.keys(C).length > 6) for (const q in C) if (q != "s") delete C[q];
  const a = w * .455, b = w * .775, o = { a, b, c: a + (b - a) * .6, sides: [], its: [], fans: [], vent: [] };
  for (const f of [0, 1]) {
    const L = f ? w - b : a, r = k.rng(31 + f * 8), s = { L, ops: [], f }, G = (x, wd) => f ? w - x - (wd || 0) : x;
    const lamp = (near, c, q, wins) => { const z = wins.map((e) => [G(e[0], e[2]), ...e.slice(1)]), X = Math.min(...z.map((e) => e[0])), Y = Math.min(...z.map((e) => e[1])); o.its.push({ near, c, q, z, x: X, y: Y, w: Math.max(...z.map((e) => e[0] + e[2])) - X, h: Math.max(...z.map((e) => e[1] + e[3])) - Y }); };
    for (let d = 15, n = 0; d < L + 8; n++) {
      const W = (f ? [54, 60, 50, 64] : [58, 54, 62, 52])[n % 4], x = L - d - W, t = (f ? [3, 0, 2, 1] : [0, 1, 2, 3])[n % 4]; s.ops.push([x, W, t]);
      const far = []; for (let i = 0; i < 7; i++) { const X = x + 4 + r() * (W - 11), Y = 138 + r() * 12; far.push([X, Y, .8, 1.2]); if (r() < .6) far.push([X + 1.7, Y, .8, 1.2]); } lamp(0, n % 2 ? MG : GR, .62 + r() * .14, far);
      if (t == 0) { lamp(1, MG, .4 + r() * .1, [[x + 13, 142.6, 9, 5]]); o.vent.push([G(x + 27.5), 133, r(), 1]); }
      if (t == 1) { lamp(2, GR, .1 + r() * .08, [[x + 7, 152, 27, 13, 1], [x + 39.5, 157, 4, 9.4]]); o.vent.push([G(x + 5), 133, r(), 1.5]); }
      if (t == 2) { o.fans.push([G(x + W * .6), 136, f ? -1 : 1]); lamp(1, GR, .5 + r() * .1, [[x + 4, 151, 7, 4.4]]); lamp(2, MG, .3 + r() * .08, [[x + 27, 160, 9, 5]]); o.vent.push([G(x + 18), 153, r(), .8]); }
      if (t == 3) { lamp(2, f ? GR : MG, .2 + r() * .08, [[x + 13, 149, 20, 7.5, 2], [x + 8.5, 160, 6, 5], [x + 31, 160, 6, 5]]); o.vent.push([G(x + 41.5), 139, r(), 1.3]); }
      d += W + 9; }
    o.sides.push(s); }
  return C[w] = o;
};
// lit windows of one workshop; drawn again in red for the change
const lit = (g, q, c, k) => q.z.forEach(([x, y, w, h, big]) => {
  if (!q.near) { R(g, k.mix(c, "#cfe8dc", .15, .6), x, y, w, h); return; }
  k.glow(g, x + w / 2, y + h / 2, w * .75 + 7, c, .34);
  if (q.near == 2) { R(g, lin(g, 0, 169, 0, 178, [[0, k.col(c, .42)], [1, k.col(c, 0)]]), x, 169, w, 9); for (let i = 0; i < 3; i++) R(g, k.mix(c, "#f6ffe9", .4, .4), x + (i * 3.7) % (w * .5), 170.4 + i * 1.7, w * .45, .45); }
  const D = "#0b161d"; g.fillStyle = lin(g, 0, y, 0, y + h, [[0, k.mix(c, "#0f2a2c", .42)], [.45, k.mix(c, "#f6ffe9", .12)], [1, k.mix(c, "#f6ffe9", .5)]]);
  if (big == 2) { g.beginPath(); g.ellipse(x + w / 2, y + h, w / 2, h, 0, Math.PI, 0); g.fill(); g.strokeStyle = D; g.lineWidth = .7; g.beginPath(); for (let i = 1; i < 6; i++) { const v = Math.PI * i / 6; g.moveTo(x + w / 2, y + h); g.lineTo(x + w / 2 + Math.cos(v) * w / 2, y + h - Math.sin(v) * h); } g.stroke(); EL(g, D, x + w / 2, y + h, 3.4, 2.7, 1); return; }
  g.fillRect(x, y, w, h);
  if (big) { g.strokeStyle = D; g.lineWidth = 1.1; g.beginPath(); g.arc(x + w * .3, y + 8.2, 4.2, 0, 7); g.moveTo(x + w * .3 - 4, y + 8.2); g.lineTo(x + w * .3 + 4, y + 8.2); g.moveTo(x + w * .3, y + 4.2); g.lineTo(x + w * .3, y + 12.4); g.stroke(); R(g, D, x, y + h - 1.6, w * .52, 1.6); S(g, D, .5, [x + w * .8, y, x + w * .8, y + 5]); EL(g, D, x + w * .66, y + 7, 1, 1.1); P(g, D, [x + w * .66 - 1.6, y + h, x + w * .66 - 1.2, y + 8.3, x + w * .66 + 1.2, y + 8.3, x + w * .66 + 1.6, y + h]); for (let i = 1; i < 4; i++) R(g, D, x + w * i / 4 - .3, y, .6, h); R(g, D, x, y + 3.2, w, .6); }
  else if (w > 5) { R(g, D, x + w / 2 - .3, y, .6, h); R(g, D, x, y + h * .4, w, .5); }
});
const lamps = (g, o, near, k) => o.its.forEach((q) => { if (q.near == near) lit(g, q, q.c, k); });
const each = (g, o, w, f) => o.sides.forEach((s) => { g.save(); if (s.f) { g.translate(w, 0); g.scale(-1, 1); } f(s); g.restore(); });
const pipe = (g, a, r, k, m) => { g.lineJoin = "round"; S(g, k.mix("#0e1a22", "#24424b", m), r, a); S(g, k.mix("#2c434d", "#3d6468", m), r * .5, a.map((v, i) => v - (i % 2 ? r * .12 : -r * .1))); S(g, k.col("#d9c69c", .3), r * .13, a.map((v, i) => v - (i % 2 ? r * .3 : -r * .3))); g.lineJoin = "miter"; };
const stairs = (g, x, y, X, Y, c, k) => { const n = Math.round((Y - y) / 1.9), a = (X - x) / n, h = (Y - y) / n; for (let i = 0; i < n; i++) { R(g, c, x + i * a, y + i * h, a + .1, 4.6); R(g, k.col("#b9d3c6", .5), x + i * a, y + i * h, a, .5); } S(g, k.col("#8fb0a8", .55), .45, [x, y - 4, X, Y - 4]); for (let i = 0; i <= n; i += 2) S(g, k.col("#8fb0a8", .4), .35, [x + i * a, y + i * h - 4, x + i * a, y + i * h]); };
// a workshop: roof 0 gable, 1 saw teeth, 2 barrel
const shop = (g, x, w, y, B, roof, near, k) => {
  const q = lin(g, 0, y - 8, 0, B, near ? [[0, "#20343e"], [.4, "#13222b"], [1, "#0a131a"]] : [[0, "#2f4e58"], [1, "#1a303a"]]), e = k.col("#ecd3a0", near ? .3 : .38), t = k.col("#9cc6c4", .32);
  R(g, q, x, y, w, B - y); R(g, e, x + w - .8, y + .5, .8, B - y - 1);
  if (roof == 0) { P(g, q, [x - 1.6, y + .3, x + w * .5, y - 6, x + w + 1.6, y + .3]); S(g, t, .6, [x - 1.6, y, x + w * .5, y - 6]); S(g, e, .8, [x + w * .5, y - 6, x + w + 1.6, y]); }
  if (roof == 1) for (let i = 0; i < 3; i++) { const z = w / 3, X = x + i * z; P(g, q, [X, y + .3, X + z * .82, y - 6.4, X + z, y + .3]); S(g, t, .6, [X, y, X + z * .82, y - 6.4]); S(g, e, .8, [X + z * .82, y - 6.4, X + z, y]); }
  if (roof == 2) { g.fillStyle = q; g.beginPath(); g.ellipse(x + w / 2, y + .3, w / 2 + 1, 8, 0, Math.PI, 0); g.fill(); g.strokeStyle = e; g.lineWidth = .7; g.beginPath(); g.ellipse(x + w / 2, y, w / 2 + .8, 7.8, 0, -1.4, 0); g.stroke(); }
};
const stack = (g, x, y, B, w, k) => { R(g, lin(g, x, 0, x + w, 0, [[0, "#0d1820"], [1, "#2b424c"]]), x, y, w, B - y); R(g, "#24383f", x - .7, y, w + 1.4, 1.5); R(g, k.col("#ecd3a0", .35), x + w - .6, y, .6, B - y); };
// the canyon under the terrace: haze, a town far inside, the arches that carry the high city, middle ledges
const under = (g, s, k) => {
  const { L } = s, r = k.rng(50 + s.f), D = 110;
  R(g, lin(g, 0, D, 0, 182, [[0, "#0d1a22"], [.2, "#16303a"], [.52, "#3b7a76"], [.72, "#24505a"], [1, "#0c1820"]]), -2, D, L, 74);
  for (const l of [0, 1, 2]) for (let x = -6; x < L - 6;) { const w = 6 + r() * 7 + l * 2, y = [131, 138, 146][l] + r() * 7, c = ["#33686a", "#265058", "#193a44"][l]; R(g, lin(g, 0, y, 0, y + 24, [[0, c], [1, k.col(c, .35)]]), x, y, w, 170 - y); if (r() < .6) P(g, c, [x - .6, y + .2, x + w / 2, y - 3.4, x + w + .6, y + .2]); else R(g, c, x + w * .6, y - 5, 1.4, 5); x += w + r() * 4; }
};
const arches = (g, s, k) => {
  const { L } = s, D = 110;
  g.fillStyle = lin(g, 0, D, 0, 176, [[0, "#6f6a6c"], [.14, "#3c4b55"], [.45, "#1f323c"], [1, "#0c161e"]]); g.beginPath();
  [-2, D, L, D, L - 2, D + 7, L - 2, 137, L + 5, 138, L + 5, 151, L + 12, 152, L + 12, 182, -2, 182].forEach((v, i, q) => { if (i % 2) g.lineTo(q[i - 1], v); }); g.closePath();
  for (const [x, W] of s.ops) { g.moveTo(x, 184); g.lineTo(x, 132); g.bezierCurveTo(x + 3, 115, x + W - 3, 115, x + W, 132); g.lineTo(x + W, 184); g.closePath(); } g.fill("evenodd");
  for (const [x, W] of s.ops) { g.strokeStyle = k.col("#8fb9b0", .4); g.lineWidth = .7; g.beginPath(); g.moveTo(x + W, 132); g.bezierCurveTo(x + W - 3, 115, x + 3, 115, x, 132); g.stroke(); R(g, k.col("#a9c9ba", .3), x - .7, 132, .8, 36); R(g, "#33464f", x - 10.4, 131, 11.6, 1.6); R(g, k.col("#ecd3a0", .35), x - 10.4, 131, 11.6, .5); }
  P(g, k.col("#f2d6a0", .3), [L - 3.4, D + 7, L - 2, D + 7, L - 2, 137, L - 3.4, 137]); R(g, k.col("#f2d6a0", .35), L - 2, 137.6, 7, .7); R(g, k.col("#9cc6c4", .25), L + 5, 151.6, 7, .7);
  pipe(g, [-4, 117.6, L - 8, 117.6, L - 8, 172], 2.6, k, .2);
  R(g, "#ffedc0", -2, D - .8, L + 3, 1.7); R(g, "#a08c7c", -2, D + .9, L + 2.4, 2.4); R(g, "#2f3a44", -2, D + 3.3, L + 1, 1.3);
  for (const [x, W, t] of s.ops) {
    if (t == 0) { pipe(g, [x + W - 6, 117.6, x + W - 6, 139, x + W + 4, 139], 2, k, .4); stack(g, x + 26.4, 133, 151, 2.4, k); shop(g, x + 9, 22, 141, 151, 0, 0, k); R(g, "#17303a", x - 2, 151, 37, 3); R(g, k.col("#b9d3c6", .5), x - 2, 151, 37, .6); for (const q of [3, 17, 31]) P(g, "#142a33", [x + q, 154, x + q + 2, 154, x + q + 2, 175, x + q, 175]); stairs(g, x + 35, 151, x + W - 3, 170, "#17303a", k); }
    if (t == 1) { pipe(g, [x + 22, 117.6, x + 22, 128, x + 32, 135, x + 32, 150], 3.4, k, .4); stairs(g, x + W - 4, 137, x + W - 22, 152, "#1d3a44", k); }
    if (t == 2) { const X = x + W * .6; R(g, lin(g, 0, 120, 0, 160, [[0, "#25404a"], [1, "#152a33"]]), X - 15, 121.5, 30, 60); R(g, k.col("#a9c9ba", .3), X + 14.2, 123, .8, 40); EL(g, "#6fc6a4", X, 136, 10.5, 10.5); EL(g, lin(g, 0, 126, 0, 147, [[0, "#1c4a4c"], [1, "#7fd9b0"]]), X, 136, 9.6, 9.6); shop(g, x + 1, 14, 149, 172, 0, 0, k); }
    if (t == 3) { pipe(g, [x + 8, 117.6, x + 8, 146], 2.6, k, .4); stairs(g, x + 2, 133, x + 20, 148, "#1d3a44", k); }
  }
};
const fore = (g, o, w, k) => { each(g, o, w, ({ L, ops }) => {
  for (const [x, W, t] of ops) {
    if (t == 1) { stack(g, x + 3, 133, 160, 4, k); shop(g, x - 1, 50, 148, 174, 1, 1, k); R(g, "#2a414a", x + 6, 150.4, 29, 1); P(g, "#1b2e37", [x + 38, 155, x + 47, 155, x + 48.5, 156.8, x + 36.5, 156.8]); }
    if (t == 2) { shop(g, x + 22, 19, 157, 174, 0, 1, k); R(g, "#13222b", x + 43, 160, 15, 9); EL(g, "#1c303a", x + 58, 164.5, 2, 4.5); R(g, k.col("#9cc6c4", .35), x + 43, 160, 15, .6); R(g, "#0b151c", x + 46, 168, 1.6, 5); R(g, "#0b151c", x + 54, 168, 1.6, 5); }
    if (t == 3) { stack(g, x + 40, 139, 160, 3.4, k); shop(g, x + 1, 44, 151, 174, 2, 1, k); R(g, "#2a414a", x + 2, 157.6, 42, .8); }
    if (t == 0) { R(g, "#0f1c24", x + 4, 163.6, 9, 7); R(g, "#132530", x + 14, 165.6, 6, 5); R(g, k.col("#9cc6c4", .3), x + 4, 163.6, 9, .5); R(g, k.col("#9cc6c4", .3), x + 14, 165.6, 6, .5); }
  }
  P(g, lin(g, 0, 167, 0, 182, [[0, "#16262f"], [1, "#070d12"]]), [-3, 168.6, L + 9, 168.6, L + 9, 170.4, L + 14, 170.4, L + 14, 184, -3, 184]); R(g, k.col("#9cc6c4", .3), -3, 168.5, L + 12, .5);
}); };
// one side of the high city: few buildings, each of its own kind, lit from the open side
const high = (g, L, seed, k, hero, first) => {
  const r = k.rng(seed), D = 110, F = (x, w) => lin(g, x, 0, x + w, 0, [[0, "#666b7e"], [.5, "#a8938a"], [.82, "#f0d8a6"], [1, "#fff1c9"]]), T = (x, w) => lin(g, x, 0, x + w, 0, [[0, "#4f6b7a"], [.7, "#8fa79c"], [1, "#f1dfae"]]), dk = k.col("#4f5264", .6), B = (x, w, y, h) => { R(g, F(x, w), x, y - h, w, h + .3); R(g, "#fff0c6", x - .7, y - h, w + 1.4, .9); }, slit = (x, w, y, h, n) => { for (let i = 0; i < n; i++) R(g, dk, x + w * (i + .5) / n - .45, y, .9, h); };
  for (let x = L - 10; x > -14; x -= 13 + r() * 13) { const w = 7 + r() * 9, h = 13 + r() * 17, q = lin(g, 0, D - h, 0, D, [[0, "#8fa2a5"], [1, "#c9c6ad"]]); if (w < 10) P(g, q, [x, D, x + w * .3, D - h, x + w * .5, D - h - 7, x + w * .7, D - h, x + w, D]); else { R(g, q, x, D - h * .7, w, h * .7); EL(g, q, x + w / 2, D - h * .7 + .2, w * .4, w * .3, 1); } }
  const kinds = [
    [15, (x) => { B(x - 14, 28, D, 9); slit(x - 13, 26, D - 6.6, 6.6, 9); B(x - 9, 18, D - 9, 3.4); EL(g, T(x - 9, 18), x, D - 12.2, 8.6, 9, 1); R(g, F(x - 1.6, 3.2), x - 1.6, D - 24, 3.2, 3.4); EL(g, T(x - 2, 4), x, D - 23.8, 2.2, 2.4, 1); }],
    [6, (x, m) => { const h = 34 * m; P(g, F(x - 4, 8), [x - 4.4, D, x - 2.4, D - h * .55, x - .3, D - h, x + .3, D - h, x + 2.4, D - h * .55, x + 4.4, D]); EL(g, "#6d7583", x, D - h * .55 + .7, 4.6, 1.1); EL(g, "#fff0c6", x, D - h * .55, 4.6, .9); R(g, dk, x - .4, D - h * .45, .8, 7); }],
    [14, (x) => { [[27, 8], [19, 7], [11, 6.5]].reduce((y, [w, h], i) => { B(x - 13.5, w, y, h); slit(x - 12.5, w - 2, y - h + 2.6, h - 4, [7, 5, 3][i]); if (i < 2) for (let j = 0; j < 4; j++) EL(g, j % 2 ? "#5d7a68" : "#7f9671", x - 13.5 + w - 1.4 - j * 1.9, y - h, 1.5, 1.6, 1); return y - h; }, D); }],
    [7, (x, m) => { const h = 29 * m; g.fillStyle = F(x - 5, 10); g.beginPath(); g.moveTo(x - 5, D); g.lineTo(x - 5, D - h); g.quadraticCurveTo(x + 4, D - h + 2, x + 5, D - h * .62); g.lineTo(x + 5, D); g.fill(); for (const q of [-2.6, 0, 2.4]) R(g, dk, x + q, D - h * .6, .7, h * .55); }],
    [17, (x) => { B(x - 15, 30, D, 9.5); slit(x - 14, 28, D - 7, 7, 8); P(g, T(x - 16, 32), [x - 16, D - 9.3, x - 10, D - 14.5, x + 10, D - 14.5, x + 16, D - 9.3]); }],
    [11, (x, m) => { const h = 27 * m; B(x - 9, 5.4, D, h); B(x + 3.6, 5.4, D, h * .78); B(x - 4, 8, D - h * .46, 2.6); P(g, T(x - 9, 6), [x - 9.6, D - h, x - 6.3, D - h - 6, x - 3, D - h]); R(g, dk, x - 6.7, D - h + 4, .8, h - 8); R(g, dk, x + 6, D - h * .78 + 4, .8, h * .5); }]];
  for (let x = L - 13, i = first; x > -16; i++) { const [q, f] = kinds[i % 6]; if (hero && x - 2 * q < hero + 13 && x > hero - 13) { x = hero - 14; i--; continue; } f(x - q, .86 + r() * .24); x -= 2 * q + 1 + r() * 4; }
  if (hero) { const x = hero; B(x - 13, 26, D, 10); slit(x - 12, 24, D - 7, 7, 7); P(g, F(x - 7, 14), [x - 8, D - 10, x - 5.6, D - 31, x + 5.6, D - 31, x + 8, D - 10]); for (const q of [-3.4, 0, 3.4]) R(g, dk, x + q - .5, D - 28, 1, 15); B(x - 7.4, 14.8, D - 31, 2.2); EL(g, T(x - 6, 12), x, D - 33, 5.8, 6.4, 1); R(g, "#f6e3b4", x - .4, D - 46, .9, 7.5); }
  R(g, lin(g, 0, D - 3, 0, D, [[0, "#f0d8a6"], [1, "#9b8a86"]]), -2, D - 2.6, L - 6, 2.6);
  R(g, F(L - 11, 11), L - 11, D - 11, 11, 11); R(g, "#2a3440", L - 5, D - 9, 5.2, 7.5); P(g, "#73899a", [L - 12, D - 11, L - 7, D - 14, L + 3, D - 11]);
};
const bridge = (g, o, c, rim) => { const A = o.a + 3, B = o.b - 3, n = Math.max(3, Math.round((B - A) / 34)), s = (B - A) / n;
  g.fillStyle = c; g.beginPath(); g.rect(A, 142, B - A, 24); for (let i = 0; i < n; i++) { const x = A + i * s; g.moveTo(x + 2, 166.5); g.lineTo(x + 2, 156); g.bezierCurveTo(x + 4, 142.6, x + s - 4, 142.6, x + s - 2, 156); g.lineTo(x + s - 2, 166.5); g.closePath(); } g.fill("evenodd");
  S(g, rim, .8, [A, 142, B, 142]); g.lineWidth = .4; g.beginPath(); for (let x = A; x <= B; x += 2.4) { g.moveTo(x, 142); g.lineTo(x, 139.6); } g.moveTo(A, 139.6); g.lineTo(B, 139.6); g.stroke(); };
const cv = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d")); return c; };
// near layer and the red lamps, made once
const pre = (o, w, u, k) => { if (o.nr) return; const Z = Math.ceil(u * 2); o.Z = Z; o.nr = cv(Math.ceil(w * Z), 54 * Z, (q) => { q.scale(Z, Z); q.translate(0, -128); fore(q, o, w, k); lamps(q, o, 2, k); });
  o.its.forEach((q) => { const m = q.m = q.near ? 28 : 1; q.s = cv(Math.ceil((q.w + 2 * m) * Z), Math.ceil((q.h + 2 * m) * Z), (e) => { e.scale(Z, Z); e.translate(m - q.x, m - q.y); lit(e, q, RD, k); }); }); };
SC["enemy"] = { cd: "arcane-league-of-legends-season-2-soundtrack", song: /^enemy/i,
back(g, W, H, u, k) {
  const w = W / u, o = plan(w, k), { a, b } = o, r = k.rng(5), sun = o.c; g.scale(u, u); g.translate(0, H / u - 182);
  R(g, lin(g, 0, 0, 0, 182, [[0, "#1b2d42"], [.38, "#3f6079"], [.52, "#86a3a6"], [.63, "#ecd9a8"], [.72, "#8d9a92"], [.84, "#31505a"], [1, "#0e1b24"]]), 0, -10, w, 200);
  for (let i = 0; i < w / 26; i++) { const x = r() * w, y = 72 + r() * 28, l = 14 + r() * 30; g.fillStyle = k.col("#f6e6bd", .1 + r() * .16); g.beginPath(); g.ellipse(x, y, l, .7 + r() * 1.3, 0, 0, 7); g.fill(); }
  k.glow(g, sun, 106, 74, "#ffe2a0", .55); g.fillStyle = "#fffdf0"; g.beginPath(); g.arc(sun, 103, 6.5, 0, 7); g.fill();
  // far rim and the deep streets between the two sides
  for (const L of [0, 1, 2]) { const c = ["#a5aea1", "#54737a", "#2c4853"][L]; for (let x = a - 6; x < b + 6;) { const d = Math.min(x - a, b - x) / (b - a), ww = 4 + r() * 7, y = [112, 130, 143][L] + k.cl(d, 0, .4) * 20 - r() * [10, 11, 9][L]; R(g, lin(g, 0, y, 0, y + 40, [[0, c], [1, k.col(c, .5)]]), x, y, ww + .4, 170 - y); if (r() < .5) R(g, c, x + ww * .4, y - 4, 1, 4); if (L) for (let j = 0; j < 3; j++) if (r() < .6) R(g, k.col(r() < .5 ? GR : MG, .35 + L * .2), x + 1 + r() * (ww - 2), y + 2 + r() * 14, .9, 1.3); x += ww; }
    R(g, lin(g, 0, 112, 0, 168, [[0, k.col("#dcd2aa", 0)], [.3, k.col("#dcd2aa", .22)], [1, k.col("#5f9a94", .1)]]), a - 6, 112, b - a + 12, 56); }
  R(g, lin(g, 0, 161, 0, 182, [[0, "#6f9490"], [.3, "#2f4d56"], [1, "#0c1820"]]), a - 4, 161, b - a + 8, 21);
  for (let i = 0; i < 46; i++) { const y = 162 + r() * 11, c = i % 3 ? "#f7dfa8" : i % 2 ? GR : MG; R(g, k.col(c, .12 + r() * .2), i % 3 ? sun + (r() - .5) * (y - 156) * 5 : a + r() * (b - a), y, 3 + r() * 7, .5); }
  bridge(g, o, "#182a34", k.col("#f0d6a0", .75));
  S(g, "#0f1b23", .9, [o.c, 142, o.c, 134.5]); R(g, "#0f1b23", o.c - 1.4, 133.6, 2.8, .8); R(g, "#fff1c4", o.c - 1, 134.4, 2, 2.2);
  each(g, o, w, (s) => high(g, s.L, s.f ? 8 : 21, k, s.f ? 0 : a - w * .125 - 6, s.f ? 4 : 0));
  each(g, o, w, (s) => { g.save(); g.beginPath(); g.rect(-2, 108, s.L, 80); g.clip(); under(g, s, k); g.restore(); }); lamps(g, o, 0, k);
  R(g, lin(g, 0, 122, 0, 172, [[0, k.col("#5fa79c", 0)], [.5, k.col("#5fa79c", .22)], [1, k.col("#5fa79c", .05)]]), 0, 122, a - 3, 50); R(g, lin(g, 0, 122, 0, 172, [[0, k.col("#5fa79c", 0)], [.5, k.col("#5fa79c", .22)], [1, k.col("#5fa79c", .05)]]), b + 3, 122, w - b, 50);
  each(g, o, w, (s) => arches(g, s, k)); lamps(g, o, 1, k);
  for (const n of [0, 1]) { const p = []; for (let i = 0; i <= 20; i++) p.push(...cab(o, n, i / 20)); S(g, "#33434c", .7, p); } S(g, "#1b2d38", 1.6, [a + 4, 138, a + 4, 132]); R(g, "#1b2d38", a + 1.5, 132.6, 5, 1.2);
  fore(g, o, w, k); lamps(g, o, 2, k); pre(o, w, u, k);
  for (const x of [0, w]) R(g, lin(g, x, 0, x ? w - 46 : 46, 0, [[0, k.col("#081018", .6)], [1, k.col("#081018", 0)]]), x ? w - 46 : 0, 112, 46, 70);
},
move(g, W, H, u, k, t, p) {
  const w = W / u, o = plan(w, k), { a, b } = o, bt = t * 77 / 60, e = k.ease((p - .08) / .88);
  if (!C.s) { C.s = {}; for (const c of [GR, MG, RD, "#c9d8d4", "#ffdf9c"]) C.s[c] = cv(48, 48, (q) => k.glow(q, 24, 24, 24, c, 1)); }
  const dot = (c, x, y, r, al) => { if (al > .01) { g.globalAlpha = Math.min(1, al); g.drawImage(C.s[c], x - r, y - r, r * 2, r * 2); } };
  pre(o, w, u, k); const N = o.nr;
  g.scale(u, u); g.translate(0, H / u - 182);
  // red light climbing from the floor
  if (e > 0) { R(g, k.col("#1c1530", .3 * e), 0, -10, w, 192); const y = 172 - 84 * e; R(g, lin(g, 0, y, 0, 182, [[0, k.col("#d4301f", 0)], [.45, k.col("#c4281f", .2 * e)], [1, k.col("#d92a1c", .56 * e)]]), 0, y, w, 182 - y); g.save(); g.beginPath(); g.rect(a + 5, 136, b - a - 10, 15); g.rect(a + 12, 151, b - a - 24, 18); g.clip(); bridge(g, o, k.col("#1a1218", .5 * e), k.col("#ff7a55", .5 * e)); g.restore(); R(g, k.col("#ff5a3c", .75 * k.ease(p * 2 - 1)), 0, 113.4, a - 1, .8); R(g, k.col("#ff5a3c", .75 * k.ease(p * 2 - 1)), b + 1, 113.4, w - b, .8); }
  const red = (q) => k.ease((p * 1.12 - q) * 7);
  const lampsOn = (n) => o.its.forEach((q, i) => { if ((q.near == 2) != n) return; const m = red(q.q), z = .5 + .5 * Math.cos((bt + i % 2) * Math.PI), x = q.x + q.w / 2, y = q.y + q.h / 2, r = q.near ? q.w * .7 + 8 : 22; dot(q.c, x, y, r, (.04 + .2 * z) * (1 - m)); if (m > 0) { g.globalAlpha = m; g.drawImage(q.s, q.x - q.m, q.y - q.m, q.s.width / o.Z, q.s.height / o.Z); dot(RD, x, y, r * 1.1, m * (.16 + .24 * z)); } g.globalAlpha = 1; });
  // big fans in the canyon wall
  for (const [x, y, d] of o.fans) { dot(RD, x, y, 17, red(.55)); g.globalAlpha = 1; g.fillStyle = "#0c1920"; g.beginPath(); for (let i = 0; i < 5; i++) { const q = d * t * .5 + i * 1.2566; g.moveTo(x, y); g.arc(x, y, 9.2, q, q + .62); } g.fill(); EL(g, "#1d343d", x, y, 2.4, 2.4); }
  lampsOn(false);
  // cable cars
  for (let i = 0; i < 4; i++) { const n = i % 2, s = (t / (n ? 52 : 44) + (i > 1 ? .5 : 0) + n * .3 + .1) % 1, [x, y] = cab(o, n, s), al = k.cl(Math.min(s, 1 - s) * 18, 0, 1); g.globalAlpha = al; S(g, "#26343d", .7, [x, y, x, y + 3]); R(g, "#3d4c55", x - 4.4, y + 3, 8.8, 1.1); R(g, "#b99a6c", x - 3.9, y + 4, 7.8, 5); R(g, "#fbe3ad", x + (x < o.c ? 2.7 : -3.9), y + 4, 1.2, 5); R(g, "#ffe9ae", x - 2.8, y + 5, 2.1, 2); R(g, "#ffe9ae", x + .3, y + 5, 2.1, 2); }
  if (e > 0) { g.globalAlpha = Math.min(1, e * 2) * .88; g.drawImage(N, 0, 128, N.width / o.Z, 54); g.globalAlpha = 1; }
  lampsOn(true);
  // steam, and sparks that come with the red
  for (const v of o.vent) for (let i = 0; i < 4; i++) { const f = (t * .1 + v[2] + i / 4) % 1, x = v[0] + f * 11 + Math.sin(t * .5 + i * 2 + v[2] * 9) * f * 2, y = v[1] - f * 21 * v[3], al = Math.min(1, f * 5) * (1 - f), r = (3 + f * 9) * v[3]; dot("#c9d8d4", x, y, r, .5 * al); dot(RD, x, y + 1, r, .34 * al * e); }
  g.fillStyle = "#ffb27a"; for (let i = 0; i < w / 16; i++) { const f = (t * (.07 + i % 4 * .015) + i * .371) % 1, q = i * 61.8 % (w - b + a), x = (q < a ? q : q - a + b) + Math.sin(t * .7 + i) * 3; g.globalAlpha = k.cl(e * Math.sin(f * Math.PI) * .8, 0, 1); g.fillRect(x, 168 - f * 46, .9, .9); } g.globalAlpha = 1;
  for (let i = 0; i < 16; i++) { const y = 163 + i % 6 * 1.7, x = i < 6 ? o.c + Math.sin(t * .9 + i * 2) * 2 : a + 4 + (i * 53.7 + t * 1.6) % (b - a - 8); R(g, k.col(i < 6 ? "#ffe3a2" : i % 2 ? "#dcebd9" : "#ff8a66", i < 6 ? .55 : .16 + .12 * Math.sin(t * 1.3 + i)), x - 2.5, y, 5, .55); }
  // one warm lamp that does not turn
  dot("#ffdf9c", o.c, 135.4, 15 + Math.sin(t * .8), .85); g.globalAlpha = 1; R(g, "#fff4cf", o.c - 1, 134.4, 2, 2.2);
} };
}
{
const Y0 = 182, CY = "#48d6ff", PK = "#ff6cb4", AM = "#ffc37a", RIM = "#b7a3c4"; let memo = {}, spr = {};
const poly = (g, f, ...a) => { g.fillStyle = f; g.beginPath(); for (let i = 0; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); };
const box = (g, f, x, y, w, h) => { g.fillStyle = f; g.fillRect(x, y, w, h); };
const halo = (k, h) => { if (!spr[h]) { const c = document.createElement("canvas"); c.width = c.height = 96; k.glow(c.getContext("2d"), 48, 48, 48, h, 1, false); spr[h] = c; } return spr[h]; };
const puff = (g, k, h, x, y, rx, ry, a) => { g.globalAlpha = k.cl(a, 0, 1); g.drawImage(halo(k, h), x - rx, y - ry, rx * 2, ry * 2); };
// everything is laid out in phone units, 182 high; near roofs, their tiles, and the terrace a third in
// each roof its own build: width, ridge height, skylights, chimney place, width, pots, dormer, aerial, lit
const KIND = [[134, 138, [.36], .7, 15, 3, 0, 0, 1], [158, 144, [.17, .34], .78, 11, 2, 0, .56, 1], [112, 150, [], .3, 20, 4, .66, 0, 1], [146, 135, [.68], .34, 12, 2, 0, .86, 0], [126, 141, [], .72, 15, 3, .32, 0, 1], [140, 136, [.62], .3, 20, 4, 0, .8, 1], [150, 146, [.3, .47], .74, 12, 2, 0, 0, 0]];
const geo = (W, H, u, k) => { const key = W + "_" + H + "_" + u; if (memo[key]) return memo[key]; if (Object.keys(memo).length > 5) memo = {};
  const V = W / u, f = Math.round(V * .34), r = k.rng(48), roofs = [], tiles = [];
  const add = (a, i) => { const c = KIND[i % 7], o = { a, b: a + c[0], y: c[1], sk: c[2].map((m) => a + c[0] * m), cx: a + c[0] * c[3], cw: c[4], pots: c[5], dm: c[6] && a + c[0] * c[6], an: c[7] && a + c[0] * c[7], lit: c[8] }; roofs.push(o); return o; };
  for (let x = f + 58, i = 0; x < V + 10; i++) x = add(x, i).b - 9;
  for (let x = f - 58, i = 4; x > -10; i++) x = add(x - KIND[i % 7][0], i).a + 9;
  roofs.forEach((o) => { let y = o.y + 2.5, j = 0; while (y < 184) { const h = 4 + (y - o.y) * .1, q = (y - o.y) / (184 - o.y), a = o.a + 15 * (1 - q), b = o.b - 13 * (1 - q), w = 6.4; for (let x = a + (j % 2) * w / 2; x < b - w * .6; x += w) tiles.push({ x, y, w: Math.min(w, b - x), h, v: r(), o }); y += h; j++; } });
  const open = tiles.filter((q) => { const o = q.o, hit = (x0, x1, y0, y1) => q.x + q.w > x0 && q.x < x1 && q.y + q.h > y0 && q.y < y1; return !o.sk.some((s) => hit(s - 1.5, s + 19.5, o.y + 7, o.y + 21)) && !hit(o.cx, o.cx + o.cw, 0, o.y + 13) && !(o.dm && hit(o.dm - 3, o.dm + 21, 0, o.y + 21)) && !hit(V - 25, V + 99, 0, 200) && !hit(-99, 15, 0, 200) && q.x < V; }).sort((a, b) => a.x - b.x);
  return memo[key] = { V, f, roofs, tiles, open }; };
const stack = (g, k, x, y, w, h, c, lit, pots) => {   // chimney: brick shaft, cap, clay pots, dusk light on its right side
  box(g, c, x, y, w, h); box(g, k.mix(c, RIM, lit), x + w - Math.max(.8, w * .1), y, Math.max(.8, w * .1), h);
  for (let j = 0; j < pots; j++) { const px = x + w * (j + .5) / pots, pw = Math.min(w / pots * .5, 5); poly(g, k.mix(c, "#8a5a5c", .35), px - pw * .5, y, px - pw * .38, y - pw * 1.5, px + pw * .38, y - pw * 1.5, px + pw * .5, y); box(g, k.mix(c, RIM, lit), px + pw * .2, y - pw * 1.5, Math.max(.4, pw * .16), pw * 1.5); }
  box(g, k.mix(c, "#5b6ca0", .3), x - w * .07, y - .4, w * 1.14, Math.max(1, w * .1)); };
const row = (g, k, V, r, top, vary, base, c, warm, s) => { for (let x = -8 - r() * 10; x < V + 5;) { const w = (24 + r() * 22) * s, y = top + r() * vary, e = y + 8 * s, dk = k.mix(c, "#0c1430", .25);
    for (let n = 1 + (r() > .5), j = 0; j < n; j++) { const cw = (4 + r() * 4) * s; stack(g, k, x + w * (.12 + j * .6), y - (4 + r() * 4) * s, cw, 12 * s, dk, .5, 2 + (r() > .5)); }
    box(g, k.mix(c, "#0c1430", .12), x, e, w, base - e); poly(g, k.mix(c, "#6f86bd", .16), x - 1, e, x + 3 * s, y, x + w - 3 * s, y, x + w + 1, e); poly(g, k.mix(c, RIM, .4), x + w - 3.8 * s, y, x + w - 3 * s, y, x + w + 1, e, x + w - .3, e);
    box(g, k.mix(c, "#a9b8e0", .45), x + 3 * s, y - .3, w - 6 * s, .6); box(g, dk, x - 1.4, e, w + 2.8, 1);
    const m = Math.floor(w / (8 * s)); for (let j = 0; j < m; j++) { const wx = x + (j + .5) * w / m; let on = r() < warm;
      poly(g, dk, wx - 2.3 * s, y + 3 * s, wx, y + .8 * s, wx + 2.3 * s, y + 3 * s); box(g, dk, wx - 1.9 * s, y + 2.8 * s, 3.8 * s, 5 * s); box(g, on ? k.mix(c, AM, .85) : k.mix(c, "#8ea6d8", .3), wx - 1.2 * s, y + 3.4 * s, 2.4 * s, 3.8 * s);
      for (let q = e + 4 * s; q < base; q += 9 * s) { on = r() < warm; box(g, on ? k.mix(c, AM, .75) : k.mix(c, "#0a1230", .4), wx - 1.3 * s, q, 2.6 * s, 5 * s); box(g, k.mix(c, "#9fb0dc", .22), wx - 1.8 * s, q + 5 * s, 3.6 * s, .6); if (on) box(g, dk, wx - .2, q, .4, 5 * s); } }
    x += w + (r() > .75 ? 3 : 0); } };
const tower = (g, k, x, y, s, c) => { box(g, c, x - 4 * s, y, 8 * s, 50); poly(g, c, x - 4.8 * s, y, x, y - 19 * s, x + 4.8 * s, y); poly(g, k.mix(c, "#f0c0b0", .3), x + 3.4 * s, y, x, y - 19 * s, x + 4.8 * s, y); box(g, k.mix(c, "#f0c0b0", .3), x + 3 * s, y, s, 50); box(g, k.mix(c, "#1c2b5c", .4), x - 1 * s, y + 4 * s, 2 * s, 6 * s); };
// distance between the two over the song: apart, courting, spinning, parted, back again, together only at the last moment
const KEY = [[0, 92], [.16, 40], [.32, 17], [.52, 24], [.64, 104], [.76, 40], [.88, 18], [.97, 11], [.99, 0], [2, 0]];
const far = (p) => { let i = 1; while (KEY[i][0] < p) i++; const a = KEY[i - 1], b = KEY[i], m = (p - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * m * m * (3 - 2 * m); };
// what only p decides, once per frame; lead: how many round trips one light is ahead (x.5 = opposite sides). It only ever grows, so no light flies backwards
const mood = (k, G, p) => { const R = far(p); return { R, F: k.ease((R - 34) / 58), end: k.ease((p - .97) / .02), go: 1 - k.ease((p - .86) / .1), lead: .5 + .5 * (k.ease(p / .3) + k.ease((p - .44) / .2) + k.ease((p - .65) / .21)), T: 20 + G.V / 45 }; };
// a round trip: rest over the terrace, out high over the roofs, skim the tiles, home low, then the other side
const where = (G, t, M, s) => { const c = 6.2832 * (t / M.T + (s > 0 ? M.lead : 0)), n = Math.sin(c), E = n * n * n * M.go, e = Math.abs(E), hump = Math.sin(3.1416 * e), a = t * 1.75, still = 1 - M.end, R = (M.R * (1 - M.F) + 13 * M.F) * (1 - Math.min(1, e * 1.6) * (1 - M.F) * Math.max(0, 1 - 13 / (M.R + .01))) * (1 + .22 * Math.sin(t * .45)) * still, z = s * Math.sin(a);
  return { x: G.f + E * (E > 0 ? G.V - 50 - G.f : G.f - 42) + Math.sin(t * .23) * 7 * still + s * R * Math.cos(a), y: 118 + Math.sin(t * .9) * 3 - hump * (5 + 19 * Math.cos(c) * Math.sign(n)) + e * e * 13 + z * Math.max(6.5 * still, R * .32), z: z * still, end: M.end }; };
// a smooth tapering ribbon along pts, from the light back to point m
const ribbon = (g, pts, m, w) => { const A = [], B = []; for (let j = 0; j <= m; j++) { const a = pts[Math.max(0, j - 1)], b = pts[j + 1], q = pts[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.sqrt(dx * dx + dy * dy) || 1, h = w * Math.pow(1 - j / m, 1.3); A.push([q.x - dy / d * h, q.y + dx / d * h]); B.push([q.x + dy / d * h, q.y - dx / d * h]); }
  const L = A.concat(B.reverse()); g.beginPath(); g.moveTo(L[0][0], L[0][1]); for (let j = 1; j < L.length - 1; j++) g.quadraticCurveTo(L[j][0], L[j][1], (L[j][0] + L[j + 1][0]) / 2, (L[j][1] + L[j + 1][1]) / 2); g.closePath(); g.fill(); };
const bulb = (k) => { if (!spr.bulb) { const c = document.createElement("canvas"), g = c.getContext("2d"); c.width = c.height = 60; k.glow(g, 30, 30, 30, "#ff9d50", .62, false); g.fillStyle = "#ffe6b4"; g.beginPath(); g.arc(30, 30, 5, 0, 7); g.fill(); spr.bulb = c; } return spr.bulb; };
SC["ennemie"] = { cd: "arcane-league-of-legends-season-2-soundtrack", song: /^ma meilleure ennemie/i,
back(g, W, H, u, k) { const G = geo(W, H, u, k), V = G.V, f = G.f, r = k.rng(7);
  k.sky(g, W, H, [[0, "#0b1536"], [.3, "#1b3266"], [.46, "#45609c"], [.56, "#8d86b4"], [.64, "#d9a3a4"], [1, "#d9a3a4"]]);
  g.scale(u, u); g.translate(0, H / u - Y0);
  k.glow(g, V * .74, 116, 130, "#ffb590", .42);
  for (let i = 0; i < V / 16; i++) { const x = r() * V, y = 62 + r() * 32, w = 26 + r() * 60; g.fillStyle = k.mix("#5c6fa8", "#f0b0ac", (y - 62) / 32, .2); g.beginPath(); g.ellipse(x, y, w, .8 + r() * 1.5, 0, 0, 7); g.fill(); }
  // far town in haze
  const h = "#7e80b0"; for (let x = -5; x < V;) { const w = 7 + r() * 13, y = 103 + r() * 6; poly(g, h, x, 130, x, y, x + w * .5, y - 2 - r() * 4, x + w, y, x + w, 130); x += w; }
  if (V > 600) { tower(g, k, V * .17, 90, 1, h); poly(g, h, V * .17, 112, V * .17 + 3, 101, V * .17 + 24, 101, V * .17 + 28, 112); } { const x = V * .7; tower(g, k, x - 15, 92, .8, h); tower(g, k, x + 15, 92, .8, h); box(g, h, x - 12, 98, 24, 30); g.fillStyle = h; g.beginPath(); g.ellipse(x, 98, 9, 11, 0, Math.PI, 0); g.fill(); box(g, h, x - 1.6, 82, 3.2, 6); poly(g, h, x - 1.8, 82.5, x, 76, x + 1.8, 82.5); g.strokeStyle = k.col("#f0c0b0", .45); g.lineWidth = 1; g.beginPath(); g.ellipse(x, 98, 8.4, 10.5, 0, -1.1, 0); g.stroke(); box(g, k.col("#f0c0b0", .35), x - 12, 98, 24, .6); for (let j = -2; j < 3; j++) box(g, k.col("#1c2b5c", .28), x + j * 4.4 - .7, 100.5, 1.4, 4); }
  tower(g, k, V * .47, 97, .65, h);
  row(g, k, V, r, 107, 7, 150, "#4c5f96", .2, .72); let q = g.createLinearGradient(0, 104, 0, 142); q.addColorStop(0, k.col("#a89ac4", 0)); q.addColorStop(1, k.col("#8f90c0", .4)); g.fillStyle = q; g.fillRect(0, 104, V, 40);
  row(g, k, V, r, 119, 8, 172, "#2b3c72", .3, 1); q = g.createLinearGradient(0, 122, 0, 152); q.addColorStop(0, k.col("#1a2550", 0)); q.addColorStop(1, k.col("#141d42", .8)); g.fillStyle = q; g.fillRect(0, 122, V, 60);
  // near wet roofs
  G.roofs.forEach((o, n) => { q = g.createLinearGradient(0, o.y, 0, 182); q.addColorStop(0, "#40548c"); q.addColorStop(.35, "#263768"); q.addColorStop(1, "#111a3a"); poly(g, q, o.a, 184, o.a + 15, o.y, o.b - 13, o.y, o.b, 184); });
  G.tiles.forEach((o) => { g.fillStyle = o.v > .5 ? k.col("#7f97d0", (o.v - .5) * .3) : k.col("#070c22", (.5 - o.v) * .5); g.fillRect(o.x, o.y, o.w, o.h); g.fillStyle = k.col("#060a1c", .5); g.fillRect(o.x, o.y, .5, o.h - 1.6); const e = o.y + o.h, m = o.x + o.w / 2; g.beginPath(); g.moveTo(o.x, e - 2.2); g.quadraticCurveTo(m, e + 1.6, o.x + o.w, e - 2.2); g.lineTo(o.x + o.w, e + .3); g.lineTo(o.x, e + .3); g.fill(); g.strokeStyle = k.mix("#8ba3dc", "#f0bcb8", o.x / V, .2 + o.v * .5 * k.cl((174 - o.y) / 30, 0, 1)); g.lineWidth = .6; g.beginPath(); g.moveTo(o.x + .9, e - 2.1); g.quadraticCurveTo(m, e + .7, o.x + o.w - .4, e - 2.3); g.stroke(); });
  G.roofs.forEach((o) => { box(g, "#1c2952", o.a + 13, o.y - 1.6, o.b - o.a - 25, 4); for (let x = o.a + 14; x < o.b - 14; x += 6) { box(g, k.mix("#8fa2d4", "#ecb9b4", x / V, .55), x, o.y - 2, 5.5, .7); box(g, "#0f1838", x + 5.5, o.y - 1.6, .5, 3); }
    poly(g, k.col("#070c22", .45), o.a, 184, o.a + 15, o.y, o.a + 19, o.y, o.a + 6, 184); poly(g, k.col(RIM, .35), o.b - 14, o.y, o.b - 13, o.y, o.b, 184, o.b - 1.4, 184);
    const y = o.y + 9; o.sk.forEach((x) => { poly(g, k.col("#060a1c", .5), x - 3, y + 15, x - 1, y - 1, x + 19, y - 1, x + 21, y + 15); poly(g, "#5a6da6", x - 2, y + 13, x, y - 2, x + 18, y - 2, x + 20, y + 13); q = g.createLinearGradient(0, y, 0, y + 12); q.addColorStop(0, "#ffd796"); q.addColorStop(1, "#b9705c"); if (!o.lit) { q = g.createLinearGradient(0, y, 0, y + 12); q.addColorStop(0, "#a9a0c8"); q.addColorStop(1, "#3c4f88"); } poly(g, q, x - .4, y + 11.5, x + 1.2, y - .7, x + 16.8, y - .7, x + 18.4, y + 11.5); box(g, "#3a4a80", x + 8.6, y - 1, .9, 13); box(g, "#3a4a80", x, y + 5, 18, .8); if (o.lit) k.glow(g, x + 9, y + 6, 26, AM, .26); });
    if (o.dm) { const x = o.dm, Y = o.y; poly(g, k.col("#060a1c", .5), x - 5, Y + 23, x - 1, Y + 4, x + 6, Y + 4, x + 6, Y + 23); box(g, "#33437a", x, Y + 1, 18, 20); box(g, RIM, x + 17.2, Y + 1, .8, 20); poly(g, "#4a5d98", x - 3, Y + 2.4, x + 9, Y - 8, x + 21, Y + 2.4); poly(g, "#33437a", x + 1.5, Y + 2.4, x + 9, Y - 4.4, x + 16.5, Y + 2.4); poly(g, k.mix("#4a5d98", RIM, .7), x + 9, Y - 8, x + 21, Y + 2.4, x + 19.4, Y + 2.4, x + 9, Y - 6.6); q = g.createLinearGradient(0, Y + 5, 0, Y + 18); q.addColorStop(0, "#ffd796"); q.addColorStop(1, "#b9705c"); box(g, "#141d41", x + 3.6, Y + 4.4, 10.8, 14); box(g, q, x + 4.4, Y + 5.2, 9.2, 12.4); box(g, "#33437a", x + 8.6, Y + 5, .8, 13); box(g, "#33437a", x + 4.4, Y + 10, 9.2, .7); box(g, "#8fa2d4", x + 2.6, Y + 18.4, 12.8, .8); k.glow(g, x + 9, Y + 12, 25, AM, .26); }
    if (o.an) { const x = o.an, Y = o.y; box(g, "#141c40", x, Y - 21, .8, 21); [[-19.5, 6], [-17, 5], [-14.5, 4]].forEach((v) => box(g, "#141c40", x + .4 - v[1], Y + v[0], v[1] * 2, .6)); box(g, k.col(RIM, .5), x + .8, Y - 21, .35, 19); }
    const cx = o.cx; poly(g, k.col("#060a1c", .5), cx - 14, o.y + 17, cx, o.y + 6, cx + o.cw - 3, o.y + 13, cx + 2, o.y + 20); stack(g, k, cx, o.y - 15, o.cw, 29, "#2a376a", .75, o.pots); for (let j = 0; j < 7; j++) for (let i = 0; i < Math.round(o.cw / 5); i++) if (r() > .4) box(g, k.col("#7f92cc", .24), cx + 1 + i * 4.2 + (j % 2) * 1.6, o.y - 11 + j * 3.4, 3, 1.5); });
  // terrace: parapet, wet floor of slabs, iron rail
  box(g, "#141d41", f - 60, 158, 120, 26); box(g, "#0e1533", f - 60, 161.5, 120, 1.6); for (let x = f - 56; x < f + 58; x += 8) box(g, "#0e1533", x, 163, 3, 4);
  g.save(); g.beginPath(); [[f - 55, 142], [f + 55, 142], [f + 64, 158], [f - 64, 158]].forEach((v) => g.lineTo(v[0], v[1])); g.clip(); q = g.createLinearGradient(0, 142, 0, 158); q.addColorStop(0, "#8a86b4"); q.addColorStop(.5, "#4d5f98"); q.addColorStop(1, "#2c3c70"); g.fillStyle = q; g.fillRect(f - 70, 140, 140, 20);
  const ys = [142, 144.6, 147.9, 152.2, 158]; for (let j = 0; j < 4; j++) for (let i = 0; i < 12; i++) { const X = (n, y) => f + (n - 6) / 6 * (55 + (y - 142) * .56), a = ys[j], b = ys[j + 1]; if ((i + j) % 2) poly(g, k.col("#121b40", .5), X(i, a), a, X(i + 1, a), a, X(i + 1, b), b, X(i, b), b); }
  for (let i = -5; i < 6; i++) { q = g.createLinearGradient(0, 142, 0, 156); q.addColorStop(0, k.col(AM, .4)); q.addColorStop(1, k.col(AM, 0)); g.fillStyle = q; g.fillRect(f + i * 10, 142, 1.6, 14); } g.restore();
  box(g, "#7f8fc4", f - 64, 157.6, 128, 1); box(g, "#26346a", f - 65, 158.6, 130, 2.6); box(g, k.col("#f0c0b0", .5), f + 20, 157.6, 44, .8);
  const ir = "#0d1433"; for (let x = f - 54; x <= f + 54; x += 3.6) box(g, ir, x, 132.5, .7, 10); box(g, ir, f - 55, 131.6, 110, 1.4); box(g, ir, f - 55, 140, 110, .8); box(g, k.col("#aab6e4", .6), f - 55, 131.3, 110, .5);
  [-1, 1].forEach((s) => { box(g, ir, f + s * 55 - .9, 94, 1.8, 50); box(g, k.col(RIM, .6), f + s * 55 + .5, 94, .5, 50); box(g, ir, f + s * 55 - 2.4, 142, 4.8, 3); });
  // two chairs and a small table, pots of box and lavender
  const seat = (x, s) => { box(g, k.col("#060a1c", .35), x - 4, 152.4, 9, 1.2); box(g, ir, x - 2.5, 146.6, 5, 1); [-2.4, 1.8].forEach((d) => box(g, ir, x + d, 147, .7, 6)); box(g, ir, x + (s < 0 ? -2.8 : 2.1), 139.6, .8, 7.6); box(g, ir, x + (s < 0 ? -3.2 : 1.6), 139.4, 1.7, 2.6); };
  [f + 28.2, f + 50.1].forEach((x) => box(g, "#93a0d0", x - .4, 139, 1.7, .5)); [f + 28.5, f + 45.5].forEach((x) => box(g, "#7685bd", x, 146.2, 5, .5)); seat(f + 31, -1); seat(f + 48, 1); box(g, k.col("#060a1c", .35), f + 35, 153, 10, 1.3); box(g, ir, f + 35, 143.4, 9.4, 1.1); box(g, "#93a0d0", f + 35, 143, 9.4, .5); box(g, ir, f + 39.3, 144, .9, 9); box(g, ir, f + 37, 152.8, 5.4, .8);
  [[-49, 5], [-41, 3.6], [-55, 4]].forEach((o) => { const x = f + o[0], s = o[1]; box(g, k.col("#060a1c", .4), x - s, 153.6, s * 2.2, 1.2); poly(g, "#5a4260", x - s * .8, 154.2 - s * 1.5, x + s * .8, 154.2 - s * 1.5, x + s * .55, 154.2, x - s * .55, 154.2); for (let i = 0; i < 40; i++) { const a = r() * 6.3, d = Math.sqrt(r()) * s * 1.15; g.fillStyle = k.mix("#13243f", "#4d6d8a", r() * .4 + (Math.cos(a) * d > 1 ? .4 : 0)); g.beginPath(); g.arc(x + Math.cos(a) * d, 154 - s * 2.3 + Math.sin(a) * d, .9, 0, 7); g.fill(); } });
  // dark near edge
  stack(g, k, V - 25, 113, 34, 72, "#0c1230", .1, 3); box(g, k.col("#6d80ba", .35), V - 25, 116, .7, 70); stack(g, k, -12, 124, 27, 62, "#0c1230", .55, 2); },
move(g, W, H, u, k, t, p) { p = k.cl(p || 0, 0, 1); const G = geo(W, H, u, k), V = G.V, f = G.f; g.scale(u, u); g.translate(0, H / u - Y0);
  const night = k.ease(p * 1.1); box(g, k.col("#0a1236", night * .24), 0, 0, V, 182);
  for (let i = 0; i < V / 13; i++) { const x = (i * 61.8 + 17) % V, y = 60 + (i * 37) % 30, a = night * (.35 + .3 * Math.sin(t * .9 + i * 2)); if (!i) g.fillStyle = "#dfe8ff"; g.globalAlpha = k.cl(a, 0, 1); g.fillRect(x, y, .9, .9); } g.globalAlpha = 1;
  const by = (o) => { const x = o.cx + o.cw / 2; return x > V - 34 ? [V - 24, 114] : x < 14 ? [14, 124] : [x, o.y - 20]; };
  G.roofs.forEach((o, n) => { const c = by(o); if (n % 2 === 0 && o.b > 0 && o.a < V) for (let i = 0; i < 6; i++) { const m = (t * .09 + i / 6) % 1; puff(g, k, "#a9b0d8", c[0] + m * 20 + Math.sin(m * 6 + t * .4) * 3 * m, c[1] - m * 36, 3 + m * 9, 2.5 + m * 7, .26 * Math.sin(m * 3.14)); } }); g.globalAlpha = 1;
  // strings of lamps
  const b = k.beat(t, 72), lamp = bulb(k), dots = [], line = (x0, y0, x1, y1, sag, n) => { sag += Math.sin(t * .8 + x0) * .7; g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag * 2, x1, y1); for (let i = 1; i < n; i++) { const m = i / n; dots.push(x0 + (x1 - x0) * m, y0 + (y1 - y0) * m + sag * 4 * m * (1 - m) + 1.8, .74 + .14 * Math.sin(t * 1.3 + i * 1.9) + ((i + b.n) % 4 ? 0 : .12 * b.hit)); } };
  g.strokeStyle = "#0d1433"; g.lineWidth = .7; g.beginPath();
  line(f - 55, 95, f + 55, 95, 7, 11);
  let R = G.roofs.filter((o) => o.a > f), px = f + 55, py = 95; R.forEach((o) => { const c = by(o); if (c[0] - px > 12) line(px, py, c[0], c[1] + 2, 8, Math.round((c[0] - px) / 10.5)); px = c[0]; py = c[1] + 2; }); px = f - 55; py = 95; G.roofs.filter((o) => o.a < f - 60).forEach((o) => { const c = by(o); if (px - c[0] > 12) line(c[0], c[1] + 2, px, py, 6, Math.max(2, Math.round((px - c[0]) / 10.5))); px = c[0]; py = c[1] + 2; });
  g.stroke(); g.globalCompositeOperation = "lighter"; for (let i = 0; i < dots.length; i += 3) { g.globalAlpha = k.cl(dots[i + 2], 0, 1); g.drawImage(lamp, dots[i] - 7.5, dots[i + 1] - 7.5, 15, 15); }
  // the pair: light on the wet tiles, then trails, then the two sparks
  const M = mood(k, G, p), L = [-1, 1].map((s) => where(G, t, M, s)), C = [CY, PK], end = M.end, wide = 66 + end * 124, Q = G.open;
  L.forEach((o, i) => { const X = o.x + (i * 2 - 1) * 70 * end - 3; let a = 0, b = Q.length; while (a < b) { const m = (a + b) >> 1; if (Q[m].x < X - wide) a = m + 1; else b = m; } g.fillStyle = C[i];
    for (; a < Q.length && Q[a].x < X + wide; a++) { const q = Q[a], dx = q.x - X, dy = (q.y - o.y - 12) * (.85 - end * .3), d = Math.sqrt(dx * dx + dy * dy); if (d < wide * .8) { const m = 1 - d / wide / .8, l = m * (.35 + m * .65) * (1 - end * .4); if (l < .04) continue; const sh = Math.max(0, 1 - Math.abs(dx) / 7) * (1 - end); g.globalAlpha = Math.min(1, l * (.34 + q.v * .36 + sh * .3)); g.fillRect(q.x + .6, q.y, q.w - .6, q.h - 1.5); g.globalAlpha = Math.min(1, l * (.75 + q.v * .75 + sh)); g.fillRect(q.x + 1.5, q.y + q.h - 1.6, q.w - 2.7, .9); } }
    const on = k.cl((70 - Math.abs(o.x - f)) / 12, 0, 1), gy = 150 + o.z * 4; if (on) { puff(g, k, C[i], o.x, gy, 34 + end * 30, 8, .8 * on); puff(g, k, C[i], o.x, gy + 1, 3, 8, .9 * on); } puff(g, k, C[i], o.x, o.y, 44 + end * 40, 38 + end * 10, .4 - end * .12); });
  for (let i = 0; i < 4; i++) { const m = (t * .32 + i * .25) % 1, n = Math.floor(t * .32 + i * .25) * 4 + i, x = f - 34 + (n * 23.7) % 60, y = 147 + (n * 3.1) % 7; g.globalAlpha = .4 * (1 - m); g.strokeStyle = "#a9bcf0"; g.lineWidth = .6; g.beginPath(); g.ellipse(x, y, 1 + m * 8, .3 + m * 1.7, 0, 0, 7); g.stroke(); }
  L.forEach((o, i) => { const pts = [o]; for (let j = 1; j < 30; j++) pts.push(where(G, t - j * .06, M, i * 2 - 1)); g.fillStyle = C[i]; [[28, 1.1, .3], [20, 1.5, .3], [12, 1.8, .4], [6, 1.9, .5]].forEach((v) => { g.globalAlpha = v[2] * (1 - end * .6); ribbon(g, pts, v[0], v[1]); });
    for (let j = 0; j < 7; j++) { const n = Math.floor(t * 2.5 - j / 1), age = (t * 2.5 - n) / 2.5, c = where(G, t - age, M, i * 2 - 1), m = 1 - age / 3; if (m > 0) { g.globalAlpha = m * .8; g.fillStyle = C[i]; g.fillRect(c.x + Math.sin(n * 7.3) * 4 * age, c.y + age * age * 4 + age * 3, 1, 1); } } });
  L.forEach((o, i) => { const s = 1 + o.z * .16; puff(g, k, C[i], o.x, o.y, 12 * s, 12 * s, 1 - end * .45); g.globalAlpha = 1; g.fillStyle = i ? "#ffe3f1" : "#e0f8ff"; g.beginPath(); g.arc(o.x, o.y, 2.1 * s, 0, 7); g.fill(); });
  if (end > 0) { puff(g, k, "#d9b8ff", L[0].x, L[0].y, 70 * end, 46 * end, .24 * end); }
  g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; } };
}
{ // two shores part; the river between them keeps running
  const VN = 25;
  let S = null;
  const sheet = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.ceil(w * q); c.height = Math.ceil(h * q); const x = c.getContext("2d"); x.scale(q, q); f(x); return c; };
  const line = (g, a) => { g.beginPath(); a.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); };
  // one shore, drawn with its tip at x = 0 and the river to the right
  const shore = (g, L, hy, H, W, u, k, z, seed) => {
    const r = k.rng(seed), D = H - hy, e = u * z, y0 = hy + 6 * u;
    const top = (x) => { const d = -x / e; return y0 - 7 * e * k.ease(d / 22) - 12 * e * k.ease((d - 48) / 90) - Math.sin(d * .11) * .8 * e; };
    const tree = (x, h, w) => { const b = top(x) + 1.5 * e; g.fillStyle = "#1a0b30"; g.fillRect(x - .5 * e, b - h * .5, e, h * .5);
      for (let i = 0; i < 46; i++) { const a = r() * 6.28, q = Math.sqrt(r()), px = x + Math.cos(a) * q * w, py = b - h * .62 + Math.sin(a) * q * h * .38, l = (px - x) / w - (py - b + h * .62) / h; g.fillStyle = k.mix("#1c0c33", "#6d2a62", l > .35 ? l * .75 : r() * .12); g.beginPath(); g.arc(px, py, (1 + r() * 1.3) * e, 0, 7); g.fill(); } };
    const pop = (x, h) => { const b = top(x) + 1.5 * e; for (const m of [0, 1]) { g.fillStyle = m ? "#54215a" : "#180a2d"; g.beginPath(); g.moveTo(x + m * .5 * e, b - h); g.quadraticCurveTo(x + 3.4 * e, b - h * .35, x + .8 * e, b); g.lineTo(x + m * 1.5 * e, b); g.quadraticCurveTo(x + (m ? 2.2 : -3.4) * e, b - h * .35, x + m * .5 * e, b - h); g.fill(); } };
    for (let x = -60 * e; x > -L; x -= (9 + r() * 15) * e) r() < .35 ? pop(x, (19 + r() * 8) * e) : tree(x, (12 + r() * 7) * e, (5 + r() * 4) * e);
    pop(-47 * e, 25 * e); pop(-42.5 * e, 19 * e);
    // land
    const bank = [[0, y0], [-.018 * W, hy + D * .15], [-.075 * W, hy + D * .24], [-.095 * W, hy + D * .36], [-.085 * W, hy + D * .48], [-.13 * W, hy + D * .62], [-.2 * W, hy + D * .75], [-.215 * W, hy + D * .9], [-.25 * W, H + 4]];
    const curve = () => { for (let i = 1; i < bank.length - 1; i++) g.quadraticCurveTo(bank[i][0], bank[i][1], (bank[i][0] + bank[i + 1][0]) / 2, (bank[i][1] + bank[i + 1][1]) / 2); };
    let q = g.createLinearGradient(0, hy - 14 * u, 0, H); q.addColorStop(0, "#4a1d58"); q.addColorStop(.3, "#2b1143"); q.addColorStop(1, "#0d0519"); g.fillStyle = q;
    g.beginPath(); g.moveTo(0, y0); curve(); g.lineTo(-L, H + 4); for (let x = -L; x < 0; x += 3 * u) g.lineTo(x, top(x)); g.closePath(); g.fill();
    g.save(); g.clip();
    for (let j = 1; j < 8; j++) { const m = Math.pow(j / 8, 1.35) * D * 1.15, f = (x) => top(x) + m * (1 + .22 * Math.sin(x / (46 * u) + j * 1.3)) - x / L * m * .25; g.beginPath(); g.moveTo(0, H + 9); for (let x = 0; x > -L; x -= 5 * u) g.lineTo(x, f(x)); g.lineTo(-L, H + 9); g.fillStyle = j % 2 ? "rgba(122,44,110,.17)" : "rgba(16,5,36,.34)"; g.fill();
      for (let i = 0; i < L / u / 7; i++) { const x = -r() * L, y = f(x) + r() * 3 * u, h = (1.6 + j * .75 + r() * 2) * u; g.strokeStyle = r() < .4 ? k.col("#c25a7c", .5 - j * .045) : k.col("#0d0419", .75); g.lineWidth = .7 * u; g.beginPath(); for (const n of [-1, 0, 1]) { g.moveTo(x + n * .7 * u, y); g.lineTo(x + n * h * .4 + .5 * u, y - h * (n ? .75 : 1)); } g.stroke(); } }
    g.strokeStyle = k.col("#ff9c78", .5); g.lineWidth = 1.3 * u; g.beginPath(); for (let x = 0; x > -L * .6; x -= 3 * u) g.lineTo(x, top(x)); g.stroke();
    k.glow(g, -20 * e, top(-20 * e) + 2 * e, 30 * e, "#ff9a4a", .5);
    g.strokeStyle = k.col("#e0905c", .5); g.lineWidth = 1.7 * e; g.beginPath(); g.moveTo(-23 * e, top(-23 * e)); g.quadraticCurveTo(-13 * e, y0 + 2 * e, -2 * e, y0 + .8 * e); g.stroke(); g.restore();
    g.strokeStyle = k.col("#ff9a6a", .75); g.lineWidth = 1.1 * u; g.beginPath(); g.moveTo(0, y0); curve(); g.stroke();
    // flat stones at the water's edge
    for (const [n, dx, R] of [[3, 4, 7], [3, 11, 3.6], [5, 5, 9], [6, 15, 4.6]]) { const x = bank[n][0] + dx * u, y = bank[n][1] + 2 * u, w = R * u; g.fillStyle = "rgba(8,6,30,.5)"; g.beginPath(); g.ellipse(x + w * .15, y + w * .1, w * 1.25, w * .3, 0, 0, 7); g.fill();
      g.fillStyle = "#1b0d33"; g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w * .8, y - w * .55, x - w * .1, y - w * .5); g.quadraticCurveTo(x + w * .8, y - w * .5, x + w, y); g.quadraticCurveTo(x, y + w * .22, x - w, y); g.fill();
      g.strokeStyle = "#f09a80"; g.lineWidth = .8 * u; g.beginPath(); g.moveTo(x - w * .3, y - w * .5); g.quadraticCurveTo(x + w * .7, y - w * .5, x + w * .95, y - w * .06); g.stroke(); }
    // reeds on the bank
    for (let i = 0; i < 46; i++) { const n = 2 + Math.floor(r() * 6), b = bank[n], x = b[0] - (r() * 13 - 1) * u, y = b[1] + (r() * 8 - 2) * u, h = (4 + n * 1.5 + r() * 5) * u; g.strokeStyle = r() < .25 ? "#7c2f63" : "#13081f"; g.lineWidth = .9 * u; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * .6, x + (1 + r() * 3) * u, y - h); g.stroke(); }
    // house: gable end faces the river
    const hx = -31 * e, by = top(-24 * e) + 1.2 * e;
    g.fillStyle = "rgba(8,2,16,.32)"; g.beginPath(); g.ellipse(hx + 8 * e, by + .4 * e, 12.5 * e, 1.2 * e, 0, 0, 7); g.fill();
    g.fillStyle = "#2c1240"; g.fillRect(hx - 5 * e, by - 9 * e, 14 * e, 9 * e);
    g.fillStyle = "#6b2c5c"; line(g, [[hx + 9 * e, by], [hx + 9 * e, by - 9 * e], [hx + 13.5 * e, by - 15.5 * e], [hx + 18 * e, by - 9 * e], [hx + 18 * e, by]]); g.fill();
    g.fillStyle = "#1a0a2e"; g.fillRect(hx - 1 * e, by - 19 * e, 2.6 * e, 6 * e); line(g, [[hx - 6.5 * e, by - 8.4 * e], [hx - 2.5 * e, by - 16 * e], [hx + 13.6 * e, by - 16 * e], [hx + 9 * e, by - 8.4 * e]]); g.fill();
    g.strokeStyle = "#ff9d63"; g.lineWidth = .9 * e; line(g, [[hx + 13.4 * e, by - 16 * e], [hx + 18.9 * e, by - 8.3 * e]]); g.stroke();
    g.fillStyle = "#ffd58c"; g.fillRect(hx + 11.7 * e, by - 9 * e, 3.6 * e, 4.4 * e); g.fillRect(hx - 2.6 * e, by - 6.4 * e, 2.6 * e, 3 * e); g.fillRect(hx + 3 * e, by - 6.4 * e, 2.6 * e, 3 * e);
    g.fillStyle = "#6b2c5c"; g.fillRect(hx + 13.2 * e, by - 9 * e, .6 * e, 4.4 * e); g.fillRect(hx + 11.7 * e, by - 7 * e, 3.6 * e, .5 * e);
    // jetty, someone at the end of it, a lamp
    const jy = y0 + .6 * e; g.fillStyle = "#12071f"; for (const x of [3, 10, 17, 23]) g.fillRect(x * e, jy, 1.2 * e, 5 * e); g.fillStyle = "#2d1238"; g.fillRect(-5 * e, jy - .3 * e, 31 * e, 1.8 * e); g.fillStyle = "#f08a5c"; g.fillRect(-1 * e, jy - .5 * e, 27 * e, .6 * e);
    g.fillStyle = "#12071f"; g.fillRect(23.4 * e, jy - 10 * e, .8 * e, 10 * e); g.fillRect(23.4 * e, jy - 10 * e, 2.8 * e, .7 * e);
    line(g, [[16.6 * e, jy - .4 * e], [17.2 * e, jy - 5.8 * e], [18.9 * e, jy - 5.8 * e], [19.7 * e, jy - .4 * e]]); g.fill(); g.beginPath(); g.arc(18.1 * e, jy - 7 * e, 1.25 * e, 0, 7); g.fill();
  };
  const make = (g, W, H, u, k) => {
    const q = g.canvas.width / W, id = W + "/" + H + "/" + q; if (S && S.id === id) return S;
    const hy = Math.round(H * .5), D = H - hy, L = .54 * W + 12 * u, r = k.rng(48), wide = W > 700, vx = W * .555;
    // rows of the river: closer together far away. l is the depth the light travels along, so speed grows towards the viewer
    const rows = []; for (let j = 0; j < VN; j++) { const v = .004 + 1.05 * Math.pow(j / (VN - 1), 1.5), n = Math.sqrt(v); rows.push({ y: hy + D * v, w: W * (.05 + .74 * Math.pow(v, .7)), c: vx + W * .085 * n * Math.sin(5.2 * n + .5), l: 4.4 * Math.log(v + .06) }); }
    const N = wide ? 54 : 42, cs = ["#24508c", "#2b8a9e", "#8a4596", "#f0645f", "#ff914f", "#ffbf66"], rib = [];
    for (let i = 0; i < N; i++) { const s = -1.15 + 2.3 * (i + .5 + (r() - .5) * .6) / N, m = Math.abs(s) * 1.25 + (r() - .5) * .45; rib.push({ s, a: 1.02 / N * (.4 + r() * .8), f: r() * 6.28, c: r() < .3 ? 0 : m < .15 ? 5 : m < .34 ? 4 : m < .52 ? 3 : m < .72 ? 2 : 1 }); }
    rib.sort((a, b) => a.c - b.c);
    // soft light, hills and stars made once, the sky layer twice a second
    const spot = (h) => sheet(64, 64, 1, (c) => k.glow(c, 32, 32, 32, h, 1, false)), sun = spot("#ffb060"), lamp = spot("#ffbc58");
    const hills = [["#a03c80", 15, 47, 0], ["#6a2670", 9, 29, 2]].map((m, n) => [-1, 1].map((d) => sheet(W * .7, 24 * u, q, (c) => { const w = W * .7; c.fillStyle = m[0]; c.beginPath(); c.moveTo(0, 24 * u); for (let x = 0; x <= w; x += 3 * u) c.lineTo(x, 23 * u - k.ease(x / (90 * u)) * (m[1] * .6 + Math.sin(x / (m[2] * u) + m[3] + d) * m[1] * .3 + Math.sin(x / (11 * u) + d) * .7) * u); c.lineTo(w, 24 * u); c.fill(); })));
    const sr = k.rng(9), stars = []; for (let i = 0; i < W / u / 12; i++) stars.push([sr() * W, (52 + sr() * 25) * u * (hy / (91 * u)), .35 + .4 * sr()]);
    const y = 58 * u * .8, land = (z, sd) => sheet(L + 40 * u, H - y, q, (c) => { c.translate(L, -y); shore(c, L, hy, H, W, u, k, z, sd); });
    const far = sheet(W, hy, q, () => {}), fg = far.getContext("2d");
    return S = { id, far, fg, key: "", hy, D, L, y, vx, rows, rib, cs, sun, lamp, hills, stars, a: land(1, 7), b: land(.8, 21) }; };
  const drawAt = (g, c, x, y, q) => g.drawImage(c, x, y, c.width / q, c.height / q);
  SC["eventually"] = { cd: "tame-impala-currents", song: /^eventually/i,
    back(g, W, H, u, k) { const o = make(g, W, H, u, k), h = o.hy / H;
      k.sky(g, W, H, [[0, "#1b0d3a"], [h * .55, "#4a1f78"], [h * .8, "#b03a86"], [h, "#ff9552"], [h + .001, "#d0607c"], [h + .07, "#5b3a86"], [h + .2, "#1f3a70"], [1, "#0c1c44"]]); },
    far(g, o, W, u, k, t, p, q) { const hy = o.hy, vx = o.vx, E = k.ease(p) * .6 + p * .4; g.clearRect(0, 0, W, hy);
      // sky: slow bands
      [["#6a2a90", .40], ["#a5358f", .45], ["#dc4d80", .5], ["#ff7d55", .55], ["#ffb36b", .6]].forEach((b, i) => { const y = hy - (39 - i * 8) * u; g.fillStyle = k.col(b[0], b[1] * (1 - p * .35)); g.beginPath(); g.moveTo(0, hy + 1); for (let x = 0; x <= W + 20; x += W / 26) g.lineTo(x, y + (Math.sin(x / (72 * u) + i * 1.9 + t * (.10 + i * .02)) * 2.6 + Math.sin(x / (31 * u) - t * .13 + i) * 1.1) * u + Math.abs(x - vx) / W * 7 * u); g.lineTo(W, hy + 1); g.fill(); });
      if (p > .02) { const n = g.createLinearGradient(0, 0, 0, hy); n.addColorStop(0, k.col("#150a38", .8 * p)); n.addColorStop(1, k.col("#3a1670", .3 * p)); g.fillStyle = n; g.fillRect(0, 0, W, hy);
      }
      g.globalCompositeOperation = "lighter"; g.globalAlpha = .75 - .3 * p; g.drawImage(o.sun, vx - 90 * u, hy - 90 * u, 180 * u, 180 * u); g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
      // far hills
      o.hills.forEach((h, n) => h.forEach((c, i) => { const d = i ? 1 : -1; g.save(); g.translate(vx + d * ((6 + n * 14) * u + E * W * .035 * (n + 1)), hy - 23 * u); g.scale(d, 1); drawAt(g, c, 0, 0, q); g.restore(); }));
    },
    move(g, W, H, u, k, t, p) {
      const o = make(g, W, H, u, k), q = g.canvas.width / W, hy = o.hy, D = o.D, E = k.ease(p) * .6 + p * .4, vx = o.vx, hit = .5 + .5 * Math.sin(t * 2.1), soft = (c, x, y, r, a) => { g.globalAlpha = k.cl(a, 0, 1); g.drawImage(c, x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };
      const key = Math.floor(t * 2) + "/" + Math.round(p * 400); if (o.key !== key) { this.far(o.fg, o, W, u, k, Math.floor(t * 2) / 2, Math.round(p * 400) / 400, q); o.key = key; }
      drawAt(g, o.far, 0, 0, q); if (p > .02) { g.fillStyle = "#ffe6d8"; o.stars.forEach((s, i) => { g.globalAlpha = k.cl(p * s[2] * (.75 + .25 * Math.sin(t * .8 + i * 2)), 0, 1); g.fillRect(s[0], s[1], u, u); }); g.globalAlpha = 1; }
      g.globalCompositeOperation = "lighter"; g.globalAlpha = .75 - .3 * p; g.drawImage(o.sun, 0, 32, 64, 32, vx - 90 * u, hy, 180 * u, 90 * u); g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
      // the currents: each lane is a chain of long lenses of light sliding downstream; the river widens as the shores part
      const R = o.rows, wd = .72 + .5 * E, A = R.map((w) => w.c + Math.sin(w.l * .55 - t * .5) * w.w * .02), M = R.map((w) => w.w * wd);
      let cur = -1; for (const b of o.rib) { if (b.c !== cur) { if (cur >= 0) g.fill(); cur = b.c; g.fillStyle = o.cs[cur]; g.beginPath(); } const back = [];
        for (let j = 0; j < VN; j++) { const w = R[j], z = .5 + .5 * Math.sin(w.l - t * 1.5 + b.f), a = b.a * (.05 + z * z), x = A[j] + (b.s + .022 * Math.sin(w.l * .45 - t * .4 + b.f * 2)) * M[j], h = a * M[j]; j ? g.lineTo(x - h, w.y) : g.moveTo(x - h, w.y); back.push(x + h, w.y); }
        for (let j = back.length - 2; j >= 0; j -= 2) g.lineTo(back[j], back[j + 1]); } g.fill();
      // dusk settles on the near water
      const n = g.createLinearGradient(0, hy, 0, H); n.addColorStop(0, k.col("#ffb070", .4 * (1 - p * .6))); n.addColorStop(.22, k.col("#2a2a70", .04 + .16 * p)); n.addColorStop(1, k.col("#081236", .3 + .2 * p)); g.fillStyle = n; g.fillRect(0, hy, W, D);
      // bright threads carried downstream
      g.lineCap = "round"; const nt = W > 700 ? 40 : 22, at = (v, s) => { const n = Math.sqrt(v); return vx + W * .085 * n * Math.sin(5.2 * n + .5) + s * W * (.05 + .74 * Math.pow(v, .7)) * wd; };
      for (let i = 0; i < nt; i++) { const f = (t * (.075 + (i % 5) * .009) + i * .618) % 1, s = -.95 + 1.9 * ((i * .381966) % 1), a = Math.sin(f * Math.PI); g.strokeStyle = k.col(Math.abs(s) < .5 ? "#ffe0b0" : "#9fe0dc", a * .7); g.lineWidth = (.4 + f * .75) * u; g.beginPath();
        for (let j = 0; j < 6; j++) { const v = .02 * Math.pow(52, f + j * .024); g.lineTo(at(v, s), hy + D * v); } g.stroke(); }
      // the two shores
      const side = (c, x, d, z, f) => { const e = u * z, y0 = hy + 6 * u, lx = x + d * 26 * e, ly = y0 - 8 * e, sw = Math.sin(t * 1.1 + f) * .7 * e;
        for (let i = 0; i < 9; i++) { const w = (5.5 - i * .3) * e * (.7 + .3 * Math.sin(t * 2 + i * 2.1 + f)); g.fillStyle = k.col("#ffe0a0", .85 - i * .085); g.fillRect(lx - w / 2 + Math.sin(t * 1.4 + i * 1.3 + f) * e, y0 + (4 + i * 3.1) * e, w, 1.2 * e); }
        g.save(); g.translate(x, 0); g.scale(d, 1); drawAt(g, c, -o.L, o.y, q); g.restore();
        for (let i = 0; i < 11; i++) { const a = (t * .06 + i / 11 + f) % 1; g.fillStyle = k.col("#e7a3b4", .17 * (1 - a) * Math.min(1, a * 6)); g.beginPath(); g.arc(x - d * 30.7 * e + (a * a * 15 + Math.sin(a * 6 + t * .5) * 1.4) * e, y0 - 26 * e - a * 17 * e, (1.1 + a * 3) * e, 0, 7); g.fill(); }
        g.globalCompositeOperation = "lighter"; soft(o.lamp, x - d * 17.5 * e, y0 - 13 * e, 24 * e, .6 + .05 * hit); soft(o.lamp, lx + sw, ly, 17 * e, .7 + .07 * hit); g.globalCompositeOperation = "source-over"; g.fillStyle = "#fff0c0"; g.beginPath(); g.arc(lx + sw, ly, 1.35 * e, 0, 7); g.fill(); };
      const br = Math.sin(t * .35) * .6 * u, mv = (a, b) => a + (b - a) * E; side(o.b, mv(vx + 30 * u, W * .885) - br, -1, .8, 2); side(o.a, mv(vx - 36 * u, W * .155) + br, 1, 1, 0);
    } };
}
{
  // lengths in units of u. x 0 = pole of the carousel, y 0 = eye level (horizon). s = perspective scale, 1 at the pole.
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, D = 300, R = 94, RH = 79, FL = 19, GR = 24.5, TB = 21, TT = 28, AP = 56, N = 7, EYE = 62, CW = 214, CT = 64, CB = 40;
  let A = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const poly = (g, a, c) => { g.fillStyle = c; g.beginPath(); a.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fill(); };
  const ell = (g, x, y, a, b, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); };
  const P = (r, f, e) => { const s = D / (D - r * cos(f)); return [r * sin(f) * s, e * s]; };
  const rgb = {}, C3 = (h) => rgb[h] || (rgb[h] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  // paint under the light of the moment: w bulbs, m moon, d nearness 0..1
  let memo = {}, mk = "";
  const lit = (w, m) => { w = Math.round(w * 200) / 200; m = Math.round(m * 200) / 200; if (mk !== w + "|" + m) { mk = w + "|" + m; memo = {}; } const f = [w * 1.08 + m * .54 + .13, w * .9 + m * .64 + .13, w * .66 + m * .84 + .2], M = memo; return (h, d) => { const n = Math.round(d * 64), e = M[h] || (M[h] = []); if (e[n]) return e[n]; const c = C3(h); return e[n] = "rgb(" + c.map((v, i) => Math.min(255, Math.round(v * f[i] * n / 64))) + ")"; }; };
  const angle = (t, p) => .025 * t + 18 * (1 - (1 - p) * (1 - p)) - 25.95;

  // ---- one wooden horse: round limbs in 3D [forward, up, out, radius], turned by yaw, painted in soft steps
  const LEG = [[[6.4, -1, 1.7, 2.9], [11.6, -3.6, 2.1, 1.45], [11, -8.4, 2, .85], [12.2, -10, 2, 1.2]], [[-7, 0, 1.8, 3.5], [-6.2, -4.8, 2.2, 2.1], [-10.4, -8, 2.2, 1.15], [-9.6, -12, 2.2, .85], [-8.5, -13.4, 2.2, 1.2]]],
    LEF = [[[6, -1.4, -1.7, 2.8], [9.2, -6.6, -2, 1.35], [5.8, -9.4, -2, .85], [5.4, -11.2, -2, 1.15]], [[-7, 0, -1.8, 3.5], [-8.8, -4.6, -2.2, 1.9], [-13.4, -6.6, -2.2, 1.1], [-14.6, -10.6, -2.2, .85], [-14, -12.2, -2.2, 1.15]]],
    BODY = [[-7.4, 1.2, 0, 4.5], [-2, .1, 0, 4.2], [3.6, .5, 0, 4.7], [7, 2, 0, 4]], NECK = [[6.6, 3, 0, 4], [9.6, 8, 0, 2.9], [10.9, 12.2, 0, 2.2]], HEAD = [[11.2, 12.5, 0, 2.35], [13.9, 10.4, 0, 1.55], [15.9, 8.5, 0, 1.2]],
    MANE = [[11.4, 15.2, 0, .8], [9.4, 14.2, 0, 1.6], [7.6, 11.6, .3, 1.9], [5.6, 8.8, .6, 1.9], [3.6, 6.6, .5, 1.2]], TAIL = [[-11, 3.6, 0, 1.2], [-14, 3.8, 0, 1.9], [-16, .4, 0, 2.1], [-15.8, -4.4, 0, 1.6], [-17.6, -8, 0, .5]];
  const horse = (g, yaw, c, L, d, moon) => {
    const cy = cos(yaw), sy = sin(yaw), X = (q) => q[0] * cy + q[2] * sy, Z = (q) => q[2] * cy - q[0] * sy;
    const limb = (a, cols, lx) => cols.forEach((col, n) => { const sh = [1, .74, .4][n], off = [0, .24, .5][n]; g.fillStyle = col; g.beginPath(); for (let i = 0; i < a.length; i++) { const x = X(a[i]) + lx * off * a[i][3], y = -a[i][1] - off * a[i][3], r = a[i][3] * sh; g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); if (i + 1 < a.length) { const b = a[i + 1], x2 = X(b) + lx * off * b[3], y2 = -b[1] - off * b[3], r2 = b[3] * sh, dx = x2 - x, dy = y2 - y, l = Math.hypot(dx, dy); if (l > Math.abs(r - r2) + .01) { const k = (r - r2) / l, q = Math.sqrt(1 - k * k), ux = dx / l, uy = dy / l, ax = ux * k - uy * q, ay = uy * k + ux * q, bx = ux * k + uy * q, by = uy * k - ux * q; g.moveTo(x + bx * r, y + by * r); g.lineTo(x2 + bx * r2, y2 + by * r2); g.lineTo(x2 + ax * r2, y2 + ay * r2); g.lineTo(x + ax * r, y + ay * r); } } } g.fill("nonzero"); });
    const lx = .15 + moon * .7, three = (h, m) => [L(h, .56 * m), L(h, .84 * m), L(h, 1.12 * m)], coat = three(c[0], d), hair = three(c[1], d), gold = L("#e0ad55", d), hoof = L("#c89446", d * .85);
    const out = Z([0, 0, 1, 0]) >= 0;                                             // which flank faces us
    const legs = (set, m) => set.forEach((a) => { limb(a, three(c[0], d * m), lx); const e = a[a.length - 1], f = a[a.length - 2]; ell(g, X(e), -e[1], 1.25, 1.1, hoof); ell(g, (X(e) + X(f)) / 2, -(e[1] + f[1]) / 2, .95, .5, gold); });
    const strap = (a, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); let on = false; a.forEach((q) => { if (Z([q[0], 0, q[2]]) > Z([q[0], 0, 0]) - .5) { on ? g.lineTo(X(q), -q[1]) : g.moveTo(X(q), -q[1]); on = true; } else on = false; }); g.stroke(); };
    const ring = (x, y, r, ry, a0, a1) => { const o = []; for (let a = a0; a <= a1 + .01; a += (a1 - a0) / 18) o.push([x, y + cos(a) * ry, sin(a) * r]); return o; };
    const saddle = () => {
      const cover = (x0, x1, a, r, col) => { const o = ring(0, .2, r, r * 1.02, -a, a).filter((q) => Z([0, 0, q[2]]) > -.6 * Math.abs(cy) - 1.2); if (o.length < 2) return; const f = o.map((q) => [X([x0, 0, q[2]]), -q[1]]), b = o.map((q) => [X([x1, 0, q[2]]), -q[1]]).reverse(); poly(g, f.concat(b), col); };
      cover(-5.6, 3.6, 1.95, 4.75, gold); cover(-5.1, 3.1, 1.8, 4.85, L(c[2], d * .95)); cover(-3.6, 2, 1.25, 5.1, L(c[3], d)); limb([[-3.6, 6, 0, 1], [-1, 5.2, 0, .9], [1.6, 6, 0, .8]], three("#7a4226", d), lx);
      strap(ring(5.8, 1.2, 4.7, 4.9, -2.7, 2.7), .9, L(c[2], d)); for (let i = -2; i <= 2; i++) { const a = i * .55 + (out ? 1.5 : -1.5), q = [6.1, 1.2 + cos(a) * 4.9, sin(a) * 4.8]; if (Z([0, 0, q[2]]) > 0) ell(g, X(q), -q[1], .5, .5, gold); }
    };
    const neck = () => { limb(NECK, coat, lx); }, head = () => {
      for (const z of [-1, 1]) poly(g, [[X([10.2, 0, z * 1.3]), -13.8], [X([10.7, 0, z * 1.5]), -17.2], [X([11.7, 0, z * .7]), -14.2]], coat[1]);
      limb(HEAD, coat, lx); const zf = out ? 1 : -1; if (Math.abs(cy) > .3) { ell(g, X([12.3, 0, zf * 1.8]), -12.4, .5 * Math.abs(cy) + .1, .55, L("#1a1018", 1)); ell(g, X([16, 0, zf]), -8.6, .3, .3, L("#3a2028", 1)); }
      g.strokeStyle = gold; g.lineWidth = .55; g.beginPath(); const e = (x, y, z) => [X([x, 0, zf * z]), -y]; g.moveTo(...e(10, 14.2, 1.3)); g.lineTo(...e(12, 10.4, 1.7)); g.lineTo(...e(14.6, 8.6, 1.2)); g.moveTo(...e(13.8, 12, 0)); g.lineTo(...e(14, 8.6, 1.2)); g.moveTo(...e(14.2, 9, 1.2)); g.quadraticCurveTo(...e(9, 4.4, 3.2), ...e(2, 5.4, 1.6)); g.stroke(); };
    const plume = () => { if (c[4]) { limb([[11.3, 15.2, 0, .5], [10.9, 17.4, 0, 1.1], [9.7, 19.3, 0, 1], [8, 19.2, 0, .5]], three(c[4], d), lx); ell(g, X([11.4, 0, 0]), -15.2, .9, .8, gold); } };
    const away = sy > 0;                                                         // nose points away from us
    legs(out ? LEF : LEG, .62); if (away) { plume(); head(); limb(MANE, hair, lx); neck(); if (Math.abs(cy) > .25) limb(MANE.map((q) => [q[0], q[1], q[2] * (out ? 2 : -2), q[3] * .85]), hair, lx); } else limb(TAIL, hair, lx);
    limb(BODY, coat, lx); legs(out ? LEG : LEF, 1); saddle();
    if (away) limb(TAIL, hair, lx); else { neck(); limb(MANE.map((q) => [q[0], q[1], q[2] * (out ? 2 : -2), q[3]]), hair, lx); head(); limb([[11.8, 15.2, 0, .7], [12.7, 13.2, 0, .5]], hair, lx); plume(); }
  };
  // coat, mane, blanket, blanket top, plume. 0 = the red one, 3 = the pale one ahead of it that it never reaches: each wears the other's colour. The rest stay dull, with a wider gap opposite so the pair shows when it is on the far side
  const COATS = [["#9a162a", "#f2d59a", "#fbeed6", "#2c3a66", "#fff4e0"], ["#5c4236", "#3a2a30", "#4a4a62", "#7a6248"], ["#5a5d70", "#7e7c8a", "#4c3444", "#8a7250"], ["#fff6e6", "#e8cf9c", "#a81a30", "#34436a", "#c82038"], ["#6e543e", "#43302c", "#3a4260", "#6a4a48"], ["#4a4654", "#6e5a4c", "#6e6250", "#4c2c3a"], ["#74594a", "#8a7458", "#3c4662", "#7a6a56"]], SLOT = [0, 1, 2, 3, 4.1, 5.5, 6.9], hero = (i) => i === 0 || i === 3;

  // ---- the turning carousel, drawn in its own canvas (pole at 0, eye level 0)
  const ringPath = (g, r, e, a, b, n) => { for (let i = 0; i <= n; i++) g.lineTo(...P(r, a + (b - a) * i / n, e)); };
  const turn = (g, o, k, th, p, w, m, lo) => {
    const L = lit(w, m), wr = (a) => a - 2 * PI * Math.round(a / (2 * PI)), near = (f) => .5 + .5 * cos(f);
    // ceiling, seen from below, with beams
    g.fillStyle = L("#7d3440", .62); g.beginPath(); ringPath(g, R, -TB, 0, 2 * PI, 48); g.fill();
    if (!lo) { g.lineWidth = .7; for (let i = 0; i < 16; i++) { const f = th + i * PI / 8, a = P(20, f, -TB - 1), b = P(R, f, -TB); g.strokeStyle = L("#d9a552", .35 + .35 * near(f)); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } }
    // far half of the board, from inside
    const back = [], front = []; for (let i = 0; i < 16; i++) { const f = wr(th + (i + .5) * PI / 8); (Math.abs(f) > 1.62 ? back : front).push([f, i]); }
    front.sort((a, b) => Math.abs(b[0]) - Math.abs(a[0]));
    g.fillStyle = L("#5c2431", .5); g.beginPath(); ringPath(g, R, -TB + 1, PI / 2, PI * 1.5, 24); ringPath(g, R, -TB - 2.6, PI * 1.5, PI / 2, 24); g.fill();
    // floor
    g.fillStyle = L("#7a5040", .62); g.beginPath(); ringPath(g, R, FL, 0, 2 * PI, 48); g.fill();
    if (!lo) { g.strokeStyle = L("#2c1a24", .8); g.lineWidth = .5; g.beginPath(); for (let i = 0; i < 40; i++) { const f = th + i * PI / 20; g.moveTo(...P(26, f, FL)); g.lineTo(...P(R - 3, f, FL)); } g.stroke();
    g.strokeStyle = L("#c08a4c", .55); g.beginPath(); ringPath(g, R - 4, FL, 0, 2 * PI, 40); g.stroke(); }
    // horses, far to near, the middle drum between them
    const H = []; for (let i = 0; i < N; i++) { const f = wr(th + SLOT[i] * PI / 4), s = D / (D - RH * cos(f)); H.push({ i, f, s, z: cos(f), x: RH * sin(f) * s, y: sin(th * 5 + i * 2.35) * 2 }); }
    H.sort((a, b) => a.z - b.z); let drum = false;
    const core = () => { drum = true;
      const pan = []; for (let i = 0; i < 10; i++) { const f = wr(th + i * PI / 5); if (Math.abs(f) < 1.72) pan.push(f); } pan.sort((a, b) => Math.abs(b) - Math.abs(a));
      pan.forEach((f) => { const q = (e, a) => P(21, f + a * PI / 10, e), d = .42 + .5 * near(f), F = (y0, y1, a, c) => poly(g, [q(y0, -a), q(y0, a), q(y1, a), q(y1, -a)], c);
        F(-TB, FL, 1.02, L("#e2c797", d * .86)); if (lo) { F(-TB + 8, FL - 12, .6, L("#6d88ae", d * .8)); F(FL - 9, FL, .9, L("#8c2236", d)); return; } F(-TB + 7, FL - 11, .72, L("#b9812f", d)); F(-TB + 8, FL - 12, .6, L("#54709c", d * .8)); poly(g, [q(-TB + 8, -.1), q(-TB + 8, .5), q(FL - 12, -.1), q(FL - 12, -.55)], L("#a9c2dc", d * .7)); F(FL - 9, FL - 2, .72, L("#8c2236", d)); F(-TB, -TB + 5, 1.02, L("#8c2236", d * .9)); F(-TB + 4.6, -TB + 5.4, 1.02, L("#e0ad55", d)); F(FL - 1, FL, 1.02, L("#5a2030", d)); const c = P(21, f, -TB + 2.4); ell(g, c[0], c[1], .9 * cos(f * .9) + .3, .9, L("#f0c878", d)); }); };
    H.forEach((h) => { if (!drum && h.z > 0) core(); const d = .4 + .6 * Math.pow(near(h.f), .8), s = h.s, x = h.x, y0 = -TB * s, y1 = FL * s;
      g.fillStyle = "rgba(12,6,18," + (.4 * d).toFixed(3) + ")"; g.beginPath(); g.ellipse(x, y1, 11 * s * (.3 + .7 * Math.abs(cos(h.f))), 1.5 * s, 0, 0, 7); g.fill();
      const pw = .85 * s; g.fillStyle = L("#c8913e", d); g.fillRect(x - pw, y0, 2 * pw, y1 - y0); g.fillStyle = L("#ffe3a0", d); g.fillRect(x - pw * .35 + m * .4, y0, pw * .6, y1 - y0); if (!lo) { g.fillStyle = L("#6f4620", d); g.beginPath(); for (let y = y0 + 2; y < y1; y += 2.6 * s) g.rect(x - pw, y, 2 * pw, .45 * s); g.fill(); }
      // a horse is repainted every few hundredths of a turn; in between its picture is stretched to the exact width of the moment
      const yaw = h.f - Math.atan2(RH * sin(h.f), D - RH * cos(h.f)), st = h.z > -.2 ? .04 : .07, yk = Math.round(yaw / st) * st, key = yk.toFixed(3) + "|" + Math.round(p * 120 + h.i / 8), c = o.H[h.i], he = hero(h.i), wide = (a) => 15 * Math.abs(cos(a)) + 5 * Math.abs(sin(a));
      if (c.key !== key) { c.key = key; const q = c.g, z = c.c.width / 44; q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, c.c.width, c.c.height); q.setTransform(z, 0, 0, z, z * 22, z * 21); horse(q, yk, COATS[h.i], L, he ? (.62 + .42 * near(h.f)) * (1 + .3 * m) : d * .92, m); }
      const z = s * (he ? 1.08 : .96), zx = z * wide(yaw) / wide(yk); g.drawImage(c.c, x - 22 * zx, (1.6 - h.y) * s - 21 * z, 44 * zx, 38 * z); });
    if (!drum) core();
    // front edge of the platform
    g.fillStyle = L("#5e1c2c", .8); g.beginPath(); ringPath(g, R, FL, -1.62, 1.62, 28); ringPath(g, R, GR, 1.62, -1.62, 28); g.fill();
    for (let i = 0; i < 24; i++) { const f = wr(th + i * PI / 12); if (Math.abs(f) > 1.5) continue; const d = .6 + .4 * cos(f), q = (a, e) => P(R, f + a, e); poly(g, [q(-.1, FL + 1.6), q(.1, FL + 1.6), q(.1, GR - 1.2), q(-.1, GR - 1.2)], L(i % 2 ? "#8c2a3a" : "#343e58", d * .8)); if (!lo) poly(g, [q(-.05, FL + 2.7), q(0, FL + 1.9), q(.05, FL + 2.7), q(0, GR - 1.5)], L("#d9a552", d * .8)); }
    g.strokeStyle = L("#e8bc68", .95); g.lineWidth = .9; g.beginPath(); ringPath(g, R, FL + .3, -1.62, 1.62, 28); g.stroke(); g.strokeStyle = L("#8a5a30", .8); g.lineWidth = .7; g.beginPath(); ringPath(g, R, GR - .4, -1.62, 1.62, 28); g.stroke();
    if (lo) return;
    // striped roof
    const top = [0, -AP]; const wedge = (f) => { const a = P(R, f - .1, -TT), b = P(R, f + .1, -TT), y = -AP * .58 + 3; g.moveTo(0, -AP); g.quadraticCurveTo(a[0] * .42, a[1] * .42 + y, a[0], a[1]); g.lineTo(b[0], b[1]); g.quadraticCurveTo(b[0] * .42, b[1] * .42 + y, 0, -AP); };
    for (let c = 0; c < 2; c++) { g.fillStyle = L(c ? "#e6d2ab" : "#8c2438", .4); g.beginPath(); for (let i = c; i < 32; i += 2) { const f = wr(th + i * PI / 16); if (Math.abs(f) >= 1.65) wedge(f); } g.fill(); }
    for (let i = 0; i < 32; i++) { const f = wr(th + i * PI / 16); if (Math.abs(f) >= 1.65) continue; g.fillStyle = L(i % 2 ? "#e6d2ab" : "#8c2438", .5 + .22 * cos(f) + m * .22 * k.ease((f + .3) / 1)); g.beginPath(); wedge(f); g.fill(); }
    g.fillStyle = L("#d9a552", .9); g.fillRect(-.5, -AP - 6, 1, 7); ell(g, 0, -AP - .5, 2, 1.4, L("#d9a552", .9)); poly(g, [[.4, -AP - 6], [7 + sin(th * 11) * .8, -AP - 4.6 + sin(th * 14) * .5], [.4, -AP - 3]], L("#a8283a", .9));
    // painted board with its scallops
    front.forEach((v) => { const f = v[0], h = PI / 16, d = .6 + .4 * cos(f), q = (a, e) => P(R, f + a * h, e), F = (a, y0, y1, c) => poly(g, [q(-a, y0), q(0, y0), q(a, y0), q(a, y1), q(0, y1), q(-a, y1)], c), e = v[1] % 2;
      F(1.03, -TT - 1, -TB - 1, L("#dcc294", d * .9)); F(.84, -TT + .6, -TB - 2.4, L(e ? "#34425f" : "#8c2438", d)); const c = q(0, -(TT + TB) / 2 - .9), wx = Math.max(.15, cos(f)) * 1.3; ell(g, c[0], c[1], 5.2 * wx, 2.1, L("#e0ad55", d)); ell(g, c[0], c[1], 4 * wx, 1.5, L(e ? "#a9b4c8" : "#f2dfb4", d));
      F(1.03, -TT - 1.6, -TT - .5, L("#e8bc68", d));
      for (let j = -1; j < 2; j++) { const a = q(j * .667 - .33, -TB - 1.2), b = q(j * .667 + .33, -TB - 1.2), z = q(j * .667, -TB + 3.4); g.fillStyle = L((j + v[1]) % 2 ? "#8c2438" : "#e6d2ab", d); g.beginPath(); g.moveTo(...a); g.quadraticCurveTo(a[0], z[1], z[0], z[1] - .7); g.quadraticCurveTo(b[0], z[1], ...b); g.fill(); }
      F(1.03, -TB - 1.6, -TB - .8, L("#e8bc68", d)); });
    // bulbs
    const lamps = []; for (let i = 0; i < 32; i++) { const f = wr(th + (i + .5) * PI / 16); if (Math.abs(f) < 1.66) lamps.push([P(R, f, -TT - 1), D / (D - R * cos(f)) * Math.min(1, (1.66 - Math.abs(f)) * 12), o.on(i, p), 0]); } for (let i = 0; i < 16; i++) { const f = wr(th + i * PI / 8); if (Math.abs(f) > 1.75) lamps.push([P(R - 2, f, -TB + 1.4), D / (D - R * cos(f)) * Math.min(1, (Math.abs(f) - 1.75) * 12), o.on(32 + i, p), 1]); }
    g.fillStyle = L("#8e8a94", .8); g.beginPath(); lamps.forEach((v) => { const q = v[0], s = v[1]; if (v[2] < 1) { g.moveTo(q[0] + .85 * s, q[1]); g.ellipse(q[0], q[1], .85 * s, .95 * s, 0, 0, 7); } }); g.fill();
    g.globalCompositeOperation = "lighter"; lamps.forEach((v) => { if (v[2] <= 0) return; const z = (v[3] ? 6 : 8.5) * v[1]; g.globalAlpha = v[2] * (v[3] ? .5 : .85); g.drawImage(o.spark, v[0][0] - z, v[0][1] - z, 2 * z, 2 * z); }); g.globalCompositeOperation = "source-over";
    lamps.forEach((v) => { if (v[2] <= 0) return; g.globalAlpha = v[2]; ell(g, v[0][0], v[0][1], .9 * v[1], v[1], "#fff2c8"); }); g.globalAlpha = 1;
  };

  // ---- the place
  const tree = (g, r, x, y, h, c, lw) => { g.strokeStyle = c; g.lineCap = "round"; const go = (x, y, a, l, w, n) => { const b = a + (r() - .5) * .3, x2 = x + cos(b) * l, y2 = y + sin(b) * l; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + cos(a) * l * .5, y + sin(a) * l * .5, x2, y2); g.stroke(); if (n) { const m = n > 3 ? 3 : 2; for (let i = 0; i < m; i++) go(x2, y2, b + (i - (m - 1) / 2) * (.6 + r() * .4) + (r() - .5) * .3, l * (.62 + r() * .2), w * .62, n - 1); } }; go(x, y, -PI / 2, h * .34, lw, 5); };
  const frame = (g, k, w, cx) => { const x = w - cx - 4; poly(g, [[x + 6, 74], [x - 6, 74], [x - 3.6, 40], [x - 3, 12], [x + 3, 12], [x + 4, 40]], "#080a17"); tree(g, k.rng(4), x, 14, 104, "#080a17", 6); g.save(); g.beginPath(); g.rect(-cx - 200, -200, 200 + cx - 84, 400); g.rect(-84, -200, w, 170); g.clip(); tree(g, k.rng(9), -cx - 3, 74, 175, "#080a17", 6); g.restore(); };
  const stall = (g, k, x, y, z, c, v) => { g.save(); g.translate(x, y); g.scale(z, z); const w = 27, R4 = (c, a, b, d, e) => { g.fillStyle = c; g.fillRect(a, b, d, e); };
    ell(g, 0, 0, w + 5, 2, "rgba(5,6,16,.6)"); R4("#1e2038", -w, -36, 2 * w, 36); R4("#272a48", -w + 3, -31, 2 * w - 6, 19); for (let i = 0; i < 9; i++) { R4("#181a30", -w + 3, -29.4 + i * 2.1, 2 * w - 6, .6); R4("#38406a", -w + 3, -30 + i * 2.1, 2 * w - 6, .4); }
    R4("#141628", -w + 3, -31, 2 * w - 6, 4); R4("#3c3550", -w - 1, -12.4, 2 * w + 2, 1.8); R4("#6c6c94", -w - 1, -12.6, 2 * w + 2, .5); for (let i = 0; i < 6; i++) R4(i % 2 ? "#34304a" : c[0], -w + i * 9, -10.6, 9, 10.6); for (let i = 1; i < 6; i++) R4("#171829", -w + i * 9 - .25, -10.6, .5, 10.6); R4("#8a7550", -1.2, -13.6, 2.4, 1.8);
    for (let i = 0; i < 8; i++) { const a = -w - 4 + i * 7.75, b = -w + 2 + i * 6.25; g.fillStyle = i % 2 ? c[1] : c[0]; g.beginPath(); g.moveTo(b, -41); g.lineTo(b + 6.25, -41); g.lineTo(a + 7.75, -31); g.quadraticCurveTo(a + 7.75, -27.6, a + 3.9, -27.4); g.quadraticCurveTo(a, -27.6, a, -31); g.fill(); g.fillStyle = "rgba(10,10,28,.35)"; g.fillRect(a, -31.4, 7.75, .7); }
    R4("#8088b4", -w + 2, -41.5, 50, .8); g.fillStyle = "rgba(24,30,62,.38)"; g.fillRect(-w - 4, -41, 2 * w + 8, 41); g.fillStyle = "rgba(150,170,225,.3)"; g.fillRect(w - 1.4, -36, 1.4, 36);
    if (v) { R4("#2a2640", w + 7, -9, 9, 9); R4("#4a4a70", w + 7, -9.4, 9, .8); R4("#191a2e", w + 7, -5, 9, .6); R4("#322c48", w + 9, -16, 8, 7); R4("#565880", w + 9, -16.4, 8, .8); ell(g, w + 12, .2, 8, 1, "rgba(5,6,16,.5)"); }
    g.restore(); };
  const lamp = (g, x, y, z, off) => { const I = "#10111f", E = "#4a5078"; g.save(); g.translate(x, y); g.scale(z, z); ell(g, 0, 0, 7, 1.5, "rgba(4,5,14,.7)"); poly(g, [[-3.4, 0], [-2.4, -3], [-1.6, -8], [-.9, -10], [-.8, -52], [.8, -52], [.9, -10], [1.6, -8], [2.4, -3], [3.4, 0]], I); g.fillStyle = E; g.fillRect(.3, -50, .5, 40); g.fillStyle = I; g.fillRect(-1.6, -30, 3.2, 1.4); g.fillRect(-1.8, -11, 3.6, 1.2); g.fillRect(-5, -47, 10, .9); poly(g, [[-2, -52], [2, -52], [3.6, -53], [-3.6, -53]], I); poly(g, [[-4.6, -62], [4.6, -62], [1.4, -66], [-1.4, -66]], I); ell(g, 0, -66.6, .8, 1.2, I); if (off) { poly(g, [[-3.5, -53], [3.5, -53], [4.2, -62], [-4.2, -62]], "#262c4c"); poly(g, [[-2.4, -53.6], [-.6, -53.6], [-.4, -61.4], [-2.9, -61.4]], "#39426a"); g.fillStyle = I; g.fillRect(-.3, -62, .6, 9); poly(g, [[-3.7, -53], [-3, -53], [-3.7, -62], [-4.5, -62]], I); poly(g, [[3.7, -53], [3, -53], [3.7, -62], [4.5, -62]], I); } g.fillStyle = E; g.fillRect(-4.6, -62, 9.2, .5); g.restore(); };
  const place = (W, H, u) => { const w = W / u, h = H / u; return { w, h, cx: Math.round(w < 500 ? w * .36 : w * .35), hy: h - EYE }; };
  const MOON = [205, -39], LMP = [131, 27, .97];
  const setup = (g, W, H, u, k) => {
    const q = Math.min(5, Math.max(1, Math.abs(g.getTransform().a) * u)), key = [W, H, u, q.toFixed(2)].join(); if (A && A.key === key) return A;
    const o = place(W, H, u), { w, h, cx, hy } = o, r = k.rng(77), G = (z, st) => make(z, z, 1, (g) => { const e = g.createRadialGradient(z / 2, z / 2, 0, z / 2, z / 2, z / 2); st.forEach((v) => e.addColorStop(v[0], k.col(v[1], v[2]))); g.fillStyle = e; g.fillRect(0, 0, z, z); }); o.key = key; o.q = q;
    o.rq = Math.max(1, q * .5); o.car = make(CW, CT + CB, o.rq, () => {}); o.cg = o.car.getContext("2d");
    o.H = COATS.map(() => { const c = make(44, 38, q * 1.46, () => {}); c.width = Math.ceil(44 * q * 1.46); return { c, g: c.getContext("2d"), key: "" }; });
    o.spark = G(64, [[0, "#ffe2a0", .95], [.14, "#ffc262", .55], [.4, "#ff9a3c", .16], [1, "#ff8a30", 0]]); o.warm = G(128, [[0, "#ffb45c", .8], [.35, "#e07a3c", .32], [1, "#a03c34", 0]]); o.cold = G(128, [[0, "#cfe0ff", .75], [.12, "#a9c4fa", .36], [.4, "#6f90d8", .13], [1, "#5070c0", 0]]);
    // bulbs die in a mixed order, evenly spread between p .08 and .84
    const ids = Array.from({ length: 48 }, (_, i) => i), when = []; for (let i = 47; i > 0; i--) { const j = Math.floor(r() * (i + 1)), a = ids[i]; ids[i] = ids[j]; ids[j] = a; } ids.forEach((v, i) => { when[v] = .08 + .76 * i / 47; }); o.on = (n, p) => 1 - k.ease((p - when[n]) / .014);
    // moonlight that comes through later
    o.night = make(w, h, Math.min(q, 2), (g) => { g.translate(cx, hy); const mx = MOON[0], my = MOON[1];
      const e = g.createLinearGradient(0, my - 20, 0, 42); e.addColorStop(0, "rgba(70,100,180,.12)"); e.addColorStop(.62, "rgba(120,150,215,.26)"); e.addColorStop(1, "rgba(120,150,215,0)"); g.fillStyle = e; g.fillRect(-cx, my - 80, w, 122 - my);
      g.drawImage(o.cold, mx - 120, my - 80, 240, 160);
      for (let i = 0; i < 170 + w * .5; i++) { const v = Math.pow(r(), 1.2), y = 19 + v * 42, sp = i < 170 ? 16 + v * 46 : w, x = i < 170 ? mx + (r() + r() - 1) * sp : -cx + r() * w; g.fillStyle = k.col("#b8cdf8", (i < 170 ? .5 : .16) * (.4 + .6 * r())); g.fillRect(x, y, 3 + r() * (4 + 12 * v), .5 + v * .6); } g.globalCompositeOperation = "destination-out"; frame(g, k, w, cx); });
    o.cloud = make(200, 24, 2, (g) => { for (let i = 0; i < 42; i++) { const f = r(), x = 100 + (f - .5) * 150; g.save(); g.translate(x, 12 + (r() - .5) * 7 * (1 - Math.abs(f - .5))); g.scale(1, .16); k.glow(g, 0, 0, 14 + r() * 28 * (1 - Math.abs(f - .5) * 1.4), "#5f74ac", .2, false); g.restore(); } });
    return A = o; };

  SC["game-of-love"] = { cd: "daft-punk-random-access-memories", song: /^the game of love/i,
    back(g, W, H, u, k) {
      const { w, h, cx, hy } = place(W, H, u), r = k.rng(12); g.save(); g.scale(u, u);
      k.sky(g, w, h, [[0, "#0a0c1c"], [(hy - 46) / h, "#121831"], [(hy - 14) / h, "#232c52"], [(hy + 10) / h, "#3a4168"], [1, "#3a4168"]]);
      g.translate(cx, hy); g.fillStyle = "#cdd6f2"; for (let i = 0; i < w / 9; i++) { g.globalAlpha = .15 + r() * .5; const z = r() < .12 ? 1 : .6; g.fillRect(-cx + r() * w, -58 + r() * 44, z, z); } g.globalAlpha = 1;
      ell(g, MOON[0], MOON[1], 8.2, 8.2, "#c3cfec"); [[-2.4, -1.6, 2.1], [2.4, 1.6, 1.5], [1.6, -4, 1.1], [-2, 3.8, 1.3], [4.8, -1.4, .8]].forEach((q) => ell(g, MOON[0] + q[0], MOON[1] + q[1], q[2], q[2] * .85, "rgba(140,155,200,.5)"));
      // far woods, hill, and the big wheel standing still
      for (let j = 0; j < 2; j++) { g.fillStyle = ["#2c3560", "#222a4e"][j]; g.beginPath(); g.moveTo(-cx, 14); for (let x = -cx; x <= w - cx + 3; x += 2) g.lineTo(x, (j ? 1 : -5) - 3.4 * sin(x * .021 + j * 2) - 2 * sin(x * .05 + j) - r() * 2.2); g.lineTo(w - cx, 14); g.fill(); }
      const wheel = (x, y, q) => { g.strokeStyle = "#1d2446"; g.lineWidth = .9; g.beginPath(); g.arc(x, y, q, 0, 7); g.moveTo(x + q * .88, y); g.arc(x, y, q * .88, 0, 7); g.stroke(); g.lineWidth = .4; g.beginPath(); for (let i = 0; i < 16; i++) { const a = i * PI / 8 + .1, b = a + PI / 8; g.moveTo(x, y); g.lineTo(x + cos(a) * q, y + sin(a) * q); g.moveTo(x + cos(a) * q * .88, y + sin(a) * q * .88); g.lineTo(x + cos(b) * q, y + sin(b) * q); } g.stroke(); for (let i = 0; i < 16; i++) { const a = i * PI / 8 + .1, X = x + cos(a) * q, Y = y + sin(a) * q; g.fillStyle = i % 2 ? "#3a2440" : "#2b3460"; g.fillRect(X - 1.8, Y + .6, 3.6, 2.6); g.fillStyle = "#171c38"; g.fillRect(X - 2.1, Y - .4, 4.2, 1); } poly(g, [[x - 1, y], [x + 1, y], [x + 13, 13], [x + 10.6, 13], [x, y + 3], [x - 10.6, 13], [x - 13, 13]], "#1a203f"); ell(g, x, y, 2.4, 2.4, "#1a203f"); };
      if (w > 500) wheel(330, -22, 29); 
      for (let x = -cx + 12; x < w - cx; x += 34 + r() * 22) if (Math.abs(x - MOON[0]) > 26 && Math.abs(x - 330) > 30) tree(g, r, x, 12, 40 + r() * 16, "#1b2142", 2.1);
      // wet ground
      const e = g.createLinearGradient(0, 9, 0, EYE); e.addColorStop(0, "#2d3459"); e.addColorStop(.35, "#1d2342"); e.addColorStop(1, "#0f1226"); g.fillStyle = e; g.fillRect(-cx, 9.5, w, EYE);
      for (let i = 0; i < w * 1.1; i++) { const v = Math.pow(r(), 1.3), y = 11 + v * 50; g.fillStyle = r() < .45 ? "rgba(120,140,195," + (.08 + r() * .14).toFixed(3) + ")" : "rgba(7,8,22," + (.15 + r() * .25).toFixed(3) + ")"; g.fillRect(-cx + r() * w, y, 2 + r() * (4 + v * 14), .4 + v * .7); }
      // shuttered stalls and their dull mirror in the wet
      const RED = ["#5b2438", "#8f8790"], BLU = ["#2c3a68", "#8c88a0"], GLD = ["#6b5638", "#8f8790"], st = []; for (let x = 222, i = 0; x < w - cx + 40; x += [66, 74, 84][i % 3], i++) st.push([x, [RED, BLU, GLD][i % 3], i % 2]); for (let x = -118, i = 0; x > -cx - 40; x -= [70, 82][i % 2], i++) st.push([x, [BLU, RED, GLD][i % 3], i % 2]);
      st.forEach((s) => { g.save(); g.globalAlpha = .2; g.translate(0, 31); g.scale(1, -.6); stall(g, k, s[0], 0, .74, s[1], 0); g.restore(); stall(g, k, s[0], 16, .74, s[1], s[2]); });
      // lamps: one still burns, the others are dead
      for (let x = LMP[0] + 170; x < w - cx; x += 170) lamp(g, x, 27, LMP[2], 1); for (let x = LMP[0] - 290; x > -cx; x -= 170) lamp(g, x, 27, LMP[2], 1); lamp(g, LMP[0], LMP[1], LMP[2]);
      // an empty bench under it
      const bench = (x, y) => { g.save(); g.translate(x, y); ell(g, 0, 0, 19, 1.8, "rgba(4,5,14,.6)"); for (const s of [-14, 14]) { g.fillStyle = "#0e0f1c"; g.fillRect(s - .8, -7, 1.6, 7); g.fillRect(s - .7, -16, 1.4, 10); g.fillRect(s - 1, -11.4, 3.6, 1); } for (let i = 0; i < 3; i++) { g.fillStyle = "#4a3444"; g.fillRect(-17, -16.4 + i * 2.9, 34, 2); g.fillStyle = "#b07c50"; g.fillRect(-17, -16.6 + i * 2.9, 34, .5); } g.fillStyle = "#59404a"; g.fillRect(-17.6, -7.8, 35.2, 1.9); g.fillStyle = "#d09a5e"; g.fillRect(-17.6, -8, 35.2, .55); g.restore(); };
      bench(LMP[0] + 32, 32); if (w > 500) bench(LMP[0] + 202, 32);
      // ground shade below the platform
      for (let i = 0; i < 4; i++) { g.fillStyle = "rgba(5,5,16,.3)"; g.beginPath(); ringPath(g, R + 5 - i * 2, GR + .6, 0, 2 * PI, 40); g.fill(); }
      // fallen leaves
      for (let i = 0; i < w / 3.2; i++) { const v = r(), y = 16 + v * 44, x = -cx + r() * w, z = .5 + v * 1.1; if (Math.abs(x) < 112 && y < 38) continue; g.save(); g.translate(x, y); g.rotate((r() - .5) * .9); ell(g, .4, .5 * z, 1.7 * z, .7 * z, "rgba(5,6,16,.45)"); ell(g, 0, 0, 1.6 * z, .65 * z, ["#6b3a3a", "#8a6638", "#54283a", "#a07a44"][i % 4]); g.restore(); }
      // near edge: dark trunk and twigs
      frame(g, k, w, cx);
      g.restore(); },
    move(g, W, H, u, k, t, p) {
      p = k.cl(p, 0, 1); const p0 = p, o = setup(g, W, H, u, k), { w, cx, hy, q } = o; let c = 0; const pq = Math.round(p * 1500) / 1500; for (let i = 0; i < 48; i++) c += o.on(i, pq); const warm = Math.pow(c / 48, .8), moon = k.ease((pq - .25) / .65), th = angle(t, p0), J = (s, x, y, a, b, al) => { if (al <= 0) return; g.globalAlpha = Math.min(1, al); g.drawImage(s, x - a, y - b, 2 * a, 2 * b); };
      g.scale(u, u); g.translate(cx, hy);
      if (moon > 0) { g.globalCompositeOperation = "lighter"; g.globalAlpha = moon; g.drawImage(o.night, -cx, -hy, o.w, o.h); g.globalCompositeOperation = "source-over"; }
      const span = w + 220; for (let i = 0; i < 2 + w / 260; i++) { const x = ((i * 233 + 150 + t * (1.5 + i % 3 * .5)) % span) - 110 - cx; J(o.cloud, x, -36 + (i * 37 % 19) - 6, 105, 10 + i % 3 * 3, (i % 2 ? .75 : .55) * (1 - moon * .35)); }
      // warm air round the carousel
      g.globalCompositeOperation = "lighter"; J(o.warm, 0, -8, 190, 74, warm * .5); J(o.warm, 0, 38, 175, 24, warm * .75); g.globalCompositeOperation = "source-over";
      const mo = moon * .72 + .1, z = o.cg, rq = o.rq; z.setTransform(1, 0, 0, 1, 0, 0); z.clearRect(0, 0, o.car.width, o.car.height); z.setTransform(rq, 0, 0, rq, rq * CW / 2, rq * CT); turn(z, o, k, th, pq, warm, mo, true);
      // mirror in the wet ground, in slowly shivering strips
      const y0 = GR * D / (D - R), sh = 3.2, n = 9; for (let i = 0; i < n; i++) { const sy = CT + y0 - (i + 1) * sh * 2.1 - 1; g.globalAlpha = .5 * (1 - i / n * .75); g.drawImage(o.car, 0, sy * rq, o.car.width, sh * 2.1 * rq, -CW / 2 + sin(t * .9 + i * 1.3) * (.3 + i * .16), y0 + (i + 1) * sh, CW, -sh - .15); }
      g.globalAlpha = 1; turn(g, o, k, th, pq, warm, mo, false);
      // long light trails under the bulbs
      g.globalCompositeOperation = "lighter"; for (let i = 0; i < 11; i++) { const x = (i - 5) * 17, a = k.cl(c / 48 * 12 - (i * 7 % 11), 0, 1); J(o.warm, x + sin(t * .7 + i) * .8, 47, 4.5, 13, a * .42); }
      // the lamp that stays on
      const f = .92 + .05 * sin(t * 2.1) + .03 * sin(t * 5.3), lx = LMP[0], ly = LMP[1] - 57.5 * LMP[2]; J(o.warm, lx, ly, 46, 40, .62 * f); J(o.warm, lx + 6, LMP[1] + 3, 58, 9, .72 * f); J(o.warm, lx, LMP[1] + 17, 5, 17, .6 * f); g.globalCompositeOperation = "source-over";
      g.globalAlpha = 1; poly(g, [[lx - 3.6, ly + 4], [lx + 3.6, ly + 4], [lx + 4.3, ly - 4], [lx - 4.3, ly - 4]], "#ffdf9a"); ell(g, lx, ly + .6, 1.8, 2.8, "#fffbe6"); g.fillStyle = "#14152a"; g.fillRect(lx - .3, ly - 4, .6, 8);
      // leaves on the air
      const m = Math.round(9 + w / 60), L = ["#c98f45", "#a03a40", "#d8b06a", "#7d3140"]; for (let i = 0; i < m; i++) { const v = i * .618 % 1, x = ((i * 97.3 + t * (6 + v * 7)) % (w + 30)) - 15 - cx + sin(t * .8 + i) * 6, fy = (t * (.035 + v * .03) + i * .377) % 1, y = -58 + fy * 106 + sin(t * 1.1 + i * 2) * 3, a = Math.min(1, (1 - fy) * 7, fy * 7), s = .8 + v * .7, b = t * (1 + v) + i; g.globalAlpha = Math.max(0, a) * .9; g.fillStyle = L[i % 4]; g.beginPath(); g.ellipse(x, y, 2 * s, (.35 + .7 * Math.abs(sin(b))) * s, sin(b * .7) * .9, 0, 7); g.fill(); } g.globalAlpha = 1; } };
}
{
  // one summer night on a hillside dance terrace: 0 sunset, 1 night, 2 first light. All lengths are in units of u.
  let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const P = [
    { sky: ["#35275a", "#7d4478", "#d95f78", "#ff8b4e", "#ffc56c"], sea: ["#ffae62", "#c8607a", "#7c4278"], far: "#c8627a", hill: ["#8e476e", "#5c3160"], tree: "#4a2a58", house: ["#d98a78", "#8d4d6c", "#6a3560"], wall: ["#ffb873", "#8a4d62", "#5a3150"], ground: ["#b56a66", "#6e3d5c", "#35203f"], wood: ["#f0a064", "#b4624e", "#6d3848"], cyp: ["#2c1b3a", "#4b2a4a", "#ff9c58"], pole: ["#3a2138", "#ffab64"], ink: "#24142f", glint: "#ffdb9a" },
    { sky: ["#12113a", "#1e1f56", "#30307a", "#4b438f", "#7a5a98"], sea: ["#5d5296", "#302f70", "#24235a"], far: "#3f3a80", hill: ["#2b2960", "#1d1c48"], tree: "#171638", house: ["#5a4f8a", "#3a3570", "#2c2858"], wall: ["#d99a62", "#57416c", "#33284f"], ground: ["#7d5468", "#443258", "#1c1734"], wood: ["#ffc47a", "#c07c50", "#6b4048"], cyp: ["#14122f", "#232048", "#c98a58"], pole: ["#2a1f3c", "#ffc478"], ink: "#120f28", glint: "#c9c0ee" },
    { sky: ["#403c78", "#7566a2", "#c287b0", "#f3a3a6", "#ffcfa8"], sea: ["#eeb0b0", "#a582b0", "#6f629c"], far: "#a581ac", hill: ["#75609a", "#544a80"], tree: "#443c70", house: ["#eab4b4", "#8d739f", "#6a5a8c"], wall: ["#f3b8a8", "#80698e", "#574a74"], ground: ["#a5828f", "#6a587c", "#332c50"], wood: ["#f2b897", "#a87876", "#64496a"], cyp: ["#2b2650", "#443a68", "#d793a0"], pole: ["#3b3056", "#f7b7a4"], ink: "#221d40", glint: "#ffe0d0" }];
  const hillH = (s, x) => { const f = Math.max(0, (x - s.x0) / (s.w - s.x0)); return 33 * Math.pow(f, .62) * (.86 + .14 * Math.sin(x * .021 + 1)) + (f > 0 ? 1.1 * Math.sin(x * .13) * Math.min(1, f * 5) : 0); };
  const cloud = (g, r, x, y, l, a, lit, body) => { // long flat bank, bright below
    for (let j = 0; j < 2; j++) { g.fillStyle = j ? body : lit; g.globalAlpha = j ? a * .8 : a; g.beginPath(); for (let i = 0; i < 9; i++) { const f = i / 8 - .5, e = 1 - 4 * f * f * .8, X = x + f * l + (j ? 2 : 0), Y = y - (j ? .9 : 0) - (i * 5 % 3) * .7 * e, a = l * .12; g.moveTo(X + a, Y); g.ellipse(X, Y, a, (.8 + 1.5 * e) * (j ? .75 : 1), 0, 0, 6.2832); } g.fill(); } g.globalAlpha = 1; };
  const farLayer = (g, k, s, m) => {
    const { w, h, hy, x0 } = s, c = P[m], r = k.rng(12);
    k.sky(g, w, h, [[0, c.sky[0]], [(hy - 62) / h, c.sky[0]], [(hy - 40) / h, c.sky[1]], [(hy - 22) / h, c.sky[2]], [(hy - 8) / h, c.sky[3]], [hy / h, c.sky[4]], [1, c.sky[4]]]);
    if (m === 0) { g.save(); g.translate(s.sx, hy); g.scale(1.5, 1); k.glow(g, 0, 0, 105, "#ff7a3c", .5); g.restore(); }
    if (m === 2) { g.save(); g.translate(w * .8, hy - 14); g.scale(2.4, 1); k.glow(g, 0, 0, 62, "#ff9a86", .5); g.restore(); }
    if (m === 1) { g.fillStyle = "#fff"; for (let i = 0; i < w * .42; i++) { const y = r() * (hy - 12); g.globalAlpha = (.2 + r() * .6) * (1 - y / hy * .7); const z = r() < .1 ? 1 : .55; g.fillRect(r() * w, y, z, z); } g.globalAlpha = 1; }
    const lit = ["#ffc07a", "#5d57a4", "#ffcdbc"][m], bd = ["#b8557a", "#37367e", "#b184b2"][m];
    for (let i = 0; i < w / 42; i++) { const y = hy - 13 - r() * 48, x = (i + r()) * 42; cloud(g, r, x, y, 34 + r() * 62, (m === 1 ? .28 : .5) * (.5 + r() * .5), k.mix(lit, c.sky[2], (hy - y) / 90), k.mix(bd, c.sky[1], (hy - y) / 70)); }
    // headlands
    const land = (a, b, H, col, z) => { g.fillStyle = col; g.beginPath(); g.moveTo(a, hy + 1); for (let i = 0; i <= 60; i++) { const f = i / 60, x = a + (b - a) * f; g.lineTo(x, hy - H * Math.pow(f, .6) * (.8 + .2 * Math.sin(f * 9 + z)) - Math.sin(f * 60) * .25); } g.lineTo(b, hy + 1); g.fill(); };
    land(w * .16, -4, 9, c.far, 1); land(w * .5, w + 4, 15, c.far, 3);
    // sea
    let q = g.createLinearGradient(0, hy, 0, hy + 26); c.sea.forEach((v, i) => q.addColorStop([0, .4, 1][i], v)); g.fillStyle = q; g.fillRect(0, hy, w, h - hy);
    if (m === 0) { g.save(); g.beginPath(); g.rect(0, hy, w, 40); g.clip(); k.glow(g, s.sx, hy + 2, 80, "#ff9a48", .5); g.restore(); }
    for (let i = 0; i < w * .8; i++) { const v = Math.pow(r(), 1.4), y = hy + .8 + v * 22; g.fillStyle = r() < .5 ? c.glint : c.sea[2]; g.globalAlpha = .1 + r() * .22; g.fillRect(r() * w, y, 3 + v * 14 * r(), .35 + v * .5); } g.globalAlpha = 1;
    // the bay: a hill that comes down to the water, with its town
    q = g.createLinearGradient(0, hy - 32, 0, hy + 5); q.addColorStop(0, c.hill[0]); q.addColorStop(1, c.hill[1]); g.fillStyle = q; g.beginPath(); g.moveTo(x0 - 6, hy + 1); for (let x = x0; x <= w + 4; x += 2) g.lineTo(x, hy - hillH(s, x)); g.lineTo(w + 4, hy + 6); g.quadraticCurveTo(w * .85, hy + 5, x0 - 6, hy + 1); g.fill();
    if (m !== 1) { g.strokeStyle = m ? "#ffc4b4" : "#ffa060"; g.lineWidth = .6; g.globalAlpha = .6; g.beginPath(); for (let x = x0; x <= w + 4; x += 2) g.lineTo(x, hy - hillH(s, x) + .2); g.stroke(); g.globalAlpha = 1; }
    for (let i = 0; i < (w - x0) * 1.5; i++) { const x = x0 + 12 + r() * (w - x0), H = hillH(s, x), v = r(), y = hy + 2 - v * H; g.globalAlpha = .35 + r() * .4; g.fillStyle = r() < .3 ? k.mix(c.hill[0], c.glint, .16) : c.tree; g.beginPath(); g.ellipse(x, y, .9 + r() * 1.4, .8 + r() * .7, 0, 0, 7); g.fill(); } g.globalAlpha = 1;
    s.lamps = []; const R = k.rng(41), n = Math.round((w - x0) * .52);
    const H = []; for (let i = 0; i < n; i++) { const f = R(), x = x0 + 14 + f * (w - x0 - 10), v = Math.pow(R(), 1.7) * .66; H.push([x, hy + 2.4 - v * hillH(s, x), R(), R(), R()]); } H.sort((a, b) => a[1] - b[1]);
    H.forEach((o) => { const ww = 3 + o[2] * 3.4, hh = 2.6 + o[3] * 2.8, x = o[0], y = o[1]; g.fillStyle = k.mix(c.house[0], c.house[1], o[4] * .7); g.fillRect(x, y - hh, ww, hh); g.fillStyle = c.house[1]; g.fillRect(x + ww * .62, y - hh, ww * .38, hh); g.fillStyle = c.house[2]; g.beginPath(); g.moveTo(x - .4, y - hh); g.lineTo(x + ww * .5, y - hh - 1.3); g.lineTo(x + ww + .4, y - hh); g.fill();
      if (o[4] < .8) { const on = m === 1 || o[4] < [.2, 0, .3][m]; g.fillStyle = on ? "#ffd27a" : c.house[2]; g.fillRect(x + .8, y - hh * .68, .8, 1); if (ww > 4.4) g.fillRect(x + 2.4, y - hh * .68, .8, 1); if (m === 1) { k.glow(g, x + 1.4, y - hh * .5, 4, "#ffb04c", .45); if (y > hy - 2) { g.fillStyle = "#ffc06a"; g.globalAlpha = .22; g.fillRect(x + .6, hy + 6, 1, 4 + o[3] * 7); g.globalAlpha = 1; } } } s.lamps.push([x + 1.2, y - hh * .5, o[2] * 6.3]); });
    // haze where sea and sky meet
    q = g.createLinearGradient(0, hy - 9, 0, hy + 4); q.addColorStop(0, k.col(c.sky[4], 0)); q.addColorStop(.7, k.col(c.sky[4], .3)); q.addColorStop(1, k.col(c.sky[4], 0)); g.fillStyle = q; g.fillRect(0, hy - 9, w, 13);
  };
  const cypress = (g, k, c, x, y, H, wd, side, seed) => {
    const r = k.rng(seed), hw = (v) => wd * Math.pow(1 - v, .62) * Math.min(1, .55 + v * 2.6);
    g.fillStyle = c.cyp[0]; g.beginPath(); g.moveTo(x - hw(0), y); for (let i = 0; i <= 26; i++) { const v = i / 26; g.lineTo(x - hw(v) - r() * .9 * (1 - v), y - v * H); } for (let i = 26; i >= 0; i--) { const v = i / 26; g.lineTo(x + hw(v) + r() * .9 * (1 - v), y - v * H); } g.fill();
    g.lineCap = "round"; for (let i = 0; i < H * 3.4; i++) { const v = r() * .95, e = r() * 2 - 1, a = hw(v), xx = x + e * a, yy = y - v * H, L = 2 + r() * 3.4, li = Math.max(0, e * side); g.strokeStyle = li > .55 && r() < .75 ? c.cyp[2] : r() < .5 ? c.cyp[1] : c.cyp[0]; g.globalAlpha = li > .55 ? .3 + .4 * li : .7; g.lineWidth = .5 + r() * .6; g.beginPath(); g.moveTo(xx, yy); g.quadraticCurveTo(xx + e * .7, yy - L * .5, xx + e * .1, yy - L); g.stroke(); } g.globalAlpha = 1;
  };
  const soft = (g, x, y, rx, ry, a) => { g.fillStyle = "#160c26"; for (let i = 3; i; i--) { g.globalAlpha = a / 3; g.beginPath(); g.ellipse(x, y, rx * (.6 + i * .18), ry * (.5 + i * .22), 0, 0, 7); g.fill(); } g.globalAlpha = 1; };
  const nearLayer = (g, k, s, m) => {
    const { w, h, cx, ty, db, df, D } = s, c = P[m], r = k.rng(23), F = (col, x, y, a, b) => { g.fillStyle = col; g.fillRect(x, y, a, b); };
    s.cyps.forEach((q, i) => cypress(g, k, c, q[0], h - 34, q[1], q[2], m === 2 ? 1 : q[0] < cx ? 1 : -1, 60 + i));
    // paving
    let q = g.createLinearGradient(0, ty + 5, 0, h); c.ground.forEach((v, i) => q.addColorStop([0, .45, 1][i], v)); g.fillStyle = q; g.fillRect(0, ty + 5, w, h);
    const vx = w * .5; g.lineWidth = .5; for (let j = 0, y = ty + 7; y < h; j++) { const H = 2.2 + j * 1.1, st = 9 + j * 4; for (let x = -30 + (j % 2) * st * .5; x < w + 10; x += st * (.8 + r() * .4)) { g.fillStyle = r() < .5 ? c.ground[0] : c.ground[2]; g.globalAlpha = .06 + r() * .16; g.beginPath(); g.moveTo(x, y); g.lineTo(x + st * .86, y); g.lineTo(x + st * .9 + (x - vx) * .006 * H, y + H * .86); g.lineTo(x + (x - vx) * .006 * H, y + H * .86); g.fill(); if (r() < .6) { g.fillStyle = c.wall[0]; g.globalAlpha = .16; g.fillRect(x, y, st * .8, .4); } } y += H; } g.globalAlpha = 1;
    // light on the ground: low sun from behind, bulbs from above, or the pale east
    const pool = (x, y, rx, ry, col, a) => { g.save(); g.beginPath(); g.rect(0, ty + 5, w, h); g.clip(); g.translate(x, y); g.scale(1, ry / rx); k.glow(g, 0, 0, rx, col, a); g.restore(); };
    if (m === 0) pool(s.sx, ty + 6, 150, 26, "#ff8a48", .5); if (m === 2) pool(w * .86, ty + 6, w * .4, 24, "#ff9c94", .3);
    if (m === 1) s.poles.forEach((x, i) => { if (s.poles[i + 1]) pool((x + s.poles[i + 1]) / 2, h - 28, 64, 15, "#ff9a48", .42); });
    // drystone wall along the drop
    F(c.wall[2], 0, ty, w, 7); for (let j = 0; j < 3; j++) for (let x = -4 - j * 3; x < w;) { const l = 4 + r() * 6; g.globalAlpha = .55 + r() * .45; g.fillStyle = k.mix(c.wall[1], c.wall[2], r() * .8); g.fillRect(x, ty + 1.3 + j * 1.9, l - .7, 1.5); x += l; } g.globalAlpha = 1;
    for (let x = -3; x < w;) { const l = 8 + r() * 6; F(k.mix(c.wall[1], c.wall[0], .3 + r() * .2), x, ty - 1.2, l - .5, 2.2); F(c.wall[0], x, ty - 1.4, l - .5, .7); x += l; } g.globalAlpha = .35; F(c.ink, 0, ty + 7, w, 1.4); g.globalAlpha = 1;
    // bougainvillea spilling over it
    s.bush.forEach((b) => { soft(g, b[0], ty + 8, b[1], 2, .4); for (let i = 0; i < b[1] * 13; i++) { const e = r() + r() - 1, x = b[0] + e * b[1], top = b[2] * Math.sqrt(Math.max(0, 1 - e * e)), v = r(), y = ty + 7.5 - v * top; g.globalAlpha = .9; g.fillStyle = v < .35 || r() < .45 ? c.cyp[1] : k.mix("#d8486e", ["#ffa070", "#5a2f66", "#f0a0b8"][m], (m === 1 ? .45 : .1) + r() * .4); g.beginPath(); g.ellipse(x, y, .7 + r() * .7, .6 + r() * .5, r() * 3, 0, 7); g.fill(); } g.globalAlpha = 1; });
    const pole = (x, y, top, z) => { soft(g, x, y, 4, 1.2, .5); if (m === 0) { g.globalAlpha = .28; g.fillStyle = c.ink; g.beginPath(); g.moveTo(x - 1, y); g.lineTo(x + 1, y); const e = (x - s.sx) * .22; g.lineTo(x + e + 2, h); g.lineTo(x + e - 2, h); g.fill(); g.globalAlpha = 1; } F(c.pole[0], x - z, top, z * 2, y - top); F(c.pole[1], m === 0 ? (x < s.sx ? x + z - .6 : x - z) : m === 2 ? x + z - .6 : x - z, top, .6, y - top); F(c.pole[0], x - z - .8, top - .6, z * 2 + 1.6, 1.4); };
    s.poles.forEach((x) => { if (Math.abs(Math.abs(x - cx) - D) > 2) pole(x, h - 32, s.pt, 1.1); });
    // tables with a cloth and a jar of light
    s.tabs.forEach((x) => { const y = h - 23; soft(g, x, y + .5, 14, 2.4, .55); for (const d of [-1, 1]) { F(c.ink, x + d * 13 - 3, y - 7, 6, 1.2); F(c.ink, x + d * 13 - 2.5, y - 6, .8, 6.5); F(c.ink, x + d * 13 + 1.7, y - 6, .8, 6.5); F(c.pole[1], x + d * 13 - 3, y - 7.3, 6, .5); }
      g.fillStyle = k.mix(c.wall[1], "#e8b8a8", [.35, .3, .4][m]); g.beginPath(); g.moveTo(x - 8.4, y - 12); g.lineTo(x + 8.4, y - 12); g.lineTo(x + 7.4, y - 2); g.lineTo(x + 4, y - 3); g.lineTo(x + 1, y - 1.6); g.lineTo(x - 3, y - 3); g.lineTo(x - 7.4, y - 1.8); g.fill(); g.strokeStyle = c.wall[2]; g.globalAlpha = .5; g.lineWidth = .6; g.beginPath(); for (const e of [-5, -1.5, 2.4, 5.6]) { g.moveTo(x + e, y - 10.5); g.lineTo(x + e * .95, y - 3); } g.stroke(); g.globalAlpha = 1; g.fillStyle = k.mix(c.wall[0], "#fff0dc", .5); g.beginPath(); g.ellipse(x, y - 12, 8.6, 1.7, 0, 0, 7); g.fill(); F(c.ink, x + 3.4, y - 16.4, 1.3, 4); F(c.ink, x + 3.8, y - 18, .6, 2); F(m === 1 ? "#ffe2a0" : "#ffbe74", x - 1.6, y - 15.4, 2.6, 3.4); if (m) k.glow(g, x - .3, y - 14, 15, "#ffa64e", m === 1 ? .7 : .3); });
    // lemon trees in clay pots
    s.pots.forEach((x) => { const y = h - 22; soft(g, x, y, 7, 1.8, .55); g.fillStyle = k.mix(c.wood[1], c.wood[2], .3); g.beginPath(); g.moveTo(x - 5, y - 9); g.lineTo(x + 5, y - 9); g.lineTo(x + 3.4, y); g.lineTo(x - 3.4, y); g.fill(); F(c.wood[0], x - 5.6, y - 10, 11.2, 1.6); F(c.ink, x - .6, y - 19, 1.2, 10); for (let i = 0; i < 130; i++) { const a = r() * 6.3, e = Math.sqrt(r()), X = x + Math.cos(a) * e * 8, Y = y - 25 + Math.sin(a) * e * 8; g.fillStyle = r() < .5 ? c.cyp[0] : Y < y - 27 ? k.mix(c.cyp[1], c.cyp[2], .5) : c.cyp[1]; g.beginPath(); g.ellipse(X, Y, 1.5, .8, r() * 3, 0, 7); g.fill(); } g.fillStyle = m === 1 ? "#e8b050" : "#ffcf62"; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(x + r() * 12 - 6, y - 25 + r() * 11 - 5, 1.1, 0, 7); g.fill(); } });
    // the raised dance floor
    for (const d of [-1, 1]) pole(cx + d * D, db + 1, s.pt, 1.2);
    soft(g, cx, df + 8, D + 24, 5, .75); const A = D + 1, B = D + 13;
    q = g.createLinearGradient(0, db, 0, df); q.addColorStop(0, c.wood[0]); q.addColorStop(1, c.wood[1]); g.fillStyle = q; g.beginPath(); g.moveTo(cx - A, db); g.lineTo(cx + A, db); g.lineTo(cx + B, df); g.lineTo(cx - B, df); g.fill();
    g.save(); g.clip(); for (let i = -22; i < 22; i++) { const a = i / 22, e = (i + 1) / 22; g.globalAlpha = .05 + r() * .2; g.fillStyle = r() < .55 ? c.wood[2] : c.wood[0]; g.beginPath(); g.moveTo(cx + a * A, db); g.lineTo(cx + e * A, db); g.lineTo(cx + e * B, df); g.lineTo(cx + a * B, df); g.fill(); g.globalAlpha = .5; g.strokeStyle = c.wood[2]; g.lineWidth = .4; g.beginPath(); g.moveTo(cx + a * A, db); g.lineTo(cx + a * B, df); g.stroke(); } g.globalAlpha = 1; g.translate(m === 2 ? cx + 50 : m ? cx : s.sx, m ? db + 6 : db); g.scale(1, .16); k.glow(g, 0, 0, m ? 80 : 60, ["#ffc070", "#ffb45c", "#ffb8a0"][m], [.65, .5, .3][m]); g.restore();
    F(c.wood[0], cx - B, df - .3, 2 * B, .9); F(c.wood[2], cx - B, df + .6, 2 * B, 6.4); for (let x = cx - B; x < cx + B; x += 11) { F(c.ink, x, df + 1.2, .6, 5.8); g.globalAlpha = .3; F(c.wood[1], x + .8, df + 1, 9, 1); g.globalAlpha = 1; } F(c.wood[1], cx - 13, df + 3, 26, 2); F(c.wood[0], cx - 13, df + 2.8, 26, .6); F(c.wood[2], cx - 13, df + 5, 26, 4); g.globalAlpha = .4; F(c.ink, cx - 14, df + 8.6, 28, 1); g.globalAlpha = 1;
    // near edge: garden growing up out of the dark
    s.leaf.forEach((l) => { g.fillStyle = l[4] ? k.mix(c.ink, c.cyp[2], .2) : c.ink; g.beginPath(); g.moveTo(l[0] - 1.6, h + 2); g.quadraticCurveTo(l[0] + l[2] * .2 - 1.4, h - l[1] * .6, l[0] + l[2], h - l[1]); g.quadraticCurveTo(l[0] + l[2] * .4 + 1.8, h - l[1] * .5, l[0] + 1.8, h + 2); g.fill(); });
  };
  const build = (W, H, u, k, z) => {
    z = Math.max(1, Math.min(W < 600 ? 3 : 2, z)); const w = W / u, h = H / u, q = u * z, s = S = { z, key: W + "/" + H + "/" + u, w, h, q, r: k.rng(5) }, r = k.rng(71);
    s.cx = w < 460 ? w * .355 : w * .33; s.sx = s.cx + 9; s.x0 = w * .6; s.hy = h - 63; s.ty = h - 43; s.db = h - 40; s.df = h - 25; s.D = 72; s.pt = h - 107;
    const cx = s.cx; s.poles = []; for (let n = Math.ceil((-cx - 40) / 118) - 1; cx + n * 118 < w + 150; n++) s.poles.push(n < 0 ? cx - 72 + (n + 1) * 118 : cx + 72 + n * 118);
    const keep = (a, e) => a.map((x) => cx + x).filter((x) => x > -e && x < w + e);
    s.cyps = [[-104, 66, 6.5], [-119, 78, 7.5], [-131, 55, 6], [202, 60, 6], [217, 80, 7.5], [231, 64, 6.5], [-262, 74, 7], [-275, 58, 6], [352, 62, 6], [366, 77, 7], [452, 70, 7], [507, 60, 6], [521, 80, 7.5], [535, 68, 6.5], [610, 66, 7], [640, 76, 7]].map((a) => [cx + a[0], a[1], a[2]]).filter((a) => a[0] > -9 && a[0] < w + 9);
    s.tabs = keep([164, 289, 404, 580, -215], 14); s.pots = keep([-108, 232, 334, 470, -160, 540], 8); s.bush = [[-122, 20, 11], [205, 24, 12], [330, 20, 9], [440, 26, 12], [560, 22, 10], [-235, 24, 11]].map((a) => [cx + a[0], a[1], a[2]]);
    s.leaf = []; const tuft = (x, n, sp, a) => { for (let i = 0; i < n; i++) { const e = r() + r() - 1; s.leaf.push([x + e * sp, a * (1 - Math.abs(e) * .6) * (.6 + r() * .5), e * 9 + (r() - .5) * 9, 0, i % 4 === 0]); } }; tuft(4, 26, 26, 27); tuft(w - 4, 28, 30, 29); if (w > 460) tuft(w * .66, 18, 30, 15);
    const once = (f) => { const c = []; return (m) => c[m] || (c[m] = f(m)); }; s.far = once((m) => make(w, h - 36, q, (g) => farLayer(g, k, s, m))); s.near = once((m) => make(w, h, q, (g) => nearLayer(g, k, s, m))); s.far(0); // the other two hours are painted when first needed
   
    s.sun = make(52, 52, q, (g) => { const e = g.createLinearGradient(0, 2, 0, 50); e.addColorStop(0, "#fff0b0"); e.addColorStop(.5, "#ffc65e"); e.addColorStop(1, "#ff7a45"); g.fillStyle = e; g.beginPath(); g.arc(26, 26, 23, 0, 7); g.fill(); });
    s.moon = make(70, 70, q, (g) => { k.glow(g, 35, 35, 35, "#ffd9a8", .5, false); g.fillStyle = "#fff0d2"; g.beginPath(); g.arc(35, 35, 9, 0, 7); g.fill(); g.save(); g.clip(); g.fillStyle = "#e2bfa4"; g.globalAlpha = .5; [[32, 32, 3], [38, 37, 2.4], [33, 39, 1.6], [39, 31, 1.5]].forEach((a) => { g.beginPath(); g.arc(a[0], a[1], a[2], 0, 7); g.fill(); }); g.restore(); });
    s.bulb = make(20, 20, 3, (g) => { k.glow(g, 10, 10, 10, "#ffa63e", .75, false); k.glow(g, 10, 10, 4, "#ffdf90", .8, false); g.fillStyle = "#fff3c8"; g.beginPath(); g.ellipse(10, 10.2, 1.2, 1.5, 0, 0, 7); g.fill(); });
    s.pool = make(170, 80, 1, (g) => { g.translate(85, 40); g.scale(1, .47); k.glow(g, 0, 0, 85, "#ff9c48", .5, false); });
    s.crew = crew.slice().sort((x, y) => x.y - y.y); s.sp = []; s.poles.forEach((x, i) => { const y = s.poles[i + 1]; if (y != null) s.sp.push([x, s.pt, y, s.pt, 15 + (i % 2) * 3, Math.round((y - x) / 11)]); }); s.sp.push([cx - 72, s.pt, cx + 72, s.pt, 26, 13]);
    s.gl = []; for (let i = 0; i < 46; i++) { const v = (i + r()) / 46; s.gl.push([v, (r() + r() - 1) * (9 + 17 * v), 2 + 8 * v * (.4 + r()), r() * 6.3, 1 + r() * 1.5]); }
    s.fly = []; for (let i = 0; i < w / 32; i++) s.fly.push([r() * w, h - 14 - r() * 34, r() * 6.3, .5 + r()]);
    return s; };
  const get = (g, W, H, u, k) => { const m = g.getTransform(), z = Math.min(W < 600 ? 3 : 2, Math.hypot(m.a, m.b) || 1); return S && S.key === W + "/" + H + "/" + u && S.z >= z - .01 ? S : build(W, H, u, k, z); };
  // people: a small jointed body, feet at 0,0, about 33 tall; b = beat count. Arms are angles (0 hangs, 90 out, 180 up, minus = inward), legs reach for the planted feet
  const mod = (x, n) => ((x % n) + n) % n, es = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const ik = (x, y, X, Y, a, b, s) => { const q = Math.max(1, Math.min(a + b - .02, Math.hypot(X - x, Y - y))), e = Math.atan2(Y - y, X - x), z = e + s * Math.acos(Math.max(-1, Math.min(1, (a * a + q * q - b * b) / (2 * a * q)))); return [x + Math.cos(z) * a, y + Math.sin(z) * a, x + Math.cos(e) * q, y + Math.sin(e) * q]; };
  // one row a beat: hip, lean, left arm (upper, fore), right arm, left foot, right foot, left lift, right lift, head
  const flip = (a) => a.concat(a.map((v) => [-v[0], -v[1], v[4], v[5], v[2], v[3], -v[7], -v[6], v[9], v[8], -v[10]]));
  const MV = {
    clap: flip([[-2, .4, 46, -172, 44, -168, -5.6, 2.6, 0, 0, -.5], [-1.6, 0, 30, -112, 30, -112, -5.6, -.4, 0, 1, .3], [1.6, -.4, 50, -176, 42, -165, -2.4, 5.2, 0, 0, .5], [1.4, 0, 30, -114, 30, -114, .4, 5.2, 1, 0, -.3]]),
    sway: flip([[-2.3, 1.2, 48, -52, 66, 124, -3.2, 3, 0, 0, .7], [2.2, -1, 48, -54, 70, 40, -3.2, 3, 0, 0, -.6], [-2.3, 1.2, 46, -50, 66, 116, -3.2, 3.4, 0, 0, .7], [1.8, -.6, 40, 10, 70, 40, -2.6, 3.4, .5, 0, -.5]]),
    reach: flip([[-1.7, .9, 118, 172, 34, -84, -3.6, 2.4, 0, 0, -.6], [1.5, -.7, 136, 196, 46, -60, -3.6, 2.4, 0, .6, .5], [-1.7, .9, 124, 168, 58, 88, -3.6, 3.4, 0, 0, -.6], [1.6, -.2, 88, 110, 90, 124, -2.4, 3.4, .6, 0, .3]]),
    groove: flip([[-1.6, 1, 30, -78, 40, -140, -4, 2.8, 0, 0, .5], [-1.2, -.4, 42, -142, 28, -74, -4, 2.2, 0, 3.4, -.3], [1.5, -1, 30, -76, 42, -142, -2.8, 4, 0, 0, -.5], [1.2, .4, 40, -138, 30, -78, -2.2, 4, 3.4, 0, .3]]),
    point: flip([[-1.8, -.8, 50, -54, 146, 150, -4.8, 4.2, 0, 0, .9], [1.4, -1.4, 50, -52, 14, -58, -4.8, 4.2, .5, 0, -.8], [-1.8, -.8, 50, -54, 140, 146, -4.8, 4.2, 0, .5, .9], [1.2, -.6, 44, -30, 34, 12, -4, 4.2, 0, 0, -.4]]),
    he: [[-1, .8, 52, 20, 0, 0, -4.4, 2.4, 0, 0, .8], [1, .2, 60, 74, 0, 0, -4.4, 3.4, 0, 0, .6], [-1.4, .8, 48, 14, 0, 0, -5, 2.4, 0, 0, .8], [1.4, .6, 56, 60, 0, 0, -2.6, 4, 0, 0, .7], [2.6, 1, 44, -40, 0, 0, -1.6, 5.4, 0, 0, .9], [2.4, .8, 46, -46, 0, 0, -1.6, 5.4, .5, 0, .8], [1.6, .6, 50, 0, 0, 0, -2.6, 4.6, 0, 0, .8], [.4, .4, 58, 58, 0, 0, -3.6, 3.4, 0, 0, .7]],
    she: [[1.2, -.8, 0, 0, 58, 80, -2.4, 4.2, 0, 0, -.8], [-1, -.2, 0, 0, 44, 6, -3.4, 4.2, 0, 0, -.6], [1.6, -.8, 0, 0, 66, 96, -2.4, 4.8, 0, 0, -.8], [-1.2, -.4, 0, 0, 50, 30, -4, 2.4, 0, 0, -.7], [-2.4, 0, 0, 0, 40, -40, -4.4, -.4, 0, .6, 0], [-2.4, 0, 0, 0, 40, -44, -4.4, -.4, .6, 0, 0], [-1.4, -.4, 0, 0, 72, 90, -4, 2, 0, 0, -.6], [0, -.6, 0, 0, 80, 104, -3.2, 3.4, 0, 0, -.8]],
    drink: flip([[-1.3, .5, 22, -118, 14, 8, -2.6, 2.4, 0, 0, .4], [1, -.3, 24, -112, 18, 14, -2.6, 2.4, 0, .4, -.2], [-1.2, .5, 22, -116, 40, -46, -2.6, 2.4, 0, 0, .4], [1, -.2, 24, -112, 20, 10, -2.6, 2.4, 0, .4, -.2]]).slice(0, 4) };
  const HOLD = [[7.6, -19], [8.4, -21], [7.4, -18.6], [8.6, -20.4], [12, -35], [12.2, -35], [9.4, -23], [8.4, -21]];
  const key = (K, b) => { const x = mod(b, K.length), i = Math.floor(x), e = es((x - i) * 1.2), A = K[i], B = K[(i + 1) % K.length], v = A.map((a, j) => a + (B[j] - a) * e); if (A.length > 5) { const st = (j) => Math.min(1.5, Math.abs(B[j] - A[j]) * .7) * Math.sin(Math.PI * e); v[8] += st(6); v[9] += st(7); } return v; };
  const bones = (d, b) => {
    const K = MV[d.k], bb = b + (d.o || 0), v = key(K, bb), dip = .5 + .5 * Math.cos(b * 6.2832), tb = d.k === "she" ? mod(bb - 3.6, 8) / 2.5 : d.spin == null ? 1 : mod(b + d.spin, 32) / 2.6, tw = es(tb), c = Math.cos(tw * 6.2832), ax = v[0], X = (x) => ax + (x - ax) * c, R = Math.PI / 180;
    const J = { c, spin: Math.sin(Math.PI * tw), arm: [], leg: [] }, L = 15.2; let up = 14.9 - 1.1 * dip; for (const z of [0, 1]) { const dx = v[6 + z] - ax - (z ? 1.5 : -1.5); up = Math.min(up, Math.sqrt(L * L - dx * dx) - .1); }
    const hy = -1.2 - up, sx = ax * .45 + v[1], sy = hy - 9.5 + .3 * dip, tl = (ax - v[1]) * .16, lag = key(K, bb - .22)[0] - ax;
    J.hip = [ax, hy]; J.sho = [X(sx), sy]; J.tl = tl * c; J.head = [X(sx * .9 + v[10] * .7), sy - 4.8 + .25 * dip]; J.lag = lag; J.tilt = v[10] * .1 * c;
    for (const z of [0, 1]) { const s = z ? 1 : -1, fx = v[6 + z], ly = v[8 + z], hx = ax + s * 1.5, kn = ik(hx, hy, fx, -1.2 - ly, 7.7, 7.6, z ? -1 : 1); { const f = (kn[1] - hy) / Math.max(1, kn[3] - hy), m = hx + (kn[2] - hx) * Math.max(0, Math.min(1, f)); kn[0] = m + (kn[0] - m) * .5; } J.leg.push([X(hx), hy, X(kn[0]), kn[1], X(kn[2]), kn[3], s * c + (d.dir || 0) * 1.1]);
      const px = sx + s * 2.9, py = sy + 1 + s * tl, a = v[2 + z * 2] * R, e = v[3 + z * 2] * R, ex = px + s * Math.sin(a) * 5.6, ey = py + Math.cos(a) * 5.6; J.arm.push([X(px), py, X(ex), ey, X(ex + s * Math.sin(e) * 5.8), ey + Math.cos(e) * 5.8]); }
    if (d.hold != null) { const h = key(HOLD, b), z = d.hold ? 0 : 1, a = J.arm[z], q = ik(a[0], a[1], h[0] - d.hx, h[1] - .6 * dip * 0, 5.7, 5.9, z ? 1 : -1); a[2] = q[0]; a[3] = q[1]; a[4] = q[2]; a[5] = q[3]; }
    return J; };
  // on a stool, side on, m = which way the table is; feet rest on the ground at 0
  const seated = (d, b, m) => { const n = .5 + .5 * Math.cos(b * 6.2832), ph = mod(b + d.o * 7, 32), sip = d.glass ? es((ph - 4) / 2) * (1 - es((ph - 9) / 2)) : 0, sw = Math.sin(b * Math.PI / 2 + d.o), hy = -8.6, sx = m * (.9 + .25 * sw - sip * .5), sy = hy - 9.6 + .12 * n, J = { c: 1, spin: 0, lag: 0, tl: 0, sit: m, tilt: m * (.05 + .07 * n - .22 * sip), arm: [], leg: [] };
    J.hip = [0, hy]; J.sho = [sx, sy]; J.head = [sx + m * (.9 + .3 * n), sy - 4.8 + .3 * n];
    const tap = Math.max(0, Math.sin(b * 6.2832)) * .7; [[7, 7.6, 0], [6, 4.6, tap]].forEach((q) => J.leg.push([m * .4, hy, m * q[0], hy + .2, m * q[1], -1.2, m * 1.2, q[2]]));
    const gx = m * (7.4 - 4.6 * sip), gy = -13.6 - 8.8 * sip; [[m * 6.8 + .5 * sw, -12.9], d.glass ? [gx, gy] : [m * (5.6 + sw * .8), -18.6 + .9 * Math.cos(b * Math.PI / 4)]].forEach((h) => { const px = sx + m * .3, q = ik(px, sy + 1.2, h[0], h[1], 5.6, 5.8, m); J.arm.push([px, sy + 1.2, q[0], q[1], q[2], q[3]]); }); return J; };
  const limb = (p, x, y, r, X, Y, R) => { let a = X - x, b = Y - y; const l = Math.hypot(a, b) || 1; a /= l; b /= l; p.moveTo(x + b * r, y - a * r); p.lineTo(X + b * R, Y - a * R); p.lineTo(X - b * R, Y + a * R); p.lineTo(x - b * r, y + a * r); p.closePath(); p.moveTo(x + r, y); p.arc(x, y, r, 0, 6.2832); p.moveTo(X + R, Y); p.arc(X, Y, R, 0, 6.2832); };
  const shape = (d, J) => { // five flat shapes: legs, shoes, clothes, skin, hair
    const leg = new Path2D(), shoe = new Path2D(), top = new Path2D(), arm = new Path2D(), slv = new Path2D(), skin = new Path2D(), hair = new Path2D(), w = J.sit ? .62 : .62 + .38 * Math.abs(J.c), f = d.f === 1, [hx, hy] = J.hip, [sx, sy] = J.sho, [ex, ey] = J.head;
    J.leg.forEach((l) => { const q = f && !J.sit; limb(leg, l[0], l[1], q ? 1.3 : 1.95, l[2], l[3], q ? 1.05 : 1.3); limb(leg, l[2], l[3], q ? 1.05 : 1.3, l[4], l[5], f ? .62 : 1.35); const y = l[5] + 1.2, u = l[7] || 0, m = l[6]; shoe.moveTo(l[4] - .9 - m * .3, y); shoe.lineTo(l[4] - .8, y - 1.5); shoe.lineTo(l[4] + .8, y - 1.5); shoe.quadraticCurveTo(l[4] + .9 + m * 1.3, y - 1.1 - u, l[4] + .6 + m * 2, y - .05 - u); shoe.lineTo(l[4] + .6, y); shoe.closePath(); });
    const s = 3.3 * w, g = (f ? 1.9 : 2.3) * w, bx = (sx + hx) / 2, by = (sy + hy) / 2 + .8, h = (f ? 2.5 : 2.5) * w; top.moveTo(sx - s, sy + .7 - J.tl); top.quadraticCurveTo(sx - s * .5, sy - .7, sx, sy - .7); top.quadraticCurveTo(sx + s * .5, sy - .7, sx + s, sy + .7 + J.tl); top.quadraticCurveTo(bx + g + .2, by - 1, bx + g, by); top.quadraticCurveTo(hx + h, hy - 2, hx + h, hy + 1.5); top.lineTo(hx - h, hy + 1.5); top.quadraticCurveTo(hx - h, hy - 2, bx - g, by); top.quadraticCurveTo(bx - g - .2, by - 1, sx - s, sy + .7 - J.tl); top.closePath();
    if (f && J.sit) { limb(top, hx, hy, 2.2, hx + J.sit * 6.2, hy + .5, 1.8); limb(top, hx + J.sit * 6.2, hy + .5, 1.8, hx + J.sit * 6.4, hy + 3, 1.5); }
    if (f && !J.sit) { const o = 4.6 * (.8 + .2 * w) + 2.6 * J.spin, z = hx + J.lag * 1.3, y = hy + 7.6 - 1.7 * J.spin; top.moveTo(bx - g, by); top.lineTo(bx + g, by); top.quadraticCurveTo(hx + 2.9, hy + 1, z + o, y - J.lag * .3); top.quadraticCurveTo(z + o * .5, y + 1.3, z, y + .5); top.quadraticCurveTo(z - o * .5, y + 1.5, z - o, y + J.lag * .3); top.quadraticCurveTo(hx - 2.9, hy + 1, bx - g, by); top.closePath(); }
    J.arm.forEach((a) => { limb(arm, a[0], a[1], 1.1, a[2], a[3], .85); limb(arm, a[2], a[3], .85, a[4], a[5], .62); const m = Math.hypot(a[4] - a[2], a[5] - a[3]) || 1, ux = (a[4] - a[2]) / m, uy = (a[5] - a[3]) / m; limb(arm, a[4], a[5], .75, a[4] + ux * .9, a[5] + uy * .9, .55); const e = f ? .3 : .75; limb(slv, a[0], a[1], 1.3, a[0] + (a[2] - a[0]) * e, a[1] + (a[3] - a[1]) * e, f ? 1.1 : 1.15); });
    limb(skin, sx, sy + .2, 1, ex - (ex - sx) * .3, ey + 1.2, .9); skin.moveTo(ex + 2, ey); skin.ellipse(ex, ey, 2, 2.55, J.tilt, 0, 6.2832);
    const lx = J.sit ? -J.sit * .55 : 0, H = d.h || 0; // hair
    if (H === 3) { hair.arc(ex + lx, ey - 1.1, 3.3, 0, 6.2832); } else { hair.moveTo(ex + lx - 2.3, ey + .3); hair.quadraticCurveTo(ex + lx - 2.7, ey - 3.2, ex + lx, ey - 3.2); hair.quadraticCurveTo(ex + lx + 2.7, ey - 3.2, ex + lx + 2.3, ey + .3); hair.quadraticCurveTo(ex + lx + 1.2, ey - 1.5, ex - lx, ey - 1.5); hair.quadraticCurveTo(ex + lx - 1.2, ey - 1.5, ex + lx - 2.3, ey + .3); hair.closePath(); }
    if (H === 1) { hair.moveTo(ex + lx * 2 + 1.35, ey - 3.6); hair.arc(ex + lx * 2, ey - 3.6, 1.35, 0, 6.2832); }
    if (H === 2) { const z = J.lag * .8 + (J.sit ? -J.sit : 0), v = J.spin * 1.6; for (const q of [-1, 1]) if (q !== J.sit) { hair.moveTo(ex + q * 1.3, ey - 1.6); hair.lineTo(ex + q * 2.3, ey - 1.2); hair.quadraticCurveTo(ex + q * (2.9 + v * .4) + z * .4, ey + 2.2, ex + q * (2.6 + v) + z, ey + 4.4 - v * .6); hair.lineTo(ex + q * 1.1 + z, ey + 3.7); hair.quadraticCurveTo(ex + q * 1.7, ey + 1.6, ex + q * 1.3, ey - 1.6); hair.closePath(); } }
    return { leg, shoe, top, arm, slv, skin, hair }; };
  const SKIN = ["#a8664e", "#7a4540", "#c98a68"];
  const crew = [ { x: -60, y: -9, k: "clap", f: 0, h: 0, c: "#4f74a8", l: "#33466e", n: 1, s: .92 }, { x: -41, y: -3, k: "sway", o: 1, f: 1, h: 2, c: "#e0506e", n: 0, spin: 9 }, { x: -20, y: -10, k: "reach", o: 2, f: 2, h: 1, c: "#f0a04a", l: "#8a4468", n: 2, s: .92 }, { x: -1, y: -4, k: "he", f: 0, h: 0, c: "#6a5aa8", l: "#3a3262", n: 2, hold: 0, hx: -1, dir: 1 }, { x: 18, y: -4, k: "she", f: 1, h: 1, c: "#f0b05a", n: 1, hold: 1, hx: 18, dir: -1 }, { x: 38, y: -9.5, k: "groove", o: 3, f: 0, h: 3, c: "#b84a78", l: "#4a3a70", n: 1, s: .92 }, { x: 58, y: -3, k: "point", o: 0, f: 0, h: 0, c: "#e07850", l: "#6a3a5a", n: 0, spin: 25 } ];
  const guests = [[{ f: 1, h: 2, c: "#d85a70", n: 0, glass: 1, o: 1 }, { f: 0, h: 0, c: "#4f74a8", l: "#33466e", n: 1, o: 2 }], [{ f: 0, h: 3, c: "#e8844a", l: "#5a3a62", n: 1, o: 3 }, { f: 1, h: 1, c: "#8a6ac0", n: 2, glass: 1, o: 4.4 }], [{ f: 2, h: 2, c: "#f0a04a", l: "#7a3f66", n: 0, glass: 1, o: 5 }, { k: "drink", f: 0, h: 0, c: "#5a8a90", l: "#38406a", n: 2, o: 2 }], [{ f: 1, h: 1, c: "#e0506e", n: 1, o: 6 }, { f: 0, h: 0, c: "#6a5aa8", l: "#3a3262", n: 0, glass: 1, o: 2.6 }], [{ f: 0, h: 0, c: "#c86a58", l: "#4a3a70", n: 2, glass: 1, o: 3.3 }, { f: 1, h: 1, c: "#5a8a90", n: 1, o: 1.7 }]];
  SC["get-lucky"] = { cd: "daft-punk-random-access-memories", song: /^get lucky/i,
    back(g, W, H, u, k) { const s = get(g, W, H, u, k); g.drawImage(s.far(0), 0, 0, W, (s.h - 36) * u); g.drawImage(s.near(0), 0, 0, W, H); },
    move(g, W, H, u, k, t, p) {
      const s = get(g, W, H, u, k), { w, h, hy, cx, sx, df } = s, n = k.ease((p - .15) / .22), d = k.ease((p - .7) / .21), a = [1 - n, n * (1 - d), d], b = t * 116 / 60, hit = k.beat(t, 116).hit;
      const mix3 = (x, y, z, al) => d > 0 ? k.mix(y, z, d, al) : k.mix(x, y, n, al);
      const layer = (L, H1) => { if (d < 1) { if (n < 1) g.drawImage(L(0), 0, 0, w, H1); if (n > 0) { g.globalAlpha = n; g.drawImage(L(1), 0, 0, w, H1); } } if (d > 0) { g.globalAlpha = d; g.drawImage(L(2), 0, 0, w, H1); } g.globalAlpha = 1; };
      const blob = (c, x, y, ww, hh, al) => { if (al > 0) { g.globalAlpha = Math.min(1, al); g.drawImage(c, x, y, ww, hh); g.globalAlpha = 1; } };
      g.scale(u, u); layer(s.far, h - 36);
      // the big sun goes down behind the dancers
      const sy = hy - 15 + 46 * k.cl((p - .02) / .3, 0, 1), up = k.cl((hy + 23 - sy) / 40, 0, 1);
      if (up > 0) { g.save(); g.beginPath(); g.rect(0, 0, w, hy); g.clip(); k.glow(g, sx, sy, 62, "#ffb050", .55 * up); g.drawImage(s.sun, sx - 26, sy - 26, 52, 52); g.fillStyle = "#f0706a"; for (let i = 0; i < 3; i++) { g.globalAlpha = .55 * up; g.beginPath(); g.ellipse(sx - 12 + i * 13 + Math.sin(t * .05 + i) * 5, hy - 7 - i * 6.5, 17 - i * 2, .8, 0, 0, 7); g.fill(); } g.restore(); }
      // the moon climbs out from behind the hill and pales at dawn
      const mp = k.cl((p - .24) / .7, 0, 1), mx = w * (.86 - .22 * Math.pow(mp, .8)), my = hy - 16 - 36 * Math.pow(mp, .55), ma = k.ease((p - .24) / .1) * (1 - .62 * d);
      if (ma > 0) { g.save(); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, hy); for (let x = s.x0; x <= w + 8; x += 8) g.lineTo(x, hy - hillH(s, x)); g.lineTo(w + 8, 0); g.clip(); blob(s.moon, mx - 35, my - 35, 70, 70, ma); g.restore(); }
      if (a[1] > 0) { g.fillStyle = "#fff"; for (let i = 0; i < 9; i++) { g.globalAlpha = a[1] * (.35 + .35 * Math.sin(t * (.7 + i * .13) + i * 2)); g.fillRect((i * .618 % 1) * w * .8, hy - 24 - (i * 17 % 30), 1, 1); } g.globalAlpha = 1; }
      // glitter below sun, moon
      s.gl.forEach((c) => { const q = Math.pow(.5 + .5 * Math.sin(t * c[4] + c[3]), 2), y = hy + .5 + c[0] * 19; if (up > 0) { g.fillStyle = "#ffe09a"; g.globalAlpha = up * (.25 + .65 * q); g.fillRect(sx + c[1] - c[2] / 2, y, c[2], .5 + c[0] * .6); } if (a[1] > 0 && mx < s.x0 + 40) { g.fillStyle = "#ffe6c4"; g.globalAlpha = a[1] * ma * .6 * q * k.cl((s.x0 + 40 - mx) / 30, 0, 1); g.fillRect(mx + (c[1] - c[2] / 2) * .6, y + 4, c[2] * .7, .5 + c[0] * .4); } }); g.globalAlpha = 1;
      // town lamps breathing, a car on the bay road, a sailing boat
      if (a[1] > 0) { g.fillStyle = "#fff0b8"; s.lamps.forEach((c, i) => { if (i % 4) return; g.globalAlpha = a[1] * (.45 + .4 * Math.sin(t * .9 + c[2])); g.fillRect(c[0] - .5, c[1] - .5, 1.1, 1.1); }); g.globalAlpha = 1; }
      const cf = (t * .035) % 1, X = s.x0 + 18 + (w - s.x0) * cf; blob(s.bulb, X - 5, hy + 2.6 - .45 * hillH(s, X) - 5, 10, 10, a[1] * Math.sin(cf * 3.14));
      const bx = w * .51 + ((t * .9) % 60) * .6, ba = Math.sin(((t * .9) % 60) / 60 * 3.14), by = hy + 5 + Math.sin(t * .9) * .3; g.fillStyle = mix3("#5a2f58", "#1c1b48", "#5d4f84", ba); g.beginPath(); g.moveTo(bx - 5, by - 1.4); g.lineTo(bx + 5, by - 1.4); g.lineTo(bx + 3.4, by + .7); g.lineTo(bx - 3.6, by + .7); g.fill(); g.fillStyle = mix3("#ffc890", "#7a72b4", "#ffe0d4", ba); g.beginPath(); g.moveTo(bx - .4, by - 13); g.lineTo(bx + 4.6, by - 2.2); g.lineTo(bx - .4, by - 2.2); g.moveTo(bx - 1, by - 11); g.lineTo(bx - 4, by - 2.2); g.lineTo(bx - 1, by - 2.2); g.fill(); blob(s.bulb, bx - 8, by - 6, 6, 6, a[1] * ba);
      // swallows at both ends of the night
      const sa = Math.max(1 - k.ease((p - .12) / .1), k.ease((p - .82) / .1)); if (sa > 0) { g.fillStyle = mix3("#4a2850", "#4a2850", "#564878", sa * .9); g.beginPath(); for (let i = 0; i < 6; i++) { const q = t * (.16 + i * .013) + i * 1.9, x = w * (.62 + .05 * i) + Math.sin(q) * 34, y = hy - 32 - i % 3 * 5 + Math.sin(q * 2.1) * 6, f = 1.2 + Math.sin(t * 7 + i * 2) * 1.6, e = Math.max(-1, Math.min(1, Math.cos(q) * 4)); for (const z of [-1, 1]) { g.moveTo(x + z * .3, y - .5); g.quadraticCurveTo(x + z * 2.2, y - f - .6, x + z * 4.6 - e, y - f * .7 + .5); g.quadraticCurveTo(x + z * 2, y - f * .5 + .5, x + z * .2, y + .6); } g.moveTo(x + e * 1.8, y); g.lineTo(x - e * .4, y - .8); g.lineTo(x - e * 2.8, y + .1); g.lineTo(x - e * .4, y + .7); } g.fill(); }
      layer(s.near, h);
      const on = k.ease((p - .06) / .2) * (1 - .45 * d);
      // record table with two speakers, right of the floor
      const T = cx + 116, Ty = h - 24, ink = mix3("#33193a", "#1b1636", "#372f5c"), rim = mix3("#ffab64", "#ffc070", "#ffbfae"), Q = (c, x, y, ww, hh) => { g.fillStyle = c; g.fillRect(T + x, Ty + y, ww, hh); };
      g.fillStyle = "#160c26"; g.globalAlpha = .4; g.beginPath(); g.ellipse(T, Ty + .6, 27, 2.6, 0, 0, 7); g.fill(); g.globalAlpha = 1;
      const side = a[0] * -1 + d, person = (c, J, sd) => { const P = shape(c, J), m = .12 + .5 * a[1] + .28 * d, dk = "#301638"; g.save(); g.translate(.7 * sd, -.45 - .2 * a[1]); g.fillStyle = rim; for (const n in P) g.fill(P[n]); g.restore();
        const sk = k.mix(dk, SKIN[c.n || 0], m * 1.05), hr = k.mix("#1c0f28", "#3a2234", m), lw = c.f === 1 ? sk : k.mix("#26122f", c.l || c.c, m), tp = k.mix(dk, c.c, m), sl = k.mix("#43204a", c.c, m * 1.12); [[lw, P.leg], [hr, P.shoe]].forEach((q) => { g.fillStyle = q[0]; g.fill(q[1]); }); if (c.h === 2) { g.fillStyle = hr; g.fill(P.hair); } g.fillStyle = tp; g.fill(P.top); g.fillStyle = sk; g.fill(P.skin); g.fill(P.arm); g.fillStyle = sl; g.fill(P.slv); g.fillStyle = hr; g.fill(P.hair); };
      { const n = .5 + .5 * Math.cos(b * 6.2832), sw = Math.sin(b * Math.PI / 2), J = { c: 1, spin: 0, lag: 0, tl: .3, tilt: .16, hip: [sw * .5, -14], sho: [.5 + sw * .3, -23.6 + .4 * n], head: [1.5 + sw * .3, -28.5 + .8 * n], leg: [], arm: [] }, x = J.sho[0], y = J.sho[1] + 1, H = J.head;
        [[-1, -6.6 + Math.sin(b * Math.PI) * .8, -12.6, 1], [1, H[0] + 2.7, H[1] + .4, -1]].forEach((c) => { const px = x + c[0] * 2.9, q = ik(px, y, c[1], c[2], 5.6, 5.8, c[3] * (c[0] > 0 ? -1 : 1)); J.arm.push([px, y, q[0], q[1], q[2], q[3]]); });
        g.save(); g.translate(T, Ty - 1.6); person({ f: 0, h: 0, c: "#6a78b8", n: 1 }, J, side); g.strokeStyle = ink; g.lineWidth = .7; g.beginPath(); g.arc(H[0], H[1] - .5, 2.8, 3.3, 6.1); g.stroke(); g.fillStyle = "#ff9c62"; g.beginPath(); g.ellipse(H[0] - 2.2, H[1] + .3, .7, 1.1, 0, 0, 7); g.fill(); g.restore(); }
      Q(mix3("#7d4456", "#4a3560", "#7c6488"), -13, -12, 26, 12); Q(rim, -14, -12.8, 28, 1); g.globalAlpha = .3; for (let i = 0; i < 6; i++) Q(ink, -12 + i * 4.4, -11, .7, 11); g.globalAlpha = 1; for (const e of [-7, 7]) { g.fillStyle = ink; g.beginPath(); g.ellipse(T + e, Ty - 13.2, 4.4, 1, 0, 0, 7); g.fill(); g.fillStyle = "#ff9c62"; g.beginPath(); g.ellipse(T + e + Math.cos(t * 3.5) * .5, Ty - 13.3, 1.3, .4, 0, 0, 7); g.fill(); }
      for (const e of [-22, 22]) { Q(ink, e - 5.5, -24, 11, 24); Q(rim, e - 5.5, -24.3, 11, .7); Q(rim, e < 0 ? e + 5 : e - 5.5, -24, .5, 24); [[-7.6, 3.9], [-17.6, 2.5]].forEach((c) => { g.fillStyle = mix3("#6d3a52", "#4a3b68", "#6d5c88"); g.beginPath(); g.arc(T + e, Ty + c[0], c[1], 0, 7); g.fill(); g.fillStyle = ink; g.beginPath(); g.arc(T + e, Ty + c[0], c[1] * (.62 + .13 * hit), 0, 7); g.fill(); g.fillStyle = rim; g.globalAlpha = .6; g.beginPath(); g.arc(T + e, Ty + c[0], c[1] * .22, 0, 7); g.fill(); g.globalAlpha = 1; }); }
      blob(s.pool, cx - 105, df - 40, 210, 62, on * a[1] * (.42 + .1 * hit));
      // dancers, back row first
      const paint = (c, x, y, m) => { const J = m ? seated(c, b, m) : bones(c, b), z = c.s || 1; g.save(); g.translate(x, y); g.scale(z, z);
        const sh = a[0] * up; g.fillStyle = "#1c0e28"; g.globalAlpha = .3; g.beginPath(); g.ellipse(J.hip[0] + (m || 0) * 3, .1, m ? 7 : 6.4, 1.4, 0, 0, 7); g.fill(); if (sh > 0 && !m) { const e = (x - sx) * .1; g.globalAlpha = .24 * sh; g.beginPath(); g.moveTo(J.leg[0][4] - 1, 0); g.lineTo(J.leg[1][4] + 1, 0); g.lineTo(e + 6, (df - y) / z); g.lineTo(e - 5, (df - y) / z); g.fill(); }
        J.leg.forEach((l) => { g.globalAlpha = .5 * k.cl(1 + (l[5] + 1.2) * .22, 0, 1); g.beginPath(); g.ellipse(l[4] + l[6] * .6, .15, 2.3, .6, 0, 0, 7); g.fill(); }); g.globalAlpha = 1;
        person(c, J, a[0] * k.cl((sx - x) / 14, -1, 1) + d); if (c.glass || c.k === "drink") { const q = J.arm[m ? 1 : 0]; g.fillStyle = mix3("#ffb870", "#ffd890", "#ffe0d0"); g.fillRect(q[4] + (m || 1) * .7 - .8, q[5] - 2, 1.6, 2.5); g.fillStyle = "#c8506a"; g.fillRect(q[4] + (m || 1) * .7 - .5, q[5] - .9, 1, 1.1); } g.restore(); };
      s.crew.forEach((c) => paint(c, cx + c.x, df + c.y));
      s.tabs.forEach((x, i) => guests[x < cx ? 4 : i % 4].forEach((c, j) => { const m = j ? 1 : -1; c.k ? paint(c, x - m * 21, h - 21.6) : paint(c, x - m * 14.6, h - 22.6, m); }));
      // strings of bulbs, swinging a little, waking one after another
      g.strokeStyle = mix3("#3a2038", "#1a1534", "#3c3258", .9); g.lineWidth = .6; g.beginPath(); const at = (c, i, f) => { const e = 4 * f * (1 - f), z = Math.sin(t * .8 + i * 1.3); return [c[0] + (c[2] - c[0]) * f + e * z * 1.2, c[1] + (c[4] + Math.sin(t * .55 + i) * .8) * e]; };
      s.sp.forEach((c, i) => { for (let j = 0; j <= 14; j++) { const q = at(c, i, j / 14); j ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } }); g.stroke();
      const cold = mix3("#ffd9a0", "#ffe6b0", "#ffe6d8"); s.sp.forEach((c, i) => { for (let j = 1; j < c[5]; j++) { const q = at(c, i, j / c[5]), l = k.cl(on * 2 - Math.abs(q[0] - cx) / w * .8, 0, 1) * (1 - .4 * d); if (l < 1) { g.globalAlpha = .85; g.fillStyle = cold; g.beginPath(); g.ellipse(q[0], q[1] + 1.5, 1, 1.3, 0, 0, 7); g.fill(); } const z = 15 + 2.4 * ((j + Math.floor(b)) % 2 ? 0 : hit); blob(s.bulb, q[0] - z / 2, q[1] + 1.5 - z / 2, z, z, l * .95); } });
      // fireflies over the garden
      if (a[1] > 0) s.fly.forEach((c) => { const q = Math.max(0, Math.sin(t * c[3] + c[2])); blob(s.bulb, c[0] + Math.sin(t * .31 + c[2]) * 9 - 3, c[1] + Math.sin(t * .43 * c[3] + c[2] * 2) * 5 - 3, 6, 6, a[1] * q * .7); });
    } };
}
{ // night studio: one warm lamp, an empty stool, and a wall of synthesizer that wakes up
  const A = "#ffb347", B = "#58a8ff", R = "#ff5340", ROW = [[R, .56, 16, -1, 2], [B, .38, 8, 1, 2], [A, .2, 16, 1, 4], [R, .66, 12, 1, 4], [A, .29, 8, -1, 2], [B, .47, 16, -1, 4]];   // colour, joins at p, steps, direction, speed
  const cv = (w, h, s, f) => { const c = document.createElement("canvas"); c.width = Math.ceil(w * s); c.height = Math.ceil(h * s); const g = c.getContext("2d"); g.scale(s, s); f(g); return c; };
  const box = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, dot = (g, x, y, r, c, ry) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, ry || r, 0, 0, 7); g.fill(); };
  const line = (g, pts, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = "round"; g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); };
  const curve = (g, c) => { g.beginPath(); g.moveTo(c[0], c[1]); g.bezierCurveTo(c[0] + c[4], c[1] + c[5], c[2] - c[4], c[3] + c[5], c[2], c[3]); g.stroke(); };
  let G;
  const geo = (W, H, u, k) => {
    if (G && G.W === W && G.H === H) return G;
    const w = W / u, h = H / u, fl = h - 38, top = fl - 79, big = w > 560, fx = w * .345, x0 = fx - 30 - Math.ceil((fx - 30) / 60) * 60;
    const M = big ? [fx - 166, fx + 128, fx + 176, fx + 372] : [fx + 104, fx + 150], cols = []; for (let c = x0; c < w; c += 60) for (let j = 0; j < 8; j++) cols.push(c + 5.5 + j * 7);
    const ry = (r) => top + 25 * (r >> 1) + (r & 1 ? 14 : 4.2), seat = w - (big ? 104 : 70), kb = big ? fx + 262 : 1e5, hid = (x, y) => x < 30 || (Math.abs(x - fx) < 15 && y < top + 17) || (x > kb - 3 && x < kb + 71 && y > h - 64 && y < h - 48) || (y > h - 81 && M.some((m) => x > m - 3 && x < m + 47));
    const q = k.rng(48), cab = []; for (let x = 20; x < w - 20; x += 9 + q() * q() * 44) { const L = (q() < .4 ? 7 : 24) + q() * 26, y = top + 18 + 25 * Math.floor(q() * 2.6), y2 = top + 18 + 25 * Math.floor(q() * 2.6); if (!hid(x, y) && !hid(x + L, y2) && !hid(x + L / 2, Math.max(y, y2) + 6) && (x + L < fx - 20 || x > fx + 28)) cab.push([x, y, x + L, y2, L * (.02 + q() * .2), 5 + q() * 14, [R, A, B][cab.length % 3]]); }
    const lamp = [A, B, R].map((c) => cv(16, 16, 2.5, (g) => { k.glow(g, 8, 8, 8, c, .75); dot(g, 8, 8, 1.35, k.mix(c, "#ffffff", .55)); }));
    const streak = [A, B, R].map((c) => cv(8, 30, 1.5, (g) => { g.scale(1, 3.75); k.glow(g, 4, 4, 4, c, .6); }));
    const reel = cv(24, 24, 3, (g) => { g.translate(12, 12); const m = g.createLinearGradient(-10, -10, 10, 10); m.addColorStop(0, "#e2d2b4"); m.addColorStop(1, "#6d665f"); dot(g, 0, 0, 10.4, m); g.globalCompositeOperation = "destination-out"; for (let i = 0; i < 3; i++) { g.rotate(Math.PI * 2 / 3); g.beginPath(); g.arc(0, 0, 9, -.78, .78); g.arc(0, 0, 3.6, .5, -.5, true); g.fill(); } g.globalCompositeOperation = "source-over"; dot(g, 0, 0, 2, "#2a2624"); dot(g, 0, 0, .8, "#cbbda4"); });
    const alive = cv(w, h, u, (g) => {   // the whole wall awake, with its light on the floor
      g.globalCompositeOperation = "lighter"; let n = 0; for (let x = 20; x < w + 40; x += 47) k.glow(g, x, top + 18 + (n * 29) % 58, 58, [A, R, B, A, B, R][n++ % 6], .34);
      g.lineCap = "round"; cab.forEach((c) => { g.strokeStyle = k.col(c[6], .22); g.lineWidth = 3.4; curve(g, c); g.strokeStyle = k.mix(c[6], "#ffffff", .25, .8); g.lineWidth = .9; curve(g, c); });
      cols.forEach((x, i) => { for (let r = 0; r < 6; r++) if (!hid(x, ry(r))) { const s = [A, B, R].indexOf(ROW[r][0]); g.globalAlpha = .28 + .25 * ((i * 5 + r * 3) % 7) / 6; g.drawImage(lamp[s], x - 6, ry(r) - 6, 12, 12); if (r > 3 && i % 2 === r % 2 && x < seat - 4) { g.globalAlpha = .4; g.drawImage(streak[s], x - 5, fl - 3, 10, Math.abs(x - fx - 5) < 64 ? 13 : 30); } } });
      g.globalAlpha = 1; g.globalCompositeOperation = "destination-out"; M.forEach((m) => box(g, m, h - 78, 44, 53, "#000")); box(g, kb, h - 60, 68, 9, "#000"); g.beginPath(); g.moveTo(fx - 13, top + 7); g.lineTo(fx, top - 6); g.lineTo(fx + 13, top + 7); g.fill(); });
    const by = h - 21, set = cv(80, 84, 3, (g) => {   // stool, boom stand and microphone, lit from above
      g.translate(40, 84 - 6); const D = "#1b1311", L = "#ffd79a", E = "#8c5c36";
      dot(g, -9, 2, 17, "rgba(58,14,8,.72)", 2.6); dot(g, 23, 2, 12, "rgba(58,14,8,.72)", 2.1);
      [[-16, 1.5, -13], [-1, 1.5, -5], [-11, 3.5, -10], [-6, 3.5, -8]].forEach((q, i) => { line(g, [[q[0], q[1] - 1], [q[2], -28]], 1.7, i > 1 ? "#3a241a" : D); line(g, [[q[0] - .5, q[1] - 1], [q[2] - .5, -28]], .4, k.col(L, .5)); }); line(g, [[-14.7, -9], [-3, -9]], 1.1, "#5c3b25");
      box(g, -18, -30.5, 18, 3, "#4a2b1c"); dot(g, -9, -27.5, 9, "#2a1711", 1.6); dot(g, -9, -30.5, 9, E, 2.2); dot(g, -9.6, -31, 7.6, "#e8b06c", 1.5);
      dot(g, 23, .6, 9, D, 2.2); dot(g, 22.6, -.2, 8, "#6b4a33", 1.5); line(g, [[23, 0], [23, -53]], 1.5, D); line(g, [[22.5, -2], [22.5, -52]], .5, k.col(L, .8)); box(g, 21.6, -30, 2.8, 4, "#3a2a22");
      line(g, [[34, -46], [5, -64]], 1.5, D); line(g, [[34, -46.7], [5, -64.7]], .5, L); line(g, [[33, -46.5], [37, -44]], 4, D); line(g, [[33.4, -47.6], [36.6, -45.6]], .7, k.col(L, .7)); dot(g, 23, -53, 2.2, D); dot(g, 22.6, -53.7, 1.1, L);
      line(g, [[5, -64], [3.4, -61]], 1.2, D); g.save(); g.translate(3, -61); g.rotate(.2); const m = g.createLinearGradient(-4, 0, 4, 0); m.addColorStop(0, "#fff0cf"); m.addColorStop(.35, "#b89a73"); m.addColorStop(1, "#33251f"); g.fillStyle = m; g.beginPath(); g.roundRect(-3.6, 0, 7.2, 10, 1.2); g.fill(); g.beginPath(); g.roundRect(-4, 9.6, 8, 9, [1, 1, 4, 4]); g.fill(); box(g, -4.2, 9.2, 8.4, 1.1, "#2a1c17"); for (let i = 0; i < 5; i++) { box(g, -3.8, 11.4 + i * 1.3, 7.6, .4, "rgba(30,18,14,.55)"); if (i < 4) box(g, -2.6 + i * 1.6, 10.6, .3, 7.4, "rgba(30,18,14,.45)"); } g.restore(); });
    let ci = 0; cols.forEach((x, i) => { if (x < fx + 54) ci = i; });
    return G = { W, H, w, h, fl, top, fx, x0, M, cols, ry, hid, cab, lamp, streak, reel, alive, set, by, ci, big, seat, kb };
  };
  const machine = (g, k, m, h) => { const y = h - 78; dot(g, m + 27, h - 24, 30, "rgba(4,3,5,.75)", 3);
    box(g, m, y + 2, 44, 50, "#231c1c"); box(g, m + 2, y + 52, 5, 3, "#0b0909"); box(g, m + 37, y + 52, 5, 3, "#0b0909");
    const q = g.createLinearGradient(m, 0, m + 44, 0); q.addColorStop(0, "#75685a"); q.addColorStop(1, "#38353a"); box(g, m, y, 44, 25, q); box(g, m, y, 44, .7, "#e0b67c"); box(g, m, y, .8, 52, k.col("#ffc27c", .55));
    box(g, m + 16, y + 21.5, 12, 4, "#1c191b"); box(g, m + 18, y + 22.2, 2, 2, "#b9a07b"); box(g, m + 24, y + 22.2, 2, 2, "#b9a07b"); box(g, m + 2, y + 27, 40, 10, "#171518");
    [6, 24].forEach((a) => { box(g, m + a, y + 28.4, 14, 7.2, "#e9b566"); box(g, m + a, y + 28.4, 14, 1.4, "#fbdca0"); }); for (let i = 0; i < 7; i++) dot(g, m + 7 + i * 5, y + 40.3, 1.1, "#8f7c66"); for (let i = 0; i < 4; i++) box(g, m + 4, y + 43.5 + i * 2, 36, .7, "#0e0b0c"); };
  SC["giorgio"] = { cd: "daft-punk-random-access-memories", song: /^giorgio by moroder/i,
    back(g, W, H, u, k) {
      const o = geo(W, H, u, k), { w, h, fl, top, fx, x0 } = o, q = k.rng(7); g.scale(u, u); k.sky(g, w, h, [[0, "#0a0910"], [.36, "#15111a"], [1, "#15111a"]]);
      for (let c = x0; c < w; c += 60) { box(g, c, top - 2, 59.4, 81, "#4b2d1f"); box(g, c, top - 2, 59.4, .8, "#7d4c30"); box(g, c, top + 77, 59.4, 4, "#120c0d");
        for (let r = 0; r < 3; r++) { const y = top + 25 * r; for (let j = 0; j < 8;) { const n = Math.min(8 - j, 1 + Math.floor(q() * 3.4)), x = c + 2 + j * 7, T = Math.floor(q() * 4); box(g, x, y, n * 7 - .5, 23.4, ["#2b2d35", "#33353d", "#26272e", "#3a3a40"][T]); box(g, x, y, n * 7 - .5, .4, "#62605f");
            for (let i = 0; i < n; i++) { const X = x + 3.5 + i * 7; dot(g, X, y + 4.2, 1.3, "#15120f"); dot(g, X, y + 4.2, .8, "#5a3f2c"); dot(g, X, y + 14, 1.3, "#15120f"); dot(g, X, y + 14, .8, "#503a30");
              if (T === 1 && n > 1) { if (i < n - 1) { dot(g, X + 3.5, y + 9.4, 2.9, "#0f0e11"); line(g, [[X + 3.5, y + 9.4], [X + 3.5 + Math.cos(i + r - 2) * 2.2, y + 9.4 + Math.sin(i + c - 2) * 2.2]], .6, "#e6dcc8"); } } else { dot(g, X, y + 9.2, 1.9, "#0f0e11"); const a = q() * 5; line(g, [[X, y + 9.2], [X + Math.cos(a) * 1.4, y + 9.2 + Math.sin(a) * 1.4]], .5, "#d9cfbc"); }
              dot(g, X, y + 18.3, 1.2, "#8d8478"); dot(g, X, y + 18.3, .7, "#08070a"); if (T !== 2) { dot(g, X, y + 21.6, 1.1, "#7a7268"); dot(g, X, y + 21.6, .6, "#08070a"); } else box(g, X - 1.6, y + 21, 3.2, 1.2, "#6b4a36"); } j += n; } } }
      g.lineCap = "round"; o.cab.forEach((c) => { g.strokeStyle = "rgba(5,4,8,.5)"; g.lineWidth = 1.6; g.save(); g.translate(1, 1.6); curve(g, c); g.restore(); g.strokeStyle = k.mix(c[6], "#2a1c20", .45); g.lineWidth = 1.2; curve(g, c); });
      // the lamp only reaches so far
      let d = g.createRadialGradient(fx, fl - 34, 12, fx, fl - 34, 230); d.addColorStop(0, "rgba(14,9,14,.3)"); d.addColorStop(.28, "rgba(13,9,15,.56)"); d.addColorStop(.7, "rgba(10,8,16,.76)"); d.addColorStop(1, "rgba(9,8,16,.82)"); box(g, 0, 0, w, fl + 3, d);
      d = g.createLinearGradient(0, fl, 0, h); d.addColorStop(0, "#0f0b0f"); d.addColorStop(.3, "#1d1415"); d.addColorStop(1, "#150e10"); box(g, 0, fl, w, 38, d);
      for (let i = -40; i < 41; i++) line(g, [[fx + i * 16, fl], [fx + i * 30, h]], .4, "rgba(0,0,0,.4)");
      g.save(); g.translate(fx + 5, h - 19); g.beginPath(); g.moveTo(-50, -9); g.lineTo(50, -9); g.lineTo(66, 9); g.lineTo(-66, 9); g.closePath(); g.fillStyle = "#5a2420"; g.fill(); g.clip(); line(g, [[-46, -7], [46, -7], [59, 6.6], [-59, 6.6], [-46, -7]], 1, "#b07440"); line(g, [[-42, -5.6], [42, -5.6], [52, 5], [-52, 5], [-42, -5.6]], .5, "#8a5434"); for (let i = -4; i < 5; i++) dot(g, i * 10, 0, 3, "#7c3a2a", 1.5); g.restore();
      g.save(); g.translate(fx + 5, h - 19); g.scale(1, .17); k.glow(g, 0, 0, 92, "#ffc477", .8); g.restore(); g.save(); g.beginPath(); g.rect(0, fl, w, 38); g.clip(); k.glow(g, fx, fl + 14, 130, "#a8572c", .22); g.restore();
      g.strokeStyle = "#0a0708"; g.lineWidth = 1; g.beginPath(); g.moveTo(fx + 26, h - 20); g.bezierCurveTo(fx + 62, h - 8, fx + 66, h - 22, o.M[o.big ? 1 : 0] + 5, h - 24); g.stroke();
      if (o.big) { const x = o.kb, y = h - 60; dot(g, x + 34, h - 25, 44, "rgba(4,3,5,.6)", 3); line(g, [[x + 8, y + 8], [x + 58, h - 25]], 1.6, "#3b2a22"); line(g, [[x + 58, y + 8], [x + 8, h - 25]], 1.6, "#4a3428"); box(g, x, y, 68, 9, "#3a241a"); box(g, x, y, 68, .8, "#c08a58"); box(g, x + 3, y + 4, 62, 4.4, "#a89880"); for (let i = 0; i < 27; i++) { box(g, x + 3 + i * 2.3, y + 4, .3, 4.4, "#3a2e28"); if (i % 7 !== 2 && i % 7 !== 6) box(g, x + 4.6 + i * 2.3, y + 4, 1.2, 2.6, "#161114"); } }
      o.M.forEach((m) => machine(g, k, m, h)); o.M.forEach((m) => box(g, m, h - 78, 44, 55, k.col("#0c0912", Math.min(.62, Math.abs(m + 20 - fx) / 420))));
      // light cone, then the lamp itself
      const ly = fl - 72; d = g.createLinearGradient(0, ly, 0, h - 14); d.addColorStop(0, "rgba(255,206,132,.5)"); d.addColorStop(.45, "rgba(255,180,100,.2)"); d.addColorStop(1, "rgba(255,170,90,.05)"); g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = d; for (let i = 0; i < 4; i++) { g.globalAlpha = .34; g.beginPath(); g.moveTo(fx - 9 + i, ly); g.lineTo(fx + 9 - i, ly); g.lineTo(fx + 66 - i * 7, h - 16); g.lineTo(fx - 58 + i * 7, h - 16); g.fill(); } g.restore();
      k.glow(g, fx, ly, 46, "#ffcf8a", .7); line(g, [[fx, 0], [fx, ly - 9]], .9, "#050407"); g.fillStyle = "#241a18"; g.beginPath(); g.moveTo(fx - 3, ly - 10); g.lineTo(fx + 3, ly - 10); g.quadraticCurveTo(fx + 5, ly - 5, fx + 13, ly); g.lineTo(fx - 13, ly); g.quadraticCurveTo(fx - 5, ly - 5, fx - 3, ly - 10); g.fill(); dot(g, fx, ly, 13, "#ffe3a8", 1.7); dot(g, fx, ly + .2, 6, "#fffbe8", 1.3);
      // near frame: the back of an armchair on the right
      
      const s = o.seat, c = "#0c090d", rr = (x, y, W2, H2, r2) => { g.fillStyle = "#8a5836"; g.beginPath(); g.roundRect(x, y, W2, H2, r2); g.fill(); g.fillStyle = c; g.beginPath(); g.roundRect(x + .8, y + .7, W2, H2, r2); g.fill(); }; rr(s + 8, h - 43, 62, 60, 9); line(g, [[s + 39, h - 40], [s + 39, h]], .6, "#1d1519"); rr(s, h - 25, 15, 40, 6); rr(s + 63, h - 25, 15, 40, 6);
    },
    move(g, W, H, u, k, t, p) {
      const o = geo(W, H, u, k), { h, fl, fx, cols } = o, bt = k.beat(t, 113), x16 = t * 113 / 60, on = k.ease((p - .26) / .54), CI = [A, B, R]; g.scale(u, u);
      g.globalCompositeOperation = "lighter"; if (on > 0) { g.globalAlpha = on * (.86 + .1 * Math.sin(t * .9)); const y0 = o.top - 14, z = o.alive.height / h; g.drawImage(o.alive, 0, y0 * z, o.alive.width, (h - y0) * z, 0, y0, o.w, h - y0); }
      const far = Math.max(o.ci, cols.length - o.ci) + 5;
      ROW.forEach((R0, r) => { const q = (p - R0[1]) / .13; if (q <= 0) return; const s = CI.indexOf(R0[0]), P = R0[2], y = o.ry(r), reach = Math.min(1, q) * far, head = x16 * R0[4] * R0[3];
        cols.forEach((x, i) => { let a = k.cl((reach - Math.abs(i - o.ci)) / 4, 0, 1); if (a <= 0) return; let e = ((head - i) * R0[3] % P + P) % P; e = e > P - .7 ? 1 - (P - e) / .7 : Math.exp(-e / 1.7); a *= e; if (a < .12 || o.hid(x, y)) return; g.globalAlpha = a; g.drawImage(o.lamp[s], x - 8, y - 8, 16, 16); if (r > 3 && x < o.seat - 4) { g.globalAlpha = a * .7; g.drawImage(o.streak[s], x - 5, fl - 3, 10, Math.abs(x - fx - 5) < 64 ? 13 : 30); } }); });
      const cx = cols[o.ci], cy = o.ry(2); g.globalAlpha = .25 + .75 * bt.hit; g.drawImage(o.lamp[0], cx - 11, cy - 11, 22, 22);   // the click, where it all starts
      if (p > .3) o.cab.forEach((c, i) => { const a = k.cl((p - .3 - (i * 7 % 11) * .035) * 12, 0, 1); if (!a) return; const v = (x16 / 4 + i * .37) % 1, w = 1 - v, b1 = 3 * w * w * v, b2 = 3 * w * v * v, X = w * w * w * c[0] + b1 * (c[0] + c[4]) + b2 * (c[2] - c[4]) + v * v * v * c[2], Y = w * w * w * c[1] + b1 * (c[1] + c[5]) + b2 * (c[3] + c[5]) + v * v * v * c[3]; g.globalAlpha = a * Math.sin(v * Math.PI) * .9; g.drawImage(o.lamp[CI.indexOf(c[6])], X - 5, Y - 5, 10, 10); });
      g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; g.drawImage(o.set, fx - 40, o.by - 78, 80, 84);
      for (let i = 0; i < 16; i++) { const v = (i * .618 + t * .012 * (1 + i % 3)) % 1, y = fl - 66 + v * 88, x = fx + Math.sin(i * 2.4 + t * .15) * (8 + v * 40); g.globalAlpha = .55 * Math.sin(v * Math.PI) * (.6 + .4 * Math.sin(t * .7 + i)); box(g, x, y, .9, .9, "#ffe2ad"); }
      g.globalAlpha = 1; o.M.forEach((m, i) => { const y = h - 66; [0, 1].forEach((j) => { const f = j ? k.cl(p, 0, 1) : 1 - k.cl(p, 0, 1), rr = 4.4 + 4.4 * f, X = m + 11.2 + j * 21.6; dot(g, X + .8, y + 1, 10.4, "rgba(8,5,7,.55)"); dot(g, X, y, rr, "#4a281a"); dot(g, X, y, rr * .7, "#3b1f15"); g.save(); g.translate(X, y); g.rotate(t * 9 / rr + i); g.globalAlpha = .9 - .1 * i; g.drawImage(o.reel, -12, -12, 24, 24); g.restore(); });
        const lv = .25 + .45 * bt.hit * (.4 + .6 * p) + .2 * p; [13, 31].forEach((a, j) => { const z = -2.3 + 1.5 * k.cl(lv + .08 * Math.sin(t * 3 + j * 2 + i), 0, 1); line(g, [[m + a, h - 78 + 35], [m + a + Math.cos(z) * 5.6, h - 43 + Math.sin(z) * 5.6]], .6, "#3a1410"); }); });
    } };
}
{
  // all lengths are in units of u. Two worlds share one drawing: dry (a = 0) and alive (a = 1). Colour is let in from the bandstand outwards.
  let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const poly = (g, c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach((p) => g.lineTo(p[0], p[1])); g.closePath(); g.fill(); };
  const ell = (g, c, x, y, rx, ry, ro) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, ro || 0, 0, 7); g.fill(); };
  const line = (g, c, lw, f) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); f(g); g.stroke(); };
  const lin = (g, x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach((v, i) => q.addColorStop(i / (st.length - 1), v)); return q; };

  // ---- instruments, feet at 0,0, light from the right ----
  const guitar = (g, C) => {
    const wd = C("#8f836d", "#c66130"), dk = C("#6d6656", "#6c2c24"), hi = C("#b8af98", "#f7bc50");
    line(g, C("#6e7268", "#353e47"), .8, () => { g.moveTo(-4, 0); g.lineTo(0, -9); g.lineTo(4.5, 0); });
    g.save(); g.translate(0, -2); g.rotate(.09);
    g.fillStyle = C("#5f5a4c", "#3e2420"); g.fillRect(-.9, -25, 1.8, 15); poly(g, C("#5f5a4c", "#3e2420"), [[-1.5, -24.5], [-1.8, -29], [1.6, -29.6], [1.4, -24.5]]);
    const body = (o, sc) => { g.beginPath(); g.moveTo(0, -13 * sc + o); g.bezierCurveTo(5 * sc, -14 * sc, 5.4 * sc, -9 * sc, 3.6 * sc, -7.4 * sc); g.bezierCurveTo(8 * sc, -4 * sc, 6 * sc, 1.4 * sc, 0, 1.2 * sc); g.bezierCurveTo(-6 * sc, 1.4 * sc, -8 * sc, -4 * sc, -3.6 * sc, -7.4 * sc); g.bezierCurveTo(-5.4 * sc, -9 * sc, -5 * sc, -14 * sc, 0, -13 * sc + o); g.fill(); };
    g.fillStyle = dk; body(0, 1); g.save(); g.translate(.5, -.8); g.fillStyle = wd; body(0, .84); g.translate(.5, -1); g.fillStyle = hi; g.globalAlpha = .75; body(0, .5); g.restore();
    g.fillStyle = C("#5f5a4c", "#3e2420"); g.fillRect(-.7, -14, 1.4, 6); g.fillStyle = C("#c9c5b4", "#ffedb8"); g.fillRect(-1.9, -6.6, 3.8, .9); g.fillRect(-1.9, -4, 3.8, .7);
    line(g, C("#c9c5b4", "#ffedb8"), .25, () => { g.moveTo(-.3, -28); g.lineTo(-.3, -3.6); g.moveTo(.4, -28); g.lineTo(.4, -3.6); }); g.restore();
  };
  const horn = (g, C) => {   // a euphonium standing on its stool
    const b = C("#a39a78", "#e3aa28"), d = C("#7b745c", "#956324"), h = C("#c8c1a2", "#ffe791");
    g.fillStyle = C("#6f6a5a", "#603a2b"); g.fillRect(-5, -7, 10, 1.6); line(g, C("#6f6a5a", "#603a2b"), 1, () => { g.moveTo(-4, -6); g.lineTo(-5, 0); g.moveTo(4, -6); g.lineTo(5, 0); g.moveTo(-4.4, -3); g.lineTo(4.4, -3); });
    line(g, d, 3, () => { g.ellipse(0, -13.4, 4, 5, 0, 0, 7); }); line(g, b, 2, () => { g.ellipse(.2, -13.6, 4, 5, 0, 0, 7); }); line(g, h, .6, () => { g.ellipse(.7, -13.9, 4, 5, 0, -1.2, 1.1); });
    line(g, d, 1, () => { g.moveTo(-1.5, -10); g.lineTo(-1.5, -17); g.moveTo(.2, -10); g.lineTo(.2, -17.4); g.moveTo(1.9, -10); g.lineTo(1.9, -17); }); g.fillStyle = h; [-1.5, .2, 1.9].forEach((x) => g.fillRect(x - .6, -18.4, 1.2, 1));
    g.fillStyle = lin(g, -7, 0, 7, 0, [d, b, h, b]); g.beginPath(); g.moveTo(2.8, -14); g.quadraticCurveTo(2.6, -22, -2.5, -26); g.lineTo(9.5, -26); g.quadraticCurveTo(5.4, -22, 5.2, -14); g.fill(); ell(g, d, 3.5, -26, 6, 1.5); ell(g, C("#5d5846", "#5e381a"), 3.5, -25.9, 4.8, .95);
    line(g, b, .9, () => { g.moveTo(-3, -17); g.quadraticCurveTo(-6, -20, -6.6, -17.6); });
  };
  const bass = (g, C) => {
    const wd = C("#85765f", "#a04928"), dk = C("#5f5648", "#4f211f"), hi = C("#afa288", "#f69543");
    line(g, C("#5a5c54", "#2d353f"), .9, () => { g.moveTo(-6, 0); g.lineTo(0, -8); g.lineTo(6, 0); g.moveTo(0, -3); g.lineTo(0, 0); });
    g.save(); g.translate(0, -2.4); g.rotate(-.05);
    const body = () => { g.beginPath(); g.moveTo(0, -23.5); g.bezierCurveTo(3.4, -22.6, 6.4, -21, 6, -17.4); g.bezierCurveTo(5.8, -14.8, 3.8, -14.6, 4.6, -12); g.bezierCurveTo(8.6, -10, 10, -1, 0, 0); g.bezierCurveTo(-10, -1, -8.6, -10, -4.6, -12); g.bezierCurveTo(-3.8, -14.6, -5.8, -14.8, -6, -17.4); g.bezierCurveTo(-6.4, -21, -3.4, -22.6, 0, -23.5); g.fill(); };
    g.fillStyle = dk; body(); g.save(); g.translate(.5, -1); g.scale(.87, .9); g.fillStyle = lin(g, -7, 0, 8, -6, [dk, wd, hi]); body(); g.restore();
    g.fillStyle = C("#454338", "#1f171a"); g.beginPath(); g.moveTo(-1.1, -37); g.lineTo(1.1, -37); g.lineTo(1.5, -12); g.lineTo(-1.5, -12); g.fill(); ell(g, C("#5f5648", "#4f211f"), .3, -38.4, 1.7, 1.9); line(g, C("#5f5648", "#4f211f"), .7, () => { g.moveTo(-2.4, -36.6); g.lineTo(2.6, -37.4); });
    line(g, C("#454338", "#2d1316"), .6, () => { g.moveTo(-3.4, -11.6); g.quadraticCurveTo(-2.2, -9.4, -3.4, -7); g.moveTo(3.6, -11.6); g.quadraticCurveTo(2.4, -9.4, 3.6, -7); }); g.fillStyle = C("#cfc8b2", "#ffd88e"); g.fillRect(-2, -8.6, 4, .9);
    line(g, C("#cfc8b2", "#ffe0a3"), .25, () => { for (const x of [-.6, 0, .6]) { g.moveTo(x * .8, -36); g.lineTo(x * 1.6, -3.4); } }); g.restore();
  };
  const drums = (g, C) => {
    const sh = C("#848878", "#d5402e"), sd = C("#666a5d", "#8b292e"), hi = C("#a9ab9a", "#f87c56"), hd = C("#cbc8b8", "#fff0c5"), mt = C("#a5a592", "#f9cd5c"), st = C("#6f7369", "#596169");
    line(g, st, .8, () => { g.moveTo(-17, 0); g.lineTo(-17, -31); g.moveTo(-20, 0); g.lineTo(-17, -6); g.lineTo(-14, 0); g.moveTo(18, 0); g.lineTo(17, -32); g.moveTo(14.5, 0); g.lineTo(17.6, -7); g.lineTo(21, 0); g.moveTo(-10, 0); g.lineTo(-10.5, -9); g.moveTo(10, 0); g.lineTo(9.6, -5); g.moveTo(17, 0); g.lineTo(16.5, -5); g.moveTo(0, -17); g.lineTo(0, -21); });
    const tub = (x, y, w, h) => { g.fillStyle = lin(g, x - w, 0, x + w, 0, [sd, sh, hi, sh]); g.fillRect(x - w, y, w * 2, h); ell(g, sd, x, y + h, w, w * .2); ell(g, sh, x, y + h - .5, w, w * .2); ell(g, mt, x, y, w + .3, w * .27); ell(g, hd, x, y - .1, w - .5, w * .2); };
    tub(13.4, -14, 5, 9.5); tub(-11, -14.5, 5, 4.2); tub(-5.4, -24.6, 4.6, 5.6); tub(5.4, -24.6, 4.6, 5.6);
    ell(g, sd, -.6, -9, 9.6, 9.3); ell(g, mt, 0, -9, 9.2, 9.1); ell(g, sh, 0, -9, 8.6, 8.5); ell(g, hd, 0, -9, 7.6, 7.5); g.fillStyle = lin(g, -6, -4, 6, -14, [C("#aaa899", "#e5bf89"), C("#cbc8b8", "#fff0c5"), C("#dcd9cb", "#fff6e8")]); g.beginPath(); g.ellipse(0, -9, 7, 6.9, 0, 0, 7); g.fill(); line(g, C("#aaa899", "#ecbf78"), .5, () => g.arc(0, -9, 4.6, 0, 7));
  };

  // ---- the bandstand: base at 0,0, floor -11..-19, eaves near -60, tip -93 ----
  const stand = (g, k, a) => {
    const C = (x, y) => (a ? y : x), r = k.rng(12), I = C("#a7aca0", "#ffecc0"), Id = C("#7d8479", "#d4b07e"), Ih = C("#c4c8bc", "#fff6e8");
    // stone base, three faces, the right one in the sun
    poly(g, C("#7f8376", "#9f887c"), [[-61, -13.3], [-25, -11], [-26, 1], [-63, -2.4]]); poly(g, C("#969a8a", "#d2b48c"), [[-25, -11], [25, -11], [26, 1], [-26, 1]]); poly(g, C("#a4a897", "#f6d598"), [[25, -11], [61, -13.3], [63, -2.4], [26, 1]]);
    g.fillStyle = C("#5f6458", "#715c57"); for (let i = 0; i < 3; i++) for (let x = -58; x < 60; x += 8.4) { const y = -9.6 + i * 3.6 - Math.max(0, Math.abs(x) - 25) * .068, z = x + (i % 2) * 4.2; g.globalAlpha = .28; if (Math.abs(z) < 60) { g.fillRect(z, y, .5, 3.4); g.fillRect(z, y + 3.4, 8, .4); } if (r() < .3) { g.globalAlpha = .13; g.fillRect(z + .5, y, 7.6, 3.4); } } g.globalAlpha = 1;
    // floor of boards, back rail, back columns
    poly(g, C("#a9a694", "#e0af6b"), [[-61, -13.3], [-25, -11], [25, -11], [61, -13.3], [61, -16.7], [25, -19], [-25, -19], [-61, -16.7]]); g.fillStyle = C("#7d7c6c", "#996a47"); g.globalAlpha = .45; for (let y = -18; y < -11.5; y += 1.3) g.fillRect(-52 - (y > -16 ? 6 : 0), y, 104 + (y > -16 ? 12 : 0), .35); g.globalAlpha = 1;
    poly(g, C("#c9c9ba", "#ffe7ac"), [[-62, -14], [-25, -11.6], [25, -11.6], [62, -14], [62, -12.6], [25, -10], [-25, -10], [-62, -12.6]]);
    line(g, C("#969c90", "#e7c591"), .7, () => { g.moveTo(-61, -28); g.lineTo(-25, -30); g.lineTo(25, -30); g.lineTo(61, -28); g.moveTo(-61, -19); g.lineTo(-25, -21); g.lineTo(25, -21); g.lineTo(61, -19); }); line(g, C("#969c90", "#e7c591"), .45, () => { for (let x = -58; x < 60; x += 4) { const d = Math.max(0, Math.abs(x) - 25) * .055; g.moveTo(x, -30 + d); g.quadraticCurveTo(x + 3, -25 + d, x, -21 + d); g.moveTo(x + 4, -30 + d); g.quadraticCurveTo(x + 1, -25 + d, x + 4, -21 + d); } });
    g.fillStyle = Id; g.fillRect(-23, -58, 1.6, 39); g.fillRect(21.4, -58, 1.6, 39);
    // ceiling seen from a little below
    poly(g, C("#5d6359", "#6d3c3c"), [[-68, -62.5], [68, -62.5], [62, -58.6], [25, -56.4], [-25, -56.4], [-62, -58.6]]); line(g, C("#717769", "#a55f4c"), .6, () => { for (let x = -60; x <= 60; x += 7.5) { g.moveTo(x * 1.08, -62); g.lineTo(x * .92, -57); } });
    // contact shadows, then the band
    [[-47, 6], [-33.5, 6], [0, 22], [42, 8]].forEach((v) => { g.globalAlpha = a ? .38 : .28; ell(g, C("#4d5046", "#60342e"), v[0] - 2, -14.2, v[1], 1.3); }); g.globalAlpha = 1;
    [[guitar, -48, -14.6, 1.02], [horn, -34, -14.2, .98], [drums, 0, -13.2, 1.06], [bass, 42, -14, 1.03]].forEach((v) => { g.save(); g.translate(v[1], v[2]); g.scale(v[3], v[3]); v[0](g, C); g.restore(); });
    // front columns with leaf brackets
    [-61, -25, 25, 61].forEach((x) => { const y = Math.abs(x) > 30 ? -13.6 : -11.2; g.fillStyle = Id; g.fillRect(x - 1.3, -62, 2.6, y + 62); g.fillStyle = I; g.fillRect(x - .7, -62, 2, y + 62); g.fillStyle = Ih; g.fillRect(x + .5, -62, .7, y + 62); g.fillStyle = Id; g.fillRect(x - 2.4, y - 2.6, 4.8, 2.6); g.fillStyle = I; g.fillRect(x - 1.8, y - 5, 3.6, 2.6); g.fillRect(x - 2, -52, 4, 1.4); g.fillStyle = C("#8b8f7d", "#e6ac2f"); g.fillRect(x - 1.7, -50.4, 3.4, .8);
      [-1, 1].forEach((d) => { line(g, I, .9, () => { g.moveTo(x + d, -50); g.quadraticCurveTo(x + d * 2, -58, x + d * 11, -60.6); g.moveTo(x + d * 2, -56); g.arc(x + d * 4, -58, 1.7, 0, 6.3); }); }); });
    // iron lace under the eaves
    line(g, I, .7, () => { for (let x = -66; x < 66; x += 5.5) { g.moveTo(x, -62); g.arc(x + 2.75, -62, 2.75, 3.14, 0, true); } });
    // roof: ogee, three faces with seams
    const C1 = [C("#747b70", "#a13132"), C("#8d948a", "#db442e"), C("#9ea598", "#f5663e")], X = [-71, -29, 29, 71], T = [-9, -4, 4, 9];
    const rib = (x, t, d) => (d ? g.bezierCurveTo(t * 1.5, -78, x * .62, -70.5, x, -65) : g.bezierCurveTo(x * .62, -70.5, t * 1.5, -78, t, -84));
    for (let i = 0; i < 3; i++) { g.fillStyle = lin(g, 0, -84, 0, -65, [C1[i], C1[i], k.mix(a ? (i ? "#eda560" : "#a9453a") : "#b1b6a8", a ? "#bd4532" : "#8d948a", .45)]); g.beginPath(); g.moveTo(X[i], -65); rib(X[i], T[i]); g.lineTo(T[i + 1], -84); rib(X[i + 1], T[i + 1], 1); g.fill(); }
    g.globalAlpha = .4; line(g, C("#5c6359", "#6e242e"), .45, () => { for (let i = -6; i <= 6; i++) if (Math.abs(i) !== 9) { const x = i * 10.6, t = i * 1.35; g.moveTo(x, -65); rib(x, t); } }); g.globalAlpha = 1;
    line(g, C("#b9beb0", "#f8ca53"), 1, () => { [1, 2].forEach((i) => { g.moveTo(X[i], -65); rib(X[i], T[i]); }); }); line(g, C("#c5c9bb", "#fdd678"), .8, () => { g.moveTo(71, -65); rib(71, 9); });
    if (!a) for (let i = 0; i < 40; i++) { const x = (r() - .5) * 110, y = -66 - r() * r() * 13; if (Math.abs(x) < 66 + (y + 65) * 4.4) { g.globalAlpha = .25; ell(g, r() < .5 ? "#a08a72" : "#6e6353", x, y, 1 + r() * 2.2, .4 + r() * .8, .3); } } g.globalAlpha = 1;
    g.fillStyle = lin(g, -72, 0, 72, 0, [C("#8b9186", "#d39c45"), C("#b4b8aa", "#f9cf5c"), C("#c6cabd", "#ffe78f")]); g.fillRect(-72, -65.6, 144, 3.4); g.fillStyle = C("#7d8479", "#b13f33"); for (let x = -69; x < 70; x += 4) g.fillRect(x, -64.6, 1.5, 1.5);
    g.fillStyle = Id; g.fillRect(-9, -86, 18, 2.4); g.fillStyle = I; g.fillRect(-7, -86, 16, 1.2); poly(g, C1[1], [[-6, -86], [6, -86], [2, -90], [-2, -90]]); poly(g, C1[2], [[1.6, -86], [6, -86], [2, -90], [.8, -90]]); line(g, C("#b4b8aa", "#f9cf5c"), .9, () => { g.moveTo(0, -90); g.lineTo(0, -96); }); ell(g, C("#b4b8aa", "#f9cf5c"), 0, -92, 1.5, 1.5); ell(g, C("#d0d3c6", "#fff1b8"), .5, -92.4, .6, .6);
    // steps
    for (let i = 0; i < 4; i++) { const w = 13 + i * 2.2, y = -11 + i * 3; g.fillStyle = C("#7d8174", "#ac8c73"); g.fillRect(-w, y, w * 2, 3.1); g.fillStyle = C("#c4c4b4", "#ffe7ae"); g.fillRect(-w, y, w * 2, 1.2); } g.globalAlpha = a ? .3 : .16; poly(g, C("#5d6156", "#724c54"), [[-20, 1], [-12, -11], [-7, -11], [-11, 1]]); g.globalAlpha = 1;
    // ivy that took over the left side, and weeds along the base
    const leaf = (x, y, z) => { const n = r(); ell(g, n < .3 ? C("#6f7560", "#336b3e") : n < .75 ? C("#868c72", "#66964d") : C("#a3a78c", "#b5c55d"), x, y, z * (.8 + r() * .8), z * (.5 + r() * .5), r() * 3); };
    for (let i = 0; i < 95; i++) { const f = r(); leaf(-61 + Math.sin(f * 14) * 1.6 + (r() - .5) * 3.5, -8 - f * 55, 1.1); } for (let i = 0; i < 75; i++) { const f = r(); leaf(-71 + f * 42, -64 - Math.pow(f, 1.2) * 10 * r() + (r() - .3) * 5 * (1 - f), 1.2); } for (let i = 0; i < 40; i++) leaf(61 + (r() - .5) * 3, -10 - r() * r() * 26, 1);
    if (a) for (let i = 0; i < 16; i++) { const f = r(); const x = i % 2 ? -61 + Math.sin(f * 14) * 2 : -68 + f * 30, y = i % 2 ? -10 - f * 50 : -64 - f * 6 * r(); ell(g, "#fff6e8", x, y, 1, 1); ell(g, "#f6c743", x, y, .4, .4); }
    for (let i = 0; i < 190; i++) { const x = (r() - .5) * 132; if (Math.abs(x) < 21) continue; const y = 1.6 - Math.max(0, Math.abs(x) - 25) * .09, z = 2 + r() * r() * 9; line(g, [C("#73785f", "#346d3e"), C("#8c9075", "#67974c"), C("#aaab8b", "#c4cc62")][i % 3], .6, () => { g.moveTo(x, y); g.quadraticCurveTo(x, y - z * .6, x + (r() - .5) * 5, y - z); }); }
  };

  // a bare tree; leaf clusters are added over the branch ends
  const tree = (k, seed) => {
    const r = k.rng(seed), seg = [], end = []; const go = (x, y, an, l, w, n) => { const x2 = x + Math.cos(an) * l, y2 = y + Math.sin(an) * l; seg.push([x, y, x2, y2, w, (r() - .5) * l * .3]); if (n > 1 && n < 5) end.push([x2, y2]); if (n >= 5) return; const m = n < 1 ? 3 : 2; for (let i = 0; i < m; i++) go(x2, y2, an + (i - (m - 1) / 2) * (n < 1 ? .66 : .82) + (r() - .5) * .3 - Math.cos(an) * .1, l * (.68 + r() * .16), w * .62, n + 1); };
    go(0, 0, -1.57 + (r() - .5) * .12, 25, 5.4, 0);
    // thin the ends to a well spread canopy
    const cl = []; end.sort((p, q) => p[1] - q[1]).forEach((e) => { if (cl.every((c) => Math.hypot(c[0] - e[0], (c[1] - e[1]) * 1.2) > 12.5)) cl.push([e[0], e[1], .82 + r() * .4, r() * 6.3]); });
    return { seg, cl: cl.sort((p, q) => (p[0] - p[1] * 1.3) - (q[0] - q[1] * 1.3)) };
  };
  const trunk = (g, k, T, a) => { const r = k.rng(3); g.lineCap = "round"; g.fillStyle = a ? "#46332f" : "#6c7166"; g.beginPath(); g.moveTo(-5.5, 1.5); g.quadraticCurveTo(-2.6, -1, -2.4, -7); g.lineTo(2.4, -7); g.quadraticCurveTo(2.6, -1, 6, 1.5); g.fill(); [[a ? "#46332f" : "#6c7166", 0, 1], [a ? "#b98350" : "#a3a290", .22, .42]].forEach((v) => T.seg.forEach((s) => { if (v[1] && s[4] < 1) return; line(g, v[0], Math.max(.5, s[4] * v[2]), () => { const o = v[1] * s[4]; g.moveTo(s[0] + o, s[1]); g.quadraticCurveTo((s[0] + s[2]) / 2 + s[5] + o, (s[1] + s[3]) / 2, s[2] + o, s[3]); }); }));
    if (!a) T.cl.forEach((c) => { for (let i = 0; i < 9; i++) ell(g, ["#9a9778", "#b3ab8a", "#848669"][i % 3], c[0] + (r() - .5) * 20, c[1] + (r() - .5) * 15, 1.3, .7, r() * 3); }); };
  const PAL = [["#1d4a3c", "#356a40", "#6f8f42", "#d3c766"], ["#2c5c48", "#527c44", "#98a44c", "#ecd87c"], ["#8d5a6c", "#c08489", "#e6b3a4", "#fde6cb"]];
  PAL.slice().forEach((c) => PAL.push(c.map((h, i) => { const v = [1, 3, 5].map((j) => parseInt(h.slice(j, j + 2), 16)), f = [214, 196, 150]; return "rgb(" + v.map((e, j) => Math.round(e + (f[j] - e) * (.3 - i * .05))) + ")"; })));
  const puff = (g, k, c, sh) => { const r = k.rng(17 + sh); const n = (m, col, dx, dy, R, z) => { g.fillStyle = col; for (let i = 0; i < m; i++) { const an = r() * 6.3, d = Math.sqrt(r()) * R, x = dx + Math.cos(an) * d, y = dy + Math.sin(an) * d * .76; g.beginPath(); g.ellipse(x, y, z * (.8 + r() * .7), z * (.5 + r() * .4), r() * 3, 0, 7); g.fill(); } };
    g.fillStyle = c[sh ? 0 : 1]; g.beginPath(); g.ellipse(0, 0, 11, 8.6, 0, 0, 7); g.fill(); n(80, c[0], -1, 1, 13, 1.7); n(70, c[1], .6, -.4, 12, 1.7); n(sh ? 34 : 64, c[2], 2.2, -2.4, 9.6, 1.5); n(sh ? 8 : 34, c[3], 4, -4.2, 7, 1.1); };

  const world = (g, k, s, a) => {
    const { w, h, hy, fy, cx, sx, sy } = s, C = (x, y) => (a ? y : x), r = k.rng(9);
    k.sky(g, w, hy + 2, a ? [[0, "#2f6480"], [.42, "#5b909f"], [.68, "#a5bcb0"], [.86, "#e6d3a6"], [1, "#fbd99c"]] : [[0, "#8fa19b"], [.45, "#b0beb2"], [.75, "#d6d8c6"], [1, "#efe6cf"]]);
    if (a) { k.glow(g, sx, sy, 150, "#ffcf83", .66, false); k.glow(g, sx, sy, 44, "#ffe7a6", .85, false); for (let i = 0; i < w / 30; i++) { g.globalAlpha = .22 + r() * .25; ell(g, i % 3 ? "#ffe6bf" : "#e9b99a", r() * w, hy - 22 - r() * 60, 18 + r() * 30, .5 + r() * .9); } g.globalAlpha = 1; ell(g, "#fff0c0", sx, sy, 8.6, 8.6); ell(g, "#fffaea", sx, sy, 7.2, 7.2); }
    else { k.glow(g, sx, sy, 110, "#fbf1d6", .75, false); g.globalAlpha = .7; ell(g, "#faf7ea", sx, sy, 6.5, 6.5); for (let i = 0; i < w / 5; i++) { const v = r(); g.globalAlpha = .1 + r() * .16; const x = r() * w, y = hy - 12 - v * 95, z = 20 + r() * 34; ell(g, r() < .6 ? "#f1ebd9" : "#94a69f", x, y, z, 1.6 + v * 5); ell(g, "#eeebdf", x + 8, y - 2, z * .6, 1.4 + v * 3); } }
    g.globalAlpha = 1;
    // hills, then the woods round the park
    [[15, .013, C("#c6cfc3", "#b9c3a6"), 1], [10, .021, C("#aebbab", "#8fa98f"), 4]].forEach((v) => { g.fillStyle = v[2]; g.beginPath(); g.moveTo(-2, hy + 4); for (let x = -2; x <= w + 4; x += 4) g.lineTo(x, hy - v[0] * (.62 + .38 * Math.sin(x * v[1] + v[3])) - Math.sin(x * v[1] * 2.7) * 1.8); g.lineTo(w + 4, hy + 4); g.fill(); });
    [[0, C("#a9b5a2", "#7f9a72"), C("#bac2ac", "#b9b878")], [3, C("#8f9c88", "#4b7253"), C("#a7b098", "#94a058")]].forEach((L, j) => { for (let x = -6; x < w + 8; x += 4 + r() * 5) { const z = 3.4 + r() * 4.4 + (r() < .12 ? 3 : 0), y = hy + L[0] - z * .5; ell(g, L[1], x, y, z * 1.05, z); g.fillStyle = L[1]; g.fillRect(x - z, y, z * 2, hy + 6 - y); for (let i = 0; i < 5; i++) ell(g, L[2], x + (r() - .1) * z * .8, y - r() * z * .8, 1.1 + r(), .7 + r() * .5); } });
    if (a) { g.fillStyle = lin(g, 0, hy - 14, 0, hy + 7, ["rgba(255,222,160,0)", "rgba(255,222,160,.55)"]); g.fillRect(0, hy - 14, w, 21); } else { g.fillStyle = lin(g, 0, hy - 16, 0, hy + 8, ["rgba(236,230,212,0)", "rgba(236,230,212,.85)"]); g.fillRect(0, hy - 16, w, 24); }
    // lawn in soft folds, lit from behind
    g.fillStyle = a ? lin(g, 0, hy + 4, 0, h, ["#dcc978", "#a5ae57", "#658a47", "#2f5a3e"]) : lin(g, 0, hy + 4, 0, h, ["#d6d3bb", "#bcbfa2", "#9ba487", "#6c7763"]); g.beginPath(); g.moveTo(-2, h + 2); for (let x = -2; x <= w + 6; x += 6) g.lineTo(x, hy + 4 + Math.sin(x * .021) * 1.6); g.lineTo(w + 6, h + 2); g.fill();
    if (a) { g.save(); g.beginPath(); g.rect(0, hy + 6, w, 60); g.clip(); g.translate(sx, hy + 9); g.scale(1, .22); g.globalAlpha = 1; k.glow(g, 0, 0, 210, "#ffe3a3", .8, false); g.restore(); } else { g.save(); g.beginPath(); g.rect(0, hy + 5, w, 60); g.clip(); g.translate(sx, hy + 8); g.scale(1, .2); k.glow(g, 0, 0, 170, "#fff4da", .5, false); g.restore(); }
    for (let i = 0; i < 5; i++) { const y = hy + 10 + i * 5.5; g.globalAlpha = .13; g.fillStyle = i % 2 ? C("#e4e0ca", "#e6d27c") : C("#7b8570", "#2c5a45"); g.beginPath(); g.moveTo(-2, y); for (let x = -2; x <= w + 6; x += 8) g.lineTo(x, y + Math.sin(x * (.012 + i * .003) + i * 2.3) * 3); for (let x = w + 6; x >= -8; x -= 8) g.lineTo(x, y + 2.4 + Math.sin(x * .017 + i) * 3); g.fill(); }
    // long tree shadows come towards us and to the left, away from the sun
    if (a) { g.fillStyle = "#1c463f"; s.trees.forEach((t) => { const v = t.z, m = k.cl((t.x - sx) * .3, -46, 46) * v, n = 11 * v, R = k.rng(Math.round(t.d) + 7); g.globalAlpha = .36; g.beginPath(); g.moveTo(t.x - 3.4 * v, t.y + .6); g.lineTo(t.x + m - 2 * v, t.y + n); g.lineTo(t.x + m + 2 * v, t.y + n); g.lineTo(t.x + 3.4 * v, t.y + .6); g.closePath(); for (let i = 0; i < 26; i++) { const e = R() * 6.3, d = Math.sqrt(R()), X = t.x + m * 1.15 + Math.cos(e) * d * 27 * v, Y = t.y + n * 1.12 + Math.sin(e) * d * 4 * v, z = (4 + R() * 6) * v; g.moveTo(X + z, Y); g.ellipse(X, Y, z, z * .24, 0, 0, 6.2832); } g.fill(); }); g.globalAlpha = 1; }
    s.trees.forEach((t) => { for (let i = 0; i < 3; i++) { g.globalAlpha = a ? .14 : .08; ell(g, C("#50563f", "#1c463f"), t.x, t.y + .6, (a ? 9 - i * 2 : 16 - i * 4) * t.z, (2.2 - i * .5) * t.z); } });
    // grass strokes and distant flowers
    for (let i = 0; i < w * 5.5; i++) { const v = Math.pow(r(), .8), x = r() * w, y = hy + 7 + v * (h - hy - 6), z = (1 + v * 4.6) * (.5 + r()); g.globalAlpha = .3 + r() * .4; g.fillStyle = [C("#dcd8be", "#e0cf78"), C("#7f8a72", "#3b6b45"), C("#b0b397", "#8c9f4c")][i % 3]; g.fillRect(x, y - z, .45 + v * .35, z); }
    for (let i = 0; i < w * .8; i++) { const cl = Math.sin(i * .37) + r() * 1.4, v = r(), x = ((i * 7.7) % w + r() * 9), y = hy + 9 + v * (fy - hy - 8); if (cl < .4 && i % 4) continue; g.globalAlpha = a ? .9 : .45; const z = .45 + v * .75; ell(g, a ? ["#c9502f", "#eebf55", "#fbeed4", "#c9502f", "#6f93ad"][i % 5] : ["#efe8d3", "#a39b7c"][i % 2], x, y, z * 1.15, z); } g.globalAlpha = 1;
    // promenade and the way up to the steps
    const Y = (x) => fy + 4.5 + Math.sin((x - cx) * .014) * 1.7, path = (o, c) => { g.fillStyle = c; g.beginPath(); for (let x = -4; x <= w + 8; x += 8) g.lineTo(x, Y(x) - 3.4 - o); for (let x = w + 8; x >= -8; x -= 8) g.lineTo(x, Y(x) + 4 + o); g.fill(); };
    path(.9, C("#8b8d74", "#497e47")); path(0, a ? lin(g, 0, 0, w, 0, ["#c9a67c", "#e0c08f", "#f2d6a2", "#d6b384"]) : "#d8d2bf"); for (let i = 0; i < w * 1.5; i++) { const x = r() * w; g.globalAlpha = .3; ell(g, i % 2 ? C("#a49f8a", "#c29769") : C("#e3dfce", "#fff4c5"), x, Y(x) - 2.8 + r() * 6.2, .5 + r(), .3 + r() * .3); } g.globalAlpha = 1;
    // lamp posts and benches
    s.posts.forEach((x, i) => { if (x < -20 || x > w + 20) return; const y = fy - 5, P = C("#7a8076", "#2c5355"), H = C("#a9aea1", "#8bb38b"); for (let j = 0; j < 3; j++) { g.globalAlpha = a ? .14 : .1; ell(g, C("#50563f", "#1c463f"), x, y + .4, 6 - j * 1.6, 1.5 - j * .4); } if (a) { const m = k.cl((x - sx) * .3, -40, 40); g.globalAlpha = .3; poly(g, "#1c463f", [[x - 1.6, y], [x + 1.6, y], [x + m + .7, y + 15], [x + m - .7, y + 15]]); } g.globalAlpha = 1;
      g.fillStyle = P; g.fillRect(x - 2.6, y - 3, 5.2, 3.4); g.fillRect(x - 1.7, y - 9, 3.4, 6); g.fillRect(x - .9, y - 55, 1.8, 47); g.fillStyle = H; g.fillRect(x + .3, y - 55, .6, 47); g.fillRect(x + 1, y - 9, .7, 6); g.fillStyle = P; g.fillRect(x - 5, y - 52, 10, 1); ell(g, P, x - 5, y - 51.5, 1, 1); ell(g, P, x + 5, y - 51.5, 1, 1);
      poly(g, C("#d9dace", "#ffeba7"), [[x - 2.2, y - 56], [x + 2.2, y - 56], [x + 3.4, y - 63], [x - 3.4, y - 63]]); poly(g, P, [[x - 4.2, y - 63], [x + 4.2, y - 63], [x, y - 67]]); g.fillRect(x - .3, y - 63, .6, 7); g.fillRect(x - 2.6, y - 56.4, 5.2, 1); ell(g, P, x, y - 67.6, .9, .9);
      const b = x + 40; if (i > 0 && b < w - 12) { const yb = fy - 2; g.globalAlpha = a ? .3 : .18; ell(g, C("#50563f", "#1c463f"), b - 3, yb + .6, 14, 1.7); g.globalAlpha = 1; g.fillStyle = P; [-10, 9].forEach((d) => { g.fillRect(b + d, yb - 13, 1.4, 13); g.fillRect(b + d - 1, yb - 8.4, 3, 1); g.fillRect(b + d - 1.4, yb - 6, 1, 6.4); }); [[-13, 1.7], [-10.6, 1.7], [-6, 1.8]].forEach((q) => { g.fillStyle = C("#8b8674", "#ae673b"); g.fillRect(b - 12, yb + q[0], 24.4, q[1]); g.fillStyle = C("#bab49e", "#fbb86b"); g.fillRect(b - 12, yb + q[0], 24.4, .5); }); } });
    // where the bandstand stands
    if (a) for (let i = 0; i < 4; i++) { g.globalAlpha = .1; poly(g, "#1c463f", [[cx - 60, fy - 9 + i], [cx + 58, fy - 3], [cx + 40, fy + 3 - i * .6], [cx - 96 + i * 4, fy + 3 - i * .6], [cx - 112 + i * 7, fy - 3 + i * .5]]); } for (let i = 0; i < 5; i++) { g.globalAlpha = a ? .12 : .09; ell(g, C("#50563f", "#1c463f"), cx - (a ? 16 : 0), fy - 3 + (a ? 1.5 : 0), 80 - i * 5, 7.5 - i); } g.globalAlpha = 1;
  };

  const build = (W, H, u, k, z) => {
    const w = W / u, h = H / u, q = u * z, cx = Math.max(118, w * (w > 500 ? .32 : .34)), r = k.rng(40), hy = h - 66, fy = h - 23, s = S = { key: W + "/" + H + "/" + u, q, w, h, hy, fy, cx, sx: cx + 117, sy: hy - 39 };
    s.max = Math.max(cx, w - cx); s.posts = []; for (let x = cx - 128 - 156 * 4; x < w + 160; x += 156) if (x < cx - 100) s.posts.push(x); for (let x = cx + 135; x < w + 160; x += 156) s.posts.push(x); s.posts.sort((a, b) => a - b);
    s.kinds = [tree(k, 5), tree(k, 23), tree(k, 58)]; s.trees = []; const add = (d, dy, z, n, c) => { const x = cx + d; s.trees.push({ x, y: hy + dy, z, n, c, on: x > -50 && x < w + 50, d: Math.abs(d) }); };
    add(-88, 11, .66, 1, 2); add(74, 9, .58, 0, 1); add(186, 10, .72, 2, 2); add(-122, 27, 1.02, 0, 0); add(244, 25, 1.04, 1, 0);
    [-196, -262, -330].forEach((d, i) => add(d, 10 + i * 5, .7 + i * .12, i, (i + 1) % 3)); for (let d = 318, i = 0; d < w - cx + 60; d += 62 + r() * 30, i++) add(d, i % 3 === 1 ? 24 : 9 + r() * 6, i % 3 === 1 ? 1 : .62 + r() * .14, i % 3, [2, 0, 1, 1, 2][i % 5]);
    s.trees = s.trees.filter((t) => t.on).sort((a, b) => a.y - b.y);
    s.trunks = s.kinds.map((T) => [0, 1].map((a) => make(110, 100, q, (g) => { g.translate(55, 96); trunk(g, k, T, a); })));
    s.puffs = PAL.map((c) => [0, 1].map((sh) => make(32, 28, q, (g) => { g.translate(16, 14); puff(g, k, c, sh); })));
    s.band = [0, 1].map((a) => make(170, 108, q, (g) => { g.translate(85, 99); stand(g, k, a); }));
    s.dry = make(w, h, q, (g) => world(g, k, s, 0)); s.live = make(w, h, q, (g) => world(g, k, s, 1));
    s.tiles = []; const tw = Math.ceil(w * q / (w > 500 ? 12 : 6) / 4) * 4; for (let X = 0; X < Math.round(w * q); X += tw) s.tiles.push({ X, tw, c: make(tw, h * q, 1, () => {}), m: make(tw / q / 3, h / 3, 1, () => {}), n: -1 });
    s.clouds = [3, 8, 21].map((sd) => make(100, 34, q, (g) => { const r = k.rng(sd), B = []; for (let i = 0; i < 15; i++) { const f = i / 14 * 2 - 1; B.push([50 + f * 38, 27 - (1 - f * f) * 8 * r() - 1, 3 + (1 - f * f) * (5 + r() * 6)]); } g.beginPath(); g.rect(0, 0, 100, 28); g.clip(); [["#a9b9b4", 0, 0, 1], ["#d3d0bb", 1, -1.4, .95], ["#f3dfb9", 2.4, -2.8, .8], ["#fff1cf", 4, -3.6, .5]].forEach((v) => B.forEach((b) => ell(g, v[0], b[0] + v[1], b[1] + v[2], b[2] * v[3] * 1.25, b[2] * v[3]))); g.globalCompositeOperation = "source-atop"; g.fillStyle = lin(g, 0, 16, 0, 28, ["rgba(150,176,176,0)", "rgba(214,196,160,.6)"]); g.fillRect(0, 0, 100, 34); }));
    s.mist = make(200, 24, .5, (g) => { for (let i = 0; i < 9; i++) { const x = 40 + i * 15, z = 26 + (i * 7 % 5) * 3, y = 12 + (i * 5 % 4 - 1.5) * 1.6; g.save(); g.translate(x, y); g.scale(1, .24 + (i % 3) * .05); k.glow(g, 0, 0, z, "#f4eddb", .42, false); g.restore(); } });
    s.rays = make(200, 110, 1, (g) => { g.translate(100, 0); [[-78, 15], [-50, 9], [-22, 14], [8, 8], [40, 15], [76, 11]].forEach((c) => { for (let i = 1; i < 6; i++) { const e = c[1] * i / 5; poly(g, "rgba(255,214,140,.075)", [[c[0] * .06 - .6, 0], [c[0] * .06 + .6, 0], [c[0] + e, 110], [c[0] - e, 110]]); } }); g.globalCompositeOperation = "destination-in"; g.fillStyle = lin(g, 0, 0, 0, 110, ["rgba(0,0,0,.1)", "rgba(0,0,0,1)", "rgba(0,0,0,.7)", "rgba(0,0,0,0)"]); g.fillRect(-100, 0, 200, 110); });
    // flower heads, seen a little from the side
    s.heads = [["#7e241f", "#b93c2a", "#dd7347", "#2d1a20"], ["#b9782c", "#e3ae48", "#f6dc93", "#7d4526"], ["#45647f", "#6f92a8", "#b4cbcc", "#2c4256"], ["#cfc8b4", "#f6ebd4", "#fff8e8", "#d69a3a"]].map((c, n) => make(14, 14, q, (g) => { g.translate(7, 7); if (n === 0) { ell(g, c[0], -2.2, -.6, 3.4, 3.6, .3); ell(g, c[0], 2.4, -1, 3.2, 3.5, -.3); ell(g, c[1], 0, .8, 4.8, 3.3); ell(g, c[2], 1.6, .2, 2.7, 1.7, -.3); ell(g, c[3], 0, -1.2, 1.5, 1); } else { for (let i = 0; i < 9; i++) { const e = i * .7; ell(g, i % 2 ? c[0] : c[1], Math.cos(e) * 3, Math.sin(e) * 2.5, 2, 1.1, e); } for (let i = 0; i < 9; i++) { const e = i * .7 + .35; ell(g, i > 5 ? c[2] : c[1], Math.cos(e) * 2.5, Math.sin(e) * 2, 1.9, .9, e); } ell(g, c[3], 0, 0, 1.4, 1.2); } }));
    s.fl = []; for (let i = 0; i < w / 5; i++) { const x = (i + r()) * 5, near = r() < .6, edge = Math.min(1, Math.min(x, w - x) / 60), drift = .5 + .5 * Math.sin(x * .043 + 1); if (r() > .3 + drift * .6) continue; s.fl.push([x, near ? h + 1 : h - 9 + r() * 3, (near ? 12 + r() * 9 : 6 + r() * 5) + (1 - edge) * 10, (near ? .95 : .6) * (.75 + r() * .4), [0, 0, 1, 3, 3, 2, 0, 1][Math.floor(r() * 8)], r() * 6.3, r()]); } s.fl.sort((a, b) => a[1] - b[1]);
    s.gr = []; for (let i = 0; i < w / (w > 500 ? 3 : 1.8); i++) { const x = r() * (w + 10) - 5, e = Math.max(0, 1 - Math.min(x, w - x) / 46); s.gr.push([x, 5 + r() * 8 + e * 17 * r(), (r() - .45) * 8, r() * 6.3, i % 3, Math.floor(k.cl(x / w, 0, .999) * 6)]); }
    s.fly = []; for (let i = 0; i < 16 + w / 22; i++) s.fly.push([r(), r(), r(), r() * 6.3, i % 5]);
    return s; };
  const open = (s, k, p) => { const q = k.cl((p - .035) / .8, 0, 1); return { R: -52 + (s.max + 148) * Math.pow(q, 1.35), sun: k.ease((p - .28) / .55) }; };

  SC["give-life"] = { cd: "daft-punk-random-access-memories", song: /^give life back/i,
    back(g, W, H, u, k) { const s = build(W, H, u, k, Math.min(2, g.getTransform().a || 1)); g.drawImage(s.dry, 0, 0, W, H); g.save(); g.scale(u, u); g.drawImage(s.band[0], s.cx - 85, s.fy - 99, 170, 108); g.restore(); },
    move(g, W, H, u, k, t, p) {
      const z = g.getTransform().a, s = S && S.key === W + "/" + H + "/" + u ? S : build(W, H, u, k, Math.min(2, z || 1)), { w, h, hy, fy, cx, sx, sy } = s; p = k.cl(p, 0, 1);
      const { R, sun } = open(s, k, p), L = (d) => k.ease((R - d + 45) / 90), full = open(s, k, .93).R <= R && sun > .999, b = k.beat(t, 118), wind = .35 + .65 * k.ease(p * 1.5), two = Math.sin(t * 118 / 60 * 3.1416); b.hit *= k.ease(b.f / .22);
      const fit = Math.abs(z * u - s.q) < .01, blit = (c) => { if (!fit) return g.drawImage(c, 0, 0, w, h); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c, 0, 0); g.restore(); };
      g.scale(u, u);
      // colour let in from the bandstand; the mixed picture is kept while p stands almost still
      if (full) blit(s.live); else s.tiles.forEach((T, ti) => {
        const ph = ti * 5 % 12 / 12, n = Math.floor(p * 450 + ph), x0 = T.X / s.q, tw = T.tw / s.q;
        if (T.n !== n) { T.n = n; const o = open(s, k, Math.max(0, n - ph + .5) / 450), m = T.m.getContext("2d"), x = T.c.getContext("2d"), f = Math.max(0, o.R + 45), sr = o.sun * (s.max + 190); T.on = 0;
          m.setTransform(1, 0, 0, 1, 0, 0); m.clearRect(0, 0, T.m.width, T.m.height); m.setTransform(T.m.width / tw, 0, 0, T.m.height / h, 0, 0); m.translate(-x0, 0);
          const spot = (X, Y, rad, soft, sq, al) => { if (rad <= 0 || al <= 0 || X + rad < x0 || X - rad > x0 + tw) return; T.on = 1; m.save(); m.translate(X, Y); m.scale(1, sq); const e = m.createRadialGradient(0, 0, Math.max(0, rad - soft), 0, 0, rad); [1, .85, .5, .15, 0].forEach((v, i) => e.addColorStop(i / 4, "rgba(0,0,0," + (v * al).toFixed(3) + ")")); m.fillStyle = e; m.fillRect(-rad, -rad, rad * 2, rad * 2); m.restore(); };
          spot(cx, fy - 8, f, 90, .42, 1); for (let i = 0; i < 8; i++) { const e = i * 2.4; spot(cx + Math.cos(e) * f * .62, fy - 10 + Math.sin(e) * f * .13, f * (.3 + (i % 3) * .07), f * .28, .4, .9); }
          spot(sx, sy, sr, sr * .75, .55, k.cl(o.sun * 1.6, 0, 1)); if (o.R > s.max) { T.on = 1; m.globalAlpha = k.cl((o.R - s.max) / 70, 0, 1); m.fillStyle = "#000"; m.fillRect(x0, 0, tw, h); m.globalAlpha = 1; }
          if (T.on) { x.globalCompositeOperation = "copy"; x.drawImage(s.live, -T.X, 0); x.globalCompositeOperation = "destination-in"; x.drawImage(T.m, 0, 0, T.tw, T.c.height); } }
        if (!T.on) return; if (fit) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(T.c, T.X, 0); g.restore(); } else g.drawImage(T.c, x0, 0, tw, T.c.height / s.q);
      });
      // sky: fair weather clouds, birds, light
      if (sun > 0) { const n = Math.ceil(w / 105) + 1, span = n * 118; for (let i = 0; i < n; i++) { const x = ((i * 118 + 20 + t * (1.1 + i % 3 * .12)) % span + span) % span - 104, v = .55 + (i * 7 % 5) * .1; g.globalAlpha = sun * .92 * k.cl(Math.min(x + 104, span - 104 - x) / 40, 0, 1) * k.cl(Math.abs(x + 50 * v - sx) / 60, .25, 1); g.drawImage(s.clouds[i % 3], x, hy - 44 + (i * 5 % 4) * 5 - 14 * v, 100 * v, 34 * v); } g.globalAlpha = 1;
        g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = sun * (.4 + .08 * Math.sin(t * .37)); g.drawImage(s.rays, sx - 130, sy, 230, 92); g.restore(); }
      const fl = k.ease((p - .3) / .15); if (fl > 0) { g.strokeStyle = k.col("#33505a", .8 * fl); g.lineWidth = .95; g.beginPath(); for (let i = 0; i < (w > 500 ? 12 : 7); i++) { const q = i < 7 ? 0 : 1, m = i - q * 7, x = ((t * 11 + q * (w * .5 + 60) - Math.abs(m - 3) * 10) % (w + 120) + w + 120) % (w + 120) - 50, y = hy - 31 + (m - 3) * 3.4 - q * 6 + Math.sin(t * .5 + i * 1.3) * 2.6, f = Math.sin(t * 7 + i * 1.9) * 1.7 * (.5 + .5 * Math.sin(t * .8 + i)), e = 3.3 + m % 3 * .5; g.moveTo(x - e, y - f - .5); g.quadraticCurveTo(x - e * .4, y - 1.6, x, y); g.quadraticCurveTo(x + e * .4, y - 1.6, x + e, y - f - .5); } g.stroke(); }
      // trees: branches first, then each cluster of leaves grows and moves by itself
      s.trees.forEach((T, j) => { const a = L(T.d), v = T.z, sw = Math.sin(t * .8 + j * 1.7) * .012 * wind; g.save(); g.translate(T.x, T.y); g.scale(T.x > sx ? -v : v, v); g.transform(1, 0, -sw, 1, 0, 0); if (a < 1) g.drawImage(s.trunks[T.n][0], -55, -96, 110, 100); if (a > 0) { g.globalAlpha = a; g.drawImage(s.trunks[T.n][1], -55, -96, 110, 100); }
        const cl = s.kinds[T.n].cl, N = cl.length; for (let i = 0; i < N; i++) { const c = cl[i], o = k.ease((a * 1.5 - (i * 5 % N) / N * .5)); if (o <= .01) continue; const e = c[2] * 1.12 * (.25 + .75 * o); g.globalAlpha = k.cl(o * 1.6, 0, 1); g.drawImage(s.puffs[T.c + (v < .85 ? 3 : 0)][i < N * .4 ? 1 : 0], c[0] - 16 * e + Math.sin(t * 1.1 + c[3]) * .9 * wind + two * .35 * a, c[1] - 14 * e + Math.cos(t * .9 + c[3] * 2) * .6, 32 * e, 28 * e); } g.restore(); });
      // mist lies along the grass until the colour arrives
      for (let n = Math.ceil(w / 150) + 1, i = 0; i < n * 2; i++) { const j = i % 2, sp = n * 150 + 90, x = (((i >> 1) * 150 + j * 70 + t * (j ? 2.1 : -1.4)) % sp + sp) % sp - 200, l = 1 - L(Math.abs(x + 110 - cx) - 20), e = k.cl(Math.min(x + 200, sp - 200 - x) / 60, 0, 1); if (l * e < .01) continue; g.globalAlpha = l * e * (j ? .8 : .95); g.drawImage(s.mist, x, hy + (j ? 13 : -3) + Math.sin(t * .13 + i) * 1.2, 220, j ? 22 : 26); } g.globalAlpha = 1;
      // strings of flags from the eaves to the lamp posts and on across the park
      const strings = [[cx - 71, fy - 63, cx - 128, fy - 57], [cx + 71, fy - 63, cx + 135, fy - 57]]; s.posts.forEach((x) => { const y = x < cx ? x - 156 : x + 156; if (Math.min(x, y) < w && Math.max(x, y) > 0) strings.push([x, fy - 57, y, fy - 57]); });
      const FC = [["#b09c88", "#c4452f"], ["#c9c0a2", "#e9b84c"], ["#9fada6", "#3f7488"], ["#dcd7c5", "#f8ecd2"]], tri = [[], [], [], []];
      strings.forEach((q, j) => { const a = L(Math.abs((q[0] + q[2]) / 2 - cx) - 12), len = Math.abs(q[2] - q[0]), n = Math.round(len / 8.4), sag = 5 + len * .06 + Math.sin(t * .9 + j) * .8 * wind, P = (f) => [q[0] + (q[2] - q[0]) * f, q[1] + (q[3] - q[1]) * f + sag * 4 * f * (1 - f)]; g.strokeStyle = k.mix("#8d9084", "#5b645e", a, .9); g.lineWidth = .5; g.beginPath(); for (let i = 0; i <= 12; i++) { const e = P(i / 12); g.lineTo(e[0], e[1]); } g.stroke();
        for (let c = 0; c < 4; c++) { g.fillStyle = k.mix(FC[c][0], FC[c][1], a); g.beginPath(); for (let i = c; i < n; i += 4) { const e = P((i + .5) / n), sw = (Math.sin(t * 2.1 + e[0] * .06) * 1.5 + two * .9 * (i % 2 ? 1 : -1) * a) * wind; g.moveTo(e[0] - 2.8, e[1]); g.lineTo(e[0] + 2.8, e[1]); g.lineTo(e[0] + sw, e[1] + 7); } g.fill(); } });
      // the bandstand and its band
      const a = L(-7), X = cx - 85, Yb = fy - 99; if (a < 1) g.drawImage(s.band[0], X, Yb, 170, 108); if (a > 0) { g.globalAlpha = a; g.drawImage(s.band[1], X, Yb, 170, 108); g.globalAlpha = 1; }
      [[-18, -47.5, 7.4, 1, 0], [18, -48.5, 8, -1, 1], [-22, -34, 4.6, 1, 0]].forEach((c, i) => { const hit = (b.n + c[4]) % 2 ? Math.sin(b.f * 25) * b.hit : 0, an = c[3] * .13 + hit * .13 * a; g.save(); g.translate(cx + c[0], fy + c[1] + (i === 2 ? .8 * b.hit * a : 0)); g.rotate(an); ell(g, k.mix("#77745f", "#9c641f", a), 0, .5, c[2], 1.2); ell(g, k.mix("#b7b196", "#f6c443", a), 0, 0, c[2], 1.1); ell(g, k.mix("#cfcab2", "#fff0a9", a), c[2] * .35, -.2, c[2] * .45, .5); ell(g, k.mix("#8d8972", "#c3862b", a), 0, -.6, 1.1, .7); g.restore(); });
      // ribbons on the outer columns
      [[-61, 0, -1], [-25, 1, -1], [25, 2, 1], [61, 0, 1]].forEach((c, j) => { for (let m = 0; m < 2; m++) { const q = FC[(c[1] + m) % 3], len = 21 + m * 5, lift = a * (.45 + .2 * Math.sin(t * .7 + j)) * (Math.abs(c[0]) > 30 ? 1 : .45), P = []; for (let i = 0; i <= 8; i++) { const f = i / 8; P.push([cx + c[0] + c[2] * f * len * lift + Math.sin(t * 3.1 - f * 5 + j * 1.3 + m) * 2.6 * f * wind * (.35 + a), fy - 50.5 + f * len * (1 - lift * .45) + Math.sin(t * 2.3 - f * 4 + m * 2) * 1.3 * f * a]); } g.strokeStyle = k.mix(q[0], q[1], a); g.lineWidth = 1.5; g.beginPath(); P.forEach((e) => g.lineTo(e[0], e[1])); g.stroke(); } });
      // gleams travel over brass and varnish
      if (a > 0) { g.fillStyle = "#fffbe0"; [[-46, -23], [-27.5, -39.5], [6.5, -27], [45, -28], [23, -49], [.5, -91.6]].forEach((c, i) => { const v = Math.pow(Math.max(0, Math.sin(t * .98 - i * 1.05)), 7) * a, e = 1 + 4.2 * v; if (v < .02) return; const x = cx + c[0], y = fy + c[1]; g.globalAlpha = v; g.beginPath(); for (let n = 0; n < 8; n++) { const q = n * .7854, d = n % 2 ? .5 : n % 4 ? e * .7 : e; g.lineTo(x + Math.sin(q) * d, y + Math.cos(q) * d); } g.fill(); }); g.globalAlpha = 1; }
      // dry leaves scuttle at first; later petals and green leaves ride the music up from the bandstand
      s.fly.forEach((c) => { const sp = 7 + c[2] * 9, x = ((c[0] * (w + 60) - t * sp) % (w + 60) + w + 60) % (w + 60) - 30, l = L(Math.abs(x - cx)), y0 = fy - 2 + c[1] * 14, y = y0 - l * (12 + c[2] * 62 + Math.sin(t * .6 + c[3]) * 7) - Math.abs(Math.sin(t * (1.1 + c[2]) + c[3])) * 5; const an = t * (1 + c[2]) + c[3]; g.globalAlpha = (.5 + .45 * l) * k.cl((x + 30) / 30, 0, 1) * k.cl((w + 30 - x) / 30, 0, 1); ell(g, k.mix("#8f8462", ["#d9643f", "#fbeedb", "#ecb94f", "#eebbb0", "#a9b654"][c[4]], l), x, y, 1.9, .5 + .7 * Math.abs(Math.cos(an)), an); }); g.globalAlpha = 1;
      // butterflies
      for (let i = 0; i < (w > 500 ? 5 : 2); i++) { const bx = i % 2 ? cx + 95 + i * 78 : cx - 84 + i * 120, x = bx + Math.sin(t * .31 + i * 2) * 26, y = fy - 9 - i % 2 * 9 + Math.sin(t * .9 + i) * 7, l = L(Math.abs(bx - cx) + 20), f = .25 + .75 * Math.abs(Math.sin(t * 8 + i)); if (l <= 0) continue; g.globalAlpha = l; ell(g, i % 2 ? "#ffffff" : "#ffd84a", x - 1.5 * f, y - .6, 1.7 * f, 2, -.5); ell(g, i % 2 ? "#ffffff" : "#ffd84a", x + 1.5 * f, y - .6, 1.7 * f, 2, .5); g.fillStyle = "#4a3428"; g.fillRect(x - .3, y - 1.6, .6, 3); } g.globalAlpha = 1;
      // near grass and the flowers that open among it
      const G = [["#646b57", "#1c4a38"], ["#7f856b", "#3f6f3c"], ["#a9a988", "#a3ae52"]], seg = [0, 1, 2, 3, 4, 5].map((i) => L(Math.abs((i + .5) / 6 * w - cx))), gust = (x) => (Math.sin(t * 1.2 - x * .03) * 1.7 + two * .55) * wind;
      for (let n = 0; n < 3; n++) for (let m = 0; m < 6; m++) { g.fillStyle = k.mix(G[n][0], G[n][1], seg[m]); g.beginPath(); s.gr.forEach((c) => { if (c[4] !== n || c[5] !== m) return; const x = c[0], y = h + 2, H2 = c[1] * (.82 + .3 * seg[m]) + 2, q = c[2] + gust(x + c[3] * 4); g.moveTo(x - .9, y); g.quadraticCurveTo(x - .5 + q * .15, y - H2 * .6, x + q, y - H2); g.quadraticCurveTo(x + .9 + q * .15, y - H2 * .55, x + .9, y); }); g.fill(); }
      s.fl.forEach((c) => { const l = L(Math.abs(c[0] - cx) + c[6] * 40 - 10), H2 = c[2] * (.62 + .38 * l), q = gust(c[0] + c[5] * 5) * .9 + Math.sin(c[5]) * 2, x = c[0] + q, y = c[1] - H2 - b.hit * .5 * l; g.strokeStyle = k.mix("#7a7c60", "#346f3e", l); g.lineWidth = .8; g.beginPath(); g.moveTo(c[0], c[1]); g.quadraticCurveTo(c[0], c[1] - H2 * .6, x, y); g.stroke(); if (l < .98) { g.globalAlpha = 1 - l; ell(g, "#8f8b6c", x, y - .6, 1.2 * c[3], 1.7 * c[3]); } if (l > .02) { const e = 11 * c[3] * (.3 + .7 * l); g.globalAlpha = k.cl(l * 1.5, 0, 1); g.drawImage(s.heads[c[4]], x - e / 2, y - e / 2, e, e); } g.globalAlpha = 1; });
    } };
}
{ // a drowned-in-sand temple under a slow storm; one beam looks for something alive. All lengths inside are in u.
  let C = null;
  const cv = (w, h) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
  const poly = (g, a, c) => { g.fillStyle = c; g.beginPath(); a.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fill(); };
  const oval = (g, x, y, a, b, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); };
  const DIM = { hi: "#94816f", mid: "#5d514b", lo: "#2c2627", sand: ["#80573f", "#553a2f", "#231a19"], rip: "#a87552" }, LIT = { hi: "#fff0cf", mid: "#d3a878", lo: "#7a4329", sand: ["#a06a49", "#c98a58", "#6b4430"], rip: "#ffe0ac" };
  const geo = (W, H, u) => { const w = W / u, h = H / u, hz = h - 52; return { w, h, hz, ox: w * .4, oy: hz - 50, vx: w * .47, A: w * .5, hx: w * .285, hy: h - 20, px: w * .285 + 13, py: h - 45 }; };
  // a tapered stone limb, light from above right
  const limb = (g, a, P, k) => [0, .16, .32, .48, .64, .8, 1].map((f) => [f < .4 ? k.mix(P.lo, P.mid, .12 + f * 2.2) : k.mix(P.mid, P.hi, (f - .4) * 1.55), .3 * f, -.52 * f, 1 - .7 * f]).forEach(([c, dx, dy, m]) => { const q = a.map((s) => [s[0] + dx * s[2], s[1] + dy * s[2], s[2] * m]); q.forEach((s, i) => { oval(g, s[0], s[1], s[2], s[2], c); const n = q[i + 1]; if (!n) return; const L = Math.hypot(n[0] - s[0], n[1] - s[1]) || 1, x = -(n[1] - s[1]) / L, y = (n[0] - s[0]) / L; poly(g, [[s[0] + x * s[2], s[1] + y * s[2]], [n[0] + x * n[2], n[1] + y * n[2]], [n[0] - x * n[2], n[1] - y * n[2]], [s[0] - x * s[2], s[1] - y * s[2]]], c); }); });
  const land = (g, o, k, P, lit) => {
    const { w, h, hz } = o, r = k.rng(41), haze = lit ? "#e0ad7c" : "#9a7258"; let q;
    for (const [c, a, y] of [[lit ? "#b98a68" : "#7c6358", 5, 1], [lit ? "#a87450" : "#6b4e42", 3, 0]]) { g.fillStyle = c; g.beginPath(); g.moveTo(0, hz + 2); for (let x = 0; x <= w + 6; x += 6) g.lineTo(x, hz - y - a * k.cl(Math.sin(x * .021 + a) * 2.4, -.2, 1) - Math.sin(x * .3) * .3); g.lineTo(w, hz + 2); g.fill(); }
    q = g.createLinearGradient(0, hz, 0, h); P.sand.forEach((c, i) => q.addColorStop([0, .4, 1][i], c)); g.fillStyle = q; g.fillRect(0, hz, w, h - hz);
    g.lineWidth = .7; for (let y = hz + 2, i = 0; y < h; y += 1.3 + (y - hz) * .075, i++) for (let x = -20 * r(); x < w;) { const L = 14 + r() * 50, d = (y - hz) / 52; g.strokeStyle = k.col(r() < .5 ? P.rip : P.sand[2], .1 + r() * .24); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + L * .4, y - 2.6 * d, x + L, y + d); g.stroke(); x += L + r() * 34; }
    // tiny far ruins across the horizon
    for (let x = 6; x < o.vx; x += 5 + r() * 15) { const a = 2 + r() * 6; g.fillStyle = k.mix(P.mid, haze, .35); g.fillRect(x, hz - a + 1, 1.7, a); g.fillStyle = k.mix(P.hi, haze, .3); g.fillRect(x + 1.2, hz - a + 1, .5, a); if (r() < .3) { g.fillStyle = k.mix(P.mid, haze, .3); g.fillRect(x - .5, hz - a, 8, 1.3); } }
    // the great colonnade, running away to the horizon
    const st = .27 * 195 / o.A, cut = [1, 1, .52, .86, 1, 1, .34, .7, 1, .95, .45, 1, 1, .6], cs = []; for (let i = 0; ; i++) { const s = 1.02 / (1 + st * i); if (s < .2) break; cs.unshift([i, s, cut[i % 14]]); }
    cs.forEach(([i, s, f]) => {
      const x = o.vx + o.A * s, b = hz + 17 * s, a = 7.2 * s, T = b - 76 * s * f, m = (1 - s) * .62, H = k.mix(P.hi, haze, m), M = k.mix(P.mid, haze, m), L = k.mix(P.lo, haze, m), rr = k.rng(i * 7 + 3);
      poly(g, [[x - a, b + 1], [x + a, b + 2.4 * s], [x + a + 46 * s, b + 11 * s], [x + a + 26 * s, b + 11 * s]], k.col("#140e10", .4)); oval(g, x + 2 * s, b + 1.4 * s, a * 1.7, 2.6 * s, k.col("#140e10", .5));
      const gr = g.createLinearGradient(x - a, 0, x + a, 0); [[0, H], [.22, k.mix(P.hi, P.mid, .5 + m * .3)], [.55, M], [1, L]].forEach((z) => gr.addColorStop(z[0], z[1]));
      const top = f < .99 ? [[x + a * .9, T + 5 * s], [x + a * .5, T + 1 * s], [x + a * .1, T + 6 * s], [x - a * .3, T + 2 * s], [x - a * .7, T - 3 * s], [x - a * .92, T]] : [[x + a * .86, T], [x - a * .86, T]];
      poly(g, [[x - a, b], [x + a, b], ...top], gr);
      g.lineWidth = .5 * s + .15; for (let j = -3; j <= 3; j++) { g.strokeStyle = k.col(P.lo, .34); g.beginPath(); g.moveTo(x + j * a * .27, b - 3 * s); g.lineTo(x + j * a * .24, T + 7 * s); g.stroke(); }
      for (let y = b - 13 * s; y > T + 6 * s; y -= 13 * s) { g.strokeStyle = k.col(P.lo, .55); g.beginPath(); g.moveTo(x - a, y); g.lineTo(x + a, y + .8 * s); g.stroke(); if (rr() < .5) poly(g, [[x + a, y - 3 * s], [x + a * .45, y], [x + a, y + 4 * s]], k.col(P.lo, .8)); }
      const slab = (x0, y0, W2, h2) => { g.fillStyle = M; g.fillRect(x0, y0, W2, h2); g.fillStyle = H; g.fillRect(x0, y0, W2, .9 * s); g.fillRect(x0, y0, 1.3 * s, h2); g.fillStyle = L; g.fillRect(x0, y0 + h2 - 1.2 * s, W2, 1.2 * s); };
      slab(x - a * 1.35, b - 3.4 * s, a * 2.7, 4 * s);
      if (f > .99) { slab(x - a * 1.35, T - 4 * s, a * 2.7, 4.4 * s); if (cut[(i + 13) % 14] > .99 && i) { const s2 = 1.02 / (1 + st * (i - 1)), x2 = o.vx + o.A * s2 + 8 * s2, y2 = hz - 59 * s2; const x1 = x - a * 1.5, y1 = T - 4 * s; poly(g, [[x1, y1 - 7 * s], [x2, y2 - 11 * s2], [x2, y2 - 4 * s2], [x1, y1]], M); poly(g, [[x1, y1 - 7 * s], [x2, y2 - 11 * s2], [x2, y2 - 9.8 * s2], [x1, y1 - 6 * s]], H); poly(g, [[x1, y1 - 1.6 * s], [x2, y2 - 5.6 * s2], [x2, y2 - 4 * s2], [x1, y1]], L); } }
    });
    // fallen drums and blocks
    const drum = (x, y, R, L, a) => { g.save(); g.translate(x, y); oval(g, L * .5, R * .75, L * .8, R * .42, k.col("#120c0e", .55)); g.rotate(a); const z = g.createLinearGradient(0, -R, 0, R); z.addColorStop(0, P.hi); z.addColorStop(.3, P.mid); z.addColorStop(1, P.lo); g.fillStyle = z; g.beginPath(); g.ellipse(L, 0, R * .42, R, 0, -1.571, 1.571); g.lineTo(0, R); g.lineTo(0, -R); g.fill(); for (let j = -2; j < 3; j++) { g.strokeStyle = k.col(P.lo, .4); g.lineWidth = .6; g.beginPath(); g.moveTo(0, j * R * .34); g.lineTo(L, j * R * .34); g.stroke(); } oval(g, 0, 0, R * .42, R, k.mix(P.mid, P.lo, .35)); oval(g, 0, 0, R * .3, R * .74, k.mix(P.mid, P.lo, .6)); g.restore(); };
    const rock = (x, y, s) => { oval(g, x + s * .5, y, s * 1.6, s * .4, k.col("#120c0e", .5)); poly(g, [[x - s, y], [x - s * .8, y - s * .8], [x + s * .1, y - s * 1.1], [x + s, y - s * .4], [x + s * 1.1, y + s * .1]], P.lo); poly(g, [[x - s, y], [x - s * .8, y - s * .8], [x + s * .1, y - s * 1.1], [x + s * .2, y]], P.mid); poly(g, [[x - s * .8, y - s * .8], [x + s * .1, y - s * 1.1], [x + s * .7, y - s * .6], [x - s * .1, y - s * .6]], P.hi); };
    const dx = o.vx + o.A * .24; drum(dx, h - 27, 7, 13, .06); drum(dx + 17, h - 25, 7, 11, -.05); drum(dx + 36, h - 24, 6.6, 9, .16);
    for (let i = 0; i < w / 15; i++) { const x = r() * w, y = hz + 7 + r() * r() * 30; if (Math.abs(x - o.hx) > 72 || y < hz + 9) rock(x, y, .7 + (y - hz) * .075 * (.5 + r())); }
    // the fallen hand, palm up, broken at the wrist
    g.save(); g.translate(o.hx, o.hy); oval(g, 14, 0, 66, 6, k.col("#120c0e", .6)); g.scale(1.22, 1.22);
    limb(g, [[26, -9, 6], [38, -14, 5.4], [46, -23, 4.4], [47, -30, 3.4]], P, k); limb(g, [[24, -9, 6.6], [36, -16, 6], [42, -28, 5]], P, k); limb(g, [[20, -9, 7], [31, -17, 6.4], [35, -31, 5.4], [31, -43, 4]], P, k);
    poly(g, [[37, -27], [38, -33], [41, -31], [43, -34], [47, -30], [46.5, -26]], k.mix(P.mid, P.lo, .5)); poly(g, [[37, -27], [38, -33], [41, -31], [41, -27]], P.mid);
    limb(g, [[-46, -8, 9.5], [-26, -9, 10], [-8, -9, 12], [10, -8, 11.5], [20, -7, 9]], P, k); limb(g, [[14, -7, 8], [25, -13, 6.8], [28, -26, 5.8], [23, -37, 4.2]], P, k); limb(g, [[-20, -8, 9], [-11, -18, 7.4], [-4, -28, 5.6], [-3, -36, 4]], P, k);
    poly(g, [[-50, -18.5], [-44, -17], [-41, -12], [-44, -7], [-40, -2], [-45, 4], [-56, 4], [-57, -6], [-55, -14]], P.lo); poly(g, [[-50, -18.5], [-46, -16], [-48, -10], [-46, -5], [-50, 0], [-56, 2], [-57, -6], [-55, -14]], k.mix(P.lo, P.mid, .45));
    g.strokeStyle = k.col(P.lo, .75); g.lineWidth = .8; for (const a of [[23.5, -16, 30.5, -14.5], [24, -28.5, 31.5, -27.5], [31.5, -33, 38, -32], [39, -30, 44.5, -29.5], [-15.5, -20, -7, -16.5], [-8, -29.5, -.5, -27.5], [-34, -19, -30, -9], [-30, -9, -33, -2], [2, -12, 12, -10]]) { g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo((a[0] + a[2]) / 2, (a[1] + a[3]) / 2 + 1.2, a[2], a[3]); g.stroke(); }
    g.restore();
    oval(g, o.px, o.py + 1.6, 9, 2.2, k.mix(P.sand[1], P.lo, .4)); oval(g, o.px + .6, o.py + 1, 8, 1.7, k.mix(P.sand[1], P.rip, .3));
    q = g.createLinearGradient(0, o.hy - 6, 0, o.hy + 9); q.addColorStop(0, k.mix(P.sand[1], P.rip, .25)); q.addColorStop(.45, P.sand[1]); q.addColorStop(1, k.col(P.sand[1], 0)); g.fillStyle = q; g.beginPath(); g.moveTo(o.hx - 92, o.hy + 9); [[-76, 0], [-58, -5], [-34, -1], [-6, -3], [22, 1], [48, -2], [76, 4], [96, 9]].forEach((a) => g.lineTo(o.hx + a[0], o.hy + a[1])); g.fill();
    // near dark edge
    for (const [c, a] of [["#1b1314", 0], ["#100b0d", 5]]) { g.fillStyle = c; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w + 5; x += 5) { const e = Math.pow(Math.abs(x / w - .42) * 1.75, 2.4); g.lineTo(x, h - 9 + a - e * 19 - Math.sin(x * .05 + a) * 1.4); } g.lineTo(w, h); g.fill(); }
    if (!lit) { rock(w - 26, h - 20, 8); rock(16, h - 21, 6); } };
  // storm ceiling, seen from below. One cloud field on an (angle, log radius) grid, sheared so every band winds into the eye; 1 unit = 300 u at the eye
  let GR = null; const NA = 512, NL = 340, L0 = -2.95, dL = 4.3 / NL, PAL = [[.05, 255, 232, 188, 186, 132, 92], [.15, 224, 184, 140, 106, 82, 70], [.4, 146, 136, 127, 54, 55, 58], [.95, 92, 99, 104, 30, 37, 43], [2.2, 68, 74, 78, 25, 30, 35], [99, 60, 64, 68, 24, 28, 32]];
  const field = (k) => {
    if (GR) return GR; const T = Float32Array.from({ length: 4096 }, k.rng(77)), h = new Float32Array(NA * NL), O = [[5, 2.2, .4], [11, 6, .27], [23, 14, .18], [47, 30, .11], [95, 60, .06]]; GR = new Uint32Array(NA * NL);
    const no = (x, y, m, o) => { const xi = Math.floor(x), yi = Math.floor(y); let a = x - xi, b = y - yi; a *= a * (3 - 2 * a); b *= b * (3 - 2 * b); const i = ((xi % m) + m) % m, j = (i + 1) % m, A = yi * 97 + o, v = T[(i + A) & 4095], w = T[(i + A + 97) & 4095], c = v + (T[(j + A) & 4095] - v) * a; return c + (w + (T[(j + A + 97) & 4095] - w) * a - c) * b; };
    for (let j = 0; j < NL; j++) for (let i = 0; i < NA; i++) { const L = L0 + j * dL + 9; let s = i / NA + .35 * L, v = 0; s += (no(s * 5, L * 2.4, 5, 900) - .5) * .09; for (let q = 0; q < 5; q++) v += O[q][2] * no(s * O[q][0], L * O[q][1], O[q][0], q * 611); h[j * NA + i] = v + .08 * Math.sin(s * 18.85); }
    // the side of each bank that faces the eye catches the light
    for (let j = 0, e = 0; j < NL; j++) { const R = Math.exp(L0 + j * dL); while (R > PAL[e + 1][0]) e++; const P = PAL[e], Q = PAL[e + 1], m = Math.max(0, (R - P[0]) / (Q[0] - P[0])), c = P.map((v, i) => v + (Q[i] - v) * m), u1 = Math.min(NL - 1, j + 4) * NA, u0 = Math.max(0, j - 3) * NA;
      for (let i = 0; i < NA; i++) { const v = h[j * NA + i], l = k.cl(.42 + (h[u1 + i] - h[u0 + i]) * 2.3 + (.5 - v) * 1.4, 0, 1), f = (q) => c[4 + q] + (c[1 + q] - c[4 + q]) * l; GR[j * NA + i] = ((255 * k.ease((R - .05 - v * .05) / .02)) << 24 | f(2) << 16 | f(1) << 8 | f(0)) >>> 0; } }
    return GR; };
  // where each pixel of a w x h picture looks on that ceiling (z 0: near the eye, 1: the wide outer storm)
  const lens = (o, k, z) => { const q = Math.min(1.5, 860 / o.w), w = Math.round(o.w * q), h = Math.round((o.hz - 3) * q), N = [], I = [], J = [], X = [], Y = [], M = [];
    for (let y = 0; y < h; y++) { const yy = (y + .5) / q, d = 75 / (o.hz - yy + 25), far = k.ease((o.hz - yy - 5) / 24) * (z ? 1 : k.ease(yy / 34)); for (let x = 0; x < w; x++) { const wx = ((x + .5) / q - o.ox) * d / 300, wy = d - 1, R = Math.sqrt(wx * wx + wy * wy), m = Math.round(255 * far * (z ? k.ease((R - .4) / .3) * k.ease((3.7 - R) / .8) : k.ease((1.4 - R) / .75))); if (m < 1 || R < .053) continue; const a = (Math.atan2(wy, wx) / 6.28319 + 1) * NA, b = Math.min(NL - 1.01, (Math.log(R) - L0) / dL), i = Math.floor(a), j = Math.floor(b); N.push(y * w + x); I.push(i); J.push(j * NA); X.push(Math.round((a - i) * 16)); Y.push(Math.round((b - j) * 16)); M.push(m); } }
    const c = [0, 1].map(() => cv(w, h)), im = c[0].getContext("2d").createImageData(w, h); return { w, h, q, c, key: [NaN, NaN], im, px: new Uint32Array(im.data.buffer), N: Int32Array.from(N), I: Int32Array.from(I), J: Int32Array.from(J), X: Uint8Array.from(X), Y: Uint8Array.from(Y), M: Uint8Array.from(M) }; };
  // turn the storm to grid step n. Only done when a step is new (about twice a second); move fades between two steps
  const turn = (l, n) => { const s = n & 1; if (l.key[s] === n) return l.c[s]; l.key[s] = n; const { N, I, J, X, Y, M, px } = l, G = GR, n0 = n & 511;
    for (let e = 0, E = N.length; e < E; e++) { const i = (I[e] - n0) & 511, i2 = (i + 1) & 511, j = J[e], x = X[e], y = Y[e], a = G[j + i], b = G[j + i2], c = G[j + NA + i], d = G[j + NA + i2], wd = x * y, wb = (x << 4) - wd, wc = (y << 4) - wd, wa = 256 - wb - wc - wd;
      const rb = (Math.imul(a & 0xff00ff, wa) + Math.imul(b & 0xff00ff, wb) + Math.imul(c & 0xff00ff, wc) + Math.imul(d & 0xff00ff, wd)) >>> 8 & 0xff00ff, ga = (Math.imul(a >>> 8 & 0xff00ff, wa) + Math.imul(b >>> 8 & 0xff00ff, wb) + Math.imul(c >>> 8 & 0xff00ff, wc) + Math.imul(d >>> 8 & 0xff00ff, wd)) >>> 8 & 0xff00ff; px[N[e]] = (rb | (ga & 255) << 8 | ((ga >>> 16) * M[e] / 255) << 24) >>> 0; }
    l.c[s].getContext("2d").putImageData(l.im, 0, 0); return l.c[s]; };
  const make = (W, H, u, k, D) => {
    const o = geo(W, H, u), E = u * D, lay = (P, l) => { const c = cv(W * D, H * D), g = c.getContext("2d"); g.scale(E, E); land(g, o, k, P, l); return c; }, bm = cv(120, 120), b = bm.getContext("2d");
    // the shaft: one soft trapezoid with a rounded foot, sheared into place later
    for (let y = 0; y < 120; y++) { const f = y / 108, hw = 24 + 30 * Math.min(1, f), w2 = f > 1 ? hw * Math.sqrt(Math.max(0, 1 - Math.pow((f - 1) * 9, 2))) : hw, A = (.74 - .14 * Math.min(1, f)) * (f > 1 ? 1 - (f - 1) * 7 : 1); if (w2 < 1) continue; const z = b.createLinearGradient(60 - w2, 0, 60 + w2, 0); [[0, 0], [.16, .3], [.34, .85], [.5, 1], [.66, .85], [.84, .3], [1, 0]].forEach((e) => z.addColorStop(e[0], k.mix("#fff0cc", "#ffd39a", f, A * e[1]))); b.fillStyle = z; b.fillRect(60 - w2, y, w2 * 2, 1); }
    const ms = cv(100, 120), m = ms.getContext("2d"); let q = m.createLinearGradient(12, 0, 88, 0); [[0, 0], [.22, .25], [.38, .95], [.62, .95], [.78, .25], [1, 0]].forEach((a) => q.addColorStop(a[0], "rgba(0,0,0," + a[1] + ")")); m.fillStyle = q; m.fillRect(0, 0, 100, 112); m.globalCompositeOperation = "destination-in"; q = m.createLinearGradient(0, 0, 0, 112); [[0, 0], [.55, .85], [.88, 1], [1, 0]].forEach((a) => q.addColorStop(a[0], "rgba(0,0,0," + a[1] + ")")); m.fillStyle = q; m.fillRect(0, 0, 100, 120); m.globalCompositeOperation = "source-over"; m.setTransform(1, 0, 0, .22, 50, 103); q = m.createRadialGradient(0, 0, 0, 0, 0, 48); q.addColorStop(0, "#000"); q.addColorStop(.5, "rgba(0,0,0,.8)"); q.addColorStop(1, "rgba(0,0,0,0)"); m.fillStyle = q; m.fillRect(-50, -50, 100, 100);
    return { W, H, D, o, E, dim: lay(DIM, false), lit: lay(LIT, true), st: (field(k), [lens(o, k, 0), lens(o, k, 1)]), bm, ms, tmp: cv(200 * E, 90 * E) }; };
  const get = (g, W, H, u, k) => { const D = g.canvas.width / W || 1; if (!C || C.W !== W || C.H !== H || C.D !== D) C = make(W, H, u, k, D); return C; };
  SC["god-is-dead"] = { cd: "black-sabbath-13", song: /^god is dead/i,
    back(g, W, H, u, k) {
      const c = get(g, W, H, u, k), o = c.o; k.sky(g, W, o.hz * u + 2, [[0, "#14181c"], [.42, "#262d33"], [.72, "#4b4c4c"], [.9, "#94694f"], [1, "#cf9a6c"]]); g.save(); g.scale(u, u); const r = k.rng(5);
      for (let i = 0; i < o.w / 7; i++) { const y = o.hz - 4 - r() * 34, z = 18 + r() * 60; oval(g, r() * o.w, y, z, .5 + r() * 1.6, k.mix("#3a3c3f", "#d9a578", r() * .6, .22)); }
      g.restore(); g.drawImage(c.dim, 0, 0, W, H); },
    move(g, W, H, u, k, t, p) {
      const c = get(g, W, H, u, k), o = c.o, E = c.E, D = c.D, b = k.beat(t, 66), end = k.ease((p - .71) / .14), open = 1 + .16 * k.ease(p * 1.1); g.scale(u, u);
      // storm: the outer ring turns slowly, the ring round the eye twice as fast
      g.save(); g.translate(o.ox, o.oy); g.scale(1, .25); k.glow(g, 0, 0, 62, "#ffd9a0", .9, false); oval(g, 0, 0, 25 * open, 25 * open, "#ffe9c0"); oval(g, 0, 7, 17 * open, 15 * open, "#fff6e0"); g.restore();
      for (const z of [1, 0]) { const l = c.st[z], a = t * (z ? 1.15 : 2.5), n = Math.floor(a), s = z ? 1 : open, A = turn(l, n), B = turn(l, n + 1); for (const [im, al] of [[A, 1], [B, a - n]]) { g.globalAlpha = al; g.drawImage(im, o.ox - o.ox * s, o.oy - o.oy * s, l.w / l.q * s, l.h / l.q * s); } }
      g.globalAlpha = 1; g.save(); g.translate(o.ox, o.oy); g.scale(1, .3); k.glow(g, 0, 0, 74 * open, "#ffcf90", .32 + .04 * b.hit); g.restore();
      const Y = Math.round(56 * E); g.drawImage(c.dim, 0, Y, c.dim.width, (o.hz + 1) * E - Y, 0, Y / E, o.w, o.hz + 1 - Y / E);
      // where the beam looks: slow sweeps with doubtful pauses, then the hand
      const s = .72 * Math.sin(t * .13 + .4) + .28 * Math.sin(t * .31 + 1.7), rx = o.ox + o.w * .1 + Math.min(o.w * .34, 190) * s, bx = rx + (o.px - rx) * end, by = (o.h - 31 + 5 * Math.sin(t * .17)) * (1 - end) + (o.py + 1) * end;
      const m = c.tmp.getContext("2d"), X = Math.round((bx - 100) * E), T = Math.round((by - 80) * E), sh = k.cl((o.ox - bx) / (by - o.oy), -1.5, 1.5) * -1; m.globalCompositeOperation = "source-over"; m.setTransform(1, 0, 0, 1, 0, 0); m.clearRect(0, 0, c.tmp.width, c.tmp.height); m.setTransform(E, 0, sh * E, E, 100 * E, 80 * E); m.globalAlpha = .78 + .08 * b.hit + .14 * end; m.drawImage(c.ms, -40 + 13 * end, -84, 80 - 26 * end, 96); m.globalAlpha = 1; m.setTransform(1, 0, 0, 1, 0, 0); m.globalCompositeOperation = "source-in"; m.drawImage(c.lit, -X, -T); g.drawImage(c.tmp, X / E, T / E, c.tmp.width / E, c.tmp.height / E);
      // the beam itself
      const bh = by - o.oy; g.globalCompositeOperation = "lighter"; g.save(); g.transform(1, 0, (bx - o.ox) / bh, 1, o.ox, o.oy); g.globalAlpha = .8 + .06 * b.hit + .1 * end; const bw = 54 - 14 * end; g.drawImage(c.bm, -bw / 2, 0, bw, bh * 120 / 108); g.restore();
      for (let i = 0; i < 18; i++) { const f = (i * .618 + t * (.012 + i % 3 * .006)) % 1, n = Math.sin(t * .5 + i * 2.4) * (3 + 12 * f); g.fillStyle = k.col("#ffeccb", .55 * Math.sin(f * 3.14)); g.fillRect(o.ox + (bx - o.ox) * f + n, o.oy + (by - o.oy) * f, .9, .9); }
      g.globalCompositeOperation = "source-over";
      // the one living thing, in the palm
      const near = k.cl(1 - Math.abs(bx - o.px) / 30, 0, 1), z = .72 + .5 * k.ease((p - .1) / .85), sw = Math.sin(t * .9) * .08 + Math.sin(t * 2.3) * .03; if (end) k.glow(g, o.px, o.py - 5, 17, "#b9d96a", .25 * end);
      g.save(); g.translate(o.px, o.py + 1); g.scale(z, z); oval(g, .5, 0, 4, 1.1, "rgba(30,20,18,.55)"); g.rotate(sw); const G = k.mix("#5c7040", "#a4da58", near), G2 = k.mix("#3d4d30", "#5d9a37", near); g.strokeStyle = G2; g.lineWidth = 1.1; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-1.2, -5, .3, -10); g.stroke();
      for (const [y, a, l, C2] of [[-4, -2.6, 5.5, G2], [-5, -.5, 6, G], [-9.4, -2.3, 5.4, G], [-9.6, -.85, 5.4, G2]]) { g.save(); g.translate(-.3, y); g.rotate(a + sw * 1.5); g.fillStyle = C2; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * .5, -2.3, l, 0); g.quadraticCurveTo(l * .5, 1.7, 0, 0); g.fill(); g.restore(); } g.restore();
      // a lone traveller, crossing the plain over the whole song
      const wx = o.vx + 14 - p * 20, wy = o.hz + 4, fl = Math.sin(t * 1.7) * .7; poly(g, [[wx, wy], [wx + 9, wy + 1.6], [wx + 1, wy + .8]], "rgba(20,12,14,.45)"); poly(g, [[wx - .9, wy - 6], [wx + .7, wy - 6.2], [wx + 1.8, wy - 2.4], [wx + 3.4 + fl, wy - .6], [wx - 1.5, wy]], "#1a1214"); oval(g, wx - .2, wy - 7, 1, 1.15, "#1a1214");
      // sand on the wind
      g.lineWidth = .7; for (let i = 0; i < 16; i++) { const v = 14 + i % 5 * 7, L = 16 + i % 4 * 12, x = o.w + 40 - (i * 97.3 + t * v) % (o.w + 100), y = o.hz + 5 + (i * 17.7) % 38 + Math.sin(t * .8 + i) * 1.2; g.strokeStyle = k.col("#e2b083", .1 + .1 * Math.sin(t * .4 + i * 1.9)); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + L * .5, y - 2, x + L, y + .6); g.stroke(); }
    } };
}
{
  let memo = {}, soft;
  const TAU = 6.2832, GX = .31, TX = .855;
  const geo = (W, H, u, k) => {
    const id = W + "_" + H; if (memo[id]) return memo[id];
    const r = k.rng(48), Y = (x) => { const s = x / W; return H - (33 + 28 * (s - .05 * Math.sin(s * TAU))) * u; };
    const gx = W * GX, gw = (u > 1.2 ? 62 : 44) * u, tx = W * TX, tw = 27 * u, hs = [], ws = [], ls = [];
    const row = (a, b, dir) => { const n = Math.max(1, Math.round((b - a) / (33 * u))); let x = a; for (let i = 0; i < n; i++) { const w = i == n - 1 ? b - x : (b - a) / n * (.84 + r() * .32), d = Math.abs(x + w / 2 - gx) / u; hs.push({ x, w, h: (d < 48 ? 29 : 37 + r() * 9) * u, k: Math.floor(r() * 3), c: r(), d, s: r() }); x += w; } };
    row(-9 * u, gx - gw / 2); row(gx + gw / 2, tx - tw / 2); hs.push({ x: tx - tw / 2, w: tw, h: 53 * u, k: 3, c: .5, d: 200, s: .5 }); row(tx + tw / 2, W + 12 * u);
    hs.forEach((b) => { b.y = Y(b.x + b.w / 2); b.top = b.y - b.h; const n = Math.max(2, Math.round(b.w / (9.5 * u))); b.n = n; b.dr = Math.floor(b.s * n);
      for (let f = 0; b.top + (5 + f * 12.5) * u < b.y - 19 * u; f++) for (let i = 0; i < n; i++) if (b.k != 3 || f > 0) ws.push({ x: b.x + b.w * (i + .5) / n - 2 * u, y: b.top + (5 + f * 12.5) * u, on: r() < .55 ? r() * .5 - .22 : 9, off: .5 + r() * .5, c: r() }); });
    for (let x = tx - 24.5 * u - 49 * u * Math.floor((tx - 28 * u) / (49 * u)); x < W; x += 49 * u) ls.push({ x, y: Y(x) + 3 * u });
    const st = []; for (let i = 0; i < W / u / 7; i++) { const q = { x: r() * W, y: H - (82 + r() * 42) * u, f: r() }; if (!hs.some((h) => q.x > h.x - u && q.x < h.x + h.w + u && q.y > h.top - 16 * u)) st.push(q); }
    return memo[id] = { Y, gx, gw, tx, tw, hs, ws, ls, st, hw: { x: tx, y: Y(tx) - 41 * u } };
  };
  const blob = () => { if (soft) return soft; soft = {}; for (const [n, c] of [["amber", "255,188,104"], ["smoke", "176,150,186"]]) { const s = document.createElement("canvas"); s.width = s.height = 96; const g = s.getContext("2d"), q = g.createRadialGradient(48, 48, 0, 48, 48, 48); q.addColorStop(0, "rgba(" + c + ",1)"); q.addColorStop(.3, "rgba(" + c + ",.42)"); q.addColorStop(.65, "rgba(" + c + ",.11)"); q.addColorStop(1, "rgba(" + c + ",0)"); g.fillStyle = q; g.fillRect(0, 0, 96, 96); soft[n] = s; } return soft; };
  const poly = (g, a) => { g.beginPath(); for (let i = 0; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); };
  const lean = (x, G, W, u) => Math.max(-1, Math.min(1, (x - G.gx) / (W * .4))) * 30 * u;   // shadows run away from the dusk in the gap

  SC["grenade"] = { cd: "bruno-mars-doo-wops-hooligans", song: /^grenade/i,
    back(g, W, H, u, k) {
      const G = geo(W, H, u, k), { Y, gx, gw, hs, ws, ls, hw } = G, r = k.rng(7), R = (x, y, w, h) => g.fillRect(x, y, w, h);
      k.sky(g, W, H, [[0, "#0f1434"], [.36, "#252450"], [.52, "#5c3a6c"], [.64, "#b25c78"], [.76, "#f0a070"], [1, "#f0a070"]]);
      k.glow(g, gx, H - 44 * u, 150 * u, "#ffb066", .75);
      for (let i = 0; i < W / u / 26; i++) { const x = r() * W, y = H - (72 + r() * 38) * u, w = (22 + r() * 40) * u; g.fillStyle = k.mix("#7a4a78", "#f3a184", 1 - Math.abs(x - gx) / W * 2, .3); g.beginPath(); g.ellipse(x, y, w, (.7 + r() * 1.3) * u, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(x + w * .3, y + 2 * u, w * .55, .8 * u, 0, 0, TAU); g.fill(); }
      // far city, two layers of air
      [["#b9647a", 58, 9], ["#7d4870", 47, 10]].forEach(([c, h, v], l) => { g.fillStyle = c; for (let x = -9 * u; x < W;) { const w = (6 + r() * 11) * u, t = H - (h + r() * v + 14 * x / W) * u, q = r(); R(x, t, w + .6, H - t); if (q < .3) poly(g, [x, t, x + w / 2, t - 5 * u, x + w, t]); else if (q < .4) { R(x + w / 2 - 1.5 * u, t - 7 * u, 3 * u, 8 * u); poly(g, [x + w / 2 - 2 * u, t - 7 * u, x + w / 2, t - 15 * u, x + w / 2 + 2 * u, t - 7 * u]); } else if (q < .6) R(x + w * .3, t - 3 * u, 1.4 * u, 3 * u); x += w; } g.fillStyle = "rgba(255,196,130,.5)"; for (let i = 0; l && i < W / u / 7; i++) R(r() * W, H - (30 + r() * 18) * u, u, 1.2 * u); });
      k.glow(g, gx, H - 40 * u, 60 * u, "#ffc07c", .3);
      // houses
      hs.forEach((b) => { const { x, w, y, top } = b, near = k.cl(1 - b.d / 130, 0, 1), left = x + w / 2 > gx, wall = k.mix(b.c < .5 ? "#3b2f5c" : "#30305c", "#7c4866", near * .55 + b.s * .12), roof = k.mix("#1e1b3c", "#4a2c4c", near * .5), base = Math.max(Y(x), Y(x + w)) + 3 * u;
        g.fillStyle = roof; const cx = x + w * (b.s < .5 ? .22 : .74); if (b.k != 3) { R(cx, top - 13 * u, 4 * u, 13 * u); R(cx - .6 * u, top - 13.6 * u, 5.2 * u, 1.4 * u); R(cx + .5 * u, top - 15.4 * u, 1.2 * u, 2 * u); R(cx + 2.4 * u, top - 15.4 * u, 1.2 * u, 2 * u); }
        if (b.k == 0) poly(g, [x - u, top, x + 4 * u, top - 8 * u, x + w - 4 * u, top - 8 * u, x + w + u, top]); else if (b.k == 1) R(x - .6 * u, top - 3 * u, w + 1.2 * u, 3.4 * u); else poly(g, [x - u, top, x + w / 2, top - (b.k == 3 ? 17 : 10) * u, x + w + u, top]);
        if (b.k == 0) { g.fillStyle = wall; for (const q of [.32, .68]) { const a = x + w * q; poly(g, [a - 3 * u, top - u, a - 3 * u, top - 5 * u, a, top - 7.6 * u, a + 3 * u, top - 5 * u, a + 3 * u, top - u]); g.fillStyle = "#1c1938"; R(a - 1.3 * u, top - 4.6 * u, 2.6 * u, 3.4 * u); g.fillStyle = wall; } }
        const q = g.createLinearGradient(0, top, 0, base); q.addColorStop(0, wall); q.addColorStop(.55, wall); q.addColorStop(1, k.mix("#6b4a72", "#b56d78", near)); g.fillStyle = q; R(x, top, w + .5, base - top);
        g.fillStyle = k.col("#f7b28c", .16); R(x, top, w, .8 * u); R(x, y - 15.5 * u, w, .7 * u);
        g.fillStyle = k.col("#ffb884", .16 + near * .5); R(left ? x : x + w - .9 * u, top, .9 * u, base - top); g.fillStyle = "rgba(14,11,34,.34)"; R(left ? x + w - 1.6 * u : x, top, 1.6 * u, base - top);
        for (let i = 0; i < b.n; i++) { const a = x + w * (i + .5) / b.n, yy = Y(a); g.fillStyle = "#211b3c"; if (i == b.dr) { R(a - 2.3 * u, yy - 9 * u, 4.6 * u, 12 * u); g.beginPath(); g.arc(a, yy - 9 * u, 2.3 * u, 0, TAU); g.fill(); g.fillStyle = k.col("#f7b28c", .3); R(a - 3 * u, yy + 1.6 * u, 6 * u, u); } else { R(a - 2.2 * u, yy - 9.5 * u, 4.4 * u, 6.5 * u); if (b.c > .55) { g.fillStyle = k.mix("#7a3850", "#b8586a", near); poly(g, [a - 3 * u, yy - 10.5 * u, a + 3 * u, yy - 10.5 * u, a + 4 * u, yy - 7.5 * u, a - 4 * u, yy - 7.5 * u]); } } }
      });
      ws.forEach((q) => { g.fillStyle = "#1d1a3a"; R(q.x, q.y, 4 * u, 6.6 * u); g.fillStyle = "rgba(247,178,140,.26)"; R(q.x - .6 * u, q.y + 6.6 * u, 5.2 * u, .8 * u); g.fillStyle = "rgba(240,160,130,.13)"; R(q.x, q.y, 4 * u, 2 * u); });
      g.fillStyle = "#17142f"; R(hw.x - 4 * u, hw.y - 3 * u, 8 * u, 10 * u); g.beginPath(); g.arc(hw.x, hw.y - 3 * u, 4 * u, 0, TAU); g.fill();
      // street
      const band = (a, b, c) => { g.fillStyle = c; g.beginPath(); for (let x = 0; x <= W + 8; x += 8) g.lineTo(x, Y(x) + a * u); for (let x = W + 8; x >= -8; x -= 8) g.lineTo(x, Y(x) + b * u); g.fill(); };
      let q = g.createLinearGradient(0, 0, W, 0); q.addColorStop(0, "#6a4a72"); q.addColorStop(GX, "#d68a80"); q.addColorStop(.62, "#6e4c76"); q.addColorStop(1, "#4a3a66"); band(0, 80, q);
      for (let i = 0; i < 9; i++) band(8 + i * i * .34, 80, "rgba(26,20,52,.13)");
      band(4, 4.9, "rgba(24,18,46,.55)"); band(3.3, 4, "rgba(255,206,164,.4)");
      for (let j = 0; j < 9; j++) { const d = 6.5 + j * 1.5 + j * j * .16; for (let x = (j % 2) * 3 * u; x < W; x += (5 + j * .5) * u) { g.fillStyle = r() < .5 ? k.col("#ffd0b0", .05 + r() * .13) : k.col("#1a1434", .1 + r() * .16); R(x + r() * u, Y(x) + d * u, (2.6 + j * .25) * u, (.6 + j * .05) * u); } }
      g.save(); g.translate(gx, Y(gx) + 9 * u); g.scale(1, .2); k.glow(g, 0, 0, gw * 1.5, "#ffbf86", .5); g.restore();
      ls.forEach((l) => { const d = lean(l.x, G, W, u); g.fillStyle = "rgba(24,16,48,.3)"; poly(g, [l.x - u, l.y, l.x + u, l.y, l.x + d * 1.3 + 1.6 * u, l.y + 15 * u, l.x + d * 1.3 - 1.6 * u, l.y + 15 * u]);
        g.fillStyle = "#17122c"; R(l.x - .7 * u, l.y - 25 * u, 1.4 * u, 25 * u); R(l.x - 1.7 * u, l.y - 3.5 * u, 3.4 * u, 3.8 * u); R(l.x - 1.2 * u, l.y - 17 * u, 2.4 * u, u); poly(g, [l.x - 1.6 * u, l.y - 25 * u, l.x - 2.6 * u, l.y - 30 * u, l.x + 2.6 * u, l.y - 30 * u, l.x + 1.6 * u, l.y - 25 * u]); poly(g, [l.x - 3.2 * u, l.y - 30 * u, l.x, l.y - 33 * u, l.x + 3.2 * u, l.y - 30 * u]); });
      // near garden wall, dark
      band(27, 90, "#120e26"); band(26, 28, "#2a1f42"); band(26, 26.6, "rgba(255,190,150,.3)");
      for (let x = 0; x < W; x += 4.6 * u) { const y = Y(x) + 26.5 * u, big = Math.round(x / u / 4.6) % 9 == 0; g.fillStyle = "#120e26"; R(x - (big ? .9 : .3) * u, y - (big ? 9 : 7) * u, (big ? 1.8 : .6) * u, 10 * u); if (big) { g.beginPath(); g.arc(x, y - 9.8 * u, 1.4 * u, 0, TAU); g.fill(); } else poly(g, [x - .8 * u, y - 6.6 * u, x, y - 8.6 * u, x + .8 * u, y - 6.6 * u]); }
      band(20.6, 21.3, "#120e26");
      for (let i = 0; i < W / u * 2.4; i++) { const x = r() * W, c = Math.sin(x / u / 34 + 1) + .6 * Math.sin(x / u / 11 + 2) - .55; if (c < 0) continue; const h = r(); g.fillStyle = h > .8 ? "#3a2847" : "#150f2a"; g.beginPath(); g.ellipse(x, Y(x) + (28 - h * c * 11) * u, 1.5 * u, .8 * u, r() * 3, 0, TAU); g.fill(); }
    },
    move(g, W, H, u, k, t, p) {
      const G = geo(W, H, u, k), { Y, gx, ws, ls, hs, st: stars, hw } = G, B = blob(), R = (x, y, w, h) => g.fillRect(x, y, w, h), A = (a) => { g.globalAlpha = k.cl(a, 0, 1); }, puff = (s, x, y, a, b, o) => { if (o > .004) { A(o); g.drawImage(B[s], x - a, y - b, a * 2, b * 2); } };
      let q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, k.col("#080a24", .75 * p)); q.addColorStop(.6, k.col("#0e0e30", .6 * p)); q.addColorStop(1, k.col("#0c0b26", .42 * p)); g.save(); g.fillStyle = q; R(0, 0, W, H);
      const walk = k.cl(p / .9, 0, 1), rest = k.ease((p - .9) / .02), pull = 1 - rest, x0 = 42 * u, xe = hw.x + 3 * u;
      // steps are counted from the ground covered, so a planted foot never slides; he heaves once per step and the piano follows at rope length
      const N = Math.round((xe - x0) / u / (1.6 + W / u / 330)), S = (xe - x0) / N, n = Math.min(N - 1, Math.floor(walk * N)), f = walk * N - n, heave = Math.sin(f * TAU), mx = x0 + (n + f - .1 * heave) * S, px = mx - 25 * u;
      g.fillStyle = "#e9e2ff"; for (const q of stars) { const a = (p * 1.5 - q.f) * .8 * (.75 + .25 * Math.sin(t * (1 + q.f) + q.f * 40)); if (a > 0) { A(a); R(q.x, q.y, .9 * u, .9 * u); } }
      hs.forEach((h, i) => { if (h.k == 3 || i % 3 == 2) return; const cx = h.x + h.w * (h.s < .5 ? .22 : .74) + 2 * u; for (let j = 0; j < 7; j++) { const f = (t * .06 + j / 7 + h.s) % 1; puff("smoke", cx - f * f * 26 * u, h.top - (15 + f * 13 + Math.sin(f * 7 + t * .5) * f) * u, (2.6 + f * 9) * u, (3 + f * 3.5) * u, .34 * Math.sin(Math.sqrt(f) * 3.1416)); } });
      // windows
      ws.forEach((w) => { const a = k.cl((p - w.on) * 60, 0, 1) * k.cl((w.off - p) * 60, 0, 1); if (!a) return; A(a * .92); g.fillStyle = w.c < .6 ? "#ffbe6e" : "#f59a5e"; R(w.x + .4 * u, w.y + .4 * u, 1.4 * u, 5.8 * u); R(w.x + 2.2 * u, w.y + .4 * u, 1.4 * u, 5.8 * u); });
      const hi = 1 - k.ease((p - .93) / .012), br = .93 + .07 * Math.sin(t * 1.3); puff("amber", hw.x, hw.y, 32 * u, 28 * u, hi * br * .62); puff("amber", hw.x + 2 * u, Y(hw.x) + 9 * u, 30 * u, 11 * u, hi * k.ease((p - .72) / .16) * .75); puff("amber", hw.x, Y(hw.x) - 6 * u, 15 * u, 17 * u, hi * k.ease((p - .72) / .16) * .45);
      if (hi > 0) { A(hi); g.fillStyle = "#ffe2a0"; g.beginPath(); g.arc(hw.x, hw.y - 2.8 * u, 3.1 * u, 3.1416, TAU); g.lineTo(hw.x + 3.1 * u, hw.y + 6 * u); g.lineTo(hw.x - 3.1 * u, hw.y + 6 * u); g.fill(); g.fillStyle = "#f2a254"; const s = Math.sin(t * .8) * .3 * u; poly(g, [hw.x - 3.1 * u, hw.y - 3 * u, hw.x - 1.2 * u, hw.y - 3 * u, hw.x - 1.9 * u + s, hw.y + 6 * u, hw.x - 3.1 * u, hw.y + 6 * u]); poly(g, [hw.x + 3.1 * u, hw.y - 3 * u, hw.x + 1.2 * u, hw.y - 3 * u, hw.x + 1.9 * u + s, hw.y + 6 * u, hw.x + 3.1 * u, hw.y + 6 * u]); g.fillStyle = "#3a2440"; R(hw.x - .4 * u, hw.y - 6 * u, .8 * u, 12 * u); }
      A(1); g.fillStyle = "#17122c"; R(hw.x - 5.5 * u, hw.y + 7 * u, 11 * u, 1.2 * u); for (let i = 0; i < 7; i++) R(hw.x + (-5 + i * 1.6) * u, hw.y + 3.6 * u, .5 * u, 3.6 * u); R(hw.x - 5.3 * u, hw.y + 3.2 * u, 10.6 * u, .7 * u);
      // lamps wake as he passes
      ls.forEach((l, i) => { const a = k.ease((mx - l.x + u) / (4 * u)) * (.95 + .05 * Math.sin(t * 2.1 + i * 2)); if (a <= 0) return; const y = l.y - 27.5 * u; puff("amber", l.x, y, 31 * u, 29 * u, a * .6); puff("amber", l.x, l.y + 6 * u, 34 * u, 8 * u, a * .62); A(a); g.fillStyle = "#fff0c4"; poly(g, [l.x - 1.2 * u, l.y - 25.4 * u, l.x - 2 * u, l.y - 29.6 * u, l.x + 2 * u, l.y - 29.6 * u, l.x + 1.2 * u, l.y - 25.4 * u]); });
      // leaves blown downhill, against him
      for (let i = 0; i < W / u / 60; i++) { const f = (i * .618 + t * (.012 + (i % 3) * .004) * 390 * u / W) % 1, x = W * (1.04 - f * 1.08), hop = Math.abs(Math.sin(t * 1.4 + i * 2)); A(.75); g.fillStyle = i % 2 ? "#d9825c" : "#a4566a"; g.beginPath(); g.ellipse(x, Y(x) + (10 + (i * 5) % 13 - hop * 5) * u, 1.3 * u, .6 * u, t * 2 + i, 0, TAU); g.fill(); }
      // piano, rope, man
      const D = 9.5 * u, py = Y(px) + D, my = Y(mx) + D, an = Math.atan2(my - py, mx - px), sh = lean(px, G, W, u), dark = "#0f0b20", side = k.cl((gx - mx) / (24 * u), -1, 1), night = k.ease((p - .15) / .6);
      A(.5 - p * .12); g.fillStyle = "#150e2c"; poly(g, [px - 8.5 * u, py, px + 8.5 * u, py, px + 9.5 * u + sh, py + 12 * u, px - 7.5 * u + sh, py + 12 * u]); poly(g, [mx - 2 * u, my, mx + 2 * u, my, mx + 2.5 * u + sh, my + 12 * u, mx - 1.5 * u + sh, my + 12 * u]); A(.6); g.beginPath(); g.ellipse(px, py + .3 * u, 10 * u, 1.5 * u, an, 0, TAU); g.fill();
      puff("amber", mx - 5 * u, my - 7 * u, 27 * u, 15 * u, night * .4);   // lit air behind them, so the dark shapes read at night
      A(1); g.save(); g.translate(px, py); g.rotate(an + heave * .01 * pull);
      g.fillStyle = dark; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * 6.6 * u, -.9 * u, 1.1 * u, 0, TAU); g.fill(); } g.fillStyle = k.mix("#2b1830", "#4a2838", night); R(-8 * u, -14 * u, 16 * u, 12.4 * u); g.fillStyle = k.mix("#3d2138", "#6b3a40", night); R(-6.8 * u, -12.6 * u, 6.2 * u, 4.2 * u); R(.6 * u, -12.6 * u, 6.2 * u, 4.2 * u); R(-6.6 * u, -4.9 * u, 13.2 * u, 2.4 * u); g.fillStyle = dark; R(-8.8 * u, -15 * u, 17.6 * u, 1.4 * u); R(-9 * u, -6.3 * u, 18 * u, 1.3 * u); R(-8.6 * u, -5.4 * u, 1.3 * u, 4 * u); R(7.3 * u, -5.4 * u, 1.3 * u, 4 * u);
      g.fillStyle = "#f3dfc6"; R(-7.4 * u, -7.7 * u, 14.8 * u, 1.5 * u); g.fillStyle = dark; for (let i = 0; i < 14; i++) if (i % 7 != 2 && i % 7 != 6) R((-6.7 + i * 1.04) * u, -7.7 * u, .5 * u, .9 * u);
      g.fillStyle = "#ffd09a"; A(.8 + night * .2); R(-8.8 * u, -15.1 * u, 17.6 * u, (.5 + night * .25) * u); R(-9 * u, -6.4 * u, 18 * u, .35 * u); for (const s of [-1, 1]) { A(Math.max(0, s * side) * .9); R(s < 0 ? -8.1 * u : 7.4 * u, -13.6 * u, .7 * u, 7.2 * u); R(s < 0 ? -8.7 * u : 8 * u, -5 * u, .6 * u, 3.6 * u); } A(1); g.restore();
      const L = .5 * pull, hipX = mx - 1.5 * u * pull, hipY = my - (6 + .25 * Math.cos(f * TAU) * pull) * u, sx = hipX + Math.sin(L) * 6 * u, sy = hipY - Math.cos(L) * 6 * u, fl = Math.sin(t * 3) * .5 * u;
      g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = "#f0c598"; g.lineWidth = .8 * u; const ex = px + 8 * u, ey = py - 9 * u + (my - py) * .3; g.beginPath(); g.moveTo(ex, ey); g.quadraticCurveTo((ex + sx) / 2, (ey + sy) / 2 + (.2 + rest * 10) * u, sx + rest * u, sy + (.6 + rest * 4) * u); g.stroke();
      const feet = [0, 1].map((s) => { const plant = n % 2 == s, at = plant ? n + .5 : n - .5 + 2 * k.ease(f), up = plant ? 0 : Math.sin(f * 3.1416) * 1.1 * u, fx = (x0 + at * S - 2.2 * u) * pull + (mx + (s ? .9 : -.9) * u) * rest; return [fx, Y(fx) + D - .6 * u - up, up]; });
      const man = (c) => {
        g.strokeStyle = g.fillStyle = c; g.lineWidth = 1.7 * u; for (const [fx, fy, up] of feet) { g.beginPath(); g.moveTo(hipX, hipY); g.lineTo((hipX + fx) / 2 + (.9 * pull) * u + up * .6, (hipY + fy) / 2); g.lineTo(fx, fy); g.lineTo(fx + 1.1 * u, fy); g.stroke(); }
        poly(g, [sx - 1.7 * u, sy + .1 * u, sx + 1.6 * u, sy + .3 * u, hipX + 1.7 * u, hipY + u, hipX - 2.4 * u - fl * pull, hipY + 1.8 * u]);
        g.lineWidth = 1.4 * u; g.beginPath(); g.moveTo(sx + .3 * u, sy + u); g.lineTo(sx + (2.4 * pull + .9) * u, sy + (2.8 + rest) * u); g.lineTo(sx + (1 + pull) * u, sy + (.9 + rest * 4.4) * u); g.stroke();
        g.beginPath(); g.arc(sx + (1.3 * pull + .1) * u, sy - 2 * u, 1.75 * u, 0, TAU); g.fill(); };
      g.save(); g.translate(side * .65 * u, -.5 * u); man(k.mix("#e8a27c", "#ffd296", night)); g.restore(); man(dark);   // the same shape twice: the lit one peeks out as a rim
      g.restore();
    } };
}
{ const mk = (w, h, r, f) => { const c = document.createElement("canvas"); c.width = Math.ceil(w * r); c.height = Math.ceil(h * r); const g = c.getContext("2d"); g.scale(r, r); f(g); return c; };
const T = Math.PI * 2, arch = (g, x, y, w, h, f) => { g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y - h + w / 2); g.arc(x, y - h + w / 2, w / 2, Math.PI, 0); g.lineTo(x + w / 2, y); g.fillStyle = f; g.fill(); };
const lin = (g, y0, y1, s) => { const q = g.createLinearGradient(0, y0, 0, y1); s.forEach((c, i) => q.addColorStop(i / (s.length - 1), c)); return q; };
const oval = (g, x, y, a, b, f) => { g.fillStyle = f; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, T); g.fill(); };
// desert plants, root at 0,0, about 24 tall, warm rim on the side of the hotel (right)
const plant = (g, kind) => { g.lineCap = "round"; g.lineJoin = "round"; const line = (c, w, d, o) => { g.strokeStyle = c; g.lineWidth = w; g.save(); g.translate(o || 0, 0); g.stroke(new Path2D(d)); g.restore(); }, r = skit(1).rng(kind * 77 + 5);
  oval(g, -4, .3, kind ? 9 : 7, 1.2, "rgba(4,6,16,.5)");
  if (kind === 0) { const a = "M0 0V-22", b = "M0 -9H-5.5V-16", c = "M0 -12H5V-19"; [["#c98a56", .55], ["#16243a", 0], ["#24384a", .3]].forEach((q, i) => { line(q[0], i > 1 ? .9 : 4, a, q[1]); line(q[0], i > 1 ? .6 : 2.8, b, q[1]); line(q[0], i > 1 ? .6 : 2.8, c, q[1]); }); }
  else if (kind === 1) for (let i = 0; i < 44; i++) { const a = -Math.PI * (.08 + .84 * r()), l = 4 + r() * 4.5; line(i < 30 ? "#17233a" : a > -1.4 ? "#a97a58" : "#2c3f54", i < 30 ? .9 : .35, "M" + (r() * 4 - 2) + " 0Q" + Math.cos(a) * l * .5 + " " + Math.sin(a) * l * .8 + " " + Math.cos(a) * l * 1.3 + " " + Math.sin(a) * l); }
  else for (let i = 0; i < 13; i++) { const n = (i * 5) % 13, a = -Math.PI * (.06 + .88 * n / 12), l = 9 + (n % 3), x = Math.cos(a) * l, y = Math.sin(a) * l * .95; g.fillStyle = i % 2 ? "#1b2b40" : "#14203a"; g.beginPath(); g.moveTo(-1, 0); g.quadraticCurveTo(x * .5 - 1.2, y * .5, x, y); g.quadraticCurveTo(x * .5 + 1.4, y * .5 + .8, 1, 0); g.fill(); if (n < 8) line("#b98459", .3, "M1 0Q" + (x * .5 + 1.2) + " " + (y * .5 + .6) + " " + x + " " + y); } };
const lamp = (g, x, y, r) => skit(1).glow(g, x, y, r, "#ffc873", .9);
const house = (g, n) => { const L = -12 * n - 5, wall = lin(g, -46, 0, ["#5f5f86", "#8d809a", "#c39c88", "#f0bd84"]), warm = lin(g, -15, 0, ["#8a4022", "#ee9a44", "#ffdf9c"]);
  const roof = (x, y, w) => { g.fillStyle = "#3b2437"; g.beginPath(); g.moveTo(x - 1.5, y); g.lineTo(x + 1, y - 3.6); g.lineTo(x + w - 1, y - 3.6); g.lineTo(x + w + 1.5, y); g.fill(); g.fillStyle = "#7a4648"; for (let i = 0; i < w; i += 1.7) g.fillRect(x + i, y - 3.4, .7, 3.2); g.fillStyle = "rgba(40,20,45,.45)"; g.fillRect(x, y, w, 1.3); };
  g.fillStyle = wall; g.fillRect(L + 12, -34, 12 * n - 16, 16); roof(L + 12, -33, 12 * n - 16);
  for (let i = 1; i < n; i++) { const x = -12 * i - 2.5; arch(g, x, -23.4, 4.6, 7, "#4f4364"); arch(g, x, -24, 3.2, 5.6, i % 4 === 2 ? "#3a3252" : "#ffc56e"); g.fillStyle = "#4b3148"; g.fillRect(x - .2, -29, .4, 5); }
  g.fillStyle = wall; g.fillRect(L, -20, -L, 20); roof(L, -19, -L);
  for (let i = 0; i < n; i++) { const x = -12 * i - 7.5; arch(g, x, 0, 9.4, 15.2, "#ffdfae"); arch(g, x, 0, 8.4, 14.6, "#6a3630"); arch(g, x + .5, 0, 7.4, 13.8, warm); if (i % 2) { arch(g, x + .6, -.4, 3.6, 8, "#7d3a22"); } else { g.fillStyle = "#b5602c"; g.fillRect(x - 1.2, -8.6, 3.4, 3.6); g.fillStyle = "#fff0c0"; g.fillRect(x - .8, -8.2, 2.6, 2.8); } lamp(g, x + .3, -11, 4); }
  let q = g.createRadialGradient(17, -3, 2, 17, -6, 26); q.addColorStop(0, "#ffe7ad"); q.addColorStop(.45, "#f2a552"); q.addColorStop(1, "#8c4631"); g.fillStyle = q; g.fillRect(0, -25, 34, 25); roof(0, -25, 34);   // courtyard wall, lit from below
  const bell = () => { g.beginPath(); g.moveTo(34, 0); g.lineTo(34, -29); g.quadraticCurveTo(40, -29.5, 40.3, -36); g.quadraticCurveTo(43.4, -36.5, 43.6, -41); g.quadraticCurveTo(44, -48.5, 50, -49); g.quadraticCurveTo(56, -48.5, 56.4, -41); g.quadraticCurveTo(56.6, -36.5, 59.7, -36); g.quadraticCurveTo(60, -29.5, 66, -29); g.lineTo(66, 0); };
  g.save(); g.translate(-2.6, 0); bell(); g.fillStyle = "#6e4a58"; g.fill(); g.restore(); bell(); g.fillStyle = wall; g.fill(); g.strokeStyle = "#cdb7b6"; g.lineWidth = .9; g.stroke();
  g.fillStyle = "rgba(70,45,80,.35)"; g.fillRect(34, -23, 32, .8); g.fillStyle = "#332a44"; g.fillRect(49.7, -53, .6, 4);
  arch(g, 50, -34, 7.4, 11, "#c9aeac"); arch(g, 50, -34, 6, 10, "#2a2444");[43, 57].forEach((x) => { arch(g, x, -25, 5, 7, "#c9aeac"); arch(g, x, -25, 3.8, 6.2, "#ffb85e"); });
  arch(g, 50, 0, 14, 19, "#ffdfae"); arch(g, 50, 0, 12, 17.8, "#5d2d2c"); arch(g, 50.4, 0, 10.4, 16.8, warm);[40, 60].forEach((x) => { lamp(g, x, -12, 8); g.fillStyle = "#fff0c4"; g.fillRect(x - .6, -13, 1.2, 2); });
  g.fillStyle = wall; g.fillRect(66, -12, 17, 12); g.fillStyle = "#cdb7b6"; g.fillRect(66, -12.6, 17.6, 1);[71, 78].forEach((x) => { arch(g, x, -2, 4, 7, "#f0a04c"); lamp(g, x, -4, 4); });
  g.fillStyle = "rgba(20,12,34,.5)"; g.fillRect(L - 3, -.3, 90 - L, 1); for (let i = -n; i < 7; i++) { const x = i < 0 ? i * 12 + 4.5 : 50; g.fillStyle = "rgba(255,196,110," + (i < 0 ? .4 : .08) + ")"; g.beginPath(); g.moveTo(x - 3.5, .3); g.lineTo(x + 3.5, .3); g.lineTo(x + 5, 4); g.lineTo(x - 7, 4); g.fill(); } };
const garden = (g, n) => { g.fillStyle = "#c98f66"; g.fillRect(0, -5, 13, 5); g.fillRect(21, -5, 13, 5); g.fillStyle = "#ffd9a0"; g.fillRect(-.3, -5.7, 13.8, .9); g.fillRect(20.5, -5.7, 13.6, .9);
  [[-12 * n - 12, .8, 0], [88, .66, 0], [94, .6, 2], [-12 * n - 4, .55, 2], [38, .42, 2], [63, .45, 2], [75, .5, 1], [30, .4, 2], [2, .5, 1], [-12 * n - 20, .7, 1]].forEach((a) => { g.save(); g.translate(a[0], 2); g.scale(a[1], a[1]); plant(g, a[2]); g.restore(); }); };
const car = (g) => { const P = (c, d) => { g.fillStyle = c; g.fill(new Path2D(d)); };
  P("#120c1c", "M17 -10L18 -13.5Q20 -14.6 21 -13L22 -9H30V-6H15Z"); P("#0d0a18", "M21.4 -9L21.8 -13Q23.4 -14.6 25.2 -13L27.5 -11.6L30 -12L30 -11.2L26.6 -10.4L26 -8Z"); g.save(); g.translate(24.3, -15.7); g.rotate(.16); oval(g, 0, 0, 1.45, 1.8, "#0d0a18"); g.restore(); P("#0d0a18", "M24.4 -17.6Q21.6 -17.7 20.2 -15.6Q22 -15.9 23.4 -14.6Z");
  g.strokeStyle = "#e5b98a"; g.lineWidth = .4; g.stroke(new Path2D("M25.8 -16.2Q26.1 -15 25.3 -14.2")); P("rgba(190,210,235,.22)", "M31.6 -10.4L28.6 -16.2L29.2 -16.4L33 -10.4Z"); g.strokeStyle = "#e9c69a"; g.lineWidth = .55; g.stroke(new Path2D("M32.6 -10.2L29 -16.4"));
  P(lin(g, -12, -2, ["#a8434a", "#7c2838", "#3a1428"]), "M.6 -4.2L.2 -8.6L-1.6 -12L6 -10.9L14 -11Q17 -12.2 18.4 -10L30 -10L32 -10.6Q42 -10.8 46.4 -9.2Q48.8 -8 48.6 -4.4L46 -2.6H3Z"); P("#241126", "M7 -11L10 -13.2Q15 -13.4 17.6 -10.6Z");
  g.strokeStyle = "#f3b98a"; g.lineWidth = .5; g.stroke(new Path2D("M32 -10.6Q42 -10.8 46.4 -9.2Q48 -8.4 48.5 -6")); g.strokeStyle = "#d8c3bd"; g.lineWidth = .45; g.stroke(new Path2D("M2 -7.4L30 -6.9L45 -6.6")); P("#c9b6b8", "M44.5 -4.6H49.4V-3H44.5ZM-.8 -4.6H4V-3H-.8Z"); g.strokeStyle = "rgba(20,8,20,.6)"; g.lineWidth = .3; g.stroke(new Path2D("M19 -9.8V-3.4M30.4 -9.8L31 -3.4")); oval(g, 10, -3.6, 4.9, 4.6, "#0d0a16"); oval(g, 39, -3.6, 4.9, 4.6, "#0d0a16"); P("#ff5a44", "M-.9 -10.4L.8 -10L.7 -7.8L0 -7.8Z"); oval(g, 47.4, -7.4, 1, 1.3, "#fff2cf"); };
const C = {}, get = (W, H, u, k) => { const id = W + "_" + H; if (C[id]) return C[id]; const o = C[id] = {}, n = o.n = W / u > 600 ? 11 : 5, D = 74 * u, G = o.G = 37 * u, Yh = o.Yh = H - 61 * u, cx = .6 * W, r = 2.4 * u; o.x = W * (n > 5 ? .785 : .745);   // o.x: the door, where the road ends
  o.pr = (X, Z) => { const s = D / (D + Z); return [cx + X * s, Yh + G * s, s]; };
  const pts = [[-.5, 24], [-.2, 24], [.1, 24], [.4, 24], [.62, 25.5], [.8, 31], [.865, 39], [.848, 44.5], [o.x / W * .62 + .848 * .38, 48.5], [o.x / W * .94 + .848 * .06, 52], [o.x / W, 56], [o.x / W, 58.8], [o.x / W, 59.4]].map((a) => { const s = (61 - a[1]) / 37; return [(a[0] * W - cx) / s, D * (1 / s - 1)]; }), fine = []; let l = 0;
  for (let i = 1; i < pts.length - 2; i++) for (let j = 0; j < 30; j++) { const f = j / 30, q = [0, 1].map((d) => { const a = pts[i - 1][d], b = pts[i][d], c = pts[i + 1][d], e = pts[i + 2][d]; return .5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - e) * f * f + (3 * b - a - 3 * c + e) * f * f * f); }); if (fine.length) { const z = fine[fine.length - 1]; l += Math.hypot(q[0] - z[0], q[1] - z[1]); } fine.push([q[0], q[1], l]); }
  o.L = l; o.at = (s, d) => { let a = 0, b = fine.length - 1; while (b - a > 1) { const m = (a + b) >> 1; fine[m][2] > s ? b = m : a = m; } const p = fine[a], q = fine[b], e = q[2] - p[2] || 1, f = k.cl((s - p[2]) / e, 0, 1); return o.pr(p[0] + (q[0] - p[0]) * f + (q[1] - p[1]) / e * d, p[1] + (q[1] - p[1]) * f - (q[0] - p[0]) / e * d); };
  o.V = 0; while (o.V < l && o.at(o.V, 0)[2] > .2) o.V += 4 * u;   // the part of the road where stripes and plants are drawn
  o.pool = mk(12 * n + 128, 26, r / 2, (g) => { g.translate(12 * n + 28, 0); const fan = (x, w, h, a) => { for (let j = 0; j < 4; j++) { const e = 1 + j * .35; g.fillStyle = lin(g, 0, h, ["rgba(255,186,96," + a + ")", "rgba(255,160,80," + a * .35 + ")", "rgba(255,140,70,0)"]); g.beginPath(); g.moveTo(x - w * .5, 0); g.lineTo(x + w * .5, 0); g.lineTo(x + w * e, h); g.lineTo(x - w * e, h); g.fill(); } }; for (let i = 0; i < n; i++) fan(-12 * i - 7.5, 7, 15, .15); fan(17, 30, 21, .15); fan(50, 10, 25, .22); fan(71, 4, 9, .12); fan(78, 4, 9, .12); });
  o.w = 12 * n + 128; o.ox = 12 * n + 28; const paint = (res) => [house, garden].map((f) => mk(o.w, 66, res, (g) => { g.translate(o.ox, 58); f(g, n); })); o.big = paint(r); o.small = paint(r / 3);
  o.car = mk(56, 22, r, (g) => { g.translate(3, 20); car(g); }); o.pl = [0, 1, 2].map((i) => mk(40, 32, r * 1.3, (g) => { g.translate(20, 29); plant(g, i); }));
  o.glow = mk(128, 128, 1, (g) => k.glow(g, 64, 64, 64, "#ffb45c", 1, false)); o.beam = mk(120, 30, 2, (g) => { const q = g.createRadialGradient(0, 10, 1, 0, 10, 118); q.addColorStop(0, "rgba(255,226,160,.7)"); q.addColorStop(.3, "rgba(255,214,140,.26)"); q.addColorStop(1, "rgba(255,200,120,0)"); g.fillStyle = q; for (let i = 0; i < 5; i++) { g.globalAlpha = .4; g.beginPath(); g.moveTo(0, 9); g.lineTo(120, 7 + i * 1.6); g.lineTo(120, 30 - i * 2); g.lineTo(0, 12); g.fill(); } });
  o.weed = mk(20, 20, r, (g) => { const q = k.rng(9); g.translate(10, 10); for (let i = 0; i < 26; i++) { g.strokeStyle = i % 3 ? "#5b4a52" : "#c08c60"; g.lineWidth = .4; g.beginPath(); g.ellipse(q() * 2 - 1, q() * 2 - 1, 3 + q() * 5, 2 + q() * 5, q() * 3, q() * 6, q() * 6 + 3); g.stroke(); } });
  const q = k.rng(41); o.it = Array.from({ length: Math.floor(o.V / (30 * u)) }, (_, i) => { const near = i % 3 === 0; return { s: (i + q() * .7) * 30 * u, d: near ? (19 + q() * 7) * u : -(15 + q() * 9) * u, k: near ? 1 + (q() > .6) : q() > .7 ? 0 : 1 + (q() > .6), z: near ? .7 + q() * .5 : .55 + q() * .45 }; });
  o.fd = Array.from({ length: Math.ceil(W / u / 48) }, (_, i) => ({ x: (i + q() * .6) * 48 * u, z: (70 + q() * 130) * u, k: q() > .45 ? 0 : 1, h: .8 + q() * .6 })); return o; };
SC["hotel"] = { cd: "eagles-hotel-california", song: /^hotel california/i, back(g, W, H, u, k) { const o = get(W, H, u, k), Y = o.Yh, r = k.rng(1976);
    k.sky(g, W, H, [[0, "#060a1a"], [.38, "#0d1631"], [.58, "#25305a"], [Y / H, "#54517c"], [1, "#54517c"]]);
    for (let i = 0; i < W / u * .9; i++) { const x = r() * W, y = Y * (.28 + .7 * r()), a = (.25 + r() * .7) * (1.05 - y / Y); g.fillStyle = k.col(r() > .8 ? "#ffe0b8" : "#dfe6ff", a); const s = (r() > .93 ? 1.3 : .7) * u; g.fillRect(x, y, s, s); }
    for (let i = 0; i < W / u * 2.6; i++) { const f = r(), x = W * (f * .62 - .04), y = Y * (1 - f * .62) + (r() + r() + r() - 1.5) * 17 * u; if (y < Y - 9 * u) { g.fillStyle = k.col("#cdd3ff", .1 + r() * .3); g.fillRect(x, y, .6 * u, .6 * u); } } for (let i = 0; i < 7; i++) k.glow(g, W * (.02 + i * .085), Y * (.94 - i * .085), 34 * u, "#7f86cc", .11);
    [["#454673", 13, 90, 3], ["#33365f", 8, 62, 8]].forEach((m) => { g.fillStyle = m[0]; g.beginPath(); g.moveTo(0, Y + 2); let x = -20 * u, q = k.rng(m[3]); while (x < W + 40 * u) { const h = q() * m[1] * u, w = (.4 + q()) * m[2] * u; g.lineTo(x, Y - 1.5 * u); g.lineTo(x + w * .16, Y - h * .55); g.lineTo(x + w * .22, Y - h); g.lineTo(x + w * .7, Y - h * .96); g.lineTo(x + w * .78, Y - h * .5); g.lineTo(x + w, Y - 1.5 * u); x += w * (1 + q() * .5); } g.lineTo(W, Y + 2); g.fill(); });
    let q = g.createLinearGradient(0, Y, 0, H); q.addColorStop(0, "#4b4769"); q.addColorStop(.25, "#3a3757"); q.addColorStop(.7, "#231f3b"); q.addColorStop(1, "#12101f"); g.fillStyle = q; g.fillRect(0, Y, W, H - Y);
    for (let i = 0; i < W / u * .5; i++) { const f = Math.pow(r(), 2), y = Y + (1 + f * 26) * u, w = (6 + r() * 26) * (.4 + f * 2) * u; g.fillStyle = k.col(r() > .5 ? "#6d6484" : "#1d1a34", .16); g.fillRect(r() * W - w / 2, y, w, (.4 + f) * u); }
    const side = (a, b, c) => { g.beginPath(); for (let s = 0; s <= o.L; s += 5 * u) { const v = o.at(s, a); g.lineTo(v[0], v[1]); } for (let s = o.L; s >= 0; s -= 5 * u) { const v = o.at(s, b); g.lineTo(v[0], v[1]); } g.closePath(); g.fillStyle = c; g.fill(); }; side(-14 * u, 15 * u, "rgba(108,92,116,.35)"); side(-11 * u, 11 * u, "#15142a"); side(-10 * u, -9.4 * u, "rgba(214,196,200,.4)"); side(9.6 * u, 10.2 * u, "rgba(214,196,200,.4)"); },
  move(g, W, H, u, k, t, p) { const o = get(W, H, u, k), e = k.cl(p, 0, 1), s = 1 / (1 + 3.2 * (1 - e)), S = s * u, yb = o.Yh + 10 * S, hx = o.x - 50 * S, X = hx + (39 - 6 * o.n) * S, V = 36.75 * u,   // even speed: distance shrinks steadily, size and ground line follow it; one stripe a beat
       add = (x, y, a, b, al) => { g.globalAlpha = k.cl(al, 0, 1); g.drawImage(o.glow, x - a, y - b, a * 2, b * 2); };
    for (let i = 0; i < 16; i++) { const x = ((i * .618 + .07) % 1) * W, y = o.Yh * (.5 + .36 * ((i * .37) % 1)); g.globalAlpha = .3 + .3 * Math.sin(t * (.7 + i % 5 * .23) + i * 2); g.fillStyle = "#eef0ff"; g.fillRect(x, y, 1.2 * u, 1.2 * u); }
    const br = 1 + .06 * Math.sin(t * 1.3) + .03 * Math.sin(t * 3.7); g.globalCompositeOperation = "lighter"; add(X, yb - 12 * S, (50 + 120 * s) * u, (26 + 46 * s) * u, .5 * br); add(X, yb + 3 * u, (60 + 130 * s) * u, (5 + 13 * s) * u, .5 * br); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
    // the hotel: far away the hot air bends it and mirrors it on the sand
    const im = s < .4 ? o.small : o.big, sh = k.cl(1 - e * 1.5, 0, 1), body = (c) => { if (!sh) return g.drawImage(c, hx - o.ox * S, yb - 58 * S, o.w * S, 66 * S); for (let i = 0; i < 11; i++) { const y = i * 6; g.drawImage(c, 0, y * c.height / 66, c.width, c.height / 11, hx - o.ox * S + Math.sin(t * 2.6 + i * 1.1) * .7 * u * sh, yb + (y - 58) * S, o.w * S, 6.3 * S); } };
    if (sh) { g.save(); g.translate(0, yb * 2); g.scale(1, -1); g.globalAlpha = .28 * sh; g.beginPath(); g.rect(0, yb - 30 * S, W, 30 * S); g.clip(); g.drawImage(im[0], hx - o.ox * S + Math.sin(t * 3.1) * u, yb - 58 * S, o.w * S, 66 * S); g.restore(); }
    g.globalCompositeOperation = "lighter"; g.globalAlpha = k.cl(.92 * br, 0, 1); for (let i = 0; i < 13; i++) g.drawImage(o.pool, 0, i * o.pool.height / 13, o.pool.width, o.pool.height / 13, hx - o.ox * S + Math.sin(t * 2.2 - i * .95) * (.25 + i * .07) * u, yb + i * 2 * S, o.w * S, 2 * S);   // window light on the sand, trembling in the heat
    g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; body(im[0]); const B = k.beat(t, 73.5);
    if (s > .3) { g.save(); g.translate(hx, yb); g.scale(S, S); const al = k.cl((s - .3) * 4, 0, 1); g.fillStyle = g.strokeStyle = "#5b2422"; g.lineCap = "round";   // three slow couples, only their shadows on the courtyard wall
      for (let i = 0; i < 3; i++) { const a = (t * 73.5 / 60 / 16 + i / 3) * T, m = Math.cos(a), z = .86 + .07 * Math.sin(a * .5 + i), x = 1.75 * m; g.save(); g.globalAlpha = al * .62; g.translate(6.8 + i * 10.2 + Math.sin(a * .5 + i * 2) * 1.1, -5); g.rotate(.05 * Math.sin((B.n % 2 + B.f) * Math.PI)); g.scale(z, z);
        g.beginPath(); g.arc(-x * .8, -14.6, 1.25, 0, T); g.moveTo(-x - 1.5, 0); g.lineTo(-x - 1.7, -11.6); g.quadraticCurveTo(-x, -13.6, -x + 1.7, -11.6); g.lineTo(-x + 1.5, 0); g.fill();
        g.beginPath(); g.arc(x * .75, -13, 1.15, 0, T); g.moveTo(x - 3, 0); g.quadraticCurveTo(x - 1, -5, x - 1.1, -7.4); g.lineTo(x - 1.4, -10.6); g.quadraticCurveTo(x, -12.2, x + 1.4, -10.6); g.lineTo(x + 1.1, -7.4); g.quadraticCurveTo(x + 1, -5, x + 3, 0); g.fill();
        g.lineWidth = .8; g.beginPath(); g.moveTo(-x, -11); g.quadraticCurveTo(1.2 * m, -10.2, 3.7 * m, -12.4); g.stroke(); g.restore(); }
      g.globalAlpha = al; g.save(); g.translate(50, -43); g.rotate(.22 * Math.sin(t * 73.5 / 60 * Math.PI / 2)); g.fillStyle = "#d9a066"; g.beginPath(); g.moveTo(-.6, 1); g.quadraticCurveTo(-1.6, 3, -2.2, 6); g.lineTo(2.2, 6); g.quadraticCurveTo(1.6, 3, .6, 1); g.fill(); g.restore();
      g.fillStyle = "#3a1720"; g.beginPath(); g.arc(50.6, -8.6, 1.15, 0, T); g.moveTo(49.2, -7); g.lineTo(52, -7); g.lineTo(53.2, 0); g.lineTo(48.6, 0); g.fill(); g.restore(); }
    g.globalAlpha = 1; body(im[1]);
    g.globalCompositeOperation = "lighter"; add(hx + 47.6 * S, yb - 6 * S, 5 * S, 5 * S, k.cl(s * 2 - .7, 0, .8) * (.85 + .15 * Math.sin(t * 9))); add(X, yb - 9 * S, 34 * u, 15 * u, (1 - e) * .75 * br); add(hx + 17 * S, yb - 9 * S, 34 * S, 20 * S, .32 * br); g.globalCompositeOperation = "source-over";
    g.fillStyle = "#e8c27a"; const gap = 30 * u, cx = W * (o.n > 5 ? .24 : .2), cy = o.Yh + o.G;
    for (let q = gap - (t * V) % gap - gap; q < o.V; q += gap) { const a = o.at(q, -.6 * u), b = o.at(q + 11 * u, -.6 * u), c = o.at(q + 11 * u, .8 * u), d = o.at(q, .8 * u); if (q < 0) continue; g.globalAlpha = k.cl((a[2] - .21) * 5, 0, .7); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(c[0], c[1]); g.lineTo(d[0], d[1]); g.fill(); }
    const pl = (i, x, y, z, a) => { g.globalAlpha = k.cl(a, 0, 1); g.drawImage(o.pl[i], x - 20 * z, y - 29 * z, 40 * z, 32 * z); }, span = W + 90 * u;
    o.fd.forEach((f) => { const c = o.pr(0, f.z)[2], y = o.Yh + o.G * c, x = (((f.x - t * V * c) % span) + span) % span - 30 * u; const far = o.x - (12 * o.n + 62) * u - x; if (far > 0) pl(f.k, x, y, f.h * c * u, far / (45 * u)); });
    const near = []; o.it.forEach((f) => { const q = (((f.s - t * V) % o.V) + o.V) % o.V, v = o.at(q, f.d); if (v[2] < .27 || v[0] < -30 * u) return; const a = [f.k, v[0], v[1], f.z * v[2] * u, (v[2] - .27) * 7]; f.d > 0 ? near.push(a) : pl(...a); });
    g.globalAlpha = 1; const bob = Math.sin(t * 5.1) * .22 + Math.sin(t * 2.3) * .2; g.save(); g.translate(cx, cy + 3 * u); g.scale(u, u); oval(g, 21, 1, 29, 2.2, "rgba(3,4,12,.6)"); g.globalCompositeOperation = "lighter"; g.drawImage(o.beam, 47, -17 + bob, 120, 30); g.globalCompositeOperation = "source-over";
    for (let i = 0; i < 6; i++) { const f = (t * .45 + i / 6) % 1; oval(g, -4 - f * 38, -1.5 - f * 4, 3 + f * 8, 1.2 + f * 3, k.col("#8d7f98", .16 * (1 - f) * Math.min(1, f * 6))); }
    g.drawImage(o.car, -3, -20 + bob, 56, 22);[10, 39].forEach((x) => { oval(g, x, -3.5, 3.9, 3.9, "#090812"); oval(g, x, -3.5, 2.3, 2.3, "#cdbcc0"); oval(g, x, -3.5, 1.5, 1.5, "#4c3f55"); g.strokeStyle = "#e9d6c8"; g.lineWidth = .4; const a = t * V / u / 3.9; g.beginPath(); for (let j = 0; j < 3; j++) { const b = a + j * T / 6, c = Math.cos(b) * 2.1, d = Math.sin(b) * 2.1; g.moveTo(x - c, -3.5 - d); g.lineTo(x + c, -3.5 + d); } g.stroke(); });
    g.globalCompositeOperation = "lighter"; add(47.6, -7.4 + bob, 9, 9, .7); g.restore(); g.globalAlpha = 1; near.forEach((a) => pl(...a));
    const wx = W + 20 * u - (t * 60 * u + W * .4) % (W + 520 * u), hop = Math.abs(Math.sin(t * 2.4)) * 5 * u, wy = H - 15 * u; g.globalAlpha = 1; oval(g, wx - 2 * u, wy + 5 * u, 6 * u, 1.1 * u, "rgba(3,4,12,.45)"); g.save(); g.translate(wx, wy - hop); g.rotate(-t * 2.4); g.drawImage(o.weed, -7 * u, -7 * u, 14 * u, 14 * u); g.restore(); } }; }
{
  // local space: x 0 is the middle of the pair, y is minus the height above the bottom edge, 1 = u
  const S = {}, FL = 44, PT = 40, GAP = 17, PITCH = 84, HAND = 34;
  const enter = (g, W, H, u) => { const cx = Math.round(W * .34); g.save(); g.translate(cx, H); g.scale(u, u); return [-cx / u, (W - cx) / u]; };
  const poly = (g, a, c) => { g.fillStyle = c; g.beginPath(); a.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fill(); };
  const ell = (g, x, y, a, b, c, r) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, r || 0, 0, 7); g.fill(); };
  const blob = (g, a, c) => { const n = a.length, m = (i) => [(a[i % n][0] + a[(i + 1) % n][0]) / 2, (a[i % n][1] + a[(i + 1) % n][1]) / 2]; g.fillStyle = c; g.beginPath(); g.moveTo(...m(0)); for (let i = 1; i <= n; i++) g.quadraticCurveTo(a[i % n][0], a[i % n][1], ...m(i)); g.fill(); };
  const line = (g, a, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); a.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.stroke(); };
  const arch = (g, x, w, y0, y1) => { g.beginPath(); g.moveTo(x - w, y0); g.lineTo(x - w, y1 + w); g.arc(x, y1 + w, w, Math.PI, 0); g.lineTo(x + w, y0); g.closePath(); };
  const GOWN = [[2.4, 32], [3.2, 27], [6, 16], [8.4, 5], [9.2, 0], [9, -.3], [-12.6, -.3], [-13, 0], [-11, 6], [-7.4, 17], [-3.8, 27], [-2.6, 32]], BOD = [[2, 30], [3.4, 35], [4.4, 39], [2.2, 42.4], [-2, 42.6], [-3.6, 40], [-2.8, 35], [-2.4, 30]],
    COAT = [[3, 43.6], [4.8, 39], [4.2, 31], [4, 23], [1.6, 21.6], [-2, 21], [-3.6, 9], [-6.6, 9], [-6, 22], [-4.2, 32], [-5.6, 40], [-3, 44]], HF = [[3, 49.9], [1, 51.9], [-2.4, 51.1], [-3.6, 47.1], [-2, 43.9], [-1, 47.1], [.8, 49.3]], HM = [[3.6, 50.9], [1.2, 53.3], [-2.4, 52.5], [-3.2, 48.5], [-2.2, 45.7], [-1.2, 48.5], [1, 50.5]];
  // a faceless wax figure that can bow like a warm candle; s: side it faces, L: how far the head has bowed, F(part) gives the paint
  const fig = (g, lady, s, L, r, F) => {
    const q = (x, h) => [s * (x + L * Math.pow(Math.max(0, h) / 52, 1.7)), -h], M = (a) => a.map((v) => q(v[0], v[1])), tilt = s * L * .022;
    g.lineCap = g.lineJoin = "round";
    if (lady) { blob(g, M(GOWN), F("gown")); blob(g, M(BOD), F("gown")); }
    else { line(g, M([[-1.5, 23], [-2.3, 12], [-2.6, 1.4]]), 3.4, F("leg")); line(g, M([[1.5, 23], [2.2, 12], [2, 1.4]]), 3.4, F("leg")); line(g, M([[-3.2, .7], [-.8, .7]]), 1.6, F("leg")); line(g, M([[1.4, .7], [4.2, .7]]), 1.6, F("leg")); blob(g, M(COAT), F("coat")); poly(g, M([[2.6, 43.4], [4.3, 38.6], [4, 32], [1.6, 42]]), F("shirt")); }
    const d = lady ? 0 : 1.3, c = q(.8, 47.1 + d);
    line(g, M([[0, 42], [.3, 46]]), 2.3, F("skin")); ell(g, c[0], c[1], 2.8, 3.6, F("skin"), tilt);
    blob(g, M(lady ? HF : HM), F("hair")); if (lady) { const b = q(-3.4, 49.5); ell(g, b[0], b[1], 2, 1.9, F("hair")); }
    const a = q(.4, 40.2 + d * .5), e0 = q(3.4, 27), hx = e0[0] + (s * (GAP - .3) - e0[0]) * r, hy = e0[1] + (-HAND - e0[1]) * r, dx = hx - a[0], dy = hy - a[1], D = Math.hypot(dx, dy), o = Math.sqrt(Math.max(0, 50 - D * D / 4)) * s, ex = (a[0] + hx) / 2 - dy / D * o * -1, ey = (a[1] + hy) / 2 + Math.abs(o * dx / D);
    line(g, [a, [ex, ey], [hx, hy]], lady ? 1.9 : 2.7, F(lady ? "skin" : "sleeve")); if (lady) ell(g, a[0], a[1] + .6, 2.4, 2.5, F("gown")); ell(g, hx, hy, 1.25, 1.1, F("skin"));
  };
  const plinth = (g, k, x, y, w, h, a, b) => {
    poly(g, [[x - w, y], [x + w, y], [x + w - 16, y + 9], [x - w - 20, y + 9]], "rgba(3,5,16,.42)"); ell(g, x - 1, y + .4, w + 3, 1.7, "rgba(2,4,12,.7)");
    const v = g.createLinearGradient(0, y, 0, y + h * .9); v.addColorStop(0, "rgba(128,152,212,.3)"); v.addColorStop(1, "rgba(128,152,212,0)"); g.fillStyle = v; g.fillRect(x - w + 1, y + .8, w * 2 - 2, h * .9);
    poly(g, [[x - w - 1, y - h], [x + w + 1, y - h], [x + w - 2.4, y - h - 2.4], [x - w + 2.4, y - h - 2.4]], b); poly(g, [[x - w - 1, y - h], [x + w + 1, y - h], [x + w - 2.4, y - h - 2.4], [x - w + 2.4, y - h - 2.4]], "rgba(190,210,250,.22)");
    const q = g.createLinearGradient(x - w, 0, x + w, 0); q.addColorStop(0, a); q.addColorStop(1, b);
    g.fillStyle = q; g.fillRect(x - w + 1, y - h, w * 2 - 2, h); g.fillRect(x - w - .6, y - 2.4, w * 2 + 1.2, 2.4); g.fillRect(x - w - 1, y - h, w * 2 + 2, 2);
    g.fillStyle = k.col("#dce8ff", .42); g.fillRect(x - w - 1, y - h, w * 2 + 2, .6); g.fillStyle = "rgba(4,6,18,.4)"; g.fillRect(x - w + 1, y - h + 2, w * 2 - 2, .8);
    g.strokeStyle = "rgba(6,9,26,.35)"; g.lineWidth = .6; g.strokeRect(x - w + 4, y - h + 4.6, w * 2 - 8, h - 9);
  };
  const ropes = (g, k, x, y, z, w, n, sw) => { // brass posts and velvet
    const X = (i) => x + (i - (n - 1) / 2) * 32 * z;
    for (let i = 0; i < n; i++) { ell(g, X(i) - 2 * z, y + .5, 5 * z, 1.2 * z, "rgba(2,3,10,.6)"); ell(g, X(i), y, 3.4 * z, 1.1 * z, k.mix("#5a4a4a", "#a8713c", w)); g.fillStyle = k.mix("#6d6470", "#b57f42", w); g.fillRect(X(i) - .8 * z, y - 16 * z, 1.6 * z, 16 * z); g.fillStyle = k.mix("#c3cbe0", "#ffe2a6", w); g.fillRect(X(i) + .2 * z, y - 16 * z, .6 * z, 15 * z); }
    for (let i = 0; i < n - 1; i++) for (const [c, lw, o] of [["#2c0a1c", 2.8, .5], [k.mix("#6e1d36", "#a12a38", w), 2, 0], [k.mix("#a8597a", "#f08a6a", w, .7), .5, -.5]]) { g.strokeStyle = c; g.lineWidth = lw * z; g.beginPath(); g.moveTo(X(i), y + (o - 14.6) * z); g.quadraticCurveTo(X(i) + 16 * z + sw, y + (o - 2.6) * z, X(i + 1), y + (o - 14.6) * z); g.stroke(); }
    for (let i = 0; i < n; i++) ell(g, X(i), y - 16.6 * z, 1.8 * z, 1.7 * z, k.mix("#a59aa0", "#f0bd74", w));
  };
  const still = (k) => { const c = { gown: "#5b6896", coat: "#4d5a8a", leg: "#465280", shirt: "#8494c0", skin: "#8a9ac6", hair: "#4a5684", sleeve: "#5a6798" }; return (n) => c[n]; };
  const glass = (g, k, x, y, n) => {
    plinth(g, k, x, y, 13, 11, "#1a1c36", "#3a4268"); const b = y - 11; g.fillStyle = "rgba(10,14,36,.35)"; g.fillRect(x - 12, b - 30, 24, 30);
    g.lineCap = "round";
    if (n % 3 === 0) { // model ship
      poly(g, [[x - 9, b - 6.6], [x + 9.6, b - 7.4], [x + 6.4, b - 2.6], [x - 6.6, b - 2.6]], "#2b2138"); line(g, [[x - 8.6, b - 6], [x + 9, b - 6.8]], .6, "#a58a78"); line(g, [[x - 4, b - 1], [x - 4, b - 3]], 1, "#7c6a68"); line(g, [[x + 4, b - 1], [x + 4, b - 3]], 1, "#7c6a68"); line(g, [[x + 9, b - 7], [x + 11, b - 10]], .6, "#4a3a48");
      [[-5, 19], [.4, 24], [5.6, 18]].forEach(([m, h]) => { line(g, [[x + m, b - 6], [x + m, b - h - 1]], .7, "#3a2c40"); for (let j = 0; j < 3; j++) { const v = 8 + j * (h - 8) / 3, w = 2.8 - j * .5, e = (h - 8) / 3 - .8; poly(g, [[x + m - w, b - v], [x + m + w, b - v], [x + m + w * .8 + .6, b - v - e], [x + m - w * .8 + .6, b - v - e]], j % 2 ? "#aebbdc" : "#c6d0ea"); } });
    } else if (n % 3 === 1) { // tall vase
      blob(g, [[x - 2.6, b - 1], [x + 2.6, b - 1], [x + 3, b - 4], [x + 6.6, b - 11], [x + 6, b - 17], [x + 2, b - 20], [x + 2.6, b - 24], [x - 2.6, b - 24], [x - 2, b - 20], [x - 6, b - 17], [x - 6.6, b - 11], [x - 3, b - 4]], "#5f74a8"); g.save(); g.globalAlpha = .8; line(g, [[x - 5, b - 15.6], [x + 5, b - 15.6]], .7, "#cfdcf6"); line(g, [[x - 5.2, b - 9.6], [x + 5.2, b - 9.6]], .7, "#cfdcf6"); for (let i = -2; i < 3; i++) ell(g, x + i * 2.1, b - 12.6, .8, 1.5, "#cfdcf6"); line(g, [[x + 4.4, b - 16], [x + 5, b - 11], [x + 3, b - 6]], .8, "#eef4ff"); g.restore();
    } else { // brass sphere of rings
      line(g, [[x, b - 1], [x, b - 6]], 1.4, "#8d7a68"); line(g, [[x - 4, b - .8], [x + 4, b - .8]], 1.4, "#8d7a68"); g.lineWidth = .9; [[9, 9, 0], [9, 3, .4], [3, 9, .4], [9, 5, -.6]].forEach(([a, c, r], i) => { g.strokeStyle = i ? "#a58e74" : "#d2bd98"; g.beginPath(); g.ellipse(x, b - 15, a, c, r, 0, 7); g.stroke(); }); ell(g, x, b - 15, 2.2, 2.2, "#c6d0ea");
    }
    g.fillStyle = "rgba(190,214,255,.07)"; g.fillRect(x - 12, b - 30, 24, 30); poly(g, [[x + 2, b - 30], [x + 8, b - 30], [x - 5, b], [x - 11, b]], "rgba(220,234,255,.09)"); poly(g, [[x + 10, b - 30], [x + 12, b - 30], [x + 12, b - 22], [x + 1, b], [x - 2, b]], "rgba(220,234,255,.07)");
    g.strokeStyle = "rgba(200,220,255,.5)"; g.lineWidth = .6; g.strokeRect(x - 12, b - 30, 24, 30); g.fillStyle = "#4b5480"; g.fillRect(x - 12.6, b - 31, 25.2, 1.4); line(g, [[x + 12, b - 29], [x + 12, b]], .9, "rgba(230,240,255,.75)");
  };
  const isDoor = (i) => (i + 98) % 5 === 0; // bays 2, 7, -3: an arch into the next room
  const door = (g, k, x) => {
    const w = 21, far = (d, y) => [x + d * .54, -62 + (y + 62) * .54]; arch(g, x, w + 4.4, -44, -112.4); g.fillStyle = "#35427a"; g.fill(); arch(g, x, w + 3.6, -44, -111.6); g.fillStyle = "#222b58"; g.fill(); arch(g, x, w + .8, -44, -108.8); g.fillStyle = "#6d86c4"; g.fill(); arch(g, x, w, -44, -108); g.save(); g.clip();
    const a = g.createLinearGradient(0, -108, 0, -50); a.addColorStop(0, "#1d2958"); a.addColorStop(1, "#3f5796"); g.fillStyle = a; g.fillRect(x - w, -110, w * 2, 66);
    const A = [x - w, -44], B = [x + w, -44], C = far(w, -44), D = far(-w, -44), E = far(w, -118), F = far(-w, -118);
    poly(g, [A, D, F, [x - w, -118]], "#1b2652"); poly(g, [B, C, E, [x + w, -118]], "#2f4180"); const f = g.createLinearGradient(0, -53, 0, -44); f.addColorStop(0, "#6a88c4"); f.addColorStop(1, "#33467f"); poly(g, [A, B, C, D], "#33467f"); poly(g, [A, B, C, D], f);
    poly(g, [[x + 14, -89.6], [x + 18.4, -96], [x + 18.4, -53], [x + 14, -56]], "#7f9fd8"); poly(g, [[x + 15.8, -92], [x + 16.4, -93], [x + 16.4, -54], [x + 15.8, -55]], "#2f4180"); poly(g, [[x - 14, -78], [x - 18, -82], [x - 18, -64], [x - 14, -64.6]], "#6b5a5c"); poly(g, [[x - 14.6, -76.6], [x - 17.4, -79.6], [x - 17.4, -65.4], [x - 14.6, -65.8]], "#2b3764");
    k.glow(g, x, -72, 24, "#8db2f4", .5); arch(g, x, 8, -57, -87); g.fillStyle = "#26356c"; g.fill(); arch(g, x, 7, -57.6, -86); g.fillStyle = "#b9d2f8"; g.fill(); g.fillStyle = "#3b5190"; g.fillRect(x - .4, -86, .8, 29); for (let j = 0; j < 3; j++) g.fillRect(x - 7, -64 - j * 6.4, 14, .6);
    poly(g, [[x - 6, -51.6], [x + 6, -51.6], [x + 4, -44], [x - 12, -44]], "rgba(200,221,255,.35)");
    ell(g, x - 3, -47.6, 6, .8, "rgba(12,18,48,.5)"); g.fillStyle = "#27346a"; g.fillRect(x - 7, -53, 8, 5.2); g.fillStyle = "#7f98d2"; g.fillRect(x - 7.4, -53.4, 8.8, .7); g.save(); g.translate(x - 3, -53.4); g.scale(.44, .44); fig(g, true, 1, 1, 0, () => "#1f2b5c"); g.restore();
    g.fillStyle = "rgba(120,155,222,.1)"; g.fillRect(x - w, -110, w * 2, 66); poly(g, [[x - w, -44], [x - w + 2.4, -45.4], [x - w + 2.4, -112], [x - w, -112]], "rgba(8,12,36,.55)"); g.restore();
    for (const e of [-1, 1]) { g.fillStyle = "#2c3768"; g.fillRect(x + e * 23.3 - 2.8, -49, 5.6, 5.4); g.fillStyle = "#6d82bd"; g.fillRect(x + e * 23.3 - 2.8, -49, 5.6, .6); g.fillStyle = "#3d4b84"; g.fillRect(x + e * 23.3 - 2.8, -88.6, 5.6, 1.8); }
    const q = g.createLinearGradient(0, -44, 0, -16); q.addColorStop(0, k.col("#a9c6ff", .34)); q.addColorStop(1, k.col("#a9c6ff", 0)); poly(g, [[x - 21, -43.6], [x + 21, -43.6], [x + 27, -16], [x - 33, -16]], q);
  };
  const mirror = (g, x0, x1, y0, h, al) => { // the wall seen again in the polished marble, paler as it comes nearer
    const m = g.getTransform(), cv = g.canvas, X = Math.max(0, m.a * x0 + m.e), w = Math.min(cv.width, m.a * x1 + m.e) - X, d = 1 / Math.max(.5, m.d), Y0 = Math.floor(m.d * (y0 - (h + d) * 1.5) + m.f) - 1, n = document.createElement("canvas"); n.width = Math.max(1, Math.ceil(w)); n.height = Math.ceil(m.d * h * 1.5) + 6; n.getContext("2d").drawImage(cv, -X, -Y0); g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
    for (let i = 0; i < h; i += d) { g.globalAlpha = al * (1 - i / h); const yy = Math.round(m.d * (y0 + i) + m.f), y2 = Math.round(m.d * (y0 + i + d) + m.f), sy = Math.round(m.d * (y0 - (i + d) * 1.5) + m.f); if (y2 > yy) g.drawImage(n, 0, sy - Y0, n.width, y2 - yy, X, yy, n.width, y2 - yy); } g.restore(); };
  const light = (u, k) => { // one window of moonlight: shaft in the air and patch on the floor, drawn once
    const key = "l" + u; if (S[key]) return S[key]; const c = document.createElement("canvas"), z = u * 2; c.width = 150 * z; c.height = 112 * z; const g = c.getContext("2d"); g.scale(z, z); g.translate(112, 112);
    const q = g.createLinearGradient(0, -106, 0, -16); q.addColorStop(0, k.col("#a9c6ff", .2)); q.addColorStop(.6, k.col("#a9c6ff", .1)); q.addColorStop(1, k.col("#a9c6ff", .02));
    for (const e of [0, 2.5, 5]) poly(g, [[-18 + e, -98], [18 - e, -98], [18 - e, -58], [-28 - e, -17], [-82 + e, -17], [-18 + e, -58]], (g.globalAlpha = .4, q)); g.globalAlpha = 1;
    const X = (a, f) => -10 + a * 17 - f * 42 + a * f * 9; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { const a = -1 + i * .667 + .05, b = a + .567, y = (f) => -40 + f * 23, f = j / 4 + .02, e = f + .2; poly(g, [[X(a, f), y(f)], [X(b, f), y(f)], [X(b, e), y(e)], [X(a, e), y(e)]], k.col("#b4ceff", .24 - .1 * f)); }
    return S[key] = c; };

  SC["instant-crush"] = { cd: "daft-punk-random-access-memories", song: /^instant crush/i,
    back(g, W, H, u, k) {
      k.sky(g, W, H, [[0, "#070a1c"], [.45, "#10173a"], [.76, "#1a2249"], [1, "#0b0f26"]]); const [x0, x1] = enter(g, W, H, u), rnd = k.rng(8), i0 = Math.floor(x0 / PITCH), i1 = Math.ceil(x1 / PITCH);
      // polished floor
      const f = g.createLinearGradient(0, -FL, 0, 0); f.addColorStop(0, "#2b3563"); f.addColorStop(.5, "#1b2247"); f.addColorStop(1, "#0a0d22"); g.fillStyle = f; g.fillRect(x0, -FL, x1 - x0, FL);
      const mid = (x0 + x1) / 2, V = (z) => -62 + 62 / z, n = Math.ceil((x1 - x0) / 2 * 3.5 / 30); for (let r = 0; r < 8; r++) { const a = 1 + r * .305, b = a + .305; for (let c = -n; c < n; c++) if ((c + r) & 1) poly(g, [[mid + c * 30 / a, V(a)], [mid + (c + 1) * 30 / a, V(a)], [mid + (c + 1) * 30 / b, V(b)], [mid + c * 30 / b, V(b)]], "rgba(5,8,26,.34)"); }
      for (let i = i0; i <= i1; i++) { const x = i * PITCH, p = x + PITCH / 2, w = 20;
        k.glow(g, x, -84, 46, "#4a69b4", .3); if (!isDoor(i)) {
        // tall arched window: night park behind small panes
        arch(g, x, w + 3, -55, -112); g.fillStyle = "#303b6c"; g.fill(); arch(g, x, w + 1.4, -55, -110.6); g.fillStyle = "#121838"; g.fill(); arch(g, x, w, -56, -109); g.save(); g.clip();
        const s = g.createLinearGradient(x + 8, -108, x - 6, -56); s.addColorStop(0, "#32518f"); s.addColorStop(.6, "#6489c6"); s.addColorStop(1, "#9dbde8"); g.fillStyle = s; g.fillRect(x - w, -112, w * 2, 60);
        for (let j = 0; j < 7; j++) ell(g, x - w + rnd() * w * 2, -80 - rnd() * 26, .45, .45, "rgba(240,246,255,.8)"); for (let j = 0; j < 3; j++) ell(g, x - 14 + rnd() * 28, -72 - rnd() * 18, 12 + rnd() * 8, 1.2 + rnd(), "rgba(200,220,250,.16)");
        for (let j = 0; j < 9; j++) { const tx = x - w + j * 5 + rnd() * 3, th = 5 + rnd() * 7; ell(g, tx, -56 - th * .5, 3 + rnd() * 2, th * .7, j % 2 ? "#3a5488" : "#2e4474"); } g.restore();
        g.fillStyle = "#1a2248"; for (const a of [-.333, .333]) g.fillRect(x + a * w - .7, -108, 1.4, 52); for (let j = 0; j < 4; j++) g.fillRect(x - w, -67 - j * 11, w * 2, j === 2 ? 1.8 : 1.1);
        g.fillStyle = "#46548c"; g.fillRect(x - w - 5, -56, w * 2 + 10, 2.2); g.fillStyle = "#93aee0"; g.fillRect(x - w - 5, -56, w * 2 + 10, .6); g.fillStyle = "rgba(4,6,20,.4)"; g.fillRect(x - w - 4, -53.8, w * 2 + 8, 1.2); if (!i) { const o = g.createLinearGradient(0, -109, 0, -56); o.addColorStop(0, "rgba(16,24,64,.2)"); o.addColorStop(1, "rgba(16,24,64,.52)"); arch(g, x, w, -56, -109); g.fillStyle = o; g.fill(); } }
        // pier with a small dark landscape in a gilt frame
        const up = (c, a, b) => { const o = g.createLinearGradient(0, -128, 0, -84); o.addColorStop(0, k.col(c, 0)); o.addColorStop(1, k.col(c, 1)); g.fillStyle = o; g.fillRect(a, -128, b, 74); }; up("#151c40", p - 17, 34); up("#26305c", p - 17, .8); up("#0c1230", p + 16.2, .8);
        g.fillStyle = "rgba(3,5,16,.5)"; g.fillRect(p - 11.4, -90, 21, 27); g.fillStyle = "#7c6655"; g.fillRect(p - 10, -91, 20, 26); g.fillStyle = "#b99a72"; g.fillRect(p - 10, -91, 20, .8); g.fillRect(p - 10, -91, .8, 26); g.fillStyle = "#3b3142"; g.fillRect(p - 8, -89, 16, 22); g.save(); g.beginPath(); g.rect(p - 7.4, -88.4, 14.8, 20.8); g.clip();
        g.fillStyle = ["#33406c", "#3d3a62", "#2c4664"][(i + 9) % 3]; g.fillRect(p - 8, -89, 16, 22); const T = (i + 9) % 3; if (T === 0) ell(g, p + 3, -82, 1.7, 1.7, "#a7b4d6"); if (T === 1) { g.fillStyle = "#59608c"; g.fillRect(p - 8, -78, 16, .7); g.fillStyle = "#2a2f56"; g.fillRect(p - 8, -77.4, 16, 11); poly(g, [[p - 1, -85], [p - 1, -77], [p + 4, -77]], "#b3b9d6"); poly(g, [[p - 4, -76.4], [p + 5, -76.4], [p + 3, -74.6], [p - 2.6, -74.6]], "#171b3a"); } else { ell(g, p - 5, -68, 9, 7, "#232c50"); ell(g, p + 6, -67, 9, 5, "#1a2142"); if (T) { g.fillStyle = "#141a38"; g.fillRect(p + 2.6, -78, .9, 9); ell(g, p + 3, -79, 3.4, 4.4, "#1b2547"); } } g.restore();
      }
      // dado, panels and skirting
      g.fillStyle = "#141a3c"; g.fillRect(x0, -53, x1 - x0, 9); g.fillStyle = "#33406f"; g.fillRect(x0, -53.4, x1 - x0, .8); for (let x = i0 * PITCH; x < x1; x += 21) { g.strokeStyle = "#222b56"; g.lineWidth = .6; g.strokeRect(x + 2, -51, 17, 4.4); } g.fillStyle = "#0b1029"; g.fillRect(x0, -45.4, x1 - x0, 1.6); g.fillStyle = "rgba(150,180,235,.25)"; g.fillRect(x0, -43.8, x1 - x0, .5);
      for (let i = i0; i <= i1; i++) if (isDoor(i)) door(g, k, i * PITCH);
      mirror(g, x0, x1, -43.4, 32, .42);
      g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = .5; for (let i = i0; i <= i1 + 1; i++) if (!isDoor(i)) g.drawImage(light(u, k), i * PITCH - 112, -112, 150, 112); g.restore();
      // the rest of the collection, each before its own window
      for (let i = i0; i <= i1; i++) if (i && !isDoor(i)) { const x = i * PITCH, y = -33; if (i & 1) glass(g, k, x, y, (i + 11) >> 1); else { plinth(g, k, x, y, 11, 11, "#1a1c36", "#3a4268"); const l = (i & 2) > 0; for (const [d, F] of [[.8, () => "#a9c2f0"], [0, still(k)]]) { g.save(); g.translate(x + d, y - 11); g.scale(.78, .78); fig(g, l, -1, 0, 0, F); g.restore(); } ropes(g, k, x, y + 7, .7, 0, 2, 0); } }
      for (const s of [-1, 1]) plinth(g, k, s * GAP, -26, 13, 14, "#333b68", "#7686b8"); for (const s of [-1, 1]) { g.fillStyle = "#b08a5c"; g.fillRect(s * GAP - 3.4, -35.4, 6.8, 2.6); g.fillStyle = "#e6c890"; g.fillRect(s * GAP - 3.4, -35.4, 6.8, .5); }
      // near pillars frame the hall
      for (const [a, s] of [[x0, 1], [x1, -1]]) { const w = 15, X = (d) => a + s * d; for (let j = 0; j < 6; j++) { g.fillStyle = k.mix("#050817", s > 0 ? "#1b2450" : "#0d1330", s > 0 ? j / 6 : .8 - j / 8); g.fillRect(Math.min(X(j * 2.5), X(j * 2.5 + 2.6)), -H / u, 2.6, H / u - 12); g.fillStyle = "rgba(2,3,12,.5)"; g.fillRect(X(j * 2.5), -H / u, .7, H / u - 12); } g.fillStyle = "#0a0f28"; g.fillRect(Math.min(a, X(w + 2)), -17, w + 2, 5); g.fillStyle = "#060919"; g.fillRect(Math.min(a, X(w + 5)), -12, w + 5, 12); g.fillStyle = "rgba(140,170,230,.3)"; g.fillRect(Math.min(a, X(w + 5)), -12, w + 5, .6); g.fillRect(Math.min(a, X(w + 2)), -17, w + 2, .5); }
      const o = g.createLinearGradient(0, -132, 0, -88); o.addColorStop(0, "rgba(7,10,28,1)"); o.addColorStop(.45, "rgba(7,10,28,.62)"); o.addColorStop(1, "rgba(7,10,28,0)"); g.fillStyle = o; g.fillRect(x0, -H / u, x1 - x0, H / u - 88);
      g.restore();
    },
    move(g, W, H, u, k, t, p) {
      const [x0, x1] = enter(g, W, H, u), w = k.ease((p - .06) / .84), m = k.ease((p - .7) / .28), b = k.beat(t, 55), pulse = .5 + .5 * Math.cos(b.f * 6.283), L = .5 + 13.6 * k.ease(p * 1.05) + Math.sin(t * .8) * .22 * (1 - m), r = k.ease((p - .22) / .42), lm = light(u, k), moon = "#b9d0fb", A = "#ffb060";
      // clouds pass the moon: the shafts swell and dim one window after another
      g.save(); g.globalCompositeOperation = "lighter"; for (let i = Math.floor(x0 / PITCH); i * PITCH - 90 < x1; i++) if (!isDoor(i)) { g.globalAlpha = (.08 + .5 * k.ease(.5 + .5 * Math.sin(t * .3 + i * .55))) * (i ? 1 : 1 - w * .5); g.drawImage(lm, i * PITCH - 112, -112, 150, 112); }
      // dust turning in the light
      const rn = k.rng(5), n = Math.round((x1 - x0) / 8); for (let i = 0; i < n; i++) { const a = rn(), c = rn(), d = rn(), x = x0 + ((a * (x1 - x0) + t * (1 + d * 2)) % (x1 - x0)), y = -20 - ((c * 78 + t * (.8 + d)) % 78), near = Math.max(0, 1 - Math.abs(x) / 70) * w, z = d > .8 ? 1.1 : .7; g.globalAlpha = (.12 + .4 * (.5 + .5 * Math.sin(t * (.5 + d) + a * 40))) * Math.min(1, (98 + y) / 14); g.fillStyle = near > .3 ? "#ffd49a" : "#cfe0ff"; g.fillRect(x, y, z, z); } g.restore();
      // warmth between them, on the wall and on the marble
      const gl = w * (.86 + .14 * pulse); k.glow(g, 0, -72, 40 + 62 * w, A, .06 + .4 * gl); g.save(); g.translate(0, -24); g.scale(1, .2); k.glow(g, 0, 0, 40 + 60 * w, "#ff9a4c", .06 + .6 * gl); g.restore();
      const q = g.createLinearGradient(-32, 0, 32, 0), wa = .4 * gl; q.addColorStop(0, k.col(A, 0)); q.addColorStop(.36, k.col(A, wa)); q.addColorStop(.64, k.col(A, wa)); q.addColorStop(1, k.col(A, 0)); g.fillStyle = q; for (const s of [-1, 1]) g.fillRect(s * GAP - 14, -PT, 28, 14);
      if (gl > .01) { const o = g.createLinearGradient(0, -26, 0, -4); o.addColorStop(0, k.col("#ffb878", .1 * gl)); o.addColorStop(1, k.col("#ffb878", 0)); g.fillStyle = o; for (const s of [-1, 1]) for (const e of [0, 2, 4.4]) g.fillRect(s * GAP - 12 + e, -25.4, 24 - e * 2, 21.4); }
      if (m > .01) for (const s of [-1, 1]) { g.save(); g.translate(s * GAP, -PT); g.scale(1, .34); k.glow(g, 0, 0, 24, "#ffc78a", .55 * m * (.85 + .15 * pulse)); g.restore(); }
      const G = (s, back, front) => { const o = g.createLinearGradient(-s * 9, 0, s * (6 + L * .75), 0); o.addColorStop(0, back); o.addColorStop(1, front); return o; };
      for (const s of [1, -1]) { const lady = s < 0; g.save(); g.translate(-s * GAP, -PT);
        ell(g, 0, .2, 12, 1.1, "rgba(6,8,24,.5)"); const C = (a, c, d) => k.mix(a, c, w * d), c = { gown: G(s, C("#7a80ac", "#b8674f", .85), C("#d5dcf0", "#ffdcae", 1)), coat: G(s, C("#5f6896", "#96503f", .85), C("#aeb9da", "#f2ab7c", 1)), leg: G(s, C("#59628f", "#8a4a3e", .85), C("#9da9ce", "#dc9068", .95)), skin: G(s, C("#a3aed2", "#e59c70", .9), C("#eef1fa", "#ffebc8", 1)), shirt: C("#dfe6f7", "#ffeccb", 1), hair: G(s, C("#676f9c", "#94503f", .85), C("#a2aed2", "#e2986c", 1)), sleeve: C("#a3aed2", "#eaa277", .95) };
        const rim = (d, h) => { g.save(); g.translate(d, -.15); fig(g, lady, s, L, r, () => h); g.restore(); }; rim(.7, s > 0 ? k.mix(moon, "#ffe0a8", w) : moon); if (lady) rim(-.7, k.mix("#6f7db0", "#ffe0a8", w)); fig(g, lady, s, L, r, (n) => c[n]);
        const B = (x, h) => [s * (x + L * Math.pow(h / 52, 1.7)), -h];
        if (lady) { for (const [a, e, o] of [[-1.4, -9, .3], [-.4, -4.6, .36], [.6, 0, .3], [1.5, 4.6, .26]]) { line(g, [B(a, 30), B(a + (e - a) * .3, 20), B(a + (e - a) * .66, 10), B(e, .6)], .8, k.mix("#5a6090", "#a24f3e", w, o + .1)); line(g, [B(a + .5, 29), B(a + .7 + (e - a) * .3, 20), B(a + 1 + (e - a) * .66, 10), B(e + 1.2, .8)], .5, k.mix("#f2f5ff", "#fff0d2", w, o + .1)); } line(g, [B(-2.2, 31), B(2.3, 31)], 1, k.mix("#6b719e", "#b3644c", w)); }
        else line(g, [B(3.6, 31), B(3.4, 24)], .5, k.mix("#8493c4", "#ffc592", w, .6));
        // gloss: a broad sheen with a thin bright core, stronger as the wax warms
        const h = B(1.9, lady ? 48.4 : 49.8), sh = (a, l, v) => { line(g, a, l * 2.6, k.col("#fff6e6", v * .3)); line(g, a, l, k.col("#fffaf0", v)); }, v = .42 + .34 * m;
        ell(g, h[0], h[1], .8, 1.4, k.col("#fffaf0", .5 + .4 * m), s * .4); if (lady) { sh([B(2.4, 39.4), B(2.2, 34.6)], .7, v); sh([B(4, 24), B(6, 14.6), B(7.4, 6)], .8, v); } else { sh([B(-3.4, 41), B(-3.9, 34), B(-3.7, 26)], .6, v * .7); sh([B(2.7, 19), B(2.8, 12), B(2.6, 5)], .6, v); }
        if (m > .01) { // soft pool on the marble, a few slow drips over its edge
          const R = k.rng(lady ? 3 : 9), o = g.createLinearGradient(0, -1, 0, 8); o.addColorStop(0, k.col("#ffe6c0", .95 * m)); o.addColorStop(.4, k.col("#f6be90", .9 * m)); o.addColorStop(1, k.col("#e39a6c", .8 * m)); ell(g, 0, -.5, 9 + 3.6 * m, 1 + .5 * m, o);
          g.beginPath(); let px = -12.6; g.moveTo(px, -.4); for (let i = 0; i < 4; i++) { const x = -9.4 + i * 6 + R() * 2.4, b = .65 + R() * .5, l = 1.4 + b + m * (.4 + R() * 5.6) + Math.sin(t * .4 + i * 2) * .25 * m, nx = i < 3 ? x + 3 : 12.6; g.bezierCurveTo(x - b * 1.4, .5, x - b, .9, x - b, l - b); g.arc(x, l - b, b, Math.PI, 0, true); g.bezierCurveTo(x + b, .9, x + b * 1.4, .5, nx, i < 3 ? .5 : -.4); } g.closePath(); g.fillStyle = o; g.fill();
          line(g, [[-8, -.9], [6, -.9]], .5, k.col("#fff8e6", .55 * m));
          for (let i = 0; i < 3; i++) { const f = (t * .04 + i * .36) % 1, e = f * f * (3 - 2 * f), y = 34 * (1 - e) + 1, wd = lady ? 1.6 + (35 - y) * .15 : 2.2, X = -wd + (i + .4) * wd * .72, z = B(X, y); g.save(); g.globalAlpha = .8 * m * Math.min(1, f * 5, (1 - f) * 5); line(g, [B(X, Math.min(38, y + 4.5)), z], .6, "rgba(255,240,214,.4)"); ell(g, z[0], z[1], .6, .95, "#fff0d2"); g.restore(); } }
        g.restore(); }
      // joined hands: a slow bead of wax falls on every eighth beat
      if (r > .9) { const a = (r - .9) * 10, y0 = -PT - HAND; k.glow(g, 0, y0, 7 + 3 * pulse, "#ffd08a", .5 * a); if (m > .05) { const f = (t * 110 / 60 / 8) % 1, st = Math.min(1, f / .6), fall = Math.max(0, (f - .6) / .22), l = 1.5 + 5 * st * (fall > 0 ? Math.max(.2, 1 - fall * 2) : 1); ell(g, 0, -25, 5.5 * m, 1.1 * m, k.col("#ffc58c", .85 * m)); g.save(); g.globalAlpha = m; line(g, [[0, y0], [0, y0 + l]], 1.1, "#ffdcaa"); ell(g, 0, y0 + l, .9, 1.2, "#ffe9c4"); if (fall > 0 && fall < 1) ell(g, 0, y0 + 6 + (-31 - y0) * fall * fall, .9, 1.4, "#ffe9c4"); g.restore(); if (f > .82) { const e = (f - .82) / .18; g.strokeStyle = k.col("#ffe6bd", (1 - e) * .7 * m); g.lineWidth = .6; g.beginPath(); g.ellipse(0, -25, 3 + 7 * e, .7 + 1.5 * e, 0, 0, 7); g.stroke(); } } }
      k.glow(g, 0, -PT - 47, 14 + 12 * w, "#ffc27a", .15 * gl);
      ropes(g, k, 0, -14, 1, w * .9, 4, Math.sin(t * .6) * .5);
      g.restore();
    } };
}
{ const mem = {}, A = "#ffb65c", C = "#ff5f6d", T = "#4fd0c4", N = "#07081a";
const cv = (w, h) => { const c = document.createElement("canvas"); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };
const R = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, O = (g, c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const G = (g, y0, y1, ...s) => { const q = g.createLinearGradient(0, y0, 0, y1); s.forEach((c, i) => q.addColorStop(i / (s.length - 1), c)); return q; };
// a person seen from far off, feet at x,y: a = stride, fl = coat flare, arm = raised hand
const man = (g, x, y, h, c, a, fl, arm) => { a = a || 0; fl = fl || .13; O(g, c, x, y - .9 * h, .078 * h); g.beginPath(); g.moveTo(x - .035 * h, y - .85 * h); g.bezierCurveTo(x - .05 * h, y - .79 * h, x - .13 * h, y - .8 * h, x - .14 * h, y - .7 * h); g.quadraticCurveTo(x - .1 * h, y - .55 * h, x - fl * h, y - .34 * h); g.lineTo(x + fl * h, y - .34 * h); g.quadraticCurveTo(x + .1 * h, y - .55 * h, x + .14 * h, y - .7 * h); g.bezierCurveTo(x + .13 * h, y - .8 * h, x + .05 * h, y - .79 * h, x + .035 * h, y - .85 * h); g.fill();
  g.strokeStyle = c; g.lineCap = "round"; g.lineWidth = .075 * h; g.beginPath(); g.moveTo(x - .05 * h, y - .36 * h); g.lineTo(x - (.05 + a * .14) * h, y - .03 * h); g.moveTo(x + .05 * h, y - .36 * h); g.lineTo(x + (.05 + a * .14) * h, y - .03 * h); if (arm) { g.moveTo(x - .1 * h, y - .73 * h); g.lineTo(x - .24 * h, y - .84 * h); g.lineTo(x - .3 * h, y - 1.02 * h); } g.stroke(); };
const lamp = (g, k, x) => { R(g, N, x - .5, 97, 1, 33); R(g, N, x - 1.2, 127, 2.4, 3); R(g, N, x - 5, 96.6, 10, .8); [-4.6, 4.6].forEach((d) => { k.glow(g, x + d, 98.6, 15, A, .55); O(g, "#fff0cc", x + d, 98.4, 1.3); }); };
const shell = (g, k, x, b, top, r, wall) => {   // one house with a shop below
  const w = b - x; g.fillStyle = G(g, top, 130, wall, k.mix(wall, "#6a3350", .5)); g.fillRect(x, top, w, 131 - top); R(g, k.col("#a06a86", .5), x - .6, top, w + 1.2, .7); R(g, k.col(N, .45), x, top + .7, w, 1.6);
  if (r() < .6) { const q = x + 5 + r() * (w - 18); R(g, wall, q, top - 5, 7, 5); R(g, k.col("#a06a86", .35), q, top - 5, 7, .5); R(g, wall, q + 9, top - 9, .6, 9); } else { const q = x + w * .6; R(g, wall, q - 3, top - 7, 6, 5); R(g, wall, q - 2.6, top - 2, .6, 2); R(g, wall, q + 2, top - 2, .6, 2); g.beginPath(); g.moveTo(q - 3.6, top - 7); g.lineTo(q, top - 9.6); g.lineTo(q + 3.6, top - 7); g.fill(); }
  const n = Math.floor((w - 4) / 7), gx = (w - n * 7) / 2;
  for (let y = top + 5; y < 107; y += 9) { R(g, k.col("#a06a86", .13), x, y + 6.8, w, .5); for (let i = 0; i < n; i++) { const X = x + gx + i * 7 + 1.4, on = r(); if (on < .56) { const c = on < .06 ? T : on < .14 ? C : on < .34 ? "#ffd592" : A; R(g, k.col(c, .16), X - 1, y - 1, 6.2, 7.6); g.fillStyle = G(g, y, y + 5.6, k.mix(c, "#7a2f4c", .35), c); g.fillRect(X, y, 4.2, 5.6); const d = r(); if (d < .3) R(g, k.col("#5a2440", .6), X, y, 1.3, 5.6); else if (d < .5) R(g, k.col("#5a2440", .55), X, y, 4.2, 2); else if (d < .62) { O(g, "#3a1836", X + 2.2, y + 3, .8); R(g, "#3a1836", X + 1.1, y + 3.8, 2.2, 1.8); } } else { R(g, "#11122c", X, y, 4.2, 5.6); R(g, "rgba(150,130,190,.16)", X, y, 1.4, 5.6); } R(g, k.col(N, .6), X + 1.9, y, .4, 5.6); } }
  const c = r() < .55 ? A : "#ffce8e", s = r() < .5 ? C : "#3aa39c"; R(g, "#140f26", x + 1.5, 114, w - 3, 16); g.fillStyle = G(g, 115, 129, "#fff0c4", c, "#c9603f"); g.fillRect(x + 4, 117, w - 15, 10.6); R(g, k.col(c, .8), b - 8.5, 117, 5, 13);
  for (let q = x + 5.5; q < b - 14; q += 3.2 + r() * 2.4) { const h = 2 + r() * 4; if (r() < .7) R(g, "rgba(70,24,48,.75)", q, 127.6 - h, 1.7, h); } for (let q = x + 4; q < b - 12; q += (w - 15) / 3) R(g, "#140f26", q - .3, 117, .7, 11);
  for (let q = x + 2, i = 0; q < b - 3; q += 3, i++) { g.fillStyle = i % 2 ? k.mix(s, "#1a1030", .45) : k.mix(s, "#1a1030", .1); g.beginPath(); g.moveTo(q + .6, 112.6); g.lineTo(q + 3.4, 112.6); g.lineTo(q + 3, 117.4); g.arc(q + 1.5, 117.4, 1.5, 0, Math.PI); g.fill(); } };
const club = (g, k, x) => { const W = "#3a1e48"; g.fillStyle = G(g, 80, 130, "#2c1a40", W, "#6b2c48"); g.fillRect(x - 36, 85, 72, 46); g.fillRect(x - 22, 81.5, 44, 5); g.fillRect(x - 12, 78.5, 24, 5); [[36, 85], [22, 81.5], [12, 78.5]].forEach((q) => { R(g, "#c07a80", x - q[0], q[1], q[0] * 2, .7); });
  for (let i = -34; i <= 34; i += 11.33) R(g, k.col("#c07a80", .16), x + i, 86, .8, 44); k.glow(g, x, 100, 40, C, .3);
  [-21, 0, 21].forEach((d) => { const X = x + d, a = () => { g.beginPath(); g.arc(X, 96, 7.5, Math.PI, 0); g.lineTo(X + 7.5, 107); g.lineTo(X - 7.5, 107); g.closePath(); }; a(); g.fillStyle = G(g, 88, 107, "#8e2a62", C, "#ffbe78"); g.fill(); g.strokeStyle = "#ffcf9a"; g.lineWidth = .7; g.stroke(); });
  R(g, "#1a0f28", x - .2, 88.5, .5, 2.6); O(g, "#ffe9d8", x, 93, 2.5); R(g, "#1a0f28", x - 30, 107, 60, 1); 
  R(g, "#160e24", x - 11, 114, 22, 16); g.fillStyle = G(g, 114, 130, "#fffbe2", "#ffd98e", "#ff9a55"); g.fillRect(x - 8.6, 115, 17.2, 15); R(g, "#7a2c3c", x - 8.6, 115, 2.2, 15); R(g, "#7a2c3c", x + 6.4, 115, 2.2, 15);
  [-24, 17].forEach((d) => { R(g, "#c98a5a", x + d - .6, 116.4, 8.2, 10.2); R(g, "#34183a", x + d, 117, 7, 9); O(g, C, x + d + 3.5, 120.3, 2); R(g, A, x + d + 1, 123.6, 5, .7); });
  R(g, "#1c1028", x - 18, 109.4, 36, 4.4); R(g, "#ffd9a0", x - 18, 113.2, 36, .7); R(g, k.col(C, .9), x - 18, 109.4, 36, .6);
  R(g, "#1c1028", x + 37, 82, 7, 27); g.strokeStyle = C; g.lineWidth = .8; g.strokeRect(x + 37.8, 82.8, 5.4, 25.4); for (let i = 0; i < 5; i++) O(g, i % 2 ? T : "#ffe2ae", x + 40.5, 86 + i * 4.8, 1.3); k.glow(g, x + 40.5, 95, 22, C, .45);
  [[-14, 8.6], [13, 8.4], [-20, 7.6], [-23.5, 8], [-27.5, 7.3], [-31, 8.1], [2.5, 7.4]].forEach((q) => man(g, x + q[0], 131.2, q[1], q[0] > 0 && q[0] < 5 ? "#6a2836" : "#150c20", .3, .15)); k.glow(g, x, 122, 46, A, .5); };
const city = (g, w, k, r) => { const cx = w * .33; g.fillStyle = G(g, 40, 132, "#0b0c28", "#241c4c", "#5c3064", "#b05a62"); g.fillRect(0, -20, w, 160);
  [["#47305f", 68, 5, .5], ["#33254f", 80, 7, .8]].forEach((L, j) => { for (let x = -6; x < w;) { const b = 9 + r() * 15, top = L[1] + r() * 22 - (r() < .16 ? 10 : 0); g.fillStyle = G(g, top, 132, L[0], j ? "#5a3258" : "#85465f"); g.fillRect(x, top, b, 132 - top); if (r() < .4) R(g, L[0], x + b / 2, top - 6, .6, 6); for (let y = top + 3; y < 124; y += 3.2) for (let q = x + 1.6; q < x + b - 1.6; q += 2.5) if (r() < .42) R(g, k.col(r() < .85 ? "#ffcf8c" : "#ff9a8a", L[3] * (.4 + r() * .6)), q, y, 1, 1.3); x += b + r() * 3; } });
  const gaps = [], walls = ["#201b42", "#291e48", "#1b2146", "#2f2046"], run = (x, d) => { for (let i = 0; x > -5 && x < w + 5; i++) { const b = i % 3 === 2 ? 50 : 40 + r() * 22; if (i % 3 === 1 + (d < 0 ? 1 : 0)) gaps.push(d > 0 ? x : x - b); else shell(g, k, d > 0 ? x : x - b, d > 0 ? x + b : x, 79 + r() * 15, r, walls[Math.floor(r() * 4)]); x += d * b; } };
  run(cx + 36, 1); run(cx - 36, -1);
  gaps.forEach((x) => { k.glow(g, x + 25, 124, 34, "#ff9a62", .55); R(g, "#2a1a38", x - 1, 125.5, 62, 6); for (let i = 0; i < 9; i++) O(g, i % 2 ? "#fff0cc" : C, x + 19 + (i % 2) * 12 + i * .8 * (i % 2 ? 1 : -1), 124.6 + i * .55, .5 + i * .07); g.strokeStyle = N; g.lineWidth = .4; g.beginPath(); g.moveTo(x - 1, 100); g.quadraticCurveTo(x + 25, 114, x + 51, 100); g.stroke(); for (let i = 1; i < 11; i++) { const m = i / 11, y = 100 + 28 * m * (1 - m); O(g, k.col(A, .3), x - 1 + 52 * m, y + 1, 2.2); O(g, "#fff0cc", x - 1 + 52 * m, y + 1, .8); } });
  club(g, k, cx); for (let x = cx + 62; x < w; x += 97) lamp(g, k, x); for (let x = cx - 58; x > 0; x -= 97) lamp(g, k, x); };
const pals = (g, k, fx) => [[0, 34, .17, 1], [15, 31, .21, 0], [22.5, 35, .15, 0]].forEach((q) => { man(g, fx + q[0] - .7, 173, q[1], k.mix(A, "#a04a58", .35), .25, q[2], q[3]); man(g, fx + q[0], 173, q[1], "#0b0818", .25, q[2], q[3]); });
const paint = (g, W, H, u, k, c, s) => { const w = W / u, r = k.rng(48), cx = w * .33; city(g, w, k, r);
  R(g, "#241a36", 0, 130, w, 4.6); for (let x = 0; x < w; x += 6) R(g, "rgba(10,8,26,.4)", x, 130, .4, 4); R(g, "#0e0b1e", 0, 134.4, w, 50);
  // wet road: the street turned over, smeared downwards, then broken into ripples
  const y0 = 182 - H / u, f = s * u, m = cv(w, 9), n = m.getContext("2d"); n.translate(0, 9); n.scale(1, -1); n.drawImage(c, 0, (78 - y0) * f, c.width, 53 * f, 0, 0, w, 9); g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = .62; g.drawImage(m, 0, 134.4, w, 40);
  for (let y = 0; y < 34; y += .6) { g.globalAlpha = (.5 - y * .009) * (.55 + .45 * Math.sin(y * 2.3 + Math.sin(y) * 2)); g.drawImage(c, 0, (130.5 - y * 1.25 - y0) * f, c.width, f, Math.sin(y * 1.9) * (.3 + y * .07), 134.6 + y, w, .62); } g.restore();
  g.fillStyle = G(g, 134, 172, "rgba(10,8,28,0)", "rgba(9,8,26,.25)", "rgba(7,7,20,.8)"); g.fillRect(0, 134, w, 48); R(g, "#6d4258", 0, 134.2, w, .6); R(g, k.col("#0a0818", .7), 0, 134.8, w, 1.2);
  for (let i = 0, y = 137.5; i < 6; i++) { const h = 1.7 + i * .42; g.fillStyle = k.col("#ffe3c0", .42 - i * .03); g.beginPath(); g.moveTo(cx - 13 - i * 2.4, y); g.lineTo(cx + 13 + i * 2.6, y); g.lineTo(cx + 14 + i * 2.7, y + h); g.lineTo(cx - 14 - i * 2.5, y + h); g.fill(); y += h * 2.05; }
  for (let i = 0; i < w / 4; i++) R(g, k.col(r() < .7 ? "#ffd6a0" : C, .12 + r() * .25), r() * w, 138 + r() * 27, 1 + r() * 5, .4);
  // near kerb, two friends and one waving at the cab
  R(g, N, 0, 167, w, 20); R(g, k.col("#d98a70", .5), 0, 166.6, w, .6); const fx = w * .7; pals(g, k, fx);
  const P = w * .955; R(g, "#d98a70", P - 1.9, 60, .6, 120); R(g, N, P - 1.4, 40, 3, 140); g.fillStyle = N; g.beginPath(); g.roundRect(P - 9, 84, 8, 21, 2); g.fill(); O(g, "#ff7a72", P - 5, 88.4, 2.1); k.glow(g, P - 5, 88.4, 16, C, .6); O(g, "#1c1526", P - 5, 94.4, 2.1); O(g, "#1c1526", P - 5, 100.4, 2.1); };
const taxi = (k, f) => { const c = cv(112 * f, 40 * f), g = c.getContext("2d"); g.scale(f, f); const body = (dim) => { g.fillStyle = dim ? "#a8642e" : G(g, 5, 20, "#ffd27a", "#f2a23a", "#a4542c"); g.beginPath(); g.moveTo(7, 19); g.lineTo(6.4, 13.4); g.quadraticCurveTo(7, 11.4, 13, 11); g.quadraticCurveTo(17, 5, 21, 4.8); g.lineTo(31, 4.8); g.quadraticCurveTo(35, 5.4, 39, 11); g.quadraticCurveTo(48, 11.8, 49, 14); g.lineTo(49.4, 19); g.closePath(); g.fill(); };
  g.save(); g.globalAlpha = .4; g.translate(0, 43); g.scale(1, -1); body(1); g.restore(); g.fillStyle = "rgba(4,4,14,.75)"; g.beginPath(); g.ellipse(28, 22.4, 24, 1.8, 0, 0, 7); g.fill(); const q = g.createLinearGradient(49, 0, 108, 0); q.addColorStop(0, "rgba(255,238,190,.6)"); q.addColorStop(1, "rgba(255,226,170,0)"); g.fillStyle = q; g.beginPath(); g.moveTo(49, 14.4); g.lineTo(108, 17); g.lineTo(108, 27); g.lineTo(49, 17); g.fill();
  body(0); g.fillStyle = "#2a1a3a"; g.beginPath(); g.moveTo(15.4, 11); g.quadraticCurveTo(18, 6.6, 21, 6.3); g.lineTo(31, 6.3); g.quadraticCurveTo(33.6, 6.8, 36.6, 11); g.fill(); R(g, "#f2a23a", 25.4, 6, 1.2, 5); O(g, "#120b1e", 31, 9, 1.4); R(g, "rgba(255,190,140,.35)", 17.5, 9, 6, .7); for (let x = 9; x < 47; x += 2) R(g, x % 4 > 2 ? "#2a1a2a" : "#ffe3ae", x, 13.6, 2, 1.1); R(g, "#fff3c8", 23.6, 2.8, 5.2, 2); k.glow(g, 26, 3.6, 8, "#ffe2a0", .7); [15, 41].forEach((x) => { O(g, "#0a0714", x, 19, 3.7); O(g, "#b98a78", x, 19, 1.6); }); O(g, "#fffbe6", 48.4, 14.8, 1.2); k.glow(g, 48.6, 14.8, 10, "#fff0c0", .8); R(g, C, 6.2, 13.4, 1.4, 2.4); k.glow(g, 6.4, 14.6, 8, C, .8);
  g.globalCompositeOperation = "lighter"; g.fillStyle = G(g, 23, 40, "rgba(255,236,190,.4)", "rgba(255,220,160,0)"); g.fillRect(46, 23, 5, 17); g.fillStyle = G(g, 23, 40, "rgba(255,95,109,.4)", "rgba(255,95,109,0)"); g.fillRect(4.6, 23, 3.6, 17); g.globalCompositeOperation = "destination-out"; g.fillStyle = G(g, 25, 31.6, "rgba(0,0,0,0)", "#000"); g.fillRect(0, 25, 112, 20); return c; };
const side = (P, ax, ay, bx, by, s, c) => { const X = bx - ax, Y = by - ay, b = (...v) => { const o = []; for (let i = 0; i < 6; i += 2) { const n = v[i + 1] * s; o.push(ax + X * v[i] + Y * n, ay + Y * v[i] - X * n); } P.bezierCurveTo(...o); }; if (!s) return P.lineTo(bx, by); b(c * .45, -.02, c - .03, -.07, c - .08, .06); b(c - .125, .11, c - .16, .26, c, .26); b(c + .16, .26, c + .125, .11, c + .08, .06); b(c + .03, -.07, 1 - (1 - c) * .45, -.02, 1, 0); };
const build = (W, H, u, k, s) => { const key = W + "x" + H + "x" + s; if (mem[key]) return mem[key]; const w = W / u, hh = H / u, y0 = 182 - hh, f = s * u, c = cv(W * s, H * s), g = c.getContext("2d"), r = k.rng(7); g.scale(f, f); g.translate(0, -y0); paint(g, W, H, u, k, c, s);
  const n = Math.round(w / 30), cw = w / n, ch = 30, V = [], hs = [], vs = []; for (let j = 0; j < 6; j++) for (let i = 0; i <= n; i++) { V.push([i * cw + (i && i < n ? r() * 3 - 1.5 : 0), 32 + j * ch + (j && j < 5 ? r() * 3 - 1.5 : 0)]); hs.push([j && j < 5 ? (r() < .5 ? 1 : -1) : 0, .43 + r() * .14]); vs.push([i && i < n ? (r() < .5 ? 1 : -1) : 0, .43 + r() * .14]); }
  const L = [], cx = w * .33; for (let j = 0; j < 5; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, d = a + n + 1, P = new Path2D(), S = (p, q, e, o) => side(P, V[p][0], V[p][1], V[q][0], V[q][1], o ? -e[0] : e[0], o ? 1 - e[1] : e[1]); P.moveTo(V[a][0], V[a][1]); S(a, a + 1, hs[a]); S(a + 1, d + 1, vs[a + 1]); S(d + 1, d, hs[d], 1); S(d, a, vs[a], 1); P.closePath();
    const x = i * cw, y = 32 + j * ch, q = r(), an = r() * 6.28, m = 3.3 + r() * 1.5, ro = (r() < .5 ? -1 : 1) * (.035 + r() * .045), o = r() - .25 * Math.min(1, Math.abs(x + cw / 2 - cx) / 90); if (j && (i + j) % 2 && q < (Math.abs(x + cw / 2 - cx) < 40 && j < 4 ? .6 : .8)) L.push({ P, x, y, vx: V[a][0], vy: V[a][1], dx: Math.cos(an) * m, dy: Math.sin(an) * m * .8 - 1, ro, o }); }
  L.sort((a, b) => a.o - b.o).forEach((q, i) => { q.h = .035 + .85 * (i + 1) / L.length; });   // h: the moment it is home
  const B = cw + 32, E = 62, at = cv(B * f * Math.ceil(L.length / 4), E * f * 8), z = at.getContext("2d"), ln = (q, c, lw, d) => { z.save(); z.translate(d, d * 1.15); z.strokeStyle = c; z.lineWidth = lw; z.stroke(q.P); z.restore(); };
  L.forEach((q, i) => { q.sx = Math.floor(i / 4) * B * f; q.sy = (i % 4) * E * f; [0, 1].forEach((hole) => { z.save(); z.translate(q.sx, q.sy + hole * 4 * E * f); z.beginPath(); z.rect(0, 0, B * f, E * f); z.clip(); z.scale(f, f); z.translate(16 - q.x, 16 - q.y);
      if (!hole) { z.save(); z.shadowColor = "rgba(2,1,10,.8)"; z.shadowBlur = 4.5 * f; z.shadowOffsetX = .8 * f; z.shadowOffsetY = 2.2 * f; z.fillStyle = "#05050f"; z.fill(q.P); z.restore(); } z.clip(q.P);
      if (hole) { R(z, "#0b0811", 0, 0, w, 190); ln(q, "rgba(214,150,160,.3)", .9, -.4); } else { z.drawImage(c, 0, y0, w, hh); ln(q, "rgba(4,3,14,.5)", 1.1, -.5); ln(q, "rgba(255,228,204,.62)", 1, .45); } z.restore(); }); });   // lit from the upper left only
  const fr = cv(46 * f, 40 * f), e = fr.getContext("2d"); e.scale(f, f); e.translate(14 - w * .7, -136); pals(e, k, w * .7);
  return mem[key] = { c, L, at, fr, B, E, f, w, y0, hh, tx: taxi(k, f) }; };
const span = (v, m) => ((v % m) + m) % m;
SC["jigsaw"] = { cd: "radiohead-in-rainbows", song: /^jigsaw falling/i,
  back(g, W, H, u, k) { g.drawImage(build(W, H, u, k, Math.min(2.5, g.getTransform().a || 1)).c, 0, 0, W, H); },
  move(g, W, H, u, k, t, p) { const D = build(W, H, u, k, Math.min(2.5, g.getTransform().a || 1)), w = D.w, cx = w * .33, b = k.beat(t, 84), on = k.cl(p / .9, 0, 1); g.scale(u, u); g.translate(0, -D.y0);
    // everything that moves is an actor with a box, so a loose piece can carry its own slice of it
    const X = span(t * 46, w + 330) - 120, act = [[cx - 30, 88, cx + 30, 114, (g) => { for (let i = 0; i < 9; i++) { const q = cx + [-21, 0, 21][i % 3] + (Math.floor(i / 3) - 1) * 4.2, y = 101.6 - Math.abs(Math.sin((b.n + b.f) * Math.PI + i * .5)) * 1.7 + (i * 7 % 3) * .5; O(g, "#3a1236", q, y, 1.15); R(g, "#3a1236", q - 1.5, y + 1.3, 3, 106.9 - y - 1.3); } for (let i = 0; i < 12; i++) { const m = span(i - b.n - k.ease(b.f), 3); O(g, k.col("#fff2c8", .35 + .65 * Math.max(0, 1 - Math.min(m, 3 - m))), cx - 16.5 + i * 3, 111.6, .85); } }]];
    const nw = Math.ceil(w / 200) + 1; for (let i = 0; i < nw; i++) { const d = i % 2 ? -1 : 1, x = span(d * t * (4.2 + i * .7) + i * 151, w + 20) - 10; act.push([x - 5, 118, x + 5, 134, (g) => { R(g, "rgba(5,4,16,.45)", x - 2.2, 132.6, 4.4, .8); man(g, x, 133, 9.4, "#120a1e", Math.sin(t * 5 + i * 2), .15); }]); }
    act.push([X, 134, X + 112, 172, (g) => g.drawImage(D.tx, X, 134.6, 112, 40)]);
    const fx = w * .7, px = w * .955; if (X < fx + 32 && X + 112 > fx - 14) act.push([fx - 14, 136, fx + 32, 176, (g) => g.drawImage(D.fr, fx - 14, 136, 46, 40)]);
    if (X < px + 3 && X + 112 > px - 3) act.push([px - 2, 134, px + 2, 168, (g) => { R(g, "#d98a70", px - 1.9, 134, .6, 34); R(g, N, px - 1.4, 134, 3, 34); }]);
    for (let i = 0; i < w / 14; i++) { const x = span(i * 61.8 + Math.sin(t * .7 + i) * 3, w), y = 138 + (i * 7.3) % 26, a = .5 + .5 * Math.sin(t * (1.3 + i % 5 * .3) + i * 2.1); R(g, k.col(i % 4 ? "#ffd9a4" : "#ff8f8a", a * a * .5), x - 2 - a * 2, y, 4 + a * 4, .5); }
    act.forEach((a) => a[4](g)); const light = () => { k.glow(g, cx, 122, 62, A, .16 + .22 * on + .05 * b.hit); k.glow(g, cx, 146, 34, "#ff9a60", .1 + .2 * on);
    };
    // only the next three pieces stir; the ones that wait lie still in one cached layer. v runs 0 to 1 while a piece slides home, sinks in and settles; until 1.6 a glint runs round it and it melts into the picture
    const gap = .85 / D.L.length, sw = D.B * D.f, sh = D.E * D.f, first = D.L.findIndex((q) => p < q.h - 3.4 * gap), rest = first < 0 ? [] : D.L.slice(first), hole = (g, q) => g.drawImage(D.at, q.sx, q.sy + 4 * sh, sw, sh, q.x - 16, q.y - 16, D.B, D.E), put = (g, s) => { const q = s.q, x = q.x + D.B / 2 - 16, y = q.y + 15; g.translate(x + s.dx, y + s.dy); g.rotate(s.ro); g.scale(s.z, s.z); g.translate(-x, -y); g.globalAlpha = s.a; }, pic = (g, q) => g.drawImage(D.at, q.sx, q.sy, sw, sh, q.x - 16, q.y - 16, D.B, D.E);
    const carry = (q) => { const hit = act.filter((a) => a[0] < q.x + D.B - 24 && a[2] > q.x - 8 && a[1] < q.y + 38 && a[3] > q.y - 8); if (hit.length) { g.save(); g.clip(q.P); hit.forEach((a) => a[4](g)); g.restore(); } };
    if (rest.length) { if (D.n !== first) { D.n = first; const l = D.lay = D.lay || cv(D.c.width, D.c.height), z = l.getContext("2d"); z.setTransform(1, 0, 0, 1, 0, 0); z.clearRect(0, 0, l.width, l.height); z.scale(D.f, D.f); z.translate(0, -D.y0); rest.forEach((q) => hole(z, q)); rest.forEach((q) => { z.save(); put(z, { ...q, q, a: 1, z: 1.03 }); pic(z, q); z.restore(); }); }
      g.drawImage(D.lay, 0, D.y0, w, D.hh); rest.forEach((q) => { if (!act.some((a) => a[0] < q.x + D.B - 24 && a[2] > q.x - 8 && a[1] < q.y + 38 && a[3] > q.y - 8)) return; g.save(); put(g, { ...q, q, a: 1, z: 1.03 }); carry(q); g.restore(); }); }
    const S = (first < 0 ? D.L : D.L.slice(0, first)).map((q, i) => { const v = (p - q.h) / .014 + 1, st = Math.sin(Math.PI * k.cl((v - .72) / .28, 0, 1)), e = 1 - k.ease(v / .72) - .09 * st * st, l = 1 - k.ease((v - .6) / .3), o = l * k.ease((p - q.h + 3.4 * gap) / gap), j = b.hit * .1 * o; return { q, v, a: 1 - k.ease((v - 1) / .6), z: 1 + .03 * l, dx: q.dx * e * (1 - j) + Math.sin(t * .9 + i * 1.7) * .6 * o, dy: q.dy * e * (1 - j) + Math.cos(t * .7 + i * 2.3) * .6 * o, ro: q.ro * e + Math.sin(t * 1.1 + i) * .016 * o }; }).filter((s) => s.a > .004);
    S.forEach((s) => { if (s.v < 1) hole(g, s.q); });
    S.reverse().forEach((s) => { const q = s.q; g.save(); put(g, s); pic(g, q); carry(q);
      const m = k.cl((s.v - .8) / .8, 0, 1), n = Math.sin(m * Math.PI); if (n > .01) { g.globalAlpha = n * .85; g.strokeStyle = "#fff0d0"; g.lineWidth = .8; g.lineCap = "round"; g.setLineDash([16, 400]); g.lineDashOffset = -m * 60; g.stroke(q.P); g.setLineDash([]); g.globalAlpha = 1; k.glow(g, q.vx + 2, q.vy + 2, 9, "#ffe6b8", n * .8); g.fillStyle = k.col("#fff8e6", n); const X = q.vx + 2, Y = q.vy + 2, d = 3.4 * n; g.beginPath(); g.moveTo(X, Y - d); g.quadraticCurveTo(X, Y, X + d, Y); g.quadraticCurveTo(X, Y, X, Y + d); g.quadraticCurveTo(X, Y, X - d, Y); g.quadraticCurveTo(X, Y, X, Y - d); g.fill(); } g.restore(); });
    light(); } }; }
{
  // lengths are in units of u. A night lamp stands on the rug, toys stand behind it, so their shadows fall huge on the wall
  let S = null;
  const TAU = Math.PI * 2;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); if (f) f(g); return c; };
  const el = (g, x, y, a, b, r) => { g.beginPath(); g.ellipse(x, y, a, b, r || 0, 0, TAU); g.fill(); };
  const poly = (g, ...p) => { g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); g.fill(); };
  const ln = (g, w, ...p) => { g.lineWidth = w; g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); };
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  const hole = (g, f) => { g.globalCompositeOperation = "destination-out"; f(); g.globalCompositeOperation = "source-over"; };
  // thin leg with a knee; it swings from the top and lifts as it comes forward (forward = left)
  const leg = (g, x, y, ph, m, w) => { const s = Math.sin(ph), l = Math.max(0, Math.cos(ph)) * 2.6 * m, a = -s * (1 + 4.4 * m), kx = x + a * .35 - l * .9, ky = y * .5 - l * .6; g.lineWidth = w; g.beginPath(); g.moveTo(x, y - 1); g.quadraticCurveTo(kx, ky, x + a, -l - .4); g.lineTo(x + a - 2.2 * m, -l - .4); g.stroke(); };
  const wheels = (g, a, b, m) => { const f = 1 - m * 2.4; if (f <= 0) return; g.fillRect(a, -4.6, b - a, 1.6 * f); el(g, a + 3, -2.6, 2.6 * f, 2.6 * f); el(g, b - 3, -2.6, 2.6 * f, 2.6 * f); };
  // the toys. All face left, feet at 0,0. m 0 = the wooden toy, 1 = the long strange thing it becomes; ph = step
  const F = {
    horse(g, m, ph) { const L = 4 + 27 * m, n = 5 + 13 * m, y = -L - 9; wheels(g, -11, 12, m); [[-7, 0], [-4.6, 3.1], [6.4, 1.6], [8.8, 4.7]].forEach((c) => leg(g, c[0], -L, ph + c[1], m, 2.3 - .7 * m));
      g.beginPath(); g.moveTo(-9.5, y + 1); g.quadraticCurveTo(0, y + 2.6, 9, y); g.quadraticCurveTo(12, y + 1, 11, y + 9.4); g.quadraticCurveTo(0, y + 7.6, -9, y + 9.4); g.fill();
      g.beginPath(); g.moveTo(-9.6, y + 7); g.quadraticCurveTo(-9.8, y - n * .5, -12, y - n + 1); g.lineTo(-7, y - n - 2.4); g.quadraticCurveTo(-3.8, y - n * .4, -2, y + 3); g.fill();
      poly(g, -7, y - n - 3, -17.4, y - n + 2.6, -17.2, y - n + 5.2, -14, y - n + 5.6, -8.4, y - n + 3.6); poly(g, -8.6, y - n - 1, -7.4, y - n - 6, -5.8, y - n - 1);
      g.lineWidth = 1.7; g.beginPath(); g.moveTo(10.4, y + 1.4); g.quadraticCurveTo(15.5, y + 1, 14.4, y + 9 + 9 * m); g.stroke(); },
    duck(g, m, ph) { const L = 4 + 22 * m, n = 4 + 24 * m, y = -L - 5, b = Math.sin(ph * 2) * m; wheels(g, -8, 9, m); if (m > .1) { leg(g, -1.5, -L, ph, m, 1.4); leg(g, 2, -L, ph + 3.14, m, 1.4); }
      g.beginPath(); g.moveTo(-8, y - 1); g.quadraticCurveTo(-7, y + 5.6, 1, y + 5.6); g.quadraticCurveTo(9, y + 5, 12.4, y - 5); g.quadraticCurveTo(6, y - 2.6, 0, y - 3); g.fill();
      g.lineWidth = 3.2 - m * .8; g.beginPath(); g.moveTo(-5.6, y + 1); g.bezierCurveTo(-9 - 2 * m, y - n * .4, -2, y - n * .6, -6 + b, y - n - 1); g.stroke(); el(g, -6.4 + b, y - n - 2.4, 3.3, 3); poly(g, -8.6 + b, y - n - 3.6, -14 + b - 3 * m, y - n - 1.2, -8.4 + b, y - n - .6); },
    soldier(g, m, ph) { const L = 5 + 22 * m, y = -L - 10; leg(g, -1.8, -L, ph, m, 2.4 - .6 * m); leg(g, 1.8, -L, ph + 3.14, m, 2.4 - .6 * m); poly(g, -4.4, y + 1, 4.4, y + 1, 5, y + 11, -5, y + 11); el(g, 0, y - 2, 3, 3.3); rr(g, -3.3, y - 11 - 4 * m, 6.6, 8.4 + 4 * m, [2.4, 2.4, .4, .4]);
      ln(g, 1.7, 3.4, y + 2, 6.4, y + 8 + m * 3); ln(g, 1.7, -3.4, y + 2, -7.4, y + 6); ln(g, 1.1, -7.6, y + 12 + 6 * m, -7.6, y - 13 - 9 * m); const w = Math.sin(ph * .9) * 1.4; g.beginPath(); g.moveTo(-7.6, y - 13 - 9 * m); g.quadraticCurveTo(-2, y - 14 - 9 * m + w, 6 + 8 * m, y - 9 - 9 * m - w); g.quadraticCurveTo(-1, y - 9 - 9 * m, -7.6, y - 6 - 9 * m); g.fill(); },
    house(g, m, ph) { const L = 4 + 25 * m, y = -L; wheels(g, -10, 10, m); if (m > .1) [[-6.4, 0], [-3.4, 3], [4, 1.5], [7, 4.6]].forEach((c) => leg(g, c[0], y, ph + c[1], m, 1.7)); g.fillRect(-8, y - 13, 16, 13.4); poly(g, -11, y - 12, 0, y - 22 - 6 * m, 11, y - 12); g.fillRect(4, y - 23 - 2 * m, 3, 8); hole(g, () => { g.fillRect(-5, y - 9.4, 3.8, 4.4); g.fillRect(1.6, y - 9.4, 3.8, 4.4); }); },
    rabbit(g, m, ph) { const L = 4 + 16 * m, y = -L - 10, e = 9 + 13 * m, b = Math.sin(ph) * (1 + m); leg(g, -1.6, -L, ph, m, 2.4 - .5 * m); leg(g, 2.2, -L, ph + 3.14, m, 2.4 - .5 * m); el(g, .4, y + 5, 5, 6.4); el(g, 5.4, y + 9, 2, 2); el(g, -1, y - 3.4, 4.2, 3.5); g.lineWidth = 2.3; g.beginPath(); g.moveTo(-1.6, y - 5); g.quadraticCurveTo(-3, y - 5 - e * .6, -1.8 + b * .6, y - 5 - e); g.moveTo(.8, y - 5); g.quadraticCurveTo(1.4, y - 5 - e * .6, 5 + b, y - 4 - e * .9); g.stroke();
      ln(g, 1.4, -2, y + 2.4, -7.6, y + 4.4); g.lineWidth = .8; g.beginPath(); g.moveTo(-6.8, y + 10); g.quadraticCurveTo(-8.6, y, -10.4 + b * .4, y - 7); g.stroke(); el(g, -10.6 + b * .4, y - 8.6, 2.7, 2.7); poly(g, -7.4, y + 6.6, -12.4, y + 5.4, -8, y + 3.6); },
    tall(g, m, ph) { const L = 5 + 24 * m, y = -L - 12, b = Math.sin(ph) * 1.6; leg(g, -1.4, -L, ph, m, 1.7); leg(g, 1.6, -L, ph + 3.14, m, 1.7); poly(g, -2.4, y, 2.4, y, 6, y + 13.5, -5.4, y + 13.5); el(g, 0, y - 2.6, 2.7, 3); poly(g, -3.6, y - 3.6, 3.8, y - 4.4, 3.4 + 4 * m, y - 15 - 6 * m); ln(g, 1.4, -1, y + 2, -8, y + .4); ln(g, 1, -4, y + 1.4, -15, y - 5); ln(g, .7, -15, y - 5, -15 + b, y + 1); rr(g, -17.6 + b, y + 1, 5.4, 6.4, 1.4); hole(g, () => rr(g, -16.4 + b, y + 2.3, 3, 3.8, .6)); },
    // the small one at the end of the line, holding on to a string
    child(g, m, ph, ex = -21, ey) { const L = 8 + 3 * m, y = -L - 10, w = Math.sin(ph) * .8; leg(g, -1.3, -L, ph * 1.4, .55, 1.9); leg(g, 1.5, -L, ph * 1.4 + 3.14, .55, 1.9); poly(g, -2.2, y, 2.2, y, 4.4, y + 11.4, -4, y + 11.4); el(g, -.2, y - 3.2, 3.6, 3.8); poly(g, 2, y - 5.6, 5.4, y - 3, 2.6, y - 1.8); ln(g, 1.5, -1, y + 2, -5.6, y - .4); g.lineWidth = .7; g.beginPath(); g.moveTo(-5.6, y - .4); g.quadraticCurveTo((ex - 5.6) / 2, Math.max(y - .4, ey == null ? y - 1 : ey) + 5, ex, ey == null ? y - 1 : ey); g.stroke();
      ln(g, 1.5, 1, y + 2, 5.6, y + 6.6); g.beginPath(); g.moveTo(4.6, y + 5.4); g.quadraticCurveTo(8.6, y + 6, 8.4 + w, y + 12); g.quadraticCurveTo(9.6 + w, -2.4, 18, -.9); g.lineTo(18, 0); g.lineTo(7, 0); g.quadraticCurveTo(4.6 + w, -4, 4.6, y + 5.4); g.fill(); }
  };
  const LINE = ["horse", "tall", "soldier", "duck", "child", "house", "rabbit"];
  // little hanging shapes of the mobile, centre 0,0, about 6 wide
  const HANG = [(g) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * TAU / 10 - TAU / 4, r = i % 2 ? 1.6 : 3.7; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); },
    (g) => { g.beginPath(); g.arc(0, 0, 3.6, .75, 5.5); g.quadraticCurveTo(-1.8, 0, 2.63, 2.45); g.fill(); },
    (g) => { g.beginPath(); g.moveTo(-5, -.4); g.quadraticCurveTo(-2.6, -2.4, -.6, -.6); g.lineTo(1.6, -4); g.lineTo(2.2, -.4); g.lineTo(5.4, -1); g.lineTo(3, 1); g.quadraticCurveTo(-1, 2.8, -5, -.4); g.fill(); },
    (g) => { g.beginPath(); g.moveTo(-4.4, 0); g.quadraticCurveTo(-.6, -3.4, 2.6, 0); g.lineTo(5, -2.2); g.lineTo(4.6, 2.2); g.lineTo(2.6, 0); g.quadraticCurveTo(-.6, 3.4, -4.4, 0); g.fill(); }];
  const HC = ["#f2cf9c", "#e9dccb", "#a9a0c4", "#8fa9bd"];
  const wall = (g, k, s, dream) => { const { w, B, lx } = s, r = k.rng(3);
    k.sky(g, w, B, dream ? [[0, "#4d5674"], [.35, "#7f8aa8"], [.75, "#a5a9c2"], [1, "#bdb4c4"]] : [[0, "#23283c"], [.45, "#3c4259"], [1, "#4b4c66"]]);
    // wallpaper: soft stripes with small sprigs
    for (let x = lx % 22 - 22, n = 0; x < w; x += 11, n++) if (n % 2) { g.fillStyle = k.col("#d8dcec", dream ? .05 : .035); g.fillRect(x, 0, 11, B); }
    const pool = (rx, ry, c, a, y) => { g.save(); g.translate(lx, B + (y || 0)); g.scale(rx / 100, ry / 100); const q = g.createRadialGradient(0, 0, 0, 0, 0, 100); [[0, 1], [.3, .8], [.6, .36], [.82, .1], [1, 0]].forEach((v) => q.addColorStop(v[0], k.col(c, a * v[1]))); g.fillStyle = q; g.fillRect(-100, -100, 200, 200); g.restore(); };
    if (dream) { pool(420, 150, "#e8c6b4", .5); pool(230, 104, "#f3bf92", .75, -4); pool(110, 62, "#ffdcae", .7, -2); } else { pool(270, 140, "#8a7391", .7); pool(178, 98, "#d99a78", .85, -2); pool(98, 64, "#ffcb94", .85, -2); }
    for (let y = B - 14, j = 0; y > 24; y -= 15, j++) for (let x = lx % 22 - 22 + 5.5 + (j % 2) * 11; x < w; x += 22) { g.fillStyle = k.col(j % 2 ? "#565672" : "#64597a", dream ? .13 : .2); el(g, x, y, .7, 1.6); el(g, x - 1.7, y + .8, 1.3, .55, .6); el(g, x + 1.7, y + .8, 1.3, .55, -.6); }
    // skirting board
    const q = g.createLinearGradient(lx - 260, 0, lx + 260, 0), a = dream ? "#9ba1b9" : "#454a62"; [[0, a], [.3, k.mix(a, "#d8a98c", .6)], [.5, "#f3c79c"], [.7, k.mix(a, "#d8a98c", .6)], [1, a]].forEach((v) => q.addColorStop(v[0], v[1])); g.fillStyle = q; g.fillRect(0, B - 6, w, 6); g.fillStyle = "rgba(255,240,220,.3)"; g.fillRect(0, B - 6, w, .7); g.fillStyle = "rgba(34,34,58,.35)"; g.fillRect(0, B - 1.2, w, 1.2); g.fillRect(0, B - 6.8, w, .6); };
  const win = (g, k, x, y, w, h) => { // pale cold panes in a white frame, with fog and bare twigs outside
    g.fillStyle = "rgba(24,26,46,.35)"; g.fillRect(x - 4, y - 3, w + 10, h + 8); g.fillStyle = "#7d87a3"; g.fillRect(x - 3, y - 3, w + 6, h + 6); g.fillStyle = "#a7b1c8"; g.fillRect(x - 3, y - 3, w + 6, 1); g.fillRect(x - 3, y - 3, 1, h + 6);
    const q = g.createLinearGradient(0, y, 0, y + h); q.addColorStop(0, "#93a9c4"); q.addColorStop(.6, "#c9d9e4"); q.addColorStop(1, "#e4ebec"); g.fillStyle = q; g.fillRect(x, y, w, h);
    g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); k.glow(g, x + w * .64, y + h * .36, 26, "#ffffff", .5); g.fillStyle = "#f7fafa"; el(g, x + w * .64, y + h * .36, 4.4, 4.4); g.fillStyle = "rgba(128,148,176,.55)"; g.beginPath(); g.moveTo(x, y + h); for (let i = 0; i <= w; i += 2) g.lineTo(x + i, y + h - 9 - Math.sin(i * .2 + x) * 2 - Math.sin(i * .9) * 1); g.lineTo(x + w, y + h); g.fill(); g.restore();
    g.fillStyle = "#76819e"; g.fillRect(x + w / 2 - 1, y, 2, h); g.fillRect(x, y + h * .46, w, 1.6); g.fillStyle = "rgba(230,238,246,.5)"; g.fillRect(x + w / 2 - 1, y, .5, h);
    g.fillStyle = "#99a4bd"; g.fillRect(x - 6, y + h + 2, w + 12, 3); g.fillStyle = "#dbe4ec"; g.fillRect(x - 6, y + h + 2, w + 12, .8); g.fillStyle = "rgba(24,26,46,.3)"; g.fillRect(x - 5, y + h + 5, w + 10, 1.6); };
  const bed = (g, k, x, f) => { // foot end left at x, f = floor under the legs; 148 long
    const top = f - 25, W = 148; g.fillStyle = "#14172a"; for (let i = 3; i; i--) { g.globalAlpha = .2; el(g, x + W / 2, f - 1, W / 2 + i * 3, 1.6 + i * 1.5); } g.globalAlpha = .75; g.fillRect(x + 5, f - 11, W - 9, 11); g.globalAlpha = 1;
    // headboard with bars, far end
    g.fillStyle = "#4b5069"; g.fillRect(x + W - 5, f - 48, 5, 48); g.fillStyle = "#8d96b0"; g.fillRect(x + W - 5, f - 48, 1.1, 40); g.fillStyle = "#6b7390"; el(g, x + W - 2.5, f - 49.4, 3.2, 3.2); g.fillStyle = "#a5afc6"; el(g, x + W - 3.3, f - 50.4, 1.2, 1.2);
    // rail and mattress
    g.fillStyle = "#5b5f7a"; g.fillRect(x + 4, f - 15, W - 8, 6); g.fillStyle = "#b08a86"; g.fillRect(x + 4, f - 15, 60, .8); g.fillStyle = "#3b4059"; g.fillRect(x + 4, f - 10, W - 8, 1.2);
    let q = g.createLinearGradient(x, 0, x + W, 0); q.addColorStop(0, "#d9b9ae"); q.addColorStop(.35, "#aab0c6"); q.addColorStop(1, "#939dba"); g.fillStyle = q; rr(g, x + 4, top, W - 9, 11, 3); g.fillStyle = "rgba(225,234,244,.75)"; rr(g, x + 46, top - .6, W - 53, 2.2, 1); g.fillStyle = "rgba(52,56,84,.3)"; g.fillRect(x + 5, top + 8.4, W - 11, 2.4);
    // pillow, still dented
    q = g.createLinearGradient(0, top - 12, 0, top + 3); q.addColorStop(0, "#edf3f7"); q.addColorStop(1, "#98a2be"); g.fillStyle = q; g.beginPath(); g.moveTo(x + 104, top + 1.5); g.bezierCurveTo(x + 97, top - 6, x + 104, top - 10, x + 111, top - 8.6); g.bezierCurveTo(x + 118, top - 3.4, x + 125, top - 4.4, x + 130, top - 10.6); g.bezierCurveTo(x + 142, top - 13, x + 143, top - 3, x + 139, top + 1.5); g.fill(); g.strokeStyle = "rgba(96,106,140,.55)"; ln(g, .7, x + 115, top - 5, x + 117, top - 1.6); ln(g, .7, x + 126, top - 6, x + 123, top - 2.4); ln(g, .6, x + 135, top - 8, x + 133, top - 4);
    // blanket thrown back in a heap, one corner down to the floor
    const outline = () => { g.beginPath(); g.moveTo(x + 7, top + 12); g.bezierCurveTo(x + 5, top - 2, x + 11, top - 6, x + 18, top - 5); g.bezierCurveTo(x + 24, top - 13, x + 33, top - 14, x + 38, top - 8); g.bezierCurveTo(x + 43, top - 18, x + 57, top - 17, x + 60, top - 8); g.bezierCurveTo(x + 68, top - 13, x + 78, top - 9, x + 79, top - 2); g.bezierCurveTo(x + 86, top + 2, x + 81, top + 8, x + 77, top + 11); g.bezierCurveTo(x + 78, f - 7, x + 83, f - 3, x + 87, f + 1.5); g.bezierCurveTo(x + 74, f + 4, x + 62, f + 3, x + 50, f + 2); g.bezierCurveTo(x + 56, f - 6, x + 50, top + 15, x + 42, top + 13); g.bezierCurveTo(x + 30, top + 17, x + 18, top + 11, x + 7, top + 12); };
    g.save(); outline(); q = g.createLinearGradient(x, 0, x + 88, 0); q.addColorStop(0, "#d79f86"); q.addColorStop(.35, "#a08ba6"); q.addColorStop(.7, "#7d83a6"); q.addColorStop(1, "#666f96"); g.fillStyle = q; g.fill(); g.clip();
    q = g.createLinearGradient(0, top - 15, 0, f); q.addColorStop(0, "rgba(226,234,246,.45)"); q.addColorStop(.35, "rgba(226,234,246,0)"); q.addColorStop(1, "rgba(38,40,68,.55)"); g.fillStyle = q; g.fillRect(x, top - 20, 100, 60);
    // soft hollows between the lumps, then a few thin creases of unlike length
    const soft = (X, Y, rx, ry, rot, c, al) => { g.save(); g.translate(x + X, top + Y); g.rotate(rot); g.scale(1, ry / rx); k.glow(g, 0, 0, rx, c, al, false); g.restore(); };
    [[19, 1, 13, 5, 1.9], [38, -3, 15, 5, 1.25], [61, -1, 14, 6, 1.75], [30, 10, 24, 4, .1], [55, 9, 12, 6, .7], [66, 20, 13, 4, 1.4], [79, 24, 9, 3, 1.1]].forEach((c) => soft(...c, "#3a3560", .75)); [[13, 0, 9, 5, 1.2], [28, -6, 9, 5, -.3], [49, -11, 11, 4, .1], [71, -5, 9, 4, .3], [59, 16, 11, 3, 1.4], [73, 17, 11, 3, 1.25]].forEach((c) => soft(...c, "#ffe6d8", .5));
    g.lineCap = "round"; [[20, -4, 16, 3, 23, 8, 1], [38, -7, 35, 0, 40, 5, 1.1], [60, -7, 53, -1, 47, 1, 1], [60, -7, 63, 0, 72, 3, .8], [57, 12, 64, 16, 63, 28, 1], [70, 9, 71, 18, 78, 26, .9], [28, 6, 36, 9, 47, 6, .8], [48, -14, 46, -10, 48, -6, .6]].forEach((c) => { g.strokeStyle = "rgba(52,46,84,.42)"; g.lineWidth = c[6]; g.beginPath(); g.moveTo(x + c[0], top + c[1]); g.quadraticCurveTo(x + c[2], top + c[3], x + c[4], top + c[5]); g.stroke(); });
    g.strokeStyle = "rgba(236,238,248,.26)"; g.lineWidth = 1; outline(); g.stroke();
    g.restore();
    // foot end: low posts and bars, warm on the lamp side
    g.fillStyle = "#59556f"; g.fillRect(x, f - 35, 5, 35); g.fillStyle = "#ffcb9a"; g.fillRect(x, f - 35, 1.2, 34); g.fillStyle = "#8a7484"; el(g, x + 2.5, f - 36.4, 3.2, 3.2); g.fillStyle = "#ffd9ac"; el(g, x + 1.5, f - 37, 1.2, 1.4); };
  const door = (g, k, x, B) => { g.fillStyle = "#565c77"; g.fillRect(x - 3, B - 92, 44, 92); g.fillStyle = "#161a2c"; g.fillRect(x, B - 89, 38, 89); const q = g.createLinearGradient(x, 0, x + 13, 0); q.addColorStop(0, "#8fa3c0"); q.addColorStop(1, "#5c6d8e"); g.fillStyle = q; g.fillRect(x, B - 89, 12, 89);
    g.fillStyle = "#646a87"; poly(g, x + 12, B - 86, x + 38, B - 89, x + 38, B, x + 12, B + 4); g.fillStyle = "rgba(34,38,62,.32)"; [[-78, 34], [-38, 30]].forEach((c) => poly(g, x + 17, B + c[0] + 1.5, x + 33, B + c[0], x + 33, B + c[0] + c[1], x + 17, B + c[0] + c[1] + 2)); g.fillStyle = "#c9a68f"; g.fillRect(x + 36.8, B - 89, 1.2, 89); g.fillStyle = "#e8c49a"; el(g, x + 15, B - 42, 1.5, 1.5); };
  const chest = (g, k, x, f) => { g.fillStyle = "#14172a"; g.globalAlpha = .45; el(g, x + 30, f, 36, 3.4); g.globalAlpha = 1; const q = g.createLinearGradient(x, 0, x + 62, 0); q.addColorStop(0, "#8c7a90"); q.addColorStop(.5, "#5f6482"); q.addColorStop(1, "#484e6a"); g.fillStyle = q; g.fillRect(x, f - 34, 60, 34); g.fillStyle = "#a9a2b8"; g.fillRect(x - 2, f - 36, 64, 2.6); g.fillStyle = "#d8b6a4"; g.fillRect(x - 2, f - 36, 1.4, 2.6); g.fillRect(x, f - 33, .9, 33);
    for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { g.strokeStyle = "rgba(32,34,58,.5)"; g.lineWidth = .8; g.strokeRect(x + 4 + i * 27, f - 30 + j * 14, 25, 12); g.fillStyle = "#c8bccb"; el(g, x + 16.5 + i * 27, f - 24 + j * 14, 1.2, 1.2); }
    [["#8791b2", 3, 13], ["#b18e94", 4, 11], ["#6f7698", 3, 14], ["#a59dbb", 4, 12]].reduce((a, c) => { g.fillStyle = c[0]; g.fillRect(a, f - 36 - c[2], c[1], c[2]); g.fillStyle = "rgba(255,220,190,.4)"; g.fillRect(a, f - 36 - c[2], .7, c[2]); return a + c[1] + .5; }, x + 6);
    g.fillStyle = "#7c86a4"; el(g, x + 44, f - 42.4, 6.4, 6.4); g.fillStyle = "#a7afc6"; el(g, x + 42.4, f - 44, 3.6, 3.4); g.fillStyle = "#4a4f6a"; g.fillRect(x + 40, f - 37, 8, 1.4); };
  const toy = (k, s, n, d, c, q) => make(34, 40, q, (g) => { g.translate(17, 38); g.scale(.68, .68); g.fillStyle = g.strokeStyle = c; g.lineCap = "round"; F[n](g, 0, 0); g.globalCompositeOperation = "source-atop";
    // painted bands, then light from the lamp's side and dark away from it
    g.fillStyle = "rgba(255,240,222,.4)"; if (n === "soldier" || n === "tall") { g.fillRect(-9, -13, 18, 1.4); g.fillRect(-9, -9, 18, 1); } else if (n === "horse") { g.fillRect(-2, -14, 5, 11); } else if (n === "house") { g.fillStyle = "rgba(120,60,64,.6)"; g.fillRect(-12, -30, 24, 13); } else if (n === "duck") { g.fillStyle = "rgba(196,110,70,.8)"; g.fillRect(-15, -16, 6.4, 7); }
    const e = g.createLinearGradient(-11, 0, 11, 0), a = d < 0 ? 1 : 0; e.addColorStop(a, "rgba(255,226,178,.75)"); e.addColorStop(.5, "rgba(120,80,96,.1)"); e.addColorStop(1 - a, "rgba(38,34,64,.72)"); g.fillStyle = e; g.fillRect(-30, -60, 60, 62); });
  const forest = (k, s, seed, gap, wd, tw) => make(tw, s.B, 1.5, (g) => { const r = k.rng(seed), B = s.B, n = Math.round(tw / gap); g.fillStyle = g.strokeStyle = "#2b2d4a"; g.lineCap = "round";
    for (let i = 0; i < n; i++) { const x = (i + .2 + r() * .6) * tw / n, kind = r(), z = wd * (.65 + r() * .7), ln2 = (r() - .5) * 12, seedling = [r(), r(), r(), r(), r(), r(), r(), r()];
      for (const o of [-tw, 0, tw]) { g.save(); g.translate(x + o, B); if (x + o > -70 && x + o < tw + 70) {
        if (kind < .28) { const hh = 46 + seedling[0] * 24; g.fillRect(-z * .3, -hh * .5, z * .6, hh * .5); for (let j = 0; j < 4; j++) { const y = -hh * (.2 + j * .2), e = z * (2.5 - j * .5); poly(g, -e, y, 0, y - hh * .34, e, y); } }   // toy fir
        else { g.beginPath(); g.moveTo(-z * .8, 0); g.quadraticCurveTo(-z * .4, -14, ln2 * .4 - z * .36, -55); g.lineTo(ln2 - z * .24, -B); g.lineTo(ln2 + z * .24, -B); g.lineTo(ln2 * .4 + z * .36, -55); g.quadraticCurveTo(z * .4, -14, z * .9, 0); g.fill();
          for (let j = 0; j < 5; j++) { const y = -30 - j * 14 - seedling[j] * 9, d = (j + (kind > .6 ? 1 : 0)) % 2 ? 1 : -1, l = (13 + seedling[j + 2] * 17), bx = ln2 * .4 * Math.min(1, -y / 55); g.lineWidth = Math.max(.9, z * .26 - j * .15); g.beginPath(); g.moveTo(bx, y); g.quadraticCurveTo(bx + d * l * .6, y - 2, bx + d * l, y - 13 - seedling[j] * 8); g.moveTo(bx + d * l * .55, y - 4); g.quadraticCurveTo(bx + d * l * .9, y - 3, bx + d * l * 1.35, y - 7); g.stroke(); } } }
        g.restore(); } } });
  const build = (W, H, u, k, z) => { const w = W / u, h = H / u, B = h - 42, lx = w > 600 ? w * .34 : w * .335, wide = w > 600, s = S = { key: W + "/" + H + "/" + u, w, h, B, lx, wide, ly: h - 15 }, q = u * z; s.q = q;
    s.bx = lx + 118; s.wx = lx + 176; s.wy = B - 71; s.wins = [[s.wx, s.wy, 50, 39]]; if (w > 700) s.wins.push([w - 118, s.wy, 50, 39]);
    s.day = make(w, B, q, (g) => wall(g, k, s, 0)); s.dream = make(w, B, 1.5, (g) => wall(g, k, s, 1));
    s.floor = make(w, h - B, q, (g) => { g.translate(0, -B); const r = k.rng(9); let e = g.createLinearGradient(0, B, 0, h); e.addColorStop(0, "#565069"); e.addColorStop(.5, "#3e3b56"); e.addColorStop(1, "#1c1c30"); g.fillStyle = e; g.fillRect(0, B, w, h - B);
      const sp = (x, y, rx, ry, c, a) => { g.save(); g.translate(x, y); g.scale(1, ry / rx); k.glow(g, 0, 0, rx, c, a, false); g.restore(); }; sp(lx, h - 17, 215, 46, "#e09a72", .85); sp(lx, h - 16, 110, 24, "#ffd09a", .7);
      s.wins.forEach((v) => { g.fillStyle = "rgba(196,216,234,.13)"; for (const i of [0, 1]) poly(g, v[0] + i * 27 - 22, B + 14, v[0] + 23 + i * 27 - 22, B + 14, v[0] + 23 + i * 29 - 46, h - 2, v[0] + i * 29 - 48, h - 2); });
      [0, 5, 12, 22, 34].forEach((y, j) => { g.fillStyle = "rgba(28,24,48,.42)"; g.fillRect(0, B + y, w, .5 + j * .15); g.fillStyle = "rgba(255,226,196,.13)"; g.fillRect(0, B + y + .7 + j * .15, w, .5); for (let x = r() * 60; x < w; x += 60 + r() * 60) { g.fillStyle = "rgba(28,24,48,.4)"; g.fillRect(x, B + y, .7, [5, 7, 10, 12, 10][j]); } });
      for (let i = 0; i < w * .5; i++) { g.fillStyle = r() < .5 ? "rgba(30,24,50,.16)" : "rgba(255,220,190,.09)"; g.fillRect(r() * w, B + 1 + r() * 40, 6 + r() * 22, .4); }
      e = g.createLinearGradient(0, B, 0, B + 5); e.addColorStop(0, "rgba(24,22,44,.45)"); e.addColorStop(1, "rgba(24,22,44,0)"); g.fillStyle = e; g.fillRect(0, B, w, 5);
      // round braided rug
      g.fillStyle = "rgba(22,20,40,.4)"; el(g, lx, h - 13, 85, 11.4); [["#6f6788", 1], ["#b78f92", .9], ["#8b7f9f", .79], ["#e3b592", .67], ["#9a86a0", .55], ["#f3cda2", .42], ["#d3a48f", .29]].forEach((c) => { g.fillStyle = c[0]; el(g, lx, h - 14.4, 83 * c[1], 10.8 * c[1]); });
      for (let i = 0; i < 260; i++) { const a = r() * TAU, d = .3 + r() * .7; g.fillStyle = i % 2 ? "rgba(255,238,214,.22)" : "rgba(50,38,68,.22)"; g.fillRect(lx + Math.cos(a) * 82 * d, h - 14.4 + Math.sin(a) * 10.6 * d, 2.4, .5); }
      e = g.createLinearGradient(lx - 85, 0, lx + 85, 0); e.addColorStop(0, "rgba(40,36,62,.5)"); e.addColorStop(.3, "rgba(40,36,62,0)"); e.addColorStop(.7, "rgba(40,36,62,0)"); e.addColorStop(1, "rgba(40,36,62,.5)"); g.fillStyle = e; el(g, lx, h - 14.4, 83, 10.8); });
    s.toys = [["house", -92, "#a9a3bb"], ["horse", -63, "#c08d7c"], ["soldier", -36, "#8792ae"], ["duck", 27, "#e2c08c"], ["rabbit", 54, "#b9a8c2"], ["tall", 82, "#9a7f9c"]].map((c, i) => ({ n: c[0], d: c[1], y: h - 29.5 - (i % 2) * 1.2, x: lx + c[1], c: toy(k, s, c[0], c[1], c[2], q) }));
    s.front = make(w, h, q, (g) => { s.wins.forEach((v) => win(g, k, ...v)); bed(g, k, s.bx, h - 33); if (wide) { door(g, k, 34, B); if (w > 760) chest(g, k, s.bx + 192, h - 37); }
      s.toys.forEach((o) => { g.fillStyle = "#231f38"; g.globalAlpha = .4; el(g, o.x, o.y + .3, 9, 1.5); g.globalAlpha = 1; g.drawImage(o.c, o.x - 17, o.y - 38, 34, 40); });
      // lamp: turned foot and a round milk-glass shade; beside it the music box
      const y = s.ly; g.fillStyle = "rgba(60,36,54,.45)"; el(g, lx, y + 1.4, 11, 2.2); g.fillStyle = "#8a5f5c"; rr(g, lx - 6, y - 2.6, 12, 4, 1.6); g.fillStyle = "#ffdcae"; g.fillRect(lx - 5, y - 2.8, 10, .8); g.fillStyle = "#a87468"; g.fillRect(lx - 2, y - 5.6, 4, 3.2);
      const e = g.createRadialGradient(lx - 1, y - 11, 0, lx, y - 11, 8.4); e.addColorStop(0, "#fffdf2"); e.addColorStop(.55, "#fff0c8"); e.addColorStop(1, "#ffc98c"); g.fillStyle = e; g.beginPath(); g.moveTo(lx - 8, y - 6); g.bezierCurveTo(lx - 9.6, y - 21, lx + 9.6, y - 21, lx + 8, y - 6); g.quadraticCurveTo(lx, y - 4, lx - 8, y - 6); g.fill();
      const X = lx + 27, Y = y + 2; g.fillStyle = "rgba(50,34,56,.5)"; el(g, X + 3, Y, 9, 1.7); g.fillStyle = "#7a5a70"; g.fillRect(X - 6, Y - 7, 13, 7.4); g.fillStyle = "#ffcd98"; g.fillRect(X - 6, Y - 7, 1.1, 7.4); g.fillStyle = "#c08f86"; g.fillRect(X - 6.6, Y - 8, 14.2, 1.6); g.fillStyle = "#e9c093"; g.fillRect(X - 3, Y - 4.4, 7, .7); g.fillRect(X - 3, Y - 2.6, 7, .7); });
    s.near = make(w, 60, q, (g) => { const y = 60; g.fillStyle = "#11131f"; const blk = (x, yy, z, a) => { g.save(); g.translate(x, yy); g.rotate(a); g.fillStyle = "#171829"; g.fillRect(-z / 2, -z, z, z); g.fillStyle = "rgba(255,196,146,.5)"; g.fillRect(z / 2 - .9, -z, .9, z); g.fillStyle = "rgba(255,206,160,.24)"; g.fillRect(-z / 2, -z, z, .8); g.strokeStyle = "rgba(190,160,176,.2)"; g.lineWidth = .8; g.strokeRect(-z / 2 + 2.6, -z + 2.6, z - 5.2, z - 5.2); g.restore(); };
      blk(7, y - 3, 17, 0); blk(25, y - 2, 16, .05); blk(13, y - 20, 15, -.12); const e = g.createRadialGradient(w - 19, y - 16, 1, w - 14, y - 10, 11.5); e.addColorStop(0, "#5a4c62"); e.addColorStop(.5, "#30304a"); e.addColorStop(1, "#191a2c"); g.fillStyle = e; el(g, w - 14, y - 10, 11, 11); g.strokeStyle = "rgba(255,200,154,.42)"; g.lineWidth = .9; g.beginPath(); g.arc(w - 14, y - 10, 10.5, 2.6, 4.4); g.stroke(); g.strokeStyle = "rgba(170,160,190,.2)"; g.beginPath(); g.ellipse(w - 14, y - 10, 4, 10.6, .4, 0, TAU); g.stroke(); });
    s.vig = make(w, h, .5, (g) => { [[0, 70], [w, -70]].forEach((v) => { const e = g.createLinearGradient(v[0], 0, v[0] + v[1], 0); e.addColorStop(0, "rgba(16,18,32,.6)"); e.addColorStop(1, "rgba(16,18,32,0)"); g.fillStyle = e; g.fillRect(0, 0, w, h); }); });
    s.tw = Math.max(w + 30, 420); s.far = forest(k, s, 21, 19, 5, s.tw); s.mid = forest(k, s, 12, 46, 9, s.tw);
    s.sq = 1.7; s.sh = make(w, B, s.sq); return s; };
  SC["kid-a"] = { cd: "radiohead-kid-a", song: /^kid a$/i,
    back(g, W, H, u, k) { const z = g.getTransform().a, s = build(W, H, u, k, k.cl(z || 1, 1, 3)); g.save(); g.scale(u, u); g.drawImage(s.day, 0, 0, s.w, s.B); g.drawImage(s.floor, 0, s.B, s.w, s.h - s.B); g.restore(); },
    move(g, W, H, u, k, t, p) {
      const z0 = k.cl(g.getTransform().a || 1, 1, 3), s = S && S.key === W + "/" + H + "/" + u && S.q > z0 * u - .01 ? S : build(W, H, u, k, z0), { w, h, B, lx, ly } = s, a = k.ease((p - .1) / .75), tr = k.ease((p - .16) / .5), mar = k.ease((p - .28) / .14), leave = k.ease((p - .14) / .14), late = k.ease((p - .45) / .45), fl = .5 + .5 * Math.sin(t * 1.3) * Math.sin(t * .47 + 1);
      g.save(); g.scale(u, u);
      if (a > 0) { g.globalAlpha = a * .92; g.drawImage(s.dream, 0, 0, w, B); g.globalAlpha = 1; }
      k.glow(g, lx, B - 10, 120, "#ffb878", .07 + .06 * fl);
      // the forest comes up out of the skirting board and slides slowly the other way
      if (tr > 0) [[s.far, .3 - .15 * late, .9], [s.mid, .42 - .14 * late, 2]].forEach((c, i) => { const f = k.ease(tr * 1.35 - i * .35); if (f <= 0) return; const hh = B * (.3 + .7 * f), x = (t * c[2] % s.tw + s.tw) % s.tw; g.save(); g.beginPath(); g.rect(0, 0, w, B); g.clip(); g.globalAlpha = c[1] * f; g.transform(1, 0, 0, 1, 0, 0); const sh = Math.sin(t * .31 + i * 2) * (.012 + .05 * late); g.transform(1, 0, sh, 1, -sh * B, 0); for (let j = -1; j < 2; j++) if (x + j * s.tw < w + 12) g.drawImage(c[0], x + j * s.tw, B - hh, s.tw, hh); g.restore(); });
      // shadows are painted solid on a small canvas, so they join up and get a soft edge when laid on the wall
      const c = s.sh.getContext("2d"), q = s.sq, put = (x, y, z, sk) => c.setTransform(q * z, 0, -sk * q * z, q * z, x * q, y * q); c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, w, B); c.fillStyle = c.strokeStyle = "#292a47"; c.lineCap = "round"; c.lineJoin = "round";
      if (leave < 1) { s.toys.forEach((o, i) => { const x = lx + o.d * 1.86, sw = Math.sin(t * .7 + i * 1.7) * .02; put(x, B, 1.24 + .5 * leave, -o.d * .0016 + sw); F[o.n](c, leave * .4, t * .8 + i); }); }
      if (mar > 0) { const gap = 49, sp = 1 + .46 * late, n = Math.ceil((w + 210) / gap / 7) * 7, span = n * gap, m = .16 + .84 * a;
        // x, size, lean, step and stretch of marcher i when it stands at x0; the line opens out from the lamp as the song goes on
        const at = (i, x0) => { const x = lx + (x0 - lx) * sp, ph = t * 2.1 + i * 1.9; return { x, ph, y: B - .4 - Math.abs(Math.sin(ph)) * .9 * m, z: 1.06 + .24 * a + Math.min(1, Math.abs(x - lx) / 330) * .1, sk: k.cl(-(x - lx) * .0007, -.2, .2) + Math.sin(ph) * .012, m: k.cl(m * (.88 + .12 * Math.sin(i * 2.3)), 0, 1) }; };
        for (let i = 0; i < n; i++) { const x0 = ((i * gap - t * 5.2) % span + span) % span - 76, o = at(i, x0), nm = LINE[i % 7]; if (o.x > w + (nm === "child" ? 135 : 75) || o.x < -75) continue; let ex, ey;
          if (nm === "child") { const d = at(i - 1, x0 - gap), Y = -(4 + 22 * d.m) - 8; ey = (d.y + d.z * Y - o.y) / o.z; ex = (d.x + d.z * (11 - d.sk * Y) - o.x) / o.z + o.sk * ey; }
          put(o.x, o.y, o.z, o.sk); F[nm](c, o.m, o.ph, ex, ey); } }
      // fade the whole group at once, so no joint shows darker while it is half there
      const gone = leave < 1 ? leave : 1 - mar; c.setTransform(q, 0, 0, q, 0, 0); if (gone > 0) { c.globalAlpha = gone; hole(c, () => c.fillRect(0, 0, w + 1, B + 1)); }
      // shadows of the turning mobile, laid behind the walkers so they never show through them; they widen, climb and thin out into the wood
      const mx = lx + 8, my = B - 72 - 10 * a, turn = t * .32, R = 48 + 74 * a, zz = 2.3 + .5 * a; c.setTransform(q, 0, 0, q, 0, 0); c.globalCompositeOperation = "destination-over"; c.lineWidth = 1; c.globalAlpha = .58 * (1 - k.ease((p - .16) / .3));
      if (c.globalAlpha > 0) { c.beginPath(); c.moveTo(mx - Math.cos(turn) * R, my + 3); c.lineTo(mx + Math.cos(turn) * R, my - 3); c.moveTo(mx + Math.sin(turn) * R, my - 2); c.lineTo(mx - Math.sin(turn) * R, my + 2); for (let i = 0; i < 4; i++) { const x = mx + Math.cos(turn + i * TAU / 4) * R; c.moveTo(x, my); c.lineTo(x, my + 11 + i % 2 * 6); } c.stroke(); }
      c.globalAlpha = .64 * (1 - k.ease((p - .2) / .5)); if (c.globalAlpha > 0) for (let i = 0; i < 4; i++) { const an = turn + i * TAU / 4, x = mx + Math.cos(an) * R, y = my + 16 + i % 2 * 7 + Math.sin(t * .5 + i) * 1.5, f = .35 + .65 * Math.abs(Math.cos(t * .23 + i * 1.3)); c.save(); c.translate(x, y); c.scale(zz * f, zz); HANG[i](c); c.restore(); }
      c.globalCompositeOperation = "source-over";
      c.globalAlpha = 1; g.globalAlpha = .7 + .12 * a; g.drawImage(s.sh, 0, 0, w, B); g.globalAlpha = 1;
      // shadow on the floor between each toy and the wall, until the shadow walks off
      if (leave < 1) { g.fillStyle = k.col("#2a2440", .42 * (1 - leave)); g.beginPath(); s.toys.forEach((o) => { const x = lx + o.d * 1.86; g.moveTo(o.x - 5, o.y); g.lineTo(o.x + 5, o.y); g.lineTo(x + 9, B); g.lineTo(x - 9, B); g.closePath(); }); g.fill(); }
      const o = g.getTransform(); if (Math.abs(o.a - s.q) < 1e-6 && !o.e && !o.f) { g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(s.front, 0, 0); g.setTransform(o); } else g.drawImage(s.front, 0, 0, w, h);
      // twig outside and thin curtains breathing
      s.wins.forEach((v, n) => { const [x, y, ww, hh] = v, sw = Math.sin(t * .6 + n) * .8; g.strokeStyle = "rgba(86,102,134,.7)"; g.lineWidth = .9; g.beginPath(); g.moveTo(x, y + 26); g.quadraticCurveTo(x + 10, y + 22, x + 21, y + 11 + sw); g.moveTo(x + 9, y + 22.6); g.quadraticCurveTo(x + 14, y + 22, x + 20, y + 23 + sw); g.moveTo(x + 14, y + 18); g.lineTo(x + 14.6, y + 9 + sw); g.stroke();
        [-1, 1].forEach((d) => { const e = d < 0 ? x - 5 : x + ww + 5, b = Math.sin(t * .5 + d + n) * 1.8 + 1.8; g.fillStyle = d < 0 ? "rgba(202,192,212,.88)" : "rgba(164,176,204,.88)"; g.beginPath(); g.moveTo(e, y - 5); g.lineTo(e - d * 13, y - 5); g.bezierCurveTo(e - d * 12, y + 14, e - d * (8 + b), y + 24, e - d * (8 + b), y + hh + 8); g.quadraticCurveTo(e - d * 4, y + hh + 9.6, e + d, y + hh + 8); g.fill(); g.strokeStyle = "rgba(92,96,132,.35)"; g.lineWidth = .8; g.beginPath(); for (const f of [.3, .65]) { g.moveTo(e - d * 13 * f, y - 5); g.quadraticCurveTo(e - d * 11 * f, y + 20, e - d * (8 + b) * f, y + hh + 8); } g.stroke(); }); });
      // the real mobile, small, on its long thread; far arms first
      const cx = lx + 8, cy = B - 63; g.strokeStyle = "rgba(240,222,206,.6)"; g.lineWidth = .5; g.beginPath(); g.moveTo(cx, 0); g.lineTo(cx, cy); for (let i = 0; i < 4; i++) { const an = turn + i * TAU / 4, x = cx + Math.cos(an) * 19, y = cy + Math.sin(an) * 2.4; g.moveTo(x, y); g.lineTo(x, y + 8 + i % 2 * 4); } g.stroke(); g.strokeStyle = "#b98a78"; g.lineWidth = 1.2; g.beginPath(); for (let i = 0; i < 2; i++) { const an = turn + i * TAU / 4, X = Math.cos(an) * 19, Y = Math.sin(an) * 2.4; g.moveTo(cx - X, cy - Y); g.lineTo(cx + X, cy + Y); } g.stroke();
      for (let i = 0; i < 4; i++) { const an = turn + i * TAU / 4, e = Math.cos(t * .23 + i * 1.3); g.save(); g.translate(cx + Math.cos(an) * 19, cy + Math.sin(an) * 2.4 + 11 + i % 2 * 4); g.scale(.35 + .65 * Math.abs(e), 1); g.fillStyle = HC[i]; HANG[i](g); g.restore(); }
      // lamp glow, music box handle and its small notes of dust
      k.glow(g, lx, ly - 11, 34, "#ffc07a", .5 + .1 * fl); k.glow(g, lx, ly - 11, 13, "#fff0cc", .4);
      const hx = lx + 34, hy = ly - 2, ha = t * 1.7; g.strokeStyle = "#f0cb9c"; g.lineWidth = 1; g.beginPath(); g.moveTo(hx, hy); g.lineTo(hx + 1.6, hy); g.lineTo(hx + 1.6 + Math.cos(ha) * 1, hy + Math.sin(ha) * 3.6); g.stroke(); g.fillStyle = "#fff0d2"; el(g, hx + 2.4 + Math.cos(ha), hy + Math.sin(ha) * 3.6, 1, 1);
      g.fillStyle = "#ffe6bd"; for (let i = 0; i < 16; i++) { const f = ((t * .035 + i * .618) % 1 + 1) % 1, x = lx + Math.sin(i * 2.4) * 74 + Math.sin(t * .3 + i) * 5; g.globalAlpha = Math.sin(f * 3.14) * .55; g.fillRect(x, h - 24 - f * 62, .9, .9); } g.globalAlpha = 1;
      g.drawImage(s.vig, 0, 0, w, h); g.drawImage(s.near, 0, h - 60, w, 60); g.restore();
    } };
}
{
  // lengths in units of u. The hall is a real perspective: eye 1 world unit above the floor, d = F / Z = pixels per world unit, floor at y = hor + d
  const F = 330, ZC = 7.6, ZW = 13.6, R0 = 2.9; let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  // place on the oval track: q = 0..1 round the loop, r = lane radius. All lanes share one clock, so the gaps between skaters hold. Front goes right, back goes left
  const track = (s, q, r) => { q -= Math.floor(q); const L = s.L, P = Math.PI * R0, T = 4 * L + 2 * P; let e = q * T; if (e < 2 * L) return [e - L, ZC - r, 1, 0]; e -= 2 * L; if (e < P) { const a = e / R0 - Math.PI / 2; return [L + r * Math.cos(a), ZC + r * Math.sin(a), -Math.sin(a), Math.cos(a)]; } e -= P; if (e < 2 * L) return [L - e, ZC + r, -1, 0]; const a = (e - 2 * L) / R0 + Math.PI / 2; return [-L + r * Math.cos(a), ZC + r * Math.sin(a), -Math.sin(a), Math.cos(a)]; };
  const oval = (g, s, r) => { g.beginPath(); for (let i = 0; i <= 120; i++) { const c = track(s, i / 120, r), d = F / c[1]; g.lineTo(s.w / 2 + c[0] * d, s.hor + d); } g.closePath(); };
  const bayX = (s, i) => s.bx + (i - s.nb) * 78;

  const wall = (g, k, s, lit) => {
    const { w, hor, wb } = s, C = (a, b) => lit ? b : a, R = (c, x, y, a, b) => { g.fillStyle = c; g.fillRect(x, y, a, b); };
    k.sky(g, w, wb, [[0, C("#0d0817", "#1e0f28")], [.45, C("#1b1129", "#47203f")], [.8, C("#2f1c3b", "#7c3a4c")], [1, C("#38213f", "#8e4550")]]);
    // roof trusses
    g.lineWidth = 1.6; g.strokeStyle = C("#120b1d", "#331730"); for (let y = 20; y < 58; y += 15) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    for (let i = -1; bayX(s, i) < w + 90; i++) { const x = bayX(s, i); g.beginPath(); g.moveTo(x, 58); g.lineTo(x + 39, 20); g.lineTo(x + 78, 58); g.stroke(); }
    // painted stripes run along the wall, then sweep up to the roof
    ["#2f8a86", "#f0b04e", "#d9693c"].forEach((c, i) => { g.strokeStyle = k.mix(c, "#2b1938", C(.6, .06)); g.lineWidth = 3; const y = wb - 18.5 - i * 3.6, r = 24 - i * 3.6, x = s.bx - 8 - i * 3.6; g.beginPath(); g.moveTo(-4, y); g.lineTo(x - r, y); g.arc(x - r, y - r, r, Math.PI / 2, 0, true); g.lineTo(x, 0); g.stroke(); });
    // timber boarding on the lower wall
    let q = g.createLinearGradient(0, wb - 15, 0, wb); q.addColorStop(0, C("#46293d", "#b5683f")); q.addColorStop(1, C("#2a1930", "#7a3c38")); g.fillStyle = q; g.fillRect(0, wb - 15, w, 15);
    g.globalAlpha = .3; for (let x = 2; x < w; x += 4) R(C("#1a1024", "#4d2433"), x, wb - 14, .5, 14); g.globalAlpha = 1; R(C("#7a5250", "#ffcb7e"), 0, wb - 15.6, w, .9); R(C("#1a1024", "#55283a"), 0, wb - 14.7, w, .7);
    for (let i = -1; bayX(s, i) < w + 90; i++) { const x = bayX(s, i), hatch = i === s.nb;
      // window or skate counter in the bay
      if (hatch) { const X = x + 14, Y = wb - 37, bw = 50; k.glow(g, X + 25, Y + 12, 52, "#ffa94e", C(.3, .4));
        R(C("#7a4a42", "#d98c4c"), X - 2, Y - 2, bw + 4, 27); q = g.createLinearGradient(0, Y, 0, Y + 23); q.addColorStop(0, C("#d99548", "#ffd88c")); q.addColorStop(1, C("#8c4a3a", "#e08c4c")); g.fillStyle = q; g.fillRect(X, Y, bw, 23);
        for (let r = 0; r < 3; r++) { R("#6e3436", X, Y + 6.6 + r * 6.4, bw, .9); for (let n = 0; n < 9; n++) { if ((n * 5 + r * 3) % 7 === 0) continue; const a = X + 1.6 + n * 5.4, b = Y + 6.4 + r * 6.4; g.fillStyle = ["#5c2438", "#256a6c", "#f8e6c0", "#8a3a34"][(n + r * 2) % 4]; g.fillRect(a, b - 4.3, 1.7, 3); g.fillRect(a, b - 2.6, 3.4, 1.4); R("#33182c", a + .1, b - 1, 1, 1); R("#33182c", a + 2.2, b - 1, 1, 1); } }
        R(C("#53304a", "#7c3c48"), X - 4, Y + 23, bw + 8, 15); R(C("#d99a5c", "#ffe0a0"), X - 5, Y + 22.4, bw + 10, 1.5); for (let n = 0; n < 5; n++) { R(C("#3d2238", "#a4583f"), X - 1.5 + n * 10.8, Y + 26, 9, 9.5); }
      } else { const X = x + 23, Y = wb - 54, bw = 32; R(C("#53364a", "#b06a4a"), X - 1.8, Y - 1.8, bw + 3.6, 28.6); q = g.createLinearGradient(0, Y, 0, Y + 25); q.addColorStop(0, C("#1f5668", "#2a5668")); q.addColorStop(1, C("#5fa39f", "#6a9c98")); g.fillStyle = q; g.fillRect(X, Y, bw, 25);
        // roofs outside
        g.fillStyle = C("#173544", "#23404e"); const m = (i + 9) * 7; for (let n = 0; n < 5; n++) { const a = 5 + (m * (n + 3)) % 8; g.fillRect(X + n * 6.4, Y + 25 - a, 6.4, a); } R("#ffd27a", X + 8, Y + 21, 1.1, 1.3); R("#ffd27a", X + 21, Y + 19.5, 1.1, 1.3);
        for (let n = 1; n < 4; n++) R(C("#53364a", "#b06a4a"), X + n * bw / 4 - .5, Y, 1, 25); R(C("#53364a", "#b06a4a"), X, Y + 11, bw, 1); R(C("#80606a", "#ffc987"), X - 3, Y + 25.4, bw + 6, 1.4); }
      // pillar with a globe lamp
      R(C("#21142e", "#5c2c40"), x - 4, 0, 8, wb); R(C("#442b46", "#a85d4c"), x - 3, 0, 1.2, wb); R(C("#160d20", "#3e1d34"), x + 2.6, 0, 1.4, wb); R(C("#3a2340", "#8c4a48"), x - 5, wb - 5, 10, 5);
      R("#c98a4a", x - .6, wb - 33, 1.2, 5); k.glow(g, x, wb - 36, C(26, 46), "#ffab52", C(.42, .6)); g.fillStyle = C("#e8a455", "#ffedbd"); g.beginPath(); g.arc(x, wb - 36, 3.1, 0, 7); g.fill(); g.fillStyle = C("#ffd084", "#fffbe6"); g.beginPath(); g.arc(x - .8, wb - 36.8, 1.4, 0, 7); g.fill();
      // bench against the boards
      if (!hatch) { const X = x + 19, c = C("#80544a", "#f0b064"), dk = C("#1c1127", "#54283a"); R(dk, X + 1, wb - 1, 38, 1.6); R(C("#5b3a45", "#c07a48"), X, wb - 9.5, 40, 1.3); R(C("#5b3a45", "#c07a48"), X, wb - 7.4, 40, 1.1); R(c, X - 1, wb - 4.7, 42, 1.3); for (const n of [2, 19, 36]) R(dk, X + n, wb - 9.5, 1.3, 9.5); }
    }
  };

  const world = (g, k, s, lit) => {
    const { w, h, hor, wb, q } = s, r = k.rng(12), C = (a, b) => lit ? b : a, cx = w / 2, W2 = make(w, wb, q, (o) => wall(o, k, s, lit));
    let e = g.createLinearGradient(0, wb, 0, h); [[0, C("#6b4244", "#eda450")], [.28, C("#5e3840", "#dc8b40")], [.62, C("#43283a", "#b56238")], [1, C("#1c1126", "#5f2d34")]].forEach((v) => e.addColorStop(v[0], v[1])); g.fillStyle = e; g.fillRect(0, wb, w, h - wb);
    // boards, running towards us
    const d0 = wb - hor, d1 = h - hor, bw = .17, n = Math.ceil(cx / d0 / bw) + 1;
    for (let i = -n; i < n; i++) { const X = i * bw; for (let a = d0; a < d1;) { const Z = F / a, b = Math.min(d1, F / Math.max(1, Z - 1.4 - r() * 3.2)); g.fillStyle = r() < .5 ? C("#8c5a4c", "#ffcb70") : C("#1f1228", "#7c3a30"); g.globalAlpha = .03 + r() * .17; g.beginPath(); g.moveTo(cx + X * a, hor + a); g.lineTo(cx + (X + bw) * a, hor + a); g.lineTo(cx + (X + bw) * b, hor + b); g.lineTo(cx + X * b, hor + b); g.fill(); g.globalAlpha = .28; g.fillStyle = C("#180d20", "#5a2628"); g.fillRect(cx + X * b, hor + b, bw * b, .35); a = b; }
      g.globalAlpha = C(.4, .34); g.strokeStyle = C("#1a0f22", "#6a2e2c"); g.lineWidth = .45; g.beginPath(); g.moveTo(cx + X * d0, wb); g.lineTo(cx + X * d1, h); g.stroke(); }
    g.globalAlpha = 1;
    // painted island and lines in the middle of the oval
    g.save(); oval(g, s, .85); g.fillStyle = C("#2a6468", "#2c8480"); g.globalAlpha = C(.32, .5); g.fill(); g.globalAlpha = C(.6, .85); g.strokeStyle = C("#a87a5c", "#ffe2a0"); g.lineWidth = 1; g.stroke(); oval(g, s, .62); g.globalAlpha *= .5; g.lineWidth = .6; g.stroke(); oval(g, s, 3.25); g.globalAlpha = C(.4, .6); g.strokeStyle = C("#4d8f8c", "#37938c"); g.lineWidth = 1.3; g.stroke(); g.restore();
    // the wall mirrored in the varnish, broken up by the boards
    const M = make(w, h - wb, q, (o) => { o.translate(0, wb * 1.15); o.scale(1, -1.15); o.drawImage(W2, 0, 0, w, wb); o.setTransform(q, 0, 0, q, 0, 0); o.globalCompositeOperation = "destination-in"; const f = o.createLinearGradient(0, 0, 0, h - wb); [[0, .62], [.3, .42], [.75, .16], [1, 0]].forEach((v) => f.addColorStop(v[0], "rgba(0,0,0," + v[1] + ")")); o.fillStyle = f; o.fillRect(0, 0, w, h - wb); });
    g.save(); for (const o of [-1.2, 0, 1.2]) { g.globalAlpha = C(.3, .24); g.drawImage(M, o, wb, w, h - wb); }
    // long lamp streaks
    g.globalCompositeOperation = "lighter"; for (let i = -1; bayX(s, i) < w + 90; i++) { const x = bayX(s, i); for (const v of [[3, .34], [7, .2], [15, .14]]) { g.save(); g.globalAlpha = 1; g.translate(x, wb + 30); g.scale(v[0] / 40, 1); k.glow(g, 0, 0, 40, "#ffb35a", v[1] * C(.75, 1)); g.restore(); } } { const x = s.bx + 39; g.save(); g.globalAlpha = 1; g.translate(x, wb + 12); g.scale(1, .5); k.glow(g, 0, 0, 52, "#ffa04a", C(.34, .4)); g.restore(); }
    g.restore();
    for (let i = 0; i < w * .7; i++) { const v = r(), y = wb + 3 + v * (h - wb); g.globalAlpha = .05 + r() * .13; g.fillStyle = C("#d09a78", "#fff0bc"); g.fillRect(r() * w, y, 2 + v * 9 * r(), .4); } g.globalAlpha = 1;
    // pool of light under the ball
    g.save(); g.translate(s.mx, s.hor + 44); g.scale(1, .24); k.glow(g, 0, 0, C(90, 165), C("#ff9c4c", "#ffd37c"), C(.3, .5)); g.restore();
    g.drawImage(W2, 0, 0, w, wb); e = g.createLinearGradient(0, wb, 0, wb + 5); e.addColorStop(0, "rgba(20,8,24,.55)"); e.addColorStop(1, "rgba(20,8,24,0)"); g.fillStyle = e; g.fillRect(0, wb, w, 5);
  };
  // low rail along the back of the rink, over the people who watch
  const backRail = (g, s, lit) => { const y = s.wb + 2.5, w = s.w, c = lit ? ["#ffd48a", "#c4773f", "#5a2a38"] : ["#a57560", "#64404a", "#1d1228"]; g.fillStyle = c[2]; g.globalAlpha = .4; g.fillRect(0, y, w, 1.6); g.globalAlpha = 1; for (let x = 6; x < w; x += 13) { g.fillStyle = c[2]; g.fillRect(x, y - 8, 1.7, 8.6); g.fillStyle = c[1]; g.fillRect(x, y - 8, .7, 8); } g.fillStyle = c[1]; g.fillRect(0, y - 4.6, w, 1); g.fillStyle = c[2]; g.fillRect(0, y - 8, w, 1.6); g.fillStyle = c[0]; g.fillRect(0, y - 8.8, w, 1.1); };
  // near rail: dark frame, bends back at both ends, with a pair of skates hung on it
  const nearY = (s, x) => { const e = Math.max(0, 1 - Math.min(x, s.w - x) / 110); return s.h - 17 - 17 * e * e; };
  const nearRail = (g, k, s, lit) => { const { w, h } = s, dk = lit ? "#2c1228" : "#0f0818", hi = lit ? "#f0a050" : "#805650", line = (o, lw, c) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); for (let x = -4; x <= w + 4; x += 4) g.lineTo(x, nearY(s, k.cl(x, 0, w)) + o); g.stroke(); };
    const n = Math.round(w / 66); for (let i = 0; i <= n; i++) { const x = 14 + i * (w - 28) / n, y = nearY(s, x); g.fillStyle = dk; g.fillRect(x - 2, y, 4, h - y + 2); g.fillStyle = hi; g.globalAlpha = .5; g.fillRect(x < s.mx ? x + 1.2 : x - 2, y + 2, .8, h - y); g.globalAlpha = 1; }
    line(9, 1.8, dk); line(0, 4, dk); line(-1.7, .8, hi);
    const x = w - 43, y = nearY(s, x); g.lineWidth = .7; g.strokeStyle = "#f2dcb0"; g.beginPath(); g.moveTo(x - 5, y + 6); g.quadraticCurveTo(x - 2, y - 5, x, y - 2.4); g.quadraticCurveTo(x + 2, y - 4, x + 5, y + 9); g.stroke();
    [[-9, 4], [2, 7]].forEach((c, i) => { g.save(); g.translate(x + c[0], y + c[1]); g.rotate(i ? .12 : -.08); g.fillStyle = lit ? "#2f8784" : "#1f5560"; g.beginPath(); g.moveTo(0, 0); g.lineTo(5, 0); g.lineTo(5.4, 5); g.quadraticCurveTo(10, 5.4, 10.4, 9); g.lineTo(0, 9); g.fill(); g.fillStyle = "#f2dcb0"; g.fillRect(0, 0, 5, 1); g.fillRect(0, 8.6, 10.4, 1); g.fillStyle = lit ? "#e87a42" : "#93503e"; for (const a of [2, 8]) { g.beginPath(); g.arc(a, 11, 1.7, 0, 7); g.fill(); } g.restore(); }); };

  // one skater, feet at 0,0, one unit tall. hx = heading sideways, wd = how much we see them from front or back, P = stride -1..1, up = arms up 0..1
  // cols = [body, far arm, legs, far leg, boots]
  const skater = (g, c, hx, wd, P, up, cols) => {
    const E = [Math.pow(Math.max(0, -P), 1.5), Math.pow(Math.max(0, P), 1.5)], low = c.st === 1 ? .035 : 0, hy = -.488 + low + .02 * Math.abs(P), px = -hx * (.03 + low), sx = px + hx * (.13 + low), sy = hy - .285, tw = .062 + .035 * wd;
    g.lineCap = g.lineJoin = "round";
    const leg = (i) => { const v = i ? 1 : -1, e = E[i], ax = hx * (.05 + v * .045 - (.37 + v * .045) * e) + v * wd * (.055 + .17 * e), ay = -.1 - .075 * e, ox = px + v * wd * .035, dx = ax - ox, dy = ay - hy, D = Math.hypot(dx, dy), m = Math.sqrt(Math.max(0, .053 - D * D / 4)) / D, kx = ox + dx / 2 + (dy * hx + v * wd * .05) * m, ky = hy + dy / 2 - dx * hx * m;
      g.strokeStyle = g.fillStyle = cols[i ? 2 : 3]; g.lineWidth = .098; g.beginPath(); g.moveTo(ox, hy); g.lineTo(kx, ky); g.stroke(); g.lineWidth = .07; g.beginPath(); g.moveTo(kx, ky); g.lineTo(ax, ay); g.stroke();
      if (c.flare) { const l = Math.hypot(ax - kx, ay - ky) || 1, nx = -(ay - ky) / l, ny = (ax - kx) / l; g.beginPath(); g.moveTo(kx + nx * .035, ky + ny * .035); g.lineTo(ax + nx * .072, ay + ny * .072); g.lineTo(ax - nx * .072, ay - ny * .072); g.lineTo(kx - nx * .035, ky - ny * .035); g.fill(); }
      // boot: ankle, toe pointing the way they go, two wheels
      const T = .035 + .07 * Math.abs(hx), dir = hx < 0 ? -1 : 1; g.save(); g.translate(ax, ay); g.rotate(hx * e * .75 - v * wd * e * .35); g.scale(dir, 1); g.fillStyle = cols[4]; g.beginPath(); g.moveTo(-.036, -.01); g.lineTo(.036, -.01); g.lineTo(.04, .025); g.lineTo(T, .035); g.lineTo(T, .062); g.lineTo(-.042, .062); g.fill(); g.beginPath(); g.arc(-.024, .08, .02, 0, 7); g.arc(T - .02, .08, .02, 0, 7); g.fill(); g.restore(); };
    // arm: swings against the leg of its side, spreads for balance, or goes up
    const arm = (i) => { const v = i ? 1 : -1, sw = P * v, u2 = i === c.arm || c.both ? up : 0, o = c.st === 1 ? .55 : 0, A = (sw * .85 + v * o) * (1 - u2) + (2.75 + v * .3) * u2, B = A + (.75 - o * .8) * (1 - u2) + .22 * u2, q = Math.sin(u2 * 2.7), S1 = v * wd * (.45 + o * .5 + .4 * q), S2 = v * wd * (.25 + o * .7 + .5 * q), x = sx + v * wd * .085, y = sy + .035, ex = x + .145 * (hx * Math.sin(A) + S1), ey = y + .145 * Math.cos(A) * (1 - .25 * Math.abs(S1)), X = ex + .14 * (hx * Math.sin(B) + S2), Y = ey + .14 * Math.cos(B) * (1 - .25 * Math.abs(S2));
      g.strokeStyle = cols[i ? 0 : 1]; g.lineWidth = .058; g.beginPath(); g.moveTo(x, y); g.lineTo(ex, ey); g.lineTo(X, Y); g.stroke(); g.fillStyle = cols[3]; g.beginPath(); g.arc(X, Y, .031, 0, 7); g.fill(); };
    arm(0); leg(0); leg(1);
    g.fillStyle = cols[0]; g.beginPath(); g.moveTo(px - tw * .85, hy + .045); g.lineTo(sx - tw, sy + .035); g.quadraticCurveTo(sx, sy - .045, sx + tw, sy + .035); g.lineTo(px + tw * .85, hy + .045); g.quadraticCurveTo(px, hy + .07, px - tw * .85, hy + .045); g.fill();
    if (c.skirt) { g.beginPath(); g.moveTo(px - .055, hy - .05); g.lineTo(px + .058, hy - .05); g.lineTo(px + .125 - hx * .05, hy + .14); g.quadraticCurveTo(px - hx * .06, hy + .17, px - .125 - hx * .07, hy + .13); g.fill(); }
    const X = sx + hx * .045, Y = sy - .115; g.strokeStyle = g.fillStyle = cols[2]; g.lineWidth = .05; g.beginPath(); g.moveTo(sx, sy + .01); g.lineTo(X, Y); g.stroke(); g.beginPath(); g.ellipse(X, Y, .056, .07, hx * .12, 0, 7); g.fill();
    if (c.hair) { g.beginPath(); if (c.hair === 1) g.arc(X - hx * .018, Y - .02, .095, 0, 7); else if (c.hair === 2) { g.arc(X - hx * .02, Y - .015, .07, 0, 7); g.moveTo(X - hx * .05, Y - .04); g.quadraticCurveTo(X - hx * .16, Y - .03, X - hx * .2 + P * .02, Y + .1); g.lineTo(X - hx * .1, Y + .04); } else { g.arc(X - hx * .02, Y - .01, .073, 0, 7); g.rect(X - hx * .03 - .055, Y, .09, .08); } g.fill(); }
    arm(1); };

  const build = (W, H, u, k, z) => {
    const w = W / u, h = H / u, s = S = { key: W + "/" + H + "/" + u, w, h, hor: h - 98, q: u * z }, q = s.q, r = k.rng(41);
    s.wb = s.hor + F / ZW; s.mx = w * .33; s.my = h - 94; s.nb = Math.floor(w * .67 / 78); s.bx = w * .67; s.L = Math.max(.35, (w / 2 - 34) / (F / ZC) - R0);
    s.dark = make(w, h, q, (g) => { world(g, k, s, 0); }); s.gold = make(w, h, q, (g) => { world(g, k, s, 1); });
    s.br = [0, 1].map((l) => make(w, 14, q, (g) => { g.translate(0, -(s.wb - 8)); backRail(g, s, l); })); s.nr = [0, 1].map((l) => make(w, 40, q, (g) => { g.translate(0, 40 - h); nearRail(g, k, s, l); }));
    s.dot = ["#ffd583", "#ffb052", "#7fd8cc"].map((c) => make(32, 32, 1, (g) => { const e = g.createRadialGradient(16, 16, 0, 16, 16, 16); e.addColorStop(0, k.col(c, 1)); e.addColorStop(.5, k.col(c, .72)); e.addColorStop(.75, k.col(c, .2)); e.addColorStop(1, k.col(c, 0)); g.fillStyle = e; g.fillRect(0, 0, 32, 32); }));
    s.soft = ["#ffbf62", "#58c4b8"].map((c) => make(64, 64, 1, (g) => k.glow(g, 32, 32, 32, c, 1, false)));
    s.ray = make(120, 24, 1, (g) => { const e = g.createLinearGradient(0, 0, 120, 0); e.addColorStop(0, "rgba(255,214,140,.55)"); e.addColorStop(1, "rgba(255,190,110,0)"); g.fillStyle = e; for (let i = 1; i < 5; i++) { g.globalAlpha = .3; g.beginPath(); g.moveTo(0, 12 - i * .3); g.lineTo(120, 12 - i * 2.8); g.lineTo(120, 12 + i * 2.8); g.lineTo(0, 12 + i * .3); g.fill(); } });
    s.rays = []; for (let j = 0; j < 7; j++) { const n = 9 + j * 2, el = .95 - j * .15; for (let i = 0; i < n; i++) s.rays.push([(i + (j % 2) * .5 + r() * .25) / n * 6.283, Math.tan(el + r() * .05), r(), (i * 3 + j) % 7 === 0 ? 2 : i % 2]); }
    // the crowd: every skater keeps a slot of their own on the loop, two lanes in turn, so nobody runs into anybody
    s.crowd = []; const N = w > 560 ? 17 : 6, TN = ["#4a1f3c", "#8a3a3c", "#1f5a64", "#6a2f62", "#9a5236", "#3d2d66"]; for (let i = 0; i < N; i++) s.crowd.push({ r: i % 2 ? 2.02 : 2.45, f: (i + 1) / (N + 1), j: .1 / N, ph: i * 2.4, hair: 1 + (i * 2 + (i >> 2)) % 3, skirt: i % 3 === 1, flare: i % 3 !== 1, st: i % 4 === 2 ? 1 : 0, arm: i % 2, both: i % 5 < 2, c: TN[(i * 5 + (i >> 2)) % 6], z: .94 + r() * .12, o: .1 + (i * .618 + .3) % 1 * .6 });
    s.watch = []; for (let x = 14; x < w - 8; x += 13 + r() * 22) if (Math.abs(x - s.mx) > 12) s.watch.push([x, r() * .5 + .28, r() < .5, TN[Math.floor(r() * 6)], .9 + r() * .2]);
    // strings of bulbs from above the ball to both sides
    s.bulbs = []; const span = (x0, x1) => { const n = Math.round(Math.abs(x1 - x0) / 10); for (let i = 1; i < n; i++) { const f = i / n; s.bulbs.push([x0 + (x1 - x0) * f, h - 128 + 4 * 17 * f * (1 - f)]); } }; s.spans = []; for (const v of [-1, 1]) for (let x = s.mx; v < 0 ? x > 0 : x < w; x += v * 124) { span(x, x + v * 124); s.spans.push([x, x + v * 124]); }
    return s; };

  SC["lose-yourself"] = { cd: "daft-punk-random-access-memories", song: /^lose yourself/i,
    back(g, W, H, u, k) { const s = build(W, H, u, k, g.getTransform().a || 1); g.drawImage(s.dark, 0, 0, W, H); },
    move(g, W, H, u, k, t, p) {
      const s = S && S.key === W + "/" + H + "/" + u ? S : build(W, H, u, k, 2), { w, h, hor, wb, mx, my } = s, a = k.ease((p - .06) / .8), bt = t * 100 / 60, hit = .5 + .5 * Math.cos(bt * 6.283), cx = w / 2;
      const z = g.getTransform().a, fit = Math.abs(z * u - s.q) < .01, M0 = g.getTransform(), blit = (c, y, al, ww, hh) => { if (al <= 0) return; g.globalAlpha = al; if (fit) { g.save(); g.setTransform(1, 0, 0, 1, M0.e, M0.f); g.drawImage(c, 0, Math.round(y * s.q)); g.restore(); } else g.drawImage(c, 0, y, ww, hh); g.globalAlpha = 1; };
      g.scale(u, u); blit(s.gold, 0, a, w, h);
      // people at the rail
      s.watch.forEach((c, i) => { const v = k.ease((p - c[1]) / .05); if (v <= 0) return; const b = Math.abs(Math.sin(bt * Math.PI + i * .3)), x = c[0] + Math.sin(bt * Math.PI + i) * .5, y = wb - 5, e = 9 * c[4] - b * .7; g.globalAlpha = v; g.fillStyle = k.mix("#140b1e", c[3], .25 + a * .5); g.beginPath(); g.moveTo(x - 2.1, y); g.lineTo(x - 2, y - e + 4.2); g.quadraticCurveTo(x, y - e + 2.2, x + 2, y - e + 4.2); g.lineTo(x + 2.1, y); g.fill(); g.fillStyle = "#2b1230"; g.beginPath(); g.arc(x, y - e + 1.2, c[2] ? 1.9 : 1.5, 0, 7); g.fill(); g.strokeStyle = k.mix("#a57560", "#ffce84", a); g.lineWidth = .45; g.beginPath(); g.arc(x, y - e + 1.2, c[2] ? 1.9 : 1.5, x < mx ? -1.3 : 3.2, x < mx ? .2 : 4.6); g.stroke(); }); g.globalAlpha = 1;
      const ry = Math.round((wb - 8) * s.q) / s.q; blit(s.br[0], ry, 1, w, 14); blit(s.br[1], ry, a, w, 14);
      // two wide pools of light wander over the floor
      g.save(); g.globalCompositeOperation = "lighter"; const n = w > 560 ? 4 : 2; for (let i = 0; i < n; i++) { const X = w * (i + .5) / n + Math.sin(t * .31 + i * 2.2) * w * .3 / n * 1.4, d = 46 + Math.sin(t * .23 + i * 1.7) * 14, R = d * 1.5; g.globalAlpha = (.16 + .3 * a) * (.85 + .15 * hit); g.drawImage(s.soft[i % 2], X - R, hor + d - R * .22, R * 2, R * .44); }
      // spots thrown by the ball: every ray lands on the floor, or on the wall if it gets there first
      const ZB = ZC, D = F / ZB, XB = (mx - cx) / D, YB = 1 - (my - hor) / D, on = .34 + .5 * a; s.rays.forEach((c) => { const f = c[0] + t * .13, co = Math.cos(f), si = Math.sin(f), L = YB / c[1]; let X, Y, rx, r2, al = on * (.55 + .45 * c[2]) * (.88 + .12 * hit); const Z = ZB + L * si;
        if (Z < ZW) { if (Z < 3.4) return; const d = F / Z; X = cx + (XB + L * co) * d; Y = hor + d; rx = d * (.07 + L * .008); r2 = rx * (d / F * 1.6 + .08); al *= k.cl((Z - 3.4) * 2, 0, 1); } else { const m = (ZW - ZB) / si, d = F / ZW; X = cx + (XB + m * co) * d; Y = hor + d * (1 - YB + m * c[1]); rx = 2.5 + m * .06; r2 = 2.1; al *= .8; }
        if (X < -12 || X > w + 12) return; g.globalAlpha = al; g.drawImage(s.dot[c[3]], X - rx, Y - r2, rx * 2, r2 * 2); });
      g.restore();
      // skaters, far ones first
      const T0 = 4 * s.L + 6.283 * R0, q1 = t * .98 / T0 % 1 + .02, meet = k.ease((p - .08) / .62), list = [], gap = .56 + (.8 / T0 - .56) * meet, add = (c, q, r, al) => { const v = track(s, q, r), d = F / v[1]; list.push([d, cx + v[0] * d, v[2], v[3], c, al, v[0]]); };
      add({ hair: 3, skirt: true, flare: false, arm: 0, both: false, c: "#e89a3c", z: 1, ph: 0, hero: 1 }, q1, R0, 1); add({ hair: 1, flare: true, arm: 1, both: false, c: "#2f8f8c", z: 1.07, ph: 0, hero: 2 }, q1 + gap, R0 - .5 * meet, 1);
      s.crowd.forEach((c) => { const v = k.ease((p - c.o) / .014); if (v > 0) add(c, q1 + gap + (1 - gap) * c.f + c.j * Math.sin(t * .37 + c.ph), c.r + .07 * Math.sin(t * .29 + c.ph * 2), v); }); list.sort((x, y) => x[0] - y[0]);
      const sil = k.mix("#150b1f", "#2a1029", a), rim = k.mix("#c98a5c", "#ffdc94", a), late = k.ease((p - .6) / .25);
      list.forEach((o) => { const d = o[0], x = o[1], c = o[4], y = hor + d, e = d * .5 * c.z, hx = o[2], wd = Math.abs(o[3]), P = Math.sin(bt * Math.PI + c.ph), sw = -Math.sin(bt * Math.PI + c.ph) * .06 + hx * .05 - (o[6] > s.L ? 1 : o[6] < -s.L ? -1 : 0) * Math.abs(o[3]) * .09, to = k.cl((mx - x) / 40, -1, 1), up = c.hero ? 0 : late * (.88 + .12 * Math.sin(bt * Math.PI + c.ph)), body = k.mix(c.c, "#1a0d24", c.hero ? .32 - a * .3 : .5 - a * .32), far = k.mix(c.c, "#1a0d24", c.hero ? .55 - a * .2 : .68 - a * .25), leg2 = k.mix("#24142f", "#44203a", a), cs = [body, far, leg2, sil, k.mix("#8c6a58", "#fbe4b0", a)], rs = [rim, rim, rim, rim, rim];
        g.fillStyle = "#1c0a1e"; g.globalAlpha = o[5] * .34; g.beginPath(); g.ellipse(x - to * e * .16, y, e * .3, e * .035, 0, 0, 7); g.fill(); g.globalAlpha = o[5] * .3; g.beginPath(); g.ellipse(x, y, e * .17, e * .028, 0, 0, 7); g.fill();
        g.save(); g.translate(x, y); g.save(); g.globalAlpha = o[5] * .26; g.scale(e, -e * .85); g.rotate(-sw); skater(g, c, hx, wd, P, up, [body, far, sil, sil, sil]); g.restore();
        g.globalAlpha = o[5]; g.scale(e, e); g.rotate(sw); g.save(); g.translate(to * .028, -.012); skater(g, c, hx, wd, P, up, rs); g.restore(); skater(g, c, hx, wd, P, up, cs); g.restore(); });
      g.globalAlpha = 1;
      // bulbs come on one by one, outwards from the ball
      g.strokeStyle = k.mix("#1a0f22", "#4a2036", a); g.lineWidth = .6; g.beginPath(); s.spans.forEach((v) => { g.moveTo(v[0], h - 128); g.quadraticCurveTo((v[0] + v[1]) / 2, h - 94, v[1], h - 128); }); g.stroke();
      s.bulbs.forEach((v, i) => { const on2 = k.ease((p * 1.5 - .12 - Math.abs(v[0] - mx) / w) / .06), b = .75 + .25 * Math.cos(bt * Math.PI + (i % 2) * Math.PI); g.fillStyle = k.mix("#5d3b48", "#ffe6a6", on2 * b); g.beginPath(); g.arc(v[0], v[1] + 1.6, 1.25, 0, 7); g.fill(); if (on2 > 0) { g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = .42 * on2 * b; g.drawImage(s.soft[0], v[0] - 8, v[1] - 6.4, 16, 16); g.restore(); } });
      // the ball: haze, rays, then little mirrors on a turning sphere
      const R = 12.5; g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = .4 + .28 * a + .06 * hit; g.drawImage(s.soft[0], mx - 48, my - 48, 96, 96); for (let i = 0; i < 9; i++) { const f = i * .698 + t * .07 + Math.sin(i * 5) * .2, l = 80 + 45 * a + 14 * Math.sin(i * 3 + t * .4); g.save(); g.translate(mx, my); g.rotate(f); g.globalAlpha = (.2 + .22 * a) * (.7 + .3 * Math.sin(t * .6 + i * 2)); g.drawImage(s.ray, R * .7, -12, l, 24); g.restore(); } g.restore();
      g.fillStyle = "#1a0e22"; g.fillRect(mx - .5, 0, 1, my - R); g.fillStyle = "#c58a4e"; g.fillRect(mx - 2.4, my - R - 2, 4.8, 2.6); g.fillStyle = k.mix("#2a1836", "#6a3440", a); g.beginPath(); g.arc(mx, my, R, 0, 7); g.fill();
      const pal = s.pal && s.pa === a ? s.pal : (s.pa = a, s.pal = [0, .14, .28, .42, .56, .7, .85, 1].map((v) => { const n = (x, y, z) => x + (y - x) * a + (z - x - (y - x) * a) * Math.abs(v * 2 - 1), e = v < .5 ? [56, 34, 74] : [255, 243, 204]; return "rgb(" + [n(168, 217, e[0]), n(104, 138, e[1]), n(76, 72, e[2])].map(Math.round) + ")"; }));
      for (let j = 0; j < 9; j++) { const la = (j - 4) * .335, cl = Math.cos(la), N = Math.max(6, Math.round(20 * cl)), y = my + Math.sin(la) * R, th = 3.5 * Math.max(.35, cl); for (let i = 0; i < N; i++) { const f = ((i + t * .42 * N / 6.283) % N) / N * 6.283 - Math.PI; if (Math.cos(f) < .12) continue; const X = Math.sin(f), id = (i * 7 + j * 13) % 11, L = .56 + .12 * a - .26 * X * cl * .6 - Math.sin(la) * .42 + (id / 11 - .5) * .5 + .4 * Math.pow(Math.max(0, Math.sin(f * 3 + id + j)), 6), ww = 6.283 / N * Math.cos(f) * cl * R * .84; g.fillStyle = pal[Math.round(k.cl(L, 0, 1) * 7)]; g.fillRect(mx + X * cl * R - ww / 2, y - th / 2, ww, th * .84); } }
      const gl = .5 + .5 * Math.sin(t * 1.3), gx = mx - 4.5, gy = my - 5; g.fillStyle = "#fffbe8"; g.globalAlpha = .5 + .4 * gl; const q = 5 + 3 * gl; g.beginPath(); g.moveTo(gx - q, gy); g.lineTo(gx, gy - .6); g.lineTo(gx + q, gy); g.lineTo(gx, gy + .6); g.moveTo(gx, gy - q); g.lineTo(gx + .6, gy); g.lineTo(gx, gy + q); g.lineTo(gx - .6, gy); g.fill(); g.globalAlpha = 1;
      const ny = Math.round((h - 40) * s.q) / s.q; blit(s.nr[0], ny, 1, w, 40); blit(s.nr[1], ny, a, w, 40);
    } };
}
{
  // lengths are in units of u; the scene scales the canvas first. Heights are counted from the bottom edge.
  let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const SW = 53, ST = 98, SB = 55, EDGE = 84;                       // screen half width, top, bottom; edge of the stage arch
  const near = (d) => 1 + Math.max(0, Math.abs(d) - EDGE) / 250;     // the side walls sweep round towards us
  // palettes: 0 lamp light, 1 film light, 2 star light
  const PAL = [
    { wall: ["#1c0c14", "#3a1822"], pan: "#4c202a", dk: "#12070d", gold: "#a87c42", goldD: "#5c3c26", hi: "#e8bd78", red: "#7a1d2c", redD: "#350c18", redH: "#b8404a", floor: ["#2a0e18", "#12060c"], seat: "#4c1420", seatD: "#1d0810", rim: "#e39a88", ri: .62, reach: 200 },
    { wall: ["#141220", "#393044"], pan: "#4b3c52", dk: "#0d0a14", gold: "#a8977c", goldD: "#574a48", hi: "#f1ead6", red: "#7c2a3c", redD: "#351424", redH: "#cf8a94", floor: ["#4a3442", "#140b14"], seat: "#5a2030", seatD: "#1e0c17", rim: "#f1e9ea", ri: 1, reach: 330 },
    { wall: ["#101834", "#29335a"], pan: "#37416a", dk: "#0a1024", gold: "#8b8a90", goldD: "#3f466a", hi: "#dbe2ee", red: "#5a2442", redD: "#26163a", redH: "#a37c9c", floor: ["#33375c", "#0d1024"], seat: "#45203c", seatD: "#160f24", rim: "#c9d6f2", ri: .82, reach: 420 }];
  const ROWS = [5, 6, 7.2, 8.7, 10.5, 12.7, 15.4, 18.8].map((z, i) => ({ z, y: [48, 45, 41.2, 36.8, 31.4, 25, 17.4, 8.6][i], i }));
  const lift = (r, d) => r.z * .8 * Math.pow(d / (r.z * 22), 2);
  const aisle = (j) => { const a = Math.abs(j + .5); return (a > 7 && a < 9) || (a > 22 && a < 24); };

  // the back of one velvet seat, feet at 0, top at -1.2
  const seat = (g, k, z, c, lit) => {
    const w = z * .45, tp = -z * 1.16, body = (o) => { g.beginPath(); g.moveTo(-w + o, z * .3); g.lineTo(-w * .98 + o, tp + z * .3 + o); g.bezierCurveTo(-w * .95 + o, tp + z * .05 + o, -w * .5, tp + o, 0, tp + o); g.bezierCurveTo(w * .5, tp + o, w * .95 - o, tp + z * .05 + o, w * .98 - o, tp + z * .3 + o); g.lineTo(w - o, z * .3); g.closePath(); g.fill(); };
    if (lit) { const e = g.createLinearGradient(0, tp, 0, tp + z * .5); e.addColorStop(0, c.rim); e.addColorStop(.35, k.mix(c.rim, c.redH, .6, .85)); e.addColorStop(1, k.col(c.redH, 0)); g.fillStyle = e; body(0); g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000"; const o = Math.max(.45, z * .045); g.globalAlpha = .9; body(o); g.globalCompositeOperation = "source-over"; const f = g.createLinearGradient(0, tp, 0, tp + z * .62); f.addColorStop(0, k.col(c.redH, .5)); f.addColorStop(1, k.col(c.redH, 0)); g.globalAlpha = .7; g.fillStyle = f; body(o); return; }
    g.fillStyle = c.goldD; for (const s of [-1, 1]) g.fillRect(s * z * .5 - z * .05, -z * .45, z * .1, z * .7);
    const e = g.createLinearGradient(0, tp, 0, z * .1); e.addColorStop(0, c.seat); e.addColorStop(1, c.seatD); g.fillStyle = e; body(0);
    if (z > 8) { g.strokeStyle = k.col(c.dk, .55); g.lineWidth = z * .03; g.beginPath(); for (const x of [-.22, 0, .22]) { g.moveTo(x * z, tp + z * .22 + Math.abs(x) * z * .2); g.lineTo(x * z * .92, z * .1); } g.stroke(); g.fillStyle = c.goldD; g.fillRect(-w * .3, -z * .12, w * .6, z * .05); }
  };

  const sky = (g, k, s) => {
    const { w, h, cx } = s, r = k.rng(12);
    k.sky(g, w, h, [[0, "#070b20"], [(h - 108) / h, "#0d1738"], [(h - 78) / h, "#1c2f60"], [(h - 50) / h, "#46608f"], [1, "#46608f"]]);
    g.save(); g.translate(cx + 120, h - 92); g.rotate(-.2 * Math.min(1, 460 / w));           // the milky way, low across the hall
    for (let i = 0; i < w * .22; i++) { const x = (r() - .5) * w * 1.7, y = (r() + r() + r() - 1.5) * 20; g.save(); g.translate(x, y); g.scale(1.9, .6); k.glow(g, 0, 0, 8 + r() * 15, ["#8fa6de", "#b9a5cf", "#6f8dd0"][i % 3], .2); g.restore(); }
    for (let i = 0; i < w * .9; i++) { g.globalAlpha = .2 + r() * .45; g.fillStyle = "#dfe8ff"; g.fillRect((r() - .5) * w * 1.7, (r() + r() + r() - 1.5) * 19, .5, .5); }
    g.restore(); g.fillStyle = "#eef3ff";
    for (let i = 0; i < w * .75; i++) { const y = h - 125 + 72 * r(), a = r(); g.globalAlpha = (.25 + a * .6) * k.cl((h - 46 - y) / 30, 0, 1); g.beginPath(); g.arc(r() * w, y, .28 + a * a * .5, 0, 7); g.fill(); } g.globalAlpha = 1;
  };

  // side walls: arches with a carved box in each, pilasters and lamps between them
  const walls = (g, k, s, c, m) => {
    const { w, h, cx } = s, hy = h - 62;
    for (const d of [-1, 1]) {
      const X = (a) => cx + d * a, Y = (a, v) => hy - v * near(a), far = (d < 0 ? cx : w - cx) + 60;
      const poly = (q) => { g.beginPath(); q.forEach((v, i) => i ? g.lineTo(X(v[0]), Y(v[0], v[1])) : g.moveTo(X(v[0]), Y(v[0], v[1]))); g.closePath(); g.fill(); };
      const band = (a, b, y0, y1, col) => { g.fillStyle = col; poly([[a, y0], [b, y0], [b, y1], [a, y1]]); };
      let e = g.createLinearGradient(X(EDGE), 0, X(EDGE + 330), 0); e.addColorStop(0, c.wall[1]); e.addColorStop(1, c.wall[0]); band(EDGE - 6, far, -10.5, 130, e);
      band(EDGE, far, -10.5, -8, c.dk); band(EDGE, far, -2.6, -2, c.goldD); band(EDGE, far, 36, 37, c.goldD); band(EDGE, far, 38.4, 39, c.goldD); 
      let a = EDGE + 3; s.lamps = s.lamps || [];
      for (let n = 0; a < far; n++) {
        const z = near(a), pw = 5 * z, bw = 34 * z, x0 = a + pw, x1 = x0 + bw, mid = (x0 + x1) / 2, dim = 1 - k.cl((a - EDGE) / 900, 0, .42), G = k.mix(c.dk, c.gold, dim), H = k.mix(c.dk, c.hi, dim), GD = k.mix(c.dk, c.goldD, dim), R = k.mix(c.dk, c.red, dim), RD = k.mix(c.dk, c.redD, dim);
        // pilaster, its lit side turned to the screen
        band(a, a + pw, -8, 36, k.mix(c.dk, c.pan, dim)); band(a, a + pw * .18, -8, 36, G); band(a + pw * .45, a + pw * .55, -5, 32, GD); band(a - .8, a + pw + .8, 32, 33.6, G); band(a - .5, a + pw + .5, -8, -6, GD);
        // recess
        const arch = (o, top) => { const q = [[x0 + 2 + o, 0]]; for (let i = 0; i <= 14; i++) { const f = Math.PI * i / 14; q.push([mid - Math.cos(f) * (bw / 2 - 2 - o), 17 + Math.sin(f) * (top - o * .5)]); } q.push([x1 - 2 - o, 0]); poly(q); };
        g.fillStyle = G; arch(0, 13); g.fillStyle = c.dk; arch(1.2 * z, 12.4);
        g.save(); arch(1.2 * z, 12.4); g.clip(); // drapes inside the box
        for (let i = 0; i < 6; i++) { const f = i / 6, q = x0 + bw * (.03 + f * .27); g.fillStyle = i % 2 ? R : RD; poly([[q, 31], [q + bw * .05, 31], [q + bw * .05 * (1 - f), 8], [q - bw * f * .12, 8]]); const v = x1 - bw * (.03 + f * .27); g.fillStyle = i % 2 ? RD : k.mix(c.dk, c.red, dim * .7); poly([[v, 31], [v - bw * .05, 31], [v - bw * .05 * (1 - f), 8], [v + bw * f * .12, 8]]); }
        g.fillStyle = RD; poly([[x0, 31], [x1, 31], [x1, 25], [mid + bw * .2, 22.6], [mid, 25.4], [mid - bw * .2, 22.6], [x0, 25]]);
        g.restore();
        // the box: bulging carved front with rail, swags and a tapering underside
        const bulge = (f) => Math.sin(Math.PI * f), curve = (lo, hi, b, i0, col) => { g.fillStyle = col; const q = []; for (let i = 0; i <= 12; i++) { const f = i / 12; q.push([x0 - i0 + f * (bw + i0 * 2), hi - bulge(f) * b]); } for (let i = 12; i >= 0; i--) { const f = i / 12; q.push([x0 - i0 + f * (bw + i0 * 2), lo - bulge(f) * b]); } poly(q); };
        g.fillStyle = "rgba(0,0,0,.35)"; poly([[x0 + 1, 0], [x1 + 3 * z, 0], [x1 - bw * .2, -7.6], [mid, -8]]);
        g.fillStyle = GD; { const q = []; for (let i = 0; i <= 12; i++) { const f = i / 12; q.push([x0 + f * bw, -.5 - bulge(f) * 1.6]); } q.push([mid + bw * .16, -4.4], [mid, -6.4], [mid - bw * .16, -4.4]); poly(q); }
        curve(-.8, 10, 1.5, .5 * z, k.mix(c.dk, c.pan, dim)); curve(-.8, .6, 1.5, .8 * z, G); curve(8.6, 10.4, 1.5, 1.2 * z, G); curve(10.1, 10.8, 1.5, 1.2 * z, H);
        for (let i = 0; i < 5; i++) { const f = (i + .5) / 5, ax = x0 + f * bw, ay = Y(ax, 4.6 - bulge(f) * 1.5), q = z * (1 + .1 * f); g.fillStyle = G; g.beginPath(); g.ellipse(X(ax), ay, 1.7 * q, 2.6 * q, 0, 0, 7); g.fill(); g.fillStyle = i === 2 ? R : k.mix(c.dk, c.wall[1], dim); g.beginPath(); g.ellipse(X(ax), ay, 1 * q, 1.8 * q, 0, 0, 7); g.fill(); g.strokeStyle = G; g.lineWidth = .5 * z; g.beginPath(); if (i < 4) { const bx = ax + bw / 5; g.moveTo(X(ax + 2 * q), Y(ax, 6.6 - bulge(f) * 1.5)); g.quadraticCurveTo(X((ax + bx) / 2), Y(ax, 3.8 - bulge(f + .1) * 1.5), X(bx - 2 * q), Y(bx, 6.6 - bulge(f + .2) * 1.5)); g.stroke(); } }
        // lamp on the pilaster: bracket and two small shades
        const lx = X(a + pw / 2), ly = Y(a, 15); g.strokeStyle = G; g.lineWidth = .7 * z; g.beginPath(); g.moveTo(lx, ly + 5 * z); g.lineTo(lx, ly); g.moveTo(lx - 2.4 * z, ly); g.quadraticCurveTo(lx, ly + 3.4 * z, lx + 2.4 * z, ly); g.stroke();
        g.fillStyle = m ? k.mix(c.dk, c.hi, dim * .55) : "#ffdf9f"; for (const v of [-2.4, 2.4]) { g.beginPath(); g.moveTo(lx + (v - 1.5) * z, ly); g.lineTo(lx + (v - .9) * z, ly - 3.4 * z); g.lineTo(lx + (v + .9) * z, ly - 3.4 * z); g.lineTo(lx + (v + 1.5) * z, ly); g.fill(); }
        if (!m) { s.lamps.push([lx, ly - 1.5 * z, z]); k.glow(g, lx, ly - 2 * z, 21 * z, "#e08a3c", .34); }
        a = x1;
      }
    }
  };

  const stage = (g, k, s, c, m) => {
    const { h, cx } = s, R = (col, x, y, ww, hh) => { g.fillStyle = col; g.fillRect(cx + x, h - y, ww, hh); };
    { const e = g.createLinearGradient(0, h - 107, 0, h - 104); e.addColorStop(0, c.wall[1]); e.addColorStop(1, c.dk); g.fillStyle = e; g.fillRect(cx - EDGE - 1, 0, EDGE * 2 + 2, h - 51); }
    // the host fades the top of both canvases, so the lamp-lit upper walls would shine through the later night: keep them dim
    if (m === 0 && s.w > 500) { const e = g.createLinearGradient(0, h - 122, 0, h - 98); e.addColorStop(0, k.col(c.dk, .85)); e.addColorStop(1, k.col(c.dk, 0)); g.fillStyle = e; g.fillRect(0, 0, s.w, h - 98); }
    // curtains drawn aside in folds
    for (const d of [-1, 1]) for (let i = 0; i < 11; i++) { const x = SW + 1 + i * 2.15, l = 1 - i / 12, e = g.createLinearGradient(cx + d * x, 0, cx + d * (x + 2.3), 0); e.addColorStop(0, k.mix(c.red, c.redH, l * (m ? .75 : .5))); e.addColorStop(.45, c.red); e.addColorStop(1, c.redD); g.fillStyle = e; g.beginPath(); g.moveTo(cx + d * x, h - 112); g.lineTo(cx + d * (x + 2.5), h - 112); g.quadraticCurveTo(cx + d * (x + 3), h - 76, cx + d * (x + 2.3 + i * .05), h - 51.4); g.lineTo(cx + d * x, h - 51.4); g.fill(); g.fillStyle = c.gold; g.fillRect(cx + d * x - (d < 0 ? 2.1 : 0), h - 53, 2.1, 1.1); }
    // pelmet in swags
    for (let i = -4; i <= 4; i++) { const x = cx + i * 17; g.fillStyle = c.goldD; g.beginPath(); g.ellipse(x, h - 106, 9, 4.8, 0, 0, 3.15); g.fill(); g.fillStyle = i % 2 ? c.red : k.mix(c.red, c.redD, .3); g.beginPath(); g.ellipse(x, h - 106.7, 9, 4.6, 0, 0, 3.15); g.fill(); }
    // carved lintel with a shell in the middle
    R(c.goldD, -EDGE - 1, 113.5, EDGE * 2 + 2, 7); R(c.gold, -EDGE - 1, 113.5, EDGE * 2 + 2, 1); R(c.gold, -EDGE - 1, 107.6, EDGE * 2 + 2, .8); g.fillStyle = c.gold; for (let x = -78; x <= 78; x += 6) { g.beginPath(); g.arc(cx + x, h - 110.2, 1.5, 0, 7); g.fill(); } g.beginPath(); g.ellipse(cx, h - 108.6, 9, 7, 0, 3.14, 6.29); g.fill(); g.strokeStyle = c.goldD; g.lineWidth = .7; g.beginPath(); for (let i = 1; i < 7; i++) { const f = Math.PI * i / 7; g.moveTo(cx, h - 108.6); g.lineTo(cx - Math.cos(f) * 8.4, h - 108.6 - Math.sin(f) * 6.4); } g.stroke();
    // columns of the arch
    for (const d of [-1, 1]) { const x = d < 0 ? -EDGE - 2 : EDGE - 6; const e = g.createLinearGradient(cx + x, 0, cx + x + 8, 0); const v = [c.hi, c.gold, c.goldD]; if (d < 0) v.reverse(); v.forEach((q, i) => e.addColorStop([d < 0 ? 0 : .04, .5, d < 0 ? .96 : 1][i], q)); g.fillStyle = e; g.fillRect(cx + x, h - 108, 8, 57); g.fillStyle = k.col(c.dk, .45); for (let i = 1; i < 4; i++) g.fillRect(cx + x + i * 2 - .2, h - 96, .6, 41); R(c.goldD, x - 1.2, 100, 10.4, 2.6); R(c.gold, x - 1.2, 100.4, 10.4, 1); R(c.goldD, x - 1.4, 55, 10.8, 4.4); R(c.gold, x - 1.4, 55.4, 10.8, 1); g.fillStyle = c.gold; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(cx + x + 1.4 + i * 2.6, h - 98.6 + (i % 2) * .8, 1.3, 0, 7); g.fill(); } }
    // stage lip
    R(c.goldD, -EDGE - 3, 51.4, EDGE * 2 + 6, 6); R(m ? c.hi : c.gold, -EDGE - 3, 51.6, EDGE * 2 + 6, .9); g.fillStyle = k.col(c.dk, .6); for (let x = -EDGE; x < EDGE; x += 6) g.fillRect(cx + x, h - 49.4, 4.6, 3);
    R("#0a0a10", -SW - 1.6, ST + 1.6, SW * 2 + 3.2, ST - SB + 3.2); 
  };

  const hall = (k, s, m) => make(s.w, s.h, s.q, (g) => {
    const { w, h, cx } = s, c = PAL[m], hy = h - 62;
    if (m === 2) sky(g, k, s); else k.sky(g, w, h, [[0, c.dk], [1, c.wall[0]]]);
    const W2 = make(w, h, s.q, (o) => { walls(o, k, s, c, m); stage(o, k, s, c, m);
      if (m === 2) { o.globalCompositeOperation = "destination-out"; o.fillStyle = "rgba(0,0,0,.26)"; // the building melts upwards into the night
        for (let n = 0; n < 16; n++) { o.beginPath(); o.moveTo(-9, -9); for (let x = -9; x <= w + 9; x += 5) { const d = Math.abs(x - cx), f = k.ease((d - 86) / 44); o.lineTo(x, hy - (39.5 + (10.2 - 39.5) * f) * near(d) - n * (.9 + .75 * f) - Math.sin(x * .045 + n * .1) * 1.6 * f); } o.lineTo(w + 9, -9); o.fill(); } } });
    g.drawImage(W2, 0, 0, w, h);
    // floor
    const floorY = (d) => hy + 10.5 * near(d); let e = g.createLinearGradient(0, h - 52, 0, h - 8); e.addColorStop(0, c.floor[0]); e.addColorStop(1, c.floor[1]); g.fillStyle = e; g.beginPath(); g.moveTo(cx - EDGE - 3, h - 45.5); g.lineTo(cx + EDGE + 3, h - 45.5); for (let x = cx + EDGE + 3; x < w + 20; x += 20) g.lineTo(x, floorY(x - cx)); g.lineTo(w + 20, h + 2); g.lineTo(-20, h + 2); for (let x = -20; x < cx - EDGE - 3; x += 20) g.lineTo(x, floorY(x - cx)); g.fill();
    g.save(); g.translate(cx, h - 45); g.scale(2.6, .5); k.glow(g, 0, 0, 52, m ? "#cdd3e4" : "#c08a80", m ? .5 : .28); g.restore();
    // rows, far to near
    ROWS.forEach((r) => {
      const z = r.z, q = s.q, a = make(z * 1.2, z * 1.6, q, (o) => { o.translate(z * .6, z * 1.25); seat(o, k, z, c, 0); }), b = make(z * 1.2, z * 1.6, q, (o) => { o.translate(z * .6, z * 1.25); seat(o, k, z, c, 1); }), n0 = -Math.ceil(cx / z) - 1, n1 = Math.ceil((w - cx) / z) + 1;
      for (let j = n0; j <= n1; j++) { const d = (j + .5) * z, x = cx + d, y = h - r.y + z * 1.16 - lift(r, d); if (y - z * .1 < floorY(d) + 1) continue;
        if (aisle(j)) { if (!aisle(j + (j < 0 ? 1 : -1))) { const lx = x - Math.sign(d) * z * .42; g.fillStyle = m ? k.col(c.hi, .4) : "#ffc67a"; g.fillRect(lx - z * .06, y - z * .22, z * .12, z * .1); if (!m) k.glow(g, lx, y - z * .1, z * .75, "#ff9a48", .4); } continue; }
        g.fillStyle = k.col(c.dk, .35); g.fillRect(x - z * .5, y - z * .95, z, z * 1.3);
        g.drawImage(a, x - z * .6, y - z * 1.25, z * 1.2, z * 1.6);
        const L = c.ri * (.2 + .8 * Math.exp(-Math.pow(d / (c.reach * (.55 + z * .03)), 2))) * (1 - r.i * .075) * (.86 + .14 * Math.sin(j * 7.3 + r.i * 3)); if (L > .03) { g.globalAlpha = Math.min(1, L); g.drawImage(b, x - z * .6, y - z * 1.25, z * 1.2, z * 1.6); g.globalAlpha = 1; } }
      g.fillStyle = k.col(c.dk, .07); g.fillRect(0, h - r.y - lift(r, w), w, h);
    });
    // the far corners and the near edge stay dark
    for (const d of [-1, 1]) { const X = d < 0 ? 0 : w; e = g.createLinearGradient(X, 0, X - d * 70, 0); e.addColorStop(0, k.col(c.dk, m === 2 ? .35 : .5)); e.addColorStop(1, k.col(c.dk, 0)); g.fillStyle = e; g.fillRect(d < 0 ? 0 : w - 70, 0, 70, h); }
    e = g.createLinearGradient(0, h - 26, 0, h); e.addColorStop(0, k.col(c.dk, 0)); e.addColorStop(1, k.col(c.dk, .75)); g.fillStyle = e; g.fillRect(0, h - 26, w, 26);
  });

  // one strip of black-and-white cloud that repeats every 220 units
  const cloud = (k, seed, n, y0, sp, size, cols) => make(220, 40, 4, (g) => {
    const r = k.rng(seed), B = [];
    for (let i = 0; i < n; i++) { const x = r() * 220, z = size * (.6 + r() * .8), y = y0 + (r() - .5) * sp; for (let j = 0; j < 13; j++) { const f = j / 12 * 2 - 1; B.push([x + f * z * 2.6, y - (1 - f * f) * z * (.35 + r() * .55), z * (.3 + (1 - f * f) * (.25 + r() * .35))]); } }
    cols.forEach((c, i) => { g.fillStyle = c; B.forEach((b) => { for (const o of [-220, 0, 220]) { if (b[0] + o < -30 || b[0] + o > 250) continue; g.beginPath(); g.ellipse(b[0] + o - i * .5, b[1] + i * b[2] * .3, b[2] * (1.12 - i * .1), b[2] * (.8 - i * .12), 0, 0, 7); g.fill(); } }); });
    g.globalCompositeOperation = "destination-out"; const e = g.createLinearGradient(0, y0 - size * .1, 0, y0 + size * .75 + sp * .5); e.addColorStop(0, "rgba(0,0,0,0)"); e.addColorStop(1, "#000"); g.fillStyle = e; g.fillRect(0, 0, 220, 40);
  });

  const build = (W, H, u, k, z) => {
    const w = W / u, h = H / u, r = k.rng(41), s = S = { key: W + "/" + H + "/" + u, w, h, cx: Math.round(w * (w > 500 ? .36 : .385)), z, q: u * z };
    s.halls = [hall(k, s, 0)]; s.hall = (m) => s.halls[m] || (s.halls[m] = hall(k, s, m));
    const sw = SW * 2, sh = ST - SB;
    s.film = make(sw, sh, 4, (g) => { k.sky(g, sw, sh, [[0, "#3d434d"], [.35, "#7d848e"], [.62, "#d9dcdf"], [.64, "#aab0b8"], [.72, "#6d747f"], [1, "#272c36"]]); k.glow(g, 36, sh * .55, 44, "#ffffff", .5); });
    s.c1 = cloud(k, 9, 9, 22, 7, 4.2, ["#eef0f1", "#cfd3d7", "#b4b9c0"]); s.c2 = cloud(k, 23, 6, 16, 12, 9, ["#f8f8f6", "#d5d8dc", "#a3a9b2", "#7d848f"]);
    s.vig = make(sw, sh, 2, (g) => { g.save(); g.translate(sw / 2, sh / 2); g.scale(sw / sh, 1); const e = g.createRadialGradient(0, 0, sh * .3, 0, 0, sh * .78); e.addColorStop(0, "rgba(12,14,22,0)"); e.addColorStop(1, "rgba(12,14,22,.6)"); g.fillStyle = e; g.fillRect(-sh, -sh, sh * 2, sh * 2); g.restore(); });
    // the film ends: first a soft glow, then the screen is only a window on the same night
    const soft = (stops) => (g) => { g.fillStyle = stops[stops.length - 1][1]; g.fillRect(0, 0, sw, sh); g.translate(sw / 2, sh * .6); g.scale(sw / sh * 1.05, 1); const e = g.createRadialGradient(0, 0, 0, 0, 0, sh * .8); stops.forEach((v) => e.addColorStop(v[0], v[1])); g.fillStyle = e; g.fillRect(-sh, -sh, sh * 2, sh * 2); };
    s.white = make(sw, sh, 3, soft([[0, "#dfe0e4"], [.3, "#c3cadb"], [.65, "#8694bb"], [1, "#4d5c8c"]]));
    s.last = make(sw, sh, 4, (g) => { k.sky(g, sw, sh, [[0, "#121d44"], [.55, "#24386c"], [1, "#4e689c"]]); k.glow(g, sw / 2, sh * 1.05, 46, "#9db4e4", .4); const q = k.rng(8); g.fillStyle = "#eef3ff"; for (let i = 0; i < 46; i++) { const y = q() * sh * .9, a = q(); g.globalAlpha = (.3 + a * .65) * (1 - y / sh * .7); g.beginPath(); g.arc(q() * sw, y, .22 + a * a * .42, 0, 7); g.fill(); } });
    s.ax = Math.min(235, w - s.cx - 6); s.ay = h - 140;               // the beam comes from above and behind us, on the right
    s.beam = make(s.ax + SW, 100, 2, (g) => { const T = 140 - ST, B = 140 - SB, L = s.ax + SW, e = g.createRadialGradient(L, 0, 10, L, 0, L); [[0, 0], [.1, .1], [.26, .1], [.55, .05], [1, .018]].forEach((v) => e.addColorStop(v[0], "rgba(218,226,242," + v[1] + ")")); g.fillStyle = e; const R = SW * 2;
      for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(L, 0); g.lineTo(0, T + i * 1.6); g.lineTo(0, B); g.lineTo(R, B - i * 3.4); g.fill(); } for (const v of [.12, .3, .42, .66, .84]) { const y = T + (B - T) * v; g.beginPath(); g.moveTo(L, 0); g.lineTo(0, y - 2.5); g.lineTo(0, y + 2.5); g.fill(); }
      g.globalAlpha = 1; g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000"; g.globalAlpha = .75; g.fillRect(0, T, R, B - T); });
    s.wisp = [3, 14].map((n) => make(130, 44, 1.5, (g) => { const q = k.rng(n); for (let i = 0; i < 34; i++) { const f = (i + q()) / 34; g.save(); g.translate(18 + f * 94, 22 + (q() - .5) * 15 * Math.sin(f * 3.14)); g.scale(1.7, .55); k.glow(g, 0, 0, 8 + q() * 9, "#dfe6f6", .08); g.restore(); } }));
    s.halo = make(300, 150, 1, (g) => { g.translate(150, 75); g.scale(1, .5); k.glow(g, 0, 0, 150, "#cfdaf4", .8, false); });
    s.lampG = make(48, 48, 2, (g) => k.glow(g, 24, 24, 24, "#ff9c48", .5, false));
    s.dust = []; for (let i = 0; i < 64; i++) s.dust.push([r(), r(), r() * 6.3, .3 + r() * r() * .75, r()]);
    s.star = []; for (let i = 0; i < w * .15; i++) { const x = r() * w, d = Math.abs(x - s.cx), top = r(), lo = d < 92 ? 102 : Math.max(102 - (d - 92) * 1.1, 66 + 11 * near(d)); if (lo < 112) s.star.push([x, h - 118 + top * (118 - lo), .45 + r() * r() * .75, r() * 6.3, .3 + r() * .7, top]); }
    s.ys = ROWS[4]; return s; };

  const scale = (g) => Math.max(1, Math.min(3, g.getTransform().a || 1));

  SC["motion-picture"] = { cd: "radiohead-kid-a", song: /^motion picture soundtrack/i,
    back(g, W, H, u, k) { const z = scale(g), s = S && S.key === W + "/" + H + "/" + u && S.z >= z ? S : build(W, H, u, k, z); g.drawImage(s.halls[0], 0, 0, W, H); },
    move(g, W, H, u, k, t, p) {
      const s = S && S.key === W + "/" + H + "/" + u ? S : build(W, H, u, k, scale(g)), { w, h, cx } = s, E = (a, b) => k.ease((p - a) / (b - a));
      const lit = E(.1, .46), night = E(.42, .76), white = E(.72, .86), dim = E(.87, .99), lamp = 1 - E(.08, .42), calm = 1 - E(.8, .95) * .85, br = Math.sin(t * .42) * .5 + .5, B = 1 - dim * .62;
      g.scale(u, u);
      if (s.rest === undefined) s.rest = 0; else if (s.rest < 40 && ++s.rest % 20 === 0) s.hall(s.rest / 20); // the two later moods are painted one by one, soon after the start
      if (lit > 0 && night < 1) { g.globalAlpha = lit; g.drawImage(s.hall(1), 0, 0, w, h); }
      if (night > 0) { g.globalAlpha = night; g.drawImage(s.hall(2), 0, 0, w, h); }
      if (dim > 0) { g.globalAlpha = dim * .2; g.fillStyle = "#070c22"; g.fillRect(0, 0, w, h); }
      // stars come out from the top downwards
      g.fillStyle = "#f2f5ff"; if (p > .42) s.star.forEach((c) => { const v = k.ease((p - .43 - c[5] * .25) / .16); if (v <= 0) return; const a = v * (.66 + .34 * Math.sin(t * c[4] + c[3])), q = c[2]; g.globalAlpha = a; g.beginPath(); g.arc(c[0], c[1], q, 0, 7); g.fill(); if (q > .85) { g.globalAlpha = a * .4; g.fillRect(c[0] - q * 3.4, c[1] - .16, q * 6.8, .32); g.fillRect(c[0] - .16, c[1] - q * 3.4, .32, q * 6.8); } });
      // now and then one falls, high over the hall
      { const n = Math.floor(t / 13), f = (t / 13 - n) * 13 / 1.5; if (night > .9 && f < 1) { const q = Math.sin(n * 12.9898) * 43758.5453, m = q - Math.floor(q), x = w * (.1 + m * .75) + f * 46, y = h - 114 + (m * 7 % 1) * 6 + f * 13; g.strokeStyle = "#f2f5ff"; g.lineCap = "round"; for (let i = 0; i < 4; i++) { g.globalAlpha = Math.sin(f * 3.1416) * .26 * (night - .9) * 10; g.lineWidth = .35 + i * .16; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 19 + i * 4.8, y - 5.4 + i * 1.36); g.stroke(); } g.lineCap = "butt"; } }
      g.globalAlpha = 1; g.globalCompositeOperation = "lighter";
      if (lamp > 0) s.lamps.forEach((c, i) => { const q = 17 * c[2]; g.globalAlpha = lamp * (.55 + .16 * Math.sin(t * .7 + i * 1.9)); g.drawImage(s.lampG, c[0] - q, c[1] - q, q * 2, q * 2); });
      // light leaving the frame
      const spill = (.2 + .62 * E(.12, .55) + .3 * white) * B * (.93 + .07 * br), hs = 1 + .75 * E(.2, .6);
      g.globalAlpha = Math.min(1, spill * .62); g.drawImage(s.halo, cx - 150 * hs, h - 76 - 75 * hs, 300 * hs, 150 * hs);
      const wv = E(.2, .45) * (1 - E(.74, .92)); if (wv > 0) for (let i = 0; i < 8; i++) { const f = (i / 8 + t * .011) % 1, d = i % 2 ? 1 : -1, x = cx + d * (SW - 10 + f * 165), z = .55 + f * .8; g.globalAlpha = wv * .42 * Math.sin(f * 3.14); g.drawImage(s.wisp[i >> 1 & 1], x - 65 * z, h - 74 - f * 17 + Math.sin(t * .2 + i) * 2 - 22 * z + (i % 4) * 4, 130 * z, 44 * z); }
      g.globalCompositeOperation = "source-over";
      // the film
      const x0 = cx - SW, y0 = h - ST, sw = SW * 2, sh = ST - SB, sea = y0 + sh * .635;
      g.save(); g.beginPath(); g.rect(x0, y0, sw, sh); g.clip(); g.globalAlpha = 1; g.drawImage(s.film, x0, y0, sw, sh);
      const run = (c, v, y, a) => { const o = (t * v + 60) % 220; g.globalAlpha = a; g.drawImage(c, x0 - o, y, 220, 40); if (o > 220 - sw) g.drawImage(c, x0 - o + 220, y, 220, 40); };
      g.save(); g.beginPath(); g.rect(x0, y0, sw, sea - y0); g.clip(); run(s.c1, .9, y0 - 1, .9); run(s.c2, 2.1, y0 - 4, .95); g.restore();
      for (let i = 0; i < 6; i++) { const v = (i / 6 + t * .028) % 1, y = sea + .4 + Math.pow(v, 1.7) * (sh * .37), a = Math.sin(v * 3.14); g.globalAlpha = a * .5; g.strokeStyle = "#e6e9ec"; g.lineWidth = .3 + v * .7; g.beginPath(); for (let x = 0; x < sw + 6; x += 6) g.lineTo(x0 + x, y + Math.sin(x * .11 + i * 2.2 + t * .3) * v * 1.3 + Math.sin(x * .043 - t * .2 + i) * v * 1.2); g.stroke(); g.globalAlpha = a * .4; g.strokeStyle = "#1f242e"; g.translate(0, .8 + v); g.stroke(); g.translate(0, -.8 - v); }
      g.fillStyle = "#ffffff"; for (let i = 0; i < 24; i++) { const v = (i + .5) / 24, q = Math.sin(t * (.7 + i % 5 * .17) + i * 2.3); if (q > 0) { g.globalAlpha = q * .8; const l = 1.5 + v * 5; g.fillRect(x0 + 36 + Math.sin(i * 5.1) * (3 + v * 12) - l / 2, sea + .4 + v * v * sh * .34, l, .35 + v * .45); } }
      g.globalAlpha = 1 - white; g.drawImage(s.vig, x0, y0, sw, sh);
      if (white < 1) { g.globalAlpha = .1 * (1 - white); g.fillRect(x0 + 71 + Math.sin(t * .31) * 14, y0, .3, sh); }
      if (white > 0) { g.globalAlpha = white; g.drawImage(s.white, x0, y0, sw, sh); }
      if (dim > 0) { g.globalAlpha = dim; g.drawImage(s.last, x0, y0, sw, sh); }
      g.restore();
      // beam and its dust
      const beam = (1 - E(.8, .97)) * (.86 + .08 * Math.sin(t * .9) + .06 * Math.sin(t * 2.3)), ax = cx + s.ax;
      g.globalCompositeOperation = "lighter";
      if (beam > 0) { g.globalAlpha = beam * (.8 - .25 * night); g.drawImage(s.beam, x0, s.ay, s.ax + SW, 100); }
      g.fillStyle = "#fff6e4"; s.dust.forEach((c) => { const f = (c[0] + t * .006 * (.5 + c[4])) % 1, v = c[1] + Math.sin(t * .13 + c[2]) * .08, T = .1 + f * .8, tx = cx + SW - (1 - v) * SW, ty = h - ST + v * sh, x = ax + (tx - ax) * T + Math.sin(t * .21 + c[2]) * 3 * calm, y = s.ay + (ty - s.ay) * T + Math.sin(t * .17 + c[2] * 2) * 2 * calm, a = Math.sin(f * 3.14) * (.35 + .5 * Math.sin(t * .5 + c[2])); if (a > 0) { g.globalAlpha = a * (.25 + .75 * beam) * B; g.beginPath(); g.arc(x, y, c[3], 0, 7); g.fill(); } });
      g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
      // the one who stayed: looks at the film, then up
      { const r = s.ys, z = r.z, d = 1.5 * z, up = E(.56, .8), y = h - r.y - lift(r, d) + .35 + Math.sin(t * .9) * .12;
        const who = (o) => { g.beginPath(); g.moveTo(-4.2, 1.1); g.bezierCurveTo(-4.3, -2.4, -2.6, -3.1, -1.2, -3.7); g.lineTo(-1, -5); g.lineTo(1, -5); g.lineTo(1.2, -3.7); g.bezierCurveTo(2.6, -3.1, 4.3, -2.4, 4.2, 1.1); g.quadraticCurveTo(3, 0, 0, 0); g.quadraticCurveTo(-3, 0, -4.2, 1.1); g.fill(); g.beginPath(); g.ellipse(up * .25, -6.5 + up * .7, 2.35 + o, 2.8 - up * .25 + o, 0, 0, 7); g.fill(); };
        g.translate(cx + d, y); g.save(); g.translate(-.35, -.6); g.fillStyle = k.mix("#f0b9a2", "#eef2fb", lit, .95 * B + .05); who(.1); g.restore(); g.fillStyle = "#140a14"; who(0); }
    } };
}
{
const TEAL = "#62ecd6", poly = (g, q, c) => { g.beginPath(); q.forEach((a, i) => i ? g.lineTo(a[0], a[1]) : g.moveTo(a[0], a[1])); g.closePath(); if (c) { g.fillStyle = c; g.fill(); } };
// one camera for the whole hall: metres in, pixels out
const geo = (W, H, u) => { const vx = W * .64, hy = H * .615, f = 195 * u, s = 7.5 * u, px = W * .27, Zp = 6.4, sp = f / Zp;
  const P = (X, Y, Z) => [vx + X * f / Z, hy + (1.6 - Y) * f / Z];
  const Q = (a, b, h) => { const X = a * .69 + b * .72 - 1.4, Z = Zp + a * .72 - b * .69; return [px + 1.4 * sp + X * f / Z, hy + (1.6 - h) * f / Z]; };   // piano space: a along the keys, b towards the player
  return { vx, hy, f, s, px, sp, P, Q, Xl: -W * .2 / s, Xr: W * .22 / s, n: Math.max(6, Math.round(W * .42 / (30 * u))) }; };
// every window pane, as a quad; m = -1 gives its mirror image in the floor
const panes = (G, m, cb) => { const { P, Xl, Xr, n } = G; let i, c, r;
  for (i = 0; i < 7; i++) for (c = 0; c < 5; c++) for (r = 0; r < 4; r++) { const z = 25.6 - i * 3.4 - c * .54, y = 2.4 + r * .95; cb([P(Xl, m * y, z), P(Xl, m * y, z - .47), P(Xl, m * (y + .86), z - .47), P(Xl, m * (y + .86), z)], r / 3, i * 31 + c * 7 + r); }
  const w = (Xr - Xl) / n, q = w * .74 / 4; for (i = 0; i < n; i++) for (c = 0; c < 4; c++) for (r = 0; r < 3; r++) { const x = Xl + w * (i + .13) + c * q, y = 3.7 + r * .75; cb([P(x, m * y, 26), P(x + q * .85, m * y, 26), P(x + q * .85, m * (y + .65), 26), P(x, m * (y + .65), 26)], r / 3, i * 17 + c * 5 + r + 300); } };
// window light: patches on the floor and the air between
const shafts = (g, G, k, h, a) => { const { P, Xl } = G; for (let i = 0; i < 6; i++) { const z = 25.6 - i * 3.4, e = z - 2.65, A = [P(Xl + 4.4, 0, z - 1), P(Xl + 4.4, 0, e - 1), P(Xl + 10.5, 0, e - 2.2), P(Xl + 10.5, 0, z - 2.2)];
  if (e < 3.5) continue; poly(g, A, k.col(h, a)); poly(g, [P(Xl, 6, z), P(Xl, 2.4, e), A[1], A[2], A[3]], k.col(h, a * .32)); } };
const sheet = (W, H, S) => { const c = document.createElement("canvas"); c.width = W * S; c.height = H * S; const g = c.getContext("2d"); g.scale(S, S); return [c, g]; };
const wide = (g, k, x, y, r, e, h, a) => { g.save(); g.translate(x, y); g.scale(e, 1); k.glow(g, 0, 0, r, h, a, false); g.restore(); };

const boxer = (g, Q) => (a0, a1, b0, b1, h0, h1, front, end, top) => { poly(g, [Q(a0, b0, h1), Q(a1, b0, h1), Q(a1, b1, h1), Q(a0, b1, h1)], top); poly(g, [Q(a0, b0, h0), Q(a0, b1, h0), Q(a0, b1, h1), Q(a0, b0, h1)], end); poly(g, [Q(a0, b1, h0), Q(a1, b1, h0), Q(a1, b1, h1), Q(a0, b1, h1)], front); };
function piano(g, G, u, k) { const { Q } = G, box = boxer(g, Q);
  const c = Q(0, .05, 0); wide(g, k, c[0] - 5 * u, c[1] - u, 32 * u, 1.35, "#03060d", .95); poly(g, [Q(-.8, .1, 0), Q(.8, .1, 0), Q(1, -1.5, 0), Q(-1.1, -1.4, 0)], "rgba(3,6,13,.5)");
  box(-.76, .76, -.32, .04, .05, 1.28, "#5a3320", "#26161a", "#a8683a"); box(-.8, .8, -.35, .08, 1.28, 1.33, "#c98647", "#4a2a20", "#dc9a55");
  poly(g, [Q(-.7, .05, .08), Q(.7, .05, .08), Q(.7, .05, .6), Q(-.7, .05, .6)], "#2b1819"); poly(g, [Q(-.62, .05, .14), Q(.62, .05, .14), Q(.62, .05, .36), Q(-.62, .05, .36)], "#3b211c");
  poly(g, [Q(-.66, .05, .9), Q(.66, .05, .9), Q(.66, .05, 1.22), Q(-.66, .05, 1.22)], "#7a4526"); poly(g, [Q(-.6, .05, .93), Q(.6, .05, .93), Q(.6, .05, 1.18), Q(-.6, .05, 1.18)], "#8f5530");
  poly(g, [Q(-.27, .12, .87), Q(-.02, .12, .87), Q(-.02, .06, 1.17), Q(-.27, .06, 1.17)], "#ffe9bf"); poly(g, [Q(.01, .12, .87), Q(.25, .12, .87), Q(.25, .06, 1.16), Q(.01, .06, 1.16)], "#f0cf98");
  [-.12, .12].forEach((a) => poly(g, [Q(a - .03, .16, .04), Q(a + .03, .16, .04), Q(a + .03, .04, .06), Q(a - .03, .04, .06)], "#d9a24e"));
  [.68, -.76].forEach((a) => box(a, a + .08, .3, .38, 0, .6, "#6b3d24", "#2b191b", "#6b3d24"));
  box(-.76, .76, .04, .4, .6, .71, "#8a5230", "#341d1c", "#1c1114"); poly(g, [Q(-.68, .12, .73), Q(.68, .12, .73), Q(.68, .39, .73), Q(-.68, .39, .73)], "#fff0cc");
  g.strokeStyle = "rgba(90,60,40,.45)"; g.lineWidth = .3 * u; g.beginPath(); for (let i = 0; i < 17; i++) { const a = -.64 + i * .08, q = Q(a, .12, .73), r = Q(a, .39, .73); g.moveTo(q[0], q[1]); g.lineTo(r[0], r[1]); } g.stroke();
  for (let i = 0; i < 16; i++) if (i % 7 != 2 && i % 7 != 6) { const a = -.625 + i * .08; poly(g, [Q(a, .12, .75), Q(a + .04, .12, .75), Q(a + .04, .27, .75), Q(a, .27, .75)], "#1a1013"); }
  box(.7, .77, .04, .4, .7, .86, "#a8683a", "#4a2a20", "#dc9a55"); box(-.77, -.7, .04, .4, .7, .86, "#a8683a", "#4a2a20", "#dc9a55");
  const s = Q(.02, .95, 0); wide(g, k, s[0], s[1], 11 * u, 1.7, "#03060d", .85); stool(g, Q, u); }
function stool(g, Q, u) { const box = boxer(g, Q); g.strokeStyle = "#23141a"; g.lineWidth = 1.3 * u; [[-.28, 1.08], [.3, 1.08], [-.28, .8], [.3, .8]].forEach((v) => { const a = Q(v[0], v[1], 0), b = Q(v[0] * .85, v[1], .44); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); });
  box(-.32, .34, .77, 1.12, .42, .5, "#6b3a26", "#2e1a1c", "#b56f42"); }

function build(W, H, u, k) { const G = geo(W, H, u), { P, hy, vx, s, Xl } = G, e = W / 390 / u, S = 2, d = sheet(W, H, S), c = sheet(W, H, S), n = sheet(W, H, S); let g = d[1];
  // morning
  k.sky(g, W, H, [[0, "rgba(190,170,190,.16)"], [.62, "rgba(238,190,170,.24)"], [1, "rgba(150,140,170,.12)"]]);
  panes(G, -1, (q, r) => poly(g, q, k.mix("#ffd9b8", "#c9cfe6", r, .13))); shafts(g, G, k, "#ffdcb8", .2);
  panes(G, 1, (q, r, i) => poly(g, q, k.mix(i % 11 ? "#ffe2c4" : "#dcb6a6", "#b9cbe8", r, .96)));
  for (let i = 0; i < 6; i++) { const q = P(Xl, 3.6, 24.2 - i * 3.4); k.glow(g, q[0], q[1], (16 + i * 9) * u, "#ffd9bd", .2, false); }
  // the far end awake: haze, lit wall, wet shine
  g = c[1]; wide(g, k, vx, hy - 8 * u, 118 * u, e * 1.25, "#1f9d9f", .72); wide(g, k, vx, hy + 9 * u, 60 * u, e * 1.5, "#58dcca", .5);
  const r = k.rng(48), y0 = hy + 12 * u; for (let i = 0; i < 150; i++) { const h = Math.pow(r(), 1.5), x = vx + (Math.floor(r() * 3) - 1) * W * .145 + (r() - .5) * 26 * u * e * (1 + h), w = (3 + r() * 13) * u * (1 + h); g.fillStyle = k.col(i % 3 ? "#59d9cb" : "#b8fff0", (1 - h) * .2); g.fillRect(x - w / 2, y0 + h * 44 * u, w, (.5 + h) * u); }
  // near things
  g = n[1]; piano(g, G, u, k); const x = W * .935, w = 13 * u, q = g.createLinearGradient(x, 0, x + w, 0); q.addColorStop(0, "#1c2840"); q.addColorStop(.18, "#0c1220"); q.addColorStop(1, "#060911"); g.fillStyle = "#04070d"; g.fillRect(x + w, 0, W, H); g.fillStyle = q; g.fillRect(x, 0, w, H); g.fillStyle = "#050810"; g.fillRect(x + 3.4 * u, 0, w - 6.8 * u, H); g.fillStyle = "#0b1120"; g.fillRect(x - 3 * u, H - 22 * u, W, 22 * u);
  g.fillStyle = "#24324d"; g.fillRect(x - 3 * u, H - 22 * u, w + 6 * u, .8 * u); for (let i = 0; i < 12; i++) { g.beginPath(); g.arc(x + 1.8 * u, H * .3 + i * 11 * u, .6 * u, 0, 7); g.arc(x + w - 1.8 * u, H * .3 + i * 11 * u, .6 * u, 0, 7); g.fill(); }
  const cs = (x, y, w, h) => { g.fillStyle = "#0a0f1b"; g.fillRect(x * u, H - y * u, w * u, h * u); g.fillStyle = "#6b4a34"; g.fillRect((x + w - .9) * u, H - y * u, .9 * u, h * u); g.fillRect(x * u, H - y * u, w * u, .7 * u); g.fillStyle = "#1d2638"; g.fillRect(x * u, H - (y - h * .36) * u, (w - 1) * u, .8 * u); g.fillStyle = "#4d4238"; g.fillRect((x + w * .6) * u, H - (y - h * .36 + 1.6) * u, 3 * u, 3.4 * u); };
  cs(-4, 58, 25, 22); cs(-4, 36, 37, 40);
  const bm = sheet(256, 64, 1), im = bm[1].createImageData(256, 64), bl = sheet(64, 64, 1);
  for (let y = 0; y < 64; y++) for (let x = 0; x < 256; x++) { const v = x / 255, w = 1.6 + v * 11, D = (y - 31.5) / w, a = Math.exp(-D * D) * Math.pow(1 - v, 1.5) * Math.min(1, x / 5) * (.5 + .5 / (1 + v * 5)), o = (y * 256 + x) * 4, z = Math.pow(1 - v, 5); im.data[o] = 84 + z * 120; im.data[o + 1] = 226 + z * 26; im.data[o + 2] = 210 + z * 34; im.data[o + 3] = a * 255; }
  bm[1].putImageData(im, 0, 0); k.glow(bl[1], 32, 32, 32, "#7fe6da", 1, false);
  return { G, d: d[0], c: c[0], n: n[0], bm: bm[0], bl: bl[0], cast: crowd(W, u, G, k), S }; }

let memo = {}; const M = (W, H, u, k) => { const id = W + "/" + H; if (!memo[id]) { if (Object.keys(memo).length > 2) memo = {}; memo[id] = build(W, H, u, k); } return memo[id]; };
// people: eleven joints in metres (x across, y up): hip neck head, elbow hand, elbow hand, knee foot, knee foot
const hx = (a, b, m) => "#" + [1, 3, 5].map((i) => { const p = parseInt(a.slice(i, i + 2), 16), q = parseInt(b.slice(i, i + 2), 16); return Math.round(p + (q - p) * Math.max(0, Math.min(1, m))).toString(16).padStart(2, "0"); }).join("");
const lerp = (a, b, m) => m <= 0 ? a : m >= 1 ? b : a.map((v, i) => v + (b[i] - v) * m);
const fig = (g, x, y, w, J, sw, look, rim) => { const X = (i) => x + J[i * 2] * w, Y = (i) => y - J[i * 2 + 1] * w, hx = X(0), hy = Y(0), nx = X(1), ny = Y(1), a = sw * w, b = (sw * .45 + .055) * w, L = (i, j) => { g.lineTo(X(i), Y(i)); g.lineTo(X(j), Y(j)); };
  g.lineWidth = (look & 1 ? .085 : .125) * w; g.beginPath(); g.moveTo(hx - .06 * w, hy); L(7, 8); g.moveTo(hx + .06 * w, hy); L(9, 10); g.stroke();
  g.lineWidth = .08 * w; g.beginPath(); g.moveTo(X(8) - .02 * w, Y(8)); g.lineTo(X(8) + (J[16] < J[0] ? -.07 : .07) * w, Y(8)); g.moveTo(X(10) - .02 * w, Y(10)); g.lineTo(X(10) + (J[20] < J[0] ? -.07 : .07) * w, Y(10)); g.moveTo(nx - a * .84, ny + .07 * w); L(3, 4); g.moveTo(nx + a * .84, ny + .07 * w); L(5, 6); g.moveTo(nx, ny + .03 * w); g.lineTo(X(2), Y(2)); g.stroke();
  const mx = (hx + nx) / 2, my = (hy + ny) / 2 + .05 * w, hem = look & 1 ? .4 : look & 8 ? .3 : .06, hw = b + (look & 1 ? .11 : look & 8 ? .06 : .02) * w; g.beginPath(); g.moveTo(nx - .04 * w, ny - .04 * w); g.quadraticCurveTo(nx - a, ny - .01 * w, nx - a, ny + .1 * w); g.quadraticCurveTo(mx - b * 1.05, my - .08 * w, mx - b, my); g.lineTo(hx - hw, hy + hem * w); g.lineTo(hx + hw, hy + hem * w); g.lineTo(mx + b, my); g.quadraticCurveTo(mx + b * 1.05, my - .08 * w, nx + a, ny + .1 * w); g.quadraticCurveTo(nx + a, ny - .01 * w, nx + .04 * w, ny - .04 * w); g.closePath();
  const px = X(2), py = Y(2); g.moveTo(px + .1 * w, py); g.ellipse(px, py, .1 * w, .125 * w, 0, 0, 6.29); if (look & 2) { g.moveTo(px - .12 * w, py - .02 * w); g.quadraticCurveTo(px, py - .2 * w, px + .12 * w, py - .02 * w); g.lineTo(px + .13 * w, py + .25 * w); g.lineTo(px - .13 * w, py + .25 * w); } if (look & 4) { g.moveTo(px + .06 * w, py - .15 * w); g.arc(px, py - .15 * w, .06 * w, 0, 6.29); } g.fill();
  if (rim) { g.strokeStyle = rim; g.lineWidth = Math.max(.5, .024 * w); g.beginPath(); g.ellipse(px, py, .1 * w, .125 * w, 0, 3.5, 5.6); g.moveTo(nx - a, ny + .06 * w); g.quadraticCurveTo(nx - a * .9, ny - .01 * w, nx - .07 * w, ny - .03 * w); g.stroke(); } };
// ways of dancing; x counts beats, v is the person, d the side they turn to
const pose = (type, x, v, d) => { const am = type == 5 ? .35 : .75 + v * .5, S = Math.sin(3.14159 * x) * am, b = (.5 - .5 * Math.cos(6.28319 * x)) * am, lean = [0, 0, -.04 * d, .1 * d, .07 * d, 0, .05 * S, 0][type], hx = S * .05, hy = .91 - b * .035, n = lean - S * .02, y = hy + .5 - b * .01, st = .1 + v * .07 + (type == 3 ? .07 : 0), l = Math.max(0, S) * .06, r = Math.max(0, -S) * .06;
  const A = [[-.3, -.28, -.17 + S * .07, -.4 + S * .09, .3, -.28, .17 + S * .07, -.4 - S * .09], [-.3, .07, -.2 + S * .11, .38, .29, .1, .24 + S * .11, .42], [-.3, -.3, -.13, -.5, .28, .08, .3 + S * .08, .42], [.04, -.33, .3, -.18 + S * .08, .22, -.3, .4, -.3 - S * .08], [.02, -.3, .38, -.22, .3, -.16, .52, -.05 + S * .04], [-.24, -.32, -.22, -.58, .27, -.31, .2, -.14], [-.38, -.14 + S * .06, -.66, .02 - S * .13, .38, -.14 - S * .06, .66, .02 + S * .13], [-.27, -.1, -.13, .16, .3, -.3, .24, -.5]][type], q = d < 0 && type > 1 && type != 6 ? [-A[4], A[5], -A[6], A[7], -A[0], A[1], -A[2], A[3]] : A;
  return [hx, hy, n, y, n + lean * .5 + S * .035, y + .2 - b * .01, n + q[0], y + q[1], n + q[2], y + q[3], n + q[4], y + q[5], n + q[6], y + q[7], (hx - st) / 2 - .05 - b * .02, .47 + l, -st, .04 + l, (hx + st) / 2 + .05 + b * .02, .47 + r, st, .04 + r]; };
const step = (ph, am, side) => { const c = Math.sin(ph) * am, l = Math.max(0, Math.cos(ph)) * am, r = Math.max(0, -Math.cos(ph)) * am, y = .92 - Math.abs(c) * .025; return [0, y, .01 * side, y + .5, .015 * side, y + .7, -.23 - c * .04, y + .2, -.22 - c * .13 * side, y - .06, .23 + c * -.04, y + .2, .22 - c * .13 * side, y - .06, -.06 + c * .1 * side, .48 + l * .05, -.08 + c * .2 * side, .04 + l * .1, .06 - c * .1 * side, .48 + r * .05, .08 - c * .2 * side, .04 + r * .1]; };
// little groups of friends: place across, depth, when they come, then [dx, dz, dance, other dance, side, look]
const GROUPS = [[.16, 21.4, .17, [[-.75, .3, 0, 2, 1, 0], [.1, 0, 6, 1, 1, 3], [.95, .5, 3, 0, -1, 8]]], [-.74, 20.6, .23, [[-.36, 0, 4, 4, 1, 8], [.52, .1, 4, 4, -1, 3]]], [.84, 19.6, .29, [[-.7, .5, 5, 0, 1, 4], [.2, 0, 1, 6, 1, 0], [1.05, .7, 3, 2, -1, 1]]], [.47, 14.2, .35, [[-.42, 0, 2, 1, 1, 5], [.6, .7, 3, 0, -1, 8]]], [-.47, 17.2, .44, [[-.6, 0, 6, 0, 1, 2], [.35, .8, 1, 2, -1, 0]]], [-.03, 16.4, .54, [[0, 0, 0, 6, 1, 1], [.85, .5, 2, 3, -1, 8]]],
  [-.94, 21.8, .2, [[0, 0, 5, 0, 1, 8], [.8, .3, 3, 0, -1, 4]]], [-.53, 21.6, .27, [[-.7, 0, 1, 0, 1, 0], [.1, .4, 2, 6, -1, 3], [.9, 0, 0, 1, 1, 8]]], [.42, 20.8, .32, [[-.36, 0, 4, 4, 1, 0], [.52, 0, 4, 4, -1, 1]]], [.66, 16.8, .39, [[-.5, 0, 0, 1, 1, 2], [.4, .6, 6, 2, 1, 0]]], [.23, 14.8, .48, [[-.5, 0, 3, 1, 1, 5], [.45, .5, 1, 0, 1, 8]]], [-.2, 21.2, .36, [[0, 0, 2, 0, -1, 0], [.8, .5, 5, 5, -1, 3]]]];
const crowd = (W, u, G, k) => { const r = k.rng(21), out = []; GROUPS.slice(0, W / u > 600 ? 12 : 6).forEach((q, i) => q[3].forEach((m, j) => out.push({ X: q[0] * W * .165 / G.s + m[0] * 1.1, Z: q[1] + m[1], at: q[2] + j * .009, a: m[2], b: m[3], d: m[4], look: m[5], v: r(), h: .92 + r() * .14 - (m[5] & 1 ? .05 : 0), lag: r() * .16, from: q[0] < 0 ? -1 : 1, i: i * 3 + j }))); return out.sort((a, b) => b.Z - a.Z); };

SC["my-old-ways"] = { cd: "tame-impala-deadbeat", song: /^my old ways/i,
back(g, W, H, u, k) { const G = geo(W, H, u), { P, Xl, Xr, vx, hy, s, px } = G, r = k.rng(7), e = W / 390 / u; let i;
  k.sky(g, W, H, [[0, "#070b16"], [.4, "#0e1629"], [1, "#0b1120"]]);
  let q = g.createLinearGradient(0, 0, W * .44, 0); q.addColorStop(0, "#131c33"); q.addColorStop(1, "#1d2b49"); poly(g, [P(Xl, 7, 26), P(Xl, 0, 26), P(Xl, 0, 4), P(Xl, 7, 4)], q);
  poly(g, [P(Xl, 7, 26), P(Xr, 7, 26), P(Xr, 0, 26), P(Xl, 0, 26)], "#1a2744"); poly(g, [P(Xr, 7, 26), P(Xr, 7, 10), P(Xr, 0, 10), P(Xr, 0, 26)], "#111a30");
  g.strokeStyle = "rgba(5,9,18,.3)"; g.lineWidth = .4 * u; g.beginPath(); for (i = 1; i < 15; i++) { const a = P(Xl, i * .16, 4), b = P(Xl, i * .16, 26), c = P(Xr, i * .16, 26), d = P(Xr, i * .16, 10); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(c[0], c[1]); g.lineTo(d[0], d[1]); } g.stroke();
  q = g.createLinearGradient(0, hy + 10 * u, 0, H); q.addColorStop(0, "#22304f"); q.addColorStop(.4, "#18233c"); q.addColorStop(1, "#0b111f"); poly(g, [P(Xl, 0, 26), P(Xr, 0, 26), P(Xr, 0, 3), P(Xl, 0, 3)], q);
  g.strokeStyle = "rgba(6,10,20,.55)"; g.lineWidth = .6 * u; g.beginPath(); for (i = Math.ceil(Xl / 3); i * 3 < Xr; i++) { const a = P(i * 3, 0, 26), b = P(i * 3, 0, 3); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); } for (i = 0; i < 7; i++) { const a = P(Xl, 0, 24 - i * 3.4), b = P(Xr, 0, 24 - i * 3.4); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); } g.stroke();
  for (i = 0; i < 70 * e; i++) { g.fillStyle = k.col(i % 2 ? "#5a75a8" : "#050914", .05 + r() * .1); const y = r(); g.fillRect(r() * W, hy + (14 + y * 56) * u, (8 + r() * 40) * u * (.4 + y), (.4 + y * .8) * u); }
  panes(G, -1, (a) => poly(g, a, "rgba(96,132,205,.07)")); shafts(g, G, k, "#7f9fe0", .085);
  panes(G, 1, (a, h, n) => poly(g, a, n % 13 == 5 ? "#1b2a4b" : k.mix("#5474b4", "#263a6c", h * .9 + (n % 5) * .05)));
  for (i = 0; i < 8; i++) { const z = 26 - i * 3.4, w = .28; poly(g, [P(Xl + w, 0, z), P(Xl + w, 7, z), P(Xl, 7, z - .5), P(Xl, 0, z - .5)], "#0d1527"); poly(g, [P(Xl, 6.7, z), P(Xr, 6.7, z), P(Xr, 7, z), P(Xl, 7, z)], "#0a1120"); if (i < 4) poly(g, [P(Xr - w, 0, z), P(Xr - w, 7, z), P(Xr, 7, z - .5), P(Xr, 0, z - .5)], "#0a1122"); }
  // the rig, asleep at the far end
  const a = P(-W * .17 / s * 1.05, 0, 23), b = P(W * .185 / s * 1.05, 0, 23), t = P(0, 5.2, 23)[1], h = 3 * u; g.strokeStyle = "#070c18"; g.lineWidth = .8 * u; g.beginPath(); g.rect(a[0], t, b[0] - a[0], h); for (let x = a[0]; x < b[0] - h; x += h) { g.moveTo(x, t); g.lineTo(x + h, t + h); g.lineTo(x + h, t); } [a[0], b[0] - h].forEach((x) => { g.rect(x, t, h, a[1] - t); for (let y = t; y < a[1] - h; y += h) { g.moveTo(x, y); g.lineTo(x + h, y + h); } }); g.stroke();
  g.fillStyle = "#070c17"; [a[0] + 5 * u, b[0] - 14 * u].forEach((x) => { g.fillRect(x, a[1] - 17 * u, 9 * u, 17.5 * u); }); g.fillRect(vx - 11 * u, a[1] - 9 * u, 22 * u, 9 * u); g.fillStyle = "#17233c"; [a[0] + 9.5 * u, b[0] - 9.5 * u].forEach((x) => [13.4, 8.4, 3.6].forEach((y) => { g.beginPath(); g.arc(x, a[1] - y * u, 1.9 * u, 0, 7); g.fill(); }));
  // the one warm bulb
  wide(g, k, px + 8 * u, hy - 4 * u, 86 * u, 1.15, "#d98a45", .3); g.save(); g.translate(px + 8 * u, hy + 50 * u); g.scale(1, .24); k.glow(g, 0, 0, 84 * u, "#ffb765", .8, false); g.restore(); },

move(g, W, H, u, k, t, p) { const m = M(W, H, u, k), { G, S } = m, { P, Q, vx, hy, px, sp, f } = G, e = W / 390 / u, B = k.beat(t, 125), soft = .5 + .5 * Math.cos(B.f * 6.283), club = k.ease((p - .1) / .45), dawn = k.ease((p - .38) / .6), lum = club * (.9 + .1 * soft) * (1 - dawn * .22); let i;
  g.lineCap = g.lineJoin = "round";
  if (dawn > .01) { g.globalAlpha = dawn * .95; g.drawImage(m.d, 0, 0, W, H); }
  g.globalCompositeOperation = "lighter"; if (club > .01) { g.globalAlpha = lum; g.drawImage(m.c, 0, 0, W, H); } g.globalAlpha = 1;
  // light in haze: three lamps, each a broad breath of light with a few soft beams inside, and a pool where it lands
  const oy = P(0, 5, 23)[1], ray = (x, a, L, w, al) => { g.save(); g.translate(x, oy); g.rotate(a); g.globalAlpha = k.cl(al, 0, 1); g.drawImage(m.bm, 0, -w / 2, L, w); g.restore(); }, blob = (x, y, rx, ry, al) => { if (al < .004) return; g.globalAlpha = k.cl(al, 0, 1); g.drawImage(m.bl, x - rx, y - ry, rx * 2, ry * 2); };
  for (i = 0; i < 3; i++) { const x = vx + (i - 1) * W * .145, on = lum * k.ease((p - [.24, .12, .34][i]) / .2), L = 112 * u * Math.pow(e, .3); blob(x, oy, 8 * u, 8 * u, .2 + on * .42); if (on < .01) continue;
    const mid = 1.571 + (1 - i) * .26 + Math.sin(t * .21 + i * 2.1) * .24; ray(x, mid, L * 1.05, 150 * u, .38 * on);
    for (let j = 0; j < 3; j++) { const a = mid + (j - 1) * (.44 + .1 * Math.sin(t * .15 + i)) + Math.sin(t * .27 + j * 2.4 + i) * .07, y = hy + (19 + j * 4) * u; ray(x, a, L, 30 * u, on * (.4 + .13 * Math.sin(t * .5 + j * 2 + i * 1.3))); blob(x + (y - oy) / Math.tan(a), y, 25 * u, 4.6 * u, on * .3); } }
  // haze rolling along the floor
  if (club > .02) for (i = 0; i < 5; i++) { const c = (i * .2 + t * .006) % 1; blob(vx + (c - .5) * W * .52, hy + (11 + i % 3 * 4) * u, 54 * u * Math.sqrt(e), 8.5 * u, .2 * lum * Math.sin(c * 3.1416)); } g.globalAlpha = 1;
  g.globalCompositeOperation = "source-over";
  // the player: stands up, steps out past the stool, strolls back to the others and joins in
  const X_ = t * 125 / 60, rise = k.ease((p - .404) / .009), out = k.ease((p - .413) / .01), gl = k.cl((p - .421) / .095, 0, 1), go = gl * gl * (3 - 2 * gl), P0 = Q(.95 * out, .5, 0), Z1 = 6.4 + .95 * out * .72 - .345, X1 = (P0[0] - vx) * Z1 / f, Zp = Z1 + go * (18.4 - Z1), Xp = X1 + (-W * .038 / G.s - X1) * go, pw = f / Zp;
  const player = () => { const q = P(Xp, 0, Zp), n = Math.sin(t * 1.05) * (1 - rise), N3 = (v) => { const o = []; v.forEach((c) => { const z = Q(c[0], c[1], c[2]), y = Q(0, .5, 0); o.push((z[0] - y[0]) / sp, (y[1] - z[1]) / sp); }); return o; }; let J;
    if (go <= 0) { const mid = Math.sin(rise * 3.1416) * .1, sit = N3([[0, .93, .5], [0, .8 - n * .015, 1.06], [0, .74 - n * .03, 1.26 - Math.abs(n) * .01], [-.3, .68, .76], [-.3 + Math.sin(t * 1.7) * .06, .33, .8], [.28, .66, .78], [.3 + n * .05, .33, .8], [-.12, .5, .52], [-.12, .4, .05], [.12, .5, .52], [.12, .45, .05]]), up = N3([[0, .58, .92], [0, .56 - mid, 1.42], [0, .54 - mid * 1.5, 1.62], [-.26, .6, 1.12], [-.25, .5, .87], [.26, .6, 1.12], [.25, .5, .87], [-.1, .5, .49], [-.1, .5, .04], [.1, .5, .49], [.1, .5, .04]]); J = lerp(sit, up, rise); }
    const ph = (out * .95 + go * 13) * 4.4, am = k.cl(Math.max(4 * out * (1 - out), Math.min(go * 30, (1 - go) * 14)), 0, 1); if (out > 0) J = lerp(J || step(ph, am, 1), step(ph, am, 1 - go * .6), go > 0 ? 1 : k.ease(out * 2)); J = lerp(J, lerp(pose(0, X_, .5, 1), pose(1, X_, .5, 1), k.ease((p - .6) / .02) * k.ease(Math.sin(t * .3) + .6)), k.ease((go - .95) / .05));
    if (out > 0) { const l = 2.2 * Math.min(1, go * 5), a = P(Xp, 0, Math.max(4.2, Zp - l)), h = pw; g.fillStyle = "#03070f"; g.globalAlpha = .45 * out; g.beginPath(); g.ellipse(q[0], q[1], .3 * h, .07 * h, 0, 0, 7); g.fill(); g.globalAlpha = .22 * club * Math.min(1, go * 5); g.beginPath(); g.moveTo(q[0] - .15 * h, q[1]); g.lineTo(a[0] - .24 * h, a[1]); g.quadraticCurveTo(a[0], a[1] + .1 * h, a[0] + .24 * h, a[1]); g.lineTo(q[0] + .15 * h, q[1]); g.fill(); g.globalAlpha = 1; }
    g.fillStyle = g.strokeStyle = hx(hx("#10131f", "#0a2029", go), "#1c2436", dawn * go); fig(g, q[0], q[1], pw, J, .19, 0, go < .5 ? k.col("#ffb566", .95 * (1 - go * 2)) : k.col("#ffc98a", (go - .5) * .9));
    if (rise > .2 && go < .4) { g.globalAlpha = k.ease((rise - .2) / .8); stool(g, Q, u); g.globalAlpha = 1; } };
  // the others wander in and find their friends; far ones sink into the haze
  let put = Zp <= 9; if (club > .01) m.cast.forEach((c) => { if (!put && Zp > c.Z) { player(); put = true; } const a = k.cl((p - c.at) / .034, 0, 1), E = a * (2 - a), w = f / c.Z * c.h; if (a <= 0) return; const q = P(c.X + (1 - E) * 4.5 * c.from, 0, c.Z), x = X_ - c.lag, al = k.ease(a * 3), far = k.cl((c.Z - 13) / 9, 0, 1);
    let J = lerp(pose(c.a, x, c.v, c.d), pose(c.b, x, c.v, c.d), c.a == c.b ? 0 : k.ease(Math.sin(t * (.17 + c.v * .1) + c.i * 1.9) * 1.6 + .5)); if (a < 1) J = lerp(step((1 - E) * 19, 1, -c.from), J, k.ease((a - .8) / .2));
    g.fillStyle = "#04101a"; g.globalAlpha = al * .3; g.beginPath(); g.ellipse(q[0], q[1] + .02 * w, .34 * w, .07 * w, 0, 0, 7); g.fill(); g.globalAlpha = al * .2; g.beginPath(); g.ellipse(q[0], q[1] + .5 * w, .17 * w, .55 * w, 0, 0, 7); g.fill();
    g.globalAlpha = al; g.fillStyle = g.strokeStyle = hx(hx("#06131d", "#0f3c48", far), hx("#1a2133", "#46586a", far), dawn * .85); fig(g, q[0], q[1], w, J, c.a == 3 || c.a == 4 ? .13 : .175, c.look, c.Z < 18.5 ? k.col(TEAL, .6 * lum * al) : 0); g.globalAlpha = 1; }); if (!put) player();
  const near = (x, w) => g.drawImage(m.n, x * S, 0, w * S, H * S, x, 0, w, H), cut = Math.round(px + 60 * u), rx = Math.floor(W * .9); near(0, cut); near(rx, W - rx);
  if (club > .01) { g.fillStyle = k.col(TEAL, .4 * lum); g.fillRect(W * .935, 0, .9 * u, H); }
  if (Zp <= 9) player();
  // bulb on its cord, dust in its light
  const bx = px + 8 * u + Math.sin(t * .8) * 1.1 * u, by = hy - 27 * u, w = 1 - dawn * .35, fl = .96 + .04 * Math.sin(t * 2.3) * Math.sin(t * 3.7); g.strokeStyle = "#04070d"; g.lineWidth = .8 * u; g.beginPath(); g.moveTo(px + 8 * u, 0); g.lineTo(bx, by - 5 * u); g.stroke(); g.fillStyle = "#0a0d14"; g.fillRect(bx - 1.3 * u, by - 6 * u, 2.6 * u, 3.6 * u);
  k.glow(g, bx, by, 46 * u, "#ffab55", .5 * w * fl); k.glow(g, bx, by, 12 * u, "#ffd58c", .9 * fl); g.fillStyle = "#fff3d2"; g.beginPath(); g.arc(bx, by, 2.5 * u, 0, 7); g.fill();
  for (i = 0; i < 14; i++) { const a = (i * .377 + t * .011 * (1 + i % 3)) % 1, x = px + 8 * u + Math.sin(i * 2.4 + t * .13) * (8 + a * 34) * u; g.fillStyle = k.col("#ffdca6", .5 * Math.sin(a * 3.14) * w); g.fillRect(x, by + (4 + a * 62) * u, .9 * u, .9 * u); } } };
}
{
  const INK = "#0d0717", ACID = "#dfe97c", cache = {}, TAU = Math.PI * 2, B = 60 / 163;
  const hash = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7 + 9.2) * 43758.5453; return x - Math.floor(x); };
  const poly = (g, c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fill(); };
  // the plan of the street, shared by both layers
  const plan = (W, H, u) => {
    const key = W + "x" + H + "x" + u; if (cache[key]) return cache[key]; for (const o in cache) delete cache[o];
    const base = H - 44 * u, lx = W * .335, r = skitRng(77), P = { base, lx, houses: [], wins: [], lamps: [], gaps: [lx + 21 * u], things: [] };
    for (let i = -3; i < 4; i++) { const x = lx + i * 292 * u; if (x > 20 * u && x < W - 20 * u) P.lamps.push({ x, a: i ? .62 : 1, i }); }
    const add = (x, w, lean, n, d) => P.houses.push({ x, w, d, lean: Math.max(-.4, Math.min(.4, lean)), fl: n % 3 === 1 ? 3 : 2, up: r() * 5, gable: n % 2 === 0, tone: n % 4, s: r() * 1e6 | 0 });
    let x = lx - 1 * u, n = 0; while (x > -20 * u) { const w = 41 + r() * 13; x -= w * u; add(x, w, .2 - n * .075 + (n > 2 ? (r() - .5) * .3 + .16 : 0), n + 1, n & 4 ? -1 : 1); x -= 1.5 * u; n++; if (n % 4 === 0) { P.gaps.push(x - 17 * u); x -= 34 * u; } }
    x = lx + 45 * u; n = 0; while (x < W + 10 * u) { const w = 42 + r() * 13; add(x, w, -.2 + n * .1 + (n > 2 ? (r() - .5) * .34 - .28 : 0), n, n & 4 ? 1 : -1); x += (w + 1.5) * u; n++; if (n % 4 === 0) { P.gaps.push(x + 18 * u); x += 36 * u; } }
    P.houses.sort((a, b) => Math.abs(b.x - lx) - Math.abs(a.x - lx));
    for (const h of P.houses) { h.q = (a, b) => [h.x + (a - h.lean * b + (b < -18 ? (b + 18) * h.lean * -.5 : 0)) * u, base + b * u]; h.top = -(h.fl === 3 ? 49 : 35) - h.up; }
    for (let i = -3; i < 4; i++) [[-96, 14, 5, 9], [-47, 11, 4, 8], [31, 13, 4, 8], [70, 11, 4, 8], [77, 14, 6, 7], [118, 12, 4, 8]].forEach((o) => { const X = lx + (i * 292 + o[0]) * u; if (X > -9 * u && X < W + 9 * u) P.things.push({ x: X, y: base + o[1] * u, w: o[2], h: o[3], l: i, k: o[2] }); });
    return cache[key] = P; };
  const skitRng = (h) => () => { h = (h * 16807 + 11) % 2147483647; return h / 2147483647; };
  const gust = (t) => .5 + .5 * Math.cos(t * .8);   // the same gusts push leaves, lantern, tree and roofs
  const swing = (t, p) => (.17 * Math.sin(t * TAU / (B * 4)) + .07 * Math.sin(t * 1.7)) * (.7 + p * .9) + p * .13 * gust(t), waver = (t, p) => .82 - .08 * p + (.12 + .04 * p) * Math.sin(t * 2.3) * Math.sin(t * .9 + 1) + .04 * Math.sin(t * 4.1);

  const house = (g, h, P, u, k) => { const r = k.rng(h.s), q = h.q, w = h.w, L = P.lamps.reduce((a, b) => Math.abs(b.x - h.x - w * u / 2) < Math.abs(a.x - h.x - w * u / 2) ? b : a), side = L.x > h.x + w * u / 2 ? 1 : 0;
    const wall = ["#4a3360", "#53405c", "#3d3458", "#574a58"][h.tone], beam = "#1c1028", roof = ["#2a1a3d", "#231a38"][h.tone & 1], T = h.top;
    const R = (c, a, b, d, e) => poly(g, c, [q(a, b), q(a + d, b), q(a + d, b + e), q(a, b + e)]);
    const line = (a, b, c, d, s, col) => { const A = q(a, b), C = q(c, d); g.strokeStyle = col || beam; g.lineWidth = s * u; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(C[0], C[1]); g.stroke(); };
    // chimney, roof
    const cx = w * (.2 + r() * .55), rh = h.gable ? 23 : 15; R("#30203f", cx, T - rh - 5, 6, rh); R("#1a1026", cx - .8, T - rh - 6.4, 7.6, 1.8); R("#3b2a48", cx + .8, T - rh - 9, 1.7, 3); R("#3b2a48", cx + 3.4, T - rh - 8.4, 1.7, 2.4);
    if (h.gable) { const m = w * (.44 + r() * .12); poly(g, wall, [q(-1, T), q(m, T - rh + 2), q(w + 1, T)]); line(-5, T + 2.5, m, T - rh, 2.6, roof); line(w + 5, T + 2.5, m, T - rh, 2.6, roof); line(-4, T + .8, m, T - rh - 1.4, .5, k.col("#a9b56a", .4)); line(m, T - rh + 3, m, T, 1.2); line(m - w * .25, T - 9, m + w * .25, T - 9, 1.1); }
    else { poly(g, roof, [q(-5, T + 1.5), q(3, T - rh), q(w - 5, T - rh - 2), q(w + 5, T + 1.5)]); for (let j = 1; j < 5; j++) for (let i = 0; i < w - 2; i += 2.6) { const y = T - rh + j * 3; line(i + (j & 1), y, i + (j & 1) + 1.7, y + .3, .5, k.col("#6d6a80", .16 + r() * .25)); } line(3, T - rh, w - 5, T - rh - 2, .7, k.col("#a9b56a", .4)); }
    // walls, floor by floor, each one jutting over the last
    R("#1a1026", -4, -20, w + 8, 20); R("#3a2b4a", 0, -18, w, 18); for (let y = -16; y < 0; y += 2.6) for (let i = 1; i < w - 3; i += 4.4) if (r() > .5) R(k.col("#6b5870", .12 + r() * .2), i + (y * 3 % 2), y, 3.6, 1.7);
    R(wall, -2, T, w + 4, -T - 18); for (let i = 0; i < 9; i++) R(k.col("#120a1c", .1), r() * w * .8, T + r() * (-T - 24), 3 + r() * 7, 1 + r() * 4);
    for (let f = 1; f < h.fl; f++) { const y0 = -18 - (f - 1) * 15, y1 = Math.max(T, y0 - 15), c = Math.max(2, Math.round(w / 15)), s = w / c; line(-2.6, y0, w + 2.6, y0, 1.9); line(-2, y1, w + 2, y1, 1.3); g.globalAlpha = .4; line(-2, y0 + 2, w + 2, y0 + 2, 2.2, "#07030d"); g.globalAlpha = 1;
      for (let i = 0; i <= c; i++) line(i * s, y0, i * s, y1, 1.1); const b = r() * c | 0; line(b * s, y0, b * s + 3.4, y1, .8); line((b + 1) * s, y0, (b + 1) * s - 3.4, y1, .8);
      for (let i = 0; i < c; i++) win(g, h, P, u, k, (i + .5) * s - 2.9 + (r() - .5), y0 - 11.8 + r(), 5.8, 8.2); }
    if (h.gable) win(g, h, P, u, k, w * .5 - 2.2, T - 7.6, 4.2, 5.4);
    // door and shop window
    const d = r() > .5 ? 5 : w - 13, o = d < 9 ? 1 : 0; R(beam, d - 1, -14, 9, 14); R(["#3f4a38", "#4b2c4c"][h.tone & 1], d, -13, 7, 13); R(beam, d + 3.3, -13, .5, 13); R("#c9cf7c", d + 5.4, -6.5, .8, .8); R("#5a4c62", d - 1.6, -1.3, 10.2, 1.3);
    win(g, h, P, u, k, o ? 18 : 6, -13, 8, 8); if (w > 44) win(g, h, P, u, k, o ? 31 : 18, -13, 8, 8);
    line(side ? w + 1.4 : -1.4, -19, side ? w + 1.4 : -1.4, T + 1, .7, k.col(ACID, .5)); };
  const win = (g, h, P, u, k, x, y, w, hh) => { const q = h.q, e = [q(x, y), q(x + w, y), q(x + w, y + hh), q(x, y + hh)]; if (e[0][0] < -8 * u) return;
    poly(g, "#1c1028", [q(x - 1, y - 1), q(x + w + 1, y - 1), q(x + w + 1, y + hh + 1), q(x - 1, y + hh + 1)]); poly(g, "#181428", e); poly(g, k.col("#8fa06a", .2), [q(x, y), q(x + w * .7, y), q(x, y + hh * .6)]); poly(g, "#75657a", [q(x - 1.4, y + hh + .6), q(x + w + 1.4, y + hh + .6), q(x + w + 1.4, y + hh + 1.5), q(x - 1.4, y + hh + 1.5)]);
    P.wins.push({ e, d: h.d, c: q(x + w / 2, y + hh / 2), w: w * u, h: hh * u, i: P.wins.length, m: [q(x + w / 2, y), q(x + w / 2, y + hh), q(x, y + hh * .45), q(x + w, y + hh * .45)] }); };

  // one hurrying stranger: feet at x,y
  const man = (g, x, y, s, st, sp, c) => { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = g.fillStyle = c; g.lineCap = "round"; g.lineWidth = 1.5; const a = Math.sin(st) * (1 + sp * 2.2);
    g.beginPath(); g.moveTo(0, -7); g.lineTo(a * .6 + .5, -3.4); g.lineTo(a, -.3); g.moveTo(0, -7); g.lineTo(-a * .4 + .5, -3.5); g.lineTo(-a, -.3); g.stroke();
    g.rotate(.05 + sp * .11); g.beginPath(); g.moveTo(-1.5, -13.4); g.quadraticCurveTo(.4, -14.6, 1.9, -13); g.quadraticCurveTo(2.5, -9, 2.2, -4.6); g.lineTo(-2.4 - sp * 2.2, -4 - Math.sin(st * 2) * .5); g.quadraticCurveTo(-1.9, -9, -1.5, -13.4); g.fill();
    g.beginPath(); g.arc(.5, -15.3, 1.55, 0, TAU); g.fill(); g.fillRect(-2, -16.5, 5, .8); g.fillRect(-.9, -18.4, 2.8, 2.2); g.restore(); };
  const walk = (t, p, W, u) => { const D = W / u + 60, c = (((t * 15 + p * p * 500 + W / u * .36) / D) % 1 + 1) % 1, m = Math.round(D / 150), z = c * TAU * m; return { x: (c - Math.sin(z) / (TAU * m) * .9) * D * u - 30 * u, sp: (1 - Math.cos(z) * .9) / 1.9 }; };

  SC["paranoid"] = { cd: "black-sabbath-paranoid", song: /^paranoid(\s*[-(\[].*)?$/i,
    back(g, W, H, u, k) { const P = plan(W, H, u), b = P.base, r = k.rng(5); P.wins.length = 0;
      k.sky(g, W, H, [[0, "#0f0819"], [.3, "#23143a"], [.5, "#4a4550"], [.68, "#8f9c55"], [.78, "#b3bb62"], [1, "#2a1b3a"]]);
      for (let i = 0; i < W / u / 16; i++) { const x = r() * W, y = b - (48 + r() * 40) * u; g.fillStyle = k.col(r() > .5 ? "#2b1a42" : "#7d8a52", .13); g.beginPath(); g.ellipse(x, y, (30 + r() * 50) * u, (2 + r() * 5) * u, -.06, 0, TAU); g.fill(); }
      // far town, two depths: roof planes, a lit side toward the lamp, mist between
      [["#6d7852", "#a9b466", "#4d5650", 34, 20, "#c3cc78"], ["#403a52", "#7d8a58", "#28213c", 19, 18, "#9ba65e"]].forEach((f, j) => { const hz = g.createLinearGradient(0, b - (j ? 40 : 60) * u, 0, b); hz.addColorStop(0, f[0]); hz.addColorStop(.85, f[1]);
        for (let x = -10 * u; x < W; ) { const w = (12 + r() * 12) * u, h = (f[3] + r() * f[4]) * u, l = (r() - .5) * 8 * u, kind = r(), sd = x + w / 2 < P.lx + 20 * u ? 1 : 0, y = b - h, A = x + l, Z = A + w, line = (c, a, X, Y, X2, Y2, lw) => { g.strokeStyle = k.col(c, a); g.lineWidth = lw * u; g.beginPath(); g.moveTo(X, Y); g.lineTo(X2, Y2); g.stroke(); };
          const cx = A + w * (.2 + r() * .5); g.fillStyle = f[2]; g.fillRect(cx, y - 11 * u, 2.2 * u, 11 * u); g.fillRect(cx - .5 * u, y - 11.6 * u, 3.2 * u, 1 * u);
          poly(g, hz, [[x, b], [A, y], [Z, y], [x + w, b]]); poly(g, k.col(f[2], .38), sd ? [[x, b], [A, y], [A + w * .4, y], [x + w * .4, b]] : [[x + w * .6, b], [A + w * .6, y], [Z, y], [x + w, b]]);
          if (kind > .88 && !j) { const m = A + w * .5; poly(g, f[2], [[A - .8 * u, y], [m - 1.5 * u, y - 12 * u], [m + 1 * u, y - 27 * u], [m + 2.4 * u, y - 12 * u], [Z + .8 * u, y]]); line(f[5], .7, sd ? Z : A, y, m + (sd ? 2.2 : -1.3) * u, y - 12 * u, .6); line(f[5], .7, m + (sd ? 2.2 : -1.3) * u, y - 12 * u, m + 1 * u, y - 26 * u, .6); }
          else if (kind > .45) { const m = A + w * .5, Y = y - w * .52; poly(g, hz, [[A, y + u], [m, Y], [Z, y + u]]); line(f[2], 1, A - 1.4 * u, y + 1 * u, m, Y, 1.9); line(f[2], 1, Z + 1.4 * u, y + 1 * u, m, Y, 1.9); line(f[5], .75, sd ? Z + 1.2 * u : A - 1.2 * u, y, m, Y - .9 * u, .5); }
          else { const Y = y - (6 + r() * 4) * u; poly(g, f[2], [[A - 1.6 * u, y + .8 * u], [A + 2.5 * u, Y], [Z - 2 * u, Y - .8 * u], [Z + 1.6 * u, y + .8 * u]]); line(f[5], .65, A + 2.5 * u, Y, Z - 2 * u, Y - .8 * u, .6); for (let q = 1; q < 3; q++) line(f[5], .2, A + (2.5 - q * 1.2) * u, Y + q * 2.3 * u, Z - (2 - q * 1.1) * u, Y + (q * 2.3 - .6) * u, .4); }
          for (let q = 0; q < 3; q++) { const X = A + w * (.18 + q * .26), Y = y + (4 + (q & 1) * 7) * u, on = r() > .62; g.fillStyle = on ? k.col("#f0ee9c", .8) : k.col(f[2], .55); g.fillRect(X, Y, 1.7 * u, 2.6 * u); } x += w * .94; }
        const m = g.createLinearGradient(0, b - 48 * u, 0, b); m.addColorStop(0, k.col("#aab567", 0)); m.addColorStop(1, k.col("#b4be6c", j ? .2 : .5)); g.fillStyle = m; g.fillRect(0, b - 48 * u, W, 48 * u); });
      P.gaps.forEach((x) => { for (let i = 0; i < 9; i++) { const y = b - i * 2.1 * u, w = (17 - i * 1.35) * u, X = x + i * i * .12 * u; g.fillStyle = k.mix("#3b3048", "#8d9960", i / 9, 1); g.fillRect(X - w, y - 2.1 * u, w * 2, 2.2 * u); g.fillStyle = k.col("#d6df88", .5 - i * .04); g.fillRect(X - w, y - 2.1 * u, w * 2, .5 * u); } });
      // houses on two sheets (blocks that lean right, blocks that lean left), lit by the lamps alone; `move` lays them down
      const s = g.getTransform().a || 1, sheet = (w, h) => { const cv = document.createElement("canvas"); cv.width = Math.ceil(w * s); cv.height = Math.ceil(h * s); const c = cv.getContext("2d"); c.scale(s, s); return c; }, top = b - 92 * u; P.fs = s; P.top = top;
      P.rows = [1, -1].map((d) => { const c = sheet(W, 93 * u); c.translate(0, -top); P.houses.forEach((h) => h.d === d && house(c, h, P, u, k)); c.globalCompositeOperation = "source-atop"; let q = c.createLinearGradient(0, b - 72 * u, 0, b); q.addColorStop(0, k.col("#160b26", .5)); q.addColorStop(.6, k.col("#160b26", .16)); q.addColorStop(1, k.col("#160b26", .42)); c.fillStyle = q; c.fillRect(0, 0, W, H);
        P.lamps.forEach((l) => { const x = l.x + 9 * u, y = b - 38 * u; q = c.createRadialGradient(x, y, 0, x, y, 125 * u); q.addColorStop(0, k.col("#cfdc5e", .5 * l.a)); q.addColorStop(.3, k.col("#a5b548", .28 * l.a)); q.addColorStop(1, k.col("#6b7a35", 0)); c.fillStyle = q; c.fillRect(0, 0, W, H); }); return c.canvas; });
      // pavement, kerb, wet cobbles
      g.fillStyle = "#33263f"; g.fillRect(0, b, W, 10 * u); g.fillStyle = "#1d132a"; g.fillRect(0, b + 10 * u, W, H); g.fillStyle = k.col("#07030d", .5); g.fillRect(0, b, W, 1.6 * u);
      const lit = (x, y) => P.lamps.reduce((m, l) => Math.max(m, l.a * Math.exp(-Math.pow((x - l.x - 9 * u) / (62 * u), 2) - Math.pow((y - b - 9 * u) / (30 * u), 2))), 0);
      for (let x = 0; x < W; x += 11 * u) { g.fillStyle = k.col("#120a1c", .55); g.fillRect(x + r() * 3 * u, b + 1.5 * u, .6 * u, 7 * u); }
      for (let x = 0; x < W; x += 6 * u) { g.fillStyle = k.mix("#4a3b55", "#d3dd74", lit(x, b + 9 * u) * .8, 1); g.fillRect(x, b + 8.6 * u, 5.7 * u, .9 * u); g.fillStyle = "#110a1b"; g.fillRect(x, b + 9.5 * u, 6 * u, 1.8 * u); }
      for (let y = b + 12 * u, d = 2; y < H; y += d * u, d += .42) for (let x = -r() * 6 * u; x < W; ) { const w = (d * 1.7 + r() * d * .5) * u, m = lit(x, y); g.fillStyle = k.mix("#2b1e3a", "#a9b552", m * .8 + r() * .07, .95); g.beginPath(); g.ellipse(x + w / 2, y + d * .5 * u, w * .44, d * .4 * u, 0, 0, TAU); g.fill(); g.fillStyle = k.mix("#5a4c6a", "#f0f5a8", m, .25 + m * .5); g.fillRect(x + w * .28, y + d * .2 * u, w * .4, .5 * u); x += w; }
      // lamp posts, barrels, crates and bollards
      P.lamps.forEach((l) => { g.fillStyle = k.col("#07030d", .5); g.beginPath(); g.ellipse(l.x, b + 6.5 * u, 6 * u, 1.4 * u, 0, 0, TAU); g.fill(); });
      { const g = sheet(24 * u, 74 * u), x = 8 * u, y = 72 * u; poly(g, INK, [[x - 2.6 * u, y], [x - 1.1 * u, y - 9 * u], [x - 2.2 * u, y - 58 * u], [x - .6 * u, y - 58 * u], [x + 1.2 * u, y - 9 * u], [x + 2.8 * u, y]]); g.fillRect(x - 2.2 * u, y - 10 * u, 4.4 * u, 1.3 * u); g.fillRect(x - 3 * u, y - 45 * u, 3.6 * u, 1 * u);
        g.strokeStyle = INK; g.lineWidth = 1.4 * u; g.beginPath(); g.moveTo(x - 1.4 * u, y - 57 * u); g.bezierCurveTo(x - 1 * u, y - 67 * u, x + 9 * u, y - 67 * u, x + 9 * u, y - 58 * u); g.stroke(); g.lineWidth = .8 * u; g.beginPath(); g.arc(x + 2.4 * u, y - 57 * u, 3 * u, 2.6, 6.6); g.stroke(); g.fillStyle = k.col(ACID, .55); g.fillRect(x + .2 * u, y - 52 * u, .5 * u, 42 * u); P.post = g.canvas; }
      P.things.forEach((o) => { const x = o.x, y = o.y, w = o.w * u, h = o.h * u, d = P.lx + (o.l * 292 + 9) * u > x ? 1 : -1; g.fillStyle = k.col("#05020a", .6); g.beginPath(); g.ellipse(x, y, w * .75, 1.3 * u, 0, 0, TAU); g.fill();
        if (o.k === 4) { poly(g, "#150c20", [[x - w * .42, y], [x - w * .3, y - h], [x + w * .3, y - h], [x + w * .42, y]]); g.beginPath(); g.arc(x, y - h, w * .36, 0, TAU); g.fill(); } else { poly(g, "#38263f", [[x - w * .5, y], [x - w * .55, y - h], [x + w * .55, y - h], [x + w * .5, y]]); g.fillStyle = "#170d20"; [.2, .78].forEach((f) => g.fillRect(x - w * .54, y - h * f, w * 1.08, .7 * u)); }
        g.fillStyle = k.col(ACID, .6); g.fillRect(x + d * w * .38 - .3 * u, y - h * .95, .7 * u, h * .85); });
      // near frame: a wall corner on the left, bare tree and railings on the right
      const fr = P.frame = document.createElement("canvas"); fr.width = W * s; fr.height = H * s; const G = g; g = fr.getContext("2d"); g.scale(s, s);
      poly(g, "#090411", [[0, 0], [21 * u, b - 74 * u], [13 * u, b - 30 * u], [15 * u, b - 29 * u], [10 * u, H], [0, H]]);
      g.strokeStyle = g.fillStyle = "#090411"; g.lineCap = "round"; const br = (x, y, a, l, w) => { const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + X) / 2 + (r() - .5) * l * .4, (y + Y) / 2, X, Y); g.stroke(); if (w > .55 * u) { br(X, Y, a - .15 - r() * .5, l * .78, w * .66); br(X, Y, a + .2 + r() * .5, l * .7, w * .58); } };
      br(W - 9 * u, H, -1.62, 46 * u, 6.5 * u); br(W - 10 * u, b - 2 * u, -2.5, 20 * u, 3 * u);
      for (let x = W - 6 * u, i = 0; x > W - 92 * u; x -= 7 * u, i++) { const y = H - (27 - i * .5) * u, l = (r() - .5) * 3 * u; poly(g, "#090411", [[x - .7 * u, H], [x + l - .6 * u, y], [x + l, y - 3 * u], [x + l + .6 * u, y], [x + .7 * u, H]]); } poly(g, "#090411", [[W, H - 23 * u], [W - 94 * u, H - 17 * u], [W - 94 * u, H - 15.6 * u], [W, H - 21.4 * u]]);
      const m = P.glow = document.createElement("canvas"); m.width = m.height = 128; k.glow(m.getContext("2d"), 64, 64, 64, "#d9e66a", 1, false);
      // sprites: every lit window, one onlooker, a bank of cloud, the dark at both ends
      const list = P.wins = P.wins.filter((w) => w.c[0] < W + 9 * u && w.c[0] > -9 * u), C = 32 * u, row = 12, at = sheet(C * row, C * Math.ceil(list.length / row)); list.forEach((w, i) => { const sx = (i % row) * C, sy = (i / row | 0) * C, e = w.e, warm = hash(i, 5); w.i = i; w.sx = sx * s; w.sy = sy * s; at.save(); at.beginPath(); at.rect(sx, sy, C, C); at.clip(); at.translate(sx + C / 2 - w.c[0], sy + C / 2 - w.c[1]); const R = C / 2; at.globalAlpha = .34; at.drawImage(m, w.c[0] - R, w.c[1] - R, C, C); at.globalAlpha = 1;
        poly(at, k.mix("#e3c358", "#cfdd62", warm, .96), e); poly(at, k.col("#fbf3a6", .3), [[e[0][0] + w.w * .34, e[0][1]], [e[1][0] - w.w * .34, e[1][1]], [e[2][0] - w.w * .34, e[2][1]], [e[3][0] + w.w * .34, e[3][1]]]); at.globalAlpha = .5; poly(at, "#8a7434", [e[0], [e[0][0] + w.w * .34, e[0][1]], e[3]]); poly(at, "#8a7434", [e[1], [e[1][0] - w.w * .34, e[1][1]], e[2]]); at.globalAlpha = 1; at.strokeStyle = "#1c1028"; at.lineWidth = .7 * u; const q = w.m; at.beginPath(); at.moveTo(q[0][0], q[0][1]); at.lineTo(q[1][0], q[1][1]); at.moveTo(q[2][0], q[2][1]); at.lineTo(q[3][0], q[3][1]); at.stroke(); at.restore(); }); P.atlas = at.canvas; P.cell = C;
      const f = sheet(20, 20); f.fillStyle = "#1a0f26"; f.beginPath(); f.arc(10, 5, 4.8, 0, TAU); f.fill(); f.beginPath(); f.ellipse(10, 20, 9.6, 10.4, 0, Math.PI, TAU); f.fill(); P.face = f.canvas;
      const cl = sheet(W, 50 * u); for (let i = 0; i < W / u / 26; i++) { const x = r() * W, y = (14 + r() * 24) * u, R = (34 + r() * 40) * u, z = r() > .4; [-W, 0, W].forEach((o) => { cl.save(); cl.translate(x + o, y); cl.scale(1, .16); const q = cl.createRadialGradient(0, 0, 0, 0, 0, R); q.addColorStop(0, k.col(z ? "#160b24" : "#6f7a4c", z ? .85 : .5)); q.addColorStop(.6, k.col(z ? "#160b24" : "#6f7a4c", z ? .4 : .2)); q.addColorStop(1, k.col(z ? "#160b24" : "#6f7a4c", 0)); cl.fillStyle = q; cl.fillRect(-R, -R, R * 2, R * 2); cl.restore(); }); } P.cloud = cl.canvas;
      const dk = document.createElement("canvas"); dk.width = 256; dk.height = 1; const dg = dk.getContext("2d"), q = dg.createLinearGradient(0, 0, 256, 0), F = P.lx / W; q.addColorStop(0, k.col("#07030f", .85)); q.addColorStop(F * .6, k.col("#07030f", 0)); q.addColorStop(Math.min(.8, F + .3), k.col("#07030f", 0)); q.addColorStop(1, k.col("#07030f", .85)); dg.fillStyle = q; dg.fillRect(0, 0, 256, 1); P.dark = dk; },

    move(g, W, H, u, k, t, p) { const P = plan(W, H, u), b = P.base; if (!P.dark) return; const E = k.ease(p), late = .3 + p * .75, sw = swing(t, p), sl = swing(t - late, p), wv = waver(t, p), go = t + .5 * Math.sin(t * .8) + 50 * p * p, me = walk(t, p, W, u);
      const halo = (x, y, r, a) => { g.globalAlpha = k.cl(a, 0, 1); g.drawImage(P.glow, x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };
      // the houses, leaning in further as the song goes on; lights come and go softly, and more and more somebody looks out
      const beats = t / B, open = .16 + .76 * E, watch = .25 + .7 * E, lean = .085 * E + .012 * p * Math.sin(t * .8 - .6), seen = k.ease((me.x + 30 * u) / (30 * u)) * k.ease((W + 30 * u - me.x) / (30 * u)), C = P.cell, S = P.fs;
      [1, -1].forEach((d, j) => { g.save(); g.transform(1, 0, -d * lean, 1, d * lean * b, 0); g.drawImage(P.rows[j], 0, P.top, W, P.rows[j].height / S);
        for (const w of P.wins) { if (w.d !== d) continue; const per = 20 + (hash(w.i, 1) * 5 | 0) * 4, z = beats / per + hash(w.i, 2) * 9, n = Math.floor(z), s = (z - n) * per * B, on = (j) => k.cl((open - hash(w.i, j)) * 10 + .5, 0, 1), a0 = on(n - 1), a = k.cl(a0 + (on(n) - a0) * k.ease(s / 1.5), 0, 1); if (a < .02) continue;
          g.globalAlpha = a; g.drawImage(P.atlas, w.sx, w.sy, C * S, C * S, w.c[0] - C / 2, w.c[1] - C / 2, C, C);
          const look = k.cl((watch - hash(w.i, n + 40)) * 8 + .5, 0, 1) * k.ease((s - 1) / 1.1) * k.ease((per * B - s - .1) / 1) * a; if (look < .02) continue; const f = (me.x - w.c[0]) / (45 * u), x = w.c[0] + ((hash(w.i, n) - .5) * .2 + .36 * seen * f / (1 + f * f)) * w.w, y = w.e[2][1], hw = Math.min(w.w * .32, w.h * .3), hh = w.h * (.56 + .08 * E); g.globalAlpha = k.cl(look, 0, 1); g.drawImage(P.face, x - hw, y - hh, hw * 2, hh); }
        g.restore(); });
      // the stranger's shadow on the walls, always a moment behind him, and growing
      const near = (x) => P.lamps.reduce((a, l) => Math.abs(l.x - x) < Math.abs(a.x - x) ? l : a);
      const cast = (d, al) => { const q = walk(t - d, p, W, u), l = near(q.x), lx = l.x + 9 * u, off = (q.x - lx) / u, f = al * l.a * k.ease((135 - Math.abs(off)) / 60); if (f < .02) return; man(g, lx + off * 1.32 * u + swing(t - d, p) * -14 * u, b + .5 * u, u * (2.05 + 1.15 * E + Math.abs(off) * .004), q.x / u * .42, q.sp, k.col("#0b0516", f)); };
      g.globalCompositeOperation = "source-atop"; if (p > .5) cast(late * 2.1, .32 * k.ease((p - .5) / .25)); cast(late, .6);
      // cloud racing behind the roofs
      g.globalCompositeOperation = "destination-over"; g.globalAlpha = .25 + .7 * E; const cx = (go * 7 * u) % W, ch = P.cloud.height / S, cy = b - 108 * u; g.drawImage(P.cloud, cx, cy, W, ch); g.drawImage(P.cloud, cx - W, cy, W, ch); g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
      // long shadows on the stones swing late too
      const ray = (x, y, w, L, len, a) => { const dx = x - L[0], dy = y - L[1], d = Math.hypot(dx, dy) || 1, X = dx / d, Y = dy / d, e = len * u; for (let i = 1; i < 3; i++) { const f = e * i / 2, w2 = w * (1 + i * .5); poly(g, k.col("#080310", a), [[x - w * .5, y], [x + X * f - w2 * .3, y + Y * f - w2 * .18], [x + X * f + w2 * .3, y + Y * f + w2 * .22], [x + w * .5, y + .8 * u]]); } };
      g.globalCompositeOperation = "lighter"; for (const l of P.lamps) { g.save(); g.translate(l.x + (9 + sw * 26) * u, b + 13 * u); g.scale(1, .24); halo(0, 0, 72 * u, .42 * wv * l.a); g.restore(); } g.globalCompositeOperation = "source-over";
      for (const o of P.things) { const L = [P.lx + (o.l * 292 + 9 + sl * 62) * u, b - 9 * u]; ray(o.x, o.y, o.w * u, L, (30 + Math.abs(o.x - L[0]) / u * .35) * (1 + 1.1 * E), .4 + .14 * E); }
      for (const l of P.lamps) ray(l.x, b + 6 * u, 3.4 * u, [l.x + 9 * u, b + (1 + sl * 14) * u], 58 + 62 * E, .38 + .12 * E);
      g.fillStyle = k.col("#05020a", .5); g.beginPath(); g.ellipse(me.x, b + 5 * u, 4 * u, 1 * u, 0, 0, TAU); g.fill(); man(g, me.x, b + 5 * u, u * 1.02, me.x / u * .42, me.sp, "#0a0513");
      // lanterns
      for (const l of P.lamps) { g.drawImage(P.post, l.x - 8 * u, b - 66 * u, P.post.width / S, P.post.height / S); g.save(); g.translate(l.x + 9 * u, b - 52 * u); g.rotate(-sw - l.i * .05); g.scale(u, u); halo(0, 8, 74, .46 * wv * l.a); halo(0, 8, 24, .55 * wv * l.a); g.fillStyle = INK; g.fillRect(-.4, -1, .8, 4); poly(g, k.col("#fbfcd2", .8 + .2 * wv), [[-3.4, 5], [3.4, 5], [2.2, 12], [-2.2, 12]]); poly(g, INK, [[-4.6, 5.2], [-1.2, 2], [1.2, 2], [4.6, 5.2]]); g.fillStyle = INK; g.fillRect(-2.7, 12, 5.4, 1.2); g.fillRect(-.3, 5, .6, 7); g.restore(); }
      // the dark closes in from both ends; the near tree bends with the gusts
      g.globalAlpha = .55 * E; g.drawImage(P.dark, 0, 0, W, H); g.globalAlpha = 1; g.drawImage(P.frame, 0, 0, 24 * u * S, H * S, 0, 0, 24 * u, H);
      const bend = (.008 + .05 * E) * gust(t - .3) + .004 * (1 + Math.sin(t * 3.1)) * p; g.save(); g.transform(1, 0, -bend, 1, bend * H, 0); g.drawImage(P.frame, (W - 125 * u) * S, 0, 125 * u * S, H * S, W - 125 * u, 0, 125 * u, H); g.restore();
      // leaves tearing past in gusts
      const N = Math.round(W / u / 11); for (let i = 0; i < N; i++) { const a = k.cl((.35 + p * .8 - i / N) * 8, 0, 1); if (a <= 0) continue; const z = hash(i, 11), v = 70 + 90 * z, D = W + 40 * u, x = (hash(i, 12) * D + go * v * u) % D - 20 * u, hop = Math.abs(Math.sin(go * (1.6 + z) + i)), y = b + (4 + hash(i, 13) * 26) * u - hop * (8 + hash(i, 14) * 44) * u, L = near(x), m = Math.exp(-Math.pow((x - L.x) / (80 * u), 2)) * L.a, s = (1.5 + z * 1.5) * u, fl = Math.cos(go * 9 + i * 2);
        g.save(); g.translate(x, y); g.rotate(go * (3 + z * 3) + i); g.scale(1, .25 + .75 * Math.abs(fl)); g.fillStyle = k.mix("#1a0f26", "#d9d860", .15 + m * .8, a * .92); g.beginPath(); g.moveTo(-s, 0); g.quadraticCurveTo(0, -s * .9, s * 1.2, 0); g.quadraticCurveTo(0, s * .9, -s, 0); g.fill(); g.restore(); } } };
}
{
  // all lengths below are in units of u: the scene scales the canvas first
  let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.round(w * q); c.height = Math.round(h * q); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  // wooden beach chair seen from behind, feet at 0,0
  const chair = (g, k, lit) => {
    const wd = ["#2b2440", "#7a4a48", "#cc8350"][lit], dk = ["#1c172e", "#4d2f42", "#74403f"][lit], hi = ["#6a5f8c", "#ffd590", "#fff0bc"][lit];
    g.fillStyle = dk; g.fillRect(-9, -12, 2, 9); g.fillRect(7, -12, 2, 9); g.fillRect(-11, -14, 22, 3.4);
    for (const s of [-1, 1]) { g.fillStyle = dk; g.beginPath(); g.moveTo(s * 11, -20); g.lineTo(s * 13.4, -20); g.lineTo(s * 14, 0); g.lineTo(s * 11.6, 0); g.fill(); g.fillStyle = wd; g.fillRect(s > 0 ? 10 : -15.5, -21.4, 5.5, 2); g.fillStyle = hi; g.fillRect(s > 0 ? 10 : -15.5, -21.6, 5.5, .6); }
    for (let i = -2; i <= 2; i++) { const top = -37 + i * i * .75, x = i * 4.5; g.fillStyle = wd; g.beginPath(); g.moveTo(i * 4 - 1.7, -9); g.lineTo(x - 1.9, top + 1.4); g.quadraticCurveTo(x, top - 1.2, x + 1.9, top + 1.4); g.lineTo(i * 4 + 1.7, -9); g.fill(); g.strokeStyle = hi; g.lineWidth = .6; g.globalAlpha = lit ? 1 : .55; g.beginPath(); g.moveTo(x - 1.6, top + 1); g.quadraticCurveTo(x, top - 1.2, x + 1.8, top + 1.2); g.lineTo(i * 4 + 1.6, -9); g.stroke(); g.globalAlpha = 1; }
    g.fillStyle = dk; g.fillRect(-10.4, -29, 20.8, 2); g.fillRect(-9.6, -14.6, 19.2, 2); g.fillStyle = hi; g.globalAlpha = .45; g.fillRect(-10.4, -29.2, 20.8, .5); g.globalAlpha = 1;
  };
  const son = (g, body, y, x) => { g.fillStyle = body; g.beginPath(); g.moveTo(-9, -22); g.lineTo(-9.4, -36 + y); g.quadraticCurveTo(-9, -40.6 + y, -2.4, -41.8 + y); g.lineTo(2.4, -41.8 + y); g.quadraticCurveTo(9, -40.6 + y, 9.4, -36 + y); g.lineTo(9, -22); g.fill(); g.beginPath(); g.ellipse(x, -46.4 + y * 1.5, 3.7, 4.5, x * .08, 0, 7); g.fill(); g.fillRect(-1.6 + x * .4, -44 + y, 3.2, 4); };
  // storm bank: three layers of puffs, d = -1 left half, 1 right half. The underside climbs towards x 0, so two halves drawn apart open like an arch.
  // Dark and lit share one outline. Lit: rim, then the same outline pushed away from the sun in ever deeper colours, so the light wraps each puff.
  const bank = (g, k, w, hy, d, lit) => {
    const r = k.rng(d > 0 ? 31 : 8), ox = d < 0 ? w : 40, L = lit ? [["#6a4a7c", "#b06a8c"], ["#523c6c", "#8f5782"], ["#372b56", "#6b4574"]] : [["#4a4070", "#8a7fac"], ["#352d56", "#5f5586"], ["#231d3e", "#3f3664"]];
    L.forEach((c, j) => { const base = hy - 10 - j * 11, B = [], x0 = j * 9;
      for (let x = x0; x < w + 10; x += 4 + r() * 7) { const f = Math.max(0, 1 - (x - x0) / 96), up = Math.pow(f, 1.6) * 58, q = 3.5 + r() * r() * 9, y = base - up - q * .5 + Math.sin(x * .05 + j * 2.1) * 2.4 + Math.sin(x * .023 + j * 3.7 + d) * 4 * (1 - f); B.push([x, y, q * 1.7, q * .75]); if (r() < .6) B.push([x + 3 - r() * 6, y + q * .5, q * .7, q * .4]); B.push([x + 9, y - 8, 13, 9]); }
      const M = make(w + 40, hy, 2, (o) => { o.translate(ox, 0); o.beginPath(); o.moveTo(d * (x0 + 70), -30); B.forEach((b) => o.lineTo(d * (b[0] + 5), b[1] - 2)); o.lineTo(d * (w + 40), -30); o.fill(); B.forEach((b) => { o.beginPath(); o.ellipse(d * b[0], b[1], b[2], b[3], 0, 0, 7); o.fill(); }); });
      const all = (o) => o.fillRect(-w - 40, -30, 2 * w + 80, hy + 60), puffs = (o) => { for (let n = 0; n < w / 5; n++) { const x = d * (x0 + 8 + r() * w), y = base - r() * 34 - 6, q = 6 + r() * 12, dk = r() < .6; o.save(); o.translate(x, y); o.scale(1.9, .7); k.glow(o, 0, 0, q, dk ? c[0] : c[1], dk ? .75 : .32, false); o.restore(); } };
      const grad = (o, a, b, st) => { const e = o.createLinearGradient(...a, ...b); st.forEach((v) => e.addColorStop(v[0], v[1])); o.fillStyle = e; all(o); };
      const c2 = make(w + 40, hy, 2, (o) => { o.translate(ox, 0); o.drawImage(M, -ox, 0, w + 40, hy); o.globalCompositeOperation = "source-atop";
        if (!lit) { grad(o, [0, base - 40], [0, base + 5], [[0, c[0]], [.5, k.mix(c[0], c[1], .15)], [1, k.mix(c[0], c[1], .75)]]); puffs(o); o.globalCompositeOperation = "destination-out"; grad(o, [0, 0], [d * 60, 0], [[0, "#000"], [1, "rgba(0,0,0,0)"]]); return; }
        // rim: gold low and near the sun, rose higher up, lost in violet far away
        grad(o, [0, base - 46], [0, base + 4], [[0, "#8a5a8c"], [.35, "#d9788a"], [.75, "#ffab78"], [1, "#ffd596"]]); grad(o, [d * (x0 + 50), 0], [d * (x0 + 230), 0], [[0, k.col(c[1], 0)], [1, k.col(c[1], .85)]]);
        const T = make(w + 40, hy, 2, () => {}), tg = T.getContext("2d");
        [[.9, "#e0808a", .8], [2, "#c4708c", .7], [3.6, c[1], .7], [7, c[0], .6], [12, c[0], .6]].forEach((v) => { tg.globalCompositeOperation = "copy"; tg.drawImage(M, 0, 0, w + 40, hy); tg.globalCompositeOperation = "source-in"; tg.fillStyle = v[1]; tg.fillRect(0, 0, w + 40, hy); o.globalAlpha = v[2]; o.drawImage(T, -ox + d * v[0] * .8, -v[0], w + 40, hy); o.globalAlpha = 1; });
        grad(o, [d * (x0 + 70), 0], [d * (x0 + 260), 0], [[0, k.col(c[0], 0)], [1, k.col(c[0], .62)]]); grad(o, [0, base - 62], [0, base - 14], [[0, c[0]], [1, k.col(c[0], 0)]]); o.globalAlpha = .6; puffs(o); });
      g.drawImage(c2, -ox, 0, w + 40, hy); });
  };
  const world = (g, k, s, lit) => {
    const { w, h, hy, sh, sx, cx } = s, r = k.rng(5);
    k.sky(g, w, h, lit ? [[0, "#43345f"], [(hy - 48) / h, "#7a5480"], [(hy - 24) / h, "#cf7f86"], [(hy - 8) / h, "#f6b277"], [hy / h, "#ffd2a0"], [1, "#ffd2a0"]] : [[0, "#1c1734"], [(hy - 30) / h, "#3a3158"], [(hy - 9) / h, "#6e6390"], [hy / h, "#a294b4"], [1, "#a294b4"]]);
    if (lit) { k.glow(g, sx, hy - 6, 120, "#ff9a50", .42); g.fillStyle = "#ffe9b8"; for (let i = 0; i < 15; i++) { g.globalAlpha = .16 + r() * .3; g.beginPath(); g.ellipse(sx + (r() - .5) * w * .9, hy - 8 - r() * 32, 14 + r() * 26, .5 + r() * .7, 0, 0, 7); g.fill(); } g.globalAlpha = 1; k.glow(g, sx, hy - 6, 30, "#ffd98a", .5); g.fillStyle = "#fff8de"; g.beginPath(); g.arc(sx, hy - 5, 7.5, 0, 7); g.fill(); }
    // headlands, far to near
    [[.60, 7, lit ? "#c98488" : "#655b86", 2], [.76, 13, lit ? "#8f5b7c" : "#463d68", 5]].forEach((q) => { g.fillStyle = q[2]; g.beginPath(); g.moveTo(w * q[0], hy + 1); for (let x = w * q[0]; x <= w + 4; x += 3) { const f = (x - w * q[0]) / (w * (1 - q[0])); g.lineTo(x, hy - q[1] * Math.pow(f, .55) * (.8 + .2 * Math.sin(x * .06 + q[3])) - Math.sin(x * .7) * .4); } g.lineTo(w + 4, hy + 1); g.fill(); });
    // sea
    let q = g.createLinearGradient(0, hy, 0, sh); (lit ? ["#f3b483", "#b5748a", "#8f6488"] : ["#7d7299", "#3b3560", "#362f58"]).forEach((c, i) => q.addColorStop([0, .3, 1][i], c)); g.fillStyle = q; g.fillRect(0, hy, w, h - hy);
    if (lit) { g.save(); g.beginPath(); g.rect(0, hy, w, 60); g.clip(); k.glow(g, sx, hy + 2, 95, "#ffae60", .42); g.restore(); }
    for (let i = 0; i < w * .9; i++) { const v = Math.pow(r(), 1.5), y = hy + 1 + v * (sh - hy); g.fillStyle = r() < .5 ? (lit ? "#ffd9a0" : "#a79cc4") : (lit ? "#5d4678" : "#1f1a3a"); g.globalAlpha = .1 + r() * .2; g.fillRect(r() * w, y, 3 + v * 16 * r(), .4 + v * .7); } g.globalAlpha = 1;
    // sand: wet strip, then dry, with ripples and pebbles
    const edge = (o, a) => { g.beginPath(); g.moveTo(-2, h + 2); for (let x = -2; x <= w + 6; x += 6) g.lineTo(x, sh + o + Math.sin(x * .017 + 1) * a + Math.sin(x * .05) * a * .3); g.lineTo(w + 6, h + 2); g.fill(); };
    q = g.createLinearGradient(0, sh, 0, sh + 12); q.addColorStop(0, lit ? "#c98a80" : "#4d4469"); q.addColorStop(1, lit ? "#9a6674" : "#372f52"); g.fillStyle = q; edge(0, 1.6);
    if (lit) { g.save(); g.beginPath(); g.rect(0, sh + 1, w, 30); g.clip(); k.glow(g, sx, sh + 2, 62, "#ffb060", .45); g.restore(); }
    q = g.createLinearGradient(0, sh + 7, 0, h); q.addColorStop(0, lit ? "#d29a7c" : "#544a6c"); q.addColorStop(.5, lit ? "#a87072" : "#40375a"); q.addColorStop(1, lit ? "#5a3e5c" : "#1e1932"); g.fillStyle = q; edge(8.5, 2.2);
    for (let i = 0; i < w * 1.6; i++) { const v = r(), y = sh + 13 + v * (h - sh - 13); g.globalAlpha = .12 + r() * .25; g.fillStyle = r() < .45 ? (lit ? "#ffd7a2" : "#8a7fa6") : (lit ? "#69435e" : "#241e3a"); g.beginPath(); g.ellipse(r() * w, y, (1 + r() * 5) * (.5 + v), .35 + v * .35, 0, 0, 7); g.fill(); } g.globalAlpha = 1;
    // old breakwater posts walking out to sea
    for (let i = 13; i >= 0; i--) { const f = i / 13, x = w * (.93 - .2 * Math.pow(f, .8)), y = sh + 9 - Math.pow(f, .75) * (sh - hy + 5), z = 1 - f * .8, H2 = (15 + r() * 4) * z; g.fillStyle = lit ? "#2f2038" : "#0c0a1a"; g.globalAlpha = .3; g.fillRect(x - 2 * z + 1, y, 4 * z, H2 * .7); g.globalAlpha = 1; g.fillStyle = lit ? k.mix("#563650", "#a86c7c", f) : k.mix("#1d1832", "#4c4370", f); g.fillRect(x - 2 * z, y - H2, 4 * z, H2 + .6); g.fillStyle = lit ? "#ffcb8c" : "#7b7099"; g.fillRect(x - 2 * z, y - H2, .9 * z, H2); g.fillRect(x - 2 * z, y - H2, 4 * z, .7 * z); }
    // a rowing boat pulled up, where there is room for it
    if (w > 500) { g.save(); g.translate(w * .61, sh + 19); g.fillStyle = "#130f24"; for (let i = 3; i; i--) { g.globalAlpha = .16; g.beginPath(); g.ellipse(lit ? 7 : 0, 1.5, 23 + i * 3, 1.4 + i, 0, 0, 7); g.fill(); } g.globalAlpha = 1; g.rotate(-.05);
      const hull = (y) => { g.beginPath(); g.moveTo(-31, -14 + y); g.quadraticCurveTo(-4, -7 + y, 29, -11.5 + y); g.quadraticCurveTo(27, -2, 21, 2); g.lineTo(-17, 2); g.quadraticCurveTo(-27, -3, -31, -14 + y); g.fill(); };
      g.fillStyle = lit ? "#3d2740" : "#151128"; g.beginPath(); g.moveTo(-31, -14); g.quadraticCurveTo(0, -14.5, 29, -11.5); g.quadraticCurveTo(-4, -6.5, -31, -14); g.fill(); g.fillStyle = lit ? "#ffcf94" : "#857aa4"; hull(0); g.fillStyle = lit ? "#8a5260" : "#3a315a"; hull(1.3); g.strokeStyle = lit ? "#5d3850" : "#292245"; g.lineWidth = .6; for (const y of [3.6, 6.6]) { g.beginPath(); g.moveTo(-29 + y * .7, -13 + y * 1.1); g.quadraticCurveTo(-4, -6 + y, 27.5 - y * .3, -10.5 + y); g.stroke(); } g.restore(); }
    // shadows: real chair shapes laid on the sand
    [[-22, -.95, 1], [22, -.42, 0]].forEach((c) => { g.fillStyle = "#130f24"; for (let i = 3; i; i--) { g.globalAlpha = lit ? .12 : .16; g.beginPath(); g.ellipse(cx + c[0], s.fy - 1, 11 + i * 2.5, 1.2 + i * .8, 0, 0, 7); g.fill(); } if (lit) { g.save(); g.globalAlpha = .62; g.transform(1, 0, -c[1], -.74, cx + c[0] , s.fy - .5); g.drawImage(s.shade[c[2]], -20, -52, 40, 54); g.restore(); } g.globalAlpha = 1; });
    g.fillStyle = "#130f24"; g.globalAlpha = .35; g.beginPath(); g.ellipse(cx - 2, s.fy + 2.4, 10, 1.8, 0, 0, 7); g.fill(); g.globalAlpha = 1;
  };
  const build = (W, H, u, k, z) => {
    const w = W / u, h = H / u, s = S = { key: W + "/" + H, w, h, hy: h - 74, sh: h - 45, fy: h - 24, cx: w * .33, sx: w * .33 + 47 }, q = u * z, r = k.rng(77); s.q = q;
    const fig = (f) => make(40, 54, q, (g) => { g.translate(20, 52); f(g); });
    s.chairs = [fig((g) => chair(g, k, 0)), fig((g) => chair(g, k, 1)), fig((g) => chair(g, k, 2))];
    s.shade = [0, 1].map((n) => fig((g) => { if (n) son(g, "#000", 0, .6); chair(g, k, 0); g.globalCompositeOperation = "source-in"; g.fillStyle = "#3a2348"; g.fillRect(-20, -52, 40, 54); }));
    s.dark = make(w, h, q, (g) => world(g, k, s, 0)); s.gold = make(w, h, q, (g) => world(g, k, s, 1));
    s.bw = Math.max(s.sx, w - s.sx) + 80; s.banks = [-1, 1].map((d) => [0, 1].map((l) => make(s.bw + 40, s.hy, q, (g) => { g.translate(d < 0 ? s.bw : 40, 0); bank(g, k, s.bw, s.hy, d, l); })));
    s.rays = make(150, 60, 2, (g) => { [[-46, 16], [-24, 9], [-6, 20], [18, 8], [36, 18]].forEach((c) => { for (let i = 1; i < 6; i++) { const e = c[1] * i / 5; g.fillStyle = "rgba(255,170,130,.09)"; g.beginPath(); g.moveTo(75 + c[0] * .22 - e * .12, 0); g.lineTo(75 + c[0] * .22 + e * .12, 0); g.lineTo(75 + c[0] + e * .5, 60); g.lineTo(75 + c[0] - e * .5, 60); g.fill(); } }); g.globalCompositeOperation = "destination-in"; const e = g.createLinearGradient(0, 0, 0, 60); [[0, 0], [.4, .7], [.7, .8], [1, .12]].forEach((v) => e.addColorStop(v[0], "rgba(0,0,0," + v[1] + ")")); g.fillStyle = e; g.fillRect(0, 0, 150, 60); });
    s.pool = make(130, 40, 2, (g) => { const dot = (x, y, rx, ry, a) => { g.save(); g.translate(x, y); g.scale(1, ry / rx); k.glow(g, 0, 0, rx, "#ffc47a", a, false); g.restore(); }; for (let i = 0; i < 9; i++) { const f = i / 8; dot(87 - 24 * f * f, 2 + 18 * f, 15 + 16 * f, 5 + 4 * f, .2); } dot(62, 21, 50, 13, .6); g.globalCompositeOperation = "destination-in"; const e = g.createLinearGradient(0, 0, 0, 7); e.addColorStop(0, "rgba(0,0,0,0)"); e.addColorStop(1, "#000"); g.fillStyle = e; g.fillRect(0, 0, 130, 40); });
    s.gl = []; for (let i = 0; i < 74; i++) { const v = Math.pow((i + r()) / 74, 1.25); s.gl.push([v, (r() + r() - 1) * (5 + 34 * v), 2 + 8 * v * (.5 + r()), r() * 6.3, 1 + r() * 1.6]); }
    s.caps = []; for (let i = 0; i < w / 9; i++) s.caps.push([r() * w, Math.pow(r(), 1.2), r() * 6.3]);
    s.grass = []; const tuft = (x, n, sp, a) => { for (let i = 0; i < n; i++) { const e = (r() + r() - 1); s.grass.push([x + e * sp, a * (1 - Math.abs(e) * .55) * (.6 + r() * .5), (r() - .4) * 13, r() * 6.3, i % 3]); } };
    tuft(6, 30, 30, 34); tuft(w - 6, 34, 40, 30); if (w > 500) { tuft(w * .7, 20, 26, 17); }
    return s; };
  SC["posthumous"] = { cd: "tame-impala-the-slow-rush", song: /^posthumous forgiveness/i,
    back(g, W, H, u, k) { const s = build(W, H, u, k, Math.min(2, g.getTransform().a / 1 || 1)); g.drawImage(s.dark, 0, 0, W, H); },
    move(g, W, H, u, k, t, p) {
      const s = S && S.key === W + "/" + H ? S : build(W, H, u, k, 2), { w, h, hy, sh, sx, cx, fy } = s, a = k.ease((p - .46) / .36), reach = k.cl((p - .52) / .28, 0, 1), b = k.ease((p - .74) / .16), crack = k.ease((p - .46) / .12) * (1 - k.ease((p - .58) / .2));
      const z = g.getTransform().a, fit = Math.abs(z * u - s.q) < .01, blit = (c, x, y, ww, hh) => { if (!fit) return g.drawImage(c, x, y, ww, hh); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c, Math.round(x * s.q), Math.round(y * s.q)); g.setTransform(s.q, 0, 0, s.q, 0, 0); };
      g.scale(u, u);
      if (a > 0) { g.globalAlpha = a; blit(s.gold, 0, 0, w, h); g.globalAlpha = 1; }
      // slow light inside the storm, then the two halves draw apart
      const go = Math.pow(k.ease((p - .44) / .52), .6), dr = Math.sin(t * .05) * 3;
      g.save(); g.beginPath(); g.rect(0, 0, w, hy); g.clip();
      k.glow(g, sx, hy - 4, 80, "#ff6a70", crack * .55);
      [-1, 1].forEach((d, i) => { const x = sx + d * (go * (Math.min(w, 560) * (i ? .2 : .14) + 62) - 62) + dr * (i ? 1 : -.7) - (i ? 40 : s.bw), y = -go * 9 + Math.sin(t * .11 + i) * .8; if (a < 1) blit(s.banks[i][0], x, y, s.bw + 40, hy); if (a > 0) { g.globalAlpha = a; blit(s.banks[i][1], x, y, s.bw + 40, hy); g.globalAlpha = 1; } });
      if (a < 1) { const f = Math.pow(Math.max(0, Math.sin(t * .62)), 6); k.glow(g, w * (.62 + .2 * Math.sin(Math.floor(t * .62 / 6.283) * 2.4)), hy - 26, 60, "#a99ae0", f * .4 * (1 - a));
        const e = g.createLinearGradient(0, hy - 24, 0, hy); e.addColorStop(0, k.col("#c4b8e0", 0)); e.addColorStop(1, k.col("#c4b8e0", .1 * (1 - a))); g.fillStyle = e; for (let i = 0; i < 7; i++) { const x = w * .56 + (i * 23 + t * 1.3) % (w * .3), q = 7 + i % 3 * 6; g.beginPath(); g.moveTo(x, hy - 22); g.lineTo(x + q, hy - 22); g.lineTo(x + q - 9, hy); g.lineTo(x - 9, hy); g.fill(); } }
      if (crack > 0) { g.globalCompositeOperation = "lighter"; g.globalAlpha = crack * (.75 + .1 * Math.sin(t * .4)); g.drawImage(s.rays, sx - 75, hy - 46, 150, 46); g.globalAlpha = 1; }
      g.restore();
      // swell, whitecaps, light on the water
      g.lineWidth = .8; for (let i = 0; i < 5; i++) { const v = (i / 5 + t * .035) % 1, y = hy + 1 + Math.pow(v, 1.6) * (sh - hy); g.strokeStyle = k.mix("#a99ec8", "#ffd9a4", a, .34 * Math.sin(v * 3.14)); g.beginPath(); for (let x = 0; x <= w + 12; x += 12) g.lineTo(x, y + Math.sin(x * .03 + i * 2 + t * .2) * v * 1.7); g.stroke(); }
      if (a < 1) { g.fillStyle = "#cfc6e2"; s.caps.forEach((c) => { const q = Math.sin(t * .8 + c[2]); if (q > 0) { g.globalAlpha = q * .5 * (1 - a); g.fillRect((c[0] - t * 1.5 % w + w) % w, hy + 2 + c[1] * (sh - hy - 4), 3 + c[1] * 7, .6 + c[1] * .6); } }); }
      if (reach > 0) { g.fillStyle = "#fff0c4"; s.gl.forEach((c) => { const q = k.cl((reach * 1.15 - c[0]) * 7, 0, 1); if (q > 0) { g.globalAlpha = q * (.3 + .65 * Math.pow(.5 + .5 * Math.sin(t * c[4] + c[3]), 2)); g.fillRect(sx + c[1] - c[2] / 2 + Math.sin(t * .5 + c[3]), hy + .6 + c[0] * (sh - hy), c[2], .6 + c[0] * .9); } }); }
      g.globalAlpha = 1;
      // the wash on the sand
      [[.55, 0, 3.6, .5], [.41, 2.4, 6, .85]].forEach((c, i) => { const y0 = sh + 1 + c[2] * (.5 + .5 * Math.sin(t * c[0] + c[1])); g.beginPath(); g.moveTo(-2, sh - .5); for (let x = -2; x <= w + 8; x += 8) g.lineTo(x, y0 + Math.sin(x * .017 + 1) * 1.6 + Math.sin(x * .061 + i * 2 + t * .15) * 1.1); g.lineTo(w + 8, sh - .5); g.fillStyle = k.mix("#362f58", "#8f6488", a, .7); g.fill(); g.strokeStyle = k.mix("#b8aed2", "#fff0d2", a, c[3]); g.lineWidth = .9; g.stroke(); });
      // light arrives at the empty chair
      if (b > 0) { g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = b * (.8 + .06 * Math.sin(t * .9)); g.drawImage(s.pool, sx - 87, sh + 1, 130, 40); g.restore(); k.glow(g, cx + 24, fy - 18, 36, "#ffae5c", b * (.4 + .05 * Math.sin(t * .9))); }
      const sit = 1 - k.ease((p - .55) / .3), br = Math.sin(t * 1.5) * .25, put = (x, l, v) => { g.drawImage(s.chairs[0], x - 20, fy - 52, 40, 54); if (l > 0) { g.globalAlpha = l; g.drawImage(s.chairs[v], x - 20, fy - 52, 40, 54); g.globalAlpha = 1; } };
      g.save(); g.translate(cx - 22, fy); if (a > 0) { g.save(); g.translate(.8, -.5); son(g, k.col("#ffd08a", a), sit * 2.6 + br, .3 + (1 - sit) * 1.1); g.restore(); } son(g, k.mix("#17122a", "#3b2440", a), sit * 2.6 + br, .3 + (1 - sit) * 1.1); g.restore();
      put(cx - 22, a * .35, 1); put(cx + 22, a * .5, 1); if (b > 0) put(cx + 22, b, 2);
      // radio on its crate, dial breathing with the song
      const hit = k.beat(t, 74).hit, R = (c, x, y, ww, hh) => { g.fillStyle = c; g.fillRect(cx + x, fy + y, ww, hh); }, wd = k.mix("#2e2743", "#7d4d4c", a), hi = k.mix("#6a5f8c", "#ffcf8c", a);
      R(wd, -7, -7, 14, 9); R("#171228", -7, -4.4, 14, .8); R("#171228", -7, -1.4, 14, .8); R(hi, -7, -7.3, 14, .7);
      R(k.mix("#3f2f4c", "#8c4a44", a), -6, -15.4, 12, 8.2); R(hi, -6, -15.6, 12, .6); R(hi, 5.5, -15.4, .6, 8.2); R("#1d1529", -5, -13.8, 5.6, 5.4); g.fillStyle = "#5b4a66"; for (let i = 0; i < 3; i++) g.fillRect(cx - 4.4, fy - 12.8 + i * 1.5, 4.4, .5);
      R("#ffb861", 1.6, -13.6, 3.2, 1.8); R("#d8a98c", 2.4, -10.4, 1.6, 1.6); k.glow(g, cx + 3.2, fy - 12.7, 13, "#ff9e4a", .4 + .25 * hit);
      g.strokeStyle = hi; g.lineWidth = .6; g.beginPath(); g.moveTo(cx - 4.6, fy - 15.4); g.lineTo(cx - 10, fy - 27); g.stroke();
      // gulls come back with the light
      if (a > 0) { g.strokeStyle = k.col("#5a3a58", a * .9); g.lineWidth = .9; g.beginPath(); for (let i = 0; i < 4; i++) { const x = sx + 34 + i * 13 + Math.sin(t * .13 + i) * 9, y = hy - 21 - (i % 3) * 5 + Math.sin(t * .3 + i * 2) * 2, f = Math.sin(t * 3.1 + i * 1.7) * 1.3; g.moveTo(x - 4, y - f); g.quadraticCurveTo(x - 1.6, y - 1.6, x, y); g.quadraticCurveTo(x + 1.6, y - 1.6, x + 4, y - f); } g.stroke(); }
      // dune grass, near
      for (let n = 0; n < 3; n++) { g.fillStyle = k.mix(["#0f0c1d", "#17132a", "#2a2342"][n], ["#24162e", "#3a2238", "#8a5450"][n], a); g.beginPath(); s.grass.forEach((c) => { if (c[4] !== n) return; const x = c[0], sw = Math.sin(t * 1.1 + x * .05 + c[3] * .3) * (2.6 - a) + c[2], y = h + 2; g.moveTo(x - 1, y); g.quadraticCurveTo(x - .6 + sw * .2, y - c[1] * .6, x + sw, y - c[1]); g.quadraticCurveTo(x + .9 + sw * .2, y - c[1] * .55, x + 1, y); }); g.fill(); }
    } };
}
{
  // A dry stone garden at blue dusk. Lengths are in units of u: the scene scales the canvas first.
  // Ground is a true plane: X sideways, Z away from the eye; at Z = F one ground unit is one unit on screen.
  let S = null;
  const F = 220, GAP = 10.6;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const poly = (g, P, x, y, w, h) => { g.beginPath(); P.forEach((a, i) => g[i ? "lineTo" : "moveTo"](x + a[0] * w, y + a[1] * h)); g.closePath(); };
  const soft = (g, P, x, y, w, h) => { const n = P.length, X = (i) => x + P[i % n][0] * w, Y = (i) => y + P[i % n][1] * h; g.beginPath(); g.moveTo((X(0) + X(n - 1)) / 2, (Y(0) + Y(n - 1)) / 2); for (let i = 0; i < n; i++) { const mx = (X(i) + X(i + 1)) / 2, my = (Y(i) + Y(i + 1)) / 2; g.lineTo(X(i) * .6 + (i ? (X(i) + X(i - 1)) / 2 : (X(0) + X(n - 1)) / 2) * .4, Y(i) * .6 + (i ? (Y(i) + Y(i - 1)) / 2 : (Y(0) + Y(n - 1)) / 2) * .4); g.quadraticCurveTo(X(i), Y(i), X(i) * .6 + mx * .4, Y(i) * .6 + my * .4); g.lineTo(mx, my); } g.closePath(); };
  // rock shapes: outline, then planes [tone 0 dark .. 1 light, points]
  const SH = [
    { o: [[-.5, .02], [-.49, -.3], [-.36, -.66], [-.2, -.93], [.02, -1], [.17, -.86], [.3, -.55], [.45, -.3], [.5, .02]], f: [[.12, [[-.6, .1], [-.6, -.4], [-.2, -1.1], [-.13, -.86], [-.2, -.5], [-.1, -.2], [-.16, .1]]], [.42, [[-.13, -.86], [-.2, -.5], [-.1, -.2], [-.16, .1], [.16, .1], [.12, -.35], [.06, -.72]]], [.92, [[-.2, -1.1], [.3, -1.1], [.2, -.8], [.06, -.72], [-.13, -.86]]], [.7, [[.06, -.72], [.3, -1], [.7, -.2], [.6, .1], [.16, .1], [.12, -.35]]]] },
    { o: [[-.5, .03], [-.5, -.36], [-.38, -.72], [-.14, -.9], [.14, -1], [.36, -.82], [.48, -.42], [.5, .03]], f: [[.16, [[-.6, .1], [-.6, -.6], [-.36, -.74], [-.2, -.52], [-.24, .1]]], [.36, [[-.2, -.52], [-.24, .1], [.2, .1], [.24, -.55]]], [.95, [[-.42, -.74], [-.14, -1.1], [.4, -1.1], [.42, -.76], [.24, -.55], [-.2, -.52]]], [.66, [[.24, -.55], [.42, -.76], [.6, -.6], [.6, .1], [.2, .1]]]] },
    { o: [[-.5, .03], [-.42, -.34], [-.18, -.6], [.06, -.94], [.24, -1], [.4, -.7], [.46, -.3], [.5, .03]], f: [[.14, [[-.6, .1], [-.5, -.45], [.04, -.95], [.02, -.52], [-.12, .1]]], [.45, [[.02, -.52], [.04, -.95], [.22, -.8], [.2, .1], [-.12, .1]]], [.85, [[.02, -1.1], [.4, -1.1], [.46, -.7], [.22, -.8], [.04, -.95]]], [.68, [[.22, -.8], [.46, -.7], [.6, .1], [.2, .1]]]] }];
  const rock = (g, k, sh, x, y, w, h, seed) => {
    const r = k.rng(seed), s = SH[sh]; g.save(); soft(g, s.o, x, y, w, h); g.fillStyle = "#3a4058"; g.fill(); g.clip();
    s.f.forEach((f) => { poly(g, f[1], x, y, w, h); g.fillStyle = k.mix("#231f3c", "#aba3b2", f[0]); g.fill(); });
    for (let i = 0; i < w * h * .16; i++) { const a = x + (r() - .5) * w, b = y - r() * h; g.globalAlpha = .1 + r() * .22; g.fillStyle = r() < .5 ? "#1d2036" : "#c5c8cf"; g.fillRect(a, b, .4 + r() * 1.7, .35 + r() * .4); }
    g.globalAlpha = .45; g.strokeStyle = "#1b1e33"; g.lineWidth = .4; for (let i = 0; i < 4; i++) { let a = x + (r() - .5) * w * .8, b = y - h * (.5 + r() * .4); g.beginPath(); g.moveTo(a, b); for (let j = 0; j < 4; j++) { a += (r() - .4) * w * .12; b += h * .12; g.lineTo(a, b); } g.stroke(); }
    // moss creeping up from the foot, damp shade below
    g.globalAlpha = 1; for (let i = 0; i < w * 3.4; i++) { const f = (r() - .5), v = r() * r(); g.globalAlpha = .75 * (1 - v); g.fillStyle = r() < .5 ? "#3c4c40" : r() < .6 ? "#566a4c" : "#2b3a38"; g.beginPath(); g.ellipse(x + f * w, y - v * h * (.32 + .22 * Math.sin(f * 9 + seed)), .5 + r(), .4 + r() * .6, 0, 0, 7); g.fill(); }
    g.globalAlpha = 1; const q = g.createLinearGradient(0, y - h * .3, 0, y); q.addColorStop(0, "rgba(20,22,42,0)"); q.addColorStop(1, "rgba(20,22,42,.6)"); g.fillStyle = q; g.fillRect(x - w, y - h, w * 2, h * 1.1);
    g.restore(); g.save(); g.beginPath(); g.rect(x - w * .22, y - h * 1.1, w, h * .92); g.clip(); soft(g, s.o, x, y, w, h); g.strokeStyle = "#e6cfd2"; g.globalAlpha = .75; g.lineWidth = .7; g.stroke(); g.restore();
  };
  // needle pad of a cloud-pruned pine
  const pad = (g, r, x, y, a, b, dk, md, hi) => {
    g.fillStyle = dk; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(x + (i - 2) * a * .36, y - b * (.25 + .3 * (1 - Math.abs(i - 2) / 2)), a * .34, b * .6, 0, 0, 7); g.fill(); }
    g.lineWidth = .5; for (let j = 0; j < 3; j++) { g.strokeStyle = [dk, md, hi][j]; g.beginPath(); for (let i = 0; i < a * [3.4, 2.6, 1][j]; i++) { const f = (r() * 2 - 1) * (j > 1 ? .75 : 1), e = Math.sqrt(1 - f * f), X = x + f * a, Y = y - b * .1 - e * b * (.25 + r() * .75), l = 1.6 + r() * 2; for (let n = -1; n <= 1; n++) { g.moveTo(X, Y); g.lineTo(X + (n * .75 + f * .5) * l, Y - l * (1 - Math.abs(n) * .3)); } } g.stroke(); }
  };
  const pine = (g, r, x, y, H, d, c) => {
    g.strokeStyle = c[3]; g.lineCap = "round"; const P = (f) => [x + d * Math.sin(f * 4.2) * H * .13 + d * f * H * .12, y - f * H];
    for (let i = 0; i < 12; i++) { const a = P(i / 12), b = P((i + 1) / 12); g.lineWidth = H * .06 * (1.15 - i / 12); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }
    [[.36, -1, .4], [.5, 1, .42], [.64, -1, .33], [.78, 1, .28], [1, 0, .27]].forEach((q) => { const a = P(q[0] - .06), s = q[1] * d, X = a[0] + s * H * .27, Y = y - q[0] * H; g.lineWidth = H * .022; g.beginPath(); g.moveTo(...a); g.quadraticCurveTo(a[0] + s * H * .1, Y + 1, X, Y); g.stroke(); pad(g, r, X, Y, H * q[2] * .72, H * .105, c[0], c[1], c[2]); });
  };
  const lamp = (g, k, lit) => {   // paper floor lantern, feet at 0,0
    const wd = lit ? "#4a2c2a" : "#1b1a2b", e = lit ? "#8a5136" : "#3d3f58"; let q = g.createLinearGradient(0, -27, 0, -5);
    (lit ? ["#f7b565", "#ffe3a4", "#fff3cf", "#f6a955"] : ["#6d7288", "#81869a", "#7b8094", "#5b6078"]).forEach((c, i) => q.addColorStop([0, .4, .66, 1][i], c));
    g.fillStyle = q; g.fillRect(-8, -27, 16, 22); g.fillStyle = lit ? "rgba(190,96,50,.28)" : "rgba(30,34,60,.35)"; g.fillRect(-8, -27, 3.4, 22);
    g.fillStyle = wd; g.fillRect(-9, -28.4, 1.5, 28.4); g.fillRect(7.5, -28.4, 1.5, 28.4); g.fillRect(-10, -29, 20, 1.6); g.fillRect(-9, -5.6, 18, 1.5); g.fillRect(-4.8, -27.5, .7, 22); g.fillRect(-9, -20.2, 18, .6); g.fillRect(-9, -12.8, 18, .6); g.fillStyle = e; g.fillRect(-10, -29, 20, .5); g.fillRect(8.5, -28, .5, 27); g.fillRect(-7.5, -5.6, 15, .4);
  };
  const setup = (k, W, H, u) => {
    if (S && S.W === W && S.H === H && S.u === u) return S;
    const w = W / u, h = H / u, wide = w > 560, yh = h - 122, ny = h - 23, by = h - 78, D = ny - yh, cx = w * .46, Q = u * 3;
    const s = S = { W, H, u, w, h, wide, yh, ny, by, D, cx }, r = k.rng(77);
    const sX = s.sX = (X, Z) => cx + X * F / Z, sY = s.sY = (Z) => yh + D * F / Z, at = (x, y) => { const z = F * D / (y - yh); return [(x - cx) * z / F, z]; };
    // rock islands: screen place, ring radius, moss radius, rocks [shape, dx, dy, w, h] at screen size, far ones first
    const big = [[2, -21, -3.5, 23, 17], [0, 2, -1, 30, 37], [1, 25, 1.5, 27, 14], [1, -12, 5, 15, 7]], two = [[0, -5, 0, 15, 17], [1, 8, 1.5, 17, 8]], flat = [[1, 0, 0, 25, 9], [2, -11, 1.5, 10, 6]], tri = [[2, 7, -1, 17, 15], [1, -9, 1, 23, 10]];
    s.G = (wide ? [[.33, 24.5, 93, 45, big], [.075, 40, 74, 34, tri], [.515, 45, 54, 26, flat], [.72, 34, 80, 34, two.map((a) => a.map((v, i) => i ? v * 1.35 : v))], [.93, 43, 62, 29, flat.map((a) => a.map((v, i) => i ? v * 1.1 : v))]] : [[.345, 24.5, 93, 45, big], [.79, 41, 62, 29, two], [.02, 44, 46, 24, flat]]).map((a, i) => { const q = at(w * a[0], ny - a[1] - 3); return { sx: w * a[0], sy: ny - a[1] - 3, X: q[0], Z: q[1], R: a[2], r0: a[3], rk: a[4], e: 1.22 }; });
    const M = s.G[0], maxd = w * .95 + 60, inside = (X, Z) => s.G.some((q) => Math.hypot((X - q.X) / q.e, Z - q.Z) < q.R);
    // segments of raked line, each with its own disorder and its own moment to heal
    s.seg = []; const add = (P, link) => { if (P.length < 2) return; const n = P.length, a = new Float32Array(n), b = new Float32Array(n), ph = new Float32Array(n), m = P[n >> 1]; P.forEach((c, i) => { a[i] = c[0]; b[i] = c[1]; ph[i] = Math.hypot(c[0] - M.X, (c[1] - M.Z) * 1.3) * .036; });
      const ds = Math.hypot(m[0] - M.X, m[1] - M.Z) / maxd; s.seg.push({ a, b, ph, n, X: m[0], Z: m[1], link, dx: (r() - .5) * 54, dz: (r() - .5) * 36, rot: (r() - .5) * (r() < .4 ? 2 : .8), bend: (r() - .5) * .006, cut: r() * .42, T: .07 + Math.min(1, ds) * .56 + r() * .13, band: m[1] < 262 ? 0 : m[1] < 318 ? 1 : m[1] < 392 ? 2 : 3 }); };
    const zf = F * D / (by + 2 - yh);
    for (let Z0 = F + 5; Z0 < zf + 8; Z0 += GAP) { const zz = (X) => Z0 + 8.5 * Math.sin(X * .041), lo = -cx * (Z0 + 9) / F - 30, hi = (w - cx) * (Z0 + 9) / F + 30; let P = [], len = 50 + r() * 100, link = false, was = true, px = lo;
      for (let X = lo; X < hi; X += 7.5) { const inn = inside(X, zz(X)); if (inn !== was) { let a = px, b = X; for (let i = 0; i < 9; i++) { const m = (a + b) / 2; if (inside(m, zz(m)) === was) a = m; else b = m; } const e = was ? b : a; if (inn) { P.push([e, zz(e)]); add(P, link); P = []; } else { P = [[e, zz(e)]]; link = false; } }
        if (!inn) { P.push([X, zz(X)]); if (X - P[0][0] > len) { add(P, link); P = [[X, zz(X)]]; link = true; len = 50 + r() * 120; } } was = inn; px = X; } add(P, link); }
    s.G.forEach((q) => { for (let R = q.R - 1; R > q.r0 + 4; R -= GAP * .82) { const n = 3 + Math.floor(r() * 3), o = r() * 7; for (let j = 0; j < n; j++) { const P = [], st = Math.ceil(R * 6.283 / n / 6); for (let i = 0; i <= st; i++) { const a = o + (j + i / st) * 6.2832 / n; P.push([q.X + Math.cos(a) * R * q.e, q.Z + Math.sin(a) * R]); } add(P, j > 0); } } });
    // small stones: home is an even border round each moss island
    s.st = []; s.G.forEach((q, j) => { const n = [15, 9, 7, 9, 7][j]; for (let i = 0; i < n; i++) { const a = -Math.PI * (-.1 + 1.2 * (i + .5) / n), y = by + 7 + r() * (ny - by - 13), x = Math.max(5, Math.min(w - 5, q.sx + (r() - .5) * (j ? 190 : 330))), p0 = at(x, y); const dX = (p0[0] - q.X) / q.e, dZ = p0[1] - q.Z, R0 = Math.max(q.r0 + 5, Math.hypot(dX, dZ)); let A0 = Math.atan2(dZ, dX), da = a - A0; da -= Math.round(da / 6.28319) * 6.28319; s.st.push({ q, A0, da, R0, R1: q.r0 + 1, a: r() * 6, k: Math.floor(r() * 4), z: .85 + r() * .3 }); } });
    const ord = s.st.map((e, i) => i).sort(() => r() - .5); ord.forEach((j, i) => { s.st[j].T = .1 + .68 * i / ord.length; });
    s.lf = []; for (let i = 0; i < w * .13; i++) { const p0 = at(r() * w, by + 5 + r() * (ny - by - 9)); s.lf.push({ X: p0[0], Z: p0[1], T: .16 + r() * .56, a: r() * 6.3, k: Math.floor(r() * 3), f: r() * 6 }); }
    s.peb = make(4 * 12, 10, u * 4, (g) => { for (let i = 0; i < 4; i++) { const x = i * 12 + 5.5, a = 3.6 + (i % 2) * .5, b = 2.3 + (i > 1 ? .3 : 0); g.fillStyle = "rgba(22,24,46,.5)"; g.beginPath(); g.ellipse(x - .9, 6.9, a + .5, b * .62, 0, 0, 7); g.fill(); g.fillStyle = "#4c5169"; g.beginPath(); g.ellipse(x, 5.4, a, b, 0, 0, 7); g.fill(); g.fillStyle = ["#868b9e", "#7b8196", "#8f909e", "#777c90"][i]; g.beginPath(); g.ellipse(x + .3, 4.9, a * .88, b * .74, 0, 0, 7); g.fill(); g.fillStyle = "#c3c6cf"; g.beginPath(); g.ellipse(x + 1.1, 4.1, a * .45, b * .28, .1, 0, 7); g.fill(); } });
    s.leaf = make(3 * 10, 8, u * 4, (g) => { for (let i = 0; i < 3; i++) { g.save(); g.translate(i * 10 + 5, 4); g.fillStyle = ["#b8605a", "#93466a", "#c98a5c"][i]; g.beginPath(); for (let n = 0; n < 5; n++) { const a = -2.5 + n * .95; g.moveTo(-1, 0); g.quadraticCurveTo(Math.cos(a - .42) * 2.7, Math.sin(a - .42) * 2.4, Math.cos(a) * 4, Math.sin(a) * 3.2); g.quadraticCurveTo(Math.cos(a + .42) * 2.7, Math.sin(a + .42) * 2.4, -1, 0); } g.fill(); g.restore(); } });
    // scuffed, trodden gravel: each patch is smoothed over in its turn
    s.scf = make(90, 24, Q, (g) => { const n = k.rng(8); for (let i = 0; i < 330; i++) { const a = n() * 6.3, f = Math.sqrt(n()) * n(), x = 45 + Math.cos(a) * 41 * f, y = 12 + Math.sin(a) * 10 * f; g.globalAlpha = .1 + .2 * (1 - f); g.fillStyle = "#29244a"; g.beginPath(); g.ellipse(x, y, 1.5 + n() * 3.6, .6 + n(), .2 - n() * .4, 0, 7); g.fill(); if (i % 3 === 0) { g.fillStyle = "#c9bfcb"; g.fillRect(x - 1, y - 1, 1 + n() * 2, .5); } } });
    s.sc = []; const nS = Math.round(w / 48); for (let i = 0; i < nS; i++) { const v = r(); s.sc.push({ x: (i + .2 + r() * .6) * w / nS, y: by + 9 + v * (ny - by - 17), z: .55 + v * .75, T: .08 + .5 * r() }); }
    // rock islands as sprites, dusk and lantern-warmed
    s.G.forEach((q, j) => { const z = F / q.Z, a = q.r0 * q.e * z + 7, bk = sY(q.Z + q.r0) - q.sy, fr = sY(q.Z - q.r0) - q.sy; q.ox = a + 20; q.oy = 46; q.sw = a * 2 + 26; q.shh = 46 + fr + 5;
      q.c = make(q.sw, q.shh, Q, (g) => { g.translate(q.ox, q.oy); const m = (bk + fr) / 2, v = (fr - bk) / 2, A = a - 8, n = k.rng(j * 9 + 4);
        for (let i = 0; i < 4; i++) { g.fillStyle = "rgba(30,20,52,.15)"; g.beginPath(); g.ellipse(-4 - i * 2.6, m + .4, A - 1 + i * .8, v * (.96 - i * .1), 0, 0, 7); g.fill(); } g.fillStyle = "rgba(26,22,52,.45)"; g.beginPath(); g.ellipse(-1.5, m + 1.2, A + 1.6, v + .8, 0, 0, 7); g.fill(); g.fillStyle = "#253a38"; g.beginPath(); g.ellipse(0, m, A, v, 0, 0, 7); g.fill();
        for (let i = 0; i < A * v * 2.6; i++) { const t = n() * 6.3, f = Math.sqrt(n()), x = Math.cos(t) * f * A, y = m + Math.sin(t) * f * v, l = .5 + .5 * Math.cos(t + .7) * f; g.globalAlpha = .55; g.fillStyle = k.mix(n() < .5 ? "#2f4a3c" : "#44623f", "#8f9f5c", l * n()); g.beginPath(); g.ellipse(x, y - .4, .5 + n() * .9, .4 + n() * .4, 0, 0, 7); g.fill(); } g.globalAlpha = 1;
        q.rk.forEach((b) => { g.save(); g.globalAlpha = .5; g.fillStyle = "#151a2b"; g.beginPath(); g.ellipse(b[1] - b[3] * .16, b[2] + .5, b[3] * .62, 1.2 + b[3] * .06, 0, 0, 7); g.fill(); g.restore(); rock(g, k, b[0], b[1], b[2] + 1, b[3], b[4], j * 7 + b[4] * 3 | 0); }); }); q.d = make(q.sw, q.shh, Q, (g) => { g.drawImage(q.c, 0, 0, q.sw, q.shh); g.globalCompositeOperation = "source-in"; g.fillStyle = "#171640"; g.fillRect(0, 0, q.sw, q.shh); }); });
    // pine branch reaching in from the veranda corner
    s.br = make(140, 70, Q, (g) => { const n = k.rng(12); g.strokeStyle = "#0a0c18"; g.lineCap = "round"; [[5, [-6, 6, 26, 14, 52, 22]], [3.2, [50, 21, 76, 29, 104, 26]], [2.6, [28, 14, 40, 30, 58, 41]], [2, [76, 27, 90, 36, 100, 42]]].forEach((b) => { g.lineWidth = b[0]; g.beginPath(); g.moveTo(b[1][0], b[1][1]); g.quadraticCurveTo(b[1][2], b[1][3], b[1][4], b[1][5]); g.stroke(); }); [[18, 9, 15, 7], [47, 18, 14, 6], [78, 24, 14, 6], [109, 26, 17, 6.5], [61, 42, 15, 5.5], [102, 43, 11, 4.5]].forEach((b) => pad(g, n, ...b, "#0a0e1c", "#111828", "#26324a")); });
    s.mist = make(260, 26, 1, (g) => { const n = k.rng(3); for (let i = 0; i < 16; i++) { g.save(); g.translate(50 + n() * 160, 10 + n() * 7); g.scale(3.6, .55); k.glow(g, 0, 0, 13, "#aeb4cc", .17, false); g.restore(); } });
    s.lx = w * (wide ? .605 : .685); s.ly = h - 11.5; s.lamp = make(26, 34, u * 3, (g) => { g.translate(13, 32); lamp(g, k, true); });
    s.dim = make(26, 34, u * 3, (g) => { g.translate(13, 32); lamp(g, k, false); });
    s.warm = make(300, 120, 1, (g) => { g.save(); g.translate(150, 74); g.scale(1, .36); k.glow(g, 0, 0, 146, "#ff9a48", .62, false); g.restore(); k.glow(g, 150, 56, 50, "#ffb45e", .5); });
    const stg = k.rng(41); s.star = []; for (let i = 0; i < w * .06; i++) s.star.push([stg() * w, h * .3 + stg() * 26, .5 + stg() * .6, stg() * 6]);
    return s;
  };
  SC["right-place"] = { cd: "radiohead-kid-a", song: /^everything in its right place/i,
    back(g, W, H, u, k) {
      const s = setup(k, W, H, u), { w, h, by, ny, yh, cx } = s, r = k.rng(19), wt = by - 25; g.save(); g.scale(u, u);
      k.sky(g, w, h, [[0, "#1c1f42"], [(wt - 40) / h, "#403f74"], [(wt - 20) / h, "#86659a"], [(wt - 5) / h, "#e09a9c"], [1, "#eeb193"]]);
      g.save(); g.translate(w * .8, wt + 4); g.scale(2.6, .55); k.glow(g, 0, 0, 74, "#f0a08c", .5, false); g.restore();
      // far hill, wood in haze, then the pines behind the wall
      [["#7f6491", 11, .012, 1], ["#54497a", 6, .03, 4]].forEach((c, j) => { g.fillStyle = c[0]; g.beginPath(); g.moveTo(0, wt + 8); for (let x = 0; x <= w + 2; x += 1.6) g.lineTo(x, wt - c[1] - Math.sin(x * c[2] + c[3]) * 5 - Math.sin(x * c[2] * 2.7) * 2 - (j ? Math.abs(Math.sin(x * .55 + Math.sin(x * .13) * 3)) * 3.4 : 0)); g.lineTo(w + 2, wt + 8); g.fill(); });
      const c1 = ["#46466f", "#525a7a", "#7a7a94", "#403a62"], c2 = ["#1c3040", "#2f4d4b", "#6c8064", "#221d38"];
      for (let x = 14; x < w + 20; x += 34 + r() * 40) pine(g, r, x, wt + 9, 30 + r() * 12, r() < .5 ? 1 : -1, c1);
      (s.wide ? [.02, .13, .235, .43, .53, .66, .8, .885, .985] : [.16, .5, .635, .93]).forEach((f, i) => pine(g, r, w * f, wt + 10, [44, 36, 48, 33][i % 4], i % 2 ? 1 : -1, c2));
      // clay wall with a tiled cap
      let q = g.createLinearGradient(0, wt, 0, by); q.addColorStop(0, "#3c3159"); q.addColorStop(.32, "#7d6885"); q.addColorStop(.72, "#75607f"); q.addColorStop(1, "#3d3656"); g.fillStyle = q; g.fillRect(0, wt, w, by - wt);
      for (let i = 0; i < w * 1.1; i++) { const x = r() * w, d = r(); g.globalAlpha = .05 + r() * .1; g.fillStyle = d < .5 ? "#3f4060" : d < .8 ? "#b9afb4" : "#7c5f77"; g.fillRect(x, wt + 5 + r() * 14, .5 + r() * (d < .5 ? 1 : 9), 1 + r() * (d < .5 ? 9 : 1.5)); }
      for (let i = 0; i < w * 1.3; i++) { const v = r() * r(), x = r() * w; g.globalAlpha = .4 * (1 - v); g.fillStyle = r() < .6 ? "#3e4d47" : "#2d3645"; g.beginPath(); g.ellipse(x, by - v * (6 + 3 * Math.sin(x * .07)), .6 + r() * 1.6, .5 + r() * .7, 0, 0, 7); g.fill(); } g.globalAlpha = 1;
      g.fillStyle = "#1c2038"; g.fillRect(0, wt + 1.5, w, 2.2); q = g.createLinearGradient(0, wt - 6, 0, wt + 2); q.addColorStop(0, "#4a4570"); q.addColorStop(1, "#221f3e"); g.fillStyle = q; g.fillRect(0, wt - 5, w, 6.6);
      for (let x = 1; x < w + 6; x += 4.4) { const d = (x - cx) * .012; g.strokeStyle = "#1d213a"; g.lineWidth = .8; g.beginPath(); g.moveTo(x, wt - 4.6); g.lineTo(x + d, wt + 1.4); g.stroke(); g.strokeStyle = "#8f84ac"; g.lineWidth = .5; g.beginPath(); g.moveTo(x + 1.4, wt - 4.6); g.lineTo(x + 1.4 + d, wt + .8); g.stroke(); g.fillStyle = "#737a9a"; g.beginPath(); g.arc(x + 1.4 + d, wt + 1.5, 1.05, 0, 7); g.fill(); g.fillStyle = "#2a2e4b"; g.beginPath(); g.arc(x + 1.4 + d, wt + 1.7, .5, 0, 7); g.fill(); }
      g.fillStyle = "#30365a"; g.fillRect(0, wt - 6.6, w, 2.2); g.fillStyle = "#d3a4ae"; g.fillRect(0, wt - 6.8, w, .6);
      // gravel
      q = g.createLinearGradient(0, by, 0, ny); q.addColorStop(0, "#665f80"); q.addColorStop(.35, "#625f82"); q.addColorStop(1, "#413f64"); g.fillStyle = q; g.fillRect(0, by, w, h - by);
      g.save(); g.beginPath(); g.rect(0, by, w, ny - by); g.clip(); g.translate(w * .78, by + 8); g.scale(3, .5); k.glow(g, 0, 0, 62, "#d99a98", .34, false); g.restore();
      for (let i = 0; i < w * 9; i++) { const v = Math.pow(r(), 1.3), y = by + 2 + v * (ny - by); g.globalAlpha = .1 + r() * .24; g.fillStyle = r() < .5 ? "#b9bbc6" : "#3b405c"; g.fillRect(r() * w, y, .5 + v * .7, .35 + v * .4); } g.globalAlpha = 1;
      // kerb of long stones at the wall foot, and the wall's own shade
      for (let x = -4; x < w;) { const l = 11 + r() * 13; g.fillStyle = k.mix("#4a4f69", "#6f748b", r()); g.fillRect(x, by - 1.6, l - .7, 3); g.fillStyle = "#9a9db0"; g.fillRect(x, by - 1.6, l - .9, .6); x += l; }
      q = g.createLinearGradient(0, by + 1.4, 0, by + 7); q.addColorStop(0, "rgba(30,33,60,.6)"); q.addColorStop(1, "rgba(30,33,60,0)"); g.fillStyle = q; g.fillRect(0, by + 1.4, w, 6);
      // planting at the wall foot: a moss bank, clipped azaleas, ferny grass and garden pines trained low
      const mr = k.rng(58), bank = (x) => 1.6 + 1.6 * Math.max(0, Math.sin(x * .031 + 1) + .5 * Math.sin(x * .083)); g.fillStyle = "#26393a"; g.beginPath(); g.moveTo(-2, by + 1.9); for (let x = -2; x < w + 4; x += 2) g.lineTo(x, by + .6 - bank(x)); g.lineTo(w + 4, by + 1.9); g.fill();
      for (let i = 0; i < w * 3; i++) { const x = mr() * w, v = mr(); g.globalAlpha = .7; g.fillStyle = k.mix("#2b4540", "#76874f", v * v); g.beginPath(); g.ellipse(x, by + 1.2 - v * (bank(x) + .8), .5 + mr() * 1.1, .4 + mr() * .4, 0, 0, 7); g.fill(); } g.globalAlpha = 1;
      const bush = (x, a, b, tone) => { const y = by + 1.6, hi = tone ? "#a87a72" : "#93a062";
        g.fillStyle = "rgba(28,18,46,.42)"; g.beginPath(); g.ellipse(x - a * .22, y + .3, a * 1.1, 1.9, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x - a * .4, y - b * .42, a * .94, b * .56, 0, 0, 7); g.fill();
        g.save(); g.beginPath(); g.moveTo(x - a, y); g.bezierCurveTo(x - a * 1.12, y - b * .8, x - a * .6, y - b * 1.05, x, y - b); g.bezierCurveTo(x + a * .7, y - b * 1.04, x + a * 1.1, y - b * .7, x + a, y); g.closePath(); g.fillStyle = tone ? "#372a45" : "#1f3338"; g.fill(); g.clip();
        for (let i = 0; i < a * b * 2.4; i++) { const f = mr() * 2 - 1, v = mr(), l = Math.max(0, Math.min(1, v * .75 + f * .38 - .12 + (mr() - .5) * .3)); g.globalAlpha = .8; g.fillStyle = k.mix(tone ? "#432f4c" : "#25413f", hi, l * l); g.beginPath(); g.ellipse(x + f * a, y - v * b * 1.02, .5 + mr() * .7, .35 + mr() * .4, mr() * 3, 0, 7); g.fill(); } g.restore(); };
      const tuft = (x, l) => { g.lineWidth = .55; for (let i = 0; i < 17; i++) { const f = i / 8 - 1, e = l * (.65 + mr() * .4); g.strokeStyle = ["#24403d", "#3f5f49", "#7f8c58"][i % 3]; g.beginPath(); g.moveTo(x + f * 1.4, by + 1.5); g.quadraticCurveTo(x + f * l * .4, by - e, x + f * l * .95, by - e * (.95 - .5 * Math.abs(f))); g.stroke(); } };
      const tree = (x, H, d) => { g.fillStyle = "rgba(28,18,46,.4)"; g.beginPath(); g.ellipse(x - 7, by + 2, H * .42, 2, 0, 0, 7); g.fill(); pine(g, mr, x, by + 1, H, d, ["#18302f", "#35573f", "#8c9a5e", "#2a1c30"]); };
      (s.wide ? [[.012, 15, 13, 0], [.05, 9, 8, 1], [.135, 17, 11, 0], [.19, 10, 14, 0], [.4, 11, 9, 1], [.435, 18, 14, 0], [.565, 13, 9, 0], [.625, 10, 8, 1], [.655, 17, 13, 0], [.765, 13, 9, 0], [.845, 11, 9, 1], [.875, 19, 14, 0], [.975, 14, 12, 0]] : [[.03, 13, 10, 0], [.115, 9, 7, 1], [.17, 14, 12, 0], [.475, 10, 8, 1], [.53, 16, 12, 0], [.69, 9, 7, 0], [.93, 16, 13, 0], [.875, 9, 7, 1]]).forEach((b, i) => { if (i % 3 === 1) tuft(w * b[0] + b[1] + 3, 7); bush(w * b[0], b[1], b[2], b[3]); });
      (s.wide ? [[.25, 38, -1], [.475, 42, 1], [.8, 40, -1]] : [[.6, 40, 1]]).forEach((b) => { tree(w * b[0], b[1], b[2]); tuft(w * b[0] - 6, 6); });
      // veranda boards
      q = g.createLinearGradient(0, ny - 5, 0, ny); q.addColorStop(0, "rgba(22,24,46,0)"); q.addColorStop(1, "rgba(22,24,46,.6)"); g.fillStyle = q; g.fillRect(0, ny - 5, w, 5);
      q = g.createLinearGradient(0, ny, 0, h); q.addColorStop(0, "#494862"); q.addColorStop(.4, "#33324c"); q.addColorStop(1, "#191a2e"); g.fillStyle = q; g.fillRect(0, ny, w, h - ny);
      const vy = ny - 46; for (let i = -40; i < 41; i++) { const x0 = cx + i * 23, f = (h - vy) / (ny - vy), x1 = cx + i * 23 * f, x2 = cx + (i + 1) * 23; g.fillStyle = r() < .5 ? "#6a6480" : "#16172a"; g.globalAlpha = r() * .16; poly(g, [[x0, ny], [x2, ny], [cx + (i + 1) * 23 * f, h], [x1, h]], 0, 0, 1, 1); g.fill(); g.globalAlpha = .9; g.strokeStyle = "#141526"; g.lineWidth = .9; g.beginPath(); g.moveTo(x0, ny); g.lineTo(x1, h); g.stroke(); g.globalAlpha = .22; g.strokeStyle = "#9c94aa"; g.lineWidth = .4; g.beginPath(); g.moveTo(x0 + .8, ny); g.lineTo(x1 + 1, h); g.stroke(); for (let j = 0; j < 3; j++) { const e = r(); g.strokeStyle = "#141526"; g.beginPath(); g.moveTo(x0 + 23 * e, ny + 1); g.lineTo(x0 + (x1 - x0) * .7 + 23 * e * (1 + (f - 1) * .7), ny + (h - ny) * .7); g.stroke(); } }
      g.globalAlpha = 1; g.fillStyle = "#8d8aa2"; g.fillRect(0, ny - .2, w, .9); g.fillStyle = "#211f36"; g.fillRect(0, ny + .8, w, .7);
      // a cushion and a cup beside the lantern
      const lx = s.lx, ly = s.ly; g.fillStyle = "rgba(12,12,28,.5)"; g.beginPath(); g.ellipse(lx - 40, ly + .6, 20, 2.6, 0, 0, 7); g.fill(); g.fillStyle = "#4a2744"; g.beginPath(); g.moveTo(lx - 58, ly); g.quadraticCurveTo(lx - 59, ly - 4.6, lx - 54, ly - 5); g.lineTo(lx - 26, ly - 5); g.quadraticCurveTo(lx - 21, ly - 4.4, lx - 22, ly); g.quadraticCurveTo(lx - 40, ly + 2, lx - 58, ly); g.fill(); g.fillStyle = "#8a4a62"; g.beginPath(); g.ellipse(lx - 40, ly - 4.6, 15.5, 1.3, 0, 0, 7); g.fill();
      g.fillStyle = "rgba(12,12,28,.5)"; g.beginPath(); g.ellipse(lx - 1, ly + .4, 13, 2, 0, 0, 7); g.fill(); g.fillStyle = "#8b8fa3"; g.beginPath(); g.moveTo(lx + 15.5, ly - 4.6); g.lineTo(lx + 21, ly - 4.6); g.quadraticCurveTo(lx + 21, ly, lx + 18.2, ly); g.quadraticCurveTo(lx + 15.5, ly, lx + 15.5, ly - 4.6); g.fill(); g.fillStyle = "#3b3d55"; g.beginPath(); g.ellipse(lx + 18.2, ly - 4.6, 2.7, .7, 0, 0, 7); g.fill();
      g.save(); g.translate(lx, ly); lamp(g, k, false); g.restore();
      // veranda post
      const px = w - 13; q = g.createLinearGradient(px, 0, w, 0); q.addColorStop(0, "#4a4762"); q.addColorStop(.16, "#29283f"); q.addColorStop(1, "#121324"); g.fillStyle = q; g.fillRect(px, 0, 15, h - 9); g.fillStyle = "#0f1020"; g.globalAlpha = .5; for (let i = 0; i < 6; i++) g.fillRect(px + 2 + r() * 10, r() * 80, .5, 50 + r() * 60); g.globalAlpha = 1; g.fillStyle = "#33324a"; g.fillRect(px - 2.5, h - 13, 18, 5);
      g.restore();
    },
    move(g, W, H, u, k, t, p) {
      const s = setup(k, W, H, u), { w, h, by, ny } = s, cl = k.cl, ez = k.ease, wt = by - 25; p = cl(p, 0, 1); g.save(); g.scale(u, u);
      // evening settles
      g.fillStyle = k.col("#121a44", .3 * ez((p - .25) / .7)); g.fillRect(0, 0, w, h);
      g.save(); g.beginPath(); g.rect(0, 0, w - 13, h); g.clip();   // the post stands in front of all this
      const sa = ez((p - .45) / .4); if (sa > 0) { g.fillStyle = "#e6e8f4"; for (const e of s.star) { g.globalAlpha = sa * (.35 + .3 * Math.sin(t * .8 + e[3])); g.fillRect(e[0], e[1] - 10, e[2], e[2]); } }
      for (let i = 0; i < (s.wide ? 5 : 3); i++) { const L = w + 260, x = ((i * L / (s.wide ? 5 : 3) + t * (2 + i % 2)) % L + L) % L - 260; g.globalAlpha = .5 - .15 * sa; g.drawImage(s.mist, x, wt - 24 + (i % 2) * 5, 260, 22); } g.globalAlpha = 1;
      // raked lines
      g.save(); g.beginPath(); g.rect(0, by + 1.6, w, ny - by - 1.8); g.clip();
      for (const e of s.sc) { const a = 1 - ez((p - e.T) / .2); if (a > 0) { g.globalAlpha = a; g.drawImage(s.scf, e.x - 45 * e.z, e.y - 12 * e.z, 90 * e.z, 24 * e.z); } } g.globalAlpha = 1;
      const B = [0, 1, 2, 3].map(() => new Path2D()), hi = new Path2D(), amp = 1.7 + .7 * Math.sin(t * .55), cx = s.cx, yh = s.yh, DF = s.D * F; let pm = 1, pb = -1, wob = t * 1.05;
      for (const e of s.seg) { const m = 1 - ez((p - e.T) / .15), P = B[e.band], n = e.n; const c = m > .002 ? (n - 1) * e.cut * m / 2 : 0, i0 = Math.floor(c), i1 = Math.ceil(n - 1 - c); let on = !(e.link && m <= .002 && pm <= .002 && e.band === pb), lv = 0, lx = 0, ly = 0;
        for (let i = i0; i <= i1; i++) { let X = e.a[i], Z = e.b[i], h = e.ph[i]; const o = i < c ? c - i : i > n - 1 - c ? n - 1 - c - i : 0;   // ends shrink by fractions, never by whole steps
          if (o) { const j = o > 0 ? i + 1 : i - 1, q = Math.abs(o); X += (e.a[j] - X) * q; Z += (e.b[j] - Z) * q; h += (e.ph[j] - h) * q; }
          const v = Math.sin(h - wob); if (m > 0) { const a = X - e.X, b = Z - e.Z; X += m * (e.dx - e.rot * b); Z += m * (e.dz + e.rot * a + e.bend * a * a); } Z += v * amp; if (Z < 150) Z = 150; const f = F / Z, x = cx + X * f, y = yh + DF / Z; if (on) P.moveTo(x, y); else P.lineTo(x, y);
          if (i > i0 && (v > .72 || lv > .72)) { const q = (.72 - lv) / (v - lv); if (lv <= .72) { hi.moveTo(lx + (x - lx) * q, ly + (y - ly) * q); hi.lineTo(x, y); } else { if (i === i0 + 1) hi.moveTo(lx, ly); if (v > .72) hi.lineTo(x, y); else hi.lineTo(lx + (x - lx) * q, ly + (y - ly) * q); } } on = false; lv = v; lx = x; ly = y; }
        pm = m; pb = e.band; }
      g.lineJoin = "round"; const o = ez(p / .9);
      [[1.5, 1], [1.15, .92], [.8, .8], [.5, .62]].forEach((b, i) => { g.lineWidth = b[0]; g.strokeStyle = k.col("#251f47", b[1] * .85); g.stroke(B[i]); g.save(); g.translate(0, b[0] * .72); g.lineWidth = b[0] * .62; g.strokeStyle = k.mix("#a79fb8", "#efe3e2", o, b[1] * (.7 + .2 * o)); g.stroke(B[i]); g.restore(); });
      g.save(); g.translate(0, .7); g.lineWidth = .6; g.strokeStyle = k.col("#f0eef0", .3 + .2 * o); g.stroke(hi); g.restore(); g.restore();
      // leaves lie about, then the breeze takes them along the ground one by one
      for (const e of s.lf) { const f = cl((p - e.T) / .12, 0, 1); if (f >= 1) continue; const d = f * f, z = e.Z + d * 40, q = F / z, x = s.sX(e.X + d * 190, z), y = Math.max(by + 3, s.sY(z)), a = e.a + d * 9 + .12 * Math.sin(t * 1.3 + e.f); g.save(); g.globalAlpha = 1 - ez((f - .6) / .4); g.translate(x, y); g.scale(q, q * .55); g.fillStyle = "rgba(24,26,48,.4)"; g.beginPath(); g.ellipse(-.6, 1.6, 3.6, 1.8, 0, 0, 7); g.fill(); g.rotate(a); g.drawImage(s.leaf, e.k * s.leaf.width / 3, 0, s.leaf.width / 3, s.leaf.height, -5, -4, 10, 8); g.restore(); }
      // island, then the stones around it; those still travelling too, far ones first
      const cw = s.peb.width / 4, L = s.st.map((e) => { const f = ez((p - e.T) / .13), a = e.A0 + e.da * f, R = e.R0 + (e.R1 - e.R0) * f; return [e, e.q.X + Math.cos(a) * R * e.q.e, Math.max(F + 2, e.q.Z + Math.sin(a) * R), f]; }), dk = .42 * ez((p - .25) / .7);
      for (const q of s.G) L.push([null, q, q.Z]); L.sort((a, b) => b[2] - a[2]);
      for (const [e, X, Z, o] of L) { if (!e) { g.drawImage(X.c, X.sx - X.ox, X.sy - X.oy, X.sw, X.shh); if (dk > 0) { g.globalAlpha = dk; g.drawImage(X.d, X.sx - X.ox, X.sy - X.oy, X.sw, X.shh); g.globalAlpha = 1; } continue; } const f = F / Z * e.z; g.drawImage(s.peb, e.k * cw, 0, cw, s.peb.height, s.sX(X, Z) + o * (e.q.sx - s.sX(e.q.X, Z)) - 5.5 * f, s.sY(Z) - 6.4 * f, 12 * f, 10 * f); }
      // branch, breathing with the air
      g.save(); g.translate(-4, wt - 36); g.rotate(.012 * Math.sin(t * .7) + .006 * Math.sin(t * 1.9)); g.drawImage(s.br, 0, 0, s.wide ? 140 : 119, s.wide ? 70 : 59.5); g.restore();
      g.drawImage(s.dim, s.lx - 13, s.ly - 32, 26, 34); g.restore();
      // the lantern
      const l = ez((p - .66) / .16); if (l > 0) { const fl = l * (.93 + .04 * Math.sin(t * 2.3) + .03 * Math.sin(t * 5.1 + 1)); g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = fl * .8; g.drawImage(s.warm, s.lx - 150, s.ly - 72, 300, 120); g.restore(); g.globalAlpha = l; g.drawImage(s.lamp, s.lx - 13, s.ly - 32, 26, 34); g.globalAlpha = fl * .5; g.fillStyle = "#ffb469"; g.fillRect(w - 13, h - 78, .8, 64); g.globalAlpha = 1; }
      g.restore();
    } };
}
{
  const TAU = Math.PI * 2, S = {};
  // the one place: a low spit of sand, sea behind it and wet sand in front
  const geo = (W, H, u) => ({ hy: H - 68 * u, fx: W * .32, fy: H - 39 * u, tip: W * .77,
    yb: (x) => H - (59 - 8 * x / (W * .77) + Math.sin(x / u / 31) * .7) * u,
    yf: (x) => H - (26 + 25 * Math.pow(Math.min(1, x / (W * .77)), 2.6) + Math.sin(x / u / 23 + 1) * 1.1 * (1 - Math.min(1, x / (W * .77)))) * u });
  const sprite = (key, w, h, draw) => { if (!S[key]) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")); S[key] = c; } return S[key]; };
  const spot = (k, hex) => sprite(hex, 128, 128, (g) => k.glow(g, 64, 64, 64, hex, 1, false));
  const lit = (g, k, hex, x, y, rx, ry, a) => { g.globalAlpha = k.cl(a, 0, 1); g.drawImage(spot(k, hex), x - rx, y - ry, rx * 2, ry * 2); };
  // where spark i goes, and the star it turns into
  const stars = (W, H, u, k) => { const key = "st" + W + "," + H; if (S[key]) return S[key]; const q = geo(W, H, u), r = k.rng(41), L = Math.min(W - q.fx, 470 * u), a = [];
    for (let i = 0; i < 92; i++) { const m = i % 6 === 0 ? -.34 * r() : Math.pow(r(), .8); a.push({ x: q.fx + L * m * .98 + (r() - .5) * 26 * u, y: q.hy - (river(m) + (r() - .5) * 22) * u, T: 11 + r() * 9, o: r(), w: r() * TAU, s: .5 + r() * r() * .75, on: .04 + i / 92 * .84 }); }
    return S[key] = a; };
  const river = (m) => 13 + 37 * Math.pow(Math.abs(m), .58);
  const shade = (g, k, x, y, l, h, a) => { const c = g.createLinearGradient(x, 0, x + l, 0); c.addColorStop(0, k.col("#07060f", a)); c.addColorStop(1, k.col("#07060f", 0)); g.fillStyle = c; g.beginPath(); g.moveTo(x, y - h * .35); g.lineTo(x + l, y - h * .5); g.lineTo(x + l, y + h); g.lineTo(x, y + h * .5); g.fill(); };
  const landPath = (g, W, H, u, dy) => { const { tip, yb, yf } = geo(W, H, u); g.beginPath(); g.moveTo(0, yb(0)); for (let x = 0; x <= tip; x += 3 * u) g.lineTo(x, yb(x)); g.quadraticCurveTo(tip + 5 * u, H - 50.5 * u, tip, yf(tip) + dy * .15); for (let x = tip; x > -4 * u; x -= 3 * u) g.lineTo(x, yf(x) + dy * (1 - .85 * x / tip)); g.closePath(); };
  // the galaxy at its brightest, and its pale light on the open water
  const galaxy = (k, W, H, u) => sprite("gx" + W + "," + H, W * 2, H * 2, (g) => { g.scale(2, 2); const { hy, fx, tip } = geo(W, H, u), r = k.rng(23), L = Math.min(W - fx, 470 * u); g.globalCompositeOperation = "lighter";
    for (let i = 0; i < 70; i++) { const m = i / 69 * 1.12, z = (11 + r() * 15) * u; lit(g, k, ["#8ea4e6", "#c7a2cc", "#7f9be0"][i % 3], fx + L * m + (r() - .5) * 18 * u, hy - (river(m) + (r() - .5) * 12) * u, z * 1.25, z, .13 * Math.min(1, .25 + m * 2.2)); }
    for (let i = 0; i < 40; i++) { const m = .12 + r(), z = (4 + r() * 6) * u; lit(g, k, i % 2 ? "#f3dfe4" : "#dbe4ff", fx + L * m, hy - (river(m) + (r() - .5) * 6) * u, z * 1.6, z, .17); }
    g.globalAlpha = 1; g.globalCompositeOperation = "destination-out"; for (let i = 0; i < 26; i++) { const m = .2 + i / 28, z = (3 + r() * 4) * u; lit(g, k, "#000000", fx + L * m, hy - (river(m) - 3 + Math.sin(i * .8) * 2.5) * u, z * 2.2, z, .3); }
    g.globalAlpha = 1; g.globalCompositeOperation = "lighter"; for (let i = 0; i < 620; i++) { const m = r() * 1.12, z = (.3 + r() * r() * .6) * u; g.fillStyle = k.col(i % 5 ? "#e6ecff" : "#ffe2c4", .25 + r() * .6); g.fillRect(fx + L * m, hy - (river(m) + (r() + r() - 1) * 15) * u, z, z); }
    for (let i = 0; i < 190; i++) { const d = r(), w = (3 + r() * 11) * u * (.5 + d), x = fx + L * (.42 + r() * .75), y = hy + (1.5 + d * 52) * u, c = Math.min(1, Math.max(0, (x - w - tip + 25 * u) / (70 * u))); if (x - w < tip + 6 * u && y < geo(W, H, u).yf(Math.min(tip, x)) + 5 * u) continue; g.fillStyle = k.col("#b9c8f4", (.1 + r() * .22) * (1 - d * .6) * c); g.fillRect(x - w, y, w, (.4 + d * .4) * u); } });
  // full firelight on the sand, with the shadows of the pair and the boat left out of it
  const sand = (k, W, H, u) => sprite("sd" + W + "," + H, W * 2, 70 * u * 2, (g) => { g.scale(2, 2); g.translate(0, 70 * u - H); const { fx, fy } = geo(W, H, u), r = k.rng(77); landPath(g, W, H, u, 5 * u); g.clip(); g.globalCompositeOperation = "lighter";
    lit(g, k, "#ff8a3c", fx, fy + 2 * u, 165 * u, 34 * u, .62); lit(g, k, "#ffb867", fx, fy + 2 * u, 74 * u, 16 * u, .55); g.globalAlpha = 1;
    for (let i = 0; i < 170; i++) { const v = r() + r() - 1, x = fx + v * 105 * u, y = H - (27 + r() * 28) * u; g.fillStyle = k.col("#ffd293", .34 * (1 - Math.abs(v)) * r()); g.fillRect(x, y, (1 + r() * 2.4) * u, .5 * u); }
    g.globalCompositeOperation = "destination-out"; lit(g, k, "#000000", fx, fy + u, 19 * u, 6 * u, .9); g.globalAlpha = 1; shade(g, k, fx + 18 * u, fy + .8 * u, 78 * u, 5 * u, .95); shade(g, k, W * .575 - 4 * u, H - 44.6 * u, 52 * u, 3 * u, .8); });
  // two people seen from behind, the smaller one resting on the other, an arm round the back; the fire on their left
  const body = [(g) => { g.moveTo(-11.2, 0); g.bezierCurveTo(-11, -5.4, -10.2, -11, -6, -12); g.quadraticCurveTo(-2.6, -12.4, -.6, -9.8); g.quadraticCurveTo(1.6, -5, 1.6, .6); g.quadraticCurveTo(-5, 1.2, -11.2, 0); }, (g) => { g.moveTo(-1.6, .6); g.bezierCurveTo(-1.7, -4, -1.4, -8.2, 1.9, -9.3); g.quadraticCurveTo(6.4, -9.6, 7.7, -5.6); g.quadraticCurveTo(8.6, -2.4, 10.2, 0); g.quadraticCurveTo(4, 1.4, -1.6, .6); }];
  const pair = (k) => sprite("pair", 260, 230, (g) => { g.scale(10, 10); g.translate(13, 21.5); const fill = (st, f) => { g.fillStyle = st; g.beginPath(); f(g); g.fill(); }, gr = (a, b, l) => { const q = g.createLinearGradient(a, 0, b, 0); l.forEach((c) => q.addColorStop(c[0], c[1])); return q; }; g.lineCap = "round";
    fill("#3a2028", (c) => c.rect(-5.6, -13.6, 2.7, 2.6)); fill(gr(-6.8, -2.2, [[0, "#6e3a2c"], [.4, "#2a1722"], [1, "#160f1c"]]), (c) => c.ellipse(-3.8, -15.1, 2.4, 2.65, .22, 0, TAU));
    fill(gr(-11, 2, [[0, "#d8763a"], [.2, "#94482f"], [.55, "#4c2830"], [1, "#2a1a2a"]]), body[0]);
    fill(gr(-2, 10, [[0, "#8d7280"], [.22, "#56557a"], [.6, "#2b3152"], [1, "#151a33"]]), body[1]);
    g.save(); g.translate(.6, -11.9); g.rotate(-.42); fill(gr(-2.2, 2.4, [[0, "#a2603a"], [.35, "#54302c"], [1, "#1d131d"]]), (c) => { c.moveTo(-2.1, .6); c.bezierCurveTo(-2.5, -3.2, 2.4, -3.4, 2.3, .3); c.bezierCurveTo(2.3, 2.6, 2.9, 4.6, 1.5, 6.6); c.quadraticCurveTo(-.4, 7, -1.5, 5.6); c.quadraticCurveTo(-1.5, 3, -2.1, .6); }); g.restore();
    g.lineWidth = 2; g.strokeStyle = gr(-3, 7, [[0, "#5a2e30"], [.6, "#6a3832"], [1, "#4a2a30"]]); g.beginPath(); g.moveTo(-2.2, -4.7); g.quadraticCurveTo(2.4, -3.4, 6.3, -5); g.stroke(); fill("#a8684c", (c) => c.ellipse(7, -5.4, 1, .75, -.5, 0, TAU)); });
  const rim = (k) => sprite("rim", 260, 230, (g) => { g.scale(10, 10); g.translate(13, 21.5); g.lineCap = "round"; g.strokeStyle = "#ffc07a"; g.lineWidth = .6; const l = (f) => { g.beginPath(); f(); g.stroke(); };
    l(() => g.ellipse(-3.8, -15.1, 2.25, 2.5, .22, 2.5, 4.4)); l(() => { g.moveTo(-10.9, -.6); g.bezierCurveTo(-10.7, -5.4, -9.9, -10.8, -6.1, -11.8); }); g.lineWidth = .5; l(() => g.arc(.35, -12.4, 2.1, 3.3, 5)); });
  SC["sparks"] = { cd: "coldplay-parachutes", song: /^sparks/i,
    back(g, W, H, u, k) {
      const q = geo(W, H, u), r = k.rng(7), { hy, fx, fy, tip, yb, yf } = q; g.lineCap = "round";
      k.sky(g, W, H, [[0, "#060a1a"], [.3, "#0b1430"], [hy / H, "#33466f"], [1, "#0a1226"]]);
      const L = Math.min(W - fx, 470 * u);   // the pale river of the galaxy, leaning out from above the fire
      g.globalCompositeOperation = "lighter"; for (let i = 0; i < 46; i++) { const m = i / 45 * 1.15, x = fx + L * m + (r() - .5) * 20 * u, y = hy - (river(m) + (r() - .5) * 12) * u, z = (14 + r() * 18) * u; lit(g, k, i % 3 ? "#7f95d0" : "#b79ac0", x, y, z, z, .05); } g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
      for (let i = 0, n = W * hy / u / u / 95; i < n; i++) { const x = r() * W, y = r() * (hy - 5 * u), s = (.35 + r() * r() * .75) * u; g.fillStyle = k.col("#dfe6ff", (.18 + r() * .5) * (1 - .55 * y / hy)); g.fillRect(x, y, s, s); }
      for (let i = 0; i < 260 * W / 390 / u; i++) { const m = r() * 1.1, s = (.3 + r() * .35) * u; g.fillStyle = k.col("#dfe6ff", .12 + r() * .35); g.fillRect(fx + L * m, hy - (river(m) + (r() + r() - 1) * 17) * u, s, s); }
      // far headlands
      [[.5, 11, "#26365a", 5], [.68, 19, "#172442", 9]].forEach((h) => { g.fillStyle = h[2]; g.beginPath(); g.moveTo(W * h[0], hy + u); for (let x = W * h[0]; x <= W + 4; x += 2 * u) { const m = (x - W * h[0]) / (W * (1 - h[0])); g.lineTo(x, hy - u * h[1] * Math.pow(k.ease(m * 1.15), .8) * (.86 + .14 * Math.sin(x / u / 17 + h[3])) - Math.sin(x / u / 3.1) * .35 * u * m); } g.lineTo(W, hy + u); g.fill(); });
      g.fillStyle = "#26365a"; g.beginPath(); g.moveTo(0, hy + u); g.lineTo(0, hy - 7 * u); g.quadraticCurveTo(W * .09, hy - 6 * u, W * .2, hy + u); g.fill();
      // sea
      let s = g.createLinearGradient(0, hy, 0, H); s.addColorStop(0, "#3a4f78"); s.addColorStop(.16, "#243659"); s.addColorStop(.5, "#14213f"); s.addColorStop(1, "#0a1127"); g.fillStyle = s; g.fillRect(0, hy, W, H - hy);
      g.fillStyle = k.col("#a9bbe4", .35); g.fillRect(0, hy, W, .5 * u);
      for (let i = 0; i < 230 * W / 390 / u; i++) { const d = r(), y = hy + 1.5 * u + d * d * (H - hy), w = (2 + r() * 9) * u * (.5 + d); g.fillStyle = r() < .5 ? k.col("#8fa6d8", .05 + r() * .12) : k.col("#050a1c", .18); g.fillRect(r() * W - w / 2, y, w, (.3 + d * .4) * u); }
      // wet sand, then the dry spit lying on it
      const land = (dy) => landPath(g, W, H, u, dy);
      for (let i = 5; i > 0; i--) { land(i * 4 * u); g.fillStyle = k.col("#39334a", .17); g.fill(); }
      g.save(); land(0); s = g.createLinearGradient(0, H - 60 * u, 0, H - 24 * u); s.addColorStop(0, "#2f3656"); s.addColorStop(.5, "#272a44"); s.addColorStop(1, "#1c1d31"); g.fillStyle = s; g.fill(); g.clip();
      g.globalCompositeOperation = "lighter"; lit(g, k, "#ff9440", fx, fy + 2 * u, 135 * u, 28 * u, .22); lit(g, k, "#ffb060", fx, fy + 2 * u, 62 * u, 13 * u, .2); g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
      for (let i = 0; i < 420 * W / 390 / u; i++) { const x = r() * tip, y = H - (24 + r() * 34) * u, n = Math.max(0, 1 - Math.abs(x - fx) / (110 * u)); g.fillStyle = r() < .5 ? k.mix("#6a6a8a", "#ffc27a", n, .1 + n * .25) : k.col("#0d0b18", .2 + n * .14); g.fillRect(x, y, (.6 + r() * 2.2) * u, .5 * u); }
      const bx = W * .575, by = H - 45 * u;   // two lines of footprints, from the boat to the fire
      for (let i = 0, n = Math.round((bx - fx - 60 * u) / u / 2.2); i < n; i++) { const m = i / n, v = i % 2, x = bx - 14 * u + (fx + 42 * u - bx + 14 * u) * m, y = by + (4 + 4 * m + Math.sin(m * 4 + v) * .8 + v * 2.8 + (i % 4 > 1 ? 1 : 0)) * u; g.fillStyle = k.col("#0b0916", .5); g.beginPath(); g.ellipse(x, y, .9 * u, .4 * u, 0, 0, TAU); g.fill(); g.fillStyle = k.col("#ffb572", .22 * m); g.fillRect(x + .7 * u, y - .3 * u, .5 * u, .6 * u); }
      shade(g, k, fx + 18 * u, fy + .8 * u, 66 * u, 5 * u, .75); shade(g, k, bx - 4 * u, by + .4 * u, 52 * u, 3 * u, .8); g.fillStyle = k.col("#07060f", .7); g.beginPath(); g.ellipse(bx, by + 1.2 * u, 14 * u, 1.3 * u, 0, 0, TAU); g.fill(); g.restore();
      // the little boat, pulled up and leaning
      g.save(); g.translate(bx, by); g.rotate(-.07); g.scale(u * .86, u * .86); s = g.createLinearGradient(-21, 0, 20, 0); s.addColorStop(0, "#c06f3c"); s.addColorStop(.22, "#6b3f3a"); s.addColorStop(.6, "#2a2338"); s.addColorStop(1, "#171a2e");
      g.fillStyle = "#0d0d1b"; g.beginPath(); g.moveTo(-22, -9); g.quadraticCurveTo(0, -8.6, 19, -8); g.quadraticCurveTo(0, -2, -22, -9); g.fill(); g.fillStyle = s; g.beginPath(); g.moveTo(-22.5, -9.6); g.quadraticCurveTo(-4, -4.6, 19.5, -8.2); g.quadraticCurveTo(19, -2.4, 15.5, 1.2); g.quadraticCurveTo(-2, 3, -14, 1.2); g.quadraticCurveTo(-20, -3.4, -22.5, -9.6); g.fill();
      g.lineWidth = .35; g.strokeStyle = "rgba(8,8,18,.55)"; [2.3, 4.6].forEach((o) => { g.beginPath(); g.moveTo(-21.4 + o * .7, -9 + o); g.quadraticCurveTo(-3, -4.6 + o, 18.6 - o * .3, -8 + o); g.stroke(); }); g.lineWidth = .7; s = g.createLinearGradient(-22, 0, 19, 0); s.addColorStop(0, "#ffc58a"); s.addColorStop(.5, "#7d5a5a"); s.addColorStop(1, "#46507a"); g.strokeStyle = s; g.beginPath(); g.moveTo(-22.5, -9.6); g.quadraticCurveTo(-4, -4.6, 19.5, -8.2); g.stroke();
      g.lineWidth = .8; g.strokeStyle = "#3a2c3a"; g.beginPath(); g.moveTo(-9, -11.4); g.lineTo(9, -5.6); g.stroke(); g.restore();
      // stones and wood
      g.fillStyle = k.col("#0a0711", .6); g.beginPath(); g.ellipse(fx, fy + 1.6 * u, 14 * u, 2.6 * u, 0, 0, TAU); g.fill();
      for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + .2, x = fx + Math.cos(a) * 11 * u, y = fy + (1 + Math.sin(a) * 2.2) * u; g.fillStyle = "#1c1722"; g.beginPath(); g.ellipse(x, y, 2 * u, 1.35 * u, 0, 0, TAU); g.fill(); g.fillStyle = k.col("#ff9d55", .75); g.beginPath(); g.ellipse(x - Math.cos(a) * .9 * u, y - .5 * u, .9 * u, .5 * u, 0, 0, TAU); g.fill(); }
      g.lineWidth = 2 * u; [[-9, 1, 5, -5], [9, 1.2, -5, -5.4], [-6, 2, 8, -2], [6, 2.2, -8, -1.6]].forEach((l, i) => { g.strokeStyle = i % 2 ? "#4a241c" : "#2c1719"; g.beginPath(); g.moveTo(fx + l[0] * u, fy + l[1] * u); g.lineTo(fx + l[2] * u, fy + l[3] * u); g.stroke(); });
    },
    move(g, W, H, u, k, t, p) {
      const { hy, fx, fy, tip, yb, yf } = geo(W, H, u), bar = t / 1.75, one = .5 + .5 * Math.cos(TAU * bar);   // one slow swell a bar
      // the fire grows to the middle of the song and sinks to embers; the galaxy does the opposite
      const low = k.ease((p - .58) / .38), size = .78 + .4 * k.ease(p / .45) - .84 * low, sky = .06 + .94 * k.ease((p - .05) / .87), fl = size * (.93 + .05 * one + .025 * Math.sin(t * 5.3) + .02 * Math.sin(t * 8.1 + 1));
      g.save(); g.lineCap = "round"; g.globalCompositeOperation = "lighter"; g.globalAlpha = k.cl(sky, 0, 1); g.drawImage(galaxy(k, W, H, u), 0, 0, W, H);
      g.globalAlpha = k.cl(.12 + fl * .74, 0, 1); g.drawImage(sand(k, W, H, u), 0, H - 70 * u, W, 70 * u); g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
      // long swells far out, sliding in to the back of the spit and along the open right side
      for (let j = 0; j < 7; j++) { const d = (j / 7 + t / 64) % 1, y = hy + 1.5 * u + Math.pow(d, 1.7) * 60 * u, a = Math.sin(d * Math.PI) * .42, n = Math.ceil(W / (150 * u)); g.fillStyle = k.col("#a8bce8", a);
        for (let i = 0; i < n; i++) { const c = (i + .5 + .36 * Math.sin(j * 2.4 + i * 1.7)) * W / n, w = (28 + 26 * Math.sin(j * 1.3 + i * 2.1) ** 2) * u * (.6 + d), h = (.45 + d * 1.1) * u; let x0 = c - w, x1 = c + w; if (x0 < tip + 8 * u && y > yb(Math.max(0, x0)) - u) { x0 = tip + 8 * u; if (x1 < x0 + 12 * u) continue; } const m = (x0 + x1) / 2; g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo(m, y - h * 1.6, x1, y); g.quadraticCurveTo(m, y - h * .1, x0, y); g.fill(); } }
      // light of the fire on the wet sand
      g.globalCompositeOperation = "lighter"; lit(g, k, "#ff8a3a", fx, H - 21 * u, 125 * u * (.4 + .6 * size), 19 * u, .42 * fl);
      for (let i = 0; i < 15; i++) { const m = i / 14, y = yf(fx) + (1 + m * 21) * u, w = (12 - 7 * m) * u * (1 + .22 * Math.sin(t * 2.1 + i * 1.9)) * (.35 + .65 * size), x = fx + Math.sin(t * 1.5 + i * 1.25) * (.6 + m * 1.8) * u; g.globalAlpha = 1; g.fillStyle = k.mix("#ffc070", "#ff6a28", m, .72 * (1 - m * .68) * Math.min(1, .15 + fl)); g.beginPath(); g.ellipse(x, y, w, .62 * u, 0, 0, TAU); g.fill(); }
      g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
      // two sheets of water breathing in and out over it
      for (let j = 0; j < 2; j++) { const ph = t / 10.5 + j * .5, c = ph % 1, inn = c < .42 ? k.ease(c / .42) : 1 - k.ease((c - .42) / .58), n = Math.floor(ph), a = Math.min(1, c * 7, (1 - c) * 5), ed = (x) => { const m = 1 - .8 * x / tip; return yf(x) + ((1.5 + 16 * (1 - inn)) * m + (Math.sin(x / u / 19 + n * 2.3 + j) + Math.sin(x / u / 8.3 + n + t * .25) * .35) * 1.5 * m) * u; };
        const st = 8 * u, line = new Path2D(); for (let x = -st; x <= tip; x += st) line.lineTo(x, ed(x));
        const body = new Path2D(line); body.lineTo(tip, H); body.lineTo(-st, H); let s = g.createLinearGradient(0, 0, tip, 0); s.addColorStop(0, k.col("#2c4378", .34 * a)); s.addColorStop(.5, k.col("#3a5288", .3 * a)); s.addColorStop(1, k.col("#3a5288", 0)); g.fillStyle = s; g.fill(body);
        s = g.createLinearGradient(0, 0, W, 0); [[0, "#9fb2de", .3], [.16, "#d8b9a8", .6], [.32, "#ffd9a0", .95], [.48, "#d3b9b4", .6], [.7, "#a9bbe4", .32], [.77, "#a9bbe4", 0]].forEach((o) => s.addColorStop(o[0], k.col(o[1], o[2] * a * (.4 + .6 * inn)))); g.strokeStyle = s; g.lineWidth = (.5 + .7 * inn) * u; g.stroke(line);
        g.globalAlpha = .16; g.lineWidth = 4 * u; g.translate(0, 2.2 * u); g.stroke(line); g.translate(0, -2.2 * u); g.globalAlpha = 1; }
      // the fire
      g.globalCompositeOperation = "lighter"; lit(g, k, "#ff9a48", fx, fy - 7 * u, 78 * u * size, 52 * u * size, .5 * fl); lit(g, k, "#ffa050", fx, fy + 2 * u, 74 * u, 11 * u, .2 + .2 * fl); g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
      g.fillStyle = k.col("#ff6a26", .35 + .4 * low); g.beginPath(); g.ellipse(fx, fy + .6 * u, 8 * u, 1.9 * u, 0, 0, TAU); g.fill();
      const thin = .5 + .5 * Math.min(1, size), tongue = (x, w, h, i) => { const s = Math.sin(t * (2.3 + i * .37) + i * 2), hh = h * fl * (1 + .13 * Math.sin(t * (3.4 + i * .5) + i)), b = x + s * 1.4 * u; g.beginPath(); g.moveTo(x, fy + u); g.bezierCurveTo(x - w * 1.9, fy - hh * .05, x - w * 1.1, fy - hh * .5, b - w * .1, fy - hh * .66); g.quadraticCurveTo(b + w * .35, fy - hh * .82, b + (s * 1.1 + .3) * u, fy - hh); g.bezierCurveTo(b + w * 1.1, fy - hh * .74, b + w * .5, fy - hh * .52, x + w, fy - hh * .36); g.quadraticCurveTo(x + w * 1.7, fy - hh * .04, x, fy + u); g.fill(); };
      [["#e4541f", .72, [[-5.4, 2.6, 13], [5.6, 2.5, 15], [-2, 3.8, 19], [.8, 4.3, 24.5]]], ["#ff9336", .85, [[-3.6, 2.2, 10], [3.8, 2, 11], [.3, 3, 18]]], ["#ffe3a2", .92, [[-1.4, 1.7, 7.5], [1.2, 1.8, 11]]]].forEach((l, j) => { g.fillStyle = k.col(l[0], l[1]); l[2].forEach((f, i) => tongue(fx + f[0] * thin * u, f[1] * thin * u, f[2] * u, i + j * 3)); });
      if (low > .02) for (let i = 0; i < 13; i++) { const a = i * 2.4, d = Math.sqrt((i + .5) / 13); g.fillStyle = k.mix("#ff6a2c", "#ffdc96", .5 + .5 * Math.sin(t * (.7 + i % 4 * .22) + i * 1.7), low * .95); g.beginPath(); g.ellipse(fx + Math.cos(a) * d * 7.6 * u, fy + (.5 + Math.sin(a) * d * 1.7) * u, 1.05 * u, .65 * u, 0, 0, TAU); g.fill(); }
      // the two of them, swaying a little with the waltz
      g.save(); g.translate(fx + 29 * u, fy + 2 * u); g.rotate(Math.sin(TAU * bar / 2) * .016); g.scale(u * 1.22, u * 1.22); g.drawImage(pair(k), -13, -21.5, 26, 23); g.globalAlpha = k.cl(.25 + .7 * fl, 0, 1); g.drawImage(rim(k), -13, -21.5, 26, 23); g.restore();
      // sparks climb, cool, and stay as stars
      const a = stars(W, H, u, k), sy = fy - 15 * u * fl;
      for (let i = 0; i < a.length; i++) { const s = a[i], c = (t / s.T + s.o) % 1, m = Math.min(1, c / .72), up = 1 - Math.pow(1 - m, 1.9), x = fx + (s.x - fx) * Math.pow(m, 1.75) + Math.sin(t * 1.1 + s.w + m * 7) * 4.5 * u * m * (1 - m) * 2, y = sy + (s.y - sy) * up;
        const keep = k.ease((p - s.on) / .1), after = m < 1 ? 0 : 1 - (c - .72) / .28, tw = .82 + .18 * Math.sin(t * 1.3 + s.w), st = Math.max(keep * .85, after * after) * tw;
        if (st > .02) { const z = s.s * u, w = Math.max(0, after); g.fillStyle = k.mix("#eef1ff", "#ffd59a", w, st); g.beginPath(); g.arc(s.x, s.y, z * (.8 + .4 * w), 0, TAU); g.fill(); if (s.s > .8) { g.globalCompositeOperation = "lighter"; lit(g, k, "#c9d4ff", s.x, s.y, 4 * z, 4 * z, st * .42); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; } }
        if (m < 1 && (i < 58 || keep < 1 && p > s.on - .15)) { const e = Math.min(1, m * 14) * (i < 58 ? 1 - .5 * keep : (1 - keep) * k.ease((p - s.on + .15) / .1)), z = (.85 - .25 * m) * u * (.45 + s.s * .6); g.fillStyle = m < .5 ? k.mix("#ffe0a0", "#ff9a45", m * 2, e) : k.mix("#ff9a45", "#ffe0b8", m * 2 - 1, e * (.75 + .25 * tw)); g.beginPath(); g.ellipse(x, y, z * .8, z * (1.7 - .8 * m), Math.sin(t + s.w) * .4 + .6 * m, 0, TAU); g.fill(); } }
      // near dune and its grass, the dark edge of the frame
      const dw = Math.min(W * .2, 130 * u), q = g.createLinearGradient(0, 0, dw * 1.2, 0); q.addColorStop(0, "#060815"); q.addColorStop(1, "#15142a"); g.fillStyle = q; g.beginPath(); g.moveTo(0, H - 62 * u); g.bezierCurveTo(dw * .35, H - 60 * u, dw * .55, H - 28 * u, dw * 1.3, H); g.lineTo(0, H); g.fill();
      const r = k.rng(5), n = 34; for (let j = 0; j < 2; j++) { g.beginPath(); for (let i = 0; i < n; i++) { const m = r(), x = dw * .8 * m, y = H - (61 - 44 * k.ease(m * 1.05)) * u + 2 * u, h = (13 + r() * 15) * u * (1 - m * .4), b = (3 + r() * 9 + Math.sin(t * .9 + m * 4 + i) * 1.3) * u; if ((i % 4 === 0) !== (j === 1)) continue; g.moveTo(x, y); g.quadraticCurveTo(x + b * .2, y - h * .7, x + b, y - h); } g.strokeStyle = j ? "#7a4a3a" : "#0a0c1c"; g.lineWidth = (j ? .6 : 1) * u; g.stroke(); }
      g.restore();
    } };
}
{
  let C = null;
  const TAU = Math.PI * 2, el = (g, x, y, a, b, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, TAU); g.fill(); }, bx = (g, x, y, a, b, c) => { g.fillStyle = c; g.fillRect(x, y, a, b); },
    ln = (g, c, w, ...q) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); q.forEach((s) => { g.moveTo(s[0], s[1]); for (let i = 2; i < s.length; i += 2) g.lineTo(s[i], s[i + 1]); }); g.stroke(); },
    lay = (W, H, u) => { const w = W / u, h = H / u, f = w * (w > 600 ? .3 : .33), x0 = f + 86, n = Math.max(1, Math.round((w - 6 - x0) / 125)), bw = (w - 6 - x0) / n, T = [{ x: f + 107, y: h - 28, two: 1, r: .68, d: 9 }];
      for (let x = f + 224, i = 0; x < w + 30; x += 120, i++) T.push({ x, y: h - 25 + i % 2 * 2, r: .95, d: [.78, .5, .9, .36, .66][i % 5] });
      for (let x = f - 120, i = 0; x > -30; x -= 122, i++) T.push({ x, y: h - 24, r: .95, d: [.45, .7][i % 2] });
      const O = n < 2 ? [f + 212] : Array.from({ length: Math.min(2, n - 1) }, (_, i) => x0 + bw * (i + 1.42));
      return { w, h, f, x0, n, bw, T, O, sill: h - 52, fl: h - 42 }; },
    panes = (g, l) => { g.beginPath(); for (let i = 0; i < l.n; i++) g.rect(l.x0 + i * l.bw + 3, 0, l.bw - 6, l.sill); g.clip(); },
    neon = (g, k, x, y, i, m) => { const c = i % 2 ? "#6fa8ff" : "#ff5a86", tube = (c, d) => [[9, .07], [5, .13], [2.4, .42], [.9, .92]].forEach((s) => { g.strokeStyle = s[0] < 1 ? k.mix(c, "#fff4ee", .75, s[1] * m) : k.col(c, s[1] * m); g.lineWidth = s[0]; g.beginPath(); d(); g.stroke(); }); g.lineCap = g.lineJoin = "round";
      if (i % 2) tube(c, () => { g.arc(x, y + 15, 12.5, -.87, .87, true); g.arc(x + 6.3, y + 15, 9.75, 1.39, -1.39); g.closePath(); });
      else { tube(c, () => { g.moveTo(x - 13, y); g.lineTo(x + 13, y); g.quadraticCurveTo(x + 9, y + 13, x, y + 14.5); g.quadraticCurveTo(x - 9, y + 13, x - 13, y); g.moveTo(x, y + 14.5); g.lineTo(x, y + 28); g.moveTo(x - 7.5, y + 28.6); g.quadraticCurveTo(x, y + 26.6, x + 7.5, y + 28.6); }); tube("#ffb45e", () => { g.moveTo(x - 9, y + 5.4); g.lineTo(x + 9, y + 5.4); }); } },
    // the same tube seen through running water: columns slip, dim and smear
    wet = (g, k, x, y, i, z, R) => { const c = document.createElement("canvas"), a = c.getContext("2d"), n = Math.round(48 * z), X = Math.round((x - 24) * z) / z; c.width = n; c.height = Math.round(48 * z); a.scale(z, z); neon(a, k, 24, 9, i, .95);
      for (let q = 0; q < n;) { const b = Math.min(n - q, Math.round((.8 + R() * 2.2) * z)), dim = R() < .3; g.globalAlpha = dim ? .3 : .72 + R() * .28; g.drawImage(c, q, 0, b, c.height, X + q / z, y - 9 + (R() - .5) * (dim ? 3.4 : 1.1), b / z, 48); if (R() < .4) { g.globalAlpha = .16; g.drawImage(c, q, 0, b, c.height, X + q / z, y - 5, b / z, 60); } q += b; } g.globalAlpha = 1; },
    beam = (g, l, r) => { const { f, h } = l; g.beginPath(); g.moveTo(f - 72, 0); g.lineTo(f - 66, 0); g.lineTo(f + 4 + r, h - 43); g.lineTo(f + 4 - r, h - 43); g.closePath(); },
    // a walk that arrives softly: 0 to 1
    walk = (x) => x <= 0 ? 0 : x >= 1 ? 1 : x < .8 ? x / .9 : 1 - (1 - x) * (1 - x) / .36,
    chair = (g, k, x, y, d) => { const a = "#070c1f"; g.lineCap = "round"; el(g, x, y - 2, 11, 2.6, a);
      ln(g, a, 1.5, [x - 5, y - 3, x - 6, y - 36], [x + 5, y - 3, x + 6, y - 36]); ln(g, a, 2.1, [x - 9, y - 2, x - 11.5, y - 40], [x + 9, y - 2, x + 11.5, y - 40]);
      g.lineWidth = 1.1; g.beginPath(); g.ellipse(x, y - 17, 9.6, 2.2, 0, 0, TAU); g.stroke();
      g.lineWidth = 2; g.beginPath(); g.moveTo(x + d * 9, y - 1); g.bezierCurveTo(x + d * 14, y + 12, x + d * 13, y + 32, x + d * 5, y + 33); g.stroke();
      ln(g, k.col("#7f9be8", .5), .5, [x - 9.9, y - 5, x - 12.2, y - 40], [x + 9.9, y - 5, x + 12.2, y - 40]); },
    near = (g, k, l) => { l.T.forEach((o) => { const { x, y } = o; g.lineCap = "round";
      ln(g, "#060a1a", 4, [x, y, x, l.h]);
      if (o.two) [-1, 1].forEach((d) => { const X = x + d * 37; [[2.6, "#0a1129", 0], [.6, k.col("#ffb765", .5), -d * 1.2]].forEach((s) => { g.strokeStyle = s[1]; g.lineWidth = s[0]; g.beginPath(); g.moveTo(X - 9 + s[2], l.h); g.lineTo(X - 11 + s[2], y); g.bezierCurveTo(X - 13 + s[2], y - 22, X + 13 + s[2], y - 22, X + 11 + s[2], y); g.lineTo(X + 9 + s[2], l.h); if (!s[2]) { g.moveTo(X - 5, l.h); g.lineTo(X - 6, y + 2); g.bezierCurveTo(X - 6, y - 11, X + 6, y - 11, X + 6, y + 2); g.lineTo(X + 5, l.h); } g.stroke(); }); });
      const q = g.createLinearGradient(x - 32, 0, x + 32, 0); q.addColorStop(0, "#111c42"); q.addColorStop(.5, o.two ? "#4a3040" : "#2a2746"); q.addColorStop(1, "#141d44");
      el(g, x, y + 2.2, 31, 6.2, "#050815"); el(g, x, y, 31, 6, q); g.strokeStyle = k.col("#9db4ff", .35); g.lineWidth = .6; g.beginPath(); g.ellipse(x, y, 31, 6, 0, 3.3, 6.1); g.stroke();
      if (o.two) [-15, 14].forEach((d, i) => { const X = x + d, Y = y + .5 + i; el(g, X + 1, Y + 1, 5, 1.2, "rgba(4,6,18,.5)"); bx(g, X - 3, Y - 8, 6, 8.4, "rgba(150,180,255,.16)"); if (i) bx(g, X - 2.6, Y - 3.4, 5.2, 3.4, "rgba(240,150,60,.75)"); ln(g, "rgba(225,232,255,.6)", .5, [X - 3, Y - 8, X - 3, Y, X + 3, Y, X + 3, Y - 8]); el(g, X, Y - 8, 3, .8, "rgba(200,215,255,.45)"); });
      else { chair(g, k, x - 18, y, -1); chair(g, k, x + 18, y + 1, 1); }
      el(g, x, y + 1.6, 5.4, 1.5, "#0a0f24"); el(g, x, y + 1, 5, 1.2, "#53608f"); }); },
    axe = (g, k, l) => { const X = l.f - 17, Y = l.h - 44, c = "#0a0f22"; g.save(); g.translate(X, Y); g.lineCap = "round";
      g.save(); g.scale(1, .2); g.fillStyle = "rgba(3,5,16,.7)"; g.beginPath(); g.ellipse(7, 10, 24, 13, 0, 0, TAU); g.fill(); g.restore();
      ln(g, c, 1.6, [2, -40, -12, 1], [2, -40, 15, 1], [2, -40, 6, -3]); ln(g, "rgba(170,195,255,.6)", .5, [1.4, -39, -12.5, .6], [2.8, -39, 14.6, .6]);
      g.rotate(.05); g.translate(0, -3);
      g.beginPath(); g.moveTo(-2, -31); g.bezierCurveTo(-7, -33, -10.5, -29, -9.4, -24.5); g.bezierCurveTo(-8.6, -21, -8, -20, -9.6, -16.8); g.bezierCurveTo(-15, -10, -13, 0, 0, 0); g.bezierCurveTo(13, 0, 15, -10, 9.6, -16.8); g.bezierCurveTo(8, -20, 8.6, -21, 9.6, -24); g.bezierCurveTo(10.4, -28, 7.6, -30, 6, -28.4); g.bezierCurveTo(4.5, -26.6, 5, -23, 2, -22.6); g.lineTo(2, -31); g.closePath();
      const q = g.createRadialGradient(-1, -13, 1, 0, -13.5, 18.5); q.addColorStop(0, "#ffdc82"); q.addColorStop(.36, "#f5a03a"); q.addColorStop(.62, "#b5401c"); q.addColorStop(.85, "#4a1213"); q.addColorStop(1, "#1c080e");
      g.fillStyle = q; g.fill(); g.strokeStyle = "#f3dcae"; g.lineWidth = .7; g.stroke(); g.save(); g.clip(); g.strokeStyle = "rgba(255,250,235,.3)"; g.lineWidth = 2.2; g.beginPath(); g.moveTo(-9, -29); g.bezierCurveTo(-4, -20, -13, -14, -8, -3); g.stroke(); g.restore();
      g.fillStyle = "#ead6a6"; g.beginPath(); g.moveTo(2.4, -20.5); g.lineTo(6.4, -17); g.lineTo(5.6, -10.5); g.lineTo(3.4, -9.6); g.closePath(); g.fill();
      [-20.6, -13.6].forEach((y) => { bx(g, -3.7, y, 7.4, 2.9, "#e8d7ae"); bx(g, -3, y + .5, 6, 1.9, "#c9a45c"); }); bx(g, -3.9, -9.2, 7.8, 1, "#e9dcc0"); bx(g, -4.2, -6.4, 8.4, 1.1, "#d9c79c");
      [[6.6, -8], [9.4, -10], [5.8, -4], [8.8, -5.8]].forEach((n) => { el(g, n[0] + .3, n[1] + .4, 1.2, 1.2, "rgba(20,5,5,.6)"); el(g, n[0], n[1], 1, 1, "#ffcf78"); });
      g.fillStyle = "#2a1518"; g.beginPath(); g.moveTo(-1.8, -21.5); g.lineTo(1.8, -21.5); g.lineTo(1.4, -52); g.lineTo(-1.4, -52); g.fill();
      for (let i = 0, y = -23; i < 17; i++, y -= 1 + i * .1) { bx(g, -1.6, y, 3.2, .3, "rgba(230,220,200,.65)"); if (i % 3 == 1) bx(g, -.8, y - .9, 1.6, .7, "#f2ead6"); } ln(g, "#e6d2a4", .4, [-1.9, -21.5, -1.5, -52], [1.9, -21.5, 1.5, -52]);
      g.fillStyle = "#150a10"; g.beginPath(); g.moveTo(-1.5, -52); g.lineTo(-3.1, -54.5); g.lineTo(-2.7, -61); g.quadraticCurveTo(0, -59.6, 2.7, -61); g.lineTo(3.1, -54.5); g.lineTo(1.5, -52); g.closePath(); g.fill(); g.strokeStyle = "#cdb58a"; g.lineWidth = .4; g.stroke();
      [-55, -57.2, -59.4].forEach((y) => { bx(g, -4.6, y, 1.5, 1.1, "#e8d9b4"); bx(g, 3.1, y, 1.5, 1.1, "#e8d9b4"); });
      ln(g, "rgba(255,246,220,.6)", .22, [-1, -6, -.9, -54], [0, -6, 0, -54], [1, -6, .9, -54]); g.restore(); g.lineCap = "round";
      ln(g, c, 2, [X - 6, Y - 1.4, X - 6, Y - 4], [X + 7, Y - 1, X + 7, Y - 4], [X - 6, Y - 1.4, X + 7, Y - 1]); },
    amp = (g, k, l) => { const x = l.f + 14, y = l.h - 44; el(g, x + 26, y + 1, 28, 2.6, "rgba(3,5,16,.75)");
      g.fillStyle = "#1a2348"; g.beginPath(); g.roundRect(x, y - 28, 42, 28, 2); g.fill(); bx(g, x + 2.4, y - 25.4, 37.2, 22.6, "#3b3a4e"); g.fillStyle = "rgba(214,190,150,.2)"; for (let i = 0; i < 37; i += 1.6) g.fillRect(x + 2.4 + i, y - 25.4, .7, 22.6); for (let i = 0; i < 22; i += 1.6) g.fillRect(x + 2.4, y - 25.4 + i, 37.2, .5);
      const q = g.createRadialGradient(x + 21, y - 14, 2, x + 21, y - 14, 11); q.addColorStop(0, "rgba(6,8,22,.25)"); q.addColorStop(.9, "rgba(6,8,22,.5)"); q.addColorStop(1, "rgba(6,8,22,0)"); g.fillStyle = q; g.fillRect(x + 9, y - 25, 24, 22);
      g.strokeStyle = "#c9b27e"; g.lineWidth = .5; g.strokeRect(x + 2.4, y - 25.4, 37.2, 22.6);
      g.fillStyle = "#222d58"; g.beginPath(); g.roundRect(x + 1.5, y - 45, 39, 16.4, 2); g.fill(); bx(g, x + 4, y - 43, 34, 9, "#1a0a0c"); ln(g, "#0a0f22", 2, [x + 15, y - 46.5, x + 27, y - 46.5]);
      for (let i = 0; i < 5; i++) { const X = x + 8 + i * 6.5; k.glow(g, X, y - 38, 6, "#ff7a24", .55); g.fillStyle = "rgba(255,150,60,.5)"; g.beginPath(); g.roundRect(X - 1.7, y - 42.4, 3.4, 8, 1.6); g.fill(); bx(g, X - .6, y - 40.6, 1.2, 5, "#ffe2a0"); }
      ln(g, "rgba(12,14,30,.55)", .4, [x + 4, y - 41, x + 38, y - 41], [x + 4, y - 38.6, x + 38, y - 38.6], [x + 4, y - 36.2, x + 38, y - 36.2]);
      bx(g, x + 4, y - 33, 34, 3, "#c5a869"); for (let i = 0; i < 6; i++) el(g, x + 12 + i * 4.4, y - 31.5, 1, 1, "#141a34"); el(g, x + 7, y - 31.5, .9, .9, "#ff5a3c");
      ln(g, "rgba(190,212,255,.7)", .5, [x + 2, y - 44.8, x + 40, y - 44.8], [x + .3, y - 1, x + .3, y - 27.6]); };

  SC["still-blues"] = { cd: "gary-moore-still-got-the-blues", song: /^still got the blues/i,
    back(g, W, H, u, k) { const l = lay(W, H, u), { w, h, f, x0, n, bw, sill, fl } = l, R = k.rng(48); g.save(); g.scale(u, u);
      k.sky(g, w, h, [[0, "#04071a"], [.5, "#0a1434"], [1, "#0b1534"]]);
      for (let y = 38, r = 0; y < fl; y += 4.4, r++) for (let x = -(r % 2) * 5; x < w; x += 10) bx(g, x, y, 9.3, 3.7, k.mix("#0b1536", "#1c2c60", R() * .55 * Math.exp(-Math.abs(x - f) / 150) + R() * .14));
      if (f > 200) { const x = f - 196, y = fl + 3; [[8, 22, 17], [38, 16, 21], [62, 24, 18]].forEach((a) => { bx(g, x + a[0], h - 104, a[1], a[2], "#0a0f26"); bx(g, x + a[0] + 1.6, h - 102.4, a[1] - 3.2, a[2] - 3.2, "#26386f"); bx(g, x + a[0], h - 104, a[1], .5, "rgba(170,190,255,.45)"); });
        el(g, x + 46, y, 54, 3, "rgba(3,5,16,.7)"); bx(g, x, y - 45, 92, 45, "#0c1431"); bx(g, x - 2, y - 47, 96, 2.6, "#16224c"); bx(g, x + 6, y - 40, 80, 13, "#121c40"); bx(g, x - 2, y - 24, 96, 4, "#1a2857"); bx(g, x + 3, y - 25.4, 86, 1.5, "#b9c3e6"); for (let i = 0; i < 40; i++) if (i % 7 != 2 && i % 7 != 6) bx(g, x + 4.4 + i * 2.1, y - 25.4, 1, .9, "#0a0f24"); bx(g, x + 6, y - 17, 80, 14, "#0f1839"); bx(g, x - 2, y - 47, 96, .6, "rgba(180,200,255,.6)"); bx(g, x + 91.4, y - 45, .7, 45, "rgba(170,195,255,.5)"); }
      // the wet street behind the glass
      g.save(); panes(g, l); let q = g.createLinearGradient(0, 40, 0, sill); q.addColorStop(0, "#0c1740"); q.addColorStop(.7, "#2a3d7c"); q.addColorStop(1, "#3a4a86"); g.fillStyle = q; g.fillRect(x0, 0, w, sill);
      for (let x = x0 - 6; x < w;) { const b = 26 + R() * 30, y = h - 126 + R() * 34; bx(g, x, y, b, sill - y - 9, k.mix("#101b46", "#1a2858", R())); for (let j = 0; j < 9; j++) if (R() < .5) bx(g, x + 4 + (j % 3) * b * .3, y + 7 + Math.floor(j / 3) * 12, 4, 6, R() < .4 ? "rgba(255,190,110,.4)" : "rgba(120,155,230,.16)"); x += b + (R() < .3 ? 7 : 0); }
      bx(g, x0, sill - 10, w, 10, "#17244f"); q = g.createLinearGradient(0, sill - 24, 0, sill); q.addColorStop(0, "rgba(90,120,200,0)"); q.addColorStop(1, "rgba(110,135,215,.4)"); g.fillStyle = q; g.fillRect(x0, sill - 24, w, 24);
      l.O.forEach((x, i) => { const c = i % 2 ? "#6fa8ff" : "#ff5a86", e = sill - 9; bx(g, x - 27, h - 121, 54, e - h + 121, "#0b1232"); bx(g, x - 29, h - 122, 58, 2, "#1a2756");
        bx(g, x - 22, h - 75, 31, 9, "#a8683c"); bx(g, x - 22, h - 75, 31, 3, "#d99550"); [-14.5, -6.5, 1.5].forEach((d) => bx(g, x + d, h - 75, .8, 9, "#0b1232")); bx(g, x + 13.5, e - 26, 10, 26, "#141d45"); bx(g, x + 15.5, e - 23.5, 6, 11, "#b8763f"); bx(g, x - 24, h - 77.4, 35, 1.6, k.mix("#1a2756", c, .4));
        k.glow(g, x, h - 93, 38, c, .4); wet(g, k, x, h - 109, i, g.canvas.width / W * u, R); for (let j = 0; j < 5; j++) bx(g, x - 8 + R() * 5 - j, sill - 10 + j * 2, 9 + R() * 9, 1, k.col(c, .5)); });
      const X = f + 152; for (let x = X; x < w; x += n < 2 ? w : bw * 2.9) { k.glow(g, x, h - 104, 46, "#ffcf8e", .6); ln(g, "#070c20", 1.6, [x, sill - 9, x, h - 108]); el(g, x, h - 105, 3.2, 3.8, "#ffedc4"); bx(g, x - 4, h - 110, 8, 1.4, "#070c20"); for (let j = 0; j < 5; j++) bx(g, x - 5 + R() * 4, sill - 9 + j * 1.9, 6 + R() * 6, .9, "rgba(255,214,150,.6)"); }
      for (let i = 0; i < n * 150; i++) { const x = x0 + R() * (w - x0), y = 50 + R() * (sill - 50), r = .3 + R() * R() * .9; el(g, x, y, r, r * 1.2, "rgba(10,18,52,.45)"); el(g, x - r * .2, y + r * .4, r * .6, r * .5, "rgba(205,220,255,.55)"); } g.restore();
      for (let i = 0; i <= n; i++) { bx(g, x0 + i * bw - 3, 0, 6, sill, "#060a1c"); bx(g, x0 + i * bw + 2.4, 0, .6, sill, "rgba(150,175,255,.4)"); }
      bx(g, x0 - 3, h - 117, w, 2.4, "#060a1c"); bx(g, x0 - 5, sill, w, 3.4, "#1c2a5c"); bx(g, x0 - 5, sill, w, .7, "#8a9ede"); bx(g, x0 - 5, sill + 3.4, w, 9, "#080e26");
      // floor
      q = g.createLinearGradient(0, fl, 0, h); q.addColorStop(0, "#1a2654"); q.addColorStop(1, "#070c20"); g.fillStyle = q; g.fillRect(0, fl, w, h - fl);
      for (let x = -w; x < w * 2; x += 13) ln(g, "rgba(4,7,22,.55)", .6, [f + (x - f) * .62, fl, f + (x - f) * 1.25, h]);
      l.O.forEach((x, i) => { g.save(); g.translate(x - 8, fl + 6); g.scale(1, .32); k.glow(g, 0, 0, 62, i % 2 ? "#5f92f0" : "#f0567f", .42); g.restore(); });
      // velvet curtain
      for (let x = -80; x < 80; x += .8) { const v = .5 + .5 * Math.sin(x * .72 + Math.sin(x * .17) * 1.6), a = Math.exp(-x * x / 3600); bx(g, f + x, 0, .9, h - 49, k.mix("#060b22", "#3a62bd", (.12 + .88 * v * v) * (.2 + .6 * a))); }
      q = g.createLinearGradient(0, 50, 0, h - 49); q.addColorStop(0, "rgba(4,7,26,.6)"); q.addColorStop(.6, "rgba(4,7,26,0)"); q.addColorStop(1, "rgba(4,7,26,.45)"); g.fillStyle = q; g.fillRect(f - 80, 0, 160, h - 49);
      // low stage
      g.fillStyle = "#1c2a5a"; g.beginPath(); g.moveTo(f - 79, h - 50); g.lineTo(f + 79, h - 50); g.lineTo(f + 86, h - 38); g.lineTo(f - 86, h - 38); g.fill(); el(g, f, h - 29.5, 92, 3, "rgba(3,5,16,.7)"); bx(g, f - 86, h - 38, 172, 8, "#0c1430"); for (let x = -78; x < 86; x += 12) { bx(g, f + x, h - 38, .6, 8, "#060a1c"); ln(g, "rgba(6,10,30,.5)", .5, [f + x * .92, h - 50, f + x, h - 38]); }
      g.save(); g.translate(f + 4, h - 43.5); g.scale(1, .13); k.glow(g, 0, 0, 80, "#cfe0ff", .95); g.restore(); bx(g, f - 86, h - 38.4, 172, .9, "rgba(170,195,255,.5)");
      q = g.createLinearGradient(f - 50, 30, f, h - 43); q.addColorStop(0, "rgba(180,208,255,.105)"); q.addColorStop(1, "rgba(180,208,255,.03)"); g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = q; [74, 68, 62, 56, 50].forEach((r) => { g.beginPath(); g.moveTo(f - 72 - r * .05, 0); g.lineTo(f - 66 + r * .05, 0); g.lineTo(f + 4 + r, h - 43); g.ellipse(f + 4, h - 43, r, r * .11, 0, 0, Math.PI); g.fill(); }); g.restore();
      // the player's stool
      const s = f - 52, y = h - 43; el(g, s + 5, y + .6, 12, 1.8, "rgba(3,5,16,.6)"); g.lineCap = "round"; ln(g, "#0b1129", 1.6, [s - 5, y - 26, s - 8, y], [s + 5, y - 26, s + 8, y], [s - 3, y - 26, s - 3.6, y - 2], [s + 3, y - 26, s + 3.6, y - 2], [s - 7, y - 9, s + 7, y - 9]); el(g, s, y - 26, 8.6, 2.2, "#0b1129"); el(g, s, y - 27.2, 8.6, 2, "#5b3a42"); ln(g, "rgba(200,216,255,.6)", .5, [s + 5.4, y - 24, s + 8.2, y - 1]);
      axe(g, k, l); amp(g, k, l);
      [[1.3, "#050817"], [.35, "rgba(190,208,255,.5)"]].forEach((c) => { g.strokeStyle = c[1]; g.lineWidth = c[0]; g.beginPath(); g.moveTo(f - 7, h - 50); g.bezierCurveTo(f + 4, h - 44, f - 8, h - 38.5, f - 28, h - 40.5); g.bezierCurveTo(f - 44, h - 43, f - 14, h - 45, f + 15, h - 42); g.stroke(); });
      q = g.createLinearGradient(0, 0, w, 0); q.addColorStop(0, "rgba(2,4,14,.6)"); q.addColorStop(.12, "rgba(2,4,14,0)"); q.addColorStop(.93, "rgba(2,4,14,0)"); q.addColorStop(1, "rgba(2,4,14,.5)"); g.fillStyle = q; g.fillRect(0, 0, w, h); g.restore(); },

    move(g, W, H, u, k, t, p) { const z = Math.max(1, g.canvas.width / W), key = W + "/" + H + "/" + z;
      if (!C || C.key != key) { const l = lay(W, H, u), mk = (a, b) => { const c = document.createElement("canvas"); c.width = Math.ceil(a); c.height = Math.ceil(b); return c; }, N = mk(W * z, 76 * u * z), S = mk(200, 80), a = N.getContext("2d"), b = S.getContext("2d"), R = k.rng(7); a.scale(u * z, u * z); a.translate(0, 76 - l.h); near(a, k, l); for (let i = 0; i < 26; i++) { const r = 14 + R() * 22; k.glow(b, r + R() * (200 - 2 * r), r + R() * (80 - 2 * r), r, "#a9c4ff", .22); } const M = mk(180, 80), d = M.getContext("2d"); for (let j = 0; j < 5; j++) { const o = R() * 6, y = 24 + j * 8; for (let i = 0; i < 45; i++) { const v = i / 45, e = Math.sin(v * Math.PI); k.glow(d, 14 + v * 152, y + Math.sin(v * 5 + o) * 11 * e + Math.sin(v * 11 + o * 2) * 4, 2.5 + 5 * (.5 + .5 * Math.sin(v * 7 + o)), "#c4d6ff", .28 * e); } } C = { key, l, N, S, M }; }
      const l = C.l, { w, h, f, x0, sill } = l, B = k.beat(t, 50), S = Math.sin; g.save(); g.scale(u, u);
      // street: neon hum, someone waiting under the lamp, rain
      g.save(); panes(g, l);
      l.O.forEach((x, i) => k.glow(g, x, h - 92, 34, i % 2 ? "#6fa8ff" : "#ff5a86", .2 + .12 * S(t * .9 + i * 2) + .04 * S(t * 5.3 + i)));
      const c = ((t / 17) % 1) * (w - x0 + 260) - 90; k.glow(g, x0 + c, sill - 13, 26, "#ffe3b0", .5); k.glow(g, x0 + c + 9, sill - 13, 12, "#fff2d6", .6);
      // comes with the first verse, waits under the lamp, goes on past the bar
      const end = w + 16 - f - 163, r1 = 1 - (p - .1) / .042, r2 = (p - .66) * 2000 / end, X = f + 163 - 92 * (1 - walk(1 - r1)) + end * (1 - walk(1 - r2)), sw = k.cl(r1 / .2, 0, 1) + (r2 > 0 ? k.cl(r2 * end / 20, 0, 1) : 0), ph = (X - f - 163) * .6, Y = sill - 5 - sw * .5 * Math.abs(Math.cos(ph)) + S(t * 1.1) * .15 * (1 - k.cl(sw, 0, 1)), G = sill - 5;
      if (X > x0 - 14 && X < w + 15) { g.fillStyle = "#050919"; el(g, X + .5, G + .2, 6, .9, "rgba(5,9,25,.6)"); bx(g, X - 1.6, G + .6, 3.6, 4, "rgba(5,9,25,.4)"); g.lineCap = "round"; [0, Math.PI].forEach((o, i) => { const q = S(ph + o) * 2.8 * sw, up = Math.max(0, Math.cos(ph + o)) * 1.1 * sw, F = X - q + (i ? 1.4 : -1.4) * (1 - sw * .8); ln(g, "#050919", 1.7, [X + (i ? .9 : -.9), Y - 7, F, G - .5 - up, F + 1, G - .4 - up]); });
      g.fillStyle = "#050919"; g.beginPath(); g.moveTo(X - 1.4, Y - 18.4); g.quadraticCurveTo(X - 4, Y - 17.6, X - 3.8, Y - 14); g.lineTo(X - 4.4 - sw * .5, Y - 5.4); g.lineTo(X + 4.4, Y - 5.4); g.lineTo(X + 3.4, Y - 13); g.quadraticCurveTo(X + 4, Y - 17.6, X + 1.4, Y - 18.4); g.fill(); el(g, X, Y - 20.2, 1.8, 2.2, "#050919");
      g.beginPath(); g.moveTo(X - 10, Y - 21.5); g.quadraticCurveTo(X - 7, Y - 30, X + 1, Y - 30.5); g.quadraticCurveTo(X + 9, Y - 30, X + 12, Y - 21.5); g.quadraticCurveTo(X + 1, Y - 25, X - 10, Y - 21.5); g.fill(); ln(g, "#050919", .7, [X + 1, Y - 30, X + 2.6, Y - 13]); ln(g, "rgba(255,216,150,.75)", .6, [X - 9.6, Y - 22.4, X - 6.6, Y - 27.4, X - 2, Y - 30]); }
      const m = l.n * 34, sp = w - x0; g.strokeStyle = "rgba(170,195,255,.24)"; g.lineWidth = .5; g.beginPath(); for (let i = 0; i < m; i++) { const y = ((i * .377 + t * (1.5 + i % 5 * .14)) % 1) * 100 + h - 150, x = x0 + (i * .6181 % 1) * sp; g.moveTo(x, y); g.lineTo(x - 1.3, y + 9); } g.stroke();
      g.strokeStyle = "rgba(214,226,255,.5)"; g.lineWidth = .65; g.lineCap = "round"; g.beginPath(); for (let i = 0; i < l.n * 17; i++) { const a = (i * .4142 + t * (.07 + i % 7 * .022)) % 1, y = h - 128 + (a + S(a * 25 + i) * .025) * 84, x = x0 + (i * .7549 % 1) * sp, L = 5 + i % 4 * 4; g.moveTo(x + S(y * .16 + i) * 1.1, y); g.lineTo(x + S((y - L * .5) * .16 + i) * 1.1, y - L * .5); g.lineTo(x + S((y - L) * .16 + i) * 1.1, y - L); } g.stroke();
      const dawn = k.ease((p - .7) / .3); if (dawn > 0) bx(g, x0, 0, sp, sill, k.col("#7f9ce0", dawn * .16)); g.restore();
      // valves breathe with the slow pulse
      const v = .3 + .2 * B.hit + .05 * S(t * 1.7); k.glow(g, f + 35, h - 82, 32, "#ff8a30", v); k.glow(g, f + 21, h - 75.5, 4, "#ff6a48", .5 + .4 * B.hit);
      ln(g, k.col("#fff4d8", .2 + .5 * B.hit), .4, [f - 17.4, h - 53, f - 15, h - 98]);
      // smoke and dust in the beam
      g.globalCompositeOperation = "lighter"; for (let i = 0; i < 5; i++) { const a = (i / 5 + t * .011) % 1; g.globalAlpha = .36 * S(a * Math.PI); g.drawImage(C.S, f - 130 + a * 110 + S(t * .13 + i * 2) * 10, h - 112 + i * 9 + S(t * .2 + i) * 5, 150, 46); }
      g.save(); beam(g, l, 66); g.clip(); for (let i = 0; i < 4; i++) { const a = (i / 4 + t * .016) % 1; g.save(); g.globalAlpha = .4 * S(a * Math.PI); g.translate(f - 62 + a * 84 + S(t * .15 + i * 2) * 6, h - 74 - a * 30 + i % 2 * 9); g.rotate(-.22 + S(t * .11 + i * 1.7) * .16); g.scale(1 + a * .25, .75 + .22 * S(t * .19 + i * 2.3)); g.drawImage(C.M, -90, -40, 180, 80); g.restore(); } g.restore();
      for (let i = 0; i < Math.ceil(w / 250); i++) { g.globalAlpha = .2 + .07 * S(t * .2 + i); g.drawImage(C.S, ((i * 250 + t * 4) % (w + 220)) - 215, h - 66 + S(t * .17 + i) * 4, 280, 40); } g.globalAlpha = 1;
      for (let i = 0; i < 18; i++) { const a = (i * .618 + t * .012) % 1, y = h - 108 + a * 62; bx(g, f - 45 + a * 45 + ((i * .37 % 1) - .5) * (30 + a * 60) + S(t * .4 + i) * 3, y, .8, .8, k.col("#e6efff", .55 * S(a * Math.PI) * (.6 + .4 * S(t + i)))); }
      g.globalCompositeOperation = "source-over"; g.drawImage(C.N, 0, h - 76, C.N.width / z / u, C.N.height / z / u);
      // candles burn down; only the table for two keeps its flame
      l.T.forEach((o, i) => { const L = 15 * (1 - Math.min(p, o.d) * o.r), x = o.x, y = o.y + .8, on = k.cl((o.d - p) / .02, 0, 1), s = S(t * 2.3 + i * 2) * .7 + S(t * 5.1 + i) * .35, F = 7 + S(t * 3.7 + i * 3) * .7, top = y - L;
        el(g, x, y, 2.6 + (15 - L) * .16, 1, "#c9a583"); bx(g, x - 1.9, top, 3.8, L, on ? "#f0c48e" : "#7d84ac"); bx(g, x + .7, top, 1.2, L, "rgba(70,40,70,.4)"); el(g, x, top, 1.9, .6, on ? "#ffe9b8" : "#98a0c6"); ln(g, "#1a1020", .5, [x, top, x, top - 1.5]);
        if (on) { k.glow(g, x, top - 3, o.two ? 46 : 36, "#ff9c40", (.44 + .05 * S(t * 4.3 + i * 2)) * on); g.save(); g.translate(x, y); g.scale(1, .16); k.glow(g, 0, 0, 30, "#ffb258", .45 * on); g.restore(); [[1.9, F, "#ffb347"], [1, F * .62, "#fff3cf"]].forEach((e) => { g.fillStyle = e[2]; g.beginPath(); g.moveTo(x, top - .4); g.bezierCurveTo(x - e[0] * 1.5, top - 1.6, x - e[0] * .5, top - e[1] * .6, x + s, top - .8 - e[1] * on); g.bezierCurveTo(x + e[0] * .6, top - e[1] * .6, x + e[0] * 1.5, top - 1.6, x, top - .4); g.fill(); }); }
        else { const a = k.cl(1 - (p - o.d) / .12, 0, 1) * .4; if (a > 0) { g.strokeStyle = k.col("#b9c8f4", a); g.lineWidth = .9; g.beginPath(); g.moveTo(x, top - 2); g.bezierCurveTo(x + S(t) * 3, top - 10, x - S(t * .8) * 5, top - 18, x + S(t * .7 + 1) * 6, top - 30); g.stroke(); } } });
      g.restore(); } };
}
{
  // all lengths are in units of u. One place, one night, a thousand years: p drives the ages, t only the breathing.
  let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const bump = (x, c, s) => Math.exp(-(x - c) * (x - c) / (s * s));
  const TW = 178, TH = 98, LX = 35, LY = -27.5;   // tree sprite size, and the bough end that carries the lantern
  const CL = [[-43, -42, 20, 11, 0], [-25, -55, 21, 11, 0], [2, -63, 22, 10, 0], [27, -55, 20, 11, 0], [47, -42, 18, 10, 0], [-8, -48, 24, 10, 1], [17, -44, 20, 8, 1], [-58, -34, 11, 6, 1], [60, -34, 10, 6, 1], [-32, -38, 15, 7, 1], [38, -47, 14, 7, 1], [-14, -58, 15, 7, 1]];
  const leaves = (g, r, c, dens) => {
    const [x, y, a, b] = c, dab = (n, col, ox, oy, sp, s) => { g.fillStyle = col; for (let i = 0; i < n; i++) { const e = r() * 6.283, d = Math.sqrt(r()) * sp, X = x + Math.cos(e) * a * d + ox, Y = y + Math.sin(e) * b * d + oy; g.beginPath(); g.ellipse(X, Y, s * (.7 + r() * .7), s * (.45 + r() * .4), r() * 3, 0, 7); g.fill(); } }, m = a * b * dens;
    dab(m * .5, "#10131f", 0, 1, 1.06, 2.5); dab(m * .5, "#1a2329", 0, 0, 1, 1.9); dab(m * .5, "#2a382f", a * .1, -b * .16, .88, 1.5); dab(m * .4, "#435139", a * .2, -b * .3, .72, 1.2); dab(m * .26, "#6d6d43", a * .3, -b * .42, .58, 1); dab(m * .12, "#a98a54", a * .4, -b * .5, .5, .8); };
  // crown that swells out from behind the first one, and the grey strands that hang from it when it is old
  const CROWN = [[-66, -42, 13, 8, 3], [-47, -56, 17, 10, 3], [-24, -68, 18, 9, 3], [14, -73, 19, 9, 3], [38, -64, 16, 9, 3], [59, -51, 14, 8, 3]];
  const HANG = [[-66, -35, 8], [-59, -31, 11], [-52, -33, 7], [-43, -36, 9], [-36, -34, 12], [-28, -35, 7], [48, -35, 6], [55, -33, 10], [61, -31, 12], [67, -31, 7]];
  const slope = (x) => 22 * (1 - Math.exp(-x * x / 3844));
  // trunk and boughs, drawn for one age a (0 young, 1 ancient): it thickens, roots spread, bark twists, moss comes
  const wood = (g, k, a) => {
    const r = k.rng(77), T = 4.9 + 4.7 * a, top = 5 + 2.2 * a, th = .8 + .62 * a, DK = "#171520";
    const limb = (p, a, b, c) => { g.strokeStyle = c; g.lineCap = "round"; let X = p[0], Y = p[1]; for (let i = 1; i <= 16; i++) { const f = i / 16, e = 1 - f, x = e * e * p[0] + 2 * e * f * p[2] + f * f * p[4], y = e * e * p[1] + 2 * e * f * p[3] + f * f * p[5]; g.lineWidth = a + (b - a) * f; g.beginPath(); g.moveTo(X, Y); g.lineTo(x, y); g.stroke(); X = x; Y = y; } };
    const B = [[-2, -20, -14, -32, -44, -40, 5, 1], [-1, -22, -10, -40, -24, -56, 5, 1], [0, -22, 3, -42, 2, -62, 5, 1], [1, -22, 13, -38, 27, -54, 5, 1], [2, -20, 20, -34, 47, -40, 4.6, 1], [3, -19, 16, -30, LX + 7, LY - 1.6, 4, 1.5], [-22, -36, -34, -34, -56, -34, 2, .7], [30, -36, 44, -34, 60, -34, 2, .7]];
    const reach = 11 + 12 * a, RT = [[-1, 1], [-.62, .7], [.66, .75], [1, 1.08]].map((c) => { const x = c[0] * reach * (c[1] > .9 ? 1 : .8); return [c[0] * T * .55, -5 - 3 * a, c[0] * T * 1.15, -.5, x * 1.1, slope(x * 1.1) + (c[1] < .9 ? 1.8 : .4), 2.6 + 2.4 * a, .6]; });
    g.fillStyle = DK; g.beginPath(); g.moveTo(-T * 1.9, 1.4); g.quadraticCurveTo(-T * 1.12, -2, -T, -10); g.quadraticCurveTo(-T * .84, -18, -top, -28); g.lineTo(top, -28); g.quadraticCurveTo(T * .74, -17, T, -8); g.quadraticCurveTo(T * 1.15, -2, T * 2, 1.7); g.quadraticCurveTo(T, 1.2, T * .7, 2.8); g.quadraticCurveTo(0, .8, -T * .7, 2.6); g.quadraticCurveTo(-T, .9, -T * 1.9, 1.4); g.fill();
    RT.forEach((b) => limb(b, b[6], b[7], DK)); B.forEach((b) => limb(b, b[6] * th, b[7], DK));
    // an old broken bough and two burls
    const st = [-T * .7, -15, -T - 3 * a, -17, -T - 7 * a, -20 - 2 * a]; limb(st, 1 + 2.2 * a, .5 + .9 * a, DK); g.fillStyle = DK; [[-T * .93, -9, 2.1], [T * .82, -15.5, 1.9]].forEach((c) => { g.beginPath(); g.ellipse(c[0], c[1], c[2] * a + .1, c[2] * 1.25 * a + .1, 0, 0, 7); g.fill(); });
    g.save(); g.translate(.7, -.5); B.forEach((b) => limb(b, b[6] * th * .42, .4, "#4b3a38")); g.restore(); g.save(); g.translate(.5, -.5 - .4 * a); RT.forEach((b, i) => limb(b, b[6] * .4, .3, i > 1 ? "#8a5f42" : "#3a2f36")); limb(st, .4 + .7 * a, .3, "#3d3238"); g.restore();
    limb([4, -20.3, 16, -30.7, LX + 6, LY - 2.2], .9, .5, "#a06c45");
    for (let i = 0; i < 12; i++) { const f = -.86 + i * .156, m = k.cl(f * .62 + .42, 0, 1), tw = Math.sin(i * 1.9) * 1.5 * a, sh = r(); g.strokeStyle = i % 3 === 1 ? "#100e19" : k.mix(m < .5 ? "#2a2430" : "#5b423b", m < .5 ? "#5b423b" : "#c98a56", m < .5 ? m * 2 : m * 2 - 1); g.lineWidth = (.4 + sh * .35) * (1 + .6 * a); g.beginPath(); g.moveTo(f * T * 1.5, 1 - Math.abs(f) * .4); g.bezierCurveTo(f * T * 1.02 + tw, -5, f * T * .8 - tw, -14, f * top * .9, -23 - sh * 4); g.stroke(); }
    const hx = -1.4 - .5 * a, hy = -11.5, hw = 1.1 + 1 * a, hh = 2 + 1.7 * a; g.fillStyle = "#8a5f42"; g.beginPath(); g.ellipse(hx + .45, hy, hw + .35, hh + .35, .1, 0, 7); g.fill(); g.fillStyle = "#0e0d17"; g.beginPath(); g.ellipse(hx, hy, hw, hh, .1, 0, 7); g.fill();
    for (let i = 0; i < 95; i++) { const v = r(), e = r(), z = r(), c = r(); let x, y; if (v < .5) { y = -2 - e * 22; x = -T * (.98 - z * z * .9); } else if (v < .75) { const b = B[Math.floor(e * 6)], f = .1 + z * .5, q = 1 - f; x = q * q * b[0] + 2 * q * f * b[2] + f * f * b[4]; y = q * q * b[1] + 2 * q * f * b[3] + f * f * b[5] - b[6] * th * (.5 - f * .35); } else { const b = RT[Math.floor(e * 4)], f = .3 + z * .6, q = 1 - f; x = q * q * b[0] + 2 * q * f * b[2] + f * f * b[4]; y = q * q * b[1] + 2 * q * f * b[3] + f * f * b[5] - 1; } g.globalAlpha = k.cl(a * 1.5 - c * .7, 0, 1) * .8; g.fillStyle = c < .45 ? "#2f3d2c" : c < .8 ? "#53633a" : "#80834c"; g.beginPath(); g.ellipse(x, y, .5 + c * .7, .35 + e * .4, 0, 0, 7); g.fill(); } g.globalAlpha = 1;
    // grass over its feet
    for (let i = 0; i < 46; i++) { const x = (r() * 2 - 1) * (reach + 3), y = slope(x) + 2.6 + r() * 1.6, d = r() * 1.6 - .6; g.strokeStyle = i % 3 ? "#2c3529" : x > 0 ? "#a08a4c" : "#616540"; g.lineWidth = .5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + d, y - 2 - r() * 2.4); g.stroke(); } };
  // buildings, foot at 0,0. type, width, height
  const STONE = ["#2c2740", "#57465a", "#a97a58"];
  const lit = (g, k, w, h, r, d) => { g.globalCompositeOperation = "source-atop"; const q = g.createLinearGradient(-w / 2, 0, w / 2, 0); q.addColorStop(0, STONE[0]); q.addColorStop(.55, k.mix(STONE[0], STONE[1], .8)); q.addColorStop(.86, STONE[1]); q.addColorStop(1, STONE[2]); g.globalAlpha = .82; g.fillStyle = q; g.fillRect(-w, -h - 20, w * 2, h + 24); g.globalAlpha = 1;
    for (let i = 0; i < w * h * .16; i++) { g.fillStyle = r() < .5 ? "#1d1a30" : "#c49468"; g.globalAlpha = .08 + r() * .14; g.fillRect((r() - .5) * w, -Math.floor(r() * h / 1.7) * 1.7, 1.2 + r() * 1.6, .7); } g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; };
  const build1 = (g, k, b, r) => {
    const { ty, bw: w, bh: h } = b; g.fillStyle = STONE[1];
    if (ty === "wall") { g.fillRect(-w / 2, -h, w, h + 2); for (let x = -w / 2; x < w / 2 - 1; x += 3.4) g.fillRect(x, -h - 1.7, 2, 2); lit(g, k, w, h, r); g.fillStyle = "#1b182c"; g.globalAlpha = .4; g.fillRect(-w / 2, -h + 1.2, w, .6); g.globalAlpha = .7; g.fillStyle = "#c08d61"; g.fillRect(-w / 2, -h, w, .4); g.globalAlpha = 1; if (b.gate) { g.fillStyle = "#0f0d1a"; g.beginPath(); g.arc(0, -4, 2.6, 3.14, 6.29); g.lineTo(2.6, 2); g.lineTo(-2.6, 2); g.fill(); } return; }
    g.fillRect(-w / 2, -h, w, h + 2);
    if (ty === "tower" || ty === "turret") { g.fillRect(-w / 2 - 1, -h, w + 2, 3); for (let x = -w / 2 - 1; x < w / 2 + .5; x += 2.6) g.fillRect(x, -h - 1.6, 1.5, 2); if (ty === "tower") { g.beginPath(); g.moveTo(-w / 2 - 1, 2); g.lineTo(-w / 2, -9); g.lineTo(w / 2, -9); g.lineTo(w / 2 + 1, 2); g.fill(); } }
    lit(g, k, w + 2, h, r);
    const roof = (c) => { const q = g.createLinearGradient(-w / 2, 0, w / 2, 0); q.addColorStop(0, c[0]); q.addColorStop(.6, c[1]); q.addColorStop(1, c[2]); g.fillStyle = q; };
    if (ty === "tower") { roof(["#231d35", "#5a3a3c", "#b06a40"]); g.beginPath(); g.moveTo(-w / 2 + .6, -h - .4); g.quadraticCurveTo(-1, -h - 5, 0, -h - 11); g.quadraticCurveTo(1, -h - 5, w / 2 - .6, -h - .4); g.fill(); g.fillStyle = "#1b182c"; g.globalAlpha = .5; g.fillRect(-w / 2, -h + 3, w, .6); g.fillRect(-w / 2, -h * .5, w, .5); g.globalAlpha = 1; }
    if (ty === "dome") { g.fillStyle = "#4c3f55"; g.fillRect(-w * .36, -h - 2.6, w * .72, 3); roof(["#2a3040", "#5f6a58", "#d09a5c"]); const R = w * .36; g.beginPath(); g.moveTo(-R, -h - 2.4); g.bezierCurveTo(-R * 1.12, -h - 2.4 - R * .8, -R * .3, -h - 2.4 - R * 1.1, 0, -h - 2.4 - R * 1.4); g.bezierCurveTo(R * .3, -h - 2.4 - R * 1.1, R * 1.12, -h - 2.4 - R * .8, R, -h - 2.4); g.fill(); g.strokeStyle = "#231f35"; g.lineWidth = .35; g.globalAlpha = .55; for (const s of [-.6, -.2, .25, .62]) { g.beginPath(); g.moveTo(R * s, -h - 2.6); g.quadraticCurveTo(R * s * 1.05, -h - 2.4 - R * .8, 0, -h - 2.4 - R * 1.35); g.stroke(); } g.globalAlpha = 1; g.fillStyle = "#e0ab6a"; g.fillRect(-.3, -h - 5 - R * 1.4, .6, 3); g.fillStyle = "#c08d61"; g.fillRect(-w / 2, -h, w, .5); }
    if (ty === "house") { roof(["#241d33", "#4c3339", "#93583c"]); const o = w * .14, v = w * .42; g.beginPath(); g.moveTo(-w / 2 - .8, -h + .4); g.lineTo(-w / 2 + o, -h - v); g.lineTo(w / 2 - o, -h - v); g.lineTo(w / 2 + .8, -h + .4); g.fill(); g.fillStyle = "#c8875a"; g.globalAlpha = .7; g.fillRect(-w / 2 + o, -h - v, w - 2 * o, .4); g.globalAlpha = 1; g.fillStyle = "#3a2f40"; g.fillRect(w * .16, -h - v - 1.8, 1.5, 3); }
    b.win.forEach((n) => { g.fillStyle = "#14111f"; g.fillRect(n[0] - .7, n[1], 1.4, n[2]); g.beginPath(); g.arc(n[0], n[1], .7, 3.14, 6.29); g.fill(); }); };
  const windows = (b, r) => { const { ty, bw: w, bh: h } = b, o = []; if (ty === "wall" || ty === "turret") return ty === "turret" ? [[0, -h * .6, 2]] : o; if (ty === "tower") return [[0, -h + 6, 2.6], [-1.6, -h * .62, 2], [1.6, -h * .4, 2], [-1, -h * .22, 2]]; for (let y = -h + 3.2; y < -3; y += 4.4) for (let x = -w / 2 + 2.2; x < w / 2 - 1; x += 3.1) if (r() < .72) o.push([x, y, 1.9]); return o; };
  const world = (s, k) => {
    const { w, h, hy, q, cx, tc } = s, r = k.rng(41);
    s.fb = (x) => hy - 7 * bump(x, tc, 80) - (w > 500 ? 5 * bump(x, tc + 235, 60) + 5 * bump(x, cx - 175, 50) : 0) - Math.sin(x * .05) * .5;
    s.nr = (x) => h - 21 - 22 * bump(x, cx, 62) - 5 * bump(x, cx - 90, 70) - (w > 500 ? 9 * bump(x, w - 20, 130) + 4 * bump(x, 60, 90) : 6 * bump(x, w + 6, 50)) + Math.sin(x * .06) * .7;
    s.far = make(w, h, q, (g) => {
      [["#2b2a50", 25, .012, 1], ["#221f40", 15, .021, 4]].forEach((c, j) => { const e = g.createLinearGradient(0, hy - 34, 0, hy); e.addColorStop(0, c[0]); e.addColorStop(1, j ? "#33294a" : "#4d3d5c"); g.fillStyle = e; g.beginPath(); g.moveTo(-2, hy + 4); for (let x = -2; x <= w + 3; x += 2) g.lineTo(x, hy - c[1] * (.62 + .3 * Math.sin((x - cx) * c[2] + c[3]) + .13 * Math.sin((x - cx) * c[2] * 2.7 + c[3] * 2)) - Math.abs(Math.sin(x * .31 + Math.sin(x * .13) * 2)) * (j ? 1.3 : .5)); g.lineTo(w + 3, hy + 4); g.fill(); });
      // river
      let e = g.createLinearGradient(0, hy, 0, h - 8); e.addColorStop(0, "#6b4f5c"); e.addColorStop(.18, "#41375a"); e.addColorStop(.6, "#231f43"); e.addColorStop(1, "#141230"); g.fillStyle = e; g.fillRect(0, hy + 1, w, h - hy);
      for (let i = 0; i < w * .8; i++) { const v = Math.pow(r(), 1.4); g.globalAlpha = .08 + r() * .16; g.fillStyle = r() < .5 ? "#b59a96" : "#0f0d24"; g.fillRect(r() * w, hy + 5 + v * 36, 3 + r() * 14 * (.4 + v), .4 + v * .4); } g.globalAlpha = 1;
      // far bank with its small woods
      e = g.createLinearGradient(0, hy - 9, 0, hy + 4); e.addColorStop(0, "#47453f"); e.addColorStop(.5, "#2c2c35"); e.addColorStop(1, "#141426"); g.fillStyle = e; g.beginPath(); g.moveTo(-2, hy + 4); for (let x = -2; x <= w + 3; x += 3) g.lineTo(x, s.fb(x)); g.lineTo(w + 3, hy + 3.4); for (let x = w; x >= -2; x -= 9) g.lineTo(x, hy + 3.4 + Math.sin(x * .09) * .5); g.fill();
      for (let x = 0; x < w; x += 2.6) { if (Math.abs(x - tc) < 96 || (w > 500 && (Math.abs(x - tc - 235) < 52 || Math.abs(x - cx + 175) < 46))) continue; const n = Math.sin(x * .045) + Math.sin(x * .11 + 2) * .6; if (n < -.5) continue; const a = (2.2 + (n + .5) * 1.7 + r() * 1.6) * k.cl((Math.abs(x - tc) - 86) / 34, .3, 1), y = s.fb(x); g.fillStyle = "#17172a"; g.beginPath(); g.ellipse(x, y - a * .7, a * .75, a, 0, 0, 7); g.fill(); g.fillStyle = "#4a4a3e"; g.globalAlpha = .5; g.beginPath(); g.ellipse(x + a * .25, y - a * 1.05, a * .4, a * .42, 0, 0, 7); g.fill(); g.globalAlpha = 1; }
      for (let i = 0; i < w * .9; i++) { const x = r() * w; g.fillStyle = r() < .5 ? "#77694c" : "#181a26"; g.globalAlpha = .4; g.fillRect(x, s.fb(x) + r() * r() * 7, 1.6, .6); } g.globalAlpha = .45; g.fillStyle = "#c79a78"; for (let x = 0; x < w; x += 7) if (r() < .7) g.fillRect(x, hy + 4 + r(), 3 + r() * 6, .45); g.globalAlpha = 1; });
    s.near = make(w, h, q, (g) => {
      const e = g.createLinearGradient(0, h - 44, 0, h - 4); e.addColorStop(0, "#4b5138"); e.addColorStop(.3, "#30392f"); e.addColorStop(.7, "#1a2028"); e.addColorStop(1, "#0c0d18"); g.fillStyle = e; g.beginPath(); g.moveTo(-2, h + 2); for (let x = -2; x <= w + 3; x += 2) g.lineTo(x, s.nr(x)); g.lineTo(w + 3, h + 2); g.fill();
      for (let i = 0; i < w * 6; i++) { const x = r() * w, d = Math.pow(r(), 1.3) * 34, y = s.nr(x) + d; if (y > h) continue; const sl = (s.nr(x + 2) - s.nr(x - 2)) / 4, br = sl > .03 ? .6 : .3; g.strokeStyle = r() < br ? (d < 9 ? "#83794c" : "#4c5439") : "#12161f"; g.globalAlpha = .22 + r() * .4; g.lineWidth = .5; g.beginPath(); g.moveTo(x, y + .6); g.lineTo(x + r() * 1.8 - .4, y - 1.6 - r() * 2.2); g.stroke(); } g.globalAlpha = 1;
      // a few old stones, reeds by the water
      [[-34, 13, 4], [41, 9, 3], [48, 11.5, 2], [-60, 15, 3], [92, 7, 3.4], [w > 500 ? 330 : 176, 7, 4]].forEach((c) => { const x = cx + c[0], y = s.nr(x) + c[1]; g.fillStyle = "#0b0c16"; g.globalAlpha = .5; g.beginPath(); g.ellipse(x - 1, y + .4, c[2] * 1.5, 1.2, 0, 0, 7); g.fill(); g.globalAlpha = 1; g.fillStyle = "#2c2a3a"; g.beginPath(); g.ellipse(x, y, c[2], c[2] * .62, 0, 3.14, 6.29); g.fill(); g.fillStyle = "#8f7257"; g.beginPath(); g.ellipse(x + c[2] * .28, y - c[2] * .2, c[2] * .58, c[2] * .36, .3, 3.3, 6.2); g.fill(); g.fillStyle = "#4c5638"; g.fillRect(x - c[2] * .7, y - .6, c[2] * 1.2, .8); });
      for (let i = 0; i < w / 5; i++) { const n = Math.floor(r() * w / 95), x = cx + 82 + n * 95 + (r() - .5) * 22, y = s.nr(x) + 2, a = 5 + r() * 9; g.strokeStyle = r() < .4 ? "#5c5a40" : "#141722"; g.lineWidth = .7; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + .4, y - a * .6, x + 1 + r() * 3, y - a); g.stroke(); if (r() < .4) { g.fillStyle = "#6b4a34"; g.fillRect(x + .9, y - a - .5, 1.1, 3); } } }); };
  const make2 = (W, H, u, k, z) => {
    const w = W / u, h = H / u, q = u * z, cx = w * .3, s = S = { key: W + "/" + H + "/" + u, z, wa: -1, w, h, q, cx, hy: h - 58, tc: cx + 138, px: cx + 83, py: h - 103, tp: -1 }, r = k.rng(12), hy = s.hy, tc = s.tc, wide = w > 500;
    world(s, k); s.cy = s.nr(cx) + 2;
    s.sky = (g) => { k.sky(g, w, h, [[0, "#0d0d26"], [(h - 118) / h, "#14143a"], [(hy - 26) / h, "#2a2858"], [(hy - 8) / h, "#54446a"], [hy / h, "#7b5b68"], [1, "#7b5b68"]]); };
    const warm = (g, x, y, a) => { g.globalCompositeOperation = "source-atop"; k.glow(g, x, y, 30, "#ff9a48", a, false); g.globalCompositeOperation = "source-over"; };
    const tr = (f) => make(TW, TH, q, (g) => { g.translate(TW / 2, TH - 8); f(g); warm(g, LX, LY + 9, .75); });
    s.tree = [tr((g) => CL.forEach((c) => c[4] || leaves(g, r, c, 1.1))), make(TW, TH, q, () => {}), tr((g) => CL.forEach((c) => c[4] && leaves(g, r, c, 1))), tr((g) => CROWN.forEach((c) => leaves(g, r, c, 1.1)))];
    s.sap = make(26, 28, q, (g) => { g.translate(13, 26); g.fillStyle = "#1a1722"; g.fillRect(-.8, -12, 1.6, 13); g.fillRect(-3, -9, 3, .8); [[-5, -11, 6, 3.6], [4.5, -13, 7, 4], [-1, -17, 7, 4], [2, -21, 4.5, 3]].forEach((c) => leaves(g, r, c, 1.5)); });
    // town: back row first. t0 when it rises, t1 when it starts to fall, keep: how much of it stays
    const B = s.B = [], add = (ty, x, bw, bh, t0, t1, keep, o) => B.push(Object.assign({ ty, x, bw, bh, t0, t1, keep }, o));
    add("dome", tc - 34, 25, 20, .3, .63, .72); add("tower", tc + 8, 10.5, 41, .1, .6, .6); add("dome", tc + 43, 17, 14, .34, .6, .6); add("house", tc - 60, 13, 12, .29, .57, .55); add("house", tc - 12, 13, 16, .32, .58, .5); add("house", tc + 25, 12, 15, .3, .61, .62); add("house", tc + 62, 14, 11, .36, .56, .5);
    add("house", tc - 47, 14, 9, .33, .6, .5); add("house", tc - 21, 12, 10, .27, .57, .6); add("house", tc - 3, 11, 9, .35, .62, .5); add("house", tc + 17, 13, 9, .29, .56, .5); add("house", tc + 33, 11, 10, .37, .6, .6); add("house", tc + 52, 12, 8, .31, .59, .5);
    for (let i = 0; i < 6; i++) add("wall", tc - 62.5 + i * 25, 25.4, 5.6, .27 + i * .012, .58 + ((i * 5) % 6) * .012, [.8, .45, .9, .6, .35, .75][i], { dy: 3, gate: i === 2 }); [-75, -37.5, 0, 37.5, 75].forEach((x, i) => add("turret", tc + x, 7, 10.5, .25 + i * .014, .6 + (i * 3 % 5) * .012, [.85, .6, .95, .5, .8][i], { dy: 3.4 }));
    if (wide) { const v = (c, d) => { if (d) { add("dome", c + 6, 16, 15, .35, .6, .66); add("tower", c - 14, 7, 23, .31, .62, .62); } else add("tower", c + 15, 7.5, 18, .3, .62, .62); (d ? [-34, -23, -3, 19, 30] : [-27, -13, 2, 27]).forEach((x, i) => add("house", c + x, 11 + i % 2 * 2, 8 + i * 3 % 5, .31 + d + i * .012, .57 + i * .012, .45 + i % 3 * .12)); }; v(tc + 235, .02); v(cx - 175, 0); }
    const PH = 66; s.PH = PH;
    B.forEach((b, n) => { const rr = k.rng(200 + n), pw = b.bw + 8; b.win = windows(b, rr); b.pw = pw; b.y = s.fb(b.x) + 1.5 + (b.dy || 0); const sh = b.sh = b.bh + 24;
      b.a = make(pw, sh, q, (g) => { g.translate(pw / 2, sh - 3); build1(g, k, b, rr); });
      b.r = make(pw, sh, q, (g) => { g.drawImage(b.a, 0, 0, pw, sh); g.translate(pw / 2, sh - 3); const top = [], N = Math.ceil(pw / 1.3), hi = rr() < .5 ? 1 : -1; let j = 0; for (let i = 0; i <= N; i++) { const f = i / N - .5; if (i % 3 === 0 || rr() < .25) j = (rr() - .5) * .26; top.push([f * pw, -b.bh * k.cl(b.keep * (1 + hi * f * 1.1) + j, .15, .97)]); }
        const line = () => top.forEach((c, i) => { if (i) g.lineTo(c[0], top[i - 1][1]); g.lineTo(c[0], c[1]); });
        g.globalCompositeOperation = "destination-out"; g.beginPath(); g.moveTo(-pw, -sh - 5); g.lineTo(-pw, top[0][1]); line(); g.lineTo(pw, top[N][1]); g.lineTo(pw, -sh - 5); g.fill();
        b.win.forEach((c, i) => { if (i % 3 !== 1) { g.fillRect(c[0] - .8, c[1] - .4, 1.6, c[2] + .5); } }); if (b.bw > 15 && b.ty === "dome") for (const x of [-.28, .02, .3]) { g.beginPath(); g.arc(x * b.bw, -b.bh * .32, 1.9, 3.14, 6.29); g.lineTo(x * b.bw + 1.9, -1); g.lineTo(x * b.bw - 1.9, -1); g.fill(); }
        g.globalCompositeOperation = "source-atop"; const e = g.createLinearGradient(0, -b.bh * b.keep, 0, 2); e.addColorStop(0, "rgba(30,26,46,.12)"); e.addColorStop(1, "rgba(24,32,34,.7)"); g.fillStyle = e; g.fillRect(-pw, -sh, 2 * pw, sh + 5); g.strokeStyle = "#b99d80"; g.globalAlpha = .55; g.lineWidth = .9; g.beginPath(); line(); g.stroke(); g.globalAlpha = 1;
        for (let i = 0; i < pw * .55; i++) { const c = top[Math.floor(rr() * N)]; g.fillStyle = rr() < .6 ? "#46523a" : "#77754c"; g.globalAlpha = .35 + rr() * .4; g.beginPath(); g.ellipse(c[0] + rr(), c[1] + rr() * rr() * 5, 1.1, .4 + rr() * .6, 0, 0, 7); g.fill(); } g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
        g.lineWidth = .45; for (let i = 0; i < b.bw * .35; i++) { const j = Math.floor(rr() * N), c = top[j], x = c[0] + 1; if (Math.abs(x) > b.bw / 2) continue; g.strokeStyle = rr() < .5 ? "#7d8050" : "#465038"; g.beginPath(); g.moveTo(x, c[1] + .4); g.lineTo(x + rr() * 1.6 - .5, c[1] - 1 - rr() * 1.8); g.stroke(); }
        for (let i = 0; i < b.bw * .5; i++) { const x = (rr() - .5) * pw * .95, a = .6 + rr() * 1.1; g.fillStyle = rr() < .5 ? "#3a3546" : "#6e5a50"; g.fillRect(x, 1.4 - a, a * 1.5, a); } });
      b.l = b.win.length ? make(pw, sh, q, (g) => { g.translate(pw / 2, sh - 3); b.win.forEach((c) => { k.glow(g, c[0], c[1] + .8, 4, "#ff8a3c", .55, false); g.fillStyle = rr() < .4 ? "#ffdf9a" : "#ffb45c"; g.fillRect(c[0] - .65, c[1] - .3, 1.3, c[2]); }); }) : null; });
    s.saps = [[-68, .62, .74], [-15, .62, .72], [27, .42, .78], [60, .72, .75], [88, .55, .79]].map((c) => [tc + c[0], c[1], c[2]]); if (wide) [[tc + 214, .7, .76], [tc + 262, .55, .73], [cx - 188, .6, .75], [cx - 141, .5, .78]].forEach((c) => s.saps.push(c));
    s.town = make(w, PH, q, () => {}); s.tg = s.town.getContext("2d");
    // stars: rings round the still point
    // far rings are flattened, as a wide lens would draw them, so they still curve at the edges
    const R = Math.max(s.px, w - s.px) + 40; s.st = []; for (let d = 5; d < R; d += 1.7 + r() * 1.5) { const f = k.cl((d - 180) / 300, 0, 1), L = Math.min(.95, 62 / d) * (1 + f * .45), n = Math.ceil(6.283 / (Math.min(.95, 62 / d) * (2.1 + f * .1))), o = r() * 6.3, e = d < 110 ? d : 110 + 230 * (1 - Math.exp((110 - d) / 230)); for (let i = 0; i < n; i++) s.st.push([d, o + (i + r() * .6) * 6.283 / n, L * (.55 + r() * .6), r() < .13 * Math.min(1, 230 / d) ? 2 : r() < .5 * Math.min(1, 320 / d) ? 1 : 0, e]); }
    s.gl = []; for (let i = 0; i < w / 6; i++) { const v = Math.pow(r(), 1.2); s.gl.push([r() * w, hy + 6 + v * 26, 3 + r() * 9, r() * 6.3, .5 + r() * .9]); }
    s.fly = []; for (let i = 0; i < 15 + w / 40; i++) s.fly.push([i < 13 ? cx + (r() - .4) * 130 : r() * w, 3 + r() * 15, r() * 6.3, .3 + r() * .5]);
    s.gr = []; for (let i = 0; i < 74; i++) { const e = r() + r() - 1, sd = i % 2; s.gr.push([sd ? w - 2 + e * 34 : 2 + e * 34, (1 - Math.abs(e) * .6) * (12 + r() * 17), (r() - .5) * 9, r() * 6.3, i % 3 ? 0 : 1]); }
    return s; };
  // redraw the town only when p has moved a hair: smooth, and cheap
  const ages = (s, k, p) => { const Q = Math.round(p * 4000) / 4000; if (s.tp === Q) return; s.tp = Q; const g = s.tg, y0 = s.hy + 9 - s.PH; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, s.town.width, s.town.height); g.setTransform(s.q, 0, 0, s.q, 0, -y0 * s.q);
    s.B.forEach((b) => { const f = k.ease((Q - b.t0) / (b.ty === "tower" ? .17 : .1)), c = k.ease((Q - b.t1) / .2); if (f <= 0) return; const x = b.x - b.pw / 2, y = b.y - b.sh + 3, put = (im, a, cut) => { if (a <= 0 || cut >= 1) return; const v = 1 - cut; g.globalAlpha = a; g.drawImage(im, 0, im.height * cut, im.width, im.height * v, x, y + b.sh * cut, b.pw, b.sh * v); g.globalAlpha = 1; };
      g.fillStyle = "#0d0c1a"; g.globalAlpha = .4 * f; g.beginPath(); g.ellipse(b.x - 1, b.y + .6, b.bw * .58, 1.5, 0, 0, 7); g.fill(); g.globalAlpha = 1;
      const full = b.bh + 14, cut = 1 - (3 + full * f) / b.sh;
      if (c > 0) put(b.r, k.cl(c * 5, 0, 1), 0); put(b.a, 1 - k.ease((c - .15) / .8), Math.max(cut, 1 - (3 + full * (1 - c * (1 - b.keep) * .8)) / b.sh));
      const sc = Math.sin(Math.PI * f); if (sc > .02 && b.ty !== "wall") { const top = b.y - full * f, W2 = b.bw / 2 + 1.6; g.strokeStyle = k.col("#a87a50", sc * .85); g.lineWidth = .5; g.beginPath(); for (const d of [-W2, 0, W2]) { g.moveTo(b.x + d, b.y); g.lineTo(b.x + d, Math.max(top - 3, b.y - b.bh - 3)); } for (let j = 4; j < full * f && j < b.bh + 2; j += 5) { g.moveTo(b.x - W2 - .8, b.y - j); g.lineTo(b.x + W2 + .8, b.y - j); } g.stroke(); }
      if (b.l) { const a = k.ease((Q - b.t0 - .1) / .07) * (1 - k.ease((Q - b.t1 + .03) / .1)); put(b.l, a, 0); } });
    s.saps.forEach((c) => { const f = k.ease((Q - c[2]) / .17) * c[1]; if (f > .01) g.drawImage(s.sap, c[0] - 13 * f, s.fb(c[0]) + 3 - 26 * f, 26 * f, 28 * f); }); };
  // the living wood is redrawn only when it has aged a hair
  const grow = (s, k, p) => { const Q = Math.round(p * 900) / 900; if (s.wa === Q) return; s.wa = Q; const c = s.tree[1], g = c.getContext("2d"); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.setTransform(s.q, 0, 0, s.q, TW / 2 * s.q, (TH - 8) * s.q); wood(g, k, k.ease(Q * .92 + .04)); g.globalCompositeOperation = "source-atop"; k.glow(g, LX, LY + 9, 32, "#ff9a48", .6, false); g.globalCompositeOperation = "source-over"; };
  const mod = (x, n) => (x % n + n) % n;
  const zoom = (g, u) => { const m = g.getTransform(); return Math.max(1, Math.min(u > 1.2 ? 2.2 : 3, Math.hypot(m.a, m.b) || 1)); };
  const lantern = (g, k, x, y, s, t) => { const a = Math.sin(t * .85) * .09 + Math.sin(t * 1.9) * .02, L = 4.6 + 3.2 * s, z = .62 + .38 * s; g.save(); g.translate(x, y); g.strokeStyle = "#d09a62"; g.lineWidth = .6; g.beginPath(); g.ellipse(0, -1.6 * s, .8, 1.5 * s + .3, 0, 0, 7); g.stroke(); g.rotate(a); g.strokeStyle = "#1c1418"; g.lineWidth = 1; g.beginPath(); g.moveTo(0, -.4); g.lineTo(0, L); g.stroke(); g.strokeStyle = "#c98f58"; g.lineWidth = .45; g.stroke(); g.translate(0, L); g.scale(z, z); g.fillStyle = "#ffb95e"; g.fillRect(-2, 1.6, 4, 5); g.fillStyle = "#fff3c8"; g.beginPath(); g.ellipse(0, 4.6, .95, 1.8 + Math.sin(t * 5) * .15, 0, 0, 7); g.fill(); g.fillStyle = "#3b2622"; g.beginPath(); g.moveTo(-3, 1.8); g.lineTo(-1, 0); g.lineTo(1, 0); g.lineTo(3, 1.8); g.fill(); g.fillRect(-2.7, 6.4, 5.4, 1.1); g.fillRect(-2.4, 1.6, .55, 5); g.fillRect(1.85, 1.6, .55, 5); g.restore(); return [x - Math.sin(a) * (L + 4 * z), y + Math.cos(a) * (L + 4 * z)]; };
  SC["thousand-years"] = { cd: "sting-brand-new-day", song: /^a thousand years/i,
    back(g, W, H, u, k) { const z = zoom(g, u), s = S && S.key === W + "/" + H + "/" + u && S.z >= z ? S : make2(W, H, u, k, z); g.save(); g.scale(u, u); s.sky(g); g.drawImage(s.far, 0, 0, s.w, s.h); g.drawImage(s.near, 0, 0, s.w, s.h); g.restore(); },
    move(g, W, H, u, k, t, p) {
      p = k.cl(p || 0, 0, 1); const zz = zoom(g, u), s = S && S.key === W + "/" + H + "/" + u && S.z >= zz ? S : make2(W, H, u, k, zz), { w, h, hy, cx, cy, tc, px, py } = s, life = k.ease((p - .27) / .17) * (1 - k.ease((p - .55) / .18)), old = k.ease((p - .62) / .28), camp = 1 - k.ease((p - .1) / .13), wy = hy + 3.6;
      ages(s, k, p); grow(s, k, p); g.scale(u, u);
      // only the band that something has been drawn under needs its layer again
      const band = (im, a, b) => { const y = Math.floor(a * s.q), n = Math.min(im.height, Math.ceil(b * s.q)) - y; g.drawImage(im, 0, y, im.width, n, 0, y / s.q, im.width / s.q, n / s.q); };
      // the wheel of stars; trails grow as the ages pass
      const rot = -t * .011, len = .015 + .985 * k.ease(p / .85), P = [[], [], []]; for (const c of s.st) { const a = c[1] + rot, m = a + c[2] * len * .5, x = px + Math.cos(m) * c[0], y = py + Math.sin(m) * c[4]; if (x > -20 && x < w + 20 && y > -20 && y < hy + 14) P[c[3]].push(c[0], a, c[2] * len, c[4]); }
      g.save(); g.beginPath(); g.rect(0, 0, w, hy + 1); g.clip(); g.lineCap = "round"; P.forEach((L, j) => { const cl = ["#8d92cc", "#c3c2e0", "#ffe6c0"][j]; [[1, [.26, .3, .36][j]], [.4, [.3, .42, .6][j]]].forEach((v, n) => { g.strokeStyle = k.col(cl, v[1]); g.lineWidth = [.5, .65, .85][j] * (1.45 - .45 * k.cl(len * 2.5, 0, 1)); g.beginPath(); for (let i = 0; i < L.length; i += 4) { const a = L[i + 1], e = a + Math.max(L[i + 2] * v[0], .5 / L[i]); g.moveTo(px + Math.cos(a) * L[i], py + Math.sin(a) * L[i + 3]); if (e - a > .45) g.ellipse(px, py, L[i], L[i + 3], 0, a, e); else { const m = (a + e) / 2, c = 1 / Math.cos((e - a) / 2); g.quadraticCurveTo(px + Math.cos(m) * L[i] * c, py + Math.sin(m) * L[i + 3] * c, px + Math.cos(e) * L[i], py + Math.sin(e) * L[i + 3]); } } g.stroke(); }); }); g.restore();
      k.glow(g, px, py, 11, "#dfe0ff", .42 + .05 * Math.sin(t * .7)); g.fillStyle = "#fffbe8"; g.beginPath(); g.arc(px, py, 1.25, 0, 7); g.fill();
      // air at the horizon: ember while people live here, pale and mossy at the end
      const air = (c, a, y, o) => { if (a <= .004) return; const b = hy + (o || 0), e = g.createLinearGradient(0, y, 0, b); e.addColorStop(0, k.col(c, 0)); e.addColorStop(o ? (hy - 6 - y) / (b - y) : 1, k.col(c, a)); if (o) e.addColorStop(1, k.col(c, 0)); g.fillStyle = e; g.fillRect(0, y, w, b - y + (o ? 0 : 1)); };
      air("#d0713c", .16 + .4 * life, hy - 44); air("#a9c2a6", .55 * old, hy - 50);
      band(s.far, hy - 40, hy + 7); air("#c8733f", .24 * life, hy - 22, 12); air("#a9c2a6", .3 * old, hy - 24, 12);
      if (life > 0) { g.save(); g.translate(tc, hy - 8); g.scale(2.6, 1); k.glow(g, 0, 0, 44, "#ff8a3c", .3 * life); g.restore(); }
      const y0 = hy + 9 - s.PH; g.drawImage(s.town, 0, y0, w, s.PH);
      // small camp on the empty bank
      const kx = tc - 19, ky = s.fb(kx) + 2.6, fl = .85 + .1 * Math.sin(t * 6.1) + .05 * Math.sin(t * 9.7);
      if (camp > 0) { g.globalAlpha = camp; g.fillStyle = "#0d0c1a"; g.fillRect(kx - 23, ky - .3, 34, 1); g.fillStyle = "#33283c"; g.beginPath(); g.moveTo(kx - 21, ky); g.lineTo(kx - 13.6, ky - 9.5); g.lineTo(kx - 9, ky); g.fill(); g.fillStyle = "#b9764a"; g.beginPath(); g.moveTo(kx - 13.6, ky - 9.5); g.lineTo(kx - 9, ky); g.lineTo(kx - 6, ky - .4); g.fill(); g.strokeStyle = "#33283c"; g.lineWidth = .5; g.beginPath(); g.moveTo(kx - 14.6, ky - 11); g.lineTo(kx - 13, ky - 8.6); g.stroke();
        for (const d of [5.4, 9]) { g.fillStyle = "#171424"; g.beginPath(); g.ellipse(kx + d, ky - 1.6, 1.5, 2.2, 0, 0, 7); g.fill(); g.beginPath(); g.arc(kx + d - .2, ky - 4.5, 1, 0, 7); g.fill(); g.fillStyle = "#e58a48"; g.fillRect(kx + d - 1.4, ky - 3, .5, 2); }
        g.fillStyle = "#ff9a40"; g.beginPath(); g.moveTo(kx - 1.7, ky); g.quadraticCurveTo(kx - 1.6, ky - 2.4, kx + Math.sin(t * 5) * .4, ky - 5.2 * fl); g.quadraticCurveTo(kx + 1.8, ky - 2, kx + 1.7, ky); g.fill(); g.fillStyle = "#fff0b8"; g.beginPath(); g.ellipse(kx, ky - 1.2, .8, 1.4, 0, 0, 7); g.fill(); g.globalAlpha = 1; k.glow(g, kx, ky - 2, 26, "#ff8436", .62 * fl * camp); }
      // hearth smoke
      if (life > 0) { g.fillStyle = "#c9a08e"; [-58, -19, 28, 64].forEach((d, i) => { for (let j = 0; j < 5; j++) { const v = mod(j / 5 + t * .035 + i * .13, 1); g.globalAlpha = life * .15 * Math.sin(v * 3.14); g.beginPath(); g.ellipse(tc + d + v * 13 + Math.sin(v * 5 + i + t * .2) * 1.6, hy - 24 - v * 24, 1.5 + v * 5, 1 + v * 2.4, -.4, 0, 7); g.fill(); } }); g.globalAlpha = 1; }
      // river: the town upside down in slow strips, light, a ferry
      const im = s.town, z = im.height / s.PH; for (let i = 0; i < 10; i++) { const sy = (wy - y0 - (i + 1) * 4.6), a = .62 * (1 - i / 11); if (sy < 0) break; g.save(); g.globalAlpha = a; g.translate(Math.sin(t * .9 + i * 1.3) * (.3 + i * .13), wy + (i + 1) * 2.7); g.scale(1, -1); g.drawImage(im, 0, sy * z, im.width, 4.6 * z, 0, 0, w, 2.75); g.restore(); }
      const col = (x, a, c, y1) => { if (a <= 0) return; g.fillStyle = c; for (let i = 0; i < 9; i++) { g.globalAlpha = a * (1 - i / 10) * (.65 + .35 * Math.sin(t * 1.7 + i * 2)); const ww = 1.6 + i * .5 + Math.sin(t * 1.1 + i * 1.7); g.fillRect(x - ww / 2 + Math.sin(t * .8 + i * 1.9) * .8, y1 + i * 2.3, ww, .9); } g.globalAlpha = 1; };
      col(kx, camp * .75, "#ff9a4a", wy + 2); if (life > 0) for (const d of [-45, 8, 40]) col(tc + d, life * .4, "#ffb060", wy + 2);
      g.fillStyle = k.mix("#c4b6d4", "#d5e0c8", old); s.gl.forEach((c) => { const v = Math.sin(t * c[4] + c[3]); if (v > 0) { g.globalAlpha = v * .36; g.fillRect(mod(c[0] + t * .8, w + 12) - 12, c[1], c[2], .55); } }); g.globalAlpha = 1;
      const fa = k.ease((p - .34) / .06) * (1 - k.ease((p - .6) / .07)); if (fa > 0) { const x = tc + 104 - (p - .34) * 520, y = hy + 15 + Math.sin(t * .9) * .3; g.save(); g.translate(x, y); g.globalAlpha = fa; col(-5, fa * .7, "#ffb866", 3); g.globalAlpha = fa; g.fillStyle = "#120f1e"; g.beginPath(); g.moveTo(-9, -2.4); g.quadraticCurveTo(0, 0, 9, -2.8); g.quadraticCurveTo(6, 2, 4, 2); g.lineTo(-5, 2); g.quadraticCurveTo(-8, 1, -9, -2.4); g.fill(); g.beginPath(); g.ellipse(4, -4, 1.4, 3.2, 0, 0, 7); g.fill(); g.beginPath(); g.arc(4, -8, 1.1, 0, 7); g.fill(); g.strokeStyle = "#120f1e"; g.lineWidth = .6; g.beginPath(); g.moveTo(1, -10 + Math.sin(t * .9)); g.lineTo(7.4, 3.4); g.moveTo(-5, -1); g.lineTo(-5, -7); g.stroke(); g.fillStyle = "#ffd58a"; g.fillRect(-5.8, -7, 1.7, 2); g.restore(); k.glow(g, x - 5, y - 6, 9, "#ff9a48", .6 * fa); }
      // mist of the late age, lying on the water
      if (old > 0) { g.fillStyle = "#b9cbb6"; for (let i = 0; i < w / 60; i++) { g.globalAlpha = old * .06; const x = mod(i * 71 + t * 1.6, w + 140) - 70; g.beginPath(); g.ellipse(x, hy + 4 + i % 3 * 3, 52, 2.6 + i % 2 * 1.2, 0, 0, 7); g.fill(); } g.globalAlpha = 1; }
      band(s.near, h - 66, h - 12);
      // the tree, always, a little bigger every year
      const gr = .54 + .44 * k.ease(p * .9 + .05), ag = k.ease(p * .92 + .04), lx = cx + LX * gr, ly = cy + LY * gr, gy = s.nr(lx) + 4, br = .9 + .05 * Math.sin(t * 1.3) + .03 * Math.sin(t * 3.7);
      g.fillStyle = "#080a12"; for (let i = 0; i < 4; i++) { g.globalAlpha = .16; g.beginPath(); g.ellipse(cx - 9 * gr, cy + 3.5 + i * .3, (20 + i * 9) * gr, 1.6 + i * 1.1, .03, 0, 7); g.fill(); } g.globalAlpha = 1;
      g.save(); g.translate(lx - 3, gy); g.rotate(.2); g.scale(1, .26); k.glow(g, 0, 0, 44, "#ff9a44", .62 * br); g.restore();
      const T = (i, dx, dy, f) => { const a = TW * gr * f, b = TH * gr * f; g.drawImage(s.tree[i], cx - a / 2 + dx, cy - 44 * gr * (1 - f) - (TH - 8) * gr * f + dy, a, b); }, sw = Math.sin(t * .42) * .7 * gr; T(3, sw * 1.3, Math.sin(t * .37 + 2) * .25, .74 + .26 * ag); T(0, sw, Math.sin(t * .31) * .25, 1); T(1, 0, 0, 1);
      for (let n = 0; n < 2; n++) { g.strokeStyle = ["#1d2a28", "#66704a"][n]; g.lineWidth = [1.1, .45][n]; g.beginPath(); HANG.forEach((c, i) => { const L = c[2] * k.ease((ag - .3 - i % 3 * .08) / .5) * gr; if (L < .2) return; const x = cx + c[0] * gr + sw, y = cy + (c[1] - 5) * gr, d = Math.sin(t * .8 + i * 1.4) * L * .13; g.moveTo(x, y); g.quadraticCurveTo(x, y + L * .6, x + d, y + 5 * gr + L); }); g.stroke(); } T(2, -sw * .5 + Math.sin(t * .77) * .35, Math.sin(t * .53 + 1) * .3, 1);
      const lp = lantern(g, k, lx, ly, gr, t); k.glow(g, lp[0], lp[1], 40, "#ff8e3e", .5 * br); k.glow(g, lp[0], lp[1], 11, "#ffd890", .8 * br);
      // a leaf now and then; fireflies when the people are gone
      g.fillStyle = "#c08a4a"; for (let i = 0; i < 5; i++) { const v = mod(t * .045 + i * .37, 1), x = cx + (i * 29 % 90 - 45) * gr + v * 20 + Math.sin(v * 13 + i) * 4, y = cy - 40 * gr + v * 44 * gr; g.globalAlpha = Math.sin(v * 3.14) * .8; g.beginPath(); g.ellipse(x, y, 1.2, .55, v * 11 + i, 0, 7); g.fill(); }
      if (old > 0) s.fly.forEach((c) => { const x = c[0] + Math.sin(t * c[3] + c[2]) * 7, y = s.nr(c[0]) + 4 - c[1] + Math.sin(t * c[3] * 1.7 + c[2] * 2) * 3, a = old * Math.pow(.5 + .5 * Math.sin(t * .9 + c[2] * 3), 2); g.fillStyle = "#c8d86a"; g.globalAlpha = a * .1; g.beginPath(); g.arc(x, y, 2.5, 0, 7); g.fill(); g.globalAlpha = a * .2; g.beginPath(); g.arc(x, y, 1.4, 0, 7); g.fill(); g.fillStyle = "#f2f6b0"; g.globalAlpha = a; g.beginPath(); g.arc(x, y, .65, 0, 7); g.fill(); });
      g.globalAlpha = 1;
      for (let n = 0; n < 2; n++) { g.fillStyle = ["#090a14", "#1d2422"][n]; g.beginPath(); s.gr.forEach((c) => { if (c[4] !== n) return; const x = c[0], y = h + 2, d = c[2] + Math.sin(t * .8 + c[3] * .4 + x * .04) * 1.5; g.moveTo(x - 1, y); g.quadraticCurveTo(x - .6 + d * .2, y - c[1] * .6, x + d, y - c[1]); g.quadraticCurveTo(x + .9 + d * .2, y - c[1] * .55, x + 1, y); }); g.fill(); }
    } };
}
{
  // A fern glade at night. Everything is in units of u; plants are cached sprites, one dark and one glowing, same outline.
  let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  // deep, middle, bright, core
  const TINT = [["#8a3448", "#ea6f5e", "#ffb092", "#ffe9d8"], ["#7a5426", "#e0a340", "#ffd47c", "#fff5cf"], ["#1f6068", "#4db9b4", "#a2ebe0", "#effff8"]];
  const BW = 92, BH = 84, OX = 46, OY = 68;       // sprite box, root of the plant at OX,OY
  const leaf = (g, x, y, a, l, b) => { const c = Math.cos(a), s = Math.sin(a), X = x + c * l, Y = y + s * l; g.moveTo(x, y); g.quadraticCurveTo(x + c * l * .42 - s * b, y + s * l * .42 + c * b, X, Y); g.quadraticCurveTo(x + c * l * .42 + s * b, y + s * l * .42 - c * b, x, y); };
  const frond = (g, x0, y0, a, L, droop, n, wide, paint, rib) => {
    const cx = x0 + Math.sin(a) * L * .4, cy = y0 - Math.cos(a) * L * .4 - L * .3, ex = x0 + Math.sin(a) * L, ey = y0 - Math.cos(a) * L * .85 + droop * Math.abs(Math.sin(a)) * L;
    const at = (s) => [(1 - s) * (1 - s) * x0 + 2 * s * (1 - s) * cx + s * s * ex, (1 - s) * (1 - s) * y0 + 2 * s * (1 - s) * cy + s * s * ey];
    for (let i = 1; i <= n; i++) { const s = .12 + .88 * i / n, [x, y] = at(s), [x2, y2] = at(s - .02), th = Math.atan2(y - y2, x - x2), l = L * wide * Math.pow(Math.sin(Math.PI * Math.min(1, s * .86 + .1)), .8) + .6; for (const d of [-1, 1]) { g.fillStyle = paint(s, d); g.beginPath(); leaf(g, x, y, th + d * (1.15 - s * .35), l, l * .2); g.fill(); } }
    g.strokeStyle = rib; g.lineWidth = Math.max(.45, L * .018); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, ex, ey); g.stroke(); };
  const bell = (g, k, x, y, s, a, T, lit) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s);
    if (lit) k.glow(g, 0, 5, 12, T[1], .55);
    const q = g.createLinearGradient(0, 0, 0, 8); (lit ? [T[0], T[1], T[2]] : ["#2b3552", "#3b4468", "#535b80"]).forEach((c, i) => q.addColorStop(i / 2, c)); g.fillStyle = q;
    g.beginPath(); g.moveTo(-.9, 0); g.bezierCurveTo(-3.4, 1, -2.4, 5, -4.2, 7.6); g.quadraticCurveTo(-2.9, 7.2, -2, 8.5); g.quadraticCurveTo(0, 7.2, 2, 8.5); g.quadraticCurveTo(2.9, 7.2, 4.2, 7.6); g.bezierCurveTo(2.4, 5, 3.4, 1, .9, 0); g.fill();
    g.strokeStyle = lit ? T[3] : "#6d7599"; g.lineWidth = .5; g.globalAlpha = lit ? .8 : .5; g.beginPath(); g.moveTo(-1.1, 1.6); g.quadraticCurveTo(-1.5, 5, -2.2, 7.4); g.moveTo(.9, 1.6); g.quadraticCurveTo(1, 5, 1.3, 7.6); g.stroke(); g.globalAlpha = 1;
    if (lit) { g.fillStyle = T[3]; g.beginPath(); g.ellipse(0, 7.7, 2.5, .8, 0, 0, 7); g.fill(); g.beginPath(); g.arc(0, 9.6, .7, 0, 7); g.fill(); } g.restore(); };
  const GR = ["#10231f", "#17322b", "#22463c", "#36614f"];
  const PLANT = {
    fern(g, k, T, lit, v) { const r = k.rng(40 + v), n = v ? 9 : 8, F = []; for (let i = 0; i < n; i++) { const f = i / (n - 1) * 2 - 1; F.push([f * 1.32 + (r() - .5) * .15, 25 + r() * 7 + (1 - Math.abs(f)) * 5]); } F.sort((a, b) => Math.abs(a[0]) - Math.abs(b[0]));
      F.forEach((f, i) => { const z = i / n, base = lit ? k_(k, "#1c5247", T[0], .25 + z * .2) : ""; frond(g, f[0] * 1.5, 0, f[0], f[1], .24, 15, .25, lit ? (s, d) => k.mix(base, s > .62 ? T[2] : T[1], .12 + s * .85 + (d > 0 ? -.08 : .06)) : (s, d) => k.mix(GR[z > .5 ? 1 : 0], GR[3], s * .5 + (d < 0 ? .2 : 0) + z * .12), lit ? T[2] : "#3f6a58"); }); },
    bells(g, k, T, lit, v) { const r = k.rng(9 + v); g.fillStyle = lit ? k.mix("#1c5247", T[0], .35) : GR[1]; g.beginPath(); leaf(g, 0, 0, -2.35, 21, 3.6); leaf(g, 0, 0, -.8, 18, 3.4); g.fill(); g.fillStyle = lit ? k.mix("#2b7360", T[1], .3) : GR[2]; g.beginPath(); leaf(g, 0, 0, -2, 24, 2.6); leaf(g, 0, 0, -1.1, 15, 2.2); g.fill();
      (v ? [[11, 35, 4], [-9, 25, 3]] : [[13, 39, 5]]).forEach((c) => { g.strokeStyle = lit ? k.mix("#3d8a70", T[2], .5) : "#3f6a58"; g.lineWidth = .9; const mx = -c[0] * .25, my = -c[1] * 1.12; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(mx, my, c[0], -c[1] * .86); g.stroke();
        for (let i = 0; i < c[2]; i++) { const s = 1 - i / c[2] * .58, x = 2 * s * (1 - s) * mx + s * s * c[0], y = 2 * s * (1 - s) * my - s * s * c[1] * .86, X = x + Math.sign(c[0]) * (1.5 + i * .5), Y = y + 2; g.lineWidth = .5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(X, y - .6, X, Y); g.stroke(); bell(g, k, X, Y, .62 + i * .1, (r() - .5) * .3 - Math.sign(c[0]) * .1, T, lit); } }); },
    caps(g, k, T, lit, v) { (v ? [[-7, 11, 5.5], [8, 8, 4.4], [1, 18, 8]] : [[8, 13, 6], [-4, 21, 8.4], [-11, 7, 4], [3, 6, 3.4]]).forEach((c) => { const [x, H, R] = c, b = x * .16; g.fillStyle = lit ? k.mix(T[1], T[3], .45) : "#46506b"; g.beginPath(); g.moveTo(x - b - 1.3, .6); g.quadraticCurveTo(x - .8, -H * .5, x - .8, -H); g.lineTo(x + 1, -H); g.quadraticCurveTo(x + 1.1, -H * .5, x - b + 1.5, .6); g.fill();
        if (lit) k.glow(g, x, -H + 1, R * 2.2, T[1], .6);
        g.fillStyle = lit ? T[3] : "#59627f"; g.beginPath(); g.ellipse(x, -H, R * .96, R * .24, 0, 0, 7); g.fill(); g.strokeStyle = lit ? T[1] : "#353d57"; g.lineWidth = .35; g.beginPath(); for (let i = -3; i <= 3; i++) { g.moveTo(x + i * .3, -H - .4); g.lineTo(x + i * R * .28, -H + R * .2); } g.stroke();
        const q = g.createLinearGradient(x - R, -H - R, x + R * .4, -H); (lit ? [T[2], T[1], T[0]] : ["#5b5f86", "#3a4063", "#262c48"]).forEach((e, i) => q.addColorStop(i / 2, e)); g.fillStyle = q; g.beginPath(); g.moveTo(x - R, -H + .3); g.bezierCurveTo(x - R * .95, -H - R * .95, x + R * .95, -H - R * .95, x + R, -H + .3); g.quadraticCurveTo(x, -H - R * .22, x - R, -H + .3); g.fill();
        g.fillStyle = lit ? T[3] : "#7b80a4"; [[-.45, .34, .1], [.05, .52, .13], [.48, .3, .08]].forEach((e) => { g.beginPath(); g.ellipse(x + e[0] * R, -H - e[1] * R, e[2] * R, e[2] * R * .7, 0, 0, 7); g.fill(); }); }); },
    curl(g, k, T, lit, v) { const L = v ? [[-6, 24, -1, 4.4], [5, 32, 1, 5.4], [12, 17, 1, 3.4]] : [[-9, 19, -1, 3.8], [0, 34, -1, 5.6], [8, 25, 1, 4.6]]; g.lineCap = "round"; L.forEach((c) => { const [x, H, d, R] = c, P = [[x * .3, 0]]; for (let i = 0; i <= 26; i++) { const a = i / 26 * 9.6, R2 = R * Math.pow(1 - i / 30, 1.1); P.push([x + d * (R - Math.cos(a) * R2), -H - Math.sin(a) * R2]); }
        if (lit) k.glow(g, x + d * R, -H, R * 2.8, T[1], .6); for (let n = 0; n < 2; n++) { g.strokeStyle = n ? (lit ? T[2] : "#54806a") : (lit ? k.mix("#2b7360", T[1], .55) : GR[2]); g.lineWidth = n ? .5 : 1.9; g.beginPath(); g.moveTo(P[0][0], 0); g.quadraticCurveTo(x - d * 1.2, -H * .5, P[1][0], P[1][1]); P.slice(2).forEach((e) => g.lineTo(e[0], e[1])); g.stroke(); }
        g.fillStyle = lit ? T[2] : "#44705c"; g.beginPath(); for (let i = 1; i < 15; i++) { const a = i / 15 * 5.2; leaf(g, x + d * (R - Math.cos(a) * R * .98), -H - Math.sin(a) * R * .98, Math.atan2(-Math.sin(a), -d * Math.cos(a)), 2.3, .7); } for (let i = 2; i < 9; i++) leaf(g, x * (.3 + .7 * i / 9) - d * .5, -H * i / 9, i % 2 ? -.5 : -2.6, 2.6, .7); g.fill(); if (lit) { g.fillStyle = T[3]; g.beginPath(); g.arc(x + d * R, -H, 1, 0, 7); g.fill(); } }); },
    broad(g, k, T, lit, v) { [[-1.15, 24], [1.1, 25], [-.62, 29], [.55, 27], [v ? .1 : -.08, 24]].forEach((c, i) => { const [a, L] = c, ex = Math.sin(a) * L, ey = -Math.cos(a) * L, bx = Math.sin(a) * 6, by = -Math.cos(a) * 8, nx = Math.cos(a), ny = Math.sin(a), B = 6.2; const half = (d) => { g.beginPath(); g.moveTo(bx, by); g.bezierCurveTo(bx + nx * B * d * 1.3, by + ny * B * d * 1.3, ex * .8 + nx * B * d * .8, ey * .8 + ny * B * d * .8, ex, ey + 2); g.fill(); };
        g.strokeStyle = lit ? T[1] : GR[2]; g.lineWidth = 1; g.beginPath(); g.moveTo(0, 0); g.lineTo(bx, by); g.stroke();
        g.fillStyle = lit ? k.mix("#1c5247", T[0], .35 + i * .06) : k.mix(GR[0], GR[2], .3 + i * .12); half(1); g.fillStyle = lit ? k.mix("#2b7360", T[1], .3 + i * .07) : k.mix(GR[1], GR[3], .2 + i * .12); half(-1);
        g.strokeStyle = lit ? T[2] : "#4b7864"; g.lineWidth = lit ? .7 : .45; g.beginPath(); g.moveTo(bx, by); g.lineTo(ex, ey + 2); g.stroke(); g.lineWidth = .4; g.beginPath(); for (let j = 1; j < 6; j++) { const s = j / 7, x = bx + (ex - bx) * s, y = by + (ey - by) * s, w = B * .75 * Math.sin(3.14 * (s * .8 + .16)); for (const d of [-1, 1]) { g.moveTo(x, y); g.quadraticCurveTo(x + nx * d * w * .6, y + ny * d * w * .6, x + nx * d * w + (ex - bx) * .14, y + ny * d * w + (ey - by) * .14); } } g.stroke(); }); },
    star(g, k, T, lit, v) { const r = k.rng(70 + v); g.fillStyle = lit ? k.mix("#1c5247", T[0], .3) : GR[2]; g.beginPath(); for (let i = 0; i < 13; i++) leaf(g, (r() - .5) * 13, .5, -1.57 + (r() - .5) * 1.5, 7 + r() * 8, .8); g.fill();
      for (let i = 0; i < 7; i++) { const x = (i - 3) * 3.5 + (r() - .5) * 2, y = -8 - r() * 13, R = 1.9 + r() * 1.1; g.strokeStyle = lit ? k.mix("#3d8a70", T[1], .4) : "#33584a"; g.lineWidth = .55; g.beginPath(); g.moveTo(x * .5, 0); g.quadraticCurveTo(x * .55, y * .6, x, y); g.stroke(); if (lit) k.glow(g, x, y, R * 3.2, T[1], .5); g.fillStyle = lit ? T[2] : "#5a6188"; g.beginPath(); for (let j = 0; j < 5; j++) leaf(g, x, y, j * 1.257 + i, R * 1.25, R * .55); g.fill(); g.fillStyle = lit ? T[3] : "#7a80a2"; g.beginPath(); g.arc(x, y, R * .33, 0, 7); g.fill(); } },
    hero(g, k, T, lit) { g.fillStyle = lit ? "#4d8a5c" : GR[3]; g.beginPath(); leaf(g, 0, 0, -.5, 9, 1.8); leaf(g, 0, 0, -2.7, 7, 1.5); g.fill(); g.strokeStyle = lit ? "#a5c07a" : "#4b7864"; g.lineWidth = .9; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(3, -9, 2, -18, -2, -17.6); g.stroke(); bell(g, k, -2.2, -17.8, .92, .16, TINT[0], lit); if (lit) k.glow(g, -3, -11, 9, "#fff0c8", .5); }
  };
  const k_ = (k, a, b, m) => { const c = k.mix(a, b, m).match(/\d+/g); return "#" + c.slice(0, 3).map((v) => (+v).toString(16).padStart(2, "0")).join(""); };
  const sprite = (k, q, name, ti, v, lit) => make(BW, BH, q, (g) => { g.translate(OX, OY); const T = TINT[ti];
    if (lit) { g.save(); g.scale(1, .22); k.glow(g, 0, 6, name === "hero" ? 26 : 38, T[1], .62); g.restore(); k.glow(g, 0, name === "star" || name === "hero" ? -9 : -17, name === "star" ? 27 : 40, T[1], .26); }
    else { g.fillStyle = "#050a0c"; for (let i = 3; i; i--) { g.globalAlpha = .17; g.beginPath(); g.ellipse(0, .6, 6 + i * 3.4, .8 + i * .7, 0, 0, 7); g.fill(); } g.globalAlpha = 1; }
    PLANT[name](g, k, T, lit, v); });

  const scale = (g, W, H) => Math.min(3, g.getTransform().a || 1, Math.max(2, Math.sqrt(2e6 / (W * H))));
  const groundY = (s, x) => s.gy + Math.sin(x * .021 + 1) * 2.4 + Math.sin(x * .057) * 1.2;
  // painted in steps (each yield is a pause), so the bright version can be made a little at a time
  const world = function* (g, k, s, lit) {
    const { w, h, gy, cx } = s, r = k.rng(12);
    k.sky(g, w, h, lit ? [[0, "#15122a"], [.38, "#2c2348"], [(gy - 22) / h, "#5b3f62"], [gy / h, "#94626a"], [1, "#94626a"]] : [[0, "#0b0c1c"], [.38, "#161931"], [(gy - 22) / h, "#272e4c"], [gy / h, "#3b4a61"], [1, "#3b4a61"]]);
    // openings of pale air between the trees
    for (let x = cx + 34 - 900; x < w + 80; x += 225) if (x > -80) { g.save(); g.translate(x, gy - 10); g.scale(1.5, 1); k.glow(g, 0, 0, 62, lit ? "#ffb98a" : "#6d86a4", x === cx + 34 ? .55 : .34); g.restore(); }
    yield;
    // three depths of trunks with boughs, each with low undergrowth at its foot
    const C = lit ? [["#6b4a68", "#a87078"], ["#443150", "#8f5a64"], ["#261f38", "#7d4d56"]] : [["#2b3450", "#3a4763"], ["#1c2339", "#2c3850"], ["#101424", "#232d42"]];
    for (let j = 0; j < 3; j++) { const c = C[j], step = [21, 41, 88][j], wd = [3, 6.5, 14][j], by = gy - 3 + j * 2.5;
      for (let x = r() * step - 10; x < w + 20; x += step * (.6 + r() * .8)) { if (j === 2 && Math.abs(x - cx - 22) < 52) continue; const b = wd * (.7 + r() * .6), ln = (r() - .5) * 9, tr = (y) => ln * (1 - y / by); g.fillStyle = c[0];
        g.beginPath(); g.moveTo(x - b * .42 + tr(0), 0); g.quadraticCurveTo(x - b * .4, by * .7, x - b * 1.05, by + 2); g.lineTo(x + b * 1.05, by + 2); g.quadraticCurveTo(x + b * .4, by * .7, x + b * .42 + tr(0), 0); g.fill();
        // light side of the bark faces the clearing
        const d = x < cx + 30 ? 1 : -1; g.strokeStyle = c[1]; g.lineWidth = .5 + j * .35; g.globalAlpha = .75; g.beginPath(); g.moveTo(x + d * b * .4 + tr(40), 40); g.quadraticCurveTo(x + d * b * .4, by * .72, x + d * b * .95, by + 1); g.stroke(); if (j) { g.lineWidth = .4; g.globalAlpha = .35; for (let i = 0; i < 3 * j; i++) { const X = x + (r() - .5) * b * .6, y = 55 + r() * (by - 70); g.beginPath(); g.moveTo(X, y); g.quadraticCurveTo(X + 1, y + 7, X - .5, y + 9 + r() * 10); g.stroke(); } } g.globalAlpha = 1;
        g.strokeStyle = c[0]; for (let i = 0; i < 3; i++) { const y = 48 + r() * 34, e = r() < .5 ? -1 : 1, l = (8 + r() * 15) * (1 + j * .35); g.lineWidth = .7 + j * .6; g.beginPath(); g.moveTo(x, y + 8); g.quadraticCurveTo(x + e * l * .5, y + 4, x + e * l, y - 7); g.stroke(); g.fillStyle = c[0]; g.beginPath(); for (let n = 0; n < 9; n++) { const f = .35 + n / 12; leaf(g, x + e * l * f, y + 6 - 13 * f * f, 1.57 + (r() - .5) * 2.4, 4 + r() * 3 + j, 1.3); } g.fill(); } }
      // hanging leaf curtain above
      g.fillStyle = c[0]; g.beginPath(); for (let x = 0; x < w; x += 4) { const y = 46 + j * -4 + Math.sin(x * .03 + j * 2) * 8 + Math.sin(x * .083 + j) * 5; leaf(g, x, y - 5, 1.57 + (r() - .5) * 1.4, 9 + r() * 9, 2.4); } g.fill();
      g.fillStyle = c[0]; g.beginPath(); for (let x = -4; x < w + 4; x += 2.4) { const l = (4 + r() * 7) * (.8 + j * .22) * (1 + .5 * Math.sin(x * .04 + j * 2)); leaf(g, x, by + 3, -1.57 + (r() - .5) * 1.5, l, .9 + j * .3); } g.fill();
      // mist lying in front of each depth
      const m = g.createLinearGradient(0, gy - 34, 0, gy + 4); m.addColorStop(0, k.col(lit ? "#ffb48e" : "#7d95b0", 0)); m.addColorStop(1, k.col(lit ? "#ffb48e" : "#7d95b0", [.3, .2, .1][j])); g.fillStyle = m; g.fillRect(0, gy - 34, w, 40); yield; }
    let q = g.createLinearGradient(0, 30, 0, 74); q.addColorStop(0, lit ? "#120f22" : "#0a0d18"); q.addColorStop(1, lit ? "rgba(18,15,34,0)" : "rgba(10,13,24,0)"); g.fillStyle = q; g.fillRect(0, 0, w, 74);
    // mossy floor
    q = g.createLinearGradient(0, gy - 3, 0, h); (lit ? ["#5d6a56", "#2f5548", "#17302c", "#0c1718"] : ["#2b4148", "#182c2e", "#0e1c1f", "#070d11"]).forEach((c, i) => q.addColorStop([0, .25, .65, 1][i], c)); g.fillStyle = q; g.beginPath(); g.moveTo(-2, h + 2); for (let x = -2; x < w + 6; x += 5) g.lineTo(x, groundY(s, x)); g.lineTo(w + 6, h + 2); g.fill();
    if (lit) for (let i = 0; i < w / 17; i++) { g.save(); g.translate(r() * w, gy + 6 + r() * (h - gy - 12)); g.scale(1, .2); k.glow(g, 0, 0, 22 + r() * 30, TINT[i % 3][1], .3); g.restore(); }
    yield;
    // tufts are gathered by tone and strength, so each group is one path
    const tuft = {}; for (let i = 0; i < w * 2.6; i++) { const v = Math.pow(r(), 1.2), x = r() * w, y = groundY(s, x) + 1 + v * (h - gy - 2), l = 1.4 + v * 3 + r() * 2, al = Math.floor(r() * 3), c = r() < .5 ? (lit ? k.mix("#5f8f70", "#ffc88a", Math.floor(r() * 3) * .28) : "#3a5a58") : (lit ? "#1b3a35" : "#0a1719"); (tuft[al + c] = tuft[al + c] || [al, c, []])[2].push([x, y, -1.57 + (r() - .5) * 1.7, l, .5 + v * .4]); }
    for (const e of Object.values(tuft)) { g.globalAlpha = .36 + e[0] * .14; g.fillStyle = e[1]; g.beginPath(); e[2].forEach((b) => leaf(g, ...b)); g.fill(); } g.globalAlpha = 1; yield;
    // stones and a fallen log with moss
    const stone = (x, y, R) => { g.fillStyle = "#050a0c"; g.globalAlpha = .4; g.beginPath(); g.ellipse(x, y + .5, R * 1.3, R * .25, 0, 0, 7); g.fill(); g.globalAlpha = 1; g.fillStyle = lit ? "#4d4152" : "#232c3c"; g.beginPath(); g.moveTo(x - R, y); g.bezierCurveTo(x - R, y - R * .8, x - R * .2, y - R * .95, x + R * .3, y - R * .7); g.quadraticCurveTo(x + R, y - R * .5, x + R * 1.05, y); g.fill(); g.fillStyle = lit ? "#9a7f72" : "#3f5158"; g.beginPath(); g.moveTo(x - R * .95, y - R * .25); g.bezierCurveTo(x - R * .9, y - R * .8, x - R * .2, y - R * .95, x + R * .3, y - R * .7); g.quadraticCurveTo(x - R * .4, y - R * .65, x - R * .95, y - R * .25); g.fill(); };
    for (let x = 22; x < w; x += 70 + r() * 80) if (Math.abs(x - cx - 5) > 26) stone(x, gy + 9 + r() * 14, 3 + r() * 4);
    const log = (x, y) => { g.fillStyle = "#050a0c"; g.globalAlpha = .4; g.beginPath(); g.ellipse(x, y + 1, 36, 2.2, 0, 0, 7); g.fill(); g.globalAlpha = 1; q = g.createLinearGradient(0, y - 11, 0, y); (lit ? ["#b07a6c", "#5e4250", "#2a2030"] : ["#46546a", "#252d42", "#11162a"]).forEach((c, i) => q.addColorStop(i / 2, c)); g.fillStyle = q; g.beginPath(); g.moveTo(x - 31, y - 10); g.quadraticCurveTo(x, y - 12.5, x + 32, y - 8); g.lineTo(x + 32, y + .5); g.quadraticCurveTo(x, y + 1.5, x - 31, y + 1); g.fill(); g.fillStyle = lit ? "#d09a7e" : "#55637a"; g.beginPath(); g.ellipse(x - 31, y - 4.5, 2.6, 5.5, 0, 0, 7); g.fill(); g.strokeStyle = lit ? "#7d5354" : "#2c364c"; g.lineWidth = .5; for (const e of [.35, .68]) { g.beginPath(); g.ellipse(x - 31, y - 4.5, 2.6 * e, 5.5 * e, 0, 0, 7); g.stroke(); } g.beginPath(); for (let i = 0; i < 8; i++) { const X = x - 26 + i * 7, Y = y - 8 + i * 3 % 7; g.moveTo(X, Y); g.lineTo(X + 9, Y + .4); } g.stroke(); g.fillStyle = lit ? "#6f9870" : "#2f5450"; g.beginPath(); for (let i = 0; i < 40; i++) leaf(g, x - 22 + r() * 48, y - 9.5 + r() * 1.5, 1.57 + (r() - .5) * 2.6, 2 + r() * 3, .8); g.fill(); };
    s.logs.forEach((x) => log(x, gy + 13));
    // pale threads in the moss, the way the light runs from root to root
    if (lit) { g.lineWidth = .6; s.P.forEach((a, i) => { const b = s.P[(i * 7 + 3) % s.P.length], n = Math.abs(a.x - b.x) < 95 ? b : s.P[i + 1]; if (!n || Math.abs(n.x - a.x) > 95) return; g.strokeStyle = k.col(TINT[a.ti][2], .2); g.beginPath(); g.moveTo(a.x, a.y); g.bezierCurveTo(a.x + (n.x - a.x) * .3, a.y + 6, a.x + (n.x - a.x) * .6, n.y - 5, n.x, n.y); g.stroke(); }); }
  };
  // near leaves, right at the lens: almost black, only an edge catches the glow
  const frame = (g, k, d, lit) => { const E = lit ? "#a8625c" : "#1f3436", A = "#05090c", B = lit ? "#1c1a22" : "#0a1317"; g.save(); g.scale(d * 1.3, 1.3);
    [[-9, 6, 1.12, 50, .34], [-12, 5, .62, 44, .4], [-3, 9, 1.45, 41, .22]].forEach((f, i) => { frond(g, f[0] - .5, f[1] - .7, f[2], f[3], f[4], 17, .2, () => E, E); frond(g, f[0], f[1], f[2], f[3], f[4], 17, .2, (s) => i % 2 ? A : B, A); });
    [[-1.05, 30, 4.5], [-.62, 27, 4]].forEach((c) => { const x = -6, y = 8; g.fillStyle = E; g.beginPath(); leaf(g, x - .5, y - .7, c[0], c[1], c[2]); g.fill(); g.fillStyle = A; g.beginPath(); leaf(g, x, y, c[0], c[1], c[2]); g.fill(); }); g.restore(); };

  const build = (W, H, u, k, z) => {
    const w = W / u, h = H / u, q = u * z, r = k.rng(2024), s = S = { key: W + "/" + H + "/" + u, w, h, q, gy: h - 54, fy: h - 27, cx: Math.round(w * .35), P: [], spr: {} };
    if (w > 600) s.cx = Math.round(w * .32);
    s.logs = w > 500 ? [w * .57, w * .9] : [w * .8]; s.x0 = s.cx - 96;
    // stops of the walk: place and moment
    s.stops = []; for (let i = 0; i <= 8; i++) s.stops.push([s.x0 + i * 12, .012 + i * .0425]);
    const far = Math.max(s.cx, w - s.cx), add = (n, x, y, sc, o) => { const d = Math.hypot(x - s.cx, (y - s.fy) * 1.5); let on = .352 + .125 * Math.pow(d / far, .8); s.stops.forEach((e, i) => { if (i < 8) on = Math.min(on, e[1] + .0012 + .0031 * Math.max(0, Math.hypot(x - e[0] - 6, (y - s.fy) * .8) - 9)); }); s.P.push({ n, x, y, sc, on, off: .885 - .17 * Math.pow(d / far, .7), v: r() < .5 ? 0 : 1, fl: r() < .5 ? -1 : 1, ph: r() * 6.3, d, ti: (Math.floor((x / 74 + r() * 1.5)) % 3 + 3) % 3, ...o }); };
    const pick = (a) => a[Math.floor(r() * a.length)];
    let last = ""; const nx = (a) => { let n = pick(a); if (n === last) n = pick(a); return last = n; };
    for (let x = 4; x < w; x += 13 + r() * 9) add(nx(["fern", "fern", "bells", "curl", "caps", "star", "broad"]), x, groundY(s, x) + 3 + r() * 4, .5 + r() * .12, { row: 0 });
    for (let x = 10; x < w; x += 19 + r() * 13) { if (Math.abs(x - s.cx - 4) < 17 || s.logs.some((l) => Math.abs(l - x) < 30)) continue; add(nx(["fern", "bells", "caps", "curl", "broad", "fern", "bells"]), x, s.gy + 13 + r() * 6, .74 + r() * .16, { row: 1 }); }
    s.logs.forEach((l) => { add("caps", l + 10, s.gy + 5, .5, { row: 1 }); add("caps", l - 12, s.gy + 4, .42, { row: 1 }); add("fern", l + 38, s.gy + 15, .8, { row: 1 }); });
    for (let x = 16; x < w; x += 20 + r() * 15) { const walk = x > s.x0 - 14 && x < s.cx + 24; if (walk && Math.abs(x - s.cx - 4) < 13) continue; add(walk ? nx(["star", "caps", "star"]) : nx(["fern", "caps", "bells", "star", "broad", "curl", "fern"]), x, h - (walk ? 13 : 17) + r() * 5, walk ? .62 : .92 + r() * .2, { row: 2 }); }
    // nothing broad may stand in front of the one flower
    s.P = s.P.filter((e) => { const d = e.x - s.cx - 14.5, m = { fern: 33, broad: 27, bells: 20, curl: 14 }[e.n] || 9; return e.row < 2 || e.sc < .7 || Math.abs(d) >= m * e.sc || (e.x = s.cx + 14.5 + m * e.sc, true); });
    s.P.sort((a, b) => a.y - b.y); s.P.forEach((e) => { const get = (l) => { const id = e.n + e.v + (l ? e.ti : "d"); return s.spr[id] || (s.spr[id] = { get: () => s.spr[id].c || (s.spr[id].c = sprite(k, q * (e.row ? 1 : .8), e.n, e.ti, e.v, l)) }); }; e.dark = get(0).get(); e.lit = get(1); });
    s.hero = [0, 1].map((l) => sprite(k, q * 1.15, "hero", 0, 0, l));
    const put = (g, e, c) => { g.save(); g.translate(e.x, e.y); g.scale(e.sc * e.fl, e.sc); g.drawImage(c, -OX, -OY, BW, BH); g.restore(); };
    s.dark = make(w, h, q, (g) => { for (const _ of world(g, k, s, 0)); s.P.forEach((e) => { if (!e.row) { put(g, e, e.dark); } }); const m = g.createLinearGradient(0, s.gy - 26, 0, s.gy + 9); m.addColorStop(0, k.col("#7d95b0", 0)); m.addColorStop(.7, k.col("#7d95b0", .1)); m.addColorStop(1, k.col("#7d95b0", 0)); g.fillStyle = m; g.fillRect(0, s.gy - 26, w, 35); });
    // the bright wood and the lit plants are not needed at once: move makes one piece per frame, and finishes early if the song jumps
    s.gold = make(1, 1, 1, () => {}); s.gold.width = Math.round(w * q); s.gold.height = Math.round(h * q); const G = s.gold.getContext("2d"); G.scale(q, q);
    const paint = (function* () { yield* world(G, k, s, 1); s.P.forEach((e) => { if (!e.row) put(G, e, e.dark); }); })();
    // looking at one pixel makes the browser really paint a cache now instead of on first use
    const eye = make(1, 1, 1, () => {}).getContext("2d", { willReadFrequently: true }), see = (c) => { eye.drawImage(c, 0, 0, 1, 1); eye.getImageData(0, 0, 1, 1); };
    let done = false; s.step = () => { if (!done) done = paint.next().done; return done; }; s.full = () => { while (!s.step()); return s.gold; };
    s.fr = [1, -1].map((d) => [0, 1].map((l) => make(112, 100, q, (g) => { g.translate(d > 0 ? 18 : 94, 92); frame(g, k, d, l); })));
    s.sp = TINT.map((T) => make(12, 12, q, (g) => { k.glow(g, 6, 6, 6, T[1], .75, false); g.fillStyle = T[3]; g.beginPath(); g.arc(6, 6, .95, 0, 7); g.fill(); }));
    s.halo = TINT.map((T) => make(100, 100, 1, (g) => k.glow(g, 50, 50, 50, T[1], 1, false)));
    s.shade = make(40, 40, 2, (g) => k.glow(g, 20, 20, 20, "#04080b", 1, false));
    const lits = Object.values(s.spr).filter((e) => !e.c), rest = [...s.fr.flat(), ...s.hero, ...s.sp, ...s.halo, s.shade];
    s.warm = () => { if (!done) { s.step(); see(s.gold); } else if (lits.length) see(lits.pop().get()); else if (rest.length) see(rest.pop()); else s.warm = null; };
    s.S = []; for (let i = 0; i < Math.min(110, w / 6.5); i++) s.S.push([r() * w, r(), .5 + r() * .8, r() * 6.3, i % 3, .012 + r() * .016]);
    return s; };

  // the wanderer, feet at 0,0, facing right. sd: stride -1..1, rc: reach 0..1, sit 0..1 (kneeling, both hands round the flower)
  const figure = (g, c, c2, hand, sd, rc, sit, br, nod) => { const m = (a, b) => a + (b - a) * sit, X = m, Y = (a, b) => m(a, b) + br; g.strokeStyle = c; g.lineCap = g.lineJoin = "round"; g.lineWidth = 2.1;
    // legs; on kneeling the shins fold back along the ground
    for (const d of [-1, 1]) { const fx = m(sd * d * 3.1, -5.6 - d * .9), hx = m(-.4, -1.6), hy = m(-9, -3.4); g.beginPath(); g.moveTo(hx, hy); g.quadraticCurveTo(m(sd * d * 1.4 + .6, 5.6), m(-4.5, -1.6), fx, m(-.9, -.8)); g.lineTo(fx + m(1.5, -1.3), m(-.8, -1.7)); g.stroke(); }
    const arm = (x, y, ex, ey, hx, hy, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(ex, ey, hx, hy); g.stroke(); if (hand) { g.fillStyle = hand; g.beginPath(); g.arc(hx + .2, hy - .1, .85, 0, 7); g.fill(); } };
    const HX = X(1.8 + rc * 7, 9.6), HY = Y(-11.4 - rc * 2.6, -8.1), SX = X(.6, 2.2), SY = Y(-19, -13.4), LX = X(2 + rc * 2.2, 3.6), LY = Y(-14.6 - rc, -7.6);
    if (sit > 0) arm(SX + .8 * sit, SY, LX + 1.6 * sit, LY - .8 * sit, HX + 1.9 * sit, HY - .5 * sit, 1.5, c);
    // long coat: back, hem on the ground, knee, lap, chest
    g.fillStyle = c; g.beginPath(); g.moveTo(X(-2.2, -.7), Y(-21.6, -15.6)); g.bezierCurveTo(X(-4.4, -4.6), Y(-17, -13.6), X(-4.6, -4.4), m(-10, -7), X(-5.4, -7), m(-6, -.5)); g.quadraticCurveTo(0, m(-4.6, .5), X(4.2, 5.6), m(-6.2, -.2)); g.bezierCurveTo(X(4.05, 7.5), m(-8.4, -.9), X(3.8, 6.4), m(-10.4, -4.5), X(3.6, 2.7), m(-13.4, -5.6)); g.bezierCurveTo(X(3.4, 2.1), Y(-16, -8.5), X(2.9, 4.3), Y(-19.4, -12.4), X(2.4, 3.2), Y(-21.6, -15.6)); g.fill();
    // a fold from hip to knee
    if (hand && sit > 0) { g.globalAlpha = .75 * sit; g.strokeStyle = c2; g.lineWidth = .55; g.beginPath(); g.moveTo(-3.6, -4.4); g.quadraticCurveTo(1, -5.2, 5.2, -2.6); g.moveTo(-3.8, -2.6); g.quadraticCurveTo(-.5, -3, 2.6, -1); g.stroke(); g.globalAlpha = 1; }
    // head with a soft hood, bowed when kneeling
    g.save(); g.translate(X(.2, 1.4), Y(-21, -15.2)); g.rotate(sit * .42 + nod); g.fillStyle = hand && sit > 0 ? c2 : c; g.beginPath(); g.ellipse(.5, -3.6, 2.9, 3.3, .1, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.moveTo(-3.5, .6); g.quadraticCurveTo(-3.8, -7.6, .8, -7.3); g.quadraticCurveTo(m(-.8, .9), -3, 2.4, .8); g.fill(); g.restore();
    arm(SX, SY, LX, LY, HX, HY, 1.8, c2); };

  SC["touch"] = { cd: "daft-punk-random-access-memories", song: /^touch$/i,
    back(g, W, H, u, k) { const s = build(W, H, u, k, scale(g, W, H)); g.drawImage(s.dark, 0, 0, W, H); },
    move(g, W, H, u, k, t, p) {
      const s = S && S.key === W + "/" + H + "/" + u ? S : build(W, H, u, k, scale(g, W, H)), { w, h, cx, fy, gy } = s, E = k.ease;
      if (s.warm) s.warm();
      g.scale(u, u); const M = g.getTransform();
      const B = E((p - .335) / .15) * (1 - E((p - .70) / .19)), end = E((p - .74) / .16);
      if (B > 0) { g.globalAlpha = B; g.drawImage(s.full(), 0, 0, w, h); g.globalAlpha = 1; }
      // mist drifting across the clearing
      for (let i = 0; i < 4; i++) { const x = ((i * .27 + t * .0022 * (1 + i * .3)) % 1.3 - .15) * w; g.globalAlpha = (.1 + B * .1) * (.8 + .2 * Math.sin(t * .2 + i)); g.drawImage(s.halo[B > .5 ? 0 : 2], x - 95, gy - 15 - i * 3, 190, 24); } g.globalAlpha = 1;
      // light rings run outward from the figure, one for every four beats
      const ring = (t * 91 / 240) % 1, lvl = (e) => { const a = E((p - e.on) / .028); if (a <= 0) return 0; const o = 1 - E((p - e.off) / .035); if (o <= 0) return 0; const f = (e.d / 300 - ring + 5) % 1, wave = Math.pow(.5 + .5 * Math.cos(f * 6.283), 4); return a * o * (.84 + .04 * Math.sin(t * .9 + e.ph) + .12 * wave * (.35 + .65 * B)); };
      const near = [0, 0];
      const plant = (e) => { const L = lvl(e), a = M.a * e.sc, sh = e.row ? (Math.sin(t * .7 + e.x * .035) * .035 + Math.sin(t * 1.3 + e.ph) * .014) : 0; if (!e.row && !L) return; g.setTransform(a * e.fl, 0, -a * sh, a, M.a * e.x + M.e, M.a * e.y + M.f); if (e.row && (p < e.on + .028 || p > e.off)) g.drawImage(e.dark, -OX, -OY, BW, BH); if (L > 0) { g.globalAlpha = L; g.drawImage(e.lit.get(), -OX, -OY, BW, BH); g.globalAlpha = 1; } };
      let i = 0; const P = s.P; for (; i < P.length && P[i].y < fy; i++) plant(P[i]); g.setTransform(M);
      // where the wanderer stands: short walks between the stops, a hand put out at each
      let j = 0; while (j < 8 && p >= s.stops[j + 1][1]) j++; const a0 = s.stops[j], a1 = s.stops[Math.min(8, j + 1)], f = j < 8 ? k.cl((p - a0[1]) / (a1[1] - a0[1]), 0, 1) : 0, go = E((f - .4) / .6), x = a0[0] + (a1[0] - a0[0]) * go, sd = Math.sin(go * 6.283) * (1 - end), rc = j < 8 ? E(1 - Math.abs(f - .16) / .22) : E((p - .352) / .012) * (1 - .25 * end), sit = E((p - .755) / .06), br = Math.sin(t * 1.2) * .18;
      const hx = cx + 14.5, hl = E((p - .35) / .02), pulse = .5 + .5 * Math.sin(t * .95);
      // the light around them
      const warm = k.cl(E((p + .03) / .06) * .5 + hl * .5, 0, 1);
      if (hl > 0) { g.globalAlpha = hl * (.3 + .3 * end + .06 * pulse); g.drawImage(s.halo[0], hx - 58, fy - 62, 112, 88); g.globalAlpha = hl * (.45 + .1 * pulse); g.drawImage(s.halo[1], hx - 40, fy - 6, 80, 13); g.globalAlpha = 1; }
      const shade = (x, y, a, b, al) => { g.globalAlpha = al; g.drawImage(s.shade, x - a, y - b, a * 2, b * 2); };
      shade(x - 1 - sit * .5, fy + .3, 9 + sit * 3, 2.4, .9); if (hl > 0) shade(x - 13, fy + .9, 19, 2.6, .6 * hl); g.globalAlpha = 1;
      const nod = Math.sin(t * .45) * .03 * sit, c1 = k.mix("#131726", "#3a2433", k.cl(B * .6 + end * .75, 0, 1)), c2 = k.mix("#131726", "#6b3c45", k.cl(B * .3 + end * .85, 0, 1)), rim = k.mix("#7f93ad", "#ffbd8e", warm);
      g.save(); g.translate(x + .75, fy - .35); figure(g, rim, rim, "", sd, rc, sit, br, nod); g.translate(-.75, .35); figure(g, c1, c2, k.mix("#2a2c40", "#e09a80", hl), sd, rc, sit, br, nod); g.restore();
      // the one flower
      const sw = Math.sin(t * .8) * .04, hs = 1; g.setTransform(M.a * hs, 0, -M.a * sw, M.a * hs, M.a * hx + M.e, M.a * fy + M.f); if (hl < 1) g.drawImage(s.hero[0], -OX, -OY, BW, BH); if (hl > 0) { g.globalAlpha = hl * (.92 + .08 * pulse); g.drawImage(s.hero[1], -OX, -OY, BW, BH); g.globalAlpha = 1; }
      for (; i < P.length; i++) plant(P[i]); g.setTransform(M);
      // spores rise and drift; a handful near the first touched plants, a slow cloud at the height
      s.S.forEach((c, n) => { const X = c[0] + Math.sin(t * .23 + c[3]) * 9, d = Math.abs(X - x), lone = Math.max(0, 1 - d / 34) * (1 - end * .55) * .75, A = Math.max(B, lone); if (A < .02) return; const v = (c[1] + t * c[5]) % 1, y = h - 16 - v * (h - 78), z = 12 * c[2]; g.globalAlpha = k.cl(A * Math.sin(v * 3.14) * (.62 + .38 * Math.sin(t * 1.1 + c[3] * 3)), 0, 1); g.drawImage(s.sp[B > .1 || n % 2 ? c[4] : 0], X - z / 2, y - z / 2, z, z); }); g.globalAlpha = 1;
      // near leaves
      [[0, 1], [w, -1]].forEach((c, n) => { const a = Math.sin(t * .5 + n * 2) * .014; g.save(); g.translate(c[0], h + 4); g.rotate(a); const X = n ? -94 : -18; g.drawImage(s.fr[n][0], X, -92, 112, 100); if (B > 0) { g.globalAlpha = B; g.drawImage(s.fr[n][1], X, -92, 112, 100); } g.restore(); });
    } };
}
{
// 0 night, 1 grey dawn
const PAL = [
  { sky: [[0, "#070304"], [.3, "#140507"], [.47, "#3a0a0b"], [.59, "#8a1c0e"], [.655, "#d9501a"], [.7, "#ffa24a"], [1, "#2a0807"]], smoke: "#0e0406", sA: .2, lit: "#e0481a", lA: .13, far: "#4d0f0c", far2: "#2c0909", p0: "#5c150d", p1: "#1c0707", p2: "#0a0304", tree: "#1d0707", near: "#160706", near2: "#2a0d09", gl: "#6c240f", bark: "#5a1f10", rim: "#e2531f", water: "#ff8a3c", wood: "#0c0405", lamp: 1 },
  { sky: [[0, "#2c323c"], [.3, "#454c57"], [.47, "#6b727b"], [.59, "#989a9b"], [.655, "#d3c5b0"], [.7, "#f3dcb4"], [1, "#50545a"]], smoke: "#3f4650", sA: .06, lit: "#e9dcc6", lA: .1, far: "#858789", far2: "#64686c", p0: "#74777a", p1: "#3f4347", p2: "#1c1f23", tree: "#33373c", near: "#191c1f", near2: "#2c3034", gl: "#5b6060", bark: "#454a4e", rim: "#d8cbb8", water: "#e4d9c8", wood: "#15161a", lamp: .3 }];
const cxOf = (W) => W * .325, cv = (w, h) => { const c = document.createElement("canvas"); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };
const nearY = (x, W, H, u, k) => { const c = cxOf(W), s = k.ease((x - c + 150 * u) / (74 * u)) * k.ease((c + 184 * u - x) / (76 * u)); return H - (17 + 27 * s + (1 - s * .9) * (1.6 * Math.sin(x / u * .05) + .9 * Math.sin(x / u * .17 + 1))) * u; };
const sites = (W, u, k) => { const n = Math.max(6, Math.round(W / (62 * u))), r = k.rng(41), a = []; for (let i = 0; i < n; i++) a.push({ x: (i + .25 + r() * .5) * W / n, s: .55 + r() * .75, o: r() * 9 }); return a; };
const land = (g, W, H, f, u) => { g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W + 3 * u; x += 3 * u) g.lineTo(x, f(x)); g.lineTo(W + 3 * u, H); g.closePath(); };

function paintSky(g, W, H, u, k, m) {
  const P = PAL[m], r = k.rng(7), hy = H - 56 * u; k.sky(g, W, H, P.sky);
  for (let i = 0, n = Math.min(30, 16 * W / (390 * u)); i < n; i++) {   // long smoke banks, lit from below
    const x = r() * W, y = hy - (14 + r() * 64) * u, w = (40 + r() * 60) * u; g.save(); g.translate(x, y); g.scale(1, .13 + r() * .07); k.glow(g, 0, w * .28, w, P.lit, P.lA * 1.5); k.glow(g, 0, 0, w, P.smoke, P.sA * 2.6, false); g.restore(); }
  sites(W, u, k).forEach((s) => { for (let j = 0; j < 11; j++) { const x = s.x + (j * j * .75 + r() * 5) * u, y = hy - (j * 6 - 1) * u, R = (5 + j * 2.4) * u * (.7 + s.s * .4); if (!m && j < 6) k.glow(g, x - R * .8, y + R * .5, R, P.lit, .16 - j * .02); k.glow(g, x, y, R, P.smoke, P.sA * 3, false); } });
}

function tree(g, x, y, h, seed, c, rim, u, k, bark) {   // a shattered trunk with a few thin limbs left
  const r = k.rng(seed), w = h * .062, le = (r() - .5) * h * .34, sd = r() < .5 ? -1 : 1, V = Array.from({ length: 12 }, r), n = 2 + (V[0] > .45);
  const all = () => { g.beginPath(); g.moveTo(x - w * 1.8, y + u); g.quadraticCurveTo(x - w * .7, y - h * .15, x + le * .8 - w * .5, y - h * .8); g.lineTo(x + le - sd * w * .4, y - h); g.lineTo(x + le * .9, y - h * .84); g.lineTo(x + le + sd * w * .45, y - h * .9); g.lineTo(x + le * .8 + w * .55, y - h * .72); g.quadraticCurveTo(x + w * .8, y - h * .15, x + w * 1.9, y + u); g.fill();
    for (let i = 0; i < n; i++) { const q = .36 + i * .16 + V[i] * .08, d = i % 2 ? sd : -sd, l = h * (.16 + V[i + 3] * .24), a = .15 + V[i + 6] * .75, bx = x + le * q * q, by = y - h * q, mx = bx + d * l * .55, my = by - l * a * .35, ex = bx + d * l, ey = by - l * a, z = w * .42; g.beginPath(); g.moveTo(bx, by + z); g.quadraticCurveTo(mx, my + z * 1.1, ex, ey); g.quadraticCurveTo(mx, my - z * .4, bx, by - z); g.fill(); g.beginPath(); g.moveTo(mx - d * z * .7, my); g.lineTo(mx + d * l * .16, my + l * (V[i + 8] - .62) * .8); g.lineTo(mx + d * z * .7, my); g.fill(); } };
  g.save(); g.fillStyle = rim; g.translate(-.5 * u * (h > 50 * u ? 1.4 : 1), -.3 * u); all(); g.restore(); if (bark) { g.save(); g.fillStyle = bark; all(); g.translate(1.5 * u, .5 * u); g.fillStyle = c; g.globalAlpha = .6; all(); g.translate(1.1 * u, .4 * u); g.globalAlpha = .85; g.clip(); all(); g.restore(); } else { g.fillStyle = c; all(); }
}

function chair(g, x, y, w, h, u, P, lit, k) {
  const sh = (d) => { g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2 - d, y - h + 5 * u); g.quadraticCurveTo(x - w * .28, y - h + 3.6 * u, x, y - h - d); g.quadraticCurveTo(x + w * .28, y - h + 3.6 * u, x + w / 2 + d, y - h + 5 * u); g.lineTo(x + w / 2, y); g.closePath(); g.fill(); [-1, 1].forEach((s) => { g.beginPath(); g.arc(x + s * w * .46, y - h + 3.6 * u, 1.15 * u + d, 0, 7); g.fill(); }); };
  g.fillStyle = P.rim; sh(.55 * u); g.fillStyle = P.wood; sh(0); g.fillStyle = lit; g.beginPath(); g.moveTo(x - w * .34, y); g.lineTo(x - w * .34, y - h + 8 * u); g.quadraticCurveTo(x - w * .16, y - h + 6.6 * u, x, y - h + 4 * u); g.quadraticCurveTo(x + w * .16, y - h + 6.6 * u, x + w * .34, y - h + 8 * u); g.lineTo(x + w * .34, y); g.fill();
  g.fillStyle = k.col(P.rim, .35); for (let i = 0; i < 6; i++) [-1, 1].forEach((d) => g.fillRect(x + d * w * .27 - .3 * u, y - h + (10 + i * 3.6) * u, .6 * u, .6 * u));
}

function fallen(g, x, y, u, P, k) {   // a chair on its back: legs to the table, seat upright, backrest on the grass
  const L = P.lamp, at = (a) => [(a[0] + a[2] * .5) * u, -(a[1] + a[2] * .36) * u], poly = (c, ...a) => { g.fillStyle = c; g.beginPath(); a.forEach((q) => g.lineTo(...at(q))); g.closePath(); g.fill(); };
  const dk = P.wood, md = k.mix(P.wood, P.rim, .34), hi = k.mix(P.wood, P.rim, .85), cl = k.mix("#5b4a46", "#8e2f18", L), cl2 = k.mix("#7a6660", "#7e2a13", L);
  const box = (a, b, c, d, e, f) => { poly(md, [b, c, e], [b, d, e], [b, d, f], [b, c, f]); poly(hi, [a, d, e], [b, d, e], [b, d, f], [a, d, f]); poly(dk, [a, c, e], [b, c, e], [b, d, e], [a, d, e]); };
  g.save(); g.translate(x, y); g.rotate(.03); g.fillStyle = "rgba(0,0,0,.55)"; g.beginPath(); g.ellipse(8 * u, .2 * u, 27 * u, 2.6 * u, 0, 0, 7); g.fill();
  [11.6, 0].forEach((z) => { box(-14, 0, 0, 2, z, z + 2); box(-8, -6.6, 2, 11, z + .4, z + 1.4); box(-14, 0, 11, 13, z, z + 2); });
  box(0, 2.4, 0, 14, -.6, 14.2); poly(cl, [2.4, 2.6, 1], [2.4, 12.8, 1], [2.4, 12.8, 12.6], [2.4, 2.6, 12.6]);
  poly(dk, [2.4, 0, 0], [22, 0, 0], [25.5, 0, 6.8], [25.5, 1.8, 6.8], [22, 1.8, 0], [2.4, 1.8, 0]); poly(hi, [2.4, 1.8, 0], [22, 1.8, 0], [25.5, 1.8, 6.8], [22, 1.8, 13.6], [2.4, 1.8, 13.6]); poly(cl2, [4, 1.8, 2.2], [20.6, 1.8, 2.2], [22.6, 1.8, 6.8], [20.6, 1.8, 11.4], [4, 1.8, 11.4]);
  g.restore();
}

function paintLand(g, W, H, u, k, m) {
  const P = PAL[m], hy = H - 56 * u, c = cxOf(W), r = k.rng(19), ny = (x) => nearY(x, W, H, u, k);
  g.fillStyle = P.far; land(g, W, H, (x) => hy - (2.5 + 2 * Math.sin(x / u * .021) + 1.2 * Math.sin(x / u * .06 + 2)) * u, u); g.fill();   // far ridge and a ruined town
  for (let x = 6 * u; x < W;) { const w = (5 + r() * 9) * u, h = (4 + r() * 8) * u, y = hy + u, q = r(); if (q < .62) { g.fillStyle = q < .3 ? P.far : P.far2; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - h); g.lineTo(x + w * .2, y - h - 2 * u); g.lineTo(x + w * .36, y - h * .75); g.lineTo(x + w * .6, y - h * .85); g.lineTo(x + w * .7, y - h * .5); g.lineTo(x + w, y - h * .42); g.lineTo(x + w, y); g.fill(); if (q < .2) g.fillRect(x + w * .74, y - h - 5 * u, 1.6 * u, h + 5 * u); g.fillStyle = k.col(P.water, .75); for (let i = 0; i < 2; i++) g.fillRect(x + w * (.14 + i * .3), y - h * .56, 1.1 * u, 1.7 * u); } x += w + r() * 16 * u; }
  let q = g.createLinearGradient(0, hy, 0, H); q.addColorStop(0, P.p0); q.addColorStop(.28, P.p1); q.addColorStop(1, P.p2); g.fillStyle = q; land(g, W, H, (x) => hy + .9 * u * Math.sin(x / u * .04), u); g.fill();
  for (let i = 0, n = 26 * W / (390 * u); i < n; i++) {   // shell holes, some full of water that holds the sky
    const d = Math.pow(r(), .8), x = r() * W, y = hy + (4 + d * 34) * u, w = (4 + d * 15) * u * (.6 + r() * .6), h = w * .13; g.fillStyle = k.col(P.p2, .75); g.beginPath(); g.ellipse(x, y, w * 1.2, h * 1.7, 0, 0, 7); g.fill(); g.strokeStyle = k.col(P.rim, .3); g.lineWidth = .6 * u; g.beginPath(); g.ellipse(x, y + h * .2, w * 1.2, h * 1.7, 0, .2, 2.9); g.stroke(); if (i % 5 < 3) { g.fillStyle = k.col(P.water, .8 - d * .15); g.beginPath(); g.ellipse(x, y + h * .3, w * .8, h * .8, 0, 0, 7); g.fill(); g.fillStyle = k.col(P.p2, .5); g.fillRect(x - w * .3, y + h * .2, w * .5, .5 * u); } }
  for (let x = 3 * u, i = 0; x < W; i++, x += (24 + r() * 44) * u) { const d = r(); if (x > c - 74 * u && x < c + 132 * u) continue; tree(g, x, hy + (3 + d * 13) * u, (13 + d * 21) * u, 60 + i, d < .45 ? k.mix(P.tree, P.far, .45) : P.tree, k.col(P.rim, .5), u, k); }
  // the rise
  g.save(); g.translate(0, -.8 * u); g.fillStyle = k.col(P.rim, .8); land(g, W, H, ny, u); g.fill(); g.restore();
  for (let i = 0; i < 18; i++) { const e = i / 17; g.fillStyle = k.mix(P.gl, P.near, 1 - Math.pow(1 - e, 1.7)); land(g, W, H, (x) => ny(x) + (e * 5 + e * e * 21) * u, u); g.fill(); }
  for (let i = 0, n = 46 * W / (390 * u); i < n; i++) { const x = r() * W, e = r(), y = ny(x) + (3 + e * 24) * u, w = (2 + e * 5) * u * (.6 + r() * .7), h = w * .24; g.fillStyle = k.col(P.near, .55); g.beginPath(); g.ellipse(x, y + h * .5, w, h, 0, 0, 7); g.fill(); g.fillStyle = k.mix(P.gl, P.near, .2 + e * .45, .8); g.beginPath(); g.ellipse(x, y, w * .9, h, 0, 3.14, 6.29); g.fill(); }   // clods
  g.lineWidth = .6 * u; for (let i = 0, n = 150 * W / (390 * u); i < n; i++) { const x = r() * W, e = r(), y = ny(x) + e * e * 24 * u; g.strokeStyle = e < .25 ? k.col(P.rim, .5) : k.mix(P.near2, P.rim, .42, .75); g.beginPath(); g.moveTo(x, y + .5 * u); g.lineTo(x + (r() - .3) * 2.4 * u, y - (1 + r() * 2.6) * u); g.stroke(); }
  const fy = H - 43 * u, ty = fy - 16 * u, L = P.lamp, lx = c + 12 * u, ly = ty - 13 * u, warm = (R, a, b) => { const z = g.createRadialGradient(lx, ly + 6 * u, 0, lx, ly + 6 * u, R * u); z.addColorStop(0, k.mix(P.near2, a, L)); z.addColorStop(1, k.mix(P.near, b, L)); return z; };
  g.save(); g.translate(c, fy + 2 * u); g.scale(1, .1); k.glow(g, 0, 0, 84 * u, "#000000", .95, false); g.restore();
  // boot tracks: they all walked away
  for (let i = 0; i < 26; i++) { const e = i / 25, x = c + (70 - 96 * e - 26 * Math.sin(e * 3)) * u + (i % 2 ? 2 : -2) * u * (1 + e), y = fy + (4 + 27 * e * e + 4 * e) * u, z = (.7 + e * .8) * u; g.fillStyle = "rgba(0,0,0,.6)"; g.beginPath(); g.ellipse(x, y, 2 * z, .8 * z, .25, 0, 7); g.fill(); g.strokeStyle = k.col(P.rim, .42 - e * .12); g.lineWidth = .5 * u; g.beginPath(); g.ellipse(x, y + .2 * u, 2 * z, .8 * z, .25, .3, 2.9); g.stroke(); }
  // chairs behind the table, the middle one tallest
  const face = warm(52, "#a8431c", "#240a08"); [-50, -25, 25, 50, 0].forEach((d) => { chair(g, c + d * u, ty, (d ? 15 : 18) * u, (d ? 30 - Math.abs(d) * .05 : 37) * u, u, P, face, k); }); g.fillStyle = k.col(P.near, .72); g.fillRect(c - 58 * u, ty, 116 * u, 14 * u);
  g.fillStyle = P.wood; [-50, -25, 0, 25, 50].forEach((d) => [-6, 5].forEach((e) => g.fillRect(c + (d + e) * u, ty, 1.5 * u, 15 * u)));
  // table
  const quad = (a, b, y0, y1) => { g.beginPath(); g.moveTo(c + a * u * .94, y0); g.lineTo(c + b * u * .94, y0); g.lineTo(c + b * u, y1); g.lineTo(c + a * u, y1); g.closePath(); g.fill(); };
  g.fillStyle = P.wood; [-60, 56].forEach((d) => { g.fillRect(c + d * u, ty, 4 * u, 17 * u); g.fillRect(c + (d - .8) * u, ty + 7 * u, 5.6 * u, 2 * u); g.fillRect(c + (d - .8) * u, fy - u, 5.6 * u, 2.2 * u); }); g.fillRect(c - 58 * u, fy - 5 * u, 116 * u, 1.3 * u);
  g.fillStyle = warm(74, "#a8551f", "#2b0d09"); quad(-66, 66, ty - 5.5 * u, ty); g.fillStyle = P.wood; g.fillRect(c - 66 * u, ty, 132 * u, 3.2 * u); g.fillStyle = k.mix(P.wood, P.rim, .35); g.fillRect(c - 66 * u, ty, 132 * u, .5 * u);
  g.fillStyle = warm(52, "#ffe2a6", "#8d5a34"); quad(-34, 32, ty - 4.9 * u, ty);
  g.strokeStyle = k.col("#7a3a1c", .7); g.lineWidth = .45 * u; for (let i = 0; i < 3; i++) { g.beginPath(); for (let j = 0; j < 9; j++) g.lineTo(c + (-30 + j * 7.2) * u, ty - (1 + i * 1.4 + .7 * Math.sin(j * 1.7 + i * 2)) * u); g.stroke(); }
  [[-28, 0], [-22, 1], [-24, 2], [-16, 0], [-10, 1], [21, 1], [25, 0], [28, 2]].forEach((a) => { const x = c + a[0] * u, y = ty - (1 + a[1] * 1.3) * u, s = Math.sign(x - lx); g.strokeStyle = "rgba(40,12,6,.5)"; g.lineWidth = .8 * u; g.beginPath(); g.moveTo(x, y); g.lineTo(x + s * 4 * u, y + .5 * u); g.stroke(); g.fillStyle = a[0] < 0 ? "#7c1410" : "#1a0c0c"; g.fillRect(x - .95 * u, y - .7 * u, 1.9 * u, .8 * u); g.fillRect(x - .5 * u, y - 2.6 * u, u, 2.4 * u); g.beginPath(); g.arc(x, y - 3 * u, .8 * u, 0, 7); g.fill(); });
  [-48, -57, 45].forEach((d) => { const x = c + d * u, y = ty - 2 * u; g.fillStyle = k.mix(P.rim, "#ffca80", .4); g.fillRect(x - .3 * u, y - 2.6 * u, .6 * u, 2.6 * u); g.fillRect(x - 1.1 * u, y - .4 * u, 2.2 * u, .6 * u); g.beginPath(); g.arc(x, y - 4 * u, 1.6 * u, 0, 3.15); g.fill(); });
  // lamp
  g.fillStyle = "#1c0b08"; g.fillRect(lx - .6 * u, ly - 4 * u, 1.2 * u, 15 * u); g.beginPath(); g.ellipse(lx, ty - 2 * u, 3.8 * u, 1.2 * u, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(lx - 7.5 * u, ly + .5 * u); g.quadraticCurveTo(lx - 5.5 * u, ly - 5 * u, lx, ly - 5.5 * u); g.quadraticCurveTo(lx + 5.5 * u, ly - 5 * u, lx + 7.5 * u, ly + .5 * u); g.fill(); g.strokeStyle = P.rim; g.lineWidth = .6 * u; g.stroke(); g.fillStyle = k.mix("#8b6a4a", "#fff0c4", L); g.beginPath(); g.ellipse(lx, ly + .6 * u, 6.8 * u, 1.3 * u, 0, 0, 7); g.fill();
  // one chair knocked over in the hurry
  fallen(g, c + 91 * u, fy + 3.4 * u, u, P, k);
  // wire
  const x0 = c + 152 * u, step = 40 * u, run = (a, b) => { const pts = []; for (let x = a, i = 0; x < b; i++, x += step) pts.push([x, ny(x) + (4 + (i % 2) * 2) * u, (i % 3 - 1) * 2 * u]); for (let i = 0; i < pts.length; i++) { const [x, y, l] = pts[i], h = (i % 5 === 3 ? 13 : 21) * u; if (pts[i + 1]) { const [X, Y, M] = pts[i + 1]; [.95, .62, .3].forEach((s, n) => { if ((i * 2 + n) % 7 === 5) { g.strokeStyle = k.col(P.rim, .6); g.lineWidth = .65 * u; g.beginPath(); g.moveTo(x + l * s, y - h * s); g.bezierCurveTo(x + 9 * u, y - h * s + 9 * u, x + 17 * u, y - 2 * u, x + 13 * u, y - 7 * u); g.stroke(); return; } const ax = x + l * s, ay = y - h * s, bx = X + M * s, by = Y - ((i + 1) % 5 === 3 ? 13 : 21) * u * s, sag = (3 + n) * u; g.strokeStyle = k.col(P.rim, .72 - n * .14); g.lineWidth = .65 * u; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + bx) / 2, (ay + by) / 2 + sag * 2, bx, by); g.stroke(); for (let j = 1; j < 7; j++) { const e = j / 7, zx = ax + (bx - ax) * e, zy = ay + (by - ay) * e + 4 * sag * e * (1 - e); g.beginPath(); g.moveTo(zx - 1.2 * u, zy - 1.4 * u); g.lineTo(zx + 1.2 * u, zy + 1.4 * u); g.moveTo(zx + 1.2 * u, zy - 1.2 * u); g.lineTo(zx - 1.2 * u, zy + 1.2 * u); g.stroke(); } }); } g.lineCap = "butt"; [[P.rim, -.6], [P.near, 0]].forEach((a) => { g.strokeStyle = a[0]; g.lineWidth = 2.2 * u; g.beginPath(); g.moveTo(x + a[1] * u, y + 3 * u); g.lineTo(x + l + a[1] * u, y - h * 1.06); g.stroke(); }); } }; run(x0, W + step);  if (c - 175 * u > 0) run(c - 175 * u - step * Math.ceil((c - 175 * u) / step), c - 135 * u);
  // near frame
  tree(g, W - 17 * u, H + 2 * u, 88 * u, 5, P.near, k.col(P.rim, .85), u, k, P.bark); tree(g, 13 * u, H + 2 * u, 76 * u, 12, P.near, k.col(P.rim, .85), u, k, P.bark); if (W > 700 * u) tree(g, W * .66, H, 70 * u, 23, P.near, k.col(P.rim, .85), u, k, P.bark);
}

const beam = (k) => { const c = cv(256, 64), g = c.getContext("2d"); for (let x = 0; x < 256; x++) { const e = x / 255, h = 1.5 + 28 * e, a = .62 * Math.pow(1 - e, 1.3) * Math.min(1, x / 6), q = g.createLinearGradient(0, 32 - h, 0, 32 + h); [0, .2, .38, .5, .62, .8, 1].forEach((s, i) => q.addColorStop(s, k.col("#ffc89c", a * [0, .2, .72, 1, .72, .2, 0][i]))); g.fillStyle = q; g.fillRect(x, 32 - h, 1, h * 2); } return c; };
let C = null;
const cache = (g, W, H, u, k) => {
  const S = g.getTransform ? g.getTransform().a || 1 : 1, key = [W, H, u, S].join(); if (C && C.key === key) return C;
  const mk = (f) => { const c = cv(W * S, H * S), q = c.getContext("2d"); q.scale(S, S); f(q); return c; }, dot = (h) => { const c = cv(96, 96); k.glow(c.getContext("2d"), 48, 48, 48, h, 1, false); return c; };
  return C = { key, sky1: mk((q) => paintSky(q, W, H, u, k, 1)), land0: mk((q) => paintLand(q, W, H, u, k, 0)), land1: mk((q) => paintLand(q, W, H, u, k, 1)), fire: dot("#ff6a22"), lamp: dot("#ffb65c"), smoke: dot("#12060a"), beam: beam(k), st: sites(W, u, k) };
};

SC["war-pigs"] = { cd: "black-sabbath-paranoid", song: /^war pigs/i,
  back(g, W, H, u, k) { paintSky(g, W, H, u, k, 0); const c = cache(g, W, H, u, k); g.drawImage(c.land0, 0, 0, W, H); },
  move(g, W, H, u, k, t, p) {
    const c = cache(g, W, H, u, k), hy = H - 56 * u, cx = cxOf(W), a = k.ease((p - .64) / .3), f = (.6 + .4 * k.ease(p / .4)) * (1 - k.ease((p - .64) / .27)), b = k.beat(t, 88), pulse = b.n % 2 ? 0 : b.hit, sp = (s, x, y, rx, ry, al) => { if (al > .004) { g.globalAlpha = Math.min(1, al); g.drawImage(s, x - rx, y - ry, rx * 2, ry * 2); } };
    if (a > 0) { g.globalAlpha = a; g.drawImage(c.sky1, 0, 0, W, H); }
    if (a < 1) {   // slow searchlights from behind the ridge
      g.globalCompositeOperation = "lighter"; const X = W > 700 * u ? [.07, .47, .66, .9] : [.06, .64, .87], n = X.length; for (let i = 0; i < n; i++) { const x = W * X[i], an = -1.571 + (i % 2 ? -.35 : .3) + .5 * Math.sin(t * (.13 + i * .021) + i * 2.1); g.save(); g.translate(x, hy + 2 * u); g.rotate(an); g.globalAlpha = 1 - a; g.drawImage(c.beam, 0, -16 * u, 140 * u, 32 * u); g.restore(); }
      c.st.forEach((s) => { const fl = .8 + .12 * Math.sin(t * 2.3 + s.o) + .08 * Math.sin(t * 5.1 + s.o * 3) + .14 * pulse; sp(c.fire, s.x, hy - 3 * u, 46 * u * s.s, 30 * u * s.s, f * fl * .62); });
      g.globalCompositeOperation = "source-over"; c.st.forEach((s) => { for (let j = -2; j < 3; j++) { const h = (13 - Math.abs(j) * 3.4) * u * s.s * f * (.8 + .25 * Math.sin(t * 3.7 + s.o + j * 2) + .15 * pulse), x = s.x + j * 3 * u * s.s, w = 2.6 * u * s.s, sw = (2 + Math.sin(t * 2.6 + j + s.o)) * u; [["#f0591a", 1], ["#ffc163", .58]].forEach((z) => { g.globalAlpha = Math.min(1, f * 1.2) * .9; g.fillStyle = z[0]; const e = z[1]; g.beginPath(); g.moveTo(x - w * e, hy); g.quadraticCurveTo(x - w * e, hy - h * .5 * e, x + sw * e, hy - (h + 4 * u * f) * e); g.quadraticCurveTo(x + w * 1.1 * e, hy - h * .4 * e, x + w * e, hy); g.fill(); }); } }); }
    for (let i = 0, n = W > 700 * u ? 9 : 5; i < n; i++) { const w = (52 + i % 3 * 16) * u, x = ((i * .37 % 1) * (W + 2 * w) + t * (2.2 + i % 3 * 1.1) * u) % (W + 2 * w) - w; sp(c.smoke, x, hy - (20 + i * 17 % 38) * u, w, 9 * u, .42 * (1 - a * .82)); }
    g.globalAlpha = 1; if (a < 1) g.drawImage(c.land0, 0, 0, W, H); if (a > 0) { g.globalAlpha = a; g.drawImage(c.land1, 0, 0, W, H); }
    const fy = H - 43 * u, ty = fy - 16 * u, lx = cx + 12 * u, ly = ty - 13 * u, L = (1 - .8 * k.ease((p - .84) / .12)) * (.93 + .05 * Math.sin(t * 1.9) + .02 * Math.sin(t * 7.3));
    // the map hangs over the edge and stirs in the wind
    g.globalAlpha = 1; const m0 = cx - 34 * u, mw = 66 * u, yb = (e) => ty + (9 + 1.3 * Math.sin(e * 9 - t * 1.7) + .7 * Math.sin(e * 17 - t * 2.6)) * u; g.fillStyle = k.mix("#a8703c", "#8f8779", a); g.beginPath(); g.moveTo(m0, ty - .2 * u); for (let i = 0; i <= 14; i++) g.lineTo(m0 + mw * i / 14, yb(i / 14)); g.lineTo(m0 + mw, ty - .2 * u); g.fill();
    for (let i = 0; i < 33; i++) { const s = Math.cos(i / 33 * 9 - t * 1.7); g.fillStyle = s > 0 ? "rgba(255,214,150," + (s * .16).toFixed(3) + ")" : "rgba(30,6,4," + (-s * .3).toFixed(3) + ")"; g.fillRect(m0 + mw * i / 33, ty, mw / 33, yb((i + .5) / 33) - ty - .4 * u); }
    g.strokeStyle = "rgba(96,28,16,.7)"; g.lineWidth = .5 * u; for (let j = 0; j < 2; j++) { g.beginPath(); for (let i = 1; i < 14; i++) g.lineTo(m0 + mw * i / 14, ty + (2.4 + j * 3 + Math.sin(i * 1.9 + j * 2)) * u); g.stroke(); }
    g.globalCompositeOperation = "lighter"; sp(c.lamp, lx, ly + 7 * u, 74 * u, 32 * u, .5 * L); sp(c.lamp, lx, ly + u, 15 * u, 9 * u, .8 * L);
    c.st.forEach((s, i) => sp(c.fire, s.x, hy + 5 * u, 44 * u, 8 * u, f * (.24 + .06 * Math.sin(t * 1.3 + i))));
    c.st.forEach((s, i) => sp(c.fire, s.x, H - 20 * u, 62 * u, 17 * u, f * (.1 + .035 * Math.sin(t * 1.7 + i * 2) + .03 * pulse)));
    sp(c.lamp, cx, fy + 15 * u, 92 * u, 13 * u, .16 * L);
    g.globalCompositeOperation = "source-over";
    // a torn sheet caught on the wire
    { const x = cx + 168 * u, y = nearY(x, W, H, u, k) - 13 * u, w = (e) => Math.sin(t * 3 - e * 2) * 1.2 * u; g.globalAlpha = 1; g.fillStyle = k.mix("#c9824a", "#d9d2c6", a); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 5 * u, y + u + w(1)); g.lineTo(x + 10 * u, y + w(2)); g.lineTo(x + 9 * u, y + 5 * u + w(2)); g.lineTo(x + 5 * u, y + 7 * u + w(1)); g.lineTo(x + u, y + 6 * u); g.fill(); }
    // at first light the only red left is in the grass
    const po = k.ease((p - .84) / .1); if (po > 0) { const r = k.rng(77), n = Math.round(W / (15 * u)); g.lineWidth = .6 * u; for (let i = 0; i < n; i++) { const v = (i + r()) / n, x = v * W + Math.sin(v * 40) * 12 * u, z = r(), y = nearY(x, W, H, u, k) + (6 + z * 17) * u, h = (3 + z * 4) * u * po, s = Math.sin(t * 1.1 + x * .05) * .7 * u; g.globalAlpha = po; g.strokeStyle = "#75806d"; g.beginPath(); g.moveTo(x, y); g.lineTo(x + s, y - h); g.stroke(); g.fillStyle = "#c62a1c"; g.beginPath(); g.ellipse(x + s, y - h, (1 + z * .8) * u * po, (.8 + z * .5) * u * po, 0, 0, 7); g.fill(); g.fillStyle = "#4a0d0c"; g.fillRect(x + s - .4 * u, y - h - .2 * u, .8 * u, .7 * u); } }
    // ash falls, embers climb
    const r = k.rng(303), n = Math.round(64 * Math.min(2.4, W / (390 * u))); for (let i = 0; i < n; i++) { const x0 = r(), y0 = r(), z = r(), o = r() * 6.3, em = i % 4 === 0, v = (em ? -9 : 5 + z * 7) * u, span = H + 10 * u, x = (((x0 * W + t * (3 + z * 5) * u + Math.sin(t * .6 + o) * 5 * u) % W) + W) % W, y = (((y0 * span + t * v) % span) + span) % span, s = (.6 + z * z * 1.1) * u; g.globalAlpha = em ? f * (.5 + .3 * Math.sin(t * 2 + o)) : .3 + z * .35; g.fillStyle = em ? "#ff8b3a" : a > .5 ? "#eae6df" : "#c4a294"; g.fillRect(x, y, s, s * (em ? 1 : .7)); }
    g.globalAlpha = 1;
  } };
}
{
  // All lengths are in units of u, measured from the vanishing point (0,0). A thing at X, Y, depth Z lands on X/Z, Y/Z.
  // The viewer's hall ends in a flat wall at Z 1. Behind its open doorway six more rooms follow, each with a doorway of the same size.
  let S = null;
  const D = 34, F = 30.6, TOP = -78, R = 1.36, N = 7, CE = -92, TH = 1.05;
  const Zk = (k) => Math.pow(R, k);
  const make = (x, y, w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); g.translate(-x, -y); f(g); return { c, x, y, w, h }; };
  const put = (g, s, a) => { if (a <= .004) return; g.globalAlpha = Math.min(1, a); g.drawImage(s.c, s.x, s.y, s.w, s.h); g.globalAlpha = 1; };
  const poly = (g, c, ...p) => { if (c) g.fillStyle = c; g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); g.fill(); };
  const lin = (g, x, y, x2, y2, st) => { const q = g.createLinearGradient(x, y, x2, y2); st.forEach((s) => q.addColorStop(s[0], s[1])); return q; };
  // room k (1..7): [wall far from the lamp, wall near it, half width of the room, trim]
  const LIT = [0, ["#24525b", "#5f9490", 41, "#cfe0d6"], ["#8a5a66", "#d09a94", 39.5, "#f6dccd"], ["#5c8288", "#b4cbc4", 41.5, "#eef3e6"], ["#a97f56", "#e6c48a", 39, "#fff0cc"], ["#b57c7c", "#eebfac", 41, "#ffeadb"], ["#a9b8ac", "#f2ead2", 40, "#fffaea"], ["#f3cf8e", "#fff6d8", 40, "#ffffff"]];
  const DIM = ["#173640", "#2b2f40", "#1b3a44", "#2e333c", "#28303f", "#213b42", "#27404a"];

  const hx = (a, b, m) => "#" + [1, 3, 5].map((i) => { const p = parseInt(a.slice(i, i + 2), 16), q = parseInt(b.slice(i, i + 2), 16); return Math.round(p + (q - p) * m).toString(16).padStart(2, "0"); }).join("");

  // what shows of room k through the doorway before it: jambs, ceiling, floor, side walls, end wall with the next doorway
  const room = (g, k, n, lit) => {
    const z0 = Zk(n - 1), z1 = Zk(n), o = D / z0, ot = TOP / z0, of = F / z0, C = LIT[n], hw = C[2], last = n === N, base = DIM[n - 1];
    const wa = lit ? C[0] : base, wb = lit ? C[1] : hx(base, "#4a6870", .22), tr = lit ? C[3] : "#4d6a72";
    const X = hw / z1, cy = CE / z1, fy = F / z1, zi = z0 * TH, X0 = hw / zi;
    g.save(); g.beginPath(); g.rect(-o, ot, 2 * o, of - ot); g.clip();
    g.fillStyle = lin(g, 0, ot, 0, cy, [[0, k.mix(lit ? C[1] : wa, "#0c1c24", lit ? .35 : .5, 1)], [1, k.mix(lit ? C[1] : wa, "#0c1c24", lit ? .12 : .35, 1)]]); g.fillRect(-o, ot, 2 * o, cy - ot);
    // floor boards running to the vanishing point
    g.fillStyle = lin(g, 0, fy, 0, of, [[0, lit ? k.mix(C[1], "#fff2cf", .35, 1) : "#24404a"], [1, lit ? k.mix(C[0], "#d9b48a", .35, 1) : "#142b35"]]); g.fillRect(-o, fy, 2 * o, of - fy);
    g.lineWidth = .3; g.strokeStyle = lit ? k.mix(C[0], "#1a2a30", .55, .4) : "rgba(8,20,28,.5)"; for (let i = -6; i <= 6; i++) { g.beginPath(); g.moveTo(i * 6.5 / z1, fy); g.lineTo(i * 6.5 / z0, of); g.stroke(); }
    // side walls: the right one a little darker, both brighter towards the lamp
    for (const s of [-1, 1]) {
      g.fillStyle = lin(g, s * X, 0, s * o, 0, [[0, k.mix(wb, "#0d2028", s > 0 ? .2 : .04, 1)], [1, k.mix(wa, "#0d2028", s > 0 ? .34 : .16, 1)]]); poly(g, null, s * X, cy, s * X0, CE / zi, s * X0, F / zi, s * X, fy);
      g.fillStyle = k.mix(tr, wa, .35, .8); poly(g, null, s * X, (F - 3.4) / z1, s * X0, (F - 3.4) / zi, s * X0, F / zi, s * X, fy);
      g.strokeStyle = k.mix(tr, wa, .4, .7); g.lineWidth = .35; g.beginPath(); g.moveTo(s * X, 9 / z1); g.lineTo(s * X0, 9 / zi); g.moveTo(s * X, (CE + 4) / z1); g.lineTo(s * X0, (CE + 4) / zi); g.stroke();
      const za = z0 + (z1 - z0) * .42, zb = z0 + (z1 - z0) * .8;   // a framed picture or a side door in every room, by turns
      if (n % 2 === (s > 0 ? 0 : 1)) { poly(g, tr, s * hw / za, -50 / za, s * hw / zb, -50 / zb, s * hw / zb, F / zb, s * hw / za, F / za); poly(g, k.mix(wa, "#0a1a22", .5, 1), s * hw / (za * 1.02), -47 / za, s * hw / (zb * .985), -47 / zb, s * hw / (zb * .985), F / zb, s * hw / (za * 1.02), F / za); }
      else { poly(g, lit ? "#c9a066" : "#4a5450", s * hw / za, -34 / za, s * hw / zb, -34 / zb, s * hw / zb, -4 / zb, s * hw / za, -4 / za); poly(g, k.mix(wa, "#12303a", .55, 1), s * hw / (za * 1.02), -31 / za, s * hw / (zb * .985), -31 / zb, s * hw / (zb * .985), -7 / zb, s * hw / (za * 1.02), -7 / za); }
    }
    // end wall
    g.fillStyle = lin(g, 0, cy, 0, fy, [[0, wb], [.5, k.mix(wa, wb, .7, 1)], [1, k.mix(wa, wb, .35, 1)]]); g.fillRect(-X, cy, 2 * X, fy - cy);
    g.fillStyle = tr; g.fillRect(-X, cy, 2 * X, 2.6 / z1); g.fillRect(-X, (F - 3.4) / z1, 2 * X, 3.4 / z1);
    if (last) { // the innermost room: one tall pale window, all light
      const w = 13 / z1; g.fillStyle = lit ? "#fffdf2" : "#4f737b"; g.fillRect(-w, -58 / z1, 2 * w, 74 / z1); g.fillStyle = lit ? "#f6d79a" : "#24434c"; g.fillRect(-.16, -58 / z1, .32, 74 / z1); for (let i = 1; i < 4; i++) g.fillRect(-w, (-58 + i * 18.5) / z1, 2 * w, .25);
    } else { g.fillStyle = tr; const e = 3.6 / z1; g.fillRect(-D / z1 - e, TOP / z1 - e * 1.3, 2 * D / z1 + 2 * e, (F - TOP) / z1 + e * 1.3); g.fillStyle = k.mix(tr, wa, .55, 1); g.fillRect(-D / z1 - e * .5, TOP / z1 - e * .6, 2 * D / z1 + e, (F - TOP) / z1 + e * .6); }
    // jambs of the doorway we look through
    const i1 = D / zi; g.fillStyle = lit ? k.mix(C[1], "#fff6de", .5, 1) : "#35525b"; g.fillRect(-o, ot, o - i1, of - ot); g.fillStyle = lit ? k.mix(C[1], "#fff6de", .25, 1) : "#2c4750"; g.fillRect(i1, ot, o - i1, of - ot); g.fillStyle = lit ? k.mix(C[0], C[1], .5, 1) : "#213a43"; g.fillRect(-i1, ot, 2 * i1, TOP / zi - ot);
    if (lit) { const zm = z1 / 1.14, ly = -73 / zm; g.save(); g.globalCompositeOperation = "soft-light"; g.fillStyle = lin(g, 0, ot, 0, of, [[0, "rgba(255,244,214,.55)"], [.6, "rgba(255,244,214,.1)"], [1, "rgba(20,40,50,.15)"]]); g.fillRect(-o, ot, 2 * o, of - ot); g.restore(); k.glow(g, 0, ly, 30 / z0, "#ffe3a4", n < 3 ? .45 : .22); }
    lamp(g, n, lit); g.fillStyle = lin(g, 0, TOP, 0, -46, [[0, "rgba(8,24,32,.94)"], [.35, "rgba(8,24,32,.6)"], [1, "rgba(8,24,32,0)"]]); if (ot < -46) g.fillRect(-o, ot, 2 * o, -46 - ot); g.restore();
  };
  const lamp = (g, n, lit) => { const zm = Zk(n) / 1.14, y = -73 / zm, q = 1 / zm; g.fillStyle = lit ? "#6d5638" : "#50656a"; g.fillRect(-.3 * q - .1, CE / zm, .6 * q + .2, y - CE / zm); g.fillStyle = lit ? "#fff7da" : "#5d767b"; g.beginPath(); g.ellipse(0, y, 4.2 * q, 3.4 * q, 0, 0, 7); g.fill(); g.fillStyle = lit ? "#a47a42" : "#3a5157"; g.fillRect(-2.4 * q, y - 3.9 * q, 4.8 * q, 1.1 * q); g.fillRect(-1 * q, y + 3 * q, 2 * q, 1 * q); };
  // the lit room mirrored in the polished floors in front of it: a soft column with the shape of its doorway
  const mirror = (g, k, n) => {
    const a = D / Zk(n - 1), top = F / Zk(n - 1), end = (2 * F - TOP) / Zk(n - 1), c = LIT[n][1], b = n < N ? D / Zk(n) : 0;
    for (let i = 0; i < 4; i++) { const e = a + (i - 1.5) * .8; g.fillStyle = lin(g, 0, top, 0, end, [[0, k.col(c, .11)], [.45, k.col(c, .06)], [1, k.col(c, 0)]]); g.fillRect(-e, top, e - b * .9, end - top); g.fillRect(b * .9, top, e - b * .9, end - top); if (b) { g.globalAlpha = .35; g.fillRect(-b * .9, top, b * 1.8, end - top); g.globalAlpha = 1; } }
  };

  // ---- the hall we stand in ----
  const V = 2.2;   // the wall behind us, seen in a mirror, lies 2.2 deep
  const shape = (g, kd, x, y, w, h, e) => { g.beginPath(); if (kd === 2) { g.ellipse(x + w / 2, y + h / 2, w / 2 + e, h / 2 + e, 0, 0, 7); return; } if (kd === 1) { const r = w / 2 + e; g.moveTo(x - e, y + h + e); g.lineTo(x - e, y + w / 2); g.arc(x + w / 2, y + w / 2, r, Math.PI, 0); g.lineTo(x + w + e, y + h + e); g.closePath(); return; } g.rect(x - e, y - e, w + 2 * e, h + 2 * e); };
  // the hall behind us as the mirrors see it: one picture for all of them, so every mirror shows its own part
  const beyond = (g, k, s) => {
    const l = -s.cl / V, r = s.cr / V, f = F / V; g.fillStyle = "#102a34"; g.fillRect(-s.cl, -60, s.cl + s.cr, 90);
    g.fillStyle = lin(g, 0, -42, 0, f, [[0, "#1a3a45"], [.5, "#3a626a"], [1, "#2b4f59"]]); g.fillRect(l, -42, r - l, f + 42); g.fillStyle = lin(g, 0, f, 0, 21, [[0, "#47696e"], [1, "#24454f"]]); g.fillRect(-s.cl, f, s.cl + s.cr, 10);
    g.fillStyle = "#264852"; g.fillRect(l, 9 / V, r - l, f - 9 / V); g.fillStyle = "#6f9091"; g.fillRect(l, 8 / V, r - l, .4); g.fillStyle = "#54757a"; g.fillRect(l, f - 2, r - l, 2);
    for (const [q, X] of [[-1, s.cl], [1, s.cr]]) { quad(g, q < 0 ? "#2c515b" : "#1a3842", q, X, V, 1.05, CE, F); quad(g, q < 0 ? "#203f49" : "#132e38", q, X, V, 1.05, 9, F); quad(g, "#55777b", q, X, V, 1.05, 7.8, 8.9); quad(g, "#54757a", q, X, V, 1.05, F - 4.5, F); }
    // the two tall windows on the right, still pale
    for (const [a, b] of [[2.08, 1.78], [1.62, 1.34]]) { quad(g, "#7d9a9b", 1, s.cr, a + .03, b - .03, -65, 14); g.fillStyle = lin(g, 0, -30, 0, 8, [[0, "#6f9da7"], [1, "#dfe6d6"]]); quad(g, null, 1, s.cr, a, b, -62, 11); const m = (a + b) / 2; quad(g, "#46666e", 1, s.cr, m + .01, m - .01, -62, 11); for (let i = 1; i < 4; i++) quad(g, "#46666e", 1, s.cr, a, b, -62 + i * 18.2, -60.6 + i * 18.2); }
    // their light: slanting panes on the far wall and on the left wall, blurred by a few offset passes
    const pane = (x, y, w, sk) => { for (let e = 0; e < 4; e++) for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) { const X = x + i * w * .54, Y = y + j * 8.2 + i * sk, m = .5 - e * .28, w2 = w * .46; poly(g, k.col(j < 2 ? "#c3d8d0" : "#e4e4d2", .15), X - m, Y - m, X + w2 + m, Y + sk * .85 - m, X + w2 + m, Y + sk * .85 + 6.8 + m, X - m, Y + 6.8 + m); } };
    if (r > 84) pane(67, -31, 11, 1.6); else pane(r - 10, -29, 6.5, 1);
    if (l < -84) { g.fillStyle = "#7d9a9b"; g.fillRect(-76.4, -34, 11.8, 41); g.fillStyle = lin(g, 0, -33, 0, 6, [[0, "#6c98a2"], [1, "#d5dfd1"]]); g.fillRect(-75.4, -33, 9.8, 39); g.fillStyle = "#46666e"; g.fillRect(-70.8, -33, .6, 39); for (let i = 1; i < 4; i++) g.fillRect(-75.4, -33 + i * 9.8, 9.8, .5); poly(g, "rgba(196,214,206,.42)", -75.4, -33.4, -72.2, -33.4, -72.8, 9, -76, 9); g.fillStyle = "rgba(200,220,210,.22)"; g.fillRect(-75.4, f + .6, 9.8, 5); }
    else { pane(-s.mx - 6, -28, 10, -1.4); }
    if (r > 230) pane(188, -29, 11, 1.4);
  };
  const glass = (g, k, s, v) => { // a mirror hanging or standing against the wall; kd 0 square with a crest, 1 arched, 2 oval
    const { kd, x, y, w, h } = v, m = x + w / 2;
    g.fillStyle = "rgba(4,14,20,.1)"; for (let i = 0; i < 4; i++) { shape(g, kd, x + 1 + i * .4, y + 1.6 + i * .6, w, h, 2.6); g.fill(); }
    if (!kd) { g.fillStyle = "#a98a5e"; g.beginPath(); g.moveTo(m - 8, y - 1.6); g.quadraticCurveTo(m - 4, y - 3, m - 2.6, y - 6); g.quadraticCurveTo(m, y - 8.4, m + 2.6, y - 6); g.quadraticCurveTo(m + 4, y - 3, m + 8, y - 1.6); g.fill(); g.fillStyle = "#5d4c39"; g.beginPath(); g.arc(m, y - 4.7, 1.1, 0, 7); g.fill(); }
    for (const [e, c] of [[2.2, "#6e5c46"], [1.9, "#b7966a"], [1.2, "#84694a"], [.6, "#2f2f2c"]]) { g.fillStyle = c; shape(g, kd, x, y, w, h, e); g.fill(); }
    if (kd === 1) { g.fillStyle = "#c3a272"; g.beginPath(); g.arc(m, y - 2.4, 1.5, 0, 7); g.fill(); g.fillStyle = "#6e5c46"; g.fillRect(x - 2.8, y + h + 1.2, w + 5.6, 1.4); }
    g.save(); shape(g, kd, x, y, w, h, 0); g.clip(); beyond(g, k, s);
    // silvered glass: cooler and darker towards the edge, one very soft slanting sheen
    g.fillStyle = lin(g, x, y, x + w, y + h, [[0, "rgba(214,234,226,.17)"], [.3, "rgba(214,234,226,.03)"], [.42, "rgba(224,238,228,.14)"], [.56, "rgba(224,238,228,.12)"], [.66, "rgba(120,160,160,0)"], [1, "rgba(8,24,32,.3)"]]); g.fillRect(x, y, w, h);
    g.lineWidth = 1.6; g.strokeStyle = "rgba(6,20,28,.3)"; shape(g, kd, x, y, w, h, 0); g.stroke(); g.lineWidth = .35; g.strokeStyle = "rgba(214,232,222,.4)"; shape(g, kd, x, y, w, h, -1.3); g.stroke(); g.restore(); };
  // what the opened rooms add to the mirrors: warm light on the wall and floor behind us, and a lit edge on the gilt
  const warmth = (g, k, s) => { for (const v of s.mir) { if (Math.abs(v.x) > 95) continue; const { kd, x, y, w, h } = v, q = Math.sign(x), n = q > 0 ? x : x + w, o = q > 0 ? x + w : x;
    g.save(); shape(g, kd, x, y, w, h, 0); g.clip(); g.fillStyle = lin(g, n, 0, o, 0, [[0, "rgba(255,190,130,.5)"], [.5, "rgba(240,160,130,.24)"], [1, "rgba(220,140,130,.06)"]]); g.fillRect(x, y, w, F / V - y); g.fillStyle = lin(g, n, 0, o, 0, [[0, "rgba(255,214,150,.8)"], [1, "rgba(250,180,130,.25)"]]); g.fillRect(x, F / V, w, 10); g.restore();
    g.strokeStyle = lin(g, n - q * 2, 0, n + q * 6, 0, [[0, "rgba(255,220,160,.8)"], [1, "rgba(255,200,140,0)"]]); g.lineWidth = .8; shape(g, kd, x, y, w, h, 1.5); g.stroke(); } };
  const sideDoor = (g, k, x, kind) => { // half width 14, middle x: kind 0 shut, 1 open on a dim room with a moonlit window, 2 a pair of glazed leaves
    const b = 14, t = -56; g.fillStyle = "#52737a"; g.fillRect(x - b - 4, t - 5, 2 * b + 8, F - t + 5); g.fillStyle = "#7f9c9c"; g.fillRect(x - b - 5, t - 6.5, 2 * b + 10, 2); g.fillRect(x - b - 4, t - 4, .7, F - t + 4); g.fillStyle = "#304f59"; g.fillRect(x - b - 1.6, t - 1.6, 2 * b + 3.2, F - t + 1.6);
    if (!kind) { g.fillStyle = "#24434d"; g.fillRect(x - b, t, 2 * b, F - t); for (const s of [-1, 1]) for (const v of [[-51, 30], [-16, 18], [7, 18]]) { const px = x + (s < 0 ? -11.6 : 2.6); g.fillStyle = "#132d37"; g.fillRect(px, v[0], 9, v[1]); g.fillStyle = "#2c505a"; g.fillRect(px + .8, v[0] + .9, 8.2, v[1] - .9); } g.fillStyle = "#0e242d"; g.fillRect(x - .3, t, .6, F - t); g.fillStyle = "#d2b27c"; g.fillRect(x + 1.2, -6, .9, 4.4); return; }
    if (kind === 2) { g.fillStyle = "#24434d"; g.fillRect(x - b, t, 2 * b, F - t); g.fillStyle = "#52737a"; g.fillRect(x - b, t + 13, 2 * b, 1.6); const pn = (px, py, pw, ph) => { g.fillStyle = "#12303a"; g.fillRect(px - .5, py - .5, pw + 1, ph + 1); g.fillStyle = lin(g, 0, t, 0, 8, [[0, "#3d6470"], [1, "#89a9a8"]]); g.fillRect(px, py, pw, ph); poly(g, "rgba(226,236,224,.13)", px, py + ph, px + pw * .6, py, px + pw, py, px + pw * .4, py + ph); };
      for (let i = 0; i < 4; i++) pn(x - 12.4 + i * 6.4, t + 2, 5.4, 9.6); for (const s of [-1, 1]) { const l = x + (s < 0 ? -12.2 : 1.8); for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) pn(l + i * 5.5, t + 17 + j * 11.4, 4.8, 10.2); g.fillStyle = "#132d37"; g.fillRect(l, 9, 10.3, 16); g.fillStyle = "#2c505a"; g.fillRect(l + .8, 10, 9.5, 15); } g.fillStyle = "#0e242d"; g.fillRect(x - .3, t + 14.6, .6, F - t - 14.6); g.fillStyle = "#d2b27c"; g.fillRect(x - 1.6, -4, .8, 4.4); g.fillRect(x + .9, -4, .8, 4.4); return; }
    g.save(); g.beginPath(); g.rect(x - b, t, 2 * b, F - t); g.clip(); g.fillStyle = "#6c8c8e"; g.fillRect(x - b, t, 2 * b, F - t); const z = 1.018; g.fillStyle = "#3b3742"; g.fillRect((x - b) / z, t / z, 2 * b / z, (F - t) / z);
    g.beginPath(); g.rect((x - b) / z, t / z, 2 * b / z, F - t / z); g.clip(); const y2 = F / 1.5; g.fillStyle = lin(g, 0, t, 0, y2, [[0, "#2c3340"], [1, "#6a5760"]]); g.fillRect(x - 40, t, 80, y2 - t); g.fillStyle = "#1d2c38"; g.fillRect(x - 40, y2, 80, 20); const m = x / z - Math.sign(x) * 3; g.fillStyle = "#8d7a80"; g.fillRect(x - 40, y2 - 2, 80, 2); g.fillStyle = "#1d2c38";
    g.fillStyle = "#8d7a80"; g.fillRect(m - 6.6, -34, 13.2, 46); g.fillStyle = lin(g, 0, -33, 0, 11, [[0, "#6f9aa3"], [1, "#d5e0d4"]]); g.fillRect(m - 5.6, -33, 11.2, 44); g.fillStyle = "#6c6470"; g.fillRect(m - .35, -33, .7, 44); for (let i = 1; i < 4; i++) g.fillRect(m - 5.6, -33 + i * 11, 11.2, .6); g.globalAlpha = .4; poly(g, "#b9cfc8", m - 5, y2 + .6, m + 5, y2 + .6, m + 9, F, m - 4, F); g.globalAlpha = 1; g.restore(); };
  const chair = (g, x, d) => { g.save(); g.translate(x, F + 1.6); g.scale(d, 1); g.fillStyle = "rgba(3,12,18,.32)"; g.beginPath(); g.ellipse(0, -.2, 7, 1.1, 0, 0, 7); g.fill(); g.fillStyle = "#0d2028"; g.fillRect(-5, -11, 1.1, 11); g.fillRect(4, -10, 1.1, 10); g.fillRect(-5, -26, 1.1, 16); g.fillRect(1.6, -10, .8, 9); g.fillStyle = "#8b5f68"; g.fillRect(-5, -11.6, 10.4, 2); g.fillRect(-4.4, -25, 1.8, 13); g.fillStyle = "#c08f8d"; g.fillRect(-5, -12, 10.4, .6); g.restore(); };
  const shade = (g, x, w) => { g.fillStyle = "rgba(3,12,18,.16)"; for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(x, F + 1.2, w - i * 1.4, 2 - i * .4, 0, 0, 7); g.fill(); } };
  const consoleTable = (g, x) => { const y = F - 15; shade(g, x, 21); for (const q of [-1, 1]) poly(g, q < 0 ? "#6d4f49" : "#4c3a3b", x + q * 15 - 1, y + 4, x + q * 15 + 1, y + 4, x + q * 15.6 + .5, F + 1, x + q * 15.6 - .5, F + 1); g.fillStyle = "#5a4342"; g.fillRect(x - 16.4, y + 1, 32.8, 4.4); g.fillStyle = "#7d5b53"; g.fillRect(x - 15.6, y + 1.7, 15, 3); g.fillRect(x + .6, y + 1.7, 15, 3); g.fillStyle = "#c9a874"; g.fillRect(x - 8.6, y + 2.8, 1.2, .7); g.fillRect(x + 7.4, y + 2.8, 1.2, .7); g.fillStyle = "#a57f70"; g.fillRect(x - 18, y, 36, 1.2); g.fillStyle = "#463536"; g.fillRect(x - 15, F - 4, 30, .9);
    g.save(); g.translate(x + 11, y); g.strokeStyle = "#1a2f35"; g.lineCap = "round"; for (const [a, h, b] of [[-5, 19, -3], [1.5, 23, 3], [6, 16, 4]]) { g.lineWidth = .55; g.beginPath(); g.moveTo(0, -7); g.quadraticCurveTo(b * .2, -7 - h * .5, a, -7 - h); g.moveTo(a * .4, -7 - h * .52); g.lineTo(a * .4 + b * .8, -9 - h * .72); g.stroke(); g.fillStyle = "#d9b4a6"; for (let i = 0; i < 5; i++) { const f = .5 + i * .12; g.beginPath(); g.arc(a * f * f + (i % 2 ? .8 : -.8), -7 - h * f, .75, 0, 7); g.fill(); } } g.fillStyle = "#b98482"; g.beginPath(); g.moveTo(-1.2, -8); g.quadraticCurveTo(-4.4, -4.5, -2, 0); g.lineTo(2, 0); g.quadraticCurveTo(4.4, -4.5, 1.2, -8); g.fill(); g.fillStyle = "#8b5f68"; g.beginPath(); g.moveTo(-1.2, -8); g.quadraticCurveTo(-4.4, -4.5, -2, 0); g.lineTo(-.6, 0); g.quadraticCurveTo(-2.4, -4.5, -.2, -8); g.fill(); g.restore();
    g.fillStyle = "#35525a"; g.fillRect(x - 13, y - 1.4, 9, 1.4); g.fillStyle = "#8b5f68"; g.fillRect(x - 12.4, y - 2.6, 7.6, 1.2); };
  const bench = (g, x) => { shade(g, x, 20); for (const q of [-15.5, -.4, 14.6]) { g.fillStyle = "#0d2028"; g.fillRect(x + q, F - 6, 1, 7); } g.fillStyle = "#4c3a3b"; g.fillRect(x - 17, F - 7, 34, 1.6); g.fillStyle = "#8b5f68"; g.fillRect(x - 16.6, F - 10, 33.2, 3); g.fillStyle = "#c08f8d"; g.fillRect(x - 16.6, F - 10.4, 33.2, .8); g.fillStyle = "#6c4a54"; for (const q of [-8.3, 0, 8.3]) g.fillRect(x + q - .2, F - 9.6, .4, 2.6); };
  const painting = (g, x) => { // quiet hills under a pale evening sky
    const y = -42, w = 34, h = 25, l = x - w / 2; g.fillStyle = "rgba(4,14,20,.12)"; for (let i = 0; i < 3; i++) g.fillRect(l - 1.6 + i * .6, y - 1 + i * .8, w + 5, h + 5); for (const [e, c] of [[2.2, "#6e5c46"], [1.8, "#b7966a"], [1.1, "#84694a"], [.5, "#2f2f2c"]]) { g.fillStyle = c; g.fillRect(l - e, y - e, w + 2 * e, h + 2 * e); }
    g.save(); g.beginPath(); g.rect(l, y, w, h); g.clip(); g.fillStyle = lin(g, 0, y, 0, y + h, [[0, "#4d6f7a"], [.6, "#b99a92"], [1, "#d6b79c"]]); g.fillRect(l, y, w, h); [["#6f7f86", 14, .16, 2.2, 0], ["#4c666c", 17.5, .23, 1.8, 2], ["#2c4a50", 21, .13, 1.6, 4]].forEach((v) => { g.fillStyle = v[0]; g.beginPath(); g.moveTo(l, y + h); for (let i = 0; i <= w; i++) g.lineTo(l + i, y + v[1] + Math.sin(i * v[2] + v[4]) * v[3]); g.lineTo(l + w, y + h); g.fill(); }); g.fillStyle = "#1e373d"; for (const [a, r] of [[8, 1.8], [10.6, 1.3], [26, 1.5]]) { g.fillRect(l + a - .15, y + 18, .3, 3.6); g.beginPath(); g.ellipse(l + a, y + 17.4, r * .6, r * 1.5, 0, 0, 7); g.fill(); } g.fillStyle = "rgba(8,24,32,.25)"; g.fillRect(l, y, w, .8); g.restore(); };
  const clock = (g, x) => { const y = F - 56; shade(g, x, 10); g.fillStyle = "#342f37"; g.fillRect(x - 6, y + 17, 12, 27); g.fillStyle = "#5e5052"; g.fillRect(x - 6, y + 17, .8, 27); g.fillStyle = "#3f3a40"; g.fillRect(x - 7.6, y + 2, 15.2, 15); g.fillRect(x - 7.6, F - 12, 15.2, 13); g.fillStyle = "#6f5c58"; g.fillRect(x - 8.4, y + 16, 16.8, 1.1); g.fillRect(x - 8.4, F - 12.6, 16.8, 1.1); g.fillRect(x - 8.4, y + 1.6, 16.8, 1); g.fillStyle = "#4d4346"; g.beginPath(); g.moveTo(x - 8, y + 1.8); g.quadraticCurveTo(x - 3, y + 1, x, y - 4); g.quadraticCurveTo(x + 3, y + 1, x + 8, y + 1.8); g.fill(); g.fillStyle = "#2c2a32"; g.fillRect(x - 5.4, F - 9.4, 10.8, 7.6);
    g.fillStyle = "#b7966a"; g.beginPath(); g.arc(x, y + 9.3, 5.7, 0, 7); g.fill(); g.fillStyle = "#a9bab2"; g.beginPath(); g.arc(x, y + 9.3, 4.9, 0, 7); g.fill(); g.fillStyle = "#5d6c68"; for (let i = 0; i < 12; i++) g.fillRect(x + Math.sin(i * Math.PI / 6) * 4.1 - .2, y + 9.3 + Math.cos(i * Math.PI / 6) * 4.1 - .2, .4, .4); g.strokeStyle = "#24343a"; g.lineWidth = .5; g.beginPath(); g.moveTo(x - 1.8, y + 7.6); g.lineTo(x, y + 9.3); g.lineTo(x + 1.6, y + 6.2); g.stroke(); g.fillStyle = "#10252d"; g.fillRect(x - 3.6, y + 20, 7.2, 21); };
  const zs = (s, X, z, y) => [s * X / z, y / z];
  const quad = (g, c, s, X, a, b, y1, y2) => poly(g, c, ...zs(s, X, a, y1), ...zs(s, X, b, y1), ...zs(s, X, b, y2), ...zs(s, X, a, y2));
  const windowsOf = (s) => { const L = []; const f = (sd, X, reach) => { const e = X / reach; for (let z = .935, i = 0; z - .1 > e - .03 && i < 4; z -= .165, i++) L.push([sd, X, z, z - .105]); }; f(1, s.cr, s.R); return L; };

  const hall = (g, k, s) => {
    const { cl, cr, L, R: rr, B, T } = s, r = k.rng(12);
    // front wall
    g.fillStyle = lin(g, 0, -70, 0, F, [[0, "#14313b"], [.55, "#23474f"], [1, "#1d3c46"]]); g.fillRect(-cl, T, cl + cr, F - T);
    k.glow(g, 0, -10, 120, "#7fa8a2", .16);
    // dado, panel mouldings, skirting
    g.fillStyle = "#1a3741"; g.fillRect(-cl, 9, cl + cr, F - 9); g.fillStyle = "#668488"; g.fillRect(-cl, 8, cl + cr, .7); g.fillStyle = "#0f262f"; g.fillRect(-cl, 9.6, cl + cr, .8);
    g.fillStyle = "#35565e"; g.fillRect(-cl, F - 5, cl + cr, 5); g.fillStyle = "#6d8b8d"; g.fillRect(-cl, F - 5, cl + cr, .5);
    for (const v of s.mir) { const m = v.x + v.w / 2, w = v.pw; if (!w) continue; g.strokeStyle = "#3f6169"; g.lineWidth = .6; g.strokeRect(m - w, -60, 2 * w, 65); g.strokeStyle = "#112a34"; g.strokeRect(m - w + .7, -59.3, 2 * w, 65); g.strokeStyle = "#35555e"; g.strokeRect(m - w, 12.5, 2 * w, 10.5); }
    for (const v of s.mir) glass(g, k, s, v); for (const v of s.door) sideDoor(g, k, v[0], v[1]);
    if (s.bench) { painting(g, -194); bench(g, -194); } if (s.table) consoleTable(g, 196); if (s.clock) clock(g, s.clock);
    // the great doorway: casing and its corner shadow
    g.fillStyle = "rgba(4,14,20,.35)"; g.fillRect(D + 7, T, 4, F - T); for (const q of [-1, 1]) { const c = (a, w, h) => { g.fillStyle = h; g.fillRect(q > 0 ? D + a : -D - a - w, TOP - 8, w, F - TOP + 8); }; c(0, 8, "#7d9999"); c(0, 1.4, "#c4d2c8"); c(2.6, 1, "#4c6c73"); c(3.6, 2.6, "#92adaa"); c(7, 1, "#45646c"); g.fillStyle = "#a9beb7"; g.fillRect(q > 0 ? D - .4 : -D - 9, F - 9, 9.4, 9); g.fillStyle = "#5b7a7e"; g.fillRect(q > 0 ? D - .4 : -D - 9, F - 9, 9.4, .8); }
    // floor: large pale and dark stone tiles in perspective, then the wall mirrored in them
    g.fillStyle = lin(g, 0, F, 0, B, [[0, "#2d4e57"], [.5, "#1c3a45"], [1, "#0f2630"]]); g.fillRect(-L, F, L + rr, B - F);
    g.save(); g.beginPath(); g.rect(-L, F, L + rr, B - F); g.clip(); const dz = .078, tw = 17;
    for (let j = 0; j < 8; j++) { const a = 1 - j * dz, b = a - dz; for (let n = Math.floor(-L / tw) - 1; n * tw * 1 < rr + tw; n++) { if ((n + j) & 1) { g.fillStyle = k.mix("#7fa09f", "#c9a49b", r() * .5, .1 + r() * .06); poly(g, null, n * tw / a, F / a, (n + 1) * tw / a, F / a, (n + 1) * tw / b, F / b, n * tw / b, F / b); } } g.fillStyle = "rgba(6,20,28,.4)"; g.fillRect(-L, F / b, L + rr, .35); }
    g.strokeStyle = "rgba(6,20,28,.3)"; g.lineWidth = .4; for (let n = Math.floor(-L / tw); n * tw < rr; n++) { g.beginPath(); g.moveTo(n * tw, F); g.lineTo(n * tw / .5, F / .5); g.stroke(); }
    const q = g.getTransform(), cw = g.canvas.width, ch = g.canvas.height, tmp = make(0, 0, cw, B - F + 1, 1, () => {}); tmp.c.height = Math.ceil((B - F) * q.a); const tg = tmp.c.getContext("2d"), fy = q.f + F * q.d; tg.translate(0, fy); tg.scale(1, -1); tg.drawImage(g.canvas, 0, 0, cw, fy, 0, 0, cw, fy); tg.setTransform(1, 0, 0, 1, 0, 0); tg.globalCompositeOperation = "destination-in"; tg.fillStyle = lin(tg, 0, 0, 0, tmp.c.height, [[0, "#000"], [1, "rgba(0,0,0,.25)"]]); tg.fillRect(0, 0, cw, tmp.c.height);
    g.save(); g.beginPath(); g.rect(-cl, F, cl + cr, B); g.clip(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = .3; g.drawImage(tmp.c, 0, fy); g.restore(); g.restore();
    // side walls, coming towards us
    for (const [sd, X, reach] of [[-1, cl, L], [1, cr, rr]]) {
      const e = X / reach * .97, wx = sd * X; g.fillStyle = lin(g, wx, 0, sd * reach, 0, [[0, sd < 0 ? "#2a4e57" : "#122c36"], [1, sd < 0 ? "#132e38" : "#0a1c25"]]); quad(g, null, sd, X, 1, e, -170, F);
      quad(g, sd < 0 ? "#22424c" : "#0f2731", sd, X, 1, e, 9, F); quad(g, "#5a797e", sd, X, 1, e, 7.8, 8.6); quad(g, "#2f505a", sd, X, 1, e, F - 5, F); quad(g, "#54747a", sd, X, 1, e, F - 5, F - 4.5); g.fillStyle = "rgba(3,12,18,.4)"; g.fillRect(wx - .5, T, 1, F - T);
      if (sd < 0) for (let z = .95, n = 0; z - .1 > e && n < 3; z -= .2, n++) { quad(g, "#5e7f84", -1, X, z + .012, z - .112, -60, F); quad(g, "#8ba6a4", -1, X, z + .02, z - .12, -63, -60); quad(g, "#0f2731", -1, X, z, z - .1, -56, F); quad(g, "#1e3c47", -1, X, z - .007, z - .046, -51, 2); quad(g, "#1e3c47", -1, X, z - .054, z - .093, -51, 2); quad(g, "#1e3c47", -1, X, z - .007, z - .046, 7, 25); quad(g, "#1e3c47", -1, X, z - .054, z - .093, 7, 25); quad(g, "#d2b27c", -1, X, z - .049, z - .053, -4, 1); }
    }
    // windows on the right, and the pale shapes they lay on the floor
    for (const [sd, X, a, b] of windowsOf(s)) {
      g.save(); g.beginPath(); g.rect(-L, F, L + rr, B - F); g.clip(); for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) { const z1 = a - .006 - j * (a - b) * .5, z2 = z1 - (a - b) * .42, x1 = X - 10 - i * 19, x2 = x1 - 16, sh = .03 * i; g.fillStyle = k.mix("#b9d3cc", "#e6e2d2", .4, .3 - i * .055); const pt = (x, z) => [x / (z - sh), F / (z - sh)]; poly(g, null, ...pt(x1, z1), ...pt(x2, z1 - .03), ...pt(x2, z2 - .03), ...pt(x1, z2)); } g.restore();
      quad(g, "#5a7a80", sd, X, a + .012, b - .012, -66, 14); quad(g, "#8aa6a5", sd, X, a + .016, b - .016, 12, 15); const p1 = zs(sd, X, a, 0), p2 = zs(sd, X, b, 0); g.fillStyle = lin(g, 0, -64, 0, 14, [[0, "#416c7a"], [.6, "#8db0b2"], [1, "#d9dccb"]]); quad(g, null, sd, X, a, b, -62, 11);
      g.save(); g.beginPath(); [[a, -62], [b, -62], [b, 11], [a, 11]].forEach((v) => g.lineTo(...zs(sd, X, v[0], v[1]))); g.clip(); g.fillStyle = "#4b7179"; g.beginPath(); g.moveTo(p1[0] - 2, 30); for (let x = p1[0] - 2; x < p2[0] + 4; x += 1.5) g.lineTo(x, 5 + Math.sin(x * .31) * 2.2 + Math.sin(x * .9) * .9); g.lineTo(p2[0] + 4, 30); g.fill(); g.restore();
      const m = (a + b) / 2; quad(g, "#36555e", sd, X, m + .0035, m - .0035, -62, 11); for (let i = 1; i < 4; i++) quad(g, "#36555e", sd, X, a, b, -62 + i * 18.2, -60.9 + i * 18.2);
      quad(g, "#c7d4c9", sd, X, a, a - .004, -62, 11);
    }
    if (s.chair) chair(g, 229, -1);
    // darker near edges, heavier overhead
    g.fillStyle = lin(g, -L, 0, -L + 70, 0, [[0, "rgba(5,14,20,.62)"], [1, "rgba(5,14,20,0)"]]); g.fillRect(-L, T, 70, B - T); g.fillStyle = lin(g, rr, 0, rr - 70, 0, [[0, "rgba(5,14,20,.55)"], [1, "rgba(5,14,20,0)"]]); g.fillRect(rr - 70, T, 70, B - T); g.fillStyle = lin(g, 0, T, 0, -20, [[0, "#081820"], [.45, "rgba(8,24,32,.72)"], [1, "rgba(8,24,32,0)"]]); g.fillRect(-L, T, L + rr, -20 - T);
  };
  // light from the innermost room: out through every doorway, over the floor, up the near side walls
  const flood = (g, k, s) => {
    const zf = .5; g.save(); g.beginPath(); g.rect(-s.L, F, s.L + s.R, s.B - F); g.clip(); g.globalCompositeOperation = "lighter";
    for (let i = 0; i < 9; i++) { const a = D * (.62 + i * .06), b = a * (1.02 + i * .085); g.fillStyle = lin(g, 0, F, 0, s.B, [[0, "rgba(255,200,130,.075)"], [.6, "rgba(246,186,136,.07)"], [1, "rgba(226,164,136,.075)"]]); poly(g, null, -a, F, a, F, b / zf, F / zf, -b / zf, F / zf); }
    g.strokeStyle = "rgba(255,240,206,.35)"; g.lineWidth = .35; for (let n = -1; n <= 1; n++) { g.beginPath(); g.moveTo(n * 17, F); g.lineTo(n * 34, F * 2); g.stroke(); } g.restore();
    g.save(); g.globalCompositeOperation = "lighter"; for (const q of [-1, 1]) { g.fillStyle = lin(g, q * D, 0, q * (D + 9), 0, [[0, "rgba(255,226,170,.6)"], [.25, "rgba(250,190,150,.28)"], [1, "rgba(214,150,140,.05)"]]); for (let i = 0; i < 16; i++) { g.globalAlpha = (i + 1) / 17; g.fillRect(q > 0 ? D : -D - 8, TOP + 4 + i * 3, 8, 3); } g.globalAlpha = 1; g.fillRect(q > 0 ? D : -D - 8, TOP + 52, 8, F - TOP - 52); } g.restore();
    k.glow(g, 0, 0, 175, "#d08a78", .34); g.save(); g.translate(0, F + 8); g.scale(3, .5); k.glow(g, 0, 0, 62, "#f0b482", .42); g.restore();
    if (s.cl < 230) { g.globalAlpha = .13; quad(g, "#f2b394", -1, s.cl, 1, s.cl / s.L * .97, -170, F); g.globalAlpha = 1; }
  };
  let G = null;
  const place = (W, H, u, k) => { // where everything stands
    if (G && G.W === W && G.H === H && G.u === u) return G;
    const w = W / u, h = H / u, vx = w * .34, vy = h - 54, s = G = { W, H, u, vx, vy, L: vx, R: w - vx, T: -vy, B: h - vy, cl: w < 520 ? vx - 32 : Math.min(vx - 60, 250), cr: w < 520 ? (w - vx) * .62 : Math.min((w - vx) * .64, 380) };
    const ml = Math.min(72, (s.cl + 43) / 2), mr = Math.min(74, (s.cr + 43) / 2); s.mx = ml; s.mir = [{ kd: 1, x: -ml - 10, y: -46, w: 20, h: 65, pw: Math.min(19, s.cl - ml - 3, ml - 45) }, { kd: 0, x: mr - 10, y: -47, w: 20, h: 66, pw: Math.min(19, s.cr - mr - 3, mr - 45) }];
    s.mir.forEach((v) => { if (v.pw < 14) v.pw = 0; }); s.door = []; if (s.cr > 151) s.door.push([130, 1]); if (s.cr > 283) s.door.push([262, 2]); if (s.cl > 150) s.door.push([-130, 0]);
    s.table = s.cr > 220; if (s.table) s.mir.push({ kd: 2, x: 183, y: -43, w: 26, h: 38, pw: 0 }); s.bench = s.cl > 217; s.chair = s.cr > 283; s.clock = s.cr > 326 ? 281 + (s.cr - 281) / 2 : 0;
    s.win = windowsOf(s); const r = k.rng(77); s.dust = []; for (let i = 0; i < 46; i++) s.dust.push([r(), r(), r(), r(), r()]); return s;
  };
  const scaleOf = (g) => { const m = g.getTransform(); return Math.max(1, Math.min(3, Math.ceil(Math.hypot(m.a, m.b) * 4 - .01) / 4)); };
  const setup = (W, H, u, k, dpr) => { // sprites, sharp for the canvas they are drawn on
    if (S && S.W === W && S.H === H && S.u === u && S.dpr === dpr) return S;
    S = Object.assign({}, place(W, H, u, k)); S.dpr = dpr; const q = dpr * u, s = S;
    s.lit = []; s.ref = []; for (let n = 1; n <= N; n++) { const z = Zk(n - 1), o = D / z; s.lit[n] = make(-o, TOP / z, 2 * o, (F - TOP) / z, q, (g) => { room(g, k, n, true); if (n < N) { const e = Zk(n), i = 1.2 / q; g.clearRect(-D / e + i, TOP / e + i, 2 * D / e - 2 * i, (F - TOP) / e - 2 * i); } }); s.ref[n] = make(-o - 2, F / z, 2 * o + 4, Math.min(s.B, (2 * F - TOP) / z) - F / z, q, (g) => mirror(g, k, n)); }
    s.warm = s.mir.slice(0, 2).map((v) => make(v.x - 3, v.y - 3, v.w + 6, v.h + 6, q, (g) => warmth(g, k, s)));
    s.way = make(-D, F / Zk(4), 2 * D, F - F / Zk(4), q * .6, (g) => { const z = Zk(4); for (let i = 0; i < 8; i++) { const a = D * (.58 + i * .06); g.fillStyle = lin(g, 0, F / z, 0, F, [[0, "rgba(255,206,140,0)"], [1, "rgba(255,190,120,.075)"]]); poly(g, null, -a / z, F / z, a / z, F / z, a, F, -a, F); } });
    s.flood = make(-Math.min(s.L, 190), s.T, Math.min(s.L, 190) + 190, s.B - s.T, q * .6, (g) => flood(g, k, s));
    s.halo = make(-32, -32, 64, 64, dpr, (g) => k.glow(g, 0, 0, 32, "#ffe2a6", 1, false));
    return s;
  };
  // seen from behind, long coat; feet at 0,0, height 28; st = stride -1..1; rim = colour of the light on the edges, "" = plain shape
  const person = (g, st, sway, rim, c1, c2) => {
    g.fillStyle = c2; for (const q of [-1, 1]) { const up = Math.max(0, q * st) * 1.5; g.beginPath(); g.moveTo(q * 1.35 - 1.15, -10); g.lineTo(q * 1.35 + 1.15, -10); g.lineTo(q * 1.35 + .75, -.9 - up); g.lineTo(q * 1.35 - .75, -.9 - up); g.fill(); g.beginPath(); g.ellipse(q * 1.35, -.55 - up, 1.05, .7, 0, 0, 7); g.fill(); }
    const arm = (q, e) => { const v = q * st * .9; g.beginPath(); g.moveTo(q * 2, -22.9 - e); g.quadraticCurveTo(q * (3.5 + e), -22.6 - e, q * (3.75 + e), -19.6); g.lineTo(q * (4.05 + e), -12.6 - v); g.quadraticCurveTo(q * 3.8, -11.3 - v + e, q * 3.1, -11.8 - v); g.lineTo(q * 2.4, -18); g.fill(); };
    const body = (e) => { g.beginPath(); g.moveTo(-1.1, -23.8 - e); g.quadraticCurveTo(-3 - e, -23.2 - e, -3.1 - e, -20.4); g.lineTo(-2.6 - e, -14.4); g.quadraticCurveTo(-3 - e, -9, -3.5 - e + sway, -5.2); g.quadraticCurveTo(sway, -4.3, 3.5 + e + sway, -5.2); g.quadraticCurveTo(3 + e, -9, 2.6 + e, -14.4); g.lineTo(3.1 + e, -20.4); g.quadraticCurveTo(3 + e, -23.2 - e, 1.1, -23.8 - e); g.fill(); g.beginPath(); g.ellipse(0, -26.1, 1.7 + e, 2.05 + e, 0, 0, 7); g.fill(); g.fillRect(-.85 - e * .5, -24.8, 1.7 + e, 1.6); };
    if (rim) { const q = g.createLinearGradient(0, -28, 0, -7); q.addColorStop(0, rim); q.addColorStop(.45, rim); q.addColorStop(1, c1); g.fillStyle = q; arm(-1, .32); arm(1, .32); body(.32); }
    g.fillStyle = c1; arm(-1, 0); arm(1, 0); body(0); if (!rim) return;
    g.fillStyle = c2; g.fillRect(-.2 + sway * .4, -12.6, .4, 7.4); g.fillRect(-2.5, -14.8, 5, .5); for (const q of [-1, 1]) poly(g, null, q * 2.45, -19.4, q * 2.7, -19.4, q * 2.85, -12.6, q * 2.5, -12.6); g.fillRect(-1.5, -23.6, 3, .5);
  };
  const SH = [[0, 2.4], [.18, 2.5], [.2, 4], [.5, 3.4], [.78, 4.2], [.84, 1.4], [.9, 1.9], [.98, 1.7], [1.05, .5]];   // outline of the shadow: height, half width
  // lamp n comes on; the walk goes on a few steps each time one does
  const on = (k, n, p) => n === 1 ? .55 + .45 * k.ease(p / .06) : n === N ? k.ease((p - .74) / .17) : k.ease((p - (.09 + (n - 2) * .125)) / .08);

  SC["within"] = { cd: "daft-punk-random-access-memories", song: /^within$/i,
    back(g, W, H, u, k) { const s = place(W, H, u, k), c = make(-s.L, s.T, s.L + s.R, s.B - s.T, scaleOf(g) * u, (o) => { hall(o, k, s); for (let n = 1; n <= N; n++) room(o, k, n, false); });
      g.save(); g.fillStyle = "#081820"; g.fillRect(0, 0, W, H); g.scale(u, u); g.translate(s.vx, s.vy); put(g, c, 1); g.restore(); },
    move(g, W, H, u, k, t, p) {
      const s = setup(W, H, u, k, scaleOf(g)); p = k.cl(p, 0, 1); g.save(); g.scale(u, u); g.translate(s.vx, s.vy);
      const L = []; let sum = 0; for (let n = 1; n <= N; n++) { L[n] = on(k, n, p); sum += L[n]; }
      const last = L[N], fl = Math.min(1, .05 + sum * .045 + last * .62) * (.97 + .03 * Math.sin(t * .9));
      put(g, s.flood, fl);
      for (let n = 1; n <= N; n++) put(g, s.lit[n], L[n] * (.965 + .035 * Math.sin(t * (1.1 + n * .17) + n * 2)));
      g.globalCompositeOperation = "lighter"; put(g, s.way, last * .9); for (const m of s.warm) put(g, m, .04 + fl * (.72 + .05 * Math.sin(t * .8))); for (let n = 1; n <= N; n++) { put(g, s.ref[n], L[n] * (1 - .45 * last) * (.72 + .14 * Math.sin(t * .8 + n))); const z = Zk(n) / 1.14, q = .42 / z + .1; if (L[n] > .01) { g.globalAlpha = Math.min(1, L[n] * (n < 3 ? 1 : .55) * (.4 + .05 * Math.sin(t * 1.7 + n * 1.9))); g.drawImage(s.halo.c, -32 * q, -73 / z - 32 * q, 64 * q, 64 * q); } }
      if (last > .004) { const e = 1.1 + last * .9 + .03 * Math.sin(t * .7); g.globalAlpha = last * .36; g.drawImage(s.halo.c, -32 * e, -5 - 32 * e, 64 * e, 64 * e); } g.globalAlpha = 1;
      // broken glints sliding on the polished floor
      for (let i = 0; i < 9; i++) { const f = (i + .5) / 9, y = F + 2 + f * (s.B - F - 4), w = (5 + 9 * Math.abs(Math.sin(t * .5 + i * 1.7))) * (.7 + f); g.fillStyle = k.col("#ffdca4", (.05 + .22 * fl) * (1 - f * .6)); g.fillRect(Math.sin(t * .37 + i * 2.4) * (6 + f * 9) - w / 2, y, w, .5); }
      g.globalCompositeOperation = "source-over";
      // figure
      // he waits, and walks one room further each time a lamp has come on: 12 whole steps, slow at both ends
      let w = 0, mv = 0; for (let n = 2; n <= N; n++) { const x = k.cl((p - .11 - (n - 2) * .13) / .075, 0, 1); w += x * x * x * (10 - 15 * x + 6 * x * x) / 6; const e = 4 * x * (1 - x); mv = Math.max(mv, e * (2 - e)); }
      const Zf = .84 * Math.pow(2.75, w), st = Math.sin(w * 72 * Math.PI) * mv, X = -9 * Math.pow(1 - w, 3), x = X / Zf, y = F / Zf, sc = 1 / Zf, sway = Math.sin(t * .8) * .22 + st * .4;
      // his shadow lies along the floor towards us, longer as the inner light grows; his reflection hangs under his feet
      const sh = .3 + .22 * last, zAt = (h) => Zf / (1 + sh * h * 1.6), da = .2 + .2 * fl, q = g.createLinearGradient(0, y, 0, F / zAt(1.08)); q.addColorStop(0, k.col("#0a1c26", da)); q.addColorStop(.5, k.col("#0a1c26", da * .6)); q.addColorStop(1, k.col("#0a1c26", 0)); g.fillStyle = q;
      for (let e = 0; e < 3; e++) { g.beginPath(); for (const d of [1, -1]) for (let i = 0; i < SH.length; i++) { const v = SH[d > 0 ? i : SH.length - 1 - i], z = zAt(v[0]); g.lineTo((X + d * (v[1] + (e - .6) * 1.1 * v[0]) + sway * v[0]) / z, F / z); } g.fill(); }
      g.globalAlpha = .22; g.save(); g.translate(x, y); g.scale(sc, -sc); person(g, st, sway, "", "#0c1e27", "#0c1e27"); g.restore(); g.globalAlpha = 1;
      g.fillStyle = "rgba(4,14,20,.2)"; for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(x, y - .1 * sc, (4.4 - i * .8) * sc, (.95 - i * .2) * sc, 0, 0, 7); g.fill(); }
      g.save(); g.translate(x, y - Math.abs(st) * .35 * sc); g.scale(sc, sc); person(g, st, sway, k.mix("#7f9a98", "#ffdfae", .15 + .85 * L[3], 1), "#12242d", "#0a171e"); g.restore();
      if (s.clock) { const a = Math.sin(t * Math.PI) * .09; g.save(); g.translate(s.clock, F - 35.6); g.rotate(a); g.fillStyle = "#a98a5e"; g.fillRect(-.2, 0, .4, 14); g.fillStyle = "#d2b27c"; g.beginPath(); g.arc(0, 15, 1.7, 0, 7); g.fill(); g.restore(); }
      // thin curtains breathing at the windows on the right
      for (let i = 0; i < s.win.length; i++) { const [sd, C, a, b] = s.win[i], x0 = C / a, z0 = a; for (let j = 0; j < 4; j++) { const m = .5 + .5 * Math.sin(t * .55 + i * 1.3 + j * .5), f0 = j * .012, f1 = f0 + .014, za = z0 - f0, zb = z0 - f1, d = (2 + 3.4 * m) * (.4 + j * .22); g.fillStyle = j & 1 ? "rgba(214,222,208,.3)" : "rgba(190,204,196,.42)"; g.beginPath(); g.moveTo(C / za, -63 / za); g.lineTo(C / zb, -63 / zb); g.quadraticCurveTo(C / zb - d * .2, -12 / zb, C / zb - d, 25 / zb); g.lineTo(C / za - d * .8, 25 / za); g.quadraticCurveTo(C / za - d * .15, -12 / za, C / za, -63 / za); g.fill(); } }
      // dust: warm in the doorway light, silver by the windows
      for (let i = 0; i < s.dust.length; i++) { const d = s.dust[i], warm = i % 3 > 0, v0 = d[1] + t * (.006 + d[2] * .008), v = v0 - Math.floor(v0), tw = .5 + .5 * Math.sin(t * (.5 + d[3]) + i), life = Math.sin(v * Math.PI); let dx, dy; if (warm) { dx = (d[0] - .5) * 150 * (.35 + v * .65) + Math.sin(t * .3 + i) * 4; dy = 40 - v * 95; } else { dx = s.cr * (.55 + d[0] * .75) + Math.sin(t * .25 + i) * 5; dy = -45 + v * 88; } g.fillStyle = warm ? k.col("#ffe6b4", life * (.12 + .5 * fl) * (.35 + .65 * tw)) : k.col("#dcebe2", life * .4 * (.3 + .7 * tw)); const z = .5 + d[4] * .7; g.fillRect(dx, dy, z, z); }
      g.restore();
    } };
}
{
  let C = null;
  const TAU = Math.PI * 2, can = (w, h, s, f) => { const c = document.createElement("canvas"); c.width = Math.ceil(w * s); c.height = Math.ceil(h * s); const q = c.getContext("2d"); q.scale(s, s); f(q); return c; };
  const sill = (x, W, u) => (149 - 5 * Math.pow(2 * x / W - 1, 2)) * u;
  const sphere = (q, r, night, k) => { const s = q.createRadialGradient(-r * .62, -r * .5, r * .1, -r * .62, -r * .5, r * 1.72); s.addColorStop(0, k.col("#fff0d2", .22)); s.addColorStop(.3, k.col(night, .04)); s.addColorStop(.55, k.col(night, .5)); s.addColorStop(.8, k.col(night, .93)); s.addColorStop(1, k.col(night, .98)); q.fillStyle = s; q.fillRect(-r, -r, 2 * r, 2 * r); };
  // ringed planet, light from the upper left
  const planet = (q, k, r) => {
    const R = k.rng(11), B = ["#f1cf9c", "#e2ac7c", "#cf8c6a", "#eac294", "#b8755f", "#dba67c"], T = -.2, F = .2;
    const ring = (a, b) => { const n = k.rng(5); for (let i = 0; i < 44; i++) { const m = i / 43, d = r * (1.36 + m * .94), gap = m > .6 && m < .69; const al = (gap ? .05 : (.3 + .5 * n()) * (m < .16 ? .35 : 1) * (m > .92 ? .45 : 1)); q.lineWidth = r * .024; q.strokeStyle = k.mix("#f4dcb4", "#a8827c", n() * .8, al); q.beginPath(); q.arc(0, 0, d, a, b); q.stroke(); } };
    q.rotate(T); q.save(); q.scale(1, F); ring(Math.PI, TAU); q.restore();
    q.save(); q.globalCompositeOperation = "destination-out"; const s = q.createLinearGradient(r * .8, 0, r * 1.95, 0); s.addColorStop(0, "rgba(0,0,0,.92)"); s.addColorStop(.7, "rgba(0,0,0,.8)"); s.addColorStop(1, "rgba(0,0,0,0)"); q.fillStyle = s; q.fillRect(r * .5, -r * .6, r * 1.6, r * .6); q.restore();
    q.save(); q.beginPath(); q.arc(0, 0, r, 0, TAU); q.clip(); q.fillStyle = "#d9a077"; q.fillRect(-r, -r, 2 * r, 2 * r);
    for (let y = -1.1; y < 1.1;) { const h = .04 + R() * .13; q.fillStyle = k.col(B[Math.floor(R() * 6)], .85); q.beginPath(); q.ellipse(0, (y - .16) * r, r * 1.25, r * .2, 0, 0, Math.PI); q.lineTo(-r * 1.25, r * 1.2); q.lineTo(r * 1.25, r * 1.2); q.fill(); y += h; }
    q.lineWidth = r * .012; for (let i = 0; i < 34; i++) { const y = (R() * 2 - 1.1) * r, a = R() * 2.4; q.strokeStyle = k.col(R() < .5 ? "#fbe6c0" : "#8f5650", .28); q.beginPath(); q.ellipse(0, y, r * 1.05, r * .2, 0, a, a + .3 + R() * .9); q.stroke(); }
    q.strokeStyle = k.col("#4a2c3a", .5); q.lineWidth = r * .1; q.beginPath(); q.ellipse(0, r * .1, r * 1.36, r * .3, 0, 0, Math.PI); q.stroke();
    q.rotate(-T); sphere(q, r, "#0b1226", k); const e = q.createLinearGradient(-r * .74, -r * .62, r * .5, r * .42); e.addColorStop(0, k.col("#ffe9c4", .85)); e.addColorStop(.42, k.col("#ffe0b8", 0)); e.addColorStop(.5, k.col("#101931", 0)); e.addColorStop(.85, "#101931"); q.restore(); q.lineWidth = r * .035; q.strokeStyle = e; q.beginPath(); q.arc(0, 0, r * .99, 0, TAU); q.stroke();
    q.save(); q.scale(1, F); ring(0, Math.PI); q.restore();
  };
  const moon = (q, k, r, a, b, sd) => { const R = k.rng(sd); q.beginPath(); q.arc(0, 0, r, 0, TAU); q.clip(); q.fillStyle = a; q.fillRect(-r, -r, 2 * r, 2 * r); q.fillStyle = k.col(b, .3); for (let i = 0; i < 16; i++) { q.beginPath(); q.ellipse((R() * 2 - 1) * r, (R() * 2 - 1) * r, r * (.05 + R() * .22), r * (.04 + R() * .14), 0, 0, TAU); q.fill(); } sphere(q, r, "#101a33", k); };
  const line = (q, pts, w, c) => { q.lineWidth = w; q.strokeStyle = c; q.beginPath(); q.moveTo(pts[0], pts[1]); if (pts.length > 4) q.quadraticCurveTo(pts[2], pts[3], pts[4], pts[5]); else q.lineTo(pts[2], pts[3]); q.stroke(); };
  // deep padded seat, three quarters from behind, turned to the window on the left
  const chair = (q, k, x, H, u, s, sun) => { q.save(); q.translate(x, H); q.scale(u * s, u * s); q.lineCap = q.lineJoin = "round";
    const lg = (x0, y0, x1, y1, ...c) => { const l = q.createLinearGradient(x0, y0, x1, y1); c.forEach((v, i) => l.addColorStop(i / (c.length - 1), v)); return l; }, P = (d, f) => { q.fillStyle = f; q.fill(new Path2D(d)); }, L = (d, w, c) => { q.lineWidth = w; q.strokeStyle = c; q.stroke(new Path2D(d)); }, rim = k.col(sun ? "#fff0cf" : "#f2c79a", sun ? 1 : .75), hide = sun ? ["#c08a68", "#7d5448", "#3f2d36"] : ["#8d6455", "#5f4545", "#33262f"];
    // foot
    P("M4,-22 L20,-22 L18,2 L6,2 Z", lg(4, 0, 20, 0, "#3d465f", "#1a2032", "#0b0f1a"));
    // seat cushion on its tray
    P("M-27,-24 L10,-20 L30,-20 L30,-15 Q12,-13 -20,-17 Q-26,-18 -27,-24 Z", "#151a29");
    P("M-24,-37 Q-31,-37 -31.5,-30 Q-32,-22 -25,-21.5 L6,-18 L10,-36 Z", lg(0, -38, 0, -19, ...hide)); L("M-30.5,-28 Q-14,-27.5 6,-25.500", .7, k.col("#20161f", .7)); L("M-30.8,-32 Q-30,-36.7 -24,-37 L-6,-37", 1, rim);
    // headrest: soft side, then its back
    L("M19,-80 L20,-90 M29,-79 L30,-89", 2, "#6c7690");
    P("M17,-104 Q9,-104 9,-97 L9.5,-91 Q10,-86 17,-86 L24,-86 L24,-104 Z", lg(9, 0, 20, 0, ...hide)); P("M20,-104.5 L34,-102.5 Q39,-102 39,-97 L38.5,-90 Q38,-86 33,-86 L20,-86 Q15.5,-86 15.5,-91 L15,-99 Q15,-105 20,-104.5 Z", lg(15, -100, 40, -90, sun ? "#5d4850" : "#4b3c48", "#322a38", "#1d1a28"));
    L("M10,-92 L9.7,-98 Q10,-103.5 17,-104 L33,-102.300", .9, rim);
    // backrest: thick bolster, then the shell
    P("M8,-86 Q-2,-86 -4,-76 Q-6,-64 -7,-52 Q-9,-38 -9,-28 Q-9,-19 0,-18.5 L12,-18 L18,-86 Z", lg(-8, 0, 9, 0, ...hide)); for (let i = 0; i < 6; i++) { const y = -75 + i * 9; q.lineWidth = .7; q.strokeStyle = k.col("#20161f", .6); q.beginPath(); q.moveTo(-3.6 - i * .9, y); q.quadraticCurveTo(0, y + 1.8, 5 - i * .8, y + 1); q.stroke(); }
    const shell = "M13,-87 L37,-83.5 Q45,-82 45,-74 Q45,-62 42,-50 Q40,-38 39.5,-27 Q39,-18.5 31,-18 L9,-16.5 Q1,-16.5 1,-25 Q1.5,-40 3,-54 Q4,-68 5,-78 Q6,-88 13,-87 Z"; P(shell, lg(2, -60, 45, -45, sun ? "#64505a" : "#51424e", "#372f3e", "#1c1a28"));
    P("M15,-79 L35,-76.5 Q38.5,-76 38.3,-71 Q38,-60 35.5,-49 Q34.5,-44 30,-44 L12.5,-44.5 Q8.5,-45 9,-50 Q10,-62 11,-74 Q11.5,-79.5 15,-79 Z", lg(9, -76, 38, -48, "#5b4850", "#3e333f", "#262130")); for (const m of [.25, .5, .75]) L("M" + (15 + m * 20) + "," + (-79 + m * 2.5) + " Q" + (12 + m * 27) + ",-62 " + (12.5 + m * 18) + ",-44.500", .7, k.col("#191521", .7));
    L("M9,-37 L34.5,-36.5 L33.5,-24.5 L8,-24 Z", .7, k.col("#8d7a86", .35)); P("M9,-37 L34.5,-36.5 L34.2,-33.5 L8.8,-34 Z", k.col("#15121d", .6));
    L("M2,-32 Q3,-46 4,-56 Q5,-68 6,-78 Q7,-86.5 13,-86.300", .8, k.col("#c79a86", sun ? .8 : .4)); L("M-8.6,-34 Q-8,-44 -6.6,-53 Q-5.6,-64 -3.7,-76 Q-1.5,-85.6 8,-86 L37,-83.200", 1.1, rim);
    // near arm
    P("M-15,-46 L-9,-46 L-6,-24 L-12,-24 Z", "#1a2030"); P("M-25,-52 Q-30,-52 -30,-48.5 Q-30,-45 -25,-44.7 L4,-43 Q8,-43 8,-46.5 Q8,-50 4,-50.3 Z", lg(0, -52, 0, -43, ...hide)); L("M-29.5,-49 Q-29,-51.8 -25,-51.9 L3,-50.200", 1, rim); q.restore(); };
  const posts = (W, u) => W / u > 600 ? [[.055, .085, 8], [.53, .53, 6], [.945, .915, 8]] : [[.535, .535, 5.5]], seats = (W, u) => W / u > 600 ? [[.85, .92], [.72, 1]] : [[.745, 1]];
  const inside = (q, k, W, H, u, sun) => {
    const R = k.rng(77);
    for (const [a, w, al] of [[.2, 26, .035], [.27, 7, .03], [.66, 34, .035]]) { q.fillStyle = k.col("#cfe0ff", al); q.beginPath(); q.moveTo(W * a, 0); q.lineTo(W * a + w * u, 0); q.lineTo(W * a + (w - 60) * u, H); q.lineTo(W * a - 60 * u, H); q.fill(); }
    // window posts
    for (const [b, a, w] of posts(W, u)) { const x = W * b, z = W * a, v = w * u; q.fillStyle = "#111626"; q.beginPath(); q.moveTo(z - v / 2, 0); q.lineTo(z + v / 2, 0); q.lineTo(x + v / 2, 140 * u); q.lineTo(x + v * 1.2, 152 * u); q.lineTo(x - v * 1.2, 152 * u); q.lineTo(x - v / 2, 140 * u); q.fill(); line(q, [z - v * .3, 0, x - v * .3, 141 * u], v * .3, "#2c3550"); line(q, [z - v * .45, 0, x - v * .45, 140 * u], .7 * u, k.col("#b9a59c", .6)); q.fillStyle = k.col("#a9b4cc", .3); for (let y = 66; y < 146; y += 13) q.fillRect(x + (z - x) * (1 - y / 146) - .5 * u, y * u, u, u); }
    // hull at both ends
    for (const d of [0, 1]) { q.save(); if (d) { q.translate(W, 0); q.scale(-1, 1); } q.fillStyle = "#0a0e19"; q.beginPath(); q.moveTo(0, 0); q.lineTo(44 * u, 0); q.quadraticCurveTo(12 * u, 66 * u, 9 * u, 104 * u); q.quadraticCurveTo(8 * u, 138 * u, 22 * u, 152 * u); q.lineTo(0, 160 * u); q.fill(); q.strokeStyle = k.col(d ? "#d9a985" : "#56607a", d ? .5 : .35); q.lineWidth = u; q.beginPath(); q.moveTo(44 * u, 0); q.quadraticCurveTo(12 * u, 66 * u, 9 * u, 104 * u); q.quadraticCurveTo(8 * u, 138 * u, 22 * u, 152 * u); q.stroke(); q.restore(); }
    // desk under the glass
    const top = (dy) => { q.beginPath(); q.moveTo(0, sill(0, W, u) + dy); q.quadraticCurveTo(W / 2, sill(W / 2, W, u) * 2 - sill(0, W, u) + dy, W, sill(W, W, u) + dy); };
    const s = q.createLinearGradient(0, 144 * u, 0, H); s.addColorStop(0, "#2b3248"); s.addColorStop(.2, "#1c2235"); s.addColorStop(.24, "#121726"); s.addColorStop(1, "#070a12"); top(0); q.lineTo(W, H); q.lineTo(0, H); q.fillStyle = s; q.fill();
    q.lineWidth = .9 * u; const l = q.createLinearGradient(0, 0, W, 0); l.addColorStop(0, k.col("#8a93ad", .4)); l.addColorStop(.34, k.col("#f6cfa0", .95)); l.addColorStop(.62, k.col("#c79a86", .6)); l.addColorStop(1, k.col("#6d7894", .4)); q.strokeStyle = l; top(0); q.stroke(); q.strokeStyle = "#060911"; q.lineWidth = 1.4 * u; top(6 * u); q.stroke();
    for (let x = 12 * u, i = 0; x < W - 24 * u; i++) { const m = [0, 1, 2, 0, 3, 1][i % 6], y = sill(x, W, u) + 9.5 * u, w = [27, 24, 30, 20][m] * u; if (busy(x, W, u)) { x += w + 4 * u; continue; }
      if (m === 0) for (let j = 0; j < 2; j++) { const c = x + (6 + j * 13) * u, e = y + 6 * u; k.glow(q, c, e, 10 * u, "#ffa94f", .22); q.fillStyle = "#1d1714"; q.beginPath(); q.arc(c, e, 5 * u, 0, TAU); q.fill(); q.fillStyle = k.col("#ffbc6b", .28); q.beginPath(); q.arc(c, e, 4.2 * u, 0, TAU); q.fill(); q.strokeStyle = k.col("#ffd9a0", .8); q.lineWidth = .6 * u; for (let n = 0; n < 7; n++) { const a = 2.6 + n * .68; q.beginPath(); q.moveTo(c + Math.cos(a) * 3 * u, e + Math.sin(a) * 3 * u); q.lineTo(c + Math.cos(a) * 4 * u, e + Math.sin(a) * 4 * u); q.stroke(); } }
      if (m === 1) for (let a = 0; a < 6; a++) for (let b = 0; b < 3; b++) { const o = R(); q.fillStyle = o < .22 ? k.col("#ffb45e", .75) : o < .3 ? k.col("#7fcabc", .7) : "#2a3147"; q.fillRect(x + a * 3.5 * u, y + (1 + b * 4) * u, 2.2 * u, 2 * u); }
      if (m === 2) { q.fillStyle = "#0a1a20"; q.fillRect(x, y, 25 * u, 12 * u); q.strokeStyle = "#343d56"; q.lineWidth = .8 * u; q.strokeRect(x, y, 25 * u, 12 * u); q.fillStyle = k.col("#7fcabc", .13); for (let a = 1; a < 5; a++) q.fillRect(x + a * 5 * u, y, .5 * u, 12 * u); q.fillRect(x, y + 6 * u, 25 * u, .5 * u); }
      if (m === 3) for (let a = 0; a < 4; a++) { q.fillStyle = "#05070d"; q.fillRect(x + a * 4.6 * u, y + u, 1.2 * u, 11 * u); q.fillStyle = "#8b93a8"; q.fillRect(x + (a * 4.6 - .9) * u, y + (2 + R() * 7) * u, 3 * u, 1.8 * u); }
      x += w + 4 * u; }
    // seats, with their shade on the desk
    const seat = (x, z) => { const b = q.createRadialGradient(x + 12 * u, H - 22 * u, 0, x + 12 * u, H - 22 * u, 40 * u); b.addColorStop(0, "rgba(3,5,11,.75)"); b.addColorStop(1, "rgba(3,5,11,0)"); q.fillStyle = b; q.save(); top(0); q.lineTo(W, H); q.lineTo(0, H); q.clip(); q.fillRect(x - 40 * u, 118 * u, 100 * u, 70 * u); q.restore(); chair(q, k, x, H, u, z, sun); };
    for (const [m, z] of seats(W, u)) seat(W * m, z);
    // jar on the desk
    const x = jarX(W, u), y = sill(x, W, u) + 3 * u; q.fillStyle = "rgba(3,5,11,.6)"; q.beginPath(); q.ellipse(x, y, 10 * u, 1.8 * u, 0, 0, TAU); q.fill();
    const jar = () => { q.beginPath(); q.moveTo(x - 5 * u, y - 19 * u); q.quadraticCurveTo(x - 5 * u, y - 16.5 * u, x - 8 * u, y - 14 * u); q.lineTo(x - 8 * u, y - 2 * u); q.quadraticCurveTo(x - 8 * u, y, x - 6 * u, y); q.lineTo(x + 6 * u, y); q.quadraticCurveTo(x + 8 * u, y, x + 8 * u, y - 2 * u); q.lineTo(x + 8 * u, y - 14 * u); q.quadraticCurveTo(x + 5 * u, y - 16.5 * u, x + 5 * u, y - 19 * u); };
    q.save(); jar(); q.clip(); q.fillStyle = k.col("#a9c6d6", .16); q.fillRect(x - 9 * u, y - 20 * u, 18 * u, 20 * u); q.fillStyle = "#2a1f22"; q.fillRect(x - 9 * u, y - 8 * u, 18 * u, 8 * u); q.fillStyle = "#6d5046"; for (let i = 0; i < 16; i++) q.fillRect(x + (R() * 15 - 8) * u, y - (1 + R() * 7) * u, 1.4 * u, u); q.restore();
    q.fillStyle = k.col("#fff0d6", .6); q.fillRect(x - 6.8 * u, y - 13 * u, 1.1 * u, 10 * u); q.strokeStyle = k.col("#dbe6ee", .45); q.lineWidth = .7 * u; jar(); q.stroke(); q.fillStyle = k.col("#f2dcc0", .7); q.fillRect(x - 5.8 * u, y - 19.6 * u, 11.6 * u, 1.1 * u);
    if (sun) { q.globalCompositeOperation = "source-atop"; const a = q.createRadialGradient(W * .2, 100 * u, 0, W * .2, 100 * u, W * .75); a.addColorStop(0, k.col("#ffcf96", .2)); a.addColorStop(.45, k.col("#d9b4a0", .13)); a.addColorStop(1, k.col("#7fa4dc", .05)); q.fillStyle = a; q.fillRect(26 * u, 0, W, H); const f = q.createLinearGradient(0, 0, 26 * u, 0); f.addColorStop(0, k.col("#ffcf96", .02)); f.addColorStop(1, k.col("#ffcf96", .17)); q.fillStyle = f; q.fillRect(0, 0, 26 * u, H); q.globalCompositeOperation = "source-over"; q.lineWidth = 1.3 * u; const b = q.createLinearGradient(0, 0, W, 0); b.addColorStop(0, "#ffe9c2"); b.addColorStop(.35, k.col("#ffe3b8", .9)); b.addColorStop(1, k.col("#c9b4b4", .4)); q.strokeStyle = b; const e = [...seats(W, u)].map(([m, z]) => [W * m - 33 * u * z, W * m + 40 * u * z]); q.save(); q.beginPath(); q.rect(0, 0, W, H); for (const [l, r] of e) q.rect(r, 0, l - r, H); q.clip("evenodd"); top(0); q.stroke(); q.restore(); }
  };
  // blue cloud that opens near the end, and the far sun
  const cloud = (q, k, w, h) => { const R = k.rng(42); for (let i = 0; i < 46; i++) { const m = R(), b = (R() + R() - 1) * .3, x = w * (.14 + m * .72), y = h * (.66 - m * .3 + b * (1 - Math.abs(m - .5))); k.glow(q, x, y, h * (.1 + R() * .2), ["#2f6fc4", "#3f9ad0", "#4a58b8", "#6fc3dc"][i % 4], .16); } q.globalCompositeOperation = "destination-out"; for (let i = 0; i < 9; i++) { const m = i / 8; k.glow(q, w * (.2 + m * .6), h * (.62 - m * .24 + Math.sin(i * 2.3) * .05), h * (.06 + R() * .07), "#000000", .5, false); } q.globalCompositeOperation = "source-over"; };
  const busy = (x, W, u) => seats(W, u).some(([m]) => x > W * m - 58 * u && x < W * m + 44 * u);
  const jarX = (W, u) => Math.max(37 * u, W * .115);
  const mug = (q, k) => { q.lineWidth = 1.7; q.strokeStyle = "#8f8078"; q.beginPath(); q.arc(6, .3, 3.2, -1.4, 1.5); q.stroke(); const s = q.createLinearGradient(-6, 0, 6, 0); s.addColorStop(0, "#f6e2c2"); s.addColorStop(.4, "#c9ad97"); s.addColorStop(1, "#4d4656"); q.fillStyle = s; q.beginPath(); q.moveTo(-5.5, -6); q.lineTo(-5, 5); q.quadraticCurveTo(-4.6, 6.6, -3, 6.8); q.lineTo(3, 6.8); q.quadraticCurveTo(4.6, 6.6, 5, 5); q.lineTo(5.5, -6); q.fill(); q.fillStyle = k.col("#8c4f42", .8); q.fillRect(-5.2, 1.6, 10.3, 1.7); q.fillStyle = "#e9d3b6"; q.beginPath(); q.ellipse(0, -6, 5.6, 1.8, 0, 0, TAU); q.fill(); q.fillStyle = "#38252a"; q.beginPath(); q.ellipse(0, -5.9, 4.7, 1.25, 0, 0, TAU); q.fill(); };
  const build = (g, W, H, u, k) => { const s = g.canvas.width / W, key = W + "," + H + "," + s; if (C && C.key === key) return C; const r = (W / u > 600 ? 36 : 31) * u, R = k.rng(3), st = [];
    for (let l = 0; l < 3; l++) { const a = [], n = Math.round(W / u * [.3, .13, .04][l]); for (let i = 0; i < n; i++) a.push(R(), (52 + R() * 100) * u, [.55, .85, 1.3][l] * u * (.8 + R() * .5)); st.push(a); }
    return C = { key, r, st, pl: can(r * 5, r * 3.2, s * 1.3, (q) => { q.translate(r * 2.5, r * 1.6); k.glow(q, -r * .2, -r * .16, r * 1.55, "#d9946c", .28); planet(q, k, r); }), lamp: can(20, 20, s, (q) => k.glow(q, 10, 10, 10, "#ffa94f", .5)), m1: can(20 * u, 20 * u, s, (q) => { q.translate(10 * u, 10 * u); moon(q, k, 8 * u, "#b9aab4", "#6f6480", 4); }), m2: can(10 * u, 10 * u, s, (q) => { q.translate(5 * u, 5 * u); moon(q, k, 3.2 * u, "#d8b69c", "#8d6c6c", 9); }), mug: can(26 * u, 22 * u, s, (q) => { q.translate(12 * u, 11 * u); q.scale(u, u); mug(q, k); }), ins: can(W, H, s, (q) => inside(q, k, W, H, u, 0)), lit: can(W, H, s, (q) => inside(q, k, W, H, u, 1)), neb: can(300, 130, 1.6, (q) => cloud(q, k, 300, 130)),
      sun: can(120, 120, s, (q) => { k.glow(q, 60, 60, 60, "#ffd9a0", .55); k.glow(q, 60, 60, 24, "#fff1d6", .8); const l = q.createLinearGradient(6, 0, 114, 0); l.addColorStop(0, "rgba(255,236,205,0)"); l.addColorStop(.5, "rgba(255,244,224,.7)"); l.addColorStop(1, "rgba(255,236,205,0)"); q.fillStyle = l; q.beginPath(); q.ellipse(60, 60, 54, .7, 0, 0, TAU); q.fill(); q.fillStyle = "#fffaf0"; q.beginPath(); q.arc(60, 60, 5.2, 0, TAU); q.fill(); }), warm: can(80, 80, 1, (q) => k.glow(q, 40, 40, 40, "#f0a870", .6)), gold: can(80, 80, 1, (q) => k.glow(q, 40, 40, 40, "#ffdca4", .75)) }; };
  SC["zeitgeist"] = { cd: "black-sabbath-13", song: /^zeitgeist/i,
    back(g, W, H, u, k) {
      k.sky(g, W, H, [[0, "#050813"], [.4, "#0b1429"], [.7, "#17223f"], [.85, "#272e4e"], [1, "#0a0e19"]]); const R = k.rng(21);
      for (let i = 0; i < 26; i++) { const m = i / 25, x = W * (m * 1.1 - .05), y = (142 - m * 62 + (R() - .5) * 26) * u; k.glow(g, x, y, (26 + R() * 40) * u * (W / u > 600 ? 1.5 : 1), ["#5a4668", "#3b5078", "#7a5464"][i % 3], .17); }
      g.fillStyle = k.col("#cdd3ea", .3); for (let i = 0; i < W / u * 1.1; i++) { const m = R(); g.fillRect(W * m, (142 - m * 62 + (R() + R() + R() - 1.5) * 46) * u, .5 * u, .5 * u); }
    },
    move(g, W, H, u, k, t, p) {
      const c = build(g, W, H, u, k), S = Math.sin, r = c.r, roll = S(t * .045) * .022;
      // outside: the ship turns, so everything slides by
      g.save(); g.translate(W / 2, 110 * u); g.rotate(roll); g.translate(-W / 2, -110 * u);
      const L = W + 40 * u; c.st.forEach((a, l) => { g.fillStyle = ["rgba(190,202,235,.6)", "rgba(226,228,244,.85)", "rgba(255,238,214,.95)"][l]; const d = t * [.35, .6, 1][l] * u; for (let i = 0; i < a.length; i += 3) { const x = (a[i] * L + d) % L - 20 * u, z = a[i + 2]; if (l === 2) g.globalAlpha = .7 + .3 * S(t * .9 + i); g.fillRect(x, a[i + 1], z, z); } g.globalAlpha = 1; });
      // the cloud opens, the far sun slides in from the left, the planet leaves
      const nb = k.ease((p - .4) / .45), d = k.ease((p - .6) / .32), sm = k.cl((p - .58) / .42, 0, 1), sx = -26 * u + (W * .235 + 26 * u) * (1 - (1 - sm) * (1 - sm)), sy = (102 - 15 * k.ease(sm)) * u, nw = Math.min(W * .74, 560 * u), nh = 118 * u;
      if (nb > 0) { g.globalAlpha = nb; g.drawImage(c.neb, W * (.2 + .07 * p) - nw * .42, 46 * u, nw, nh); g.globalAlpha = 1; }
      if (sm > 0) g.drawImage(c.sun, sx - 60 * u, sy - 60 * u, 120 * u, 120 * u);
      const px = W * (.27 + .2 * p), py = (104 + 9 * p + S(t * .05) * 1.5) * u, z = 1.32 - .84 * k.ease(p * .92 + .04), o = t * .035 + .8, mx = px + Math.cos(o) * r * 2.75 * z, my = py - S(o) * r * .5 * z - Math.cos(o) * r * .55 * z, m2 = () => g.drawImage(c.m2, mx - 5 * u, my - 5 * u, 10 * u, 10 * u);
      if (S(o) > 0) m2(); g.drawImage(c.pl, px - r * 2.5 * z, py - r * 1.6 * z, r * 5 * z, r * 3.2 * z); if (S(o) <= 0) m2();
      const qx = W * (.6 + .06 * p); g.drawImage(c.m1, qx - 10 * u, 74 * u, 20 * u, 20 * u);
      g.fillStyle = "rgba(255,222,184,.4)"; for (let i = 0; i < 16 * W / u / 390; i++) { const x = ((i * .618 % 1) * L + t * (2.2 + i % 4) * u) % L - 20 * u; g.fillRect(x, (76 + (i * 37 % 66) + S(t * .2 + i) * 2) * u, (.9 + i % 3 * .4) * u, .6 * u); }
      g.restore(); if (d < 1) g.drawImage(c.ins, 0, 0, W, H); if (d > 0) { g.globalAlpha = d; g.drawImage(c.lit, 0, 0, W, H); g.globalAlpha = 1; }
      // light on the desk follows the planet, then the sun; shadows lean away from it
      const lp = 1 - .75 * k.ease(p / .75), lx = px + (sx - px) * d; g.save(); g.beginPath(); g.moveTo(0, sill(0, W, u)); g.quadraticCurveTo(W / 2, sill(W / 2, W, u) * 2 - sill(0, W, u), W, sill(W, W, u)); g.lineTo(W, H); g.lineTo(0, H); g.clip(); g.globalCompositeOperation = "lighter"; g.globalAlpha = .75 * lp; g.drawImage(c.warm, px - 95 * u, 128 * u, 190 * u, 42 * u); if (d > 0) { g.globalAlpha = .8 * d; g.drawImage(c.gold, sx - 120 * u, 126 * u, 240 * u, 46 * u); } g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; g.fillStyle = k.col("#04060d", .2 + .3 * Math.max(lp, d));
      for (const [b, , w] of posts(W, u)) { const x = W * b, v = w * u, q = k.cl((x - lx) * .16, -40 * u, 40 * u); g.beginPath(); g.moveTo(x - v, 151 * u); g.lineTo(x + v, 151 * u); g.lineTo(x + v * 1.3 + q, H); g.lineTo(x - v * 1.1 + q, H); g.fill(); } { const x = jarX(W, u), q = k.cl((x - lx) * .2, -16 * u, 16 * u); g.beginPath(); g.ellipse(x + q, sill(x, W, u) + 3.6 * u, 9 * u + Math.abs(q) * .5, 1.8 * u, 0, 0, TAU); g.fill(); } g.restore();
      // plant in the jar
      const jx = jarX(W, u), jy = sill(jx, W, u) - 4 * u, la = k.mix("#a5bd86", "#e6dfa0", d * .7), lb = k.mix("#4b7a62", "#7fa36c", d * .7); g.lineCap = "round";
      for (let i = 0; i < 5; i++) { const a = [-.62, .5, -.2, .22, .02][i] + S(t * .5 + i * 1.7) * .045, h = [25, 27, 35, 33, 41][i] * u, ex = jx + S(a) * h * .85, ey = jy - Math.cos(a) * h, cx = jx + S(a) * h * .12, cy = jy - h * .6; line(g, [jx + (i - 2) * u * .7, jy, cx, cy, ex, ey], .9 * u, "#4a7560");
        for (let j = 0; j < 3; j++) { const m = [1, .78, .6][j], n = 1 - m, bx = n * n * jx + 2 * n * m * cx + m * m * ex, by = n * n * jy + 2 * n * m * cy + m * m * ey, d = a + [0, -1.05, 1.05][j], q = (j ? 8 : 9.5) * u, sx = S(d), sy = -Math.cos(d); for (const e of [-1, 1]) { g.fillStyle = e < 0 ? la : lb; g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx + sx * q * .45 + sy * e * q * -.36, by + sy * q * .45 + sx * e * q * .36, bx + sx * q, by + sy * q); g.fill(); } } }
      // loose belt over the empty seat
      const cx = W * seats(W, u).slice(-1)[0][0], a = S(t * .42), b = S(t * .33 + 1); g.save(); g.translate(cx, H); g.scale(u, u); for (const [x, y, x1, y1, x2, y2] of [[-4.5, -72, -14 + a * 2, -80, -21 + b * 2.5, -69 + a * 2.5], [-16, -37, -25 + b, -34, -34 + a * 1.5, -40 + b * 2]]) { line(g, [x, y, x1, y1, x2, y2], 1.7, "#a87a63"); g.save(); g.translate(x2, y2); g.rotate(Math.atan2(y2 - y1, x2 - x1)); g.fillStyle = "#b4b9c6"; g.fillRect(-.5, -1.7, 4, 3.4); g.fillStyle = "#4a4f60"; g.fillRect(1, -.6, 1.6, 1.2); g.restore(); } g.restore();
      // mug and its drops
      const ux = W * .61 + S(t * .11) * 6 * u, uy = (117 + S(t * .23) * 3.5) * u; g.save(); g.translate(ux, uy); g.rotate(-.5 + S(t * .13) * .45); g.drawImage(c.mug, -12 * u, -11 * u, 26 * u, 22 * u); g.restore();
      for (let i = 0; i < 4; i++) { const x = ux - (9 + i * 5.2 + S(t * .3 + i) * 1.3) * u, y = uy - (9 + i * 2.6 + S(t * .4 + i * 2) * 1.8) * u, q = [2, 1.4, 1, .7][i] * u; g.fillStyle = "#7a4a3c"; g.beginPath(); g.arc(x, y, q, 0, TAU); g.fill(); g.fillStyle = "#ffdcae"; g.fillRect(x - q * .6, y - q * .6, q * .5, q * .5); }
      // tired instruments: needles, a trace, slow lamps that fade as the song goes
      const pw = 1 - .5 * k.ease(p), R = [27, 24, 30, 27, 20, 24]; for (let x = 12 * u, i = 0; x < W - 24 * u; i++) { const m = i % 6, y = sill(x, W, u) + 9.5 * u; if (busy(x, W, u)) { x += (R[m] + 4) * u; continue; } g.lineWidth = .8 * u;
        if (m === 0 || m === 3) for (let j = 0; j < 2; j++) { const w = x + (6 + j * 13) * u, e = y + 6 * u, n = 3.4 + 1.8 * pw + S(t * (.5 + j * .3) + i) * .22; g.strokeStyle = "#ffe6bd"; g.beginPath(); g.moveTo(w, e); g.lineTo(w + Math.cos(n) * 3.6 * u, e + S(n) * 3.6 * u); g.stroke(); }
        if (m === 2) { g.strokeStyle = k.col("#8fdccc", .35 + .5 * pw); g.beginPath(); for (let j = 0; j <= 23; j++) { const f = j / 23, h = Math.exp(-Math.pow((f - (t * .16 % 1.4) + .2) * 9, 2)); g.lineTo(x + (1 + j) * u, y + (6 - h * 4 * pw + S(j * 1.3 + t * 2) * .35) * u); } g.stroke(); }
        if (m === 1 || m === 5) { const v = k.beat(t + i * .7, 18), l = .5 + .5 * Math.cos(v.f * TAU); g.globalAlpha = l * pw; g.drawImage(c.lamp, x - u, y - 3 * u, 18 * u, 18 * u); g.globalAlpha = 1; g.fillStyle = k.col("#ffd08c", .25 + .7 * l * pw); g.fillRect(x + 7 * u, y + 5 * u, 2.2 * u, 2 * u); }
        x += (R[m] + 4) * u; }
      g.fillStyle = "rgba(255,226,190,.4)"; for (let i = 0; i < 12 * W / u / 390; i++) g.fillRect(((i * .381 + .07) % 1) * W + S(t * .12 + i * 2) * 9 * u, (84 + i * 29 % 72 + S(t * .17 + i) * 5) * u, .9 * u, .9 * u);
      if (d > 0) { g.globalCompositeOperation = "lighter"; g.globalAlpha = .3 * d; g.drawImage(c.gold, sx - 80 * u, sy - 55 * u, 160 * u, 110 * u); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; }
    } };
}
