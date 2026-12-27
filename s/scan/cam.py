# makes a pretend camera clip: the back of a case, slightly tilted and blurred, with a real EAN-13
from PIL import Image, ImageDraw, ImageFilter
import os; os.makedirs("/tmp/scantest",exist_ok=True)
import subprocess
def ean(d):
    L="0001101 0011001 0010011 0111101 0100011 0110001 0101111 0111011 0110111 0001011".split(); G=[x.translate(str.maketrans("01","10"))[::-1] for x in L]; R=[x.translate(str.maketrans("01","10")) for x in L]
    P="LLLLLL LLGLGG LLGGLG LLGGGL LGLLGG LGGLLG LGGGLL LGLGLG LGLGGL LGGLGL".split()[int(d[0])]
    return "101"+"".join((L if P[i]=="L" else G)[int(c)] for i,c in enumerate(d[1:7]))+"01010"+"".join(R[int(c)] for c in d[7:])+"101"
W,H=1280,960; im=Image.new("RGB",(W,H),(58,44,36)); case=Image.new("RGB",(1000,800),(24,26,34)); dr=ImageDraw.Draw(case)
for i in range(14): dr.rectangle([60,60+i*34,60+300+(i*53)%240,72+i*34],fill=(170,170,176))
b=ean("0724384960650"); x0,y0,m=560,560,4; dr.rectangle([x0-40,y0-20,x0+95*m+40,y0+170],fill=(236,234,228))
for i,c in enumerate(b):
    if c=="1": dr.rectangle([x0+i*m,y0,x0+i*m+m-1,y0+140],fill=(20,20,22))
im.paste(case.rotate(4,expand=True,resample=Image.BICUBIC,fillcolor=(58,44,36)),(100,40)); im=im.filter(ImageFilter.GaussianBlur(1.3)); im.save("/tmp/scantest/f.png")
subprocess.run("ffmpeg -y -loglevel error -loop 1 -i /tmp/scantest/f.png -t 2 -r 10 -pix_fmt yuvj420p -c:v mjpeg -q:v 3 /tmp/scantest/cam.mjpeg",shell=True,check=True)
