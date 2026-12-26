"""Isi daftar efek suara di project.json dari waktu kata, jadi tetap pas kalau potongan digeser. python3 suara.py"""
import json,re
P=json.load(open('project.json'));W=json.load(open('words.json'));C={};a=0
for c in P['clips']:C[c['id']]={**c,'at':a};a+=c['out']-c['in']
cl=lambda s:re.sub(r'[^\w]','',s.lower())
def di(i,k,n=1):
    c=C[i];L=[w['t'] for w in W if cl(w['w'])==k and c['in']-.06<=w['t']<c['out']];return round(c['at']+L[n-1]-c['in'],2)
S=lambda t,k,**q:{'t':round(max(0,t),2),'k':k,**q}
at=lambda i:C[i]['at'];ak=lambda i:C[i]['at']+C[i]['out']-C[i]['in']
sfx=[S(.03,'boom',g=.13),S(at('b')+.05,'whoosh',g=.09),*[S(di('b',k)+q*.05,'klik',g=.1) for k in('terima','nasib') for q in range(6)],S(at('c2')+.05,'whoosh',g=.12),S(di('c2','juangku'),'hentak',g=.2),S(di('d1','oke'),'pop'),S(at('d2')+.1,'whoosh',g=.1),S(di('d2','gak')+.02,'hentak',g=.24),S(di('d2','gak')+.04,'logam',g=.12),S(di('d3','udahlah'),'pop',g=.1),S(di('d4','gak'),'boom',g=.14),S(di('e','cara'),'pop'),S(at('e1')+.1,'whoosh',g=.13,pan=[-.8,.8]),S(di('e1','jepang'),'kilau',g=.12),S(di('f','gak'),'boom',g=.13),
S(at('g3')+.05,'whoosh',g=.12),S(di('g3','ini'),'kertas'),S(at('h'),'whoosh',g=.17,d=1.2),S(di('h2','fully'),'kilau',g=.11),*[S(di('i','bisa')-.05+q*.045,'klik',g=.14) for q in range(6)],*[S(di('i','diubah')-.05+q*.045,'klik',g=.16) for q in range(8)],S(di('i','diubah')+.2,'boom',g=.2),S(di('j','usaha'),'pop'),S(ak('j2')+.35,'whoosh',g=.13),*[S(ak('j2')+.6+q*.07,'klik',g=.12) for q in range(10)],S(ak('j2')+1.35,'boom',g=.14)]
P['audio']={'music':{'file':'audio/musik.wav','start':0,'keras':-23,'bas':-12},'lufs':-14,'sfx':sfx};json.dump(P,open('project.json','w'),indent=1,ensure_ascii=False)
