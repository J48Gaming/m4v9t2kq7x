import asyncio,json,random,re,sys,time,os,mimetypes
from playwright.async_api import async_playwright
R='/home/claude/m4v9t2kq7x/'; os.makedirs('/tmp/wq',exist_ok=True)
idx=open(R+'index.html',encoding='utf-8').read(); CDS=json.loads(re.search(r'const CDS = (\[.*\]);\n',idx).group(1))
DM={k:(v if v.startswith('discs/') else 'discs/'+v.split('/')[-1]) for k,v in ((k,(x if isinstance(x,str) else (x.get('src') or x.get('u') or x.get('f') or ''))) for k,x in json.load(open(R+'discs.json')).items())}
random.seed(11); t0=1796500000000   # made-up answers, not J's
sa={c['id']:random.gauss(0,1.3) for c in CDS}; ss={c['id']+'#'+str(i):random.gauss(0,1.3) for c in CDS for i in range(len(c.get('tr') or []))}
import math
def pick(o,s): w=[math.exp(s[x]) for x in o]; return random.choices(o,w)[0]
def votes(na,ns,pool):
    V=[]
    for i in range(na): o=random.sample(list(sa),random.choice((2,3))); w=pick(o,sa); V.append(['a',w,[x for x in o if x!=w],t0+i*1000])
    ks=random.sample(list(ss),pool)
    for i in range(ns): o=random.sample(ks,random.choice((2,3))); w=pick(o,ss); V.append(['s',w,[x for x in o if x!=w],t0+i*1000+7])
    return V
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        async def rt(r):
            u=r.request.url.split('?')[0]
            if u.startswith('http://localhost/'):
                f=R+(u[17:] or 'index.html')
                if os.path.isfile(f): return await r.fulfill(path=f)
                return await r.fulfill(status=404,body='')
            m=re.search(r'/mock/(.+)$',u)
            if m: return await r.fulfill(path=R+'discs/'+m.group(1))
            await r.abort()
        for name,vs,w,h in [x for x in (('full',votes(150,260,90),390,664),('wide',votes(150,260,90),1240,800),('small',votes(150,260,90),320,568),('few',votes(9,10,30),390,664),('none',[],390,664)) if x[0] in sys.argv[1:]]:
            c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=2); errs=[]
            await c.add_init_script("localStorage.setItem('cdlog-queue-v1',%s)"%json.dumps(json.dumps({'items':[],'votes':vs})))
            g=await c.new_page(); g.on('pageerror',lambda e:errs.append(str(e))); await g.route('**/*',rt); await g.goto('http://localhost/wrapped.html?peek=1'); await g.wait_for_timeout(2500); await g.evaluate("(D)=>{document.querySelectorAll('.qb .cov,.rank .cov').forEach(e=>{const m=Object.keys(COV).find(k=>e.style.backgroundImage.includes(COV[k].slice(-60).replace(/'/g,'%27')));if(m&&D[m])e.style.backgroundImage='url(http://localhost/'+D[m]+')'})}",DM)
            ks=['Your album bracket','Your song bracket','Your favourite songs','Your least favourite songs','The CDs you passed over']
            have=await g.evaluate("(ks)=>{const o={};document.querySelectorAll('.scene').forEach((s,i)=>{const k=s.querySelector('.kicker');if(k&&(ks.includes(k.textContent)||k.textContent==='Your heart vs your ears'))o[k.textContent]=i});return o}",ks)
            print(name,list(have),errs)
            for n,k in enumerate(ks):
                if k not in have: continue
                await g.evaluate("(i)=>{const s=document.querySelectorAll('.scene')[i];scrollTo(0,s.offsetTop+(s.offsetHeight-innerHeight)*.62)}",have[k]); await g.wait_for_timeout(1300)
                o=await g.evaluate("(i)=>{const s=document.querySelectorAll('.scene')[i],r=s.querySelector('.inner').getBoundingClientRect();return [Math.round(r.top),Math.round(innerHeight-r.bottom),s.querySelector('.inner').scrollWidth-s.querySelector('.inner').clientWidth]}",have[k])
                print('  ',k,'top/bottom room, overflow',o); await g.screenshot(path='/tmp/wq/%s%d.png'%(name,n))
            await c.close()
        await b.close()
asyncio.run(main())
