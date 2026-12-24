// the drawing kit every prop gets. Units: 1 = 1 css px on a phone. g is a 2D context already moved and scaled.
function kit(o) {   // o: { up 0..1 how much day, low 0..1 sunrise/sunset, snow 0..1, lt light theme, bg [r,g,b], sky [r,g,b], g }
  const cl = (x, a, b) => Math.max(a, Math.min(b, x)), hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), mx = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), css = (c, a) => "rgba(" + c.map((v) => Math.round(cl(v, 0, 255))) + "," + (a == null ? 1 : a) + ")";
  const T = (h, far, a) => { let v = mx(hex(h), hex("#26405f"), (1 - o.up) * .26 * (1 - o.low * .5)); v = mx(v, hex("#ffb070"), o.low * .16); v = v.map((x) => x * (o.lt ? .8 + .2 * o.up : o.dim || (.78 + .24 * o.up))); return css(mx(v, mx(o.bg, o.sky, o.lt ? .5 : .3), far || 0), a); };
  const glow = (x, y, r, h, a) => { const g = o.g, q = g.createRadialGradient(x, y, 0, x, y, r), c = hex(h); q.addColorStop(0, css(c, a)); q.addColorStop(.35, css(c, a * .38)); q.addColorStop(1, css(c, 0)); g.save(); if (!o.lt) g.globalCompositeOperation = "lighter"; g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); };
  const lit = (h, a) => css(hex(h), a);   // a colour that shines by itself: not dimmed at night
  return { T, glow, lit, night: 1 - Math.max(o.up, o.low * .7), up: o.up, low: o.low, snow: o.snow, lt: o.lt }; }
