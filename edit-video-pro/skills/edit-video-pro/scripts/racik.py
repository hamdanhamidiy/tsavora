"""Racik tampilan yang berbeda untuk tiap video: warna dari footage, kertas, bentuk, huruf, transisi, susunan.
python3 racik.py mentah.mp4 [--suasana hangat|tegas|tenang|ceria|gelap] [--simpan]   -> cetak resep; --simpan menulis ke project.json dan riwayat
Riwayat dibaca dari riwayat-gaya.json di folder proyek dan sampai 3 folder di atasnya. Resep yang mirip 5 video terakhir tidak dipilih."""
import sys,json,os,re,hashlib,subprocess as sp,random,colorsys,numpy as np
A=sys.argv[1:];src=next((x for x in A if os.path.exists(x) and not x.startswith('--')),None);su=A[A.index('--suasana')+1] if '--suasana' in A else None;HR='riwayat-gaya.json'
jalur=[os.path.join(*(['..']*i),HR) if i else HR for i in range(4)];H=[]
awal=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','references','riwayat-awal.json')
for j in [awal]+jalur:
    if os.path.exists(j):H+=[x for x in json.load(open(j)) if x not in H]
H=H[-5:]
nama=os.path.basename(src) if src else os.getcwd();ukur=os.path.getsize(src) if src else 0;H=[x for x in H if x.get('sumber')!=nama];R=random.Random(int(hashlib.md5(f'{nama}{ukur}'.encode()).hexdigest(),16))
# ---- warna paling khas di footage (bukan kulit, bukan abu)
def warna():
    if not src:return []
    d=float(sp.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src],capture_output=True,text=True).stdout or 1);px=[]
    for i in range(14):
        b=sp.run(['ffmpeg','-v','error','-ss',f'{d*(i+.5)/14:.2f}','-i',src,'-frames:v','1','-vf','scale=96:54','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
        if len(b)==96*54*3:px.append(np.frombuffer(b,np.uint8).reshape(-1,3))
    if not px:return []
    import cv2;p=np.vstack(px);h=cv2.cvtColor(p[None],cv2.COLOR_RGB2HSV)[0].astype(int);ok=(h[:,1]>95)&(h[:,2]>60);kulit=(h[:,0]<=16)&(h[:,1]<190);k=h[ok&~kulit]
    if len(k)<40:return []
    c=np.bincount(k[:,0]//6,weights=(k[:,1]/255.)**2,minlength=30);return [int(x)*12+6 for x in np.argsort(-c)[:3] if c[x]>c.max()*.12]
def hx(h,s,l):r,g,b=colorsys.hls_to_rgb((h%360)/360,l,s);return '#%02X%02X%02X'%tuple(round(v*255) for v in(r,g,b))
W=warna();dasar={'hangat':[18,32,350],'tegas':[354,220,45],'tenang':[190,155,215],'ceria':[330,48,265],'gelap':[285,355,205]}.get(su,[12,45,95,150,190,222,268,330]);jauh=lambda a,b:min(abs(a-b),360-abs(a-b));lama=[x['hue'] for x in H]
calon=W+R.sample(dasar,len(dasar));hue=next((h for h in calon if all(jauh(h,q)>=32 for q in lama[-3:])),max(calon,key=lambda h:min([jauh(h,q) for q in lama] or [0])))
a2=(hue+R.choice([150,180,210,120]))%360
def pilih(k,op,n=3):
    baru=[o for o in op if o not in [x.get(k) for x in H[-n:]]] or op;return R.choice(baru)
kertas=pilih('kertas',{'gelap':['gelap','koran','warna'],'ceria':['warna','titik','kotak','krem','kraft'],'tenang':['kotak','krem','warna','titik','koran']}.get(su,['krem','gelap','kraft','kotak','koran','warna','titik']))
L=lambda h:.42 if 40<=h<=200 else .5
utama=hx(hue,.82,L(hue)+.05 if kertas!='kraft' else .38);aksen=hx(a2,.95,.62 if not 215<=a2<=285 else .74)
WATAK=[['editorial','selotip','tumpuk','garis'],['serif','stabilo','tumpuk','lingkar'],['timbul','pita','tumpuk','selotip'],['neon','editorial','stabilo','garis'],['pita','serif','selotip','tumpuk'],['stabilo','timbul','lingkar','editorial'],['garis','neon','tumpuk','pita'],['lingkar','selotip','editorial','timbul']]   # empat gaya teks per video (naskah.tsx)
r={'sumber':nama,'hue':hue,'warna_dari':'footage' if hue in W else 'suasana','kertas':kertas,'bentuk':pilih('bentuk',['kotak','lingkaran','sobek','lengkung','belah','garis','kuas']),
 'huruf':pilih('huruf',['bawaan','archivo playfair-display','bricolage-grotesque instrument-serif','space-grotesk fraunces','sora lora','outfit cormorant-garamond','familjen-grotesk newsreader','unbounded cormorant-garamond']),
 'transisi':pilih('transisi',['naik + kiri','naik + kanan + sapu sekali','buka + kiri','turun + kiri + buka sekali','sapu + naik','raster + kiri + buka sekali']),
 'pembuka':pilih('pembuka',['wajah dekat lalu kamera mundur halus','kolase penuh dengan pembicaranya di dalam','kartu foto berjatuhan lalu wajah','kata raksasa di belakang kepala','satu potongan foto besar + satu kata']),
 'susunan':pilih('susunan',['kolase utama, 2 kartu di belakang orang, 1 meja','kartu di belakang orang utama, 2 kolase','Bingkai dan KartuMiring berfoto utama, 1 kolase','kolase + potongan foto mengitari orang','meja di awal sebagai peta cerita, lalu kolase per gagasan','kolase utama, 1 adegan penjelas (./ilustrasi), foto di samping kepala','2 adegan penjelas (./ilustrasi), 1 kolase, 1 FotoPenuh']),
 'kolase':(lambda awal:[awal]+R.sample([x for x in ['poster','sudut','belah','tumpuk'] if x!=awal],3)+['penuh'])(R.choice([x for x in ['poster','sudut','belah','tumpuk'] if x not in [(y.get('kolase') or [None])[0] for y in H[-2:]]])),
 'penutup':pilih('penutup',['potongan foto kunci + selotip','Bingkai mengecil','kartu Penutup cahaya','meja dilihat dari jauh','wajah pembicara jadi kolase']),
 'teks':pilih('teks',WATAK),
 'tema':{'gelap':hx(hue,.32,.065),'terang':'#FFF9F2','aksen':aksen,'bahaya':utama,'aman':'#3DBE7B'}}
_l=[x for x in re.findall(r'\w+',r['transisi']) if x in('naik','turun','kiri','kanan','sapu','raster')];r['lewat']=_l+R.sample([x for x in('naik','turun','kiri','kanan','sapu','raster') if x not in _l],2)
print(json.dumps(r,indent=1,ensure_ascii=False));print('dihindari dari riwayat:',[(x['sumber'],x['kertas'],x['bentuk']) for x in H] or 'belum ada riwayat')
if '--simpan' in A:
    p=json.load(open('project.json'));p['tema']=r['tema'];p['gaya']={k:r[k] for k in('kertas','bentuk')};p['resep']={**{k:r[k] for k in('teks','lewat','pembuka','kolase')},'benih':R.randrange(1<<30)};json.dump(p,open('project.json','w'),indent=1,ensure_ascii=False)
    t=next((j for j in jalur[::-1] if os.path.exists(j)),'../'+HR);L_=json.load(open(t)) if os.path.exists(t) else [];L_=[x for x in L_ if x['sumber']!=nama]+[{k:v for k,v in r.items() if k not in('tema','warna_dari')}];json.dump(L_,open(t,'w'),indent=1,ensure_ascii=False);print('tersimpan: project.json,',t)
    if r['huruf']!='bawaan':print('jalankan: python3 $S/scripts/huruf.py',r['huruf'])
