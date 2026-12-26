"""Foto asli -> bahan kolase. python3 foto.py daftar.json
daftar.json: {"warna":"#E8357F","foto":[{"id":"stop","pexels":9017588,"potong":true,"bw":true,"kotak":[x0,y0,x1,y1],"garis":7}]}
pexels = nomor di alamat foto pexels.com, atau "url" / "file". kotak = porsi 0..1 yang dipakai. potong = buang latar. Hasil: media/gambar/<id>.webp|jpg + SUMBER.txt"""
import sys,json,os,subprocess as sp,numpy as np,cv2
D=json.load(open(sys.argv[1]));OUT=D.get('ke','media/gambar');os.makedirs(OUT,exist_ok=True);os.makedirs('out/foto',exist_ok=True)
M=os.path.expanduser(os.environ.get('MODEL_DIR','~/.cache/edit-video-pro'))+'/isnet.onnx';ses=None;S=[]
def masker(im):
    global ses
    if ses is None:
        import onnxruntime as ort
        if not os.path.exists(M):os.makedirs(os.path.dirname(M),exist_ok=True);sp.run(['curl','-sSfL','-o',M,'https://github.com/danielgatis/rembg/releases/download/v0.0.0/isnet-general-use.onnx'],check=True)
        ses=ort.InferenceSession(M)
    x=cv2.resize(cv2.cvtColor(im,cv2.COLOR_BGR2RGB),(1024,1024),interpolation=cv2.INTER_AREA).astype('f4');x=(x/x.max()-.5).transpose(2,0,1)[None];o=ses.run(None,{ses.get_inputs()[0].name:x})[0][0,0];o=(o-o.min())/(o.max()-o.min()+1e-9)
    a=cv2.resize(o,im.shape[1::-1],interpolation=cv2.INTER_CUBIC);g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY).astype('f4')/255;a=cv2.ximgproc.guidedFilter(g,a,8,1e-4) if hasattr(cv2,'ximgproc') else a
    return np.clip((a-.25)/.5,0,1)
for q in D['foto']:
    f=q.get('file') or f"out/foto/{q['id']}.jpg"
    if not os.path.exists(f):
        u=q.get('url') or f"https://images.pexels.com/photos/{q['pexels']}/pexels-photo-{q['pexels']}.jpeg?auto=compress&cs=tinysrgb&w={q.get('w',2200)}";sp.run(['curl','-sSfL','-m','90','-A','photo-fetch/1.0','-o',f,u],check=True)
    im=cv2.imread(f);h,w=im.shape[:2]
    if q.get('potong'):a=masker(im)
    if q.get('isi'):
        ct,_=cv2.findContours((a>.5).astype('u1'),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);z=np.zeros(a.shape,'u1');cv2.drawContours(z,ct,-1,1,-1);a=np.maximum(a,cv2.erode(z,np.ones((3,3))).astype('f4'))
    if q.get('kotak'):x0,y0,x1,y1=q['kotak'];s=np.s_[int(y0*h):int(y1*h),int(x0*w):int(x1*w)];im=im[s];a=a[s] if q.get('potong') else None
    if q.get('bw',q.get('potong')):
        g=cv2.createCLAHE(2.2,(6,6)).apply(cv2.cvtColor(im,cv2.COLOR_BGR2GRAY)).astype('f4');k=q.get('kontras',1.18);g=np.clip((g-128)*k+128+q.get('terang',6),0,255);im=cv2.merge([g]*3).astype('u1')
    if q.get('balik'):im=im[:,::-1];a=a[:,::-1] if q.get('potong') else None
    if q.get('potong'):
        n,lb,st,_=cv2.connectedComponentsWithStats((a>.4).astype('u1'))   # buang serpihan kecil
        for i in range(1,n):
            if st[i,4]<.004*a.size:a[lb==i]=0
        r=q.get('garis',7);p=r*3+4;tepi=q.get('tepi',[1,1,1,1]);pd=[(p if tepi[1] else 0,p if tepi[3] else 0),(p if tepi[0] else 0,p if tepi[2] else 0)];im=np.pad(im,(*pd,(0,0)),mode='edge');a=np.pad(a,pd).astype('f4')
        c=np.array([int((q.get('warna') or D['warna'])[i:i+2],16) for i in (5,3,1)],'f4');l=cv2.GaussianBlur(cv2.dilate(a,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))),(0,0),1.2) if r else a
        al=np.maximum(l,a);rgb=im*a[...,None]+c*(1-a[...,None]);o=np.dstack([rgb,al*255]);ys,xs=np.where(al>.05);o=o[ys.min():ys.max()+1,xs.min():xs.max()+1];mx=q.get('maks',1700);s=min(1,mx/max(o.shape[:2]));o=cv2.resize(o,None,fx=s,fy=s,interpolation=cv2.INTER_AREA) if s<1 else o;t=f"{OUT}/{q['id']}.webp";cv2.imwrite(t,np.clip(o,0,255).astype('u1'),[cv2.IMWRITE_WEBP_QUALITY,92])
        if q.get('pisah'):   # tiap benda terpisah jadi <id>1, <id>2 ... dari kiri ke kanan
            n,lb,st,_=cv2.connectedComponentsWithStats((o[...,3]>60).astype('u1'));b=sorted(sorted(range(1,n),key=lambda i:-st[i,4])[:q['pisah']],key=lambda i:st[i,0])
            for j,i in enumerate(b):x,y,w_,h_=st[i,:4];u=o.copy();u[cv2.dilate((lb==i).astype('u1'),np.ones((9,9)))==0]=0;cv2.imwrite(f"{OUT}/{q['id']}{j+1}.webp",np.clip(u[y:y+h_,x:x+w_],0,255).astype('u1'),[cv2.IMWRITE_WEBP_QUALITY,92])
    else:mx=q.get('maks',1500);s=min(1,mx/max(im.shape[:2]));o=cv2.resize(im,None,fx=s,fy=s,interpolation=cv2.INTER_AREA);t=f"{OUT}/{q['id']}.jpg";cv2.imwrite(t,o,[cv2.IMWRITE_JPEG_QUALITY,92])
    if q.get('remas'):   # foto tekstur kertas -> beberapa gumpalan kertas
        R=np.random.default_rng(3);H,W=im.shape[:2]
        for j in range(q['remas']):
            z=min(H,W,1240)-2;x,y=R.integers(0,W-z-1),R.integers(0,H-z-1);k=im[y:y+z,x:x+z].astype('f4');k=cv2.resize(k,(520,520));u=np.linspace(0,2*np.pi,22,endpoint=False);rr=(232*(1+.0*u))*(.86+.14*R.random(22));pt=np.stack([260+rr*np.cos(u)*(1.06),260+rr*np.sin(u)*.94],1).astype('i4');m=np.zeros((520,520),'u1');cv2.fillPoly(m,[pt],255,cv2.LINE_AA)
            yy,xx=np.mgrid[:520,:520];d=((xx-200)**2+(yy-170)**2)**.5;k=k*np.clip(1.18-d/620,.32,1.15)[...,None];cv2.imwrite(f"{OUT}/remas{j+1}.webp",np.dstack([np.clip(k,0,255),m]).astype('u1'),[cv2.IMWRITE_WEBP_QUALITY,90])
    S.append(f"{os.path.basename(t)} {o.shape[1]}x{o.shape[0]}: "+(f"https://www.pexels.com/photo/{q['pexels']}/ (Pexels License)" if q.get('pexels') else q.get('sumber') or q.get('url') or f));print(S[-1],flush=True)
open(f'{OUT}/SUMBER.txt','w').write('\n'.join(S)+'\n')
