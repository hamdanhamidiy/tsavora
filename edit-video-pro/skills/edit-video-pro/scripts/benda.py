"""Benda cetak: 185 benda bawaan (hp, otak, uang, jam, pintu, ...) yang dijadikan potongan majalah hitam putih berbintik. Tanpa internet.
Cadangan kalau foto asli belum ada; foto asli dari Pexels atau user tetap lebih bagus (references/foto-asli.md).
  python3 benda.py                     daftar semua benda
  python3 benda.py --cari "kata kata"  benda yang cocok dengan kata itu
  python3 benda.py hp otak --warna "#E8357F"   -> media/gambar/benda-hp.webp ...
Di rencana.json cukup tulis "foto": ["benda:hp"]; dibuat otomatis."""
import sys,os,re,json
# satu berkas gabungan, bukan zip: unggahan plugin Claude menolak zip di dalam zip. Baris pertama: {nama: [letak, panjang]}
BIN=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets','benda.bin')
_K=None
def tabel():
    global _K
    if _K is None:_K=[(l.split('|')[0],l.strip().split('|')[1].split()) for l in open(BIN[:-3]+'txt') if '|' in l]
    return _K
bersih=lambda s:re.sub(r'[^\w]','',s.lower())
def dasar(w):
    """bentuk-bentuk dasar yang mungkin dari sebuah kata berimbuhan: 'dipikirkan' -> pikir"""
    w=bersih(w);B={w}
    for a in('nya','lah','kah','ku','mu'):
        if w.endswith(a) and len(w)-len(a)>=3:B.add(w[:-len(a)])
    for x in list(B):
        for a in('kan','an','i','in'):
            if x.endswith(a) and len(x)-len(a)>=4:B.add(x[:-len(a)])
    for x in list(B):
        for a in('meng','peng','mem','pem','men','pen','ber','ter','di','me','ke','se','nge','ng'):
            if x.startswith(a) and len(x)-len(a)>=4:B.add(x[len(a):])
    return B
def cocok(w):
    """nama benda untuk satu kata, atau None"""
    t=bersih(w)
    if len(t)<2:return None
    for n,k in tabel():
        if t in map(bersih,k):return n
    D=dasar(t)-{t}
    for n,k in tabel():
        if any(len(x)>=4 and bersih(x) in D for x in k):return n
def ada(n):return any(n==x for x,_ in tabel())
def ambil(f):
    with open(BIN,'rb') as b:
        D=json.loads(b.readline());l,p=D[f];b.seek(l,1);return b.read(p)
def buat(n,warna=None,tujuan='media/gambar',paksa=False):
    import cv2,numpy as np
    o=f'{tujuan}/benda-{n}.webp'
    if os.path.exists(o) and not paksa:return o
    if not ada(n):raise SystemExit(f'Benda "{n}" tidak ada. Cari: python3 benda.py --cari "{n}"')
    im=cv2.imdecode(np.frombuffer(ambil(n+'.webp'),'u1'),-1);Z=900;T=46
    im=cv2.resize(im,(Z,Z),interpolation=cv2.INTER_CUBIC);a=cv2.GaussianBlur(im[...,3],(0,0),2.2).astype('f4')/255;a=np.clip((a-.5)*7+.5,0,1)
    g=cv2.cvtColor(im[...,:3],cv2.COLOR_BGR2GRAY);p=g[a>.5];lo,hi=np.percentile(p,[2,98]);g=np.clip((g.astype('f4')-lo)/max(30,hi-lo),0,1)*.84+.08
    g=cv2.createCLAHE(1.6,(4,4)).apply((g*255).astype('u1')).astype('f4')/255;g=np.clip(g+(g-cv2.GaussianBlur(g,(0,0),9))*.7,0,1)
    # bintik cetak 45 derajat: gambar kecil yang dibesarkan jadi terlihat seperti potongan majalah, bukan buram
    y,x=np.mgrid[0:Z,0:Z].astype('f4');u,v=(x+y)*.7071,(x-y)*.7071;q=11;r=(np.cos(u*2*np.pi/q)+np.cos(v*2*np.pi/q))/4+.5;s=np.clip((g-r)*3.4+.5,0,1);g=np.clip(g*.66+s*.34,0,1)
    g=np.pad(g,T,constant_values=1);a=np.pad(a,T);R=15
    el=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1));luar=cv2.GaussianBlur(cv2.dilate(a,el(R)),(0,0),1.3);w=np.array([252,252,250],'f4')[None,None,::-1]
    if warna:c=warna.lstrip('#');w=np.array([int(c[i:i+2],16) for i in(4,2,0)],'f4')[None,None]
    putih=cv2.GaussianBlur(cv2.dilate(a,el(R-6)),(0,0),1.1)[...,None];isi=g[...,None]*255*np.array([.97,.99,1.],'f4')
    rgb=w*(1-putih)+np.array([250,251,252],'f4')*putih;rgb=rgb*(1-a[...,None])+isi*a[...,None]
    o_=np.dstack([rgb,luar*255]).clip(0,255).astype('u1');ys,xs=np.where(o_[...,3]>8);o_=o_[max(0,ys.min()-4):ys.max()+5,max(0,xs.min()-4):xs.max()+5]
    os.makedirs(tujuan,exist_ok=True);cv2.imwrite(o,o_,[cv2.IMWRITE_WEBP_QUALITY,90]);return o
if __name__=='__main__':
    A=sys.argv[1:]
    if not A:print(f'{len(tabel())} benda:',', '.join(n for n,_ in tabel()))
    elif A[0]=='--cari':
        for w in ' '.join(A[1:]).split():print(f'  {w:16s} ->',cocok(w) or 'tidak ada')
    else:
        w=A[A.index('--warna')+1] if '--warna' in A else None
        for n in A:
            if n.startswith('-') or n==w:continue
            print(buat(n,w,paksa=True))
