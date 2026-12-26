// Original drawing; no cover art, logos, characters or lyrics.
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
