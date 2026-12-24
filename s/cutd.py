import cv2,numpy as np
from PIL import Image,ImageOps,ImageDraw
im=ImageOps.exif_transpose(Image.open('/mnt/user-data/uploads/3a835301-image.jpg')).convert('RGB'); a=np.array(im)[:,:,::-1].copy(); H,W=a.shape[:2]; k=W/1659
R={'rihanna':(805,350,327,328),'sade':(813,1143,313,316),'unplugged':(865,1890,307,312)}
g=cv2.GaussianBlur(a,(5,5),0).astype(np.float32); rng=np.random.default_rng(1); tiles=[]
for n,(x,y,rx,ry) in R.items():
    x,y,rx,ry=x*k,y*k,rx*k,ry*k; P=[]
    for th in np.linspace(0,2*np.pi,720,endpoint=False):
        s=np.linspace(.94,1.06,90); X=x+np.cos(th)*rx*s; Y=y+np.sin(th)*ry*s
        if X.min()<1 or Y.min()<1 or X.max()>W-2 or Y.max()>H-2: continue
        v=cv2.remap(g,X.astype(np.float32)[None],Y.astype(np.float32)[None],1)[0]; d=np.abs(np.gradient(v,axis=0)).sum(1); i=d.argmax(); P.append((X[i],Y[i]))
    P=np.array(P,np.float32); best=None
    for _ in range(400):
        e=cv2.fitEllipse(P[rng.choice(len(P),12,False)]); (cx,cy),(d1,d2),an=e
        if not(.9<d1/(2*rx)<1.1 and .9<d2/(2*ry)<1.1): continue
        t=np.deg2rad(an); u=(P[:,0]-cx)*np.cos(t)+(P[:,1]-cy)*np.sin(t); w=-(P[:,0]-cx)*np.sin(t)+(P[:,1]-cy)*np.cos(t); err=np.abs(np.hypot(u/(d1/2),w/(d2/2))-1)*rx; c=(err<2).sum()
        if best is None or c>best[0]: best=(c,err<2)
    e=cv2.fitEllipse(P[best[1]]); (cx,cy),(d1,d2),an=e; print(n,best[0],len(P),[round(q,1) for q in (cx,cy,d1/2,d2/2,an)],'expected',round(x),round(y),round(rx),round(ry))
    S=640; t=np.deg2rad(an); sh=.994
    # unit circle -> ellipse, output turned so the text is upright
    yy,xx=np.mgrid[0:S,0:S].astype(np.float32); U=(xx-S/2+.5)/(S/2); V=(yy-S/2+.5)/(S/2); ox,oy=-V,U   # photo is turned a quarter to the right
    # ellipse axes back to photo coordinates with no extra rotation
    c,s=np.cos(t),np.sin(t); A=np.array([[c*c*d1/2+s*s*d2/2,c*s*(d1-d2)/2],[c*s*(d1-d2)/2,s*s*d1/2+c*c*d2/2]])*sh
    mx=(cx+A[0,0]*ox+A[0,1]*oy).astype(np.float32); my=(cy+A[1,0]*ox+A[1,1]*oy).astype(np.float32); o=cv2.remap(a,mx,my,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE); cv2.imwrite(f'cutd_{n}.png',o)
    m=np.zeros((S*2,S*2),np.uint8); cv2.circle(m,(S,S),S-1,255,-1,cv2.LINE_AA); m=cv2.resize(m,(S,S),interpolation=cv2.INTER_AREA)[:,:,None]/255; tiles.append((o*m+18*(1-m)).astype(np.uint8))
cv2.imwrite('cutd.png',np.hstack(tiles))
