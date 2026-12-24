import asyncio,glob,os
from playwright.async_api import async_playwright
fs=sorted(f for f in glob.glob('/tmp/s/sc/*.js') if os.path.basename(f) not in('kit.js','demo.js'))
JS="""()=>{const out=[],er=[];for(const id of Object.keys(SC))for(const [W,H,u] of [[390,182,1],[1240,300,1.5]]){const D=2,a=document.createElement('canvas'),b=document.createElement('canvas');a.width=b.width=W*D;a.height=b.height=H*D;const g=a.getContext('2d',{willReadFrequently:true}),m=b.getContext('2d',{willReadFrequently:true});g.scale(D,D);m.scale(D,D);const k=skit(u);let t0=performance.now();try{SC[id].back(g,W,H,u,k);g.getImageData(0,0,1,1)}catch(e){er.push(id+' back '+e)}const bk=performance.now()-t0;for(const p of [0,.02,.3,.5,.75,.98,1])for(const t of [0,1,77.7,2000])try{m.save();m.clearRect(0,0,W,H);SC[id].move(m,W,H,u,k,t,p);m.restore()}catch(e){er.push(id+' '+p+' '+t+e)}const v=[];for(let i=0;i<40;i++){t0=performance.now();m.save();m.clearRect(0,0,W,H);SC[id].move(m,W,H,u,k,10+i/30,.1+i/50);m.restore();m.getImageData(0,0,1,1);v.push(performance.now()-t0)}v.sort((x,y)=>x-y);out.push(id.padEnd(15)+W+' back '+bk.toFixed(0)+'  move med '+v[20].toFixed(1)+' p95 '+v[37].toFixed(1))}return [er,out]}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); g=await b.new_page(); g.on('pageerror',lambda e:print('ERR',e))
    await g.set_content('<script>'+open('/tmp/s/sc/kit.js').read()+'const SC={};\n'+'\n'.join(open(f).read() for f in fs)+'</script>')
    r=await g.evaluate(JS); print('errors',r[0]); print('\n'.join(r[1])); await b.close()
asyncio.run(main())
