import json,sys,glob,re
P={}
for f in glob.glob('/tmp/f/txt/*.txt'):
    s=open(f).read(); u,_,b=s.partition('\n'); P[u[5:].strip()]=(f,b)
cds={d['id']:d for d in json.load(open('/tmp/cds.json'))}
def words(x): return re.findall(r'\w+',x.lower())
for c in sys.argv[1:]:
    w=json.load(open(f'/tmp/f/work/{c}.json')); print('=====',c)
    for k,L in [('album',w['album'])]+sorted(w['songs'].items(),key=lambda x:int(x[0])):
        print('\n##',k,'' if k=='album' else cds[c]['tr'][int(k)-1][0])
        for j,e in enumerate(L):
            f,b=P.get(e['u'],('?','')); q=words(e['q']); m=re.search(r'\W+'.join(map(re.escape,q)),b,re.I) if q else None
            ctx=b[max(0,m.start()-130):m.end()+130].replace('\n',' / ') if m else 'NOT FOUND: '+e['q']
            print(f"[{j}] {e['t']}\n    {f.split('/')[-1]}: ...{ctx}...")
