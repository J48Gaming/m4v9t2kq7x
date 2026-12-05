// Scheduled recap posts. They go to the channel of the RECAP_WEBHOOK secret when it is set, otherwise into #music-log-27 through its webhook.
// Usage: node scripts/post.mjs <weekly|monthly|onthisday|stats|milestones|teaser> <plays.json> <arrivals.json> <index.html>   (DRY=1 prints instead of posting)
import fs from "node:fs";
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
    out.push({ id: (e.footer && e.footer.text) || m.id, t: Date.parse(e.timestamp || m.timestamp), song, artist, album, secs: secs(f.Length), track: parseInt(f.Track, 10) || 0, thumb: (e.thumbnail && e.thumbnail.url) || "" });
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
function weekTop(dnEnd) { const ps = inRange(plays, at(dnEnd - 7), at(dnEnd)); return { alb: topBy(ps, albumKey)[0] || null, song: topBy(ps, songKey, "n")[0] || null }; }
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
async function weekly() {
  const a = today - 7, ps = inRange(plays, at(a), at(today));
  if (!ps.length) return null;
  const alb = topBy(ps, albumKey)[0], song = topBy(ps, songKey, "n")[0], nc = arrivalsIn(arr, a, today);
  const none = { facts: [], src: [] };
  const [af, sf, aa, sa, gl, art] = await Promise.all([alb ? albumFacts(alb) : none, song ? songFacts(song) : none, alb ? apple(alb.album, alb.artist) : {}, song ? apple(song.album, song.artist, song.song) : {}, song ? genius(song.song, song.artist) : "", alb ? artistFact(alb.artist) : null]);
  const albRun = runOf(today, (w) => w.alb && w.alb.key), songRun = runOf(today, (w) => w.song && w.song.key);
  const days = new Set(ps.map((p) => dayKey(p.t))).size, nAlb = ps.filter((p) => !p.song).length, nSong = ps.filter((p) => p.song).length, st = streak(plays, now);
  const total = sumSecs(ps), embeds = [];
  embeds.push({ title: "📊 Your week in music", color: GREEN,
    description: "## ⏱️ " + fmtDur(total) + "\n-# " + fmtDay(a) + " – " + fmtDay(today - 1) + "\n\n" +
      "💿 **" + nAlb + "** " + (nAlb === 1 ? "album" : "albums") + "  ·  🎶 **" + nSong + "** " + (nSong === 1 ? "song" : "songs") + "  ·  📅 **" + days + "**/7 days" + (st > 1 ? "  ·  🔥 **" + st + "**-day streak" : "") +
      (total >= 5400 ? "\n-# about " + (total / 5400).toFixed(1) + " football matches of music" : "") });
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
      description: clip("by **" + song.artist + "**" + (song.album ? "  ·  from *" + song.album + "*" : "") + "\n" + (song.n > 1 ? "🔁 played **" + song.n + "×**" : "played once") + "  ·  " + fmtDur(song.s) + (songRun > 1 ? "\n🔥 **Song of the week " + songRun + " weeks in a row**" : "") + "\n" + quote(sf.facts), 1500), fields: [] };
    if (sf.meaning && sf.meaning.length) e.fields.push({ name: "📝 Lyric breakdown", value: clip(sf.meaning.map((x) => "• " + clip(x, 260)).join("\n"), 1020) });
    else e.fields.push({ name: "📝 Lyric breakdown", value: "Wikipedia doesn't explain this one, so read what the lines mean on Genius ↓" });
    e.fields.push({ name: "🔗 Lyrics & more", value: links([["📖 Lyrics & annotations on Genius", gl], ["Apple Music", sa.url], ["Wikipedia", sf.page && wikiUrl(sf.page)]]) });
    if (cover) e.thumbnail = { url: cover };
    embeds.push(e);
  }
  const sh = shelfPick(today);
  if (sh) { const c = sh.cd, e = { author: { name: "🗂️  FROM THE SHELF" }, title: c.t, color: 0x7d8a93, description: "by **" + c.a + "**" + (c.y ? " (" + c.y + ")" : "") + "\n" + (sh.days != null ? "You haven't spun this one in **" + sh.days + " days**." : "Not played once since the log began " + plural(sh.sinceStart, "day") + " ago.") + " Give it a go this week?" };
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
  const alb = topBy(ps, albumKey)[0], song = topBy(ps, songKey, "n")[0], artists = topBy(ps, (p) => ({ key: p.artist, artist: p.artist }))[0];
  const days = new Set(ps.map((p) => dayKey(p.t))).size, total = sumSecs(ps), nAlb = ps.filter((p) => !p.song).length, nSong = ps.filter((p) => p.song).length;
  const [aa, gl] = await Promise.all([alb ? apple(alb.album, alb.artist) : {}, song ? genius(song.song, song.artist) : ""]);
  const embeds = [{ title: "🗓️ " + name + " in music", color: BLUE,
    description: "## ⏱️ " + fmtDur(total) + "\n-# " + fmtDay(a) + " – " + fmtDay(b - 1) + "\n\n💿 **" + nAlb + "** albums  ·  🎶 **" + nSong + "** songs  ·  📅 **" + days + "** days listened" + (nc.length ? "  ·  🆕 **" + nc.length + "** new CDs" : "") + (artists ? "\n🎤 Artist of the month: **" + artists.artist + "** (" + fmtDur(artists.s) + ")" : "") + rotationLine(ps) }];
  if (alb) { const e = { author: { name: "💿  ALBUM OF THE MONTH" }, title: alb.album, url: aa.url, color: 0x2e8bff, description: "by **" + alb.artist + "**  ·  " + fmtDur(alb.s) + "  ·  " + plural(alb.n, "play") }; const cv = aa.art || coverFor(alb.artist, alb.album, ps); if (cv) e.image = { url: cv }; embeds.push(e); }
  if (song) { const e = { author: { name: "🎶  SONG OF THE MONTH" }, title: song.song, url: gl, color: 0xffd34d, description: "by **" + song.artist + "**" + (song.album ? "  ·  from *" + song.album + "*" : "") + "\n🔁 played **" + song.n + "×**\n[📖 Lyrics & annotations on Genius](" + gl + ")" }; const cv = coverFor(song.artist, song.album, ps); if (cv) e.thumbnail = { url: cv }; embeds.push(e); }
  const w = wrappedOpens(now), left = w.dn - dayKey(now);
  if (left > 0) embeds.push({ title: "🎁 Your " + w.year + " Wrapped unlocks in " + plural(left, "day"), color: 0x2ee66b, description: "_" + TEASE[(m + y) % TEASE.length] + "_\n-# opens 1 Nov " + w.year + " · no peeking" });
  embeds.recapSources = aa.url ? ["Apple Music"] : [];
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
async function stats() { const e = await weekly(); if (e) e[0].title = "📈 Stats · last 7 days"; return e; }
const e = await { weekly, monthly, onthisday, stats, milestones, teaser }[kind]?.();
if (!e) { console.log("nothing to post for " + kind); process.exit(0); }
const list = Array.isArray(e) ? e : [e], srcs = e.recapSources || [], last = list[list.length - 1];
last.footer = { text: "CD Log" + (srcs.length ? " · facts from " + srcs.join(" + ") : "") }; last.timestamp = new Date(now).toISOString();
const body = JSON.stringify({ username: "CD Log", embeds: list });
if (process.env.DRY === "1") { console.log(JSON.stringify(list, null, 2)); process.exit(0); }
const WH = /^https:\/\/(?:[\w-]+\.)?discord(?:app)?\.com\/api\/webhooks\/\d+\/[\w-]+$/, own = (process.env.RECAP_WEBHOOK || "").trim();
if (own && !WH.test(own)) console.log("RECAP_WEBHOOK doesn't look like a Discord webhook URL, ignoring it");
const hook = WH.test(own) ? own : (fs.readFileSync(indexFile, "utf8").match(/https:\/\/discord\.com\/api\/webhooks\/\d+\/[\w-]+/) || [])[0];
console.log(WH.test(own) ? "posting to the recap channel" : "no RECAP_WEBHOOK secret, posting to the log channel");
if (!hook) { console.error("webhook URL not found in " + indexFile); process.exit(1); }
const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body });
console.log("posted " + kind + ": " + r.status); if (!r.ok) process.exit(1);
