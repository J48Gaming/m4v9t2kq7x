import json,sys
for d in json.load(open('/tmp/cds.json')):
    if d['id'] in sys.argv[1:]:
        print('\nCD id:',d['id'],'|',d['a'],'-',d['t'],d['y'])
        for i,t in enumerate(d['tr'],1): print(' ',i,t[0],f'({t[1]//60}:{t[1]%60:02d})')
