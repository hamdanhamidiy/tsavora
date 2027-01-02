"""Waktu perkiraan TANPA suara, supaya adegan bisa ditulis dan diperiksa sebelum merekam.  python3 taksir.py [naskah.json]  -> waktu.json
Kecepatannya kira-kira 2,75 kata per detik. Sesudah suara asli dibuat (suara.py), waktu.json ditimpa waktu sungguhan; karena bidikan terikat ke kata, adegannya ikut bergeser sendiri."""
import json,re,sys
from bentuk import pastikan
f=sys.argv[1] if len(sys.argv)>1 else 'naskah.json';N=pastikan(f);t=.1;K={};W=[];lalu=None
for k in N['kalimat']:
    tk=k.get('tokoh');t+=.12 if lalu not in(None,tk) else 0;lalu=tk;a=t
    for w in re.sub(r'\{([^|}]*)\|[^}]*\}',r'\1',k['teks']).split():
        d=.13+.043*len(re.sub(r'\W','',w));W.append({'t':round(t,3),'e':round(t+d,3),'w':w,'k':k['id']});t+=d+.02+(.2 if w[-1] in'.!?…' else .1 if w[-1]==',' else 0)
    K[k['id']]={'a':round(a,3),'b':round(t,3)};t+=k.get('jeda',.34 if k['teks'].rstrip().endswith('?') else .16)
t+=N.get('suara',{}).get('ekor',.3);kr=[0.0]*int(t*50+1)
for w in W:
    for i in range(int(w['t']*50),int(w['e']*50)):kr[i]=.75 if i%8<5 else .35
json.dump({'dur':round(t,3),'taksiran':True,'kalimat':K,'kata':W,'kerasFps':50,'keras':kr},open('waktu.json','w'));print(f'waktu.json perkiraan: {t:.1f} dtk, {len(W)} kata. Ganti dengan suara.py sebelum render.')
