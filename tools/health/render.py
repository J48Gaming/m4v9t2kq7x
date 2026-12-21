#!/usr/bin/env python3
"""Turns report.json from health.py into one private, self-contained HTML page (Wrapped style, reveals on scroll).
Usage: python3 render.py report.json out.html [--title "Your December, body and sound"]"""
import json, sys, html, argparse

def esc(s): return html.escape(str(s if s is not None else ""))
def sign(x): return "—" if x is None else (f"+{x:g}" if x > 0 else f"{x:g}")
def hm(m):
    m = int(round(m or 0)); return f"{m // 60}h {m % 60}m" if m >= 60 else f"{m}m"

def section(kicker, big, sub="", body="", cls=""):
    return f'<section class="card {cls}"><p class="k">{esc(kicker)}</p><h2>{big}</h2>{f"<p class=sub>{sub}</p>" if sub else ""}{body}</section>'

def rows(items, left, right, note=None):
    out = []
    for i, x in enumerate(items):
        out.append(f'<li><span class=n>{i + 1}</span><span class=t><b>{esc(left(x))}</b>{f"<i>{esc(note(x))}</i>" if note else ""}</span><span class=v>{esc(right(x))}</span></li>')
    return "<ol>" + "".join(out) + "</ol>" if out else ""

def bars(items, label, val, unit=""):   # diverging bars around 0 (heart-rate change)
    if not items: return ""
    m = max(abs(val(x)) for x in items) or 1; out = []
    for x in items:
        v = val(x); w = abs(v) / m * 48
        out.append(f'<div class=bar><span class=bl>{esc(label(x))}</span><span class=track><span class="fill {"up" if v > 0 else "down"}" style="width:{w:.1f}%;{"left:50%" if v > 0 else f"left:{50 - w:.1f}%"}"></span></span><span class=bv>{sign(v)}{unit}</span></div>')
    return '<div class=bars>' + "".join(out) + '</div>'

def render(r, title):
    h, T, S = r["have"], r["totals"], []
    S.append(f'<header class="card hero"><p class=k>CD LOG × APPLE HEALTH</p><h1>{esc(title)}</h1><p class=sub>{h["plays"]} plays · {h["nights"]} nights of sleep data</p><p class=scroll>scroll</p></header>')
    if h["sleep"]:
        S.append(section("AWAKE OR ASLEEP", f'{T["hours_awake"]:g}h awake<br><em>{T["hours_asleep"]:g}h asleep</em>',
            f'{T["plays_asleep"]} CDs played to you while you slept, and you drifted off during {T["plays_fell_asleep"]} more.'))
        if r["sleep_cds"]: S.append(section("YOUR SLEEP SOUNDTRACK", esc(r["sleep_cds"][0]["album"]), esc(r["sleep_cds"][0]["artist"]) + " kept you company the most nights",
            rows(r["sleep_cds"][:6], lambda x: x["album"], lambda x: f'{x["asleep"] + x["fell_asleep"]}×', lambda x: x["artist"])))
        if r["fastest_to_sleep"]: f = r["fastest_to_sleep"][0]; S.append(section("OUT LIKE A LIGHT", f'{f["avg_min_to_sleep"]:g} min', f'is how fast {esc(f["album"])} puts you to sleep',
            rows(r["fastest_to_sleep"], lambda x: x["album"], lambda x: f'{x["avg_min_to_sleep"]:g} min', lambda x: x["artist"])))
        if r["awake_cds"]: S.append(section("WIDE AWAKE", esc(r["awake_cds"][0]["album"]), "the CD you only ever play with your eyes open",
            rows(r["awake_cds"][:6], lambda x: x["album"], lambda x: f'{x["awake"]}×', lambda x: x["artist"])))
    if h["heart_rate"]:
        if r["heart_up"]: u = r["heart_up"][0]; S.append(section("GETS YOUR HEART GOING", f'{sign(u["hr_awake_delta"])} bpm', f'{esc(u["album"])} raises your heart rate the most, compared with the same time of day without music',
            bars(r["heart_up"] + r["heart_down"][::-1], lambda x: x["album"], lambda x: x["hr_awake_delta"]), "heart"))
        if r["heart_down"]: d = r["heart_down"][0]; S.append(section("YOUR CALM CD", esc(d["album"]), f'{sign(d["hr_awake_delta"])} bpm · {esc(d["artist"])} slows you down'))
        if r["genre_heart"]: S.append(section("HEART RATE BY GENRE", esc(r["genre_heart"][0]["genre"]), "races your pulse the most",
            bars(r["genre_heart"], lambda x: x["genre"], lambda x: x["delta"])))
        if r["track_spikes"]: t = r["track_spikes"][0]; S.append(section("THE SONG THAT SPIKES IT", esc(t["track"]), f'{esc(t["artist"])} · {sign(t["delta"])} bpm on {esc(t["when"])}',
            rows(r["track_spikes"], lambda x: x["track"], lambda x: f'{sign(x["delta"])}', lambda x: x["album"])))
        if r.get("peak_moment"): p = r["peak_moment"]; S.append(section("PEAK MOMENT", f'{p["hr_peak"]:g} bpm', f'during {esc(p["album"] or p["song"])} · {esc(p["when"])}'))
    if h["sound"] and r["loudest"]:
        l, q = r["loudest"][0], r["quietest"][0]
        S.append(section("LOUDEST IN YOUR ROOM", f'{l["db"]:g} dB', f'{esc(l["album"])} · quietest was {esc(q["album"])} at {q["db"]:g} dB',
            rows(r["loudest"], lambda x: x["album"], lambda x: f'{x["db"]:g} dB', lambda x: x["artist"])))
    n = r["nights"]
    if n["with_cd"]["nights"] and n["without"]["nights"]:
        a, b = n["with_cd"], n["without"]
        def cmp(lbl, k, fmt):
            return f'<div class=cmp><span>{lbl}</span><b>{fmt(a[k])}</b><b class=dim>{fmt(b[k])}</b></div>' if a.get(k) is not None and b.get(k) is not None else ""
        body = '<div class=cmph><span></span><b>with a CD</b><b class=dim>without</b></div>' + cmp("Sleep", "asleep_min", hm) + cmp("Deep sleep", "deep_pct", lambda v: f"{v:.0f}%") + cmp("REM", "rem_pct", lambda v: f"{v:.0f}%") + cmp("Heart rate asleep", "sleep_hr", lambda v: f"{v:.0f}") + cmp("HRV", "hrv", lambda v: f"{v:.0f} ms")
        better = "more" if (a["asleep_min"] or 0) > (b["asleep_min"] or 0) else "less"
        S.append(section("CD NIGHTS VS QUIET NIGHTS", f'You sleep {hm(abs((a["asleep_min"] or 0) - (b["asleep_min"] or 0)))} {better}', f'on nights a CD plays as you fall asleep ({a["nights"]} vs {b["nights"]} nights)', body))
        if r["best_bedtime_cds"]: S.append(section("BEST BEDTIME CD", esc(r["best_bedtime_cds"][0]["album"]), "the deepest sleep followed it",
            rows(r["best_bedtime_cds"], lambda x: x["album"], lambda x: f'{x["deep_pct"]:.0f}% deep')))
    S.append('<footer class=card><p class=k>PRIVATE</p><h2>Just for you</h2><p class=sub>Made from your Apple Health export and your CD Log. One month of data, so treat it as a first look.</p></footer>')
    return PAGE.replace("{TITLE}", esc(title)).replace("{BODY}", "\n".join(S))

PAGE = """<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{TITLE}</title><style>
:root{--bg:#04140d;--card:#0a2419;--ink:#eafff3;--dim:#8fb8a4;--ac:#2ee66b;--ac2:#2e8bff;--hot:#ff7a59}
*{box-sizing:border-box}html{background:var(--bg)}body{margin:0;color:var(--ink);font:16px/1.45 -apple-system,system-ui,Inter,sans-serif;background:radial-gradient(1200px 700px at 80% -10%,#0f4a2e 0,transparent 60%),radial-gradient(900px 600px at -10% 110%,#0b2a4a 0,transparent 60%),var(--bg);background-attachment:fixed}
main{max-width:560px;margin:0 auto;padding:16px 16px 80px}
.card{min-height:78vh;display:flex;flex-direction:column;justify-content:center;padding:28px 22px;margin:14px 0;border-radius:28px;background:linear-gradient(160deg,rgba(46,230,107,.10),rgba(46,139,255,.06) 60%,rgba(0,0,0,.15));border:1px solid rgba(255,255,255,.06);opacity:0;transform:translateY(40px) scale(.98);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.8,.2,1)}
.card.in{opacity:1;transform:none}
.hero{min-height:92vh}.hero h1{font-size:44px;line-height:1.05;margin:.2em 0;letter-spacing:-.02em}
.k{margin:0;color:var(--ac);font-weight:800;letter-spacing:.14em;font-size:12px}
h2{font-size:40px;line-height:1.05;margin:.25em 0 .2em;letter-spacing:-.02em}h2 em{font-style:normal;color:var(--dim)}
.sub{color:var(--dim);margin:0 0 14px}.scroll{margin-top:40px;color:var(--dim);font-size:13px;letter-spacing:.2em;text-transform:uppercase;animation:bob 2s ease-in-out infinite}
@keyframes bob{50%{transform:translateY(6px)}}
ol{list-style:none;padding:0;margin:10px 0 0}li{display:flex;gap:12px;align-items:center;padding:10px 0;border-top:1px solid rgba(255,255,255,.06);opacity:0;transform:translateX(-14px);transition:.5s}
.card.in li{opacity:1;transform:none}.card.in li:nth-child(2){transition-delay:.08s}.card.in li:nth-child(3){transition-delay:.16s}.card.in li:nth-child(4){transition-delay:.24s}.card.in li:nth-child(5){transition-delay:.32s}.card.in li:nth-child(6){transition-delay:.4s}
.n{width:22px;color:var(--dim);font-weight:800}.t{flex:1;display:flex;flex-direction:column;min-width:0}.t b,.t i{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.t i{color:var(--dim);font-style:normal;font-size:13px}.v{font-weight:800;color:var(--ac)}
.bars{margin-top:14px}.bar{display:grid;grid-template-columns:38% 1fr 54px;gap:8px;align-items:center;padding:6px 0;font-size:14px}.bl{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.track{position:relative;height:12px;border-radius:6px;background:rgba(255,255,255,.06)}.track::after{content:"";position:absolute;left:50%;top:-3px;bottom:-3px;width:1px;background:rgba(255,255,255,.25)}
.fill{position:absolute;top:0;bottom:0;border-radius:6px;transform:scaleX(0);transition:transform .9s cubic-bezier(.2,.8,.2,1) .2s}.fill.up{background:linear-gradient(90deg,#ffb347,var(--hot));transform-origin:left}.fill.down{background:linear-gradient(90deg,var(--ac2),var(--ac));transform-origin:right}
.card.in .fill{transform:scaleX(1)}.bv{text-align:right;font-weight:800}
.cmph,.cmp{display:grid;grid-template-columns:1fr 90px 90px;gap:8px;padding:9px 0;border-top:1px solid rgba(255,255,255,.06)}.cmph{border:0;font-size:12px;letter-spacing:.08em;color:var(--ac)}.cmp b{text-align:right}.dim{color:var(--dim)}.cmph b{text-align:right}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}.card,li{opacity:1;transform:none}}
</style></head><body><main>
{BODY}
</main><script>
const io=new IntersectionObserver((es)=>es.forEach((e)=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{threshold:.25});
document.querySelectorAll(".card").forEach((c)=>io.observe(c));
</script></body></html>"""

if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("report"); ap.add_argument("out"); ap.add_argument("--title", default="Your December, body and sound")
    a = ap.parse_args(); open(a.out, "w", encoding="utf-8").write(render(json.load(open(a.report, encoding="utf-8")), a.title)); print("wrote", a.out)
