// Starts recaps.yml when a post is due. Runs inside sync-log every 5 minutes, because GitHub's own timer came 5 to 19 hours late.
// All times Damascus (UTC+3). They are after 11:00 because the share cards ping, also in quiet hours.
import { fileURLToPath } from "node:url";
const TZ = 3 * 3600e3, DAY = 864e5;
const TIMES = [["weekly", 11 * 60 + 5, (d) => d.getUTCDay() === 0], ["monthly", 11 * 60 + 10, (d) => d.getUTCDate() === 1], ["onthisday", 11 * 60 + 15, () => true], ["teaser", 11 * 60 + 20, (d) => d.getUTCDate() === 15]];
export function due(now, runs) {   // the kinds whose time has come today and that have no run yet today
  const d = new Date(now + TZ), midnight = Math.floor((now + TZ) / DAY) * DAY - TZ, min = d.getUTCHours() * 60 + d.getUTCMinutes();
  const done = new Set(runs.filter((r) => Date.parse(r.created_at) >= midnight && r.conclusion !== "cancelled").map((r) => r.display_title));
  return TIMES.filter(([k, at, on]) => on(d) && min >= at && !done.has("recaps " + k)).map(([k]) => k);
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const api = "https://api.github.com/repos/" + process.env.GITHUB_REPOSITORY + "/actions/workflows/recaps.yml", headers = { Authorization: "Bearer " + process.env.GH_TOKEN, Accept: "application/vnd.github+json" };
  const r = await fetch(api + "/runs?per_page=30", { headers }); if (!r.ok) throw new Error("runs " + r.status);   // can't tell what was posted: post nothing
  for (const kind of due(Date.now(), (await r.json()).workflow_runs)) {
    const x = await fetch(api + "/dispatches", { method: "POST", headers, body: JSON.stringify({ ref: "main", inputs: { kind } }) });
    console.log("started", kind, x.status);
  }
}
