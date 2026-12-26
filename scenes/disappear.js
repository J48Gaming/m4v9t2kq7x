// Original drawing; no cover art, logos, characters or lyrics.
{
  // a river city before dawn that the mist takes away. All lengths are in units of u: the scene scales the canvas first
  let S = null;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const lin = (g, x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach((s) => q.addColorStop(s[0], s[1])); return q; };
  const HALF = 47;                                                         // half the width of the river mouth where the bridge stands
  const sc = (d) => .3 + .7 * (1 - Math.exp(-Math.max(0, d - HALF) / 92));  // size of the banks: small at the bridge, full size where they come near
  const poly = (g, a) => { g.beginPath(); a.forEach((v, i) => i ? g.lineTo(v[0], v[1]) : g.moveTo(v[0], v[1])); g.fill(); };

  // one bank: a terrace of brick houses on a stone quay. side -1 goes left from the river mouth, 1 goes right
  const terrace = (g, k, s, side) => {
    const { w, hy, cx } = s, r = k.rng(side < 0 ? 77 : 41), X = (d) => cx + side * d, P = (d, v) => [X(d), hy - v * sc(d)];
    const quad = (d0, d1, a, b, c) => { g.fillStyle = c; poly(g, [P(d0, a), P(d1, a), P(d1, b), P(d0, b)]); };
    const brick = ["#5b4c49", "#4b4a4a", "#6a5751", "#54504c", "#64605a", "#4d4442", "#6d5d53"], shop = ["#2f4a47", "#38424a", "#4a3a3a", "#2b3d3b", "#55564c"];
    const end = Math.max(cx, w - cx) + 30; let d = HALF + 2, n = 0, last = -1;
    while (d < end) {
      const z = sc(d), bw = (15 + r() * 7) * Math.pow(z, 1.25), d1 = d + bw, H = 25.5 + r() * 7.5, far = 1 - z;
      let bi = Math.floor(r() * brick.length); if (bi === last) bi = (bi + 1) % brick.length; last = bi;
      const air = Math.pow(far, 1.15) * .95, tone = (c) => k.mix(c, "#80928e", air), base = brick[bi];
      // slate roof behind the parapet, and chimneys
      quad(d + bw * .06, d1 - bw * .06, H, H + 2.4, tone("#2e3a3d"));
      for (const f of [.02, .84]) if (r() < .8) { const c0 = d + bw * f, c1 = c0 + bw * .15; quad(c0, c1, H, H + 6.4, tone("#443c3b")); quad(c0 - bw * .015, c1 + bw * .015, H + 5.8, H + 6.6, tone("#6b6660")); for (let i = 0; i < 3; i++) { const e = c0 + bw * (.012 + i * .05); quad(e, e + bw * .028, H + 6.6, H + 8.2, tone("#8a6552")); } }
      // wall, darker upstairs, warm at street level
      const x0 = X(d), x1 = X(d1);
      g.fillStyle = lin(g, 0, hy - H * z, 0, hy + 4 * z, [[0, tone(k ? base : base)], [.55, tone(base)], [1, k.mix(base, "#b8965c", .42 * (1 - air))]]);
      poly(g, [P(d, H), P(d1, H), P(d1, -4), P(d, -4)]);
      // brick courses, a hint
      if (z > .6) { g.globalAlpha = .16; for (let v = 0; v < H - 2; v += 1.5) quad(d, d1, v, v + .4, r() < .5 ? "#1e2020" : "#a08e80"); g.globalAlpha = 1; }
      quad(d, d1, H - 1, H + .5, tone("#8f938b")); quad(d, d1, H - 1.7, H - 1, k.col("#141b1c", .4));   // stone parapet
      quad(side < 0 ? d1 - bw * .035 : d, side < 0 ? d1 : d + bw * .035, -4, H, k.col("#10181a", .4));       // seam between houses
      // sash windows, tall on the first floor and smaller to the top
      const cols = bw / z > 17.5 ? 4 : 3, fl = [[7.6, 5.6], [15, 4.4], [21, 2.9]];
      fl.forEach((f, j) => { if (f[0] + f[1] > H - 2) return; for (let i = 0; i < cols; i++) { const a = d + bw * ((i + .5) / cols - .3 / cols), b = d + bw * ((i + .5) / cols + .3 / cols), on = r() < .085;
        quad(a - bw * .01, b + bw * .01, f[0] - .7, f[0], tone("#a3a59b")); quad(a, b, f[0], f[0] + f[1], on ? k.mix("#f1c878", "#9fae9f", air) : tone("#1d2a2e"));
        if (z > .5) { quad(a, b, f[0] + f[1] * .5 - .18, f[0] + f[1] * .5 + .18, tone(on ? "#8b6b42" : "#8d978f")); quad((a + b) / 2 - bw * .006, (a + b) / 2 + bw * .006, f[0], f[0] + f[1], tone(on ? "#8b6b42" : "#77837d")); if (!on) quad(a, b, f[0] + f[1] * .55, f[0] + f[1] * .92, k.col("#93aca7", .18 + r() * .2)); }
        quad(a - bw * .012, b + bw * .012, f[0] + f[1], f[0] + f[1] + .8, tone("#7d706a")); } });
      // street level: shopfront, or a door under a fanlight
      if (r() < .5) { const c = shop[Math.floor(r() * shop.length)]; quad(d + bw * .05, d1 - bw * .05, -4, 5.2, tone(c)); quad(d + bw * .03, d1 - bw * .03, 4.4, 5.8, tone("#8b8c7f")); quad(d + bw * .12, d + bw * .56, -2, 3.6, r() < .3 ? k.mix("#d9ae66", "#9fae9f", air) : tone("#17211f")); quad(d + bw * .66, d + bw * .86, -4, 3.6, tone("#1a2322")); }
      else { quad(d + bw * .1, d + bw * .34, -4, 4.6, tone("#a8a598")); quad(d + bw * .135, d + bw * .305, -4, 2.4, tone(["#7a3a34", "#2f5a55", "#33465a", "#8a7a3c"][n % 4])); quad(d + bw * .135, d + bw * .305, 2.8, 4.1, k.mix("#f0cc84", "#9fae9f", air)); for (let i = 1; i < cols; i++) { const a = d + bw * ((i + .5) / cols - .25 / cols); quad(a, a + bw * .5 / cols, -1, 3.8, tone("#1d2a2e")); quad(a, a + bw * .5 / cols, 1.3, 1.6, tone("#8d978f")); } }
      d = d1; n++;
    }
    // quay: pavement edge, parapet, stone wall down to the water
    const step = 4;
    for (let a = HALF - 1; a < end; a += step) { const b = a + step + .3, z = sc(a), air = Math.pow(1 - z, 1.15) * .9, t = (c) => k.mix(c, "#80928e", air);
      quad(a, b, -5.6, -4, t("#8c8a7a")); quad(a, b, -6.4, -5.6, t("#aeb0a2")); quad(a, b, -10.5, -6.4, t(["#54615e", "#4c5856", "#5a6662"][Math.floor(r() * 3)])); quad(a, b, -13.2, -10.5, t(["#33423f", "#2c3b38"][Math.floor(r() * 2)])); g.globalAlpha = .4; quad(a, b, -8.6, -8.3, "#27302f"); if (r() < .6) quad(a + r() * 3, a + r() * 3 + .5, -8.4, -6.5, "#27302f"); g.globalAlpha = 1; }
  };
  const bridge = (g, k, s) => {
    const { hy, cx } = s, top = (x) => hy - 5.4 - 3.4 * (1 - Math.pow((x - cx) / HALF, 2)), wl = hy + 4.4, L = cx - HALF - 3, R = cx + HALF + 3;
    g.fillStyle = lin(g, 0, hy - 9, 0, wl, [[0, "#929f99"], [.45, "#76857f"], [1, "#4d5e5a"]]);
    g.beginPath(); g.moveTo(L, wl); for (let x = L; x <= R; x += 2) g.lineTo(x, top(x)); g.lineTo(R, wl);
    const A = [[-30, 11.5, 6.6], [0, 13.6, 8.6], [30, 11.5, 6.6]];
    A.forEach((a) => { g.moveTo(cx + a[0] + a[1], wl); g.ellipse(cx + a[0], wl, a[1], a[2], 0, 0, Math.PI, true); g.closePath(); });
    g.fill("evenodd");
    A.forEach((a) => { g.strokeStyle = "#a9b3aa"; g.lineWidth = .9; g.beginPath(); g.ellipse(cx + a[0], wl, a[1] + .5, a[2] + .5, 0, Math.PI, 0); g.stroke(); g.strokeStyle = "#3a4a48"; g.lineWidth = .8; g.beginPath(); g.ellipse(cx + a[0], wl, a[1] - .4, a[2] - .4, 0, Math.PI, 0); g.stroke(); g.fillStyle = "#bcc4b9"; g.fillRect(cx + a[0] - .7, wl - a[2] - 1.7, 1.4, 1.8); });
    g.lineWidth = .8; g.strokeStyle = "#b7c1b7"; g.beginPath(); for (let x = L; x <= R; x += 2) g.lineTo(x, top(x)); g.stroke();
    g.lineWidth = .5; g.strokeStyle = "#46565399"; g.beginPath(); for (let x = L; x <= R; x += 2) g.lineTo(x, top(x) + 2.5); g.stroke();
    for (const x of [-15, 15]) { g.fillStyle = "#87958f"; poly(g, [[cx + x - 1.7, wl + .6], [cx + x - 1.2, wl - 5], [cx + x + 1.2, wl - 5], [cx + x + 1.7, wl + .6]]); }
  };
  const city = (g, k, s) => {
    const { hy, cx } = s;
    // far roofs, a green dome and a church spire, all pale with distance
    const r = k.rng(9); g.fillStyle = "#83958f"; for (let x = cx - HALF - 14; x < cx + HALF + 14; ) { const b = 4 + r() * 6, h = 5 + r() * 5; g.fillRect(x, hy - h - 4, b + .3, h + 9); if (r() < .5) g.fillRect(x + 1, hy - h - 6, 1.2, 3); x += b; }
    const dx = cx - 25; g.fillStyle = "#6f8781"; g.fillRect(dx - 9, hy - 13, 18, 14); g.fillRect(dx - 6.6, hy - 21, 13.2, 9); g.beginPath(); g.ellipse(dx, hy - 21, 7.4, 7.6, 0, Math.PI, 0); g.fill(); g.fillRect(dx - 1.2, hy - 31, 2.4, 3.6); g.fillStyle = "#93a69e"; for (let i = -3; i <= 3; i++) g.fillRect(dx + i * 1.9 - .3, hy - 19.8, .6, 6.4); g.fillRect(dx - 7.6, hy - 21.6, 15.2, .8); g.globalAlpha = .5; g.beginPath(); g.ellipse(dx + 2.6, hy - 22, 2, 5.4, .2, Math.PI, 0); g.fill(); g.globalAlpha = 1;
    const sx = cx + 29; g.fillStyle = "#738a85"; g.fillRect(sx - 2.6, hy - 20, 5.2, 20); poly(g, [[sx - 2.8, hy - 20], [sx, hy - 35], [sx + 2.8, hy - 20]]);
    g.fillStyle = "#8b9d97"; g.fillRect(cx - HALF - 6, hy - 2.5, 2 * HALF + 12, 4);
    bridge(g, k, s); terrace(g, k, s, -1); terrace(g, k, s, 1);
    // slim iron lamp posts on the far quays and the bridge
    s.lamps.forEach((l) => { g.fillStyle = l.b ? "#3c4b49" : k.mix("#141d1f", "#80928e", (1 - l.z) * .7); g.fillRect(l.x - .5 * l.z, l.y, l.z, l.f - l.y); g.fillRect(l.x - 1.4 * l.z, l.y + 2 * l.z, 2.8 * l.z, .6 * l.z); g.fillRect(l.x - l.z, l.f - 2 * l.z, 2 * l.z, 2 * l.z); });
  };
  const edgeY = (s, x) => { const d = Math.abs(x - s.cx); return d < HALF ? s.hy + 4.4 : s.hy + 13.2 * sc(d); };

  // the near side: a low granite wall along the water, wet paving, lamps, a bench and a bare tree
  const nearLamp = (g, x, f, top) => {
    g.fillStyle = "rgba(5,10,11,.45)"; g.beginPath(); g.ellipse(x, f, 6, 1.3, 0, 0, 7); g.fill();
    g.fillStyle = "#101a1c"; g.fillRect(x - 3, f - 2, 6, 2.2); g.fillRect(x - 2.2, f - 8, 4.4, 6.4); g.fillRect(x - 2.7, f - 9, 5.4, 1.3); poly(g, [[x - 1.5, f - 9], [x - .85, top + 9], [x + .85, top + 9], [x + 1.5, f - 9]]); g.fillRect(x - 1.7, f - 24, 3.4, 1.1); g.fillRect(x - 1.6, top + 14, 3.2, 1);
    g.fillRect(x - 5.4, top + 11.4, 10.8, .8); g.beginPath(); g.arc(x - 5.4, top + 11.8, .9, 0, 7); g.arc(x + 5.4, top + 11.8, .9, 0, 7); g.fill();
    g.fillStyle = "#56706b"; g.fillRect(x - .85, top + 12, .5, f - top - 22); g.fillStyle = "#101a1c"; poly(g, [[x - 2, top + 9.2], [x - 3.4, top], [x + 3.4, top], [x + 2, top + 9.2]]);
    g.fillStyle = "#fff0b8"; poly(g, [[x - 1.5, top + 8.4], [x - 2.7, top + .8], [x - .3, top + .8], [x - .3, top + 8.4]]); poly(g, [[x + 1.5, top + 8.4], [x + 2.7, top + .8], [x + .3, top + .8], [x + .3, top + 8.4]]);
    g.fillStyle = "#101a1c"; poly(g, [[x - 4, top + .3], [x - 1.4, top - 3], [x + 1.4, top - 3], [x + 4, top + .3]]); g.fillRect(x - .5, top - 5.2, 1, 2.4);
  };
  const tree = (g, k, x, f, dir) => {
    const r = k.rng(23), br = (x0, y0, a, l, t, n) => { const x1 = x0 + Math.cos(a) * l, y1 = y0 + Math.sin(a) * l, b = (r() - .5) * l * .3; g.lineWidth = t; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2 + b, (y0 + y1) / 2 - Math.abs(b) * .4, x1, y1); g.stroke(); if (n) { const m = n > 3 ? 3 : 2; for (let i = 0; i < m; i++) br(x1, y1, a + (i - (m - 1) / 2) * (.55 + r() * .3) + (r() - .5) * .3, l * (.62 + r() * .2), t * .62, n - 1); } };
    g.fillStyle = "rgba(5,10,11,.45)"; g.beginPath(); g.ellipse(x, f, 11, 1.8, 0, 0, 7); g.fill();
    g.strokeStyle = "#0f191b"; g.lineCap = "round"; br(x, f, -Math.PI / 2 + dir * .07, 32, 3.6, 5); g.fillStyle = "#0f191b"; g.beginPath(); g.moveTo(x - 4.4, f + .7); g.quadraticCurveTo(x - 1.9, f - .4, x - 1.8, f - 4); g.lineTo(x + 1.6, f - 4); g.quadraticCurveTo(x + 1.9, f - .4, x + 4.6, f + .7); g.fill(); };
  const bench = (g, x, f) => { g.fillStyle = "rgba(5,10,11,.4)"; g.fillRect(x - 15, f - .6, 30, 1.6); g.fillStyle = "#142022"; for (const a of [-11.5, 10.5]) { g.fillRect(x + a, f - 5, 1.2, 5.2); g.fillRect(x + a - .2, f - 12, 1, 8); } g.fillStyle = "#33443f"; for (const y of [-12, -10, -8]) g.fillRect(x - 14, f + y, 28, 1.3); g.fillStyle = "#53665f"; g.fillRect(x - 14.6, f - 5.6, 29.2, 1.2); g.fillStyle = "#1d2b2b"; g.fillRect(x - 14.6, f - 4.4, 29.2, .8); };
  const near = (g, k, s) => {
    const { w, h, wy } = s, r = k.rng(3), py = wy + 9;
    g.fillStyle = lin(g, 0, py, 0, h, [[0, "#57655f"], [.35, "#3f4d4a"], [1, "#121b1d"]]); g.fillRect(0, py - 1, w, h - py + 1);
    // flagstones running to the river mouth
    g.strokeStyle = "rgba(14,24,25,.55)"; g.lineWidth = .6; const rows = [py, py + 3, py + 7, py + 12.4, py + 20]; g.beginPath();
    rows.forEach((y, i) => { g.moveTo(0, y); g.lineTo(w, y); const y2 = rows[i + 1] || h, vy = s.hy - 30; if (i < 4) for (let x = -400 + (i % 2) * 13; x < w + 400; x += 26) { const f = (y - vy) / (py - vy), f2 = (y2 - vy) / (py - vy), X = (q) => s.cx + (x - s.cx) * q; g.moveTo(X(f), y); g.lineTo(X(f2), y2); } }); g.stroke();
    for (let i = 0; i < w * .8; i++) { const v = r(); g.globalAlpha = .05 + r() * .13; g.fillStyle = r() < .6 ? "#a9bcb2" : "#0f1a1b"; g.fillRect(r() * w, py + 1 + v * 21, 2 + r() * 9 * (.5 + v), .5 + v * .6); } g.globalAlpha = 1;
    // lamp light lying on the wet stone
    s.posts.forEach((x) => { g.save(); g.translate(x, py + 7); g.scale(1, .17); k.glow(g, 0, 0, 66, "#f3cc7a", .62); g.restore(); g.save(); g.beginPath(); g.rect(0, py, w, h); g.clip(); g.translate(x, py + 9); g.scale(.09, 1); k.glow(g, 0, 0, 20, "#ffe2a0", .5); g.restore(); });
    // the wall: blocks, a worn coping catching the light
    g.fillStyle = "rgba(8,14,15,.5)"; g.fillRect(0, py - .4, w, 1.6);
    for (let x = -6; x < w; ) { const b = 11 + r() * 9; g.fillStyle = ["#46544f", "#3f4c49", "#4c5a55"][Math.floor(r() * 3)]; g.fillRect(x, wy + 2, b, 4); x += b; g.fillStyle = "#26312f"; g.fillRect(x - .5, wy + 2, .5, 4); }
    for (let x = -12; x < w; ) { const b = 11 + r() * 9; g.fillStyle = ["#3b4845", "#35423f", "#414e4a"][Math.floor(r() * 3)]; g.fillRect(x, wy + 5.7, b, 3.6); x += b; g.fillStyle = "#222d2b"; g.fillRect(x - .5, wy + 5.7, .5, 3.6); }
    g.fillStyle = "#222d2b"; g.fillRect(0, wy + 5.5, w, .4); g.fillStyle = "#75857d"; g.fillRect(0, wy, w, 2.2); g.fillStyle = "#a3b1a6"; g.fillRect(0, wy - .3, w, .7); g.fillStyle = "#28332f"; g.fillRect(0, wy + 2.1, w, .5); for (let x = 9; x < w; x += 23 + r() * 8) { g.fillStyle = "#4a5853"; g.fillRect(x, wy - .2, .5, 2.4); }
    g.save(); g.beginPath(); g.rect(0, wy - .3, w, 9.4); g.clip(); s.posts.forEach((x) => { g.save(); g.translate(x, wy + 3); g.scale(1, .3); k.glow(g, 0, 0, 52, "#f0c574", .42); g.restore(); }); g.restore();
    s.benches.forEach((x) => bench(g, x, py + 3.6)); s.posts.forEach((x) => nearLamp(g, x, py + 3.4, s.lt));
    tree(g, k, w - 13, py + 9, -1); if (w > 600) tree(g, k, 22, py + 10, 1);
  };

  // the walker, seen from the side and facing right, feet at 0,0. ph is a whole stride 0..1, m how much he is walking (0 stands still), rl and rr the lamp light on his back and front
  const walker = (g, ph, m, rl, rr) => {
    const a = ph * Math.PI * 2, bob = Math.abs(Math.cos(a)) * .5 * m, leg = (o, c) => { const sw = Math.sin(a + o) * .42 * m + (o ? .05 : -.05) * (1 - m), lift = Math.max(0, Math.cos(a + o)) * .55 * m, hx = 0, hyy = -12 + bob, kx = hx + Math.sin(sw + lift * .55) * 6, ky = hyy + Math.cos(sw + lift * .55) * 6, fx = kx + Math.sin(sw - lift) * 5.4, fy = Math.min(-.5, ky + Math.cos(sw - lift) * 5.4); g.strokeStyle = c; g.lineCap = "round"; g.lineJoin = "round"; g.lineWidth = 2.1; g.beginPath(); g.moveTo(hx, hyy); g.lineTo(kx, ky); g.lineTo(fx, fy); g.stroke(); g.lineWidth = 1.5; g.beginPath(); g.moveTo(fx - .4, fy); g.lineTo(fx + 1.9, fy + .05); g.stroke(); };
    leg(Math.PI, "#0d1517"); leg(0, "#131d20"); const sway = Math.sin(a * 2) * .5 * m; g.translate(0, bob);
    g.fillStyle = "#1c292c"; g.beginPath(); g.moveTo(-1.6, -22.6); g.quadraticCurveTo(-3.4, -21.6, -3.3, -17); g.quadraticCurveTo(-3.4, -11, -4.4 - sway, -6.4); g.quadraticCurveTo(-.4, -5.4, 3.6 + sway * .6, -6.8); g.quadraticCurveTo(3, -12, 2.9, -17); g.quadraticCurveTo(3, -21.4, 1.4, -22.6); g.fill();
    g.strokeStyle = "#101a1c"; g.lineWidth = .5; g.beginPath(); g.moveTo(-.9, -12); g.lineTo(-1.4 - sway * .5, -6.2); g.stroke();
    g.strokeStyle = "#26363a"; g.lineWidth = 2; g.beginPath(); g.moveTo(-.3, -20.6); g.quadraticCurveTo(-1.6, -17, -.6, -14.6); g.lineTo(1.7, -12.9); g.stroke();
    g.strokeStyle = "#d8b36c"; g.lineWidth = .55;
    if (rr > .01) { g.globalAlpha = rr; g.beginPath(); g.moveTo(1.7, -22.3); g.quadraticCurveTo(3.1, -21, 3, -17); g.quadraticCurveTo(3.1, -12, 3.6 + sway * .6, -7); g.stroke(); }
    if (rl > .01) { g.globalAlpha = rl; g.beginPath(); g.moveTo(-1.8, -22.2); g.quadraticCurveTo(-3.3, -21.4, -3.2, -17); g.quadraticCurveTo(-3.3, -11, -4.2 - sway, -6.7); g.stroke(); } g.globalAlpha = 1;
    g.fillStyle = "#5f8a80"; g.beginPath(); g.ellipse(0, -22.7, 2, 1.15, 0, 0, 7); g.fill(); g.fillStyle = "#1a2325"; g.beginPath(); g.ellipse(.25, -25.4, 1.95, 2.35, 0, 0, 7); g.fill(); g.strokeStyle = "#d8b36c"; g.lineWidth = .45; if (rr > .01) { g.globalAlpha = rr; g.beginPath(); g.arc(.3, -25.4, 1.95, -1.1, .7); g.stroke(); } if (rl > .01) { g.globalAlpha = rl; g.beginPath(); g.arc(.2, -25.4, 1.95, 2.4, 4.2); g.stroke(); } g.globalAlpha = 1;
  };

  // seamless strip of mist: thin and torn at the top, thick below, soft at the bottom
  const TW = 460, TH = 100;
  const mist = (k, q, seed, lo, hi) => make(TW, TH, q, (g) => {
    const r = k.rng(seed), puff = (x, y, rx, ry, c, a) => { for (const o of [-TW, 0, TW]) if (x + o + rx > 0 && x + o - rx < TW) { g.save(); g.translate(x + o, y); g.scale(1, ry / rx); k.glow(g, 0, 0, rx, c, a, false); g.restore(); } };
    for (let i = 0; i < 46; i++) { const x = r() * TW, v = r(); puff(x, 34 + v * 40, 40 + r() * 46, 11 + r() * 9, k.mix(lo, hi, .3) && (r() < .6 ? lo : hi), .55); }
    for (let i = 0; i < 40; i++) { const x = r() * TW, y = 14 + r() * r() * 34 + Math.sin(x / TW * Math.PI * 4 + seed) * 6; puff(x, y, 16 + r() * 40, 3 + r() * 5, hi, .4); }
    g.globalCompositeOperation = "destination-out"; g.fillStyle = lin(g, 0, 60, 0, TH, [[0, "rgba(0,0,0,0)"], [1, "#000"]]); g.fillRect(0, 60, TW, 40); g.fillStyle = lin(g, 0, 0, 0, 14, [[0, "#000"], [1, "rgba(0,0,0,0)"]]); g.fillRect(0, 0, TW, 14); });

  const get = (W, H, u, k) => {
    if (S && S.W === W && S.H === H && S.u === u) return S;
    const w = W / u, h = H / u, hy = h - 74, wy = h - 31, cx = Math.round(w * (w > 600 ? .495 : .66)), s = { W, H, u, w, h, hy, wy, cx, lt: h - 88 }; S = s;
    const q = u > 1.2 ? 2.7 : 3, r = k.rng(12);
    s.wx = w * (w > 600 ? .335 : .27); s.posts = []; const gap = w > 600 ? 205 : 230, p0 = s.wx + 27; for (let x = p0 - gap * 3; x < w + 20; x += gap) if (x > 40 && x < w - 40) s.posts.push(x);
    s.benches = [p0 + 78]; if (w > 600) s.benches.push(p0 + 78 + 2 * gap, p0 - 104);
    s.lamps = []; for (const d of [-22, 0, 22]) { const y = hy - 5.4 - 3.4 * (1 - d * d / HALF / HALF); s.lamps.push({ x: cx + d, y: y - 6, f: y, z: .5, b: 1 }); }
    for (const side of [-1, 1]) for (let d = HALF + 7; d < w; ) { const z = sc(d), x = cx + side * d; if (x > -20 && x < w + 20) s.lamps.push({ x, y: hy - 10 * z, f: hy + 4.6 * z, z }); d += 50 * z; }
    s.lamps.forEach((l) => { l.e = edgeY(s, l.x); l.o = r() * 9; });
    s.city = make(w, hy + 20, q, (g) => city(g, k, s)); s.near = make(w, h - s.lt + 40, q, (g) => { g.translate(0, 40 - s.lt); near(g, k, s); });
    s.fog = [mist(k, u, 4, "#8ba09a", "#b9c8c1"), mist(k, u, 15, "#9cb0a9", "#cfdad2"), mist(k, u, 28, "#a9bab2", "#dfe7df")];
    s.man = make(24, 32, 4.5, () => {});   // one small canvas the walker is redrawn on, so that he fades as one piece
    // the same city and quay as flat shapes in haze: what is left of them late in the song
    const flat = (c, y, hh, st) => make(w, hh, 1.2 * u, (g) => { g.drawImage(c, 0, 0, w, hh); g.globalCompositeOperation = "source-atop"; g.fillStyle = lin(g, 0, 0, 0, hh, st); g.fillRect(0, 0, w, hh); });
    s.cityF = flat(s.city, 0, hy + 20, [[0, "#5f7a76"], [(hy - 26) / (hy + 20), "#5f7a76"], [1, "#8ba39a"]]);
    { const g = s.cityF.getContext("2d"), wl = hy + 4.4; for (const a of [[-30, 11.1, 6.2], [0, 13.2, 8.2], [30, 11.1, 6.2]]) { g.fillStyle = "#cbd7c9"; g.beginPath(); g.ellipse(cx + a[0], wl, a[1], a[2], 0, Math.PI, 0); g.fill(); g.strokeStyle = "#56706b"; g.lineWidth = .7; g.beginPath(); g.ellipse(cx + a[0], wl, a[1], a[2], 0, Math.PI, 0); g.stroke(); } }
    s.nearF = flat(s.near, 0, h - s.lt + 40, [[0, "#6f8a84"], [.6, "#7d968e"], [1, "#6d877f"]]);
    const gl = (c, a) => make(64, 64, 2, (g) => k.glow(g, 32, 32, 32, c, a, false));
    s.gold = gl("#f7cf80", .85); s.pale = gl("#e8efe6", .8); s.core = gl("#fff3c8", 1);
    return s;
  };

  SC["disappear"] = { cd: "radiohead-kid-a", song: /^how to disappear/i,
    back(g, W, H, u, k) {
      const s = get(W, H, u, k), { w, h, hy, cx } = s, r = k.rng(6); g.scale(u, u);
      k.sky(g, w, h, [[0, "#1a2528"], [(hy - 48) / h, "#31434a"], [(hy - 26) / h, "#526a6b"], [(hy - 8) / h, "#8a9f98"], [hy / h, "#a4b5a9"], [1, "#a4b5a9"]]);
      // long flat clouds, lit from behind the bridge where day will come
      for (let i = 0; i < 26 + w / 14; i++) { const x = r() * w, y = hy - 22 - r() * 46; g.save(); g.translate(x, y); g.scale(1, .075 + r() * .05); k.glow(g, 0, 0, 34 + r() * 60, r() < .5 ? "#8ea39f" : "#22323a", .34, false); g.restore(); }
      g.save(); g.translate(cx, hy - 5); g.scale(1.7, .62); k.glow(g, 0, 0, 82, "#e9e7c4", .5); g.restore();
      g.drawImage(s.city, 0, 0, w, hy + 20);
      // water, then the city upside down in it, column by column from each point of the quay
      g.fillStyle = lin(g, 0, hy + 4, 0, h, [[0, "#93a79c"], [.18, "#6d8a82"], [.42, "#43625d"], [1, "#1f3534"]]); g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w + 2; x += 2) g.lineTo(x, edgeY(s, x)); g.lineTo(w + 2, h); g.fill();
      const q = s.city.width / w; g.save(); g.scale(1, -1); g.globalAlpha = .42; for (let x = 0; x < w; x += 2) { const e = edgeY(s, x), z = Math.abs(x - cx) < HALF ? .55 : sc(Math.abs(x - cx)), up = Math.min(e, 46 * z), j = Math.sin(x * 1.7) * .6; g.drawImage(s.city, x * q, (e - up) * q, 2 * q, up * q, x, -e - up * .72 - j, 2.05, up * .72 + j); } g.restore();
      g.save(); g.beginPath(); g.rect(0, hy + 4.4, w, h); g.clip(); g.translate(cx, hy + 5); g.scale(.62, .5); k.glow(g, 0, 0, 80, "#e6e8cc", .42); g.restore();
      g.fillStyle = "rgba(20,34,34,.55)"; for (let x = 0; x < w; x += 2) { const d = Math.abs(x - cx); if (d > HALF) g.fillRect(x, edgeY(s, x) - .2, 2.05, 1.1); }
      for (let i = 0; i < w * 1.5; i++) { const x = r() * w, v = Math.pow(r(), 1.3), e = edgeY(s, x) + 1, y = e + v * (s.wy - e), z = .35 + (y - hy) / 40; g.globalAlpha = .07 + r() * .2; g.fillStyle = r() < .5 ? "#b9cbbd" : "#1d3533"; g.fillRect(x, y, (3 + r() * 13) * z, .35 + z * .35); } g.globalAlpha = 1;
    },
    move(g, W, H, u, k, t, p) {
      const s = get(W, H, u, k), { w, h, hy, wy, cx } = s, E = (a, b) => k.ease((p - a) / (b - a)), cl = (x) => k.cl(x, 0, 1), sin = Math.sin; g.save(); g.scale(u, u); const dpx = g.getTransform().a || 2 * u;
      const eF = E(0, .82), eR = E(.08, .85), eV = E(.42, .94), eN = E(.5, 1);
      const spr = (c, x, y, rw, rh, a) => { if (a > .003) { g.globalAlpha = cl(a); g.drawImage(c, x - rw, y - rh, rw * 2, rh * 2); } };
      const strip = (c, top, hh, v, a) => { if (a <= .003) return; g.globalAlpha = cl(a); const n = Math.round(TW * dpx) / dpx; let x = Math.round(((t * v) % n) * dpx) / dpx; if (x > 0) x -= n; for (; x < w; x += n) g.drawImage(c, x, top, n, hh); };
      // the day behind the mist
      if (eV > 0) { g.globalAlpha = cl(eV * .74); g.fillStyle = lin(g, 0, 0, 0, h, [[0, "rgba(60,78,80,.6)"], [(hy - 46) / h, "rgba(104,126,124,.86)"], [(hy - 14) / h, "rgba(168,186,177,.95)"], [(hy + 8) / h, "rgba(194,206,194,.97)"], [(hy + 17) / h, "rgba(176,193,182,.8)"], [(hy + 34) / h, "rgba(118,147,138,.62)"], [1, "rgba(80,110,104,.5)"]]); g.fillRect(0, 0, w, h); }
      // first the bridge and the far streets go
      spr(s.pale, cx, hy - 5, 95 + eF * 75, 17 + eF * 24, eF * .74); spr(s.pale, cx + sin(t * .07) * 14, hy - 1, 62 + eF * 30, 9 + eF * 10, .1 + eF * .5);
      strip(s.fog[0], hy + 5 - eR * 58, 66 + eR * 34, 1.5, .3 + eR * .42);
      // bridge arches, dome and roofs stay on as pale shapes
      if (eV > 0) { g.globalAlpha = cl(eV * .54); g.drawImage(s.cityF, 0, 0, w, hy + 20); }
      // far lamps: small and sharp in clear air, wide and soft in mist
      const soft = E(.05, .9);
      s.lamps.forEach((l, i) => { const keep = l.b ? 1 - .35 * E(.3, .7) : i % 2 ? 1 - .35 * E(.6, .92) : 1, br = (.94 + .06 * sin(t * .9 + l.o)) * keep, R = (7 + soft * 13) * (.35 + l.z * .65); spr(s.gold, l.x, l.y - .6, R, R, (.62 + soft * .16) * br); spr(s.core, l.x, l.y - .6, (2.1 + soft * 2.6) * l.z, (2.3 + soft * 2.6) * l.z, br * (1 - soft * .3)); l.br = br; });
      // mist climbs off the water in front of the houses
      strip(s.fog[1], hy + 8 - eR * 48, 34 + eR * 48, -2.3, .34 + E(.15, .75) * .34 - eV * .22);
      // slow water: long broken lamp reflections, then pale ripples sliding down the river
      s.lamps.forEach((l) => { const y0 = l.e + .8, L = (wy - y0) * (l.b ? .3 : .55 + l.z * .4), n = l.b ? 5 : 11; spr(s.gold, l.x, y0 + L * .42, 3.6 * l.z + 1.4, L * .6, l.br * (.5 + eV * .3)); g.fillStyle = "#ffe3a0"; for (let i = 0; i < n; i++) { const f = i / n, a = .5 + .5 * sin(t * (.8 + f * .5) + i * 2.3 + l.o), ww = (1 + f * 3.4) * (.45 + a * .7) * (.4 + l.z * .6); g.globalAlpha = cl(l.br * (1 - f * .8) * (.3 + a * .5) * (1 - soft * .1)); g.fillRect(l.x - ww / 2 + sin(t * .7 + i * 1.7 + l.o) * (.3 + f * 1.8), y0 + f * L, ww, .55 + f * .35); } });
      const M = Math.round(w / 8.5); for (let i = 0; i < M; i++) { const a = (i * .618034) % 1, v = (i * .414214 + .07) % 1, z = .3 + v * .9, x = ((a * (w + 60) - t * (1.2 + z * 3.2)) % (w + 60) + w + 60) % (w + 60) - 30, y = edgeY(s, x) + 3 + v * (wy - edgeY(s, x) - 5), sh = .5 + .5 * sin(t * .55 + i * 2.1); g.globalAlpha = cl((.08 + sh * .24) * (.8 - eV * .2) * cl((x + 30) / 30) * cl((w + 30 - x) / 30)); if (i % 3 === 0) g.globalAlpha *= 1 - eV * .85; g.fillStyle = i % 3 ? "#dfebe0" : "#183230"; g.fillRect(x, y, (8 + a * 18) * z, .4 + z * .45); }
      // the near quay, last to go
      g.globalAlpha = 1; g.drawImage(s.near, 0, s.lt - 40, w, h - s.lt + 40); if (eN > 0) { g.globalAlpha = eN * .38; g.drawImage(s.nearF, 0, s.lt - 40, w, h - s.lt + 40); }
      s.posts.forEach((x, i) => { const b = .95 + .05 * sin(t * 1.1 + i * 2), y = s.lt + 4.6; spr(s.gold, x, y, 27 + soft * 14, 27 + soft * 14, (.5 + soft * .1) * b); spr(s.core, x, y, 6 + soft * 4, 7 + soft * 4, .85 * b); });
      // the walker: one slow walk along the quay with the song, a rest under the lamp, one past the bench, then on into the mist for good
      const sol = 1 - E(.47, .555);
      if (sol > .004) {
        const L = s.wx + 27, go = (a, b) => { const z = cl((p - a) / (b - a)), R = .1, I = (v) => R * (v * v * v - v * v * v * v / 2); return [(z < R ? I(z / R) : z > 1 - R ? 1 - R - I((1 - z) / R) : z - R / 2) / (1 - R), k.ease(z / R) * k.ease((1 - z) / R)]; };
        const a = go(-.02, .07), b = go(.2, .3), c = go(.46, .56), x = L - 128 + a[0] * 116 + b[0] * 130 + c[0] * 110, m = a[1] + b[1] + c[1], fy = wy + 18;
        let n = s.posts[0]; s.posts.forEach((v) => { if (Math.abs(v - x) < Math.abs(n - x)) n = v; }); const side = cl((x - n) / 24 * .5 + .5), near = Math.exp(-Math.abs(x - n) / 62), hz = E(.26, .55), rim = near * (1 - hz * .6), away = side * 2 - 1;
        g.globalAlpha = cl(.42 * sol); g.fillStyle = "#060c0d"; g.beginPath(); g.ellipse(x, fy + .2, 6.5, 1.1, 0, 0, 7); g.fill(); g.globalAlpha = cl(.3 * sol * near); g.beginPath(); g.ellipse(x + away * 8, fy + 1.2, 11, 1.2, away * .08, 0, 7); g.fill();
        const v = s.man.getContext("2d"); v.setTransform(4.5, 0, 0, 4.5, 0, 0); v.globalAlpha = 1; v.globalCompositeOperation = "source-over"; v.clearRect(0, 0, 24, 32); v.save(); v.translate(12, 30); walker(v, ((x - L) / 10.4 % 1 + 1) % 1, m, rim * side, rim * (1 - side)); v.restore();
        if (hz > 0) { v.globalCompositeOperation = "source-atop"; v.globalAlpha = hz * .55; v.fillStyle = "#6b827b"; v.fillRect(0, 0, 24, 32); }
        g.globalAlpha = cl(sol); g.drawImage(s.man, x - 12, fy - 30, 24, 32);
      }
      // and the last mist passes in front of everything
      strip(s.fog[2], wy - 6 - eN * 34, 44 + eN * 32, 3.4, .1 + E(.2, .95) * .36);
      g.globalAlpha = 1; g.restore();
    } };
}
