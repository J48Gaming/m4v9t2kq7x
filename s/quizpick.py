import asyncio,re,json
from playwright.async_api import async_playwright
R='/home/claude/m4v9t2kq7x/'
JS='''()=>{ const gs=()=>{let u=0;for(let i=0;i<12;i++)u+=Math.random();return u-6}, T={},out={}; CDS.forEach(c=>{T[c.id]=gs();(c.tr||[]).forEach((x,i)=>T[c.id+'#'+i]=gs())});
 let clock=Date.now()-3e6; const old={s:(n)=>{const o=[],u=new Set();while(o.length<n){const c=rnd(CDS);if(u.has(c.id))continue;u.add(c.id);o.push({c,i:Math.floor(Math.random()*c.tr.length)})}return o}};
 const run=(smart,N)=>{Q.votes=[];let bad=0,ms=0; for(let k=0;k<N;k++){const n=Math.random()<.5?2:3,t0=performance.now(); const L=smart?pickSongs(n):old.s(n); ms=Math.max(ms,performance.now()-t0);
   if(L.length!==n||new Set(L.map(x=>x.c.id)).size!==n||L.some(x=>!x.c.tr[x.i]))bad++;
   const ks=L.map(x=>x.c.id+'#'+x.i),e=ks.map(x=>Math.exp(1.5*T[x])); let r=Math.random()*e.reduce((a,b)=>a+b,0),w=ks[0]; for(let i=0;i<n;i++){r-=e[i];if(r<=0){w=ks[i];break}} Q.votes.push(['s',w,ks.filter(x=>x!==w),clock+=50]);}
   const R=quizRank(Q.votes).all,tr=Object.keys(T).filter(k=>k.includes('#')).sort((a,b)=>T[b]-T[a]),pos=(k)=>tr.indexOf(k)+1; const low=R.filter(x=>x.seen>=2&&x.won*2<x.seen).slice(-5); return {bad,maxms:Math.round(ms),songsAsked:R.length,top5TruePlace:R.slice(0,5).map(x=>pos(x.k)),worst5TruePlaceFromBottom:low.map(x=>tr.length+1-pos(x.k))}};
 out.random=run(false,NNN); out.smart=run(true,NNN);
 let ab=0,mx=0;Q.votes=[];for(let k=0;k<200;k++){const L=pickAlbums(k%2+2);if(L.length!==k%2+2||new Set(L.map(c=>c.a)).size!==L.length)ab++;Q.votes.push(['a',L[0].id,L.slice(1).map(c=>c.id),clock+=50])} out.albumBad=ab;
 let tb=0;for(let k=0;k<200;k++){document.getElementById('tourBox').textContent='';qTrack();const b=[...document.querySelectorAll('#tourBox .qs')];if(b.length!==3)tb++;} out.trackBad=tb; Q.votes=[];pickSongs(3);pickAlbums(3);return out}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); g=await b.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)))
        async def rt(r):
            if r.request.url=='http://localhost/index.html': return await r.fulfill(path=R+'index.html')
            await r.abort()
        await g.route('**/*',rt); await g.goto('http://localhost/index.html'); await g.wait_for_timeout(2500)
        for n in (300,): print(n,json.dumps(await g.evaluate(JS.replace('NNN',str(n)))))
        print('errors',er); await b.close()
asyncio.run(main())
