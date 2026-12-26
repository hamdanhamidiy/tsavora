"""Isi daftar efek suara di project.json dari waktu kata, jadi tetap pas kalau potongan digeser. python3 suara.py"""
import json,re
P=json.load(open('project.json'));W=json.load(open('words.json'));C={};a=0
for c in P['clips']:C[c['id']]={**c,'at':a};a+=c['out']-c['in']
cl=lambda s:re.sub(r'[^\w-]','',s.lower())
def di(i,k,n=1):
    c=C[i];L=[w['t'] for w in W if cl(w['w'])==k and c['in']-.06<=w['t']<c['out']];return round(c['at']+L[n-1]-c['in'],2)
S=lambda t,k,**q:{'t':round(max(0,t),2),'k':k,**q}
at=lambda i:C[i]['at'];ak=lambda i:C[i]['at']+C[i]['out']-C[i]['in']
sfx=[S(di('a','menulis'),'boom',g=.14),S(di('b','dikubur'),'boom',g=.11),S(at('c')+.1,'whoosh'),S(at('c')+.3,'boom',g=.12),*[S(di('d','tulisan')+.1+q*.3,'kertas',g=.1) for q in range(6)],S(di('d','hidup'),'kilau'),
S(at('e2')+.12,'whoosh'),S(at('e2')+.3,'kertas'),S(di('f','nyeberang')+.05,'whoosh',g=.13),S(di('f','selat'),'ombak',g=.09),S(at('g'),'whoosh',g=.11),S(di('h','sevilla')-.1,'whoosh',g=.11),S(di('h','tarifa'),'pop'),S(di('i','ada')+.1,'whoosh',g=.13,d=.7),S(di('i','sampai')+.1,'whoosh',g=.12,d=.6),S(di('i','cordoba'),'pop'),
S(at('j')+.1,'whoosh',g=.11),S(di('m','foto-foto'),'rana'),S(di('m','foto-foto')+.24,'rana'),S(at('n')+.1,'kertas'),S(di('o','batu'),'hentak',g=.24),S(di('p','patung')-.33,'rana',g=.12),S(di('p','patung'),'boom',g=.15),
S(di('q','penulis'),'boom',g=.13),S(at('r'),'cahaya'),S(di('s','ibnu'),'boom',g=.15),S(di('s','atau'),'kertas'),S(at('t'),'glitch',g=.08),S(di('t','bidayatul'),'kilau',g=.1),S(at('u1')+.15,'kilau',g=.1),S(di('u2','terbang')+.2,'naik',g=.12),S(di('v','investasi'),'boom',g=.12),S(di('w','menulis'),'boom',g=.13),
S(ak('w')+.45,'whoosh',g=.14),S(ak('w')+.75,'kertas'),S(ak('w')+1.05,'lonceng')]
P['audio']={'music':{'file':'audio/musik.wav','start':0,'keras':-24,'bas':-5},'lufs':-14,'sfx':sfx};json.dump(P,open('project.json','w'),indent=1,ensure_ascii=False)
