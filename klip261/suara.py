"""Isi daftar efek suara di project.json dari waktu kata, jadi tetap pas kalau potongan digeser. python3 suara.py"""
import json,re
P=json.load(open('project.json'));W=json.load(open('words.json'));C={};a=0
for c in P['clips']:C[c['id']]={**c,'at':a};a+=c['out']-c['in']
cl=lambda s:re.sub(r'[^\w-]','',s.lower())
def di(i,k,n=1):
    c=C[i];L=[w['t'] for w in W if cl(w['w'])==k and c['in']-.06<=w['t']<c['out']];return round(c['at']+L[n-1]-c['in'],2)
S=lambda t,k,**q:{'t':round(max(0,t),2),'k':k,**q}
at=lambda i:C[i]['at'];ak=lambda i:C[i]['at']+C[i]['out']-C[i]['in']
sfx=[S(di('q','besar'),'boom',g=.17),S(at('k2')+.1,'whoosh',pan=[-.6,.6]),S(at('k2')+.3,'kertas'),S(di('k3','didik'),'pop'),S(di('k3','besar'),'boom',g=.15),
S(di('s','mungkin'),'whoosh',g=.1),S(di('s','orang',2),'kertas'),S(di('b1','bukan'),'boom',g=.12),
S(di('b1','dia')+.34,'boom',g=.24),S(di('b2','kekayaan')+.15,'kertas',g=.13),S(di('b3','kekuasaan')+.34,'boom',g=.26),S(di('t','tapi')+.45,'whoosh',g=.24,d=.7),S(di('t','tapi')+.72,'hentak',g=.24),S(di('t','mau'),'pop'),
S(at('p1')+.05,'kertas'),S(di('p1','sebuah'),'pop'),S(at('p2')-.02,'whoosh',pan=[-.8,.8]),S(di('p2','sebuah'),'pop'),S(at('p3')-.02,'whoosh',pan=[-.8,.8]),S(di('p3','gang-gang'),'pop'),
S(di('h1','mengajarkan')+.2,'whoosh',pan=[.8,-.8]),S(di('h1','satu')+.02,'kertas',g=.12),S(di('h2','dua')+.02,'kertas',g=.12),S(di('h2','dua')+.55,'klik',g=.12),S(di('h2','dengan')+.2,'rana'),S(di('h2','ikhlas'),'kilau'),
S(di('d','tiba-tiba')+.35,'whoosh',g=.17),S(di('d','berubah'),'kilau'),S(at('m2')+.15,'whoosh',pan=[-.8,.2]),S(di('m2','dia'),'kertas'),
S(di('l2','landasan')+.15,'whoosh',g=.1),S(di('l3','transaksi'),'hentak',g=.2),S(di('i','ikhlas'),'kilau'),
S(di('j1','gak')+.1,'kertas',g=.12),S(di('j2','transaction')+.25,'whoosh',g=.2,pan=[0,-.8]),S(at('a2')-.05,'naik',g=.11),S(di('a2','di'),'boom',g=.15),S(di('a2','di')+.1,'cahaya'),
S(di('e','ikhlas'),'boom',g=.15),S(ak('e')+.5+.2,'whoosh',g=.13),S(ak('e')+.5+.7,'kertas'),S(ak('e')+.5+.95,'lonceng')]
P['audio']={'music':{'file':'audio/musik.wav','start':0,'keras':-22,'bas':-5},'lufs':-14,'sfx':sfx};json.dump(P,open('project.json','w'),indent=1,ensure_ascii=False)
