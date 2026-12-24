{
  // two stomps and a clap = 2 beats at 81 bpm. ph runs 0..2: stomp 0, stomp .5, clap 1, rest
  const BP = 81 / 60, memo = {}, cv = (w, h, s, f) => { const c = document.createElement("canvas"); c.width = Math.ceil(w * s); c.height = Math.ceil(h * s); const g = c.getContext("2d"); g.scale(s, s); f(g); return c; };
  const hash = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  const guitar = (g, lit) => {   // 14 x 26 units, feet at y 26
    g.lineCap = g.lineJoin = "round"; g.strokeStyle = lit ? "#a5745a" : "#1a1226"; g.lineWidth = .7; g.beginPath(); g.moveTo(7, 15); g.lineTo(3.2, 25.6); g.moveTo(7, 15); g.lineTo(10.8, 25.6); g.moveTo(4, 23.2); g.lineTo(10, 23.2); g.stroke();
    g.save(); g.translate(7, 17); g.rotate(.09);
    const body = () => { g.beginPath(); g.moveTo(-1, -3.2); g.bezierCurveTo(-1.6, -3, -2, -5.6, -3.4, -5); g.bezierCurveTo(-4.8, -4, -3.2, -1.6, -3.3, -.2); g.bezierCurveTo(-3.6, 1.4, -5, 2.4, -4.4, 4.4); g.bezierCurveTo(-3.4, 7, 3.4, 7, 4.3, 4.4); g.bezierCurveTo(4.8, 2.4, 3.2, 1.2, 3.1, 0); g.bezierCurveTo(3, -1.4, 4, -3, 3, -4); g.bezierCurveTo(1.8, -4.6, 1.6, -3, 1, -3.2); g.closePath(); };
    body(); g.fillStyle = lit ? "#c8432f" : "#2a1730"; g.fill();
    if (lit) { g.save(); g.clip(); g.translate(.9, 1); body(); g.fillStyle = "#7d2230"; g.globalAlpha = .55; g.lineWidth = 1.6; g.strokeStyle = "#5a1730"; g.stroke(); g.restore(); g.strokeStyle = "#ffd9a0"; g.lineWidth = .55; g.beginPath(); g.moveTo(-3.6, -4.6); g.bezierCurveTo(-4.3, -3.6, -3, -1.6, -3.2, 0); g.bezierCurveTo(-3.6, 1.5, -4.8, 2.6, -4.2, 4.2); g.stroke(); }
    g.fillStyle = lit ? "#6a1f30" : "#1d1428"; g.beginPath(); g.moveTo(.6, -2.6); g.quadraticCurveTo(3, -1, 2.1, 1); g.quadraticCurveTo(2.6, 3, 1.6, 4.4); g.lineTo(.6, 3.6); g.closePath(); g.fill();
    g.fillStyle = lit ? "#6b3d2c" : "#160f20"; g.fillRect(-.65, -14, 1.3, 14.6); g.beginPath(); g.moveTo(-.7, -14); g.lineTo(-1.3, -16.6); g.lineTo(1, -17.4); g.lineTo(.8, -14); g.fill();
    g.fillStyle = "#3a1626"; g.fillRect(-1.2, 3.6, 2.4, .8);
    if (lit) { g.fillStyle = "#ffe9c4"; g.fillRect(-.22, -14, .3, 17); g.fillRect(-1.8, -16.2, .5, .5); g.fillRect(-1.7, -15.1, .5, .5); }
    g.restore(); };
  // one person, unit = head size, head at 0,0. q: 0 hands at the chest, .5 thrown up and open, 1 palms together overhead
  const person = (g, v, q, fine) => {
    const three = (a, b, c) => a * (1 - q) * (1 - 2 * q) + b * 4 * q * (1 - q) + c * q * (2 * q - 1), lean = [-.5, .35, -.15, .6][v] * q, L = (w, ...p) => { g.lineWidth = w; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); };
    g.lineCap = g.lineJoin = "round"; g.beginPath(); g.ellipse(0, 0, .86, 1.08, 0, 0, 7); g.fill();
    if (fine && v === 1) { g.beginPath(); g.arc(0, -1.2, .42, 0, 7); g.fill(); }
    if (fine && v === 2) { g.beginPath(); g.moveTo(.86, -.2); g.quadraticCurveTo(1.35, 2, .5, 2.2); g.lineTo(-.5, 2.2); g.quadraticCurveTo(-1.35, 2, -.86, -.2); g.fill(); }
    g.beginPath(); g.moveTo(-.4, .6); g.lineTo(.4, .6); g.lineTo(.5, 1.45); g.quadraticCurveTo(2, 1.6, 2.1, 3); g.lineTo(2.2, 7.4); g.lineTo(-2.2, 7.4); g.lineTo(-2.1, 3); g.quadraticCurveTo(-2, 1.6, -.5, 1.45); g.fill();
    for (let s = -1; s < 2; s += 2) {
      const ex = s * three(2.4, 3, 2.15) + lean * .5, ey = three(4.4, 1.5, -.7), hx = s * three(1.2, 2.9, .34) + lean, hy = three(3.2, -1.7, -3.5) - s * lean * .2;
      L(.86, s * 1.6, 2.3, ex, ey); L(.62, ex, ey, hx, hy);
      if (!fine) { g.beginPath(); g.ellipse(hx, hy - .35, .42, .62, 0, 0, 7); g.fill(); continue; }
      // hand: palm, four fingers, thumb. Fingers fan out when open and close for the clap
      const open = 1 - Math.abs(2 * q - 1) * .8; g.save(); g.translate(hx, hy); g.rotate(s * (.3 * open - .1 * q)); g.beginPath(); g.ellipse(0, -.4, .4, .52, 0, 0, 7); g.fill();
      for (let i = 0; i < 4; i++) { const a = (i - 1.5) * (.1 + .2 * open), l = i === 0 || i === 3 ? 1.22 : 1.45; L(.21, (i - 1.5) * .19, -.6, (i - 1.5) * .15 + Math.sin(a) * l, -Math.cos(a) * l); }
      L(.25, -s * .2, -.2, -s * (.42 + .32 * open), -.55 - .15 * open); g.restore(); } };
  const Q = 12, CW = 8.4, CT = 5.8, CH = 13;   // poses, cell width, cell above the head centre, cell height
  const plan = (W, H, u, k) => {
    const id = W + "x" + H; if (memo[id]) return memo[id];
    Object.keys(memo).length > 2 && Object.keys(memo).forEach((i) => delete memo[i]); const m = memo[id] = {}, R = k.rng(81), sx = m.sx = W * .345, dm = W - sx, hw = m.hw = (W > 900 ? 74 : 58) * u, B = H - 182 * u;   // B shifts the whole place down when the strip is taller
    m.Y = (y) => y * u + B; const Y = m.Y; m.dk = Y(123);
    m.rim = (x) => { const d = Math.abs(x - sx) / dm; return Y(103) - (W > 900 ? 21 : 15) * u * Math.pow(d, 1.25); }; m.foot = (x) => Y(125) + 7 * u * Math.pow(Math.abs(x - sx) / dm, 1.6);
    m.tow = []; [-1, 1].forEach((s) => { const ext = (s < 0 ? sx : dm) / u - 22, n = Math.max(1, Math.round((ext - 112) / 128) + 1); if (ext < 80) return; for (let i = 0; i < n; i++) { const o = n > 1 ? 112 + (ext - 112) * i / (n - 1) : Math.min(112, ext); m.tow.push([sx + s * o * u, m.rim(sx + s * o * u) - 19 * u, .85 + o / 900, s]); } });
    // far to near: base line, head size, body colour, delay (the clap travels back from the stage)
    m.rows = [[134.5, 1.35, "#553550", 0], [139, 1.95, "#42294a", .015], [146, 2.8, "#302040", .03], [156, 4, "#1d1530", .045], [170, 5.7, "#0b0917", .06]].map(([y0, r0, c, dl], n) => {
      const P = [], r1 = r0 * u;
      for (let x = -r1 * R() * 4; x < W + r1 * 3; x += r1 * (4.1 + R() * 1.5)) {
        const e = k.cl(1 - Math.min(x, W - x) / (80 * u), 0, 1), v = k.cl(1 - Math.abs(x - sx) / (60 * u), 0, 1), r = r1 * (.9 + R() * .2), y = Y(y0) + (R() - .5) * 1.6 * r + (n > 2 ? (v * 3.5 - e * e * 7) * u : 0);
        const up = R() < .16 ? .5 : 0; P.push({ x, y, r, th: R(), d: dl + R() * .05, v: n < 2 ? 0 : Math.floor(R() * 4), up, al: k.cl(1.05 - Math.abs(x - sx) / dm * .65, .3, 1), j: .8 + R() * .5 });
      }
      // every pose of every kind of person, ready drawn: one sheet in the row's colour, one as warm light for the edge
      const V = n < 2 ? 1 : 4, z = Math.min(r1 * 2.4, 24), sheet = (f) => cv(CW * Q, CH * V, z, (g) => { g.fillStyle = g.strokeStyle = f; for (let v = 0; v < V; v++) for (let q = 0; q < Q; q++) { g.save(); g.translate(q * CW + CW / 2, v * CH + CT); person(g, v, q / (Q - 1), n > 1); g.restore(); } });
      return { P, r: r1, c, n, z, y: Y(y0), rim: sheet("#ffc484"), body: sheet(c) }; });
    m.beam = cv(160, 40, 1, (g) => { for (let i = 1; i <= 7; i++) { const q = g.createLinearGradient(0, 0, 160, 0); q.addColorStop(0, "rgba(255,226,176,.2)"); q.addColorStop(.35, "rgba(255,206,150,.085)"); q.addColorStop(1, "rgba(255,190,140,0)"); g.fillStyle = q; g.beginPath(); g.moveTo(0, 19.4); g.lineTo(160, 20 - i * 2.7); g.lineTo(160, 20 + i * 2.7); g.lineTo(0, 20.6); g.fill(); } });
    m.lamp = cv(64, 64, 1, (g) => k.glow(g, 32, 32, 32, "#ffd9a0", 1));
    m.puff = cv(64, 64, 1, (g) => { const q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, "rgba(226,160,120,.55)"); q.addColorStop(.5, "rgba(214,140,112,.2)"); q.addColorStop(1, "rgba(200,120,110,0)"); g.fillStyle = q; g.fillRect(0, 0, 64, 64); });
    m.gd = cv(14, 26, 8, (g) => guitar(g, 0)); m.gl = cv(14, 26, 8, (g) => guitar(g, 1));
    return m; };

  SC["rock-you"] = { cd: "queen-greatest-hits", song: /^we will rock you/i,
    back(g, W, H, u, k) {
      const m = plan(W, H, u, k), { sx, hw, Y, dk, rim, foot } = m, R = k.rng(7);
      k.sky(g, W, H, [[0, "#0a0c1c"], [.38, "#151631"], [.52, "#2e2348"], [.62, "#553552"], [1, "#553552"]]);
      for (let i = 0; i < W / u / 5; i++) { g.fillStyle = k.col("#dcd6f0", .15 + R() * .4); g.fillRect(R() * W, R() * Y(92), .8 * u, .8 * u); }
      k.glow(g, sx, Y(104), 150 * u, "#e07a4c", .5);
      for (let i = 0, n = Math.ceil(W / u / 34); i < n; i++) { const x = (i + R()) * W / n, y = Y(62 + R() * 24), w = (34 + R() * 50) * u, a = k.cl(1 - Math.abs(x - sx) / W, .3, 1); [["#8a5468", .3 * a, 0], ["#1a1634", .4, -2.2 * u]].forEach(([c, al, dy]) => { g.save(); g.translate(x, y + dy); g.scale(1, .075); k.glow(g, 0, 0, w, c, al, false); g.restore(); }); }
      // floodlight masts stand behind the bowl
      m.tow.forEach(([x, y, s]) => { g.strokeStyle = "#1a1730"; g.lineWidth = .7 * u; const w = 2.4 * u * s, b = rim(x) + 4 * u; g.beginPath(); g.moveTo(x - w * .6, y); g.lineTo(x - w, b); g.moveTo(x + w * .6, y); g.lineTo(x + w, b); for (let q = y, f = 1; q < b; q += 3.4 * u, f = -f) { g.moveTo(x - f * w * .8, q); g.lineTo(x + f * w * .8, q + 3.4 * u); } g.stroke(); g.fillStyle = "#14122a"; g.fillRect(x - 7.5 * u * s, y - 6 * u * s, 15 * u * s, 6.6 * u * s); });
      // the bowl: stands, roof edge, aisles, thousands of specks
      const line = (f, a) => { for (let x = a ? W : 0; a ? x >= -6 : x <= W + 6; x += a ? -6 : 6) g.lineTo(x, f(x)); }, at = (v) => (x) => rim(x) + (foot(x) - rim(x)) * v;
      let q = g.createLinearGradient(0, 0, W, 0); q.addColorStop(0, "#241c3c"); q.addColorStop(sx / W, "#6a4052"); q.addColorStop(Math.min(1, sx / W + .4), "#33254a"); q.addColorStop(1, "#1d1834"); g.fillStyle = q; g.beginPath(); line(rim); line(foot, 1); g.fill();
      for (let v = .2; v < .98; v += .075) { if (Math.abs(v - .5) < .04) continue; const f = at(v); for (let x = 0; x < W; x += (1.7 + R() * 1.1) * u) { const n = k.cl(1 - Math.abs(x - sx) / (W * .6), 0, 1), z = R(); g.fillStyle = z > .985 ? k.col("#ffe6b8", .85) : z > .5 ? k.mix("#5a4468", "#e79a70", n * .8, .5) : k.col("#120f24", .5); g.fillRect(x, f(x) + (R() - .5) * u, 1.1 * u, 1.2 * u); } }
      g.lineWidth = .5 * u; g.strokeStyle = k.col("#120f24", .55); g.beginPath(); for (let i = -14; i < 30; i++) { const x = sx + i * 31 * u; if (Math.abs(i) > 1) { g.moveTo(x, at(.16)(x)); g.lineTo(x + Math.sign(i) * 5 * u, foot(x)); } } g.stroke();
      [[.5, 1.6, "#171329"], [.99, 1.8, "#171329"]].forEach(([v, w, c]) => { g.strokeStyle = c; g.lineWidth = w * u; g.beginPath(); line(at(v)); g.stroke(); g.strokeStyle = k.col("#f0a878", .35); g.lineWidth = .5 * u; g.beginPath(); line((x) => at(v)(x) - w * .5 * u); g.stroke(); });
      g.fillStyle = "#15122a"; g.beginPath(); line((x) => rim(x) - 2.6 * u); line((x) => rim(x) + 1.6 * u, 1); g.fill();
      for (let x = 3 * u; x < W; x += 9 * u) { g.fillStyle = k.col("#ffd9a0", .55); g.fillRect(x, rim(x) + 1.3 * u, 1.6 * u, .7 * u); }
      // field, then the far crowd as a dense carpet warmed by the stage
      q = g.createLinearGradient(0, Y(124), 0, H); q.addColorStop(0, "#7c4a50"); q.addColorStop(.3, "#4a2f4a"); q.addColorStop(1, "#0d0b19"); g.fillStyle = q; g.beginPath(); line(foot); g.lineTo(W, H); g.lineTo(0, H); g.fill();
      // stage
      const l = sx - hw, r = sx + hw, tp = Y(84); g.fillStyle = "#130f22"; g.beginPath(); g.moveTo(l - 7 * u, dk + 6 * u); g.lineTo(l - 7 * u, Y(90)); g.quadraticCurveTo(sx, Y(75), r + 7 * u, Y(90)); g.lineTo(r + 7 * u, dk + 6 * u); g.fill();
      q = g.createRadialGradient(sx, dk - 14 * u, 0, sx, dk - 14 * u, hw); q.addColorStop(0, "#5a2f48"); q.addColorStop(.5, "#371f3c"); q.addColorStop(1, "#1b1430"); g.fillStyle = q; g.beginPath(); g.moveTo(l, dk); g.lineTo(l, Y(93)); g.quadraticCurveTo(sx, Y(81), r, Y(93)); g.lineTo(r, dk); g.fill();
      for (let x = l + 3 * u; x < r; x += 5 * u) { g.fillStyle = k.col("#0f0b1e", .22); g.fillRect(x, Y(91), 2 * u, dk - Y(91)); }
      g.strokeStyle = k.col("#c98666", .55); g.lineWidth = .5 * u; g.beginPath(); for (let i = 0, n = Math.round(hw / u / 3); i < n; i++) { const a = (v) => { const X = l + (r - l) * v; return [X, Y(93) - 6 * u * 4 * v * (1 - v)]; }, [x0, y0] = a(i / n), [x1, y1] = a((i + 1) / n); g.moveTo(x0, y0); g.lineTo(x1, y1); g.lineTo(x0, y0 - 3 * u); g.lineTo(x1, y1 - 3 * u); } g.stroke();
      [[l - 7 * u, 1], [r + 7 * u, -1]].forEach(([x, s]) => { g.fillStyle = "#0d0a1a"; for (let i = 0; i < 6; i++) { g.fillRect(x + s * (i * i * .13) * u - 3.4 * u, Y(93 + i * 3.7), 6.8 * u, 3.1 * u); } g.fillStyle = k.col("#ffb878", .5); for (let i = 0; i < 6; i++) g.fillRect(x + s * (i * i * .13 + 3) * u - .3 * u, Y(93 + i * 3.7), .6 * u, 3.1 * u); });
      g.fillStyle = "#8a5450"; g.beginPath(); g.moveTo(l, dk - 2.6 * u); g.lineTo(r, dk - 2.6 * u); g.lineTo(r + 4 * u, dk + 1 * u); g.lineTo(l - 4 * u, dk + 1 * u); g.fill(); g.fillStyle = "#1a1228"; g.fillRect(l - 7 * u, dk + 1 * u, 2 * hw + 14 * u, 6 * u); g.fillStyle = k.col("#ffcf94", .7); g.fillRect(l - 4 * u, dk + .7 * u, 2 * hw + 8 * u, .6 * u);
      for (let i = 0; i < 9; i++) { const y = Y(127 + i * .85), s = (.55 + i * .07) * u; for (let x = -R() * 3; x < W; x += s * (2.3 + R())) { if (y < foot(x) + u) continue; const n = k.cl(1 - Math.abs(x - sx) / (W * .5), 0, 1); g.fillStyle = k.mix("#4d3250", "#f2a570", n * .75 * (R() * .7 + .3), 1); g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); g.fillStyle = k.mix("#33213e", "#5c3448", n, 1); g.fillRect(x - s * 1.2, y + s * .3, s * 2.4, 2 * u); } }
    },
    move(g, W, H, u, k, t, p) {
      const m = plan(W, H, u, k), { sx, hw, Y, dk } = m, b = t * BP, ph = ((b % 2) + 2) % 2, bar = Math.floor(b / 2);
      const pulse = (x) => x < 0 ? 0 : k.ease(x / .12) * Math.pow(k.cl(1 - x, 0, 1), 1.7), clap = pulse(ph - 1), join = .62 + .38 * k.ease(p / .4), solo = k.ease((p - .7) / .09), key = .38 + .12 * k.ease(p / .5) + .42 * solo + .08 * clap;
      const beam = (x, y, a, len, w, al) => { g.save(); g.translate(x, y); g.rotate(a); g.globalAlpha = k.cl(al, 0, 1); g.drawImage(m.beam, 0, -w / 2, len, w); g.restore(); };
      g.save(); g.globalCompositeOperation = "lighter";
      // roof beams swing slowly, mast beams lean in towards the stage as the song ends
      for (let i = 0; i < 6; i++) { const v = (i - 2.5) / 2.5; beam(sx + v * hw * .86, Y(87.5 + v * v * 4), -Math.PI / 2 + v * .95 + Math.sin(t * .23 + i * 1.7) * .16, 130 * u, 40 * u, .32 + .25 * join + .3 * clap); }
      m.tow.forEach(([x, y, s, d], i) => { const aim = Math.atan2(dk - 12 * u - y, sx - x), out = Math.PI / 2 + d * (.75 + .2 * Math.sin(t * .19 + i * 2)); beam(x, y - 3 * u * s, out + (aim - out) * solo * .92, (110 + 90 * solo) * u, 34 * u, .3 + .34 * clap + .12 * solo); });
      g.restore();
      m.tow.forEach(([x, y, s]) => { const z = 19 * u * s; g.globalAlpha = .26 + .18 * clap; g.drawImage(m.lamp, x - z, y - 3 * u * s - z, z * 2, z * 2); g.globalAlpha = 1; g.fillStyle = k.col("#fff0cf", .72 + .25 * clap); for (let i = 0; i < 10; i++) g.fillRect(x + (-6.3 + (i % 5) * 2.7) * u * s, y + (i < 5 ? -5 : -2.3) * u * s, 1.8 * u * s, 1.7 * u * s); });
      // the lone guitar: halo, cone, pool on the boards, shadow, instrument
      k.glow(g, sx, dk - 13 * u, (30 + 20 * solo) * u, "#f0a070", key * .7);
      g.save(); g.globalCompositeOperation = "lighter"; const q = g.createLinearGradient(0, Y(88), 0, dk); q.addColorStop(0, k.col("#ffd8b8", key * .46)); q.addColorStop(1, k.col("#f5a878", key * .22)); g.fillStyle = q; [13, 9].forEach((w) => { g.beginPath(); g.moveTo(sx - 1.5 * u, Y(88)); g.lineTo(sx + 1.5 * u, Y(88)); g.lineTo(sx + w * u, dk - .8 * u); g.lineTo(sx - w * u, dk - .8 * u); g.fill(); }); g.fillStyle = k.col("#ffdf9f", key * .75); g.beginPath(); g.ellipse(sx, dk - .8 * u, 14 * u, 1.9 * u, 0, 0, 7); g.fill(); g.restore();
      g.fillStyle = "rgba(30,12,30,.5)"; g.beginPath(); g.ellipse(sx + u, dk - .4 * u, 6 * u, .9 * u, 0, 0, 7); g.fill();
      const gh = 28 * u, gw = gh * 14 / 26; g.drawImage(m.gd, sx - gw / 2, dk - gh, gw, gh); g.globalAlpha = k.cl(key * 1.15, 0, 1); g.drawImage(m.gl, sx - gw / 2, dk - gh, gw, gh); g.globalAlpha = 1;
      if (solo > 0) k.glow(g, sx, dk - 10 * u, 15 * u, "#ffd8b0", solo * (.1 + .08 * clap));
      // crowd, far to near, with stomp dust hanging between the rows
      const warm = k.cl(.42 + .2 * solo + .38 * clap, 0, 1), mod = (x) => ((x % 2) + 2) % 2;
      // both stomps: up on the toes, land with bent knees. Clap: hands fly up, meet on the beat, spring open, sink
      const hop = (f) => { const a = f > 1.66 ? (f - 1.66) / .34 : f < .5 ? k.cl((f - .12) / .38, 0, 1) : 0, d = f < .5 ? f : f - .5; return Math.sin(a * Math.PI) * .95 - (f < 1.1 ? Math.sin(k.cl(d / .24, 0, 1) * Math.PI) * .5 : 0); };
      const reach = (f) => f < .56 ? 0 : f < .98 ? k.ease((f - .56) / .42) : f < 1.1 ? 1 : f < 1.28 ? 1 - .3 * k.ease((f - 1.1) / .18) : .7 * (1 - k.ease((f - 1.28) / .44));
      const land = (h) => { const a = b - bar * 2 - h * .5; return a < 0 ? a + 2 : a; };
      m.rows.forEach((o) => {
        const lift = (.5 + o.n * .12) * u, z = o.z, sw = CW * z, sh = CH * z, D = o.P.map((c) => {
          const f = mod(ph - c.d), on = k.ease((join * 1.04 - c.th) * 10), q = on * (c.up + (1 - c.up) * reach(f));
          return [c.x - CW / 2 * c.r + Math.sin(t * .8 + c.th * 9) * .15 * c.r, c.y - (CT + hop(f) * c.j) * c.r, Math.round(q * (Q - 1)) * sw, c.v * sh, CW * c.r, CH * c.r, c.al]; });
        const wa = warm * (1 - o.n * .07); for (const d of D) { g.globalAlpha = wa * d[6]; g.drawImage(o.rim, d[2], d[3], sw, sh, d[0], d[1] - lift, d[4], d[5]); }
        g.globalAlpha = 1; for (const d of D) g.drawImage(o.body, d[2], d[3], sw, sh, d[0], d[1], d[4], d[5]);
        if (o.n < 4) {
          g.fillStyle = o.c; g.fillRect(0, o.y + 6 * o.r, W, H - o.y - 6 * o.r);
          // each stomp kicks up its own dust: a quick low burst that thins out, with grit thrown above it
          const N = Math.ceil(W / u / 75); g.save(); g.globalCompositeOperation = "lighter";
          for (let j = 0; j < 2; j++) { const age = land(j) / 1.5; if (age >= 1) continue; const st = (land(j) > b - bar * 2 ? bar - 1 : bar) * 2 + j, out = 1 - Math.pow(1 - age, 3);
            for (let i = 0; i < N; i++) { const h = hash(st * 7 % 997 + i * 13 + o.n * 31), r = (12 + 20 * out + o.n * 4) * u; g.globalAlpha = k.cl(k.ease(age * 14) * Math.pow(1 - age, 1.8) * (.55 + .4 * h), 0, 1); g.drawImage(m.puff, (i + h) * W / N - r, Y(137 + o.n * 6.5 - out * 11) - r * .4, r * 2, r * .8); }
            if (o.n > 0) { const a = age * 1.5, G = Math.round(W / u / 16); g.fillStyle = "#ffcf98"; g.globalAlpha = k.cl((1 - age * 1.4) * .75, 0, 1); for (let i = 0; i < G; i++) { const h = hash(st * 3 % 991 + i * 5.3 + o.n * 17), e = hash(i * 9.1 + st % 983); g.fillRect((i + h) * W / G + (e - .5) * a * 14 * u, Y(141 + o.n * 7) - ((26 + 30 * e) * a - 34 * a * a) * u, (.6 + .5 * h) * u, (.6 + .5 * h) * u); } } }
          g.restore(); }
      });
      // gold dust in the light over the crowd
      for (let i = 0, n = Math.round(W / u / 11); i < n; i++) { const h = hash(i), v = (hash(i + 400) + t * (.02 + h * .025)) % 1, x = ((h * 1.7 + t * .004 * (h - .3)) % 1 + 1) % 1 * W; g.fillStyle = k.col("#ffdca4", Math.sin(v * Math.PI) * (.2 + .4 * k.cl(1 - Math.abs(x - sx) / (W * .5), 0, 1))); g.fillRect(x + Math.sin(t * .6 + i) * 3 * u, Y(150 - v * 62), .9 * u, .9 * u); }
    } };
}
