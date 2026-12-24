import cv2,numpy as np
from PIL import Image,ImageOps
im=ImageOps.exif_transpose(Image.open('/mnt/user-data/uploads/2e443950-image.jpg')).convert('RGB'); a=np.array(im)[:,:,::-1].copy(); H,W=a.shape[:2]; k=W/2156; print(W,H)
x,y,rx,ry=1034*k,735*k,430*k,400*k; g=cv2.cvtColor(cv2.GaussianBlur(a,(5,5),0),cv2.COLOR_BGR2GRAY).astype(np.float32); P=[]
for th in np.linspace(0,2*np.pi,720,endpoint=False):
    s=np.linspace(.93,1.06,130); X=(x+np.cos(th)*rx*s).astype(np.float32)[None]; Y=(y+np.sin(th)*ry*s).astype(np.float32)[None]; v=cv2.remap(g,X,Y,1)[0]; d=np.convolve(v,[1,1,1,0,-1,-1,-1],'same')*-1; d[:4]=d[-4:]=0; i=np.argmin(-(-d)) if False else np.argmax(np.convolve(v,[-1,-1,-1,0,1,1,1],'same')[4:-4])+4; P.append((X[0,i],Y[0,i]))
P=np.array(P,np.float32); rng=np.random.default_rng(2); best=None
for _ in range(800):
    (cx,cy),(d1,d2),an=cv2.fitEllipse(P[rng.choice(len(P),10,False)])
    if not(.85<d1/(2*ry)<1.12 and .85<d2/(2*rx)<1.12): continue
    t=np.deg2rad(an); u=(P[:,0]-cx)*np.cos(t)+(P[:,1]-cy)*np.sin(t); w=-(P[:,0]-cx)*np.sin(t)+(P[:,1]-cy)*np.cos(t); e=np.abs(np.hypot(u/(d1/2),w/(d2/2))-1)*rx; c=(e<2).sum()
    if best is None or c>best[0]: best=(c,e<2)
(cx,cy),(d1,d2),an=cv2.fitEllipse(P[best[1]]); cx-=3.5*k; cy-=3.5*k; print(best[0],'of',len(P),[round(q/k,1) for q in (cx,cy,d1/2,d2/2)],round(an,1))
S=640; t=np.deg2rad(an); rot=np.deg2rad(4.5); yy,xx=np.mgrid[0:S,0:S].astype(np.float32); U=(xx-S/2+.5)/(S/2); V=(yy-S/2+.5)/(S/2); ox=U*np.cos(rot)-V*np.sin(rot); oy=U*np.sin(rot)+V*np.cos(rot); c,s=np.cos(t),np.sin(t)
A=np.array([[c*c*d1/2+s*s*d2/2,c*s*(d1-d2)/2],[c*s*(d1-d2)/2,s*s*d1/2+c*c*d2/2]])*.982
o=cv2.remap(a,(cx+A[0,0]*ox+A[0,1]*oy).astype(np.float32),(cy+A[1,0]*ox+A[1,1]*oy).astype(np.float32),cv2.INTER_AREA if False else cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE); cv2.imwrite('cutd_atom.png',o)
m=np.zeros((S*2,S*2),np.uint8); cv2.circle(m,(S,S),S-1,255,-1,cv2.LINE_AA); m=cv2.resize(m,(S,S),interpolation=cv2.INTER_AREA)[:,:,None]/255; cv2.imwrite('cutd_atom_view.png',(o*m+18*(1-m)).astype(np.uint8))
