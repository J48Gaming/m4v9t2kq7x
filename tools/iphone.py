# J's guessing game in Safari's engine, with the real Apple and LRCLIB answers. Prints counts only, never words of a song.
import asyncio,json
from playwright.async_api import async_playwright as P
async def route(x):
    u=x.request.url
    if 'discord.com' in u or 'qstash' in u or 'upstash' in u:return await x.abort()
    if 'quiz.json' in u:return await x.fulfill(status=200,headers={'date':'Fri, 01 Jan 2027 10:00:00 GMT'},body='{"open":"2026-12-31T22:00:00+03:00","me":"2027-01-01T00:05:00+03:00"}')
    await x.continue_()
async def main():
  async with P() as p:
    b=await p.webkit.launch();c=await b.new_context(**p.devices['iPhone 13'],service_workers='block');er=[]
    async def one(kinds,n):
        g=await c.new_page();g.on('pageerror',lambda e:er.append(str(e)));await g.route('**/*',route);await g.goto('http://127.0.0.1:8000/quiz.html?me');await g.click('.two .go');await g.wait_for_selector('.o',timeout=60000)
        for k in kinds:
            r=await g.evaluate("""async([k,n])=>{const out=[];for(let j=0;j<n;j++){const t=performance.now();let r=null,e='';try{r=await guess.make[k]()}catch(x){e=String(x)}
              let snd='';if(r&&r.o&&k==='audio'){r.el.querySelector('button').click();await new Promise(z=>setTimeout(z,2500));snd=r.el.querySelector('button').className+' '+r.el.textContent}
              out.push({ok:!!(r&&r.o),ms:Math.round(performance.now()-t),e,snd,q:r&&['guest','audio'].includes(k)?r.q+' = '+r.o.map(x=>(x.y?'*':'')+x.b).join(' / ')+' ['+r.c.t+']':''});if(r&&r.end)r.end();if(r&&r.quit)r.quit()}return out}""",[k,n])
            print(k,sum(z['ok'] for z in r),'of',len(r),'ms',[z['ms'] for z in r],[z['e'] for z in r if z['e']],flush=True)
            for z in r:
                if z['q']:print('   ',z['q'],z['snd'],flush=True)
        return g
    g=(await asyncio.gather(one(['lyrics'],14),one(['word'],14),one(['audio'],12),one(['guest'],12),one(['cover','disc','scene','fact','cdfact','words'],6)))[0]
    g=await c.new_page();await g.route('**/*',route);await g.goto('http://127.0.0.1:8000/quiz.html?me');await g.wait_for_selector('.two');await g.screenshot(path='shot-home.png');await g.click('.two .go');n=0;ks=[]
    while n<20:
        await g.wait_for_selector('.o button:not(:disabled)',timeout=40000);k=await g.inner_text('.kd');ks.append(k)
        if k.lower() in('cover','disc','audio','drawing','cover up close') :await g.wait_for_timeout(1200);await g.screenshot(path='shot-'+k.lower().replace(' ','-')+'.png')
        await g.click('.o button');await g.click('.bot .go');n+=1
    await g.wait_for_selector('.score');print('whole set done',ks);print('errors',er)
asyncio.run(main())
