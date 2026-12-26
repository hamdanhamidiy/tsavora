"""Isi daftar efek suara di project.json dari waktu kata, jadi tetap pas kalau potongan digeser. python3 suara.py"""
import json,re
P=json.load(open('project.json'));W=json.load(open('words.json'));C={};a=0
for c in P['clips']:C[c['id']]={**c,'at':a};a+=c['out']-c['in']
cl=lambda s:re.sub(r'[^\w]','',s.lower())
def di(i,k,n=1):
    c=C[i];L=[w['t'] for w in W if cl(w['w'])==k and c['in']-.06<=w['t']<c['out']];return round(c['at']+L[n-1]-c['in'],2)
S=lambda t,k,**q:{'t':round(max(0,t),2),'k':k,**q}
at=lambda i:C[i]['at'];ak=lambda i:C[i]['at']+C[i]['out']-C[i]['in']
sfx=[S(.02,'cahaya',g=.09),S(di('a','mencoba'),'pop'),S(di('b2','sudah'),'pop',g=.08),S(at('b3')+.05,'whoosh',g=.12),S(di('b3','gak'),'hentak',g=.15),S(di('b3','sesuai')+.18,'hentak',g=.17),S(di('c2','pekerjaan'),'kilau',g=.1),S(at('d')+.1,'whoosh',g=.11),S(di('d','remote'),'pop'),*[S(di('e2','harus')+q*.22,'detak',g=.12) for q in range(5)],S(di('e2','5')+.16,'hentak',g=.18),
S(di('e3','ngonten'),'rana',g=.13),S(di('e4','ngurus'),'pop'),S(at('f'),'cahaya',g=.1),S(di('g','allah'),'lonceng',g=.1),S(at('h')+.05,'whoosh',g=.12),S(di('h','s1'),'pop',g=.12),S(di('h2','s2'),'pop',g=.12),S(di('h2','langsung'),'naik',g=.12,d=.8),S(at('i'),'whoosh',g=.12,pan=[.8,-.8]),S(di('j','no'),'boom',g=.16),S(at('k2')+.05,'whoosh',g=.1),S(di('k2','break'),'klik',g=.35),S(di('k2','break')+.02,'boom',g=.13),S(at('k3')-.1,'cahaya',g=.13),S(ak('k3')+.3,'whoosh',g=.1),S(ak('k3')+.8,'lonceng',g=.1)]
P['audio']={'music':{'file':'audio/musik.wav','start':0,'keras':-24,'bas':-5},'lufs':-14,'sfx':sfx};json.dump(P,open('project.json','w'),indent=1,ensure_ascii=False)
