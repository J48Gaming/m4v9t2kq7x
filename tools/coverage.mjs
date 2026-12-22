// Runs the page's own lookup code over every CD and reports what is found (never the words themselves).
import fs from "node:fs";
const MODE = process.argv[2] || "wiki", ONLY = (process.argv[3] || "").split(",").filter(Boolean);
const s = fs.readFileSync("index.html", "utf8"), k = s.indexOf("const CDS = ") + 12;
const CDS = JSON.parse(s.slice(k, s.indexOf("];", k) + 1)), eng = s.slice(s.indexOf("// ENGINE-BEGIN"), s.indexOf("// ENGINE-END"));
const real = globalThis.fetch; let rec = null, seen = [];
globalThis.fetch = async (u, o = {}) => { u = String(u); if (u.startsWith("./")) return new Response(fs.readFileSync(u.split("?")[0]));  const r = await real(u, { ...o, headers: { "User-Agent": "CDLog/64 (https://github.com/J48Gaming/m4v9t2kq7x)" } });
  try {
    if (/lrclib\.net\/api\/get/.test(u) && r.ok) { const j = await r.clone().json(); rec = [j.trackName, j.artistName, Math.round(j.duration)]; }
    else if (/lrclib/.test(u) && r.ok) { const j = await r.clone().json(); for (const x of (Array.isArray(j) ? j : j.results || j.data || []).slice(0, 5)) seen.push([x.trackName || x.name, x.artistName, Math.round(x.duration), x.instrumental ? "inst" : ""].join("~")); }
    else if (/list=search/.test(u) && r.ok) { const j = await r.clone().json(); for (const x of (j.query && j.query.search || [])) seen.push(x.title); }
  } catch {} return r; };
const { getLyrics, getAbout } = new Function("BUILD", "sleep", eng + "\nreturn { getLyrics, getAbout };")("cov", (ms) => new Promise((r) => setTimeout(r, ms)));
const nap = (ms) => new Promise((r) => setTimeout(r, ms)), out = [];
const again = async (f) => { let v; for (let n = 0; n < 4; n++) { seen = []; v = await f(); if (v.state !== "offline") break; await nap(15000 * (n + 1)); } return v; };
const F = "tools/only.json", O = MODE === "wiki" && fs.existsSync(F) ? new Set(JSON.parse(fs.readFileSync(F))) : null, skip = (c, n) => O && !O.has(c.id + ":" + n);   // a short list to look at again
const save = () => fs.writeFileSync("coverage-" + MODE + ".json", out.map((x) => JSON.stringify(x)).join("\n") + "\n");
for (const c of CDS) {
  if (ONLY.length && !ONLY.includes(c.id)) continue;
  if (MODE === "wiki" && !skip(c, 0)) { const a = await again(() => getAbout(c, null)); out.push({ cd: c.id, n: 0, t: c.t, st: a.state, page: a.page || "", len: (a.text || "").length, x: (a.text || "").slice(0, 110), seen: a.text ? undefined : seen }); }
  for (let i = 0; i < c.tr.length; i++) {
    if (skip(c, i + 1)) continue; rec = null; const t0 = Date.now(), v = await again(() => MODE === "wiki" ? getAbout(c, null, i) : getLyrics(c, i, null));
    out.push(MODE === "wiki" ? { cd: c.id, n: i + 1, t: c.tr[i][0], st: v.state, page: v.page || v.src || "", len: (v.text || "").length, x: (v.text || "").slice(0, 110), seen: v.state === "none" ? [...new Set(seen)].slice(0, 8) : undefined }
      : { cd: c.id, n: i + 1, t: c.tr[i][0], d: c.tr[i][1], st: v.state, timed: !!v.lines, lines: v.text ? v.text.split("\n").length : 0, rec, seen: v.state === "ok" ? undefined : [...new Set(seen)].slice(0, 8) });
    if (MODE !== "wiki") await nap(Math.max(0, 1700 - (Date.now() - t0))); else await nap(150);
  }
  console.log(c.id, "done"); save();
}
// v64 full run
// lyrics recheck
// v65
// v66
// v67
