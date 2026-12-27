import asyncio, json, time, hashlib, re, sys
from playwright.async_api import async_playwright
R='/home/claude/m4v9t2kq7x/'; MAIN=open(R+'index.html',encoding='utf-8').read(); FR=open(R+'friends.html',encoding='utf-8').read()
data=json.load(open(R+'plays.json'))
FH="1584544332705308794"; MH="1578013577615376386"
store={"live1":{"id":"live1","embeds":[{"footer":{"text":"now:{\"none\":true,\"at\":1}"}}]},
       "board1":{"id":"board1","content":"Requests board","embeds":[{"description":"board:[]"}]}}
tells=[]; mainposts=[]; boardpatches=[]; n=[0]
def board(): d=store["board1"]["embeds"][0]["description"]; return json.loads(d[d.index("["):])
def svg(u):
    h=int(hashlib.md5(u.encode()).hexdigest()[:4],16)%360
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl({h},55%,45%)"/><stop offset="1" stop-color="hsl({(h+50)%360},50%,22%)"/></linearGradient></defs><rect width="300" height="300" fill="url(#g)"/><circle cx="150" cy="150" r="70" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="10"/></svg>'
H={"access-control-allow-origin":"*"}
async def route(r):
    u=r.request.url; m=r.request.method
    if "discord.com/api/webhooks" in u:
        if FH in u:
            mm=re.search(r"/messages/([^/?]+)",u)
            if mm:
                mid=mm.group(1)
                if mid not in store: return await r.fulfill(status=404, body="{}", headers=H)
                if m=="PATCH":
                    b=json.loads(r.request.post_data); store[mid].update(b)
                    if mid=="board1": boardpatches.append(b)
                return await r.fulfill(status=200, content_type="application/json", body=json.dumps(store[mid]), headers=H)
            if m=="POST": b=json.loads(r.request.post_data); tells.append(b); n[0]+=1; return await r.fulfill(status=200, content_type="application/json", body=json.dumps({"id":"t%d"%n[0]}), headers=H)
        if MH in u and m=="POST":
            pd=r.request.post_data or ""
            try: b=json.loads(pd)
            except Exception:
                mm=re.search(r'name="payload_json"\r\n(?:Content-Type: [^\r]*\r\n)?\r\n(.*?)\r\n--',pd,re.S); b=json.loads(mm.group(1)) if mm else {}
            n[0]+=1; mid="m%d"%n[0]
            if b.get("embeds"): mainposts.append(b); data["messages"].append({"id":mid,"timestamp":b["embeds"][0].get("timestamp"),"embeds":b["embeds"]})
            return await r.fulfill(status=200, content_type="application/json", body=json.dumps({"id":mid,"embeds":b.get("embeds",[])}), headers=H)
        return await r.fulfill(status=200, content_type="application/json", body='{"id":"x1","embeds":[{"title":"x"}]}', headers=H)
    if u.startswith("http://localhost/"):
        f=u.split("localhost/")[1].split("?")[0]
        if f=="now.json": return await r.fulfill(status=200, content_type="application/json", body='{"mid":"live1"}')
        if f=="board.json": return await r.fulfill(status=200, content_type="application/json", body='{"mid":"board1"}')
        if f=="plays.json": return await r.fulfill(status=200, content_type="application/json", body=json.dumps(data))
        if f in ("index.html",""): return await r.fulfill(status=200, content_type="text/html", body=MAIN)
        if f=="friends.html": return await r.fulfill(status=200, content_type="text/html", body=FR)
        if f.startswith("covers/"): return await r.fulfill(status=200, content_type="image/svg+xml", body=svg(u))
        try: return await r.fulfill(status=200, body=open(R+f,'rb').read(), content_type="application/json")
        except Exception: return await r.fulfill(status=404, body="")
    if r.request.resource_type=="image" or re.search(r"mzstatic|wiki",u): return await r.fulfill(status=200, content_type="image/svg+xml", body=svg(u))
    return await r.abort()
RES=[]
def check(name, ok, info=""): RES.append(ok); print(("PASS " if ok else "FAIL ")+name, "" if ok else str(info)[:300])
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    errs=[]
    c1=await b.new_context(viewport={"width":390,"height":844}, color_scheme="dark"); await c1.add_init_script("localStorage.setItem('cdlog-tour-last', String(Date.now()+864e5))")
    me=await c1.new_page(); me.on("pageerror", lambda e: errs.append("main:"+str(e))); await me.route("**/*", route)
    c2=await b.new_context(viewport={"width":390,"height":844}); await c2.add_init_script("localStorage.setItem('cdf-name','Taym')")
    fr=await c2.new_page(); fr.on("pageerror", lambda e: errs.append("fr:"+str(e))); await fr.route("**/*", route)
    await fr.goto("http://localhost/friends.html"); await fr.wait_for_timeout(2500)
    ids=await fr.evaluate("() => { const f = (q) => CDS.find((c) => (c.a + ' ' + c.t).toLowerCase().includes(q)); const a0 = ['in rainbows','random access','hotel california','currents','abbey road','nevermind','back in black'].map((q) => f(q)).filter(Boolean).map((c) => c.id); for (const c of CDS) { if (a0.length >= 8) break; if (c.c && !a0.includes(c.id)) a0.push(c.id); } return a0; }")
    print("ids", ids)
    A=ids[0]
    # B) friend sends a shelf rec
    await fr.click("#now [data-r=rec]"); await fr.wait_for_timeout(300)
    await fr.fill("#now .recSearch", "rainbows"); await fr.click('#now .pick [data-pk="%s"]' % A)
    await fr.fill("#now .recWhy", "trust me on track 4"); await fr.click("#now [data-r=send]"); await fr.wait_for_timeout(2500)
    check("rec ping sent", any("recommends" in (t.get("embeds") or [{}])[0].get("title","") for t in tells), tells)
    bd=board(); check("board has req entry", len(bd)==1 and bd[0]["k"]=="req" and bd[0]["cd"]==A and bd[0]["n"]=="Taym" and bd[0].get("why"), bd)
    check("friends page shows Waiting", "Waiting" in (await fr.inner_text("#mine")), await fr.inner_html("#mine"))
    # not-on-shelf suggestion not added
    await fr.click("#now [data-r=other]"); await fr.fill("#now .recOther", "Discovery · Daft Punk"); await fr.click("#now [data-r=sendother]"); await fr.wait_for_timeout(1500)
    check("not-on-shelf not on board", len(board())==1, board())
    # main site
    await me.goto("http://localhost/index.html"); await me.wait_for_timeout(2500)
    check("main shows Requests row", await me.evaluate("() => !$('reqs').hidden && document.querySelectorAll('#reqs .rq').length === 1"))
    check("name under cover", (await me.inner_text("#reqs .rq span")) == "Taym")
    await me.screenshot(path="/tmp/req_main.png")
    await me.click("#reqs .rq .rqc"); await me.wait_for_timeout(800)
    check("tap logs the CD", await me.evaluate("(id) => plays[0] && plays[0].cd === id && Date.now() - plays[0].t < 5000", A))
    check("toast with undo", await me.evaluate("() => $('toast').classList.contains('show') && !$('undo').hidden"))
    check("request gone after play", await me.evaluate("() => $('reqs').hidden"))
    await me.click("#undo"); await me.wait_for_timeout(500)
    check("undo brings it back", await me.evaluate("(id) => !$('reqs').hidden && !plays.some(p => p.cd === id && Date.now() - p.t < 60000)", A))
    await me.wait_for_timeout(1300)
    await me.click("#reqs .rq .rqc"); await me.wait_for_timeout(500)
    check("logged again", await me.evaluate("(id) => plays[0].cd === id", A))
    await me.evaluate("() => { hideToast(); flush(); }"); await me.wait_for_timeout(3000)
    check("play posted to log", any(A and (pp["embeds"][0]["title"]) for pp in mainposts), len(mainposts))
    # friends sees J played it
    await fr.evaluate("() => load(false)"); await fr.wait_for_timeout(1500)
    check("no 'J played it' while the friend is still guessing", "Waiting" in await fr.inner_text("#mine")); await fr.click('[data-lg="%s"]' % A); await fr.wait_for_timeout(800)
    t=await fr.inner_text("#mine"); check("friends page: J played it", "J played it" in t, t)
    await fr.evaluate("() => document.getElementById('mine').scrollIntoView()"); await fr.wait_for_timeout(700); await fr.screenshot(path="/tmp/req_friends_mine.png")
    # C) blend
    await fr.evaluate("() => document.getElementById('chg').scrollIntoView({block:'center'})"); await fr.wait_for_timeout(800)
    await fr.screenshot(path="/tmp/req_chg_empty.png")
    picks=ids[1:6]
    for i,x in enumerate(picks):
        await fr.click('#chgPick [data-ck="%s"]' % x); await fr.wait_for_timeout(250)
        if i==2: await fr.screenshot(path="/tmp/req_chg_partial.png")
    await fr.wait_for_timeout(1500)
    m=await fr.evaluate("(ids) => chgScore(ids)", picks); shown=await fr.inner_text("#chgN")
    check("match shown", shown==str(m), (shown,m)); check("line", "Taym's changer" in await fr.inner_text("#chg"))
    # independent score check
    exp=await fr.evaluate("""(ids) => { const t0 = Date.now() - 60*864e5, tot = {}; plays.filter(p => !p.song && p.t >= t0).forEach(p => { const c = cdOf(p.artist, p.album); if (c) tot[c.id] = (tot[c.id]||0) + p.secs; });
       const r = Object.keys(tot).sort((a,b) => tot[b]-tot[a]); return [Math.round(100*ids.map(id => { const k = r.indexOf(id); return k<0?0:k<5?1:k<15?.6:.3; }).reduce((a,b)=>a+b,0)/5), r.slice(0,6)]; }""", picks)
    check("score formula", exp[0]==m, exp); print("   match", m)
    await fr.evaluate("() => document.getElementById('chg').scrollIntoView({block:'center'})"); await fr.wait_for_timeout(300); await fr.screenshot(path="/tmp/req_chg_done.png")
    nt=len(tells); await fr.click("#chgGo"); await fr.wait_for_timeout(2500)
    check("blend ping", len(tells)==nt+1 and "filled your changer" in tells[-1]["embeds"][0]["title"] and str(m)+"% match" in tells[-1]["embeds"][0]["title"], tells[-1:])
    print("   ping:", tells[-1]["embeds"][0]["title"], "|", tells[-1]["embeds"][0]["description"].replace("\n"," / "))
    bl=[e for e in board() if e["k"]=="blend"]; check("board has blend", len(bl)==1 and bl[0]["cds"]==picks and bl[0]["m"]==m, board())
    check("button says Sent", "Sent to J" in await fr.inner_text("#chg"))
    # main: blend row
    await me.evaluate("() => boardLoad()"); await me.wait_for_timeout(1000)
    lbl=await me.evaluate("() => [...document.querySelectorAll('#reqs .rq span')].map(s => s.textContent)")
    check("blend in row", ("Taym's changer · %d%%" % m) in lbl, lbl)
    await me.click("#reqs .rq.bl .rqc"); await me.wait_for_timeout(500)
    check("expands to 5 covers", await me.evaluate("() => document.querySelectorAll('#reqs .rqx .cv img').length") == 5)
    await me.screenshot(path="/tmp/req_main_blend.png")
    await me.click("#reqs .rqx button"); await me.wait_for_timeout(2500)
    q=await me.evaluate("() => ({ ids: Q.items.map(i => i.cd), running: qRunning(), sheet: $('qSheet').classList.contains('show') })")
    check("Queue these fills queue", q["ids"]==picks and q["sheet"], q)
    await me.screenshot(path="/tmp/req_main_queue.png")
    check("blend dismissed after queue", [e for e in board() if e["k"]=="blend"][0].get("x") is True, board())
    await me.evaluate("() => hideSheet()")
    # dismiss: another req
    B=ids[6] if len(ids)>6 else ids[5]
    await fr.evaluate("() => { const b = document.querySelector('#now [data-r=rec]'); if (!document.querySelector('#now .rec.on')) b.click(); }"); await fr.wait_for_timeout(300)
    await fr.fill("#now .recSearch", ""); await fr.click('#now .pick [data-pk="%s"]' % B); await fr.click("#now [data-r=send]"); await fr.wait_for_timeout(2500)
    await me.evaluate("() => boardLoad()"); await me.wait_for_timeout(1000)
    check("second req shows", await me.evaluate("() => document.querySelectorAll('#reqs .rq').length") == 1)
    await me.click("#reqs .rq .rqd"); await me.wait_for_timeout(1800)
    rq=[e for e in board() if e["k"]=="req" and e["cd"]==B]
    check("dismiss marks x", rq and rq[0].get("x") is True, board()); check("row hidden", await me.evaluate("() => $('reqs').hidden"))
    await me.evaluate("() => boardLoad()"); await me.wait_for_timeout(800); check("stays dismissed after reload", await me.evaluate("() => $('reqs').hidden"))
    # board size cap
    big=[{"k":"req","id":"z%d"%i,"n":"N"*24,"cd":A,"why":"w"*100,"at":int(time.time()*1000)-i*1000} for i in range(30)]
    store["board1"]["embeds"][0]["description"]="board:"+json.dumps(big)
    await fr.evaluate("() => boardEdit((l) => l.concat([{k:'req',id:'new1',n:'T',cd:'x',at:Date.now()}]))"); await fr.wait_for_timeout(500)
    d=store["board1"]["embeds"][0]["description"]; bb=board()
    check("board capped", len(bb)<=20 and len(d)<=3810 and bb[-1]["id"]=="new1", (len(bb), len(d)))
    store["board1"]["embeds"][0]["description"]="board:"+json.dumps([{"k":"req","id":"r9","n":"Nizar","cd":ids[2],"at":int(time.time()*1000)-3600e3},{"k":"req","id":"r8","n":"Elias","cd":ids[3],"at":int(time.time()*1000)-7200e3},{"k":"blend","id":"b9","n":"Taym","cds":picks,"m":m,"at":int(time.time()*1000)-60e3}])
    # 320px
    for pg,name in ((me,"main"),(fr,"friends")):
        await pg.set_viewport_size({"width":320,"height":720}); await pg.wait_for_timeout(300)
        if pg is me: await me.evaluate("() => boardLoad()"); await me.wait_for_timeout(800)
        sw=await pg.evaluate("() => document.documentElement.scrollWidth"); check(name+" 320px no h-scroll", sw<=320, sw)
    await me.evaluate("() => window.scrollTo(0,0)"); await me.click("#reqs .rq.bl .rqc"); await me.wait_for_timeout(600); await me.screenshot(path="/tmp/req_main_320.png")
    sw=await me.evaluate("() => document.documentElement.scrollWidth"); check("main 320 expanded no h-scroll", sw<=320, sw)
    await fr.evaluate("() => { chg.picks = []; chg.sent=''; drawChanger(); document.getElementById('chg').scrollIntoView({block:'start'}); }"); await fr.wait_for_timeout(500); await fr.screenshot(path="/tmp/req_friends_320.png")
    check("no page errors", not errs, errs)
    await b.close()
  print(sum(bool(x) for x in RES), "of", len(RES), "passed")
asyncio.run(main())
