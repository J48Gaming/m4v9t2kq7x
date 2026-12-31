    clock['t']=ME-60;p=ctx(b,dev=ME-60);p.goto(U);p.wait_for_timeout(1500);T('locked at 12:04',not p.query_selector('.go'));print(p.inner_text('main'));T('log not fetched',not any('plays.json' in u for u in p.reqs))
    clock['t']=ME+60
    FR=len(sys.argv)>1;GO='.go' if FR else '.go.alt'
    if FR:U=U.replace('?me','');ME=OPEN;CUT=min(CUT,OPEN);clock['t']=CUT+90000
    from collections import defaultdict as dd
    byT={(c['a'],c['t']):c for c in C}
    for nm,data in(('made-up',fake),('real',real)):
        p=ctx(b,data=data,dev=ME+60);p.goto(U);p.click(GO);p.wait_for_selector('.o');qs=p.evaluate('st.qs')
        if FR:G=[q for q in qs if q.get('g')];qs=[q for q in qs if not q.get('g')];T(nm+' 25 questions, 10 rounds',len(qs)==25 and len(G)==10)
        for q in qs if FR else []:
            for x,y in [('J\'s day ','your day '),('J\'s log','your log'),('J\'s listening','your listening'),('his days','your days'),('his busiest','your busiest'),('does J','do you'),('did J','did you'),('has J','have you'),('J plays','you play'),('J went','you went')]:q['q']=q['q'].replace(x,y)
        T(nm+' no errors',not p.errs);print(nm,len(qs),'questions');T(nm+' no repeats',len({q['q'] for q in qs})==len(qs))
        T(nm+' four different choices',all(len({(o['b'],o.get('s')) for o in q['o']})==4 and sum(bool(o.get('y')) for o in q['o'])==1 for q in qs))
        P=[]
        for m in json.loads(data)['messages']:
            e=m['embeds'][0];f={x['name']:x['value'] for x in e.get('fields',[])};t=D.datetime.fromisoformat(e['timestamp'].replace('Z','+00:00')).timestamp()
            if t>=CUT:continue
            d=e['description'].replace('*','');so=e['title'][0]=='🎶';a,alb=(d.split(' · from ')+[''])[:2] if so else (d,e['title'][2:]);c=byT.get((a,alb))
            if not c:continue
            sec=lambda v:functools.reduce(lambda a,x:a*60+int(x),v.split(':'),0);z=re.search(r'([\d:]+) paused',f.get('Paused',''))
            L=D.datetime.fromtimestamp(t+10800,D.timezone.utc);P.append(dict(t=t,s=min(sec(f['Length']),CUT-t),so=so,c=c,K=(c['t'],a),L=L,st='Stopped' in f,w=sec(z[1]) if z else 0,id=e['footer']['text'],sh='Shuffle' in f,dc=f.get('Disc',''),n=e['title'][2:],tr=int(f.get('Track','0')),r=[(int(x.split(':')[0]),float(x.split(':')[1])) for x in f.get('Ratings','').split('·') if ':' in x]))
        P.sort(key=lambda p:p['t']);F=[p for p in P if not p['so']];tot=sum(p['s'] for p in P)
        def tb(l,k,v=lambda p:1):
            m=dd(float)
            for p in l:m[k(p)]+=v(p)
            return m
        cd=lambda p:p['K'];tm=lambda p:p['s'];hr=lambda p:p['L'].hour;dt=lambda p:p['L'].date();wk=lambda p:(p['L']-D.timedelta(hours=5)).date()
        N=dd(int);S=dd(int);RT=dd(list)
        for p in P:
            tr=p['c']['tr']
            for i,v in p['r']:RT[tr[i-1][0],p['K'][1]].append(v)
            if p['so']:N[p['n'],p['K'][1]]+=1;S[p['n'],p['K'][1]]+=1
            elif not p['sh'] or p['s']>=.98*p['c']['sec']:
                at=0;x=tr[p['c'].get('d1',0):] if '2' in p['dc'] else tr[:p['c']['d1']] if '1' in p['dc'] else tr
                for n,l in x:
                    if at+l*.5>p['s']:break
                    N[n,p['K'][1]]+=1;at+=l
        A={k:sum(v)/len(v) for k,v in RT.items()};fd={};ld={}
        for p in F:fd.setdefault(wk(p),p);ld[wk(p)]=p
        cr=dd(list);[cr[p['K']].extend(v for _,v in p['r']) for p in P];ca={k:sum(v)/len(v) for k,v in cr.items() if len(v)>1}
        gp=dd(float);la={};od=dd(int)
        for p in F:
            if p['K'] in la:gp[p['K']]=max(gp[p['K']],p['t']-la[p['K']])
            la[p['K']]=p['t']
        for (k,_),v in tb(F,lambda p:(p['K'],dt(p))).items():od[k]=max(od[k],v)
        nx=lambda name:tb([y for x,y in zip(F,F[1:]) if x['K'][0]==name and y['K'][0]!=name and y['t']-x['t']<14400],cd)
        till=0;still=run=0;fr=0
        for p in P:
            if till:still=max(still,p['t']-till)
            if not till or p['t']-till>1200:fr=p['t']
            till=max(till,p['t']+p['s']+p['w']);run=max(run,till-fr)
        ni=[p for p in P if hr(p)<6];B=lambda o:o['b'];K=lambda o:(o['b'],o.get('s'));mo=[p for p in P if 6<=hr(p)<12];rg=lambda a,z:tb([p for p in P if a<=p['L'].day<=z],cd,tm)
        days=dd(int)
        for k,_ in {(p['K'],dt(p)) for p in P}:days[k]+=1
        fullset={p['K'] for p in F};allset={p['K'] for p in P};onlyin={k:v for k,v in N.items() if not S[k]}
        rules=[('artists do you play the most',tb(P,lambda p:p['K'][1],tm),B,1),('heard the most without',onlyin,K,1),('songs have you heard the most',N,K,1),('heard the least',N,K,-1),('CDs have you played the least',tb(P,cd,tm),K,-1),('rate the highest',A,K,1),('rate the lowest',A,K,-1),('Which of these genres',tb(P,lambda p:p['c']['g'],tm),B,1),('time with',tb(P,cd,tm),K,1),('which of these days',tb(P,lambda p:p['L'].strftime('%A'),tm),B,1),('decade',tb(P,lambda p:'%ds'%(p['c']['y']//10*10),tm),B,1),
         ('When do you listen',tb(P,lambda p:['Night','Morning','Afternoon','Evening'][hr(p)//6],tm),B,1),('Which CD do you play the most between midnight',tb(ni,cd,tm),K,1),('At what time',tb(P,lambda p:p['L'].strftime('%-I %p')),B,1),('start your days',tb(fd.values(),cd),K,1),('last one of your day',tb(ld.values(),cd),K,1),('Which CD do you stop',tb([p for p in F if p['st']],cd),K,1),('listen the longest',tb(P,lambda p:p['L'].strftime('%-d %B'),tm),B,1),('best average',ca,K,1),('pick by itself the most',S,K,1),('most different days',days,K,1),('waited the longest',gp,K,1),('Which genre do you play',tb(ni,lambda p:p['c']['g'],tm),B,1),('3 to 9',rg(3,9),K,1),('25 to 31',rg(25,31),K,1),('times in a single day',od,K,1),('to the end the most',tb([p for p in F if not p['st']],cd),K,1),('in the morning',tb(mo,lambda p:p['K'][1],tm),B,1),('on Fridays',tb([p for p in P if p['L'].weekday()==4],cd,tm),K,1)]
        nums=[('How many hours',tot/3600),('different CDs did you play',len(allset)),('busiest day',max(tb(F,dt).values())),('longest you went',still/3600),('How many CDs did you stop',sum(p['st'] for p in F)),('longest stretch',run/60),('average day',tot/60/29),('songs did you rate',sum(len(p['r']) for p in P)),('are a 10',sum(v==10 for p in P for _,v in p['r'])),('from the queue',100*sum(p['id'][0]=='q' for p in P)/len(P)),('different songs',len(N)),('on pause',sum(p['w'] for p in P)/60),('on average?',sum(p['c']['y']*p['s'] for p in P)/tot)]
        for i,q in enumerate(qs):
            Q=q['q'];y=next(o for o in q['o'] if o.get('y'));no=[o for o in q['o'] if not o.get('y')];g=int(re.sub(r'\D','',y['b']) or 0);r=None
            if 'usually put on after' in Q:m=nx(Q.split('put on after ')[1][:-1]);r=all(m[K(y)]>m[K(o)] for o in no)
            elif 'How much of your listening' in Q:r=abs(g-100*tb(P,lambda p:p['K'][1],tm)[Q[31:-1]]/tot)<=.51
            elif 'How many times have you heard' in Q:r=g==max(v for k,v in N.items() if k[0]==Q[30:-1])
            elif 'not play' in Q:r=K(y) not in allset and all(K(o) in allset for o in no)
            elif 'only played single' in Q:r=K(y) in allset-fullset and all(K(o) in fullset for o in no)
            elif 'first CD in your log' in Q:r=K(y)==F[0]['K']
            elif 'first on 25' in Q:r=K(y)==next(p for p in P if p['L'].day==25)['K']
            else:
                for a,v in nums:
                    if a in Q:r=abs(g-v)<=.51
                if r is None:
                    for a,m,kk,sg in rules:
                        if a in Q:G=lambda o:m.get(kk(o),0);r=all(sg*G(y)>sg*G(o) for o in no);break
            if r is not True:print('   ->',nm,Q,r, '' if nm=='real' else (q['o']))
            T(f'{nm} {i+1} '+(Q if nm=='made-up' else ''),r)
    # through all of it, made-up data
    if FR:print(ok,'ok',bad,'failed');os._exit(bad>0)
    p=ctx(b,dev=ME+60);p.goto(U);p.click('.go.alt');n=0;wide=[]
    while True:
        p.wait_for_selector('.o');n+=1
        if n in(2,3):p.wait_for_load_state('networkidle');p.wait_for_timeout(600);p.screenshot(path=f'/tmp/q/m{n}.png')
        if p.evaluate("document.documentElement.scrollWidth>innerWidth"):wide.append(n)
        p.evaluate("document.querySelector('.o button').click()");last='See' in p.inner_text('.bot .go');p.evaluate("document.querySelector('.bot .go').click()")
        if last:break
    T('all answered, nothing too wide',not wide);T('score, no name box',p.query_selector('.score') and not p.query_selector('.who'));T('nothing posted, all kept',not sent and p.evaluate("JSON.parse(localStorage['cdf-guess-log']).length")==n);p.screenshot(path='/tmp/q/mend.png');T('no errors',not p.errs);print(p.errs)
print(ok,'ok',bad,'failed')
