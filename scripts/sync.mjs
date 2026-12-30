// Reads #music-log-27 with the bot token (a GitHub Secret) and keeps data/plays.json up to date.
// Usage: node scripts/sync.mjs data/plays.json     (FULL=1 re-reads the whole channel; otherwise the newest 200 messages)
import fs from "node:fs";
const CHAN = "1578012957701312533";
const TOKEN = process.env.DISCORD_BOT_TOKEN, OUT = process.argv[2] || "data/plays.json", FULL = process.env.FULL === "1";
const API = (process.env.DISCORD_API || "https://discord.com/api/v10") + "/channels/" + CHAN + "/messages";
if (!TOKEN) { console.log("No DISCORD_BOT_TOKEN secret yet, nothing to sync."); process.exit(0); }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), cmp = (a, b) => (BigInt(a) < BigInt(b) ? -1 : BigInt(a) > BigInt(b) ? 1 : 0);
async function get(qs) {
  for (let i = 0; i < 6; i++) {
    const r = await fetch(API + "?" + qs, { headers: { Authorization: "Bot " + TOKEN, "User-Agent": "DiscordBot (cd-log-sync, 1.0)" } });
    if (r.status === 429) { const j = await r.json().catch(() => ({})); await sleep((j.retry_after || 2) * 1000 + 300); continue; }
    if (r.status === 401 || r.status === 403 || r.status === 404) { console.error("Discord answered " + r.status + ". Check the DISCORD_BOT_TOKEN secret and that the bot can read #music-log-27."); process.exit(1); }
    if (!r.ok) throw new Error("Discord " + r.status);
    return r.json();
  }
  throw new Error("rate limited for too long");
}
const slim = (m) => {   // keep only play posts, in the same shape the pages already parse
  const e = (m.embeds || [])[0]; if (!e || !e.title || !/^(💿|🎶)/u.test(e.title)) return null;
  return { id: m.id, timestamp: m.timestamp, embeds: [{ title: e.title, description: e.description || "", fields: (e.fields || []).map((f) => ({ name: f.name, value: f.value })), timestamp: e.timestamp || m.timestamp, footer: e.footer ? { text: e.footer.text } : undefined, thumbnail: e.thumbnail ? { url: e.thumbnail.url || e.thumbnail.proxy_url } : undefined }] };
};
let store = { v: 1, updated: null, messages: [] };
try { const j = JSON.parse(fs.readFileSync(OUT, "utf8")); if (Array.isArray(j.messages)) store = j; } catch (e) {}
const have = new Map(store.messages.map((m) => [m.id, m])), fetched = new Map(), rawById = new Map();
const full = FULL || !store.messages.length; let before = "", covered = null;
for (let p = 0; p < (full ? 250 : 2); p++) {
  const list = await get("limit=100" + (before ? "&before=" + before : ""));
  if (!list.length) { covered = "0"; break; }
  for (const m of list) { fetched.set(m.id, slim(m)); rawById.set(m.id, m); }
  before = list.reduce((a, m) => (cmp(m.id, a) < 0 ? m.id : a), list[0].id); covered = before;
  if (list.length < 100) { covered = "0"; break; }
}
// the "🗒️ Up next" post the log page keeps in the channel while a queue runs: copied as data.queue for the widget and the #music summary
let queue = null;
for (const m of [...fetched.keys()].sort(cmp).reverse().map((id) => rawById.get(id))) {
  const e = m && (m.embeds || [])[0]; if (!e || !String(e.title || "").startsWith("🗒️")) continue;
  const ft = (e.footer && e.footer.text) || ""; if (!ft.startsWith("q1:")) continue;
  try { const items = JSON.parse(ft.slice(3)).filter((x) => Array.isArray(x) && x.length >= 4).map((x) => [String(x[0]), String(x[1]), +x[2], +x[3]].concat(+x[4] ? [+x[4]] : [])); queue = { mid: m.id, items, edited: m.edited_timestamp || m.timestamp }; if (/paused/i.test(e.title)) queue.paused = true; if (/shuffle/i.test(e.title)) queue.shuffle = true; } catch (err) {}
  break;
}
let added = 0, removed = 0, changed = 0;
for (const [id, s] of fetched) { if (!s) continue; if (!have.has(id)) { have.set(id, s); added++; } else if (JSON.stringify(have.get(id)) !== JSON.stringify(s)) { have.set(id, s); changed++; } }   // changed: a post edited later (e.g. the Stop button shortens its Length)
for (const id of [...have.keys()]) if (covered !== null && cmp(id, covered) >= 0 && !(fetched.get(id))) { have.delete(id); removed++; }   // deleted from Discord (e.g. via the Remove button)
const messages = [...have.values()].sort((a, b) => cmp(a.id, b.id));
const qChanged = JSON.stringify(queue || null) !== JSON.stringify(store.queue || null);
let owner = store.owner || null;   // J's Discord user id (the server owner), so the friends page can ping him; looked up once
if (!owner) { try { const h = { Authorization: "Bot " + TOKEN }, ch = await (await fetch(API.replace(/\/messages$/, ""), { headers: h })).json(); const g = ch && ch.guild_id ? await (await fetch((process.env.DISCORD_API || "https://discord.com/api/v10") + "/guilds/" + ch.guild_id, { headers: h })).json() : null; owner = (g && g.owner_id) || null; } catch (err) {} }
const oChanged = owner !== (store.owner || null);
console.log(`fetched ${fetched.size}, added ${added}, changed ${changed}, removed ${removed}, total ${messages.length}${full ? " (full re-read)" : ""}${qChanged ? ", queue " + (queue ? queue.items.length + " CDs" : "cleared") : ""}`);
if (added || removed || changed || qChanged || oChanged || !fs.existsSync(OUT)) { fs.mkdirSync(OUT.replace(/[^/]*$/, "") || ".", { recursive: true }); fs.writeFileSync(OUT, JSON.stringify(Object.assign({ v: 1, updated: new Date().toISOString(), messages }, queue ? { queue } : {}, owner ? { owner } : {}))); }
