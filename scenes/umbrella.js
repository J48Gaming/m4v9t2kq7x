// Original drawing; no cover art, logos, characters or lyrics.
{
  // all lengths in units of u; the ground is fixed to a picture 182 high, eye level (horizon) at y 96, 2.6 m up
  let S = null;
  const HZ = 96, BL = 116, CORNER = 62, TAU = Math.PI * 2, TOWERS = [[-17, 34, 9], [-7, 50, 8], [3, 26, 7], [11, 40, 10]];
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.ceil(w * q); c.height = Math.ceil(h * q); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const poly = (g, a) => { g.beginPath(); for (let i = 0; i < a.length; i += 2) i ? g.lineTo(a[i], a[i + 1]) : g.moveTo(a[0], a[1]); g.closePath(); g.fill(); };
  const lin = (g, x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach((s) => q.addColorStop(s[0], s[1])); return q; };
  const line = (g, a, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); for (let i = 0; i < a.length; i += 2) i ? g.lineTo(a[i], a[i + 1]) : g.moveTo(a[0], a[1]); g.stroke(); };
  // draws f, keeps a thin rim of light on top and both sides (everyone here is lit from behind by the avenue)
  const rimmed = (w, h, q, rim, d, f) => { const B = make(w, h, q, f);
    const sh = make(w, h, q, (g) => { g.drawImage(B, 0, 0, w, h); g.globalCompositeOperation = "destination-in"; [[-d, d * .4], [d, d * .4], [0, d]].forEach((o) => g.drawImage(B, o[0], o[1], w, h)); });
    return make(w, h, q, (g) => { g.drawImage(B, 0, 0, w, h); g.globalCompositeOperation = "source-in"; g.fillStyle = rim; g.fillRect(0, 0, w, h); g.globalCompositeOperation = "source-over"; g.drawImage(sh, 0, 0, w, h); }); };
  // umbrella, middle of the lower edge at 0,0
  const dome = (g, R, hh, n, fill, rib, dip) => {
    const P = []; for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + Math.PI * i / n; P.push([R * Math.sin(a), Math.cos(a) * dip]); }
    for (let i = 0; i < n; i++) { const a = P[i], b = P[i + 1]; g.fillStyle = fill(i, n); g.beginPath(); g.moveTo(0, -hh); g.quadraticCurveTo(a[0] * .86, -hh * .93, a[0], a[1]); g.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - hh * .17, b[0], b[1]); g.quadraticCurveTo(b[0] * .86, -hh * .93, 0, -hh); g.fill(); }
    if (rib) { g.strokeStyle = rib; g.lineWidth = R * .014 + .15; for (let i = 1; i < n; i++) { g.beginPath(); g.moveTo(0, -hh); g.quadraticCurveTo(P[i][0] * .86, -hh * .93, P[i][0], P[i][1]); g.stroke(); } }
    return P;
  };
  const KIND = [
    { um: ["#2a3654", "#1a2440"], coat: "#121a2f", leg: "#0b1122" }, { um: ["#93a4bd", "#61718d"], coat: "#28344f", leg: "#10182b", skirt: 1 },
    { um: ["#46557a", "#2d3959"], coat: "#1b2540", leg: "#0c1224", bag: 1 }, { um: ["#c3cfde", "#8b9bb4"], coat: "#0f172b", leg: "#0b1122", bag: 1 }, { coat: "#34425f", leg: "#0f172a", hood: 1 }];
  // someone hurrying to the right, feet at 0,0, 40 tall
  const walker = (g, ph, o) => {
    const leg = (a, c) => { const fx = Math.sin(a) * 8, up = Math.max(0, Math.cos(a)) * 3.4, kx = fx * .5 + 1.4 + up * .5; g.strokeStyle = c; g.lineWidth = o.skirt ? 2 : 2.8; g.beginPath(); g.moveTo(0, -19); g.lineTo(kx, -9.6 - up * .4); g.lineTo(fx, -1 - up); g.stroke(); g.lineWidth = 2; g.beginPath(); g.moveTo(fx, -.9 - up); g.lineTo(fx + 2.6, -.8 - up * .8); g.stroke(); };
    g.lineCap = g.lineJoin = "round"; leg(ph + Math.PI, o.leg); leg(ph, o.leg);
    const b = Math.abs(Math.cos(ph)) * .9, sw = Math.sin(ph); g.save(); g.translate(0, -b); g.rotate(.09);
    if (o.bag) { const x = -4 - sw * 3; line(g, [-1, -31, x, -22], o.coat, 2.4); g.fillStyle = "#0a0f1e"; g.fillRect(x - 3, -21, 6.4, 5.4); }
    g.fillStyle = o.coat; g.beginPath(); g.moveTo(-1.8, -34.4); g.quadraticCurveTo(-4.6, -33.6, -4.6, -29); g.lineTo(-4.4, -23); g.lineTo(-6.4 - sw, o.skirt ? -12 : -14.6); g.lineTo(5.4 + sw, o.skirt ? -11.6 : -14); g.lineTo(3.7, -23); g.quadraticCurveTo(4.6, -32.6, 2, -34.4); g.fill();
    g.fillStyle = o.hood ? o.coat : "#0c1223"; g.beginPath(); g.ellipse(.9, -37.4, 2.7, 3.3, 0, 0, TAU); g.fill(); if (o.skirt) { g.beginPath(); g.ellipse(-1.8, -36, 1.8, 3.4, .3, 0, TAU); g.fill(); }
    if (o.hood) { g.beginPath(); g.moveTo(-3.4, -33); g.quadraticCurveTo(-3.6, -42, 2, -41); g.lineTo(3.6, -34); g.fill(); line(g, [1, -31, 4.4 + sw * 2.6, -24], o.coat, 2.4); }
    if (o.um) { line(g, [0, -31.6, 4, -26.6, 5.6, -30.4], o.coat, 2.4); line(g, [5.5, -28, 3.6, -48], "#0a0f1e", .7); g.save(); g.translate(3.4, -40.4); g.rotate(.14); dome(g, 14.6, 9.6, 5, (i) => i % 2 ? o.um[1] : o.um[0], null, 1); line(g, [0, -9, 0, -11.6], o.um[1], .9); g.restore(); }
    g.restore();
  };
  // the two, seen from behind
  const two = [(g) => { // tall one, long coat
    g.fillStyle = "#090e1c"; g.fillRect(-3.8, -12, 3.1, 11.4); g.fillRect(.7, -12, 3.1, 11.4); g.fillRect(-4.2, -1.8, 3.7, 1.8); g.fillRect(.6, -1.8, 3.7, 1.8);
    g.fillStyle = "#18213a"; g.beginPath(); g.moveTo(-1.8, -34); g.quadraticCurveTo(-6.3, -33.4, -6.4, -28.6); g.lineTo(-6.6, -17); g.lineTo(-5, -17); g.lineTo(-6, -8.6); g.quadraticCurveTo(0, -7.4, 6, -8.6); g.lineTo(5, -19); g.lineTo(6.2, -28); g.quadraticCurveTo(6.1, -33.4, 1.8, -34); g.fill();
    g.fillStyle = "#0f1629"; g.fillRect(-4.8, -21.4, 9.7, 1.3); line(g, [0, -20, 0, -8.4], "#0f1629", .6); g.beginPath(); g.moveTo(-2.7, -34.6); g.lineTo(2.7, -34.6); g.lineTo(2.3, -31.8); g.lineTo(-2.3, -31.8); g.fill();
  }, (g) => { // smaller one, pale raincoat, boots
    g.fillStyle = "#0b1122"; g.fillRect(-3.1, -9.4, 2.7, 9.4); g.fillRect(.5, -9.4, 2.7, 9.4); g.fillStyle = "#5d6d88"; g.beginPath(); g.moveTo(-1.6, -30.4); g.quadraticCurveTo(-5.2, -30, -5.3, -25); g.lineTo(-3.9, -20); g.quadraticCurveTo(-5.4, -14, -7, -9.8); g.quadraticCurveTo(0, -7.8, 7, -9.8); g.quadraticCurveTo(5.4, -14, 3.9, -20); g.lineTo(5.3, -25); g.quadraticCurveTo(5.2, -30, 1.6, -30.4); g.fill();
    g.fillStyle = "#43516d"; g.fillRect(-4, -20.6, 8, 1.4); line(g, [-1.6, -19, -2.6, -9], "#4a5975", .7); line(g, [1.6, -19, 2.6, -9], "#4a5975", .7); g.fillStyle = "#3c4964"; g.beginPath(); g.ellipse(0, -28.6, 3.6, 2.2, 0, 0, TAU); g.fill();
  }, (g) => { g.fillStyle = "#0c1222"; g.fillRect(-1.2, -3, 2.4, 3.4); g.beginPath(); g.ellipse(0, -4.8, 3, 3.6, 0, 0, TAU); g.fill(); },
  (g) => { g.fillStyle = "#1a1826"; g.fillRect(-1, -3, 2, 3); g.beginPath(); g.ellipse(0, -4.2, 2.9, 3.3, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(0, -.4, 2.5, 4.2, 0, 0, TAU); g.fill(); }];
  const NEON = ["#62dcd8", "#9a86f0", "#f3c78c", "#7fb4f5", "#e79ac8"];
  // signs without any letters: only shapes of glass tube
  const sign = (g, s, on) => {
    const c = NEON[s.c]; if (!on) { g.fillStyle = "#0b1122"; if (s.k === 0) { g.fillRect(-4.6, -17, 9.2, 34); g.fillStyle = "#26324c"; g.fillRect(-4.6, -17, 1, 34); } else if (s.k === 1) { g.beginPath(); g.arc(0, 0, 9.4, 0, TAU); g.fill(); } else g.fillRect(-15, -5.6, 30, 11.2); }
    const draw = () => { g.beginPath(); if (s.k === 0) { g.rect(-3.1, -15.4, 6.2, 30.8); for (let y = -11; y < 13; y += 5.4) { g.moveTo(-1.6, y); g.lineTo(0, y + 2.2); g.lineTo(1.6, y); } } else if (s.k === 1) { g.moveTo(3, 0); g.arc(0, 0, 3, 0, TAU); for (let j = 0; j < 8; j++) { const cx = Math.cos(j * TAU / 8), cy = Math.sin(j * TAU / 8); g.moveTo(cx * 4.6, cy * 4.6); g.lineTo(cx * 7.4, cy * 7.4); } } else { g.rect(-13.4, -4, 26.8, 8); for (const x of [-8.6, 0, 8.6]) { g.moveTo(x - 2.5, 0); g.lineTo(x, -2.4); g.lineTo(x + 2.5, 0); g.lineTo(x, 2.4); g.closePath(); } } g.stroke(); };
    g.strokeStyle = c; g.lineWidth = 1.2; draw(); g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = .4; draw();
  };
  const front = (g, k, x, w, top, r, i, signs, toward) => {   // a house facing us, foot at BL; toward = side the avenue light comes from
    const c = ["#1b2540", "#222d4a", "#172039", "#28324f"][i % 4], fl = 20, sh = 20;
    g.fillStyle = lin(g, 0, top, 0, BL, [[0, c], [1, k.mix(c, "#4b5a7c", .38)]]); g.fillRect(x, top, w, BL - top);
    g.fillStyle = "#0e1528"; g.fillRect(x + (toward > 0 ? 0 : w - 1.6), top, 1.6, BL - top); g.fillStyle = k.col("#a9bbd4", .5); g.fillRect(toward > 0 ? x + w - .7 : x, top, .7, BL - top);
    g.fillStyle = "#33405f"; g.fillRect(x - 1.4, top - 2.4, w + 2.8, 3); g.fillStyle = k.col("#b9c8dc", .6); g.fillRect(x - 1.4, top - 2.6, w + 2.8, .6); g.fillStyle = "#0e1528"; g.fillRect(x, top + .6, w, 1.2);
    // on the roof
    const q = r(), rx = x + 7 + r() * (w - 24); g.fillStyle = "#111930"; if (q < .4) { g.fillRect(rx, top - 9, 1, 7); g.fillRect(rx + 8, top - 9, 1, 7); g.fillRect(rx - 1, top - 17, 11, 9); poly(g, [rx - 2, top - 17, rx + 4.5, top - 21, rx + 11, top - 17]); g.fillStyle = k.col("#a9bbd4", .45); g.fillRect(toward > 0 ? rx + 9.4 : rx - 1, top - 17, .6, 9); } else if (q < .75) { g.fillRect(rx, top - 7, 12, 5); g.fillRect(rx + 14, top - 15, .7, 13); g.fillRect(rx + 12.4, top - 13, 4, .5); g.fillRect(rx + 12.9, top - 11, 3, .5); } else { g.fillRect(rx, top - 6, 7, 4); g.fillRect(rx + 9, top - 5, 6, 3); }
    // windows
    const n = Math.max(2, Math.round((w - 6) / 11)), st = (w - 4) / n, kind = i % 3;
    for (let y = BL - sh - fl + 4, f = 0; y > top + 3; y -= fl, f++) { g.fillStyle = k.col("#0d1427", .55); g.fillRect(x + 1.6, y + 14.6, w - 3, .8); g.fillStyle = k.col("#8fa2bf", .28); g.fillRect(x + 1.6, y + 14, w - 3, .6);
      for (let j = 0; j < n; j++) { const wx = x + 2 + j * st + (st - 7) / 2, lit = r(), wh = 11.4;
        g.fillStyle = "#0c1326"; g.fillRect(wx - .7, y - .7, 8.4, wh + 1.4);
        if (lit < .42) { const cc = lit < .2 ? "#f2cf9d" : lit < .33 ? "#b9cbe2" : "#86a4cc"; g.fillStyle = lin(g, 0, y, 0, y + wh, [[0, cc], [1, k.mix(cc, "#3a4766", .45)]]); g.fillRect(wx, y, 7, wh); const d = r(); if (d < .35) { g.fillStyle = k.col("#29344f", .75); g.fillRect(wx, y, 7, 2 + r() * 6); } else if (d < .6) { g.fillStyle = k.col("#29344f", .55); g.fillRect(wx, y, 1.7, wh); g.fillRect(wx + 5.3, y, 1.7, wh); } else if (d < .72) { g.fillStyle = "#1a2440"; g.beginPath(); g.arc(wx + 3.4, y + 6.4, 1.3, 0, TAU); g.fill(); g.fillRect(wx + 1.5, y + 7.6, 3.8, 3.8); } }
        else { g.fillStyle = "#1b2844"; g.fillRect(wx, y, 7, wh); g.fillStyle = k.col("#7f96b8", .3); poly(g, [wx, y + 7, wx + 5, y, wx + 7, y, wx, y + 9.6]); }
        g.fillStyle = "#141d34"; if (kind) g.fillRect(wx + 3.2, y, .6, wh); g.fillRect(wx, y + (kind === 1 ? 5.4 : 3.4), 7, .5); g.fillStyle = k.col("#a9bbd4", .45); g.fillRect(wx - 1, y + wh + .5, 9, .6);
        if (r() < .1) { g.fillStyle = "#3a4763"; g.fillRect(wx + 1, y + wh - 2.4, 5, 3.4); g.fillStyle = "#1a2440"; g.fillRect(wx + 1.6, y + wh - 1.4, 3.8, .4); g.fillRect(wx + 1.6, y + wh - .4, 3.8, .4); } } }
    // the shop at street level
    const cc = ["#f1cfa0", "#b8d3ea", "#a9dcd9", "#d9c4ea"][(i * 3 + 1) % 4], y = BL - sh; g.fillStyle = "#0d1426"; g.fillRect(x, y - .6, w, sh + .6); g.fillStyle = lin(g, 0, y + 4, 0, BL - 2, [[0, k.mix(cc, "#ffffff", .3)], [1, k.mix(cc, "#46536f", .5)]]); g.fillRect(x + 2.6, y + 4, w - 5.2, sh - 6.4);
    g.fillStyle = k.col("#1a2440", .8); for (let j = x + 5; j < x + w - 6; j += 3 + r() * 3.4) { const hh = 2 + r() * 5; if (r() < .3) { g.beginPath(); g.arc(j + 1, BL - 9.2, 1, 0, TAU); g.fill(); g.fillRect(j - .3, BL - 8.4, 2.6, 6); } else g.fillRect(j, BL - 2.4 - hh, 1.6 + r() * 1.6, hh); }
    g.fillStyle = "#0d1426"; for (let j = 1; j < w / 15; j++) g.fillRect(x + 2 + j * 15, y + 4, .8, sh - 5); g.fillStyle = k.col("#ffffff", .22); poly(g, [x + 5, BL - 3, x + 12, y + 4, x + 15, y + 4, x + 8, BL - 3]);
    if (i % 2) { const m = Math.round(w / 5), sw = (w - 2) / m; for (let j = 0; j < m; j++) { g.fillStyle = j % 2 ? "#7d8ea9" : "#2b3856"; poly(g, [x + 1 + j * sw, y - 1, x + 1 + (j + 1) * sw, y - 1, x + 1 + (j + 1) * sw, y + 4.6, x + 1 + (j + .5) * sw, y + 6, x + 1 + j * sw, y + 4.6]); } g.fillStyle = k.col("#d5e0ec", .7); g.fillRect(x + 1, y - 1.4, w - 2, .6); } else { g.fillStyle = "#2c3957"; g.fillRect(x + 1, y - 1, w - 2, 4); g.fillStyle = k.col("#cfdbe9", .55); g.fillRect(x + 1, y - 1.3, w - 2, .5); }
    if (i % 3 !== 2) signs.push({ x: i % 3 ? x + w / 2 : (toward > 0 ? x + 6 : x + w - 6), y: i % 3 ? y - 10 : y - 25, k: i % 3 ? 2 : 0, c: (i * 2 + (toward > 0 ? 0 : 1)) % 5 }); else signs.push({ x: x + w / 2, y: top + 14, k: 1, c: (i + 1) % 5 });
  };
  const avenue = (g, k, X, r) => {   // houses along the street that runs away from us
    for (const s of [-1, 1]) for (let i = 7; i >= 0; i--) { const d0 = 1 + i * .72 + i * i * .1, d1 = 1 + (i + 1) * .72 + (i + 1) * (i + 1) * .1, a = 1 / d0, b = 1 / d1, H = 62 + r() * 58 - i * 3 + (i === 0 ? 16 : 0), far = Math.min(1, i / 7);
      const px = (d) => X + s * CORNER / d, py = (Y, d) => HZ + Y / d, c = k.mix(s < 0 ? "#263352" : "#1e2947", "#8fa3c0", far * .72);
      g.fillStyle = c; poly(g, [px(d0), py(20, d0), px(d0), py(-H, d0), px(d1), py(-H, d1), px(d1), py(20, d1)]);
      line(g, [px(d0), py(-H, d0), px(d1), py(-H, d1)], k.col("#d2deeb", .5 - far * .2), .6);
      const cols = 5, rows = Math.floor((H - 4) / 15); for (let y = 0; y < rows; y++) for (let j = 0; j < cols; j++) { const e0 = d0 + (d1 - d0) * (j + .22) / cols, e1 = d0 + (d1 - d0) * (j + .78) / cols, Y = -H + 5 + y * 15, L = r(); g.fillStyle = L < .5 ? k.mix(L < .24 ? "#f6d6a6" : "#c4d6ea", "#aebfd6", far * .5, .92) : k.mix("#121a31", "#8fa3c0", far * .7); poly(g, [px(e0), py(Y, e0), px(e1), py(Y, e1), px(e1), py(Y + 9, e1), px(e0), py(Y + 9, e0)]); }
      g.fillStyle = k.mix(["#f8dcb0", "#cfe4f4", "#b5e4e0"][(i + (s > 0 ? 1 : 0)) % 3], "#e8eef6", far * .5, .95); const e0 = d0 + (d1 - d0) * .1, e1 = d0 + (d1 - d0) * .9; poly(g, [px(e0), py(6, e0), px(e1), py(6, e1), px(e1), py(18, e1), px(e0), py(18, e0)]);
      // blade signs sticking out into the street
      if (i < 6) { const xx = px(d0 + (d1 - d0) * .5), m = 1 / (d0 + (d1 - d0) * .5), cN = NEON[(i * 2 + (s > 0 ? 3 : 0)) % 5], y0 = HZ - (22 + (i % 2) * 16) * m, ww = 7 * m, hh = 26 * m; g.fillStyle = "#0d1428"; g.fillRect(s < 0 ? xx : xx - ww, y0 - hh, ww, hh); g.fillStyle = cN; for (let j = 0; j < 4; j++) g.fillRect((s < 0 ? xx : xx - ww) + ww * .22, y0 - hh + hh * (.08 + j * .23), ww * .56, hh * .15); } }
  };
  const car = (g, x, y, s, c, k) => { g.save(); g.translate(x, y); g.scale(s, s); // front view, 19 wide
    g.fillStyle = k.col("#04070f", .7); g.beginPath(); g.ellipse(0, .2, 12, 1.6, 0, 0, TAU); g.fill(); g.fillStyle = "#070b16"; g.fillRect(-8.6, -3, 3.4, 3.2); g.fillRect(5.2, -3, 3.4, 3.2);
    g.fillStyle = c; g.beginPath(); g.moveTo(-9.4, -2); g.lineTo(-9.6, -7); g.quadraticCurveTo(-9, -9, -7.4, -9.2); g.lineTo(-5.8, -14); g.quadraticCurveTo(0, -15.6, 5.8, -14); g.lineTo(7.4, -9.2); g.quadraticCurveTo(9, -9, 9.6, -7); g.lineTo(9.4, -2); g.fill(); g.fillStyle = "#0b1120"; poly(g, [-6.6, -9.3, -5.2, -13.3, 5.2, -13.3, 6.6, -9.3]); g.fillStyle = k.col("#b9cadf", .28); poly(g, [-1, -9.3, 1.4, -13.3, 4, -13.3, 2.4, -9.3]); line(g, [-5.8, -14.2, 0, -14.9, 5.8, -14.2], k.col("#dfe8f2", .8), .5); line(g, [-9, -8.6, 9, -8.6], k.col("#c8d5e4", .5), .4);
    g.fillStyle = "#0b1120"; g.fillRect(-4.4, -5.6, 8.8, 2.2); g.fillStyle = "#fff6df"; for (const q of [-7.2, 7.2]) { g.beginPath(); g.ellipse(q, -5.8, 1.7, 1.2, 0, 0, TAU); g.fill(); } g.restore(); };
  const taxi = (g, k) => { // side view driving right, foot at 0,0; 62 long
    g.fillStyle = k.col("#04070f", .6); g.beginPath(); g.ellipse(0, .4, 33, 2, 0, 0, TAU); g.fill();
    g.fillStyle = "#3c4a68"; g.beginPath(); g.moveTo(-30, -4); g.lineTo(-30.6, -10); g.quadraticCurveTo(-28, -12.6, -21, -12.8); g.quadraticCurveTo(-15, -19.8, -9, -20.4); g.lineTo(6, -20.4); g.quadraticCurveTo(12, -19, 17, -12.6); g.quadraticCurveTo(28, -11.4, 30.4, -8.4); g.lineTo(30.6, -4); g.closePath(); g.fill();
    g.fillStyle = "#1e2945"; g.fillRect(-30, -6, 60.4, 2.6); g.fillStyle = "#c9d8e8"; poly(g, [-16.6, -13, -12.4, -17.6, -8.6, -18.8, -4, -18.8, -4, -13]); poly(g, [-2.4, -13, -2.4, -18.8, 5.6, -18.8, 9.6, -17, 13.6, -13]); g.fillStyle = "#26324e"; g.beginPath(); g.arc(5, -15.4, 1.6, 0, TAU); g.fill(); g.fillRect(2.8, -14, 4.6, 1.2); g.fillStyle = k.col("#8094b2", .6); poly(g, [-14, -13, -9, -18.6, -6.6, -18.8, -11, -13]);
    line(g, [-21, -13, -15, -19.8, -9, -20.7, 6, -20.7, 12, -19, 17, -13, 29, -10.4], "#dbe6f1", .7); line(g, [-30, -9.4, 29, -9.4], k.col("#aebfd6", .5), .5); g.fillStyle = "#ffe9bd"; g.fillRect(-4, -23.4, 7, 2.8); g.fillStyle = "#fff6df"; g.fillRect(28, -9.4, 2.6, 2.4); g.fillStyle = "#c98a5a"; g.fillRect(-30.6, -9.4, 1.4, 2.4);
    for (const x of [-18.6, 19]) { g.fillStyle = "#070b16"; g.beginPath(); g.arc(x, -4, 5, 0, TAU); g.fill(); g.fillStyle = "#8296b3"; g.beginPath(); g.arc(x, -4, 2.3, 0, TAU); g.fill(); g.fillStyle = "#26324e"; g.beginPath(); g.arc(x, -4, 1, 0, TAU); g.fill(); } };
  const pole = (g, k, s) => { // signal mast on the near corner, foot at 0,0; arm goes to side s
    g.fillStyle = k.col("#03060d", .55); g.beginPath(); g.ellipse(-1, 0, 9, 1.8, 0, 0, TAU); g.fill(); g.fillStyle = "#0a1020"; g.fillRect(-1.7, -182, 3.4, 182); g.fillRect(-3.4, -12, 6.8, 12); g.fillRect(-4.4, -2, 8.8, 2); g.fillStyle = k.col("#b7c7db", .7); g.fillRect(s < 0 ? -1.7 : 1.1, -182, .6, 170); g.fillRect(s < 0 ? -3.4 : 2.8, -12, .6, 11);
    const box = (x, y, n, on, c) => { g.fillStyle = "#0a1020"; g.fillRect(x - 3.8, y, 7.6, n * 7 + 1.6); g.fillStyle = k.col("#b7c7db", .5); g.fillRect(x - 3.8, y - .5, 7.6, .5); for (let i = 0; i < n; i++) { g.fillStyle = i === on ? c : "#1c2743"; g.beginPath(); g.arc(x, y + 4.2 + i * 7, 2.5, 0, TAU); g.fill(); g.fillStyle = "#0a1020"; g.fillRect(x - 3.2, y + .9 + i * 7, 6.4, 1); } };
    box(s * 7, -104, 3, 1, "#f0c27c"); g.fillStyle = "#0a1020"; g.fillRect(Math.min(0, s * 7), -92, 7, 1.4); box(s * 6, -68, 2, 1, "#7ce6cf"); g.fillRect(Math.min(0, s * 6), -60, 6, 1.4); g.fillRect(-2.6, -46, 5.2, 7); g.fillStyle = "#c7d5e5"; g.fillRect(-1, -43.6, 2, 2); };
  const kiosk = (g, k) => { // flower kiosk, foot at 0,0
    g.fillStyle = k.col("#03060d", .55); g.beginPath(); g.ellipse(0, .4, 38, 3, 0, 0, TAU); g.fill(); g.fillStyle = "#131c33"; g.fillRect(-30, -52, 60, 52); g.fillStyle = lin(g, 0, -48, 0, -18, [[0, "#ffe6bb"], [1, "#b98f6e"]]); g.fillRect(-26, -47, 52, 29); g.fillStyle = "#6f5a5a"; g.fillRect(-26, -38, 52, .9);
    const r = k.rng(5); for (let i = 0; i < 34; i++) { g.fillStyle = ["#e9eef5", "#b7a6e6", "#93c9d3", "#f1cf9c"][i % 4]; g.beginPath(); g.arc(-24 + r() * 48, i < 12 ? -40 - r() * 3 : -21 - r() * 7, 1.1 + r() * 1.1, 0, TAU); g.fill(); } g.fillStyle = "#2a2233"; g.beginPath(); g.arc(9, -36, 3, 0, TAU); g.fill(); g.beginPath(); g.moveTo(3, -20); g.quadraticCurveTo(3, -32, 9, -32.6); g.quadraticCurveTo(15, -32, 15, -20); g.fill();
    g.fillStyle = "#25314e"; g.fillRect(-32, -19, 64, 3); g.fillStyle = k.col("#cfdbe9", .6); g.fillRect(-32, -19.4, 64, .6); g.fillStyle = "#1c2743"; for (let i = 0; i < 6; i++) g.fillRect(-28 + i * 9.6, -14, 8, 11);
    for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? "#8ea0ba" : "#2d3a59"; poly(g, [-33 + i * 6.6, -56, -26.4 + i * 6.6, -56, -27 + i * 7.4 - 3, -47, -34.4 + i * 7.4 - 3, -47]); } g.fillStyle = "#33405f"; g.fillRect(-34, -59, 68, 3.4); g.fillStyle = k.col("#dbe6f1", .8); g.fillRect(-34, -59.6, 68, .7);
    for (const x of [-24, -13, 22]) { g.fillStyle = "#3f4d6b"; poly(g, [x - 4, -8, x + 4, -8, x + 3, 0, x - 3, 0]); for (let i = 0; i < 9; i++) { g.fillStyle = [["#dfe7f1", "#a7b7cd"], ["#b7a6e6", "#8473c4"], ["#9ad4d6", "#5f9fae"]][x === 22 ? 2 : x === -13 ? 1 : 0][i % 2]; g.beginPath(); g.arc(x - 4 + r() * 8, -9 - r() * 6, 1.5, 0, TAU); g.fill(); } } };
  const shelter = (g, k) => { // tram stop
    g.fillStyle = k.col("#03060d", .5); g.beginPath(); g.ellipse(0, .4, 42, 3, 0, 0, TAU); g.fill(); g.fillStyle = lin(g, 0, -50, 0, 0, [[0, k.col("#cfe0f0", .42)], [1, k.col("#8fa6c4", .14)]]); g.fillRect(-36, -50, 72, 47); g.fillStyle = "#e3edf6"; g.fillRect(-34, -50, 68, 1.4); g.fillStyle = "#0b1122"; for (const x of [-37, -12, 12, 35.4]) g.fillRect(x, -52, 1.6, 52); g.fillRect(-41, -55, 82, 4); g.fillStyle = k.col("#dbe6f1", .75); g.fillRect(-41, -55.6, 82, .7); g.fillStyle = "#101830"; g.fillRect(-32, -13, 40, 2); g.fillRect(-29, -12, 1.4, 12); g.fillRect(4, -12, 1.4, 12);
    g.fillStyle = "#131c33"; for (const x of [-22, -9]) { g.beginPath(); g.ellipse(x, -32.6, 2.8, 3.4, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(x - 4.6, -12); g.quadraticCurveTo(x - 5, -28, x, -28.6); g.quadraticCurveTo(x + 5, -28, x + 4.6, -12); g.fill(); g.fillRect(x - 3.4, -13, 2.6, 13); g.fillRect(x + 1, -13, 2.6, 13); } g.fillStyle = lin(g, 0, -45, 0, -10, [[0, "#d5c8f0"], [1, "#6fb3c4"]]); g.fillRect(15, -45, 18, 35); g.fillStyle = k.col("#ffffff", .5); g.beginPath(); g.arc(24, -30, 5, 0, TAU); g.fill(); g.fillStyle = k.col("#33406a", .6); poly(g, [15, -10, 15, -20, 22, -27, 27, -19, 33, -24, 33, -10]); };

  const build = (W, H, u, k) => {
    const key = W + "|" + H + "|" + u; if (S && S.key === key) return S;
    const w = W / u, h = H / u, q = 2 * u, X = w < 500 ? w * .47 : w * .38, F = X - 36, o = S = { key, w, h, X, F, q, dy: h - 182 }, r = k.rng(77), signs = o.signs = [];
    // houses on a clear ground
    o.city = make(w, 120, q, (g) => { let i = 0; const tops = [16, 44, 26, 52, 20, 40, 30, 58];
      avenue(g, k, X, r);
      for (let x = X + CORNER; x < w; i++) { const ww = [58, 50, 72, 56][i % 4]; front(g, k, x, ww, tops[i % 8], r, i, signs, -1); x += ww; }
      i = 1; for (let x = X - CORNER; x > 0; i++) { const ww = [66, 54, 60, 74][i % 4]; front(g, k, x - ww, ww, tops[(i + 4) % 8], r, i, signs, 1); x -= ww; }
      signs.forEach((s) => { g.save(); g.translate(s.x, s.y); sign(g, s); g.restore(); }); });
    o.glowS = NEON.map((c) => make(70, 70, 1.5, (g) => k.glow(g, 35, 35, 34, c, .55)));
    const lamp = (g, d) => { for (const s of [-1, 1]) { const m = 1 / d, x = X + s * 47 * m, y = HZ + 20 * m, t = HZ - 32 * m; line(g, [x, y, x, t, x - s * 9 * m, t - 2 * m], "#0d1428", Math.max(.4, 1.5 * m)); g.fillStyle = "#fff3d8"; g.beginPath(); g.ellipse(x - s * 9 * m, t - 1 * m, 3 * m, 1.3 * m, 0, 0, TAU); g.fill(); k.glow(g, x - s * 9 * m, t, 22 * m + 3, "#ffdfa8", .36); } };
    o.lampF = (g) => [2.9, 2.1, 1.45].forEach((d) => lamp(g, d));
    // clear weather for the end of the song: only the sky, houses cut out
    o.late = make(w, 120, q, (g) => { g.fillStyle = lin(g, 0, 0, 0, 116, [[0, "#1a2150"], [.45, "#4a4f8c"], [.8, "#a39cc6"], [1, "#f0d3b4"]]); g.fillRect(0, 0, w, 120); const s = k.rng(9); for (let i = 0; i < w * .42; i++) { g.fillStyle = k.col("#f4f7ff", .35 + s() * .6); const z = .35 + s() * s() * .9; g.beginPath(); g.arc(s() * w, s() * 84, z, 0, TAU); g.fill(); }
      k.glow(g, X + 16, 41, 44, "#e8edff", .6); g.fillStyle = "#f6f4ea"; g.beginPath(); g.arc(X + 16, 41, 8.6, 0, TAU); g.fill(); g.fillStyle = "rgba(170,178,205,.4)"; for (const c of [[-3, -2, 2.1], [2.6, 1.4, 2.6], [-1.6, 4, 1.4]]) { g.beginPath(); g.arc(X + 16 + c[0], 41 + c[1], c[2], 0, TAU); g.fill(); }
      for (let i = 0; i < w / 26; i++) { const x = s() * w, y = 24 + s() * 50; g.fillStyle = k.col(i % 2 ? "#c9c3e4" : "#6a6ea8", .3); for (let j = 0; j < 5; j++) { g.beginPath(); g.ellipse(x + j * 9 - 18, y + Math.sin(j * 2 + i) * 1.2, 13, 1.7, 0, 0, TAU); g.fill(); } }
      g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000"; g.drawImage(o.city, 0, 0, w, 120); g.fillRect(0, 115.8, w, 9); poly(g, [X - 63, 117, X - 4, HZ + 1, X + 4, HZ + 1, X + 63, 117]); TOWERS.forEach((T) => g.fillRect(X + T[0], HZ + 4 - T[1], T[2], T[1])); car(g, X - 13, 114.5, .62, "#000000", k); car(g, X + 14, 111, .5, "#000000", k); car(g, X - 25, 121.6, .92, "#000000", k);
      g.globalCompositeOperation = "source-over"; o.lampF(g); });
    // the wet ground
    const pud = [[X + 74, 171, 50, 6], [X - 118, 167, 44, 5], [X + 6, 134, 34, 2.6], [X + 150, 145, 30, 3], [X - 170, 141, 30, 2.6]]; for (let x = X + 260; x < w; x += 120) pud.push([x, 168, 46, 5], [x + 50, 131, 36, 2.6]); for (let x = X - 270; x > 0; x -= 110) pud.push([x, 169, 40, 5], [x - 30, 131, 34, 2.4]); o.pud = pud;
    o.ground = make(w, 66, q, (g) => { g.translate(0, -116); const flip = (dy, a) => { g.save(); g.globalAlpha = a; g.translate(0, 232 + dy); g.scale(1, -1); g.drawImage(o.city, 0, 0, w, 120); g.restore(); };
      const base = () => { g.fillStyle = lin(g, 0, 116, 0, 182, [[0, "#4a5876"], [.3, "#2b3654"], [1, "#10172b"]]); g.fillRect(0, 116, w, 66); }; base(); for (let i = 0; i < 9; i++) flip(i * 3.4 - 3, .15);
      g.save(); g.translate(X, 116); g.scale(1, 1.15); k.glow(g, 0, 0, 78, "#cbd8ea", .3); g.restore(); g.save(); g.translate(X, 128); g.scale(.36, 1.2); k.glow(g, 0, 0, 62, "#ffdca8", .42); g.restore();
      const s = k.rng(4); g.fillStyle = "#0c1224"; for (let i = 0; i < w * 1.5; i++) { const y = 118 + s() * 64, z = (y - HZ) / 80; g.globalAlpha = .05 + s() * .16; g.fillRect(s() * w - 10, y, 6 + s() * 34 * z, .35 + s() * .7 * z); } g.fillStyle = "#dbe6f2"; for (let i = 0; i < w * .9; i++) { const y = 118 + s() * 64, z = (y - HZ) / 80; g.globalAlpha = .06 + s() * .2; g.fillRect(s() * w, y, 1 + s() * 8 * z, .3 + s() * .3); } g.globalAlpha = 1;
      // far pavement
      g.fillStyle = k.col("#8fa1bb", .38); g.fillRect(0, 116, X - 58, 4.4); g.fillRect(X + 58, 116, w, 4.4); g.fillStyle = k.col("#dce7f2", .6); g.fillRect(0, 120, X - 62, .7); g.fillRect(X + 62, 120, w, .7); g.fillStyle = k.col("#0a1020", .55); g.fillRect(0, 120.8, X - 63, 1.2); g.fillRect(X + 63, 120.8, w, 1.2);
      // crossings: bars run toward the vanishing point
      const bar = (a, b, y0, y1, al) => { const f0 = (y0 - HZ) / 20, f1 = (y1 - HZ) / 20; g.fillStyle = lin(g, 0, y0, 0, y1, [[0, k.col("#dbe5f0", al * .8)], [1, k.col("#c3d0e0", al)]]); poly(g, [X + a * f0, y0, X + b * f0, y0, X + b * f1, y1, X + a * f1, y1]); };
      for (let i = -7; i < 7; i++) { bar(i * 7.6 + 1.6, i * 7.6 + 5.9, 141, 164, .6); if (i > -6 && i < 5) bar(i * 9 + 2.4, i * 9 + 6.6, 117.4, 120.6, .5); }
      // near corners
      for (const d of [-1, 1]) { const f = (y) => X + d * 57 * (y - HZ) / 20; const go = (dx, dy) => { g.beginPath(); g.moveTo(f(184) + d * dx, 184 + dy); g.lineTo(f(146) + d * dx, 146 + dy); g.quadraticCurveTo(f(139) + d * dx, 139 + dy, f(139) + d * (18 + dx), 138.6 + dy); g.lineTo(d < 0 ? -20 : w + 20, 138.6 + dy); g.lineTo(d < 0 ? -20 : w + 20, 184); g.closePath(); }; go(0, 0); g.fillStyle = "#0a1020"; g.fill(); go(1, -2); g.save(); g.clip(); g.fillStyle = "#26314e"; g.fillRect(0, 130, w, 60); for (let i = 0; i < 7; i++) flip(i * 4 + 20, .085);
        for (let i = 1; i < 14; i++) { const xx = X + d * (57 + i * 12); line(g, [X + d * (57 + i * 12) * 2, 136, X + d * (57 + i * 12) * 4.4, 184], k.col("#0c1224", .5), .6); } for (const y of [141.4, 147, 155, 166]) { g.fillStyle = k.col("#0c1224", .45); g.fillRect(0, y, w, .6); g.fillStyle = k.col("#c9d6e6", .14); g.fillRect(0, y + .6, w, .5); } g.restore(); g.strokeStyle = k.col("#dbe6f1", .55); g.lineWidth = .8; go(1, -2); g.stroke(); }
      // puddles are true mirrors
      const shape = (P, gr) => { g.beginPath(); for (let i = 0; i <= 26; i++) { const a = i / 26 * TAU, m = 1 + .13 * Math.sin(a * 3 + P[0]) + .08 * Math.sin(a * 5 + P[1]); const x = P[0] + Math.cos(a) * (P[2] + gr) * m, y = P[1] + Math.sin(a) * (P[3] + gr * .4) * m; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); };
      pud.forEach((P) => { shape(P, 1.2); g.fillStyle = k.col("#070c1a", .5); g.fill(); shape(P, 0); g.save(); g.clip(); g.fillStyle = lin(g, 0, P[1] - 7, 0, P[1] + 7, [[0, "#6d80a2"], [1, "#35436a"]]); g.fillRect(0, 110, w, 80); g.save(); g.translate(0, P[1] - P[3]); g.scale(1, -.5); g.globalAlpha = .85; g.drawImage(o.city, 0, -110 - (P[1] > 150 ? 0 : 0), w, 120); g.restore(); k.glow(g, X, P[1], 80, "#ffe6c0", .24); g.restore(); shape(P, 0); g.strokeStyle = k.col("#dfe9f4", .5); g.lineWidth = .5; g.stroke(); });
    });
    // people
    o.walk = KIND.map((K) => { const c = make(48 * 12, 62, q, () => {}), g = c.getContext("2d"); for (let f = 0; f < 12; f++) { const A = rimmed(48, 62, q, "#c6d5e6", .75, (z) => { z.translate(22, 59); walker(z, f / 12 * TAU, K); }); g.drawImage(A, f * 48, 0, 48, 62); } return c; });
    o.two = two.map((f, i) => rimmed(24, 46, q * 1.1, ["#d3deea", "#f1f5fa", "#c3d0e0", "#c3d0e0"][i], .6, (g) => { g.translate(12, i > 1 ? 14 : 44); f(g); }));
    o.umb = make(76, 34, q * 1.2, (g) => { g.translate(38, 25); g.fillStyle = "#5c0b1c"; g.beginPath(); g.ellipse(0, -.6, 32, 2.6, 0, 0, TAU); g.fill(); const C = ["#8d1128", "#b3162e", "#d62238", "#ee3342", "#f7504c", "#e22b3d", "#bb1a32", "#971329"]; dome(g, 33.5, 18, 8, (i) => lin(g, 0, -18, 0, 2, [[0, k.mix(C[i], "#ff8a78", .3)], [.45, C[i]], [1, k.mix(C[i], "#64091c", .5)]]), "rgba(86,6,24,.6)", 2.6);
      g.lineCap = "round"; g.strokeStyle = "rgba(255,226,220,.75)"; g.lineWidth = .8; g.beginPath(); g.moveTo(-31.6, -4); g.quadraticCurveTo(-27, -16.6, 0, -18.1); g.quadraticCurveTo(27, -16.6, 31.6, -4); g.stroke(); g.strokeStyle = "rgba(255,235,230,.5)"; g.lineWidth = 1.1; g.beginPath(); g.moveTo(7, -14.6); g.quadraticCurveTo(14.6, -11.6, 17.6, -5); g.stroke(); g.lineWidth = .7; g.beginPath(); g.moveTo(-10, -14); g.quadraticCurveTo(-15, -11.4, -17, -7); g.stroke(); line(g, [0, -18, 0, -21.6], "#dfe8f2", 1.1); });
    o.taxi = make(72, 28, q, (g) => { g.translate(36, 25); taxi(g, k); });
    const near = o.near = [], put = (x, y, ww, hh, f, s) => near.push({ x: x - ww / 2, y: y - hh + 4, w: ww, h: hh, c: make(ww, hh, q, (g) => { g.translate(ww / 2, hh - 4); f(g, k, s); }) });
    if (w > 500) { put(X + 330, 152, 80, 68, kiosk); put(X - 262, 152, 88, 64, shelter); put(X - 186, 163, 26, 170, pole, -1); } put(Math.min(X + 188, w - 17), 163, 26, 170, pole, w > 500 ? 1 : -1);
    o.haze = make(w, 90, 1, (g) => { g.fillStyle = lin(g, 0, 0, 0, 90, [[0, "rgba(168,186,208,0)"], [.6, "rgba(178,195,215,.62)"], [.72, "rgba(178,195,215,.5)"], [1, "rgba(168,186,208,0)"]]); g.fillRect(0, 0, w, 90); });
    o.glint = ["#ffffff", "#ffe3ae", "#cfdcff"].map((c) => make(16, 16, q, (g) => { k.glow(g, 8, 8, 7.6, c, .55); g.fillStyle = c; g.beginPath(); g.moveTo(8, 2.6); g.quadraticCurveTo(8.3, 7.7, 11.6, 8); g.quadraticCurveTo(8.3, 8.3, 8, 13.4); g.quadraticCurveTo(7.7, 8.3, 4.4, 8); g.quadraticCurveTo(7.7, 7.7, 8, 2.6); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(8, 8, .9, 0, TAU); g.fill(); }));
    o.beam = make(80, 80, 1.5, (g) => k.glow(g, 40, 40, 39, "#fff0d0", .8)); o.redP = make(80, 80, 1.5, (g) => k.glow(g, 40, 40, 39, "#ff3348", .75));
    const n = Math.round(w * .34), R = k.rng(12); o.rain = [0, 1, 2].map((L) => Array.from({ length: Math.round(n * [1.5, 1, .42][L]) }, () => [R() * (w + 60), R() * 230, .75 + R() * .5]));
    o.drop = Array.from({ length: Math.round(w * .13) }, () => [R(), R(), R()]); o.gl = Array.from({ length: Math.round(w * .2) }, (_, i) => [R() * w, R() * 200, R(), i % 3]);
    return o;
  };

  SC["umbrella"] = { cd: "rihanna-good-girl-gone-bad-reloaded", song: /^umbrella/i,
    back(g, W, H, u, k) { const o = build(W, H, u, k), w = o.w; g.scale(u, u); g.fillStyle = "#0d1426"; g.fillRect(0, 0, w, o.h); g.translate(0, o.dy);
      g.fillStyle = lin(g, 0, 0, 0, 116, [[0, "#141c36"], [.4, "#2d3a5c"], [.75, "#6f82a2"], [1, "#c9d3df"]]); g.fillRect(0, 0, w, 117);
      const r = k.rng(21); for (let i = 0; i < w / 5; i++) { const x = r() * w, y = 4 + r() * 62; g.save(); g.translate(x, y); g.scale(2.4, .6); k.glow(g, 0, 0, 10 + r() * 14, r() < .5 ? "#0e152b" : "#8194b2", .26, false); g.restore(); }
      // far towers in the gap
      for (const T of TOWERS) { g.fillStyle = "#94a6c0"; g.fillRect(o.X + T[0], HZ + 4 - T[1], T[2], T[1]); g.fillStyle = "rgba(240,244,250,.6)"; for (let y = HZ + 2 - T[1]; y < HZ; y += 3) g.fillRect(o.X + T[0] + 1 + (y * 3 | 0) % 4, y, 1.6, .9); }
      g.drawImage(o.ground, 0, 116, w, 66); g.fillStyle = lin(g, 0, HZ + 1, 0, 117, [[0, "#d9cfc4"], [.35, "#8391ab"], [1, "#44526f"]]); poly(g, [o.X - 63, 117, o.X - 4, HZ + 1, o.X + 4, HZ + 1, o.X + 63, 117]); g.fillStyle = "rgba(196,209,226,.55)"; for (const s of [-1, 1]) poly(g, [o.X + s * 63, 117, o.X + s * 4, HZ + 1, o.X + s * 3.2, HZ + 1, o.X + s * 47, 117]);
      g.fillStyle = "rgba(240,244,250,.8)"; for (let i = 0; i < 6; i++) { const a = 1 + i * .7, z = a + .34; poly(g, [o.X - .8 / a, HZ + 20 / a, o.X + .8 / a, HZ + 20 / a, o.X + .8 / z, HZ + 20 / z, o.X - .8 / z, HZ + 20 / z]); } g.drawImage(o.city, 0, 0, w, 120); o.lampF(g); k.glow(g, o.X, HZ - 2, 70, "#f4dfc0", .34); k.glow(g, o.X, HZ, 18, "#fff0d2", .6);
      car(g, o.X - 13, 114.5, .62, "#46546f", k); car(g, o.X + 14, 111, .5, "#54637f", k); car(g, o.X - 25, 121.6, .92, "#2c3856", k);
      for (const s of o.signs) { const Y = s.y; g.globalAlpha = .5; g.globalCompositeOperation = "lighter"; g.drawImage(o.glowS[s.c], s.x - 28, Y - 28, 56, 56); g.globalAlpha = .34; g.drawImage(o.glowS[s.c], s.x - 9, 112, 18, 62); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; } },
    move(g, W, H, u, k, t, p) { const o = build(W, H, u, k), w = o.w, X = o.X, F = o.F, E = k.ease, C = k.cl, sin = Math.sin; p = C(p, 0, 1);
      const end = E((p - .62) / .24), heavy = E((p - .1) / .32) * (1 - E((p - .56) / .24)), light = 1 - E((p - .64) / .2), b = k.beat(t, 87), pulse = .5 + .5 * Math.cos(b.f * TAU);
      const M = (v, m) => ((v % m) + m) % m; g.save(); g.scale(u, u); g.translate(0, o.dy); g.lineCap = "round";
      if (end > 0) { g.globalAlpha = end; g.drawImage(o.late, 0, 0, w, 120); g.globalCompositeOperation = "lighter"; g.globalAlpha = end * .2; g.drawImage(o.beam, X - 150, 84, 300, 90); g.globalCompositeOperation = "source-over"; }
      if (heavy > 0) { g.globalAlpha = heavy * (.86 + .1 * sin(t * .5)); g.drawImage(o.haze, 0, 48, w, 90); }
      // neon breathes, one sign after another; its colour lies on the road too
      g.globalCompositeOperation = "lighter"; o.signs.forEach((s, i) => { const a = (.14 + .46 * end + .14 * heavy) + .3 * Math.pow(.5 + .5 * Math.cos((b.n + b.f) * Math.PI - i * 1.7), 2); g.globalAlpha = C(a, 0, 1); g.drawImage(o.glowS[s.c], s.x - 24, s.y - 24, 48, 48); const q = 9 + sin(t * 1.3 + i) * .8; g.globalAlpha = C(a * .62, 0, 1); g.drawImage(o.glowS[s.c], s.x - q, 110 + sin(t * .9 + i * 2), q * 2, 72); });
      g.globalAlpha = .5 + .1 * sin(t * .8) + .2 * heavy; for (const c of [[-7.5, 110.8, 9], [-18.5, 110.8, 9], [-31.5, 116.2, 14], [-18.4, 116.2, 14], [10.4, 108.2, 7], [17.6, 108.2, 7]]) g.drawImage(o.beam, X + c[0] - c[2], c[1] - c[2], c[2] * 2, c[2] * 2); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
      // one passer-by: x, foot y, height comes from the perspective
      const body = (K, x, y, d, ph, a, mir) => { const s = (y - HZ) * .65 / 40, f = Math.floor(M(ph, 1) * 12) % 12, c = o.walk[K], cw = c.width / 12, B = () => g.drawImage(c, f * cw, 0, cw, c.height, -22, -59, 48, 62); if (mir) { g.save(); g.globalAlpha = a * .3; g.translate(x, y); g.scale(d * s, -s * .55); B(); g.restore(); } g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(d * s, s); B(); g.restore(); };
      const span = w + 90, crowd = (n, y0, v0, seed, near) => { for (let i = 0; i < n; i++) { const d = i % 2 ? -1 : 1, y = y0 + (i * 3 % 4) * (near ? .9 : .3), sc = (y - HZ) * .65 / 40, v = v0 * (.85 + (i * 7 % 5) * .08), pos = i * span * .618 + seed + t * v, x = d > 0 ? M(pos, span) - 45 : span - 45 - M(pos, span), a = near ? C((.75 + heavy * .6 - end * .3 - (i % 4) * .2) * 3, 0, 1) : 1; if (a > 0) body((i * 2 + (near ? 0 : 1)) % 5, x, y, d, pos / (31 * sc), a, near); } };
      crowd(Math.round(w / 52), 118.4, 9, 20, false);
      // a cab goes by on the cross street
      { const per = Math.max(17, w / 42), z = M(t + 3, per) * 74, x = z - 80; if (x < w + 80) { g.globalAlpha = .28; g.save(); g.translate(x, 132); g.scale(1, -.6); g.drawImage(o.taxi, -36, -25, 72, 28); g.restore(); g.globalAlpha = 1; g.drawImage(o.taxi, x - 36, 107, 72, 28); g.globalCompositeOperation = "lighter"; g.globalAlpha = .75; g.drawImage(o.beam, x + 14, 107, 32, 32); g.globalAlpha = .3; g.drawImage(o.beam, x + 22, 120, 76, 17); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; if (light > 0) { g.fillStyle = k.col("#dbe6f2", .5 * light); g.beginPath(); for (let i = 0; i < 16; i++) { const f = M(t * 2.6 + i * .37, 1), xx = x - 20 - f * 20 - i % 3 * 2 + (i % 2 ? 37 : 0), yy = 132 - sin(f * Math.PI) * (3 + i % 5); g.moveTo(xx + .7, yy); g.arc(xx, yy, .7 * (1 - f * .6), 0, TAU); } g.fill(); } } }
      crowd(Math.round(w / 68), 142, 27, 60, true);
      // red light under the big umbrella, then the two
      const wind = sin(t * .7) * .022 + sin(t * 1.9) * .009, tilt = wind - .03 + end * .09, bob = sin(t * 1.4) * .22, fy = 150, near = E((p - .3) / .5), sway = sin((b.n + b.f) * Math.PI / 2) * (.012 + .03 * end);
      g.globalCompositeOperation = "lighter"; g.globalAlpha = .3 + .12 * pulse + .12 * end; g.drawImage(o.redP, F - 62, fy - 13, 124, 34); g.globalAlpha = .34 + .1 * end; g.drawImage(o.redP, F - 30, fy + 2, 60, 40); g.globalCompositeOperation = "source-over";
      const pair = (a) => { g.globalAlpha = a; const ax = -7.2, bx = 7.6 - near * 2.2;
        g.save(); g.translate(ax, 0); g.rotate(sway * .5); g.drawImage(o.two[0], -12, -44, 24, 46); g.save(); g.translate(0, -33.4); g.rotate(near * .13 + sway); g.drawImage(o.two[2], -12, -14, 24, 46); g.restore(); g.restore();
        g.strokeStyle = "#0a0f1e"; g.lineWidth = .95; g.beginPath(); const tx = 1.4 + tilt * 40; g.moveTo(.9, -24.5); g.lineTo(tx, -47 + bob); g.stroke(); g.strokeStyle = "#1c2643"; g.lineWidth = 2.7; g.beginPath(); g.moveTo(ax + 4.6, -31); g.lineTo(ax + 6.4, -24.4); g.lineTo(1, -27); g.stroke();
        g.save(); g.translate(bx, 0); g.rotate(-near * .035 + sway * .5); g.drawImage(o.two[1], -12, -44, 24, 46); const hand = end; g.strokeStyle = "#66768f"; g.lineWidth = 2.3; g.beginPath(); g.moveTo(4.2, -28); g.lineTo(5.9 + hand * 3, -22 - hand * 1.2); g.lineTo(5 + hand * 9.4, -16.4 - hand * 9.6); g.stroke(); g.save(); g.translate(0, -29.6); g.rotate(-near * .34 + sway); g.drawImage(o.two[3], -12, -14, 24, 46); g.restore(); g.restore();
        g.save(); g.translate(tx, -43 + bob); g.rotate(tilt); g.drawImage(o.umb, -38, -25, 76, 34); g.restore(); };
      g.fillStyle = k.col("#04070f", .5); g.beginPath(); g.ellipse(F, fy + .3, 17, 1.9, 0, 0, TAU); g.fill();
      g.save(); g.translate(F, fy + 1); g.scale(.95, -.5); pair(.42); g.restore(); g.strokeStyle = "#1c2643"; g.lineWidth = .6; g.globalAlpha = .4; g.beginPath(); for (let i = 0; i < 9; i++) { const y = fy + 4 + i * 3, x = F + sin(t * 1.1 + i * 2.3) * 9; g.moveTo(x - 14 + i % 3 * 5, y); g.lineTo(x + 6 + i % 4 * 5, y); } g.stroke(); g.globalAlpha = 1;
      g.save(); g.translate(F, fy); g.scale(.95, .95); pair(1);
      // spray on the cloth and drips from the rib ends
      if (light > 0) { g.globalAlpha = 1; g.strokeStyle = k.col("#f3f7fc", light * (.3 + .5 * heavy)); g.lineWidth = .55; g.beginPath(); for (let i = 0; i < 22; i++) { const c = t * 3.1 + i * .391, n = Math.floor(c), f = c - n, v = M(n * .618 + i * .273, 1) * 2 - 1, x = v * 30, y = -43 - 18 * Math.sqrt(1 - v * v * .94) - f * (2 + i % 3); if (f < .6) { g.moveTo(x, y); g.lineTo(x + v * 1.4 + (i % 2 ? .8 : -.8), y - 1.3); } } g.stroke(); }
      g.fillStyle = k.col("#e9f1f9", .8 * light + .25 * end); g.beginPath(); for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + Math.PI * i / 8, f = M(t * .85 + i * .37, 1), x = 33.5 * sin(a) + 1, y = -43 + Math.cos(a) * 2.6 + sin(a) * tilt * 33 + f * f * 40; if (i !== 4) { g.moveTo(x + .5, y); g.ellipse(x, y, .5, 1 + f, 0, 0, TAU); } } g.fill(); g.restore();
      g.globalAlpha = 1; for (const s of o.near) g.drawImage(s.c, s.x, s.y, s.w, s.h);
      // rings where drops land
      if (light > 0 || end > 0) { for (let L = 0; L < 3; L++) { g.strokeStyle = k.col("#e6eef7", (.62 - L * .2) * (.35 + .45 * heavy) * (light * .8 + .2)); g.lineWidth = .6; g.beginPath(); o.drop.forEach((d, i) => { const c = t * (.9 + d[2] * .5) + d[0] * 9, n = Math.floor(c), f = c - n; if (Math.min(2, Math.floor(f * 3)) !== L) return; const x = M(d[0] + n * .618, 1) * w, yy = M(d[1] + n * .381, 1), y = 123 + yy * yy * 54 + yy * 2, z = (y - HZ) / 60, R = (1 + f * 7) * z; if (Math.abs(x - F) < 30 && y < 153) return; g.moveTo(x + R, y); g.ellipse(x, y, R, R * .3, 0, 0, TAU); if (f < .2) { g.moveTo(x, y); g.lineTo(x - z, y - 3 * z); g.moveTo(x, y); g.lineTo(x + z, y - 3.4 * z); } }); g.stroke(); } }
      // rain in three depths, brighter in the light of the avenue; dry under the umbrella
      if (light > 0) o.rain.forEach((A, L) => { const v = [185, 265, 360][L], len = [6, 11, 19][L] * (1 + heavy * .45), al = [.24, .32, .3][L] * light; for (let z = 0; z < 2; z++) { g.strokeStyle = k.col("#e2ebf5", C((z ? al * 1.9 : al) * (.45 + heavy * .75), 0, 1)); g.lineWidth = [.45, .65, .95][L]; g.beginPath(); for (let i = 0; i < A.length; i++) { if (heavy < .9 && i / A.length > .5 + heavy * .55) break; const d = A[i], y = M(d[1] + t * v * d[2], 230) - 24, x = M(d[0] - y * .13, w + 60) - 30; if ((Math.abs(x - X) < 95) !== !!z) continue; if (y > 92 && y < 162 && Math.abs(x - F) < 30) continue; g.moveTo(x, y); g.lineTo(x + len * .13, y - len); } g.stroke(); } });
      // and at last it is light that falls
      if (end > 0) { for (const d of o.gl) { const y = M(d[1] + t * (7 + d[2] * 9), 200) - 14, x = d[0] + sin(t * .6 + d[2] * 20) * 5, tw = .5 + .5 * sin(t * (1.2 + d[2]) + d[2] * 40), s = (4 + d[2] * d[2] * 9) * (.75 + .25 * tw); if (y > 95 && y < 150 && Math.abs(x - F) < 27) continue; g.globalAlpha = C(end * (.3 + .7 * tw) * Math.min(1, (178 - y) / 24), 0, 1); g.drawImage(o.glint[d[3]], x - s / 2, y - s / 2, s, s); }
        for (let i = 0; i < o.pud.length; i++) { const P = o.pud[i]; for (let j = 0; j < 4; j++) { const tw = Math.pow(.5 + .5 * sin(t * 1.5 + i * 2 + j * 1.7), 3); g.globalAlpha = end * tw * .9; g.drawImage(o.glint[(i + j) % 3], P[0] + (j - 1.5) * P[2] * .42 - 4, P[1] + (j % 2 ? .3 : -.4) * P[3] - 2, 8, 4); } } }
      g.restore(); } };
}
