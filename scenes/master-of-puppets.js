// Original drawing; no cover art, logos, characters or lyrics.
{
  // all lengths are in units of u: the scene scales the canvas first
  let S = null;
  const D = Math.PI / 180, FL = 134;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.ceil(w * q)); c.height = Math.max(1, Math.ceil(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const poly = (g, c, p) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); g.fill(); };
  const oval = (g, c, x, y, a, b, r) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, r || 0, 0, 7); g.fill(); };
  const box = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const WOOD = ["#f0c48a", "#c98d53", "#7a4526"];
  // offsets from the small marionette: tall marionettes [offset, type, foot y] and lamps [offset, height]
  const TALL = [[-236, 3, 153], [-128, 8, 154], [-68, 0, 152], [62, 1, 153], [122, 2, 155], [190, 3, 152], [300, 4, 153], [358, 6, 155], [470, 7, 152], [530, 3, 154], [-296, 4, 152]];
  const LAMP = [[-35, 70], [156, 64], [246, 72], [415, 66], [-182, 66], [588, 70]];
  const COAT = [["#e2542a", "#8c2413"], ["#4a3a36", "#1f1514"], ["#d99a3e", "#8a4a1c"], ["#8f3a28", "#4a1a14"], ["#b9a184", "#6a4c38"], null, ["#e8c188", "#8d5a34"], ["#8e2a1a", "#3d0f0b"], ["#7c5a3e", "#35201a"]];

  // ---- marionette parts: a small canvas each, pivot at px, py
  const part = (w, h, px, py, q, f) => ({ c: make(w, h, q, (g) => { g.translate(px, py); f(g); }), w, h, px, py });
  const grad = (g, x0, x1, a) => { const q = g.createLinearGradient(x0, 0, x1, 0); a.forEach((c, i) => q.addColorStop(i / (a.length - 1), c)); return q; };
  const limb = (g, len, a, b, cols, foot) => {
    g.fillStyle = grad(g, -a, a, cols); g.beginPath(); g.moveTo(-a * .7, 0); g.quadraticCurveTo(-a * 1.25, len * .35, -b, len - 1); g.lineTo(b, len - 1); g.quadraticCurveTo(a * 1.2, len * .35, a * .7, 0); g.fill();
    if (foot) foot(g, len); oval(g, cols[1], 0, 0, a * .8, a * .8); oval(g, cols[2], 0, 0, a * .3, a * .3); };
  const parts = (k, type, q) => {
    const c = COAT[type]; if (type > 5) type -= 6; const sl = c ? [k.mix(c[0], "#ffd9a0", .3), c[0], c[1]] : WOOD, leg = type === 1 ? ["#6a544c", "#3c2d2a", "#171010"] : type === 3 ? ["#7a5a44", "#4c3426", "#22140e"] : type === 4 ? ["#8a4a30", "#60291a", "#2c120c"] : WOOD;
    const shoe = c ? ["#3a1c14", "#7c4128"] : ["#8a5230", "#d79c60"];
    const hand = (g, l) => { oval(g, WOOD[1], 0, l + .4, 1.9, 2.3); oval(g, WOOD[0], -.5, l, 1, 1.4); };
    const foot = (g, l) => { g.fillStyle = shoe[0]; g.beginPath(); g.moveTo(-2, l - 2.4); g.quadraticCurveTo(-2.6, l, -2, l); g.lineTo(4.8, l); g.quadraticCurveTo(4.8, l - 1.8, 1.8, l - 2.6); g.fill(); g.fillStyle = shoe[1]; g.fillRect(-1.6, l - 2.5, 3.2, .7); };
    const P = {};
    P.ua = part(9, 15, 4.5, 2.5, q, (g) => limb(g, 11, 2.3, 1.7, sl));
    P.fa = part(9, 18, 4.5, 2.5, q, (g) => limb(g, 11, 1.8, 1.3, c && type !== 0 ? sl : WOOD, hand));
    P.th = part(10, 17, 5, 2.5, q, (g) => limb(g, 13, 2.6, 2, leg));
    P.sh = part(12, 18, 5, 2.5, q, (g) => limb(g, 13, 2, 1.4, leg, foot));
    // torso: pivot at the hips, up is negative
    P.to = part(38, 40, 19, 25, q, (g) => {
      const body = () => { g.beginPath(); g.moveTo(-6.6, -18.4); g.quadraticCurveTo(0, -21.4, 6.6, -18.4); g.quadraticCurveTo(6.4, -9, 4.6, -6); g.lineTo(5.2, 1.5); g.quadraticCurveTo(0, 4, -5.2, 1.5); g.lineTo(-4.6, -6); g.quadraticCurveTo(-6.4, -9, -6.6, -18.4); };
      box(g, WOOD[2], -1.6, -22, 3.2, 5); g.fillStyle = grad(g, -7, 7, sl); body(); g.fill();
      g.save(); body(); g.clip();
      if (type === 2) { box(g, "#a8351a", -9, -22, 9, 27); for (const d of [-1, 1]) for (let i = 0; i < 3; i++) { const y = -14 + i * 6.2, x = d * 3.1; poly(g, d < 0 ? "#f0bd66" : "#a8351a", [x, y - 2.8, x + 1.7, y, x, y + 2.8, x - 1.7, y]); } }
      if (type === 1) { poly(g, "#e6cfa6", [-2.6, -20, 2.6, -20, 0, -9]); poly(g, "#d8431a", [-2.2, -18.6, 2.2, -16.4, 2.2, -18.6, -2.2, -16.4]); for (let i = 0; i < 3; i++) oval(g, "#d9a052", 0, -7.5 + i * 2.8, .55, .55); }
      if (type === 3) { box(g, "#c9a273", -3.4, -12, 6.8, 16); box(g, "#c9a273", -3.4, -20, 1.2, 9); box(g, "#c9a273", 2.2, -20, 1.2, 9); box(g, "#8d6a48", -2, -9, 4, .5); }
      if (type === 4) { for (let i = 0; i < 6; i++) box(g, "#7c3a22", -8, -18 + i * 3.4, 16, 1.2); }
      if (type === 5) { g.strokeStyle = "#8a5230"; g.lineWidth = .4; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-3.6 + i * 2.3, -20); g.quadraticCurveTo(-2 + i * 2, -10, -4 + i * 2.6, 3); g.stroke(); } box(g, "#8a5230", -5, -6.2, 10, .8); }
      g.fillStyle = grad(g, -7, 7, ["rgba(255,215,150,.25)", "rgba(0,0,0,0)", "rgba(20,4,0,.45)"]); g.fillRect(-9, -22, 18, 27); g.restore();
      if (type === 0) { g.fillStyle = grad(g, -14, 14, sl); g.beginPath(); g.moveTo(-4.4, -6); g.quadraticCurveTo(-8, 0, -14.5, 9); for (let i = 0; i < 6; i++) g.quadraticCurveTo(-12 + i * 4.85, 12.4, -9.7 + i * 4.85, 9.4); g.quadraticCurveTo(8, 0, 4.4, -6); g.fill(); g.strokeStyle = "rgba(80,14,6,.55)"; g.lineWidth = .7; for (let i = -2; i < 3; i++) { g.beginPath(); g.moveTo(i * 1.4, -5); g.quadraticCurveTo(i * 2.4, 2, i * 4.7, 9.5); g.stroke(); } g.strokeStyle = "#ffc98a"; g.lineWidth = .8; g.beginPath(); g.moveTo(-13.6, 7.6); g.quadraticCurveTo(0, 11, 13.6, 7.6); g.stroke(); box(g, "#f0bd66", -4.6, -7, 9.2, 1.4); }
      if (type === 1) { poly(g, sl[2], [2, -5, 5.4, -5, 8, 8, 3, 6]); poly(g, sl[1], [-2, -5, -5.4, -5, -8, 8, -3, 6]); }
      if (type === 5) { g.fillStyle = "#d8431a"; g.beginPath(); g.moveTo(-5.6, -19.4); g.quadraticCurveTo(0, -15.6, 5.6, -19.4); g.lineTo(4.8, -16.4); g.quadraticCurveTo(0, -13, -5, -16.4); g.fill(); poly(g, "#b8300f", [2.4, -16, 5, -16.4, 6.6, -8, 3.6, -8.6]); oval(g, "#ff7a42", -1, -17.2, 3, .6, .1); }
      if (type === 2) for (let i = -2; i < 3; i++) poly(g, i % 2 ? "#a63a1c" : "#f0bd66", [i * 3 - 2, -19.6, i * 3 + 2, -19.6, i * 3.6, -14.8]);
    });
    // head: pivot at the neck
    P.he = part(34, 34, 17, 26, q, (g) => {
      const R = type === 5 ? 7.6 : 6.3, cy = -R * .95; if (type === 4) oval(g, "#45210f", 0, cy - 1, R + 1.6, R + 1.5);
      const q2 = g.createRadialGradient(-2.4, cy - 3, .5, 0, cy, R * 1.25); q2.addColorStop(0, "#ffdda6"); q2.addColorStop(.5, "#d79c60"); q2.addColorStop(1, "#83492a"); oval(g, q2, 0, cy, R * .93, R);
      g.strokeStyle = "rgba(110,58,30,.45)"; g.lineWidth = .4; for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(1.5, cy - R * .1, 2 + i * 1.5, 3.2 + i * 1.6, .2, -1.2, 1.2); g.stroke(); }
      if (type === 5) { oval(g, "#2a130c", -2.5, cy + .8, .85, 1.1); oval(g, "#2a130c", 2.5, cy + .8, .85, 1.1); oval(g, "rgba(216,67,26,.35)", -4.3, cy + 3, 1.2, .8); oval(g, "rgba(216,67,26,.35)", 4.3, cy + 3, 1.2, .8); g.strokeStyle = "#8a5230"; g.lineWidth = .6; g.beginPath(); g.moveTo(.4, cy - R); g.quadraticCurveTo(1.6, cy - R - 2.4, 3, cy - R - 2.2); g.stroke(); oval(g, "#b5652f", 3.6, cy - R - 2.6, 1.5, .8, -.4); }
      else { g.strokeStyle = "#4a2414"; g.lineWidth = .7; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * 2.3, cy + .1, 1.1, .3, 2.84); g.stroke(); } poly(g, "#9c5c34", [0, cy + .4, 1, cy + 2.4, -.6, cy + 2.4]); g.beginPath(); g.moveTo(-1.8, cy + 3.8); g.lineTo(1.8, cy + 3.8); g.stroke(); }
      if (type === 0) { g.fillStyle = "#3b1a10"; g.beginPath(); g.ellipse(0, cy - 1.6, R, R * .86, 0, 3.0, 6.42); g.quadraticCurveTo(1, cy - 5, -6, cy - 1.4); g.fill(); oval(g, "#3b1a10", 0, cy - R - 2, 3, 2.7); oval(g, "#8a4a26", -.9, cy - R - 2.9, 1.2, .8); box(g, "#e2542a", -2, cy - R - .7, 4, 1.1); }
      if (type === 1) { oval(g, "#1a1110", 0, cy - R * .66, 8.6, 1.5); poly(g, grad(g, -5, 5, ["#6a544c", "#2f2320", "#120b0a"]), [-4.8, cy - R * .7, -5.4, cy - 14.5, 5.4, cy - 14.5, 4.8, cy - R * .7]); oval(g, "#594640", 0, cy - 14.5, 5.4, .9); box(g, "#d8431a", -4.9, cy - R * .7 - 2.6, 9.8, 1.7); g.strokeStyle = "#2a1510"; g.lineWidth = 1.1; g.beginPath(); g.moveTo(-3.6, cy + 3.3); g.quadraticCurveTo(-1, cy + 1.7, 0, cy + 2.8); g.quadraticCurveTo(1, cy + 1.7, 3.6, cy + 3.3); g.stroke(); }
      if (type === 2) { for (const s of [-1, 1]) { g.fillStyle = s < 0 ? "#d8431a" : "#d99a3e"; g.beginPath(); g.moveTo(0, cy - R - 1.6); g.quadraticCurveTo(s * 9, cy - R - 7, s * 12, cy + 1); g.quadraticCurveTo(s * 8, cy - 4, s * 6.3, cy - .6); g.quadraticCurveTo(s * 4, cy - 3.6, 0, cy - 3.4); g.fill(); oval(g, "#ffd98a", s * 12, cy + 1.8, 1.4, 1.4); } }
      if (type === 3) { g.fillStyle = "#cbb08c"; g.beginPath(); g.moveTo(-5.4, cy + 1); g.quadraticCurveTo(-5, cy + 11, 0, cy + 11.6); g.quadraticCurveTo(5, cy + 11, 5.4, cy + 1); g.quadraticCurveTo(0, cy + 5, -5.4, cy + 1); g.fill(); g.fillStyle = "#4c3426"; g.beginPath(); g.ellipse(0, cy - 2.2, 6.6, 5.6, 0, Math.PI, 0); g.fill(); box(g, "#7a5a44", -7.2, cy - 3.2, 14.4, 1.5); }
      if (type === 4) { g.fillStyle = "#6b3517"; g.beginPath(); g.ellipse(0, cy - 1.8, R + .6, R * .86, 0, Math.PI, 0); g.quadraticCurveTo(3, cy - 4.4, 0, cy - 4.6); g.quadraticCurveTo(-3, cy - 4.4, -R - .6, cy - 1.8); g.fill(); g.strokeStyle = "#6b3517"; g.lineWidth = 2.6; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 6, cy + 1); g.quadraticCurveTo(s * 9, cy + 5, s * 7.6, cy + 11); g.stroke(); oval(g, "#e2542a", s * 7.6, cy + 9.4, 1.8, 1); } }
    });
    return P;
  };

  // ---- the place
  const puppetHung = (g, x, y, s, c, r) => { g.strokeStyle = "rgba(190,120,70,.28)"; g.lineWidth = .4; g.beginPath(); for (const d of [-3, 0, 3]) { g.moveTo(x, y - 13 * s); g.lineTo(x + d * s, y + (d ? 9 : 0) * s); } g.stroke(); oval(g, c, x + r * s, y + 2.6 * s, 2.7 * s, 3.1 * s); poly(g, c, [x - 3.4 * s, y + 6 * s, x + 3.4 * s, y + 6 * s, x + 3 * s, y + 16 * s, x - 3 * s, y + 16 * s]); g.strokeStyle = c; g.lineWidth = 1.7 * s; g.lineCap = "round"; g.beginPath(); for (const d of [-1, 1]) { g.moveTo(x + d * 3.6 * s, y + 7 * s); g.lineTo(x + d * (4.6 + r * .3) * s, y + 17 * s); g.moveTo(x + d * 1.8 * s, y + 16 * s); g.lineTo(x + d * 2.2 * s, y + 27 * s); } g.stroke(); g.lineCap = "butt"; };
  const world = (g, k, s) => {
    const { w, h, fx } = s, r = k.rng(17);
    box(g, "#2a130e", 0, 0, w, h);
    for (let y = 0, j = 0; y < FL; y += 5.2, j++) for (let x = -(j % 2) * 6.5; x < w; x += 13) { const v = r(); g.fillStyle = k.mix("#34170f", v < .14 ? "#6b321f" : v < .3 ? "#25100c" : "#51241a", .3 + r() * .5); g.fillRect(x + .4, y + .4, 12.2, 4.4); box(g, "rgba(255,170,100,.07)", x + .4, y + .4, 12.2, .6); }
    for (let i = 0; i < w / 14; i++) { oval(g, r() < .5 ? "rgba(12,4,3,.16)" : "rgba(170,90,55,.05)", r() * w, 40 + r() * 90, 10 + r() * 24, 5 + r() * 14); }
    const timber = (x, y, ww, hh, c1, c2, v) => { const q = v ? g.createLinearGradient(x, 0, x + ww, 0) : g.createLinearGradient(0, y, 0, y + hh); q.addColorStop(0, c1); q.addColorStop(1, c2); g.fillStyle = q; g.fillRect(x, y, ww, hh); g.fillStyle = "rgba(20,6,3,.35)"; for (let i = 0; i < (v ? hh : ww) / 9; i++) v ? g.fillRect(x + 1 + r() * (ww - 2), y + r() * hh, .4, 5 + r() * 10) : g.fillRect(x + r() * ww, y + 1 + r() * (hh - 2), 6 + r() * 14, .4); };
    // tall posts
    for (const o of [-342, -98, 92, 268, 442, 602]) { const x = fx + o; if (x < -9 || x > w) continue; box(g, "rgba(8,2,2,.4)", x + 8, 0, 4, FL); timber(x, 0, 8, FL, "#6e3d24", "#2e150d", 1); box(g, "rgba(255,190,120,.25)", x, 0, .6, FL); }
    // shelf with old heads and hung marionettes under it
    const shelf = (x, ww) => { box(g, "rgba(6,2,1,.42)", x, 87, ww, 5); timber(x, 84, ww, 3.2, "#9a5f38", "#53291a"); for (let i = 6; i < ww - 4; i += 12.5) { const a = r(); if (a < .55) { oval(g, "#7e4a2c", x + i, 79.6, 3.4, 4.3); oval(g, "#b5754a", x + i - 1, 78, 1.6, 2); } else if (a < .8) { box(g, "#7c2b18", x + i - 3, 76, 6, 8); box(g, "#b04a26", x + i - 3, 76, 1.4, 8); box(g, "#a87848", x + i - 3.4, 75, 6.8, 1.4); } else { box(g, "#5a3322", x + i - 5, 80, 10, 4); box(g, "#7a4630", x + i - 4, 77.4, 8, 2.6); } } for (let i = 9; i < ww; i += 17) puppetHung(g, x + i, 98 + r() * 2, .84, ["#4a2115", "#5c2c1b", "#3e1a12"][Math.floor(r() * 3)], r() * 2 - 1); };
    // painted scenery leaning on the wall
    const flat = (x, ww, hh, sun) => { const y = FL + 1 - hh; box(g, "rgba(6,2,1,.45)", x + 4, y + 4, ww, hh - 4); g.save(); g.beginPath(); g.rect(x, y, ww, hh); g.clip(); const q = g.createLinearGradient(0, y, 0, y + hh); q.addColorStop(0, "#5a2a22"); q.addColorStop(.6, "#a1502c"); q.addColorStop(1, "#7a3a22"); g.fillStyle = q; g.fillRect(x, y, ww, hh); if (sun) { oval(g, "#d98a48", x + ww * .62, y + hh * .4, 9, 9); oval(g, "rgba(230,160,95,.2)", x + ww * .62, y + hh * .4, 15, 15); }
      [["#7d3a24", .55, 5], ["#582619", .7, 7], ["#371610", .86, 4]].forEach((c, j) => { g.fillStyle = c[0]; g.beginPath(); g.moveTo(x, y + hh); for (let i = 0; i <= ww; i += 2) g.lineTo(x + i, y + hh * c[1] - Math.sin(i * .1 + j * 2 + ww) * c[2]); g.lineTo(x + ww, y + hh); g.fill(); });
      for (let i = 0; i < 5; i++) { const tx = x + 5 + r() * (ww - 10), ty = y + hh * (.74 + r() * .1), th = 9 + r() * 8; poly(g, "#2c120d", [tx, ty - th, tx + 3.4, ty, tx - 3.4, ty]); }
      g.restore(); g.strokeStyle = "#8f5a37"; g.lineWidth = 1.6; g.strokeRect(x, y, ww, hh); g.strokeStyle = "rgba(255,205,140,.35)"; g.lineWidth = .4; g.strokeRect(x - .7, y - .7, ww + 1.4, hh); };
    // back of the stage curtain, with stage light along its hem
    const drape = (x, ww) => { const q0 = g.createLinearGradient(0, FL - 10, 0, FL); box(g, "#120605", x - 3, 0, ww + 6, FL); for (let i = 0; i < ww; i += 6) { const q = g.createLinearGradient(x + i, 0, x + i + 6, 0); q.addColorStop(0, "#5a140c"); q.addColorStop(.35, "#a92c14"); q.addColorStop(1, "#43100a"); g.fillStyle = q; g.beginPath(); g.moveTo(x + i, 0); g.lineTo(x + i + 6.2, 0); g.lineTo(x + i + 6.2, FL - 2); g.quadraticCurveTo(x + i + 3, FL, x + i, FL - 2); g.fill(); } q0.addColorStop(0, "rgba(255,150,70,0)"); q0.addColorStop(1, "rgba(255,150,70,.5)"); g.fillStyle = q0; g.fillRect(x, FL - 10, ww, 10); box(g, "#ffca86", x, FL - 1.6, ww, 1.2); };
    const crate = (x, y, a, b) => { oval(g, "rgba(5,1,1,.5)", x + a / 2 + 3, y, a * .62, 2.6); timber(x, y - b, a, b, "#6b3a20", "#2c130b"); g.fillStyle = "#2a120c"; for (let i = 1; i < 3; i++) g.fillRect(x, y - b + b * i / 3, a, .5); box(g, "#a56a40", x, y - b, 2, b); box(g, "#66381f", x + a - 2, y - b, 2, b); box(g, "#c98d53", x, y - b, a, .8); };
    const ladder = (x) => { g.lineWidth = 2; for (const c of [["rgba(5,1,1,.4)", 3], ["#7a4a2c", 0]]) { g.strokeStyle = c[0]; g.beginPath(); for (const d of [0, 11]) { g.moveTo(x + d + c[1], FL + 6); g.lineTo(x + d + 13 + c[1], 40); } g.stroke(); g.lineWidth = 1.3; g.beginPath(); for (let y = FL - 2; y > 44; y -= 8) { const e = (FL + 6 - y) / (FL - 34) * 13; g.moveTo(x + e + c[1], y); g.lineTo(x + 11 + e + c[1], y); } g.stroke(); g.lineWidth = 2; } };
    const bench = (x) => { for (let i = 0; i < 5; i++) { box(g, "#3b1c12", x + 5 + i * 9, 84, 1.2, 9 + r() * 5); box(g, i % 2 ? "#8f5a37" : "#8b8078", x + 4.6 + i * 9, 92, 2, 5 + r() * 3); } box(g, "#53291a", x + 1, 83, 50, 2); oval(g, "rgba(5,1,1,.5)", x + 28, FL + 8, 34, 3); for (const d of [2, 48]) timber(x + d, 114, 4, 28, "#6e3d24", "#38190f", 1); timber(x - 2, 110, 58, 4.4, "#b57747", "#5f321d"); oval(g, "#c98d53", x + 10, 105.4, 3.8, 4.6); oval(g, "#f0c48a", x + 9, 104, 1.6, 2); box(g, "#8d3018", x + 20, 104, 5, 6); box(g, "#d99a3e", x + 27, 105.4, 4.4, 4.6); g.strokeStyle = "#c98d53"; g.lineWidth = 1.8; g.beginPath(); g.moveTo(x + 36, 109); g.lineTo(x + 43, 106.6); g.lineTo(x + 50, 109); g.stroke(); };
    drape(fx + 214, 46); drape(fx - 420, 60); shelf(fx - 88, 62); shelf(fx - 226, 72); flat(fx + 102, 74, 66, 1); flat(fx + 88, 40, 48, 0); bench(fx + 278); shelf(fx + 340, 60); flat(fx + 448, 84, 70, 0); ladder(fx + 408); drape(fx + 540, 60);
    // floor
    const q = g.createLinearGradient(0, FL, 0, h); q.addColorStop(0, "#4b2516"); q.addColorStop(.45, "#74401f"); q.addColorStop(1, "#30160e"); g.fillStyle = q; g.fillRect(0, FL, w, h - FL);
    const vx = fx + 60, vy = 78; for (let i = -Math.ceil(vx / 9) - 60; i < (w - vx) / 9 + 60; i++) { const a = vx + i * 9, X = (x, y) => vx + (x - vx) * (y - vy) / (FL - vy); poly(g, ["rgba(255,185,115,.09)", "rgba(20,6,3,.14)", "rgba(0,0,0,0)"][Math.floor(r() * 3)], [a, FL, a + 9, FL, X(a + 9, h), h, X(a, h), h]); g.strokeStyle = "rgba(18,6,4,.6)"; g.lineWidth = .7; g.beginPath(); g.moveTo(a, FL); g.lineTo(X(a, h), h); g.stroke(); const jy = FL + 4 + r() * 40; g.beginPath(); g.moveTo(X(a, jy), jy); g.lineTo(X(a + 9, jy), jy); g.stroke(); }
    box(g, "rgba(10,3,2,.55)", 0, FL, w, 3); timber(0, FL - 5, w, 5, "#7a452a", "#3a1a10");
    drapeLight(g, k, fx + 214, 46); drapeLight(g, k, fx + 540, 60); drapeLight(g, k, fx - 420, 60);
    crate(fx + 224, 146, 26, 15); crate(fx + 230, 131, 15, 10); crate(fx - 178, 147, 24, 17); crate(fx + 398, 147, 30, 14); crate(fx + 404, 133, 16, 11);
    // fly loft: beams, many lines rising out of sight, pulleys
    for (let i = 0; i < w / 5; i++) { const x = r() * w; box(g, r() < .4 ? "rgba(200,130,80,.17)" : "rgba(12,4,3,.4)", x, 0, .3 + r() * .7, 26 + r() * 26); }
    const dk = g.createLinearGradient(0, 0, 0, 86); dk.addColorStop(0, "rgba(9,3,3,.96)"); dk.addColorStop(.4, "rgba(9,3,3,.72)"); dk.addColorStop(1, "rgba(9,3,3,0)"); g.fillStyle = dk; g.fillRect(0, 0, w, 86);
    timber(0, 27, w, 6, "#6b3a22", "#22100b"); box(g, "rgba(255,180,110,.22)", 0, 27, w, .6); for (let x = fx % 64; x < w; x += 64) { box(g, "#1b0c09", x, 25.6, 4, 8.8); oval(g, "#8a5a3a", x + 2, 30, .7, .7); }
    // near edges: dark side curtain left, pin rail with coiled rope right
    const nf = (x0, d, ww) => { for (let i = 0; i < 4; i++) { const x = x0 + d * i * ww / 4; const q = g.createLinearGradient(x, 0, x + d * ww / 4, 0); q.addColorStop(0, "#0e0504"); q.addColorStop(.6, i === 3 ? "#4e160c" : "#260b07"); q.addColorStop(1, "#0e0504"); g.fillStyle = q; g.beginPath(); g.moveTo(x - d * .3, 0); g.lineTo(x + d * ww / 4, 0); g.lineTo(x + d * (ww / 4 + 1.5), h); g.lineTo(x - d * .3, h); g.fill(); } };
    nf(0, 1, 24); nf(w, -1, 20);
    const v = g.createLinearGradient(0, h - 26, 0, h); v.addColorStop(0, "rgba(8,3,2,0)"); v.addColorStop(1, "rgba(8,3,2,.6)"); g.fillStyle = v; g.fillRect(0, h - 26, w, 26);
  };
  const drapeLight = (g, k, x, ww) => { const q = g.createLinearGradient(0, FL, 0, FL + 16); q.addColorStop(0, "rgba(255,160,80,.5)"); q.addColorStop(1, "rgba(255,120,50,0)"); poly(g, q, [x, FL, x + ww, FL, x + ww + 8, FL + 16, x - 8, FL + 16]); };

  const setup = (W, H, u, k) => {
    const key = W + "," + H + "," + u; if (S && S.key === key) return S;
    const w = W / u, h = H / u, fx = Math.round(w < 560 ? w * .36 : w * .33), s = { key, w, h, fx }, q = 3 * Math.max(1, u);
    s.tall = TALL.map((a, i) => ({ x: fx + a[0], type: a[1], y: a[2], i, sc: 1 })).filter((a) => a.x > 38 && a.x < w - 56); s.small = { x: fx, type: 5, y: 163, i: 20, sc: .69 };
    s.lamps = LAMP.map((a, i) => ({ x: fx + a[0], len: a[1], i })).filter((a) => a.x > 16 && a.x < w - 22);
    s.P = COAT.map((c, i) => i === 5 || s.tall.some((a) => a.type === i) ? parts(k, i, q) : null);
    const hole = (g, x, y, a, b, m) => { g.save(); g.globalCompositeOperation = "destination-out"; g.translate(x, y); g.scale(a / 100, b / 100); const c = g.createRadialGradient(0, 0, 0, 0, 0, 100); c.addColorStop(0, "rgba(0,0,0," + m + ")"); c.addColorStop(.45, "rgba(0,0,0," + m * .72 + ")"); c.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = c; g.fillRect(-100, -100, 200, 200); g.restore(); };
    s.dark0 = make(w, h, .75, (g) => { box(g, "rgba(12,5,7,.72)", 0, 0, w + 2, h + 2); const l = s.lamps[0]; hole(g, l ? l.x + 8 : fx, 120, 105, 88, .92); });
    s.dark1 = make(w, h, .75, (g) => { box(g, "rgba(12,6,9,.6)", 0, 0, w + 2, h + 2); hole(g, fx, 138, 62, 90, 1); });
    s.wash = make(w, h, .75, (g) => { const c = g.createLinearGradient(0, 30, 0, h); c.addColorStop(0, "rgba(200,40,10,.05)"); c.addColorStop(.62, "rgba(235,62,18,.42)"); c.addColorStop(1, "rgba(150,30,8,.2)"); g.fillStyle = c; g.fillRect(0, 0, w + 2, h + 2); });
    s.gold = make(w, h, .75, (g) => { const c = g.createLinearGradient(0, 30, 0, h); c.addColorStop(0, "rgba(255,190,110,.04)"); c.addColorStop(.6, "rgba(255,180,95,.2)"); c.addColorStop(1, "rgba(200,120,50,.14)"); g.fillStyle = c; g.fillRect(0, 0, w + 2, h + 2); });
    // light cone of a lamp (pivot top centre), its pool, bulb glow and the shade
    s.cone = make(150, 112, 1, (g) => { for (let i = 0; i < 7; i++) { const a = 7 + i * 1, b = 34 + i * 6.4, c = g.createLinearGradient(0, 0, 0, 108); c.addColorStop(0, "rgba(255,178,92,.13)"); c.addColorStop(.6, "rgba(255,140,66,.045)"); c.addColorStop(1, "rgba(255,120,50,0)"); poly(g, c, [75 - a, 0, 75 + a, 0, 75 + b, 108, 75 - b, 108]); } });
    s.pool = make(140, 34, 1, (g) => { g.scale(1, 34 / 140); k.glow(g, 70, 70, 70, "#ffa04e", .6, false); });
    s.orb = make(64, 64, 2, (g) => { k.glow(g, 32, 32, 32, "#ffb060", .85, false); k.glow(g, 32, 32, 10, "#fff0c8", .9, false); });
    s.shade = make(26, 16, q, (g) => { g.translate(13, 0); box(g, "#1c0d09", -1.4, 0, 2.8, 3); g.fillStyle = grad(g, -11, 11, ["#a8482a", "#5e2015", "#260d09"]); g.beginPath(); g.moveTo(-2.4, 2.6); g.lineTo(2.4, 2.6); g.quadraticCurveTo(4, 7, 10.6, 10.4); g.lineTo(-10.6, 10.4); g.quadraticCurveTo(-4, 7, -2.4, 2.6); g.fill(); oval(g, "#ffd294", 0, 10.4, 10.6, 1.5); oval(g, "#fff4d6", 0, 11.2, 2.8, 2.6); });
    s.shaft = make(100, 172, 1, (g) => { for (let i = 0; i < 9; i++) { const a = 5 + i * 1.6, b = 17 + i * 3, c = g.createLinearGradient(0, 0, 0, 166); c.addColorStop(0, "rgba(255,216,156,.0)"); c.addColorStop(.25, "rgba(255,216,156,.065)"); c.addColorStop(.92, "rgba(255,204,138,.045)"); c.addColorStop(1, "rgba(255,204,138,0)"); poly(g, c, [50 - a, 0, 50 + a, 0, 50 + b, 166, 50 - b, 166]); } });
    s.pale = make(110, 30, 1, (g) => { g.scale(1, 30 / 110); k.glow(g, 55, 55, 55, "#ffe2ac", .8, false); });
    return S = s; };

  // ---- movement. Pose: upper arm L, forearm L, upper arm R, forearm R, thigh L, shin L, thigh R, shin R, lean, head, hop (degrees, outward is plus)
  const HANG = [9, 5, 9, 5, 5, 2, 5, 2, 0, 15, 0], SIT = [16, 7, 24, 34, 76, 88, 84, 30, -8, 30, 0], SIT2 = [28, 40, 12, 4, 80, 34, 78, 86, 9, -30, 0], STAND = [13, 9, 13, 9, 7, 2, 7, 2, 0, -5, 0], OPEN = [44, 62, 44, 62, 9, 3, 9, 3, 0, -8, 0];
  const POSE = [[118, 168, 42, 18, 8, 3, 58, -6, -6, 9, 1], [96, 158, 96, 158, 32, 8, 32, 8, 0, 0, 3], [42, 18, 118, 168, 58, -6, 8, 3, 6, -9, 1], [36, 104, 36, 104, 6, 1, 6, 1, 0, 14, 0], [148, 174, 62, 112, 12, 2, 62, 2, -5, -8, 4], [78, 22, 78, 22, 46, -12, 46, -12, 0, 7, 0], [62, 112, 148, 174, 62, 2, 12, 2, 5, 8, 4], [140, 172, 140, 172, 24, 4, 24, 4, 0, -6, 5]];
  const SEQ = [0, 3, 2, 3, 0, 5, 7, 3, 2, 3, 0, 3, 4, 5, 6, 1], md = (n, m) => ((n % m) + m) % m;
  const lerp = (o, a, b, m) => { for (let i = 0; i < 11; i++) o[i] = a[i] + (b[i] - a[i]) * m; return o; };
  const A1 = [], A2 = [], A3 = [], dance = (o, b, off, soft) => { const n = Math.floor(b), f = b - n, e = soft ? f * f * (3 - 2 * f) : 1 - Math.pow(1 - f, 4) * Math.cos(8 * f) * (1 + 4 * f); return lerp(o, POSE[SEQ[md(n - 1 + off, 16)]], POSE[SEQ[md(n + off, 16)]], e); };
  const J = new Float64Array(26);   // joints: hip, neck, shoulders, elbows, hands, knees, feet, head top
  const solve = (P, x, y, sc, lift) => {
    const sL = Math.sin, c = Math.cos, a = (i) => P[i] * D, ln = P[8] * D; let low = 4.5;
    for (const s of [0, 1]) { const o = s * 2, d = s ? 1 : -1, kx = d * (3.4 + 13 * sL(a(4 + o))), ky = 13 * c(a(4 + o)), ax = kx + d * 13 * sL(a(5 + o)), ay = ky + 13 * c(a(5 + o)); J[12 + o] = kx; J[13 + o] = ky; J[16 + o] = ax; J[17 + o] = ay; low = Math.max(low, ay, ky + 2); }
    const hy = -low - P[10] - lift, rx = (px, py) => px * c(ln) - py * sL(ln), ry = (px, py) => px * sL(ln) + py * c(ln);
    J[0] = 0; J[1] = 0; J[2] = rx(0, -20); J[3] = ry(0, -20);
    for (const s of [0, 1]) { const o = s * 2, d = s ? 1 : -1, sx = rx(d * 6.4, -17), sy = ry(d * 6.4, -17), ex = sx + d * 11 * sL(a(o)), ey = sy + 11 * c(a(o)); J[4 + o] = sx; J[5 + o] = sy; J[8 + o] = ex; J[9 + o] = ey; J[20 + o] = ex + d * 11 * sL(a(1 + o)); J[21 + o] = ey + 11 * c(a(1 + o)); }
    const t = (P[9] * .5 + P[8]) * D; J[24] = J[2] + 11 * sL(t); J[25] = J[3] - 11 * c(t);
    for (let i = 0; i < 26; i += 2) { J[i] = x + J[i] * sc; J[i + 1] = y + (J[i + 1] + hy) * sc; }
  };
  const put = (g, s, x, y, a, sc, fl) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(fl ? -sc : sc, sc); g.drawImage(s.c, -s.px, -s.py, s.w, s.h); g.restore(); };
  const draw = (g, pt, P, sc) => {
    for (const s of [0, 1]) { const o = s * 2, d = s ? -1 : 1; put(g, pt.sh, J[12 + o], J[13 + o], d * P[5 + o] * D, sc, !s); put(g, pt.th, d * -3.4 * sc + J[0], J[1], d * P[4 + o] * D, sc); }
    for (const s of [0, 1]) { const o = s * 2, d = s ? -1 : 1; put(g, pt.ua, J[4 + o], J[5 + o], d * P[o] * D, sc); }
    put(g, pt.to, J[0], J[1], P[8] * D, sc);
    for (const s of [0, 1]) { const o = s * 2, d = s ? -1 : 1; put(g, pt.fa, J[8 + o], J[9 + o], d * P[1 + o] * D, sc); }
    put(g, pt.he, J[2], J[3], (P[9] * .5 + P[8]) * D, sc); };
  // the pull on a beat: a hard short haul, held a moment, then let go; every fourth beat is the heaviest. 0 at both ends of a beat
  const ss = (x) => { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }, haul = (b) => { const n = Math.floor(b), f = b - n; return [1, .5, .78, .5][md(n, 4)] * ss(f / .17) * (1 - ss((f - .2) / .5)); };
  // where the two head strings are tied, per kind of head, from the neck
  const CROWN = [[4.6, -10.8], [7.8, -10.2], [4.4, -12.6], [6.6, -8.8], [5, -11], [6.9, -8.4]];
  const TIE = [[20, -17], [12, -9], [24, -3.2], [24, 3.2], [14, 9], [22, 17]];

  SC["master-of-puppets"] = { cd: "metallica-master-of-puppets", song: /^master of puppets/i,
    back(g, W, H, u, k) { const s = setup(W, H, u, k); g.save(); g.scale(u, u); world(g, k, s); g.restore(); },
    move(g, W, H, u, k, t, p) {
      const s = setup(W, H, u, k), { w, h } = s, E = (a, b) => k.ease((p - a) / (b - a)), live = E(.05, .14), calm = E(.38, .43) * (1 - E(.58, .63)), end = E(.84, .91), b = t * 106 / 60, play = live * (1 - calm) * (1 - end), hl = haul(b), hit = hl * play;
      g.save(); g.scale(u, u);
      const img = (c, a, x, y, ww, hh) => { if (a > .004) { g.globalAlpha = Math.min(1, a); g.drawImage(c, x, y, ww, hh); g.globalAlpha = 1; } };
      const heat = live * (1 - end);
      g.globalCompositeOperation = "lighter"; img(s.wash, heat * (1 - calm) * (.72 + .1 * hit), 0, 0, w, h); img(s.gold, heat * calm, 0, 0, w, h);
      // light pools and cones
      const sw = (l) => (Math.sin(t * 1.9 + l.i * 2.1) * (.035 + .13 * heat * (1 - calm * .55)) + Math.sin(t * 1.13 + l.i) * .02), on = (l) => (l.i ? E(.04 + l.i * .012, .11 + l.i * .012) : 1) * (1 - end * .86);
      for (const l of s.lamps) { const a = sw(l), o = on(l), x = l.x - Math.sin(a) * l.len, y = Math.cos(a) * l.len; img(s.pool, o * .8, x - a * 80 - 70, 138, 140, 34); if (o > .004) { g.save(); g.translate(x, y); g.rotate(a); img(s.cone, o, -75, 10, 150, 112); g.restore(); } }
      img(s.pale, end, s.small.x - 55, 149, 110, 30);
      g.globalCompositeOperation = "source-over";
      const all = s.all || (s.all = s.tall.concat([s.small])), str = new Path2D(), rope = new Path2D(), bars = [], knots = [];
      for (const m of all) {
        const me = m === s.small, late = me ? 0 : (m.i % 5) * .009, sl = me ? E(.85, .91) : E(.83 + late, .895 + late), of = m.i % 3 === 1 ? 2 : 0;
        dance(A1, b, of); dance(A2, b / 2, of + m.i, 1); lerp(A3, A1, A2, calm); lerp(A3, HANG, A3, live * (me ? .9 : 1));
        const br = Math.sin(t * 1.3 + m.i * 1.7); A3[8] += br * 2 * (1 - live); A3[0] += br * 2; A3[2] -= br * 2; A3[9] += br * 2;
        if (me) { const op = E(.92, .97); lerp(A2, STAND, OPEN, op); A2[9] = -4 + Math.sin(t * .7) * 9 * op; A2[0] += Math.sin(t * 1.1) * 5 * op; A2[1] += Math.sin(t * 1.1 - .6) * 8 * op; A2[2] += Math.sin(t * .9 + 1) * 4 * op; A2[3] += Math.sin(t * .9 + .5) * 6 * op; lerp(A3, A3, A2, sl); }
        else { const z = m.i % 2 ? SIT : SIT2; lerp(A3, A3, z, sl); A3[9] += br * 1.2 * sl; }
        const yk = hl * live * (1 - calm * .8) * (1 - sl); A3[10] += 3.6 * yk;
        const x = m.x + (Math.sin(t * 1.05 + m.i * 1.3) * 1.6 + (A3[8]) * .25) * (1 - sl), sc = m.sc;
        solve(A3, x, m.y, sc, (1 - live) * 1.2);
        // floor shadow, and a soft shadow on the wall
        const air = k.cl((A3[10]) / 6, 0, 1), sy = me ? 13 + 1 : 0;
        g.fillStyle = "rgba(10,3,2," + (.5 - air * .18).toFixed(3) + ")"; g.beginPath(); g.ellipse(x + 2, m.y + .6, (13 + 10 * sl * (me ? 0 : 1) - air * 2) * sc, 2.7 * sc, 0, 0, 7); g.fill();
        if (sl < .99) { const X = (i) => J[i] + 8 + (J[i] - x) * .04, Y = (i) => J[i + 1] - 9 - sy; g.strokeStyle = "rgba(14,4,3," + ((.03 + .055 * live) * (1 - sl)).toFixed(3) + ")"; g.lineCap = g.lineJoin = "round"; g.beginPath(); for (const o of [0, 2]) { g.moveTo(X(20 + o), Y(20 + o)); g.lineTo(X(8 + o), Y(8 + o)); g.lineTo(X(2), Y(2)); g.lineTo(X(0), Y(0)); g.lineTo(X(12 + o), Y(12 + o)); g.lineTo(X(16 + o), Y(16 + o)); } g.moveTo(X(24) - .1, Y(24) + 5 * sc); g.lineTo(X(24), Y(24) + 6 * sc); g.moveTo(X(2), Y(2) + 4 * sc); g.lineTo(X(0), Y(0)); for (const lw of [11, 9, 7, 5, 3]) { g.lineWidth = lw * sc; g.stroke(); } g.lineCap = "butt"; }
        draw(g, s.P[m.type], A3, sc);
        // the wooden bar above, tilting as it pulls
        const tw = me ? .8 : 1, by = (me ? 58 : 50) + (m.i % 3) * 2 - (A3[10] * .9 + 4.5 * yk) * (1 - sl) + (me ? 0 : 34 * sl), bx = m.x + Math.sin(t * .8 + m.i) * (.8 + sl), ti = (J[21] - J[23]) * .0045 * (1 - sl) + sl * (me ? .05 : (m.i % 2 ? .12 : -.1)) + Math.sin(t * .9 + m.i) * .02, ct = Math.cos(ti), st = Math.sin(ti);
        bars.push(bx, by, ti, tw);
        for (const d of [-13, 13]) { rope.moveTo(bx + d * tw * ct, by + d * tw * st); rope.lineTo(m.x + d * tw * .8, 0); }
        const ty = m.type % 6, cr = CROWN[ty], ha = (A3[9] * .5 + A3[8]) * D, hc = Math.cos(ha), hs = Math.sin(ha), lc = Math.cos(A3[8] * D), ls = Math.sin(A3[8] * D), lax = (.35 + 2.1 * (1 - hl)) * live * (1 - calm * .5);
        TIE.forEach((a, i) => {
          const d = i % 2 ? 1 : -1, sd = i < 3 ? -1 : 1, x0 = bx + a[1] * tw * ct, y0 = by + a[1] * tw * st + 1; let x1 = J[a[0]], y1 = J[a[0] + 1];
          if (a[0] === 24) { x1 = J[2] + (sd * cr[0] * hc - cr[1] * hs) * sc; y1 = J[3] + (sd * cr[0] * hs + cr[1] * hc) * sc; }
          else if (!ty && a[0] < 20) { x1 = J[0] + (sd * 9.4 * lc - 8.4 * ls) * sc; y1 = J[1] + (sd * 9.4 * ls + 8.4 * lc) * sc; }   // a skirt hides the knees: tied to its hem
          knots.push(x1, y1, me ? 1 - sl : 1);
          let bow = sl * d * (9 + i * 2.2), sag = Math.abs(bow) * 1.1; if (me && sl > 0) { const q = Math.sin(t * 1.2 + i * .8) * 2.6; x1 += (x0 + (i - 2.5) * 1.2 + q - x1) * sl; y1 += (92 + (i * 7) % 11 * 1.6 - y1) * sl; bow *= .45; sag *= .45; }
          bow += sd * lax * (a[0] === 24 ? .5 : 1) * (1 - sl); str.moveTo(x0, y0); str.quadraticCurveTo((x0 + x1) / 2 + bow, (y0 + y1) / 2 + sag, x1, y1); });
      }
      g.lineWidth = .9; g.strokeStyle = "rgba(150,92,56,.7)"; g.stroke(rope);
      if (heat > .01) { g.lineWidth = 1.7; g.strokeStyle = k.col("#ff5a1e", heat * (.1 + .24 * hit)); g.stroke(str); }
      g.lineWidth = .55; g.strokeStyle = k.mix("#e0b98c", "#ffbf88", heat, .62 + .25 * heat); g.stroke(str);
      for (let i = 0; i < knots.length; i += 3) if (knots[i + 2] > .01) { g.globalAlpha = knots[i + 2]; box(g, "#5b2f1b", knots[i] - .9, knots[i + 1] - .8, 1.8, 1.8); box(g, "#ffe0b0", knots[i] - .6, knots[i + 1] - .8, 1.2, .9); } g.globalAlpha = 1;
      for (let i = 0; i < bars.length; i += 4) { const z = 19 * bars[i + 3]; g.save(); g.translate(bars[i], bars[i + 1]); g.rotate(bars[i + 2]); box(g, "#5b2f1b", -z, -1.6, z * 2, 3.4); box(g, "#b5774a", -z, -1.6, z * 2, 1.6); box(g, "#efc18a", -z, -1.6, z * 2, .5); g.restore();
        // pulley wheels turn as the bar moves
        for (const d of [-10.4, 10.4]) { const px = all[i / 4].x + d * bars[i + 3], a = bars[i + 1] * .35 + bars[i + 2] * 9; oval(g, "#2a130c", px, 36.4, 3.2, 3.2); oval(g, "#7c4a2c", px, 36.4, 2.5, 2.5); g.strokeStyle = "#2a130c"; g.lineWidth = .7; g.beginPath(); g.moveTo(px - Math.cos(a) * 2.4, 36.4 - Math.sin(a) * 2.4); g.lineTo(px + Math.cos(a) * 2.4, 36.4 + Math.sin(a) * 2.4); g.moveTo(px + Math.sin(a) * 2.4, 36.4 - Math.cos(a) * 2.4); g.lineTo(px - Math.sin(a) * 2.4, 36.4 + Math.cos(a) * 2.4); g.stroke(); } }
      // darkness of the beginning and of the end
      img(s.dark0, 1 - E(.03, .13), 0, 0, w, h); img(s.dark1, end, 0, 0, w, h);
      for (const l of s.lamps) { const a = sw(l), o = on(l), x = l.x - Math.sin(a) * l.len, y = Math.cos(a) * l.len; g.strokeStyle = "#1a0b08"; g.lineWidth = 1; g.beginPath(); g.moveTo(l.x, 0); g.lineTo(x, y); g.stroke(); g.save(); g.translate(x, y); g.rotate(a); g.drawImage(s.shade, -13, 0, 26, 16); if (o < 1) { oval(g, k.col("#2a1009", (1 - o) * .8), 0, 10.4, 10.7, 1.6); oval(g, k.col("#6a3018", (1 - o) * .9), 0, 11.6, 2.6, 2.3); } g.globalCompositeOperation = "lighter"; img(s.orb, o * .9, -32, -20.5, 64, 64); g.restore(); }
      g.globalCompositeOperation = "lighter"; img(s.shaft, end, s.small.x - 50, -4, 100, 172);
      // dust in the light
      g.fillStyle = "#ffd29a"; const N = Math.round(w / 13); for (let i = 0; i < N; i++) { const sx = i * .6180339 % 1, y = 60 + md(i * 37.7 - t * (1.5 + i % 4), 100), dx = 26 + sx * (w - 52) + Math.sin(t * .4 + i) * 5; g.globalAlpha = (.1 + .3 * live * (1 - end * .7)) * Math.sin((y - 60) / 100 * Math.PI) * (.6 + .4 * Math.sin(t + i * 2)); g.fillRect(dx, y, .9, .9); }
      if (end > .01) for (let i = 0; i < 16; i++) { const y = 50 + md(i * 23.3 + t * (2 + i % 3), 108); g.globalAlpha = end * .6 * Math.sin((y - 50) / 108 * Math.PI); g.fillRect(s.small.x + Math.sin(i * 2.4 + t * .25) * (8 + y * .12), y, .9, .9); }
      g.restore();
    } };
}
