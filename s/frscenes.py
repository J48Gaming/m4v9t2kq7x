# every song scene in the friends page's now card, one picture sheet
src=open('/tmp/s/frlive.py').read().split("async def main_")[0]; exec(src)
import io
from PIL import Image
async def go():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); w=World(); w.lrc=False; w.play("coldplay-parachutes",100,log=False); p=await page(b,w)
    sc=re.findall(r'SC\["([^"]+)"\] = \{ cd: "([^"]+)", song: /(.+?)/i',open(R+'scenes.js').read()); ims=[]; bad=[]; slow=[]
    for k,cd,rx in sc:
      rx=rx.replace("\\u2019","’"); el,ln=at(cd,rx,.6); w.play(cd,el,log=False)
      await p.evaluate("([cd,t])=>{localStorage.setItem('cdf-live-last',JSON.stringify({cd,t}));return readLive()}",[cd,w.live["t"]]); await p.wait_for_timeout(500); await p.evaluate("()=>renderNow()")
      for _ in range(20):
        if await p.evaluate("()=>scenes.state.cur")==k: break
        await p.wait_for_timeout(250); await p.evaluate("()=>renderNow()")
      else: bad.append(k); continue
      await p.wait_for_timeout(1700); ims.append(Image.open(io.BytesIO(await p.locator("#now").screenshot(type="jpeg"))).convert('RGB').crop((0,0,716,700)).resize((239,233)))
      ms=await p.evaluate("(k)=>{const s=SC[k],c=document.createElement('canvas');c.width=712;c.height=364;const g=c.getContext('2d'),h=skit(1);s.move(g,356,182,1,h,9,.5);const t=performance.now();for(let i=0;i<20;i++)s.move(g,356,182,1,h,100+i/30,.5);return (performance.now()-t)/20}",k)
      if ms>6: slow.append((k,round(ms,1)))
    S=Image.new('RGB',(10*243,-(-len(ims)//10)*237))
    for i,m in enumerate(ims): S.paste(m,(i%10*243,i//10*237))
    S.save('/tmp/fr/scenes.png'); print(len(ims),'of',len(sc),'bad',bad,'slow',slow,'errors',p.er)
asyncio.run(go())
