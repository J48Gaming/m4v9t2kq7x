// Original drawing; no cover art, logos, characters or lyrics.
{
  // every length is in design units (182 high, bottom aligned); the scene scales the canvas by u
  const HZ = 104, DK = 133, WL = 157, SP = 62, cache = new Map();
  const cl = (x) => x < 0 ? 0 : x > 1 ? 1 : x, ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
  const make = (w, h, f) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); f(c.getContext("2d")); return c; };
  const plan = (W, H, u) => { const w = W / u, fx = Math.round(w * .36), n = Math.max(3, Math.round((w * .76 - fx) / SP)), px = fx + SP * n, L = []; for (let x = fx - SP * Math.floor((fx + 20) / SP); x < px - 20; x += SP) L.push(x); return { w, fx, px, end: px + 37, L, dy: H / u - 182 }; };
  // ridge line of the hills
  const ridge = (j, x, fx) => { const d = x - fx; return j === 0 ? 80 + 7 * Math.sin(d * .013 + 2.2) + 4 * Math.sin(d * .031 + .6) + 1.2 * Math.sin(d * .11) : j === 1 ? 91 + 8 * Math.sin(d * .0105 + 3.9) + 3 * Math.sin(d * .037) + .8 * Math.sin(d * .17) : 98 + 4 * Math.sin(d * .009 + .4) + 1.6 * Math.sin(d * .05); };

  // sky, hills, city, water. n = 0 dusk, 1 night; both share the same geometry
  const far = (g, k, P, n) => {
    const { w, fx, dy } = P, m = (a, b, al) => k.mix(a, b, n, al), r = k.rng(77), top = -dy - 1;
    let q = g.createLinearGradient(0, 0, 0, HZ);
    [[0, "#4b4688", "#10143a"], [.3, "#7768ae", "#25285f"], [.58, "#ad8ac6", "#484086"], [.8, "#dfa7c4", "#7a5b9c"], [1, "#f9c9b4", "#b27a9e"]].forEach((s) => q.addColorStop(s[0], m(s[1], s[2])));
    g.fillStyle = q; g.fillRect(0, -10, w, HZ + 12);
    // afterglow behind the meeting lamp
    g.save(); g.translate(fx + 40, HZ); g.scale(2.6, 1); q = g.createRadialGradient(0, 0, 2, 0, 0, 72); q.addColorStop(0, m("#ffe0b0", "#f0a090", n ? .4 : .8)); q.addColorStop(1, m("#ffe0b0", "#f0a090", 0)); g.fillStyle = q; g.fillRect(-90, -74, 180, 76); g.restore();
    // long thin clouds: soft body, lit belly
    const puff = (x, y, a, b, c, d, al) => { g.save(); g.translate(x, y); g.scale(a, b); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, m(c, d, al)); q.addColorStop(.5, m(c, d, al * .5)); q.addColorStop(1, m(c, d, 0)); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
    for (let i = 0; i < w / 34; i++) { const x = r() * w, y = 26 + r() * 50, l = 26 + r() * 62, th = 1 + r() * 2.2;
      for (let j = 0; j < 4; j++) { const xx = x + (r() - .5) * l * .7, ll = l * (.35 + r() * .5), yy = y + (r() - .5) * 4; puff(xx, yy, ll * 1.25, th * 2.3, "#8f74b4", "#33306c", .5); puff(xx, yy + th * .8, ll, th * 1.2, "#ffc9c4", "#8d6cae", .5); } }
    // hills
    const H = [["#9a80b8", "#3d3a78"], ["#7467a3", "#2a2c62"], ["#565590", "#1c2350"]];
    for (let j = 0; j < 3; j++) {
      g.beginPath(); g.moveTo(0, HZ + 1); for (let x = 0; x <= w + 3; x += 3) g.lineTo(x, ridge(j, x, fx)); g.lineTo(w + 3, HZ + 1); g.closePath();
      q = g.createLinearGradient(0, 76, 0, HZ); q.addColorStop(0, m(H[j][0], H[j][1])); q.addColorStop(1, m(["#d7a3bf", "#a583b4", "#7a6fa4"][j], ["#6b5590", "#464180", "#2c3468"][j])); g.fillStyle = q; g.fill();
      // houses on the slopes, thicker toward the shore and strung along winding roads
      for (let i = 0; i < w * [.25, .7, .9][j]; i++) { const x = r() * w, y0 = ridge(j, x, fx) + 2, v = r(), road = Math.abs(Math.sin(x * .06 + j * 2)) * .55, y = y0 + (HZ - y0) * (r() < .5 ? road + v * .06 : Math.sqrt(v)), c = r(), s = .5 + r() * .5; if (y > HZ - 1) continue; g.fillStyle = k.col(c < .72 ? "#ffd48a" : c < .88 ? "#ffb08a" : "#d9ecff", (n ? .85 : .2) * (.45 + c * .5)); g.fillRect(x, y, s, s); }
    }
    // towers: one downtown right of the meeting lamp, lower quarters elsewhere
    const city = [];
    for (let x = -4; x < w + 4;) { const d = Math.exp(-Math.pow((x - fx - 96) / 30, 2)), e = Math.exp(-Math.pow((x - fx + 96) / 30, 2)) * .4 + Math.exp(-Math.pow((x - fx - 430) / 60, 2)) * .55 + Math.exp(-Math.pow((x - fx + 260) / 50, 2)) * .4, b = 2.5 + r() * 4.5; city.push([x, b, 2 + r() * 3.5 + (d * 25 + e * 22) * (.35 + .65 * r()), r()]); x += b * (.75 + r() * .5); }
    for (const c of city) { const [x, b, t, z] = c, y = HZ - t; q = g.createLinearGradient(0, y, 0, HZ); q.addColorStop(0, m(z < .5 ? "#5c5690" : "#6a5f9a", z < .5 ? "#1d2350" : "#252a5c")); q.addColorStop(1, m("#8d76a8", "#3a3a70")); g.fillStyle = q; g.fillRect(x, y, b, t + 1);
      if (z > .6 && t > 11) { g.fillRect(x + b * .25, y - 2, b * .5, 2.5); g.fillRect(x + b * .5 - .2, y - 6, .4, 5); }
      g.fillStyle = m("#ffc7b0", "#9a7ab8", .55); g.fillRect(x, y, .5, t);
      for (let yy = y + 1.4; yy < HZ - 1; yy += 1.7) for (let xx = x + .9; xx < x + b - .7; xx += 1.3) { const v = r(); if (v < .5) { g.fillStyle = k.col(v < .36 ? "#ffd58c" : v < .44 ? "#ffb493" : "#cfe8ff", n ? .45 + v : v < .12 ? .7 : .08); g.fillRect(xx, yy, .7, .8); } } }
    // haze at the shore, then the water
    q = g.createLinearGradient(0, HZ - 16, 0, HZ); q.addColorStop(0, m("#ffcdbc", "#c08aa8", 0)); q.addColorStop(1, m("#ffcdbc", "#c08aa8", n ? .22 : .42)); g.fillStyle = q; g.fillRect(0, HZ - 16, w, 16);
    q = g.createLinearGradient(0, HZ, 0, 183);
    [[0, "#e9b3bd", "#6a5a94"], [.16, "#b48fbd", "#40457f"], [.42, "#7280ad", "#24406f"], [.7, "#457493", "#143050"], [1, "#24506c", "#0a1c34"]].forEach((s) => q.addColorStop(s[0], m(s[1], s[2])));
    g.fillStyle = q; g.fillRect(0, HZ, w, 84);
    g.save(); g.translate(fx + 40, HZ); g.scale(1.7, 1); q = g.createRadialGradient(0, 0, 2, 0, 0, 60); q.addColorStop(0, m("#ffdcb4", "#e59a98", n ? .25 : .55)); q.addColorStop(1, m("#ffdcb4", "#e59a98", 0)); g.fillStyle = q; g.fillRect(-80, 0, 160, 62); g.restore();
    // broken reflections of towers and shore lights
    for (const c of city) if (c[2] > 6) for (let j = 0; j < c[2] * .7; j++) { g.fillStyle = m("#6a5c94", "#1c2450", .22 * (1 - j / (c[2] * .7 + 1))); g.fillRect(c[0] + (r() - .5) * 2, HZ + .6 + j * 1.2, c[1], .7); }
    for (let x = 2; x < w; x += 5 + r() * 5) { const c = r(), col = c < .75 ? "#ffd48a" : c < .9 ? "#ffa98a" : "#cfe8ff", a = n ? .8 : .22, l = 7 + r() * 13; g.fillStyle = k.col(col, a); g.beginPath(); g.arc(x, HZ - .9, .65, 0, 7); g.fill(); for (let y = 0; y < l; y += 1.3) { const ww = .8 + r() * 1.8; g.fillStyle = k.col(col, a * .62 * (1 - y / l)); g.fillRect(x - ww / 2 + (r() - .5) * .9, HZ + 1 + y, ww, .55); } }
    g.fillStyle = m("#5a5488", "#1a2048", .8); g.fillRect(0, HZ - .3, w, .7);
    // still ripples, wider toward us
    for (let i = 0; i < w * .9; i++) { const v = r(), y = HZ + 3 + v * v * 74, l = (2 + r() * 9) * (.4 + v), lt = r() < .5; g.fillStyle = lt ? m("#ffd9cf", "#8f8cc8", .2) : m("#36597f", "#0c1c3c", .2); g.beginPath(); g.ellipse(r() * w, y, l, .25 + v * .45, 0, 0, 7); g.fill(); }
  };

  // the pier with rail, benches, lamp posts and the pavilion at its head
  const pier = (g, k, P, n) => {
    const { w, fx, px, end, L } = P, m = (a, b, al) => k.mix(a, b, n, al), r = k.rng(5), wood = m("#4a3c64", "#1b1c3c"), dk = m("#2f2a50", "#10132c"), lt = m("#c98f9c", "#5a5288"), mid = m("#6d5278", "#2b2a54");
    const R = (x, y, a, b, c) => { g.fillStyle = c; g.fillRect(x, y, a, b); };
    // reflection of the deck and piles
    for (let y = WL; y < 182; y += 1.1) { const f = 1 - (y - WL) / 27; g.fillStyle = k.col(n ? "#0a1026" : "#2c3560", .5 * f); for (let x = -8 + ((fx + 8) % 31); x < end; x += 31) g.fillRect(x - 1.8 + Math.sin(y * 1.7 + x) * 1.1, y, 4.2, .75); if (y > 169) { g.fillStyle = k.col(n ? "#0a1026" : "#2c3560", .22); g.fillRect(-2, y, end + 3 + Math.sin(y * 2.3) * 3, .8); } }
    // far piles, bracing, near piles
    for (let x = -8 + ((fx + 8) % 31), i = 0; x < end; x += 31, i++) {
      R(x + 6, DK + 5, 2, 15, m("#584a78", "#1e2148"));
      g.strokeStyle = m("#4c4070", "#191b3e"); g.lineWidth = 1; g.beginPath(); g.moveTo(x, DK + 7); g.lineTo(x + 31, WL - 4); g.moveTo(x + 31, DK + 7); g.lineTo(x, WL - 4); if (x + 31 < end) g.stroke();
      R(x - 2, DK + 4, 4, WL - DK - 3.5, dk); R(x + 1, DK + 6, .8, WL - DK - 8, m("#a8788f", "#454278")); R(x - 2.3, WL - 6, 4.6, 5.6, m("#25405a", "#0c1a30")); 
      g.fillStyle = m("#ffdccb", "#8f8cc8", .5); g.beginPath(); g.ellipse(x, WL + .3, 5, .55, 0, 0, 7); g.fill();
    }
    // deck: top surface with planks, edge beam
    let q = g.createLinearGradient(0, DK - 3, 0, DK + 3); q.addColorStop(0, m("#a77a92", "#3f3b6c")); q.addColorStop(1, m("#7f5f84", "#2c2b56")); g.fillStyle = q; g.fillRect(-2, DK - 3, end + 2, 6);
    g.strokeStyle = m("#4a3c64", "#17183a", .55); g.lineWidth = .4; g.beginPath(); for (let x = 0; x < end; x += 3.6) { g.moveTo(x + 1, DK - 3); g.lineTo(x, DK + 3); } g.stroke();
    R(-2, DK + 3, end + 3, 1, lt); R(-2, DK + 4, end + 3, 4, wood); R(-2, DK + 7.3, end + 3, .9, dk);
    for (let x = 6; x < end; x += 15.5) R(x, DK + 5.3, .8, .8, dk);
    // far rail
    for (let x = fx - SP * 9 + 10.3; x < end; x += 10.33) if (x > -3) { R(x, DK - 15, 1.2, 12.4, wood); }
    R(-2, DK - 15.6, end + 2, 1.5, wood); R(-2, DK - 15.9, end + 2, .5, lt); R(-2, DK - 11.4, end + 2, .7, mid); R(-2, DK - 7.6, end + 2, .7, mid);
    // benches (looking out to sea) and one ring buoy on the rail
    L.forEach((x, i) => { const b = x + 31; if (b > px - 40 || b < 6 || Math.abs(b - fx) < 40 && b < fx || x === fx) return;
      if ((i - L.indexOf(fx) + 30) % 3 === 1) { g.strokeStyle = m("#f0dcd8", "#8f8cb8"); g.lineWidth = 1.7; g.beginPath(); g.arc(b, DK - 9.6, 3.3, 0, 7); g.stroke(); g.strokeStyle = m("#d86a6e", "#7a4068"); for (let a = 0; a < 4; a++) { g.beginPath(); g.arc(b, DK - 9.6, 3.3, a * 1.571 + .5, a * 1.571 + 1.05); g.stroke(); } return; }
      g.fillStyle = k.col("#15132e", .28); g.beginPath(); g.ellipse(b, DK - .2, 11, 1, 0, 0, 7); g.fill();
      R(b - 8.4, DK - 9, 1, 9, dk); R(b + 7.4, DK - 9, 1, 9, dk); for (let j = 0; j < 3; j++) { R(b - 9.5, DK - 9.6 + j * 1.9, 19, 1.3, m("#7c5672", "#33305c")); R(b - 9.5, DK - 9.7 + j * 1.9, 19, .35, lt); } R(b - 9.5, DK - 3.6, 19, 1.2, wood);
    });
    // pavilion
    const roof = (o) => { g.beginPath(); g.moveTo(px - 32 - o, DK - 36); g.quadraticCurveTo(px - 13, DK - 42, px - 5, DK - 55); g.lineTo(px + 5, DK - 55); g.quadraticCurveTo(px + 13, DK - 42, px + 32 + o, DK - 36); g.closePath(); };
    R(px - 30, DK - 2.6, 60, 3, mid); R(px - 30, DK - 2.8, 60, .6, lt); R(px - 28, DK - 4.6, 56, 2, wood); R(px - 28, DK - 4.8, 56, .5, lt);
    for (const s of [-1, 1]) for (const v of [[9, 1.2], [25.5, 2.2]]) { const x = px + s * v[0]; R(x - v[1] / 2, DK - 34, v[1], 30, v[0] > 10 ? wood : mid); if (s < 0) R(x + v[1] / 2 - .5, DK - 34, .5, 30, lt); g.strokeStyle = wood; g.lineWidth = 1; g.beginPath(); g.moveTo(x - s * .5, DK - 24); g.quadraticCurveTo(x - s * 2, DK - 32, x - s * 8, DK - 33); g.stroke(); }
    for (const s of [-1, 1]) { for (let j = 0; j < 7; j++) R(px + s * (11 + j * 2.1), DK - 12, .6, 8, mid); R(px + (s < 0 ? -25 : 9), DK - 12.6, 16, 1, wood); }
    R(px - 28, DK - 36, 56, 3, wood); for (let x = px - 27; x < px + 27; x += 3) { g.fillStyle = mid; g.beginPath(); g.arc(x + 1.5, DK - 33, 1.3, 0, 3.15); g.fill(); }
    q = g.createLinearGradient(px - 32, 0, px + 32, 0); q.addColorStop(0, m("#c4869a", "#544a86")); q.addColorStop(.45, m("#73578a", "#2e2e60")); q.addColorStop(1, m("#40376a", "#171a3e")); g.fillStyle = q; roof(0); g.fill();
    g.strokeStyle = m("#33295a", "#101330", .6); g.lineWidth = .6; for (const s of [-1, -.45, .1, .55]) { g.beginPath(); g.moveTo(px + s * 5, DK - 55); g.quadraticCurveTo(px + s * 11, DK - 42, px + s * 24, DK - 36.2); g.stroke(); }
    R(px - 32.5, DK - 36.4, 65, .9, lt); R(px - 4, DK - 60, 8, 5, wood); R(px - 2.8, DK - 59, 2.2, 3.6, m("#ffd9a8", "#ffcf86")); R(px + .7, DK - 59, 2.2, 3.6, m("#e8b49c", "#ffc070"));
    g.fillStyle = m("#6a5084", "#2a2a5a"); g.beginPath(); g.moveTo(px - 6, DK - 60); g.quadraticCurveTo(px - 1, DK - 62, px, DK - 68); g.quadraticCurveTo(px + 1, DK - 62, px + 6, DK - 60); g.fill(); R(px - .3, DK - 74, .6, 7, wood);
    // lamp posts
    for (const x of L) { g.fillStyle = k.col("#15132e", .3); g.beginPath(); g.ellipse(x + 2, DK - 1.2, 5, .8, 0, 0, 7); g.fill();
      R(x - 2, DK - 4, 4, 3, dk); R(x - 1.4, DK - 9, 2.8, 5, wood); R(x - .75, DK - 50, 1.5, 42, wood); R(x + .3, DK - 49, .4, 40, lt); R(x - 1.5, DK - 27, 3, .9, wood); R(x - 1.3, DK - 44, 2.6, .8, wood);
      g.strokeStyle = wood; g.lineWidth = .8; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x, DK - 41); g.quadraticCurveTo(x + s * 5, DK - 41, x + s * 5, DK - 45); g.arc(x + s * 3.8, DK - 45, 1.2, s < 0 ? 3.14 : 0, s < 0 ? 5.5 : -2.4, s > 0); g.stroke(); }
      R(x - 2.6, DK - 51, 5.2, 1.2, dk); g.fillStyle = m("#b596ba", "#8c80ac"); g.beginPath(); g.arc(x, DK - 54.3, 3.6, 0, 7); g.fill(); g.fillStyle = dk; g.beginPath(); g.moveTo(x - 3.4, DK - 56.6); g.quadraticCurveTo(x, DK - 60.5, x + 3.4, DK - 56.6); g.fill(); R(x - .4, DK - 61.5, .8, 3, dk); }
  };
  // dark dune corners in front
  const dune = (x, w) => 183 - 19 * Math.exp(-Math.pow(x / 62, 2)) - 15 * Math.exp(-Math.pow((w - x) / 54, 2));

  const store = (W, H, u, k, S) => {
    const key = [W, H, u, S].join("|"); if (cache.has(key)) return cache.get(key);
    if (cache.size > 1) cache.delete(cache.keys().next().value);
    const P = plan(W, H, u), full = (f) => make(W * S, H * S, (g) => { g.scale(S * u, S * u); g.translate(0, P.dy); f(g); }), r = k.rng(19);
    const o = { P, night: full((g) => far(g, k, P, 1)), pd: full((g) => pier(g, k, P, 0)), pn: full((g) => pier(g, k, P, 1)) };
    o.glow = make(128, 128, (g) => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); [[0, 1], [.08, .72], [.2, .36], [.45, .12], [.75, .03], [1, 0]].forEach((s) => q.addColorStop(s[0], k.col(s[0] < .1 ? "#fff0c8" : "#ffc067", s[1]))); g.fillStyle = q; g.fillRect(0, 0, 128, 128); });
    o.stars = []; const N = Math.round(P.w * .34); for (let i = 0; i < N; i++) { const v = r(), y = 6 + r() * r() * 74; o.stars.push([(i + r()) / N * P.w, y, v > .93 ? 1.05 : .32 + v * .4, .12 + .62 * r() + y * .002, r() * 7, .5 + r() * 1.3]); }
    o.wave = []; for (let i = 0; i < P.w * .24; i++) { const v = r(); o.wave.push([r() * P.w, HZ + 4 + v * 72, (2 + r() * 6) * (.5 + v), r() * 7, .4 + r() * .8, .5 + v * .4]); }
    o.win = []; for (let i = 0; i < P.w * .07; i++) { const x = r() * P.w, y0 = ridge(1, x, P.fx); o.win.push([x, y0 + 2 + r() * (HZ - y0 - 4), r() * 7, .5 + r()]); }
    o.gr = []; for (let i = 0; i < 74; i++) { const s = i < 42, x = s ? r() * r() * 86 - 2 : P.w + 2 - r() * r() * 70; o.gr.push([x, dune(x, P.w) + 2, 6 + r() * 15 * (1 - Math.abs(s ? x : P.w - x) / 110), (r() - .4) * 7, r() * 2]); }
    cache.set(key, o); return o;
  };
  // strolls with rests between them: [from p, to p, distance]
  const go = (x, S, p) => { let v = 0; for (const s of S) { const q = ss(s[0], s[1], p); x += s[2] * q; v = Math.max(v, 4 * q * (1 - q)); } return [x, v]; };
  const A = [[.0, .055, 22], [.11, .17, 27], [.23, .29, 28], [.38, .455, 29.5]], B = [[.03, .09, -26], [.15, .21, -29], [.28, .34, -27], [.4, .47, -28.5]], T = [[.57, .69, .36], [.71, .8, .26], [.82, .93, .38]];
  // a small sloop at anchor, sails furled; on = cabin light
  const moored = (g, k, x, y, z, t, n, on, G) => {
    const s = Math.sin, m = (a, b, al) => k.mix(a, b, n, al), dk = m("#33284f", "#12142e"), wood = m("#6a4a68", "#2a2850"), lt = m("#f2c4bc", "#8f86bc");
    g.save(); g.globalAlpha = 1; g.translate(x, y); g.scale(z, z);
    g.fillStyle = m("#2c2c58", "#0a1028", .42); for (let i = 0; i < 9; i++) { const l = 21 - i * 1.7; g.fillRect(-l + 1 + s(t * 1.1 + i * 1.3) * 1.3, 2.4 + i * 1.7, l * 2 - 2, 1); } for (let i = 0; i < 9; i++) g.fillRect(-2.4 + s(t * 1.2 + i) * 1.4, 18 + i * 2.2, 2.4, .8);
    if (on > 0) { g.fillStyle = "#ffd48c"; for (let i = 0; i < 6; i++) { g.globalAlpha = on * .5 * (1 - i / 7); g.fillRect(-1 + s(t * 1.4 + i * 1.5) * 1.6, 3 + i * 2.1, 6 - i * .5, .8); } g.globalAlpha = 1; }
    g.translate(0, s(t * .8) * .5); g.rotate(s(t * .62) * .022);
    g.strokeStyle = m("#4a3c64", "#3a3866", .8); g.lineWidth = .35; g.beginPath(); g.moveTo(-23, -5.4); g.lineTo(-1, -46); g.lineTo(21, -4.4); g.moveTo(-4, -4.6); g.lineTo(-1, -34); g.lineTo(3, -4.6); g.stroke();
    g.fillStyle = dk; g.fillRect(-1.6, -47, 1.2, 43); g.fillStyle = lt; g.fillRect(-1.6, -46, .35, 40); g.fillStyle = dk; g.fillRect(-1, -11.4, 19, .9);
    g.fillStyle = m("#f0d6d6", "#8078ae"); g.beginPath(); g.moveTo(-.6, -11.4); g.quadraticCurveTo(0, -15.4, 4, -14); g.quadraticCurveTo(11, -13.6, 17.4, -11.6); g.lineTo(17, -11.1); g.lineTo(-.6, -11); g.fill(); g.fillStyle = wood; for (let i = 0; i < 4; i++) g.fillRect(2.4 + i * 3.8, -14 + i * .5, .5, 3.2 - i * .5);
    g.fillStyle = m("#8d6480", "#38346a"); g.beginPath(); g.moveTo(-9, -4); g.lineTo(-7, -7.8); g.lineTo(8, -7.8); g.lineTo(9, -4); g.fill(); g.fillStyle = lt; g.fillRect(-7.2, -8.2, 15.4, .6);
    g.fillStyle = k.mix(n > .5 ? "#4a4478" : "#5a4470", "#ffd890", on); for (let i = 0; i < 3; i++) g.fillRect(-4.6 + i * 4, -6.7, 2.3, 1.5);
    g.fillStyle = m("#e6cbd4", "#5d5890"); g.beginPath(); g.moveTo(-25, -6); g.quadraticCurveTo(-4, -3.2, 21, -5); g.lineTo(18.6, 1.6); g.quadraticCurveTo(0, 3, -17, 1.6); g.quadraticCurveTo(-21.6, -1.6, -25, -6); g.fill();
    g.fillStyle = dk; g.beginPath(); g.moveTo(-20.6, -1.2); g.quadraticCurveTo(0, .4, 19.6, -1); g.lineTo(18.6, 1.6); g.quadraticCurveTo(0, 3, -17, 1.6); g.fill(); g.fillStyle = lt; g.beginPath(); g.moveTo(-25, -6); g.quadraticCurveTo(-4, -3.2, 21, -5); g.lineTo(21, -4.4); g.quadraticCurveTo(-4, -2.6, -24.4, -5.3); g.fill();
    if (on > 0) { G(1.5, -6, 13, on * .55); } G(-1, -47.6, 6, n * .9);
    g.restore(); g.globalAlpha = 1;
  };
  // one walker, feet at x, DK. d = facing, v = 0 at rest, ph = step phase
  const walker = (g, k, x, up0, d, v, ph, kind, lit, side, sway, n) => {
    const y = DK + .4 - up0, s = Math.sin(ph) * 3.6 * v, b = -Math.abs(Math.cos(ph)) * .4 * v, ink = kind ? k.mix("#8a2f55", "#b03c5e", n) : k.mix("#1f2752", "#34447f", n), hair = kind ? "#2b1730" : "#141733", skin = k.mix("#d99a8c", "#e2a184", n);
    g.fillStyle = "rgba(14,12,34,.38)"; g.beginPath(); g.ellipse(x - cl(Math.abs(lit)) * Math.sign(lit) * 2, y + .3, 5.6, .9, 0, 0, 7); g.fill();
    g.save(); g.translate(x, y); g.scale(1.14, 1.14); g.rotate(sway * .035 * (1 - v)); g.lineCap = "round";
    g.strokeStyle = kind ? "#241833" : "#111329"; g.lineWidth = kind ? 1.1 : 1.6;
    for (const q of [1, -1]) { const f = s * q + q * .8, up = Math.max(0, Math.cos(ph) * q) * 1.3 * v; g.beginPath(); g.moveTo(q * .4, -10 + b); g.quadraticCurveTo(f * .5 + d * up * .9, -5, f, -.7 - up); g.lineTo(f + d * 1.3, -.4 - up); g.stroke(); }
    g.fillStyle = ink; g.beginPath();
    if (kind) { const w = 3.7 + sway * .4; g.moveTo(-1.8, -18.4 + b); g.quadraticCurveTo(-1.5, -14.5 + b, -1.5, -13.6 + b); g.quadraticCurveTo(-2.4, -9 + b, -w - d * v * .9, -6 + b); g.quadraticCurveTo(0, -5 + b, w - d * v * .9 + sway * .5, -6.2 + b); g.quadraticCurveTo(2.4, -9.4 + b, 1.5, -13.6 + b); g.lineTo(1.8, -18.4 + b); g.quadraticCurveTo(0, -19.6 + b, -1.8, -18.4 + b); }
    else { g.moveTo(-2.5, -19.2 + b); g.lineTo(-2.7 - d * v * .4, -7.4 + b); g.lineTo(2.7 - d * v * .4, -7.4 + b); g.lineTo(2.5, -19.2 + b); g.quadraticCurveTo(0, -21 + b, -2.5, -19.2 + b); }
    g.fill();
    // arms: the inner one reaches over when they walk together
    const sh = kind ? -17.6 : -18.8; g.strokeStyle = ink; g.lineWidth = kind ? 1 : 1.35;
    for (const q of [1, -1]) { const inner = side === q, sw = -s * q * .55; g.beginPath(); g.moveTo(q * (kind ? 1.4 : 2), sh + b); g.quadraticCurveTo(q * 2.7 + sw * .3, sh + 4 + b, inner ? q * 4.4 : q * 2.3 + sw, (inner ? -10.8 : sh + 8) + b); g.stroke(); }
    // head: a bun for her, a flat brim for him
    const hy = (kind ? -21.4 : -23.2) + b; g.fillStyle = skin; g.fillRect(-.6, hy + 1, 1.2, 2.2); g.beginPath(); g.ellipse(d * .25, hy, 1.6, 1.95, 0, 0, 7); g.fill(); g.fillStyle = hair;
    if (kind) { g.beginPath(); g.ellipse(-d * .55, hy - .5, 1.6, 1.9, 0, 0, 7); g.fill(); g.beginPath(); g.arc(-d * 1.7, hy - 1.1, 1.1, 0, 7); g.fill(); }
    else { g.beginPath(); g.ellipse(-d * .8, hy - .3, .95, 1.4, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(d * .4, hy - .9, 2.8, .5, d * .06, 0, 7); g.fill(); g.beginPath(); g.moveTo(-1.75, hy - .8); g.quadraticCurveTo(-1.7, hy - 2.7, -.6, hy - 2.5); g.quadraticCurveTo(0, hy - 2.2, .7, hy - 2.5); g.quadraticCurveTo(1.7, hy - 2.7, 1.75, hy - .8); g.fill(); g.fillStyle = "#d9c7dc"; g.fillRect(-1.5, hy + 2.3, 3, 1.1); g.fillRect(-d * 1.3 - .5, hy + 2.6, 1, 3.6); }
    // light from the nearest lamp
    const l = lit < 0 ? -1 : 1, a = Math.min(.75, Math.abs(lit)); g.strokeStyle = k.col("#ffd08a", a); g.lineWidth = .55; g.beginPath(); g.arc(d * .2, hy, 1.6, l > 0 ? -.9 : 2.3, l > 0 ? .8 : 4); const e = kind ? 1.7 : 2.4; g.moveTo(l * e, sh - .2 + b); if (kind) { g.lineTo(l * 1.45, -13.6 + b); g.quadraticCurveTo(l * 2.3, -9.4 + b, l * 3.4 - d * v * .9, -6.4 + b); } else g.lineTo(l * 2.6 - d * v * .4, -7.6 + b); g.stroke();
    g.restore();
  };

  SC["city-of-stars"] = { cd: "justin-hurwitz-la-la-land-soundtrack", song: /^city of stars/i,
    back(g, W, H, u, k) { const P = plan(W, H, u); g.scale(u, u); g.translate(0, P.dy); far(g, k, P, 0); },
    move(g, W, H, u, k, t, p) {
      p = cl(p); const S = Math.min(3, Math.max(1, Math.round((g.getTransform().a || 1) * 100) / 100)), o = store(W, H, u, k, S), { w, fx, px, L, dy } = o.P, n = ss(-.08, .9, p), sin = Math.sin;
      const G = (x, y, r, a) => { if (a > .004) { g.globalAlpha = Math.min(1, a); g.drawImage(o.glow, x - r, y - r, r * 2, r * 2); } }, gold = "#ffd48c";
      g.globalAlpha = n; g.drawImage(o.night, 0, 0, W, H); g.globalAlpha = 1;
      g.save(); g.scale(u, u); g.translate(0, dy);
      // stars come on one by one
      g.fillStyle = "#fff4e2"; for (const s of o.stars) { const a = ss(s[3], s[3] + .1, p + .04) * (.72 + .28 * sin(t * s[5] + s[4])) * (1 - s[1] / 135); if (a < .01) continue; g.globalAlpha = a; if (s[2] > 1) { g.beginPath(); g.arc(s[0], s[1], .85, 0, 7); g.fill(); g.globalAlpha = a * .45; g.fillRect(s[0] - 3.2, s[1] - .15, 6.4, .3); g.fillRect(s[0] - .15, s[1] - 3.2, .3, 6.4); } else g.fillRect(s[0] - s[2], s[1] - s[2], s[2] * 2, s[2] * 2); }
      // lights in the town breathe
      for (const s of o.win) G(s[0], s[1], 3.4, (.15 + .7 * n) * (.55 + .45 * sin(t * s[3] + s[2])));
      // a small sail far out
      const bx = ((t * .9 + w * .62) % (w + 60) + w + 60) % (w + 60) - 30, by = 112 + sin(t * .9) * .3, ti = sin(t * .7) * .03;
      g.globalAlpha = .3; g.fillStyle = "#231f4c"; for (let i = 0; i < 6; i++) g.fillRect(bx - 4 + i * .5 + sin(t * 1.3 + i * 1.4) * .9, by + 2 + i * 1.3, 8 - i, .7);
      g.globalAlpha = 1; g.save(); g.translate(bx, by); g.rotate(ti); g.fillStyle = k.mix("#fbe3da", "#8d86bd", n); g.beginPath(); g.moveTo(.4, -14); g.quadraticCurveTo(5.4, -6, 5.6, -1.6); g.lineTo(.4, -1.6); g.fill(); g.fillStyle = k.mix("#d6a9c0", "#625c98", n); g.beginPath(); g.moveTo(-.4, -12); g.quadraticCurveTo(-3, -5, -4.4, -1.6); g.lineTo(-.4, -1.6); g.fill(); g.fillStyle = "#29224a"; g.fillRect(-.3, -14.6, .6, 14); g.beginPath(); g.moveTo(-6, -.8); g.lineTo(6.6, -.8); g.lineTo(4.6, 1.6); g.lineTo(-4.6, 1.6); g.fill(); g.restore(); G(bx, by - 14.6, 4, n);
      // two boats at their moorings fill the open bay beyond the pier
      const room = w - o.P.end; if (room > 80) { moored(g, k, w - room * .27, 119, .55, t + 9, n, 0, G); moored(g, k, o.P.end + room * .43, 139, 1, t, n, ss(.2, .32, p), G); }
      // light moving on the water
      g.fillStyle = k.mix("#fff0e2", "#b9b4ea", n); for (const s of o.wave) { const a = .5 + .5 * sin(t * s[4] + s[3]); g.globalAlpha = a * a * .42; g.fillRect(s[0] - s[2] + sin(t * .3 + s[3]) * 2, s[1], s[2] * 2, s[5]); }
      g.restore(); g.globalAlpha = 1; g.drawImage(o.pd, 0, 0, W, H); g.globalAlpha = n; g.drawImage(o.pn, 0, 0, W, H); g.globalAlpha = 1;
      g.save(); g.scale(u, u); g.translate(0, dy);
      // lamps wake from the shore outward, the meeting lamp just before they get there
      const on = (x) => ss(0, .06, p - .1 - .3 * cl((x - fx + 130) / 330)), pav = ss(.36, .5, p), str = ss(.5, .72, p);
      const lamp = (x, y, a, i) => { a *= .95 + .05 * sin(t * 1.7 + i * 2.1); G(x, y, 34, a * .8); G(x, y, 9, a); g.globalAlpha = a; g.fillStyle = "#fff3d2"; g.beginPath(); g.arc(x, y, 2.9, 0, 7); g.fill(); };
      const streak = (x, a, i) => { g.fillStyle = gold; for (let j = 0; j < 9; j++) { const f = 1 - j / 10, ww = 3 + 3.4 * Math.abs(sin(j * 1.9 + i + t * .8)); g.globalAlpha = a * .5 * f; g.fillRect(x - ww + sin(t * 1.1 + j * 1.3 + i) * 1.8, WL + 1 + j * 2.3, ww * 2, .9); } };
      const pool = (x, r, a) => { g.globalAlpha = a; g.drawImage(o.glow, 0, 0, 128, 128, x - r, DK - 4.4, r * 2, 8.6); };
      // strings of bulbs between the posts
      if (str > .003) { const Q = L.concat([px - 28]), sy = DK - 47; g.globalAlpha = str * .75; g.strokeStyle = "#1a1838"; g.lineWidth = .4; g.beginPath(); const dots = []; for (let i = 0; i < Q.length - 1; i++) { const x0 = Q[i], x1 = Q[i + 1], y1 = i === Q.length - 2 ? DK - 36 : sy, dr = 15 + sin(t * .8 + i * 1.3) * .8, cx = (x0 + x1) / 2 + sin(t * .6 + i) * 1.2, cy = (sy + y1) / 2 + dr; g.moveTo(x0, sy); g.quadraticCurveTo(cx, cy, x1, y1); for (let j = 1; j < 8; j++) { const f = j / 8, e = 1 - f; dots.push(e * e * x0 + 2 * e * f * cx + f * f * x1, e * e * sy + 2 * e * f * cy + f * f * y1 + .8, i * 8 + j); } } g.stroke();
        for (let i = 0; i < dots.length; i += 3) { const a = ss(0, .3, str * 1.3 - cl((dots[i] - fx + 200) / 700)); G(dots[i], dots[i + 1], 5.5, a * .75); g.globalAlpha = a; g.fillStyle = "#ffe9b8"; g.fillRect(dots[i] - .6, dots[i + 1] - .6, 1.2, 1.2); } }
      L.forEach((x, i) => { const a = on(x); pool(x, 30, a * .85); if (a > .004) { lamp(x, DK - 54.3, a, i); streak(x, a, i); } });
      G(px, DK - 27, 44, pav * .5); G(px, DK - 29.5, 10, pav); g.globalAlpha = 1; g.fillStyle = "#1a1838"; g.fillRect(px - .25, DK - 34, .5, 3); g.fillRect(px - 1.6, DK - 31.6, 3.2, .7); g.fillStyle = k.mix("#a98aac", "#fff0c4", pav); g.fillRect(px - 1.2, DK - 31, 2.4, 2.9); g.fillStyle = "#1a1838"; g.fillRect(px - 1.5, DK - 28.2, 3, .6); pool(px, 34, pav); if (pav > .004) streak(px, pav, 9);
      g.globalAlpha = 1;
      // the two walkers
      const a = go(-113, A, p), b = go(116.5, B, p), D = px - fx - 17, c = go(0, T, p).map((v, i) => i ? v : v * D), to = ss(.47, .52, p), tg = c[1], va = Math.max(a[1], tg), vb = Math.max(b[1], tg), ax = fx + 17 + a[0] + c[0] + to * .9, bb = fx + 17 + b[0] + c[0] - to * .9, br = sin(t * .9) * .5;
      const light = (x) => { let q = 0; for (const l of L) { const d = l - x, f = on(l) * cl(Math.exp(-d * d / 700) * 1.35 - .35) * cl(Math.abs(d) / 3); if (f > Math.abs(q)) q = d < 0 ? -f : f; } return q; };
      const inn = (x) => ss(px - 34, px - 27, x), deck = (x) => 4.4 * inn(x), arr = ss(.9, .95, p), lp = (x) => light(x) * (1 - inn(x)) + (px - x) / 12 * inn(x) * pav, sw = br + sin(t * 1.25) * arr * 1.1, turn = 1 - 2 * ss(.93, .955, p), wd = p < .75 ? 2 * ss(.555, .59, p) - 1 : turn;
      walker(g, k, bb - arr * .7, deck(bb), wd, vb, (b[0] + c[0]) * .62, 1, lp(bb), to > .5 ? -1 : 0, sw, n);
      walker(g, k, ax + arr * .7, deck(ax), 1, va, (a[0] + c[0]) * .56, 0, lp(ax), to > .5 ? 1 : 0, sw * arr, n);
      // the near rail and post of the pavilion stand in front of them
      if (bb > px - 38) { const q = o.pd.width / w, X = px - 27, Y = DK - 33.5; for (const [im, al] of [[o.pd, 1], [o.pn, n]]) { g.globalAlpha = al; g.drawImage(im, X * q, (Y + dy) * q, 19 * q, 28.6 * q, X, Y, 19, 28.6); } g.globalAlpha = 1; }
      // gulls while it is still light
      const ga = 1 - ss(.22, .42, p); if (ga > .004) { g.globalAlpha = ga * .8; g.strokeStyle = "#3c346a"; g.lineWidth = .8; g.lineCap = "round"; g.beginPath(); for (let i = 0; i < 4; i++) { const x = fx + 62 + i * 17 + sin(t * .13 + i * 1.7) * 26, y = 47 + i % 2 * 9 + sin(t * .21 + i * 2.3) * 5, f = 1.6 + sin(t * 2.6 + i * 1.9) * (.6 + .6 * sin(t * .4 + i)), z = 4.2 - i * .4; g.moveTo(x - z, y - f * .7); g.quadraticCurveTo(x - z * .45, y - f, x, y); g.quadraticCurveTo(x + z * .45, y - f, x + z, y - f * .7); } g.stroke(); }
      // dune grass near us
      g.globalAlpha = 1; g.fillStyle = g.strokeStyle = k.mix("#1d2444", "#080d20", n); g.beginPath(); g.moveTo(-1, 184); for (let x = -1; x < w + 6; x += 6) g.lineTo(x, dune(x, w)); g.lineTo(w + 6, 184); g.fill();
      g.lineWidth = .9; g.lineCap = "round"; g.beginPath(); for (const s of o.gr) { const q = s[3] + sin(t * .9 + s[0] * .05 + s[4]) * 1.8; g.moveTo(s[0], s[1]); g.quadraticCurveTo(s[0] + q * .2, s[1] - s[2] * .6, s[0] + q, s[1] - s[2]); } g.stroke();
      g.restore(); g.globalAlpha = 1;
    } };
}
