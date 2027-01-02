"""Olah footage tiap klip di project.json -> media/<id>/ (gambar tajam 2x), <id>m (masker orang), <id>s (bayangan), <id>l (versi kabur).
  python3 footage.py            semua klip yang belum selesai (lanjut otomatis kalau terputus)
  python3 footage.py a b        hanya klip itu
  python3 footage.py --contoh   satu frame per klip ke out/contoh_footage.jpg untuk cek warna & masker dulu
Klip dengan "gambar": false dilewati (suaranya saja yang dipakai, misal di bawah adegan grafis).
"olah": "cepat" di project.json = paling banyak 30 gambar per detik dan masker dihitung di ukuran kecil: sekitar empat kali lebih cepat, pas untuk hasil 1080p. Tanpa itu: mutu penuh untuk 4K.
"wall": true di project.json = latar dinding polos: dibersihkan dari bintik dan disambung ke atas."""
import cv2,numpy as np,subprocess as sp,sys,os,json,shutil,time
import onnxruntime as ort
from waktu import P,CL
cv2.setNumThreads(1);SRC=P['src'];G={'gamma':1,'gain':1,'lift':0,'sat':1,**P.get('grade',{})}
M=os.path.expanduser(os.environ.get('MODEL_DIR','~/.cache/edit-video-pro'));os.makedirs(M,exist_ok=True);rvm=f'{M}/rvm.onnx'
if not os.path.exists(rvm):sp.run(['curl','-sSfL','-o',rvm,'https://github.com/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_mobilenetv3_fp32.onnx'],check=True)
def info(f):return json.loads(sp.run(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=width,height,avg_frame_rate,r_frame_rate,color_transfer:stream_side_data=rotation','-of','json',f],capture_output=True,text=True).stdout)['streams'][0]
CEPAT=P.get('olah')=='cepat';r=info(SRC);laju0=eval(r['avg_frame_rate']);banyak=CEPAT and laju0>31;putar=any(abs(x.get('rotation',0))%360 for x in r.get('side_data_list',[]));hdr=r.get('color_transfer') in('arib-std-b67','smpte2084');vfr=abs(eval(r['avg_frame_rate'])/eval(r['r_frame_rate'])-1)>.002
if putar or hdr or vfr or banyak:   # rekaman HP: jadikan tegak, frame rate tetap, warna SDR. Garis waktunya sama dengan aslinya.
    C='media/_rapi.mp4';tanda=json.dumps([SRC,os.path.getsize(SRC)]+([30] if banyak else []));T_='media/_rapi.txt'
    if not (os.path.exists(C) and os.path.exists(T_) and open(T_).read()==tanda):
        f0=eval(r['r_frame_rate']);f0=f0 if f0<=61 else eval(r['avg_frame_rate']);laju=min((24,25,30,50,60),key=lambda x:abs(x-f0));laju=laju//2 if banyak and laju>31 else laju;print('merapikan rekaman HP:',*[n for n,k in (('diputar',putar),('HDR ke SDR',hdr),(f'frame rate tetap {laju}',vfr or banyak)) if k],flush=True)
        vf=('zscale=t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=tv,' if hdr else '')+'format=yuv420p'
        sp.run(['ffmpeg','-v','error','-y','-i',SRC,'-an','-vf',vf,'-fps_mode','cfr','-r',str(laju),'-c:v','libx264','-preset','veryfast','-crf','12','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',C],check=True);open(T_,'w').write(tanda)
    SRC=C;r=info(C)
fps=eval(r['avg_frame_rate']);FW,FH=r['width'],r['height']
UP=1 if max(FW,FH)>2000 or (CEPAT and max(P['w']/FW,P['h']/FH)<=1.1) else 2;wall=P.get('wall',False);q4,q8=(FW//4,FH//4),(FW//3//2*2,FH//3//2*2)
el=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))
def dinding(f,al):
    lo=cv2.resize(f,q4,interpolation=cv2.INTER_AREA).astype(np.float32);b=cv2.bilateralFilter(lo,21,12,9);b=cv2.bilateralFilter(b,21,10,9)
    d=cv2.resize(b-lo,(FW,FH),interpolation=cv2.INTER_CUBIC);a=cv2.resize(cv2.dilate(cv2.resize(al,q4,interpolation=cv2.INTER_AREA),el(2)),(FW,FH)).astype(np.float32)/255
    d*=(1-a)[...,None];d+=np.random.default_rng(1).random(d.shape,dtype=np.float32);return np.clip(f+d,0,255).astype(np.uint8)
def kotak_wajah(d,n):
    """perkiraan kotak wajah [x,y,w,h] tiap 0,25 dtk dari masker orang: puncak kepala sampai leher. Dipakai cek.mjs untuk menolak teks yang menutup wajah."""
    R=[]
    for i in range(1,n+1,max(1,round(fps/4))):
        m=cv2.imread(f'{d}/{i:04d}.webp',-1);R.append(None)
        if m is None:continue
        z=8;a=(cv2.resize(m[...,3],(FW//z,FH//z),interpolation=cv2.INTER_AREA)>128).astype('u1');k,L,T,_=cv2.connectedComponentsWithStats(a)
        if k<2:continue
        a=L==1+int(T[1:,4].argmax());y0=int(np.flatnonzero(a.any(1))[0]);x=int(np.median(np.flatnonzero(a[y0])));B=[]
        for y in range(y0,a.shape[0]):   # ruas yang memuat puncak kepala, diikuti ke bawah
            u=np.flatnonzero(np.diff(np.r_[0,a[y].astype('i1'),0]));r=next(((p,q) for p,q in zip(u[::2],u[1::2]) if p<=x<q),None)
            if r is None:break
            B.append(r);x=(r[0]+r[1])//2
        l=np.array([q-p for p,q in B],'f4')
        if len(l)<8:continue
        # lebar naik sampai pelipis, menyempit di leher, melebar di bahu
        atas=next((j for j in range(4,len(l)) if l[j]>=l[:j+1].max() and l[j:j+4].max()<=l[j]*1.03 and j>=.3*l[j]),None)
        if atas is None:continue
        ujung=min(len(l),atas+int(1.5*l[atas]));leher=atas+int(l[atas:ujung].argmin()) if ujung>atas+2 else atas;t=min(max(leher,int(.9*l[atas])),int(1.45*l[atas]),len(l)-1);p,q=B[atas];R[-1]=[int(v)*z for v in(p,y0,q-p,t)]
    ada=[r for r in R if r];tengah=lambda i:[int(np.median([R[j][c] for j in range(max(0,i-2),min(len(R),i+3)) if R[j]])) for c in range(4)]   # satu frame meleset tidak ikut
    return [tengah(i) if any(R[max(0,i-2):i+3]) else None for i in range(len(R))] if ada else []
from concurrent.futures import ThreadPoolExecutor
kolam=ThreadPoolExecutor(2);antre=[]
def simpan(f,a):   # WebP paling lama dari semua langkah: kerjakan di belakang, paling banyak 8 menunggu
    def kerja(im=np.dstack([np.zeros((*a.shape,3),np.uint8),a])):assert cv2.imwrite(f,im,[cv2.IMWRITE_WEBP_QUALITY,90]),f
    antre.append(kolam.submit(kerja))
    while len(antre)>8:antre.pop(0).result()
S='media/segs.json';segs=json.load(open(S)) if os.path.exists(S) else {}
so=ort.SessionOptions();so.intra_op_num_threads=max(1,(os.cpu_count() or 2)-1);contoh='--contoh' in sys.argv;pilih=[x for x in sys.argv[1:] if not x.startswith('--')];lembar=[]
for c in CL+P.get('extra',[]):
    s=c['id'];a=max(0,int(c['in']*fps)-2);b=int(c['out']*fps)+3
    if c.get('gambar') is False or (pilih and s not in pilih):continue
    kunci={'first':a,'n':b-a+1,'grade':G,'wall':wall,'src':P['src'],**({'olah':'cepat'} if CEPAT else {})}
    if not contoh and segs.get(s,{}).get('kunci')==kunci:
        if 'wajah' not in segs[s]:segs[s]['wajah']=kotak_wajah(f'media/{s}m',segs[s]['n']);json.dump(segs,open(S,'w'),indent=1)   # proyek lama
        print(s,'sudah');continue
    base='out/_c' if contoh else 'media/'+s
    if contoh:a=b=(a+b)//2
    D={k:base+k for k in ('','m','s','l')}
    for d in D.values():shutil.rmtree(d,ignore_errors=True);os.makedirs(d)
    q='flags=lanczos+accurate_rnd+full_chroma_inp+full_chroma_int'
    vf=(f"scale={q}:out_color_matrix=bt709:out_range=limited,format=yuv444p10le,hqdn3d=1.2:1.5:4:4,deband=1thr=0.010:2thr=0.010:3thr=0.010:range=20:blur=1,"
        +(f"scale={FW*UP}:{FH*UP}:{q},unsharp=7:7:0.55:5:5:0," if UP>1 else '')+"unsharp=3:3:0.35:3:3:0,format=yuv444p10le,"
        f"lutyuv=y='clip(64+876*(pow(max(val-64,0)/876,{G['gamma']})*{G['gain']}+({G['lift']})),64,940)':u='clip((val-512)*{G['sat']}+512,64,960)':v='clip((val-512)*{G['sat']}+512,64,960)',"
        f"scale={q}:in_color_matrix=bt709:out_color_matrix=bt601:in_range=limited:out_range=full,format=yuvj420p")
    p=sp.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{FW}x{FH}','-r','30','-i','-','-vf',vf,'-q:v','2',D['']+'/%04d.jpg'],stdin=sp.PIPE)
    ses=ort.InferenceSession(rvm,so);h=[np.zeros((1,1,1,1),'f')]*4;v=cv2.VideoCapture(SRC);v.set(cv2.CAP_PROP_POS_FRAMES,a);n=0;t0=time.time()
    lut=np.clip(255*((np.arange(256)/255)**G['gamma']*G['gain']+G['lift']),0,255).astype(np.uint8);dr=np.array([min(1.,576/min(max(FW,FH),960 if CEPAT else 1e9))],'f');row=[]
    for _ in range(b-a+1):
        ok,f=v.read()
        if not ok:break
        n+=1;kc_=min(1.,960/max(FW,FH)) if CEPAT else 1.;x=np.power(cv2.cvtColor(f if kc_==1 else cv2.resize(f,None,fx=kc_,fy=kc_,interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2RGB).astype(np.float32).transpose(2,0,1)[None]/255,.62)
        for _ in range(3 if n==1 else 1):
            o=ses.run(None,{'src':x,'r1i':h[0],'r2i':h[1],'r3i':h[2],'r4i':h[3],'downsample_ratio':dr});h=o[2:6]
        mk_=(o[1][0,0]*255).astype(np.uint8);al=mk_ if mk_.shape==(FH,FW) else cv2.resize(mk_,(FW,FH),interpolation=cv2.INTER_CUBIC);simpan(f"{D['m']}/{n:04d}.webp",mk_);
        sm=cv2.GaussianBlur(cv2.resize(al,q4,interpolation=cv2.INTER_AREA),(0,0),9);im=np.zeros((q4[1],q4[0],4),np.uint8);im[...,3]=(sm*.62).astype(np.uint8);cv2.imwrite(f"{D['s']}/{n:04d}.webp",im,[cv2.IMWRITE_WEBP_QUALITY,92])
        if wall:f=dinding(f,al)
        p.stdin.write(f.tobytes());lo=cv2.LUT(cv2.GaussianBlur(cv2.resize(f,q8,interpolation=cv2.INTER_AREA),(0,0),5),lut);cv2.imwrite(f"{D['l']}/{n:04d}.jpg",lo,[cv2.IMWRITE_JPEG_QUALITY,94])
        if n%60==0:print(s,n,'/',b-a+1,f'{(time.time()-t0)/n:.2f} dtk/frame',flush=True)
    p.stdin.close();p.wait();[j.result() for j in antre];antre.clear()
    if contoh:
        g=cv2.resize(cv2.imread(D['']+'/0001.jpg'),(FW//3,FH//3),interpolation=cv2.INTER_AREA);k=cv2.resize(al,(FW//3,FH//3))[...,None]/255.;lembar.append(np.hstack([cv2.resize(f,(FW//3,FH//3)),g,(g*k+np.array([90,200,60])*(1-k)).astype(np.uint8)]));[shutil.rmtree(d) for d in D.values()];continue
    if wall:
        os.makedirs('media/ext',exist_ok=True);fs=sorted(os.listdir(D['']))[::max(1,n//8)];row=np.mean([cv2.resize(cv2.imread(D['']+'/'+x)[2:14].astype(np.float32).mean(0)[None],(FW,1),interpolation=cv2.INTER_AREA) for x in fs],0)
        row=cv2.GaussianBlur(np.pad(row,((0,0),(60,60),(0,0)),mode='edge'),(121,1),30)[:,60:-60];g=np.linspace(0,1,1400)[:,None,None];im=row*(.42+.58*g**.75)+(np.random.default_rng(2).random((1400,FW,1))-.5)*2.2;cv2.imwrite(f'media/ext/{s}.jpg',np.clip(im,0,255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,96])
    # kamera sumber sudah pindah sebelum potongan habis: tahan gambar di frame terakhir sebelum pindah (suara tetap)
    kc=[cv2.resize(cv2.imread(f"{D['l']}/{q:04d}.jpg",0),(96,54)).astype('f4') for q in range(max(1,n-7),n+1)];pd=[q for q in range(1,len(kc)) if np.abs(kc[q]-kc[q-1]).mean()>12];akhir={'akhir':n-len(kc)+pd[0]} if pd else {}
    if pd:print(s,'kamera sumber pindah di ujung klip: gambar ditahan di frame',akhir['akhir'],flush=True)
    kunci['n']=b-a+1;segs=json.load(open(S)) if os.path.exists(S) else {};segs[s]={'fps':fps,'first':a,'n':n,'w':FW,'h':FH,'wall':wall,'wajah':kotak_wajah(D['m'],n),'kunci':kunci,**akhir};json.dump(segs,open(S,'w'),indent=1);print(s,'selesai',n,'frame',f'{time.time()-t0:.0f} dtk',flush=True)
if contoh:cv2.imwrite('out/contoh_footage.jpg',np.vstack(lembar));print('out/contoh_footage.jpg: asli | hasil | masker orang di atas hijau')
