"""Ukur kelancaran video jadi. python3 halus.py [video.mp4] [--rinci]
Mencari tiga hal yang membuat gerak terasa murah, lalu menaruh buktinya di out/halus.jpg. Status keluar 1 kalau ada yang perlu diperbaiki.
  layar kosong      adegan baru muncul tanpa isi, isinya baru menyusul (penonton melihat latar polos)
  kedip             bagian layar terang-gelap bolak-balik tiga kali atau lebih dalam setengah detik (di bawah 2% layar hanya ditandai "lihat": bisa jarum jam atau hujan yang memang bergerak)
  muncul atau hilang mendadak   benda ada atau lenyap dalam satu frame, tanpa gerak (potongan antaradegan tidak dihitung)"""
import sys,glob,os,json,subprocess as sp,numpy as np
W,K=180,9   # lebar ukur dan sisi petak, piksel
def baca(f):
    v=json.loads(sp.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height,avg_frame_rate','-of','json',f],capture_output=True,text=True,check=True).stdout)['streams'][0]
    a,b=map(int,v['avg_frame_rate'].split('/'));w,h=(W,round(W*v['height']/v['width']/K)*K) if v['height']>v['width'] else (round(W*v['width']/v['height']/K)*K,W)
    r=sp.run(['ffmpeg','-v','error','-i',f,'-vf',f'scale={w}:{h}:flags=area,format=gray','-f','rawvideo','-'],capture_output=True,check=True).stdout
    return np.frombuffer(r,np.uint8).reshape(-1,h,w),a/b
def rentang(x,sela):
    """[bool] -> [(awal, akhir)] dengan jeda pendek disatukan"""
    R=[]
    for i in np.flatnonzero(x):
        if R and i-R[-1][1]<=sela:R[-1][1]=int(i)
        else:R.append([int(i),int(i)])
    return R
def tergeser(g,g0,maks=34):
    """perubahan antara dua frame ini cuma layar yang bergeser lurus (mendatar atau tegak)?"""
    g,g0=g[::2,::2].astype('i2'),g0[::2,::2].astype('i2');r0=np.abs(g-g0).mean();h,w=g.shape
    for d in range(1,maks//2+1):
        for a,b in((g[:,:w-d],g0[:,d:]),(g[:,d:],g0[:,:w-d]),(g[:h-d],g0[d:]),(g[d:],g0[:h-d])):
            if np.abs(a-b).mean()<.55*r0:return True
    return False
def ukur(f):
    x,fps=baca(f);n,h,w=x.shape;rapi=np.zeros(n);P=np.zeros((n,h//K,w//K),'f4');D=np.zeros_like(P)
    petak=lambda a:a.reshape(h//K,K,w//K,K).mean((1,3))
    for i in range(n):
        g=x[i].astype('f4');rapi[i]=(np.abs(np.diff(g,axis=1))>9).mean()+(np.abs(np.diff(g,axis=0))>9).mean();P[i]=petak(g)
        if i:D[i]=petak(np.abs(g-x[i-1]))
    beda=D.mean((1,2));H=[]
    # layar kosong: sesudah perubahan besar, rincian jauh di bawah rincian adegan yang sama sebentar kemudian
    s=lambda d:max(1,round(d*fps));besar=np.array([D[max(0,i-s(.25)):i+1].max(0).mean()>18 for i in range(n)]);nanti=np.array([np.median(rapi[i+s(.45):i+s(1.1)]) if i+s(.6)<n else 0 for i in range(n)])
    kosong=besar&(rapi<.2*nanti)&(nanti>.03)
    for a,b in rentang(kosong,s(.05)):
        if b-a+1>=s(.1):H.append((a,b,'layar kosong',f'isi hanya {rapi[a:b+1].mean()/nanti[a]:.0%} dari isi adegannya'))
    # kedip: arah terang berbalik berulang DAN kembali ke gambar yang sama: A B A B. Benda yang sekadar lewat atau adegan yang berganti tidak kembali ke gambar yang sama.
    # Saat kamera atau adegan bergeser, petak naik dan turun ke arah berlainan di seluruh layar: frame itu dilewati. Kilat satu layar searah, jadi tetap dihitung.
    dP=np.diff(P,axis=0,prepend=P[:1]);ad=np.abs(dP);geser=((ad>4).mean((1,2))>.3)&(np.abs(dP.sum((1,2)))<.75*ad.sum((1,2)))
    geser|=np.array([i>0 and beda[i]>.8 and not geser[i] and tergeser(x[i],x[i-1]) for i in range(n)]);geser=np.convolve(geser,np.ones(3),'same')>0
    L=s(.5);hit=np.zeros(n)
    for a in range(0,n-L,max(1,L//4)):
        q=P[a:a+L];balik=np.zeros(q.shape[1:],int);arah=np.zeros(q.shape[1:],int);puncak=q[0].copy();lembah=q[0].copy()
        for k in range(1,len(q)):
            if geser[a+k]:puncak=lembah=q[k].copy();arah[:]=0;balik[balik<2]=0;continue
            puncak=np.maximum(puncak,q[k]);lembah=np.minimum(lembah,q[k]);naik=(arah<=0)&(q[k]-lembah>11);turun=(arah>=0)&(puncak-q[k]>11)
            balik+=(naik&(arah<0))|(turun&(arah>0));arah=np.where(naik,1,np.where(turun,-1,arah));puncak=np.where(naik|turun,q[k],puncak);lembah=np.where(naik|turun,q[k],lembah)
        c=np.argwhere(balik>=2)
        if len(c)<.006*balik.size:continue
        ambil=c[::max(1,len(c)//80)];m=0
        for y,z in ambil:
            v=q[:,y,z];T=[0]   # titik balik: puncak dan lembah bergantian
            for k in range(1,L):
                if geser[a+k]:
                    if len(T)<4:T=[k]
                    continue
                if len(T)<2 or (v[k]-v[T[-1]])*(v[T[-1]]-v[T[-2]])>=0:
                    if len(T)<2:
                        if abs(v[k]-v[T[0]])>11:T.append(k)
                    else:T[-1]=k
                elif abs(v[k]-v[T[-1]])>11:T.append(k)
            y0,z0=max(0,y-1)*K,max(0,z-1)*K;b=x[a:a+L,y0:y0+3*K,z0:z0+3*K].astype('f4');e=lambda i,j:np.abs(b[i]-b[j]).mean()
            m+=any(max(e(T[r],T[r+2]),e(T[r+1],T[r+3]))<.5*min(e(T[r],T[r+1]),e(T[r+1],T[r+2]),e(T[r+2],T[r+3])) for r in range(len(T)-3))
        hit[a:a+L]=np.maximum(hit[a:a+L],len(c)/balik.size*m/len(ambil))
    for a,b in rentang(hit>.006,2):H.append((a,b,'kedip' if hit[a:b+1].max()>=.02 else 'lihat, kedip kecil',f'{hit[a:b+1].max():.1%} layar'))
    # muncul atau hilang mendadak: petak berubah besar dalam satu frame, tenang sebelum dan sesudahnya
    for i in range(3,n-3):
        t=np.maximum(D[i-2:i].max(0),D[i+1:i+3].max(0));m=(D[i]>26)&(t<.16*D[i]);l=m.mean();seluruh=(D[i]>2.5*t+.6).mean()>.6   # potongan: latar pun ikut berubah walau tipis
        if .03<l<.45 and not seluruh and beda[i]>2.2*max(beda[i-1],beda[i+1]):H.append((i,i,'muncul atau hilang mendadak',f'{l:.0%} layar'))
    return x,fps,sorted(H),dict(rapi=rapi,nanti=nanti,besar=besar,hit=hit)
if __name__=='__main__':
    A=[a for a in sys.argv[1:] if not a.startswith('--')];f=A[0] if A else (glob.glob('hasil/*1080p.mp4') or glob.glob('hasil/*.mp4'))[0];x,fps,H,_=ukur(f)
    print(f'{f}: {len(x)/fps:.1f} dtk, {fps:.0f} fps')
    for a,b,j,k in H:print(f'  {a/fps:6.2f}'+(f'-{b/fps:.2f}' if b>a else '')+f' dtk  {j}: {k}')
    if H:
        import cv2;B=[]
        for a,b,j,_ in H[:8]:
            c=[a-1,a,(a+b)//2,b,b+round(fps*.5)] if j!='muncul atau hilang mendadak' else [a-2,a-1,a,a+1,a+2];r=np.hstack([cv2.copyMakeBorder(x[min(len(x)-1,max(0,q))],0,0,0,4,cv2.BORDER_CONSTANT,value=255) for q in c]);r=cv2.copyMakeBorder(r,20,0,0,0,cv2.BORDER_CONSTANT,value=255);cv2.putText(r,f'{a/fps:.2f} {j}',(4,15),cv2.FONT_HERSHEY_SIMPLEX,.45,0,1);B.append(r)
        os.makedirs('out',exist_ok=True);cv2.imwrite('out/halus.jpg',np.vstack(B));print('bukti: out/halus.jpg (tiap baris satu temuan)')
    B=[h for h in H if not h[2].startswith('lihat')]
    print('HALUS' if not B else f'{len(B)} TEMPAT BELUM HALUS: lihat references/masalah.md bagian gerak');sys.exit(bool(B))
