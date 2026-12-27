# pictures of the landscape in a forced weather state: python3 wxsc.py <out.png> [w,scheme,date[,name]] ...  (default: a full sheet)
import sys,asyncio; sys.path.insert(0,'/tmp/s'); from lib import *
from PIL import Image
WX={'none':None,'clear':dict(weather_code=0,cloud_cover=2,precipitation=0,wind_speed_10m=6,wind_direction_10m=250),
'scattered':dict(weather_code=2,cloud_cover=45,precipitation=0,wind_speed_10m=14,wind_direction_10m=260),
'overcast':dict(weather_code=3,cloud_cover=100,precipitation=0,wind_speed_10m=14,wind_direction_10m=260),
'rain':dict(weather_code=61,cloud_cover=96,precipitation=.4,wind_speed_10m=16,wind_direction_10m=270),
'heavy':dict(weather_code=65,cloud_cover=100,precipitation=3,wind_speed_10m=32,wind_direction_10m=260),
'storm':dict(weather_code=95,cloud_cover=100,precipitation=2,wind_speed_10m=26,wind_direction_10m=80),
'fog':dict(weather_code=45,cloud_cover=70,precipitation=0,wind_speed_10m=3,wind_direction_10m=200),
'snow':dict(weather_code=73,cloud_cover=100,precipitation=.4,wind_speed_10m=9,wind_direction_10m=300)}
async def shot(b,w,sch,when,names,full=False):
    h=844 if w<700 else 800; pg=await page(b,when,w,h,sch,scale=2 if w<700 else 1,ls={'cdlog-theme':sch}); out=[]
    for n in names:
        await pg.evaluate("w=>{if(SEASON.wx)SEASON.wx(w,true);SEASON.wake()}",WX[n]); await pg.clock.run_for(2600); await pg.wait_for_timeout(1500)
        await pg.screenshot(path='/tmp/s/z_wx.png',clip=dict(x=0 if w<700 else 280,y=60 if w<700 else 0,width=w if w<700 else w-280,height=230 if w<700 else 270)); im=Image.open('/tmp/s/z_wx.png').convert('RGB'); im.load(); out.append(im)
    if pg.er: print('ERR',pg.er)
    await pg.context.close(); return out
def sheet(rows,f):
    W=max(sum(i.width+6 for i in r) for r in rows); H=sum(r[0].height+6 for r in rows); s=Image.new('RGB',(W,H),(128,0,128)); y=0
    for r in rows:
        x=0
        for i in r: s.paste(i,(x,y)); x+=i.width+6
        y+=r[0].height+6
    s.save(f)
async def main():
  async with async_playwright() as p:
    b=await launch(p); f=sys.argv[1]; rows=[]
    for a in sys.argv[2:]:
        w,sch,when,names=a.split(',',3); rows.append(await shot(b,int(w),sch,when+':00+03:00',names.split(',')))
    sheet(rows,f); await b.close()
if __name__=='__main__': asyncio.run(main())
