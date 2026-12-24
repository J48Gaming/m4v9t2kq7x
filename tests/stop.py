import asyncio,os,json,copy
from playwright.async_api import async_playwright
R='/home/claude/m4v9t2kq7x/'; J=json.load(open('/tmp/pl.json')); K=copy.deepcopy(J)
m=[x for x in K['messages'] if x['id']=='1585286667315712001'][0]['embeds'][0]
m['fields']=[f for f in m['fields'] if f['name'] not in('Paused','Length')]+[{'name':'Length','value':'35:02'},{'name':'Full length','value':'54:00'},{'name':'Stopped','value':'⏹ 16:58 · after track 5, Disposable Heroes'}]
PL={'id':'pmy05y0e59ttr','kind':'album','cd':'metallica-master-of-puppets','artist':'Metallica','title':'Master Of Puppets','secs':3240,'t':1798032194429,'day':'2026-12-23','pause':{'since':1798033857000,'off':0}}
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for own in (True,False):
      cur=[J]; c=await b.new_context(viewport={'width':390,'height':844},service_workers='block',timezone_id='Asia/Damascus')
      await c.add_init_script("localStorage.setItem('cdlog-tour-last','99999999999999')")
      pg=await c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)))
      async def rt(r):
        u=r.request.url; f=u.split('?')[0].split('/')[-1] or 'index.html'
        if r.request.method!='GET': return await r.fulfill(status=200,content_type='application/json',body='{"id":"1","embeds":[{"title":"x","fields":[]}]}')
        if f=='plays.json': return await r.fulfill(status=200,content_type='application/json',body=json.dumps(cur[0]))
        if u.startswith('http://localhost') and os.path.exists(R+f): return await r.fulfill(path=R+f)
        await r.abort()
      await pg.route('**/*',rt); await pg.goto('http://localhost/index.html'); await pg.wait_for_timeout(2500)
      if own: await pg.evaluate("(x)=>{plays.push(x);saveLog();qReload();Q.pause={pid:x.id,since:x.pause.since,off:0};qSave();drawNP()}",PL)
      q="()=>{const n=nowPlaying();return [n&&n.p.title,n&&n.paused,document.getElementById('np').hidden,Q.pause&&Q.pause.since,(plays.find(x=>x.id==='pmy05y0e59ttr')||{}).stopped]}"
      print('own' if own else 'other','before',await pg.evaluate(q)); cur[0]=K
      await pg.evaluate("()=>refreshSyncedLast()"); await pg.wait_for_timeout(600); print('  after',await pg.evaluate(q))
      await pg.reload(); await pg.wait_for_timeout(2500); print('  reload',await pg.evaluate(q)); print('  carry from', await pg.evaluate("()=>carryFrom(CDS.find(c=>c.id==='metallica-master-of-puppets'),'')"))
      await pg.evaluate("()=>logAlbum('metallica-master-of-puppets')"); await pg.wait_for_timeout(1500); print('  new play',(await pg.evaluate(q))[:3],er); await c.close()
    await b.close()
asyncio.run(main())
