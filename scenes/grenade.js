// Original drawing; no cover art, logos, characters or lyrics.
{
  let memo = {}, soft;
  const TAU = 6.2832, GX = .31, TX = .855;
  const geo = (W, H, u, k) => {
    const id = W + "_" + H; if (memo[id]) return memo[id];
    const r = k.rng(48), Y = (x) => { const s = x / W; return H - (33 + 28 * (s - .05 * Math.sin(s * TAU))) * u; };
    const gx = W * GX, gw = (u > 1.2 ? 62 : 44) * u, tx = W * TX, tw = 27 * u, hs = [], ws = [], ls = [];
    const row = (a, b, dir) => { const n = Math.max(1, Math.round((b - a) / (33 * u))); let x = a; for (let i = 0; i < n; i++) { const w = i == n - 1 ? b - x : (b - a) / n * (.84 + r() * .32), d = Math.abs(x + w / 2 - gx) / u; hs.push({ x, w, h: (d < 48 ? 29 : 37 + r() * 9) * u, k: Math.floor(r() * 3), c: r(), d, s: r() }); x += w; } };
    row(-9 * u, gx - gw / 2); row(gx + gw / 2, tx - tw / 2); hs.push({ x: tx - tw / 2, w: tw, h: 53 * u, k: 3, c: .5, d: 200, s: .5 }); row(tx + tw / 2, W + 12 * u);
    hs.forEach((b) => { b.y = Y(b.x + b.w / 2); b.top = b.y - b.h; const n = Math.max(2, Math.round(b.w / (9.5 * u))); b.n = n; b.dr = Math.floor(b.s * n);
      for (let f = 0; b.top + (5 + f * 12.5) * u < b.y - 19 * u; f++) for (let i = 0; i < n; i++) if (b.k != 3 || f > 0) ws.push({ x: b.x + b.w * (i + .5) / n - 2 * u, y: b.top + (5 + f * 12.5) * u, on: r() < .55 ? r() * .5 - .22 : 9, off: .5 + r() * .5, c: r() }); });
    for (let x = tx - 24.5 * u - 49 * u * Math.floor((tx - 28 * u) / (49 * u)); x < W; x += 49 * u) ls.push({ x, y: Y(x) + 3 * u });
    const st = []; for (let i = 0; i < W / u / 7; i++) { const q = { x: r() * W, y: H - (82 + r() * 42) * u, f: r() }; if (!hs.some((h) => q.x > h.x - u && q.x < h.x + h.w + u && q.y > h.top - 16 * u)) st.push(q); }
    return memo[id] = { Y, gx, gw, tx, tw, hs, ws, ls, st, hw: { x: tx, y: Y(tx) - 41 * u } };
  };
  const blob = () => { if (soft) return soft; soft = {}; for (const [n, c] of [["amber", "255,188,104"], ["smoke", "176,150,186"]]) { const s = document.createElement("canvas"); s.width = s.height = 96; const g = s.getContext("2d"), q = g.createRadialGradient(48, 48, 0, 48, 48, 48); q.addColorStop(0, "rgba(" + c + ",1)"); q.addColorStop(.3, "rgba(" + c + ",.42)"); q.addColorStop(.65, "rgba(" + c + ",.11)"); q.addColorStop(1, "rgba(" + c + ",0)"); g.fillStyle = q; g.fillRect(0, 0, 96, 96); soft[n] = s; } return soft; };
  const poly = (g, a) => { g.beginPath(); for (let i = 0; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.closePath(); g.fill(); };
  const lean = (x, G, W, u) => Math.max(-1, Math.min(1, (x - G.gx) / (W * .4))) * 30 * u;   // shadows run away from the dusk in the gap

  SC["grenade"] = { cd: "bruno-mars-doo-wops-hooligans", song: /^grenade/i,
    back(g, W, H, u, k) {
      const G = geo(W, H, u, k), { Y, gx, gw, hs, ws, ls, hw } = G, r = k.rng(7), R = (x, y, w, h) => g.fillRect(x, y, w, h);
      k.sky(g, W, H, [[0, "#0f1434"], [.36, "#252450"], [.52, "#5c3a6c"], [.64, "#b25c78"], [.76, "#f0a070"], [1, "#f0a070"]]);
      k.glow(g, gx, H - 44 * u, 150 * u, "#ffb066", .75);
      for (let i = 0; i < W / u / 26; i++) { const x = r() * W, y = H - (72 + r() * 38) * u, w = (22 + r() * 40) * u; g.fillStyle = k.mix("#7a4a78", "#f3a184", 1 - Math.abs(x - gx) / W * 2, .3); g.beginPath(); g.ellipse(x, y, w, (.7 + r() * 1.3) * u, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(x + w * .3, y + 2 * u, w * .55, .8 * u, 0, 0, TAU); g.fill(); }
      // far city, two layers of air
      [["#b9647a", 58, 9], ["#7d4870", 47, 10]].forEach(([c, h, v], l) => { g.fillStyle = c; for (let x = -9 * u; x < W;) { const w = (6 + r() * 11) * u, t = H - (h + r() * v + 14 * x / W) * u, q = r(); R(x, t, w + .6, H - t); if (q < .3) poly(g, [x, t, x + w / 2, t - 5 * u, x + w, t]); else if (q < .4) { R(x + w / 2 - 1.5 * u, t - 7 * u, 3 * u, 8 * u); poly(g, [x + w / 2 - 2 * u, t - 7 * u, x + w / 2, t - 15 * u, x + w / 2 + 2 * u, t - 7 * u]); } else if (q < .6) R(x + w * .3, t - 3 * u, 1.4 * u, 3 * u); x += w; } g.fillStyle = "rgba(255,196,130,.5)"; for (let i = 0; l && i < W / u / 7; i++) R(r() * W, H - (30 + r() * 18) * u, u, 1.2 * u); });
      k.glow(g, gx, H - 40 * u, 60 * u, "#ffc07c", .3);
      // houses
      hs.forEach((b) => { const { x, w, y, top } = b, near = k.cl(1 - b.d / 130, 0, 1), left = x + w / 2 > gx, wall = k.mix(b.c < .5 ? "#3b2f5c" : "#30305c", "#7c4866", near * .55 + b.s * .12), roof = k.mix("#1e1b3c", "#4a2c4c", near * .5), base = Math.max(Y(x), Y(x + w)) + 3 * u;
        g.fillStyle = roof; const cx = x + w * (b.s < .5 ? .22 : .74); if (b.k != 3) { R(cx, top - 13 * u, 4 * u, 13 * u); R(cx - .6 * u, top - 13.6 * u, 5.2 * u, 1.4 * u); R(cx + .5 * u, top - 15.4 * u, 1.2 * u, 2 * u); R(cx + 2.4 * u, top - 15.4 * u, 1.2 * u, 2 * u); }
        if (b.k == 0) poly(g, [x - u, top, x + 4 * u, top - 8 * u, x + w - 4 * u, top - 8 * u, x + w + u, top]); else if (b.k == 1) R(x - .6 * u, top - 3 * u, w + 1.2 * u, 3.4 * u); else poly(g, [x - u, top, x + w / 2, top - (b.k == 3 ? 17 : 10) * u, x + w + u, top]);
        if (b.k == 0) { g.fillStyle = wall; for (const q of [.32, .68]) { const a = x + w * q; poly(g, [a - 3 * u, top - u, a - 3 * u, top - 5 * u, a, top - 7.6 * u, a + 3 * u, top - 5 * u, a + 3 * u, top - u]); g.fillStyle = "#1c1938"; R(a - 1.3 * u, top - 4.6 * u, 2.6 * u, 3.4 * u); g.fillStyle = wall; } }
        const q = g.createLinearGradient(0, top, 0, base); q.addColorStop(0, wall); q.addColorStop(.55, wall); q.addColorStop(1, k.mix("#6b4a72", "#b56d78", near)); g.fillStyle = q; R(x, top, w + .5, base - top);
        g.fillStyle = k.col("#f7b28c", .16); R(x, top, w, .8 * u); R(x, y - 15.5 * u, w, .7 * u);
        g.fillStyle = k.col("#ffb884", .16 + near * .5); R(left ? x : x + w - .9 * u, top, .9 * u, base - top); g.fillStyle = "rgba(14,11,34,.34)"; R(left ? x + w - 1.6 * u : x, top, 1.6 * u, base - top);
        for (let i = 0; i < b.n; i++) { const a = x + w * (i + .5) / b.n, yy = Y(a); g.fillStyle = "#211b3c"; if (i == b.dr) { R(a - 2.3 * u, yy - 9 * u, 4.6 * u, 12 * u); g.beginPath(); g.arc(a, yy - 9 * u, 2.3 * u, 0, TAU); g.fill(); g.fillStyle = k.col("#f7b28c", .3); R(a - 3 * u, yy + 1.6 * u, 6 * u, u); } else { R(a - 2.2 * u, yy - 9.5 * u, 4.4 * u, 6.5 * u); if (b.c > .55) { g.fillStyle = k.mix("#7a3850", "#b8586a", near); poly(g, [a - 3 * u, yy - 10.5 * u, a + 3 * u, yy - 10.5 * u, a + 4 * u, yy - 7.5 * u, a - 4 * u, yy - 7.5 * u]); } } }
      });
      ws.forEach((q) => { g.fillStyle = "#1d1a3a"; R(q.x, q.y, 4 * u, 6.6 * u); g.fillStyle = "rgba(247,178,140,.26)"; R(q.x - .6 * u, q.y + 6.6 * u, 5.2 * u, .8 * u); g.fillStyle = "rgba(240,160,130,.13)"; R(q.x, q.y, 4 * u, 2 * u); });
      g.fillStyle = "#17142f"; R(hw.x - 4 * u, hw.y - 3 * u, 8 * u, 10 * u); g.beginPath(); g.arc(hw.x, hw.y - 3 * u, 4 * u, 0, TAU); g.fill();
      // street
      const band = (a, b, c) => { g.fillStyle = c; g.beginPath(); for (let x = 0; x <= W + 8; x += 8) g.lineTo(x, Y(x) + a * u); for (let x = W + 8; x >= -8; x -= 8) g.lineTo(x, Y(x) + b * u); g.fill(); };
      let q = g.createLinearGradient(0, 0, W, 0); q.addColorStop(0, "#6a4a72"); q.addColorStop(GX, "#d68a80"); q.addColorStop(.62, "#6e4c76"); q.addColorStop(1, "#4a3a66"); band(0, 80, q);
      for (let i = 0; i < 9; i++) band(8 + i * i * .34, 80, "rgba(26,20,52,.13)");
      band(4, 4.9, "rgba(24,18,46,.55)"); band(3.3, 4, "rgba(255,206,164,.4)");
      for (let j = 0; j < 9; j++) { const d = 6.5 + j * 1.5 + j * j * .16; for (let x = (j % 2) * 3 * u; x < W; x += (5 + j * .5) * u) { g.fillStyle = r() < .5 ? k.col("#ffd0b0", .05 + r() * .13) : k.col("#1a1434", .1 + r() * .16); R(x + r() * u, Y(x) + d * u, (2.6 + j * .25) * u, (.6 + j * .05) * u); } }
      g.save(); g.translate(gx, Y(gx) + 9 * u); g.scale(1, .2); k.glow(g, 0, 0, gw * 1.5, "#ffbf86", .5); g.restore();
      ls.forEach((l) => { const d = lean(l.x, G, W, u); g.fillStyle = "rgba(24,16,48,.3)"; poly(g, [l.x - u, l.y, l.x + u, l.y, l.x + d * 1.3 + 1.6 * u, l.y + 15 * u, l.x + d * 1.3 - 1.6 * u, l.y + 15 * u]);
        g.fillStyle = "#17122c"; R(l.x - .7 * u, l.y - 25 * u, 1.4 * u, 25 * u); R(l.x - 1.7 * u, l.y - 3.5 * u, 3.4 * u, 3.8 * u); R(l.x - 1.2 * u, l.y - 17 * u, 2.4 * u, u); poly(g, [l.x - 1.6 * u, l.y - 25 * u, l.x - 2.6 * u, l.y - 30 * u, l.x + 2.6 * u, l.y - 30 * u, l.x + 1.6 * u, l.y - 25 * u]); poly(g, [l.x - 3.2 * u, l.y - 30 * u, l.x, l.y - 33 * u, l.x + 3.2 * u, l.y - 30 * u]); });
      // near garden wall, dark
      band(27, 90, "#120e26"); band(26, 28, "#2a1f42"); band(26, 26.6, "rgba(255,190,150,.3)");
      for (let x = 0; x < W; x += 4.6 * u) { const y = Y(x) + 26.5 * u, big = Math.round(x / u / 4.6) % 9 == 0; g.fillStyle = "#120e26"; R(x - (big ? .9 : .3) * u, y - (big ? 9 : 7) * u, (big ? 1.8 : .6) * u, 10 * u); if (big) { g.beginPath(); g.arc(x, y - 9.8 * u, 1.4 * u, 0, TAU); g.fill(); } else poly(g, [x - .8 * u, y - 6.6 * u, x, y - 8.6 * u, x + .8 * u, y - 6.6 * u]); }
      band(20.6, 21.3, "#120e26");
      for (let i = 0; i < W / u * 2.4; i++) { const x = r() * W, c = Math.sin(x / u / 34 + 1) + .6 * Math.sin(x / u / 11 + 2) - .55; if (c < 0) continue; const h = r(); g.fillStyle = h > .8 ? "#3a2847" : "#150f2a"; g.beginPath(); g.ellipse(x, Y(x) + (28 - h * c * 11) * u, 1.5 * u, .8 * u, r() * 3, 0, TAU); g.fill(); }
    },
    move(g, W, H, u, k, t, p) {
      const G = geo(W, H, u, k), { Y, gx, ws, ls, hs, st: stars, hw } = G, B = blob(), R = (x, y, w, h) => g.fillRect(x, y, w, h), A = (a) => { g.globalAlpha = k.cl(a, 0, 1); }, puff = (s, x, y, a, b, o) => { if (o > .004) { A(o); g.drawImage(B[s], x - a, y - b, a * 2, b * 2); } };
      let q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, k.col("#080a24", .75 * p)); q.addColorStop(.6, k.col("#0e0e30", .6 * p)); q.addColorStop(1, k.col("#0c0b26", .42 * p)); g.save(); g.fillStyle = q; R(0, 0, W, H);
      const walk = k.cl(p / .9, 0, 1), rest = k.ease((p - .9) / .02), pull = 1 - rest, x0 = 42 * u, xe = hw.x + 3 * u;
      // steps are counted from the ground covered, so a planted foot never slides; he heaves once per step and the piano follows at rope length
      const N = Math.round((xe - x0) / u / (1.6 + W / u / 330)), S = (xe - x0) / N, n = Math.min(N - 1, Math.floor(walk * N)), f = walk * N - n, heave = Math.sin(f * TAU), mx = x0 + (n + f - .1 * heave) * S, px = mx - 25 * u;
      g.fillStyle = "#e9e2ff"; for (const q of stars) { const a = (p * 1.5 - q.f) * .8 * (.75 + .25 * Math.sin(t * (1 + q.f) + q.f * 40)); if (a > 0) { A(a); R(q.x, q.y, .9 * u, .9 * u); } }
      hs.forEach((h, i) => { if (h.k == 3 || i % 3 == 2) return; const cx = h.x + h.w * (h.s < .5 ? .22 : .74) + 2 * u; for (let j = 0; j < 7; j++) { const f = (t * .06 + j / 7 + h.s) % 1; puff("smoke", cx - f * f * 26 * u, h.top - (15 + f * 13 + Math.sin(f * 7 + t * .5) * f) * u, (2.6 + f * 9) * u, (3 + f * 3.5) * u, .34 * Math.sin(Math.sqrt(f) * 3.1416)); } });
      // windows
      ws.forEach((w) => { const a = k.cl((p - w.on) * 60, 0, 1) * k.cl((w.off - p) * 60, 0, 1); if (!a) return; A(a * .92); g.fillStyle = w.c < .6 ? "#ffbe6e" : "#f59a5e"; R(w.x + .4 * u, w.y + .4 * u, 1.4 * u, 5.8 * u); R(w.x + 2.2 * u, w.y + .4 * u, 1.4 * u, 5.8 * u); });
      const hi = 1 - k.ease((p - .93) / .012), br = .93 + .07 * Math.sin(t * 1.3); puff("amber", hw.x, hw.y, 32 * u, 28 * u, hi * br * .62); puff("amber", hw.x + 2 * u, Y(hw.x) + 9 * u, 30 * u, 11 * u, hi * k.ease((p - .72) / .16) * .75); puff("amber", hw.x, Y(hw.x) - 6 * u, 15 * u, 17 * u, hi * k.ease((p - .72) / .16) * .45);
      if (hi > 0) { A(hi); g.fillStyle = "#ffe2a0"; g.beginPath(); g.arc(hw.x, hw.y - 2.8 * u, 3.1 * u, 3.1416, TAU); g.lineTo(hw.x + 3.1 * u, hw.y + 6 * u); g.lineTo(hw.x - 3.1 * u, hw.y + 6 * u); g.fill(); g.fillStyle = "#f2a254"; const s = Math.sin(t * .8) * .3 * u; poly(g, [hw.x - 3.1 * u, hw.y - 3 * u, hw.x - 1.2 * u, hw.y - 3 * u, hw.x - 1.9 * u + s, hw.y + 6 * u, hw.x - 3.1 * u, hw.y + 6 * u]); poly(g, [hw.x + 3.1 * u, hw.y - 3 * u, hw.x + 1.2 * u, hw.y - 3 * u, hw.x + 1.9 * u + s, hw.y + 6 * u, hw.x + 3.1 * u, hw.y + 6 * u]); g.fillStyle = "#3a2440"; R(hw.x - .4 * u, hw.y - 6 * u, .8 * u, 12 * u); }
      A(1); g.fillStyle = "#17122c"; R(hw.x - 5.5 * u, hw.y + 7 * u, 11 * u, 1.2 * u); for (let i = 0; i < 7; i++) R(hw.x + (-5 + i * 1.6) * u, hw.y + 3.6 * u, .5 * u, 3.6 * u); R(hw.x - 5.3 * u, hw.y + 3.2 * u, 10.6 * u, .7 * u);
      // lamps wake as he passes
      ls.forEach((l, i) => { const a = k.ease((mx - l.x + u) / (4 * u)) * (.95 + .05 * Math.sin(t * 2.1 + i * 2)); if (a <= 0) return; const y = l.y - 27.5 * u; puff("amber", l.x, y, 31 * u, 29 * u, a * .6); puff("amber", l.x, l.y + 6 * u, 34 * u, 8 * u, a * .62); A(a); g.fillStyle = "#fff0c4"; poly(g, [l.x - 1.2 * u, l.y - 25.4 * u, l.x - 2 * u, l.y - 29.6 * u, l.x + 2 * u, l.y - 29.6 * u, l.x + 1.2 * u, l.y - 25.4 * u]); });
      // leaves blown downhill, against him
      for (let i = 0; i < W / u / 60; i++) { const f = (i * .618 + t * (.012 + (i % 3) * .004) * 390 * u / W) % 1, x = W * (1.04 - f * 1.08), hop = Math.abs(Math.sin(t * 1.4 + i * 2)); A(.75); g.fillStyle = i % 2 ? "#d9825c" : "#a4566a"; g.beginPath(); g.ellipse(x, Y(x) + (10 + (i * 5) % 13 - hop * 5) * u, 1.3 * u, .6 * u, t * 2 + i, 0, TAU); g.fill(); }
      // piano, rope, man
      const D = 9.5 * u, py = Y(px) + D, my = Y(mx) + D, an = Math.atan2(my - py, mx - px), sh = lean(px, G, W, u), dark = "#0f0b20", side = k.cl((gx - mx) / (24 * u), -1, 1), night = k.ease((p - .15) / .6);
      A(.5 - p * .12); g.fillStyle = "#150e2c"; poly(g, [px - 8.5 * u, py, px + 8.5 * u, py, px + 9.5 * u + sh, py + 12 * u, px - 7.5 * u + sh, py + 12 * u]); poly(g, [mx - 2 * u, my, mx + 2 * u, my, mx + 2.5 * u + sh, my + 12 * u, mx - 1.5 * u + sh, my + 12 * u]); A(.6); g.beginPath(); g.ellipse(px, py + .3 * u, 10 * u, 1.5 * u, an, 0, TAU); g.fill();
      puff("amber", mx - 5 * u, my - 7 * u, 27 * u, 15 * u, night * .4);   // lit air behind them, so the dark shapes read at night
      A(1); g.save(); g.translate(px, py); g.rotate(an + heave * .01 * pull);
      g.fillStyle = dark; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * 6.6 * u, -.9 * u, 1.1 * u, 0, TAU); g.fill(); } g.fillStyle = k.mix("#2b1830", "#4a2838", night); R(-8 * u, -14 * u, 16 * u, 12.4 * u); g.fillStyle = k.mix("#3d2138", "#6b3a40", night); R(-6.8 * u, -12.6 * u, 6.2 * u, 4.2 * u); R(.6 * u, -12.6 * u, 6.2 * u, 4.2 * u); R(-6.6 * u, -4.9 * u, 13.2 * u, 2.4 * u); g.fillStyle = dark; R(-8.8 * u, -15 * u, 17.6 * u, 1.4 * u); R(-9 * u, -6.3 * u, 18 * u, 1.3 * u); R(-8.6 * u, -5.4 * u, 1.3 * u, 4 * u); R(7.3 * u, -5.4 * u, 1.3 * u, 4 * u);
      g.fillStyle = "#f3dfc6"; R(-7.4 * u, -7.7 * u, 14.8 * u, 1.5 * u); g.fillStyle = dark; for (let i = 0; i < 14; i++) if (i % 7 != 2 && i % 7 != 6) R((-6.7 + i * 1.04) * u, -7.7 * u, .5 * u, .9 * u);
      g.fillStyle = "#ffd09a"; A(.8 + night * .2); R(-8.8 * u, -15.1 * u, 17.6 * u, (.5 + night * .25) * u); R(-9 * u, -6.4 * u, 18 * u, .35 * u); for (const s of [-1, 1]) { A(Math.max(0, s * side) * .9); R(s < 0 ? -8.1 * u : 7.4 * u, -13.6 * u, .7 * u, 7.2 * u); R(s < 0 ? -8.7 * u : 8 * u, -5 * u, .6 * u, 3.6 * u); } A(1); g.restore();
      const L = .5 * pull, hipX = mx - 1.5 * u * pull, hipY = my - (6 + .25 * Math.cos(f * TAU) * pull) * u, sx = hipX + Math.sin(L) * 6 * u, sy = hipY - Math.cos(L) * 6 * u, fl = Math.sin(t * 3) * .5 * u;
      g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = "#f0c598"; g.lineWidth = .8 * u; const ex = px + 8 * u, ey = py - 9 * u + (my - py) * .3; g.beginPath(); g.moveTo(ex, ey); g.quadraticCurveTo((ex + sx) / 2, (ey + sy) / 2 + (.2 + rest * 10) * u, sx + rest * u, sy + (.6 + rest * 4) * u); g.stroke();
      const feet = [0, 1].map((s) => { const plant = n % 2 == s, at = plant ? n + .5 : n - .5 + 2 * k.ease(f), up = plant ? 0 : Math.sin(f * 3.1416) * 1.1 * u, fx = (x0 + at * S - 2.2 * u) * pull + (mx + (s ? .9 : -.9) * u) * rest; return [fx, Y(fx) + D - .6 * u - up, up]; });
      const man = (c) => {
        g.strokeStyle = g.fillStyle = c; g.lineWidth = 1.7 * u; for (const [fx, fy, up] of feet) { g.beginPath(); g.moveTo(hipX, hipY); g.lineTo((hipX + fx) / 2 + (.9 * pull) * u + up * .6, (hipY + fy) / 2); g.lineTo(fx, fy); g.lineTo(fx + 1.1 * u, fy); g.stroke(); }
        poly(g, [sx - 1.7 * u, sy + .1 * u, sx + 1.6 * u, sy + .3 * u, hipX + 1.7 * u, hipY + u, hipX - 2.4 * u - fl * pull, hipY + 1.8 * u]);
        g.lineWidth = 1.4 * u; g.beginPath(); g.moveTo(sx + .3 * u, sy + u); g.lineTo(sx + (2.4 * pull + .9) * u, sy + (2.8 + rest) * u); g.lineTo(sx + (1 + pull) * u, sy + (.9 + rest * 4.4) * u); g.stroke();
        g.beginPath(); g.arc(sx + (1.3 * pull + .1) * u, sy - 2 * u, 1.75 * u, 0, TAU); g.fill(); };
      g.save(); g.translate(side * .65 * u, -.5 * u); man(k.mix("#e8a27c", "#ffd296", night)); g.restore(); man(dark);   // the same shape twice: the lit one peeks out as a rim
      g.restore();
    } };
}
