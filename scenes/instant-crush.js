// Original drawing; no cover art, logos, characters or lyrics.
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
