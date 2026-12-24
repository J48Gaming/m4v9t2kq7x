# usage: python3 bench.py myfile.js out.png   -> contact sheet: each prop by day (t=1.0), by night (t=2.3) and in light mode, 3x size
import asyncio,sys
from playwright.async_api import async_playwright
src=open(sys.argv[1]).read(); out=sys.argv[2]
H="<body style='margin:0;background:#0f1411'><canvas id=c></canvas><script>"+open('/tmp/s/props/kit.js').read()+"\nconst P={};\n"+src+"""
const ids=Object.keys(P),S=3,W=80,HH=66,cols=5,c=document.getElementById('c');c.width=cols*(W*3+6)*S;c.height=Math.ceil(ids.length/cols)*(HH+12)*S;const g=c.getContext('2d');window.err=[];
ids.forEach((id,n)=>[0,1,2].forEach(m=>{const x0=(n%cols)*(W*3+6)+m*W,y0=Math.floor(n/cols)*(HH+12);g.save();g.scale(S,S);g.translate(x0,y0);g.beginPath();g.rect(0,0,W-1,HH);g.clip();
const o=[{up:1,low:0,snow:0,lt:false,bg:[15,20,17],sky:[143,193,220]},{up:0,low:0,snow:1,lt:false,bg:[7,10,8],sky:[44,74,114]},{up:1,low:0,snow:0,lt:true,bg:[243,246,244],sky:[143,193,220]}][m];
const q=g.createLinearGradient(0,0,0,HH);const s=o.sky.map((v,i)=>v*(o.lt?.9:.62)+o.bg[i]*(o.lt?.1:.38));q.addColorStop(0,'rgb('+s+')');q.addColorStop(1,'rgb('+s.map(v=>v*1.1)+')');g.fillStyle=q;g.fillRect(0,0,W,HH);
o.g=g;const k=kit(o),sky=P[id].sky;g.fillStyle=k.T(o.snow?'#eef4fa':'#5b9350');if(!sky)g.fillRect(0,HH-12,W,12);g.translate(W/2,sky?HH/2:HH-10);g.lineCap='round';g.lineJoin='round';try{P[id](g,k,m===1?2.3:1)}catch(e){err.push(id+': '+e)}g.restore();
g.save();g.scale(S,S);g.fillStyle='#cfd8d2';g.font='6px sans-serif';if(!m)g.fillText(id+(P[id].sky?' (sky)':''),x0,y0+HH+8);g.restore()}));
let mx=0,wh='';ids.forEach(id=>{const a=performance.now();for(let i=0;i<200;i++){g.save();P[id](g,kit({up:1,low:0,snow:0,lt:false,bg:[0,0,0],sky:[9,9,9],g}),i/30);g.restore()}const d=(performance.now()-a)/200;if(d>mx){mx=d;wh=id}});window.done=ids.length+' props, slowest '+wh+' '+mx.toFixed(2)+' ms';
</script>"""
# note: the speed loop draws over the sheet, so take the picture from a copy
H=H.replace("let mx=0,wh='';","const keep=document.createElement('canvas');keep.width=c.width;keep.height=c.height;keep.getContext('2d').drawImage(c,0,0);let mx=0,wh='';").replace("window.done=ids","g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,c.width,c.height);g.drawImage(keep,0,0);window.done=ids")
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); g=await b.new_page(); g.on('pageerror',lambda e:print('ERROR',e)); await g.set_content(H); print(await g.evaluate("window.done"),await g.evaluate("window.err")); await g.locator('#c').screenshot(path=out); await b.close()
asyncio.run(main())
