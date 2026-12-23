// One-off log corrections: applies fixes/pending.json to play posts in #music-log-27 through the site's own webhook.
// Actions: set_timestamp (embed start time), set_field (replace or add an embed field), delete (remove a duplicate post), create (add a missed play).
// Safe to run twice: deletes of gone posts are skipped, edits set the same values again.
import fs from "node:fs";
const html = fs.readFileSync("index.html", "utf8"), HOOK = (html.match(/const HOOK = "([^"]+)"/) || [])[1];
if (!HOOK) throw new Error("no webhook in index.html");
const fixes = JSON.parse(fs.readFileSync(process.argv[2] || "fixes/pending.json", "utf8"));
const byMsg = new Map(); for (const f of fixes) { if (!byMsg.has(f.message_id)) byMsg.set(f.message_id, []); byMsg.get(f.message_id).push(f); }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const call = async (method, path, body) => {
  for (let i = 0; i < 4; i++) {
    const r = await fetch(HOOK + path, { method, headers: body ? { "Content-Type": "application/json" } : {}, body: body ? JSON.stringify(body) : undefined });
    if (r.status === 429) { await sleep(((await r.json().catch(() => ({}))).retry_after || 2) * 1000 + 300); continue; }
    return r;
  }
};
const ORDER = ["Length", "Full length", "Stopped"];
for (const [id, list] of byMsg) {
  const mk = list.find((f) => f.action === "create"); if (mk) {   // a play that was never posted; skipped when the synced log already has its id
    if (fs.readFileSync("plays.json", "utf8").includes(mk.embed.footer.text)) { console.log(id, "already there"); continue; }
    const r = await call("POST", "?wait=true", { embeds: [mk.embed], allowed_mentions: { parse: [] } }); console.log(id, "create", r.status); await sleep(600); continue;
  }
  if (list.some((f) => f.action === "delete")) {
    const r = await call("DELETE", "/messages/" + id); console.log(id, "delete", r.status); await sleep(600); continue;
  }
  const g = await call("GET", "/messages/" + id); if (!g.ok) { console.log(id, "GET failed", g.status); continue; }
  const m = await g.json(), e = m.embeds[0], fields = e.fields || [];
  for (const f of list) {
    if (f.action === "set_timestamp") e.timestamp = f.timestamp;
    if (f.action === "remove_field") { const at = fields.findIndex((x) => x.name === f.field); if (at >= 0) fields.splice(at, 1); }
    if (f.action === "set_field") {
      const at = fields.findIndex((x) => x.name === f.field);
      if (at >= 0) fields[at].value = f.value;
      else { const li = fields.findIndex((x) => x.name === "Length"), prev = ORDER.indexOf(f.field) - 1; let pos = li + 1;
        for (let k = prev; k >= 0; k--) { const j = fields.findIndex((x) => x.name === ORDER[k]); if (j >= 0) { pos = j + 1; break; } }
        fields.splice(pos, 0, { name: f.field, value: f.value, inline: true }); }
    }
  }
  e.fields = fields;
  for (const k of ["type", "video", "provider"]) delete e[k];
  if (e.thumbnail) e.thumbnail = { url: e.thumbnail.url }; if (e.image) e.image = { url: e.image.url };
  const p = await call("PATCH", "/messages/" + id, { embeds: [e], attachments: (m.attachments || []).map((a) => ({ id: a.id })) });
  console.log(id, "edit", p.status, list.map((f) => f.field || f.action).join(", ")); await sleep(600);
}
