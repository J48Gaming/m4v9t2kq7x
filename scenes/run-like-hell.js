// Original drawing; no cover art, logos, characters or lyrics.
{
  // lengths are in units of u. The runner stays put, the world rushes by. BPM 117: one lamp every four beats, one full stride a beat.
  let S = null, CL = null;
  const BPM = 117, P = 204, V = P / (240 / BPM), LH = 64;
  const make = (w, h, q, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * q)); c.height = Math.max(1, Math.round(h * q)); const g = c.getContext("2d"); g.scale(q, q); f(g); return c; };
  const lin = (g, x0, y0, x1, y1, st) => { const e = g.createLinearGradient(x0, y0, x1, y1); st.forEach((v) => e.addColorStop(Math.max(0, Math.min(1, v[0])), v[1])); return e; };
  // a strip that loops every per units: f draws one period from x 0, repeated until it covers w + per
  const strip = (s, per, y, hh, q, f, over) => { const cw = s.w + per + 4; return { per, y, w: cw, h: hh, c: make(cw, hh, q, (g) => { g.translate(0, -y); for (let i = -1; i * per < cw; i++) { g.save(); g.translate(i * per, 0); f(g); g.restore(); } if (over) { g.globalCompositeOperation = "source-atop"; over(g, cw); } }) }; };
  const roll = (g, L, x, dy) => { const a = ((x % L.per) + L.per) % L.per, z = L.c.width / L.w, v = L.w - L.per; g.drawImage(L.c, a * z, 0, v * z, L.c.height, 0, L.y + (dy || 0), v, L.h); };

  /* ---------- town ---------- */
  const ROOF = [];
  const farTown = (g, k, D) => { ROOF.length = 0; const r = k.rng(12); g.fillStyle = "#000"; for (let x = 0; x < 560;) { const bw = 9 + r() * 20, bh = 16 + r() * 20 + 16 * Math.pow(Math.sin(x * .0112), 4), y = D - bh; g.fillRect(x, y, bw + 1, bh + 60); const m = r(); ROOF.push([x + bw * .5, y - D, m >= .62]);
      if (m < .2) { g.fillRect(x + bw * .3, y - 5, bw * .4, 6); g.fillRect(x + bw * .48, y - 14, .8, 10); } else if (m < .36) { g.beginPath(); g.moveTo(x, y + .3); g.lineTo(x + bw / 2, y - 8); g.lineTo(x + bw, y + .3); g.fill(); } else if (m < .5) { g.beginPath(); g.moveTo(x + 2, y - 24); g.lineTo(x + 5, y - 24); g.lineTo(x + 6, y + 1); g.lineTo(x + 1, y + 1); g.fill(); } else if (m < .62) { g.beginPath(); g.ellipse(x + bw / 2, y, bw * .42, 6, 0, Math.PI, 0); g.fill(); g.fillRect(x + bw / 2 - .5, y - 9, 1, 5); }
      x += bw + (r() < .2 ? 3 : 0); } };
  const tower = (g, x, y) => { g.fillRect(x - 5, y - 13, 10, 9); g.beginPath(); g.moveTo(x - 6, y - 13); g.lineTo(x, y - 17.5); g.lineTo(x + 6, y - 13); g.fill(); [-4.4, 0, 3.6].forEach((d) => g.fillRect(x + d, y - 5, .9, 6)); };
  const midTown = (g, k, D, win) => { const r = k.rng(44); for (let x = 0; x < 620;) { const bw = 20 + r() * 26, bh = 13 + r() * 17, y = D - bh, m = r(), n = r(), ws = Math.floor((bw - 5) / 4.4);
      if (!win) { g.fillStyle = "#000"; g.fillRect(x, y, bw + .6, bh + 60); if (m < .3) tower(g, x + bw * .5, y); else if (m < .62) { for (let i = 0; i < 3; i++) { const a = x + i * bw / 3; g.beginPath(); g.moveTo(a, y + .3); g.lineTo(a, y - 5); g.lineTo(a + bw / 3, y + .3); g.fill(); } } else { g.fillRect(x + 3, y - 4, 4, 5); g.fillRect(x + bw - 9, y - 7, 2.6, 8); g.fillRect(x + bw - 5, y - 6, 2.6, 7); } }
      for (let j = 0; j < 9; j++) for (let i = 0; i < ws; i++) { const a = r(), b = r(); if (win && a < .3) { g.fillStyle = b < .2 ? "#dfe9ee" : b < .6 ? "#ffb25a" : "#c9702a"; g.globalAlpha = .35 + b * .55; g.fillRect(x + 3.4 + i * 4.4, y + 4 + j * 5.4, 1.9, 2.7); g.globalAlpha = 1; } }
      x += bw + (n < .25 ? 5 : 0); } };
  const nearTown = (g, k, D, h) => { const r = k.rng(7); for (let x = 0; x < 700;) { const bw = 44 + r() * 36, y = D + 6 - r() * 13, rf = 9 + r() * 6;
      g.fillStyle = "#17100f"; g.fillRect(x, y, bw + .5, h - y + 4); g.fillStyle = "#0f0b0d"; g.beginPath(); g.moveTo(x - 2, y + .5); g.lineTo(x + 8, y - rf); g.lineTo(x + bw - 8, y - rf); g.lineTo(x + bw + 2, y + .5); g.fill(); g.fillStyle = "#6e3c1d"; g.fillRect(x + 8, y - rf, bw - 16, .7);
      const cx = x + 12 + r() * (bw - 30); g.fillStyle = "#0f0b0d"; g.fillRect(cx, y - rf - 8, 7, 12); g.fillRect(cx - .8, y - rf - 8.4, 8.6, 1.4); g.fillRect(cx + 1, y - rf - 11, 1.8, 3); g.fillRect(cx + 4.2, y - rf - 11, 1.8, 3);
      for (let j = 0; j < 5; j++) for (let i = 0; i < Math.floor((bw - 8) / 9); i++) { const a = r(), b = r(), X = x + 6 + i * 9, Y = y + 6 + j * 11.5; g.fillStyle = a < .36 ? (b < .16 ? "#d5e3ea" : b < .6 ? "#e98f3a" : "#9c5522") : "#231817"; g.fillRect(X, Y, 4, 6.2); g.fillStyle = "#17100f"; g.fillRect(X + 1.7, Y, .6, 6.2); g.fillRect(X, Y + 2.7, 4, .5); }
      x += bw + 6; } };

  /* ---------- open country ---------- */
  const wave = (x, per, a, b, c) => Math.sin(x / per * 6.2832 * a[0] + a[1]) * a[2] + Math.sin(x / per * 6.2832 * b[0] + b[1]) * b[2] + Math.sin(x / per * 6.2832 * c[0] + c[1]) * c[2];
  const land = (g, per, y, h, a, b, c) => { g.beginPath(); g.moveTo(-1, h + 4); for (let x = -1; x <= per + 2; x += 3) g.lineTo(x, y + wave(x, per, a, b, c)); g.lineTo(per + 2, h + 4); g.fill(); };
  const tree = (g, x, y, s, r, hi) => { const c = g.fillStyle; g.fillRect(x - .5 * s, y - 5 * s, s, 6 * s); const B = []; for (let i = 0; i < 15; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 4.4 * s; B.push([x + Math.cos(a) * d * 1.05, y - 9 * s + Math.sin(a) * d, (1.1 + r() * 1.2) * s]); } B.push([x, y - 9 * s, 3.4 * s]); B.forEach((b) => { g.beginPath(); g.arc(b[0], b[1], b[2], 0, 7); g.fill(); }); g.fillStyle = hi; B.forEach((b) => { if (b[2] < 2.4 * s && b[0] > x - s) { g.beginPath(); g.ellipse(b[0] + b[2] * .4, b[1] - b[2] * .5, b[2] * .38, b[2] * .17, .7, 0, 7); g.fill(); } }); g.fillStyle = c; };
  const midLand = (g, k, D, h) => { const r = k.rng(21), W = [[2, 1, 4], [3, 0, 2.4], [5, 2, 1]], Y = (x) => D - 21 + wave(x, 620, ...W); g.fillStyle = lin(g, 0, D - 20, 0, D + 34, [[0, "#38536a"], [.5, "#263d50"], [1, "#182a39"]]); land(g, 620, D - 21, h, ...W);
      g.lineWidth = .8; for (let i = 0; i < 26; i++) { const x = r() * 620, y = Y(x) + 5 + r() * 20; g.strokeStyle = i % 2 ? "rgba(142,172,190,.32)" : "rgba(14,28,40,.5)"; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 24, y - 3, x + 52, y + 2); g.stroke(); }
      for (let i = 0; i < 40; i++) { const x = r() * 612 + 4, z = r(); g.fillStyle = "#1c2f3f"; tree(g, x, Y(x) + 1 + z * 5, .45 + z * .4, r, "rgba(150,182,200,.5)"); }
      [130, 455].forEach((x, i) => { const y = Y(x) + 5; g.fillStyle = "#15222e"; g.fillRect(x - 8, y - 6, 16, 7); g.beginPath(); g.moveTo(x - 10, y - 5.6); g.lineTo(x - 6, y - 12); g.lineTo(x + 6, y - 12); g.lineTo(x + 10, y - 5.6); g.fill(); g.fillRect(x + 2.5, y - 15, 2.4, 5); g.fillStyle = "#93afc0"; g.beginPath(); g.moveTo(x + 6, y - 12); g.lineTo(x + 10, y - 5.6); g.lineTo(x + 9, y - 5.6); g.lineTo(x + 5, y - 12); g.fill(); g.fillStyle = "#ffbf6a"; g.fillRect(x - 4.5, y - 4, 2.2, 2.6); if (i) g.fillRect(x + 2, y - 4, 2.2, 2.6); }); };
  const nearLand = (g, k, D, h) => { const r = k.rng(3), W = [[2, 0, 4], [3, 2, 3], [7, 1, 1]]; g.fillStyle = lin(g, 0, D - 8, 0, h, [[0, "#1f3443"], [.5, "#152631"], [1, "#0e1b24"]]); land(g, 700, D + 2, h, ...W);
      for (let i = 0; i < 13; i++) { const x = 14 + i * 53 + r() * 24, s = 1.3 + r() * .85; g.fillStyle = "#11202b"; tree(g, x, D + 4 + wave(x, 700, ...W), s, r, "rgba(134,168,188,.42)"); }
      for (let i = 0; i < 70; i++) { const x = r() * 700, y = D + 12 + r() * (h - D - 12); g.fillStyle = "rgba(120,155,175,.16)"; g.fillRect(x, y, 6 + r() * 18, .7); }
      // a stream with the moon in it, bushes on both banks
      const cy = (x) => D + 41 + wave(x, 700, [2, 1, 2.6], [5, 2, 1.2], [3, 0, 1]); g.fillStyle = lin(g, 0, D + 34, 0, D + 52, [[0, "#6f93a8"], [1, "#3c5a6e"]]); g.beginPath(); for (let x = -1; x <= 702; x += 4) g.lineTo(x, cy(x) - 4); for (let x = 702; x >= -1; x -= 4) g.lineTo(x, cy(x) + 4 + Math.sin(x * .0359) * 1.2); g.fill();
      for (let i = 0; i < 150; i++) { const x = r() * 690, y = cy(x) - 3 + r() * 6; g.fillStyle = r() < .6 ? "rgba(214,232,240,.6)" : "rgba(24,44,58,.45)"; g.fillRect(x, y, 2 + r() * 8, .6); }
      for (let i = 0; i < 52; i++) { const x = r() * 690 + 5, up = r() < .5, s = .6 + r() * .6; g.fillStyle = up ? "#1a2e3b" : "#0d1a23"; tree(g, x, up ? cy(x) - 3.4 : cy(x) + 12, up ? s * .8 : s * 1.2, r, up ? "rgba(140,174,194,.4)" : "rgba(110,146,168,.4)"); } };
  const blades = (g, r, n, x0, x1, Y, len, cols) => { for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), l = len * (.4 + r() * .8), b = (r() - .75) * l * .8, y = Y(x) + 1.5; g.fillStyle = cols[Math.floor(r() * cols.length)]; g.beginPath(); g.moveTo(x - .6, y); g.quadraticCurveTo(x, y - l * .6, x + b, y - l); g.quadraticCurveTo(x + .9, y - l * .5, x + .7, y); g.fill(); } };
  const bank = (g, k, D, h) => { const r = k.rng(17), W = [[1, 0, 1.6], [3, 1, 1.4], [5, 4, .6]], Y = (x) => D + 13 + wave(x, 408, ...W); g.fillStyle = lin(g, 0, D + 8, 0, h, [[0, "#2f4a52"], [.35, "#1d333c"], [1, "#0b161d"]]); land(g, 408, D + 13, h + 60, ...W); blades(g, r, 420, 0, 408, Y, 5, ["#2b454d", "#3c5a62", "#6f929c", "#22383f"]);
      for (let i = 0; i < 7; i++) { const y0 = 5 + i * 6.5; blades(g, r, 110, 0, 408, (x) => Y(x) + y0, 5 + i * .5, ["#1a2e36", "#264048", "#101e26"].concat(i < 4 ? ["#48676f"] : [])); }
      for (let i = 0; i < 48; i++) { const x = r() * 404 + 2, d = Math.pow(r(), 1.4) * 32, y = Y(x) + 1 + d; g.fillStyle = r() < .75 ? "#dbe8ec" : "#f0b070"; g.globalAlpha = .85 - d * .015; g.beginPath(); g.arc(x, y, .7 + d * .016, 0, 7); g.fill(); } g.globalAlpha = 1; };

  /* ---------- viaduct: a pier under every lamp at x 0, P, 2P ... ---------- */
  const viaduct = (g, k, D, h, c) => { const A = P / 3, R = 25, cr = D + 20, sp = cr + R, hole = (x, dx) => { g.moveTo(x - R + dx, h + 8); g.lineTo(x - R + dx, sp); g.arc(x + dx, sp, R, Math.PI, 0); g.lineTo(x + R + dx, h + 8); g.closePath(); };
      const r = k.rng(9);
      for (let i = 0; i < 3; i++) { const x = A * (i + .5); g.save(); g.beginPath(); hole(x, 0); g.clip(); g.fillStyle = c.in; g.beginPath(); g.rect(x - R, cr - 2, R * 2, h); hole(x, 5.5); g.fill("evenodd"); g.strokeStyle = c.line; g.lineWidth = .5; for (let y = sp; y < h; y += 4) { g.beginPath(); g.moveTo(x - R, y); g.lineTo(x - R + 5.5, y - .8); g.stroke(); } g.restore(); }
      g.save(); g.beginPath(); g.rect(-.3, D + 9, P + .6, h); for (let i = 0; i < 3; i++) hole(A * (i + .5), 0); g.fillStyle = c.face; g.fill("evenodd"); g.clip("evenodd");
      for (let j = 0, y = D + 15; y < h; y += 2.6, j++) { g.fillStyle = c.line; g.fillRect(0, y, P, .45); for (let x = (j % 2) * 3; x < P; x += 6) { const q = r(); if (q < .3) { g.fillStyle = q < .16 ? c.b1 : c.b2; g.fillRect(x, y + .45, 5.5, 2.15); } g.fillStyle = c.line; g.fillRect(x - .25, y, .45, 2.6); } }
      g.restore();
      for (let i = 0; i < 3; i++) { const x = A * (i + .5); for (let n = 0; n <= 20; n++) { const a = Math.PI + n / 20 * Math.PI; g.save(); g.translate(x, sp); g.rotate(a); g.fillStyle = n % 2 ? c.v1 : c.v2; g.fillRect(R, -1.75, 4.4, 3.3); g.restore(); } }
      for (let i = 0; i < 4; i++) { const x = A * i, pw = A / 2 - R; g.fillStyle = c.v1; g.fillRect(x - pw - .8, sp - 1, pw * 2 + 1.6, 2.4); g.fillStyle = c.lip; g.fillRect(x - pw - .8, sp - 1.3, pw * 2 + 1.6, .6); }
      // cornice, road, far parapet
      g.fillStyle = c.cor; g.fillRect(-.3, D + 8, P + .6, 5); g.fillStyle = c.line; g.fillRect(-.3, D + 13, P + .6, 1.2); for (let x = 1; x < P; x += 6.8) { g.fillStyle = c.v1; g.fillRect(x, D + 13, 2.6, 2.4); } g.fillStyle = c.lip; g.fillRect(-.3, D + 7.6, P + .6, 1.1);
      g.fillStyle = lin(g, 0, D - 4, 0, D + 8, [[0, c.road0], [1, c.road]]); g.fillRect(-.3, D - 4, P + .6, 11.8); for (let i = 0; i < 70; i++) { g.fillStyle = r() < .5 ? c.line : c.lip; g.globalAlpha = .1 + r() * .22; g.fillRect(r() * (P - 12), D - 3 + r() * 10, 3 + r() * 9, .5); } g.globalAlpha = 1;
      g.fillStyle = c.par; g.fillRect(-.3, D - 11, P + .6, 7.4); g.fillStyle = c.line; g.fillRect(-.3, D - 7.2, P + .6, .45); for (let x = 2; x < P; x += 6.8) { g.fillRect(x, D - 9.6, .45, 2.4); g.fillRect(x + 3.4, D - 7, .45, 3.2); } g.fillRect(-.3, D - 4.2, P + .6, 1); g.fillStyle = c.lip; g.fillRect(-.3, D - 12, P + .6, 1.6); };
  const DARK = { in: "#0c0709", face: "#1f1413", line: "#0e0809", b1: "#2a1a17", b2: "#170f10", v1: "#2c1b17", v2: "#211412", cor: "#2a1a16", lip: "#4a2e20", road0: "#1c1316", road: "#2a1d1c", par: "#241715" };
  const WARM = { in: "#6b3416", face: "#93471d", line: "#54260f", b1: "#b05a26", b2: "#7b3a18", v1: "#c46a2c", v2: "#a45222", cor: "#c56c2c", lip: "#ffc77c", road0: "#c4742f", road: "#e08c3e", par: "#a95523" };
  const COOL = { in: "#101a24", face: "#2b3a48", line: "#17232e", b1: "#364856", b2: "#22303d", v1: "#465b6a", v2: "#364a58", cor: "#465c6b", lip: "#b4cad6", road0: "#4d6575", road: "#6f8999", par: "#30424f" };
  const SOFT = { in: "#3c2c24", face: "#5f4634", line: "#33261f", b1: "#745742", b2: "#50392c", v1: "#83664e", v2: "#6f543f", cor: "#87694f", lip: "#ecd3a8", road0: "#8b7258", road: "#b3946c", par: "#6d533f" };
  const post = (g, x, D, c, hi) => { g.strokeStyle = c; g.lineCap = "round"; g.lineWidth = 1.9; g.beginPath(); g.moveTo(x, D - 5); g.lineTo(x, D - LH + 9); g.quadraticCurveTo(x, D - LH, x + 9, D - LH); g.lineTo(x + 13, D - LH); g.stroke(); g.fillStyle = c; g.fillRect(x - 2.4, D - 15, 4.8, 11); g.fillRect(x - 1.7, D - 27, 3.4, 13); g.fillRect(x - 2.2, D - 28, 4.4, 1.3); g.beginPath(); g.moveTo(x + 9, D - LH - 1.6); g.lineTo(x + 18, D - LH - 1.6); g.lineTo(x + 20.5, D - LH + 2.2); g.lineTo(x + 7.5, D - LH + 2.2); g.fill(); g.strokeStyle = hi; g.lineWidth = .55; g.beginPath(); g.moveTo(x + .8, D - 28); g.lineTo(x + .8, D - LH + 10); g.stroke(); g.fillStyle = hi; g.fillRect(x + 1.7, D - 14, .6, 9); };

  /* ---------- sky ---------- */
  // wind-torn cloud, one tile of 900 that loops, lit from below or from the moon
  const cloud = (k, hh, seed, thr) => { const N = 900, r = k.rng(seed), T = Array.from({ length: 4096 }, () => r());
      const F = new Float32Array(N * (hh + 6)); const row = new Float32Array(152);
      [[90, 10, 20, 0, .5], [36, 25, 10, 9, .27], [15, 60, 5, 21, .15], [6, 150, 2.5, 40, .08]].forEach((o) => { for (let y = 0; y < hh + 6; y++) { const Y = y / o[2] + o[3], yi = Math.floor(Y), fy = Y - yi, b = fy * fy * (3 - 2 * fy), m = o[1]; for (let i = 0; i <= m; i++) { const q = i % m; row[i] = (T[(q + yi * 157) & 4095] * (1 - b) + T[(q + (yi + 1) * 157) & 4095] * b) * o[4]; } let sx = (y * 1.1) % N; for (let x = 0, z = y * N; x < N; x++, z++) { const X = sx / o[0], xi = X | 0, fx = X - xi, a = fx * fx * (3 - 2 * fx); F[z] += row[xi] + (row[xi + 1] - row[xi]) * a; if (++sx >= N) sx -= N; } } });
      return [[[22, 16, 20], [66, 36, 26], [186, 98, 42]], [[36, 52, 70], [92, 118, 138], [205, 222, 230]]].map((C, w) => { const c = document.createElement("canvas"); c.width = N; c.height = hh; const g = c.getContext("2d"), I = g.createImageData(N, hh), d = I.data; for (let y = 0; y < hh; y++) { const ed = Math.min(1, (hh - y) / 26); for (let x = 0; x < N; x++) { const f = F[y * N + x] - (1 - ed) * .16, dn = f - F[(y + 5) * N + x] * 1, a = k.cl((f - thr) * 16, 0, 1); if (a <= 0) continue; const l = k.cl((w ? -dn * .3 : dn) * 7 + .28 + (thr + .06 - f) * 4 + (w ? .15 : y / hh * .3), 0, 1) * 2, m = l < 1 ? 0 : 1, e = l - m, o = (y * N + x) * 4; for (let i = 0; i < 3; i++) d[o + i] = C[m][i] + (C[m + 1][i] - C[m][i]) * e; d[o + 3] = a * 225; } } g.putImageData(I, 0, 0); return c; }); };

  // ankle path of one leg over a stride: [phase, x, y, foot pitch]. Phase 0 to .3 the shoe is planted and goes back exactly as fast as the road
  const SC1 = 1.1, SV = P / 4 / SC1, GK = [[0, 6.4, -1, -.12], [.1, 6.4 - SV * .1, -1, 0], [.2, 6.4 - SV * .2, -1.3, .22], [.3, 6.4 - SV * .3, -3.1, .85], [.4, -9.6, -6.9, 1.35], [.5, -7.4, -10, 1.5], [.62, -.8, -9, 1], [.74, 5.4, -6.7, .35], [.86, 8.9, -4.3, -.1], [.95, 8.2, -2, -.2]];
  const foot = (f) => { f -= Math.floor(f); const n = GK.length; let i = n - 1; while (GK[i][0] > f) i--; const at = (j) => { const c = Math.floor(j / n), q = GK[j - c * n]; return [q[0] + c, q[1], q[2], q[3]]; }, a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2), l = c[0] - b[0], x = (f - b[0]) / l, x2 = x * x, x3 = x2 * x; return [1, 2, 3].map((m) => (2 * x3 - 3 * x2 + 1) * b[m] + (x3 - 2 * x2 + x) * l * (c[m] - a[m]) / (c[0] - a[0]) + (3 * x2 - 2 * x3) * c[m] + (x3 - x2) * l * (d[m] - b[m]) / (d[0] - b[0])); };

  /* ---------- the runner, feet at 0,0, about 30 high ---------- */
  const runner = (g, ph, t, c) => {
    const f0 = ph / 6.283185307, hip = -12.9 + .8 * Math.cos((f0 - .15) * 12.566370614), limb = (pts, w, col, w2) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(pts[0], pts[1]); g.lineTo(pts[2], pts[3]); if (w2) { g.stroke(); g.lineWidth = w2; g.beginPath(); g.moveTo(pts[2], pts[3]); } g.lineTo(pts[4], pts[5]); g.stroke(); };
    g.lineCap = g.lineJoin = "round";
    const leg = (f, ox, col, sh) => { const q = foot(f), hy = hip + .4; let dx = q[0] - ox, dy = q[1] - hy; const T = 6.95, d = Math.min(Math.hypot(dx, dy), T * 2 - .02), a = Math.atan2(dx, dy), b = Math.acos(d / 2 / T), kx = ox + Math.sin(a + b) * T, ky = hy + Math.cos(a + b) * T, fx = ox + Math.sin(a) * d, fy = hy + Math.cos(a) * d; limb([ox, hy, kx, ky, fx, fy - .3], 3.1, col, 2.2); g.strokeStyle = sh; g.lineWidth = 1.7; g.beginPath(); g.moveTo(fx - .5 * Math.cos(q[2]), fy + .1 - .5 * Math.sin(q[2])); g.lineTo(fx + Math.cos(q[2]) * 2.4, fy + .1 + Math.sin(q[2]) * 2.4); g.stroke(); };
    const sx = 3.4, sy = hip - 9.4, arm = (q, col, hd) => { const sw = Math.cos(q - 5.4664), a = -.15 + .95 * sw, b = a + 1.6 + .25 * sw, ex = sx - .4 + Math.sin(a) * 4.8, ey = sy + 1.2 + Math.cos(a) * 4.8, hx = ex + Math.sin(b) * 4.4, hy = ey + Math.cos(b) * 4.4; limb([sx - .4, sy + 1.2, ex, ey, hx, hy], 2, col); g.fillStyle = hd; g.beginPath(); g.arc(hx, hy, 1.05, 0, 7); g.fill(); };
    arm(ph, c.shB, c.skB); leg(f0 + .5, .5, c.legB, c.shoe);
    leg(f0, -.2, c.leg, c.shoe);
    // shirt with a tail that snaps in the wind
    const f1 = Math.sin(t * 17) * 1.1, f2 = Math.sin(t * 17 - 1.4) * 1.7;
    g.fillStyle = c.shirt; g.beginPath(); g.moveTo(sx + 1.6, sy - .8); g.quadraticCurveTo(sx + 2.9, sy + 3, 2.3, hip + 1); g.lineTo(-1.6, hip + 1.4); g.quadraticCurveTo(-4, hip + .4 + f1, -7, hip + f2 - .4); g.quadraticCurveTo(-4, hip - 2.4 + f1 * .5, -1.8, hip - 3); g.quadraticCurveTo(-.9, sy + 1.6, sx - 2.2, sy - 1); g.closePath(); g.fill();
    if (c.shade) { g.fillStyle = c.shade; g.beginPath(); g.moveTo(sx - 1.4, sy); g.quadraticCurveTo(-.2, sy + 5, -.4, hip + 1.2); g.lineTo(-1.6, hip + 1.4); g.quadraticCurveTo(-4, hip + .4 + f1, -7, hip + f2 - .4); g.quadraticCurveTo(-4, hip - 2.4 + f1 * .5, -1.8, hip - 3); g.quadraticCurveTo(-.9, sy + 1.6, sx - 2.2, sy - 1); g.fill(); }
    arm(ph + Math.PI, c.shirt, c.skin);
    g.strokeStyle = c.skin; g.lineWidth = 1.7; g.beginPath(); g.moveTo(sx + .2, sy); g.lineTo(sx + 1.2, sy - 2.4); g.stroke(); g.fillStyle = c.skin; g.beginPath(); g.ellipse(sx + 1.9, sy - 4.2, 2.3, 2.7, .15, 0, 7); g.fill(); g.fillStyle = c.hair; g.beginPath(); g.moveTo(sx + 4, sy - 5.9); g.quadraticCurveTo(sx + 2.8, sy - 7.9, sx + .8, sy - 7.3); g.quadraticCurveTo(sx - 1.2, sy - 6.9, sx - 1.5, sy - 5 + f1 * .3); g.quadraticCurveTo(sx - 1.9, sy - 3.8 + f1 * .4, sx - 2.7, sy - 3.1 + f1 * .5); g.quadraticCurveTo(sx - .6, sy - 2, sx + .7, sy - 2.6); g.quadraticCurveTo(sx + .9, sy - 5, sx + 4, sy - 5.9); g.fill(); };
  const flat = (c) => ({ shB: c, skB: c, legB: c, shoe: c, leg: c, shirt: c, skin: c, hair: c });

  const build = (W, H, u, k) => {
    const w = W / u, h = H / u, D = Math.round(h - 57), Q = (W > 700 ? 1.45 : 2) * u, key = W + "," + H + "," + u; if (S && S.key === key) return S; const s = S = { key, w, h, D };
    const dots = (g, cw, cs) => { const q = k.rng(61); for (let i = 0; i < cw * .5; i++) { g.fillStyle = cs[i % cs.length]; g.globalAlpha = .3 + q() * .6; g.fillRect(Math.floor(q() * cw / 2.4) * 2.4, D - 44 + Math.floor(q() * 14) * 3.2, 1, 1.4); } g.globalAlpha = 1; };
    s.town0 = strip(s, 560, D - 74, 100, (W > 700 ? 1 : 1.5) * u, (g) => farTown(g, k, D), (g, cw) => { g.fillStyle = lin(g, 0, D - 60, 0, D, [[0, "#4b2a20"], [.45, "#74401f"], [1, "#b8682a"]]); g.fillRect(0, D - 80, cw, 120); dots(g, cw, ["#ffb866", "#f0954a", "#ffd9a0"]); });
    s.town0c = strip(s, 560, D - 74, 100, (W > 700 ? 1 : 1.5) * u, (g) => farTown(g, k, D), (g, cw) => { g.fillStyle = lin(g, 0, D - 60, 0, D, [[0, "#263a4c"], [.5, "#3a4d5c"], [1, "#7d7468"]]); g.fillRect(0, D - 80, cw, 120); dots(g, cw, ["#ffc07a", "#e9954a", "#dfeaf0"]); });
    s.src = Array.from({ length: 6 }, (_, i) => { const X = 40 + i * 93; return ROOF.reduce((a, b) => Math.abs(b[0] - X) + (b[2] ? 0 : 60) < Math.abs(a[0] - X) + (a[2] ? 0 : 60) ? b : a); }).map((a) => [a[0], a[1]]);
    s.town1 = strip(s, 620, D - 50, 86, Q, (g) => midTown(g, k, D), (g, cw) => { g.fillStyle = lin(g, 0, D - 44, 0, D + 6, [[0, "#20151a"], [.5, "#38211c"], [1, "#6b3b1e"]]); g.fillRect(0, D - 60, cw, 120); for (let i = -1; i * 620 < cw; i++) { g.save(); g.translate(i * 620, 0); midTown(g, k, D, true); g.restore(); } });
    s.town2 = strip(s, 700, D - 34, h - D + 36, Q, (g) => nearTown(g, k, D, h), (g, cw) => { g.fillStyle = lin(g, 0, D + 14, 0, h, [[0, "rgba(190,96,34,0)"], [1, "rgba(190,96,34,.42)"]]); g.fillRect(0, D, cw, h); });
    s.land0 = strip(s, 560, D - 44, 74, 1.5 * u, (g) => { g.fillStyle = lin(g, 0, D - 36, 0, D, [[0, "#6d8ba0"], [1, "#55748a"]]); land(g, 560, D - 31, D + 40, [1, 0, 6], [2, 1, 4], [5, 3, 1]); g.fillStyle = lin(g, 0, D - 26, 0, D, [[0, "#4f6d83"], [1, "#466378"]]); land(g, 560, D - 25, D + 40, [2, 3, 4], [3, 1, 2], [7, 3, .7]); });
    s.land1 = strip(s, 620, D - 46, 86, Q, (g) => midLand(g, k, D, D + 40));
    s.land2 = strip(s, 700, D - 34, h - D + 36, Q, (g) => nearLand(g, k, D, h));
    s.bank = strip(s, 408, D + 1, h - D + 2, Q, (g) => bank(g, k, D, h));
    s.via = strip(s, P, D - 13, h - D + 15, Q, (g) => viaduct(g, k, D, h, DARK));
    s.viaC = strip(s, P, D - 13, h - D + 15, Q, (g) => viaduct(g, k, D, h, COOL));
    // one bay of the bridge in lamp light, fading out from below the lamp
    [s.lit, s.litC] = [WARM, SOFT].map((C) => make(P, h - D + 15, Q, (g) => { g.translate(P / 2, 13 - D); for (const i of [-1, 0]) { g.save(); g.translate(i * P, 0); viaduct(g, k, D, h, C); g.restore(); } g.globalCompositeOperation = "destination-in"; g.translate(13, D - 4); g.scale(1, .62); const e = g.createRadialGradient(0, 0, 0, 0, 0, 88); [[0, 1], [.25, .8], [.55, .36], [.8, .1], [1, 0]].forEach((v) => e.addColorStop(v[0], "rgba(0,0,0," + v[1] + ")")); g.fillStyle = e; g.fillRect(-P, -150, P * 2, 400); }));
    s.spill = make(180, 80, u, (g) => { g.translate(90, 14); g.scale(1, .62); k.glow(g, 0, 0, 90, "#d9955a", .5); });
    s.dusk = make(1, 60, 2, (g) => { g.fillStyle = lin(g, 0, 0, 0, 60, [[0, "rgba(104,54,28,0)"], [.3, "rgba(104,54,28,.62)"], [1, "rgba(52,27,20,.72)"]]); g.fillRect(0, 0, 1, 60); });
    s.shC = make(48, 44, 3 * u, () => {}); s.shG = s.shC.getContext("2d");
    s.post = make(28, LH + 4, Q, (g) => { g.translate(5, LH - D); post(g, 0, D, "#0d090b", "#c4702e"); g.fillStyle = "#6a4a38"; g.fillRect(9.5, D - LH + 2.2, 9, 1.3); });
    s.postC = make(28, LH + 4, Q, (g) => { g.translate(5, LH - D); post(g, 0, D, "#172430", "#9db9c8"); g.fillStyle = "#5d7686"; g.fillRect(9.5, D - LH + 2.2, 9, 1.3); });
    s.cone = make(150, 96, u, (g) => { g.translate(75, 20); g.fillStyle = lin(g, 0, 0, 0, LH + 4, [[0, "rgba(255,170,84,.42)"], [.5, "rgba(255,146,60,.15)"], [1, "rgba(255,140,50,.05)"]]); for (let i = 0; i < 5; i++) { g.globalAlpha = .34; g.beginPath(); g.moveTo(-3, 0); g.lineTo(3, 0); g.lineTo(18 + i * 8, LH + 3); g.lineTo(-18 - i * 8, LH + 3); g.fill(); } g.globalAlpha = 1; });
    s.halo = make(100, 100, u, (g) => { k.glow(g, 50, 50, 50, "#ff9a40", .55); k.glow(g, 50, 50, 16, "#ffe0a8", .95); });
    s.beam = make(40, 170, u, (g) => { for (let i = 0; i < 6; i++) { g.fillStyle = lin(g, 0, 170, 0, 0, [[0, "rgba(226,240,250,.17)"], [.12, "rgba(216,234,246,.13)"], [.5, "rgba(200,222,238,.075)"], [1, "rgba(196,216,234,0)"]]); const a = 3 + i * 3.4; g.beginPath(); g.moveTo(19.4, 170); g.lineTo(20.6, 170); g.lineTo(20 + a, 0); g.lineTo(20 - a, 0); g.fill(); } });
    s.spot = make(80, 26, u, (g) => { g.scale(1, 26 / 80); k.glow(g, 40, 40, 40, "#dcebf4", .75); });
    s.torch = make(220, 70, u, (g) => { for (let i = 0; i < 6; i++) { g.fillStyle = lin(g, 0, 0, 220, 0, [[0, "rgba(236,246,252,.2)"], [.5, "rgba(214,232,244,.07)"], [1, "rgba(200,220,236,0)"]]); const a = 5 + i * 5; g.beginPath(); g.moveTo(0, 34); g.lineTo(0, 36); g.lineTo(220, 35 + a); g.lineTo(220, 35 - a); g.fill(); } });
    s.haze = make(1, 60, 2, (g) => { g.fillStyle = lin(g, 0, 0, 0, 60, [[0, "rgba(214,120,48,0)"], [.72, "rgba(214,120,48,.42)"], [1, "rgba(214,120,48,.2)"]]); g.fillRect(0, 0, 1, 60); });
    s.mist = make(1, 60, 2, (g) => { g.fillStyle = lin(g, 0, 0, 0, 60, [[0, "rgba(176,203,218,0)"], [.7, "rgba(176,203,218,.34)"], [1, "rgba(176,203,218,.1)"]]); g.fillRect(0, 0, 1, 60); });
    const wide = w > 500; s.mx = w * (wide ? .66 : .76); s.my = 56;
    s.sky = make(w, D + 12, 1.5 * u, (g) => { const r = k.rng(71); k.sky(g, w, D + 12, [[0, "#0c1724"], [.35, "#1b3148"], [.7, "#4a6d86"], [1, "#a9c4d2"]]); for (let i = 0; i < w * .42; i++) { const y = r() * D * .72; g.globalAlpha = (.25 + r() * .7) * (1 - y / D); g.fillStyle = "#eef6fa"; g.beginPath(); g.arc(r() * w, y, .35 + r() * r() * .75, 0, 7); g.fill(); } g.globalAlpha = 1; });
    s.moon = make(240, 240, 1.5 * u, (g) => { g.translate(120 - s.mx, 120 - s.my); k.glow(g, s.mx, s.my, 120, "#a8cbe0", .5); k.glow(g, s.mx, s.my, 34, "#e6f2f8", .55); g.fillStyle = "#f4f8f8"; g.beginPath(); g.arc(s.mx, s.my, 11, 0, 7); g.fill(); g.fillStyle = "rgba(176,198,208,.5)"; [[-3, -3, 3], [3, 2, 2.4], [-2, 5, 1.8], [4, -5, 1.4]].forEach((q) => { g.beginPath(); g.arc(s.mx + q[0], s.my + q[1], q[2], 0, 7); g.fill(); }); });
    const C = CL = CL || [cloud(k, 96, 5, .52), cloud(k, 84, 23, .57)]; s.cl = C.map((c) => c.map((i) => strip(s, 900, 0, i.height, 1, (g) => g.drawImage(i, 0, 0))));
    // dark things that whip past close to us
    s.roofs = strip(s, 900, h - 24, 26, Q, (g) => { g.fillStyle = "#070506"; g.beginPath(); g.moveTo(60, h + 2); g.lineTo(104, h - 13); g.lineTo(190, h - 13); g.lineTo(226, h + 2); g.fill(); g.fillRect(120, h - 21, 13, 12); g.fillRect(118.6, h - 22, 15.8, 2); g.fillRect(122, h - 24, 3, 3); g.fillRect(128, h - 24, 3, 3); g.beginPath(); g.moveTo(520, h + 2); g.lineTo(556, h - 10); g.lineTo(592, h + 2); g.fill(); g.fillRect(596, h - 7, 90, 9); g.fillRect(640, h - 17, 1.2, 12); g.fillRect(634, h - 16, 13, .9); g.fillRect(636, h - 13, 9, .9); g.fillStyle = "#5c3118"; g.fillRect(104, h - 13, 86, .7); g.fillRect(118.6, h - 22, 15.8, .6); g.fillRect(596, h - 7, 90, .6); });
    s.reeds = strip(s, 900, h - 30, 32, Q, (g) => { const r = k.rng(88); [[40, 170], [420, 500], [640, 800]].forEach((a) => blades(g, r, (a[1] - a[0]) * .9, a[0], a[1], (x) => h + 6 - 7 * Math.sin((x - a[0]) / (a[1] - a[0]) * Math.PI), 19, ["#070e13", "#0a141a", "#0d1a21", "#1b2f39"])); });
    return s;
  };

  SC["run-like-hell"] = { cd: "pink-floyd-the-wall", song: /^run like hell/i,
    back(g, W, H, u, k) { const s = build(W, H, u, k); g.save(); g.scale(u, u); k.sky(g, s.w, s.h, [[0, "#0a090e"], [.22, "#170f14"], [.42, "#3d2119"], [s.D / s.h, "#b4652a"], [1, "#2a1713"]]); g.restore(); },
    move(g, W, H, u, k, t, p) {
      const s = build(W, H, u, k), { w, h, D } = s, e = (a, b) => k.ease((p - a) / (b - a)), cool = e(.3, .8), warm = 1 - cool, X = t * V, rx = w * (w > 500 ? .33 : .37), b = k.beat(t, BPM);
      const A = (a) => { g.globalAlpha = k.cl(a, 0, 1); };
      g.save(); g.scale(u, u);
      if (cool > 0) { A(cool); g.drawImage(s.sky, 0, 0, w, D + 12); }
      const clouds = (i, v, a) => { if (warm > 0) { A(warm * a); roll(g, s.cl[i][0], t * v); } if (cool > 0) { A(cool * a * .62); roll(g, s.cl[i][1], t * v); } };
      clouds(0, 13, .8);
      // searchlights stand behind the town; they fall back to the left as he gets away
      const q0 = e(.5, .88), on = 1 - e(.6, .84), lights = [];
      if (on > 0) { g.globalCompositeOperation = "lighter"; const o = ((t * 5) % 560 + 560) % 560; for (let j = -1; j * 560 < w + 700; j++) for (let i = 0; i < 6; i++) { const bx = j * 560 + s.src[i][0] - o; if (bx < -130 || bx > w + 130) continue; const by = D + s.src[i][1] - 1.6 + q0 * 52, a = Math.sin(t * (.34 + (i % 3) * .09) + i * 2.3) * .55 + Math.sin(t * .21 + i) * .14, L = 165; lights.push([bx, by]); A(on * (.8 + .2 * Math.sin(i * 5 + t * .7))); g.save(); g.translate(bx, by); g.rotate(a); g.drawImage(s.beam, -20, -L, 40, L); g.restore(); const cy = 34 + (i % 3) * 8; A(on * .5); const cx = bx + Math.tan(a) * (by - cy), sw = 46 + Math.abs(a) * 40; g.drawImage(s.spot, cx - sw / 2, cy - 8, sw, 16); } g.globalCompositeOperation = "source-over"; }
      const mo = e(.44, .84); if (mo > 0) { A((p - .44) * 14); g.drawImage(s.moon, s.mx - 120, s.my - 120 + (1 - mo) * (D - s.my + 4), 240, 240); }
      clouds(1, 27, 1 - .35 * cool); if (mo > 0) { A((p - .44) * 14 * .55); g.drawImage(s.moon, s.mx - 120, s.my - 120 + (1 - mo) * (D - s.my + 4), 240, 240); }
      // town sinks behind rising hills, near things first
      const layer = (T, L, v, a, z, dn, up) => { const q = e(a, z); g.globalAlpha = 1; if (q < 1) roll(g, T, t * v, q * dn); if (q > 0) roll(g, L, t * v, (1 - q) * up); };
      layer(s.town0, s.land0, 5, .5, .88, 52, 46); if (cool > 0 && q0 < 1) { A(cool); roll(g, s.town0c, t * 5, q0 * 52); if (q0 > 0) { g.globalAlpha = 1; roll(g, s.land0, t * 5, (1 - q0) * 46); } }
      if (warm > 0) { A(warm); g.drawImage(s.haze, 0, D - 48, w, 60); }
      if (on > 0) lights.forEach((l) => { A(on); g.fillStyle = "#1b1517"; g.fillRect(l[0] - 2.2, l[1] + .4, 4.4, 1.8); g.fillStyle = "#eef6fa"; g.fillRect(l[0] - 1.4, l[1] - .5, 2.8, 1.1); A(on * .7); g.drawImage(s.spot, l[0] - 9, l[1] - 4.5, 18, 9); });
      layer(s.town1, s.land1, 15, .36, .72, 52, 42);
      if (warm > 0) { A(warm * .8); g.drawImage(s.haze, 0, D - 34, w, 60); } if (cool > 0) { A(cool * .9); g.drawImage(s.mist, 0, D - 40, w, 60); }
      layer(s.town2, s.land2, 40, .2, .58, 86, 84); const dk = warm * e(.2, .4); if (dk > 0) { A(dk); g.drawImage(s.dusk, 0, D - 12, w, h - D + 12); }
      // birds set out with him at the end
      const bd = e(.7, .88); if (bd > 0) { A(bd * .9); g.strokeStyle = "#13212c"; g.lineWidth = .9; g.lineCap = "round"; for (let i = 0; i < 9; i++) { const x = rx + 62 + (i % 5) * 13 + i * 3 + Math.sin(t * .3 + i) * 5 + (1 - bd) * -80, y = 74 - i * 2.6 + (i % 3) * 7 + Math.sin(t * .8 + i * 2) * 2.5, f = Math.sin(t * 9 + i * 1.7) * 2; g.beginPath(); g.moveTo(x - 3.4, y - f); g.quadraticCurveTo(x - 1.4, y - 1 - f * .3, x, y); g.quadraticCurveTo(x + 1.4, y - 1 - f * .3, x + 3.4, y - f); g.stroke(); } }
      // the viaduct
      g.globalAlpha = 1; roll(g, s.via, X); if (cool > 0) { A(cool); roll(g, s.viaC, X); }
      const N = [], i0 = Math.floor((X - 110) / P); for (let i = i0; i * P - X < w + 110; i++) N.push([i * P - X, k.ease(((i % 2 ? .6 : .8) - p) * 7 + (((i * 37) % 10 + 10) % 10) * .02)]);
      const L = N.filter((l) => l[1] > 0), pic = (c, l, a) => { if (a > 0) { A(a); g.drawImage(c, l[0] - P / 2, D - 13, P, h - D + 15); } };
      L.forEach((l) => { pic(s.litC, l, l[1] * Math.min(1, cool * 2)); pic(s.lit, l, l[1] * warm); });
      const up = e(.5, .92); if (up > 0) { g.globalAlpha = 1; roll(g, s.bank, X, (1 - up) * (h - D)); g.globalCompositeOperation = "lighter"; L.forEach((l) => { A(l[1] * k.ease(up * 2) * .75); g.drawImage(s.spill, l[0] + 13 - 90, D - 2, 180, 80); }); g.globalCompositeOperation = "source-over"; }
      N.forEach((l) => { g.globalAlpha = 1; g.drawImage(s.post, l[0] - 5, D - LH, 28, LH + 4); if (cool > 0) { A(cool * (1 - l[1] * .6)); g.drawImage(s.postC, l[0] - 5, D - LH, 28, LH + 4); } });
      // shadows: one from each lamp, swinging round and stretching; moonlight at the end
      const ph = ((t * BPM / 60) % 1) * 6.283185307, fy = D + 2.5, sc = SC1; let near = 0;
      const q = s.shG, sz = 3 * u; q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, s.shC.width, s.shC.height); q.setTransform(sz, 0, 0, sz, 24 * sz, 40 * sz); runner(q, ph, t, SH);
      const shade = (dx, a) => { if (a <= .02) return; A(a); g.save(); g.translate(rx, fy); g.transform(sc, 0, k.cl(dx / (LH - 26), -2.2, 2.2), -.21, 0, 0); g.drawImage(s.shC, -24, -40, 48, 44); g.restore(); };
      L.forEach((l) => { const dx = l[0] + 14 - rx, f = l[1] * Math.exp(-dx * dx / 5200); near = Math.max(near, f); shade(dx, .85 * l[1] * Math.exp(-dx * dx / 11000)); });
      shade(k.cl((s.mx - rx) / 60, 1.4, 2.4) * 38, .5 * cool);
      const air = .5 - .5 * Math.cos(ph * 2 - 1.885); g.fillStyle = "#0a0709"; [[8, 1.3, .3], [5, .8, .34]].forEach((c) => { A(c[2] * (1 - air * .45)); g.beginPath(); g.ellipse(rx + .5, fy + .3, c[0] + air * 1.5, c[1], 0, 0, 7); g.fill(); });
      // hand lamps far behind him sweep along the road, cold white
      const to = 1 - e(.4, .66); if (to > 0) { g.globalCompositeOperation = "lighter"; for (let i = 0; i < 2; i++) { A(to * (.52 + .2 * Math.sin(t * 1.3 + i * 2))); g.save(); g.translate(-14, D - 12 - i * 3); g.rotate(Math.sin(t * (1.1 + i * .5) + i * 2) * .09 + (i ? -.05 : .03)); g.drawImage(s.torch, 0, -35, rx + 90, 70); g.restore(); } g.globalCompositeOperation = "source-over"; }
      // him
      g.globalAlpha = 1; const m = k.cl(near * 1.1, 0, 1), base = (a, c, l) => k.mix(k.mix(a, c, cool).replace(/rgba\((\d+),(\d+),(\d+).*/, (q, x, y, z) => "#" + [x, y, z].map((v) => (+v).toString(16).padStart(2, "0")).join("")), l, m);
      g.save(); g.translate(rx, fy); g.scale(sc, sc);
      runner(g, ph, t, { shirt: base("#c9ccd0", "#e9f2f6", "#fff0d2"), shade: base("#7f7a80", "#8ea6b6", "#d98a48"), shB: base("#77727a", "#566d7d", "#c07a40"), skin: base("#a8745a", "#8c7a78", "#e0935a"), skB: base("#553a34", "#5c5a62", "#9a5a34"), leg: base("#3b435a", "#131e29", "#33272a"), legB: base("#262b3a", "#0c151d", "#1f1719"), shoe: base("#241b1e", "#33454f", "#5a3420"), hair: base("#0e0a0c", "#141c24", "#2a1610") });
      g.restore();
      // lamp light in the air
      if (L.length) { g.globalCompositeOperation = "lighter"; L.forEach((l) => { const x = l[0] + 14; A(l[1] * (.8 - cool * .3)); g.drawImage(s.cone, x - 75, D - LH - 17, 150, 96); A(l[1] * (.86 + .14 * b.hit) * (1 - cool * .25)); g.drawImage(s.halo, x - 50, D - LH - 47, 100, 100); }); g.globalCompositeOperation = "source-over"; g.fillStyle = "#fff3d6"; L.forEach((l) => { A(l[1]); g.fillRect(l[0] + 9.5, D - LH + 2, 9, 1.4); }); }
      // scraps and leaves carried by the wind, seeds of light over the grass later
      for (let i = 0; i < (w > 500 ? 26 : 13); i++) { const v = 140 + (i * 53) % 90, x = w + 20 - ((t * v + i * 97.3) % (w + 40)), y = D - 48 + (i * 31) % 62 + Math.sin(t * 2.2 + i * 1.9) * 6, q = Math.sin(t * 7 + i * 2); A(.3 + .3 * Math.abs(q)); g.fillStyle = i % 3 ? k.mix("#e8944a", "#cfe0e8", cool) : k.mix("#d8d2cc", "#f2f7f8", cool); g.fillRect(x, y, 2.6 + (i % 3), .5 + .8 * Math.abs(q)); }
      const fr = e(.4, .72); g.globalAlpha = 1; if (fr < 1) roll(g, s.roofs, t * 210, fr * 26); if (fr > 0) roll(g, s.reeds, t * 175, (1 - fr) * 32);
      g.restore(); g.globalAlpha = 1; } };
  const SH = flat("#0a0709");
}
