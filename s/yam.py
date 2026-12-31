# every key of the Yamaha player, and what it writes to the log. Usage: SITE=<folder> python3 yam.py
import asyncio,os,sys,json,urllib.parse,datetime
from playwright.async_api import async_playwright
R=os.environ.get('SITE','/home/claude/m4v9t2kq7x').rstrip('/'); A='radiohead-in-rainbows'; ok=bad=0
def chk(n,c,x=''):
    global ok,bad
    ok+=bool(c); bad+=not c; print('ok  ' if c else 'FAIL',n,x if not c else '',flush=True)
async def new(b,yam='1',**k):
    c=await b.new_context(viewport={'width':390,'height':844},timezone_id='Asia/Damascus',service_workers='block',has_touch=True,**k)
    await c.add_init_script("localStorage.setItem('cdlog-tour-last','99999999999999');if(localStorage.getItem('cdlog-yamaha')===null)localStorage.setItem('cdlog-yamaha','%s')"%yam)
    pg=await c.new_page(); pg.er=[]; pg.sent=[]; pg.on('pageerror',lambda e:pg.er.append(str(e))); pg.on('console',lambda m:pg.er.append(m.text) if m.type=='error' and 'yamaha' in m.text else None)
    async def rt(r):
        u=r.request.url; p=urllib.parse.unquote(urllib.parse.urlparse(u).path)
        if r.request.method not in('GET','HEAD'):
            d=r.request.post_data or ''; pg.sent.append((r.request.method,'job' if 'qstash' in u else 'live' if 'now:' in d else 'log')); return await r.fulfill(status=200,content_type='application/json',body='{"id":"%d","messageId":"m%d","embeds":[{"title":"x","fields":[]}]}'%(len(pg.sent),len(pg.sent)))
        if u.startswith('http://localhost'):
            if p.endswith('plays.json'): return await r.fulfill(status=200,content_type='application/json',body='{"messages":[]}')
            if os.path.isfile(R+p): return await r.fulfill(path=R+p)
            return await r.fulfill(status=404,body='')
        if 'discord.com' in u and '/messages/' in u: return await r.fulfill(status=200,content_type='application/json',body='{"id":"1","embeds":[{"title":"x","fields":[]}]}')
        await r.abort()
    await pg.route('**/*',rt); await pg.clock.install(time=datetime.datetime.fromisoformat('2026-12-27T19:00:00+03:00'))
    await pg.goto('http://localhost/index.html'); await pg.wait_for_timeout(1200); await pg.clock.run_for(3000)
    await pg.evaluate("()=>{showSheet=((o)=>function(id,...a){return id==='quizSheet'?undefined:o.call(this,id,...a)})(showSheet);hideSheet();window.nT=0;const l=addPlay;addPlay=function(...a){nT++;return l.apply(this,a)}}"); await pg.clock.run_for(600); return pg
async def go(pg,ms): await pg.clock.run_for(ms); await pg.wait_for_timeout(60)
async def st(pg): return await pg.evaluate("()=>{const n=nowPlaying();const c=n&&byId[n.p.cd];return {n:plays.length,np:n?{id:n.p.id,el:Math.round(n.el),p:!!n.paused,kind:n.p.kind,i:trackAt(c,n.p,n.el).i,cd:n.p.cd,disc:n.p.disc||0,song:n.p.song}:null,trk:$('yTrk').textContent,rate:$('yRateK').textContent,mood:$('yMoodK').textContent,sheet:openSheet&&openSheet.id,q:Q.items.map(i=>!!i.pid)}}")
logs=lambda pg:[x for x in pg.sent if x[1]=='log']
start="([id,s])=>{addPlay(byId[id],Date.now()-s*1000);drawNP();openPlayer()}"
async def album(b):
    pg=await new(b); await pg.evaluate(start,[A,600]); await go(pg,2500); s=await st(pg); chk('shows the track',s['np']['i']==2 and s['trk']=='Nude',s); n=s['n']
    async def tap(i,ms=300): await pg.click('#'+i); await go(pg,ms)
    pg.sent.clear(); await tap('yPlay',1500); s=await st(pg); chk('pause',s['np'] and s['np']['p'] and s['n']==n,s); e=s['np']['el']
    await go(pg,20000); s=await st(pg); chk('stays paused',s['np']['p'] and s['np']['el']==e,s)
    await tap('yPlay',1500); s=await st(pg); chk('resume',not s['np']['p'] and abs(s['np']['el']-e)<=3 and s['n']==n,s)
    pg.sent.clear(); 
    for _ in range(3): await tap('yNext',150)
    s=await st(pg); chk('three presses wait, chosen track shown',s['np']['i']==2 and s['trk']!='Nude' and not pg.sent,(s,pg.sent)); await go(pg,2500); s=await st(pg); chk('three presses: three tracks on, no new play',s['np']['i']==5 and s['n']==n,s); one=len(logs(pg))
    pg.sent.clear(); await tap('yNext',2500); chk('three presses write no more than one press',one==len(logs(pg)),(one,pg.sent)); s=await st(pg); chk('one press',s['np']['i']==6,s)
    await tap('yPrev',2500); s=await st(pg); chk('back',s['np']['i'] in(5,6),s)
    await go(pg,20000); i=(await st(pg))['np']['i']; await tap('yPrev',2500); s=await st(pg); chk('back after 20 s restarts the track',s['np']['i']==i and s['n']==n,s)
    await go(pg,9000); s=await st(pg); e=s['np']['el']; pg.sent.clear(); await pg.dispatch_event('#yNext','pointerdown',{'button':0}); await go(pg,3400); chk('nothing sent while held',not pg.sent,pg.sent); await pg.dispatch_event('#yNext','pointerup'); await pg.dispatch_event('#yNext','click'); await go(pg,2000); s=await st(pg); chk('held: searches on',30<s['np']['el']-e<60 and s['n']==n,(e,s))
    e=s['np']['el']; await pg.dispatch_event('#yPrev','pointerdown',{'button':0}); await go(pg,1500); await pg.dispatch_event('#yPrev','pointercancel'); await go(pg,1000); s=await st(pg); chk('search called off: nothing changes',abs(s['np']['el']-e-2.5)<=2,(e,s))
    bx=await pg.locator('#yGlass svg').bounding_box(); X=lambda x,y:(bx['x']+x/428*bx['width'],bx['y']+y/112*bx['height'])
    await pg.mouse.move(*X(330+20*3,14)); await pg.mouse.down(); await go(pg,200); await pg.mouse.up(); await go(pg,2500); s=await st(pg); chk('number 4 tapped: track 4',s['np']['i']==3 and s['n']==n,s)
    await pg.mouse.move(*X(330,14)); await pg.mouse.down(); await pg.mouse.move(*X(330,-90)); await pg.mouse.up(); await go(pg,2500); s=await st(pg); chk('let go outside: nothing',s['np']['i']==3,s)
    e=s['np']['el']; pg.sent.clear(); await pg.mouse.move(*X(60,80)); await pg.mouse.down(); await pg.mouse.move(*X(110,80)); await go(pg,300); await pg.mouse.move(*X(160,80)); await go(pg,200); chk('nothing sent while sliding',not pg.sent,pg.sent); await pg.mouse.up(); await go(pg,2000); s=await st(pg); chk('slide moves the time, same track',s['np']['el']-e>30 and s['np']['i']==3 and s['n']==n,(e,s))
    pg.sent.clear(); e=s['np']['el']
    for i in ('yMode','yRep','yRep','yDim','yPower','yPower','yRnd'): await tap(i)
    for _ in range(7): await tap('yTime',400)
    for d in range(1,6): await pg.click('#yam [data-d="%d"]'%(d-1)); await go(pg,200)
    s=await st(pg); chk('lights, text, dimmer, power, random, disc keys: nothing sent',not pg.sent and s['n']==n and abs(s['np']['el']-e)<25,(pg.sent,s))
    pg.sent.clear(); [await tap('yMood',200) for _ in range(2)]; m=await pg.evaluate("$('yMoodK').textContent"); chk('mood waits',not pg.sent); await go(pg,3000); chk('mood saved once',await pg.evaluate("plays[0].mood")==m and len(logs(pg))==1,(m,pg.sent))
    k=await pg.evaluate("MOODS.length"); [await tap('yMood',150) for _ in range(k-1)]; await go(pg,2500); chk('mood taken off',not await pg.evaluate("plays[0].mood||''"),await pg.evaluate("plays[0].mood"))
    await tap('yRate',800); chk('rate opens the dial',await pg.evaluate("$('plSheet').classList.contains('rating')")); await tap('yRate',800)
    for k2 in ('yEject','yXch'):
        await tap(k2,1500); s=await st(pg); chk(k2+' opens the queue, CD goes on',s['sheet']!='plSheet' and s['sheet'] and s['np'] and not s['np']['p'],s); await pg.evaluate("openPlayer()"); await go(pg,1200)
    pg.sent.clear(); await tap('yStop',400); s=await st(pg); chk('one press on stop only asks',s['np'] and not pg.sent,s); await tap('yStop',4000); s=await st(pg); chk('second press stops, same play',not s['np'] and s['n']==n,s)
    chk('no more than one play in all',await pg.evaluate("nT")==1); chk('no errors',not pg.er,pg.er); await pg.context.close()
async def song(b):
    pg=await new(b); await pg.evaluate("(id)=>{logTrack(byId[id],1);openPlayer()}",A); await go(pg,3000); s=await st(pg); n=s['n']; chk('song: shown',s['np']['kind']=='song',s)
    for _ in range(3): await pg.click('#yNext'); await go(pg,120)
    await go(pg,4500); s=await st(pg); chk('song: three presses log one song',s['n']<=n+1 and s['np']['i']==4,s); chk('song: no errors',not pg.er,pg.er); await pg.context.close()
async def queue(b):
    pg=await new(b); await pg.evaluate("()=>{qReload();Q.items=[];qCommit();['radiohead-in-rainbows',CDS[3].id,CDS[8].id].forEach(i=>qAdd(i));qStart();openPlayer()}"); await go(pg,4000); s=await st(pg); chk('queue: first on',s['q']==[True,False,False],s); n=s['n']
    t=lambda d:pg.click('#yam [data-d="%d"]'%d)
    await t(2); await go(pg,300); await t(2); await go(pg,1500); chk('queue: a later disc is not started',(await st(pg))['n']==n)
    await t(1); await go(pg,500); chk('queue: first press only shows it',(await st(pg))['n']==n); await go(pg,5000); await t(1); await go(pg,500); chk('queue: a late second press only shows it',(await st(pg))['n']==n); await t(1); await go(pg,3000); s=await st(pg); chk('queue: second press starts it, once',s['q'][:2]==[True,False] and s['n']==n+1 and s['np']['cd']!=A,s)
    await pg.click('#yPlay'); await go(pg,1500); s=await st(pg); chk('queue: pause',s['np']['p'],s); await go(pg,600000*7); s=await st(pg); chk('queue: nothing runs on while paused',s['np'] and s['np']['p'] and s['n']==n+1,s); await pg.click('#yPlay'); await go(pg,1500); chk('queue: resume',not (await st(pg))['np']['p']); chk('queue: no errors',not pg.er,pg.er); await pg.context.close()
async def sets(b):
    for d in (0,1,2):
        pg=await new(b); await pg.evaluate("(d)=>{const c=CDS.find(isSet);const p=addPlay(c,Date.now()-300000,undefined,d||undefined);window.C=c;drawNP();openPlayer()}",d); await go(pg,2500)
        r=await pg.evaluate("()=>{const n=nowPlaying();return [n.p.disc||0,n.p.disc===undefined,C.d1,C.tr.length]}"); s=await st(pg)
        for _ in range(60): await pg.click('#yNext'); await pg.clock.run_for(40)
        await go(pg,2500); s2=await st(pg); last=r[2]-1 if r[0]==1 else r[3]-1; chk('2-CD set, disc %d: stays on it'%r[0],s2['np'] and s2['np']['i']==last and s2['n']==1,(r,s,s2)); chk('2-CD set: no errors',not pg.er,pg.er); await pg.context.close()
async def switch(b):
    pg=await new(b,'0'); await pg.evaluate(start,[A,600]); await go(pg,2500); vis="()=>['plBar','plBtns','plTracks','plInfo','yam'].map(i=>!!$(i).offsetParent)"; chk('off: the normal player',await pg.evaluate(vis)==[True]*4+[False],await pg.evaluate(vis))
    pg.sent.clear(); await pg.evaluate("$('mYam').click()"); await go(pg,500); chk('on: Yamaha',await pg.evaluate(vis)==[False]*4+[True],await pg.evaluate(vis)); await pg.evaluate("$('mYam').click()"); await go(pg,800); chk('off again, nothing sent',await pg.evaluate(vis)==[True]*4+[False] and not pg.sent)
    chk('off again: track list there',await pg.evaluate("$('plTracks').children.length>0")); await pg.evaluate("$('mYam').click()"); await pg.reload(); await pg.wait_for_timeout(800); chk('kept after a reload',await pg.evaluate("$('plSheet').classList.contains('yam')")); chk('switch: no errors',not pg.er,pg.er); await pg.context.close()
async def rate(b):
    for y in '01':
        pg=await new(b,y); body=[]; pg.on('request',lambda r:body.append(r.post_data or '') if r.method=='PATCH' and 'Ratings' in (r.post_data or '') else None)
        await pg.evaluate(start,[A,600]); await go(pg,40000); await pg.evaluate("()=>jumpTo(nowPlaying().p,byId['radiohead-in-rainbows'],2)"); await go(pg,2500); key='#yRate' if y=='1' else '#plRate'
        await pg.click(key); await go(pg,1200); x=await pg.locator('#plRt .rtw').bounding_box(); await pg.mouse.click(x['x']+12+(x['width']-24)*7/9,x['y']+24); await go(pg,5000); s=await st(pg)
        r=await pg.evaluate("[rateTxt(ratesOf(plays[0].id)),$('plRate').textContent,$('yRateK').textContent,document.querySelectorAll('.rtfly').length,$('plSheet').classList.contains('rating'),plays.length]")
        chk('Yamaha %s: rating saved on its track, key shows it, dial folds away'%y,r[0]=='3:8' and '8' in r[1] and (y=='0' or r[2]==r[1]) and r[3:]==[0,False,1] and any('3:8' in t for t in body),(r,body[:1])); chk('no errors',not pg.er,pg.er); await pg.context.close()
async def stopend(b):   # stopped shortly before its end: no ending is shown. Left alone: one is
    for y in '01':
        for stop in (1,0):
            pg=await new(b,y); await pg.evaluate("(id)=>{addPlay(byId[id],Date.now()-(byId[id].sec-60)*1000);drawNP();openPlayer()}",A); await go(pg,45000)
            if stop:
                for _ in (1,2): await pg.click('#yStop' if y=='1' else '#plStop'); await go(pg,500)
            await go(pg,3000); s=await st(pg); await go(pg,20000); r=await pg.evaluate("[localStorage.getItem('cdlog-endings'),!!plays[0].stopped,plays.length,document.querySelectorAll('.dfly,.dcar,.ecase').length]")
            chk('Yamaha %s, %s'%(y,'stop near the end: no ending' if stop else 'played out: an ending, still one play'),(r[0] is None and r[1] and not s['np'] if stop else r[0]=='ebca' and not r[1]) and r[2]==1,(r,s)); chk('no errors',not pg.er,pg.er); await pg.context.close()
async def main():
  async with async_playwright() as p:
    only=sys.argv[1:]; b=await p.chromium.launch(executable_path='/opt/pw-browsers/chromium_headless_shell',args=['--no-sandbox'])
    for f in await asyncio.gather(*[f(b) for f in (album,song,queue,sets,switch,stopend,rate) if not only or f.__name__ in only],return_exceptions=True):
        if f: chk('crashed',False,repr(f)[:900])
    print(ok,'ok',bad,'failed')
asyncio.run(main())
