# wishlist, release anniversaries, "On this day": python3 moretest.py   (pictures in /tmp/moreshots)
import sys,asyncio,os,json; sys.path.insert(0,'/tmp/s'); from lib import *
os.makedirs('/tmp/moreshots',exist_ok=True); bad=0
def ok(n,c,x=''):
    global bad; bad+=not c; print('ok  ' if c else 'FAIL',n,x)
async def ready(pg): await pg.clock.run_for(9000); await pg.wait_for_timeout(700); await pg.clock.run_for(3000); await pg.wait_for_timeout(300)
N="JSON.parse(localStorage.getItem('cdlog-plays-v1')||'[]').length"
async def one(b,when,w,sch,name):
    pg=await page(b,when+'+03:00',w,844 if w<700 else 900,sch,scale=2 if w<700 else 1,ls={'cdlog-night':'0'}); await ready(pg); return pg
async def wish(b,w,sch):
    pg=await one(b,'2026-12-28T15:00:00',w,sch,'w'); ok('not on the main page',await pg.evaluate("!$('wish') && !document.querySelector('.wcd')"))
    if w<900: await pg.click('#mbtn'); await pg.clock.run_for(600)
    await pg.locator('#mWish').scroll_into_view_if_needed(); await pg.screenshot(path='/tmp/moreshots/wishmenu-%d-%s.png'%(w,sch)); await pg.click('#mWish'); await pg.clock.run_for(900); await pg.wait_for_timeout(500); ok(' opens from the menu',await pg.evaluate("openSheet===$('wishSheet')")); n=await pg.evaluate("document.querySelectorAll('.wcd').length"); ok('wishlist shown %d %s'%(w,sch),n==77,n)
    h=await pg.evaluate("[...document.querySelectorAll('#wishBody h3')].map(x=>x.textContent)"); ok(' sections',h==['Eido · 12','discbuyer · 10','Wantlist · 55'],h); ok(' order kept',await pg.evaluate("[...document.querySelectorAll('.wcd')].filter((x,i)=>i==0||i==12||i==22).map(x=>x.getAttribute('aria-label')).join()")=="Muse – Absolution,Pink Floyd – The Dark Side Of The Moon,Michael Jackson – Bad")
    c=pg.locator('.wcd').nth(2); await c.scroll_into_view_if_needed(); await pg.clock.run_for(800); before=await pg.evaluate(N); sent=len(pg.sent)
    await c.click(); await pg.clock.run_for(900); ok(' tap turns it',await pg.evaluate("document.querySelectorAll('.wcd.turned').length")==1); await pg.wait_for_timeout(700)
    await pg.screenshot(path='/tmp/moreshots/wish-%d-%s.png'%(w,sch))
    await pg.locator('.wcd').nth(3).click(); await pg.clock.run_for(300); ok(' only one turned',await pg.evaluate("document.querySelectorAll('.wcd.turned').length")==1)
    await pg.clock.run_for(5600); ok(' turns back',await pg.evaluate("document.querySelectorAll('.wcd.turned').length")==0)
    for i in range(0,77,9):
        k=pg.locator('.wcd').nth(i); await k.scroll_into_view_if_needed(); bx=await k.bounding_box(); await pg.mouse.move(bx['x']+9,bx['y']+9); await pg.mouse.down(); await pg.clock.run_for(600); await pg.mouse.up()
    ok(' tap or hold never logs',await pg.evaluate(N)==before and len(pg.sent)==sent and await pg.evaluate("openSheet===$('wishSheet')")); ok(' nothing today: no menu line, no glow',await pg.evaluate("$('mOtd').hidden && !document.querySelector('.anniv')"))
    await pg.evaluate("hideSheet()"); await pg.clock.run_for(600); await pg.evaluate("$('mWish').click()"); await pg.clock.run_for(900); ok(' reopens, no doubles',await pg.evaluate("openSheet===$('wishSheet') && document.querySelectorAll('.wcd').length")==77)
    ok(' no page errors',not pg.er,pg.er[:2]); await pg.context.close()
async def ann(b,when,w,sch,want):
    pg=await one(b,when,w,sch,'a'); g=await pg.evaluate("[...document.querySelectorAll('.anniv')].map(t=>t.dataset.id)"); ok('glow '+when[:10]+' %d %s'%(w,sch),g==want,g); ok(' menu line shows',await pg.evaluate("!$('mOtd').hidden"))
    await pg.evaluate("document.querySelector('.anniv').scrollIntoView({block:'center'})"); await pg.clock.run_for(3200); await pg.wait_for_timeout(900); await pg.screenshot(path='/tmp/moreshots/glow-%d-%s.png'%(w,sch))
    a=await pg.evaluate(N); await pg.evaluate("document.querySelector('.anniv').click()"); ok(' the glowing cover still logs one play',await pg.evaluate(N)==a+1); ok(' no page errors',not pg.er,pg.er[:2]); await pg.context.close()
async def otd(b,when,w,sch,heads):
    pg=await one(b,when,w,sch,'o'); await pg.evaluate("$('mOtd').click()"); await pg.clock.run_for(900); await pg.wait_for_timeout(600); h=await pg.evaluate("[...document.querySelectorAll('#otdBody h3')].map(x=>x.textContent)"); ok('on this day '+when[:10],h==heads,h)
    d=await pg.evaluate("[...document.querySelectorAll('#otdBody .qslot')].length"); ok(' rows',d>0,d); await pg.screenshot(path='/tmp/moreshots/otd-%d-%s.png'%(w,sch)); ok(' no page errors',not pg.er,pg.er[:2]); await pg.context.close()
async def none(b,when):
    pg=await one(b,when,390,'dark','n'); ok('nothing on '+when[:10],await pg.evaluate("$('mOtd').hidden")); await pg.context.close()
async def main():
  async with async_playwright() as p:
    b=await launch(p); J=[wish(b,390,'dark'),wish(b,1240,'light'),ann(b,'2027-07-17T15:00:00',390,'dark',['tame-impala-currents']),ann(b,'2027-02-14T15:00:00',1240,'light',['tame-impala-the-slow-rush']),
      ann(b,'2027-10-02T15:00:00',390,'light',['pink-floyd-atom-heart-mother','radiohead-kid-a']),otd(b,'2027-01-05T14:00:00',390,'dark',['A month ago · 5 December 2026']),otd(b,'2027-12-05T14:00:00',1240,'light',['A year ago · 5 December 2026']),otd(b,'2027-07-17T14:00:00',390,'light',['Released']),none(b,'2027-01-02T14:00:00'),none(b,'2027-03-31T14:00:00')]
    for i in range(0,len(J),2): await asyncio.gather(*J[i:i+2])
    await b.close(); print('bad',bad)
asyncio.run(main())
