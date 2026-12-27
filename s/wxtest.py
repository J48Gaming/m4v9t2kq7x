# the real weather in the landscape, with a made-up Open-Meteo (nothing real is ever asked): python3 wxtest.py   -> expect 0 failed
import asyncio,sys,json; sys.path.insert(0,'/tmp/s'); from lib import *
ok=bad=0
def T(n,c,x=''):
    global ok,bad
    if c: ok+=1
    else: bad+=1
    print('ok  ' if c else 'FAIL',n,x if not c else '',flush=True)
def cur(code,cc,mm=0,wind=14,d=260,**k): return json.dumps(dict({'latitude':33.488567,'longitude':36.320442,'timezone':'GMT','current_units':{'precipitation':'mm'},'current':dict({'time':'2026-12-27T22:45','interval':900,'weather_code':code,'cloud_cover':cc,'precipitation':mm,'rain':mm,'showers':0.0,'snowfall':0.0,'wind_speed_10m':wind,'wind_direction_10m':d},**k)}))
ST='SEASON.state()'; DAY='2026-10-20T12:00:00+03:00'
async def run(b,body=None,status=200,when=DAY,how='ok',ls={},reduced=None,go=26000,scheme='dark',w=390):
    c=await b.new_context(viewport={'width':w,'height':844},service_workers='block',timezone_id='Asia/Damascus',color_scheme=scheme,reduced_motion=reduced or 'no-preference'); L=dict({'cdlog-tour-last':'99999999999999'},**ls)
    await c.add_init_script("for(const [k,v] of Object.entries(%s)) if(localStorage.getItem(k)===null) localStorage.setItem(k,v)"%json.dumps(L)); pg=await c.new_page(); pg.er=[]; pg.asked=[]; pg.body=body
    pg.on('pageerror',lambda e:pg.er.append(str(e))); pg.on('console',lambda m:pg.er.append(m.text) if m.type in('error','warning') and 'Failed to load resource' not in m.text and 'ERR_' not in m.text and 'Service Worker' not in m.text else None)
    async def rt(r):
        u=r.request.url
        if u.startswith('https://api.open-meteo.com/'):
            pg.asked.append(u)
            if how=='offline': return await r.abort('internetdisconnected')
            if how=='hang': return
            return await r.fulfill(status=status,content_type='application/json',headers={'access-control-allow-origin':'*'},body=pg.body)
        f=u.split('?')[0].split('/')[-1] or 'index.html'; f='scenes/'+f if '/scenes/' in u else f
        if r.request.method not in('GET','HEAD'): return await r.fulfill(status=200,content_type='application/json',body='{"id":"1","embeds":[]}')
        if u.startswith('http://localhost') and os.path.exists(R+f): return await r.fulfill(path=R+f)
        if r.request.resource_type=='image': return await r.fulfill(status=200,content_type='image/svg+xml',body=svg(u))
        await r.abort()
    await pg.clock.install(time=datetime.datetime.fromisoformat(when)); await pg.route('**/*',rt); await pg.goto('http://localhost/index.html'); await pg.wait_for_timeout(600)
    pg.early=len(pg.asked); await pg.clock.run_for(6000); await pg.wait_for_timeout(500)
    while go>0: await pg.evaluate("SEASON.setScene('','');SEASON.wake()"); await pg.clock.run_for(min(go,4000)); go-=4000
    await pg.wait_for_timeout(150); pg.st=await pg.evaluate(ST); return pg
async def main():
  async with async_playwright() as p:
    b=await launch(p)
    pg=await run(b,cur(63,95,1.2)); s=pg.st; w=s['wx'] or {}; T('rain: falls, sky closed',w.get('rain',0)>.4 and w['cov']>.9 and s['drops']>40 and not s['bits'].get('snow'),s); T('rain: asked once, late',len(pg.asked)==1 and pg.early==0,pg.asked); T('rain: west wind goes left',w.get('blow',0)<0,w); T('rain: kept',await pg.evaluate("!!JSON.parse(localStorage['cdlog-wx']).c"))
    await pg.clock.run_for(15*60e3); T('not again within 25 minutes',len(pg.asked)==1,len(pg.asked)); pg.body=cur(0,3)   # small steps: the 8 second limit runs on the test's clock
    for i in range(200):
        if len(pg.asked)>1: break
        await pg.clock.run_for(4000); await pg.wait_for_timeout(15)
    await pg.wait_for_timeout(300); T('again after 25 minutes',len(pg.asked)==2,len(pg.asked))
    for i in range(6): await pg.evaluate("SEASON.setScene('','');SEASON.wake()"); await pg.clock.run_for(3000)
    s=await pg.evaluate(ST); T('rain clears up',s['wx'] and s['wx']['rain']==0 and s['wx']['cov']<.05 and s['drops']==0,s); T('no errors',not pg.er,pg.er); await pg.context.close()
    for n,body,f in (('clear',cur(0,0),lambda s:s['wx']['cov']==0 and s['drops']==0),('overcast',cur(3,100),lambda s:s['wx']['cov']==1 and s['drops']==0),('snow in October',cur(73,100,.4),lambda s:s['wx']['snow']>.5 and s['bits'].get('snow',0)>8 and s['drops']==0),('fog',cur(45,60),lambda s:s['wx']['fog']==1),('storm',cur(95,100,3),lambda s:s['wx']['storm']==1 and s['drops']>60),('drizzle is less than rain',cur(51,90,.1),lambda s:0<s['wx']['rain']<.3)):
      pg=await run(b,body,scheme='light' if n in('fog','snow in October') else 'dark'); T(n,pg.st['wx'] and f(pg.st),pg.st); T(n+': no errors',not pg.er,pg.er); await pg.context.close()
    pg=await run(b,cur(61,100,.5),when='2026-12-27T13:00:00+03:00'); T('rain in December replaces the flakes',pg.st['drops']>30 and not pg.st['bits'].get('snow'),pg.st); await pg.context.close()
    pg=await run(b,cur(1,20),when='2026-12-27T13:00:00+03:00'); T('dry December keeps its flakes',pg.st['bits'].get('snow',0)>8,pg.st); await pg.context.close()
    for n,kw in (('server error',dict(body='{"error":true,"reason":"x"}',status=500)),('refused',dict(body='{"error":true,"reason":"x"}',status=400)),('not JSON',dict(body='<html>oops')),('empty',dict(body='{}')),('null',dict(body='null')),('odd code',dict(body=cur(140,50))),('odd cloud',dict(body=cur(3,'many'))),('no wind',dict(body=cur(3,50,wind=None))),('no answer',dict(how='hang')),('offline',dict(how='offline'))):
      pg=await run(b,**kw); T(n+': as it always was',pg.st['wx'] is None and pg.st['drops']==0 and pg.st['run'] and len(pg.asked)==1,[pg.st,len(pg.asked)]); T(n+': no errors, nothing kept',not pg.er and await pg.evaluate("localStorage['cdlog-wx']===undefined"),pg.er); await pg.context.close()
    t=int(datetime.datetime.fromisoformat(DAY).timestamp()*1000); k=lambda m,x=None:{'cdlog-wx':x or json.dumps({'t':t-m*60000,'c':json.loads(cur(63,95,1))['current']})}
    pg=await run(b,how='offline',ls=k(10)); T('a fresh kept answer is used, nothing asked',pg.st['wx'] and pg.st['drops']>30 and not pg.asked,[pg.st,pg.asked]); await pg.context.close()
    pg=await run(b,how='offline',ls=k(60)); T('60 minutes old and offline: still used',pg.st['wx'] and len(pg.asked)==1,[pg.st,pg.asked])
    await pg.clock.run_for(32*60e3)
    for i in range(6): await pg.evaluate("SEASON.setScene('','');SEASON.wake()"); await pg.clock.run_for(3000)
    s=await pg.evaluate(ST); T('gone after 90 minutes',s['wx'] is None and s['drops']==0,s); T('no errors',not pg.er,pg.er); await pg.context.close()
    for n,x in (('too old',k(95)),('from the future',k(-30)),('broken',k(0,'{oops')),('odd',k(0,'{"t":%d,"c":7}'%t)),('text',k(0,'"x"'))):
      pg=await run(b,how='offline',ls=x); T('kept answer '+n+': not used',pg.st['wx'] is None and not pg.er,[pg.st,pg.er]); await pg.context.close()
    pg=await run(b,cur(65,100,3),ls={'cdlog-seasons':'0'}); T('switch off: never asked',not pg.asked and not pg.er,pg.asked); await pg.evaluate("document.getElementById('mSeason').click()"); await pg.clock.run_for(4000); await pg.wait_for_timeout(400); T('switch on: asked',len(pg.asked)==1,pg.asked); await pg.context.close()
    pg=await run(b,cur(65,100,3),reduced='reduce'); T('reduced motion: clouds, nothing moving',pg.st['wx'] and not pg.st['run'] and pg.st['drops']==0 and not pg.st['bits'] and not pg.er,[pg.st,pg.er]); await pg.context.close()
    pg=await run(b,cur(65,100,3)); await pg.evaluate("SEASON.wx(null,true)"); s=await pg.evaluate(ST); T('test hook: none',s['wx'] is None,s); await pg.evaluate("SEASON.wx({weather_code:3,cloud_cover:100,wind_speed_10m:5,wind_direction_10m:90},true)"); s=await pg.evaluate(ST); T('test hook: forced',s['wx']['cov']==1 and s['wx']['rain']==0,s)
    n=await pg.evaluate("plays.length"); await pg.evaluate("logAlbum('green-day-american-idiot')"); await pg.clock.run_for(3000); T('logging still logs one',await pg.evaluate("plays.length")==n+1 and not pg.er,pg.er)
    await pg.clock.run_for(40000); T('rests',not (await pg.evaluate(ST))['run']); await pg.context.close()
    print(ok,'ok',bad,'failed'); await b.close()
asyncio.run(main())
