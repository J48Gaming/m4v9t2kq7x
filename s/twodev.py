import asyncio, json, sys, time, re
from urllib.parse import unquote, urlparse, parse_qs
from datetime import datetime, timezone
from playwright.async_api import async_playwright
path, sc = sys.argv[1], sys.argv[2]
HTML=open(path,encoding='utf-8').read(); HOOK=re.search(r'const HOOK = "([^"]+)"',HTML).group(1)
iso=lambda ms: datetime.fromtimestamp(ms/1000,timezone.utc).isoformat()
msgs={}; order=[]; pend={}; dedup={}; state={"body":None}; n=[1000]; wipes=[0]; synced={"j":{"messages":[],"updated":iso(0)}}
def nid(): n[0]+=1; return str(n[0])
def post(emb):
    i=nid(); msgs[i]={"id":i,"timestamp":iso(time.time()*1000),"embeds":emb}; order.append(i); return i
def plays(): return [msgs[i] for i in order if i in msgs and msgs[i]["embeds"][0].get("title","").startswith("💿")]
def names(): return [m["embeds"][0]["title"][2:] for m in plays()]
async def server():
    k=0
    while True:
        now=time.time()
        for i,(t,b) in list(pend.items()):
            if now>=t: del pend[i]; post(json.loads(b)["embeds"])
        k+=1
        if k%20==0: synced["j"]={"messages":json.loads(json.dumps(plays())),"updated":iso(now*1000)}   # the robot, every 4 s
        await asyncio.sleep(.2)
async def route(r):
    q=r.request; u=q.url; m=q.method; J=lambda o,s=200: r.fulfill(status=s,content_type="application/json",body=json.dumps(o))
    try:
        if u.startswith("http://localhost/"):
            if "plays.json" in u: return await J(synced["j"])
            if "index.html" in u: return await r.fulfill(status=200,content_type="text/html",body=HTML)
            if "reset.json" in u: return await J({})
            return await r.fulfill(status=404,body="")
        if u.startswith("https://qstash"):
            if "/publish/" in u:
                h=q.headers; d=h.get("upstash-deduplication-id"); 
                if d in dedup: return await J({"messageId":dedup[d],"deduplicated":True},202)
                i="m"+nid(); dedup[d]=i; pend[i]=(int(h["upstash-not-before"]),q.post_data); return await J({"messageId":i})
            if "/messages?" in u: assert parse_qs(urlparse(u).query)["url"][0]==HOOK; wipes[0]+=1; c=len(pend); pend.clear(); return await J({"cancelled":c})
            if "/messages/" in u and m=="DELETE":
                i=u.split("/")[-1]; ok=pend.pop(i,None); return await J({},202 if ok else 404)
            if "/schedules" in u and m=="POST": state["body"]=q.post_data; return await J({"scheduleId":"x"})
            if "/schedules" in u: return await J([{"scheduleId":"cdlog-queue-state","body":state["body"]}] if state["body"] else [])
            return await J({})
        if "raw.githubusercontent" in u or "jsdelivr" in u: return await J(synced["j"]) if "plays.json" in u else await r.abort()
        if u.startswith(HOOK):
            i=urlparse(u).path.split("/messages/")[-1] if "/messages/" in u else None
            if m=="POST": i=post(json.loads(q.post_data)["embeds"]); return await J(msgs[i])
            if i not in msgs: return await J({},404)
            if m=="PATCH": msgs[i]["embeds"]=json.loads(q.post_data)["embeds"]
            if m=="DELETE": del msgs[i]; return await r.fulfill(status=204)
            return await J(msgs[i])
        await r.abort()
    except Exception as e:
        if "closed" not in str(e): print("ROUTE",u[:60],repr(e)[:100])
FAIL=[]
def check(t,ok,info=""):
    print(("PASS " if ok else "FAIL ")+sc+": "+t, "" if ok else info); ok or FAIL.append(t)
HID="(h)=>{Object.defineProperty(document,'hidden',{value:h,configurable:true});Object.defineProperty(document,'visibilityState',{value:h?'hidden':'visible',configurable:true});document.dispatchEvent(new Event('visibilitychange'))}"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); errs=[]
        async def dev():
            c=await b.new_context(viewport={"width":390,"height":844},service_workers="block",reduced_motion="reduce")
            await c.add_init_script("localStorage.setItem('cdlog-tour-last',String(Date.now()));localStorage.setItem('cdlog-qstash','tok_aaaaaaaaaaaaaaaaaaaaaaaaaaaa');localStorage.setItem('cdlog-seasons','0')")
            g=await c.new_page(); g.on("pageerror",lambda e:errs.append(str(e))); await g.route("**/*",route); await g.goto("http://localhost/index.html"); return g
        asyncio.create_task(server()); w=asyncio.sleep
        st=lambda g: g.evaluate("()=>{const n=nowPlaying();return {np:n&&n.p.title,paused:n&&n.paused,el:n&&n.el,items:Q.items.map(i=>[i.cd.slice(0,12),!!i.pid,Math.round((i.at-Date.now())/1000)]),pause:Q.pause}}")
        A,B=await asyncio.gather(dev(),dev()); await w(5)
        ids=await A.evaluate("()=>['MTV Unplugged In New York','Human Clay','30: Very Best Of'].map(t=>CDS.find(c=>c.t===t).id)")
        await A.evaluate("(ids)=>{ids.forEach(i=>qAdd(i));qStart()}",ids); await w(8)
        await B.evaluate("()=>qShare().then(refreshSyncedLast)"); await w(6)
        check("queue starts, 2 CDs booked, both devices agree", names()==["MTV Unplugged In New York"] and len(pend)==2 and (await st(B))["np"]=="MTV Unplugged In New York",(names(),len(pend),await st(B)))
        seek=lambda g,left: g.evaluate("async(l)=>{const n=nowPlaying();await seekTo(n.p,n.len-l)}",left)
        if sc=="stale":   # B sleeps, A moves the CD, B wakes and pauses at once; next CD was due 30 s later
            await B.evaluate(HID,True); await seek(A,30); await w(5)
            await B.evaluate("()=>{Object.defineProperty(document,'hidden',{value:false,configurable:true});Object.defineProperty(document,'visibilityState',{value:'visible',configurable:true});togglePause()}"); await w(4)
            await A.evaluate(HID,True); await B.evaluate(HID,True); await w(35)
            check("nothing posts while paused", names()==["MTV Unplugged In New York"],names())
            await A.evaluate(HID,False); await w(6); a=await st(A); check("other device shows it paused",a["paused"] and a["np"].startswith("MTV"),a)
            e=await A.evaluate("()=>{const n=nowPlaying();togglePause();return n.len-n.el}"); await w(8); await B.evaluate(HID,False); await w(max(1,e)+6)
            check("after resume the next CD posts once", names()==["MTV Unplugged In New York","Human Clay"],(names(),e,await st(A)))
        if sc=="orphan":   # a booking neither device knows
            for i,t in enumerate(ids[1:]): 
                bd=await A.evaluate("async([c,t])=>(await postInit(buildPlay(CDS.find(x=>x.id===c),t,'qzz-'+t.toString(36)),true)).body",[t,int(time.time()*1000)+25000+i*5000]); pend["lost%d"%i]=(time.time()+25+i*5,bd)
            await A.evaluate("()=>{togglePause()}"); await w(.3); await A.close(); await w(38)
            check("lost bookings are cleared by the pause, page closed right after", names()==["MTV Unplugged In New York"],names())
            await B.evaluate("()=>qShare()"); await w(6); s=await st(B); check("still paused on the other device",s["paused"],s)
        if sc=="ghost":   # tonight: queue CDs already posted during the pause, the pause dropped
            await A.evaluate("()=>togglePause()"); await w(6)
            t=int(time.time()*1000)-300000; P=plays()[0]["embeds"][0]
            pf=[f for f in P["fields"] if f["name"]=="Paused"][0]; pf["value"]="⏸ paused since <t:%d:t>"%(t//1000-600); P["timestamp"]=iso(t-2600000)
            bd=await A.evaluate("async([c,t])=>(await postInit(buildPlay(CDS.find(x=>x.id===c),t,'q'+Q.items[1].u+'-'+t.toString(36)),true)).body",[ids[1],t]); g=post(json.loads(bd)["embeds"])
            for d in (A,B): await d.evaluate("([t])=>{qReload();plays.forEach(p=>{p.t=t-2600000});saveLog();Q.items[0].at=t-2600000;Q.items[1].at=t;Q.items[2].at=t+3688000;Q.pause={pid:Q.items[0].pid,since:t-600000,off:0};if(Q.now)Q.now=null;qCommit()}",[t])
            await w(5); await A.reload(); await B.reload(); await w(12); a,bb=await st(A),await st(B)
            check("both devices keep Unplugged paused",all(x["np"] and x["np"].startswith("MTV") and x["paused"] for x in (a,bb)),(a,bb))
            await w(66); check("no more CDs post", len(plays())==2,names()); del msgs[g]; await w(1)
        if sc=="normal":   # no pause: both pages in the background, then both open
            await seek(A,25); await w(6); await A.evaluate(HID,True); await B.evaluate(HID,True); await w(26)
            check("next CD posts once with both pages away", names()==["MTV Unplugged In New York","Human Clay"],names())
            await A.evaluate(HID,False); await B.evaluate(HID,False); await w(8); await seek(B,32); await w(42)
            check("next CD posts once with both pages open", names()==["MTV Unplugged In New York","Human Clay","30: Very Best Of"],(names(),await st(A)))
        async def tog(g,want):   # a person taps what the page shows
            await g.evaluate("()=>qShare()"); await w(1.5)
            s=await st(g); check("page shows the right state before the tap",bool(s["paused"])!=want,s); await g.evaluate("()=>togglePause()"); await w(5)
        if sc=="fresh":   # paused in the seconds after a queued CD started
            await seek(A,14); await w(6)
            for _ in range(60):
                if (await st(A))["np"]=="Human Clay": break
                await w(.3)
            await tog(A,True); await w(12); check("the CD that had just started is logged once",names()==["MTV Unplugged In New York","Human Clay"],names())
            await B.evaluate("()=>qShare().then(refreshSyncedLast)"); await w(6); s=await st(B); check("it is paused on both",s["np"]=="Human Clay" and s["paused"] and len(pend)==0,(s,len(pend)))
        if sc=="wake":   # the laptop sleeps with an old queue through a pause and a resume
            await seek(A,40); await w(1); await B.evaluate("()=>qShare().then(refreshSyncedLast)"); await w(4); await B.evaluate(HID,True)
            await tog(A,True); await w(38); await tog(A,False); await A.evaluate(HID,True)
            await B.evaluate("()=>{Object.defineProperty(document,'hidden',{value:false,configurable:true});Object.defineProperty(document,'visibilityState',{value:'visible',configurable:true});window.dispatchEvent(new Event('focus'))}"); await w(3)
            check("waking up posts nothing early",names()==["MTV Unplugged In New York"],names()); s=await st(B); left=[i[2] for i in s["items"] if not i[1]]; await w(max(0,left[0] if left else 0)+6)
            check("next CD posts once at its new time",names()==["MTV Unplugged In New York","Human Clay"],(names(),s))
        U="MTV Unplugged In New York"; other="()=>CDS.find(c=>c.t==='Parachutes').id"
        if sc=="inter":   # 30 Dec: queue CD paused, another CD and a song logged by hand, then the first CD put back on
            await w(6); await tog(A,True); o=await A.evaluate(other)
            await A.evaluate("(o)=>{addPlay(byId[o],Date.now()-8000);drawNP()}",o); await w(9)
            s=await st(A); check("the other CD shows",s["np"]=="Parachutes",s); await A.evaluate("()=>stopPlay(nowPlaying())"); await A.evaluate("(o)=>addSong(byId[o],0)",o); await w(3); await A.evaluate("()=>stopPlay(nowPlaying())")
            await w(28); h=await A.evaluate("()=>[Q.hold&&Q.hold.pid,$('qbtn').textContent]"); check("queue held, nothing posted",len(pend)==0 and "Human Clay" not in names() and h[0] and h[1]=="Queue · paused",(names(),len(pend),h))
            await A.evaluate("(i)=>{logAlbum.force=true;logAlbum(i);logAlbum.force=false}",ids[0]); await w(9); s=await st(A); left=3236
            B0=await A.evaluate("()=>Q.items[1].at-Date.now()"); check("queue goes on from the CD put back on",s["np"]==U and not s["paused"] and s["items"][0][1] and abs(s["items"][1][2]-3227)<8 and len(pend)==2,(s,len(pend)))
            await seek(A,12); await w(17); check("next CD posts once",names().count("Human Clay")==1,names())
        if sc=="cross":   # the same, but every step on the other device: paused on the phone, other CD logged on the laptop, first CD put back on from the phone
            await w(4); await tog(A,True); o=await A.evaluate(other); await B.evaluate("()=>qShare()"); await w(1)
            await B.evaluate("(o)=>{addPlay(byId[o],Date.now()-6000);drawNP()}",o); await w(24)
            sa,sb=await st(A),await st(B); check("both show the other CD, nothing posted",sa["np"]==sb["np"]=="Parachutes" and len(pend)==0 and "Human Clay" not in names(),(sa,sb,names(),len(pend)))
            await A.evaluate("(i)=>{logAlbum.force=true;logAlbum(i);logAlbum.force=false}",ids[0]); await w(12); await B.evaluate("()=>qShare().then(refreshSyncedLast)"); await w(5); sa,sb=await st(A),await st(B)
            check("both go on from the CD put back on",all(x["np"]==U and not x["paused"] and abs(x["items"][1][2]-3219)<9 for x in (sa,sb)) and len(pend)==2,(sa,sb,len(pend)))
            await seek(B,14); await w(22); check("next CD posts once",names().count("Human Clay")==1,names())
        if sc in ("back","backq"):   # a paused CD's cover is tapped after something else: one play, carried on
            u=lambda: [m for m in plays() if U in m["embeds"][0]["title"]]; pf=lambda: [f["value"] for f in u()[0]["embeds"][0]["fields"] if f["name"]=="Paused"]
            if sc=="back": await A.evaluate("()=>{qReset()}"); await w(2)
            await tog(A,True); e0=(await st(A))["el"]; o=await A.evaluate(other); await w(5)
            await B.evaluate("(o)=>logAlbum(o)",o); await w(9)
            g=B if sc=="backq" else A
            await A.evaluate("()=>qShare().then(refreshSyncedLast)"); await w(2); await g.evaluate("(i)=>logAlbum(i)",ids[0]); await w(7)
            for d in (A,B): await d.evaluate("()=>qShare().then(refreshSyncedLast)")
            await w(5); sa,sb=await st(A),await st(B)
            check("one play, carried on from where it was paused, on both",len(u())==1 and "since" not in pf()[0] and all(x["np"]==U and not x["paused"] and abs(x["el"]-e0-14)<6 for x in (sa,sb)),(e0,sa,sb,names(),pf()))
            if sc=="backq": check("queue follows it",len(pend)==2 and abs(sa["items"][1][2]-(3236-sa["el"]))<4,(sa,len(pend)))
            await tog(A,True); await w(8); await B.evaluate("()=>qShare().then(refreshSyncedLast)"); await w(6); sb=await st(B); check("paused again on both",sb["np"]==U and sb["paused"] and "since" in pf()[0] and len(pend)==0,(sb,pf(),len(pend)))
            if sc=="backq":
                await B.evaluate("(i)=>logAlbum(i)",ids[0]); await w(4); await seek(B,14); await w(20); check("next CD posts once",names().count("Human Clay")==1 and len(u())==1,names())
            else:
                await A.evaluate("(i)=>logAlbum(i)",ids[0]); await w(4); await A.evaluate("()=>document.querySelector('#undo2').click()"); await w(6); s=await st(A)
                check("Log again makes a new play, the old one stays paused",len(u())==2 and "since" in pf()[0] and s["np"]==U and s["el"]<12,(names(),pf(),s))
        if sc=="hand":   # another CD by hand while the queue plays: the next queued CD waits for its end; undo puts it back
            o=await A.evaluate(other); b0=(await st(A))["items"][1][2]
            await A.evaluate("(o)=>logAlbum(o)",o); await seek(A,3600 if False else 2400); await w(9); s=await st(A)
            await A.evaluate("()=>{const n=nowPlaying();seekTo(n.p,n.len-22)}"); await w(10); s=await st(A); check("queue follows the hand-played CD",s["np"]=="Parachutes" and abs(s["items"][1][2]-12)<5,s)
            await w(17); check("next CD posts once, after it",names().count("Human Clay")==1 and names()[-1]=="Human Clay",[(m["embeds"][0]["footer"]["text"],m["timestamp"][14:23]) for m in plays()])
            await A.evaluate("(i)=>logAlbum(i)",ids[2]); await w(33); s=await st(A); check("next queue CD put on early becomes the queue's own",len(s["items"])==1 and s["items"][0][1] and len(pend)==0,(s,[(k,v[0]-time.time(),v[1][:300]) for k,v in pend.items()],await A.evaluate("()=>[Q.cancel,Q.sweep,qsBusy,qsNote]")))
        if sc=="slots":   # a finished CD leaves the queue, the rest move up, a new one goes in its slot
            sl=lambda g: g.evaluate("()=>[Q.items.map(i=>[byId[i.cd].t.slice(0,12),i.s,!!i.pid]),[...document.querySelectorAll('.qslot .qt')].map(e=>e.innerText.replace('\\n',' / ')),[...document.querySelectorAll('.qslot.empty')].map(e=>e.textContent)]")
            more=await A.evaluate("()=>CDS.filter(c=>!isSet(c)&&!Q.items.some(i=>i.cd===c.id)&&c.t!=='Parachutes').slice(0,3).map(c=>c.id)")
            for c in more[:2]: await A.evaluate("(c)=>qAdd(c)",c)
            await A.evaluate("()=>$('qbtn').click()"); await w(6); await B.evaluate("()=>qShare()"); check("5 in, full",len(pend)==4 and [x[1] for x in (await sl(A))[0]]==[1,2,3,4,5],await sl(A))
            await seek(A,8); await w(20); await B.evaluate("()=>{$('qbtn').click();return qShare()}"); await w(4); a,b2=await sl(A),await sl(B)
            check("first CD gone on both, rest moved up, place 5 free in slot 1",all(x[0][0]==["Human Clay",2,True] and [y[1] for y in x[0]]==[2,3,4,5] and len(x[2])==1 and "5 · slot 1" in x[2][0] for x in (a,b2)) and names()==["MTV Unplugged In New York","Human Clay"],(a,b2,names())); print(a)
            await B.evaluate("(c)=>qAdd(c)",more[2]); await w(7); await A.evaluate("()=>qShare()"); await w(3); a,b2=await sl(A),await sl(B)
            check("new CD at place 5, slot 1, booked",all([y[1] for y in x[0]]==[2,3,4,5,1] for x in (a,b2)) and len(pend)==4,(a,b2,len(pend))); print(a[1]); check("rows show slot, time and name",all(len(x[1])==5 and x[1][0].startswith("Human Clay / slot 2") and all(" / slot %d · starts "%k in t for k,t in zip((3,4,5,1),x[1][1:])) for x in (a,b2)),(a[1],b2[1]))
            await A.screenshot(path="/tmp/slots.png")
            t=[v[0] for v in pend.values()]; check("bookings in order",len(set(t))==4)
            await A.evaluate("()=>$('qSkip').click()"); await w(9); await B.evaluate("()=>qShare().then(refreshSyncedLast)"); await w(5); a,b2=await sl(A),await sl(B)
            check("Next now: moved up again, skipped CD marked stopped",all([y[1] for y in x[0]]==[3,4,5,1] and x[0][0][2] for x in (a,b2)) and len(pend)==3 and any(f["name"]=="Stopped" for f in plays()[1]["embeds"][0]["fields"]) and len(plays())==3,(a,b2,len(pend),names(),plays()[1]))
            await B.evaluate("(c)=>qAdd(c)",await B.evaluate("()=>CDS.find(c=>!isSet(c)&&c.t!=='Parachutes'&&!Q.items.concat(Q.gone).some(i=>i.cd===c.id)).id")); await w(5); await A.evaluate("()=>qShare()"); await w(2); a,b2=await sl(A),await sl(B); check("the next one goes in slot 2",all([y[1] for y in x[0]]==[3,4,5,1,2] for x in (a,b2)) and len(pend)==4,(a,b2))
            await tog(B,True); await w(8); await A.evaluate("()=>qShare().then(refreshSyncedLast)"); await w(4); check("pause still holds the rest",(await st(A))["paused"] and len(pend)==0 and len(plays())==3,(await st(A),len(pend)))
        if sc=="undo":
            a=(await st(A))["items"]; await tog(A,True); await A.evaluate("(i)=>{logAlbum.force=true;logAlbum(i);logAlbum.force=false}",ids[0]); await w(5); await A.evaluate("()=>removePlay(lastPlayId)"); await w(9)
            s=await st(A); sb=await st(B); check("undo: paused as before on both",s["np"]==U and s["paused"] and len(pend)==0 and len(plays())==1,(s,names(),len(pend)))
            await tog(A,False); await w(6); s=await st(A); check("resume works after undo",not s["paused"] and len(pend)==2,(s,len(pend),await A.evaluate("()=>[Q.hold,Q.held,Q.sweep,qsNote,qsBusy,discordHeld(),Q.cancel,Q.items.map(i=>i.qs),syncedLast&&[syncedLast.id,syncedLast.pause]]")))
            await tog(A,True); await A.evaluate("(o)=>logAlbum(o)",await A.evaluate(other)); await w(8); check("held",len(pend)==0 and await A.evaluate("()=>!!Q.hold"))
            await A.evaluate("()=>$('qSkip').click()"); await w(8); check("Next now goes on",names()[-1]=="Human Clay" and len(pend)==1 and not await A.evaluate("()=>!!Q.hold"),(names(),len(pend)))
        if sc=="race":   # quick taps on alternate devices, no waiting for the other one to settle
            await seek(A,600); await w(4)
            for k in range(8):
                g=(A,B)[(k//1)%2]; x=k%2==0; await g.evaluate("()=>qShare()"); s=await st(g)
                if bool(s["paused"])==x: await w(1); await g.evaluate("()=>qShare()"); s=await st(g)
                check("tap %d: page shows the right state"%k,bool(s["paused"])!=x,s); await g.evaluate("()=>togglePause()"); await w(1.2+.4*(k%4))
                await A.evaluate("()=>{qCommit();qPush()}") if g is B else await B.evaluate("()=>{qCommit();qPush()}"); await w(1.5)
            await A.evaluate("()=>qShare()"); await B.evaluate("()=>qShare()"); await w(6); check("both agree it plays",not (await st(A))["paused"] and not (await st(B))["paused"],(await st(A),await st(B)))
        if sc=="twice":   # pause and resume again and again on alternate devices
            await seek(A,34); await w(4)
            for d,x in ((A,True),(B,False),(A,True),(B,False)): await tog(d,x)
            await A.evaluate("()=>qShare()"); s=await st(A); check("playing again after two pauses",s["np"].startswith("MTV") and not s["paused"],s)
            await tog(B,True); await w(32); check("third pause holds",names()==["MTV Unplugged In New York"],(names(),await st(B)))
            await tog(A,False); s=await st(A); await w(27); check("then the next CD posts once",names()==["MTV Unplugged In New York","Human Clay"],(names(),s))
        check("no page errors",not errs,errs[:3]); print(sc,"wipes",wipes[0]); await b.close()
asyncio.run(main())
