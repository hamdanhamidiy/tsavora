"""Isi daftar efek suara di project.json dari waktu kata, jadi tetap pas kalau potongan digeser. python3 suara.py"""
import json,re
P=json.load(open('project.json'));W=json.load(open('words.json'));C={};a=0
for c in P['clips']:C[c['id']]={**c,'at':a};a+=c['out']-c['in']
cl=lambda s:re.sub(r'[^\w]','',s.lower())
def di(i,k,n=1):
    c=C[i];L=[w['t'] for w in W if cl(w['w'])==k and c['in']-.06<=w['t']<c['out']];return round(c['at']+L[n-1]-c['in'],2)
S=lambda t,k,**q:{'t':round(max(0,t),2),'k':k,**q}
at=lambda i:C[i]['at'];ak=lambda i:C[i]['at']+C[i]['out']-C[i]['in']
sfx=[S(di('a2','salah'),'hentak',g=.15),S(di('b','hi')+.35,'rana',g=.1),S(di('b','administrasi'),'pop'),S(at('c2')+.05,'whoosh',g=.12),S(di('c2','masuk'),'pop'),*[S(at('d')+.35+q*.12,'klik',g=.12) for q in range(7)],S(di('d','ke8'),'boom',g=.15),S(di('d2','aku'),'whoosh',g=.09),S(at('e')+.1,'whoosh',g=.1),S(di('e','ke'),'whoosh',g=.11,pan=[.7,-.7]),S(di('e','sebelah')+.1,'cahaya',g=.12),S(di('g3','satu'),'pop',g=.09),S(di('g3','satu',2),'pop',g=.09),S(di('g4','malu'),'hentak',g=.15),
S(di('h2','berani'),'boom',g=.17),S(at('i')+.05,'whoosh',g=.1),*[S(di('i','mundur')+q*.14,'detak',g=.13) for q in range(8)],S(di('i','maju'),'naik',g=.11,d=1.1),*[S(di('i','maju')+q*.085,'detak',g=.15) for q in range(12)],S(di('j','kebentuk'),'kilau',g=.1),S(di('j2','belajar'),'kertas'),S(di('k','gak'),'pop'),S(ak('l2')+.35,'whoosh',g=.12),S(ak('l2')+.95,'lonceng',g=.11)]
P['audio']={'music':{'file':'audio/musik.wav','start':0,'keras':-24,'bas':-5},'lufs':-14,'sfx':sfx};json.dump(P,open('project.json','w'),indent=1,ensure_ascii=False)
