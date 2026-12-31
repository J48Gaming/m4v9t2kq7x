import os;os.makedirs("/tmp/q",exist_ok=True)
import json,re,random,datetime as D,functools,threading,http.server,sys
from email.utils import formatdate
from playwright.sync_api import sync_playwright
R='/home/claude/m4v9t2kq7x/'
OPEN0=OPEN=D.datetime.fromisoformat(json.load(open(R+'quiz.json'))['open']).timestamp();op={'t':OPEN}
C=json.loads(re.search(r'const CDS = (\[.*\]);\n',open(R+'index.html').read())[1])
random.seed(5);w=[random.random()**3 for _ in C];ms=[]
for i in range(230):
    c=random.choices(C,w)[0];t=OPEN-random.random()*28*864e2+(3600 if i==0 else 0)
    if i==1:t=OPEN+500;c=C[3]
    song=random.random()<.3;k=random.randrange(len(c['tr']))
    iso=D.datetime.fromtimestamp(t,D.timezone.utc).isoformat();mm=lambda s:f"{s//60}:{s%60:02d}"
    f=[{'name':'Length','value':mm(c['tr'][k][1] if song else c['sec'])}]
    if song:f.append({'name':'Track','value':str(k+1)})
    if random.random()<.2:f.append({'name':'Ratings','value':f"{k+1}:{random.choice([3,5,7,8.25,9,10])}"})
    ms.append({'id':str(i),'timestamp':iso,'embeds':[{'title':('🎶 '+c['tr'][k][0]) if song else '💿 '+c['t'],'description':f"**{c['a']}** · from *{c['t']}*" if song else f"**{c['a']}**",'fields':f,'timestamp':iso,'footer':{'text':'pfake%04d'%i}}]})
fake=json.dumps({'v':1,'messages':ms,'owner':'1'})
real=open(R+'plays.json').read()
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8123),functools.partial(H,directory=R));threading.Thread(target=srv.serve_forever,daemon=True).start()
clock={'t':OPEN-6,'age':None};sent=[];ok=bad=0
def T(n,c):
    global ok,bad;ok+=bool(c);bad+=not c;print('ok  ' if c else 'FAIL',n)
def ctx(b,data=fake,dev=None,w=390,h=844):
    x=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2,service_workers='block');reqs=[]
    if dev: x.add_init_script("(()=>{const o=%f*1000-Date.now(),n=Date.now.bind(Date);Date.now=()=>n()+o})()"%dev)
    def rt(r):
        u=r.request.url;reqs.append(u)
        if 'discord.com' in u:
            if r.request.method!='GET': sent.append(r.request.post_data)
            return r.fulfill(status=204 if r.request.method=='POST' else 404,body='')
        if '127.0.0.1' not in u:
            if 'mzstatic' in u or 'wikimedia' in u:
                try:return r.continue_()
                except Exception:return r.abort()
            return r.abort()
        if 'quiz.json' in u or 'now.json' in u:
            hd={'date':formatdate(clock['t'],usegmt=True)}
            if clock['age'] is not None:hd['age']=str(clock['age'])
            return r.fulfill(status=200,headers=hd,body=json.dumps({'open':D.datetime.fromtimestamp(op['t'],D.timezone.utc).isoformat()}))
        if 'plays.json' in u:return r.fulfill(status=200,body=data)
        r.continue_()
    x.route('**/*',rt);p=x.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.reqs=reqs;p.errs=errs;return p
U='http://127.0.0.1:8123/quiz.html'
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    p=ctx(b,dev=OPEN-6);p.goto(U);p.wait_for_timeout(1500);T('locked before midnight',p.query_selector('.cd') and not p.query_selector('.go'));print(p.inner_text('.cd'));T('log not fetched while locked',not any('plays.json' in u or 'index.html' in u for u in p.reqs))
    print(p.inner_text('.sub'));p.screenshot(path='/tmp/q/lock.png');clock['t']=OPEN+1;p.wait_for_selector('.go',timeout=12000);T('opens by itself at midnight',1)
    clock['t']=OPEN-9000;p2=ctx(b,dev=OPEN+99999);p2.goto(U);p2.wait_for_timeout(2500);T('device clock moved ahead: stays locked',not p2.query_selector('.go'))
    clock['t']=OPEN+500;p2=ctx(b,dev=OPEN-99999);p2.goto(U);p2.wait_for_timeout(2500);T('device clock behind: opens',p2.query_selector('.go'))
    clock.update(t=OPEN-60,age=30);p2=ctx(b,dev=OPEN+9999);p2.goto(U);p2.wait_for_timeout(2500);T('stored answer: stays locked',not p2.query_selector('.go'));clock.update(t=OPEN+500,age=None)
    p.screenshot(path='/tmp/q/start.png');p.click('.go');n=0;right=0
    p.wait_for_selector('.o');tot=len(p.query_selector_all('.pg i'));T('35 to do',tot==35)
    pick=random.Random(2)
    while True:
        p.wait_for_selector('.o button:not(:disabled), .score',timeout=60000)
        if p.query_selector('.score'):break
        n+=1;p.wait_for_timeout(700)
        gr=p.evaluate("!!st.qs[st.a.length].g");gr or T(f'q{n} one right of four, no overflow',p.evaluate("[document.querySelectorAll('.o button').length,st.qs[st.a.length].o.filter(o=>o.y).length,new Set(st.qs[st.a.length].o.map(o=>o.b+o.s)).size,document.documentElement.scrollWidth<=innerWidth].join()")=='4,1,4,true')
        print('   ',p.inner_text('h2'));p.screenshot(path=f'/tmp/q/q{n}.png')
        i=pick.randrange(4);p.query_selector_all('.o button')[i].click();right+=p.query_selector('.o .n') is None;p.wait_for_timeout(500)
        if n in(1,4):p.screenshot(path=f'/tmp/q/a{n}.png')
        if n==4:p.reload();p.wait_for_selector('.o');T('reload keeps the place',len(p.query_selector_all('.pg .y,.pg .n'))==4)
        else:p.click('.bot .go')
    T('score adds up',p.inner_text('.score').replace(' ','').replace('\n','')==f'{right}/35');p.screenshot(path='/tmp/q/end.png')
    p.fill('.who input','Test');p.click('.who .go');p.wait_for_timeout(1200);T('score sent once',len(sent)==1 and f'got {right} of 35' in sent[0]);T('button locked after sending',p.is_disabled('.who .go'))
    p.reload();p.wait_for_selector('.score');T('result kept, no second go',p.is_disabled('.who .go'));T('no errors',not p.errs);print(p.errs)
    for mv,want in((-7200,1),(7200,0)):
        op['t']=OPEN+mv;clock['t']=OPEN+(-3600 if want else 60);p=ctx(b,dev=clock['t']);p.goto(U);p.wait_for_timeout(2500);T('moved '+('earlier: open' if want else 'later: still locked'),bool(p.query_selector('.go'))==bool(want))
    print(p.inner_text('.sub'));op['t']=OPEN;clock['t']=OPEN+500
    # someone who did, or was in the middle of, the first ten before the new ones came
    for done in(10,4):
        p=ctx(b,dev=OPEN+500);p.goto(U);p.click('.go');p.wait_for_selector('.o');p.evaluate("n=>{const s={qs:st.qs.slice(0,10),a:Array(n).fill(0),sent:n>9?1:undefined};localStorage['cdf-quiz-2027']=JSON.stringify(s)}",done);p.reload()
        while done<10:p.wait_for_selector('.o button:not(:disabled)');p.click('.o button');p.click('.bot .go');done+=1
        p.wait_for_selector('#more');T('old ten finished: score of 10 and More questions','/10' in p.inner_text('.score').replace(' ','').replace('\n',''));p.click('#more');p.wait_for_selector('.o button:not(:disabled)');T('goes on at 11 of 35',p.evaluate("st.a.length+'/'+st.qs.length")=='10/35' and p.query_selector_all('.pg i').__len__()==35);T('no errors',not p.errs)
    # correctness, checked apart from the page; real log: only pass/fail is printed
    for nm,data in(('made-up',fake),('real',real)):
        p=ctx(b,data=data,dev=OPEN+500,w=1240);p.goto(U);p.click('.go');p.wait_for_selector('.o');qs=p.evaluate('st.qs')
        al={};ar={};sg={};ge={};pt={};hrs=0;byT={(c['a'],c['t']):c for c in C};rt={};days={}
        for m in json.loads(data)['messages']:
            e=m['embeds'][0];f={x['name']:x['value'] for x in e['fields']};t=D.datetime.fromisoformat(e['timestamp'].replace('Z','+00:00')).timestamp()
            if t>=OPEN:continue
            s=functools.reduce(lambda a,x:a*60+int(x),f['Length'].split(':'),0);s=min(s,OPEN-t);d=e['description'].replace('*','');so=e['title'][0]=='🎶'
            a,alb=(d.split(' · from ')+[''])[:2] if so else (d,e['title'][2:]);c=byT.get((a,alb))
            if not c:print('   not on the shelf list: 1 play');continue
            al[c['t'],a]=al.get((c['t'],a),0)+s;ar[a]=ar.get(a,0)+s;ge[c['g']]=ge.get(c['g'],0)+s;hrs+=s;hh=int((t+10800)%86400//3600);k=['Night','Morning','Afternoon','Evening'][hh//6];pt[k]=pt.get(k,0)+s
            if so:sg[e['title'][2:],a]=sg.get((e['title'][2:],a),0)+1
            elif 'Shuffle' not in f or s>=.98*c['sec']:
                at=0;tr=c['tr'];dd=f.get('Disc','')
                tr=tr[c.get('d1',0):] if '2' in dd else tr[:c['d1']] if '1' in dd else tr
                for x in tr:
                    if at+x[1]*.5>s:break
                    sg[x[0],a]=sg.get((x[0],a),0)+1;at+=x[1]
            for z in f.get('Ratings','').split('·'):
                if ':' in z:i,v=z.split(':');k=(c['tr'][int(i)-1][0],a);rt.setdefault(k,[]).append(float(v))
        rt={k:sum(v)/len(v) for k,v in rt.items()}
        for q in qs[:10]:
            Q=q['q'];y=next(o for o in q['o'] if o.get('y'));no=[o for o in q['o'] if not o.get('y')];K=lambda o:(o['b'],o.get('s'))
            tb,key,sign=(ar,lambda o:o['b'],1) if 'artists' in Q else (sg,K,1) if 'songs has J heard the most' in Q else (sg,K,-1) if 'heard the least' in Q else (al,K,-1) if 'CDs has J played the least' in Q else (rt,K,1) if 'rate' in Q else (ge,lambda o:o['b'],1) if 'genres' in Q else (al,K,1) if 'time with' in Q else (pt,lambda o:o['b'],1) if 'When' in Q else (None,0,0)
            if tb:r=all(sign*tb.get(key(y),0)>sign*tb.get(key(o),0) for o in no)
            elif 'hours' in Q:r=y['b']==f'{int(hrs/3600+.5)} hours'
            elif 'not play' in Q:r=K(y) not in al and all(K(o) in al for o in no)
            else:r=None
            T(f'{nm}: answer right: {Q if nm!="real" else "question %d"%(qs.index(q)+1)}',r)
        T(f'{nm}: {len(qs)} questions',len(qs)==35)
        if nm=='made-up':p.wait_for_timeout(600);p.screenshot(path='/tmp/q/wide.png')
    # friends page
    for d,want in((OPEN-3600,0),(OPEN+3600,1)):
        clock['t']=d;p=ctx(b,dev=d);p.goto(U.replace('quiz','friends'));p.wait_for_selector('h2');p.wait_for_timeout(1500);T('friends page link '+('shown' if want else 'hidden'),len(p.query_selector_all('.quizgo'))==want);T('friends no errors',not p.errs)
        if want:p.evaluate("document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in'))");p.locator('.quizgo').scroll_into_view_if_needed();p.wait_for_timeout(900);p.screenshot(path='/tmp/q/fr.png')
print(ok,'ok',bad,'failed')
