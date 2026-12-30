# 2-CD sets: choosing the CD when logging, in the queue, player, history, friends page. All services are faked. Usage: python3 disc.py [site folder]; pictures in /tmp/discshots
import asyncio, json, sys, os, time
from playwright.async_api import async_playwright
SITE = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/m4v9t2kq7x"; OUT = "/tmp/discshots"; os.makedirs(OUT, exist_ok=True)
W, D = "pink-floyd-the-wall", "pink-floyd-delicate-sound-of-thunder"; ok = bad = 0
def check(n, c, info=""):
    global ok, bad
    if c: ok += 1
    else: bad += 1; print("FAIL", n, str(info)[:400])
async def main():
    log = []; msgs = {}; synced = {"v": 1, "updated": "2026-12-30T12:00:00Z", "messages": []}; live = {"t": None}
    async def route(r):
        u = r.request.url; m = r.request.method; b = r.request.post_data or ""
        if u.startswith("http://localhost/"):
            f = u.split("localhost/")[1].split("?")[0].split("#")[0] or "index.html"
            if f == "plays.json": return await r.fulfill(status=200, content_type="application/json", body=json.dumps(synced))
            if f in ("reset.json", "now.json", "board.json"): return await r.fulfill(status=200, content_type="application/json", body='{"mid":"L1"}' if f == "now.json" else "{}")
            p = os.path.join(SITE, f); return await (r.fulfill(path=p) if os.path.isfile(p) else r.fulfill(status=404, body=""))
        if "qstash" in u:
            if "/publish/" in u: log.append(("QS", b)); return await r.fulfill(status=200, content_type="application/json", body='{"messageId":"q%d"}' % len(log))
            return await r.fulfill(status=404, body="")
        if "discord.com" in u:
            if u.split("?")[0].endswith("/messages/L1"):
                if m == "PATCH": live["t"] = json.loads(b)["embeds"][0]["footer"]["text"]
                return await r.fulfill(status=200, content_type="application/json", body=json.dumps({"id": "L1", "edited_timestamp": None, "embeds": [{"footer": {"text": live["t"] or ""}}]}))
            log.append((m, b))
            if m == "POST": i = "d%d" % len(log); msgs[i] = json.loads(b); return await r.fulfill(status=200, content_type="application/json", body=json.dumps(dict(msgs[i], id=i)))
            i = u.split("/messages/")[-1].split("?")[0]
            if m == "PATCH": msgs[i].update(json.loads(b))
            if m == "DELETE": msgs.pop(i, None); return await r.fulfill(status=204, body="")
            return await r.fulfill(status=200 if i in msgs else 404, content_type="application/json", body=json.dumps(dict(msgs.get(i, {}), id=i)))
        if r.request.resource_type == "image": return await r.fulfill(status=200, content_type="image/svg+xml", body='<svg xmlns="http://www.w3.org/2000/svg" width="9" height="9"/>')
        await r.abort()
    async with async_playwright() as pw:
        br = await pw.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"]); errs = []
        async def page(w=390, h=844, scheme="dark", tok=False, f="index.html"):
            c = await br.new_context(viewport={"width": w, "height": h}, color_scheme=scheme, timezone_id="Asia/Damascus", device_scale_factor=2); await c.add_init_script("try{localStorage.setItem('cdlog-tour-last',String(Date.now()));%s}catch(e){}" % ("localStorage.setItem('cdlog-qstash','tok_aaaaaaaaaaaaaaaaaaaaaaaaaaaa')" if tok else ""))
            p = await c.new_page(); p.on("pageerror", lambda e: errs.append(str(e))); await p.route("**/*", route); await p.goto("http://localhost/" + f); await p.wait_for_timeout(1800); return p
        posts = lambda: [json.loads(b)["embeds"][0] for m, b in log if m == "POST" and "💿" in b]
        fld = lambda e: {f["name"]: f["value"] for f in e["fields"]}
        p = await page(); tile = lambda i: p.locator('#grid .tile[data-id="%s"]' % i)
        pick = lambda n: p.locator("#cdPick button").nth(n).click()
        await tile(W).click(); await p.wait_for_timeout(400)
        check("choice shows, nothing logged yet", await p.locator("#cdPick").count() == 1 and not posts() and await p.evaluate("plays.length") == 0)
        await p.screenshot(path=OUT + "/choose.png"); await p.keyboard.press("Escape")
        check("Escape closes it, nothing logged", await p.locator("#cdPick").count() == 0 and await p.evaluate("plays.length") == 0)
        await tile(W).click(); await p.mouse.click(5, 5); check("a tap outside closes it", await p.locator("#cdPick").count() == 0 and await p.evaluate("plays.length") == 0)
        await tile("sade-the-best-of-sade").click(); await p.wait_for_timeout(500); check("a single CD logs at once", len(posts()) == 1 and await p.locator("#cdPick").count() == 0)
        check("no Disc line on a single CD", "Disc" not in fld(posts()[0])); await p.evaluate("$('undo').click()"); await p.wait_for_timeout(400)
        await tile(W).click(); await pick(1); await p.wait_for_timeout(600); e = posts()[-1]
        check("CD 2 posted once", len(posts()) == 2 and fld(e)["Disc"] == "CD 2" and fld(e)["Length"] == "41:43" and e["title"] == "💿 The Wall", e)
        st = await p.evaluate("()=>{drawNP();const n=nowPlaying(),i=infoNow();return {len:n.len,song:i.c.tr[i.i][0],bar:$('np').textContent}}"); check("CD 2 starts at Hey You", st["song"] == "Hey You" and st["len"] == 2503 and "CD 2" in st["bar"], st)
        await p.evaluate("$('np').click()"); await p.wait_for_timeout(900); check("player lists CD 2 only, from 1", await p.evaluate("[$('plTracks').children.length,$('plTracks').children[0].textContent.startsWith('1Hey You'),$('plAlb').textContent].join()") == "13,true,The Wall · CD 2")
        await p.evaluate("$('plTracks').children[5].click()"); await p.wait_for_timeout(1000)
        st = await p.evaluate("()=>{const n=nowPlaying(),i=infoNow();return [i.c.tr[i.i][0],n.el]}"); check("jump inside CD 2", st[0] == "Comfortably Numb" and abs(st[1] - 792) <= 2, st); await p.screenshot(path=OUT + "/player.png")
        check("scene and ratings use the CD's own track", await p.evaluate("ratePid(byId['%s'],18)===plays[0].id && ratePid(byId['%s'],4)===null" % (W, W)))
        await p.wait_for_timeout(2200); check("live status carries the disc", '"disc":2' in (live["t"] or ""), live["t"])
        await p.evaluate("stopPlay()"); await p.wait_for_timeout(900); e = [m for m in msgs.values() if "The Wall" in m["embeds"][0]["title"]][0]["embeds"][0]
        check("stop keeps the disc and its length", fld(e)["Disc"] == "CD 2" and fld(e)["Full length"] == "41:43" and "after track 18, Bring the Boys" in fld(e)["Stopped"], e)
        await p.evaluate("hideSheet()"); await p.wait_for_timeout(1300)
        await tile(W).click(); await pick(0); await p.wait_for_timeout(500); check("CD 1 after CD 2 isn't a double, no carry-on from CD 2", len(posts()) == 3 and await p.evaluate("$('coBtn').hidden"))
        await p.wait_for_timeout(1300); await tile(W).click(); await pick(0); await p.wait_for_timeout(300); check("CD 1 twice asks first", len(posts()) == 3 and "Already logged" in await p.inner_text("#toastMsg"))
        await p.evaluate("()=>{plays[0].t-=5*60e3;saveLog();lastTap['%s']=0}" % W); await tile(W).click(); await pick(1); await p.wait_for_timeout(900)
        check("swapping to CD 2 stops CD 1", await p.evaluate("plays[0].disc===2 && plays[1].disc===1 && !!plays[1].stopped"), await p.evaluate("JSON.stringify(plays.slice(0,2))"))
        await p.evaluate("()=>{plays[0].t-=20*60e3;saveLog()}"); await p.evaluate("stopPlay(nowPlaying())"); await p.wait_for_timeout(1300); await tile(W).click(); await pick(1); await p.wait_for_timeout(500)
        t = await p.inner_text("#coBtn"); check("carry on inside CD 2 with its own number", t.startswith("From track") and int(t.split()[-1]) < 14, t); await p.evaluate("$('coBtn').click()"); await p.wait_for_timeout(800)
        st = await p.evaluate("()=>{const n=nowPlaying();return trackAt(byId[n.p.cd],n.p,n.el).i}"); check("carry on lands on that track", st == 12 + int(t.split()[-1]), [st, t])
        await p.evaluate("$('undo').click()"); await p.wait_for_timeout(1300)
        await tile(W).click(); await pick(2); await p.wait_for_timeout(500); e = posts()[-1]; check("Both is the whole set as before", fld(e)["Length"] == "1:20:41" and "Disc" not in fld(e), e)
        await p.evaluate("openToday()"); await p.wait_for_timeout(900); t = await p.inner_text("#tRows"); check("history names the CD", "CD 1 · Pink Floyd" in t and "CD 2 · Pink Floyd" in t, t); await p.screenshot(path=OUT + "/history.png")
        await p.evaluate("openSongs(byId['%s'])" % W); await p.wait_for_timeout(600); check("song list split in two", await p.evaluate("[...document.querySelectorAll('#ssList .sth')].map(x=>x.textContent).join()+document.querySelectorAll('#ssList .trk').length+document.querySelectorAll('#ssList .trk .n')[13].textContent") == "CD 1,CD 2261"); await p.screenshot(path=OUT + "/songs.png")
        n = len(posts()); await p.evaluate("()=>{$('ssEarly').click();$('ssWhen').value=localInput(Date.now()-26*3600e3);$('ssEarlyGo').click()}"); await pick(0); await p.wait_for_timeout(500); check("played earlier asks too", len(posts()) == n + 1 and fld(posts()[-1])["Disc"] == "CD 1")
        st = await p.evaluate("()=>{const c=byId['%s'],f=(s,d)=>stopAt(c,{kind:'album',disc:d},trackAt(c,{kind:'album',disc:d},s));return [f(882,1),f(880,1),f(886,1),f(888,1),f(700,1),f(2,2)]}" % W)
        check("a stop between songs says after", [x.split(",")[0] for x in st] == ["after track 5"] * 3 + ["during track 6", "during track 5", "during track 14"], st)
        st = await p.evaluate("()=>{coMsgs=[];plays=[{id:'pzz',cd:'%s',t:Date.now()-36e5,secs:882,disc:1,stopped:'5:17 PM · after track 5, Another Brick in the Wall (Part II)'}];coMsgs=null;return [carryFrom(byId['%s'],'',1),carryFrom(byId['%s'],'',2)]}" % (W, W, W)); check("carry on goes to the next song", st == [6, 0], st)
        # queue, with background posting
        log.clear(); q = await page(tok=True); await q.evaluate("$('qbtn').click()"); await q.wait_for_timeout(500)
        for k in (0, 1): await q.evaluate("document.querySelector('#qGrid button[data-id=\"%s\"]').click()" % D); await q.locator("#cdPick button").nth(k).click()
        await q.evaluate("document.querySelector('#qGrid button[data-id=\"%s\"]').click()" % D); await q.locator("#cdPick button").nth(2).click(); check("a set already in the queue isn't added twice", await q.evaluate("Q.items.length") == 2)
        await q.evaluate("qAdd('radiohead-kid-a')"); await q.wait_for_timeout(300); await q.screenshot(path=OUT + "/queue.png"); await q.evaluate("qStart()"); await q.wait_for_timeout(5500)
        st = await q.evaluate("Q.items.map(i=>[i.d||0,(i.at-Q.items[0].at)/1000])"); check("queue times use each disc", st == [[1, 0], [2, 2939], [0, 6251]], st)
        bk = [json.loads(b)["embeds"][0] for m, b in log if m == "QS" and "💿" in b]; check("booked post names CD 2", len(bk) == 2 and fld(bk[0]).get("Disc") == "CD 2" and fld(bk[0])["Length"] == "55:12" and "Disc" not in fld(bk[1]), bk)
        check("first posted as CD 1", len(posts()) == 1 and fld(posts()[0]).get("Disc") == "CD 1", posts()); up = [b for m, b in log if "Up next" in b]; check("Up next names the CDs", up and "CD 1" in up[-1] and "CD 2" in up[-1])
        # Pick 5, Siri, a friend's page, wide and light
        await q.evaluate("qReset()")
        s = await page(f="index.html?log=the%20wall%20cd%202"); await s.wait_for_timeout(900); check("Siri: the wall cd 2", await s.evaluate("plays[0]&&plays[0].disc") == 2)
        s = await page(f="index.html?log=the%20wall"); await s.wait_for_timeout(900); check("Siri without a CD asks", await s.locator("#cdPick").count() == 1)
        s = await page(); await s.evaluate("()=>{pickFive=()=>[byId['%s'],...CDS.filter(c=>!c.d1).slice(0,4)];$('pick5').click()}" % W); await s.wait_for_timeout(500); await s.evaluate("document.querySelector('#p5 button').click()"); await s.keyboard.press("Escape"); check("Pick 5: closing leaves it untapped", await s.evaluate("!document.querySelector('#p5 button').classList.contains('done')"))
        await s.evaluate("document.querySelector('#p5 button').click()"); await s.locator("#cdPick button").nth(1).click(); check("Pick 5 logs that CD", await s.evaluate("plays[0].disc===2 && /-5$/.test(plays[0].id)"))
        s = await page(1240, 800, "light"); await s.locator('#grid .tile[data-id="louis-armstrong-at-his-very-best"]').click(); await s.wait_for_timeout(400); await s.screenshot(path=OUT + "/choose-wide-light.png")
        now = int(time.time() * 1000); iso = lambda t: time.strftime("%Y-%m-%dT%H:%M:%S.000Z", time.gmtime(t / 1000)); live["t"] = None
        synced["messages"] = [{"id": "1", "timestamp": iso(now - 600e3), "embeds": [{"title": "💿 The Wall", "description": "**Pink Floyd**", "fields": [{"name": "Length", "value": "41:43"}, {"name": "Disc", "value": "CD 2"}], "timestamp": iso(now - 600e3), "footer": {"text": "ptest0001"}}]}]; synced["updated"] = iso(now)
        s = await page(); st = await s.evaluate("()=>{const n=nowPlaying();return n&&[n.p.disc,infoNow().i]}"); check("another device's CD 2 is followed", st == [2, 15], st)
        c = await br.new_context(viewport={"width": 390, "height": 844}); g = await c.new_page(); g.on("pageerror", lambda e: errs.append("friends " + str(e))); await g.route("**/*", route); await g.add_init_script("localStorage.setItem('cdf-live-%d','1')" % (now - 600000 - (now - 600000) % 1000)); await g.goto("http://localhost/friends.html"); await g.wait_for_timeout(2500)
        t = await g.inner_text("#app"); check("friends page: CD 2 and its track", "The Wall · CD 2" in t and "Nobody Home" in t and "track 3 of 13" in t, t); await g.screenshot(path=OUT + "/friends.png")
        check("no page errors", not errs, errs); await br.close()
    print(ok, "ok,", bad, "failed")
asyncio.run(main())
