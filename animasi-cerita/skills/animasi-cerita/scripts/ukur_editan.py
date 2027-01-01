"""Ukur editan video dan bandingkan dengan acuan: python3 ukur_editan.py out/<slug>.mp4 [video-lain.mp4 …]
Mengukur potongan keras, banyaknya gambar yang bergerak, bagian yang membeku, dan keras-pelannya suara. Takarir di bawah tidak ikut dihitung."""
import sys,subprocess as sp,numpy as np
# nilai tengah 276 video acuan (sepertiga teratas dan terbawah tiap akun, Januari 2027)
ACUAN={'teratas':dict(per10=3.3,potong10=3,gerak=5.4,gerak10=6.7,diam=.02),'terbawah':dict(per10=2.8,potong10=2,gerak=4.0,gerak10=5.7,diam=.04)}
W,H,F=54,96,10
def ukur(f):
    b=sp.run(['ffmpeg','-v','error','-i',f,'-vf',f'fps={F},scale={W}:{H}:flags=fast_bilinear','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    a=np.frombuffer(b,np.uint8)[:len(b)//(W*H*3)*(W*H*3)].reshape(-1,H,W,3).astype(np.int16)[:,:int(H*.68)]
    if len(a)<20:return None
    d=np.abs(np.diff(a,axis=0)).mean((1,2,3));z=a//43;z=(z[...,0]*36+z[...,1]*6+z[...,2]).reshape(len(a),-1);h=[np.bincount(x,minlength=216)/z.shape[1] for x in z];hd=np.array([np.abs(h[i+1]-h[i]).sum() for i in range(len(h)-1)])
    med=np.array([np.median(d[max(0,i-6):i+7]) for i in range(len(d))]);P=[]
    for i in range(len(d)):
        if d[i]>18 and d[i]>2.6*(med[i]+1.5) and hd[i]>.35 and (not P or i-P[-1]>3):P.append(i)
    s=np.delete(d,[j for i in P for j in(i-1,i,i+1) if 0<=j<len(d)]);beku=[];i=0
    while i<len(d):
        j=i
        while j<len(d) and d[j]<.6:j+=1
        if j-i>=12:beku.append((i/F,(j-i)/F))
        i=max(j,i+1)
    T=len(a)/F;return dict(t=T,per10=len(P)/T*10,potong10=sum(i<100 for i in P),gerak=float(np.median(s)),gerak10=float(np.median(d[:100])),diam=float((s<.6).mean()),beku=beku,waktu=[i/F for i in P])
def tabel(L):
    o=['| video | dtk | potong /10 dtk | potong 10 dtk pertama | gerak gambar | gerak 10 dtk pertama | gambar diam |','|---|---|---|---|---|---|---|']
    for n,d in list(L)+[('ACUAN '+k,v) for k,v in ACUAN.items()]:
        if d:o.append(f"| {n[:38]} | {d.get('t',0):.0f} | {d['per10']:.1f} | {d['potong10']} | {d['gerak']:.1f} | {d['gerak10']:.1f} | {d['diam']:.0%} |")
    return '\n'.join(o)
def nilai(d):
    """catatan untuk video sendiri: (harus, saran)"""
    h=[];s=[];k=lambda L:', '.join(f'{b:.1f} dtk di {a:.1f}' for a,b in L[:5])
    if d['diam']>.08:h.append(f"gambar diam {d['diam']:.0%} (acuan teratas 2%): beri gerak kamera, napas tokoh, atau benda latar yang hidup")
    if d['gerak10']<3.5:h.append(f"10 detik pertama terlalu tenang: gerak {d['gerak10']:.1f}, acuan 5,7 sampai 6,7")
    if d['t']>40 and d['per10']<2.4:s.append(f"{d['per10']:.1f} potongan keras tiap 10 dtk, acuan teratas 3,3: ganti sebagian sambungan larut atau usap dengan potong biasa, atau pecah bidikan terpanjang")
    if d['gerak']<3.5:s.append(f"gerak gambar {d['gerak']:.1f}, acuan 4,0 sampai 5,4: tambah kamera.jalur dan tokoh yang berjalan")
    if d['per10']>6.5:s.append(f"{d['per10']:.1f} potongan tiap 10 dtk, acuan 3,3: terlalu rapat membuat alur susah diikuti; gabungkan sebagian dengan kamera.jalur")
    if d['beku']:s.append('hampir tidak bergerak: '+k(d['beku']))
    return h,s
if __name__=='__main__':
    R=[(f.split('/')[-1],ukur(f)) for f in sys.argv[1:]];print(tabel(R))
    for n,d in R:
        if d:
            h,s=nilai(d)
            for x in h:print(f'HARUS {n}: {x}')
            for x in s:print(f'SARAN {n}: {x}')
