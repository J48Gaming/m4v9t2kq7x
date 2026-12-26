import asyncio,sys,random; sys.path.insert(0,'/tmp/s'); from lib import *
from PIL import Image,ImageChops
ok=bad=0
def T(n,c,x=''):
    global ok,bad
    if c: ok+=1
    else: bad+=1
    print(('ok  ' if c else 'FAIL'),n,x if not c or x else '',flush=True)
ST="SEASON.state()"
async def main():
  async with async_playwright() as p:
    b=await launch(p)
    # 1. covers are identical with the season on and off
    for w,h,sch in ((390,844,'dark'),(1280,800,'dark'),(390,844,'light')):
      im=[]; pg=await page(b,'2026-12-23T14:00:00+03:00',w,h,sch); await pg.clock.run_for(4000); await pg.wait_for_timeout(2500); await pg.evaluate("document.querySelectorAll('#toast').forEach(e=>e.remove())")
      for v in ('visible','hidden'):
        await pg.evaluate("v=>{document.getElementById('sz').style.visibility=v}",v); bx=await pg.evaluate("(()=>{const r=document.querySelector('#grid').getBoundingClientRect();return [r.x,r.y,r.width]})()")
        await pg.screenshot(path='/tmp/s/z.png'); i=Image.open('/tmp/s/z.png').convert('RGB'); i.load(); im.append(i.crop((int(bx[0]),int(bx[1])+1,int(bx[0]+bx[2]),int(bx[1])+360)))
      await pg.context.close()
      d=ImageChops.difference(im[0],im[1]).convert('L').point(lambda v:255 if v>6 else 0).getbbox(); T(f'{w} {sch} covers untouched',d is None,d)
    # 2. every day of the year, at four hours
    pg=await page(b,'2026-12-01T00:10:00+03:00'); er=await pg.evaluate("""async()=>{const bad=[];const o=Date.now();const real=Date.now;let mx=0;for(let d=0;d<366;d++)for(const h of [3,6.4,12,17.3,21]){const t=o+d*864e5+h*36e5;Date.now=()=>t;try{const y=SEASON.yearAt(t);for(const k of ['snow','bloom','leaf','turn','fallen','green','tall'])if(!(y[k]>=0&&y[k]<=1))bad.push([d,k,y[k]]);if(h===12&&d%6===0||d%40===0){const a=performance.now();SEASON.tick();mx=Math.max(mx,performance.now()-a)}}catch(e){bad.push([d,h,String(e)])}}Date.now=real;return {bad:bad.slice(0,5),mx}}""")
    T('366 days x 5 hours',not er['bad'] and not pg.er,str(er)+str(pg.er)); await pg.context.close()
    j=[]
    pg=await page(b); 
    j=await pg.evaluate("""()=>{const o=[],t0=Date.UTC(2026,11,1);let a=SEASON.yearAt(t0),mx={};for(let d=1;d<800;d++){const y=SEASON.yearAt(t0+d*864e5);for(const k in y)if(typeof y[k]==='number'&&k!=='hour'){mx[k]=Math.max(mx[k]||0,Math.abs(y[k]-a[k]))}a=y}return mx}"""); T('no jumps from day to day',max(j.values())<.1,j)
    # 3. loop stops when nobody can see it
    await pg.mouse.move(100,300); await pg.wait_for_timeout(400); T('runs',(await pg.evaluate(ST))['run'])
    await pg.evaluate("scrollTo(0,900)"); await pg.wait_for_timeout(500); T('stops off screen',not (await pg.evaluate(ST))['run'])
    await pg.evaluate("scrollTo(0,0)"); await pg.wait_for_timeout(500); T('starts again',(await pg.evaluate(ST))['run'])
    fps=await pg.evaluate("""()=>new Promise(r=>{let n=0,t0=performance.now(),w=0,l=t0;const f=(t)=>{n++;w=Math.max(w,t-l);l=t;if(t-t0<3000)requestAnimationFrame(f);else r([Math.round(n/3),Math.round(w)])};requestAnimationFrame(f)})"""); T('smooth',fps[0]>=40,fps)
    await pg.wait_for_timeout(22500); T('rests after 20 s',not (await pg.evaluate(ST))['run'] and await pg.evaluate("document.documentElement.classList.contains('szrest')"))
    # 4. switch
    await pg.evaluate("document.getElementById('mSeason').click()"); s=await pg.evaluate(ST); T('switch off',s['hidden'] and not s['run'],s)
    y0=await pg.evaluate("document.querySelector('#grid').getBoundingClientRect().top"); y0-=await pg.evaluate("document.getElementById('top').getBoundingClientRect().bottom"); T('no gap when off',y0<20,y0)
    await pg.evaluate("document.getElementById('mSeason').click()"); await pg.wait_for_timeout(500); s=await pg.evaluate(ST); T('switch on',not s['hidden'] and s['W']>0,s)
    # 5. tapping
    bx=await pg.evaluate("(()=>{const r=document.getElementById('sz').getBoundingClientRect();return [r.x,r.y,r.width,r.height]})()"); n0=len(pg.sent)
    await pg.evaluate("SEASON.setScene('','')")   # the playing CD may have a song scene; the tree is only there without one
    await pg.mouse.click(bx[0]+bx[2]*.74,bx[1]+bx[3]*.5); await pg.wait_for_timeout(250); s=await pg.evaluate(ST); T('tree tap shakes snow off',s['bits'].get('lump',0)>8,s); T('tree tap logs nothing',len(pg.sent)==n0)
    for i in range(12): await pg.mouse.click(bx[0]+bx[2]*.74,bx[1]+bx[3]*.5)
    await pg.wait_for_timeout(300); s=await pg.evaluate(ST); T('fast taps stay bounded',sum(s['bits'].values())<110,s)
    T('no overflow',await pg.evaluate("document.documentElement.scrollWidth<=innerWidth")); T('errors',not pg.er,pg.er); await pg.context.close()
    # 6. sizes
    for w,h in ((320,568),(375,667),(430,932),(768,1024),(899,700),(900,700),(1440,900),(2200,1200),(844,390)):
      pg=await page(b,None,w,h); s=await pg.evaluate(ST); g=await pg.evaluate("(()=>{const a=document.querySelector('#sz .v').getBoundingClientRect(),t=document.querySelector('#top').getBoundingClientRect(),g=document.querySelector('#grid .tile').getBoundingClientRect();return {gap:Math.round(g.top-a.bottom),over:document.documentElement.scrollWidth-innerWidth}})()"); T(f'size {w}x{h}',not pg.er and s['W']>0 and g['over']<=0 and 0<=g['gap']<16,str(s['W'])+str(g)+str(pg.er)); await pg.context.close()
    # 7. rotate, theme flip
    pg=await page(b); 
    for w,h in ((844,390),(390,844),(1280,800),(390,844)): await pg.set_viewport_size({'width':w,'height':h}); await pg.wait_for_timeout(250)
    await pg.wait_for_timeout(300); s=await pg.evaluate(ST); T('rotate',s['W']==390,s)
    await pg.emulate_media(color_scheme='light'); await pg.wait_for_timeout(300); await pg.emulate_media(color_scheme='dark'); await pg.wait_for_timeout(300); T('theme flip',not pg.er,pg.er)
    # 8. search, sheets, drawer
    await pg.fill('#find','nirvana'); await pg.wait_for_timeout(400); await pg.fill('#find','zzzzz'); await pg.wait_for_timeout(300); await pg.fill('#find',''); await pg.wait_for_timeout(300); T('search',not pg.er,pg.er)
    await pg.click('#mbtn'); await pg.wait_for_timeout(500); T('menu shows Seasons',(await pg.inner_text('#mSeason')).strip().startswith('Seasons')); await pg.context.close()
    # 9. reduced motion
    pg=await page(b,reduced='reduce'); s=await pg.evaluate(ST); T('reduced motion: still picture',not s['run'] and not s['hidden'] and not s['bits'],s); await pg.context.close()
    # 10. lamp follows play and pause
    pg=await page(b); await pg.evaluate("()=>{localStorage.removeItem('x');logAlbum('green-day-american-idiot')}"); await pg.wait_for_timeout(700); T('window lit while playing',(await pg.evaluate(ST))['lit'])
    a=await pg.evaluate("plays.length"); await pg.evaluate("removePlay(plays[plays.length-1].id)"); await pg.wait_for_timeout(700); T('dark after undo',not (await pg.evaluate(ST))['lit'] or await pg.evaluate("!!nowPlaying()"),a); T('errors 10',not pg.er,pg.er); await pg.context.close()
    # 11. Tame Impala month
    for d,want in (('2027-05-01',0),('2027-05-20',1),('2027-06-09',1),('2027-06-11',0)):
      pg=await page(b,d+'T14:00:00+03:00'); await pg.clock.run_for(1500); n=await pg.evaluate("[document.querySelectorAll('.tile.ta').length,document.querySelectorAll('.tile[data-id^=\"tame-impala\"]').length,(document.querySelector('.tile.ta')||{style:{getPropertyValue(){}}}).style.getPropertyValue('--th')]"); T('tame '+d,(n[0]>0)==bool(want) and n[1]>=3 and (not want or n[0]==n[1]),n); await pg.context.close()
    # 12. random taps for a while
    random.seed(4)
    for w,h in ((390,844),(1280,800)):
      pg=await page(b,None,w,h)
      for i in range(160):
        a=random.random()
        if a<.75: await pg.mouse.click(random.random()*w,random.random()*h)
        elif a<.9: await pg.mouse.wheel(0,random.randint(-900,900))
        else: await pg.keyboard.press('Escape')
        if i%20==0: await pg.wait_for_timeout(200)
      await pg.wait_for_timeout(500); T(f'160 random actions {w}',not pg.er and 'index' in pg.url or not pg.er,str(pg.er)[:300]+pg.url); await pg.context.close()
    print(ok,'ok',bad,'failed'); await b.close()
asyncio.run(main())
