import sys,re,os
src=open('/tmp/s/quiz.py').read()
head=src[:src.index("    p=ctx(b,dev=OPEN-6)")].replace("U='http","ME=D.datetime.fromisoformat(json.load(open(R+'quiz.json'))['me']).timestamp();CUT=D.datetime(2026,12,31,21,tzinfo=D.timezone.utc).timestamp()\nU='http").replace("quiz.html'","quiz.html?me'").replace("{'open':","{'me':D.datetime.fromtimestamp(ME,D.timezone.utc).isoformat(),'open':").replace('8123','8124')
body=open('/tmp/s/quizme_body.py').read()
exec(compile(head+body,'me','exec'))
