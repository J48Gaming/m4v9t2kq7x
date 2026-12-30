// Barcode -> CD. Used by the Scan sheet in index.html and by scripts/addcd.mjs, so both see the same CD.
// MusicBrainz first (it knows the pressing), Apple's catalogue by the same barcode when MusicBrainz has none.
// net = { mb(url), apple(url) }: each returns parsed JSON, or throws when the service can't be reached.
const MB = "https://musicbrainz.org/ws/2/", APPLE = "https://itunes.apple.com/lookup?country=US&entity=song&limit=200&upc=";

export function barcode(s) {   // digits with a right check digit, without leading zeros; null when it can't be a CD's barcode
  const d = String(s || "").replace(/\D/g, "").replace(/^0+/, ""); if (d.length < 9 || d.length > 13) return null;
  const p = d.padStart(14, "0"); let n = 0; for (let i = 0; i < 13; i++) n += +p[i] * (i % 2 ? 1 : 3);
  return (10 - n % 10) % 10 === +p[13] ? d : null;
}
const same = (a, b) => String(a || "").replace(/\D/g, "").replace(/^0+/, "") === b;
export const clean = (s) => String(s || "").replace(/[‘’ʼ]/g, "'").replace(/[‐‑]/g, "-").replace(/…/g, "...").replace(/[<>*`\\\u0000-\u001f\u2028\u2029]/g, "").replace(/"/g, "”").replace(/\s+/g, " ").trim().slice(0, 200);
export const plain = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/&/g, "and").replace(/[^\p{L}\p{N}]/gu, "");
const who = (x) => clean((x["artist-credit"] || []).map((a) => (a.name || (a.artist || {}).name || "") + (a.joinphrase || "")).join(""));
const isCD = (f) => !f || /cd/i.test(f) && !/dvd|vcd|cdv/i.test(f);

const GENRES = [["Scores & Jazz", /soundtrack|score|jazz|swing|bossa|classical|musical|show tunes/], ["Prog & Psych", /\bprog|psych|krautrock|art rock/], ["Hard Rock & Metal", /metal|hard rock/],
  ["Alt, Grunge & Punk", /grunge|punk|alternative|hardcore|\bemo\b/], ["Indie & Modern Rock", /indie|britpop|modern rock|shoegaze|post-rock|space rock|dream pop/],
  ["R&B, Soul & Funk", /r&b|soul|funk|disco|hip.?hop|\brap\b|reggae|motown/], ["Electronic", /electr|house|techno|trance|ambient|trip.?hop|synth|dance|drum and bass|downtempo|\bidm\b/], ["Pop", /pop/], ["Classic Rock", /rock|blues|folk|country|singer/]];
export function shelfGenre(names) { for (const n of names) for (const [g, re] of GENRES) if (re.test(n)) return g; return "Pop"; }
const tags = (...lists) => { for (const l of lists) { const a = (l || []).filter((x) => x.count > 0).sort((x, y) => y.count - x.count).map((x) => clean(x.name).toLowerCase()); if (a.length) return a; } return []; };

function finish(o) {   // the shape of one entry in CDS (index.html)
  const sec = o.tr.reduce((n, x) => n + x[1], 0), id = (o.a + " " + o.t).toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
  const e = { id: id || "cd-" + o.code, a: o.a, t: o.t, y: o.y, g: o.g, m: Math.round(sec / 0.6) / 100, s: o.s, c: o.c || "", sec, tr: o.tr }; if (o.d1) e.d1 = o.d1; return e;
}
const whole = (tr) => tr.length > 0 && tr.length <= 200 && tr.every((x) => x[0] && x[1] > 0 && x[1] < 4 * 3600);

export async function find(code, net) {   // the different CDs printed with this barcode, best first: [{ src, id, a, t, y, n, at }]
  const forms = [...new Set([code, code.padStart(12, "0"), code.padStart(13, "0"), code.padStart(14, "0")])]; let down = null, out = [];
  try {
    const r = await net.mb(MB + "release?fmt=json&limit=25&query=" + encodeURIComponent(forms.map((f) => "barcode:" + f).join(" OR ")));
    const rs = (r.releases || []).filter((x) => same(x.barcode, code) && (!(x.media || []).length || x.media.some((m) => isCD(m.format)))), seen = new Set();
    rs.sort((a, b) => (b.status === "Official") - (a.status === "Official"));
    for (const x of rs) { const n = (x.media || []).filter((m) => isCD(m.format)).reduce((k, m) => k + (m["track-count"] || 0), 0) || x["track-count"] || 0, k = ((x["release-group"] || {}).id || x.id) + "|" + n;
      if (seen.has(k)) continue; seen.add(k); out.push({ src: "mb", id: x.id, a: who(x), t: clean(x.title), y: +String(x.date || "").slice(0, 4) || 0, n, at: x.country || "", more: rs.filter((z) => z !== x && ((z["release-group"] || {}).id || z.id) + "|" + ((z.media || []).filter((m) => isCD(m.format)).reduce((q, m) => q + (m["track-count"] || 0), 0) || z["track-count"] || 0) === k).map((z) => z.id) }); }
  } catch (e) { down = e; }
  if (!out.length) { try { const al = await apple(code, net); if (al) out = [{ src: "it", id: String(al.id), a: al.a, t: al.t, y: al.y, n: al.tr.length, at: "" }]; } catch (e) { down = down || e; } }
  if (!out.length && down) throw down;
  return out.slice(0, 5);
}

async function apple(code, net) {
  for (const f of [code.padStart(12, "0"), code.padStart(13, "0")]) {
    const rs = ((await net.apple(APPLE + f)) || {}).results || [], al = rs.find((x) => x.wrapperType === "collection"); if (!al) continue;
    const songs = rs.filter((x) => x.wrapperType === "track" && x.kind === "song").sort((a, b) => a.discNumber - b.discNumber || a.trackNumber - b.trackNumber);
    return { id: al.collectionId, a: clean(al.artistName), t: clean(al.collectionName), y: +String(al.releaseDate || "").slice(0, 4) || 0, genre: String(al.primaryGenreName || "").toLowerCase(), art: /^https:\/\/[\w.-]+\.mzstatic\.com\//.test(al.artworkUrl100 || "") ? al.artworkUrl100 : "",
      tr: songs.map((x) => [clean(x.trackName), Math.round((x.trackTimeMillis || 0) / 1000)]), all: songs.length === al.trackCount, d1: new Set(songs.map((x) => x.discNumber)).size === 2 ? songs.filter((x) => x.discNumber === 1).length : 0 };
  }
  return null;
}

export async function load(code, src, id, net, more = []) {   // the whole CD as a CDS entry; null when it isn't this barcode or a track has no length
  let al = null; try { al = await apple(code, net); } catch (e) { if (src === "it") throw e; }
  if (src === "it") { if (!al || String(al.id) !== String(id) || !al.all || !whole(al.tr)) return null; return finish({ ...al, code, g: shelfGenre([al.genre]), s: al.genre ? [al.genre] : [], c: al.art }); }
  for (const rid of [id, ...more].slice(0, 4)) {
    const x = await net.mb(MB + "release/" + rid + "?fmt=json&inc=recordings+artist-credits+release-groups+genres"); if (!same(x.barcode, code)) continue;
    const discs = (x.media || []).filter((m) => isCD(m.format)).map((m) => (m.tracks || []).filter((k) => !(k.recording || {}).video).map((k) => [clean(k.title), Math.round((k.length || (k.recording || {}).length || 0) / 1000)])), tr = discs.flat();
    if (!whole(tr)) continue;
    const rg = x["release-group"] || {}, names = tags(rg.genres, x.genres, ...(x["artist-credit"] || []).map((a) => (a.artist || {}).genres)); if (!names.length && al && al.genre) names.push(al.genre);
    const film = (rg["secondary-types"] || []).includes("Soundtrack");
    return Object.defineProperties(finish({ code, a: who(x), t: clean(x.title), y: +String(rg["first-release-date"] || x.date || "").slice(0, 4) || 0, g: film ? "Scores & Jazz" : shelfGenre(names), s: [...new Set((film ? ["soundtrack"] : []).concat(names))].slice(0, 2),
      c: al && al.art ? al.art : (x["cover-art-archive"] || {}).front ? "https://coverartarchive.org/release/" + x.id + "/front-500" : "", tr, d1: discs.length === 2 ? discs[0].length : 0 }), { rid: { value: x.id }, day: { value: /^\d{4}-\d\d-\d\d$/.test(rg["first-release-date"] || "") ? rg["first-release-date"] : "" } });   // rid: the release it came from, day: first released; not part of the entry
  }
  return null;
}
// the same CD can carry another title or artist name in the database, so the track names count too
const alike = (c, e) => { const A = new Set((c.tr || []).map((t) => plain(t[0]))), n = e.tr.filter((t) => A.has(plain(t[0]))).length; return e.tr.length > 2 && Math.abs(c.tr.length - e.tr.length) < 2 && n >= e.tr.length * 0.7; };
export const onShelf = (cds, e) => cds.find((c) => c.id === e.id || plain(c.a) === plain(e.a) && plain(c.t) === plain(e.t) || alike(c, e)) || null;
// the CD's line in wishlist.json; "(Remastered)" and the like in a title don't count
const short = (t) => plain(String(t).replace(/\s*[([].*$/, "")) || plain(t);
export const onList = (list, e) => list.find((w) => w && w.a && w.t && plain(w.a) === plain(e.a) && short(w.t) === short(e.t)) || null;
