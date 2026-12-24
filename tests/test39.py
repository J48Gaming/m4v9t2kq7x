import asyncio, json, sys
from playwright.async_api import async_playwright
async def run(path):
    HTML = open(path, encoding="utf-8").read(); log = []; patch404 = {"on": False}
    async def route(r):
        u = r.request.url; m = r.request.method
        if u.startswith("http://localhost/"):
            if "plays.json" in u: return await r.fulfill(status=200, content_type="application/json", body='{"messages":[]}')
            if "index.html" in u: return await r.fulfill(status=200, content_type="text/html", body=HTML)
            return await r.fulfill(status=404, body="")
        if u.startswith("https://qstash"):
            if "/publish/" in u: log.append(("QS", r.request.post_data or "")); return await r.fulfill(status=200, content_type="application/json", body='{"messageId":"m%d"}' % len(log))
            if "/messages/" in u: log.append(("QSDEL", u)); return await r.fulfill(status=200, body="")
            if "/schedules" in u: return await r.fulfill(status=404, body="")
            return await r.fulfill(status=200, content_type="application/json", body='{}')
        if "discord.com/api/webhooks" in u:
            body = r.request.post_data or ""
            log.append(("WH " + m, body, u))
            if m == "PATCH" and patch404["on"]: return await r.fulfill(status=404, body="")
            return await r.fulfill(status=200, content_type="application/json", body='{"id":"d%d","embeds":[{"title":"x"}]}' % len(log))
        if r.request.resource_type == "image": return await r.fulfill(status=200, content_type="image/svg+xml", body='<svg xmlns="http://www.w3.org/2000/svg" width="9" height="9"/>')
        return await r.abort()
    R = {}; fails = []
    def check(name, ok, info=""):
        R[name] = "PASS" if ok else "FAIL " + str(info)[:300]
        if not ok: fails.append(name)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        ctx = await b.new_context(viewport={"width": 390, "height": 844})
        await ctx.add_init_script("try{localStorage.setItem('cdlog-tour-last', String(Date.now()));localStorage.setItem('cdlog-qstash','tok_aaaaaaaaaaaaaaaaaaaaaaaaaaaa')}catch(e){}")
        pg = await ctx.new_page(); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.route("**/*", route); await pg.goto("http://localhost/index.html"); await pg.wait_for_timeout(2000)
        ids = await pg.evaluate("() => { const f = (q) => CDS.find((c) => (c.a + ' ' + c.t).toLowerCase().includes(q)); return [f('random access'), f('sade'), f('in rainbows')].map((c) => c && c.id); }")
        check("three CDs found", all(ids), ids)
        await pg.evaluate("(ids) => { qReload(); Q.items = []; Q.pause = null; Q.annMid = null; Q.annSig = ''; qCommit(); ids.forEach((id) => qAdd(id)); }", ids)
        await pg.evaluate("() => { document.querySelector('#qbtn').click(); }"); await pg.wait_for_timeout(500)
        check("shuffle switch shows with 2+ CDs", await pg.evaluate("() => !$('qShufBox').hidden"))
        await pg.evaluate("() => { $('qShuf').checked = true; $('qShuf').dispatchEvent(new Event('change')); }")
        check("shuffle choice remembered", await pg.evaluate("() => localStorage.getItem('cdlog-shuffle') === '1'"))
        log.clear()
        await pg.evaluate("() => qStart()"); await pg.wait_for_timeout(4000)
        st = await pg.evaluate("() => ({ sh: Q.shuffle, first: plays[0] && plays[0].shuffle, firstCd: plays[0] && plays[0].cd, sub: $('qSub').textContent, btn: $('qbtn').textContent, hidden: $('qShufBox').hidden })")
        check("queue marked shuffled", st["sh"] is True, st)
        check("first CD logged with shuffle note", (st["first"] or "").startswith("shuffled with "), st)
        check("note names the other two CDs", st["first"] and st["first"].count(",") == 1, st)
        check("queue sheet says Shuffling", "Shuffling 3 CDs" in st["sub"], st["sub"])
        check("queue button says Shuffle", st["btn"].startswith("Shuffle"), st["btn"])
        check("switch hidden while running", st["hidden"] is True)
        posts = [x for x in log if x[0] == "WH POST" and "💿" in x[1]]
        check("one Discord play post sent", len(posts) == 1, [x[0] for x in log])
        check("play post has Shuffle line", posts and '"name":"Shuffle"' in posts[0][1] and "🔀 shuffled with" in posts[0][1], posts[0][1][:400] if posts else "")
        await pg.evaluate("() => qSync()"); await pg.wait_for_timeout(2500)
        qs = [x for x in log if x[0] == "QS"]
        check("later CDs booked in background", len(qs) == 2, len(qs))
        check("background posts carry Shuffle line", qs and all("🔀 shuffled with" in x[1] for x in qs), "")
        log.clear(); await pg.evaluate("() => { qReload(); Q.annSig = ''; Q.annMid = null; qCommit(); return qAnnounce(); }"); await pg.wait_for_timeout(1500)
        ann = [x for x in log if x[0].startswith("WH") and "Up next" in x[1]]
        check("Up next posted once, titled shuffle", len(ann) == 1 and ann[0][0] == "WH POST" and "🗒️ Up next · shuffle" in ann[0][1], [(x[0], x[1][:120]) for x in ann])
        np = await pg.evaluate("() => { drawNP(); return $('np').querySelector('span').textContent; }")
        check("Now playing bar says shuffle", np.endswith("· shuffle"), np)
        # pause: the post stays (edited, marked paused), nothing deleted
        log.clear(); await pg.evaluate("() => togglePause()"); await pg.wait_for_timeout(2500)
        await pg.evaluate("() => qAnnounce()"); await pg.wait_for_timeout(1500)
        kinds = [x[0] for x in log if x[0].startswith("WH") and ("Up next" in x[1] or "/messages/" in x[2])]
        dels = [x for x in log if x[0] == "WH DELETE"]
        check("pause keeps the Up next post (no delete)", not dels, [(x[0], x[-1][-40:]) for x in log])
        check("pause edits it to say paused", any(x[0] == "WH PATCH" and "· paused" in x[1] for x in log), kinds)
        log.clear(); await pg.evaluate("() => togglePause()"); await pg.wait_for_timeout(2500); await pg.evaluate("() => qAnnounce()"); await pg.wait_for_timeout(1500)
        check("resume edits, no new post", any(x[0] == "WH PATCH" and "Up next" in x[1] and "paused" not in x[1] for x in log) and not any(x[0] == "WH POST" and "Up next" in x[1] for x in log), [x[0] for x in log])
        # someone else stopped the queue (shared state empty) but this device still thinks it runs, and the post is gone: no re-post
        log.clear(); patch404["on"] = True
        await pg.evaluate("() => { qReload(); Q.items.forEach((it) => { it.at -= 10 * 3600e3; }); Q.annSig = 'old'; qCommit(); tickQueue(); return qAnnounce(); }"); await pg.wait_for_timeout(2500)
        check("ended queue: no Up next re-post", not any(x[0] == "WH POST" and "Up next" in x[1] for x in log), [(x[0], x[1][:80]) for x in log])
        check("ended queue cleared", await pg.evaluate("() => !qRunning()"))
        # every CD played & ended but queue not reset yet: never post an empty list
        log.clear(); patch404["on"] = False
        await pg.evaluate("(ids) => { qReload(); const t = Date.now() - 20 * 3600e3; Q.items = ids.map((id, i) => Object.assign(mkItem(id), { at: t + i * 60e3, pid: 'x' + i })); Q.annMid = null; Q.annSig = ''; Q.pause = null; qCommit(); return qAnnounce(); }", ids)
        await pg.wait_for_timeout(1500)
        check("no empty Up next post", not any(x[0] == "WH POST" for x in log), [(x[0], x[1][:80]) for x in log])
        # stop + new normal queue: shuffle off again, no Shuffle line
        await pg.evaluate("() => { qReset(); $('qShuf').checked = false; }")
        log.clear(); await pg.evaluate("(ids) => { ids.slice(0,2).forEach((id) => qAdd(id)); qStart(); }", ids); await pg.wait_for_timeout(3500)
        await pg.evaluate("() => qSync()"); await pg.wait_for_timeout(2500)
        pl = [x for x in log if (x[0] == "WH POST" and "💿" in x[1]) or x[0] == "QS"]
        check("normal queue: no Shuffle line", len(pl) >= 2 and all('"Shuffle"' not in x[1] for x in pl), [x[0] for x in log])
        check("normal queue: not marked shuffled", await pg.evaluate("() => !Q.shuffle && $('qSub').textContent.indexOf('Shuffling') < 0"))
        # tapping a CD by hand still works and is not shuffled
        log.clear(); await pg.evaluate("(id) => { qReset(); logAlbum.force = true; logAlbum(id); logAlbum.force = false; }", ids[2]); await pg.wait_for_timeout(2500)
        hp = [x for x in log if x[0] == "WH POST" and "💿" in x[1]]
        check("hand-logged CD posts without Shuffle", hp and '"Shuffle"' not in hp[0][1], [x[0] for x in log])
        check("no page errors", not errs, errs)
        await b.close()
    return R, fails
async def main():
    R, f = await run(sys.argv[1])
    for k, v in R.items(): print(v[:4], k, v[5:] if v != "PASS" else "")
    print(len(R) - len(f), "of", len(R), "passed")
asyncio.run(main())
