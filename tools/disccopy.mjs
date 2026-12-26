// temporary, side branch only: downloads the disc photos that discs.json links to and notes how each request went
import fs from "node:fs";
const d = JSON.parse(fs.readFileSync("discs.json", "utf8")), out = {}; fs.mkdirSync("raw", { recursive: true });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
for (const [id, v] of Object.entries(d)) {
  if (!v.u.startsWith("http")) continue; const log = [];
  for (let i = 0; i < 6; i++) {
    const t = Date.now();
    try {
      const r = await fetch(v.u, { signal: AbortSignal.timeout(40000) }), b = Buffer.from(await r.arrayBuffer()), type = r.headers.get("content-type") || "";
      log.push({ s: r.status, ms: Date.now() - t, type, n: b.length, host: new URL(r.url).host });
      if (r.ok && type.startsWith("image")) { fs.writeFileSync("raw/" + id + ".jpg", b); break; }
    } catch (e) { log.push({ s: 0, ms: Date.now() - t, err: String(e.cause?.code || e.message) }); }
    await wait(3000 * (i + 1));
  }
  out[id] = log; console.log(id, JSON.stringify(log));
}
fs.writeFileSync("raw/report.json", JSON.stringify(out, null, 1));
