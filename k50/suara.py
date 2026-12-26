"""Isi daftar efek suara di project.json dari waktu kata, jadi tetap pas kalau potongan digeser. python3 suara.py"""
import json,re
P=json.load(open('project.json'));W=json.load(open('words.json'));C={};a=0
for c in P['clips']:C[c['id']]={**c,'at':a};a+=c['out']-c['in']
cl=lambda s:re.sub(r'[^\w-]','',s.lower())
def di(i,k,n=1):
    c=C[i];L=[w['t'] for w in W if cl(w['w'])==k and c['in']-.06<=w['t']<c['out']];return round(c['at']+L[n-1]-c['in'],2)
S=lambda t,k,**q:{'t':round(max(0,t),2),'k':k,**q}
at=lambda i:C[i]['at'];ak=lambda i:C[i]['at']+C[i]['out']-C[i]['in']
sfx=[S(at('b'),'boom',g=.12),
*[S(at(i)+.02,'whoosh',g=.13,pan=[.7,-.7]) for i in('c1','c2','c3','c5')],S(at('c2'),'kertas'),S(at('c5')+.1,'kertas'),S(at('d'),'whoosh',g=.12),*[S(at('d')+q*.42,'detak',g=.1) for q in range(7)],S(di('d','clock'),'boom',g=.14),
S(at('f'),'kertas'),*[S(at('f')+.25+q*.12,'ketik',g=.07) for q in range(6)],S(di('f2','digaji'),'hentak',g=.2),S(at('g2'),'kertas'),S(di('g2','ilmu'),'pop'),S(di('g2','perhatian'),'kertas'),
S(at('h1')+.05,'cahaya'),S(di('h2','mengajar'),'boom',g=.14),S(at('i2'),'kertas'),S(di('i2','semua'),'pop'),
S(at('k1'),'whoosh',g=.12),S(ak('l2')+.35,'whoosh',g=.14),S(ak('l2')+.75,'kertas'),S(ak('l2')+1.0,'lonceng')]
P['audio']={'music':{'file':'audio/musik.wav','start':0,'keras':-23.5,'bas':-5},'lufs':-14,'sfx':sfx};json.dump(P,open('project.json','w'),indent=1,ensure_ascii=False)
