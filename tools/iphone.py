import json,urllib.request,time,re
import cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
s=open('index.html',encoding='utf8').read(); i=s.index('const CDS = ')+12; C=json.JSONDecoder().raw_decode(s[i:])[0]; D=json.load(open('discs.json'))
def get(u):
    for k in range(4):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/605.1.15','Referer':'https://j48gaming.github.io/'}),timeout=30).read()
        except Exception as e: err=e; time.sleep(2*(k+1))
    print('FAILED',u,err); return None
S=440; cols=4; CW=460; CH=530; rows=-(-len(C)//cols); f=lambda b,z: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'%('-Bold' if b else ''),z)
def fit(d,t,ft,w):
    if d.textlength(t,font=ft)<=w: return t
    while d.textlength(t+'…',font=ft)>w: t=t[:-1].rstrip()
    return t+'…'
ok=0
for part in range(2):
    L=C[part*24:part*24+24]; o=Image.new('RGB',(cols*CW+20,6*CH+20),(18,24,20)); d=ImageDraw.Draw(o)
    for n,c in enumerate(L):
        X=n%cols*CW+20; Y=n//cols*CH+16; v=D.get(c['id']); b=get(v['u']) if v else None; im=cv2.imdecode(np.frombuffer(b,np.uint8),1) if b else None
        if im is not None:
            h,w=im.shape[:2]; x,y,r=v['x']*w,v['y']*h,v['r']*w; M=np.float32([[S/(2*r),0,S/2-x*S/(2*r)],[0,S/(2*r),S/2-y*S/(2*r)]]); t=cv2.warpAffine(im,M,(S,S),flags=cv2.INTER_AREA if r*2>S else cv2.INTER_CUBIC); m=Image.new('L',(S*2,S*2),0); ImageDraw.Draw(m).ellipse((2,2,S*2-2,S*2-2),fill=255); o.paste(Image.fromarray(t[:,:,::-1]),(X,Y),m.resize((S,S))); ok+=1
        else: d.ellipse((X+4,Y+4,X+S-4,Y+S-4),outline=(90,110,98),width=3); d.text((X+S/2,Y+S/2),'waiting for your photo',font=f(0,26),fill=(150,170,158),anchor='mm')
        d.text((X+4,Y+S+8),fit(d,f"{part*24+n+1}. {c['t']}",f(1,27),S),font=f(1,27),fill=(234,240,236)); d.text((X+4,Y+S+42),fit(d,c['a'],f(0,22),S),font=f(0,22),fill=(150,168,158))
    o.save(f'shot-discs{part+1}.png')
print('drawn',ok,'of',len(C))
