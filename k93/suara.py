"""Isi daftar efek suara di project.json dari waktu kata, jadi tetap pas kalau potongan digeser. python3 suara.py"""
import json,re
P=json.load(open('project.json'));W=json.load(open('words.json'));C={};a=0
for c in P['clips']:C[c['id']]={**c,'at':a};a+=c['out']-c['in']
cl=lambda s:re.sub(r'[^\w]','',s.lower())
def di(i,k,n=1):
    c=C[i];L=[w['t'] for w in W if cl(w['w'])==k and c['in']-.06<=w['t']<c['out']];return round(c['at']+L[n-1]-c['in'],2)
S=lambda t,k,**q:{'t':round(max(0,t),2),'k':k,**q}
at=lambda i:C[i]['at'];ak=lambda i:C[i]['at']+C[i]['out']-C[i]['in']
sfx=[S(di('a','gap'),'boom',g=.15),S(di('a2','lulus'),'whoosh',g=.09),S(at('b')+.1,'whoosh',g=.12),*[S(di('b',k)+.03,'pop',g=.11) for k in('sering','aku','sampai','tahap')],S(di('b2','gak'),'hentak',g=.24),S(di('b2','gak')+.25,'whoosh',g=.1),S(di('d','kurang'),'pop',g=.08),S(di('d','kurang',2),'pop',g=.08),S(di('e','universitas'),'cahaya',g=.09),
S(di('f','not'),'rana',g=.2),S(di('f','not')+.03,'kilau',g=.12),S(di('f2','not'),'hentak',g=.17),S(di('f2','not')+.04,'kilau',g=.14),S(di('h','im'),'pop',g=.12),S(di('i','pressurenya'),'naik',g=.1,d=1.5),S(at('j')+.1,'whoosh',g=.12),S(di('j','columbia'),'boom',g=.13),S(di('j2','tempat'),'pop'),S(di('k','gajinya')-.1,'logam',g=.09),S(di('k','umr'),'hentak',g=.16),
S(di('l2','gaji'),'logam',g=.06),S(di('m','bukan'),'boom',g=.17),S(ak('m')+.3,'whoosh',g=.13),S(ak('m')+.95,'cahaya')]
P['audio']={'music':{'file':'audio/musik.wav','start':0,'keras':-24,'bas':-5},'lufs':-14,'sfx':sfx};json.dump(P,open('project.json','w'),indent=1,ensure_ascii=False)
