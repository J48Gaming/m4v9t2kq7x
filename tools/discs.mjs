// Finds a picture of the real printed disc for every CD: MusicBrainz says which release it is, the Cover Art Archive has the pictures (type "Medium").
// Runs on GitHub (.github/workflows/discs.yml). Writes discs.json (for the page), discs-report.json and discs-sheet.png (to check by eye).
// tools/discs-fix.json corrects it by hand: {"<cd id>": {"skip": ["<image id or release id>"], "release": "<release id>", "image": "<image id>", "none": true}}
import fs from "node:fs"; import { pathToFileURL } from "node:url"; import { createRequire } from "node:module";
import { findDisc } from "./discfind.mjs";
const UA = process.env.DISCS_UA || "CDLog/70";
const EU = ["XE", "GB", "DE", "NL", "FR", "IT", "ES", "AT", "CH", "BE", "SE", "DK", "NO", "FI", "PL", "CZ", "GR", "PT", "IE", "HU", "XW"];
// rel = Discogs release; no = catalogue numbers and barcodes; y = year of his pressing; at = where it was made for; sure:false = his exact pressing isn't known
export const LIST = [
  ["pink-floyd-delicate-sound-of-thunder", "Pink Floyd", "Delicate Sound of Thunder", 0, [], 1988, "XE", { sure: false, label: "CBS|Columbia", discs: 2 }],
  ["black-sabbath-13", "Black Sabbath", "13", 4632746, ["602537349579", "3734957"], 2013, "XE"],
  ["scorpions-scorpions-1998-compilation", "Scorpions", "Scorpions", 4690925, ["558020-2"], 1998, "XE", { need: true }],
  ["sting-brand-new-day", "Sting", "Brand New Day", 19183135, ["490425-2"], 1999, "XE"],
  ["ac-dc-iron-man-2", "AC/DC", "Iron Man 2", 11014722, ["88697662142"], 2010, "XE"],
  ["eagles-hotel-california", "Eagles", "Hotel California", 7768633, ["E2-103", "253051"], 0, "US"],
  ["gary-moore-still-got-the-blues", "Gary Moore", "Still Got the Blues", 23353577, ["CDV2612"], 1990, "XE"],
  ["evanescence-fallen", "Evanescence", "Fallen", 8169528, ["60150-13063-2"], 2003, "US"],
  ["muse-origin-of-symmetry", "Muse", "Origin of Symmetry", 2192835, ["589058-2"], 2001, "XE"],
  ["bruno-mars-doo-wops-hooligans", "Bruno Mars", "Doo-Wops & Hooligans", 5213064, ["075678833250"], 2010, "XE"],
  ["daft-punk-musique-vol-1-1993-2005", "Daft Punk", "Musique, Vol. 1: 1993-2005", 32819028, ["0094635840926"], 2007, "XE"],
  ["michael-jackson-invincible", "Michael Jackson", "Invincible", 2094714, ["4951742"], 2001, "XE"],
  ["creed-human-clay", "Creed", "Human Clay", 8131160, ["4950272"], 1999, "XE"],
  ["limp-bizkit-chocolate-starfish-and-the-hot-dog-flavored-water", "Limp Bizkit", "Chocolate Starfish and the Hot Dog Flavored Water", 15033923, ["069490759-2"], 2000, "US"],
  ["green-day-american-idiot", "Green Day", "American Idiot", 14858736, ["48777-2"], 2004, "US"],
  ["deep-purple-30-very-best-of", "Deep Purple", "30: Very Best Of", 3197993, ["724349680722"], 1998, "XE"],
  ["pink-floyd-atom-heart-mother", "Pink Floyd", "Atom Heart Mother", 13673076, ["CDP0777746381 28", "077774638128"], 1994, "US"],
  ["queen-greatest-hits", "Queen", "Greatest Hits", 3949117, ["CDP7460332"], 1984, "XE"],
  ["louis-armstrong-at-his-very-best", "Louis Armstrong", "At His Very Best", 5514562, ["9812425"], 2003, "XE", { discs: 2, need: true }],
  ["britney-spears-baby-one-more-time-single", "Britney Spears", "...Baby One More Time", 5952643, ["0521692"], 1999, "XE", { type: "Single" }],
  ["sade-the-best-of-sade", "Sade", "The Best of Sade", 349127, ["EK85287"], 2000, "US"],
  ["red-hot-chili-peppers-by-the-way", "Red Hot Chili Peppers", "By the Way", 368516, ["9362-48140-2"], 2002, "XE"],
  ["dire-straits-brothers-in-arms", "Dire Straits", "Brothers in Arms", 3911087, ["824499-2"], 1985, "XE"],
  ["britney-spears-oops-i-did-it-again", "Britney Spears", "Oops!... I Did It Again", 4587431, ["9220422"], 2000, "XE"],
  ["aerosmith-devil-s-got-a-new-disguise", "Aerosmith", "Devil's Got a New Disguise: The Very Best of Aerosmith", 2633713, ["88697008692", "88697008682"], 2006, "XE"],
  ["rihanna-good-girl-gone-bad-reloaded", "Rihanna", "Good Girl Gone Bad: Reloaded", 0, [], 2008, "XE", { sure: false, tr: 15 }],
  ["gorillaz-demon-days", "Gorillaz", "Demon Days", 0, [], 2005, "XE", { sure: false }],
  ["nirvana-nevermind", "Nirvana", "Nevermind", 10519399, ["60252777908"], 2011, "BR"],
  ["savatage-dead-winter-dead", "Savatage", "Dead Winter Dead", 16604403, ["3E357"], 2020, "BR"],
  ["red-hot-chili-peppers-unlimited-love", "Red Hot Chili Peppers", "Unlimited Love", 22802315, ["0093624880646"], 2022, "BR"],
  ["pink-floyd-the-wall", "Pink Floyd", "The Wall", 2646879, ["700.034-5"], 0, "BR", { discs: 2 }],
  ["black-sabbath-paranoid", "Black Sabbath", "Paranoid", 25913473, ["4105002-2"], 1999, "BR"],
  ["nirvana-mtv-unplugged-in-new-york", "Nirvana", "MTV Unplugged in New York", 3893669, ["GED24727"], 2005, "BR"],
  ["coldplay-parachutes", "Coldplay", "Parachutes", 5025436, ["724352778324", "5277832"], 2000, "BR"],
  ["nirvana-in-utero", "Nirvana", "In Utero", 9685536, ["GEFD-24536"], 1993, "BR"],
  ["metallica-master-of-puppets", "Metallica", "Master of Puppets", 4616749, ["838141-2"], 1997, "BR"],
  ["daft-punk-random-access-memories", "Daft Punk", "Random Access Memories", 14626722, ["88883716862"], 2013, "BR"],
  ["radiohead-kid-a", "Radiohead", "Kid A", 3616621, ["5292202"], 2000, "BR"],
  ["radiohead-in-rainbows", "Radiohead", "In Rainbows", 0, [], 2007, "XE", { sure: false, note: "his copy is an unofficial one; an official disc is used" }],
  ["shania-twain-come-on-over", "Shania Twain", "Come On Over", 0, [], 1997, "XE", { sure: false }],
  ["tame-impala-currents", "Tame Impala", "Currents", 8425230, ["4778247"], 2015, "XE"],
  ["tame-impala-the-slow-rush", "Tame Impala", "The Slow Rush", 14787657, ["00602577579608", "7757960"], 2020, "XE"],
  ["tame-impala-deadbeat", "Tame Impala", "Deadbeat", 35398138, ["19802980042"], 2025, "XE"],
  ["arcane-league-of-legends-season-2-soundtrack", "", "Arcane League of Legends: Season 2", 32501169, ["00198704118739"], 2024, "XE"],
  ["justin-hurwitz-la-la-land-soundtrack", "Justin Hurwitz", "La La Land: Original Motion Picture Soundtrack", 9696714, ["00602557117776"], 2016, "XE"],
  ["the-weeknd-the-highlights", "The Weeknd", "The Highlights", 17266789, ["00602435734439"], 2021, "XE"],
  ["pearl-jam-ten", "Pearl Jam", "Ten", 2810240, ["EPC4688849", "4688849010"], 0, "XE"],
  ["muse-black-holes-revelations", "Muse", "Black Holes and Revelations", 7131415, ["256463509-5", "HEL3002CD"], 2006, "XE"],
].map(([id, artist, title, rel, no, y, at, o]) => ({ id, artist, title, rel, no, y, at, discs: 1, sure: true, ...o }));

// ---- small helpers
export const code = (s) => { const t = String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); return /^\d+$/.test(t) ? t.replace(/^0+/, "") : t; };
export const sameNo = (a, b) => { a = code(a); b = code(b); return !!a && !!b && (a === b || (Math.min(a.length, b.length) >= 7 && (a.endsWith(b) || b.endsWith(a)))); };
const words = (s) => String(s || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/&/g, " and ").replace(/['’]/g, "").split(/[^\p{L}\p{N}]+/u).filter(Boolean);
export const alike = (a, b) => { const A = new Set(words(a)), B = new Set(words(b)); let n = 0; for (const x of A) if (B.has(x)) n++; return A.size + B.size ? 2 * n / (A.size + B.size) : 0; };
const who = (x) => (x["artist-credit"] || []).map((a) => (a.name || a.artist?.name || "") + (a.joinphrase || "")).join("");
const byHim = (c, x) => !c.artist || alike(c.artist, who(x)) >= 0.6;
const year = (x) => +String(x.date || x["first-release-date"] || "").slice(0, 4) || 0;
const isCD = (f) => /^(enhanced |copy control |mixed mode |hd|shm-|hq|blu-spec )?cd$|^(hybrid )?sacd|^dualdisc/i.test(f || "");
const q = (s) => '"' + String(s).replace(/(["\\])/g, "\\$1") + '"';
const nap = (ms) => new Promise((r) => setTimeout(r, ms));

// ---- the net: one request a second to MusicBrainz, patient with 503
const gap = {}; export const PACE = { mb: 1150, caa: 350, wait: 4000 };
async function get(url, kind) {
  let last;
  for (let n = 0; n < 6; n++) {
    const now = Date.now(), at = Math.max(now, gap[kind] || 0); gap[kind] = at + PACE[kind]; if (at > now) await nap(at - now);
    try {
      const r = await fetch(url, { headers: { "User-Agent": UA, Accept: kind === "mb" || !/\.(jpe?g|png)$/i.test(url) ? "application/json" : "image/*" }, signal: AbortSignal.timeout(45000) });
      if (r.ok) return r; if (r.status === 404 || r.status === 400) { await r.body?.cancel(); return null; }
      last = new Error("HTTP " + r.status + " " + url); if (r.status < 500 && r.status !== 429 && r.status !== 403) throw Object.assign(last, { stop: true });
      const ra = +r.headers.get("retry-after") || 0; await r.body?.cancel(); await nap(Math.max(Math.min(ra, 60) * 1000, PACE.wait * (n + 1)));
    } catch (e) { if (e.stop) throw e; if (last !== e) { last = e; await nap(PACE.wait * (n + 1)); } }
  }
  throw last;
}
const mb = async (path) => { const r = await get("https://musicbrainz.org/ws/2/" + path + (path.includes("?") ? "&" : "?") + "fmt=json", "mb"); return r ? r.json() : null; };

// ---- which release
export function rank(c, x, ref) {   // how near another pressing is to his: same place, year, label, number of discs and songs
  const m = x.media || [], cds = m.filter((d) => isCD(d.format)).length, tr = m.reduce((n, d) => n + (d["track-count"] || 0), 0), labels = (x["label-info"] || []).map((l) => l.label?.name || "").join(" "), at = x.country || "";
  let s = 0; const y = ref.y || c.y, home = ref.at || c.at;
  s += x.status === "Official" ? 30 : x.status ? -60 : 0;
  s += at === home ? 14 : EU.includes(at) && EU.includes(home) ? 11 : EU.includes(at) || at === "US" ? 4 : 0;
  s += y && year(x) ? Math.max(0, 16 - Math.abs(year(x) - y) * 1.6) : 0;
  if (c.label && new RegExp(c.label, "i").test(labels)) s += 14; if (ref.label && labels.includes(ref.label)) s += 5;
  s -= Math.abs(cds - c.discs) * 7 + (m.length - cds) * 5; const want = c.tr || ref.tr; if (want && tr) s -= Math.min(10, Math.abs(tr - want) * 1.5);
  if (/deluxe|anniversary|collector|box|limited|special|promo|remaster/i.test(x.disambiguation || "")) s -= 6;
  return s + alike(c.title, x.title) * 8;
}
const maybeArt = (x) => { const a = x["cover-art-archive"]; return !a || (a.artwork !== false && !(a.count > 0 && a.count <= (a.front ? 1 : 0) + (a.back ? 1 : 0))); };
export async function releases(c, fix = {}) {
  const log = [], exact = new Map(), num = new Map(), groups = new Set(), inc = "inc=release-groups+labels+media+artist-credits";
  const look = async (id) => { const x = await mb("release/" + id + "?" + inc); if (x) { exact.set(x.id, x); if (x["release-group"]) groups.add(x["release-group"].id); } return x; };
  if (fix.release) { await look(fix.release); log.push("release set by hand"); return { list: [...exact.values()].map((x) => ({ x, how: "by hand", s: 0 })), log }; }
  if (c.rel) {
    const u = await mb("url?resource=" + encodeURIComponent("https://www.discogs.com/release/" + c.rel) + "&inc=release-rels");
    const ids = [...new Set((u?.relations || []).filter((r) => r.release).map((r) => r.release.id))]; log.push("discogs link: " + (ids.length || "none")); for (const id of ids.slice(0, 4)) await look(id);
  }
  if (!exact.size && c.no.length) {
    const ask = c.no.map((n) => { const d = String(n).replace(/\D/g, "").replace(/^0+/, ""); return "catno:" + q(n) + (/^[\d ]+$/.test(n) && d.length >= 11 ? " OR barcode:" + d + " OR barcode:0" + d + " OR barcode:00" + d : ""); }).join(" OR ");
    const f = await mb("release?query=" + encodeURIComponent("(" + ask + ")" + (c.artist ? " AND artist:" + q(c.artist) : "")) + "&limit=50");
    for (const x of f?.releases || []) if (byHim(c, x) && alike(c.title, x.title) >= 0.4 && hasNo(c, x)) { num.set(x.id, x); if (x["release-group"]) groups.add(x["release-group"].id); }
    log.push("same number: " + num.size);
  }
  if (!groups.size) {
    const pick = async (qs) => ((await mb("release-group?query=" + encodeURIComponent(qs) + "&limit=25"))?.["release-groups"] || [])
      .map((g) => ({ g, s: alike(c.title, g.title) * 10 + (g["primary-type"] === (c.type || "Album") ? 4 : 0) + (c.sure || !c.y || !year(g) ? 0 : Math.max(0, 3 - Math.abs(year(g) - c.y))) - (c.need && c.y && year(g) ? Math.min(6, Math.abs(year(g) - c.y)) : 0) }))
      .filter(({ g, s }) => byHim(c, g) && alike(c.title, g.title) >= 0.6 && s >= 9 && !(c.need && year(g) && Math.abs(year(g) - c.y) > 2)).sort((a, b) => b.s - a.s);
    const by = c.artist ? " AND artist:" + q(c.artist) : ""; let r = await pick("releasegroup:" + q(c.title) + by);
    if (!r.length) r = await pick("releasegroup:(" + words(c.title).join(" AND ") + ")" + by); if (!r.length) r = await pick("releasegroup:(" + words(c.title).join(" ") + ")" + by);
    if (r.length) groups.add(r[0].g.id); log.push("album by name: " + (r.length ? r[0].g.title : "none"));
  }
  const all = new Map([...num, ...exact]);
  for (const g of [...groups].slice(0, 2)) for (let off = 0; off < 600;) {
    const p = await mb("release?release-group=" + g + "&inc=labels+media+artist-credits&limit=100&offset=" + off), got = p?.releases || [];
    for (const x of got) if (!exact.has(x.id)) all.set(x.id, x); off += got.length; if (!got.length || off >= (p["release-count"] || 0)) break;
  }
  const e = [...exact.values()][0], ref = e ? { y: year(e), at: e.country, label: e["label-info"]?.[0]?.label?.name, tr: (e.media || []).reduce((n, d) => n + (d["track-count"] || 0), 0) } : {};
  const list = [...all.values()].map((x) => ({ x, how: exact.has(x.id) ? "exact" : hasNo(c, x) ? "same number" : "other pressing", s: rank(c, x, ref) }))
    .filter((o) => o.how === "exact" || ((o.x.media || []).some((d) => isCD(d.format)) && !/bootleg|pseudo|promotion/i.test(o.x.status || "")));
  const o = { exact: 0, "same number": 1, "other pressing": 2 }; list.sort((a, b) => o[a.how] - o[b.how] || b.s - a.s);
  log.push(list.length + " CD releases, " + list.filter((l) => maybeArt(l.x)).length + " may have a disc picture");
  return { list: list.filter((l) => maybeArt(l.x)), log };
}
export const hasNo = (c, x) => c.no.some((n) => sameNo(n, x.barcode) || (x["label-info"] || []).some((l) => sameNo(n, l["catalog-number"])));

// ---- which picture
export function mediumImages(j, fix = {}) {   // disc 1 first; the shiny back side and other discs go last or out
  const skip = new Set((fix.skip || []).map(String));
  return (j?.images || []).map((i, n) => ({ i, n })).filter(({ i }) => fix.image ? String(i.id) === String(fix.image) : (i.types || []).includes("Medium") && !skip.has(String(i.id)))
    .map(({ i, n }) => { const t = i.types || [], c = i.comment || ""; let s = n; if (t.includes("Matrix/Runout") || /matrix|runout|data side|reverse|back/i.test(c)) s += 50; if (/\b(dvd|blu-?ray|bonus|vinyl|lp|side [a-f])\b|\b(disc|cd|disk)\s*#?([2-9]|two|ii)\b/i.test(c)) s += 100; if (/\b(disc|cd|disk)\s*#?(1|one|i)\b/i.test(c)) s -= 20; if (t.includes("Tray") || t.includes("Raw/Unedited")) s += 10; return { i, s }; })
    .sort((a, b) => a.s - b.s).filter((o) => o.s < 100 || fix.image).map((o) => o.i);
}
const https = (u) => String(u || "").replace(/^http:/, "https:");
export const thumb = (i, px) => https(i.thumbnails?.[px] || (px === 500 && i.thumbnails?.large) || (px === 500 ? i.image : ""));
let sharp; const lib = () => sharp ||= createRequire(import.meta.url)("sharp");
const raw = async (buf, side) => { let s = lib()(buf).flatten({ background: "#fff" }).toColourspace("srgb").removeAlpha(); if (side) s = s.resize(side, side, { fit: "inside" }).blur(0.6); const { data, info } = await s.raw().toBuffer({ resolveWithObject: true }); return { d: data, w: info.width, h: info.height }; };
export const measure = async (buf) => findDisc(await raw(buf, 256), await raw(buf));

export async function doCD(c, fix = {}) {
  const rep = { id: c.id, match: "none", release: null, tried: [], log: [], note: c.sure ? c.note : c.note || "his exact pressing isn't known" };
  if (fix.none) { rep.note = "left out by hand"; return { rep }; }
  const { list, log } = await releases(c, fix); rep.log = log; const skip = new Set((fix.skip || []).map(String)); let looked = 0;
  for (const { x, how } of list) {
    if (skip.has(x.id)) continue; if (++looked > 40) break;
    const t = { release: x.id, how, country: x.country || "", date: x.date || "", no: (x["label-info"] || []).map((l) => l["catalog-number"]).filter(Boolean).join(", "), images: [] }; rep.tried.push(t);
    let ims; try { const r = await get("https://coverartarchive.org/release/" + x.id, "caa"); ims = r ? mediumImages(await r.json(), fix) : []; } catch (e) { t.error = String(e.message || e); continue; }
    for (const i of ims.slice(0, 5)) {
      let u = thumb(i, 500); const n = { id: String(i.id), comment: i.comment || undefined }; t.images.push(n);
      try {
        let r = await get(u, "caa"); if (!r) { n.why = "picture missing"; continue; } let buf = Buffer.from(await r.arrayBuffer()), m = await measure(buf);
        const W = (await lib()(buf).metadata()).width;
        if ((m.ok && m.r * 2 * W < 380) || (!m.ok && fix.image)) { const v = thumb(i, 1200), r2 = v && await get(v, "caa").catch(() => null); if (r2) { const b2 = Buffer.from(await r2.arrayBuffer()), m2 = await measure(b2); if (m2.ok) { u = v; buf = b2; m = m2; r = r2; } } }
        if (!m.ok) { n.why = m.why; continue; }
        n.why = "used"; const f = (v) => +v.toFixed(4);
        Object.assign(rep, { match: how, release: "https://musicbrainz.org/release/" + x.id, picked: { image: n.id, country: t.country, date: t.date, no: t.no, format: (x.media || []).map((d) => d.format).join(" + "), sure: m.sure, rim: m.rim, hole: m.hole, holeAt: m.holeAt, discsInPicture: m.discs, cors: r.headers.get("access-control-allow-origin") || "" } });
        return { rep, buf, out: { u, x: f(m.x), y: f(m.y), r: f(m.r) } };
      } catch (e) { n.why = "error: " + (e.message || e); }
    }
  }
  if (rep.tried.some((t) => t.error || t.images.some((i) => /^error/.test(i.why || "")))) rep.note = "some requests failed; run it again"; return { rep };
}

// ---- the sheet: every cut-out disc on grey, so a bad crop shows as a fringe
export async function sheet(rows, file) {
  const S = 220, H = 262, C = 8, esc = (s) => String(s).replace(/[<&>]/g, (m) => ({ "<": "&lt;", "&": "&amp;", ">": "&gt;" })[m]), layers = [];
  for (let k = 0; k < rows.length; k++) {
    const { rep, buf, out } = rows[k], left = (k % C) * S, top = Math.floor(k / C) * H, p = rep.picked;
    if (out) {
      const { data, info } = await lib()(buf).flatten({ background: "#fff" }).toColourspace("srgb").png().toBuffer({ resolveWithObject: true }), r = out.r * info.width, D = Math.round(2 * r), pad = Math.ceil(r * 0.06) + 2;
      const big = await lib()(data).extend({ top: pad, bottom: pad, left: pad, right: pad, background: "#f0f" }).png().toBuffer(), at = (v, m) => Math.max(0, Math.min(m + 2 * pad - D, Math.round(v * m - r) + pad));
      const cut = await lib()(big).extract({ left: at(out.x, info.width), top: at(out.y, info.height), width: D, height: D }).resize(200, 200).png().toBuffer();
      layers.push({ input: await lib()(cut).ensureAlpha().composite([{ input: Buffer.from('<svg width="200" height="200"><circle cx="100" cy="100" r="100"/></svg>'), blend: "dest-in" }]).png().toBuffer(), left: left + 10, top: top + 6 });
    }
    const id = rep.id, col = { exact: "#0a5", "by hand": "#0a5", "same number": "#07a", "other pressing": "#a60" }[rep.match] || "#c00";
    layers.push({ input: Buffer.from('<svg width="' + S + '" height="48" font-family="DejaVu Sans, Liberation Sans, sans-serif" font-size="10"><text x="8" y="12" fill="#000">' + (k + 1) + ". " + esc(id.slice(0, 33)) + '</text><text x="8" y="26" font-weight="bold" fill="' + col + '">' + esc(rep.match + (p ? "  sure " + p.sure : "")) + '</text><text x="8" y="40" fill="#333">' + esc(p ? [p.country, p.date.slice(0, 4), p.no.slice(0, 24)].filter(Boolean).join(" ") : (rep.note || "")) + "</text></svg>"), left, top: top + 210 });
  }
  await lib()({ create: { width: C * S, height: Math.max(1, Math.ceil(rows.length / C)) * H, channels: 3, background: "#b9b9b9" } }).composite(layers).png().toFile(file);
}

export async function main(only = []) {
  const F = "tools/discs-fix.json", fix = fs.existsSync(F) ? JSON.parse(fs.readFileSync(F, "utf8")) : {}, rows = [], page = {};
  for (const c of LIST) {
    if (only.length && !only.includes(c.id)) continue; let o;
    try { o = await doCD(c, fix[c.id]); } catch (e) { o = { rep: { id: c.id, match: "none", release: null, tried: [], note: "failed: " + (e.message || e) } }; }
    rows.push(o); if (o.out) page[c.id] = o.out; const p = o.rep.picked;
    console.log((o.rep.match + "              ").slice(0, 15), c.id, p ? [p.sure, p.country, p.date, p.no].join(" | ") : o.rep.note || (o.rep.log || []).join("; "));
    const n = (m) => rows.filter((r) => r.rep.match === m).length;
    fs.writeFileSync("discs.json", JSON.stringify(page, null, 1) + "\n");
    fs.writeFileSync("discs-report.json", JSON.stringify({ made: new Date().toISOString(), of: rows.length, exact: n("exact") + n("by hand"), sameNumber: n("same number"), otherPressing: n("other pressing"), none: rows.filter((r) => !r.out).map((r) => r.rep.id), check: rows.filter((r) => r.out && r.rep.picked.sure < 0.85).map((r) => r.rep.id), cds: rows.map((r) => r.rep) }, null, 1) + "\n");
  }
  await sheet(rows, "discs-sheet.png"); console.log(Object.keys(page).length + " of " + rows.length + " have a disc"); return { rows, page };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main((process.argv[2] || "").split(",").filter(Boolean));
