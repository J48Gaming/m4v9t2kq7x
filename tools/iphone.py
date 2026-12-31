# The friends quiz in Safari's engine, all 35, with the real Apple and LRCLIB answers. Prints no answers from J's log and no words of a song.
import asyncio,time
from playwright.async_api import async_playwright as P
async def route(x):
    if 'discord.com' in x.request.url:return await x.abort()
    await x.continue_()
async def main():
  async with P() as p:
    b=await p.webkit.launch();c=await b.new_context(**p.devices['iPhone 13'],service_workers='block');er=[];g=await c.new_page();g.on('pageerror',lambda e:er.append(str(e)));await g.route('**/*',route);await g.goto('http://127.0.0.1:8000/quiz.html');await g.click('.go');n=0
    while True:
        t=time.time();await g.wait_for_selector('.o button:not(:disabled), .score',timeout=60000)
        if await g.query_selector('.score'):break
        n+=1;k=await g.query_selector('.kd')
        if k:
            k=await k.inner_text();s='';want=await g.evaluate("st.qs[st.a.length].g+' '+st.qs[st.a.length].c")
            if await g.query_selector('.play'):await g.click('.play');await g.wait_for_timeout(1500);s=await g.evaluate("document.querySelector('.play').className+' '+document.querySelector('.play').textContent")
            else:await g.wait_for_timeout(1500)
            w=await g.evaluate("document.documentElement.scrollWidth>innerWidth");print(n,'wanted',want,'got',k,'after',round(time.time()-t,1),'s',s,'WIDE' if w else '',flush=True)
            if k!='LYRICS':await g.screenshot(path=f'shot-{n}.png')
        await g.click('.o button');await g.wait_for_timeout(150)
        if k:print('   ',await g.inner_text('.bot span'),flush=True)
        await g.click('.bot .go')
    print('rounds',n,'errors',er)
asyncio.run(main())
