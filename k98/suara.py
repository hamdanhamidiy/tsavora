"""Isi daftar efek suara di project.json dari waktu kata, jadi tetap pas kalau potongan digeser. python3 suara.py"""
import json,re
P=json.load(open('project.json'));W=json.load(open('words.json'));C={};a=0
for c in P['clips']:C[c['id']]={**c,'at':a};a+=c['out']-c['in']
cl=lambda s:re.sub(r'[^\w]','',s.lower())
def di(i,k,n=1):
    c=C[i];L=[w['t'] for w in W if cl(w['w'])==k and c['in']-.06<=w['t']<c['out']];return round(c['at']+L[n-1]-c['in'],2)
S=lambda t,k,**q:{'t':round(max(0,t),2),'k':k,**q}
at=lambda i:C[i]['at'];ak=lambda i:C[i]['at']+C[i]['out']-C[i]['in']
sfx=[S(.04,'cahaya',g=.09),S(di('a','one'),'whoosh',g=.1),S(di('a','shot'),'hentak',g=.2),S(at('b')+.02,'glitch',g=.07),*[S(di('b2','satu')+q*.17,'pop',g=.08) for q in range(4)],S(di('d','lain'),'boom',g=.14),S(at('e')+.1,'whoosh',g=.11),*[S(di('e','aku')+(di('e','8')-di('e','aku'))*q/7,'pop',g=.1+.01*q,pan=(.4 if q%2 else -.4)) for q in range(8)],S(di('e','8'),'boom',g=.15),*[S(di('e2','expertise')-.05+q*.09,'klik',g=.12) for q in range(8)],
S(di('f','hubungan'),'whoosh',g=.09),S(di('f2','hak'),'pop'),S(at('g4')+.05,'whoosh',g=.12),S(at('g4')+.35,'kertas',g=.1),S(di('g4','orang'),'kilau',g=.13),S(di('h','pewawancara'),'pop'),S(di('h','pewawancara')+.15,'pop'),S(di('i','gagal'),'boom',g=.16),S(ak('j')+.35,'whoosh',g=.12),S(ak('j')+.9,'lonceng',g=.11)]
P['audio']={'music':{'file':'audio/musik.wav','start':0,'keras':-23,'bas':-12},'lufs':-14,'sfx':sfx};json.dump(P,open('project.json','w'),indent=1,ensure_ascii=False)
