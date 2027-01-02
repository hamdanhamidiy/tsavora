"""Foto asli -> bahan kolase. python3 foto.py daftar.json
daftar.json: {"warna":"#E8357F","foto":[{"id":"stop","pexels":9017588,"potong":true}]}
Sumber   : pexels = nomor di alamat foto pexels.com, atau "url" / "file". kotak = [x0,y0,x1,y1] porsi 0..1 yang dipakai.
Potongan : potong = buang latar. buang = [[x0,y0,x1,y1],...] hapus sisa di kotak itu (porsi 0..1 dari foto yang dipakai). banyak = benda terpisah ikut dipertahankan.
           garis = tebal garis tepi. tepi = [kiri,atas,kanan,bawah], 0 = sisi itu polos karena akan menempel tepi kanvas. Sisi yang terpotong tepi foto otomatis jadi kertas sobek.
Warna    : bw = hitam putih (bawaan untuk potongan), kontras = 1 wajar, 0.6 lembut, 1.4 keras, terang = geser terang -40..40.
Hasil: media/gambar/<id>.webp|jpg + SUMBER.txt + out/foto.jpg (lembar periksa; lihat sebelum dipakai)."""
import sys,json,os,subprocess as sp,numpy as np,cv2
D=json.load(open(sys.argv[1]));OUT=D.get('ke','media/gambar');os.makedirs(OUT,exist_ok=True);os.makedirs('out/foto',exist_ok=True)
M=os.path.expanduser(os.environ.get('MODEL_DIR','~/.cache/edit-video-pro'))+'/isnet.onnx';ses=None;S=[];LEMBAR=[]
SISI=('kiri','atas','kanan','bawah')

# ---------- masker ----------
def isnet(im):
    """porsi benda 0..1 menurut model, seukuran gambarnya"""
    global ses
    if ses is None:
        import onnxruntime as ort
        if not os.path.exists(M):os.makedirs(os.path.dirname(M),exist_ok=True);sp.run(['curl','-sSfL','-o',M,'https://github.com/danielgatis/rembg/releases/download/v0.0.0/isnet-general-use.onnx'],check=True)
        ses=ort.InferenceSession(M)
    x=cv2.resize(cv2.cvtColor(im,cv2.COLOR_BGR2RGB),(1024,1024),interpolation=cv2.INTER_AREA).astype('f4');x=(x/max(1,x.max())-.5).transpose(2,0,1)[None]
    o=ses.run(None,{ses.get_inputs()[0].name:x})[0][0,0].astype('f4');o=(o-o.min())/(o.max()-o.min()+1e-9)
    return cv2.resize(o,im.shape[1::-1],interpolation=cv2.INTER_CUBIC)
def ikut_tepi(a,im,r,eps=2e-4):
    """guided filter: tepi masker mengikuti tepi gambar (ditulis sendiri, opencv-python-headless tidak punya ximgproc)"""
    g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY).astype('f4')/255;k=(2*r+1,2*r+1);B=lambda x:cv2.blur(x,k);mg,ma=B(g),B(a);A=(B(g*a)-mg*ma)/(B(g*g)-mg*mg+eps);return B(A)*g+B(ma-A*mg)
def kotak_isi(m,tambah,w,h):
    ys,xs=np.where(m)
    if not len(xs):return 0,0,w,h
    dx,dy=int((np.ptp(xs)+1)*tambah)+8,int((np.ptp(ys)+1)*tambah)+8;return max(0,xs.min()-dx),max(0,ys.min()-dy),min(w,xs.max()+dx),min(h,ys.max()+dy)
def masker(im):
    """dua kali lihat: seluruh foto, lalu hanya kotak bendanya supaya jari, rambut, dan tali lebih teliti"""
    h,w=im.shape[:2];a=isnet(im);x0,y0,x1,y1=kotak_isi(a>.5,.1,w,h)
    if (x1-x0)*(y1-y0)<.72*w*h and min(x1-x0,y1-y0)>64:
        b=np.zeros_like(a);b[y0:y1,x0:x1]=isnet(im[y0:y1,x0:x1]);n=(b>.5).sum()/max(1,(a>.5).sum())
        if .7<n<1.35:a=b*(cv2.dilate((a>.25).astype('u1'),np.ones((9,9),'u1'),iterations=max(1,max(h,w)//250)))
    a=np.clip((ikut_tepi(np.clip(a,0,1),im,max(2,round(max(h,w)/420)))-.18)/.64,0,1);return a
def bersihkan(a,q):
    """buang yang bukan benda: bayangan lantai setengah tembus, serpihan lepas, tali atau garis tipis yang menggantung. Kembalikan (masker, catatan)"""
    h,w=a.shape;u=max(h,w);c=[];luas=(a>.5).sum()
    for x0,y0,x1,y1 in q.get('buang',[]):a[int(y0*h):int(y1*h),int(x0*w):int(x1*w)]=0
    # setengah tembus hanya boleh menempel di tepi bagian yang pasti
    inti=(a>.9).astype('u1');dekat=cv2.dilate(inti,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*max(3,u//160)+1,)*2));a=a*cv2.GaussianBlur(dekat.astype('f4'),(0,0),1.5)
    # tonjolan sangat tipis tetapi panjang = tali, kabel, tepi benda lain
    r=max(2,u//260);b=(a>.5).astype('u1');buka=cv2.dilate(cv2.morphologyEx(b,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))),np.ones((3,3),'u1'),iterations=r);n,lb,st,_=cv2.connectedComponentsWithStats(b&(1-buka))
    if not q.get('tipis'):
        for i in range(1,n):
            if max(st[i,2],st[i,3])>.05*u and st[i,4]<.02*luas:a[cv2.dilate((lb==i).astype('u1'),np.ones((5,5),'u1'))>0]=0;c.append('garis tipis dibuang')
    n,lb,st,_=cv2.connectedComponentsWithStats((a>.4).astype('u1'));besar=max(st[1:,4],default=0);batas=.02 if q.get('pisah') or q.get('banyak') else .12
    for i in range(1,n):
        if st[i,4]<batas*besar:
            a[lb==i]=0
            if st[i,4]>.002*besar:c.append('serpihan dibuang')
    sisa=cv2.dilate((a>.4).astype('u1'),np.ones((3,3),'u1'),iterations=2);a=a*(sisa>0)   # debu di sekitar yang dibuang
    # bintik setengah tembus di tengah benda: isi. Hanya yang dekat latar sungguhan boleh tembus
    n,lb,st,_=cv2.connectedComponentsWithStats((a<.15).astype('u1'));latar=np.zeros((h,w),'u1')
    for i in range(1,n):
        if st[i,4]>=.0006*a.size or st[i,0]==0 or st[i,1]==0 or st[i,0]+st[i,2]==w or st[i,1]+st[i,3]==h:latar[lb==i]=1
    dalam=cv2.distanceTransform(1-latar,cv2.DIST_L2,5)>max(4,u/200)
    a[dalam]=1;return a,sorted(set(c))
def warna_benda(im,a):
    """warna asli benda di tepi yang bercampur latar, supaya tidak ada pinggiran warna latar"""
    f=im.astype('f4');b=f.copy();m=a[...,None].astype('f4')
    for r in(max(im.shape)//24*2+1,7):
        k=(r,r);B=lambda x:cv2.blur(x,k).reshape(x.shape);ma=B(m);F=B(f*m)/(ma+1e-4);L=B(b*(1-m))/(1-ma+1e-4);f=np.clip(F+m*(im-m*F-(1-m)*L),0,255);b=L
    return f
# ---------- warna ----------
def hitam_putih(im,a=None,kontras=1.,terang=0.):
    """hitam putih bernada: gelap-terang diambil dari bendanya saja, detail lokal naik sedikit, tidak ada hitam atau putih yang mati"""
    f=im.astype('f4');g=f@np.array([.16,.5,.34],'f4');m=(a>.6) if a is not None and (a>.6).sum()>500 else np.ones(g.shape,bool);lo,hi=np.percentile(g[m],[1.5,98.5]);tarik=min(1,90/max(1,hi-lo)) if hi-lo<90 else 1   # foto yang memang datar jangan ditarik habis
    x=np.clip((g-lo)/max(1,hi-lo),-.06,1.06);r=max(3,max(g.shape)//70);d=ikut_tepi(x,np.clip(x[...,None].repeat(3,2)*255,0,255).astype('u1'),r,.012);tengah=float(np.median(x[m]));gm=np.clip(np.log(.52)/np.log(np.clip(tengah,.12,.88)),.72,1.35)
    y=np.clip(d,0,1)**gm;y=y+(x-d)*(1+.25*kontras);s=y*y*(3-2*y);y=y+(s-y)*.42*kontras*tarik;return np.clip(14+y*228+terang,4,251)
# ---------- bentuk ----------
def sisi_rata(a):
    """sisi foto yang memotong benda: [kiri, atas, kanan, bawah]"""
    return [bool((e>.5).mean()>.025) for e in(a[:,1],a[1],a[:,-2],a[-2])]
def sobek(a,sisi,biji):
    """sisi yang terpotong tepi foto diberi tepi kertas sobek. Kembalikan (masker, masker serat kertas putih)"""
    h,w=a.shape;u=max(h,w);R=np.random.default_rng(biji);serat=np.zeros_like(a)
    def garis(n,dalam):
        x=np.arange(n);y=sum(k*np.interp(x,np.linspace(0,n,c),R.random(c)) for k,c in((.55,max(3,n*9//u)),(.3,max(4,n*34//u)),(.15,max(8,n*120//u))));return dalam*(.35+.65*y)
    for i,ada in enumerate(sisi):
        if not ada:continue
        n=h if i in(0,2) else w;L=garis(n,.05*u);P=L+garis(n,.016*u)+.004*u;k=np.arange(w if i in(0,2) else h);k=k if i<2 else k[::-1];luar=np.clip(k[None]-L[:,None]+.5,0,1);dalam=np.clip(k[None]-P[:,None]+.5,0,1)
        if i in(1,3):luar,dalam=luar.T,dalam.T
        serat=np.maximum(serat,a*luar*(1-dalam));a=a*luar
    return a.astype('f4'),np.minimum(serat,a).astype('f4')
def potongan(im,a,q,nama):
    """tempel garis tepi dan simpan; kembalikan gambar BGRA"""
    r=q.get('garis',7);rata=sisi_rata(a);tepi=q.get('tepi');polos=[t is not None and not t for t in(tepi or [None]*4)];a,serat=sobek(a,[x and not y for x,y in zip(rata,polos)],sum(map(ord,nama)))
    im=im*(1-serat[...,None])+np.array([236,243,246],'f4')*serat[...,None]
    p=r*3+4;pd=[(0 if polos[1] else p,0 if polos[3] else p),(0 if polos[0] else p,0 if polos[2] else p)];im=np.pad(im,(*pd,(0,0)),mode='edge');a=np.pad(a,pd).astype('f4')
    c=np.array([int((q.get('warna') or D['warna'])[i:i+2],16) for i in(5,3,1)],'f4');jauh=cv2.distanceTransform((cv2.GaussianBlur(a,(0,0),max(1.1,max(a.shape)/380))<.5).astype('u1'),cv2.DIST_L2,5);l=cv2.GaussianBlur(np.clip(r+.5-jauh,0,1),(0,0),.8) if r else a
    al=np.maximum(l,a);rgb=(im*a[...,None]+c*(1-a[...,None])*al[...,None])/np.maximum(a+(1-a)*al,1e-4)[...,None] if r else im;o=np.dstack([rgb,al*255]);ys,xs=np.where(al>.05)
    if not len(xs):raise SystemExit(f"{q['id']}: bendanya tidak ditemukan. Pilih foto berlatar polos, atau persempit dengan \"kotak\"")
    o=o[ys.min():ys.max()+1,xs.min():xs.max()+1];s=min(1,q.get('maks',1700)/max(o.shape[:2]));o=cv2.resize(o,None,fx=s,fy=s,interpolation=cv2.INTER_AREA) if s<1 else o
    return np.clip(o,0,255).astype('u1'),[n+(' (polos)' if b else ' (disobek)') for n,x,b in zip(SISI,rata,polos) if x]
def remas(im,q):
    """foto tekstur kertas -> beberapa gumpalan kertas"""
    R=np.random.default_rng(3);H,W=im.shape[:2]
    for j in range(q['remas']):
        z=min(H,W,1240)-2;x,y=R.integers(0,W-z-1),R.integers(0,H-z-1);k=im[y:y+z,x:x+z].astype('f4');k=cv2.resize(k,(520,520));u=np.linspace(0,2*np.pi,22,endpoint=False);rr=232*(.86+.14*R.random(22));pt=np.stack([260+rr*np.cos(u)*1.06,260+rr*np.sin(u)*.94],1).astype('i4');m=np.zeros((520,520),'u1');cv2.fillPoly(m,[pt],255,cv2.LINE_AA)
        yy,xx=np.mgrid[:520,:520];d=((xx-200)**2+(yy-170)**2)**.5;k=k*np.clip(1.18-d/620,.32,1.15)[...,None];cv2.imwrite(f"{OUT}/remas{j+1}.webp",np.dstack([np.clip(k,0,255),m]).astype('u1'),[cv2.IMWRITE_WEBP_QUALITY,90])
def periksa(o,nama,cat):
    """satu petak lembar periksa: di atas kertas muda dan di atas warna gelap, supaya sisa latar terlihat"""
    h,w=o.shape[:2];s=min(440/w,520/h);k=cv2.resize(o,None,fx=s,fy=s,interpolation=cv2.INTER_AREA).astype('f4');z=[]
    for bg in((228,234,237),(70,52,38)):
        t=np.full((560,460,3),bg,'f4');y,x=(560-k.shape[0])//2,(460-k.shape[1])//2;al=k[...,3:]/255 if k.shape[2]==4 else 1.;t[y:y+k.shape[0],x:x+k.shape[1]]=t[y:y+k.shape[0],x:x+k.shape[1]]*(1-al)+k[...,:3]*al;z.append(t)
    t=np.hstack(z).astype('u1').copy();cv2.putText(t,f"{nama} {', '.join(cat)}"[:60],(10,24),cv2.FONT_HERSHEY_SIMPLEX,.6,(40,40,200),2,cv2.LINE_AA);LEMBAR.append(t)

for q in D['foto']:
    f=q.get('file') or f"out/foto/{q['id']}.jpg";cat=[]
    if not os.path.exists(f):
        u=q.get('url') or f"https://images.pexels.com/photos/{q['pexels']}/pexels-photo-{q['pexels']}.jpeg?auto=compress&cs=tinysrgb&w={q.get('w',2200)}";sp.run(['curl','-sSfL','-m','90','-A','photo-fetch/1.0','-o',f,u],check=True)
    im=cv2.imread(f);h,w=im.shape[:2];a=masker(im) if q.get('potong') else None
    if q.get('kotak'):
        x0,y0,x1,y1=q['kotak'];s=np.s_[int(y0*h):int(y1*h),int(x0*w):int(x1*w)];im=im[s];a=a[s].copy() if a is not None else None
    if q.get('balik'):im=im[:,::-1].copy();a=a[:,::-1].copy() if a is not None else None
    if a is not None:a,cat=bersihkan(a,q);im=warna_benda(im,a)
    if q.get('bw',q.get('potong')):im=cv2.merge([hitam_putih(im,a,q.get('kontras',1.),q.get('terang',0.))]*3)
    if a is not None:
        o,sisi=potongan(im,a,q,q['id']);cat+=['sisi '+x for x in sisi];t=f"{OUT}/{q['id']}.webp";cv2.imwrite(t,o,[cv2.IMWRITE_WEBP_QUALITY,92])
        if q.get('pisah'):   # tiap benda terpisah jadi <id>1, <id>2 ... dari kiri ke kanan
            n,lb,st,_=cv2.connectedComponentsWithStats((o[...,3]>60).astype('u1'));b=sorted(sorted(range(1,n),key=lambda i:-st[i,4])[:q['pisah']],key=lambda i:st[i,0])
            if len(b)<q['pisah']:cat.append(f"hanya {len(b)} benda yang terpisah, bukan {q['pisah']}")
            for j,i in enumerate(b):x,y,w_,h_=st[i,:4];u=o.copy();u[cv2.dilate((lb==i).astype('u1'),np.ones((9,9),'u1'))==0]=0;cv2.imwrite(f"{OUT}/{q['id']}{j+1}.webp",u[y:y+h_,x:x+w_],[cv2.IMWRITE_WEBP_QUALITY,92])
    else:im=np.clip(im,0,255).astype('u1');s=min(1,q.get('maks',1500)/max(im.shape[:2]));o=cv2.resize(im,None,fx=s,fy=s,interpolation=cv2.INTER_AREA);t=f"{OUT}/{q['id']}.jpg";cv2.imwrite(t,o,[cv2.IMWRITE_JPEG_QUALITY,92])
    if q.get('remas'):remas(im,q)
    periksa(o,q['id'],cat);S.append(f"{os.path.basename(t)} {o.shape[1]}x{o.shape[0]}: "+(f"https://www.pexels.com/photo/{q['pexels']}/ (Pexels License)" if q.get('pexels') else q.get('sumber') or q.get('url') or f));print(S[-1]+(f"  [{'; '.join(cat)}]" if cat else ''),flush=True)
open(f'{OUT}/SUMBER.txt','w').write('\n'.join(S)+'\n')
k=4;LEMBAR+=[np.full_like(LEMBAR[0],255)]*(-len(LEMBAR)%k);cv2.imwrite('out/foto.jpg',np.vstack([np.hstack(LEMBAR[i:i+k]) for i in range(0,len(LEMBAR),k)]),[cv2.IMWRITE_JPEG_QUALITY,88]);print('lihat out/foto.jpg: sisa latar? benda terpotong aneh? detail hilang?')
