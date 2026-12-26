import asyncio,sys; sys.path.insert(0,'/home/claude/agents/rate/tests')
from lib import *
import sys,re
bad=0
def ck(n,ok,info=''):
    global bad
    if not ok: bad+=1
    print(('PASS ' if ok else 'FAIL ')+n+('' if ok else '  '+str(info)[:400]),flush=True)
async def slide(g,v,kind='mouse'):
    x=await g.locator('.rtw').bounding_box(); await g.mouse.click(x['x']+12+(x['width']-24)*(v-1)/9,x['y']+24)
async def rate(g,v,wait=900): 
    if await g.evaluate("rt.host")!='pl': await g.click('#plRate'); await g.wait_for_timeout(300)
    await slide(g,v); await g.wait_for_timeout(wait)
R=lambda d,i=-1:d.fields(sorted(d.m)[i]).get('Ratings')
async def until(f):
    for _ in range(80):
        if f(): return True
        await asyncio.sleep(.1)
    return False
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    d=Disc(); g=await device(b,d); pid=await g.evaluate(PLAY,['tame-impala-currents',600,None]); await g.evaluate('openPlayer()'); await g.wait_for_timeout(900)
    ck('hidden until pressed',await g.evaluate("$('plRt').hidden && !$('plRate').hidden && $('plRate').textContent==='Rate'"))
    y0=await g.evaluate("$('plStop').getBoundingClientRect().top"); await g.click('#plRate'); await g.wait_for_timeout(1100)
    ck('buttons do not move',abs(await g.evaluate("$('plStop').getBoundingClientRect().top")-y0)<.6)
    ck('default 5, nothing saved',await g.evaluate("rtIn.value==='5' && rk.x===4 && rk.n===5 && !rk.raf && rtX.disabled"))
    await g.wait_for_timeout(1500); ck('untouched: no edit',not [l for l in d.log if l[0]=='PATCH'])
    ck('far from seek',await g.evaluate("$('plRt').getBoundingClientRect().top-$('plSeek').getBoundingClientRect().bottom>200"))
    # lock: track changes while open (seek forward behind its back)
    await g.evaluate("()=>{const p=plays[0];p.t-=5*60e3;drawPlayer();drawPlayer()}"); await g.wait_for_timeout(1100)
    ck('locked on song',await g.evaluate("infoNow().i===3 && document.querySelector('#plInfo .rtnm').textContent==='The Moment'"),await g.evaluate("infoNow().i"))
    await slide(g,8); await g.wait_for_timeout(1500); ck('saved to the locked track',await until(lambda: R(d)=='3:8'),R(d)); ck('springs at rest on 8',await g.evaluate("rk.x===7&&rk.n===8&&rk.s===1&&!rk.raf"),await g.evaluate("rk")); ck('button shows it',await g.inner_text('#plRate')=='8')
    ck('other fields kept',set(d.fields(sorted(d.m)[0]))=={'Length','Genre','Released','Ratings'})
    await g.wait_for_timeout(2300); ck('nothing left flying',await g.evaluate("!document.querySelector('.rtfly')&&!document.querySelector('.rtb.fly')")); ck('folds away',await g.evaluate("$('plRt').hidden && !$('plSheet').classList.contains('rating')")); ck('new track: Rate',await g.inner_text('#plRate')=='Rate')
    await rate(g,10,1200); ck('second song added',await until(lambda: R(d)=='3:8 · 4:10'),R(d)); await slide(g,7); await g.wait_for_timeout(1200); ck('overwrite',await until(lambda: R(d)=='3:8 · 4:7'),R(d))
    await g.click('#plRate'); await g.wait_for_timeout(400); ck('press again hides',await g.evaluate("$('plRt').hidden"))
    await g.click('#plRate'); await g.wait_for_timeout(300); ck('opens at its value',await g.evaluate("rtIn.value")=='7')
    await g.click('.rtx'); await g.wait_for_timeout(1500); ck('cleared',await until(lambda: R(d)=='3:8') and await g.inner_text('#plRate')=='Rate',R(d))
    # drag across, one save
    n=len([l for l in d.log if l[0]=='PATCH']); await g.click('#plRate'); await g.wait_for_timeout(300); x=await g.locator('.rtw').bounding_box()
    await g.mouse.move(x['x']+15,x['y']+24); await g.mouse.down()
    for k in range(12): await g.mouse.move(x['x']+15+k*(x['width']-30)/11,x['y']+24); await g.wait_for_timeout(60)
    await g.wait_for_timeout(1200); ck('not saved before release',await until(lambda: R(d)=='3:8')); await g.mouse.up(); await g.wait_for_timeout(1300); ck('drag saved once at 10',await until(lambda: R(d)=='3:8 · 4:10' and len([l for l in d.log if l[0]=='PATCH'])==n+1),R(d))
    # close while the save is waiting
    await slide(g,6); await g.evaluate("hideSheet()"); await g.wait_for_timeout(900); ck('closing keeps the score',await until(lambda: R(d)=='3:8 · 4:6'),R(d))
    # keyboard
    await g.evaluate('openPlayer()'); await g.wait_for_timeout(500); await g.click('#plRate'); await g.focus('.rtw input'); [await g.keyboard.press('ArrowRight') for _ in range(5)]; ck('arrow steps .25',await g.evaluate("rtIn.value")=='7.25',await g.evaluate("rtIn.value")); [await g.keyboard.press('ArrowRight') for _ in range(3)]; await g.wait_for_timeout(1300); ck('keyboard',await until(lambda: R(d)=='3:8 · 4:8'),R(d))
    # pause, resume, seek, jump, time edit, stop
    await g.wait_for_timeout(2500); await g.click('#plPause'); await g.wait_for_timeout(900); f=d.fields(sorted(d.m)[0]); ck('pause keeps',f.get('Ratings')=='3:8 · 4:8' and 'Paused' in f,f)
    await rate(g,9,0); await g.wait_for_timeout(1300); f=d.fields(sorted(d.m)[0]); ck('rating while paused keeps Paused',f.get('Ratings')=='3:8 · 4:9' and 'Paused' in f,f); await g.click('#plPause'); await g.wait_for_timeout(900); ck('resume keeps',await until(lambda: R(d)=='3:8 · 4:9'))
    await g.evaluate("seekTo(nowPlaying().p,1500)"); await g.wait_for_timeout(700); ck('seek keeps',await until(lambda: R(d)=='3:8 · 4:9')); await g.evaluate("jumpTo(nowPlaying().p,byId['tame-impala-currents'],6)"); await g.wait_for_timeout(700); ck('jump keeps',await until(lambda: R(d)=='3:8 · 4:9'))
    d.lat=.25; await g.evaluate("()=>{ rateSave(plays[0].id,7,5); togglePause(); }"); await g.wait_for_timeout(2500); d.lat=0; f=d.fields(sorted(d.m)[0]); ck('rate + pause at the same moment',f.get('Ratings')=='3:8 · 4:9 · 7:5' and 'paused since' in f['Paused'],f); await g.evaluate('togglePause()'); await g.wait_for_timeout(700)
    # history opened from an old copy, then rated, then time edited
    old=json.loads(json.dumps(d.plays())); old['messages'][0]['embeds'][0]['fields']=[x for x in old['messages'][0]['embeds'][0]['fields'] if x['name']!='Ratings']; d.frozen=old
    await g.evaluate('hideSheet()'); await g.evaluate('openToday()'); await g.wait_for_timeout(900); await g.click('[aria-label="Change the time"]'); await g.click('text=Save time'); await g.wait_for_timeout(800); ck('time edit keeps',await until(lambda: R(d)=='3:8 · 4:9 · 7:5'),R(d)); d.frozen=None
    await g.evaluate("()=>{const p=plays[0];p.t=Date.now()-1500e3;saveLog();hideSheet();openPlayer()}"); await g.wait_for_timeout(600); d.lat=.2; await g.evaluate("()=>{ rateSave(plays[0].id,1,4); }"); await g.evaluate('stopPlay()'); await g.wait_for_timeout(1500); d.lat=0; f=d.fields(sorted(d.m)[0]); ck('stop keeps',f.get('Ratings')=='1:4 · 3:8 · 4:9 · 7:5' and 'Stopped' in f and 'Full length' in f,f)
    await g.reload(); await g.wait_for_timeout(1600); ck('after reload',await g.evaluate("rateTxt(ratesOf('%s'))"%pid)=='1:4 · 3:8 · 4:9 · 7:5')
    await g.context.close()
    # two devices
    d=Disc(); a=await device(b,d); l=await device(b,d,1280,800); pid=await a.evaluate(PLAY,['tame-impala-currents',600,None]); await a.wait_for_timeout(800); await l.evaluate('refreshSyncedLast()'); await l.wait_for_timeout(500)
    for g in(a,l): await g.evaluate('openPlayer()')
    await a.wait_for_timeout(600); d.lat=.3; await asyncio.gather(a.evaluate("rateSave('%s',3,8)"%pid),l.evaluate("rateSave('%s',5,2)"%pid)); await a.wait_for_timeout(7500); ck('two devices in the same instant merge',await until(lambda: R(d)=='3:8 · 5:2'),R(d)); d.lat=0
    await a.evaluate('refreshSyncedLast()'); await a.wait_for_timeout(400); ck('phone sees the laptop score',await a.evaluate("rateTxt(ratesOf('%s'))"%pid)=='3:8 · 5:2')
    await rate(l,6,0); await l.wait_for_timeout(1300); ck('laptop rates phone play',await until(lambda: R(d)=='3:6 · 5:2'),R(d))
    await a.evaluate('refreshSyncedLast()'); await a.wait_for_timeout(300); st=await a.evaluate("[rateTxt(ratesOf('%s')),store.get(RATEOK)]"%pid); print('   phone view right after another device overwrote:',st)
    await a.evaluate("()=>{const o=readJ(RATEOK,{});for(const p in o)for(const k in o[p].at)o[p].at[k]-=90000;store.set(RATEOK,JSON.stringify(o))}"); await a.evaluate('refreshSyncedLast()'); await a.wait_for_timeout(400); ck('and a minute later it follows',await a.evaluate("rateTxt(ratesOf('%s'))"%pid)=='3:6 · 5:2')
    # offline
    d.down=True; await rate(a,9,1500); ck('offline: kept here',R(d)=='3:6 · 5:2' and await a.inner_text('#plRate')=='9'); await a.reload(); await a.wait_for_timeout(1500); ck('offline reload keeps it',await a.evaluate("ratesOf('%s')[3]"%pid)==9)
    d.down=False; await a.evaluate("window.dispatchEvent(new Event('online'))"); await a.wait_for_timeout(1000); ck('back online: written',await until(lambda: R(d)=='3:9 · 5:2'),R(d)); ck('queue empty',await a.evaluate("store.get(RATEQ)")=='{}')
    d.s429=1; await a.evaluate("rateSave('%s',3,4)"%pid); await a.wait_for_timeout(2600); ck('429 retried',await until(lambda: R(d)=='3:4 · 5:2'),R(d)); await a.context.close(); await l.context.close()
    # play logged offline and rated before it was posted; and rated while the post is on its way
    d=Disc(); d.down=True; g=await device(b,d); await g.evaluate(PLAY,['tame-impala-currents',100,None]); await g.evaluate("rateSave(plays[0].id,1,7)"); await g.wait_for_timeout(400); d.down=False; d.lat=.5; await g.evaluate("()=>{flush()}"); await g.wait_for_timeout(150); await g.evaluate("rateSave(plays[0].id,2,3)"); await g.wait_for_timeout(4000); d.lat=0; ck('rated before and during posting',await until(lambda: R(d)=='1:7 · 2:3' and len(d.m)==1),R(d))
    # undo drops it
    await g.evaluate("()=>{d1=plays[0].id;rateSave(d1,2,9);removePlay(d1)}"); await g.wait_for_timeout(1200); ck('undo leaves nothing behind',len(d.m)==0 and await g.evaluate("store.get(RATEQ)")=='{}'); await g.context.close()
    # shuffle
    d=Disc(); g=await device(b,d); await g.evaluate("()=>{const c=byId['tame-impala-currents'];addPlay(c,Date.now()-6e5,{sh:'shuffled'});openPlayer()}"); await g.wait_for_timeout(700); ck('shuffle: no button',await g.evaluate("$('plRate').hidden")); await g.context.close()
    # single songs, then the full album
    d=Disc(); g=await device(b,d); await g.evaluate(PLAY,['tame-impala-currents',0,2]); await g.evaluate('openPlayer()'); await g.wait_for_timeout(700); await rate(g,8,1200); ck('single song',await until(lambda: R(d)=='3:8' and '🎶' in list(d.m.values())[0]['embeds'][0]['title']),R(d)); await g.screenshot(path='/tmp/song.png')
    ck('song sheet tidy',await g.evaluate("$('plRt').getBoundingClientRect().bottom<=$('plFull').getBoundingClientRect().top"))
    await g.wait_for_timeout(2300); await g.click('#plFull'); await g.click('#plFull'); await g.wait_for_timeout(3000); ck('full album takes the scores along',len(d.m)==1 and '💿' in list(d.m.values())[0]['embeds'][0]['title'] and R(d)=='3:8',[R(d),len(d.m)]); await g.context.close()
    # biggest CD, all tracks
    d=Disc(); g=await device(b,d); n=await g.evaluate("()=>{const c=CDS.slice().sort((a,b)=>b.tr.length-a.tr.length)[0];addPlay(c,Date.now()-60e3);for(let i=1;i<=c.tr.length;i++)rateSave(plays[0].id,i,8.25);return c.tr.length}"); await g.wait_for_timeout(2500); v=R(d); ck('%d-track CD fits'%n,len(v)<1024 and v.count(':')==n,len(v)); await g.context.close()
    # lyrics sheet: another song, and a CD that isn't on
    now=time.time(); d=Disc(); d.extra=[]; ex=msg(77,'Currents','Tame Impala',3071,now-9*86400); d.m['77']=ex; g=await device(b,d,320,568); c='tame-impala-currents'
    await g.evaluate("openInfo(byId['%s'],0,'lyrics',false)"%c); await g.wait_for_timeout(700); ck('lyrics: button for a CD played before',not await g.evaluate("$('inRate').hidden")); await g.click('#inNext'); await g.click('#inRate'); await g.wait_for_timeout(300); await slide(g,9); await g.wait_for_timeout(1300); ck('lands on its last play',d.fields('77').get('Ratings')=='2:9',d.fields('77'))
    await g.click('#inNext'); ck('stepping closes it',await g.evaluate("rt.host===null && $('inRt').hidden && $('inRate').textContent==='Rate'")); await g.click('#inPrev'); ck('and shows the score again',await g.inner_text('#inRate')=='9'); await g.click('#inTabAlbum'); ck('album tab: none',await g.evaluate("$('inRate').hidden"))
    await g.evaluate("openInfo(CDS.find(c=>c.id!=='%s'),0,'lyrics',false)"%c); await g.wait_for_timeout(300); ck('never played: none',await g.evaluate("$('inRate').hidden")); await g.context.close()
    # previous score is the start for a new play
    g=await device(b,d); await g.evaluate(PLAY,[c,480,None]); await g.evaluate('openPlayer()'); await g.wait_for_timeout(500); await g.click('#plRate'); ck('starts at the last score, unsaved',await g.evaluate("infoNow().i===1&&rtIn.value==='9'&&rtX.disabled"),await g.evaluate("[infoNow().i,rtIn.value]")); await g.context.close()
    # touch: vertical swipe over the slider is a scroll
    d=Disc(); g=await device(b,d,390,700,touch=True); await g.evaluate(PLAY,[c,600,None]); await g.evaluate('openPlayer()'); await g.wait_for_timeout(700); await g.tap('#plRate'); await g.wait_for_timeout(700); x=await g.locator('.rtw').bounding_box(); s=await g.context.new_cdp_session(g); X=x['x']+x['width']*.8; Y=x['y']+24
    await s.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':X,'y':Y}]})
    for k in range(1,9): await s.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':X,'y':Y+k*12}]}); await g.wait_for_timeout(16)
    await s.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]}); await g.wait_for_timeout(900); ck('swipe down over it does not rate',R(d) is None and await g.evaluate("rt.host")=='pl',R(d))
    await g.locator('.rtw').scroll_into_view_if_needed(); x=await g.locator('.rtw').bounding_box(); await g.touchscreen.tap(x['x']+12+(x['width']-24)*3/9,x['y']+24); await g.wait_for_timeout(1300); ck('finger tap rates',await until(lambda: R(d)=='3:4'),R(d)); await g.context.close()
    # reduced motion, and quick open/close/open while folding
    d=Disc(); g=await device(b,d,rm=True); await g.evaluate(PLAY,[c,600,None]); await g.evaluate('openPlayer()'); await g.wait_for_timeout(500); await g.click('#plRate'); await slide(g,3); ck('reduced motion: at once',await g.evaluate("rk.x===2&&rk.n===3&&!rk.raf")); await g.wait_for_timeout(3200); ck('reduced motion: folds, saved',R(d)=='3:3' and await g.evaluate("$('plRt').hidden")); await g.context.close()
    d=Disc(); g=await device(b,d,390,700); await g.evaluate(PLAY,[c,600,None]); await g.evaluate('openPlayer()'); await g.wait_for_timeout(900)
    await rate(g,6,800); await g.evaluate("()=>{const b=$('plRate');b.click();b.click();setTimeout(()=>b.click(),90);setTimeout(()=>b.click(),150);setTimeout(()=>b.click(),320)}"); await g.wait_for_timeout(1500); st=await g.evaluate("[rt.host,$('plRt').hidden,$('plSheet').className,document.querySelectorAll('.rtfly,.fly').length]"); ck('mashing the button stays consistent',(st[0]=='pl')==(not st[1]) and ('rating' in st[2].split())==(st[0]=='pl') and st[3]==0,st)
    if st[0]: await g.click('#plRate')
    await g.wait_for_timeout(1300); ck('scroll comes back',await g.evaluate("document.querySelector('.plw').scrollTop")<2,await g.evaluate("document.querySelector('.plw').scrollTop"))
    await g.click('#plRate'); await g.evaluate("$('plRate').click()"); await g.evaluate("$('plLy').click()"); await g.wait_for_timeout(500); await g.click('#inRate'); await g.wait_for_timeout(500); ck('fold then lyrics slider',await g.evaluate("!$('plSheet').classList.contains('rating')&&$('plRt').hidden&&!$('inRt').hidden&&rtEl.parentNode===$('inRt')")); await g.context.close()
    # ---- steps of .25
    d=Disc(); g=await device(b,d,390,844); pid=await g.evaluate(PLAY,[c,600,None]); await g.evaluate('openPlayer()'); await g.wait_for_timeout(700); await rate(g,8.25,1300)
    ck('8.25 saved and posted',await until(lambda: R(d)=='3:8.25') and await g.inner_text('#plRate')=='8.25',R(d)); ck('input value 8.25',await g.evaluate("rtIn.value==='8.25'&&rk.x===7.25&&rk.n===8.25"),await g.evaluate("[rtIn.value,rk]"))
    d.synced=True; await g.reload(); await g.wait_for_timeout(1500); ck('8.25 read back after reload',await g.evaluate("ratesOf('%s')[3]"%pid)==8.25)
    await g.evaluate("store.set(RATEOK,'{}')"); await g.evaluate('refreshSyncedLast()'); await g.wait_for_timeout(300); ck('8.25 read from the synced log alone',await g.evaluate("rateLog.at(-1).r[3]")==8.25)
    await g.evaluate('openPlayer()'); await g.wait_for_timeout(600)
    miss=[]
    for v in [1+k/4 for k in range(37)]:
        await rate(g,v,0)
        if await g.evaluate("rt.v")!=v: miss.append(v)
    ck('mouse: all 37 steps reachable at 390',not miss,miss)
    await rate(g,7.75,1500); await g.screenshot(path='/tmp/s/rate.png');
    ck('number fits, all 37',await g.evaluate("[...document.querySelectorAll('.rtn i')].every(i=>{const r=document.createRange();r.selectNodeContents(i);return r.getBoundingClientRect().width<=50})"),await g.evaluate("[...document.querySelectorAll('.rtn i')].map(i=>{const r=document.createRange();r.selectNodeContents(i);return r.getBoundingClientRect().width})"))
    await g.wait_for_timeout(2500); await g.click('#plRate'); await g.wait_for_timeout(300)
    await g.click('.rtx'); await g.wait_for_timeout(1500); ck('quarter cleared',await until(lambda: R(d) is None) and await g.evaluate("$('plRate').textContent")=='Rate',R(d)); await g.context.close()
    d=Disc(); d.m['77']=msg(77,'Currents','Tame Impala',3071,now-9*86400,'5:8 · 7:10 · 9:8.50 · 11:10.25'); g=await device(b,d,320,640,touch=True); ck('old 5:8 still read',await g.evaluate("rateTxt(ratesOf('x77'))")=='5:8 · 7:10 · 9:8.5',await g.evaluate("rateTxt(ratesOf('x77'))"))
    pid=await g.evaluate(PLAY,[c,600,None]); await g.evaluate('openPlayer()'); await g.wait_for_timeout(800); y0=await g.evaluate("$('plStop').getBoundingClientRect().top"); await g.tap('#plRate'); await g.wait_for_timeout(800); await g.locator('.rtw').scroll_into_view_if_needed(); x=await g.locator('.rtw').bounding_box(); s=await g.context.new_cdp_session(g); W=(x['width']-24)/9; X=lambda v:x['x']+12+W*(v-1); Y=x['y']+24; print('   track at 320:',x['width'])
    T=lambda t,v=None,dx=0: s.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[] if v is None else [{'x':X(v)+dx,'y':Y}]})
    await T('touchStart',3)
    for k in range(1,20): await T('touchMove',3+k*.25); await g.wait_for_timeout(20)
    await g.wait_for_timeout(150); v=await g.evaluate("rt.v"); ck('touch drag lands on 7.75',v==7.75,v)
    await g.wait_for_timeout(300); await T('touchMove',7.75,1); await g.wait_for_timeout(40); ck('1 px wobble does not change it',await g.evaluate("rt.v")==7.75)
    await asyncio.gather(T('touchMove',8.0),T('touchEnd')); await g.wait_for_timeout(1300); ck('roll while lifting is ignored, 7.75 saved',await until(lambda: '3:7.75' in [z.get('Ratings') for z in map(d.fields,d.m)]),[d.fields(k) for k in d.m])
    await T('touchStart',7.75,9); v=await g.evaluate("rt.v"); ck('taking the knob off centre does not move it',v==7.75,v)
    for k in range(1,5): await T('touchMove',7.75+k*.125,9); await g.wait_for_timeout(40)
    await T('touchEnd'); await g.wait_for_timeout(100); v=await g.evaluate("rt.v"); ck('and it follows by the same amount',v==8.25,v)
    await g.wait_for_timeout(1300); ck('320: no overflow',await g.evaluate("document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll('.rtst,.rtw')].every(e=>e.scrollWidth<=e.clientWidth+1) && [...rtEl.querySelectorAll('*')].every(e=>e.getBoundingClientRect().right<=innerWidth) && $('plRate').getBoundingClientRect().right<=innerWidth"),await g.evaluate("[...document.querySelectorAll('#plInfo,.rt,.plw')].map(e=>[e.scrollWidth,e.clientWidth])")); await g.screenshot(path='/tmp/s/rate320.png'); await g.context.close()
    # wrapped + stats
    import re as _r
    ns=dict(globals()); src=open('/home/claude/agents/rate/tests/data.py').read(); exec(src[:src.index('async def main')],ns); cds=json.loads(_r.search(r'const CDS = (\[.*\]);\n',open(SITE+'/index.html').read())[1]); d=Disc(); d.extra=ns['sample'](cds)
    seq=['3:4.25 · 5:9 · 7:9.75 · 1:8.25','3:5.5 · 5:9.25 · 7:7.5','3:8 · 5:9 · 7:6','3:9.75 · 5:9.25 · 7:5.25']
    for k,z in enumerate(d.extra):
        q=z['embeds'][0]; q['fields']=[f for f in q['fields'] if f['name']!='Ratings']
        if k in(0,12,24,36): q['fields'].append({'name':'Ratings','value':seq[k//12]})
    for w in(320,390):
        g=await device(b,d,w,640); await g.evaluate("(async()=>{const r=await loadStats();$('stBody').textContent='';showSheet($('stSheet'));drawStats(r,1);[...document.querySelectorAll('.sth')].find(x=>x.textContent==='Ratings').scrollIntoView()})()"); await g.wait_for_timeout(1500)
        tx=await g.evaluate("[...document.querySelectorAll('.rtst')].map(x=>x.innerText.replace(/\\n/g,'|'))"); ck('stats read quarters %d'%w,any('4.25 → 9.75' in t for t in tx) and any(t.endswith('8.25') for t in tx),tx); ck('stats no overflow %d'%w,await g.evaluate("![...document.querySelectorAll('.rtst')].some(x=>x.scrollWidth>x.clientWidth+1)")); await g.screenshot(path='/tmp/s/rate-st%d.png'%w)
        await g.goto('http://localhost/wrapped.html?peek=1'); await g.wait_for_timeout(1500); r=await g.evaluate("S.rates&&[S.rates.up.s,S.rates.dist,S.rates.n,parseRates('5:8.25 · 7:10')]"); ck('wrapped reads quarters %d'%w,bool(r) and r[0]==[4.25,5.5,8,9.75] and len(r[1])==10 and sum(r[1])==r[2] and r[3]=={'5':8.25,'7':10},r)
        await g.evaluate("()=>{const k=[...document.querySelectorAll('.scene')],s=k[k.findIndex(s=>/Your average rating/i.test(s.textContent))+1];scrollTo(0,s.offsetTop+(s.offsetHeight-innerHeight)*.85)}"); await g.wait_for_timeout(3500); await g.screenshot(path='/tmp/s/rate-wr%d.png'%w); r=await g.evaluate("[document.documentElement.scrollWidth,innerWidth,[...document.querySelectorAll('.rup .giant,.bn')].map(e=>[e.textContent,e.getBoundingClientRect().left,e.getBoundingClientRect().right,e.offsetHeight])]"); ck('wrapped fits %d'%w,r[0]<=r[1] and all(q[1]>=0 and q[2]<=r[1] and q[3]<80 for q in r[2]) and await g.evaluate("[...document.querySelectorAll('.bn.q,.giant.q')].every(e=>e.offsetHeight<1.5*parseFloat(getComputedStyle(e).fontSize)&&e.scrollWidth<=e.clientWidth+1)"),r); await g.context.close()
    print('ERR',ERR); print('bad',bad); await b.close()
asyncio.run(main())
