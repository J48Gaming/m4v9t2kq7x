import sys, asyncio; sys.path.insert(0,'/tmp/s'); from lib import *
import lib
from PIL import Image
lib.R='/home/claude/m4v9t2kq7x/'
async def main():
  async with async_playwright() as p:
    b=await launch(p)
    for name,w,h,cols in (('light',390,330,4),):
      pg=await page(b,'2026-12-23T22:50:00+03:00',w,h,scale=1.5,scheme='light',ls={'cdlog-theme':'light'})
      ids=await pg.evaluate("Object.keys(SC).map(k=>{const s=SC[k],c=CDS.find(c=>c.id===s.cd),i=c.tr.findIndex(t=>s.song.test(t[0]));return [k,s.cd,c.tr.slice(0,i).reduce((a,t)=>a+t[1],0),c.tr[i][1]]})")
      ims=[]
      for k,cd,st,ln in ids:
        await pg.evaluate("""([cd,at])=>{const c=CDS.find(x=>x.id===cd),now=Date.now();syncedLast=null;try{Q.now=null;Q.pause=null}catch(e){}plays=[{id:'t'+Math.random().toString(36).slice(2,8),kind:'album',cd:c.id,artist:c.a,title:c.t,t:now-at*1000,secs:c.sec,mins:c.m,day:dayStr(new Date())}];SEASON.tick();SEASON.wake()}""",[cd,st+ln*.6])
        await pg.wait_for_timeout(250)
        await pg.clock.run_for(1900); f=f'/tmp/s/rs_{name}_{k}.png'; await pg.screenshot(path=f); ims.append(Image.open(f).convert('RGB'))
      a=ims[0]; H=a.height; s=Image.new('RGB',(cols*(a.width+8),-(-len(ims)//cols)*(H+8)))
      for i,m in enumerate(ims): s.paste(m,((i%cols)*(a.width+8),(i//cols)*(H+8)))
      s.save(f'/tmp/s/real_{name}.png'); print(name,s.size,pg.er)
    await b.close()
asyncio.run(main())
