# J's guessing game: every kind of round, a whole set, saving and posting, with made-up words and sound
import json,re,random,functools,threading,http.server,os,io,wave,sys
from urllib.parse import urlparse,parse_qs
from playwright.sync_api import sync_playwright
R=os.environ.get('SITE','/home/claude/m4v9t2kq7x')+'/';C=json.loads(re.search(r'const CDS = (\[.*\]);\n',open(R+'index.html').read())[1]);os.makedirs('/tmp/q',exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=R));threading.Thread(target=srv.serve_forever,daemon=True).start();U=f'http://127.0.0.1:{srv.server_port}/quiz.html?me'
b=io.BytesIO();w=wave.open(b,'wb');w.setnchannels(1);w.setsampwidth(1);w.setframerate(8000);w.writeframes(bytes([128])*8000*31);w.close();WAV=b.getvalue()
V=[a+c for a in ['bla','mor','tiv','zen','kup','ral','sno','wib','dex','fum'] for c in ['ta','lin','gor','pex','mish','dov']]
def made(seed):
    r=random.Random(seed);return '\n'.join(' '.join(r.sample(V,6)) for _ in range(20))
sent=[];ok=bad=0;net={'on':True}
def T(n,c):
    global ok,bad;ok+=bool(c);bad+=not c;print('ok  ' if c else 'FAIL',n)
def rt(r):
    q=r.request;u=q.url;h=urlparse(u).hostname
    if 'discord.com' in u:
        if q.method=='POST':sent.append(json.loads(q.post_data));return r.fulfill(status=204,body='')
        return r.fulfill(status=404,body='{}')
    if 'quiz.json' in u:return r.fulfill(status=200,headers={'date':'Fri, 01 Jan 2027 10:00:00 GMT'},body='{"open":"2026-12-31T22:00:00+03:00","me":"2027-01-01T00:05:00+03:00"}')
    if h=='127.0.0.1':return r.continue_()
    if not net['on']:return r.abort()
    if 'itunes.apple.com/search' in u:
        a=parse_qs(urlparse(u).query);term=a['term'][0].lower();c=next((c for c in C if term.startswith((c.get('q') or [c['a']])[0].lower()) and (c.get('q') or [0,re.sub(r'\s*[(\[].*$','',c['t'])])[1].lower() in term),None);res=[]
        if c:res=[{'trackName':t[0],'collectionName':c['t'],'artistName':c['a']+(f', Guest {i}' if i%3==0 else ''),'previewUrl':'https://audio-ssl.itunes.apple.com/x.wav'} for i,t in enumerate(c['tr'])]
        return r.fulfill(status=200,content_type='text/javascript',body=a['callback'][0]+'('+json.dumps({'results':res})+')')
    if 'audio-ssl' in u:return r.fulfill(status=200,content_type='audio/wav',body=WAV)
    if 'lrclib.net' in u:
        a=parse_qs(urlparse(u).query);t=(a.get('track_name') or a.get('q') or ['x'])[0];s=a.get('artist_name',[''])[0];x={'id':1,'trackName':t,'name':t,'artistName':s,'albumName':a.get('album_name',[''])[0],'duration':float(a.get('duration',['200'])[0]),'instrumental':False,'plainLyrics':made(t),'syncedLyrics':None}
        return r.fulfill(status=200,content_type='application/json',headers={'access-control-allow-origin':'*'},body=json.dumps([x] if '/search' in u else x))
    if 'mzstatic' in u or 'upload.wikimedia' in u:return r.continue_()
    r.abort()
with sync_playwright() as pw:
    br=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--autoplay-policy=no-user-gesture-required']);x=br.new_context(viewport={'width':390,'height':844},device_scale_factor=2,service_workers='block');x.route('**/*',rt);p=x.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)))
    p.goto(U);p.wait_for_selector('.two');p.screenshot(path='/tmp/q/g_home.png');T('two choices',len(p.query_selector_all('.go'))==2)
    p.click('.go');p.wait_for_selector('.o',timeout=20000)
    # every kind, 12 times where it needs no waiting
    byId={c['id']:c for c in C};low=lambda s:re.sub(r'[^a-z0-9]','',(re.sub(r'\s*[(\[].*$','',s) or s).lower())
    for k,n in dict(cover=12,zoom=8,disc=8,fact=25,cdfact=20,words=25,odd=25,next=25,long=25,old=12,lyrics=3,word=3,audio=2,guest=2,scene=8).items():
        L=p.evaluate("""async([k,n])=>{const out=[];for(let j=0;j<n;j++){let r=null;try{r=await guess.make[k]()}catch(e){out.push({err:String(e)});continue}
          if(r){out.push({q:r.q,o:r.o,c:r.c.id,i:r.i??null,t:r.el?r.el.textContent:'',by:r.by||null,about:r.about});if(r.end)r.end();if(r.quit)r.quit()}else out.push(null)}return out}""",[k,n])
        g=[z for z in L if z and 'err' not in z];T(f'{k}: works {len(g)}/{n}',len(g)>=n*.6 and not any(z and 'err' in z for z in L))
        good=True;why=''
        for z in g:
            c=byId[z['c']];o=z['o'] or [];y=[a for a in o if a.get('y')]
            v=len(o)==4 and len(y)==1 and len({a['b'] for a in o})==4
            if v:
                y=y[0];no=[a['b'] for a in o if not a.get('y')];tr=[t[0] for t in c['tr']]
                if k in('cover','zoom','disc','cdfact'):v=y['b']==c['t']
                elif k=='old':v=y['b']==c['t'] and all(next(d['y'] for d in C if d['t']==a)>c['y'] for a in no)
                elif k=='odd':d=next(d for d in C if d['t']==z['about']);v=low(y['b']) not in [low(t[0]) for t in d['tr']] and all(a in [t[0] for t in d['tr']] for a in no)
                elif k=='next':m=re.match(r'What comes after (.*) on ',z['q'])[1];v=tr[z['i']]==y['b'] and tr[z['i']-1]==m
                elif k=='long':S=dict(map(tuple,c['tr']));v=all(S[y['b']]>=S[a]+15 for a in no)
                elif k=='guest':G=int(re.search(r'Guest (\d+)\?$',z['q'])[1]);v=tr.index(y['b'])==G and all(tr.index(a)!=G for a in no)
                elif k!='word':v=y['b']==tr[z['i']]
                if k in('fact','lyrics','words'):v=v and low(y['b']) not in [low(w) for w in re.split(r'[\s×]+',z['t'])]
                if k in('fact','cdfact','lyrics','word','guest'):v=v and z['by'] and z['by'][1].startswith('https://')
            if not v:good=False;why=(z['q'],[a['b'] for a in o])
        T(f'{k}: right answers',good);good or print('    ',why)
    # a whole set
    p.reload();p.wait_for_selector('.two');p.click('.go');seen=[];right=0;rnd=random.Random(3);shots=set();txt=''
    for n in range(20):
        p.wait_for_selector('.o button:not(:disabled)',timeout=25000);k=p.inner_text('.kd').lower();seen.append(k);txt+=p.inner_text('.pr') if k in('lyrics','missing word') else ''
        if k in('audio','sped up','slowed down') and k not in shots:p.click('.play');p.wait_for_timeout(300);T(k+' plays',p.evaluate("document.querySelector('.play').classList.contains('on')"))
        if k not in shots:p.wait_for_timeout(900);p.screenshot(path='/tmp/q/g_'+k.replace(' ','_')+'.png');shots.add(k)
        if p.evaluate("document.documentElement.scrollWidth>innerWidth"):T(k+' too wide',False)
        B=p.query_selector_all('.o button');B[rnd.randrange(4)].click();right+=p.query_selector('.o .n') is None
        if n in(0,1,2):p.wait_for_timeout(900);p.screenshot(path=f'/tmp/q/g_after{n}.png')
        p.click('.bot .go')
    p.wait_for_selector('.score');T('20 rounds, score adds up',re.sub(r'\s','',p.inner_text('.score'))==f'{right}/20');print('   ',seen);p.wait_for_timeout(1500);p.screenshot(path='/tmp/q/g_end.png')
    H1=p.evaluate("localStorage['cdf-guess-log']");T('20 answers kept',len(json.loads(H1))==20);T('posted once, no ping',len(sent)==1 and sent[0]['flags']==4096 and sent[0]['allowed_mentions']=={'parse':[]});T('nothing left to send',p.evaluate("localStorage['cdf-guess-out']")=='[]')
    words={w for w in re.findall(r'\w+',txt.lower()) if w in V};T('no words of a song kept or posted',len(words)>5 and not any(w in (H1+json.dumps(sent)).lower() for w in words))
    # offline: a set still goes on, and answers wait
    net['on']=False;p.click('.two .go');
    for n in range(3):p.wait_for_selector('.o button:not(:disabled)',timeout=60000);p.click('.o button');p.click('.bot .go')
    T('goes on without internet',True);net['on']=True;p.reload();p.wait_for_selector('.two');p.wait_for_timeout(1500);T('unfinished set posted next time',len(sent)==2 and ' of 3' in sent[1]['embeds'][0]['title'])
    p.click('.go.alt');p.wait_for_selector('.o')
    for n in range(4):p.click('.o button');p.click('.bot .go')
    p.reload();p.wait_for_selector('.two');p.wait_for_timeout(1500);T('About me answers saved too',len(sent)==3 and 'About you' in sent[2]['embeds'][0]['title'] and len(json.loads(p.evaluate("localStorage['cdf-guess-log']")))==27)
    p.click('.go.alt');p.wait_for_selector('.o');T('About me goes on where it was',len(p.query_selector_all('.pg .y,.pg .n'))==4);T('no errors',not er);print(er[:3])
print(ok,'ok',bad,'failed')
