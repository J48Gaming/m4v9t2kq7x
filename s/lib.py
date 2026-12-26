import os,hashlib,datetime,json
from playwright.async_api import async_playwright
R=os.environ.get('SITE','/home/claude/m4v9t2kq7x/')
Q=''
def svg(u):
    h=int(hashlib.md5(u.encode()).hexdigest(),16); a=h%360;b=(a+40+h//360%200)%360;l=18+h//999%50
    k=h//77%4
    sh=['<circle cx="250" cy="250" r="150" fill="hsl(%d,60%%,%d%%)"/>'%(b,l+12),'<path d="M0 340L200 160L330 300L420 220L500 320V500H0Z" fill="hsl(%d,55%%,%d%%)"/>'%(b,l+10),'<rect x="90" y="60" width="140" height="380" fill="hsl(%d,65%%,%d%%)"/>'%(b,l+18),'<path d="M250 60L430 420H70Z" fill="hsl(%d,60%%,%d%%)"/>'%(b,l+14)][k]
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="500" height="500"><rect width="500" height="500" fill="hsl(%d,50%%,%d%%)"/>%s</svg>'%(a,l,sh)
async def launch(p): return await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
async def page(b,when=None,w=390,h=844,scheme='dark',ls={},html='index.html',reduced=None,scale=1,run=True):
    c=await b.new_context(viewport={'width':w,'height':h},service_workers='block',timezone_id='Asia/Damascus',color_scheme=scheme,device_scale_factor=scale,reduced_motion=reduced or 'no-preference',has_touch=w<700)
    ls=dict({'cdlog-tour-last':'99999999999999'},**ls)
    await c.add_init_script("for(const [k,v] of Object.entries(%s)) if(localStorage.getItem(k)===null) localStorage.setItem(k,v)"%json.dumps(ls))
    pg=await c.new_page(); pg.er=[]; pg.sent=[]
    pg.on('pageerror',lambda e:pg.er.append(str(e))); pg.on('console',lambda m:pg.er.append(m.text) if m.type=='warning' and 'season' in m.text else None)
    async def rt(r):
        u=r.request.url; f=u.split('?')[0].split('/')[-1] or html; f='scenes/'+f if '/scenes/' in u else f
        if r.request.method not in('GET','HEAD'):
            pg.sent.append((r.request.method,u,r.request.post_data)); return await r.fulfill(status=200,content_type='application/json',body='{"id":"1","embeds":[{"title":"x","fields":[]}]}')
        if u.startswith('http://localhost') and os.path.exists(R+f): return await r.fulfill(path=R+f)
        if r.request.resource_type=='image': return await r.fulfill(status=200,content_type='image/svg+xml',body=svg(u))
        await r.abort()
    if when: await pg.clock.install(time=datetime.datetime.fromisoformat(when))
    await pg.route('**/*',rt); await pg.goto('http://localhost/'+html+Q); await pg.wait_for_timeout(2500); return pg
