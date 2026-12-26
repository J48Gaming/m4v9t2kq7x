// Original drawing; no cover art, logos, characters or lyrics.
{
  // a small funfair street after midnight. Lengths are in units of u; feet of the stalls at y 0 inside each sprite
  let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g, c); return c; };
  const R = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const P = (g, c, a) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.fill(); };
  const O = (g, c, x, y, r, r2) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, r2 || r, 0, 0, 7); g.fill(); };
  const RR = (g, c, x, y, w, h, r) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  const V = (g, y0, y1, a, b) => { const e = g.createLinearGradient(0, y0, 0, y1); e.addColorStop(0, a); e.addColorStop(1, b); return e; };
  const TOM = "#e8452f", TOMD = "#a3243a", YEL = "#ffd92e", GOLD = "#ffb02e", CRM = "#ffe9bd", GRP = "#6b35a8", GRPD = "#3d1d6e", MINT = "#5fd0b4", INK = "#160b2b";
  // plush prizes hung by a thread: 0 bear, 1 star, 2 fish, 3 bunny
  const toy = (g, n, a, b) => {
    if (n === 1) { g.fillStyle = a; g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 2.3 : 5, q = i * Math.PI / 5; g.lineTo(Math.sin(q) * r, 5 - Math.cos(q) * r); } g.fill(); O(g, b, -1, 4, .8); return; }
    if (n === 2) { O(g, a, -.6, 4, 4.6, 3.2); P(g, a, [3, 4, 7, 1, 6.2, 4, 7, 7]); P(g, b, [-1, 1.4, 2, 1.8, .6, 3.4]); O(g, b, -3.2, 3.4, .6); return; }
    if (n === 3) { O(g, a, -1.5, 0, 1, 3); O(g, a, 1.5, 0, 1, 3); } else { O(g, a, -2.2, 1, 1.4); O(g, a, 2.2, 1, 1.4); }
    O(g, a, 0, 3, 2.9); O(g, a, 0, 8, 3.3, 3.8); O(g, a, -2.6, 11, 1.3); O(g, a, 2.6, 11, 1.3); O(g, a, -3.2, 6.8, 1.1, 1.9); O(g, a, 3.2, 6.8, 1.1, 1.9); O(g, b, 0, 8.4, 1.9, 2.3); O(g, b, 0, 3.8, 1.2, .9);
  };
  const awning = (g, c, w, y, h, a, b) => { const n = Math.round(w / 9), s = w / n; for (let i = 0; i < n; i++) { const x = -w / 2 + i * s, m = .88, e = c(i % 2 ? b : a); P(g, e, [x * m, y, (x + s) * m, y, x + s, y + h, x, y + h]); g.beginPath(); g.arc(x + s / 2, y + h, s / 2, 0, Math.PI); g.fill(); } R(g, "rgba(22,11,43,.22)", -w / 2, y + h - 1.6, w, 1.6); R(g, "rgba(255,240,200,.28)", -w / 2 * .88, y, w * .88, .8); };
  // every stall gives its own bulbs [x, y, colour] for the live layer
  const D = {
    claw(g, c, L, k, v) {
      const A = v ? GRP : TOM, B = v ? GRPD : TOMD;
      R(g, c("#241238"), -21, -3, 42, 3); RR(g, c(A), -23, -25, 46, 23, 2); R(g, c(B), 13, -24, 10, 21); 
      P(g, c(B), [-24, -25, 24, -25, 26, -21, -26, -21]); R(g, c(CRM), -24, -25.6, 48, .8);
      RR(g, c("#2b1445"), -17, -17, 13, 11, 1.5); R(g, c("#5d2f80"), -16, -16, 11, 1.4); R(g, c(YEL), 3, -16, 6, 1); R(g, c(YEL), 3, -13, 4, 1);
      O(g, c(CRM), 1, -23.4, 2.2, .8); R(g, c("#2b1445"), .6, -27, .8, 3.8); O(g, c(YEL), 1, -27.4, 1.2); O(g, c(MINT), 8, -23.4, 1.4, .7);
      R(g, L ? V(g, -60, -26, "#fff0a8", "#ff9a4a") : V(g, -60, -26, "#2c1a4a", "#3a1f4c"), -21, -60, 42, 35);
      R(g, L ? "rgba(255,120,60,.3)" : "rgba(20,8,40,.3)", 4, -60, 1, 24); R(g, L ? "rgba(255,120,60,.3)" : "rgba(20,8,40,.3)", -10, -60, 1, 24);
      const r = k.rng(v ? 5 : 3), T = [TOM, GRP, MINT, "#ff8fa0", GOLD, "#8f5fd0"];
      for (let j = 0; j < 3; j++) for (let i = 0; i < 8; i++) { g.save(); g.translate(-18 + i * 5.2 + j * 1.3 - 1, -39 + j * 3.6 + r() * 2 + Math.abs(i - 3) * .4); g.rotate((r() - .5) * 1.4); g.scale(.72, .72); toy(g, Math.floor(r() * 4), c(T[Math.floor(r() * 6)]), c(CRM)); g.restore(); }
      RR(g, c(A), -23, -26.6, 46, 2.4, 0); R(g, c(A), -23, -62, 3, 38); R(g, c(B), 20, -62, 3, 38); R(g, L ? "rgba(255,255,255,.5)" : "rgba(180,150,220,.2)", -19.4, -59, .7, 32);
      P(g, L ? "rgba(255,255,255,.2)" : "rgba(180,150,220,.08)", [6, -60, 13, -60, 3, -27, -4, -27]);
      RR(g, c(B), -25, -73, 50, 13, 3); RR(g, L ? V(g, -72, -62, "#fff3a0", YEL) : c(YEL), -21.5, -71, 43, 9, 2); for (let i = -2; i < 3; i++) { g.save(); g.translate(i * 8, -69.8); g.scale(.68, .68); toy(g, 1, c(i % 2 ? GRP : TOM), c(CRM)); g.restore(); }
      R(g, c(CRM), -23, -73.2, 46, .7);
    },
    ring(g, c, L, k, v) {
      const A = v ? GRP : TOM, w = 104;
      R(g, L ? V(g, -64, -20, "#ffb84a", "#b8402f") : V(g, -64, -20, "#24123f", "#1d0e35"), -48, -64, 96, 46);
      for (let i = -5; i < 6; i++) R(g, L ? "rgba(120,20,50,.16)" : "rgba(10,4,24,.3)", i * 9, -64, 1, 44);
      R(g, c("#8a3a2e"), -40, -44, 80, 1.6); for (let i = 0; i < 9; i++) if (i !== 4) { g.save(); g.translate(-36 + i * 9, -52.6); g.scale(.68, .68); toy(g, (i * 3 + (v ? 1 : 0)) % 4, c([GRP, MINT, "#ff8fa0", YEL][i % 4]), c(CRM)); g.restore(); }
      R(g, c(GRPD), -26, -25, 64, 6); R(g, c(GRP), -20, -29, 52, 4.4); R(g, c("#8f5fd0"), -20, -29.4, 52, .8);
      for (let i = 0; i < 9; i++) { const x = -17 + i * 5.8, e = c(i % 3 === 1 ? TOM : i % 3 ? CRM : MINT); RR(g, e, x - 1.4, -35, 2.8, 6, .8); R(g, e, x - .55, -38.4, 1.1, 4); R(g, L ? "rgba(255,255,255,.6)" : "rgba(200,170,240,.15)", x - .9, -34, .5, 4); }
      R(g, c("#5a2350"), -50, -66, 3.4, 66); R(g, c("#40183f"), 46.6, -66, 3.4, 66); R(g, c("#d08a50"), -50, -66, .8, 66);
      R(g, c(CRM), -52, -21, 104, 2.4); R(g, c(A), -50, -18.6, 100, 18.6); for (let i = 0; i < 10; i++) if (i % 2) R(g, c(v ? MINT : CRM), -50 + i * 10, -18.6, 10, 18.6);
      R(g, L ? V(g, -19, 0, "rgba(40,10,50,.05)", "rgba(40,10,50,.6)") : "rgba(14,6,32,.3)", -50, -18.6, 100, 18.6);
      awning(g, c, w + 8, -82, 14, A, CRM); R(g, c(GOLD), -49, -83.4, 98, 1.8);
      P(g, c(v ? GRPD : TOMD), [-17, -83, 17, -83, 11, -92, -11, -92]); g.save(); g.translate(0, -92.4); toy(g, 1, c(YEL), c(CRM)); g.restore();
    },
    strike(g, c, L) {
      R(g, c("#2b1445"), -13, -5, 26, 5); R(g, c(GOLD), -13, -5.6, 26, 1); RR(g, c(TOMD), -11, -13, 22, 8, 1); R(g, c(TOM), -11, -13, 14, 8);
      P(g, c(TOM), [-8, -13, 8, -13, 6, -92, -6, -92]); P(g, c(TOMD), [4, -13, 8, -13, 6, -92, 3, -92]);
      R(g, L ? V(g, -90, -14, "#fff3b0", "#ffc04a") : c("#ffd070"), -3.4, -90, 6.8, 76); for (let i = 0; i < 15; i++) R(g, c(i > 11 ? TOM : GRP), -3.4, -88 + i * 5, i % 3 ? 2 : 3.6, .9);
      R(g, c("#2b1445"), -.5, -90, 1, 76); O(g, c(TOMD), 0, -95, 9.6); O(g, c(CRM), 0, -95, 8); O(g, c(GRP), 0, -95, 6.4); O(g, c(GOLD), 0, -94.4, 4.2); O(g, c("#fff6cf"), -1.3, -96, 1.2); 
      R(g, c("#2b1445"), -20, -3, 8, 3); RR(g, c(MINT), -20.4, -4.6, 8.4, 2, .8);
    },
    tent(g, c, L, k, v) {
      const A = v ? TOM : GRP, B = v ? CRM : "#e9b04a";
      for (let i = 0; i < 8; i++) { const x = -40 + i * 10; P(g, c(i % 2 ? B : A), [x, 0, x + 10, 0, x + 10, -44, x, -44]); }
      R(g, V(g, -46, -30, "rgba(22,11,43,.5)", "rgba(22,11,43,0)"), -40, -46, 80, 16);
      g.fillStyle = L ? V(g, -34, 0, "#ffdf80", "#f0693a") : "#150a28"; g.beginPath(); g.moveTo(-10, 0); g.quadraticCurveTo(-8, -26, 0, -36); g.quadraticCurveTo(8, -26, 10, 0); g.fill(); P(g, c(A), [0, -36, -11, -8, -14, 0, -7, 0, -3, -18]); P(g, c(A), [0, -36, 11, -8, 14, 0, 7, 0, 3, -18]);
      for (let i = 0; i < 8; i++) { const x = -46 + i * 11.5, e = c(i % 2 ? B : A); g.fillStyle = e; g.beginPath(); g.moveTo(0, -86); g.quadraticCurveTo(x * .3, -58, x, -46); g.lineTo(x + 11.5, -46); g.quadraticCurveTo((x + 11.5) * .3, -58, 0, -86); g.fill(); g.beginPath(); g.arc(x + 5.75, -46, 5.75, 0, Math.PI); g.fill(); }
      P(g, "rgba(22,11,43,.2)", [0, -86, 14, -58, 46, -46, 12, -46]); R(g, c(GOLD), -.5, -96, 1, 11); P(g, c(TOM), [.5, -96, 9, -93.4, .5, -91]);
    },
    cart(g, c, L, k) {
      g.strokeStyle = c(GOLD); g.lineWidth = 1.2; for (const x of [-9, 9]) { g.beginPath(); g.arc(x, -6, 5.6, 0, 7); g.stroke(); g.lineWidth = .5; for (let i = 0; i < 4; i++) { const a = i * .785; g.beginPath(); g.moveTo(x - Math.cos(a) * 5.4, -6 - Math.sin(a) * 5.4); g.lineTo(x + Math.cos(a) * 5.4, -6 + Math.sin(a) * 5.4); g.stroke(); } g.lineWidth = 1.2; }
      RR(g, c(TOM), -15, -23, 30, 13, 1.5); R(g, c(TOMD), 7, -23, 8, 13); R(g, c(YEL), -15, -23.6, 30, 1.2); R(g, c(GOLD), 15, -21, 6, 1.2);
      R(g, L ? V(g, -44, -24, "#fff3b8", "#ffb545") : c("#7a5a80"), -13, -44, 26, 20.4); const r = k.rng(9); for (let i = 0; i < 60; i++) { const x = r() * 24 - 12; O(g, c(i % 3 ? "#fff3cf" : "#ffd98a"), x, -25 - r() * (8 - Math.abs(x) * .4), 1.3); }
      RR(g, c(GOLD), -4, -42, 8, 4.6, 1); R(g, c(TOMD), -14, -45, 1.4, 22); R(g, c(TOMD), 12.6, -45, 1.4, 22); g.save(); awning(g, c, 36, -53, 7, TOM, CRM); g.restore();
    },
    cabs(g, c, L) {
      [[-26, GRP, MINT], [-9, TOM, YEL], [8, "#8f5fd0", "#ff8fa0"], [25, TOMD, MINT]].forEach((v) => { const x = v[0]; P(g, c(v[1]), [x - 7, 0, x + 7, 0, x + 7, -46, x - 7, -46]); R(g, c("#2b1445"), x - 7, -3, 14, 3); RR(g, c(v[2]), x - 6.4, -45, 12.8, 6, 1); R(g, "#1a0c30", x - 6, -37.6, 12, 12.6); R(g, L ? v[2] : "#2c1a4a", x - 5, -36.6, 10, 9.6); if (L) { R(g, "rgba(40,10,70,.55)", x - 4, -30, 3, 2); R(g, "#fff6cf", x + 1, -34, 2, 2); R(g, "rgba(40,10,70,.55)", x - 1, -32, 5, 1); } P(g, c(CRM), [x - 7, -22, x + 7, -22, x + 8, -19, x - 8, -19]); O(g, c(TOM), x - 3, -22.6, 1.1); O(g, c(YEL), x + 2, -21, .9); R(g, "rgba(22,11,43,.25)", x + 3, -19, 4, 16); R(g, c("#2b1445"), x - 3, -14, 5, 6); });
      R(g, c(GRPD), -38, -66, 76, 3); awning(g, c, 80, -64, 9, MINT, GRPD); R(g, c("#5a2350"), -37, -64, 2, 64); R(g, c("#5a2350"), 35, -64, 2, 64);
    }
  };
  const line = (x0, y0, x1, y1, n, c, a) => { for (let i = 0; i < n; i++) a.push([x0 + (x1 - x0) * i / (n - 1), y0 + (y1 - y0) * i / (n - 1), i % 2 ? c[1] : c[0]]); return a; };
  const BL = { claw: line(25.5, -26, 25.5, -58, 5, [0, 2], line(-25.5, -58, -25.5, -26, 5, [0, 2], line(-24, -75, 24, -75, 9, [0, 1], []))), ring: line(-48, -85, 48, -85, 15, [0, 1], []), strike: line(9, -86, 11, -18, 10, [0, 1], line(-9, -86, -11, -18, 10, [1, 0], [])), tent: line(4, -78, 38, -50, 6, [0, 0], line(-4, -78, -38, -50, 6, [0, 0], [])), cart: line(-16, -55, 16, -55, 6, [0, 1], []), cabs: line(-36, -67, 36, -67, 10, [2, 0], []) };
  const HW = { claw: 26, ring: 57, strike: 21, tent: 47, cart: 22, cabs: 41 }, HC = { claw: YEL, ring: GOLD, strike: YEL, tent: "#f07a4a", cart: GOLD, cabs: MINT };
  // kind, x, variant, p at which it goes dark
  const ROW = [["claw", -196, 1, .3], ["ring", -108, 1, .52], ["tent", -5, 0, .22], ["claw", 86, 0, .37], ["ring", 186, 0, .64], ["strike", 290, 0, .86], ["cart", 362, 0, .77], ["ring", 446, 1, .46], ["cabs", 552, 0, .7], ["tent", 650, 1, .34], ["claw", 728, 0, .58]];
  // hand of an arm at angle a, in the walker's own units
  const hand = (a, bow) => [bow + Math.sin(a) * 4.6 + Math.sin(a * 1.35 + .25) * 4.4, -19 + Math.cos(a) * 4.6 + Math.cos(a * 1.35 + .25) * 4.4];
  // tiny faceless walker seen from the side; ph drives the stride. c: coat, coat shade, trousers, far leg, shoe, skin, hair, hat, rim light
  const lad = (g, x, y, s, ph, o) => {
    const { c, arm = .2, arm2 = -.2, bow = 0, go = 1, nod = 0 } = o; g.save(); g.translate(x, y); g.scale(s, s); g.lineCap = "round"; g.lineJoin = "round"; const sw = Math.sin(ph) * go, by = -Math.abs(Math.cos(ph)) * .5 * go;
    for (const d of [-1, 1]) { const f = sw * d * 3.6 + d * .8, l = Math.max(0, Math.cos(ph) * d) * 1.5 * go; g.strokeStyle = d > 0 ? c[2] : c[3]; g.lineWidth = 2.5; g.beginPath(); g.moveTo(d * .5, -10.6 + by); g.lineTo(f * .55 + .6, -5.8 - l * .5); g.lineTo(f, -2.2 - l); g.stroke(); g.fillStyle = c[4]; g.beginPath(); g.moveTo(f - 1.5, -2.2 - l); g.lineTo(f + .9, -2.3 - l); g.quadraticCurveTo(f + 3.2, -1.6 - l, f + 3.1, -l); g.lineTo(f - 1.6, -l); g.fill(); }
    g.translate(0, by); const A = (a, col) => { const h = hand(a, bow), ex = bow + Math.sin(a) * 4.6, ey = -19 + Math.cos(a) * 4.6; O(g, c[5], h[0], h[1], 1); g.strokeStyle = col; g.lineWidth = 2.2; g.beginPath(); g.moveTo(bow, -19); g.lineTo(ex, ey); g.lineTo(ex + (h[0] - ex) * .72, ey + (h[1] - ey) * .72); g.stroke(); };
    A(arm2, c[1]); const body = (col, x0) => { g.fillStyle = col; g.beginPath(); g.moveTo(-3.3, -9.2); g.quadraticCurveTo(-3.9 + bow * .5, -14, -3.3 + bow, -18.6); g.quadraticCurveTo(-2.6 + bow, -21.4, bow, -21.7); if (x0) { g.quadraticCurveTo(-1.6 + bow, -16, -.6, -9.2); } else { g.quadraticCurveTo(2.7 + bow, -21.4, 3.1 + bow, -18.4); g.quadraticCurveTo(3.7 + bow * .4, -13, 3.3, -9.2); } g.fill(); };
    body(c[0]); body(c[1], 1); g.fillStyle = c[1]; g.fillRect(-3.3, -10, 6.6, .9);
    const hx = bow * 1.6 + .5 + nod * .7, hy = -24.8 + nod * .9; g.save(); g.translate(hx, hy); g.rotate(nod * .4 + bow * .06); g.fillStyle = c[5]; g.fillRect(-1.2, 1.4, 2.1, 2.6); O(g, c[6], -.5, .1, 2.8, 2.9); g.fillStyle = c[5]; g.beginPath(); g.moveTo(.1, -1.6); g.lineTo(2.3, -1.6); g.quadraticCurveTo(2.7, -.2, 3.1, .5); g.quadraticCurveTo(2.7, 1, 2.6, 1.6); g.quadraticCurveTo(1.9, 2.9, .4, 2.6); g.quadraticCurveTo(-.4, .6, .1, -1.6); g.fill();
    if (c[7]) { g.fillStyle = c[7]; g.beginPath(); g.moveTo(-3.3, -.9); g.quadraticCurveTo(-3.3, -4.2, -.2, -4.2); g.quadraticCurveTo(2.7, -4.1, 2.8, -1.4); g.fill(); O(g, c[7], -.9, -4.6, 1); } g.restore();
    g.save(); g.translate(bow, 0); O(g, c[1], -1.3, -21.2, 2.3, 1.3); g.restore(); // hood lying on the back
    if (c[8]) { g.strokeStyle = c[8]; g.lineWidth = .7; g.beginPath(); g.moveTo(1.4 + bow, -21.1); g.quadraticCurveTo(2.9 + bow, -20.6, 2.9 + bow, -18.4); g.quadraticCurveTo(3.4 + bow * .4, -13, 3, -9.6); g.stroke(); }
    A(arm, c[9] || c[0]); g.restore(); };
  const mixH = (a, b, m) => { const x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16), f = (n) => Math.round((x >> n & 255) * (1 - m) + (y >> n & 255) * m); return "#" + (16777216 + f(16) * 65536 + f(8) * 256 + f(0)).toString(16).slice(1); };
  const FOLK = [["#b04a5c", "#7c3050", "#3c2a68", "#2c1d50", "#cdb2b8", "#d39a86", "#3a1c3c", 0], ["#c08a4a", "#8c5c44", "#46306e", "#33215a", "#5c2c4c", "#a8705e", "#241430", "#8a3a58"], ["#6f56b0", "#4c3a86", "#57305c", "#3e2148", "#d8c0c0", "#dba28c", "#7a4038", 0], ["#4c8f98", "#336274", "#3a2a5e", "#291c48", "#b89aa8", "#8c5a50", "#1e1028", "#c9a04c"]], NF = 24;
  const build = (W, H, u, k) => {
    const key = W + "|" + H + "|" + u; if (S && S.key === key) return S;
    const w = W / u, h = H / u, gy = h - 39, q = u > 1.2 ? 2.8 : 2.5, ox = Math.max(0, (w - 390) * .42), dim = (c) => k.mix(c, "#1c1038", .72), rose = (c) => k.mix(c, "#5c2c5e", .5), lit = (c) => c;
    S = { key, w, h, gy, ox };
    S.row = ROW.map((r, i) => ({ kind: r[0], x: r[1] + ox, v: r[2], off: r[3], i })).filter((r) => r.x > -HW[r.kind] - 20 && r.x < w + HW[r.kind] + 20);
    const cache = {}; S.row.forEach((r) => { const id = r.kind + r.v, hw = HW[r.kind] + 34; r.hw = hw; const spr = (L) => make(hw * 2, L === 2 ? 116 : 156, q, (g, c) => {
      g.translate(hw, 116); if (L === 1) { g.save(); g.translate(0, -36); g.scale(hw / 74, 1); k.glow(g, 0, 0, 74, HC[r.kind], .3); g.restore(); }
      g.save(); g.beginPath(); g.rect(-hw, -116, hw * 2, 116); g.clip(); D[r.kind](g, L === 2 ? rose : L ? lit : dim, L === 1, k, r.v); g.restore(); if (L === 2) return;
      const m = make(hw * 2, 156, q, () => {}); m.getContext("2d").drawImage(c, 0, 0, hw * 2, 156); // wet ground: broken mirror strips
      for (let y = 0; y < 38; y += 1) { g.globalAlpha = (L ? .5 : .28) * Math.pow(1 - y / 38, 1.3) * (y % 4 === 3 ? .5 : 1); g.drawImage(m, 0, (116 - y * 2.2 - 2.2) * q, hw * 2 * q, 2.2 * q, -hw + Math.sin(y * 1.7) * y * .06, y, hw * 2, 1.05); } g.globalAlpha = 1; });
      cache[id] = cache[id] || [spr(0), spr(1), spr(2)]; r.s = cache[id]; });
    // skyline and dark stalls: kept as one picture, so the wheel can turn behind it
    const town = (g, n) => { const r = k.rng(21);
      g.fillStyle = n ? V(g, gy - 46, gy, "#6a3468", "#a04e70") : V(g, gy - 46, gy, "#2a1650", "#432060"); g.beginPath(); g.moveTo(0, gy + 1); for (let x = 0; x < w + 14;) { const b = 10 + r() * 14, t = gy - 20 - r() * 20; g.lineTo(x, t); if (r() < .4) { g.lineTo(x + b / 2, t - 7); g.lineTo(x + b, t); } else g.lineTo(x + b, t); x += b; } g.lineTo(w + 14, gy + 1); g.fill();
      for (let i = 0; i < w / 9; i++) R(g, k.col(r() < .7 ? "#ffb45a" : "#ff7a6a", .25 + r() * .4), r() * w, gy - 4 - r() * 20, 1.3, 1.6);
      R(g, n ? V(g, gy - 34, gy, "rgba(255,150,110,0)", "rgba(255,150,110,.5)") : V(g, gy - 34, gy, "rgba(150,60,130,0)", "rgba(170,70,120,.45)"), 0, gy - 34, w, 35);
      S.row.forEach((o) => g.drawImage(o.s[n], 0, 0, o.hw * 2 * q, 116 * q, o.x - o.hw, gy - 116, o.hw * 2, 116)); };
    S.front = make(w, gy + 1, q, (g) => town(g, 0));
    // coaster hump far left and right of the wheel
    S.hub = [ox + 238, gy - 63]; S.R = 58;
    S.wheel = make(130, 130, q, (g) => { g.translate(65, 65); g.strokeStyle = "#7a4a9c"; for (const [r, l] of [[58, 1.5], [53, .7], [22, .7]]) { g.lineWidth = l; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); } g.lineWidth = .7; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, b = a + Math.PI / 12; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 58, Math.sin(a) * 58); g.moveTo(Math.cos(a) * 53, Math.sin(a) * 53); g.lineTo(Math.cos(b) * 58, Math.sin(b) * 58); g.lineTo(Math.cos(a + Math.PI / 6) * 53, Math.sin(a + Math.PI / 6) * 53); g.stroke(); } O(g, "#9a5cb4", 0, 0, 5); O(g, YEL, 0, 0, 2.4); });
    // the same street in the first warm light, and that light on the wet paving
    S.morn = make(w, h, q, (g) => { town(g, 2); g.fillStyle = V(g, gy, h, "rgba(255,150,120,.5)", "rgba(190,90,150,.12)"); g.fillRect(0, gy, w, h - gy); const r = k.rng(31);
      for (let i = 0; i < w / 5; i++) { const y = Math.pow(r(), 1.4) * 30, l = 5 + r() * 16; O(g, k.col("#ffd0a8", .1 + r() * .14), r() * w, gy + 2 + y, l, .3 + y * .016); } });
    S.folk = make(NF * 24, FOLK.length * 34, 3, (g) => FOLK.forEach((c, j) => { for (let i = 0; i < NF; i++) { const a = i / NF * Math.PI * 2; lad(g, i * 24 + 12, j * 34 + 31, 1, a, { c, bow: .4, arm: -Math.sin(a) * .45, arm2: Math.sin(a) * .45 }); } }));
    S.dot = [YEL, TOM, MINT, "#ffb0a0"].map((c) => make(14, 14, 3, (g) => { k.glow(g, 7, 7, 7, c, .75); O(g, k.mix(c, "#ffffff", .55), 7, 7, 1.25); }));
    S.toys = [0, 1].map((L) => [[0, GRP], [1, YEL], [3, "#ff8fa0"], [2, TOM], [0, MINT], [1, "#ff8fa0"], [3, GRP]].map((v) => make(18, 26, 3, (g) => { const c = L ? lit : dim; g.translate(9, 0); R(g, c("#fff0c8"), -.2, 0, .4, 9); g.translate(0, 9); toy(g, v[0], c(v[1]), c(CRM)); })));
    S.halo = make(120, 120, 1, (g) => k.glow(g, 60, 60, 60, "#ff9a3a", .8));
    S.dawn = make(8, gy, 1, (g) => { g.fillStyle = V(g, 0, gy, "rgba(74,44,120,.25)", "rgba(255,138,120,.95)"); g.fillRect(0, 0, 8, gy); });
    // near dark edge
    S.near = [1, -1].map((d) => make(74, h, q, (g) => { if (d < 0) { g.translate(74, 0); g.scale(-1, 1); } const e = g.createLinearGradient(0, 0, 74, 0); e.addColorStop(0, "rgba(14,6,28,.8)"); e.addColorStop(.5, "rgba(14,6,28,.2)"); e.addColorStop(1, "rgba(14,6,28,0)"); g.fillStyle = e; g.fillRect(0, 0, 74, h);
      const n = "#0f071f"; g.strokeStyle = n; g.lineWidth = 1; for (const [x, z] of [[8, 0], [34, 4], [58, 9]]) { const y = h - 3 + z * .3; R(g, n, x - 1, y - 27, 2, 27); O(g, n, x, y - 28, 2.1); O(g, n, x, y, 5, 1.5); R(g, "rgba(255,160,90,.5)", x + .7, y - 26, .5, 22); } g.lineWidth = 1.5; for (const [a, b, z] of [[-18, 8, 0], [8, 34, 0], [34, 58, 1]]) { g.beginPath(); g.moveTo(a, h - 28 + z); g.quadraticCurveTo((a + b) / 2, h - 14 + z, b, h - 28 + z * 2); g.stroke(); } }));
    // bunting wire of bulbs across the street
    S.wire = []; const m = Math.max(2, Math.round(w / 150)); for (let j = 0; j < m; j++) for (let i = 0; i < 9; i++) { const f = i / 9; S.wire.push([(j + f) * w / m, 27 + Math.sin(f * Math.PI) * 13 + (j % 2) * 2 * (1 - f) + ((j + 1) % 2) * 2 * f, f]); } S.m = m;
    return S; };
  const hash = (n) => { const x = Math.sin(n * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
  const E = (k, p, a, b) => k.ease((p - a) / (b - a));
  SC["loser"] = { cd: "tame-impala-deadbeat", song: /^loser/i,
    back(g, W, H, u, k) { const s = build(W, H, u, k), { w, h, gy, ox } = s, r = k.rng(4); g.scale(u, u);
      const e = V(g, 0, gy, "#150a30", "#5c2468"); e.addColorStop(.5, "#2f1656"); g.fillStyle = e; g.fillRect(0, 0, w, h);
      for (let i = 0; i < w / 5; i++) { const y = r() * gy * .7; O(g, k.col("#ffe6d0", (.2 + r() * .6) * (1 - y / gy)), r() * w, y, .3 + r() * .45); }
      const mx = ox + 118, my = 45; k.glow(g, mx, my, 44, "#ffc48a", .28); O(g, "#ffe3b4", mx, my, 8.4); O(g, "rgba(230,150,120,.35)", mx + 2, my - 2, 2); O(g, "rgba(230,150,120,.3)", mx - 3, my + 2.4, 1.5);
      for (let i = 0; i < w / 26; i++) { const y = 34 + r() * 56; g.save(); g.translate(r() * w, y); g.scale(3.4, .42); k.glow(g, 0, 0, 14, "#a04a90", .2); g.restore(); }
      g.drawImage(s.front, 0, 0, w, gy + 1);
      g.fillStyle = V(g, gy, h, "#3a1b52", "#170b2c"); g.fillRect(0, gy, w, h - gy); // paving in perspective
      g.strokeStyle = "rgba(14,6,30,.4)"; g.lineWidth = .6; for (const y of [2, 5, 9.5, 16, 25]) { g.beginPath(); g.moveTo(0, gy + y); g.lineTo(w, gy + y); g.stroke(); } const vx = w * .45; for (let i = -40; i < 41; i++) { g.beginPath(); g.moveTo(vx + i * 14, gy); g.lineTo(vx + i * 25, h); g.stroke(); }
      s.row.forEach((o) => { const q = o.s[0].height / 156; g.drawImage(o.s[0], 0, 116 * q, o.hw * 2 * q, 40 * q, o.x - o.hw, gy, o.hw * 2, 40); const z = g.createRadialGradient(0, 0, 0, 0, 0, 1); z.addColorStop(0, "rgba(10,4,22,.75)"); z.addColorStop(1, "rgba(10,4,22,0)"); g.save(); g.translate(o.x + 2, gy + .6); g.scale(HW[o.kind] * 1.08, 3); g.fillStyle = z; g.fillRect(-1, -1, 2, 2); g.restore(); });
      for (let i = 0; i < w / 14; i++) { g.save(); g.translate(r() * w, gy + 7 + r() * 28); g.rotate(r() * 3); R(g, k.col(r() < .5 ? "#e8b0a0" : "#c8a0d8", .4), 0, 0, 1.6, .9); g.restore(); }
    },
    move(g, W, H, u, k, t, p) { const s = build(W, H, u, k), { w, h, gy, ox } = s; g.scale(u, u); p = k.cl(p, 0, 1);
      const dot = (x, y, c, a, z) => { if (a > .02) { g.globalAlpha = Math.min(1, a); z = z || 7; g.drawImage(s.dot[c], x - z / 2 * 1.4, y - z / 2 * 1.4, z * 1.4, z * 1.4); } };
      const dn = E(k, p, .66, 1); if (dn > 0) { g.globalAlpha = dn * .9; g.drawImage(s.dawn, 0, 0, w, gy); g.globalAlpha = 1; }
      // big wheel, slowing down as the night ends
      const wl = 1 - .72 * E(k, p, .62, .92), ang = t * .05, [hx, hy] = s.hub, qr = s.R; g.save(); g.beginPath(); g.rect(0, 0, w, gy); g.clip(); g.strokeStyle = "#4a2a72"; g.lineWidth = 2.4; g.beginPath(); g.moveTo(hx - 24, gy); g.lineTo(hx, hy); g.lineTo(hx + 24, gy); g.stroke();
      g.save(); g.translate(hx, hy); g.rotate(ang); g.drawImage(s.wheel, -65, -65, 130, 130); g.restore();
      for (let i = 0; i < 12; i++) { const a = ang + i * Math.PI / 6, x = hx + Math.cos(a) * qr, y = hy + Math.sin(a) * qr, c = ["#b8403f", "#8a4cb8", "#c98a3a"][i % 3]; g.globalAlpha = 1; g.fillStyle = c; g.beginPath(); g.arc(x, y + 3.6, 3.7, 0, Math.PI); g.fill(); g.fillRect(x - 3.4, y - .6, 6.8, 1.2); g.fillRect(x - .3, y, .6, 4); const b = a + Math.PI / 12; dot(hx + Math.cos(b) * qr, hy + Math.sin(b) * qr, i % 2, wl * (.6 + .35 * Math.sin(t * 1.7 + i * 2.4)), 5); dot(hx + Math.cos(a) * 38, hy + Math.sin(a) * 38, 3, wl * (.45 + .3 * Math.sin(t * 1.2 - i * 1.05)), 4); }
      g.restore(); g.globalAlpha = 1; g.drawImage(s.front, 0, 0, w, gy + 1); if (dn > 0) { g.globalAlpha = dn; g.drawImage(s.morn, 0, 0, w, h); g.globalAlpha = 1; }
      // stalls glow, then close one by one
      const al = {}; s.row.forEach((o) => { const a = 1 - E(k, p, o.off - .05, o.off + .06), f = a * (.95 + .05 * Math.sin(t * 2.1 + o.i * 2)); o.a = a; g.globalAlpha = f; if (f > .01) g.drawImage(o.s[1], o.x - o.hw, gy - 116, o.hw * 2, 156); g.globalAlpha = 1;
        if (o.kind === "ring") for (let i = 0; i < 7; i++) { const x = o.x - 42 + i * 14; g.save(); g.translate(x, gy - 66); g.rotate(Math.sin(t * 1.1 + i * 1.9 + o.i) * .1); g.drawImage(s.toys[0][i], -9, 0, 18, 26); if (a > .01) { g.globalAlpha = a; g.drawImage(s.toys[1][i], -9, 0, 18, 26); } g.restore(); }
        BL[o.kind].forEach((b, i) => { const z = .5 + .5 * Math.sin(t * (1.6 + (i * 7 % 5) * .34) + i * 2.6 + o.i); dot(o.x + b[0], gy + b[1], b[2], Math.max(a, (i + o.i) % 3 ? 0 : .42) * (.28 + .72 * z), 5.4); }); g.globalAlpha = 1; });
      // where he is: claw machine, ring toss, high striker, then away
      const cx = ox + 86, rx = ox + 186, sx = ox + 290, fx0 = ox + 321;
      const w1 = E(k, p, .27, .35), w2 = E(k, p, .55, .63), w3 = E(k, p, .8, .84), w4 = k.cl((p - .86) / .14, 0, 1);
      const px = cx - 10 + w1 * 60 + w2 * (sx - 35 - (cx + 50)) + w3 * 43 + w4 * 46, moving = Math.min(1, 4 * (w1 * (1 - w1) + w2 * (1 - w2) + w3 * (1 - w3)) + k.ease(w4 * 9)), fy = gy + 9;
      const atC = 1 - k.ease(w1 * 6), atR = k.ease(w1 * 6 - 5) * (1 - k.ease(w2 * 6)), atS = k.ease(w2 * 6 - 5) * (1 - k.ease(w3 * 6));
      // claw in the lit glass: goes, dips, lifts a toy, loses it
      s.row.forEach((o) => { if (o.kind !== "claw") return; const me = !o.v && Math.abs(o.x - cx) < 1, T = 9.5, c = t + o.i * 3, n = Math.floor(c / T), f = c / T - n, go = me ? atC : 0, tx = -9 + hash(n + o.i) * 22, seg = (a, b) => k.ease((f - a) / (b - a)), x = o.x + (tx * (seg(0, .25) - seg(.78, 1)) - 12 * (1 - seg(0, .25) + seg(.78, 1))) * go + (1 - go) * (Math.sin(t * .4 + o.i) * 8), dip = (seg(.3, .45) - seg(.5, .66)) * go, y = gy - 53 + dip * 13, open = (1 - seg(.44, .5) + seg(.6, .63)) * 1.6 + .6, dk = o.a < .5 ? "#6b5486" : "#5a2a4c";
        g.fillStyle = dk; g.fillRect(o.x - 20, gy - 58.4, 40, 1); g.fillRect(x - 2.4, gy - 59, 4.8, 2.4); g.fillRect(x - .35, gy - 57, .7, y - gy + 57); g.fillRect(x - 1.7, y - 1, 3.4, 2.2); g.strokeStyle = dk; g.lineWidth = .9; g.beginPath(); for (const d of [-1, 1]) { g.moveTo(x + d, y + 1); g.lineTo(x + d * (1.6 + open), y + 3.4); g.lineTo(x + d * (.2 + open), y + 6.2); } g.stroke();
        if (go > .02 && f > .48 && f < .74) { const dr = Math.max(0, (f - .61) * T), yy = Math.min(gy - 37, y + 4 + dr * dr * 30), a = go * k.ease((f - .48) / .02) * (1 - k.ease((f - .68) / .06)); g.save(); g.globalAlpha = a; g.translate(x, yy); g.rotate(dr * 1.4); g.scale(.72, .72); toy(g, n & 1 ? 3 : 0, n & 1 ? "#ff8fa0" : "#7a3fc0", CRM); g.restore(); } });
      // striker: the puck climbs, never far enough
      const T = 5.6, sn = Math.floor(t / T), sf = (t / T - sn) * T, top = .42 + hash(sn) * .42, hit = sf - 1.5, up = hit < 0 ? 0 : hit < .62 ? top * (1 - Math.pow(1 - hit / .62, 2)) : Math.max(0, top * (1 - Math.pow((hit - .62) / .95, 2))), pk = up * atS, stA = 1 - E(k, p, .81, .92);
      g.fillStyle = k.mix("#4a2048", TOM, stA); g.fillRect(sx - 4.4, gy - 17 - pk * 72, 8.8, 3); g.fillStyle = k.mix("#7a5a90", "#fff3cf", stA); g.fillRect(sx - 4.4, gy - 17 - pk * 72, 8.8, .8); if (atS > 0) dot(sx, gy - 16 - pk * 72, 0, atS * .8 * Math.min(1, pk * 4), 15); g.globalAlpha = 1;
      // rack with paper fish
      const rack = "#5a2b58"; g.fillStyle = "rgba(10,4,22,.5)"; g.beginPath(); g.ellipse(fx0, gy + 4, 9, 1.6, 0, 0, 7); g.fill(); g.fillStyle = rack; g.fillRect(fx0 - .9, gy - 43, 1.8, 47); g.fillRect(fx0 - 13, gy - 42, 26, 1.4); g.fillRect(fx0 - 5, gy + 2.6, 10, 1.6); g.fillStyle = "rgba(255,190,110,.55)"; g.fillRect(fx0 - .9, gy - 43, .5, 46); g.fillRect(fx0 - 13, gy - 42.2, 26, .5);
      const fish = (x, y, l, z, rot) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(z, z); const a = k.mix("#7d3d58", "#ffa52e", l), b = k.mix("#5b2c50", "#f4552c", l), c = k.mix("#93566a", "#fff0a0", l); g.fillStyle = "#c9a08a"; g.fillRect(-.2, -8, .4, 5); const wv = Math.sin(t * 2.2 + x) * .8; g.fillStyle = b; g.beginPath(); g.moveTo(-3.6, 0); g.quadraticCurveTo(-7, -5 + wv, -10, -4 + wv); g.quadraticCurveTo(-7.6, 0, -9.6, 4.4 + wv); g.quadraticCurveTo(-6, 4, -3.6, 0); g.moveTo(-2, -2.6); g.quadraticCurveTo(0, -6, 3, -2.8); g.moveTo(-1, 2.6); g.lineTo(-2.6, 5.4); g.lineTo(2, 2.9); g.fill(); O(g, a, .4, 0, 5.4, 3.7); O(g, c, .8, .3, 3.4, 2.1); g.strokeStyle = b; g.lineWidth = .45; g.beginPath(); for (const i of [-2, 0, 2]) { g.moveTo(i, -3.3); g.quadraticCurveTo(i + 1, 0, i, 3.3); } g.stroke(); O(g, "#2b1230", 4, -.8, .6); g.restore(); };
      fish(fx0 + 9, gy - 32.6, .1, .82, Math.sin(t * .9) * .1); fish(fx0 + 1.5, gy - 32.6, .1, .7, Math.sin(t * .9 + 2) * .1);
      // others stroll home; fewer and fewer
      for (let i = 0; i < Math.round(w / 80); i++) { const lim = .16 + hash(i + 9) * .36, a = 1 - E(k, p, lim, lim + .09); if (a <= 0) continue; const d = i % 2 ? 1 : -1, v = 5 + hash(i) * 4, L = w + 40, x = ((hash(i + 40) * L + d * t * v) % L + L) % L - 20; g.globalAlpha = a; const st = (x, y, z, n) => { const q = ((x * d * .5 / (Math.PI * 2)) % 1 + 1) % 1, f = Math.floor((q + n * .3) % 1 * NF) % NF; g.save(); g.translate(x, y); g.scale(d * z, z); g.drawImage(s.folk, f * 72, (i + n) % 4 * 102, 72, 102, -12, -31, 24, 34); g.restore(); };
        g.fillStyle = "rgba(10,4,22,.45)"; g.beginPath(); g.ellipse(x, gy + 3.6, 5, 1, 0, 0, 7); g.fill(); if (i % 3 === 0) { g.beginPath(); g.ellipse(x + 8, gy + 3.2, 5, 1, 0, 0, 7); g.fill(); st(x + 8, gy + 3.2, .76, 1); } st(x, gy + 3.6, .82, 0); }
      g.globalAlpha = 1;
      // the player
      const ll = E(k, p, .815, .85), take = E(k, p, .84, .87), walk = moving * Math.sin(px * .36) * .4, hs = sf < 1.1 ? k.ease(sf / 1.1) : sf < 1.5 ? 1 - Math.pow((sf - 1.1) / .4, 2) : sf < 2.6 ? 0 : 0; // hammer raised 0..1
      const RT = 4.4, rn = Math.floor(t / RT), rf = (t / RT - rn) * RT, thr = rf < .9 ? -k.ease(rf / .9) * .5 : rf < 1.15 ? -.5 + 2.4 * (rf - .9) / .25 : 1.9 * (1 - k.ease((rf - 1.15) / .8)), sad = rf > 2.4 ? k.ease((rf - 2.4) / .5) * (1 - k.ease((rf - 3.9) / .5)) : 0;
      let arm = -walk * (1 - take), arm2 = walk, bow = .5 + .5 * moving; arm += atC * (1.05 + Math.sin(t * 2.4) * .08); arm2 += atC * .75; arm += atR * (thr + .15); bow += atR * sad * 1.2; const ha = .9 + hs * 1.7; arm += atS * ha; arm2 += atS * (ha - .15); arm += take * 1.25; bow *= 1 - take * .5; const sadS = atS * k.ease((hit - 1.3) / .5) * (1 - k.ease((hit - 3) / .7)), nod = Math.min(1, atR * sad + sadS + .25 * moving * (1 - take)); bow += sadS * .8;
      g.fillStyle = "rgba(8,3,18,.6)"; g.beginPath(); g.ellipse(px + 1, fy, 7.5, 1.5, 0, 0, 7); g.fill();
      if (ll > 0) { const lx = fx0 - 8 + (px + 19 - fx0 + 8) * take, ly = gy - 32.6 + take * 13; g.globalCompositeOperation = "lighter"; g.globalAlpha = ll * (.85 + .06 * Math.sin(t * 2)); g.drawImage(s.halo, lx - 60, ly - 60, 120, 120); g.globalAlpha = ll * .95; g.drawImage(s.halo, lx - 60, fy - 9, 120, 30); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; }
      if (ll > 0) { g.globalAlpha = ll * .8; for (let i = 0; i < 9; i++) { const lx = fx0 - 8 + (px + 28 - fx0) * take, z = 6.5 - i * .5; g.fillStyle = "rgba(255,176,80," + (.5 - i * .05) + ")"; g.fillRect(lx - z + Math.sin(t * 1.4 + i * 1.8) * 1.2, fy + 3 + i * 2.3, z * 2, 1.1); } g.globalAlpha = 1; }
      // his coat takes the light of the place: stall, dusk between them, lantern
      const sh = k.cl(.12 + .22 * moving * (1 - ll), 0, 1), tn = (c) => mixH(c, "#2c1450", sh), c = [tn(mixH("#35a7a0", "#6fb58c", ll)), tn("#1f6474"), tn("#4a3590"), tn("#33236a"), tn("#fff0d8"), tn("#f0b294"), tn("#4a2140"), tn(YEL), tn("#ffe2a0"), tn(mixH("#48bdb0", "#8cc890", ll))], mh = hand(arm, bow), X = px + mh[0] * 1.12, Y = fy + mh[1] * 1.12;
      if (atS > .02) { g.save(); g.globalAlpha = atS; g.translate(X, Y); g.rotate(-(ha - .9) * 1.15 + .35); g.fillStyle = "#d99a5a"; g.fillRect(-2.4, -.6, 14, 1.2); RR(g, "#ffd060", 10, -4, 4.6, 8, 1); g.fillStyle = TOM; g.fillRect(10, -1, 4.6, 2); g.restore(); }
      if (take > 0) { g.globalAlpha = take; g.strokeStyle = "#c98a50"; g.lineWidth = .9; g.beginPath(); g.moveTo(X - 1.6, Y + 1.8); g.lineTo(px + 20.4, fy - 30); g.stroke(); g.globalAlpha = 1; }
      lad(g, px, fy, 1.12, px * .36, { c, arm, arm2, bow, nod, go: moving });
      fish(fx0 - 8 + (px + 20 - fx0 + 8) * take, gy - 32.6 + (fy - 21 - gy + 32.6) * take, .1 + .9 * ll, .82 + .4 * take, Math.sin(t * 1.3) * .1);
      if (atR > .3 && rf > 1.1 && rf < 2.5) { const tg = rx - 5.4 + Math.floor(hash(rn) * 5) * 5.8 + 2.6, a = (rf - 1.1) / .7, x0 = px + 9, y0 = fy - 24, y1 = gy - 39; let x, y, z = 1; if (a < 1) { x = x0 + (tg - x0) * a; y = y0 + (y1 - y0) * a - Math.sin(a * Math.PI) * 13; } else { const b = (rf - 1.8) / .7; x = tg + b * 9; y = y1 - Math.sin(Math.min(1, b * 1.6) * Math.PI) * 6 + b * b * 17; z = 1 - k.ease((b - .7) / .3); } z *= k.ease((rf - 1.1) / .12); g.globalAlpha = z * atR; g.strokeStyle = "#7a2030"; g.lineWidth = 1.9; g.beginPath(); g.ellipse(x, y, 3.2, 1.5, Math.sin(rf * 9) * .5, 0, 7); g.stroke(); g.strokeStyle = YEL; g.lineWidth = 1.2; g.stroke(); g.globalAlpha = 1; }
      // wire of bulbs over the street
      const wa = 1 - .6 * E(k, p, .5, .95), sway = (b) => Math.sin(t * .8 + b[0] * .02) * 1.1 * Math.sin(b[2] * Math.PI); g.strokeStyle = "#120824"; g.lineWidth = .7; g.beginPath(); s.wire.forEach((b, i) => { const y = b[1] + sway(b); i ? g.lineTo(b[0], y) : g.moveTo(b[0], y); }); g.lineTo(w, 28); g.stroke(); s.wire.forEach((b, i) => dot(b[0], b[1] + 1.6 + sway(b), i % 3 ? 0 : 3, wa * (.62 + .38 * Math.sin(t * 1.3 + i * 2.1)), 6.4));
      g.globalAlpha = 1; g.drawImage(s.near[0], 0, 0, 74, h); g.drawImage(s.near[1], w - 74, 0, 74, h);
    } };
}
