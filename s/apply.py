import re
import os
P=os.environ.get('OUT','/home/claude/m4v9t2kq7x/index.html'); s=open(P,encoding='utf8').read(); src=lambda n:open('/tmp/s/src/'+n+'.txt',encoding='utf8').read()
a=s.index('<!-- ===== SEASONS'); b=s.index('<!-- ===== end SEASONS')
B=__import__('subprocess').run(['git','-C','/home/claude/m4v9t2kq7x','show','d697c9c:index.html'],capture_output=True,text=True).stdout
o=B[B.index('<!-- ===== SEASONS'):B.index('<!-- ===== end SEASONS')]
util=o[o.index('(function () { try {'):o.index('  // ---------- the looks. draw')].replace('const wavy =','const wavy =')
util='\n'.join(l for l in util.split('\n') if not l.startswith('  const wavy ='))
gold=o[o.index('  // ---------- the first CD of the year'):o.index('  // ---------- the switch')]
ny=o[o.index('  // ---------- New Year: about'):]
new='<!-- ===== SEASONS (the landscape above the shelf, New Year, Tame Impala) ===== -->\n'+src('css')+util.rstrip()+'\n'+src('mid')+'\n'+gold+src('tail')+ny
import glob,os,re,json,sys
sys.path.insert(0,'/tmp/s'); from keep import KEEP
def cut(b,ids):   # take whole entries out of a file: the comment line above, the drawing, and its .sky line
    L=b.split('\n'); out=[]; i=0
    st=lambda x:re.match(r'\s*P\["([^"]+)"\]',x)
    while i<len(L):
        m=st(L[i])
        if m and m.group(1) in ids:
            ind=len(L[i])-len(L[i].lstrip())
            if '.sky' not in L[i][:80] and out and out[-1].strip().startswith('//') and len(out[-1])-len(out[-1].lstrip())==ind: out.pop()
            i+=1
            while i<len(L):
                x=L[i]; d=len(x)-len(x.lstrip())
                if x.strip() and d<=ind:
                    if re.match(r'^[})\]]+;?$',x.strip()) and d==ind and x.strip() not in ('}',): i+=1
                    break
                i+=1
            continue
        out.append(L[i]); i+=1
    return '\n'.join(out)
def trim(bodies):
    seen=lambda b:set(re.findall(r'(?m)^\s*P\["([^"]+)"\]\s*=',b)); drop=set().union(*[seen(b) for b in bodies])-set(KEEP); res=[]
    for n,b in enumerate(bodies):
        later=set().union(*[seen(x) for x in bodies[n+1:]]) if n+1<len(bodies) else set(); res.append(cut(b,drop|later))
    return re.sub(r'(?<!\) )P\[(\w+)\]\.(\w+) = ([^;}]+)',r'if (P[\1]) P[\1].\2 = \3','\n'.join(res))
if os.environ.get('PROPS','1')=='1':
    kit=open('/tmp/s/props/kit.js').read(); bodies=[open(f).read() for f in ('/tmp/s/props/a.js','/tmp/s/props/b.js','/tmp/s/props/c.js','/tmp/s/props/top.js','/tmp/s/props/s1.js','/tmp/s/props/s2.js','/tmp/s/props/fix.js','/tmp/s/props/f1.js','/tmp/s/props/f2.js','/tmp/s/props/f3.js','/tmp/s/props/life1.js','/tmp/s/props/life2.js','/tmp/s/props/last.js') if os.path.exists(f)]
    new=new.replace('<script id="seasonjs">','<script id="propsjs">\n// ===== small drawings for the landscape: one per CD, shown while it plays, and ten for his most-played songs =====\n// All original drawings of ordinary things that point to a song or a theme; no cover art, logos or characters.\n'+kit+'const P = {};\n'+trim(bodies)+'\nconst PSIZE = '+json.dumps(KEEP,separators=(',',':')).replace('0.','.')+';   // how big each one stands next to the house'+'\n</script>\n<script id="seasonjs">')
s=s[:a]+new+s[b:]; open(P,'w',encoding='utf8').write(s); print(len(o),len(new))

sc='// One whole scene for each of his favourite songs, shown while that song plays (loaded by index.html after the page is up).\n// Original drawings; no cover art, logos, characters or lyrics.\n'+open('/tmp/s/sc/kit.js').read()+'const SC = {};\n'+'\n'.join(open(f).read().strip() for f in sorted(glob.glob('/tmp/s/sc/*.js')) if os.path.basename(f) not in ('kit.js','demo.js'))+'\n'
open(os.path.dirname(P)+'/scenes.js','w',encoding='utf8').write(sc); print('scenes.js',len(sc))
