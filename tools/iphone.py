# The live site in Safari's engine, with the real covers and discs. Only reads: every write and all of Discord is blocked.
import asyncio, datetime
from playwright.async_api import async_playwright as P
U='https://j48gaming.github.io/m4v9t2kq7x/'
async def route(x):
    u=x.request.url
    if x.request.method not in('GET','HEAD') or 'discord' in u or 'qstash' in u or 'upstash' in u: return await x.abort()
    await x.continue_()
async def main():
  async with P() as p:
    b=await p.webkit.launch()
    for i,(dev,when) in enumerate((('iPhone 13',None),('iPhone 13','2027-04-06T10:00:00+03:00'),('iPhone 13','2027-07-10T13:00:00+03:00'),('iPhone 13','2027-10-28T15:00:00+03:00'),('iPhone SE',None))):
        c=await b.new_context(**p.devices[dev],service_workers='block',color_scheme='dark',timezone_id='Asia/Damascus'); await c.add_init_script("localStorage.setItem('cdlog-tour-last','99999999999999')"); g=await c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
        if when: await g.clock.install(time=datetime.datetime.fromisoformat(when))
        await g.route('**/*',route); await g.goto(U+'?x=73'); await g.wait_for_timeout(9000)
        print(dev,when,'build',await g.evaluate("BUILD"),await g.evaluate("JSON.stringify(SEASON.state())"),'over',await g.evaluate("document.documentElement.scrollWidth-innerWidth"),'covers',await g.evaluate("document.querySelectorAll('.tile.has').length"),'errors',er,flush=True)
        await g.screenshot(path=f'shot-{i}.png')
        if i==0:
            fps=await g.evaluate("()=>new Promise(r=>{let n=0,t0=performance.now();const f=t=>{n++;if(t-t0<3000)requestAnimationFrame(f);else r(Math.round(n/3))};requestAnimationFrame(f)})"); print('fps',fps)
            print('paint ms',await g.evaluate("()=>{const r=Date.now;let m=0;for(let k=1;k<6;k++){const o=k*7e5;Date.now=()=>r()+o;const a=performance.now();SEASON.tick();m=Math.max(m,performance.now()-a)}Date.now=r;SEASON.tick();return Math.round(m)}"))
            r=await g.evaluate("""async()=>{const j=await (await fetch('./discs.json')).json(),o=[];for(const k in j){o.push(await new Promise(r=>{const i=new Image(),t=setTimeout(()=>r(k+' SLOW'),25000);i.onload=()=>{clearTimeout(t);r(i.naturalWidth>200?'ok':k+' small '+i.naturalWidth)};i.onerror=()=>{clearTimeout(t);r(k+' FAILED')};i.src=j[k].u}))}return o}"""); print('discs ok',r.count('ok'),'of',len(r),[x for x in r if x!='ok'],flush=True)
            await g.evaluate("()=>logAlbum('tame-impala-currents')"); await g.wait_for_timeout(350); await g.screenshot(path='shot-log.png'); await g.wait_for_timeout(2500); await g.tap('#np'); await g.wait_for_timeout(1500); await g.tap('#plImg'); await g.wait_for_timeout(5000); await g.screenshot(path='shot-disc.png'); print('errors',er)
        await c.close()
    await b.close()
asyncio.run(main())
