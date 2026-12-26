cd /home/claude/m4v9t2kq7x && python3 /tmp/s/apply.py && python3 - <<'P'
s=open('/home/claude/m4v9t2kq7x/index.html').read()
for k in("propsjs","seasonjs"):
    a=s.index('<script id="%s">'%k)+len('<script id="%s">'%k); open('/tmp/s/%s.js'%k,'w').write(s[a:s.index('</script>',a)])
P
node --check /tmp/s/propsjs.js && node --check /tmp/s/seasonjs.js && node --check /home/claude/m4v9t2kq7x/scenes.js && for f in /home/claude/m4v9t2kq7x/scenes/*.js; do node --check $f || exit 1; done && node -e 'global.Path2D=class{};const s=require("fs").readFileSync("/tmp/s/propsjs.js","utf8");const P=new Function(s+";return [P,PSIZE]")();const a=Object.keys(P[0]),b=Object.keys(P[1]);console.log(a.length,b.length,"missing",b.filter(k=>!P[0][k]),"extra",a.filter(k=>!P[1][k]),"sky",a.filter(k=>P[0][k].sky).join(" "))'
