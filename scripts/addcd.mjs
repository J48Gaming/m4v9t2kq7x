// Puts a scanned CD on the shelf, or on the wishlist when TO names a section there (then only wishlist.json changes). For the shelf: looks the barcode up again and adds the CD to CDS in index.html, arrivals.json and released.json, and takes it off wishlist.json.
// Started by .github/workflows/addcd.yml, which only J's own devices can start (the Scan sheet in index.html). Run in the repo root with CODE, SRC and RELEASE set.
import fs from "node:fs";
import { barcode, load, onList, onShelf } from "../scan/lookup.mjs";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export async function ask(url) {   // MusicBrainz allows one request a second and is often busy
  let last; for (let i = 0; i < 6; i++) { await sleep(i ? 2500 * i : 1100);
    try { const r = await fetch(url, { headers: { "User-Agent": "cd-log/1.0", Accept: "application/json" }, signal: AbortSignal.timeout(15000) }); if (r.ok) return await r.json(); last = new Error("http " + r.status); if (r.status === 404 || r.status === 400) break; } catch (e) { last = e; } }
  throw last;
}
export const PLACES = ["Eido", "discbuyer", "Wantlist"];   // the wishlist's sections, as in index.html
export function want(txt, e, to) {   // adds one line at the end of wishlist.json, artist, title, cover and section only; null when it is there already
  const L = JSON.parse(txt); if (onList(L, e)) return null; const next = txt.replace(/\s*\]\s*$/, (L.length ? "," : "") + "\n" + JSON.stringify({ a: e.a, t: e.t, c: e.c || "", s: to }) + "\n]\n");
  if (JSON.parse(next).length !== L.length + 1) throw new Error("wishlist came out wrong"); return next;
}
export const NET = { mb: ask, apple: ask };
export function put(html, e) {   // adds one CD to the end of CDS and raises BUILD, so open pages reload; everything else stays as it was
  const m = html.match(/const CDS = (\[.*\]);\n/); if (!m) throw new Error("no CDS line"); const cds = JSON.parse(m[1]); let id = e.id, n = 2; while (cds.some((c) => c.id === id)) id = e.id + "-" + n++;
  const line = "const CDS = " + m[1].slice(0, -1) + "," + JSON.stringify({ ...e, id }).replace(/</g, "\\u003c") + "];\n"; html = html.slice(0, m.index) + line + html.slice(m.index + m[0].length);
  const now = JSON.parse(html.match(/const CDS = (\[.*\]);\n/)[1]); if (now.length !== cds.length + 1 || new Set(now.map((c) => c.id)).size !== now.length) throw new Error("CDS came out wrong");
  let hit = 0; html = html.replace(/const BUILD = "v(\d+)(?:\.(\d+))?"/, (_, a, b) => { hit++; return 'const BUILD = "v' + a + "." + (+(b || 0) + 1) + '"'; }); if (!hit) throw new Error("no BUILD"); return { html, id };
}
if (process.argv[1] && process.argv[1].endsWith("addcd.mjs")) {
  const { CODE = "", SRC = "", RELEASE = "", TO = "" } = process.env, to = TO && TO !== "shelf" ? TO : "", code = barcode(CODE); if (!code || !(SRC === "mb" ? /^[0-9a-f-]{36}$/.test(RELEASE) : SRC === "it" && /^\d{1,15}$/.test(RELEASE))) throw new Error("not a scan"); if (to && !PLACES.includes(to)) throw new Error("no such section");
  const e = await load(code, SRC, RELEASE, NET); if (!e) throw new Error("this release doesn't fit the barcode, or a track has no length");
  const html = fs.readFileSync("index.html", "utf8"), old = onShelf(JSON.parse(html.match(/const CDS = (\[.*\]);\n/)[1]), e);
  if (old) console.log("already on the shelf: " + old.t);
  else if (to) { const next = want(fs.readFileSync("wishlist.json", "utf8"), e, to); if (next) fs.writeFileSync("wishlist.json", next); console.log(next ? "on the wishlist: " + e.t : "already on the wishlist: " + e.t); }
  else { const r = put(html, e), arr = JSON.parse(fs.readFileSync("arrivals.json", "utf8")); arr.arrivals.push({ artist: e.a, title: e.t, received: new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10), source: "scanned" });
    fs.writeFileSync("index.html", r.html); fs.writeFileSync("arrivals.json", JSON.stringify(arr, null, 1) + "\n");
    if (e.day) { const R = JSON.parse(fs.readFileSync("released.json", "utf8")); R[r.id] = R[r.id] || e.day; fs.writeFileSync("released.json", JSON.stringify(Object.fromEntries(Object.entries(R).sort(([a], [b]) => (a < b ? -1 : 1))), null, 1) + "\n"); }
    const wl = fs.readFileSync("wishlist.json", "utf8"), rows = wl.split("\n").filter((l) => { let w; try { w = JSON.parse(l.replace(/,\s*$/, "")); } catch (x) { return true; } return !onList([w], e); });   // one CD a line; he has it now
    const next = rows.join("\n").replace(/,(\s*\])/, "$1"); if (next !== wl) { JSON.parse(next); fs.writeFileSync("wishlist.json", next); }
    console.log("added: " + e.t); }
}
