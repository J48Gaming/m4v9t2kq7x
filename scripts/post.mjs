// Scheduled recap posts. They go to the channel of the RECAP_WEBHOOK secret when it is set, otherwise into #music-log-27 through its webhook.
// Usage: node scripts/post.mjs <weekly|monthly|onthisday|stats> <plays.json> <arrivals.json> <index.html>   (DRY=1 prints instead of posting)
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
    out.push({ id: (e.footer && e.footer.text) || m.id, t: Date.parse(e.timestamp || m.timestamp), song, artist, album, secs: secs(f.Length), track: parseInt(f.Track, 10) || 0 });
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
    const ex = String(p.extract || ""), first = ex.split(/(?<=[.!?])\s/)[0] || "";
    if (!norm(ex.slice(0, 450)).includes(norm(artist)) || !kindRe.test(first)) continue;
    const f = factsFrom(ex, 3); if (f.length) { f.page = p.title; f.intro = ex; return f; }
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
  return scored.sort((a, b) => b.sc - a.sc || a.i - b.i).slice(0, 2).sort((a, b) => a.i - b.i).map((o) => o.x);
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
  let f = await wiki(alb.album, alb.artist, "album"); const src = f.length ? ["Wikipedia"] : [];
  if (f.length < 2) { const i = await itunes(alb.album, alb.artist); if (i.length) { f = f.concat(i); src.push("iTunes"); } }
  if (f.length < 2) f = f.concat(localAlbumFacts(alb));
  return { facts: f.slice(0, 4), src };
}
async function songFacts(song) {
  let f = await wiki(song.song, song.artist, "song"); const src = f.length ? ["Wikipedia"] : [], meaning = await songMeaning(f);
  if (f.length < 2) f = f.concat(localSongFacts(song));
  return { facts: f.slice(0, 4), src, meaning };
}
const bullets = (facts) => facts.map((x) => "• " + x).join("\n");
const clip = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…");
const tidy = (facts) => facts.slice(0, 2).map((x) => clip(x, 170));
const quote = (facts) => facts.length ? "\n" + tidy(facts).map((x) => "> " + x).join("\n") : "";
async function weekly() {
  const a = today - 7, ps = inRange(plays, at(a), at(today));
  if (!ps.length) return null;
  const alb = topBy(ps, albumKey)[0], song = topBy(ps, songKey, "n")[0], nc = arrivalsIn(arr, a, today);
  const none = { facts: [], src: [] };
  const [af, sf] = await Promise.all([alb ? albumFacts(alb) : none, song ? songFacts(song) : none]);
  const f = [];
  if (alb) f.push({ name: "💿 Album of the week", value: clip("**" + alb.album + "** by " + alb.artist + " · " + fmtDur(alb.s) + quote(af.facts), 1000) });
  if (song) f.push({ name: "🎶 Song of the week", value: clip("**" + song.song + "** by " + song.artist + (song.n > 1 ? " · played " + song.n + "×" : "") + quote(sf.facts), 1000) });
  if (song && sf.meaning && sf.meaning.length) f.push({ name: "📝 Lyric breakdown", value: clip(sf.meaning.map((x) => "> " + clip(x, 230)).join("\n"), 1000) });
  if (nc.length) f.push({ name: "🆕 New CDs", value: clip(nc.slice(0, 5).map((x) => x.title).join(" · ") + (nc.length > 5 ? " · and " + (nc.length - 5) + " more" : ""), 1000) });
  const e = { title: "📊 Your week in music", color: GREEN, description: "# " + fmtDur(sumSecs(ps)) + "\nlistened " + fmtDay(a) + " – " + fmtDay(today - 1), fields: f };
  const cd = alb && cdFor(alb.artist, alb.album); if (cd && cd.c && cd.c.includes("mzstatic")) e.thumbnail = { url: cd.c.replace("100x100bb", "300x300bb") };
  const srcs = [...new Set([...af.src, ...sf.src])]; e.recapSources = srcs;
  return e;
}
function monthly() {
  const d = new Date(now + TZ), y = d.getUTCMonth() ? d.getUTCFullYear() : d.getUTCFullYear() - 1, m = d.getUTCMonth() ? d.getUTCMonth() - 1 : 11;
  const a = Date.UTC(y, m, 1) / DAY, b = Date.UTC(y, m + 1, 1) / DAY, ps = inRange(plays, at(a), at(b)); if (!ps.length) return null;
  const nc = arrivalsIn(arr, a, b);
  return { title: "🗓 " + new Date(Date.UTC(y, m, 1)).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }) + " in total", color: BLUE, description: "**" + fmtDur(sumSecs(ps)) + "** of music" + (nc.length ? " · " + plural(nc.length, "new CD") : "") };
}
function onthisday() {
  const d = new Date(now + TZ), D = d.getUTCDate(), M = d.getUTCMonth(), Y = d.getUTCFullYear(), lines = [];
  for (const [label, yy, mm] of [["A year ago", Y - 1, M], ["6 months ago", M >= 6 ? Y : Y - 1, (M + 6) % 12], ["A month ago", M ? Y : Y - 1, (M + 11) % 12]]) {
    const dn = Date.UTC(yy, mm, D) / DAY; if (new Date(dn * DAY).getUTCDate() !== D) continue;
    const ps = inRange(plays, at(dn), at(dn + 1)); if (!ps.length) continue;
    const alb = topBy(ps, albumKey)[0]; lines.push("**" + label + "** (" + fmtDay(dn) + "): " + albLine(alb) + " · " + fmtDur(sumSecs(ps)) + " that day");
  }
  return lines.length ? { title: "🕰 On this day", color: BLUE, description: lines.join("\n") } : null;
}
async function stats() { const e = await weekly(); if (e) e.title = "📈 Stats · last 7 days"; return e; }
const e = await { weekly, monthly, onthisday, stats }[kind]?.();
if (!e) { console.log("nothing to post for " + kind); process.exit(0); }
const srcs = e.recapSources || []; delete e.recapSources; e.footer = { text: "CD Log" + (srcs.length ? " · facts from " + srcs.join(" + ") : "") }; e.timestamp = new Date(now).toISOString();
const body = JSON.stringify({ username: "CD Log", embeds: [e] });
if (process.env.DRY === "1") { console.log(JSON.stringify(e, null, 2)); process.exit(0); }
const WH = /^https:\/\/(?:[\w-]+\.)?discord(?:app)?\.com\/api\/webhooks\/\d+\/[\w-]+$/, own = (process.env.RECAP_WEBHOOK || "").trim();
if (own && !WH.test(own)) console.log("RECAP_WEBHOOK doesn't look like a Discord webhook URL, ignoring it");
const hook = WH.test(own) ? own : (fs.readFileSync(indexFile, "utf8").match(/https:\/\/discord\.com\/api\/webhooks\/\d+\/[\w-]+/) || [])[0];
console.log(WH.test(own) ? "posting to the recap channel" : "no RECAP_WEBHOOK secret, posting to the log channel");
if (!hook) { console.error("webhook URL not found in " + indexFile); process.exit(1); }
const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body });
console.log("posted " + kind + ": " + r.status); if (!r.ok) process.exit(1);
