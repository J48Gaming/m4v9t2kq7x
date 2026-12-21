#!/usr/bin/env python3
"""CD Log x Apple Health: which CDs J plays awake or asleep, how his heart rate moves with each CD, and his nights.

Usage: python3 health.py <export.zip | export.xml> <plays.json> <index.html> [--from 2026-12-01] [--to 2027-01-01] [--out report.json]
- export.zip / export.xml: iPhone Health app > profile picture > Export All Health Data.
- plays.json: the synced #music-log-27 copy (data branch of the CD Log repo).
- index.html: the CD Log page (for track lists and genres in `const CDS = [...]`).
Health data stays local: nothing here uploads anything, and the output must never go into the public repo.
"""
import sys, json, re, zipfile, io, statistics as st, argparse
from datetime import datetime, timezone, timedelta
import xml.etree.ElementTree as ET

TZ = timezone(timedelta(hours=3))   # Damascus
ASLEEP = {"HKCategoryValueSleepAnalysisAsleepCore": "core", "HKCategoryValueSleepAnalysisAsleepDeep": "deep",
          "HKCategoryValueSleepAnalysisAsleepREM": "rem", "HKCategoryValueSleepAnalysisAsleepUnspecified": "asleep", "HKCategoryValueSleepAnalysisAsleep": "asleep"}
WANT = {"HKQuantityTypeIdentifierHeartRate": "hr", "HKCategoryTypeIdentifierSleepAnalysis": "sleep",
        "HKQuantityTypeIdentifierHeartRateVariabilitySDNN": "hrv", "HKQuantityTypeIdentifierRestingHeartRate": "rhr",
        "HKQuantityTypeIdentifierEnvironmentalAudioExposure": "db", "HKQuantityTypeIdentifierRespiratoryRate": "resp",
        "HKQuantityTypeIdentifierStepCount": "steps"}

def ts(s):   # "2026-12-05 23:10:11 +0300" -> unix seconds
    return datetime.strptime(s, "%Y-%m-%d %H:%M:%S %z").timestamp()
def secs(v):
    p = [int(x) for x in str(v).strip().split(":") if x.strip().isdigit()]
    return sum(x * 60 ** i for i, x in enumerate(reversed(p)))
def fmt_t(t): return datetime.fromtimestamp(t, TZ).strftime("%a %d %b %H:%M")
def med(xs): return st.median(xs) if xs else None
def mean(xs): return sum(xs) / len(xs) if xs else None
def rnd(x, n=1): return None if x is None else round(x, n)

# ---------- health export ----------
def read_health(path, t0, t1):
    src = zipfile.ZipFile(path).open(next(n for n in zipfile.ZipFile(path).namelist() if n.endswith("export.xml"))) if path.endswith(".zip") else open(path, "rb")
    out = {k: [] for k in WANT.values()}
    lo, hi = datetime.fromtimestamp(t0 - 86400, TZ).strftime("%Y-%m-%d"), datetime.fromtimestamp(t1 + 86400, TZ).strftime("%Y-%m-%d")
    for _, el in ET.iterparse(src, events=("end",)):
        if el.tag == "Record":
            k = WANT.get(el.get("type")); sd = el.get("startDate") or ""
            if k and lo <= sd[:10] <= hi:
                a, b = ts(sd), ts(el.get("endDate") or sd)
                if k == "sleep": out[k].append((a, b, el.get("value")))
                else:
                    try: out[k].append((a, b, float(el.get("value"))))
                    except (TypeError, ValueError): pass
        if el.tag in ("Record", "Workout", "ActivitySummary", "ClinicalRecord"): el.clear()
    for k in out: out[k].sort()
    return out

# ---------- plays ----------
def load_cds(index_html):
    m = re.search(r"const CDS = (\[.*?\]);\n", open(index_html, encoding="utf-8").read(), re.S)
    return json.loads(m.group(1)) if m else []
def norm(s): return re.sub(r"[^a-z0-9]", "", str(s or "").lower())

def load_plays(plays_json, cds, t0, t1):
    by = {(norm(c["a"]), norm(c["t"])): c for c in cds}
    plays = []
    for m in json.load(open(plays_json, encoding="utf-8"))["messages"]:
        e = m["embeds"][0]; f = {x["name"]: x["value"] for x in e.get("fields", [])}
        song = e["title"].startswith("🎶"); title = re.sub(r"^\W+", "", e["title"]).strip()
        d = e.get("description", "").replace("*", ""); i = d.find(" · from ")
        artist, album = (d[:i], d[i + 8:]) if (song and i >= 0) else (d, "" if song else title)
        start = datetime.fromisoformat(e["timestamp"].replace("Z", "+00:00")).timestamp()
        heard = secs(f.get("Length", "0"))
        pz = re.search(r"(\d+(?::\d{2}){1,2}) (?:paused|earlier)", f.get("Paused", "")); paused = secs(pz.group(1)) if pz else 0
        c = by.get((norm(artist), norm(album)))
        if not (t0 <= start < t1): continue
        plays.append({"id": m["id"], "start": start, "end": start + heard + paused, "heard": heard, "song": title if song else None,
                      "artist": artist, "album": album, "cd": c["id"] if c else None, "genre": (c or {}).get("g") or f.get("Genre", ""),
                      "tracks": (c or {}).get("tr") or [], "track_no": int(re.sub(r"\D", "", f.get("Track", "0")) or 0) if song else 0,
                      "stopped": "Stopped" in f, "shuffle": "Shuffle" in f})
    plays.sort(key=lambda p: p["start"])
    return plays

# ---------- helpers over intervals ----------
def overlap(a0, a1, b0, b1): return max(0.0, min(a1, b1) - max(a0, b0))
def in_window(rows, a, b):   # samples whose middle lies in [a, b)
    return [r for r in rows if a <= (r[0] + r[1]) / 2 < b]

def sleep_segments(sleep):   # asleep stage intervals (InBed and Awake are not sleep)
    return [(a, b, ASLEEP[v]) for a, b, v in sleep if v in ASLEEP]
def asleep_at(segs, t): return any(a <= t < b for a, b, _ in segs)

def nights(segs, gap=2 * 3600):   # group asleep segments into nights
    out = []
    for a, b, s in segs:
        if out and a - out[-1]["end"] < gap: n = out[-1]; n["end"] = max(n["end"], b); n["segs"].append((a, b, s))
        else: out.append({"start": a, "end": b, "segs": [(a, b, s)]})
    for n in out:
        tot = sum(b - a for a, b, _ in n["segs"]) or 1
        n["asleep_min"] = tot / 60
        for k in ("deep", "rem", "core"): n[k + "_pct"] = 100 * sum(b - a for a, b, s in n["segs"] if s == k) / tot
        n["wakeups"] = sum(1 for i in range(1, len(n["segs"])) if n["segs"][i][0] - n["segs"][i - 1][1] > 120)
    return [n for n in out if n["asleep_min"] >= 90]

# ---------- analysis ----------
def analyse(h, plays, cds):
    segs = sleep_segments(h["sleep"]); hr = h["hr"]; ns = nights(segs)
    has_sleep, has_hr = bool(segs), bool(hr)
    music = [(p["start"], p["end"]) for p in plays]
    def playing(t): return any(a <= t < b for a, b in music)
    # heart-rate baseline: same state (awake/asleep), same day, same 3-hour block, with no CD playing
    base = {}
    for a, b, v in hr:
        t = (a + b) / 2
        if playing(t): continue
        d = datetime.fromtimestamp(t, TZ); key = (d.date(), d.hour // 3, asleep_at(segs, t))
        base.setdefault(key, []).append(v)
    day_base = {}
    for (d, blk, slp), vs in base.items(): day_base.setdefault((d, slp), []).extend(vs)
    def baseline(t, slp):
        d = datetime.fromtimestamp(t, TZ); vs = base.get((d.date(), d.hour // 3, slp))
        if not vs or len(vs) < 3: vs = day_base.get((d.date(), slp))
        return med(vs) if vs and len(vs) >= 3 else None

    rows = []
    for p in plays:
        a, b = p["start"], p["end"]; dur = max(b - a, 1)
        asleep_s = sum(overlap(a, b, x, y) for x, y, _ in segs)
        frac = asleep_s / dur if has_sleep else None
        onset = next((x for x, y, _ in segs if y > a and x < b and x >= a), None)
        state = None if frac is None else "asleep" if frac >= .8 and asleep_at(segs, a + 60) else "fell asleep" if frac > .05 and not asleep_at(segs, a + 60) else "awake" if frac <= .05 else "in and out"
        smp = in_window(hr, a, b)
        aw = [v for x, y, v in smp if not asleep_at(segs, (x + y) / 2)]; sl = [v for x, y, v in smp if asleep_at(segs, (x + y) / 2)]
        b_aw, b_sl = baseline(a, False), baseline(a, True)
        r = {"id": p["id"], "when": fmt_t(a), "start": a, "cd": p["cd"], "album": p["album"], "artist": p["artist"], "song": p["song"], "genre": p["genre"],
             "minutes": round(dur / 60), "asleep_pct": rnd(None if frac is None else 100 * frac, 0), "state": state,
             "min_to_sleep": rnd((onset - a) / 60, 0) if state == "fell asleep" and onset else None,
             "hr_awake": rnd(mean(aw)), "hr_awake_delta": rnd(mean(aw) - b_aw) if aw and b_aw and len(aw) >= 2 else None,
             "hr_asleep": rnd(mean(sl)), "hr_asleep_delta": rnd(mean(sl) - b_sl) if sl and b_sl and len(sl) >= 2 else None,
             "hr_peak": max((v for _, _, v in smp), default=None), "db": rnd(mean([v for _, _, v in in_window(h["db"], a, b)]))}
        # per-track heart rate for full album plays heard awake
        if not p["song"] and p["tracks"] and aw and b_aw:
            at, tr = a, []
            for name, ln in p["tracks"]:
                if at - a >= p["heard"]: break
                vs = [v for x, y, v in in_window(hr, at, at + ln) if not asleep_at(segs, (x + y) / 2)]
                if len(vs) >= 2: tr.append({"track": name, "hr": rnd(mean(vs)), "delta": rnd(mean(vs) - b_aw)})
                at += ln
            r["tracks"] = tr
        rows.append(r)

    # per CD
    cds_out = {}
    for r in rows:
        if r["song"]: continue
        k = r["cd"] or norm(r["artist"] + r["album"]); o = cds_out.setdefault(k, {"cd": r["cd"], "album": r["album"], "artist": r["artist"], "genre": r["genre"], "plays": 0, "awake": 0, "asleep": 0, "fell_asleep": 0, "min_to_sleep": [], "d_aw": [], "d_sl": [], "db": []})
        o["plays"] += 1; s = r["state"]
        if s == "awake": o["awake"] += 1
        elif s == "asleep": o["asleep"] += 1
        elif s in ("fell asleep", "in and out"): o["fell_asleep"] += 1
        if r["min_to_sleep"] is not None: o["min_to_sleep"].append(r["min_to_sleep"])
        if r["hr_awake_delta"] is not None: o["d_aw"].append(r["hr_awake_delta"])
        if r["hr_asleep_delta"] is not None: o["d_sl"].append(r["hr_asleep_delta"])
        if r["db"] is not None: o["db"].append(r["db"])
    for o in cds_out.values():
        o["avg_min_to_sleep"] = rnd(mean(o.pop("min_to_sleep")), 0); o["hr_awake_delta"] = rnd(mean(o.pop("d_aw"))); o["hr_asleep_delta"] = rnd(mean(o.pop("d_sl"))); o["db"] = rnd(mean(o.pop("db")))
    C = list(cds_out.values())
    by_genre = {}
    for r in rows:
        if r["hr_awake_delta"] is not None: by_genre.setdefault(r["genre"], []).append(r["hr_awake_delta"])
    tracks = [dict(t, album=r["album"], artist=r["artist"], when=r["when"]) for r in rows for t in r.get("tracks", [])]

    # nights: with a CD at bedtime vs without
    for n in ns:
        n["cds"] = sorted({p["album"] for p in plays if not p["song"] and overlap(p["start"], p["end"], n["start"] - 1800, n["start"] + 1800) > 0})
        n["hrv"] = rnd(mean([v for a, b, v in h["hrv"] if n["start"] <= a <= n["end"]]))
        n["sleep_hr"] = rnd(mean([v for a, b, v in hr if n["start"] <= a <= n["end"] and asleep_at(segs, a)]))
    def night_avg(lst, k): return rnd(mean([n[k] for n in lst if n.get(k) is not None]))
    with_cd, without = [n for n in ns if n["cds"]], [n for n in ns if not n["cds"]]
    night_cmp = {g: {"nights": len(l), "asleep_min": night_avg(l, "asleep_min"), "deep_pct": night_avg(l, "deep_pct"), "rem_pct": night_avg(l, "rem_pct"), "wakeups": night_avg(l, "wakeups"), "hrv": night_avg(l, "hrv"), "sleep_hr": night_avg(l, "sleep_hr")} for g, l in (("with_cd", with_cd), ("without", without))}
    per_cd_night = {}
    for n in with_cd:
        for a in n["cds"]: per_cd_night.setdefault(a, []).append(n)
    best_night = sorted(({"album": a, "nights": len(l), "asleep_min": night_avg(l, "asleep_min"), "deep_pct": night_avg(l, "deep_pct")} for a, l in per_cd_night.items()), key=lambda x: -(x["deep_pct"] or 0))

    hours_awake = sum((r["minutes"] * (1 - (r["asleep_pct"] or 0) / 100)) for r in rows) / 60
    hours_asleep = sum((r["minutes"] * (r["asleep_pct"] or 0) / 100) for r in rows) / 60
    pick = lambda xs, k, n=5, rev=True: sorted([x for x in xs if x.get(k) is not None], key=lambda x: x[k], reverse=rev)[:n]
    return {
        "have": {"sleep": has_sleep, "heart_rate": has_hr, "hrv": bool(h["hrv"]), "sound": bool(h["db"]), "nights": len(ns), "plays": len(rows)},
        "totals": {"hours_awake": rnd(hours_awake), "hours_asleep": rnd(hours_asleep), "plays_asleep": sum(1 for r in rows if r["state"] == "asleep"),
                   "plays_fell_asleep": sum(1 for r in rows if r["state"] == "fell asleep"), "plays_awake": sum(1 for r in rows if r["state"] == "awake")},
        "sleep_cds": sorted([c for c in C if c["asleep"] + c["fell_asleep"]], key=lambda c: -(c["asleep"] + c["fell_asleep"]))[:8] if has_sleep else [], "fastest_to_sleep": pick(C, "avg_min_to_sleep", 5, rev=False),
        "awake_cds": pick(C, "awake", 8) if has_sleep else [],
        "heart_up": pick(C, "hr_awake_delta", 5), "heart_down": pick(C, "hr_awake_delta", 5, rev=False),
        "genre_heart": sorted(({"genre": g, "delta": rnd(mean(v)), "plays": len(v)} for g, v in by_genre.items()), key=lambda x: -x["delta"]),
        "track_spikes": pick(tracks, "delta", 5), "track_calm": pick(tracks, "delta", 5, rev=False),
        "loudest": pick(C, "db", 5), "quietest": pick(C, "db", 5, rev=False),
        "nights": night_cmp, "best_bedtime_cds": best_night[:5],
        "peak_moment": max((r for r in rows if r["hr_peak"]), key=lambda r: r["hr_peak"], default=None),
        "plays": rows,
    }

if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("health"); ap.add_argument("plays"); ap.add_argument("index")
    ap.add_argument("--from", dest="t0", default="2026-12-01"); ap.add_argument("--to", dest="t1", default="2027-01-01"); ap.add_argument("--out", default="report.json")
    a = ap.parse_args()
    t0 = datetime.fromisoformat(a.t0).replace(tzinfo=TZ).timestamp(); t1 = datetime.fromisoformat(a.t1).replace(tzinfo=TZ).timestamp()
    cds = load_cds(a.index); plays = load_plays(a.plays, cds, t0, t1); h = read_health(a.health, t0, t1)
    rep = analyse(h, plays, cds); json.dump(rep, open(a.out, "w"), ensure_ascii=False, indent=1)
    print(json.dumps({k: rep[k] for k in ("have", "totals", "nights")}, ensure_ascii=False, indent=1))
