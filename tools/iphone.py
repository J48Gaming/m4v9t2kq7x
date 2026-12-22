# The lyrics panel in Safari's engine at iPhone sizes. Every outside service is faked with made-up text.
import asyncio, json, re, sys, urllib.parse as U
from playwright.async_api import async_playwright as P
H={'access-control-allow-origin':'*'}; out=[]
def ck(n,ok,i=''): out.append(('PASS ' if ok else 'FAIL ')+n+('' if ok else ' :: '+str(i)[:300])); print(out[-1],flush=True)
async def route(x):
    u=x.request.url; q={k:v[0] for k,v in U.parse_qs(U.urlparse(u).query).items()}
    if '127.0.0.1' in u: return await x.continue_()
    if 'lrclib' in u:
        L=[f'made up line number {k} of nothing' for k in range(60)]; nm=q.get('track_name','x')
        rec={'id':1,'trackName':nm,'artistName':q.get('artist_name','Tame Impala'),'albumName':'Currents','duration':float(q.get('duration') or 467),'instrumental':False,'plainLyrics':'\n'.join(L),'syncedLyrics':'\n'.join(f'[{k*7//60:02d}:{k*7%60:02d}.00] {l}' for k,l in enumerate(L))}
        return await x.fulfill(body=json.dumps(rec if '/get' in u else [rec]),content_type='application/json',headers=H)
    if 'en.wikipedia.org/w/api' in u:
        if q.get('list'): d={'query':{'search':[{'title':'Let It Happen (song)'},{'title':'Currents (album)'}]}}
        elif q.get('prop')=='pageprops': d={'query':{'pages':{str(n):{'title':t,'pageprops':{'wikibase-shortdesc':('song' if 'song' in t else 'studio album')+' by Tame Impala'}} for n,t in enumerate(q['titles'].split('|'))}}}
        else: d={'query':{'pages':{'1':{'title':q['titles'],'extract':'Made up intro by Tame Impala. '*12+'\n\n== Lyrics ==\n'+'Made up theme text. '*60}}}}
        return await x.fulfill(body=json.dumps(d),content_type='application/json',headers=H)
    await x.abort()
async def main():
  async with P() as p:
    b=await (p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']) if 'chrome' in sys.argv else p.webkit.launch())
    for dev in ('iPhone 13','iPhone SE'):
        c=await b.new_context(**p.devices[dev],service_workers='block'); await c.add_init_script("localStorage.setItem('cdlog-tour-last',String(Date.now()+9e9))"); g=await c.new_page(); g.set_default_timeout(8000); er=[]; g.on('pageerror',lambda e:er.append(str(e))); T=dev+': '
        await g.route('**/*',route); await g.goto('http://127.0.0.1:8000/index.html'); await g.wait_for_timeout(2500)
        await g.evaluate("()=>{const c=byId['tame-impala-currents'];plays.unshift({id:'t1',kind:'album',cd:c.id,artist:c.a,title:c.t,t:Date.now()-179000,secs:c.sec,mins:c.m,day:dayStr(new Date())});drawNP();}")
        n0=await g.evaluate("plays.length"); await g.tap('#np'); await g.wait_for_timeout(900)
        r=await g.evaluate("['plLy','plMe','plImg'].map(i=>{const r=$(i).getBoundingClientRect();return [r.left,r.right,r.top,r.bottom].map(Math.round)})"); w=await g.evaluate("innerWidth")
        ck(T+'buttons beside the cover, on screen, not overlapping',r[0][0]>=0 and r[0][1]<=r[2][0]+1 and r[1][0]>=r[2][1]-1 and r[1][1]<=w,r); await g.screenshot(path=f"shot-{dev.replace(' ','')}-player.png")
        tall=[await g.evaluate("(i)=>{const e=$(i),r=e.getBoundingClientRect(),x=r.left+r.width/2;let n=0;for(let y=r.top-20;y<r.bottom+20;y++){if(e.contains(document.elementFromPoint(x,y)))n++}return n}",i) for i in('plLy','plMe')]; ck(T+'buttons easy to tap (40 px)',min(tall)>=40,tall)
        await g.tap('#plLy'); await g.wait_for_timeout(1800); s=await g.evaluate("[document.querySelector('.ly .on')?.textContent,$('inBody').scrollTop]"); ck(T+'line highlighted and scrolled to',s[0] and s[1]>100,s); await g.screenshot(path=f"shot-{dev.replace(' ','')}-lyrics.png")
        o=await g.evaluate("[document.documentElement.scrollWidth-innerWidth,$('inBody').scrollWidth-$('inBody').clientWidth,getComputedStyle(document.querySelector('.intxt')).webkitUserSelect,innerHeight-$('infoSheet').getBoundingClientRect().bottom,$('infoSheet').getBoundingClientRect().top]"); ck(T+'no sideways scroll, text selectable, sheet fits',o[0]<=0 and o[1]<=0 and o[2]=='text' and abs(o[3])<2 and o[4]>0,o)
        # a finger dragging down inside the words must scroll them, not close the panel
        await g.evaluate("""()=>{const b=$('inBody'),r=b.getBoundingClientRect(),x=r.left+100,mk=(t,y)=>{const e=new PointerEvent(t,{bubbles:true,cancelable:true,pointerId:5,pointerType:'touch',clientX:x,clientY:y});b.firstChild.dispatchEvent(e)};mk('pointerdown',r.top+60);for(let k=1;k<8;k++)mk('pointermove',r.top+60+k*25);mk('pointerup',r.top+240)}"""); await g.wait_for_timeout(500); ck(T+'dragging the words does not close it',await g.evaluate("infoUp"))
        await g.evaluate("$('inBody').scrollTop=0"); await g.evaluate("$('inBody').dispatchEvent(new Event('wheel'))"); await g.wait_for_timeout(1500); ck(T+'your own scroll is left alone',await g.evaluate("$('inBody').scrollTop")<5)
        await g.tap('#inTabSong'); await g.wait_for_timeout(1500); t=await g.inner_text('#inBody'); ck(T+'song tab shows Wikipedia text with credit','Made up intro' in t and 'Wikipedia' in t,t[:80]); await g.screenshot(path=f"shot-{dev.replace(' ','')}-song.png")
        await g.tap('#inTabAlbum'); await g.wait_for_timeout(1200); ck(T+'album tab','Made up intro' in await g.inner_text('#inBody'))
        for _ in range(25): await g.evaluate("$('inTabLyrics').click();$('inNext').click()")
        await g.wait_for_timeout(1500); ck(T+'fast steps end on the last track',await g.evaluate("$('inT').textContent===inf.c.tr[inf.i][0]&&$('inNext').disabled"))
        await g.evaluate("document.dispatchEvent(new Event('visibilitychange'))"); await g.keyboard.press('Escape'); await g.wait_for_timeout(500); ck(T+'closing returns to the player',await g.evaluate("!infoUp&&openSheet===$('plSheet')"))
        ck(T+'nothing was logged',await g.evaluate("plays.length")==n0); ck(T+'no errors',not er,er); await c.close()
    await b.close()
  open('iphone.txt','w').write('\n'.join(out)+'\n')
asyncio.run(main())
