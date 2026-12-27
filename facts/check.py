"""python3 -I /tmp/f/check.py <cdId>...   checks work files against the saved pages"""
import json,sys,re,glob,unicodedata,collections
def n(x): return re.sub(r'[^\w]+',' ',unicodedata.normalize('NFKC',x).lower()).strip()
pages={}
for f in glob.glob('/tmp/f/txt/*.txt'):
    s=open(f).read(); u,_,b=s.partition('\n'); pages[u[5:].strip()]=n(b)
cds={d['id']:d for d in json.load(open('/tmp/cds.json'))}; bad=0
for c in sys.argv[1:]:
    w=json.load(open(f'/tmp/f/work/{c}.json')); seen={}; T=len(cds[c]['tr']); cnt={}
    for k,L in [('album',w.get('album',[]))]+sorted(w['songs'].items(),key=lambda x:int(x[0])):
        cnt[k]=len(L)
        if k!='album' and not 1<=int(k)<=T: print('BAD track',c,k); bad+=1
        for j,e in enumerate(L):
            t,u,q=e['t'],e['u'],e['q']; E=[]; p=pages.get(u)
            if p is None: E.append('page not saved: '+u)
            elif len(n(q))<20 or n(q) not in p: E.append('evidence not on page')
            if len(t)>240: E.append(f'too long {len(t)}')
            if len(t)<25: E.append('too short')
            if re.search('[\u2013\u2014]|[\U0001F000-\U0001FAFF]',t): E.append('dash or emoji')
            if t[-1:] not in '.?!"\u201d)': E.append('no full stop')
            if p:
                x=n(t).split()
                for i in range(len(x)-9):
                    if ' '.join(x[i:i+10]) in p: E.append('copied wording: '+' '.join(x[i:i+10])); break
            if n(t) in seen: E.append('same as '+seen[n(t)])
            seen[n(t)]=f'{k}#{j}'
            if E: bad+=1; print('BAD',c,f'{k}#{j}','; '.join(E))
    print(c,'total',sum(cnt.values()),'| album',cnt['album'],'| under 3:',[f"{i} ({cnt.get(str(i),0)})" for i in range(1,T+1) if cnt.get(str(i),0)<3])
print('problems:',bad)
