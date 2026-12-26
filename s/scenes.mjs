// builds scenes.js (helpers and a short list) and scenes/<file>.js (one drawing each, fetched when its CD plays)
import fs from "fs"; import vm from "vm"; import path from "path";
const out = process.argv[2], dir = "/tmp/s/sc/", files = fs.readdirSync(dir).filter((f) => f.endsWith(".js") && !["kit.js", "demo.js", "zz-also.js"].includes(f)).sort();
const kit = fs.readFileSync(dir + "kit.js", "utf8"), head = "// Original drawing; no cover art, logos, characters or lyrics.\n", box = vm.createContext({ console }); vm.runInContext("var SC = {};\n" + kit, box);
const own = {}, list = []; fs.mkdirSync(out + "/scenes", { recursive: true });
for (const f of files) { const s = fs.readFileSync(dir + f, "utf8").trim(), was = new Set(Object.keys(box.SC)); vm.runInContext(s, box, { filename: f }); const ids = Object.keys(box.SC).filter((k) => !was.has(k)); if (!ids.length) throw new Error(f + " adds no scene"); ids.forEach((k) => { own[k] = f.slice(0, -3); }); fs.writeFileSync(out + "/scenes/" + f, head + s + "\n"); }
if (fs.existsSync(dir + "zz-also.js")) vm.runInContext(fs.readFileSync(dir + "zz-also.js", "utf8"), box);
for (const k of Object.keys(box.SC)) { const s = box.SC[k], as = own[k] ? "" : Object.keys(own).find((o) => box.SC[o].back === s.back); if (typeof s.back !== "function" || typeof s.move !== "function") throw new Error(k + " is not complete"); list.push(`SC[${JSON.stringify(k)}] = { cd: ${JSON.stringify(s.cd)}, song: ${s.song}, src: ${JSON.stringify(own[k] || own[as])}${as ? `, as: ${JSON.stringify(as)}` : ""} };`); }
for (const f of fs.readdirSync(out + "/scenes")) if (!files.includes(f)) console.log("not built any more:", f);
fs.writeFileSync(out + "/scenes.js", "// Whole scenes for his favourite songs, shown while that song plays (loaded by index.html after the page is up).\n// This is the list; the drawings are in scenes/, one file each, fetched when that CD plays.\n" + kit + "const SC = {};\n" + list.join("\n") + "\n");
console.log("scenes", files.length, "list", list.length);
