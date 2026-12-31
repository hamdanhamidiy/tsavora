"""Garis waktu bersama untuk semua skrip. Dijalankan dari folder proyek."""
import json,re,os
P=json.load(open('project.json'))
CL=[];_t=0.
for c in P.get('clips',[]):
    at=c.get('at',_t);_t=at+c['out']-c['in'];CL.append({**c,'at':at,'end':_t})
DUR=max(P.get('dur') or 0,(CL[-1]['end']+P.get('tail',0)) if CL else 0)
bersih=lambda s:re.sub(r'[^\w]','',s.lower())
def kata():
    if not os.path.exists('words.json'):return []
    o=[]
    for k in json.load(open('words.json')):
        for i,c in enumerate(CL):   # sama dengan KATA di kit.tsx
            s=CL[i+1] if i+1<len(CL) else None
            if c['in']-.03<=k['t']<c['out'] and not(s and abs(s['in']-c['out'])<.03 and k['t']>=s['in']-.03):o.append((bersih(k['w']),c['at']+k['t']-c['in']))
    return sorted(o,key=lambda x:x[1])
def T(x):
    """angka -> detik; 'stres' / 'stres#2' / 'stres#2+0.1' -> waktu kata itu diucapkan"""
    if isinstance(x,(int,float)):return float(x)
    m=re.match(r'^(.+?)(?:#(\d+))?([+-]\d*\.?\d+)?$',x);w,n,d=m[1],int(m[2] or 1),float(m[3] or 0)
    q=[t for k,t in kata() if k==bersih(w)]
    if len(q)<n:raise SystemExit(f'Kata "{w}" ke-{n} tidak ada di words.json')
    return q[n-1]+d
