import asyncio,sys,glob,os,base64,time,json
from playwright.async_api import async_playwright
L=[('posthumous','Posthumous Forgiveness','Tame Impala'),('sparks','Sparks','Coldplay'),('jigsaw','Jigsaw Falling Into Place','Radiohead'),('bring-me','Bring Me to Life','Evanescence'),('enemy','Enemy','Imagine Dragons, Arcane'),('war-pigs','War Pigs','Black Sabbath'),('god-is-dead','God Is Dead?','Black Sabbath'),('ennemie','Ma Meilleure Ennemie','Stromae, Pomme'),('still-blues','Still Got the Blues','Gary Moore'),('cant-stop',"Can't Stop",'Red Hot Chili Peppers'),('grenade','Grenade','Bruno Mars'),('hotel','Hotel California','Eagles'),('eventually','Eventually','Tame Impala'),('paranoid','Paranoid','Black Sabbath'),('my-old-ways','My Old Ways','Tame Impala'),('zeitgeist','Zeitgeist','Black Sabbath'),('instant-crush','Instant Crush','Daft Punk'),('giorgio','Giorgio by Moroder','Daft Punk'),('give-life', 'Give Life Back to Music', 'Daft Punk'), ('game-of-love', 'The Game of Love', 'Daft Punk'), ('within', 'Within', 'Daft Punk'), ('lose-yourself', 'Lose Yourself to Dance', 'Daft Punk'), ('touch', 'Touch', 'Daft Punk'), ('get-lucky', 'Get Lucky', 'Daft Punk'), ('right-place', 'Everything in Its Right Place', 'Radiohead'), ('kid-a', 'Kid A', 'Radiohead'), ('disappear', 'How to Disappear Completely', 'Radiohead'), ('motion-picture', 'Motion Picture Soundtrack', 'Radiohead'), ('thousand-years', 'A Thousand Years', 'Sting'), ('brand-new-day', 'Brand New Day', 'Sting')]
FPS=30;SEC=8;N=FPS*SEC;FW,FH=1920,1080
HTML='<style>body{margin:0;background:#0f1411}</style><script>'+open('/tmp/s/sc/kit.js').read()+'const SC={};\n'+'\n'.join(open(f).read() for f in sorted(glob.glob('/tmp/s/sc/*.js')) if os.path.basename(f) not in('kit.js','demo.js'))+"""
const W=390,H=182,S=1920/390,mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
let A,B,O=mk(1920,1080),k,cur;
function prep(id){cur=id;A=mk(1920,Math.round(H*S));B=mk(A.width,A.height);k=skit(1);const g=A.getContext('2d');g.setTransform(S,0,0,S,0,0);g.save();SC[id].back(g,W,H,1,k);g.restore();fadeEdges(g,W,H,1)}
function shot(t,p,al,name,by){const m=B.getContext('2d');m.setTransform(S,0,0,S,0,0);m.clearRect(0,0,W,H);m.save();SC[cur].move(m,W,H,1,k,t,p);m.restore();fadeEdges(m,W,H,1);
 const o=O.getContext('2d');o.globalAlpha=1;o.fillStyle='#0f1411';o.fillRect(0,0,1920,1080);o.globalAlpha=al;const y=1080-A.height-24;o.drawImage(A,0,y);o.drawImage(B,0,y);
 o.fillStyle='#f3f5f2';o.font='600 62px Inter,sans-serif';o.fillText(name,80,112);o.fillStyle='#a3aea6';o.font='400 38px Inter,sans-serif';o.fillText(by,80,168);
 o.fillStyle='rgba(255,255,255,.16)';o.beginPath();o.roundRect(80,200,420,6,3);o.fill();o.fillStyle='#7fc79a';o.beginPath();o.roundRect(80,200,Math.max(6,420*p),6,3);o.fill();return O.toDataURL('image/jpeg',.93)}
</script>"""
async def main():
  part,mode,NP=int(sys.argv[1]),sys.argv[2],int(sys.argv[3]) if len(sys.argv)>3 else 2; only=sys.argv[4].split(',') if len(sys.argv)>4 else None
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--disable-background-networking']); g=await b.new_page(); g.on('pageerror',lambda e:print('ERR',e)); await g.set_content(HTML)
    if mode=='test':
      from PIL import Image; import io
      ims=[]
      for i,(id,n,by) in enumerate(L):
        await g.evaluate('id=>prep(id)',id); t0=time.time()
        for f in range(6): r=await g.evaluate('a=>shot(...a)',[12+f/30,.5+f/240,1,n,by])
        print(id,round((time.time()-t0)/6*1000),'ms'); ims.append(Image.open(io.BytesIO(base64.b64decode(r.split(',')[1]))).resize((640,360)))
        if i==0: Image.open(io.BytesIO(base64.b64decode(r.split(',')[1]))).save('one.png')
      s=Image.new('RGB',(1920,360*6)); [s.paste(m,(640*(i%3),360*(i//3))) for i,m in enumerate(ims)]; s.save('test.png')
    else:
      for i,(id,n,by) in enumerate(L):
        if (only and id not in only) or i%NP!=part or os.path.exists(f'v{i:02}.mp4'): continue
        await g.evaluate('id=>prep(id)',id); t0=time.time()
        ff=await asyncio.create_subprocess_exec('ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','format=yuv420p','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p','-video_track_timescale','30000',f'tmp{i:02}.mp4',stdin=asyncio.subprocess.PIPE)
        for f in range(N):
          x=f/(N-1); al=min(1,(f+1)/12,(N-f)/12); pr=max(0,min(1,(x*SEC-.4)/(SEC-1.4)))
          r=await g.evaluate('a=>shot(...a)',[10+f/30,pr,al,n,by]); ff.stdin.write(base64.b64decode(r.split(',')[1])); await ff.stdin.drain()
        ff.stdin.close()
        if await ff.wait()==0: os.rename(f'tmp{i:02}.mp4',f'v{i:02}.mp4'); print(id,round(time.time()-t0),'s',flush=True)
    await b.close()
asyncio.run(main())
