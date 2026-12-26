"""Isi daftar efek suara di project.json dari waktu kata, jadi tetap pas kalau potongan digeser. python3 suara.py"""
import json,re
P=json.load(open('project.json'));W=json.load(open('words.json'));C={};a=0
for c in P['clips']:C[c['id']]={**c,'at':a};a+=c['out']-c['in']
cl=lambda s:re.sub(r'[^\w-]','',s.lower())
def di(i,k,n=1):
    c=C[i];L=[w['t'] for w in W if cl(w['w'])==k and c['in']-.06<=w['t']<c['out']];return round(c['at']+L[n-1]-c['in'],2)
S=lambda t,k,**q:{'t':round(max(0,t),2),'k':k,**q}
at=lambda i:C[i]['at'];ak=lambda i:C[i]['at']+C[i]['out']-C[i]['in']
sfx=[S(di('q','terbesar'),'boom',g=.14),S(di('q','pemula'),'boom',g=.12),S(at('a')+.1,'whoosh'),*[S(di('a',k)+q*.075,'ketik',g=.09) for k,n in(('ketika',5),('saya',3),('menulis',5),('novel',4),('pertama',5),('kali',3),('2009',4)) for q in range(n)],*[S(di('a',k)-.1,'logam',g=.05) for k in('menulis','pertama','2009')],S(di('a','2009')+.35,'lonceng',g=.1),
S(di('b','naskah'),'kertas'),S(at('f')+.1,'whoosh'),S(di('f2','terbesar'),'boom',g=.18),S(di('h','jangan'),'hentak',g=.18),S(at('j')+.1,'whoosh',g=.1),S(di('j','kecil'),'pop'),
S(di('n','tetap'),'boom',g=.13),S(at('o')+.1,'whoosh',pan=[-.8,.8]),S(di('o','besar')+.1,'hentak',g=.16),S(di('p','alhamdulillah'),'kilau'),S(di('p3','diterima')+.1,'hentak',g=.24),S(di('p3','dan')+.05,'kertas'),S(di('r','from'),'boom',g=.15),S(di('t2','di'),'boom',g=.13),S(at('u')+.15,'hentak',g=.2),S(at('u')+.2,'whoosh',g=.14),S(at('v'),'kertas'),
S(ak('v')+.45,'whoosh',g=.14),S(ak('v')+.7,'cahaya'),S(ak('v')+1.05,'lonceng')]
P['audio']={'music':{'file':'audio/musik.wav','start':0,'keras':-24,'bas':-5},'lufs':-14,'sfx':sfx};json.dump(P,open('project.json','w'),indent=1,ensure_ascii=False)
