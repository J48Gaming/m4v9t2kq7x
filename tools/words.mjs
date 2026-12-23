// Counts the words of every song on the shelf with the page's own lyrics lookup, for the "most-heard word" scene in Wrapped.
// Only counts ever leave this script: per track, its 25 most used meaningful words, in alphabetical order. No lines, no word order, nothing else is written or printed.
// node tools/words.mjs [new|all] [cd ids]     new: only tracks words.json doesn't have yet (default) · all: every track again
import fs from "node:fs";
import { pathToFileURL } from "node:url";
const TOP = 25, FILE = "words.json", set = (s) => new Set(s.trim().split(/\s+/));

// ----- words that say nothing by themselves -----
const EN = set(`a about above across actually after against ago ah ahead ain all almost alone along already alright also although always am among an and another any anybody anymore anyone anything anyway anywhere apart are
  aren around as aside at away back be became because become been before began begin behind being below beneath beside besides better between beyond both bout bring brought but by came can cannot cause come comes coming could couldn cos coz cuz
  d day-to-day did didn do does doesn doin doing don done dont down during each either else em enough even ever every everybody everyone everything everywhere except far few for found from front gave get gets getting gimme give gives given giving
  go goes going gone gon gonna got gotta gotten had hadn has hasn have haven having he her here hers herself him himself his hold how however i if ill im in indeed inside instead into is isn it its itself ive just keep keeps kept kinda knew know knowing known knows
  lately least leave leaving left less let lets letting like ll look looked looking looks lot lotta m made make makes making many may maybe me mean means might mighty mine more most much must my myself near need needs neither never nobody none nor not nothing now nowhere
  o of off often ol on once one ones only onto or other others otherwise ought our ours ourselves out outside outta over own part past perhaps please put puts putting quite rather re really right round s said same saw say saying says see seeing seem seems seen self several shall shan she should shoulda shouldn
  show since so some somebody somehow someone something sometimes somewhere soon still such sure t take taken takes taking tell telling tells than that thats the their theirs them themselves then there therefore these they theyre thing things think thinking this those though thought three through throughout thru thus til till to together told too took toward towards tried
  try trying two under underneath unless until unto up upon us use used using usually ve very wanna want wanted wants was wasn way ways we well went were weren what whatever whats when whenever where wherever whether which while who whoever whole whom whose why will with within without won would woulda wouldn wouldnt
  x y ya yall ye yet you youd youll your youre yours yourself yourselves youve four five six seven eight nine ten first second last next little big kind sort`);
const OTHER = {   // the same for the few songs in other languages; used only on lines that are in that language
  fr: set(`a à ai aie ait alors as au aucun aussi autre autres aux avait avec avez avoir avons beaucoup bien c ça car ce ceci cela celle celui ces cet cette ceux chaque chez comme comment d dans de des depuis deux dire dis dit dois doit donc dont du elle elles en encore entre es est et étais était étaient été être eu eux fait faire fais faut font hors ici il ils j je jamais juste l la là le les leur leurs lui m ma mais me même mes mieux moi moins mon n ne ni non nos notre nous on ont ou où par parce pas pendant peu peut peux plus pour pourquoi pourtant puis qu quand que quel quelle qui quoi rien s sa sais sait sans se sera serai ses si soi sois soit sommes son sont sous suis sur t ta tant te tes toi ton toujours tous tout toute toutes très trop tu un une va vais vas vers veut veux voir voilà vont vos votre vous vraiment y`),
  es: set(`a ahí ahora al algo alguien algún alguna allá allí antes aquel aquí así aún aunque bien cada casi como cómo con contigo conmigo contra cosa cosas cual cuando cuándo de del desde donde dónde dos el él ella ellas ellos en entre era eran eres es esa esas ese eso esos esta está estaba están estar estas estás este esto estos estoy fue fui ha haber había hace hacer hacia hago han has hasta hay he hoy igual ir la las le les lo los más mas me mi mí mis misma mismo mucho muchos muy nada nadie ni no nos nosotros nuestra nuestro nunca o os otra otro para pa' pero poco por porque pues puede puedo que qué quien quién quiere quiero se sé sea ser si sí siempre sin sobre solo sólo somos son soy su sus también tan tanto te tengo ti tiene tienes todo toda todos todas tu tú tus un una uno unos va vamos van vas ver vez voy ya yo`),
  pt: set(`a ao aos as até com como da das de dela dele do dos e é ela ele em era essa esse esta está este eu foi há isso já lá mais mas me meu minha muito na nada não nas nem no nos nós num numa o os ou para pela pelo por porque pra que quem se sem ser seu só sou sua também te tem tô tu tudo um uma vai você vocês vou`),
  it: set(`a ad ai al alla anche ancora c che chi ci come con cosa così da dal del della di dove e è ed era fa già gli ha hai ho i il in io la le lei lo loro lui ma me mi mia mio ne nei nel nella no noi non o ogni per perché più poi qui quando quello questa questo se sei senza si sì solo sono su sua suo te ti tra tu tua tuo tutto un una uno va vi voi`),
  de: set(`aber alle alles als also am an auch auf aus bei bin bis bist da damit dann das dass dein deine dem den denn der des dich die dies diese dieser dir doch du durch ein eine einem einen einer er es euch für ganz habe haben hast hat hier ich ihm ihn ihr im immer in ist ja jetzt kann kein keine mal man mehr mein meine mich mir mit nach nicht nichts noch nun nur oder ohne schon sein sich sie sind so über um und uns unser vom von vor war warum was weil wenn wer wie wieder will wir wird wo zu zum zur`),
};
const CJK = set(`跟着 跟著 我们 你们 他们 她们 我們 你們 他們 她們 自己 什么 什麼 怎么 怎麼 没有 沒有 不是 就是 还是 還是 可以 一个 一個 这个 這個 那个 那個 这样 這樣 那样 那樣 因为 因為 所以 如果 但是 不会 不會 不能 已经 已經 只是 这里 這裡 那里 那裡 하지만 그리고 그런 이런 나는 너는 내가 네가 나를 너를 우리 이제 그냥 それ これ あれ ここ そこ どこ から まで ない する いる ある です ます`);
const SOUND = /^(?:(?:l+a+h*|n+a+h*|d+a+h*|d+o+|d+u+m?|s+h+a+|b+a+h*|d+e+h+|t+r+a+|y+a+h*|y+e+a*h*|y+o+|h+e+y*|h+o+|h+a+h*|h+e+h+|w+h*o+a*h*|w+[aou]+h+|o+h*|a+h+|u+h+|e+h+|a+y+|r+a+h+|l+o+)+|[aeiou]+|m+|h+m+|u+m+|e+r+m*|s+h+|p+s+t+|u+g+h+|a+w+|o+w+|h+u+h+|a+i+|w+o+w+|m+h+m+|w+e+e+|d+i+n+g+|bo+m|bu+m|b+o+p+|bee+p|t+a+|y+u+p+|y+e+p+|yow|yee+|doot|brr+|skrr?t?|grr+|ayo|aye|woo+t?|hoo+(?:ray)?|zoom|vroom|tick|tock)$/;
const REAL = set("banana halo hello aloha solo yoyo donna lola");   // real words the line above would swallow
// Never shown anywhere, so never stored. The second list is lightly scrambled (rot13) because nobody needs to read it here.
const SWEAR = /^moth(?:af|erf)|^mutha|fuck|^f+u+k+|fuk+in|^shit|(?:bull|horse|dip)shit|bitch|biatch|^biotch|^ass(?:es)?$|^(?:dumb|bad|jack|smart|punk|fat)ass|asshole|^arse(?:hole)?s?$|^dick(?:s|head.*)?$|^cocks?$|cocksuck|^cunt|^puss(?:y|ies)$|whore|^slut|^bastard|damn|^dammit|^piss|^crap(?:py)?$|^tit(?:s|ties|ty)$|^boob|^prick|^wank|^bollock|^twat|^hoes?$|^thot|^jizz|^cum$|^blowjob|^rap(?:e|ed|es|ing|ist)$|^put[ao]s?$|^mierda|^coño|^joder|^pendej|^cabr[oó]n|^ching|^verga|^culo|^merde|^putain|^salop|^connard|^connasse|^encul|^nique|^schei(?:ß|ss)|^ficken?$/;
const SLUR = new RegExp(`^(?:avtt|snt(?:f|tbg|tbgf|tl)?$|fcvpf?$|puvaxf?$|xvxrf?$|genaa|qlxrf?$|ergneq|pbbaf?$|tbbxf?$|jrgonpx|cnxvf?$|tlcf(?:l|vrf)$|enturnq|qnexvr|zhyngg|fdhnj|znevpb)`.replace(/[a-z]/g, (c) => String.fromCharCode((c.charCodeAt(0) - 84) % 26 + 97)));
const SAME = { luv: "love", luvs: "loves", nite: "night", nites: "nights", tonite: "tonight", lil: "little", lovin: "loving", wit: "with", nuthin: "nothing", sumthin: "something", somethin: "something", nothin: "nothing", evrything: "everything", everythin: "everything", anythin: "anything", dyin: "dying", lyin: "lying", cryin: "crying", tryna: "trying", yer: "your", yo: "yo", mo: "more", dem: "them", dat: "that", dis: "this", da: "the", wat: "what", fo: "for" };
const PLURAL_NO = set("news blues means goods jeans pants glasses mars arms ones yes gas bass boss christmas always perhaps sometimes hers ours downs ups outs customs spirits manners looks works stills lens species series thanks scissors shorts states james paris texas charles wales");
const NOT_ING = set("again begin captain certain chain cabin coffin muffin origin penguin satin violin ruin main rain pain brain train skin thin twin virgin assassin robin satin dolphin resin margin basin latin martin cousin villain curtain mountain fountain");

const bad = (w) => SWEAR.test(w) || SLUR.test(w);
const noise = (w) => !REAL.has(w) && SOUND.test(w.replace(/(.)\1\1+/g, "$1$1"));
const isWord = (w) => w.length > 1 && w.length < 25 && !noise(w) && !bad(w);
const quotes = (s) => s.normalize("NFC").replace(/[\u2018\u2019\u201B\u02BC\u00B4\u0060\u2032]/g, "'");

// text of one song -> Map(word -> times), before variants are merged
export function count(text) {
  const out = new Map(), add = (w) => out.set(w, (out.get(w) || 0) + 1);
  const lines = quotes(String(text || "")).toLowerCase().split(/\r?\n/).map((l) => l.replace(/\[[^\]]*\]/g, " ").replace(/[(\[]?\b(?:x\s?\d+|\d+\s?x)\b[)\]]?/g, " "))
    .filter((l) => !/^\W*(?:(?:pre|post)[- ]?)?(?:verse|chorus|refrain|bridge|intro|outro|hook|interlude|instrumental|solo|repeat|break)\b[\s\d:.()a-z-]{0,14}$/.test(l) || /^\W*(?:break|solo|hook|bridge|repeat)\W+\w+\W+\w+/.test(l))
    .map((l) => l.replace(/\S*[\p{L}]\*+\S*/gu, " ").replace(/\S*\d\S*/g, " "));
  const toks = lines.map((l) => (l.match(/[\p{Script=Latin}\p{M}]+(?:'[\p{Script=Latin}\p{M}]+)*'?/gu) || []));
  // which other languages is this song in? A line belongs to one of them only when it fits clearly better than English
  const flat = toks.flat().flatMap((t) => t.split("'")).filter(Boolean), uniq = new Set(flat);
  const here = Object.entries(OTHER).filter(([, L]) => [...uniq].filter((w) => w.length > 1 && L.has(w) && !EN.has(w)).length >= 5).map(([k]) => k);
  let known = 0, seen = 0;
  for (const line of toks) {
    const bits = line.flatMap((t) => t.split("'")).filter(Boolean), hits = (L) => bits.filter((w) => L.has(w)).length;
    let best = "", bn = hits(EN); for (const k of here) { const n = hits(OTHER[k]); if (n > bn) { best = k; bn = n; } }
    seen += bits.length; known += Math.max(bn, bits.filter((w) => w.length < 25 && noise(w)).length);
    for (const t0 of line) {
      let t = t0;
      if (best) { t = t.replace(/^(?:[cdjlmnst]|qu|jusqu|lorsqu|puisqu)'/, "").replace(/'$/, ""); if (t.length < 3 || OTHER[best].has(t) || EN.has(t) && best !== "de" || t.includes("'")) continue; if (isWord(t)) add(t); continue; }
      if (/n't$/.test(t)) continue;
      const cut = /[^aeiou]?in'$/.test(t) && t.length > 4;   // runnin' -> running
      t = cut ? t.slice(0, -1) + "g" : t.replace(/'(?:s|m|re|ve|ll|d|t|all|am)$/, "").replace(/'+$/, "").replace(/'/g, "");
      t = SAME[t] || t; if (!EN.has(t) && isWord(t)) add(t);
    }
  }
  if (uniq.size >= 25 && known / Math.max(1, seen) < 0.12) out.clear();   // a language there is no list for: its everyday words can't be told from the rest
  const seg = (loc, l) => { for (const x of new Intl.Segmenter(loc, { granularity: "word" }).segment(l)) if (x.isWordLike && [...x.segment].length > 1 && /[\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(x.segment) && !CJK.has(x.segment)) add(x.segment); };
  const all = lines.join("\n"), loc = /\p{Script=Hangul}/u.test(all) ? "ko" : /[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(all) ? "ja" : /\p{Script=Han}/u.test(all) ? "zh" : ""; if (loc) lines.forEach((l) => seg(loc, l));
  return out;
}

// variants of one word get one name, the form heard most on the whole shelf. A pair is merged only when both forms really occur.
export function merge(table) {
  const tot = new Map(); for (const t of table.values()) for (const [w, n] of t) tot.set(w, (tot.get(w) || 0) + n);
  const up = new Map(), root = (w) => { while (up.has(w)) w = up.get(w); return w; }, tie = (a, b) => { a = root(a); b = root(b); if (a !== b) up.set(a, b); }, has = (w) => tot.has(w), force = new Map();
  for (const w of [...tot.keys()].sort()) {
    if (/(.)\1\1/.test(w)) { const two = w.replace(/(.)\1\1+/g, "$1$1"), one = w.replace(/(.)\1\1+/g, "$1"); const to = has(one) || EN.has(one) ? one : has(two) || EN.has(two) ? two : one; force.set(w, to); continue; }   // loooove
    if (/in$/.test(w) && w.length > 4 && !NOT_ING.has(w) && (has(w + "g") || /([bdglmnprt])\1in$/.test(w))) { force.set(w, w + "g"); continue; }
    if (w.length < 4 || !/s$/.test(w) || /(?:ss|us|is)$/.test(w) || PLURAL_NO.has(w)) continue;
    const s = w.slice(0, -1), es = /(?:sh|ch|x|ss|z)es$/.test(w) ? w.slice(0, -2) : "", y = /[^aeiou]ies$/.test(w) ? w.slice(0, -3) + "y" : "";
    if (es && has(es)) tie(w, es); else if (y && has(y)) tie(w, y); else if (has(s)) tie(w, s);
  }
  const name = new Map(), groups = new Map(), step = (w) => { for (let k = 0; k < 4 && force.has(w); k++) w = force.get(w); return w; };
  for (const [w, n] of tot) { const r = root(step(w)); if (!groups.has(r)) groups.set(r, new Map()); const g = groups.get(r), f = step(w); g.set(f, (g.get(f) || 0) + n); }
  for (const [r, g] of groups) name.set(r, [...g].sort((a, b) => b[1] - a[1] || a[0].length - b[0].length || (a[0] < b[0] ? -1 : 1))[0][0]);
  const out = new Map();
  for (const [k, t] of table) { const m = new Map(); for (const [w, n] of t) { const x = name.get(root(step(w))); if (EN.has(x) || !isWord(x)) continue; m.set(x, (m.get(x) || 0) + n); } out.set(k, m); }
  return out;
}

// the 25 most used words of each track, alphabetical; anything that is not a plain count of a single word stops the script
export function shape(table) {
  const cds = {};
  for (const [k, t] of table) {
    const [cd, n] = k.split("|"), top = [...t].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).slice(0, TOP).sort((a, b) => (a[0] < b[0] ? -1 : 1));
    for (const [w, c] of top) if (!/^[\p{L}\p{M}]+$/u.test(w) || w.length > 24 || !Number.isInteger(c) || c < 1) throw new Error("not a word count, nothing saved");
    (cds[cd] = cds[cd] || {})[n] = Object.fromEntries(top);
  }
  return cds;
}
const unshape = (cds) => { const m = new Map(); for (const [cd, ts] of Object.entries(cds || {})) for (const [n, t] of Object.entries(ts)) m.set(cd + "|" + n, new Map(Object.entries(t))); return m; };
export const save = (table) => fs.writeFileSync(FILE, JSON.stringify({ v: 1, updated: new Date().toISOString(), cds: shape(merge(table)) }).replace(/("[^"]+":\{"\d+":)/g, "\n$1") + "\n");

async function main() {
  const MODE = process.argv[2] || "new", ONLY = (process.argv[3] || "").split(",").filter(Boolean), GAP = process.env.WORDS_GAP ? +process.env.WORDS_GAP : 1700;
  const s = fs.readFileSync("index.html", "utf8"), k = s.indexOf("const CDS = ") + 12, CDS = JSON.parse(s.slice(k, s.indexOf("];", k) + 1)), eng = s.slice(s.indexOf("// ENGINE-BEGIN"), s.indexOf("// ENGINE-END"));
  const real = globalThis.fetch;
  globalThis.fetch = async (u, o = {}) => { u = String(u); return u.startsWith("./") ? new Response(fs.readFileSync(u.split("?")[0])) : real(u, { ...o, headers: { "User-Agent": "word-counter/1.0" } }); };
  const nap = (ms) => new Promise((r) => setTimeout(r, ms));
  const { getLyrics } = new Function("BUILD", "sleep", eng + "\nreturn { getLyrics };")("words", nap);
  let table = new Map(); try { table = unshape(JSON.parse(fs.readFileSync(FILE, "utf8")).cds); } catch {}
  const valid = new Set(CDS.flatMap((c) => c.tr.map((_, i) => c.id + "|" + (i + 1)))); for (const key of [...table.keys()]) if (!valid.has(key)) table.delete(key);
  let got = 0, none = 0, off = 0;
  for (const c of CDS) {
    if (ONLY.length && !ONLY.includes(c.id)) continue; let n = 0;
    for (let i = 0; i < c.tr.length; i++) {
      const key = c.id + "|" + (i + 1); if (MODE !== "all" && table.has(key)) { n++; continue; }
      const t0 = Date.now(); let v = { state: "offline" };
      for (let a = 0; a < 4; a++) { try { v = await getLyrics(c, i, null); } catch { v = { state: "offline" }; } if (v.state !== "offline") break; await nap((GAP ? 15000 : 0) * (a + 1)); }
      if (v.state === "ok") { table.set(key, count(v.text)); got++; n++; } else if (v.state === "instrumental") { table.set(key, new Map()); n++; } else if (v.state === "none") none++; else off++;
      v = null; await nap(Math.max(0, GAP - (Date.now() - t0)));
    }
    console.log(c.id, n + "/" + c.tr.length); save(table);
  }
  console.log("counted", got, "not found", none, "no answer", off, "stored", table.size);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
