"""Isi daftar efek suara di project.json dari waktu kata, jadi tetap pas kalau potongan digeser. python3 suara.py"""
import json,re
P=json.load(open('project.json'));W=json.load(open('words.json'));C={};a=0
for c in P['clips']:C[c['id']]={**c,'at':a};a+=c['out']-c['in']
cl=lambda s:re.sub(r'[^\w]','',s.lower())
def di(i,k,n=1):
    c=C[i];L=[w['t'] for w in W if cl(w['w'])==k and c['in']-.06<=w['t']<c['out']];return round(c['at']+L[n-1]-c['in'],2)
S=lambda t,k,**q:{'t':round(max(0,t),2),'k':k,**q}
at=lambda i:C[i]['at'];ak=lambda i:C[i]['at']+C[i]['out']-C[i]['in']
sfx=[S(di('a','penasaran'),'pop'),S(at('b2')+.05,'whoosh',g=.12),S(di('b2','ranking'),'pop',g=.13),S(di('b3','dari')-.25,'whoosh',g=.16),S(di('b3','dari')+.14,'hentak',g=.22),S(di('c','struggling'),'boom',g=.13),S(di('n','aku'),'kertas',g=.1),S(di('e2','ipa'),'boom',g=.13),S(di('f','terbebani'),'hentak',g=.15),S(at('f2')+.1,'whoosh',g=.11),S(di('f2','fisika'),'logam',g=.1),*[S(di('f2','fisika')+.25+q*.5,'klik',g=.13) for q in range(3)],S(di('f2','kimia'),'pop',g=.13),S(di('f2','biologi'),'pop',g=.13),
S(di('g','sendiri'),'kilau',g=.1),S(at('g2')+.05,'whoosh',g=.12),S(di('g2','internasional'),'cahaya',g=.1),S(di('h','cari'),'kertas'),S(di('i','makin'),'pop'),S(di('j2','4'),'boom',g=.15),S(di('j2','4')+.05,'kilau',g=.12),S(at('j3')+.05,'whoosh',g=.1),S(di('j3','akhirnya'),'naik',g=.13,d=1),S(di('j3','terbaik'),'hentak',g=.15),S(di('j3','terbaik')+.05,'lonceng',g=.15),S(di('k','passion'),'pop'),S(ak('k2')+.35,'whoosh',g=.12),S(ak('k2')+.95,'lonceng',g=.12)]
P['audio']={'music':{'file':'audio/musik.wav','start':0,'keras':-24,'bas':-5},'lufs':-14,'sfx':sfx};json.dump(P,open('project.json','w'),indent=1,ensure_ascii=False)
