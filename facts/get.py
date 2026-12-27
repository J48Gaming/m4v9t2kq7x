"""python3 -I /tmp/f/get.py '<downloadUrl>'  -> saves each page as clean text in /tmp/f/txt/, prints file, size, links to song articles"""
import sys,json,re,subprocess,os,urllib.parse
os.makedirs('/tmp/f/txt',exist_ok=True)
raw=subprocess.run(['curl','-sS','--fail',sys.argv[1]],capture_output=True)
if raw.returncode: sys.exit('download failed: '+raw.stderr.decode()[:300])
def clean(m,wiki):
    if wiki:
        cut=re.search(r'^#+ *(References|Notes and references|External links|Bibliography|Further reading|Citations|Sources)\b',m,re.M)
        if cut and cut.start()>800: m=m[:cut.start()]
        m=re.sub(r'\[\\\[[^\]]*\\\]\]\([^)]*\)','',m); m=re.sub(r'\[edit\]\([^)]*\)|\[Edit[^\]]*\]\([^)]*\)','',m)
    if wiki:
        i=m.find('From Wikipedia, the free'); m=m[i:] if 0<i<9000 else m
        m=re.sub(r'(?ms)^#+ *(Weekly charts|Year-end charts|Charts|Decade-end charts|Monthly charts|All-time charts|Release history|Certifications and sales|Certifications)\b.*?(?=^#+ (?!Weekly|Year|Decade|Month|All-time|Cert|Release h)|\Z)','',m)
    m=re.sub(r'!\[[^\]]*\]\((?:[^()]|\([^()]*\))*\)','',m)
    for _ in range(2): m=re.sub(r'\[([^\[\]]*)\]\((?:[^()\s]|\([^()]*\))*(?:\s+"(?:[^"\\]|\\.)*")?\)',r'\1',m)
    m=m.replace('<br>',' ; ').replace('**','').replace('\\','')
    m=re.sub(r'(?<!\w)_|_(?!\w)','',m)
    L=[]
    for l in m.split('\n'):
        l=re.sub(r'[ \t]+',' ',l).strip()
        if re.fullmatch(r'[|\-: ]*',l): l=''
        if not l and (not L or not L[-1]): continue
        L.append(l)
    return '\n'.join(L)
for l in raw.stdout.decode().splitlines():
    if not l.strip(): continue
    o=json.loads(l)
    pages=[{'markdown':o.get('content') or o.get('markdown'),'url':o.get('url')}]
    n=0
    for p in pages:
        if not isinstance(p,dict): continue
        q=p.get('data',p) if isinstance(p.get('data'),dict) else p
        m=q.get('markdown'); u=(q.get('metadata') or {}).get('sourceURL') or q.get('url') or o.get('target') or ''
        if not m: print('  no text:',u); continue
        wiki='wikipedia.org' in u
        t=clean(m,wiki); name=re.sub(r'[^A-Za-z0-9]+','_',urllib.parse.unquote(u.split('://')[-1].replace('www.','').replace('en.wikipedia.org/wiki/','w_')))[:110]+'.txt'
        open('/tmp/f/txt/'+name,'w').write('URL: '+u+'\n\n'+t); n+=1
        print(f"/tmp/f/txt/{name}  {len(t)} chars")
        if wiki and '--links' in sys.argv:
            s=m.find('Track listing',3000); seg=m[s:s+30000] if s>0 else m
            print('   links:',' '.join(dict.fromkeys(re.findall(r'https://en\.wikipedia\.org/wiki/((?:[^()\s#]|\([^()]*\))+)',seg)))[:3500])
        if 'songfacts.com/songs/' in u: print('   songs:',' '.join(dict.fromkeys(re.findall(r'songfacts\.com/facts/([^)\s"]+)',m)))[:6000])
    if not n: print('NO PAGE for',o.get('target'),str(o)[:300])
