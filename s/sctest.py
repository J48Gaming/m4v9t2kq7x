import asyncio,sys; sys.path.insert(0,'/tmp/s'); from lib import *
import lib
from PIL import Image
lib.R=os.environ.get('SITE','/home/claude/m4v9t2kq7x/')
async def main():
  async with async_playwright() as p:
    b=await launch(p); pg=await page(b,'2026-12-23T22:50:00+03:00',390,420,scale=2)
    ids=await pg.evaluate("Object.keys(SC).map(k=>{const s=SC[k],c=CDS.find(c=>c.id===s.cd),i=c?c.tr.findIndex(t=>s.song.test(t[0])):-1;return [k,s.cd,i,c&&i>=0?c.tr[i][0]:null,c&&c.tr.slice(0,i).reduce((a,t)=>a+t[1],0),c&&i>=0?c.tr[i][1]:0,c?c.tr.filter(t=>s.song.test(t[0])).length:0]})")
    for x in ids: print(x)
    # play an album, jump into the song, and let the site find the scene by itself
    bad=0
    for k,cd,i,t,st,ln,n in ids:
        if i<0: bad+=1; continue
        r=await pg.evaluate("""([cd,at])=>{const c=CDS.find(x=>x.id===cd),now=Date.now();syncedLast=null;try{Q.now=null;Q.pause=null}catch(e){}plays=[{id:'t'+Math.random().toString(36).slice(2,8),kind:'album',cd:c.id,artist:c.a,title:c.t,t:now-at*1000,secs:c.sec,mins:c.m,day:dayStr(new Date())}];SEASON.tick();return SEASON.state()}""",[cd,st+ln*.55])
        for _ in range(60):
            if r['scene']==k: break
            await pg.wait_for_timeout(50); r=await pg.evaluate('SEASON.state()')   # the drawing is fetched first
        ok=r['scene']==k and abs(r['p']-.55)<.06; bad+=not ok; print('ok ' if ok else 'BAD',k,r['scene'],r['p'])
    r=await pg.evaluate("()=>{plays=[];SEASON.tick();return SEASON.state()}"); await pg.clock.run_for(2500); print('back to meadow',r['scene']==''and not await pg.evaluate("document.getElementById('sz').classList.contains('song')"),'bad',bad,pg.er)
    await b.close()
asyncio.run(main())
