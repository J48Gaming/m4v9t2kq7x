// Original drawing; no cover art, logos, characters or lyrics.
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
