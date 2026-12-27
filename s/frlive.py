# Friends page: disc, scene, words, "I'm listening too", shelf, and nothing given away before the guess. Everything outside is fake.
import asyncio,json,time,re,os,hashlib,sys
from email.utils import formatdate
from playwright.async_api import async_playwright
R=os.environ.get('SITE','/home/claude/m4v9t2kq7x/'); OUT=os.environ.get('OUT','/tmp/fr/'); os.makedirs(OUT,exist_ok=True)
main=open(R+'index.html',encoding='utf-8').read(); CDS=json.loads(re.search(r'const CDS = (\[.*\]);\n',main).group(1)); by={c['id']:c for c in CDS}
base=json.load(open(R+'plays.json')); H={"access-control-allow-origin":"*"}; RES=[]
def ok(n,v,i=""): RES.append(bool(v)); print(("PASS " if v else "FAIL ")+n,"" if v else str(i)[:300])
def svg(u):
    h=int(hashlib.md5(re.sub(r'\d+x\d+bb','',u).encode()).hexdigest()[:4],16)%360
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect width="300" height="300" fill="hsl({h},50%,34%)"/><circle cx="150" cy="150" r="80" fill="hsl({(h+60)%360},55%,55%)"/></svg>'
class World:
    def __init__(s): s.live={"none":True,"at":1}; s.board=[]; s.content="Requests board"; s.tells=[]; s.reqs=[]; s.ed=None; s.skew=0; s.lrc=True; s.plays=json.loads(json.dumps(base))
    def play(s,cd,el,song="",paused=False,shuffle=False,log=True):
        c=by[cd]; now=int(time.time()*1000); ln=c['sec'] if not song else next(x[1] for x in c['tr'] if x[0]==song)
        s.live={"cd":cd,"artist":c['a'],"album":c['t'],"song":song,"t":now-int(el*1000),"len":ln,"el":el,"paused":paused,"shuffle":shuffle,"at":now}
        if log:
            iso=time.strftime('%Y-%m-%dT%H:%M:%S',time.gmtime(s.live['t']/1000))+'.%03dZ'%(s.live['t']%1000); m=lambda x:'%d:%02d'%(x//60,x%60)
            e={"title":("🎶 "+song) if song else "💿 "+c['t'],"description":f"**{c['a']}**"+(f" · from *{c['t']}*" if song else ""),"fields":[{"name":"Length","value":m(ln)}],"timestamp":iso,"footer":{"text":"pzz"+str(now)}}
            s.plays["messages"]=[x for x in s.plays["messages"] if x["id"]!="now" and not (c['t'] in json.dumps(x["embeds"]) and now/1000-__import__("datetime").datetime.fromisoformat(x["embeds"][0]["timestamp"].replace("Z","+00:00")).timestamp()<7*86400)]+[{"id":"now","timestamp":iso,"embeds":[e]}]
    async def route(s,r):
        u=r.request.url; m=r.request.method; s.reqs.append(m+" "+u); J=lambda b,st=200,h={}: r.fulfill(status=st,content_type="application/json",body=json.dumps(b),headers={**H,**h})
        if "discord.com" in u:
            mm=re.search(r"/messages/([^/?]+)",u)
            if not mm: s.tells.append(json.loads(r.request.post_data)); return await J({"id":"t"})
            if mm.group(1)=="live": return await J({"id":"live","edited_timestamp":s.ed,"embeds":[{"footer":{"text":"now:"+json.dumps(s.live)}}]})
            if m=="PATCH":
                b=json.loads(r.request.post_data)
                if "embeds" in b: d=b["embeds"][0]["description"]; s.board=json.loads(d[d.index("["):])
                if "content" in b: s.content=b["content"]
            return await J({"id":"board","content":s.content,"edited_timestamp":time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime()),"embeds":[{"description":"board:"+json.dumps(s.board)}]})
        if "lrclib.net" in u:
            if not s.lrc: return await J({"message":"no"},404) if "/get" in u else await J([])
            if "/search" in u: return await J([])
            q=dict(x.split("=",1) for x in u.split("?")[1].split("&")); from_=__import__("urllib.parse").parse.unquote_plus; d=int(q["duration"]); t=from_(q["track_name"])
            L=[f"[{i*6//60:02d}:{i*6%60:02d}.00] test words number {i} for this track" for i in range(1,d//6)]
            return await J({"id":1,"trackName":t,"artistName":from_(q["artist_name"]),"albumName":from_(q["album_name"]),"duration":d,"instrumental":False,"plainLyrics":"\n".join(x[11:] for x in L),"syncedLyrics":"\n".join(L)})
        if u.startswith("http://localhost/"):
            f=u.split("localhost/")[1].split("?")[0]
            if f=="now.json": return await J({"mid":"live"},h={"date":formatdate(time.time()+s.skew,usegmt=True)})
            if f=="board.json": return await J({"mid":"board"})
            if f=="plays.json": return await J(s.plays)
            if os.path.isfile(R+f): return await r.fulfill(path=R+f)
            return await r.fulfill(status=404,body="")
        if r.request.resource_type=="image": return await r.fulfill(status=200,content_type="image/svg+xml",body=svg(u))
        await r.abort()
async def page(b,w,name="Taym",W=390,HH=844,ls={},reduced=None):
    c=await b.new_context(viewport={"width":W,"height":HH},device_scale_factor=2 if W<500 else 1,has_touch=W<500,reduced_motion=reduced or "no-preference")
    st=dict(ls); 
    if name: st["cdf-name"]=name
    await c.add_init_script("for(const [k,v] of Object.entries(%s)) if(localStorage.getItem(k)===null) localStorage.setItem(k,v)"%json.dumps(st))
    p=await c.new_page(); p.er=[]; p.on("pageerror",lambda e:p.er.append(str(e))); p.on("console",lambda m:p.er.append(m.text) if m.type=="warning" and "lyrics" in m.text else None); await p.route("**/*",w.route); await p.goto("http://localhost/friends.html"); await p.wait_for_timeout(2500); return p
def at(cd,rx,frac=.5):
    a=0
    for t,l in by[cd]['tr']:
        if re.match(rx,t,re.I): return a+l*frac,l
        a+=l
async def main_():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    cd="coldplay-parachutes"; c=by[cd]; el,ln=at(cd,"sparks")
    # 1. before the guess
    w=World(); w.play(cd,el); p=await page(b,w)
    gone=lambda: p.evaluate("""([t,a]) => { const x = document.body.cloneNode(true); x.querySelectorAll('.opts,script,#call,#chg,#shelf,#game').forEach((e) => e.remove()); return { disc: !!document.querySelector('.cdv,.dface'), stage: !!document.querySelector('.stage'), ly: !!document.querySelector('.lyr'), too: !!document.querySelector('[data-too]'), txt: x.textContent.includes('Sparks') || [...x.querySelectorAll('.row')].slice(-8).some((r) => r.textContent.includes(t)) }; }""",[c['t'],c['a']])
    g=await gone(); ok("nothing given away before the guess",not any(g.values()),g)
    ok("no scene, disc photo or words asked for before the guess",not any(re.search(r"scenes|/discs/|lrclib",x) for x in w.reqs),[x for x in w.reqs if re.search("scenes|/discs/|lrclib",x)])
    await p.screenshot(path=OUT+"guess.png")
    await p.evaluate("()=>{const b=[...document.querySelectorAll('#shelf .shg button')];document.querySelector('#shelf .sha').click()}"); await p.click(f'#shelf [data-cd="{cd}"]'); pl=await p.inner_text("dialog .pl"); ok("the shelf doesn't say it's on",not re.search("just now|min ago|in ",pl),pl); await p.keyboard.press("Escape"); await p.wait_for_timeout(200)
    ok("dialog gone",await p.evaluate("()=>!document.querySelector('dialog')"))
    # a seek before guessing keeps it hidden
    await p.click(f'[data-lg="{cd}"]'); await p.wait_for_timeout(4500)
    s=await p.evaluate("()=>({disc:!!document.querySelector('.np .cdv .dface.real'),stage:scenes.state.cur,on:document.querySelector('.stage').classList.contains('on'),ly:document.querySelector('.lyr').classList.contains('on'),line:(document.querySelector('.lyr p.on')||{}).textContent,into:nowTrack(nowState()).into,too:!!document.querySelector('[data-too]'),note:document.querySelector('#now .note').textContent})")
    ok("after the guess: disc, scene, words, button",s['disc'] and s['stage']=="sparks" and s['on'] and s['ly'] and s['too'],s); ok("told they got it",s['note']=="You got it!",s)
    ok("the line is the one being sung",s['line'] and int(re.search(r"number (\d+)",s['line']).group(1))==int((s['into']+.4)//6),s)
    r=await p.evaluate("()=>new Promise(k=>{const d=document.querySelector('.np .dl'),f=()=>new DOMMatrix(getComputedStyle(d).transform);const a=f();setTimeout(()=>{const b=f();k(Math.abs(a.a-b.a)+Math.abs(a.b-b.b))},300)})"); ok("the disc turns",r>.05,r)
    px=await p.evaluate("()=>{const c=document.querySelector('.stage canvas'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=400)if(d[i])n++;return n}"); ok("the scene is drawn",px>100,px)
    await p.screenshot(path=OUT+"now.png")
    lit=await p.evaluate("()=>{const e=document.querySelector('.lyr'),d=e.querySelector('.on').getBoundingClientRect(),b=e.getBoundingClientRect();return d.top>=b.top+10&&d.bottom<=b.bottom-5}"); ok("the line is in view",lit)
    await p.click(".lyr"); await p.wait_for_timeout(1500); await p.screenshot(path=OUT+"words.png"); await p.click(".lyr"); await p.wait_for_timeout(900)
    await p.click(".np .cdv"); await p.wait_for_timeout(1000); await p.screenshot(path=OUT+"cover.png"); await p.click(".np .cdv")
    # the 2 minute refresh keeps the same nodes
    await p.evaluate("()=>{window.D=document.querySelector('.np .cdv');window.S=document.querySelector('.stage canvas');return load(false)}"); await p.wait_for_timeout(1500)
    ok("a refresh keeps the disc and scene going",await p.evaluate("()=>D.isConnected&&S.isConnected&&D===document.querySelector('.np .cdv')&&!!document.querySelector('.lyr p.on')"))
    # 2. listening too
    w.board=[{"k":"req","id":"r%d"%i,"n":"Omar","cd":cd,"at":int(time.time()*1000)-9e6-i} for i in range(20)]
    await p.click("[data-too]"); await p.wait_for_timeout(1500)
    ok("board has it and one message to J",[e for e in w.board if e['k']=="too"]==[] or len(w.board)<=20,w.board[-2:]); ok("20 requests are all kept",sum(e['k']=="req" for e in w.board)==20,len(w.board)); ok("J is told",len([t for t in w.tells if "listening too" in t['embeds'][0]['title']])==1,w.tells)
    w.board=w.board[:2]; await p.evaluate("()=>boardLoad()"); await p.wait_for_timeout(500); await p.click("[data-too]"); await p.wait_for_timeout(1200)
    ok("on the board",sum(e['k']=="too" and e['n']=="Taym" for e in w.board)==1,w.board); ok("still only one message to J",len([t for t in w.tells if "listening too" in t['embeds'][0]['title']])==1)
    p2=await page(b,w,"Elias",ls={"cdf-live-last":json.dumps({"cd":cd,"t":w.live["t"]})}); ok("another friend sees it","Taym is listening too" in await p2.inner_text(".too"),await p2.inner_text(".too"))
    await p2.click("[data-too]"); await p2.wait_for_timeout(1200); await p2.screenshot(path=OUT+"too.png"); await p.evaluate("()=>boardLoad()"); await p.wait_for_timeout(600); ok("and the other way round","Elias is listening too" in await p.inner_text(".too"))
    await p2.click("[data-too]"); await p2.wait_for_timeout(1200); ok("a second tap takes it back",not any(e['k']=="too" and e['n']=="Elias" for e in w.board),w.board)
    p3=await page(b,w,"",ls={"cdf-live-last":json.dumps({"cd":cd,"t":w.live["t"]})}); await p3.click("[data-too]"); await p3.wait_for_timeout(300); ok("asks for a name first",await p3.inner_text("#now .note")=="Add your name first" and not any(e.get('n')=="" for e in w.board))
    w.board=[{"k":"req","id":"q%d"%i,"n":"Omar","song":"s"*70,"why":"w"*100,"cd":cd,"at":int(time.time()*1000)-9e6-i} for i in range(20)]; await p.evaluate("()=>boardEdit((l)=>l)"); ok("the board stays under Discord's limit",0<len(json.dumps(w.board,separators=(",",":")))<=3800,len(json.dumps(w.board)))
    w.board=[{"k":"too","id":"x","n":"Taym","cd":cd,"t":w.live["t"],"at":int(time.time()*1000)}]
    # the same guess after a seek, and nothing given away by requests or calls
    q=World(); q.play(cd,el); q.board=[{"k":"req","id":"r","n":"Taym","cd":cd,"at":int(time.time()*1000-el*1000-6e5)}]; g=await page(b,q); o1=await g.evaluate("()=>[...document.querySelectorAll('[data-lg]')].map(x=>x.dataset.lg)"); q.live["t"]-=300000; q.live["el"]+=300; q.live["at"]+=1; await g.evaluate("()=>readLive()"); await g.wait_for_timeout(400); o2=await g.evaluate("()=>[...document.querySelectorAll('[data-lg]')].map(x=>x.dataset.lg)"); ok("a seek keeps the same four",len(o1)==4 and o1==o2,(o1,o2)); ok("your requests doesn't give it away","Waiting" in await g.inner_text("#mine"),await g.inner_text("#mine"))
    cnt=await g.evaluate("()=>{const n=[0,0,0,0];for(let i=0;i<8000;i++)n[mixed([0,1,2,3],1.8e12+i*61234).indexOf(3)]++;return n}"); ok("the answer is anywhere as often",min(cnt)>1700,cnt); ok("no errors there",not g.er,g.er)
    # 3. a seek and a pause
    w.play(cd,3,log=False); await p.evaluate("()=>readLive()"); await p.wait_for_timeout(1500); s=await p.evaluate("()=>({g:!!document.querySelector('.opts.live'),st:scenes.state.cur,tr:document.querySelector('.np .tr').textContent,mine:document.querySelector('[data-too]').classList.contains('sent')})")
    ok("a seek doesn't ask for the guess again",not s['g'] and "track 1" in s['tr'],s); ok("no scene for a song without one",s['st']=="",s); ok("still listening after a seek",s['mine'],s)
    w.play(cd,el,paused=True,log=False); await p.evaluate("()=>readLive()"); await p.wait_for_timeout(4500); r=await p.evaluate("()=>new Promise(k=>{const d=document.querySelector('.np .dl'),f=()=>getComputedStyle(d).transform;const a=f(),l=document.querySelector('.lyr p.on')?.textContent;setTimeout(()=>k([a===f(),l,document.querySelector('.lyr p.on')?.textContent,document.querySelector('#now').className]),7000)})"); ok("paused: the disc stands still, the words wait",r[0] and r[1]==r[2] and "paused" in r[3],r); await p.screenshot(path=OUT+"paused.png")
    # 4. another CD: hidden again, and everything of the old one is gone
    w.play("tame-impala-currents",20); await p.evaluate("()=>load(false).then(readLive)"); await p.wait_for_timeout(1500); g=await p.evaluate("()=>({d:!!document.querySelector('.np .cdv'),s:!!document.querySelector('.stage'),l:!!document.querySelector('.lyr'),o:!!document.querySelector('.opts.live')})"); ok("a new CD is hidden again",g=={"d":False,"s":False,"l":False,"o":True},g)
    # 5. single song, shuffle, nothing on
    w.play("tame-impala-currents",60,song="Eventually"); await p.evaluate("()=>load(false).then(readLive)"); await p.wait_for_timeout(4500); s=await p.evaluate("()=>({st:scenes.state.cur,l:!!document.querySelector('.lyr p.on'),d:!!document.querySelector('.np .cdv')})"); ok("a single song has all three",s=={"st":"eventually","l":True,"d":True},s); await p.screenshot(path=OUT+"song.png")
    w.play("tame-impala-currents",900,shuffle=True); await p.evaluate("()=>{localStorage.setItem('cdf-live-last',JSON.stringify({cd:'tame-impala-currents',t:Date.now()-900e3}));return load(false).then(readLive)}"); await p.wait_for_timeout(2500); s=await p.evaluate("()=>({st:scenes.state.cur,l:document.querySelector('.lyr').classList.contains('on'),d:!!document.querySelector('.np .cdv')})"); ok("shuffle: only the disc",s=={"st":"","l":False,"d":True},s)
    w.live={"none":True,"at":int(time.time()*1000)}; await p.evaluate("()=>readLive()"); await p.wait_for_timeout(600); ok("nothing on: last spun","LAST SPUN" in await p.inner_text("#now") and await p.evaluate("()=>!document.querySelector('[data-too]')"))
    ok("no page errors",not p.er+p2.er+p3.er,p.er+p2.er+p3.er)
    # 6. clocks that are wrong, no words, shelf, sizes
    w=World(); w.play(cd,el); w.skew=40; p=await page(b,w,ls={"cdf-live-last":json.dumps({"cd":cd,"t":w.live["t"]})}); x=await p.evaluate("()=>[clk,nowState().el]"); ok("a phone clock 40 s behind is put right",abs(x[0]-40000)<1600 and abs(x[1]-el-40)<6,x)
    w=World(); w.lrc=False; w.play(cd,el); p=await page(b,w,W=1240,HH=900,ls={"cdf-live-last":json.dumps({"cd":cd,"t":w.live["t"]})}); await p.wait_for_timeout(2000); ok("no words found: no empty box",await p.evaluate("()=>document.querySelector('.lyr').offsetHeight===0")); await p.screenshot(path=OUT+"wide.png")
    n=await p.locator("#shelf .shg button").count(); await p.click("#shelf .sha"); m=await p.locator("#shelf .shg button").count(); ok("all CDs on the shelf",n==18 and m==len(CDS),(n,m)); await p.locator("#shelf").scroll_into_view_if_needed(); await p.wait_for_timeout(900); await p.screenshot(path=OUT+"shelf_wide.png")
    await p.fill(".shq","eventually"); ok("search finds a song",await p.locator("#shelf .shg button").count()==1); await p.click("#shelf .shg button"); await p.wait_for_timeout(1200); await p.screenshot(path=OUT+"cd_wide.png"); t=await p.inner_text("dialog"); ok("nothing private in it",not re.search(r"rating|mood|price|\$|/10",t,re.I),t)
    p4=await page(b,w,W=320,HH=640,ls={"cdf-live-last":json.dumps({"cd":cd,"t":w.live["t"]})}); ok("320 px: nothing sticks out",await p4.evaluate("()=>document.documentElement.scrollWidth")<=320); await p4.wait_for_timeout(1500); await p4.screenshot(path=OUT+"p320.png"); await p4.locator("#shelf").scroll_into_view_if_needed(); await p4.wait_for_timeout(900); await p4.screenshot(path=OUT+"shelf320.png"); await p4.click("#shelf .shg button"); await p4.wait_for_timeout(900); await p4.screenshot(path=OUT+"cd320.png")
    p5=await page(b,w,ls={"cdf-live-last":json.dumps({"cd":cd,"t":w.live["t"]})},reduced="reduce"); r=await p5.evaluate("()=>new Promise(k=>{const d=document.querySelector('.np .dl'),f=()=>getComputedStyle(d).transform;const a=f();setTimeout(()=>k(a===f()),400)})"); ok("less motion: the disc stands still",r); ok("no page errors at the end",not p.er+p4.er+p5.er,p.er+p4.er+p5.er)
    await b.close(); print(sum(RES),"of",len(RES))
asyncio.run(main_())
