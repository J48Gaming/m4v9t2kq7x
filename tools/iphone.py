import asyncio
from playwright.async_api import async_playwright as P
U='http://127.0.0.1:8000/index.html'
async def route(x):
    u=x.request.url
    if x.request.method not in('GET','HEAD') or 'discord' in u or 'qstash' in u or 'upstash' in u: return await x.abort()
    await x.continue_()
FPS="()=>new Promise(r=>{let n=0,t0=performance.now();const f=t=>{n++;if(t-t0<4000)requestAnimationFrame(f);else r(+(n/4).toFixed(1))};requestAnimationFrame(f)})"
async def main():
  async with P() as p:
    b=await p.webkit.launch()
    for name,ls,css in (('season off','0',''),('season on','1',''),('no sway','1','#sz .tr{animation:none!important}'),('no header blur','1','#top::before{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}'),('no blur no sway','1','#sz .tr{animation:none!important}#top::before{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}'),('no fx','1','#sz .fx{display:none}'),('season off again','0','')):
        c=await b.new_context(**p.devices['iPhone 13'],service_workers='block',color_scheme='dark'); await c.add_init_script("localStorage.setItem('cdlog-tour-last','99999999999999');localStorage.setItem('cdlog-seasons','%s')"%ls); g=await c.new_page()
        await g.route('**/*',route); await g.goto(U); await g.wait_for_timeout(7000)
        if css: await g.add_style_tag(content=css)
        await g.evaluate("SEASON.wake()"); await g.wait_for_timeout(500); print(name,await g.evaluate(FPS),await g.evaluate("SEASON.state().run"),flush=True); await c.close()
    await b.close()
asyncio.run(main())
