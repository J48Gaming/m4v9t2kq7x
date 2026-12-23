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
    for name,ls,css in (('season off','0',''),('off + one small moving dot','0','@keyframes zz{to{transform:translateX(200px)}} body::after{content:"";position:fixed;left:20px;top:120px;width:20px;height:20px;background:red;animation:zz 1s linear infinite;z-index:9}'),('season on','1',''),('on, page glow off','1','body::before,body::after{display:none!important}'),('on, all blur off','1','*,*::before,*::after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;filter:none!important}'))):
        c=await b.new_context(**p.devices['iPhone 13'],service_workers='block',color_scheme='dark'); await c.add_init_script("localStorage.setItem('cdlog-tour-last','99999999999999');localStorage.setItem('cdlog-seasons','%s')"%ls); g=await c.new_page()
        await g.route('**/*',route); await g.goto(U); await g.wait_for_timeout(7000)
        if css: await g.add_style_tag(content=css)
        await g.evaluate("SEASON.wake()"); await g.wait_for_timeout(500); await g.screenshot(path='shot-'+str(len(name))+'.png'); print(name,await g.evaluate(FPS),await g.evaluate("SEASON.state().run"),flush=True); await c.close()
    await b.close()
asyncio.run(main())
