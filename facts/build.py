"""python3 /tmp/f/build.py [--all] [repo]  work files (checked ones: with a .ok) -> facts/<id>.json. The evidence ("q") is left out."""
import json,sys,os,glob
from urllib.parse import urlparse
A=[a for a in sys.argv[1:] if a!='--all']; out=(A[0] if A else '/home/claude/m4v9t2kq7x')+'/facts'; os.makedirs(out,exist_ok=True)
N={'wikipedia.org':'Wikipedia','songfacts.com':'Songfacts','rollingstone.com':'Rolling Stone','nme.com':'NME','theguardian.com':'The Guardian','pitchfork.com':'Pitchfork','billboard.com':'Billboard','loudersound.com':'Louder','guitarworld.com':'Guitar World','soundonsound.com':'Sound on Sound','musicradar.com':'MusicRadar','stereogum.com':'Stereogum','bbc.co.uk':'BBC','bbc.com':'BBC','nytimes.com':'The New York Times','variety.com':'Variety','npr.org':'NPR','ultimateclassicrock.com':'Ultimate Classic Rock','americansongwriter.com':'American Songwriter','kerrang.com':'Kerrang!','loudwire.com':'Loudwire','spin.com':'Spin','consequence.net':'Consequence','independent.co.uk':'The Independent','telegraph.co.uk':'The Telegraph','latimes.com':'Los Angeles Times','ew.com':'Entertainment Weekly','vulture.com':'Vulture','vice.com':'Vice','gq.com':'GQ','allmusic.com':'AllMusic','mixonline.com':'Mix','tapeop.com':'Tape Op','faroutmagazine.co.uk':'Far Out','radiox.co.uk':'Radio X','grammy.com':'Grammy','vanityfair.com':'Vanity Fair','hollywoodreporter.com':'The Hollywood Reporter','thefader.com':'The Fader','washingtonpost.com':'The Washington Post','rockcelebrities.net':'Rock Celebrities','esquire.com':'Esquire','time.com':'Time','mtv.com':'MTV','sting.com':'Sting','stereophile.com':'Stereophile','musicradar.com':'MusicRadar','complex.com':'Complex','theringer.com':'The Ringer','blabbermouth.net':'Blabbermouth','classicfm.com':'Classic FM','officialcharts.com':'Official Charts'}
def name(u):
    h=urlparse(u).netloc.lower(); h=h[4:] if h.startswith('www.') else h
    for d in (h,'.'.join(h.split('.')[-2:]),'.'.join(h.split('.')[-3:])):
        if d in N: return N[d]
    return h
tot=0
for f in sorted(glob.glob('/tmp/f/work/*.json')):
    if '--all' not in sys.argv and not os.path.exists(f[:-5]+'.ok'): continue
    w=json.load(open(f)); src=[]; ix={}
    def row(e):
        u=e['u']
        if u not in ix: ix[u]=len(src); src.append([name(u),u])
        return [e['t'].strip(),ix[u]]
    d={'album':[row(e) for e in w.get('album',[])],'songs':{k:[row(e) for e in L] for k,L in sorted(w['songs'].items(),key=lambda x:int(x[0])) if L}}
    d={'src':src,**d}; n=len(d['album'])+sum(map(len,d['songs'].values())); tot+=n
    json.dump(d,open(f"{out}/{os.path.basename(f)}",'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
    print(os.path.basename(f)[:-5],n)
print('facts:',tot)
