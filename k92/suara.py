"""Isi daftar efek suara di project.json dari waktu kata, jadi tetap pas kalau potongan digeser. python3 suara.py"""
import json,re
P=json.load(open('project.json'));W=json.load(open('words.json'));C={};a=0
for c in P['clips']:C[c['id']]={**c,'at':a};a+=c['out']-c['in']
cl=lambda s:re.sub(r'[^\w]','',s.lower())
def di(i,k,n=1):
    c=C[i];L=[w['t'] for w in W if cl(w['w'])==k and c['in']-.06<=w['t']<c['out']];return round(c['at']+L[n-1]-c['in'],2)
S=lambda t,k,**q:{'t':round(max(0,t),2),'k':k,**q}
at=lambda i:C[i]['at'];ak=lambda i:C[i]['at']+C[i]['out']-C[i]['in']
sfx=[S(di('a','hard'),'boom',g=.13),S(di('a','nowadays'),'kertas',g=.1),S(di('b','amerika'),'pop'),S(at('b2')+.1,'whoosh'),S(di('b2','susah')-.3,'kertas'),S(di('c','butuh'),'kertas',g=.1),S(di('c2','ngelamar'),'pop'),S(at('d')+.05,'whoosh',g=.12),S(di('d2','kayak'),'pop'),S(di('d3','indomaret')+.02,'hentak',g=.15),
S(at('e')+.02,'glitch',g=.07),*[S(di('e',k)+q*.05,'ketik',g=.09) for k in('dia','daftar','kasir','trader') for q in range(4)],S(di('e','kasir')+.2,'lonceng',g=.09),S(di('e2','gak'),'boom',g=.15),S(at('f2')+.05,'whoosh',g=.12),S(di('f2','degree'),'kilau',g=.08),S(at('g2')+.1,'whoosh'),*[S(di('g2','columbia')+.15+q*.13,'kertas',g=.08,pan=(-.4 if q%2 else .4)) for q in range(6)],S(di('g2','dari'),'hentak',g=.15),
S(di('h','daftar'),'kertas'),S(di('h','diterima'),'hentak',g=.2),S(di('h','diterima')+.18,'lonceng',g=.12),S(di('j2','lagi'),'pop'),S(ak('j2')+.25,'whoosh',g=.14),S(ak('j2')+1.0,'logam',g=.08),S(ak('j2')+1.2,'lonceng',g=.12)]
P['audio']={'music':{'file':'audio/musik.wav','start':0,'keras':-23,'bas':-12},'lufs':-14,'sfx':sfx};json.dump(P,open('project.json','w'),indent=1,ensure_ascii=False)
