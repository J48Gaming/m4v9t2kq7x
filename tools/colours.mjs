// Works out one good main colour per cover with the Wrapped page's own colour code and writes colours.json: { "<cd id>": "#rrggbb" }.
// A cover that can't be fetched is left out, and the page then reads it live. Needs sharp to open the pictures. Usage: node tools/colours.mjs [folder with <cd id>.png files, instead of the web]
import fs from "node:fs";
import sharp from "sharp";
const s = fs.readFileSync("index.html", "utf8"), k = s.indexOf("const CDS = ") + 12, CDS = JSON.parse(s.slice(k, s.indexOf("];", k) + 1));
const w = fs.readFileSync("wrapped.html", "utf8"), part = w.slice(w.indexOf("// COLOUR-BEGIN"), w.indexOf("// COLOUR-END"));
const { csPick, csAssign } = new Function(part + "\nreturn { csPick, csAssign };")();
const DIR = process.argv[2] || "", nap = (ms) => new Promise((r) => setTimeout(r, ms)), list = [], miss = [];
async function cover(c) {
  if (/^data:/.test(c.c || "")) return Buffer.from(c.c.slice(c.c.indexOf(",") + 1), "base64");
  if (DIR) return fs.readFileSync(DIR + "/" + c.id + ".png");
  const u = c.c.replace(/\/\d+x\d+bb\./, "/300x300bb.");
  for (let n = 0; ; n++) {
    const r = await fetch(u, { headers: { "User-Agent": "cover-colours/1.0" }, signal: AbortSignal.timeout(30000) }).catch(() => null);
    if (r && r.ok) return Buffer.from(await r.arrayBuffer());
    if (n === 3 || (r && r.status === 404)) throw new Error(r ? "http " + r.status : "no answer");
    await nap(4000 * (n + 1));
  }
}
for (const c of CDS) {
  try { const px = await sharp(await cover(c)).resize(64, 64, { fit: "fill" }).ensureAlpha().toColourspace("srgb").raw().toBuffer(), p = csPick(px); if (!p.length) throw new Error("empty picture"); list.push({ id: c.id, a: c.a, c: p }); }
  catch (e) { miss.push(c.id + " (" + e.message + ")"); }
  if (!DIR) await nap(250);
}
if (!list.length) { console.error("no cover could be read", miss); process.exit(1); }
const out = csAssign(list, {});
fs.writeFileSync("colours.json", "{\n" + list.map((x) => JSON.stringify(x.id) + ": " + JSON.stringify(out[x.id])).join(",\n") + "\n}\n");
for (const x of list) console.log(out[x.id], x.id);
console.log(list.length + " of " + CDS.length + " covers" + (miss.length ? ", missing: " + miss.join(", ") : ""));
