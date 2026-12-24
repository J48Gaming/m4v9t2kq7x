{ // animals that walk across now and then: P[id](g, k, t), facing right, on the spot; .speed = px per second for the caller
const C = {}, D = (s) => C[s] || (C[s] = new Path2D(s)), S = Math.sin, PI = Math.PI, fr = (x) => x - Math.floor(x);
const F = (g, c, s) => { g.fillStyle = c; g.fill(D(s)); };
const L = (g, c, w, s) => { g.lineCap = g.lineJoin = "round"; g.strokeStyle = c; g.lineWidth = w; g.stroke(D(s)); };
const O = (g, c, x, y, a, b, r) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b == null ? a : b, r || 0, 0, 7); g.fill(); };
const at = (g, x, y, r, f) => { g.save(); g.translate(x, y); g.rotate(r); f(); g.restore(); };
// thigh and shin from hip to foot, joint pushed to side b (1 = forward, -1 = back); f = colour of the foot
const limb = (g, c, f, w, hx, hy, x, y, l, b) => {
  const dx = x - hx, dy = y - hy, d = Math.hypot(dx, dy) || 1, q = b * Math.sqrt(Math.max(0, l * l - d * d / 4)) / d, kx = hx + dx / 2 + dy * q, ky = hy + dy / 2 - dx * q;
  g.lineCap = g.lineJoin = "round"; g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(hx, hy); g.lineTo(kx, ky); g.stroke();
  g.lineWidth = w * .66; g.beginPath(); g.moveTo(kx, ky); g.lineTo(x, y - w * .3); g.stroke();
  g.strokeStyle = f; g.lineWidth = w * .7; g.beginPath(); g.moveTo(x + (kx - x) * .22, y - w * .3 + (ky - y) * .22); g.lineTo(x, y - w * .3); g.lineTo(x + w * .3, y - w * .3); g.stroke(); };
// gait m: A = ground covered by a planted foot, s = share of the cycle on the ground, c = seconds per cycle, up = lift
const step = (g, m, t, o, c, f, w, hx, hy, l, b) => { const p = fr(t / m.c + o), u = (p - m.s) / (1 - m.s); limb(g, c, f, w, hx, hy, hx + (m.x || 0) + (p < m.s ? m.A * (.5 - p / m.s) : m.A * (u * u * (3 - 2 * u) - .5)), p < m.s ? 0 : -m.up * S(u * PI), l, b); };
const sp = (m) => m.A / (m.s * m.c), sh = (g, a) => O(g, "rgba(10,20,30,.2)", 0, .2, a, .9);

const fx = { A: 5.4, s: .5, c: .52, up: 1.7 }; // a fox at a trot: diagonal legs together, brush streaming behind
P["life-fox"] = (g, k, t) => {
  const w = k.snow > .5, a = k.T(w ? "#f0b27a" : "#d9692a"), b = k.T(w ? "#c98a58" : "#a5471b"), h = k.T(w ? "#fbd3a6" : "#f08f45"), c = k.T("#fbf1e2"), d = k.T("#3a2620"), q = t / fx.c * 2 * PI, y = S(q * 2) * .3;
  g.save(); g.scale(.9, .9); sh(g, 7); step(g, fx, t, .5, b, d, 1.4, 3.4, -4.6 + y, 2.6, 1); step(g, fx, t, 0, b, d, 1.6, -3.2, -4.8 + y, 2.7, -1);
  at(g, 0, y, 0, () => {
    at(g, -4.1, -6.3, S(q * 2 - 1.2) * .09, () => { F(g, a, "M.8-.9C-1.2-1.3-3.4-1.4-5.4 .5C-3.8 2.6-1.2 2.2 .8 1.1Z"); F(g, b, "M.8 .4C-1.4 1.2-3.4 1.5-5 .9C-3.6 2.6-1.2 2.2 .8 1.1Z"); F(g, c, "M-3.7-.9C-4.8-.5-5.4 .2-6.1 1.2C-5 1.9-4 1.9-3.1 1.7C-3.7 .9-3.4 0-3.7-.9Z"); });
    F(g, a, "M-4.8-6.4C-3.8-7.9-1.4-7.3 1-7.4C2.4-7.6 3.2-8.6 4-9.4L6-7C5.4-5.2 4.8-4 3.2-3.7C1-3.9-1-4.9-2.4-4.2C-4.2-3.6-5.3-4.9-4.8-6.4Z"); L(g, h, .7, "M-3.8-6.9C-2-7.3 .4-6.9 2-7.2");
    F(g, c, "M6-7.2C5.6-5 4.8-3.8 3.4-3.7C3.6-5 4.4-6.2 4.7-7.4Z");
  });
  step(g, fx, t, 0, a, d, 1.5, 3.1, -4.6 + y, 2.6, 1); step(g, fx, t, .5, a, d, 1.9, -3.3, -4.8 + y, 2.7, -1);
  at(g, 4.9, -8.4 + y * .5, S(q * 2 + 1) * .04, () => { F(g, d, "M.5-1.6L1.5-3.7L2-1.2Z"); F(g, a, "M-1.3 .8C-1.5-.5-1-1.5-.5-1.8L-.2-4L1.1-2C2-1.7 2.6-.9 4.2 0C4.4 .4 4 .7 3.4 .7C2.4 .9 1.6 1.6 .4 1.7Z"); F(g, c, "M4.1 .3C2.8 0 1.8 .1 1 .4L.2 1.7C1.6 1.7 2.4 1 3.5 .8Z"); L(g, d, .5, "M0-3.2L.3-2.2"); O(g, d, 1.5, -.7, .36); O(g, d, 4.1, .1, .42); }); g.restore();
};
P["life-fox"].speed = sp(fx) * .9;

const ra = { c: .66, d: 10 }; // a rabbit: feet planted, push, stretched in the air, front paws land first
P["life-rabbit"] = (g, k, t) => {
  const w = k.snow > .5, a = k.T(w ? "#dedcdc" : "#a98560"), b = k.T(w ? "#a9adb8" : "#7a5c40"), h = k.T(w ? "#f7f7f8" : "#caa67c"), c = k.T("#fffaf2"), d = k.T("#2c211c");
  const p = fr(t / ra.c), u = Math.min(1, p / .6), air = p < .6, v = air ? 0 : (p - .6) / .4, x = (air ? .7 * u : .7 + .3 * v) * ra.d - p * ra.d - .5, y = air ? -3 * 4 * u * (1 - u) : 0, st = air ? S(u * PI) : 0, cr = air ? 0 : S(v * PI) * .5, r = air ? -.3 * Math.cos(u * PI) : .3 * (1 - v) * (1 - v) - .3 * v * v;
  O(g, "rgba(10,20,30,.2)", x, .2, 4 - st * .9, .8); g.save(); g.translate(x, y);
  // hind foot: trails after the push, swings under the body before it lands; front paw reaches out
  const hx = air ? -3.6 - 1.2 * S(Math.min(1, u * 2) * PI) + 3 * u * u : -.6 - 3 * v, hy = air ? -.2 - .9 * st : 0, px = air ? .8 + 3 * u : 3.8 - 3 * v, py = -1.2 * st;
  limb(g, b, b, 1, 1.7, -2.2 + cr, px + .7, py - .1, 1.5, 1);
  at(g, 0, cr, r, () => {
    O(g, c, -3.7, -3.4, 1.05); F(g, a, "M-3.6-2.6C-3.8-4.8-2-5.6-.2-5.2C1.4-4.9 2.6-4.6 3-3.6C3-2-.1-1.1-1.8-1.1C-3-1.1-3.5-1.7-3.6-2.6Z"); F(g, b, "M-2.6-1.3C-1-1.6 1.2-1.6 2.9-3.2C2.6-1.6 .2-1-1.8-1.1Z"); L(g, h, .6, "M-2.6-4.7C-1.8-5.1-.6-5 .4-4.8");
    at(g, 2.4, -5.8, -r * .5 - st * .5 + S(t * 2) * .04, () => { L(g, b, 1.05, "M.3 0L-.5-2.7"); L(g, a, 1.15, "M-.3 .2L-1.7-2.5"); L(g, k.T("#dba596"), .4, "M-.6-.3L-1.5-2.2"); });
    O(g, a, 3, -4.7, 1.7, 1.35, .25); O(g, h, 3.7, -4.2, .8, .6); O(g, d, 3.4, -5, .36);
  });
  limb(g, a, a, .95, 1.6, -2.2 + cr, px, py, 1.5, 1); O(g, a, -1.9, -2.5 + cr, 1.7, 1.45, -.4); limb(g, a, h, 1.1, -1.8, -1.9 + cr, hx, hy, 1.3, -1); L(g, b, .4, "M-2.9-3.6C-1.8-4.2-.6-3.4-.6-2.3"); g.restore();
};
P["life-rabbit"].speed = ra.d / ra.c;

const de = { A: 7, s: .62, c: 1.2, up: 1.9 }; // a young stag at a walk, the head nods with each front step
P["life-deer"] = (g, k, t) => {
  const a = k.T("#a8693c"), b = k.T("#754424"), h = k.T("#cf945c"), c = k.T("#f7ead6"), d = k.T("#33221a"), n = k.T("#e6d2ac"), q = t / de.c * 2 * PI, y = S(q * 2) * .22;
  sh(g, 9); step(g, de, t, .25, b, d, 1.6, 4, -9 + y, 4.7, 1); step(g, de, t, .5, b, d, 1.9, -6.4, -9.4 + y, 5, -1);
  at(g, 0, y, 0, () => {
    F(g, a, "M-9-11.4C-8.6-14.2-5.4-14-1.4-13.2C1.4-12.8 3.2-13.8 4.3-15.8L5.6-18.4L8-16.8C7.6-13.6 7.2-11 5.6-9C4-7.6 1.6-7.8-1-8C-3-8.4-4.2-9-5.8-8.2C-8-7.4-9.4-9.2-9-11.4Z");
    F(g, h, "M-8.2-12.9C-7-14.2-4.4-13.7-1.4-13.2C1.4-12.8 3.2-13.8 4.3-15.8L5.2-17.4C5-14 3.4-11.8 .4-11.8C-3-11.8-5.4-12.9-8.2-12.9Z"); F(g, b, "M5.6-9C4-7.6 1.6-7.8-1-8C-3-8.4-4-8.9-5.4-8.3C-3-10 2.6-8.6 5.6-9Z");
    F(g, c, "M-8.6-12.7C-9.6-11.4-9.4-9.4-8.2-8.6C-7.2-9.4-7.4-11.6-8.6-12.7Z"); at(g, -8.6, -12.6, S(q * 2) * .15, () => F(g, b, "M.3-.4C-1-.3-1.5 1-1.3 2.3C-.5 2 .3 1 .3-.4Z"));
    L(g, c, .75, "M-6-12.2h.01M-4-12.5h.01M-2-12h.01M-5-10.9h.01M-3-10.8h.01");
  });
  step(g, de, t, .75, a, d, 1.7, 3.6, -9 + y, 4.7, 1); step(g, de, t, 0, a, d, 2.3, -6.6, -9.4 + y, 5, -1);
  at(g, 6.6, -17 + y, S(q * 2 + .8) * .05, () => {
    L(g, k.T("#b59a72"), .7, "M.8-1.4C.8-2.6 2.4-3 2.6-5M1.7-2.9L3.6-3.6"); L(g, n, .8, "M0-1.4C-1.4-2.6-.6-4-.4-5.2M-.9-2.8L.9-3.9");
    F(g, a, "M-1.6 0C-1.4-1.6 .4-2 1.6-1.3L4.2 .3C4.6 .8 4.3 1.4 3.6 1.4L1.6 1.5C.6 2.2-1.6 2-1.6 0Z"); F(g, c, "M4.2 .9C3.4 .8 2.4 .9 1.6 1.5L3.6 1.4Z"); F(g, b, "M-.4-.9C-1.4-2.2-2.8-2.4-3.8-2C-3-.8-1.8-.2-.5-.3Z"); L(g, h, .5, "M-1.2-1.1L-2.8-1.7"); O(g, d, 1.3, -.3, .42); O(g, d, 4.2, .6, .5);
  });
};
P["life-deer"].speed = sp(de);

const ca = { A: 4, s: .62, c: .74, up: 1.1 }; // a grey cat with white socks, tail up like a question mark
P["life-cat"] = (g, k, t) => {
  const a = k.T("#767a86"), b = k.T("#4c505c"), h = k.T("#a3a7b0"), c = k.T("#fbf7ee"), d = k.T("#23242b"), q = t / ca.c * 2 * PI, y = S(q * 2) * .16;
  sh(g, 5); step(g, ca, t, .25, b, h, 1.2, 2.7, -3.4 + y, 1.95, 1); step(g, ca, t, .5, b, h, 1.3, -2.8, -3.6 + y, 2.05, -1);
  at(g, 0, y, 0, () => {
    at(g, -3.6, -5.2, S(q) * .1, () => { L(g, a, 1.2, "M.2 .2C-2 .2-2.2-2-1.9-3.4C-1.8-4.6-2.4-5.2-3.2-5"); L(g, b, .9, "M-2.4-5C-2.7-5.2-3-5.1-3.2-5"); });
    F(g, a, "M-4.2-4.6C-4-6.2-2.4-6.2-.4-5.8C1.2-5.6 2.4-6 3.4-6.8L5-5C4.8-3.6 4-2.6 2.8-2.6C.8-2.6-.8-3.2-2-2.8C-3.4-2.4-4.4-3.2-4.2-4.6Z"); L(g, h, .5, "M-3.4-5.7C-2.4-6-1-5.6 .4-5.5"); L(g, b, .55, "M-1.6-5.7L-1.4-4.4M-.1-5.6V-4.4M1.4-5.6L1.3-4.5"); F(g, c, "M5-5.2C4.9-3.6 4.2-2.6 3.2-2.6C3.2-3.6 3.8-4.6 4-5.4Z");
  });
  step(g, ca, t, .75, a, c, 1.25, 2.4, -3.4 + y, 1.95, 1); step(g, ca, t, 0, a, c, 1.6, -2.9, -3.6 + y, 2.05, -1);
  at(g, 4.7, -6.5 + y * .5, S(q * 2 + 1) * .03, () => { F(g, b, "M.3-1L1.3-2.9L1.8-.8Z"); F(g, a, "M-1.6-.8L-1.2-3L.2-1.5Z"); O(g, a, .2, 0, 1.75, 1.55); O(g, c, 1.2, .6, .8, .6); L(g, b, .4, "M-.5-1.3L-.3-.8M.3-1.4V-.9"); O(g, k.lit("#d9e27a", .95), .9, -.3, .4); O(g, d, 1.9, .3, .27); });
};
P["life-cat"].speed = sp(ca);

const hh = { A: 1.7, s: .58, c: .4, up: .6 }; // a hedgehog hurrying: quills in three rows, the nose sniffs
P["life-hedgehog"] = (g, k, t) => {
  const a = k.T("#6f5138"), b = k.T("#46301f"), h = k.T("#c3a47a"), c = k.T("#e6c79c"), d = k.T("#241812"), q = t / hh.c * 2 * PI, y = S(q * 2) * .12;
  sh(g, 4); step(g, hh, t, .5, b, b, .8, 1.7, -1.1, .65, 1); step(g, hh, t, 0, b, b, .8, -1.9, -1.1, .65, -1);
  at(g, 0, y, S(q) * .025, () => {
    at(g, 2, -1.7, S(t * 5) * .06, () => { F(g, c, "M-.6-1.6C.6-1.5 1.2-.6 2.4-.1C2.5 .4 1.8 .8 .8 .9L-.8 1Z"); O(g, d, 2.3, -.1, .4); O(g, d, .9, -.5, .32); });
    F(g, b, "M2.4-.7L2.9-2L2.3-2.3L2.8-3.4L1.7-3.5L1.8-4.7L.6-4.4L.2-5.4L-.7-4.6L-1.6-5.1L-1.9-4.1L-3-4.2L-2.9-3.2L-4-2.8L-3.4-2L-4.2-1.3L-3.2-.7Z"); F(g, a, "M2-1C2.4-2.8 1.2-4.2-.5-4.3C-2.2-4.2-3.4-2.8-3.2-1Z");
    L(g, h, .42, "M1.3-2.9L.9-3.6M.1-3.4L-.3-4.2M-1.2-3.3L-1.7-3.9M-2.2-2.5L-2.8-2.9M1-1.8L.6-2.5M-.3-2L-.7-2.7M-1.6-1.6L-2.1-2.1"); O(g, c, 1.8, -2.1, .55);
  });
  step(g, hh, t, 0, a, c, .85, 1.4, -1.1, .65, 1); step(g, hh, t, .5, a, c, .85, -1.7, -1.1, .65, -1);
};
P["life-hedgehog"].speed = sp(hh);
}
