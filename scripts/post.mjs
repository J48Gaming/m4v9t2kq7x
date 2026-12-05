// Scheduled posts into #music-log-27 through the channel's webhook.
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
    out.push({ id: (e.footer && e.footer.text) || m.id, t: Date.parse(e.timestamp || m.timestamp), song, artist, album, secs: secs(f.Length) });
  }
  return out.sort((a, b) => a.t - b.t);
}
const inRange = (plays, a, b) => plays.filter((p) => p.t >= a && p.t < b);   // a,b in ms UTC
const sumSecs = (ps) => ps.reduce((a, p) => a + p.secs, 0);
function topBy(ps, keyf, weight) {
  const m = new Map(); for (const p of ps) { const k = keyf(p); if (!k) continue; const o = m.get(k.key) || { ...k, n: 0, s: 0 }; o.n++; o.s += p.secs; m.set(k.key, o); }
  return [...m.values()].sort((x, y) => (weight === "n" ? y.n - x.n : y.s - x.s) || y.n - x.n);
}
const albumKey = (p) => p.album ? { key: p.artist + "|" + p.album, artist: p.artist, album: p.album } : null;
const songKey = (p) => p.song ? { key: p.artist + "|" + p.song, artist: p.artist, song: p.song } : null;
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
function weekly() {
  const a = today - 7, ps = inRange(plays, at(a), at(today)), prev = inRange(plays, at(a - 7), at(a));
  if (!ps.length) return null;
  const alb = topBy(ps, albumKey)[0], song = topBy(ps, songKey, "n")[0], days = new Set(ps.map((p) => dayKey(p.t))).size;
  const diff = sumSecs(ps) - sumSecs(prev), nc = arrivalsIn(arr, a, today);
  const f = [
    { name: "Listening time", value: fmtDur(sumSecs(ps)) + (prev.length ? " (" + (diff >= 0 ? "+" : "−") + fmtDur(Math.abs(diff)) + " vs the week before)" : ""), inline: true },
    { name: "Plays", value: plural(ps.length, "play") + " on " + plural(days, "day"), inline: true },
    { name: "Current streak", value: plural(streak(plays, now), "day"), inline: true },
    { name: "Top album", value: albLine(alb) + " (" + fmtDur(alb.s) + ")" }];
  if (song) f.push({ name: "Most played song", value: "**" + song.song + "** · " + song.artist + " (" + plural(song.n, "play") + ")" });
  f.push({ name: "New CDs", value: nc.length ? plural(nc.length, "new CD") + ": " + nc.map((x) => x.title).slice(0, 8).join(", ") + (nc.length > 8 ? "…" : "") : "none this week" });
  return { title: "📊 Weekly recap · " + fmtDay(a) + " – " + fmtDay(today - 1), color: GREEN, fields: f };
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
function stats() { const e = weekly(); if (e) e.title = "📈 Stats · last 7 days"; return e; }
const e = { weekly, monthly, onthisday, stats }[kind]?.();
if (!e) { console.log("nothing to post for " + kind); process.exit(0); }
e.footer = { text: "CD Log" }; e.timestamp = new Date(now).toISOString();
const body = JSON.stringify({ username: "CD Log", embeds: [e] });
if (process.env.DRY === "1") { console.log(JSON.stringify(e, null, 2)); process.exit(0); }
const hook = (fs.readFileSync(indexFile, "utf8").match(/https:\/\/discord\.com\/api\/webhooks\/\d+\/[\w-]+/) || [])[0];
if (!hook) { console.error("webhook URL not found in " + indexFile); process.exit(1); }
const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body });
console.log("posted " + kind + ": " + r.status); if (!r.ok) process.exit(1);
