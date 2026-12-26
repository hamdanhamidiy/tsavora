"""Isi daftar efek suara di project.json dari waktu kata, jadi tetap pas kalau potongan digeser. python3 suara.py"""
import json,re
P=json.load(open('project.json'));W=json.load(open('words.json'));C={};a=0
for c in P['clips']:C[c['id']]={**c,'at':a};a+=c['out']-c['in']
cl=lambda s:re.sub(r'[^\w-]','',s.lower())
def di(i,k,n=1):
    c=C[i];L=[w['t'] for w in W if cl(w['w'])==k and c['in']-.06<=w['t']<c['out']];return round(c['at']+L[n-1]-c['in'],2)
S=lambda t,k,**q:{'t':round(max(0,t),2),'k':k,**q}
at=lambda i:C[i]['at'];ak=lambda i:C[i]['at']+C[i]['out']-C[i]['in']
sfx=[S(di('a','jaminan'),'boom',g=.13),S(di('a','berhasil')-.05,'whoosh',g=.12),S(at('c')+.1,'whoosh',pan=[-.6,.6]),S(at('c')+.3,'kertas'),S(di('c','d'),'hentak',g=.15),S(di('c','c'),'hentak',g=.15),S(di('d2','sendiri'),'boom',g=.13),
S(at('m1')+.1,'whoosh',pan=[.8,-.8]),S(di('m1','pertama'),'pop'),S(di('m1','man'),'kertas'),S(di('m2','yang'),'pop'),S(di('m2','man'),'kertas'),S(di('m3','beruntung'),'kilau',g=.1),
S(di('f','usaha'),'pop'),S(di('f','hasil'),'pop'),S(di('g','split')+.12,'hentak',g=.24),S(di('g','langsung'),'kilau'),S(di('g2','puluhan')+.3,'naik',g=.13),S(at('g3')+.1,'whoosh',g=.12,d=.9),S(di('h','sabar'),'boom',g=.18),
S(at('k')+.1,'whoosh',pan=[-.6,.6]),S(at('k')+.1,'pop'),S(at('l'),'cahaya'),S(di('l3','ujung')+.1,'boom',g=.15),S(di('n','gak'),'kertas'),S(di('o','lethal'),'boom',g=.16),
S(at('p1')+.1,'whoosh',pan=[-.8,.2]),S(di('p2','kesabaran'),'whoosh',g=.12,pan=[.8,-.2]),S(di('p2','konsistensi'),'whoosh',g=.12,pan=[-.8,.2]),S(at('q1'),'kertas'),S(at('q2'),'kertas'),S(ak('q2')+.45,'whoosh',g=.14),S(ak('q2')+.75,'kertas'),S(ak('q2')+1.05,'lonceng')]
P['audio']={'music':{'file':'audio/musik.wav','start':0,'keras':-24,'bas':-5},'lufs':-14,'sfx':sfx};json.dump(P,open('project.json','w'),indent=1,ensure_ascii=False)
