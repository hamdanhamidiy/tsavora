# Memecah frame terakhir jadi latar bersih, 3 kartu, dan teks, supaya bisa digerakkan sendiri-sendiri.
import numpy as np;from PIL import Image;from scipy import ndimage as nd
im=np.array(Image.open('bahan/akhir.png').convert('RGB')).astype(np.float64);H,W,_=im.shape
yy,xx=np.mgrid[:H,:W]
o=(abs(im-[252,136,92]).sum(2)<150)
lab,n=nd.label(nd.binary_dilation(o,iterations=1))
kartu=[]
for i,s in enumerate(nd.find_objects(lab)):
    if s[1].stop-s[1].start>800 and 200<s[0].stop-s[0].start<330:
        m=nd.binary_fill_holes(lab==i+1);kartu.append(nd.binary_erosion(m,iterations=1));print('kartu',s)
assert len(kartu)==3
teks=np.zeros((H,W),bool);teks[1262:1560,30:640]=1
tutup=teks|nd.binary_dilation(kartu[0]|kartu[1]|kartu[2],iterations=4)
# titik kisi: jarak 36, cari fase
g=im.mean(2);d=g-nd.median_filter(g,size=(1,17));best=max(((d[1560:1900][:, a::36].mean(),a) for a in range(36)));bx=best[1]
by=max((d[a::36][16+4:,:][:, bx::36].mean(),a) for a in range(36))[1];print('fase',bx,by)
rx=(xx-bx+18)%36-18;ry=(yy-by+18)%36-18;dekat=(rx**2+ry**2)<=49
def isi(a,ok,s):   # rata-rata tertimbang gaussian bertingkat untuk mengisi lubang
    out=np.zeros_like(a);w=np.zeros(a.shape[:2])
    for sg in s:
        b=nd.gaussian_filter(ok.astype(float),sg);v=np.stack([nd.gaussian_filter(a[...,c]*ok,sg) for c in range(3)],2)/np.maximum(b,1e-9)[...,None]
        k=np.clip(b/.12,0,1)*(1-w);out+=v*k[...,None];w+=k
    return out/np.maximum(w,1e-9)[...,None]
rapat=np.zeros((H,W),bool);rapat[255:1250,40:1040]=1;rapat|=tutup
k=20;ok=~(rapat|dekat);n=ok.reshape(H//k,k,W//k,k).sum((1,3));kecil=np.stack([(im[...,c]*ok).reshape(H//k,k,W//k,k).sum((1,3))/np.maximum(n,1) for c in range(3)],2);kosong=n<40
kecil[kosong]=kecil[~kosong].mean(0)
for _ in range(6000):   # isi lubang seperti selaput karet yang ditarik dari tepinya
    q=np.pad(kecil,((1,1),(1,1),(0,0)),'edge');kecil[kosong]=((q[2:,1:-1]+q[:-2,1:-1]+q[1:-1,2:]+q[1:-1,:-2])/4)[kosong]
sm=np.stack([nd.zoom(nd.gaussian_filter(kecil[...,c],1.2),k,order=3,mode='nearest',grid_mode=True) for c in range(3)],2)
sisa=im-sm
# bentuk satu titik = rata-rata semua titik yang terlihat; kuatnya diisi halus
ny,nx=len(range(by,H,36)),len(range(bx,W,36));A=np.zeros((ny,nx,3));V=np.zeros((ny,nx),bool);P=np.zeros((15,15,3));c=0
for j,y in enumerate(range(by,H,36)):
    for i,x in enumerate(range(bx,W,36)):
        if 7<=y<H-7 and 7<=x<W-7 and not rapat[y-7:y+8,x-7:x+8].any():
            p=sisa[y-7:y+8,x-7:x+8];A[j,i]=p[5:10,5:10].mean((0,1));V[j,i]=1;P+=p;c+=1
P=P.mean(2);P/=P[5:10,5:10].mean();P*=(np.hypot(*np.mgrid[-7:8,-7:8])<=7);A=isi(A,V,[.7,1.6,3.5,8,14]);
lat=sm.copy()
for j,y in enumerate(range(by,H,36)):
    for i,x in enumerate(range(bx,W,36)):
        y0,y1,x0,x1=max(0,y-7),min(H,y+8),max(0,x-7),min(W,x+8);lat[y0:y1,x0:x1]+=P[y0-y+7:y1-y+7,x0-x+7:x1-x+7,None]*A[j,i]
m=np.clip(nd.gaussian_filter(nd.binary_dilation(rapat,iterations=12).astype(float),10)*1.0,0,1)[...,None];m=np.where(tutup[...,None],1,m)
lat=lat*m+im*(1-m)
print('selisih latar buatan vs asli di luar kartu',abs((sm-im)[~(rapat|dekat)]).mean().round(2))
def simpan(n,a):Image.fromarray(np.clip(a+.5,0,255).astype(np.uint8)).save('public/'+n,optimize=False)
simpan('latar.png',lat)
tp=nd.gaussian_filter(nd.binary_dilation(tutup,iterations=1).astype(float),1.5)[...,None];tp=np.where(tutup[...,None],1,tp);simpan('latar0.png',lat*tp+im*(1-tp))   # sela kartu masih asli, untuk detik sambungan
for i,k_ in enumerate(kartu):
    al=np.clip(nd.gaussian_filter(k_.astype(float),.7),0,1)
    simpan(f'kartu{i}.png',np.dstack([im,al*255])[250:1240])
# teks putih: tembusnya dihitung dari terangnya terhadap latar
al=np.clip(((im-lat).max(2)-10)/(235-lat.max(2)),0,1);al[:1392]=0;al[1510:]=0;al[:,600:]=0
simpan('teks.png',np.dstack([np.full((H,W,3),[247,244,240]),al*255])[1390:1510,60:600])
pill=np.array(im[1345,83]);gelap=im[1300:1388,84:540].reshape(-1,3).min(0);print('pil',pill,'gelap',gelap)
al=np.clip((pill[0]-im[...,0])/(pill[0]-gelap[0]),0,1);simpan('merek.png',np.dstack([np.full((H,W,3),gelap),al*255])[1302:1387,86:538])
yy=np.where(o[1250:1420,300])[0];print('pil y',yy.min()+1250,yy.max()+1250,'x',np.where(o[1345,:700])[0][[0,-1]])
