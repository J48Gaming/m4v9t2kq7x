import asyncio,sys; sys.path.insert(0,'/tmp/s'); from lib import *
import lib,base64
lib.R='/tmp/s/final/'
async def main():
  async with async_playwright() as p:
    b=await launch(p); pg=await page(b,None,390,844)
    d=await pg.evaluate("""async()=>{const N=Shelf.WEAR_NAMES,cols=5,CW=250,CH=280,S=2,c=document.createElement('canvas');c.width=(cols*CW+10)*S;c.height=(5*CH+10)*S;const g=c.getContext('2d');g.scale(S,S);g.fillStyle='#121814';g.fillRect(0,0,c.width,c.height);const pal=[['#2d4f7c','#d8b25a'],['#7c2d3a','#e6c9a8'],['#2f5d46','#c8dca0'],['#4a3a6b','#e09ab5'],['#20262b','#c9563c']];
      N.forEach((n,i)=>{const x=i%cols*CW+10,y=Math.floor(i/cols)*CH+10,W=CW-12,p=pal[(i*3+Math.floor(i/5))%5];g.save();g.beginPath();g.roundRect(x,y,W,W,8);g.clip();const q=g.createLinearGradient(x,y,x,y+W);q.addColorStop(0,p[0]);q.addColorStop(1,'#11161a');g.fillStyle=q;g.fillRect(x,y,W,W);g.fillStyle=p[1];g.globalAlpha=.9;g.beginPath();g.arc(x+W*.56,y+W*.42,W*.2,0,7);g.fill();g.globalAlpha=.75;g.fillRect(x,y+W*.72,W,W*.05);g.globalAlpha=1;const v=Shelf.drawWear(CDS[i].id,.95,i),cv=v&&v.getContext?v:Array.isArray(v)?v[0]:v;g.drawImage(cv,x,y,W,W);g.restore();
      g.font='700 14px "DejaVu Sans"';g.fillStyle='#eaf0ec';g.fillText((i+1)+'. '+n[0].toUpperCase()+n.slice(1),x+2,y+W+20)});return c.toDataURL('image/png')}""")
    open('/tmp/s/4_The_25_wear_patterns.png','wb').write(base64.b64decode(d.split(',')[1])); print('ok',pg.er)
    await b.close()
asyncio.run(main())
