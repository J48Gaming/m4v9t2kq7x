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
  g.save(); g.setTransform(g.canvas.width / W, 0, 0, g.canvas.height / H, 0, 0); g.globalCompositeOperation = "destination-out"; const T = u > 1.2 ? 76 : 58; let q = g.createLinearGradient(0, 0, 0, T + 16 * u); q.addColorStop(0, "#000"); q.addColorStop(.55, "rgba(0,0,0,.75)"); q.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = q; g.fillRect(0, 0, W, T + 16 * u); q = g.createLinearGradient(0, H - 11 * u, 0, H); q.addColorStop(0, "rgba(0,0,0,0)"); q.addColorStop(1, "#000"); g.fillStyle = q; g.fillRect(0, H - 11 * u, W, 11 * u); g.restore(); }
