// Scheduled recap posts. They go to the channel of the RECAP_WEBHOOK secret when it is set, otherwise into #music-log-27 through its webhook.
// Usage: node scripts/post.mjs <weekly|monthly|onthisday|stats|milestones|teaser> <plays.json> <arrivals.json> <index.html>   (DRY=1 prints instead of posting)
import fs from "node:fs";
import { heardSongs } from "./cards.mjs";
// Shared helpers for the sync + recap scripts. Times are Damascus (UTC+3, fixed).
const TZ = 3 * 3600e3, DAY = 864e5, CHAN = "1578012957701312533";
const dayKey = (t) => Math.floor((t + TZ) / DAY);
const dayDate = (dn) => new Date(dn * DAY);                       // UTC midnight of that Damascus day
const fmtDay = (dn) => dayDate(dn).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const fmtDur = (s) => { s = Math.round(s); const h = Math.floor(s / 3600), m = Math.round((s % 3600) / 60); return h ? h + "h " + String(m).padStart(2, "0") + "m" : m + "m"; };
const clean = (s) => String(s || "").replace(/^[^\p{L}\p{N}]+/u, "").trim();
const secs = (v) => { const p = String(v || "").split(":").map(Number); return p.some(isNaN) ? 0 : p.reduce((a, x) => a * 60 + x, 0); };
// messages as stored in plays.json -> [{id,t,song,artist,album,secs}] oldest first
function toPlays(messages) {
  const out = [];
  for (const m of messages) {
    const e = (m.embeds || [])[0]; if (!e || !e.title) continue;
    const isSong = e.title.startsWith("🎶"), isAlb = e.title.startsWith("💿"); if (!isSong && !isAlb) continue;
    const title = clean(e.title), desc = String(e.description || "").replace(/\*/g, ""), f = {};
    (e.fields || []).forEach((x) => { f[x.name] = x.value; });
    let artist = desc, album = title, song = null;
    if (isSong) { const i = desc.indexOf(" · from "); artist = i < 0 ? desc : desc.slice(0, i); album = i < 0 ? "" : desc.slice(i + 8); song = title; }
    out.push({ id: (e.footer && e.footer.text) || m.id, t: Date.parse(e.timestamp || m.timestamp), song, artist, album, secs: secs(f.Length), track: parseInt(f.Track, 10) || 0, disc: song ? 0 : +(/[12]/.exec(f.Disc || "") || [0])[0], thumb: (e.thumbnail && e.thumbnail.url) || "" });
  }
  const seen = new Set();   // the same tap delivered twice carries the same id: count it once
  return out.filter((p) => !seen.has(p.id) && seen.add(p.id)).sort((a, b) => a.t - b.t);
}
const inRange = (plays, a, b) => plays.filter((p) => p.t >= a && p.t < b);   // a,b in ms UTC
const sumSecs = (ps) => ps.reduce((a, p) => a + p.secs, 0);
function topBy(ps, keyf, weight) {
  const m = new Map(); for (const p of ps) { const k = keyf(p); if (!k) continue; const o = m.get(k.key) || { ...k, n: 0, s: 0 }; o.n++; o.s += p.secs; m.set(k.key, o); }
  return [...m.values()].sort((x, y) => (weight === "n" ? (y.n - x.n) || (y.s - x.s) : (y.s - x.s) || (y.n - x.n)));
}
const albumKey = (p) => p.album ? { key: p.artist + "|" + p.album, artist: p.artist, album: p.album } : null;
const songKey = (p) => p.song ? { key: p.artist + "|" + p.song, artist: p.artist, song: p.song, album: p.album, track: p.track } : null;
function streak(plays, nowMs) {   // consecutive Damascus days with a play, counting back from today (or yesterday if nothing yet today)
  const days = new Set(plays.map((p) => dayKey(p.t))); let d = dayKey(nowMs); if (!days.has(d)) d--; let n = 0; while (days.has(d)) { n++; d--; } return n;
}
const arrivalsIn = (arr, aDn, bDn) => (arr || []).filter((x) => { const d = Date.parse(x.received + "T00:00:00Z") / DAY; return d >= aDn && d < bDn; });

const [kind = "weekly", playsFile = "data/plays.json", arrFile = "arrivals.json", indexFile = "index.html"] = process.argv.slice(2);
const now = process.env.NOW ? Date.parse(process.env.NOW) : Date.now();
let msgs = []; try { msgs = JSON.parse(fs.readFileSync(playsFile, "utf8")).messages || []; } catch (e) { console.log("no plays yet"); process.exit(0); }
let arr = []; try { arr = JSON.parse(fs.readFileSync(arrFile, "utf8")).arrivals || []; } catch (e) {}
const plays = toPlays(msgs), today = dayKey(now), at = (dn) => dn * DAY - TZ;   // ms UTC of a Damascus day start
const GREEN = 0x2ee66b, BLUE = 0x2e8bff, plural = (n, w) => n + " " + w + (n === 1 ? "" : "s");
const albLine = (a) => "**" + a.album + "** · " + a.artist;

// ---- fun facts: Wikipedia first, then iTunes, then what the CD data itself knows ----
const MOCK = process.env.MOCK ? JSON.parse(fs.readFileSync(process.env.MOCK, "utf8")) : null;   // tests only: { "<url fragment>": <json or null> }
const UA = "CDLogRecap/1.0 (https://github.com/J48Gaming/m4v9t2kq7x; personal listening log)";
async function getJSON(url) {
  try {
    if (MOCK) { const k = Object.keys(MOCK).find((x) => url.includes(x)); return k === undefined ? null : MOCK[k]; }
    const r = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" }, signal: AbortSignal.timeout(12000) });
    return r.ok ? await r.json() : null;
  } catch (e) { return null; }
}
const norm = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/&/g, "and").replace(/\([^)]*\)|\[[^\]]*\]/g, "").replace(/^the /, "").replace(/[^a-z0-9]/g, "");
function loadCds(file) {   // the CDS list inside index.html: artist, title, year, tracks [name, seconds]
  try {
    const h = fs.readFileSync(file, "utf8"), i = h.indexOf("const CDS = ["); if (i < 0) return [];
    let j = i + 12, d = 0, str = false, esc = false;
    for (; j < h.length; j++) {
      const c = h[j];
      if (str) { if (esc) esc = false; else if (c === "\\") esc = true; else if (c === '"') str = false; continue; }
      if (c === '"') str = true; else if (c === "[") d++; else if (c === "]") { d--; if (d === 0) { j++; break; } }
    }
    return JSON.parse(h.slice(i + 12, j));
  } catch (e) { return []; }
}
const CDS = loadCds(indexFile);
const cdFor = (artist, album) => CDS.find((c) => norm(c.a) === norm(artist) && norm(c.t) === norm(album)) || CDS.find((c) => norm(c.a) === norm(artist) && norm(album).length > 3 && (norm(c.t).includes(norm(album)) || norm(album).includes(norm(c.t))));
const mmss = (s) => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
const KEYS = /released|recorded|produc|debut|number[- ]one|number \d|sold|certified|grammy|chart|first|longest|inspired|written|wrote|concept|sessions|rock opera|reviews|critic|tour/i;
function factsFrom(extract, max) {   // up to `max` informative sentences from a Wikipedia intro
  const text = String(extract || "").replace(/\n+/g, " ").replace(/\s*\((?:[^()]*(?:pronounced|born |listen)[^()]*|[^()]*[^\x00-\x7fÀ-ɏ–—’][^()]*)\)/g, "").replace(/\s+/g, " ").trim();
  const sents = text.split(/(?<=[.!?])\s+(?=[A-Z"“])/).map((s) => s.trim()).filter(Boolean);
  const scored = sents.map((s, i) => ({ s, i, sc: (/\d/.test(s) ? 2 : 0) + (KEYS.test(s) ? 1 : 0) + (i === 0 ? 1.5 : 0) - (s.length > 160 ? 1.5 : 0) }))
    .filter((x) => x.s.length >= 40 && x.s.length <= (x.i === 0 ? 300 : 240) && !/^(however|but|and|also)\b/i.test(x.s));
  return scored.sort((a, b) => b.sc - a.sc || a.i - b.i).slice(0, max).sort((a, b) => a.i - b.i).map((x) => x.s);
}
async function wiki(title, artist, kind) {   // facts only from a page that really is that album/song by that artist
  const q = encodeURIComponent(title + " " + artist + (kind === "album" ? " album" : " song"));
  const j = await getJSON("https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=" + q + "&gsrlimit=6&prop=extracts&exintro=1&explaintext=1&exlimit=6&format=json&formatversion=2");
  const pages = ((j && j.query && j.query.pages) || []).slice().sort((a, b) => (a.index || 0) - (b.index || 0));
  const kindRe = kind === "album" ? /\b(album|soundtrack|compilation|EP|mixtape)\b/ : /\b(song|single|ballad|composition|instrumental)\b/;
  for (const p of pages) {
    if (norm(String(p.title).replace(/\s*\([^)]*\)\s*$/, "")) !== norm(title)) continue;
    const ex = String(p.extract || ""), pageTitle = p.title, first = ex.split(/(?<=[.!?])\s/)[0] || "";
    if (!norm(ex.slice(0, 450)).includes(norm(artist)) || !kindRe.test(first)) continue;
    const f = factsFrom(ex, 3); if (f.length) { f.page = pageTitle; f.intro = ex; return f; }
  }
  return [];
}
const ABOUT = /\b(lyrics?|lyrical|about|themes?|themed|meaning|narrat\w+|metaphor\w*|depict\w*|describ\w+|story|inspired|refers?|reference[sd]?)\b/i, NOT_ABOUT = /\b(chart\w*|certified|sales|sold|ranked|cover(?:ed)?|streams?|platinum|b-side|released as a single)\b/i;
async function songMeaning(f) {   // what the song is about, from the Wikipedia article body (outside the intro); no lyrics are quoted
  if (!f || !f.page) return [];
  const j = await getJSON("https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&format=json&formatversion=2&titles=" + encodeURIComponent(f.page));
  const ex = String((((j && j.query && j.query.pages) || [])[0] || {}).extract || ""), intro = new Set(String(f.intro || "").split(/(?<=[.!?])\s+/).map((x) => x.trim()));
  const text = ex.split("\n").filter((l) => l.trim() && !/^=+ .* =+$/.test(l.trim())).join(" ").replace(/\s+/g, " ");
  const sents = text.split(/(?<=[.!?])\s+(?=[A-Z"“])/).map((x) => x.trim()).filter((x) => x.length >= 50 && x.length <= 260 && !intro.has(x) && ABOUT.test(x) && !NOT_ABOUT.test(x) && !/^(however|but|and|also)\b/i.test(x));
  const scored = sents.map((x, i) => ({ x, i, sc: (/\blyrics?|lyrical\b/i.test(x) ? 2 : 0) + (/\bsong\b/i.test(x) ? 1 : 0) + (/\d/.test(x) ? 0.5 : 0) }));
  return scored.sort((a, b) => b.sc - a.sc || a.i - b.i).slice(0, 4).sort((a, b) => a.i - b.i).map((o) => o.x);
}
async function itunes(album, artist) {
  const j = await getJSON("https://itunes.apple.com/search?media=music&entity=album&limit=6&term=" + encodeURIComponent(album + " " + artist));
  const r = ((j && j.results) || []).find((x) => norm(x.collectionName).startsWith(norm(album)) && norm(x.artistName).includes(norm(artist)));
  if (!r || !r.releaseDate) return [];
  const d = new Date(r.releaseDate).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
  return ["Released " + d + (r.trackCount ? " with " + r.trackCount + " tracks" : "") + (r.primaryGenreName ? " (" + r.primaryGenreName + ")" : "") + "."];
}
function localAlbumFacts(alb) {
  const cd = cdFor(alb.artist, alb.album); if (!cd) return [];
  const out = ["Came out in " + cd.y + (cd.tr && cd.tr.length ? ", " + cd.tr.length + " tracks" : "") + (cd.sec ? ", " + fmtDur(cd.sec) + " front to back" : "") + "."];
  if (cd.tr && cd.tr.length > 1) { const L = cd.tr.reduce((a, t) => (t[1] > a[1] ? t : a)); out.push("Its longest track is " + L[0] + " (" + mmss(L[1]) + ")."); }
  return out;
}
function localSongFacts(song) {
  const cd = cdFor(song.artist, song.album), out = [];
  if (cd && cd.tr && song.track >= 1 && song.track <= cd.tr.length) {
    out.push("Track " + song.track + " of " + cd.tr.length + " on **" + cd.t + "** (" + cd.y + ").");
    const lens = cd.tr.map((t) => t[1]), me = lens[song.track - 1];
    if (me === Math.max(...lens)) out.push("It's the longest track on the album."); else if (me === Math.min(...lens)) out.push("It's the shortest track on the album.");
  } else if (song.album) out.push("From **" + song.album + "**.");
  return out;
}
async function albumFacts(alb) {
  let f = await wiki(alb.album, alb.artist, "album"); const page = f.page, src = f.length ? ["Wikipedia"] : [];
  if (f.length < 2) { const i = await itunes(alb.album, alb.artist); if (i.length) { f = f.concat(i); src.push("iTunes"); } }
  if (f.length < 2) f = f.concat(localAlbumFacts(alb));
  return { facts: f.slice(0, 4), src, page };
}
async function songFacts(song) {
  let f = await wiki(song.song, song.artist, "song"); const page = f.page, src = f.length ? ["Wikipedia"] : [], meaning = await songMeaning(f);
  if (f.length < 2) f = f.concat(localSongFacts(song));
  return { facts: f.slice(0, 4), src, meaning, page };
}
const bullets = (facts) => facts.map((x) => "• " + x).join("\n");
const clip = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…");
const tidy = (facts) => facts.slice(0, 2).map((x) => clip(x, 170));
const quote = (facts) => facts.length ? "\n" + tidy(facts).map((x) => "> " + x).join("\n") : "";
// ---- links and covers: Genius (lyrics + annotations), Apple Music, Wikipedia ----
const wikiUrl = (page) => "https://en.wikipedia.org/wiki/" + encodeURIComponent(String(page).replace(/ /g, "_"));
async function genius(song, artist) {   // the song's own Genius page if the search finds it, otherwise a Genius search for it
  const q = song + " " + artist, j = await getJSON("https://genius.com/api/search/song?per_page=5&q=" + encodeURIComponent(q));
  const hits = ((((j && j.response && j.response.sections) || [])[0] || {}).hits || []).map((h) => h.result || {});
  const hit = hits.find((r) => r.url && norm(r.title).startsWith(norm(song)) && norm((r.primary_artist || {}).name).includes(norm(artist).slice(0, 6)));
  return hit ? hit.url : "https://genius.com/search?q=" + encodeURIComponent(q);
}
async function apple(album, artist, song) {   // big cover art + Apple Music link from the iTunes search
  const j = await getJSON("https://itunes.apple.com/search?media=music&limit=8&entity=" + (song ? "song" : "album") + "&term=" + encodeURIComponent((song || album) + " " + artist));
  const r = ((j && j.results) || []).find((x) => norm(x.artistName).includes(norm(artist).slice(0, 6)) && (song ? norm(x.trackName).startsWith(norm(song)) : norm(x.collectionName).startsWith(norm(album))));
  if (!r) return {};
  return { art: r.artworkUrl100 ? r.artworkUrl100.replace(/\/\d+x\d+bb\./, "/600x600bb.") : "", url: song ? r.trackViewUrl : r.collectionViewUrl };
}
const coverFor = (artist, album, ps) => { const cd = cdFor(artist, album); if (cd && cd.c) return cd.c.replace(/\/\d+x\d+bb\./, "/600x600bb."); const p = ps.find((x) => x.artist === artist && x.album === album && x.thumb); return p ? p.thumb : ""; };
const links = (arr) => arr.filter((x) => x[1]).map(([t, u]) => "[" + t + "](" + u + ")").join("  ·  ");
async function artistFact(artist) {   // one line about the artist, only from their own Wikipedia page
  const j = await getJSON("https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=" + encodeURIComponent(artist + " band OR musician OR singer") + "&gsrlimit=6&prop=extracts&exintro=1&explaintext=1&exlimit=6&format=json&formatversion=2");
  const pages = ((j && j.query && j.query.pages) || []).slice().sort((a, b) => (a.index || 0) - (b.index || 0));
  for (const pg of pages) {
    if (norm(String(pg.title).replace(/\s*\([^)]*\)\s*$/, "")) !== norm(artist)) continue;
    const ex = String(pg.extract || ""), first = ex.split(/(?<=[.!?])\s/)[0] || "";
    if (!/\b(band|musician|singer|duo|group|rapper|composer|DJ|producer|songwriter|guitarist|artist)\b/i.test(first)) continue;
    const f = factsFrom(ex, 3), pick = f.find((x, i) => i > 0 && /\d/.test(x)) || f[1] || f[0];
    if (pick) return { text: pick, page: pg.title };
  }
  return null;
}
function weekTop(dnEnd) { const ps = inRange(plays, at(dnEnd - 7), at(dnEnd)); return { alb: topBy(ps, albumKey)[0] || null, song: heardSongs(ps, CDS)[0] || null }; }
function runOf(dnEnd, keyOf) {   // how many weeks in a row (ending with this one) had the same winner
  const k = keyOf(weekTop(dnEnd)); if (!k) return 0; let n = 1;
  while (n < 52 && keyOf(weekTop(dnEnd - 7 * n)) === k) n++;
  return n;
}
function shelfPick(dnNow) {   // a CD on the shelf you haven't touched in 30+ days (or ever, since the log began)
  const first = plays.length ? dayKey(plays[0].t) : dnNow, last = new Map();
  for (const p of plays) { const c = cdFor(p.artist, p.album); if (c) last.set(c.id, Math.max(last.get(c.id) || 0, p.t)); }
  const newish = new Set(arr.filter((x) => dnNow - Date.parse(x.received + "T00:00:00Z") / DAY < 14).map((x) => norm(x.artist) + "|" + norm(x.title)));
  const pool = CDS.filter((c) => !newish.has(norm(c.a) + "|" + norm(c.t))).map((c) => ({ c, last: last.get(c.id) || 0 })).filter((x) => !x.last || dnNow - dayKey(x.last) >= 30);
  if (!pool.length) return null;
  const never = pool.filter((x) => !x.last), from = never.length && dnNow - first < 30 ? never : pool.sort((a, b) => a.last - b.last).slice(0, Math.max(5, Math.ceil(pool.length / 3)));
  const x = from[Math.floor(dnNow / 7) % from.length];   // a different pick each week, but the same one if the recap is re-run
  return { cd: x.c, days: x.last ? dnNow - dayKey(x.last) : null, sinceStart: dnNow - first };
}
const splitOf = (o) => "\n-# " + (o.solo === o.n ? (o.n > 1 ? "all " : "") + "on its own" : !o.solo ? (o.n > 1 ? "all " : "") + "as part of the full CD" : o.solo + " on its own, " + (o.n - o.solo) + " as part of the full CD");   // J asked: how many of the plays were the song alone
async function weekly() {
  const a = today - 7, ps = inRange(plays, at(a), at(today));
  if (!ps.length) return null;
  const alb = topBy(ps, albumKey)[0], song = heardSongs(ps, CDS)[0], nc = arrivalsIn(arr, a, today);
  const none = { facts: [], src: [] };
  const [af, sf, aa, sa, gl, art] = await Promise.all([alb ? albumFacts(alb) : none, song ? songFacts(song) : none, alb ? apple(alb.album, alb.artist) : {}, song ? apple(song.album, song.artist, song.song) : {}, song ? genius(song.song, song.artist) : "", alb ? artistFact(alb.artist) : null]);
  const albRun = runOf(today, (w) => w.alb && w.alb.key), songRun = runOf(today, (w) => w.song && w.song.key);
  const days = new Set(ps.map((p) => dayKey(p.t))).size, nAlb = ps.filter((p) => !p.song).length, nSong = ps.filter((p) => p.song).length, st = streak(plays, now);
  const total = sumSecs(ps), embeds = [];
  embeds.push({ title: "📊 Your week in music", color: GREEN,
    description: "## ⏱️ " + fmtDur(total) + "\n-# " + fmtDay(a) + " – " + fmtDay(today - 1) + "\n\n" +
      "💿 **" + nAlb + "** " + (nAlb === 1 ? "album" : "albums") + "  ·  🎶 **" + nSong + "** " + (nSong === 1 ? "song" : "songs") + "  ·  📅 **" + days + "**/7 days" + (st > 1 ? "  ·  🔥 **" + st + "**-day streak" : "") +
      (total >= 5400 ? "\n-# about " + (total / 5400).toFixed(1) + " football matches of music" : "") + vsLastWeek(total) + roadToTame() });
  if (alb) {
    const cover = aa.art || coverFor(alb.artist, alb.album, ps), cd = cdFor(alb.artist, alb.album);
    const e = { author: { name: "💿  ALBUM OF THE WEEK" }, title: alb.album, color: 0x2e8bff, url: aa.url || (af.page ? wikiUrl(af.page) : undefined),
      description: clip("by **" + alb.artist + "**  ·  " + fmtDur(alb.s) + " this week" + (albRun > 1 ? "\n🔁 **Album of the week " + albRun + " weeks running**" : "") + "\n" + quote(af.facts), 1500), fields: [] };
    if (cd && cd.y) e.fields.push({ name: "Released", value: String(cd.y), inline: true });
    if (cd && cd.tr && cd.tr.length) e.fields.push({ name: "Tracks", value: String(cd.tr.length), inline: true });
    if (cd && cd.sec) e.fields.push({ name: "Runtime", value: fmtDur(cd.sec), inline: true });
    if (art) e.fields.push({ name: "🎤 About " + alb.artist, value: clip("> " + art.text, 600) });
    const l = links([["Apple Music", aa.url], ["Wikipedia", af.page && wikiUrl(af.page)], ["Genius", "https://genius.com/search?q=" + encodeURIComponent(alb.album + " " + alb.artist)]]);
    if (l) e.fields.push({ name: "🔗 Listen & read", value: l });
    if (cover) e.image = { url: cover };
    embeds.push(e);
  }
  if (song) {
    const cover = sa.art || coverFor(song.artist, song.album, ps);
    const e = { author: { name: "🎶  SONG OF THE WEEK" }, title: song.song, url: gl, color: 0xffd34d,
      description: clip("by **" + song.artist + "**" + (song.album ? "  ·  from *" + song.album + "*" : "") + "\n" + (song.n > 1 ? "🔁 played **" + song.n + "×**" : "played once") + "  ·  " + fmtDur(song.s) + splitOf(song) + (songRun > 1 ? "\n🔥 **Song of the week " + songRun + " weeks in a row**" : "") + "\n" + quote(sf.facts), 1500), fields: [] };
    if (sf.meaning && sf.meaning.length) e.fields.push({ name: "📝 Lyric breakdown", value: clip(sf.meaning.map((x) => "• " + clip(x, 260)).join("\n"), 1020) });
    else e.fields.push({ name: "📝 Lyric breakdown", value: "Wikipedia doesn't explain this one, so read what the lines mean on Genius ↓" });
    e.fields.push({ name: "🔗 Lyrics & more", value: links([["📖 Lyrics & annotations on Genius", gl], ["Apple Music", sa.url], ["Wikipedia", sf.page && wikiUrl(sf.page)]]) });
    if (cover) e.thumbnail = { url: cover };
    embeds.push(e);
  }
  const lastPick = shelfPick(today - 7);   // 17: last week's "from the shelf" CD was the challenge
  if (lastPick && inRange(plays, at(today - 14), at(today - 7)).length) { const c = lastPick.cd, done = ps.some((p) => cdFor(p.artist, p.album) === c); embeds.push({ title: (done ? "✅" : "❌") + " Last week's challenge: " + c.t, color: done ? 0x2ee66b : 0x7d8a93, description: done ? "You dug it out and played it. Nice." : "It's still waiting on the shelf." }); }
  const sh = shelfPick(today);
  if (sh) { const c = sh.cd, e = { author: { name: "🎯  THIS WEEK'S CHALLENGE · FROM THE SHELF" }, title: c.t, color: 0x7d8a93, description: "by **" + c.a + "**" + (c.y ? " (" + c.y + ")" : "") + "\n" + (sh.days != null ? "You haven't spun this one in **" + sh.days + " days**." : "Not played once since the log began " + plural(sh.sinceStart, "day") + " ago.") + " Give it a go this week?" };
    if (c.c) e.thumbnail = { url: c.c.replace(/\/\d+x\d+bb\./, "/300x300bb.") }; embeds.push(e); }
  if (nc.length) embeds.push({ title: "🆕 " + plural(nc.length, "new CD") + " this week", color: 0x9b6bff, description: clip(nc.slice(0, 8).map((x) => "`" + x.title + "`").join("  ") + (nc.length > 8 ? "  + " + (nc.length - 8) + " more" : ""), 1000) });
  embeds.recapSources = [...new Set([...af.src, ...sf.src, ...(art ? ["Wikipedia"] : []), ...(aa.url || sa.url ? ["Apple Music"] : [])])];
  return embeds;
}
const wrappedOpens = (nowMs) => { const d = new Date(nowMs + TZ), y = d.getUTCMonth() >= 10 ? d.getUTCFullYear() + 1 : d.getUTCFullYear(); return { year: y, dn: Date.UTC(y, 10, 1) / DAY }; };   // the year's Wrapped unlocks on 1 Nov
const TEASE = ["It already knows your most-played song. It's not telling.", "Somewhere in there is a CD you didn't expect to love this much.", "Every tap counts. The ending is being written now.", "The numbers are piling up quietly. No spoilers.", "There's a stat in there you'll want to screenshot.", "Keep spinning. The reveal is worth it."];
function rotationLine(ps) {   // how much of the shelf got played this month
  if (!CDS.length) return ""; const played = new Set(ps.map((p) => { const c = cdFor(p.artist, p.album); return c ? c.id : null; }).filter(Boolean));
  return "\n🔥 Rotation: **" + played.size + "** of " + CDS.length + " CDs played, " + (CDS.length - played.size) + " untouched" + (played.size ? " · see ⋯ → Rotation on the log page" : "");
}
async function monthly() {
  const d = new Date(now + TZ), y = d.getUTCMonth() ? d.getUTCFullYear() : d.getUTCFullYear() - 1, m = d.getUTCMonth() ? d.getUTCMonth() - 1 : 11;
  const a = Date.UTC(y, m, 1) / DAY, b = Date.UTC(y, m + 1, 1) / DAY, ps = inRange(plays, at(a), at(b)); if (!ps.length) return null;
  const nc = arrivalsIn(arr, a, b), name = new Date(Date.UTC(y, m, 1)).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
  const alb = topBy(ps, albumKey)[0], song = heardSongs(ps, CDS)[0], artists = topBy(ps, (p) => ({ key: p.artist, artist: p.artist }))[0];
  const days = new Set(ps.map((p) => dayKey(p.t))).size, total = sumSecs(ps), nAlb = ps.filter((p) => !p.song).length, nSong = ps.filter((p) => p.song).length;
  const [aa, gl] = await Promise.all([alb ? apple(alb.album, alb.artist) : {}, song ? genius(song.song, song.artist) : ""]);
  const fav = artists ? topBy(ps.filter((p) => p.artist === artists.artist), albumKey)[0] : null;
  const wholeYear = m === 11 && dayKey(plays[0].t) >= a ? "\n📀 This is also your whole **" + y + "** on CD: the log began on " + fmtDay(dayKey(plays[0].t)) : "";   // 2026 only: the log started in December, so the year has the same numbers (J chose one line over a second post)
  const embeds = [{ title: "🗓️ " + name + " in music", color: BLUE,
    description: "## ⏱️ " + fmtDur(total) + "\n-# " + fmtDay(a) + " – " + fmtDay(b - 1) + "\n\n💿 **" + nAlb + "** albums  ·  🎶 **" + nSong + "** songs  ·  📅 **" + days + "** days listened" + (nc.length ? "  ·  🆕 **" + nc.length + "** new CDs" : "") + (artists ? "\n🔮 Poll answer: **" + (alb ? alb.album : "?") + "** topped the month\n🎤 Artist of the month: **" + artists.artist + "** (" + fmtDur(artists.s) + (fav ? ", mostly *" + fav.album + "*" : "") + ")" : "") + rotationLine(ps) + wholeYear }];
  if (alb) { const e = { author: { name: "💿  ALBUM OF THE MONTH" }, title: alb.album, url: aa.url, color: 0x2e8bff, description: "by **" + alb.artist + "**  ·  " + fmtDur(alb.s) + "  ·  " + plural(alb.n, "play") }; const cv = aa.art || coverFor(alb.artist, alb.album, ps); if (cv) e.image = { url: cv }; embeds.push(e); }
  if (song) { const e = { author: { name: "🎶  SONG OF THE MONTH" }, title: song.song, url: gl, color: 0xffd34d, description: "by **" + song.artist + "**" + (song.album ? "  ·  from *" + song.album + "*" : "") + "\n🔁 played **" + song.n + "×**" + splitOf(song) + "\n[📖 Lyrics & annotations on Genius](" + gl + ")" }; const cv = coverFor(song.artist, song.album, ps); if (cv) e.thumbnail = { url: cv }; embeds.push(e); }
  const w = wrappedOpens(now), left = w.dn - dayKey(now);
  if (left > 0) embeds.push({ title: "🎁 Your " + w.year + " Wrapped unlocks in " + plural(left, "day"), color: 0x2ee66b, description: "_" + TEASE[(m + y) % TEASE.length] + "_\n-# opens 1 Nov " + w.year + " · no peeking" });
  embeds.recapSources = aa.url ? ["Apple Music"] : [];
  embeds.highlights = monthHighlights(ps, a, b, name);
  embeds.pinIndex = alb ? 1 : -1; embeds.monthName = name;
  return embeds;
}
// ---- Wrapped teasers: one mystery stat on the 15th of Jan, Mar, May, Jul, Sep and Oct; the answers are in the Wrapped ----
function wrappedWindow(nowMs) { const w = wrappedOpens(nowMs), y = w.year, start = y === 2027 ? Date.UTC(2026, 11, 1) / DAY : Date.UTC(y - 1, 10, 1) / DAY; return { year: y, a: start, b: w.dn }; }
function teaser() {
  const d = new Date(now + TZ), m = d.getUTCMonth(), slot = [0, 2, 4, 6, 8, 9].indexOf(m);
  if (slot < 0 && !process.env.FORCE) return null;
  const w = wrappedWindow(now), ps = inRange(plays, at(w.a), at(dayKey(now) + 1)); if (ps.length < 10) return null;
  const albs = topBy(ps, albumKey), songs = topBy(ps, songKey, "n"), arts = topBy(ps, (p) => ({ key: p.artist, artist: p.artist }));
  const daysOf = (a) => new Set(ps.filter((p) => p.artist === a.artist && p.album === a.album).map((p) => dayKey(p.t))).size;
  const total = new Set(ps.map((p) => dayKey(p.t))).size, span = dayKey(now) - w.a + 1, cd3 = albs[2] && cdFor(albs[2].artist, albs[2].album);
  const pool = [
    albs[0] && "Your **#1 album** so far has been played on **" + daysOf(albs[0]) + " different days**. Any guesses which one?",
    songs[0] && songs[0].n > 1 && "One song has been on repeat **" + songs[0].n + " times** this Wrapped year. You'll find out which on 1 November.",
    arts[0] && "Your top artist has kept you company for **" + fmtDur(arts[0].s) + "** so far.",
    "You've listened on **" + total + " of " + span + " days** this Wrapped year. Your longest streak is waiting in the Wrapped.",
    cd3 && cd3.y && "Your **#3 album** came out in the **" + Math.floor(cd3.y / 10) * 10 + "s**.",
    albs[0] && "Your most-played album has taken up **" + fmtDur(albs[0].s) + "** of your year. That's " + Math.round(100 * albs[0].s / sumSecs(ps)) + "% of everything you've played."
  ].filter(Boolean);
  const pick = pool[(slot < 0 ? m : slot) % pool.length], left = w.b - dayKey(now);
  return { title: "🔮 Wrapped teaser", color: 0xb36bff, description: pick + "\n\n-# 🎁 " + w.year + " Wrapped unlocks in " + plural(left, "day") + " · no answers until then" };
}
// ---- milestones: posted by the sync job the moment a total crosses a line (compares the log before and after the sync) ----
const HOURS = [5, 10, 25, 50, 75, 100, 150, 200, 250, 300, 400, 500, 750, 1000], COUNTS = [50, 100, 250, 500, 750, 1000, 1500, 2000, 3000, 5000];
function milestones() {
  if (!process.env.PREV || !fs.existsSync(process.env.PREV)) return null;
  let before = []; try { before = toPlays(JSON.parse(fs.readFileSync(process.env.PREV, "utf8")).messages || []); } catch (e) { return null; }
  if (!before.length) return null;
  const crossed = (list, x0, x1) => list.filter((v) => x0 < v && v <= x1), lines = [];
  const h0 = sumSecs(before) / 3600, h1 = sumSecs(plays) / 3600;
  crossed(HOURS, h0, h1).forEach((v) => lines.push("⏱️ **" + v + " hours** of CDs since the log began"));
  crossed(COUNTS, before.length, plays.length).forEach((v) => lines.push("🎧 **" + v + " plays** logged"));
  const cds = (ps) => new Set(ps.map((p) => { const c = cdFor(p.artist, p.album); return c ? c.id : null; }).filter(Boolean)).size, c0 = cds(before), c1 = cds(plays);
  crossed([10, 20, 30, 40, 50, 60, 75, 100], c0, c1).forEach((v) => lines.push("💿 **" + v + " different CDs** played"));
  if (CDS.length && c0 < CDS.length && c1 >= CDS.length) lines.push("🏆 **Every CD on your shelf** has now been played at least once");
  if (!lines.length) return null;
  const last = plays[plays.length - 1];
  return { title: "🏁 Milestone" + (lines.length > 1 ? "s" : "") + " unlocked", color: 0xffd34d, description: lines.join("\n") + (last ? "\n-# reached with " + (last.song ? "*" + last.song + "*" : "*" + last.album + "*") + " by " + last.artist : "") };
}
function onthisday() {   // a card per look-back date that had plays: cover, what topped that day, how long you listened
  const d = new Date(now + TZ), D = d.getUTCDate(), M = d.getUTCMonth(), Y = d.getUTCFullYear(), embeds = [];
  for (const [label, yy, mm, col] of [["A year ago", Y - 1, M, 0xffd34d], ["6 months ago", M >= 6 ? Y : Y - 1, (M + 6) % 12, 0xb36bff], ["A month ago", M ? Y : Y - 1, (M + 11) % 12, BLUE]]) {
    const dn = Date.UTC(yy, mm, D) / DAY; if (new Date(dn * DAY).getUTCDate() !== D) continue;
    const ps = inRange(plays, at(dn), at(dn + 1)); if (!ps.length) continue;
    const albs = topBy(ps, albumKey), alb = albs[0], song = topBy(ps, songKey, "n")[0];
    const e = { author: { name: "🕰️  ON THIS DAY · " + label.toUpperCase() }, title: alb.album, color: col,
      description: "by **" + alb.artist + "**  ·  " + fmtDay(dn) + " " + new Date(dn * DAY).getUTCFullYear() + "\n⏱️ " + fmtDur(sumSecs(ps)) + " of music that day" + (albs.length > 1 ? "  ·  " + plural(albs.length - 1, "other CD") : "") + (song ? "\n🎶 You had **" + song.song + "** on" + (song.n > 1 ? " (" + song.n + "×)" : "") : "") + "\n-# put it back on today?" };
    const cv = coverFor(alb.artist, alb.album, ps); if (cv) e.thumbnail = { url: cv };
    embeds.push(e);
  }
  return embeds.length ? embeds : null;
}

// =====================================================================================================================
// Added Dec 2026: week vs last week, Road to Tame Impala, month highlights, anniversaries, song fact, quiz,
// after-sync jobs (queue summary, now spinning, shelf milestones, sync health), cover collage, threads and pins.
// =====================================================================================================================
const signed = (s) => (s >= 0 ? "+" : "−") + fmtDur(Math.abs(s));
function vsLastWeek(total) {   // 16: this week against the 7 days before it
  const prev = sumSecs(inRange(plays, at(today - 14), at(today - 7))); if (!prev && !total) return "";
  return "\n📈 " + (prev ? signed(total - prev) + " vs last week (" + fmtDur(prev) + ")" : "first week with music");
}
const TAME = Date.UTC(2027, 5, 9) / DAY;   // Tame Impala, Rotterdam Ahoy, Wed 9 Jun 2027
function roadToTame() {   // 14: countdown with how many Tame Impala plays so far
  const left = TAME - today; if (left < 0 || left > 400) return "";
  const n = plays.filter((p) => norm(p.artist) === norm("Tame Impala")).length;
  return "\n🎟️ Road to Tame Impala: **" + plural(left, "day") + "** to Rotterdam · " + plural(n, "Tame Impala play") + " so far";
}
function tameRecap(force) {   // the week before the concert
  if (today !== TAME - 7 && !force) return null;
  const tp = plays.filter((p) => norm(p.artist) === norm("Tame Impala")), alb = topBy(tp, albumKey)[0], song = topBy(tp, songKey, "n")[0];
  return { title: "🎟️ One week to Tame Impala", color: 0xff7a3d, description: "Rotterdam Ahoy, Wed 9 Jun.\n\n" + (tp.length ? "You've played Tame Impala **" + plural(tp.length, "time") + "** (" + fmtDur(sumSecs(tp)) + ")" + (alb ? "\n💿 Most played: **" + alb.album + "**" : "") + (song ? "\n🎶 On repeat: **" + song.song + "**" : "") : "No Tame Impala plays logged yet. Seven days to fix that.") };
}
function monthHighlights(ps, a, b, name) {   // 15 rivalry, 12 honeymoon, D10 album pairs
  const out = [], albs = topBy(ps, albumKey);
  if (albs.length >= 2) {
    const [x, y] = albs, w = x.s >= y.s ? x : y;
    out.push({ title: "⚔️ Album rivalry · " + name, color: 0xff4d6d, description: "**" + x.album + "** (" + x.artist + ")\n" + plural(x.n, "play") + " · " + fmtDur(x.s) + "\n\n**vs**\n\n**" + y.album + "** (" + y.artist + ")\n" + plural(y.n, "play") + " · " + fmtDur(y.s) + "\n\n🏆 **" + w.album + "** wins by " + fmtDur(Math.abs(x.s - y.s)) });
  }
  const arrived = arrivalsIn(arr, a, b);
  if (arrived.length) {
    const lines = arrived.map((x) => { const d0 = Date.parse(x.received + "T00:00:00Z") / DAY, mine = (pp) => norm(pp.album) === norm(x.title) && (!x.artist || norm(pp.artist) === norm(x.artist));
      const first = inRange(plays, at(d0), at(d0 + 7)).filter(mine).length, later = inRange(plays, at(d0 + 7), at(d0 + 37)).filter(mine).length;
      return { x, first, later }; }).sort((p, q) => q.first - p.first);
    out.push({ title: "🆕 New-CD honeymoon", color: 0x9b6bff, description: clip(lines.map((l) => "**" + l.x.title + "** · " + plural(l.first, "play") + " in its first week" + (l.later ? " · still spinning ✅" : l.first && at(Date.parse(l.x.received + "T00:00:00Z") / DAY + 37) <= now ? " · faded" : "")).join("\n"), 1800) });
  }
  const albPlays = ps.filter((p) => !p.song), pairs = new Map();
  for (let i = 1; i < albPlays.length; i++) { const p0 = albPlays[i - 1], p1 = albPlays[i]; if (p0.album === p1.album || p1.t - (p0.t + p0.secs * 1000) > 2 * 3600e3) continue; const k = p0.album + " → " + p1.album; pairs.set(k, (pairs.get(k) || 0) + 1); }
  const pr = [...pairs.entries()].filter(([, n]) => n >= 3).sort((x, y) => y[1] - x[1]).slice(0, 3);
  if (pr.length) out.push({ title: "🔗 Album pairs", color: 0x2ec4b6, description: pr.map(([k, n]) => "**" + k + "**, " + n + " times").join("\n") + "\n-# played back to back" });
  return out;
}
// 13: original release dates (Wikipedia; Hotel California and Come On Over re-checked Dec 2026); a post goes up when one turns 10, 20, 30…
let RELEASED = {}; try { const R = JSON.parse(fs.readFileSync("released.json", "utf8")); for (const c of CDS) if (R[c.id]) RELEASED[c.a + "|" + c.t] = R[c.id]; } catch (e) {}   // original release dates, by CD id; the main page uses the same file
function anniversaries(force) {
  const d = new Date(now + TZ), md = force || (String(d.getUTCMonth() + 1).padStart(2, "0") + "-" + String(d.getUTCDate()).padStart(2, "0")), out = [];
  for (const [k, iso] of Object.entries(RELEASED)) {
    const age = d.getUTCFullYear() - +iso.slice(0, 4); if (iso.slice(5) !== md || age <= 0 || age % 10) continue;
    const [artist, album] = k.split("|"), cd = cdFor(artist, album), mine = plays.filter((p) => norm(p.album) === norm(album) && norm(p.artist) === norm(artist));
    const e = { title: "🎂 " + album + " turns " + age + " today", color: 0xffb347, description: "by **" + artist + "** · released " + new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) + "\n" + (mine.length ? "You've played it **" + plural(mine.length, "time") + "** since the log began (" + fmtDur(sumSecs(mine)) + ")." : "Not played yet since the log began. Today's a good day for it.") };
    if (cd && cd.c && !cd.c.startsWith("data:")) e.thumbnail = { url: cd.c.replace(/\/\d+x\d+bb\./, "/300x300bb.") }; out.push(e);
  }
  return out;
}
async function songFact() {   // D7: one short fact about a song you played yesterday, only from its own Wikipedia page
  const ps = inRange(plays, at(today - 1), at(today)); if (!ps.length) return null;
  let cands = topBy(ps, songKey, "n");
  if (!cands.length) { for (const a of topBy(ps, albumKey)) { const cd = cdFor(a.artist, a.album); if (cd && cd.tr) cands = cands.concat(cd.tr.map((t, i) => ({ song: t[0], artist: a.artist, album: a.album, track: i + 1 }))); } }
  if (!cands.length) return null;
  const start = today % cands.length;
  for (let k = 0; k < Math.min(6, cands.length); k++) {
    const c = cands[(start + k) % cands.length], f = await wiki(c.song, c.artist, "song"); if (!f.length) continue;
    const fact = f.find((x, i) => i > 0 && /\d/.test(x)) || f[0];
    return { author: { name: "🎵  SONG FACT OF THE DAY" }, title: c.song, url: f.page ? wikiUrl(f.page) : undefined, color: 0x6bb7c4, description: "by **" + c.artist + "**" + (c.album ? " · from *" + c.album + "*" : "") + "\n> " + clip(fact, 300) + "\n-# you played it yesterday · source: Wikipedia" };
  }
  return null;
}
// D12: a weekly CD quiz from your own CDs' track lists (answer behind a spoiler on Wednesday, explained on Thursday)
function quizFor(weekNo) {
  const pool = CDS.filter((c) => c.tr && c.tr.length >= 4); if (pool.length < 4) return null;
  const pick = (i) => pool[(weekNo * 7 + i * 13) % pool.length], c = pick(0), kind = weekNo % 3;
  if (kind === 0) {   // which album is this track on?
    const t = c.tr[(weekNo * 5) % c.tr.length][0], opts = [c]; for (let i = 1; opts.length < 4 && i < 60; i++) { const o = pick(i); if (!opts.includes(o) && o.a !== c.a) opts.push(o); }
    const sorted = opts.slice().sort((x, y) => (x.t < y.t ? -1 : 1));
    return { q: "Which of your CDs has **" + t + "** on it?\n" + sorted.map((o, i) => "ABCD"[i] + ") " + o.t + " · " + o.a).join("\n"), a: "ABCD"[sorted.indexOf(c)] + ") " + c.t + " by " + c.a + " (track " + (c.tr.findIndex((x) => x[0] === t) + 1) + ")", cd: c };
  }
  if (kind === 1) return { q: "How many tracks are on your CD of **" + c.t + "** by " + c.a + "?", a: c.tr.length + " tracks", cd: c };
  const L = c.tr.reduce((x, y) => (y[1] > x[1] ? y : x)); return { q: "What's the longest track on **" + c.t + "** by " + c.a + "?", a: L[0] + " (" + mmss(L[1]) + ")", cd: c };
}
function quizToday() {
  const dow = new Date(now + TZ).getUTCDay(), wk = Math.floor((today + 3) / 7);
  if (dow === 3) { const q = quizFor(wk); if (!q) return null; return { title: "🧠 CD quiz", color: 0xb36bff, description: q.q + "\n\nAnswer: ||" + q.a + "||\n-# tap the black bar to check · the answer is explained tomorrow" }; }
  if (dow === 4) { const q = quizFor(wk); if (!q) return null; const e = { title: "🧠 Yesterday's quiz answer", color: 0xb36bff, description: q.a + "\n-# from the track list of your copy" }; if (q.cd.c && !q.cd.c.startsWith("data:")) e.thumbnail = { url: q.cd.c.replace(/\/\d+x\d+bb\./, "/300x300bb.") }; return e; }
  return null;
}
function monthPoll() {   // 18: on the last day of the month, a Discord poll: which album topped it? (answer in tomorrow's recap)
  const d = new Date(now + TZ), next = new Date(d.getTime() + DAY); if (next.getUTCDate() !== 1 && !process.env.FORCE_POLL) return null;
  const a = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1) / DAY, top = topBy(inRange(plays, at(a), at(today + 1)), albumKey).slice(0, 4);
  if (top.length < 2) return null; const opts = top.map((x) => x.album).sort();
  return { question: { text: "Guess: which album topped " + d.toLocaleDateString("en-GB", { month: "long", timeZone: "UTC" }) + "? (answer in tomorrow's recap)" }, answers: opts.map((t) => ({ poll_media: { text: t.slice(0, 55) } })), duration: 24, allow_multiselect: false };
}
async function sendPoll(poll, silent) {
  const body = { username: "CD Log", poll }; if (quietNow() || silent) body.flags = 4096;
  if (DRY) { dry.push({ poll }); return { id: "drypoll" }; }
  const r = await fetch(hook + "?wait=true", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); console.log("poll: " + r.status); if (!r.ok) { console.log(await r.text().catch(() => "")); return null; } return r.json();
}
async function daily() {   // on this day + anniversaries + song fact + quiz + the Tame Impala week-before recap
  const e = (await onthisday()) || [];
  const extra = [...anniversaries(), tameRecap(), quizToday(), await songFact()].filter(Boolean);
  const all = e.concat(extra); return all.length ? all.slice(0, 10) : null;
}
// ---- after every sync: queue summary (D3), now spinning (7), shelf milestones (D8), sync back to normal (D2) ----
const STATE = process.env.STATE || ""; let state = {};
try { if (STATE && fs.existsSync(STATE)) state = JSON.parse(fs.readFileSync(STATE, "utf8")) || {}; } catch (err) { state = {}; }
const saveState = () => { if (STATE) fs.writeFileSync(STATE, JSON.stringify(state)); };
let prevData = null; try { if (process.env.PREV && fs.existsSync(process.env.PREV)) prevData = JSON.parse(fs.readFileSync(process.env.PREV, "utf8")); } catch (err) {}
let curData = null; try { curData = JSON.parse(fs.readFileSync(playsFile, "utf8")); } catch (err) {}
const ts = (ms) => "<t:" + Math.floor(ms / 1000) + ":t>";
function queueSummary() {   // D3: one message when a queue starts, really changes, finishes or is stopped
  // Works from what is still left to play, and remembers what it last said (state.q), so a pause, a CD ending, or an old
  // "Up next" post being re-posted or cleaned up later never sends a message on its own.
  const q1 = curData && curData.queue, endOf = (x) => x[2] + x[3] * 1000;
  if (q1 && q1.paused) return null;                                   // paused: say nothing until it resumes or stops
  const live = (q) => (q && q.items ? q.items.filter((x) => endOf(x) > now) : []);
  const sig = (items) => (items.length ? JSON.stringify(items.map((x) => (x[4] ? [x[0], x[1], x[4]] : [x[0], x[1]]))) : "");
  const cur = live(q1), curSig = sig(cur), was = state.q || null, wasSig = was ? sig(was.items) : "";
  if (state.q === undefined) { state.q = curSig ? { items: cur, shuffle: !!(q1 && q1.shuffle) } : null; return null; }   // first run with this version: just remember
  if (curSig === wasSig) { if (was) state.q = { items: cur, shuffle: was.shuffle }; return null; }
  if (curSig && wasSig && sig(live(was)) === curSig) { state.q = { items: cur, shuffle: !!q1.shuffle }; return null; }   // only finished CDs dropped off
  state.q = curSig ? { items: cur, shuffle: !!(q1 && q1.shuffle) } : null;
  if (curSig) {
    const end = endOf(cur[cur.length - 1]), total = cur.reduce((a, x) => a + x[3], 0), sh = !!q1.shuffle;
    return { title: wasSig ? "🔁 Queue changed" : sh ? "🔀 Tonight's shuffle" : "🗒️ Tonight's queue", color: 0x7d8a93, description: cur.map((x) => "**" + x[1] + (x[4] ? " · CD " + x[4] : "") + "**").join(sh ? " · " : " → ") + "\n-# " + plural(cur.length, "CD") + " · " + fmtDur(total) + " · ends about " + ts(end) };
  }
  const items = was.items, done = items.filter((x) => x[2] <= now), ended = endOf(items[items.length - 1]) <= now + 60e3;
  if (now - endOf(items[items.length - 1]) > 3 * 3600e3) return null;   // noticed very late (sync was down): stay quiet
  if (!done.length) return { title: "⏹ Queue stopped", color: 0x7d8a93, description: "Nothing from it was played." };
  return { title: ended ? (was.shuffle ? "✅ Shuffle finished" : "✅ Queue finished") : "⏹ Queue stopped early", color: 0x7d8a93, description: plural(done.length, "CD") + " · " + fmtDur(done.reduce((a, x) => a + x[3], 0)) + " of music" };
}
function nowSpinning() {   // 7: one message in #music that edits itself
  const last = plays[plays.length - 1]; if (!last) return null;
  const m = (curData.messages || []).slice().reverse().find((x) => { const e = (x.embeds || [])[0]; return e && e.footer && e.footer.text === last.id; });
  const f = {}; ((m && m.embeds[0].fields) || []).forEach((x) => { f[x.name] = x.value; });
  const pz = String(f.Paused || ""), since = /<t:(\d+)/.exec(pz), offm = /(\d+(?::\d{2}){1,2}) (?:paused|earlier)/.exec(pz), off = offm ? secs(offm[1]) : 0;
  const gone = (now - last.t) / 1000 - off - (since ? now / 1000 - +since[1] : 0), playing = last.secs && gone < last.secs;
  const cover = coverFor(last.artist, last.album, plays), thumb = cover && !cover.startsWith("data:") ? { url: cover } : undefined;
  if (!playing) return { key: "idle:" + last.id, e: { author: { name: "🎧  NOW SPINNING" }, title: "Nothing on right now", color: 0x3a3f44, description: "Last: **" + (last.song || last.album) + "** · " + last.artist + " · ended <t:" + Math.floor((last.t + last.secs * 1000) / 1000) + ":R>", thumbnail: thumb } };
  let trackTxt = "", key = "play:" + last.id + (since ? ":p" : "");
  const cd = cdFor(last.artist, last.album);
  if (!last.song && cd && cd.tr && cd.tr.length) { const a = last.disc === 2 && cd.d1 || 0, z = last.disc === 1 && cd.d1 || cd.tr.length; let acc = 0, i = a; for (; i < z; i++) { if (gone < acc + cd.tr[i][1]) break; acc += cd.tr[i][1]; } i = Math.min(i, z - 1); trackTxt = "\n♪ " + cd.tr[i][0] + " · " + (last.disc ? "CD " + last.disc + " · " : "") + "track " + (i + 1 - a) + "/" + (z - a); key += ":" + i; }
  const ends = since ? "paused" : "ends <t:" + Math.floor((now + (last.secs - gone) * 1000) / 1000) + ":R>";
  return { key, e: { author: { name: since ? "⏸  PAUSED" : "🎧  NOW SPINNING" }, title: last.song || last.album, color: 0x2ee66b, description: "by **" + last.artist + "**" + (last.song && last.album ? " · from *" + last.album + "*" : "") + trackTxt + "\n-# " + ends, thumbnail: thumb } };
}
const SHELF = [25, 50, 75, 100, 125, 150, 200, 250, 300];
function shelfMilestone() {   // D8: the Nth CD on your shelf
  const n = CDS.length; if (!n) return null; const was = state.shelf; state.shelf = n; if (!was) return null;
  const hit = SHELF.filter((v) => was < v && v <= n); if (!hit.length) return null;
  return { title: "🏁 Shelf milestone", color: 0xffd34d, description: "💿 **" + hit[hit.length - 1] + "th CD** on your shelf\n-# pace yourself 😉" };
}
// ---- sending ----
const DRY = process.env.DRY === "1", WH = /^https:\/\/(?:[\w-]+\.)?discord(?:app)?\.com\/api\/webhooks\/\d+\/[\w-]+$/, own = (process.env.RECAP_WEBHOOK || "").trim();
if (own && !WH.test(own)) console.log("RECAP_WEBHOOK doesn't look like a Discord webhook URL, ignoring it");
const hook = WH.test(own) ? own : (fs.readFileSync(indexFile, "utf8").match(/https:\/\/discord\.com\/api\/webhooks\/\d+\/[\w-]+/) || [])[0];
const quietNow = () => { const h = new Date(now + TZ).getUTCHours(); return h >= 3 && h < 11; };   // D1: Damascus 03:00–11:00, no phone ping
const dry = [];
async function send(embeds, opt = {}) {
  const body = { username: "CD Log", allowed_mentions: { parse: [], users: opt.ping ? [opt.ping] : [] }, embeds };
  if (opt.content) body.content = opt.content;
  if (!opt.loud && (quietNow() || opt.silent)) body.flags = 4096;   // loud: a post that pings you always notifies, also in quiet hours
  if (DRY) { dry.push({ send: body, thread: opt.thread || null, file: opt.file ? opt.file.name : null }); return { id: "dry" + dry.length, channel_id: "drychan" }; }
  if (!hook) { console.error("no webhook"); return null; }
  const url = hook + "?wait=true" + (opt.thread ? "&thread_id=" + opt.thread : "");
  let init;
  if (opt.file) { const fd = new FormData(); fd.append("payload_json", JSON.stringify(body)); fd.append("files[0]", new Blob([fs.readFileSync(opt.file.path)], { type: /\.png$/.test(opt.file.name) ? "image/png" : "image/jpeg" }), opt.file.name); init = { method: "POST", body: fd }; }
  else init = { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) };
  const r = await fetch(url, init); console.log("posted: " + r.status); if (!r.ok) { console.log(await r.text().catch(() => "")); return null; }
  return r.json();
}
async function edit(mid, embeds) {
  if (DRY) { dry.push({ edit: mid, embeds }); return true; }
  const r = await fetch(hook + "/messages/" + mid, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ embeds }) }); console.log("edited: " + r.status); return r.ok;
}
async function bot(method, path, body) {   // the sync bot, for threads and pins; quietly does nothing if it lacks the permission
  const tok = process.env.DISCORD_BOT_TOKEN; if (DRY) { dry.push({ bot: method + " " + path }); return method === "GET" ? [] : null; } if (!tok) return null;
  try {
    const r = await fetch("https://discord.com/api/v10" + path, { method, headers: { Authorization: "Bot " + tok, "Content-Type": "application/json", "User-Agent": "DiscordBot (cd-log, 1.0)" }, body: body ? JSON.stringify(body) : undefined });
    console.log("bot " + method + " " + path.replace(/\d{6,}/g, "#") + ": " + r.status); return r.ok ? (r.status === 204 ? {} : await r.json()) : null;
  } catch (err) { return null; }
}
const stamp = (list, srcs) => { const last = list[list.length - 1]; last.footer = { text: "CD Log" + (srcs && srcs.length ? " · facts from " + srcs.join(" + ") : "") }; last.timestamp = new Date(now).toISOString(); return list; };
async function ownerId() {   // you: the owner of the server #music-log-27 is in (or DISCORD_USER_ID if set)
  if (/^\d{15,22}$/.test(process.env.DISCORD_USER_ID || "")) return process.env.DISCORD_USER_ID;
  const ch = await bot("GET", "/channels/" + CHAN); if (!ch || !ch.guild_id) return null;
  const g = await bot("GET", "/guilds/" + ch.guild_id); return (g && g.owner_id) || null;
}
async function shareCards(kind) {   // the My week / Song of the week cards (or the month ones), each pinging you, then a third ping
  let made = []; try { const { makeCards } = await import("./cards.mjs"); made = await makeCards(kind, plays, indexFile, now, fs.mkdtempSync("/tmp/cards-")); } catch (err) { console.log("share cards failed: " + err.message); }
  if (!made.length) { console.log("no share cards for " + kind); return; }
  const uid = await ownerId(), at = uid ? "<@" + uid + "> " : "", opt = { loud: !!uid, ping: uid || undefined };   // only break quiet hours when the post really pings you
  for (const c of made) {
    const title = c.kind === "week" ? "📸 My week in music" : c.kind === "month" ? "📸 My month in music" : c.kind === "songweek" ? "📸 Song of the week" : "📸 Song of the month";
    await send([{ title, color: c.kind.startsWith("song") ? 0xffd34d : GREEN, description: c.span + " · save it for your story", image: { url: "attachment://" + c.name } }], Object.assign({ file: { path: c.path, name: c.name }, content: at.trim() }, opt));
  }
  if (uid) await send([], Object.assign({ content: at + "your " + (kind === "month" ? "month" : "week") + " cards are ready 🎶" }, opt));
}
async function collage() {   // D6: the covers you played this week in one picture (ImageMagick on the runner)
  const ps = inRange(plays, at(today - 7), at(today)), seen = [], urls = [];
  for (const p of ps.slice().reverse()) { const k = p.artist + "|" + p.album; if (!p.album || seen.includes(k)) continue; seen.push(k); const u = coverFor(p.artist, p.album, plays); if (u && !u.startsWith("data:")) urls.push(u); if (urls.length >= 16) break; }
  if (urls.length < 2) return null;
  if (DRY) return { path: "", name: "week-in-covers.jpg", count: urls.length };
  const { execFileSync } = await import("node:child_process"), dir = fs.mkdtempSync("/tmp/cov-"), files = [];
  for (const [i, u] of urls.entries()) { try { const r = await fetch(u, { signal: AbortSignal.timeout(12000) }); if (!r.ok) continue; const f = dir + "/" + String(i).padStart(2, "0") + ".jpg"; fs.writeFileSync(f, Buffer.from(await r.arrayBuffer())); files.push(f); } catch (err) {} }
  if (files.length < 2) return null;
  const cols = files.length <= 4 ? 2 : files.length <= 9 ? 3 : 4, out = dir + "/week.jpg";
  try { execFileSync("montage", [...files, "-resize", "300x300^", "-gravity", "center", "-extent", "300x300", "-tile", cols + "x", "-geometry", "+6+6", "-background", "#111111", out]); } catch (err) { console.log("montage failed: " + err.message); return null; }
  return { path: out, name: "week-in-covers.jpg", count: files.length };
}
async function selftest() {   // posts one 🧪 TEST message per feature (silent), checks edit/thread/pin, then deletes everything
  const T = (e) => Object.assign(e, { title: "🧪 TEST · " + (e.title || (e.author && e.author.name) || "") }), ids = [], res = [];
  const ok = (name, v) => { res.push((v ? "✅ " : "❌ ") + name); console.log("TEST " + name + ": " + (v ? "ok" : "FAIL")); return v; };
  const post = async (name, embeds, opt = {}) => { const m = await send(embeds.map(T), Object.assign({ silent: true }, opt)); if (m && m.id) ids.push({ id: m.id, thread: opt.thread }); ok(name, !!(m && m.id)); return m; };
  const w = await weekly(); if (w) await post("weekly recap (+vs last week, Tame countdown)", stamp(w)); else ok("weekly recap (no plays this week)", false);
  const c = await collage(); if (c) await post("week in covers collage", [{ title: "Your week in covers", color: GREEN, description: plural(c.count, "CD"), image: { url: "attachment://" + c.name } }], { file: c }); else ok("collage (needs covers + ImageMagick)", false);
  const mon = inRange(plays, at(today - 31), at(today + 1)), hl = monthHighlights(mon, today - 31, today + 1, "Test month");
  if (hl.length) await post("monthly highlights (rivalry, honeymoon, pairs)", hl); else ok("monthly highlights", false);
  const an = anniversaries("12-08"); if (an.length) await post("album anniversary (Hotel California 50)", an); else ok("anniversary", false);
  const wk = Math.floor((today + 3) / 7); for (let k = 0; k < 3; k++) { const q = quizFor(wk + k); if (q) await post("CD quiz type " + ((wk + k) % 3), [{ title: "CD quiz", color: 0xb36bff, description: q.q + "\n\nAnswer: ||" + q.a + "||" }]); }
  const sf = await songFact(); if (sf) await post("song fact of the day", [sf]); else ok("song fact (needs a play yesterday with a Wikipedia page)", false);
  await post("Tame Impala week-before recap", [tameRecap(true)]);
  const last = plays[plays.length - 1], fakeQ = { mid: "1", items: [[last.artist, last.album, now + 60e3, 2400], ["Radiohead", "Kid A", now + 2500e3, 2997]] };
  state.q = null; curData = Object.assign({}, curData, { queue: fakeQ }); await post("queue summary (start)", [queueSummary()]);
  curData = Object.assign({}, curData, { queue: null }); await post("queue summary (stopped)", [queueSummary()]);
  curData = JSON.parse(fs.readFileSync(playsFile, "utf8"));
  const ns = nowSpinning(), m1 = await post("now spinning (post)", [ns.e]); if (m1) ok("now spinning (edit in place)", await edit(m1.id, [T(Object.assign({}, ns.e, { description: (ns.e.description || "") + "\n(edited)" }))]));
  await post("sync health warning", [{ title: "Your CD log hasn't synced for a while", color: 0xff9f1c, description: "sample" }]);
  await post("sync failed warning", [{ title: "A sync run failed", color: 0xff4d6d, description: "sample" }]);
  await post("milestones", [{ title: "Shelf milestone", color: 0xffd34d, description: "💿 **50th CD** on your shelf (sample)" }]);
  ok("silent flag between 03:00 and 11:00 (now " + (quietNow() ? "quiet" : "normal") + " hours)", true);
  { process.env.FORCE_POLL = "1"; const pl = monthPoll(); const pm2 = pl ? await sendPoll(Object.assign(pl, { question: { text: "🧪 TEST · " + pl.question.text } }), true) : null; if (pm2 && pm2.id) ids.push({ id: pm2.id }); ok("month-end guess poll", !!(pm2 && pm2.id)); }
  const st = await post("monthly thread starter", [{ title: "Test month", color: BLUE, description: "thread test" }]);
  const th = st ? await bot("POST", "/channels/" + st.channel_id + "/messages/" + st.id + "/threads", { name: "🧪 test thread", auto_archive_duration: 60 }) : null;
  if (ok("bot can open a monthly thread", !!(th && th.id))) await post("post inside the thread", [{ title: "inside thread", color: BLUE, description: "ok" }], { thread: th.id });
  const pm = st ? await bot("PUT", "/channels/" + st.channel_id + "/pins/" + st.id) : null;
  if (ok("bot can pin", !!pm)) ok("bot can unpin", !!(await bot("DELETE", "/channels/" + st.channel_id + "/pins/" + st.id)));
  const sum = await send([{ title: "🧪 TEST summary · deleted in 2 minutes", color: 0x7d8a93, description: res.join("\n") }], { silent: true }); if (sum) ids.push({ id: sum.id });
  console.log(res.join("\n"));
  if (DRY) return;
  console.log("waiting 120s, then cleaning up"); await new Promise((r) => setTimeout(r, 120000));
  let del = 0;
  for (const x of ids.reverse()) { const r = await fetch(hook + "/messages/" + x.id + (x.thread ? "?thread_id=" + x.thread : ""), { method: "DELETE" }); if (r.ok || r.status === 404) del++; await new Promise((z) => setTimeout(z, 400)); }
  if (th && th.id) ok("thread deleted", !!(await bot("DELETE", "/channels/" + th.id)));
  console.log("deleted " + del + " of " + ids.length + " test messages");
}
async function run() {
  if (kind === "selftest") return selftest();
  if (kind === "cards" || kind === "monthcards") return shareCards(kind === "cards" ? "week" : "month");
  if (kind === "notice") { const e = JSON.parse(fs.readFileSync("notice.json", "utf8")); const r = await send(e); if (!r) process.exitCode = 1; return; }   // a one-off message from notice.json
  if (kind === "after-sync" || kind === "milestones") {
    if (!WH.test(own) && !DRY) { console.log("no RECAP_WEBHOOK: after-sync posts only go to #music, skipping"); return; }
    const posts = [milestones(), shelfMilestone(), queueSummary()].filter(Boolean);
    if (state.health === "down" && process.env.EVENT === "workflow_dispatch") { posts.push({ title: "✅ Sync is back to normal", color: 0x2ee66b, description: "Your log is being copied every few minutes again." }); state.health = "ok"; }
    if (posts.length) await send(stamp(posts));
    const ns = curData && nowSpinning();
    if (ns && ns.key !== state.nsKey) {
      let ok = false; if (state.nsMid) ok = await edit(state.nsMid, [ns.e]);
      if (!ok) { const m = await send([ns.e], { silent: true }); if (m) state.nsMid = m.id; }
      state.nsKey = ns.key;
    }
    saveState(); return;
  }
  if (kind === "health") {   // D2: run by GitHub's own (occasional) scheduled runs, with the time of the last auto-sync run
    const lastAuto = Date.parse(process.env.LAST_AUTO || ""), late = !lastAuto || now - lastAuto > 2 * 3600e3;
    if (late && state.health !== "down") { await send([{ title: "⚠️ Your CD log hasn't synced for a while", color: 0xff9f1c, description: (lastAuto ? "The last auto-sync ran <t:" + Math.floor(lastAuto / 1000) + ":R>." : "No auto-sync runs found.") + "\nThe widget and stats may be out of date. Check ⋯ → ☁️ Auto-sync on the log page." }]); state.health = "down"; }
    saveState(); return;
  }
  if (kind === "syncfail") { await send([{ title: "⚠️ A sync run failed", color: 0xff4d6d, description: "The log couldn't be copied this time. If it keeps happening, the bot token or Discord may be the problem.\n-# " + (process.env.RUN_URL || "") }]); return; }
  if (kind === "monthly") {   // D5 + D11: recap in its own monthly thread when the bot can make one, then pin the album of the month
    const e = await monthly(); if (!e) { console.log("nothing to post for monthly"); return; }
    const hl = e.highlights || [], pinI = e.pinIndex, name = e.monthName;
    const starter = await send([{ title: "🧵 " + name, color: BLUE, description: "This month's recap and highlights are in the thread." }]);
    const th = starter && starter.channel_id ? await bot("POST", "/channels/" + starter.channel_id + "/messages/" + starter.id + "/threads", { name: name + " in music", auto_archive_duration: 10080 }) : null;
    const thread = th && th.id ? th.id : null;
    if (!thread && starter && !DRY) await fetch(hook + "/messages/" + starter.id, { method: "DELETE" }).catch(() => {});   // no thread: drop the starter, post in the channel
    const msg = await send(stamp(e, e.recapSources), { thread });
    if (hl.length) await send(stamp(hl), { thread });
    if (msg && pinI >= 0) {   // pin the recap, and unpin last month's
      const chan = msg.channel_id, pins = (await bot("GET", "/channels/" + chan + "/pins")) || [];
      for (const p of pins) if ((p.embeds || []).some((x) => x.author && /ALBUM OF THE MONTH/.test(x.author.name || ""))) await bot("DELETE", "/channels/" + chan + "/pins/" + p.id);
      await bot("PUT", "/channels/" + chan + "/pins/" + msg.id);
    }
    await shareCards("month");
    return;
  }
  if (kind === "weekly") {
    const e = await weekly(); if (!e) { console.log("nothing to post for weekly"); return; }
    await send(stamp(e, e.recapSources));
    const c = await collage(); if (c) await send([{ title: "🖼️ Your week in covers", color: GREEN, description: plural(c.count, "CD") + " you played this week", image: { url: "attachment://" + c.name } }], { file: c.path ? c : null });
    await shareCards("week");
    return;
  }
  if (kind === "onthisday" || kind === "daily") { const pl = monthPoll(); if (pl) await sendPoll(pl); }
  const fn = { onthisday: daily, daily, stats: async () => { const x = await weekly(); if (x) x[0].title = "📈 Stats · last 7 days"; return x; }, teaser }[kind];
  const e = fn ? await fn() : null; if (!e) { console.log("nothing to post for " + kind); return; }
  const list = Array.isArray(e) ? e : [e]; await send(stamp(list, e.recapSources));
}
await run();
if (DRY) console.log(JSON.stringify(dry, null, 2));
