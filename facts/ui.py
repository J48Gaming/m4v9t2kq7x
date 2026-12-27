import asyncio,json,time
from playwright.async_api import async_playwright
HTML=open('/home/claude/m4v9t2kq7x/index.html',encoding='utf-8').read()
RAM='daft-punk-random-access-memories'; KID='radiohead-kid-a'
def fake(n): return {"src":[["Wikipedia","https://en.wikipedia.org/wiki/X"],["Songfacts","https://www.songfacts.com/x"]],"album":[[f"Album test fact number {i} for {n}, made long enough to wrap over several lines on a phone so that the layout of the card can be judged properly.",i%2] for i in range(4)],"songs":{"1":[[f"Track one test fact {i}, a sentence of a normal length that wraps on a phone screen.",i//4] for i in range(7)],"2":[["Second track fact.",0]]}}
wiki={"ok":True}
def play(kind='album',ago=60,stop=False,cd=RAM,pid='pfake0001a'):
    c=next(d for d in json.load(open('/tmp/cds.json')) if d['id']==cd); secs=sum(t[1] for t in c['tr'])
    if kind=='song': secs=c['tr'][0][1]
    return {"id":pid,"kind":kind,"cd":cd,"artist":c['a'],"title":c['t'],"song":c['tr'][0][0] if kind=='song' else "","track":1 if kind=='song' else 0,"secs":secs,"t":int(time.time()*1000)-secs*1000-ago*1000,**({"stopped":"1:00"} if stop else {})}
async def main():
  fails=0; writes=[]
  def ck(n,ok,i=''):
    nonlocal fails; fails+=not ok; print('PASS' if ok else 'FAIL',n,'' if ok else i)
  async def route(r):
    u=r.request.url
    if u.startswith('http://localhost/'):
      if 'plays.json' in u: return await r.fulfill(json={"messages":[]})
      if '/facts/' in u:
        k=u.split('/facts/')[1].split('.json')[0]
        return await (r.fulfill(json=fake(k)) if k in (RAM,KID) else r.fulfill(status=404,body=''))
      if 'index.html' in u: return await r.fulfill(content_type='text/html',body=HTML)
      return await r.fulfill(status=404,body='')
    if 'discord.com' in u or 'qstash' in u:
      if r.request.method!='GET' and 'now:' not in (r.request.post_data or ''): writes.append((r.request.method,u[:60]))
      return await r.fulfill(json={})
    if r.request.resource_type=='image': return await r.fulfill(content_type='image/svg+xml',body='<svg xmlns="http://www.w3.org/2000/svg" width="9" height="9"/>')
    return await r.abort()
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    async def page(w,scheme,pl=None,hash=''):
      cx=await b.new_context(viewport={"width":w,"height":844},color_scheme=scheme,service_workers='block'); await cx.add_init_script("try{localStorage.setItem('cdlog-tour-last',String(Date.now()))}catch(e){}")
      g=await cx.new_page(); g.errs=[]; g.on('pageerror',lambda e:g.errs.append(str(e))); await g.route('**/*',route); await g.goto('http://localhost/index.html'+hash); await g.wait_for_timeout(1800)
      if pl: await g.evaluate("(p)=>{plays.push(p);}",pl); await g.wait_for_timeout(2600)
      return g
    vis="()=>!$('endFact').hidden"; txt="()=>document.querySelector('#endFact span').textContent"
    for w in (390,1240):
      for sc in ('light','dark'):
        g=await page(w,sc,play()); ck(f'end card {w} {sc}',await g.evaluate(vis)); await g.screenshot(path=f'/tmp/f/shots/end-{w}-{sc}.png')
        await g.evaluate("(id)=>openInfo(byId[id],0,'facts',false)",RAM); await g.wait_for_timeout(900); await g.screenshot(path=f'/tmp/f/shots/facts-{w}-{sc}.png')
        ck('7 facts, 2 credits',await g.evaluate("()=>$('inBody').querySelectorAll('li').length===7&&$('inBody').querySelectorAll('.cr a').length===2"))
        ck('no sideways overflow',await g.evaluate("()=>document.documentElement.scrollWidth<=innerWidth&&[...$('inTabs').children].every(b=>b.scrollWidth<=b.clientWidth+1)")); ck('no page errors',not g.errs,g.errs); await g.context.close()
    g=await page(390,'dark',play()); a=await g.evaluate(txt)
    await g.click('#endFact .efb'); await g.wait_for_timeout(6000); ck('tap opens Album with facts, Wikipedia down',await g.evaluate("()=>infoUp&&inf.tab==='album'&&$('inBody').querySelectorAll('li').length===4")); await g.screenshot(path='/tmp/f/shots/album-390-dark.png')
    await g.evaluate("()=>infoTab('facts')"); await g.wait_for_timeout(300); await g.evaluate("()=>infoStep(1)"); await g.wait_for_timeout(300); ck('follows the track',await g.evaluate("()=>$('inBody').querySelectorAll('li').length===1"))
    await g.evaluate("()=>infoStep(1)"); await g.wait_for_timeout(300); ck('empty state',await g.evaluate("()=>$('inBody').textContent==='No facts yet'"))
    await g.focus('#inTabFacts'); await g.keyboard.press('ArrowRight'); ck('arrow to Album',await g.evaluate("()=>inf.tab==='album'")); await g.keyboard.press('ArrowLeft'); ck('arrow back',await g.evaluate("()=>inf.tab==='facts'"))
    await g.evaluate("()=>infoHide(true)"); await g.evaluate("()=>{if(openSheet)hideSheet()}"); await g.wait_for_timeout(600)
    await g.click('#endFact .efx'); await g.wait_for_timeout(2300); ck('closed stays closed',not await g.evaluate(vis))
    await g.evaluate("(p)=>plays.push(p)",play(pid='pfake0002b',ago=20)); await g.wait_for_timeout(2600); c=await g.evaluate(txt); ck('next end shows another fact',await g.evaluate(vis) and a!=c)
    await g.evaluate("(p)=>plays.push(p)",play(pid='pfake0003c',ago=-900,cd=KID)); await g.wait_for_timeout(2300); ck('gone when a CD starts',not await g.evaluate(vis)); ck('no errors',not g.errs,g.errs); await g.context.close()
    for n,pl in (('single song',play('song')),('stopped',play(stop=True)),('over 10 min ago',play(ago=700)),('CD without facts',play(cd='coldplay-parachutes'))):
      g=await page(390,'dark',pl); ck('nothing for '+n,not await g.evaluate(vis)); ck('no errors',not g.errs,g.errs); await g.context.close()
    g=await page(390,'dark',None,'#info='+RAM+':1:facts'); ck('facts link opens',await g.evaluate("()=>infoUp&&inf.tab==='facts'")); await g.context.close()
    ck('no writes to Discord or QStash',not writes,writes[:4]); await b.close(); print('fails',fails)
asyncio.run(main())
