// Whole scenes for his favourite songs, shown while that song plays (loaded by index.html after the page is up).
// This is the list; the drawings are in scenes/, one file each, fetched when that CD plays.
// helpers every song scene gets as k
function skit(u) {
  const cl = (x, a, b) => Math.max(a, Math.min(b, x)), hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), rgba = (c, a) => "rgba(" + c.map((v) => Math.round(cl(v, 0, 255))) + "," + (a == null ? 1 : cl(a, 0, 1)).toFixed(3) + ")";
  const col = (h, a) => rgba(hex(h), a), mix = (a, b, m, al) => { const p = hex(a), q = hex(b); return rgba(p.map((v, i) => v + (q[i] - v) * cl(m, 0, 1)), al); }, ease = (x) => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
  const rng = (h) => () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const glow = (g, x, y, r, h, a, add) => { if (r <= 0 || a <= 0) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col(h, a)); q.addColorStop(.35, col(h, a * .38)); q.addColorStop(1, col(h, 0)); g.save(); if (add !== false) g.globalCompositeOperation = "lighter"; g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); };
  const sky = (g, W, H, stops) => { const q = g.createLinearGradient(0, 0, 0, H); stops.forEach((s) => q.addColorStop(s[0], s[1])); g.fillStyle = q; g.fillRect(0, 0, W, H); };
  const beat = (t, bpm) => { const x = t * bpm / 60; return { n: Math.floor(x), f: x - Math.floor(x), hit: Math.pow(1 - (x - Math.floor(x)), 3) }; };   // hit: 1 on the beat, fading to 0
  return { u, cl, col, mix, ease, rng, glow, sky, beat, top: u > 1.2 ? 76 : 58 }; }
function fadeEdges(g, W, H, u) {   // the host does this: the picture melts into the page above and below
  g.save(); g.setTransform(g.canvas.width / W, 0, 0, g.canvas.height / H, 0, 0); g.globalCompositeOperation = "destination-out"; const T = 24 * u; let q = g.createLinearGradient(0, 0, 0, T); q.addColorStop(0, "#000"); q.addColorStop(.4, "rgba(0,0,0,.6)"); q.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = q; g.fillRect(0, 0, W, T); q = g.createLinearGradient(0, H - 11 * u, 0, H); q.addColorStop(0, "rgba(0,0,0,0)"); q.addColorStop(1, "#000"); g.fillStyle = q; g.fillRect(0, H - 11 * u, W, 11 * u); g.restore(); }
const SC = {};
SC["black"] = { cd: "pearl-jam-ten", song: /^black$/i, src: "black" };
SC["bohemian"] = { cd: "queen-greatest-hits", song: /^bohemian rhapsody/i, src: "bohemian" };
SC["boulevard"] = { cd: "green-day-american-idiot", song: /^boulevard of broken dreams/i, src: "boulevard" };
SC["brand-new-day"] = { cd: "sting-brand-new-day", song: /^brand new day/i, src: "brand-new-day" };
SC["bring-me"] = { cd: "evanescence-fallen", song: /^bring me to life/i, src: "bring-me" };
SC["brothers-in-arms"] = { cd: "dire-straits-brothers-in-arms", song: /^brothers in arms/i, src: "brothers-in-arms" };
SC["cant-stop"] = { cd: "red-hot-chili-peppers-by-the-way", song: /^can['\u2019]?t stop/i, src: "cant-stop" };
SC["city-of-stars"] = { cd: "justin-hurwitz-la-la-land-soundtrack", song: /^city of stars/i, src: "city-of-stars" };
SC["come-as-you-are"] = { cd: "nirvana-nevermind", song: /^come as you are/i, src: "come-as-you-are" };
SC["comfortably-numb"] = { cd: "pink-floyd-the-wall", song: /^comfortably numb/i, src: "comfortably-numb" };
SC["disappear"] = { cd: "radiohead-kid-a", song: /^how to disappear/i, src: "disappear" };
SC["dont-stop-music"] = { cd: "rihanna-good-girl-gone-bad-reloaded", song: /^don.?t stop the music/i, src: "dont-stop-music" };
SC["dream-on"] = { cd: "aerosmith-devil-s-got-a-new-disguise", song: /^dream on/i, src: "dream-on" };
SC["enemy"] = { cd: "arcane-league-of-legends-season-2-soundtrack", song: /^enemy/i, src: "enemy" };
SC["ennemie"] = { cd: "arcane-league-of-legends-season-2-soundtrack", song: /^ma meilleure ennemie/i, src: "ennemie" };
SC["eventually"] = { cd: "tame-impala-currents", song: /^eventually/i, src: "eventually" };
SC["feel-good"] = { cd: "gorillaz-demon-days", song: /^feel good inc/i, src: "feel-good" };
SC["game-of-love"] = { cd: "daft-punk-random-access-memories", song: /^the game of love/i, src: "game-of-love" };
SC["get-lucky"] = { cd: "daft-punk-random-access-memories", song: /^get lucky/i, src: "get-lucky" };
SC["giorgio"] = { cd: "daft-punk-random-access-memories", song: /^giorgio by moroder/i, src: "giorgio" };
SC["give-life"] = { cd: "daft-punk-random-access-memories", song: /^give life back/i, src: "give-life" };
SC["god-is-dead"] = { cd: "black-sabbath-13", song: /^god is dead/i, src: "god-is-dead" };
SC["grenade"] = { cd: "bruno-mars-doo-wops-hooligans", song: /^grenade/i, src: "grenade" };
SC["higher"] = { cd: "creed-human-clay", song: /^higher/i, src: "higher" };
SC["hotel"] = { cd: "eagles-hotel-california", song: /^hotel california/i, src: "hotel" };
SC["instant-crush"] = { cd: "daft-punk-random-access-memories", song: /^instant crush/i, src: "instant-crush" };
SC["jezebel"] = { cd: "sade-the-best-of-sade", song: /^jezebel/i, src: "jezebel" };
SC["jigsaw"] = { cd: "radiohead-in-rainbows", song: /^jigsaw falling/i, src: "jigsaw" };
SC["kid-a"] = { cd: "radiohead-kid-a", song: /^kid a$/i, src: "kid-a" };
SC["lose-yourself"] = { cd: "daft-punk-random-access-memories", song: /^lose yourself/i, src: "lose-yourself" };
SC["master-of-puppets"] = { cd: "metallica-master-of-puppets", song: /^master of puppets/i, src: "master-of-puppets" };
SC["money-for-nothing"] = { cd: "dire-straits-brothers-in-arms", song: /^money for nothing/i, src: "money-for-nothing" };
SC["motion-picture"] = { cd: "radiohead-kid-a", song: /^motion picture soundtrack/i, src: "motion-picture" };
SC["my-old-ways"] = { cd: "tame-impala-deadbeat", song: /^my old ways/i, src: "my-old-ways" };
SC["oops"] = { cd: "britney-spears-oops-i-did-it-again", song: /^oops/i, src: "oops" };
SC["paranoid"] = { cd: "black-sabbath-paranoid", song: /^paranoid(\s*[-(\[].*)?$/i, src: "paranoid" };
SC["posthumous"] = { cd: "tame-impala-the-slow-rush", song: /^posthumous forgiveness/i, src: "posthumous" };
SC["right-place"] = { cd: "radiohead-kid-a", song: /^everything in its right place/i, src: "right-place" };
SC["rock-my-world"] = { cd: "michael-jackson-invincible", song: /^you rock my world/i, src: "rock-my-world" };
SC["run-like-hell"] = { cd: "pink-floyd-the-wall", song: /^run like hell/i, src: "run-like-hell" };
SC["smooth-operator"] = { cd: "sade-the-best-of-sade", song: /^smooth operator/i, src: "smooth-operator" };
SC["sparks"] = { cd: "coldplay-parachutes", song: /^sparks/i, src: "sparks" };
SC["starlight"] = { cd: "muse-black-holes-revelations", song: /^starlight/i, src: "starlight" };
SC["still-blues"] = { cd: "gary-moore-still-got-the-blues", song: /^still got the blues/i, src: "still-blues" };
SC["supermassive"] = { cd: "muse-black-holes-revelations", song: /^supermassive black hole/i, src: "supermassive" };
SC["teen-spirit"] = { cd: "nirvana-nevermind", song: /^smells like teen spirit/i, src: "teen-spirit" };
SC["thousand-years"] = { cd: "sting-brand-new-day", song: /^a thousand years/i, src: "thousand-years" };
SC["touch"] = { cd: "daft-punk-random-access-memories", song: /^touch$/i, src: "touch" };
SC["umbrella"] = { cd: "rihanna-good-girl-gone-bad-reloaded", song: /^umbrella/i, src: "umbrella" };
SC["war-pigs"] = { cd: "black-sabbath-paranoid", song: /^war pigs/i, src: "war-pigs" };
SC["wind-of-change"] = { cd: "scorpions-scorpions-1998-compilation", song: /^wind of change/i, src: "wind-of-change" };
SC["within"] = { cd: "daft-punk-random-access-memories", song: /^within$/i, src: "within" };
SC["yellow"] = { cd: "coldplay-parachutes", song: /^yellow/i, src: "yellow" };
SC["zeitgeist"] = { cd: "black-sabbath-13", song: /^zeitgeist/i, src: "zeitgeist" };
SC["come-as-you-are-2"] = { cd: "nirvana-mtv-unplugged-in-new-york", song: /^come as you are/i, src: "come-as-you-are", as: "come-as-you-are" };
SC["comfortably-numb-2"] = { cd: "pink-floyd-delicate-sound-of-thunder", song: /^comfortably numb/i, src: "comfortably-numb", as: "comfortably-numb" };
SC["run-like-hell-2"] = { cd: "pink-floyd-delicate-sound-of-thunder", song: /^run like hell/i, src: "run-like-hell", as: "run-like-hell" };
