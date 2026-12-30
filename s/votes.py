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
        A,B=await asyncio.gather(dev(),dev()); await w(5)
        cnt=lambda g: g.evaluate("()=>{qReload();return (Q.votes||[]).length}")
        srv=lambda: len((json.loads(state["body"])["q"].get("votes") or [])) if state["body"] else 0
        vote="([k,n])=>{const c=CDS[n%CDS.length],d=CDS[(n+7)%CDS.length];addVote(k,k==='a'?c.id:c.id+'#0',[k==='a'?d.id:d.id+'#0'])}"
        tot=0
        async def settle(t):
            await w(7)
            for _ in range(2):
                for g in (A,B): await g.evaluate("()=>qShare()"); await w(1.5)
            x=(await cnt(A),await cnt(B),srv()); check(t+" -> %d answers on both and shared"%tot, x==(tot,)*3, x)
        for k,g in (("a",A),("s",B),("t",A)): await g.evaluate(vote,[k,tot]); tot+=1; await w(1)
        await settle("one after another")
        await asyncio.gather(*[g.evaluate(vote,["s",10+i]) for i,g in enumerate((A,B))]); tot+=2; await settle("both at the same moment")
        for r in range(6): await asyncio.gather(*[g.evaluate(vote,["s",20+2*r+i]) for i,g in enumerate((A,B))]); tot+=2; await w(.25)
        await settle("6 fast rounds on both")
        ids=await A.evaluate("()=>['MTV Unplugged In New York','Human Clay','30: Very Best Of'].map(t=>CDS.find(c=>c.t===t).id)")
        await A.evaluate("(ids)=>{ids.forEach(i=>qAdd(i));qStart()}",ids); await B.evaluate(vote,["a",40]); tot+=1; await w(4)
        await B.evaluate(vote,["t",41]); await A.evaluate("()=>togglePause()"); tot+=1; await w(3)
        await settle("queue started and paused meanwhile")
        await asyncio.gather(A.evaluate("()=>qReset()"),B.evaluate(vote,["a",42])); tot+=1; await settle("queue stopped at the same moment")
        off=B.context; await off.route("**/schedules**",lambda r:r.abort()); await B.unroute("**/*"); 
        await B.route("**/*",lambda r: r.abort() if "qstash" in r.request.url else route(r))
        for n in (50,51,52): await B.evaluate(vote,["s",n]); tot+=1
        await A.evaluate("()=>{qReload();qCommit();qPush()}"); await A.evaluate(vote,["a",53]); tot+=1; await w(3); await B.evaluate("()=>qShare()"); await B.reload(); await w(3)
        await off.unroute("**/schedules**"); await B.unroute("**/*"); await B.route("**/*",route); await settle("one device offline, page reloaded, back online")
        await B.evaluate(vote,["s",60]); tot+=1; await B.reload(); await w(4); await settle("page closed right after a tap")
        big=await A.evaluate("()=>{qReload();const t=Date.now()-9e9,x=[];for(let i=0;i<6000;i++){const c=CDS[i%48],d=CDS[(i+5)%48],e=CDS[(i+9)%48];x.push(['s',c.id+'#0',[d.id+'#1',e.id+'#2'],t+i*1000])}Q.votes=mergeVotes(Q.votes,x);qCommit();qPush();return JSON.stringify(Q.votes).length}"); tot+=6000; await settle("6000 answers more"); print("bytes",big)
        # server refuses (too big / limit)
        real=route
        async def ref(r):
            if "/schedules" in r.request.url and r.request.method=="POST": return await r.fulfill(status=412,body="{}")
            return await route(r)
        await A.unroute("**/*"); await A.route("**/*",ref); await A.evaluate(vote,["a",70]); await w(3); await A.reload(); await w(3)
        x=await cnt(A); check("share refused: kept on the device",x==tot+1,x)
        x=await A.evaluate("()=>[store.get('cdlog-qdirty'),qShared]"); print("refused state",x)
        check("no page errors",not errs,errs[:3]); print(sc,"wipes",wipes[0]); await b.close()
asyncio.run(main())
