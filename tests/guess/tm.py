import asyncio, json, time, re, sys, copy
from playwright.async_api import async_playwright
R='/home/claude/m4v9t2kq7x/'; S='/tmp/guess/m-'
src=open('/tmp/treq.py').read(); exec(src[src.index('def svg(u)'):src.index('H={')], {'hashlib':__import__('hashlib')}, globals())
H={"access-control-allow-origin":"*"}; FH="1584544332705308794"
data=json.load(open(R+'plays.json')); data['messages']=data['messages'][:-6]; base=len(data['messages'])
msg={"id":"board1","content":"Requests board","embeds":[{"description":"board:[]"}]}; live={"none":True,"at":1}
lat={'v':0.15}; tells=[]; patches=[]; mainposts=[]; skew=[0]; fails=[0]; ext=[]
def content(): t=msg["content"]; i=t.find("calls:["); return json.loads(t[i+6:]) if i>=0 else []
def iso(ms): return time.strftime('%Y-%m-%dT%H:%M:%S',time.gmtime(ms/1000))+'.%03dZ'%(ms%1000)
b36=lambda n: (b36(n//36) if n>=36 else '')+'0123456789abcdefghijklmnopqrstuvwxyz'[n%36]
def play(cd,ms,kind='p',suf='',song=False):
    c=CDS[cd]; pid={'p':'p'+b36(ms)+'abcd'+suf,'q':'qzzzzzzzz-'+b36(ms),'s':'s'+b36(ms)+'abcd'}[kind]
    data['messages'].append({"id":"9%d"%ms,"timestamp":iso(ms),"embeds":[{"title":("🎶 " if song else "💿 ")+(c['tr'][0][0] if song else c['t']),"description":"**%s**"%c['a']+(" · from *%s*"%c['t'] if song else ""),"fields":[{"name":"Length","value":"40:00"}],"timestamp":iso(ms),"footer":{"text":pid}}]}); data['updated']=iso(ms); return pid
CDS={c['id']:c for c in json.loads(re.search(r'const CDS = (\[.*\]);\n',open(R+'index.html').read()).group(1))}
async def route(r):
    u=r.request.url;m=r.request.method
    if "discord.com" in u:
        if FH in u:
            if '/messages/board1' in u:
                await asyncio.sleep(lat['v'])
                if fails[0]>0: fails[0]-=1; return await r.fulfill(status=429,json={"retry_after":1},headers=H)
                if m=='PATCH':
                    b=json.loads(r.request.post_data); await asyncio.sleep(lat['v']); patches.append(b); msg.update({k:v for k,v in b.items() if k in('content','embeds')}); assert len(msg['content'])<=2000; msg['edited_timestamp']=iso(int(time.time()*1000)+skew[0])
                return await r.fulfill(json=msg,headers=H)
            if '/messages/live1' in u: return await r.fulfill(json={"id":"live1","embeds":[{"footer":{"text":"now:"+json.dumps(live)}}]},headers=H)
            tells.append(r.request.post_data); return await r.fulfill(json={"id":"t"},headers=H)
        if m=='POST': mainposts.append(r.request.post_data)
        return await r.fulfill(json={"id":"d%d"%len(mainposts),"embeds":[]},headers=H)
    if u.startswith('http://localhost/'):
        f=u.split('localhost/')[1].split('?')[0]
        if f=='now.json': return await r.fulfill(json={"mid":"live1"})
        if f=='board.json': return await r.fulfill(json={"mid":"board1"})
        if f=='plays.json': return await r.fulfill(json=data)
        if f.startswith('covers/'): return await r.fulfill(content_type='image/svg+xml',body=svg(u))
        try: return await r.fulfill(body=open(R+f,'rb').read(),content_type='text/html' if f.endswith('html') else 'application/json')
        except Exception: return await r.fulfill(status=404,body='')
    if 'plays.json' in u: return await r.abort()
    if r.request.resource_type=='image' or 'mzstatic' in u: return await r.fulfill(content_type='image/svg+xml',body=svg(u))
    ext.append(u); await r.abort()
RES=[]
def ck(n,ok,i=''): RES.append(bool(ok)); print(('PASS ' if ok else 'FAIL ')+n,'' if ok else str(i)[:500],flush=True)
async def ctx(b,name=None,w=390,hh=844,**k):
    c=await b.new_context(viewport={'width':w,'height':hh},service_workers='block',**k)
    await c.add_init_script("localStorage.setItem('cdlog-tour-last','9e15');localStorage.setItem('cdlog-dust','0');"+("localStorage.setItem('cdf-name',%s)"%json.dumps(name) if name else ''))
    g=await c.new_page(); g.on('pageerror',lambda e:errs.append(str(e))); g.on('dialog',lambda d:errs.append('DIALOG')); await g.route('**/*',route); return g
errs=[]
async def pick(g,cd): 
    if await g.evaluate("!!document.querySelector('#call .ccl') && !document.querySelector('#call .pick')"): await g.evaluate("[...document.querySelectorAll('#call .gbtn')].find(b=>b.textContent==='Change').click()")
    await g.evaluate("(id)=>document.querySelector('#call [data-cn=\"'+id+'\"]').click()",cd); await g.evaluate("document.querySelector('#call .ccgo').click()")
async def wait_lock(g): await g.wait_for_function("!call.busy",timeout=30000)
mine=lambda n:[x for x in content() if x[0]==n]
async def reload(g): await g.evaluate("load(false)"); await g.wait_for_timeout(1200)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--disable-background-networking'])
    hostile='<img src=x onerror=alert(1)>@everyone'; ar='نزار \u202eعبد\u200b الله'
    t=await ctx(b,'Taym'); n=await ctx(b,ar); 
    for g in (t,n): await g.goto('http://localhost/friends.html')
    await t.wait_for_timeout(2500)
    A,B,C='tame-impala-currents','metallica-master-of-puppets','radiohead-kid-a'
    ck('hash has no collisions',await t.evaluate("new Set(CDS.map(c=>cnHash(c.id))).size===CDS.length"))
    ck('no early table',await t.evaluate("!document.querySelector('#call .cct5')"))
    await t.evaluate("document.getElementById('call').scrollIntoView({block:'center'})"); await t.wait_for_timeout(700); await t.screenshot(path=S+'pick.png')
    # simultaneous, five rounds, plus a request at the same moment
    lost=0
    for k in range(4):
        msg['content']='Requests board'; msg['embeds']=[{"description":"board:[]"}]
        for g in(t,n): await g.evaluate("localStorage.removeItem('cdf-call');callsTxt='';call.edit=false;drawCall()")
        await asyncio.gather(pick(t,A),pick(n,B),t.evaluate("boardEdit((l)=>l.concat([{k:'req',id:rid(),n:'Taym',cd:'radiohead-kid-a',at:Date.now()}])).then(()=>1)"))
        await asyncio.gather(wait_lock(t),wait_lock(n)); await t.wait_for_timeout(300)
        lost+=(len(content())!=2)+('radiohead-kid-a' not in msg['embeds'][0]['description'])
    ck('simultaneous guesses and a request all survive x4',lost==0,(lost,msg))
    ck('guess write never touches the embed',all('embeds' not in x for x in patches if 'content' in x) and all('content' not in x for x in patches if 'embeds' in x))
    ck('no ping, no message per guess',len(tells)==0,tells); ck('arabic name cleaned',content() and any(x[0]=='نزار عبد الله' for x in content()),content())
    ck('no other friend shown before settling',await t.evaluate("!document.querySelector('#call').textContent.includes('نزار')"))
    # change until settled
    await pick(t,C); await wait_lock(t); s=mine('Taym')[0][5]; ck('changed guess replaces (under a minute old dropped)',len(s)==1,s)
    now=int(time.time()*1000); H_={k:await t.evaluate("(i)=>cnHash(i)",k) for k in(A,B,C)}
    def setcalls(l): msg['content']='Requests board\ncalls:'+json.dumps(l,ensure_ascii=False)
    sec=lambda ago:b36(int(now/1000)-ago); mon=await t.evaluate("cnMonth(Date.now())")
    # several plays while closed: first own album settles; queue, songs, -r, plays <60s after do not
    msg['embeds']=[{"description":"board:[]"}]; await t.evaluate("localStorage.removeItem('cdf-call')"); await n.evaluate("localStorage.removeItem('cdf-call')")
    setcalls([['Taym',2,5,mon,'0',[[H_[A],sec(7200)]]],['نزار عبد الله',0,0,mon,'0',[[H_[B],sec(7200)]]],['Late',0,0,mon,'0',[[H_[A],sec(5030)]]]])
    play(B,now-7170000); play(B,now-6500000,'q'); play(B,now-6000000,'s',song=True); play(B,now-5500000,suf='-r'); first=play(A,now-5000000); play(B,now-4000000); 
    await reload(t); await reload(n)
    st=await t.evaluate("cnRead(callsTxt).map(e=>[e.n,cnTotals(e,cnPlays())])"); ck('first eligible play settles, all else ignored',st[0][1]=={'r':3,'w':6} and st[1][1]=={'r':0,'w':1},st)
    ck('under a minute before: carried to the next play',st[2][1]=={'r':0,'w':1},st)
    await t.wait_for_timeout(1500); await t.evaluate("document.getElementById('call').scrollIntoView({block:'start'})"); await t.wait_for_timeout(2200); tx=await t.inner_text('#call'); ck('right shown with table','You called it' in tx and 'Who knows J best' in tx,tx); await t.screenshot(path=S+'right.png')
    await n.evaluate("document.getElementById('call').scrollIntoView({block:'start'})"); await n.wait_for_timeout(2500); tx=await n.inner_text('#call'); ck('wrong shown','You said Master Of Puppets' in tx,tx); await n.screenshot(path=S+'wrong.png')
    await pick(t,B); await wait_lock(t); m=mine('Taym')[0]; ck('fold keeps totals and marks the hit',m[1:4]==[3,6,mon] and len(m[5])==1 and int(m[4],36)==(now-5000000)//1000,m)
    # changed before the log caught up: both intervals settle correctly
    setcalls([['Taym',3,6,mon,'0',[[H_[C],sec(3000),sec(1000)],[H_[A],sec(1000)]]]]); await t.evaluate("localStorage.removeItem('cdf-call')"); play(C,now-1500000); await reload(t)
    ck('guess changed after an unsynced play still counts',(await t.evaluate("cnTotals(cnRead(callsTxt)[0],cnPlays())"))=={'r':4,'w':7})
    # overwritten by a stale list -> restored
    await pick(t,A); await wait_lock(t); good=mine('Taym')[0]; setcalls([]); await reload(t); await t.wait_for_timeout(4000); ck('stale overwrite repaired on next load',mine('Taym')==[good],content())
    # clock wrong
    skew[0]=-3600000; await pick(t,B); await wait_lock(t); f=int(mine('Taym')[0][5][-1][1],36); ck('wrong phone clock corrected',abs(f-(time.time()-3600))<60,f-time.time()); skew[0]=0; await t.evaluate("cnSkew=0")
    # malformed
    v0=['Zed',1,1,mon,'0',[]]
    for bad in ['calls:[','calls:{"a":1}','calls:[1,null,"x",[],["a"],["b",5,2,2612,"0",[]],["c","1",2,2612,"0",[]],["d",1,2,2612,"0",[[1,2]]],["e",0,0,2612,0,[["zz","zzzzzzzzzz"]]],[{"x":1},0,0,1,"0",[]],["",0,0,1,"0",[]]]',None]:
        msg['content']=bad; r=await t.evaluate("boardGet().then(()=>{drawCall();return cnRead(callsTxt).length})"); ck('malformed ignored '+str(bad)[:12],r==0,r)
    setcalls([v0]); 
    # requests still intact with bad embed; fail on 429
    fails[0]=40; await t.evaluate("localStorage.removeItem('cdf-call');boardLoad()"); 
    await t.wait_for_timeout(300); await t.evaluate("cnSend('%s').then(()=>0)"%A); ck('failure is said, nothing locked','Couldn' in await t.inner_text('#call')); fails[0]=0
    # size: many friends
    big=[['N%02d'%i+'م'*20,1,2,mon,'0',[[H_[A],sec(500000+i)]]] for i in range(60)]; await t.evaluate("callsTxt=''"); 
    ln=await t.evaluate("(l)=>{const x=cnText(cnRead('calls:'+JSON.stringify(l)));return [x.length,cnRead(x).length,x.includes('N00')]}",big); ck('kept under 2000 characters, newest stay',ln[0]<=1900 and ln[1]>25 and ln[2],ln)
    # hostile name
    h=await ctx(b,hostile); setcalls([['"><script>alert(1)</script>',2,3,mon,'0',[]],[hostile[:24],0,1,mon,'0',[]],['😀👩‍👩‍👧 Élias\\"\'`',1,1,mon,'0',[]]]); await h.goto('http://localhost/friends.html'); await h.wait_for_timeout(2500); await pick(h,A); await wait_lock(h)
    ck('hostile names are only text',await h.evaluate("document.querySelectorAll('#call script, #call td img, #call td *').length===0") and '<script>' in await h.inner_text('#call'),await h.inner_html('#call')); ck('no live mention or link in the message',not re.search(r'[<@`]',msg['content']) and len(content())==3,msg['content'])
    await h.set_viewport_size({'width':320,'height':700}); await h.wait_for_timeout(200); ck('friends 320 px',await h.evaluate("document.documentElement.scrollWidth")<=320); await h.evaluate("document.getElementById('call').scrollIntoView()"); await h.wait_for_timeout(900); await h.screenshot(path=S+'f320.png'); await h.close()
    # month change
    r=await t.evaluate("""([a,b])=>{const D=Date,at=(iso)=>D.parse(iso);const run=(nowIso)=>{const R=Date.now;Date.now=()=>at(nowIso);const e={n:'x',r:4,w:9,m:2612,hit:0,segs:[{h:a,from:at('2026-12-31T20:00:00Z')/1000,to:0}]};
       const s=(iso)=>[{id:'p',h:a,at:at(iso)/1000}];const o=[cnTotals(e,s('2026-12-31T20:30:00Z')),cnTotals(e,s('2026-12-31T21:30:00Z')),cnFold(e,s('2026-12-31T21:30:00Z'))];Date.now=R;return o};return [run('2026-12-31T20:59:00Z'),run('2026-12-31T21:40:00Z')]}""",[H_[A],H_[B]])
    ck('December total until midnight in Syria',r[0][0]=={'r':5,'w':10},r); ck('January starts at 0, a December play stays in December',r[1][0]=={'r':0,'w':0},r); ck('January play counts for January',r[1][1]=={'r':1,'w':1} and r[1][2]['m']==2701,r)
    # held while live guess is open
    pid=play(B,int(time.time()*1000)-240000); setcalls([['Taym',1,2,mon,'0',[[H_[B],sec(3000)]]]]); await t.evaluate("localStorage.removeItem('cdf-call');call.edit=false;call.err='';call.pick=''"); data['messages']=[m for m in data['messages'] if m['embeds'][0]['footer']['text']==pid or json.dumps(m).find('zzzz')<0]
    # remove other own plays in the last 3000 s
    data['messages']=[m for m in data['messages'] if m['embeds'][0]['footer']['text']==pid or int(m['id'][0]=='9' and int(m['id'][1:])<now-3000000 or m['id'][0]!='9')]
    await reload(t); tx=await t.inner_text('#call'); ck('not given away while "guess what I\'m playing" is open','Locked in' in tx and 'called' not in tx and '1\t2' in tx.replace('\n','\t'),tx)
    await t.evaluate("document.querySelector('#now [data-lg]').click()"); await t.wait_for_timeout(3600); await t.evaluate("document.getElementById('call').scrollIntoView({block:'center'})"); await t.wait_for_timeout(2500); ck('shown once that is answered','You called it' in await t.inner_text('#call'),await t.inner_text('#call'))
    # J's page: line under now playing
    j=await ctx(b); msg['content']=msg['content']; await j.goto('http://localhost/index.html'); await j.wait_for_timeout(9000)
    ck('friend line on the bar',(await j.evaluate("(document.querySelector('.npf')||{}).textContent"))=='Taym called it',await j.inner_text('#np')); await j.screenshot(path=S+'main.png')
    ck('nothing else on the main page',await j.evaluate("document.body.innerText.match(/called/gi).length")==1)
    setcalls([[x,1,1,mon,b36((int(time.time())-0)),[[H_[B],sec(3000)]]] for x in ('<b>x</b>','Nizar','Elias')]); await j.evaluate("cnSeen[Object.keys(cnSeen)[0]].clear();boardLoad()"); await j.wait_for_timeout(5000); ck('three friends, plain text',(await j.evaluate("document.querySelector('.npf').textContent"))=='<b>x</b> and 2 others called it')
    await j.set_viewport_size({'width':320,'height':700}); ck('main 320 px',await j.evaluate("document.documentElement.scrollWidth")<=320); await j.set_viewport_size({'width':390,'height':844})
    # called it
    await j.evaluate("()=>{window.__f=0;const o=Date.now;const base=o();Date.now=()=>o()+864e5}")   # a day later: past the launch time
    g=await j.evaluate("()=>{ciSig='';ciThink();return ciGuess}"); await j.wait_for_timeout(200)
    print('   guess',g); n0=await j.evaluate("plays.length"); np=len(mainposts)
    await j.evaluate("(id)=>{lastTap={};}" if False else "()=>0"); await j.evaluate("(id)=>document.querySelector('#grid .tile[data-id=\"'+id+'\"]').scrollIntoView({block:'center'})",g['cd']); await j.click('#grid .tile[data-id="%s"]'%g['cd']); ck('one tap, one play, at once',await j.evaluate("plays.length")==n0+1)
    ok=await j.wait_for_function("document.querySelector('.calledit')",timeout=8000); ck('Called it on that cover',await j.evaluate("(id)=>document.querySelector('.calledit').parentNode.dataset.id===id",g['cd'])); await j.wait_for_timeout(1100); await j.screenshot(path=S+'called.png'); await j.wait_for_timeout(3200); ck('gone by itself',await j.evaluate("!document.querySelector('.calledit')")); ck('one Discord post',len(mainposts)==np+1,len(mainposts)-np)
    ck('count is 1',await j.evaluate("calledItStats(ciRows()).hits")==1); await j.evaluate("$('undo').click()"); await j.wait_for_timeout(300); ck('undo takes the hit back',await j.evaluate("calledItStats(ciRows()).hits+calledItStats(ciRows()).total")==0); g2=await j.evaluate("()=>{ciSig='';ciThink();return ciGuess}"); ck('same single guess after undo',g2['cd']==g['cd'] and g2['after']==g['after'],g2)
    # Pick 5 / request / queue never count
    for via in('-5','-r'):
        await j.evaluate("([id,v])=>{for(const k in lastTap)delete lastTap[k];tapVia=v;logAlbum(id);tapVia=''}",[g['cd'],via]); await j.wait_for_timeout(1300); ck('silent for '+via,await j.evaluate("(v)=>!document.querySelector('.calledit')&&plays[0].id.endsWith(v)&&calledItStats(ciRows()).total===0",via)); await j.evaluate("$('undo').click()"); await j.wait_for_timeout(300)
    await j.evaluate("()=>{for(const k in lastTap)delete lastTap[k]}"); wrong=await j.evaluate("()=>CDS.find(c=>c.id!==ciGuess.cd&&c.id!==nowPlaying()?.p.cd).id"); await j.evaluate("(id)=>logAlbum(id)",wrong); await j.wait_for_timeout(1500); ck('wrong: silent, but counted',await j.evaluate("!document.querySelector('.calledit')&&calledItStats(ciRows()).total===1&&calledItStats(ciRows()).hits===0"))
    ck('2500 plays replayed fast',await j.evaluate("()=>{const r=[],a=CDS;let t=Date.now()-3e10;for(let i=0;i<2500;i++){t+=1e7;r.push({id:'p'+t.toString(36)+'abcd',cd:a[(i*i+7)%a.length].id,t,song:false})}const s=performance.now();const x=calledItStats(r,0);window.__ms=performance.now()-s;return x.total>2000&&window.__ms<600}"),await j.evaluate("window.__ms")); print('   ms',await j.evaluate("window.__ms"))
    ck('no page errors',not errs,errs); ck('no real services',not [u for u in ext if 'discord' in u or 'qstash' in u],ext[:5])
    await b.close()
  print(sum(RES),'of',len(RES))
if __name__=='__main__': asyncio.run(main())
