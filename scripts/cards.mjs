// Share cards for Discord: the same "My week / My month" and "Song of the week / month" pictures the log page makes,
// drawn on the runner with @napi-rs/canvas. Used by post.mjs on the weekly and monthly runs.
import fs from "node:fs";

const TZ = 3 * 3600e3, DAY = 864e5;
const dk = (t) => Math.floor((t + TZ) / DAY);
const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");   // same as the log page
const dur = (s) => { const m = Math.round(s / 60), h = Math.floor(m / 60); return h ? h + "h " + (m % 60) + "m" : m + "m"; };
const hue = (s) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360; return h; };

function loadCds(indexFile) {
  try { const h = fs.readFileSync(indexFile, "utf8"), m = h.match(/const CDS = (\[[\s\S]*?\]);\n/); return m ? JSON.parse(m[1]) : []; } catch (e) { return []; }
}
function windowFor(kind, now) {   // week: the Sunday–Saturday that just ended; month: last calendar month
  const today = dk(now);
  if (kind === "month") {
    const d = new Date(now + TZ), y = d.getUTCFullYear(), m = d.getUTCMonth();
    return { from: Date.UTC(y, m - 1, 1) - TZ, to: Date.UTC(y, m, 1) - TZ, label: new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }) };
  }
  const dow = (today + 4) % 7, end = today - dow - 1, fd = (dn) => new Date(dn * DAY).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
  return { from: (end - 6) * DAY - TZ, to: (end + 1) * DAY - TZ, label: fd(end - 6) + " – " + fd(end) };
}
export function heardSongs(ps, CDS) {   // most heard first: a song logged on its own and every track a CD play got through each count once. The recap text uses this too, so both say the same number
  const sng = new Map();
  for (const p of ps) {
    const add = (song, secs, track) => { const key = norm(song) + "\u0001" + p.artist, o = sng.get(key) || { key, song, artist: p.artist, album: p.album, track, n: 0, s: 0, solo: 0 }; o.n++; o.s += secs; if (p.song) o.solo++; sng.set(key, o); };
    if (p.song) add(p.song, p.secs, p.track);
    else { const c = CDS.find((x) => x.a === p.artist && x.t === p.album) || CDS.find((x) => x.a === p.artist && norm(x.t) === norm(p.album));
      if (c && c.tr) { let at = 0; const heard = p.secs || c.sec, from = p.disc === 2 && c.d1 || 0, to = p.disc === 1 && c.d1 || c.tr.length;   // CD 1 or CD 2 of a set: only its own tracks
        for (let i = from; i < to; i++) { const [nm, len] = c.tr[i]; if (at + len * 0.5 > heard) break; add(nm, len, i + 1); at += len; } } }
  }
  return [...sng.values()].sort((a, b) => b.n - a.n || b.s - a.s);
}
export function cardData(plays, CDS, kind, now) {   // plays: [{t, song, artist, album, secs}]
  const win = windowFor(kind, now), ps = plays.filter((p) => p.t >= win.from && p.t < win.to);
  const alb = new Map();
  for (const p of ps) {
    { const k = p.artist + "\u0001" + p.album, o = alb.get(k) || { artist: p.artist, album: p.album, s: 0 }; o.s += p.secs; alb.set(k, o); }   // as on the page: a single song counts toward its album too
  }
  const songs = heardSongs(ps, CDS);
  return { ps, secs: ps.reduce((a, p) => a + p.secs, 0), albums: ps.filter((p) => !p.song).length, songs: ps.filter((p) => p.song).length,
    days: new Set(ps.map((p) => dk(p.t))).size, span: win.label, month: kind === "month",
    topAlb: [...alb.values()].sort((a, b) => b.s - a.s)[0] || null, topSongs: songs.slice(0, 5) };
}

async function coverImage(canvasLib, CDS, artist, album) {
  const c = CDS.find((x) => x.a === artist && x.t === album) || CDS.find((x) => x.a === artist && norm(x.t) === norm(album)); if (!c || !c.c) return null;
  try {
    let buf;
    if (c.c.startsWith("data:")) buf = Buffer.from(c.c.split(",")[1], "base64");
    else { const u = /mzstatic/.test(c.c) ? c.c.replace(/\/\d+x\d+bb\./, "/600x600bb.") : c.c;
      const r = await fetch(u, { headers: { "User-Agent": "CDLogRecap/1.0 (https://github.com/J48Gaming/m4v9t2kq7x)" }, signal: AbortSignal.timeout(15000) }); if (!r.ok) return null; buf = Buffer.from(await r.arrayBuffer()); }
    return await canvasLib.loadImage(buf);
  } catch (e) { return null; }
}

function wrapText(g, text, x, y, maxW, lh, maxLines) {
  const words = String(text).split(" "); let line = "", n = 0;
  for (let i = 0; i < words.length; i++) {
    const t = line ? line + " " + words[i] : words[i];
    if (g.measureText(t).width > maxW && line) {
      if (n === maxLines - 1) { let l = line; while (l && g.measureText(l + "…").width > maxW) l = l.slice(0, -1); g.fillText(l + "…", x, y); return y; }
      g.fillText(line, x, y); line = words[i]; y += lh; n++;
    } else line = t;
  }
  let l = line; while (l && g.measureText(l).width > maxW) l = l.slice(0, -1); if (l !== line) l = l.slice(0, -1) + "…";
  g.fillText(l, x, y); return y;
}

// Draws one card; returns a PNG buffer. kind: "week" | "month" | "songweek" | "songmonth"
export async function drawCard(canvasLib, d, CDS, kind) {
  const song = kind.startsWith("song"), W = 1080, H = 1920, cv = canvasLib.createCanvas(W, H), g = cv.getContext("2d");
  const pal = song ? ["#3a2a06", "#2a1440", "#050608"] : d.month ? ["#0b2a4a", "#0b3d2e", "#050608"] : ["#0b3d2e", "#0b2a4a", "#050608"];
  const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, pal[0]); bg.addColorStop(.55, pal[1]); bg.addColorStop(1, pal[2]); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.globalAlpha = .18; g.fillStyle = song ? "#ffd34d" : "#2ee66b"; g.beginPath(); g.arc(W * .85, 260, 380, 0, 7); g.fill(); g.fillStyle = song ? "#b36bff" : "#2e8bff"; g.beginPath(); g.arc(120, H - 300, 420, 0, 7); g.fill(); g.globalAlpha = 1;
  const F = (w, s) => w + " " + s + "px Inter, 'DejaVu Sans', sans-serif";
  const cover = async (artist, album, X, Y, S) => {
    g.save(); g.shadowColor = "rgba(0,0,0,.55)"; g.shadowBlur = 60; g.fillStyle = "hsl(" + hue(album || artist) + ",45%,32%)"; g.fillRect(X, Y, S, S); g.restore();
    const im = await coverImage(canvasLib, CDS, artist, album); if (im) g.drawImage(im, X, Y, S, S);
  };
  if (!song) {
    g.fillStyle = "#cfe9dc"; g.font = F(700, 44); g.fillText(d.month ? "MY MONTH IN MUSIC" : "MY WEEK IN MUSIC", 90, 190);
    g.fillStyle = "#8fb3c9"; g.font = F(500, 36); g.fillText(d.span + " · on CD", 90, 245);
    g.fillStyle = "#ffffff"; g.font = F(800, 200); g.fillText(dur(d.secs), 80, 470);
    g.fillStyle = "#cfe9dc"; g.font = F(600, 40); g.fillText(d.albums + (d.albums === 1 ? " album" : " albums") + "  ·  " + d.songs + (d.songs === 1 ? " song" : " songs") + "  ·  " + d.days + (d.month ? " days" : "/7 days"), 90, 545);
    if (d.topAlb) {
      const X = 90, Y = 640, S = 620; await cover(d.topAlb.artist, d.topAlb.album, X, Y, S);
      g.fillStyle = "#8fb3c9"; g.font = F(700, 34); g.fillText(d.month ? "ALBUM OF THE MONTH" : "ALBUM OF THE WEEK", X, Y + S + 80);
      g.fillStyle = "#fff"; g.font = F(800, 64); const yA = wrapText(g, d.topAlb.album, X, Y + S + 155, W - 180, 72, 2);
      g.fillStyle = "#cfe9dc"; g.font = F(500, 42); g.fillText(d.topAlb.artist + " · " + dur(d.topAlb.s), X, yA + 66);
    }
    const s = d.topSongs[0];
    if (s) {
      g.fillStyle = "#8fb3c9"; g.font = F(700, 34); g.fillText("SONG ON REPEAT", 90, 1690);
      g.fillStyle = "#fff"; g.font = F(700, 54); wrapText(g, s.song + (s.n > 1 ? "  ×" + s.n : ""), 90, 1758, W - 180, 60, 1);
      g.fillStyle = "#cfe9dc"; g.font = F(500, 36); g.fillText(s.artist, 90, 1812);
    }
  } else {
    const s = d.topSongs[0];
    g.fillStyle = "#ffe9a8"; g.font = F(700, 44); g.fillText(kind === "songmonth" ? "SONG OF THE MONTH" : "SONG OF THE WEEK", 90, 190);
    g.fillStyle = "#d9c7f2"; g.font = F(500, 36); g.fillText(d.span + " · on CD", 90, 245);
    if (s) {
      const S = 600, X = (W - S) / 2, Y = 300; await cover(s.artist, s.album, X, Y, S);
      g.fillStyle = "#fff"; g.font = F(800, 84); const y1 = wrapText(g, s.song, 90, Y + S + 130, W - 180, 92, 2);
      g.fillStyle = "#ffe9a8"; g.font = F(600, 46); wrapText(g, s.artist, 90, y1 + 72, W - 180, 50, 1);
      g.fillStyle = "#d9c7f2"; g.font = F(500, 36); wrapText(g, "from " + s.album, 90, y1 + 126, W - 180, 44, 1);
      g.fillStyle = "#fff"; g.font = F(800, 64); g.fillText(s.n + "×", 90, y1 + 226); const nw = g.measureText(s.n + "×").width;
      g.fillStyle = "#d9c7f2"; g.font = F(600, 36); g.fillText("played · " + dur(s.s) + " on repeat", 90 + nw + 24, y1 + 222);
      const rest = d.topSongs.slice(1);
      if (rest.length) {
        let yy = Math.max(y1 + 330, 1430);
        g.fillStyle = "#ffe9a8"; g.font = F(700, 32); g.fillText("ALSO ON REPEAT", 90, yy); yy += 70;
        rest.forEach((x, i) => {
          if (yy > H - 130) return;
          g.fillStyle = "rgba(255,255,255,.55)"; g.font = F(800, 40); g.fillText(String(i + 2), 90, yy);
          g.fillStyle = "#fff"; g.font = F(700, 40); wrapText(g, x.song, 150, yy, W - 360, 44, 1);
          g.fillStyle = "#ffe9a8"; g.font = F(800, 40); const c2 = x.n + "×"; g.fillText(c2, W - 90 - g.measureText(c2).width, yy);
          g.fillStyle = "#d9c7f2"; g.font = F(500, 30); wrapText(g, x.artist, 150, yy + 40, W - 360, 34, 1);
          yy += 90;
        });
      }
    }
  }
  g.fillStyle = "rgba(255,255,255,.45)"; g.font = F(700, 28); g.fillText("CD LOG", W - 200, H - 50);
  return cv.toBuffer("image/png");
}

// Both cards for "week" or "month", written as PNG files. Returns [] if the canvas library isn't installed or nothing was played.
export async function makeCards(kind, plays, indexFile, now, outDir) {
  let canvasLib; try { canvasLib = await import("@napi-rs/canvas"); } catch (e) { console.log("no @napi-rs/canvas: share cards skipped"); return []; }
  const CDS = loadCds(indexFile), out = [];
  for (const k of kind === "month" ? ["month", "songmonth"] : ["week", "songweek"]) {
    const d = cardData(plays, CDS, kind === "month" ? "month" : "week", now); if (!d.ps.length) return [];
    if (k.startsWith("song") && !d.topSongs.length) continue;
    const buf = await drawCard(canvasLib, d, CDS, k), name = (k.startsWith("song") ? "song-of-the-" : "my-") + (kind === "month" ? "month" : "week") + ".png", path = outDir + "/" + name;
    fs.writeFileSync(path, buf); out.push({ path, name, kind: k, span: d.span, data: d });
  }
  return out;
}
