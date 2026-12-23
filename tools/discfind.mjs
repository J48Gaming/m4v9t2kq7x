// Finds a compact disc in a picture: centre, radius and how sure. Pure maths on raw RGB, so it can be tested with drawn discs.
// A CD is 120 mm wide with a 15 mm hole, so the hole's edge sits at 0.125 of the radius; that is what tells a disc from any other circle.
const N = 240, COS = [], SIN = []; for (let i = 0; i < N; i++) { COS.push(Math.cos(i * 2 * Math.PI / N)); SIN.push(Math.sin(i * 2 * Math.PI / N)); }

// share of the rim where the colour really changes across it, and the mean strength of that change; places outside the picture don't count
export function ring(im, cx, cy, r, gap = 1.5, min = 11) {
  const { d, w, h } = im; let hit = 0, seen = 0, sum = 0;
  for (let i = 0; i < N; i++) {
    const xi = Math.round(cx + (r - gap) * COS[i]), yi = Math.round(cy + (r - gap) * SIN[i]), xo = Math.round(cx + (r + gap) * COS[i]), yo = Math.round(cy + (r + gap) * SIN[i]);
    if (xi < 0 || yi < 0 || xo < 0 || yo < 0 || xi >= w || xo >= w || yi >= h || yo >= h) continue;
    const a = (yi * w + xi) * 3, b = (yo * w + xo) * 3, v = Math.max(Math.abs(d[a] - d[b]), Math.abs(d[a + 1] - d[b + 1]), Math.abs(d[a + 2] - d[b + 2]));
    seen++; if (v >= min) hit++; sum += Math.min(v, 60);
  }
  return seen < N * 0.3 ? { s: 0, m: 0, seen: seen / N } : { s: hit / seen, m: sum / seen, seen: seen / N };
}
const val = (q) => q.s + q.m / 120;

function centres(im) {
  const { d, w, h } = im, m = Math.min(w, h), acc = new Float32Array(w * h), lo = Math.max(3, m * 0.05), hi = m * 0.53;
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    let gx = 0, gy = 0, best = 0;
    for (let c = 0; c < 3; c++) {
      const p = (xx, yy) => d[(yy * w + xx) * 3 + c];
      const a = p(x + 1, y - 1) + 2 * p(x + 1, y) + p(x + 1, y + 1) - p(x - 1, y - 1) - 2 * p(x - 1, y) - p(x - 1, y + 1);
      const b = p(x - 1, y + 1) + 2 * p(x, y + 1) + p(x + 1, y + 1) - p(x - 1, y - 1) - 2 * p(x, y - 1) - p(x + 1, y - 1);
      if (a * a + b * b > best) { best = a * a + b * b; gx = a; gy = b; }
    }
    const g = Math.sqrt(best); if (g < 36) continue;
    const ux = gx / g, uy = gy / g, wt = Math.min(1, g / 160);
    for (const sg of [1, -1]) for (let r = lo; r <= hi; r++) { const X = Math.round(x + sg * ux * r), Y = Math.round(y + sg * uy * r); if (X < 0 || Y < 0 || X >= w || Y >= h) break; acc[Y * w + X] += wt; }
  }
  const sm = new Float32Array(w * h); for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) { let s = 0; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) s += acc[(y + j) * w + x + i]; sm[y * w + x] = s; }
  const out = [], near = (m * 0.06) ** 2;
  for (let k = 0; k < 12; k++) {
    let b = 0, at = -1; for (let i = 0; i < sm.length; i++) if (sm[i] > b) { const x = i % w, y = (i / w) | 0; if (!out.some((o) => (o.x - x) ** 2 + (o.y - y) ** 2 < near)) { b = sm[i]; at = i; } }
    if (at < 0 || (out.length && b < out[0].v * 0.15)) break; out.push({ x: at % w, y: (at / w) | 0, v: b });
  }
  return out;
}

function climb(im, c, step, gap) {   // nudge centre and radius to where the rim is sharpest
  let best = { ...c, q: ring(im, c.x, c.y, c.r, gap) };
  for (; step >= 0.25; step /= 2) for (let go = true, n = 0; go && n < 12; n++) {
    go = false; const b0 = best;
    for (const [i, j, k] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1], [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 0, -1], [-1, 0, -1], [0, 1, -1], [0, -1, -1]]) {
      const t = { x: b0.x + i * step, y: b0.y + j * step, r: b0.r + k * step }; t.q = ring(im, t.x, t.y, t.r, gap); if (val(t.q) > val(best.q) + 1e-4) { best = t; go = true; }
    }
  }
  return best;
}
function hub(im, c) {   // the hole's edge at 0.125 of the radius; mid = the clear ring and where the print starts
  let hole = 0, at = 0, mid = 0; const o = Math.max(1, c.r * 0.012), g = Math.max(1, c.r * 0.012);
  for (let k = 0.108; k <= 0.146; k += 0.004) for (const [i, j] of [[0, 0], [o, 0], [-o, 0], [0, o], [0, -o]]) { const s = ring(im, c.x + i, c.y + j, c.r * k, g).s; if (s > hole) { hole = s; at = k; } }
  for (let k = 0.155; k <= 0.42; k += 0.008) mid = Math.max(mid, ring(im, c.x, c.y, c.r * k, g).s);
  let n = 0; const s = [0, 0, 0], s2 = [0, 0, 0], R = c.r * 0.09;
  for (let y = Math.ceil(c.y - R); y <= c.y + R; y++) for (let x = Math.ceil(c.x - R); x <= c.x + R; x++) if ((x - c.x) ** 2 + (y - c.y) ** 2 <= R * R && x >= 0 && y >= 0 && x < im.w && y < im.h) { n++; for (let k = 0; k < 3; k++) { const v = im.d[(y * im.w + x) * 3 + k]; s[k] += v; s2[k] += v * v; } }
  return { hole, at, mid, flat: n > 3 && Math.max(...s.map((v, k) => Math.sqrt(Math.max(0, s2[k] / n - (v / n) ** 2)))) < 16 };
}

// small: the picture at about 256 px (search); big: the same picture as downloaded (exact fit)
export function findDisc(small, big) {
  const m = Math.min(small.w, small.h), all = [];
  for (const c of centres(small)) {
    const rs = []; for (let r = m * 0.17; r <= m * 0.525; r += 1) rs.push({ r, q: ring(small, c.x, c.y, r) });
    const top = rs.filter((a, i) => a.q.s >= 0.3 && !rs.slice(Math.max(0, i - 2), i + 3).some((b) => val(b.q) > val(a.q))).sort((a, b) => val(b.q) - val(a.q)).slice(0, 7);
    for (const t of top) { const f = climb(small, { x: c.x, y: c.y, r: t.r }, 2, 1.5); if (f.q.s < 0.55 || f.r < m * 0.15) continue; all.push({ ...f, ...hub(small, f) }); }
  }
  const k = big.w / small.w, good = [];
  for (const c of all) c.score = c.q.s + 0.7 * c.hole + 0.2 * c.mid + (c.flat ? 0.15 : 0) + 0.3 * c.r / m;
  all.sort((a, b) => b.score - a.score);
  let why = all.length ? "circle without a disc's centre hole" : "no circle";
  for (const c of all.slice(0, 14)) {
    if (good.some((g) => Math.hypot(g.x / k - c.x, g.y / k - c.y) < g.r / k * 0.35)) continue;
    let f = climb(big, { x: (c.x + 0.5) * k - 0.5, y: (c.y + 0.5) * k - 0.5, r: c.r * k }, Math.max(1, k), Math.max(1.5, k * 0.8));
    // a thin printed line just inside the rim can win: take the outermost clear edge within 5 %
    for (let r = f.r * 1.05; r > f.r * 1.008; r -= 0.5) { const q = ring(big, f.x, f.y, r, 1.5); if (q.s >= 0.85 && q.m > 14) { const g = climb(big, { x: f.x, y: f.y, r }, 1, 1.5); if (g.r > f.r * 1.006) f = g; break; } }
    const H = hub(big, f), cut = Math.max(f.r - f.x, f.r - f.y, f.x + f.r - big.w, f.y + f.r - big.h) / f.r;
    if (f.q.s < 0.78) { if (!good.length) why = "rim unclear or partly covered"; continue; }
    if (!(H.hole >= 0.6 || (H.hole >= 0.4 && H.mid >= 0.7 && H.flat))) continue;
    if (cut > 0.03) { if (!good.length) why = "disc runs out of the picture"; continue; }
    good.push({ x: f.x, y: f.y, r: f.r, rim: f.q.s, hole: H.hole, holeAt: H.at, mid: H.mid, flat: H.flat });
  }
  if (!good.length) return { ok: false, why };
  const size = Math.max(...good.map((g) => g.r)), same = good.filter((g) => g.r > size * 0.8);
  for (let i = 0; i < same.length; i++) for (let j = 0; j < i; j++) if (Math.hypot(same[i].x - same[j].x, same[i].y - same[j].y) < (same[i].r + same[j].r) * 0.97) return { ok: false, why: "discs overlap" };
  same.sort((a, b) => Math.abs(a.y - b.y) > size ? a.y - b.y : a.x - b.x);   // several clean discs: disc 1 is top left
  const g = same[0], in1 = 0.993;   // a hair inside the rim, so none of the background shows
  return { ok: true, discs: same.length, x: (g.x + 0.5) / big.w, y: (g.y + 0.5) / big.h, r: g.r * in1 / big.w, sure: +Math.min(1, 0.55 * g.rim + 0.45 * g.hole).toFixed(2), rim: +g.rim.toFixed(2), hole: +g.hole.toFixed(2), holeAt: +g.holeAt.toFixed(3) };
}
