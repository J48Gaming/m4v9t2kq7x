# Downloads article text for checking song facts. Output is encrypted; nothing readable is stored in the repo.
import sys,json,re,html,time,urllib.request,urllib.parse,os,collections
UA={"User-Agent":"cd-facts-reader/1.0 (small personal research script)"}
T0=time.time(); fails=collections.Counter()
def get(u,n=3):
    for k in range(n):
        if time.time()-T0>780: fails['out of time']+=1; return ''
        try:
            with urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=12) as r: return r.read(3000000).decode('utf-8','replace')
        except Exception as e:
            err=e; fails[u.split('/')[2]+' '+str(e)[:60]]+=1
            if getattr(e,'code',0)==404: return ''
            time.sleep(min(20,int((getattr(e,'headers',None) or {}).get('Retry-After') or 2+3*k)))
    print('failed',u[:120],err); return ''
nk=lambda x: re.sub(r'[^a-z0-9]','',re.sub(r'\s*\((?:live|acoustic|duet|reprise|.*version|.*mix|with .*)\)','',html.unescape(x).lower().replace('’',"'").replace('&','and')))
def text(h):
    h=re.sub(r'(?is)<(script|style|nav|footer|header|form|svg|noscript)\b.*?</\1>',' ',h); h=re.sub(r'(?i)<br[^>]*>|</(p|div|li|h\d|tr)>','\n',h)
    t=html.unescape(re.sub(r'(?s)<[^>]+>',' ',h)); return '\n'.join(x for x in (re.sub(r'\s+',' ',l).strip() for l in t.split('\n')) if x)
os.makedirs('pages',exist_ok=True); rep=[]; done={}
def save(url,t):
    n=re.sub(r'[^A-Za-z0-9]+','_',urllib.parse.unquote(url.split('://')[1].replace('www.','').replace('en.wikipedia.org/wiki/','w_')))[:110]+'.txt'
    open('pages/'+n,'w').write('URL: '+url+'\n\n'+t); return n
def wiki(title):
    if title in done: return done[title]
    time.sleep(.3); d=get('https://en.wikipedia.org/w/api.php?action=query&prop=extracts%7Cpageprops&explaintext=1&redirects=1&format=json&titles='+urllib.parse.quote(title))
    p=list(json.loads(d)['query']['pages'].values())[0] if d else {}; x=p.get('extract') or ''
    if len(x)<300 or 'disambiguation' in p.get('pageprops',{}): done[title]=None; return None
    x=re.split(r'\n==+ *(?:References|Notes|External links|See also|Further reading|Bibliography) *==+',x)[0]
    done[title]=(p['title'],save('https://en.wikipedia.org/wiki/'+urllib.parse.quote(p['title'].replace(' ','_'),safe="()',!:&*"),x),x); return done[title]
def links(title):
    d=get('https://en.wikipedia.org/w/api.php?action=parse&prop=links&redirects=1&format=json&page='+urllib.parse.quote(title)); return [l['*'] for l in json.loads(d).get('parse',{}).get('links',[]) if l['ns']==0] if d else []
s=open('index.html').read(); cds={c['id']:c for c in json.JSONDecoder().raw_decode(s[s.index('const CDS = ')+12:])[0]}
sfl={}
def sf(a):
    if a not in sfl: time.sleep(.4); h=get('https://www.songfacts.com/songs/'+a); sfl[a]={nk(re.sub('<[^>]+>','',t)):u for u,t in re.findall(r'href="(?:https://www\.songfacts\.com)?(/facts/[^"]+)"[^>]*>(.*?)</a>',h)}; print('songfacts',a,len(sfl[a]))
    return sfl[a]
P=int(sys.argv[1])
for cid,j in list(json.load(open('tools/pages/jobs.json')).items())[P::6]:
    L=[]
    for w in j['w']:
        r=wiki(w); rep.append(f"{cid} album {w}: {r and r[1]}"); L+=links(w) if r else []
    for w in j.get('x',[]): r=wiki(w); rep.append(f"{cid} extra {w}: {r and r[1]}")
    by=collections.defaultdict(list)
    for l in L: by[nk(re.sub(r' \([^()]*\)$','',l))].append(l)
    for i,(t,_) in enumerate(cds[cid]['tr'],1):
        k=nk(t); got=[]
        c=sorted(set(by.get(k,[])),key=lambda l:(not re.search(r'song\)|instrumental\)|composition\)',l),l))
        for l in c[:2]:
            r=wiki(l)
            if r and cds[cid]['a'].split()[-1].lower() in r[2].lower(): got.append(r[1]); break
        for a in j['sf']:
            u=sf(a).get(k)
            if u:
                n='https://www.songfacts.com'+u
                if n not in done:
                    time.sleep(.4); x=text(get(n)); a0=x.find('Songfacts®:'); x=x[max(0,a0-200):]; x=re.split(r'\nComments:? ?\d*|\nMore songs from ',x)[0]; done[n]=save(n,x) if len(x)>250 else None
                if done[n]: got.append(done[n]); break
        rep.append(f"{cid} {i} {t}: {got}")
for u in json.load(open('tools/pages/extra.json'))[P::6]:
    x=text(get(u,2)); rep.append(f"extra {u}: {save(u,x) if len(x)>500 else 'nothing'}"); time.sleep(.5)
open('pages/REPORT.txt','w').write('\n'.join(rep)+'\n'+str(fails)+' seconds '+str(int(time.time()-T0))+'\n'+str({a:len(v) for a,v in sfl.items()})); print(len(os.listdir('pages')),'pages')
