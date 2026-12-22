// Runs the page's own lookup code over every CD and reports what is found (never the words themselves).
import fs from "node:fs";
const s = fs.readFileSync("index.html", "utf8"), k = s.indexOf("const CDS = ") + 12;
const CDS = JSON.parse(s.slice(k, s.indexOf("];", k) + 1)), eng = s.slice(s.indexOf("// ENGINE-BEGIN"), s.indexOf("// ENGINE-END"));
const real = globalThis.fetch; let rec = null;
globalThis.fetch = async (u, o = {}) => { const r = await real(u, { ...o, headers: { "User-Agent": "CDLog/63 (https://github.com/J48Gaming/m4v9t2kq7x)" } });
  if (/lrclib\.net\/api\/get/.test(String(u)) && r.ok) { try { const j = await r.clone().json(); rec = [j.trackName, j.artistName, Math.round(j.duration)]; } catch {} } return r; };
const { getLyrics, getAbout } = new Function("BUILD", "sleep", eng + "\nreturn { getLyrics, getAbout };")("cov", (ms) => new Promise((r) => setTimeout(r, ms)));
const nap = (ms) => new Promise((r) => setTimeout(r, ms)), out = [];
const again = async (f) => { let v; for (let n = 0; n < 4; n++) { v = await f(); if (v.state !== "offline") break; await nap(15000 * (n + 1)); } return v; };
for (const c of CDS) {
  const a = await again(() => getAbout(c, null)); out.push({ cd: c.id, album: a.state, page: a.page || "", len: (a.text || "").length });
  for (let i = 0; i < c.tr.length; i++) {
    rec = null; const t0 = Date.now(), l = await again(() => getLyrics(c, i, null)), m = await again(() => getAbout(c, null, i));
    out.push({ cd: c.id, n: i + 1, t: c.tr[i][0], d: c.tr[i][1], ly: l.state, timed: !!l.lines, rec, me: m.state, page: m.page || "", len: (m.text || "").length });
    await nap(Math.max(0, 1800 - (Date.now() - t0)));
  }
  console.log(c.id, "done"); fs.writeFileSync("coverage.json", JSON.stringify(out));
}
