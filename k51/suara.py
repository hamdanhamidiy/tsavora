"""Isi daftar efek suara di project.json dari waktu kata, jadi tetap pas kalau potongan digeser. python3 suara.py"""
import json,re
P=json.load(open('project.json'));W=json.load(open('words.json'));C={};a=0
for c in P['clips']:C[c['id']]={**c,'at':a};a+=c['out']-c['in']
cl=lambda s:re.sub(r'[^\w-]','',s.lower())
def di(i,k,n=1):
    c=C[i];L=[w['t'] for w in W if cl(w['w'])==k and c['in']-.06<=w['t']<c['out']];return round(c['at']+L[n-1]-c['in'],2)
S=lambda t,k,**q:{'t':round(max(0,t),2),'k':k,**q}
at=lambda i:C[i]['at'];ak=lambda i:C[i]['at']+C[i]['out']-C[i]['in']
sfx=[S(at('a1'),'boom',g=.12),S(at('a3')+.35,'naik',g=.12),S(at('a3')+.4,'cahaya'),S(at('b')+.05,'boom',g=.12),S(at('d')+.1,'kertas',g=.12),S(at('e'),'whoosh',g=.12),S(at('g'),'kertas'),S(di('h','bisa'),'hentak',g=.24),S(di('h','bisa'),'pop'),
S(at('j'),'whoosh',g=.11),S(at('l'),'kilau',g=.1),S(at('m')+.35,'whoosh',g=.13),S(di('m','gak'),'boom',g=.15),S(at('n'),'kertas',g=.1),S(ak('o')+.35,'whoosh',g=.14),S(ak('o')+.6,'cahaya'),S(ak('o')+.9,'lonceng')]
P['audio']={'music':{'file':'audio/musik.wav','start':0,'keras':-23,'bas':-5},'lufs':-14,'sfx':sfx};json.dump(P,open('project.json','w'),indent=1,ensure_ascii=False)
