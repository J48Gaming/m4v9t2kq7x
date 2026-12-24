# usage: python3 bench.py myfile.js out.png  -> each scene: phone at 3 moments (song start, middle, near the end), then a wide screen once
import asyncio,sys
from playwright.async_api import async_playwright
src=open(sys.argv[1]).read(); out=sys.argv[2]
H="<body style='margin:0;background:#0f1411'><canvas id=c></canvas><script>"+open('/tmp/s/sc/kit.js').read()+"\nconst SC={};\n"+src+"""
const ids=Object.keys(SC),S=2,c=document.getElementById('c'),RH=182+8;c.width=1200*S;c.height=ids.length*(RH+150)*S;const o=c.getContext('2d');window.err=[];let slow=[];
const one=(id,W,Hh,u,p,t)=>{const a=document.createElement('canvas'),b=document.createElement('canvas');a.width=b.width=W*S;a.height=b.height=Hh*S;const g=a.getContext('2d'),m=b.getContext('2d');g.scale(S,S);m.scale(S,S);const k=skit(u);const t0=performance.now();try{g.save();SC[id].back(g,W,Hh,u,k);g.restore()}catch(e){err.push(id+' back '+e)}const t1=performance.now();let mv=0;try{for(let i=0;i<30;i++){m.clearRect(0,0,W,Hh);m.save();SC[id].move(m,W,Hh,u,k,t-1+i/30,p);m.restore()}}catch(e){err.push(id+' move '+e)}mv=(performance.now()-t1)/30;slow.push(id+' W'+W+' back '+(t1-t0).toFixed(0)+' ms, move '+mv.toFixed(2)+' ms');fadeEdges(g,W,Hh,u);fadeEdges(m,W,Hh,u);const r=document.createElement('canvas');r.width=W*S;r.height=Hh*S;const q=r.getContext('2d');q.drawImage(a,0,0);q.drawImage(b,0,0);return r};
ids.forEach((id,n)=>{const y=n*(RH+150);[[.04,6],[.5,120.4],[.93,221.7]].forEach((x,i)=>o.drawImage(one(id,390,182,1,x[0],x[1]),i*398*S,y*S));const w=one(id,1160,248,1.42,.6,150.2);o.drawImage(w,0,(y+186)*S,600*S,128*S);o.save();o.scale(S,S);o.fillStyle='#fff';o.font='13px sans-serif';o.fillText(id,612,y+200);o.fillText('wide: left. Search bar covers the top 58 px on the phone.',612,y+220);o.restore()});window.done=slow.filter((s,i)=>i%4===0||i%4===3).join('\\n');
</script>"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); g=await b.new_page(); g.on('pageerror',lambda e:print('ERROR',e)); await g.set_content(H); print(await g.evaluate("window.done")); print('errors',await g.evaluate("window.err")); await g.locator('#c').screenshot(path=out); await b.close()
asyncio.run(main())
