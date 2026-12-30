import json, os, sys, mimetypes
os=__import__("os"); os.makedirs("/tmp/scantest",exist_ok=True)
from playwright.sync_api import sync_playwright
R=sys.argv[1] if len(sys.argv)>1 else "/home/claude/m4v9t2kq7x"; ok=0; bad=0
def check(n,c,i=""):
    global ok,bad
    ok+=bool(c); bad+=not c; print("PASS" if c else "FAIL",n,"" if c else str(i)[:300])
rid="aaaaaaaa-0000-4000-8000-000000000001"; TR=[("One More Time",320),("Aerodynamic",212),("Digital Love",301),("Harder, Better, Faster, Stronger",224)]
def rel(i,title,tr,bc="724384960650",rg="g1"): return {"id":i,"title":title,"barcode":bc,"date":"2001-03-12","country":"XE","status":"Official","artist-credit":[{"name":"Daft Punk","joinphrase":"","artist":{"genres":[]}}],"release-group":{"id":rg,"first-release-date":"2001-03-12","genres":[{"name":"french house","count":9},{"name":"electronic","count":5}],"secondary-types":[]},"cover-art-archive":{"front":True},"media":[{"format":"CD","track-count":len(tr),"tracks":[{"title":t,"length":s*1000,"recording":{}} for t,s in tr]}]}
extra=[]; away=[]; mode={"mb":"ok","post":200}; posts=[]; disc=[]; ext=[]
def route(r):
    u=r.request.url; m=r.request.method
    if u.startswith("http://localhost/"):
        p=u[17:].split("?")[0] or "index.html"; f=os.path.join(R,p)
        if p=="plays.json": return r.fulfill(status=200,content_type="application/json",body='{"messages":[]}')
        if p=="wishlist.json": return r.fulfill(status=200,content_type="application/json",body=json.dumps(json.load(open(f))+extra))
        if p=="away.json": return r.fulfill(status=200,content_type="application/json",body=json.dumps(away))
        if os.path.isfile(f): return r.fulfill(status=200,content_type={"mjs":"text/javascript","js":"text/javascript","wasm":"application/wasm","html":"text/html"}.get(p.split(".")[-1],mimetypes.guess_type(p)[0] or "application/json"),body=open(f,"rb").read())
        return r.fulfill(status=404,body="")
    ext.append(u)
    if "musicbrainz.org" in u:
        H={"access-control-allow-origin":"*"}
        if "/ws/2/release-group" in u:
            G=lambda i,a,ti,ty:{"id":i,"title":ti,"primary-type":ty,"secondary-types":[],"first-release-date":"2001-04-02","artist-credit":[{"name":a}]}; X=G(rid[:-1]+"7","Rammstein","Mutter","Album")
            return r.fulfill(status=200,headers=H,content_type="application/json",body=json.dumps(X if "query=" not in u else {"release-groups":[] if "Nobody" in u else [G("x","Tribute Band","Songs of Rammstein","Album"),G("y","Rammstein","Mutter","Single"),X]}))
        if mode["mb"]=="down": return r.abort()
        if mode["mb"]=="busy": mode["mb"]="ok"; return r.fulfill(status=503,headers=H,body="{}")
        C=json.loads(open(R+"/index.html").read().split("const CDS = ")[1].split("];\n")[0]+"]"); wall=next(c for c in C if c["id"]=="tame-impala-currents")
        if "query=" in u:
            out=[] if mode["mb"]=="none" else [rel(rid,"Discovery",TR)]+([rel(rid[:-1]+"2","Discovery (Tour Edition)",TR+[("Extra",100)],rg="g2")] if mode["mb"]=="two" else [])
            if mode["mb"]=="own": out=[rel(rid,"Currents (CD)",[tuple(t) for t in wall["tr"]])]
            return r.fulfill(status=200,headers=H,content_type="application/json",body=json.dumps({"releases":out}))
        x=rel(rid,"Discovery",TR) if mode["mb"]!="own" else rel(rid,"Currents (CD)",[tuple(t) for t in wall["tr"]])
        return r.fulfill(status=200,headers=H,content_type="application/json",body=json.dumps(x))
    if "itunes.apple.com" in u: 
        cb=u.split("callback=")[1].split("&")[0] if "callback=" in u else "x"; return r.fulfill(status=200,content_type="text/javascript",body=cb+'({"results":[]})')
    if "qstash" in u:
        H={"access-control-allow-origin":"*","access-control-allow-headers":"*"}
        if m=="OPTIONS": return r.fulfill(status=200,headers=H,body="")
        if u.endswith("/schedules"): return r.fulfill(status=200,headers=H,content_type="application/json",body=json.dumps([{"scheduleId":"cdlog-sync","destination":"https://api.github.com/repos/J48Gaming/m4v9t2kq7x/actions/workflows/sync-log.yml/dispatches","header":{"Upstash-Forward-Authorization":["Bearer fake"]}}]))
        if "/publish/" in u and "addcd.yml" in u: posts.append((json.loads(r.request.post_data),r.request.headers)); return r.fulfill(status=mode["post"],headers=H,content_type="application/json",body="{}")
        return r.fulfill(status=200,headers=H,content_type="application/json",body="{}")
    if "discord.com/api/webhooks" in u:
        if m=="POST": disc.append(r.request.post_data)
        return r.fulfill(status=mode["post"],content_type="application/json",body='{"id":"d1"}')
    if r.request.resource_type=="image": return r.fulfill(status=200,content_type="image/svg+xml",body='<svg xmlns="http://www.w3.org/2000/svg" width="9" height="9"><rect width="9" height="9" fill="#b9a25a"/></svg>')
    return r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-fake-ui-for-media-stream","--use-fake-device-for-media-stream","--use-file-for-fake-video-capture=/tmp/scantest/cam.mjpeg"])
    def page(w=390,h=844,dark=True,cam=True,tok=True):
        c=b.new_context(viewport={"width":w,"height":h},color_scheme="dark" if dark else "light",device_scale_factor=2)
        c.add_init_script("try{localStorage.setItem('cdlog-tour-last',String(Date.now()));"+("localStorage.setItem('cdlog-qstash','tok_aaaaaaaaaaaaaaaaaaaaaaaaaaaa');" if tok else "")+"}catch(e){}"+("" if cam else "navigator.mediaDevices.getUserMedia=()=>Promise.reject(new Error('no'))"))
        g=c.new_page(); g.errs=[]; g.on("pageerror",lambda e:g.errs.append(str(e))); g.route("**/*",route); g.goto("http://localhost/index.html"); g.wait_for_timeout(1500); return g
    g=page(); check("nothing scan-related loads at start",not any("zxing" in u or "musicbrainz" in u for u in ext),ext)
    n0=g.evaluate("plays.length")
    if g.evaluate("innerWidth<900"): g.click("#mbtn"); g.wait_for_timeout(500)
    g.screenshot(path="/tmp/scantest/1menu.png"); g.click("#scBtn"); g.wait_for_selector("#scCam:not([hidden])",timeout=8000); g.wait_for_timeout(150); g.screenshot(path="/tmp/scantest/2cam.png")
    g.wait_for_selector("#scOne:not([hidden])",timeout=30000); g.wait_for_timeout(600); g.screenshot(path="/tmp/scantest/3found.png")
    check("camera reads the barcode and finds the CD",g.inner_text("#scT")=="Discovery",g.inner_text("#scSheet")); check("length shown",g.inner_text("#scL")=="4 tracks · 17:37",g.inner_text("#scL"))
    check("camera is off after the read",g.evaluate("!document.querySelector('#scCam video').srcObject"))
    check("nothing posted before the tap",not posts,posts); mode["post"]=500; g.click("#scAdd"); g.wait_for_timeout(400); check("failed send says so, can retry",g.is_enabled("#scAdd") and "send" in g.inner_text("#scMsg"),g.inner_text("#scMsg"))
    posts.clear(); mode["post"]=200; g.evaluate("$('scAdd').click();$('scAdd').click()"); g.wait_for_timeout(500); check("one post with barcode and release",len(posts)==1 and posts[0][0]["inputs"]=={"code":"724384960650","src":"mb","release":rid} and posts[0][1].get("upstash-forward-authorization")=="Bearer fake" and not disc,posts); g.screenshot(path="/tmp/scantest/4added.png")
    check("no play was made",g.evaluate("plays.length")==n0)
    g.evaluate("(()=>{const a=JSON.parse(localStorage.getItem('cdlog-scans'));a[0].at-=1e6;localStorage.setItem('cdlog-scans',JSON.stringify(a))})()"); posts.clear(); g.reload(); g.wait_for_timeout(7500); check("a lost scan is sent again",len(posts)==1,posts)
    g.evaluate("(()=>{const a=JSON.parse(localStorage.getItem('cdlog-scans'));a[0].e=CDS[3];localStorage.setItem('cdlog-scans',JSON.stringify(a))})()"); posts.clear(); g.reload(); g.wait_for_timeout(7500); check("one that arrived is forgotten",not posts and g.evaluate("localStorage.getItem('cdlog-scans')")=="[]",posts)
    posts.clear()
    def num(v,want,t=15000):
        g.evaluate("$('scBtn').click()"); g.wait_for_timeout(450); g.fill("#scNo",v); g.evaluate("$('scForm').requestSubmit()"); g.wait_for_function("(w)=>document.querySelector('#scSheet').innerText.includes(w)",arg=want,timeout=t); return True
    g.close(); g=page(cam=False)
    check("no camera: number box",num("724384960650","Discovery")); mode["mb"]="busy"; check("busy database is asked again",num("724384960650","4 tracks"))
    check("bad number",num("12345","isn't a CD barcode")); mode["mb"]="none"; check("not found",num("724384960650","Not found")); mode["mb"]="own"; check("already on the shelf",num("724384960650","Already on your shelf") and not g.is_visible("#scAdd")); g.screenshot(path="/tmp/scantest/5own.png")
    mode["mb"]="two"; check("two CDs, one barcode: choose",num("724384960650","Tour Edition")); g.click("#scMany button"); g.wait_for_selector("#scOne:not([hidden])"); check("chosen one opens",True); mode["mb"]="down"; check("offline says so",num("724384960650","Couldn't reach",60000)); mode["mb"]="ok"; g.click("#scAgain"); g.wait_for_selector("#scOne:not([hidden])",timeout=9000); check("Try again finds it",g.inner_text("#scAgain")=="Scan again")
    mode["mb"]="ok"; n1=g.evaluate("plays.length"); num("724384960650","4 tracks"); g.wait_for_timeout(300); g.screenshot(path="/tmp/scantest/7wish.png"); g.click("#scWish"); g.wait_for_timeout(200); check("wishlist asks for the section, nothing sent",g.is_visible("#scTo") and not g.is_visible("#scBar") and not posts); g.screenshot(path="/tmp/scantest/8where.png")
    g.click("#scTo button:first-child"); g.wait_for_timeout(500); check("one post, to Eido",len(posts)==1 and posts[0][0]["inputs"]=={"code":"724384960650","src":"mb","release":rid,"to":"Eido"},posts); check("says wishlist, no play",g.inner_text("#scMsg")=="Sent. On the wishlist in a few minutes" and g.evaluate("plays.length")==n1,g.inner_text("#scMsg")); g.screenshot(path="/tmp/scantest/9sent.png")
    AGE="(()=>{const a=JSON.parse(localStorage.getItem('cdlog-scans'));a[0].at-=1e6;localStorage.setItem('cdlog-scans',JSON.stringify(a))})()"
    g.evaluate(AGE); posts.clear(); g.reload(); g.wait_for_timeout(7500); check("a lost wishlist scan is sent again, still to Eido",len(posts)==1 and posts[0][0]["inputs"].get("to")=="Eido",posts)
    extra.append({"a":"Daft Punk","t":"Discovery","c":"","s":"Eido"}); g.evaluate(AGE); posts.clear(); g.reload(); g.wait_for_timeout(7500); check("one that is on the wishlist is forgotten",not posts and g.evaluate("localStorage.getItem('cdlog-scans')")=="[]",posts)
    num("724384960650","Already on your wishlist"); check("already on the wishlist: shelf only",g.is_visible("#scAdd") and not g.is_visible("#scWish")); extra.clear()
    num("724384960650","4 tracks"); g.click("#scWish"); g.fill("#scNo","") if g.is_visible("#scNo") else None; g.evaluate("hideSheet()"); g.wait_for_timeout(400); g.evaluate("$('scBtn').click()"); g.wait_for_timeout(700); check("reopening starts clean",not g.is_visible("#scTo") and not g.is_visible("#scBar")); mode["mb"]="none"; num("724384960650","Not found"); check("not found offers neither",not g.is_visible("#scWish") and not g.is_visible("#scAdd")); mode["mb"]="ok"
    num("724384960650","4 tracks"); check("typed barcode: owned, not the shelf",g.inner_text("#scAdd")=="Not in Syria" and g.is_visible("#scWish"),g.inner_text("#scBar")); g.wait_for_timeout(300); check("buttons fit the phone",g.evaluate("[...document.querySelectorAll('#scBar button')].every(b=>{const r=b.getBoundingClientRect();return r.left>=4&&r.right<=innerWidth-4})")); g.screenshot(path="/tmp/scantest/a1typed.png"); posts.clear(); g.click("#scAdd"); g.wait_for_timeout(500)
    check("one post, away",len(posts)==1 and posts[0][0]["inputs"]=={"code":"724384960650","src":"mb","release":rid,"to":"away"},posts); check("says off the shelf",g.inner_text("#scMsg")=="Sent. Saved as owned, not in Syria",g.inner_text("#scMsg")); g.evaluate("localStorage.removeItem('cdlog-scans')"); posts.clear()
    num("https://www.discogs.com/release/249504-Rammstein-Mutter","Mutter"); check("Discogs link: names cleaned, off the shelf",g.inner_text("#scA")=="Rammstein · 2001" and g.inner_text("#scAdd")=="Not in Syria" and "Disc\n" not in g.inner_text("#scTr"),g.inner_text("#scSheet")); g.wait_for_timeout(300); g.screenshot(path="/tmp/scantest/a2discogs.png"); g.click("#scAdd"); g.wait_for_timeout(500)
    check("one post, Discogs release",len(posts)==1 and posts[0][0]["inputs"]=={"code":"","src":"al","release":rid[:-1]+"7","to":"away"},posts); posts.clear(); g.evaluate(AGE); g.reload(); g.wait_for_timeout(7500); check("a lost one is sent again, still away",len(posts)==1 and posts[0][0]["inputs"].get("to")=="away",posts)
    away.append({"a":"Rammstein","t":"Mutter","y":2001,"c":"","n":11}); g.evaluate(AGE); posts.clear(); g.reload(); g.wait_for_timeout(7500); check("one that is recorded is forgotten",not posts and g.evaluate("localStorage.getItem('cdlog-scans')")=="[]",posts)
    num("discogs.com/de/master/5555-Rammstein-Mutter","You own it, not in Syria"); check("master link; already owned offers nothing",not g.is_visible("#scAdd") and not g.is_visible("#scWish")); away.clear()
    check("album not found",num("https://www.discogs.com/release/404-Nobody-Nothing","Album not found")); check("other link",num("https://example.com/release","isn't a Discogs link"))
    check("nothing went to Discord",not disc,disc)
    h=page(cam=False,tok=False); g0=g; g=h; num("724384960650","4 tracks"); g.click("#scAdd"); check("a device without J's key can't add",g.inner_text("#scMsg")=="Auto-sync isn't on here",g.inner_text("#scMsg")); g.close(); g=g0
    check("no post from any of that",not posts,posts); check("no page errors",not g.errs,g.errs); g.close()
    away.append({"a":"Daft Punk","t":"Discovery","y":2001,"c":"","n":14}); g=page(); g.evaluate("$('scBtn').click()"); g.wait_for_selector("#scOne:not([hidden])",timeout=30000); check("camera on one owned elsewhere: shelf, it is in Syria now",g.inner_text("#scAdd")=="Add to shelf" and g.is_visible("#scAdd"),g.inner_text("#scSheet")); g.close(); away.clear()
    g=page(1240,860,False,True); g.click("#scBtn"); g.wait_for_selector("#scOne:not([hidden])",timeout=30000); g.wait_for_timeout(600); g.screenshot(path="/tmp/scantest/6wide.png"); check("no page errors, wide and light",not g.errs,g.errs)
    b.close()
print(ok,"ok",bad,"failed")
