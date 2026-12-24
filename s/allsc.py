import asyncio,sys,glob,os,base64
from playwright.async_api import async_playwright
fs=sorted(f for f in glob.glob('/tmp/s/sc/*.js') if os.path.basename(f) not in('kit.js','demo.js'))
only=sys.argv[2].split(',') if len(sys.argv)>2 else None
if only: fs=[f for f in fs if os.path.basename(f)[:-3] in only]
ps=[float(x) for x in (sys.argv[3].split(',') if len(sys.argv)>3 else ['.1','.55','.92'])]
JS="""([ids,ps,wide])=>{const S=2,W=390,HH=182,n=ps.length,cw=W+8,ch=HH+8,cols=n,c=document.createElement('canvas');c.width=(cols*cw)*S;c.height=ids.length*ch*S;const o=c.getContext('2d');o.fillStyle='#0f1411';o.fillRect(0,0,c.width,c.height);const er=[];ids.forEach((id,y)=>ps.forEach((p,x)=>{const a=document.createElement('canvas'),b=document.createElement('canvas');a.width=b.width=W*S;a.height=b.height=HH*S;const g=a.getContext('2d'),m=b.getContext('2d');g.scale(S,S);m.scale(S,S);const k=skit(1);try{g.save();SC[id].back(g,W,HH,1,k);g.restore();m.save();SC[id].move(m,W,HH,1,k,p*240+3.3,p);m.restore()}catch(e){er.push(id+e)}fadeEdges(g,W,HH,1);fadeEdges(m,W,HH,1);o.drawImage(a,x*cw*S,y*ch*S);o.drawImage(b,x*cw*S,y*ch*S);if(!x){o.font='26px sans-serif';o.fillStyle='#fff';o.fillText(id,12,y*ch*S+34)}}));document.body.appendChild(c);return [er,c.toDataURL('image/png')]}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); g=await b.new_page(); g.on('pageerror',lambda e:print('ERR',e))
    await g.set_content('<script>'+open('/tmp/s/sc/kit.js').read()+'const SC={};\n'+'\n'.join(open(f).read() for f in fs)+'</script>')
    ids=await g.evaluate("Object.keys(SC)"); r=await g.evaluate(JS,[ids,ps,False]); print(len(ids),r[0]); open(sys.argv[1],'wb').write(base64.b64decode(r[1].split(',')[1])); await b.close()
asyncio.run(main())
