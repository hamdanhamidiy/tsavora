"""Transkrip + waktu tiap kata -> words.json [{t,e,w}] dalam waktu video mentah.
  python3 transkrip.py mentah.mp4 --bahasa id           Whisper turbo (teks) + model CTC (waktu); gratis, jalan di mesin ini, unduhan pertama sekitar 850 MB
Selalu baca hasilnya dan betulkan ejaan di words.json; waktunya jangan diubah kecuali jelas salah."""
import sys,json,os,subprocess as sp,difflib,re
def simpan(o):
    json.dump(o,open('words.json','w'),ensure_ascii=False,indent=0);L='';p=0
    for k in o:
        if k['t']-p>.7:L+='\n'
        L+=f"{k['w']}@{k['t']:.2f} ";p=k.get('e',k['t'])
    print(L.strip());print(f'\n{len(o)} kata -> words.json')
import numpy as np
from scipy.signal import butter,sosfilt
import sherpa_onnx as so
src=sys.argv[1];lang=sys.argv[sys.argv.index('--bahasa')+1] if '--bahasa' in sys.argv else 'id'
M=os.path.expanduser(os.environ.get('MODEL_DIR','~/.cache/edit-video-pro'));os.makedirs(M,exist_ok=True)
def model(n):
    d=f'{M}/{n}'
    if not os.path.isdir(d):
        print('mengunduh',n,flush=True);sp.run(f'curl -sSfL https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/{n}.tar.bz2 | tar xj -C {M}',shell=True,check=True)
    return d
a=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',src,'-vn','-ac','1','-ar','16000','-f','s16le','-'],capture_output=True,check=True).stdout,'<i2').astype('f4')/32768
a=sosfilt(butter(2,90,'high',fs=16000,output='sos'),a).astype('f4');n=1600;e=np.sqrt(np.convolve(a**2,np.ones(n)/n,'same')+1e-7);a=np.clip(a*np.clip(.09/e,.5,9),-1,1).astype('f4')
# potong di jeda paling sepi, tiap potongan 6-14 dtk
h=e[::160];cut=[0];N=len(h)
while N-cut[-1]>1400:
    s=cut[-1]+600;cut.append(s+int(np.argmin(np.convolve(h[s:s+800],np.ones(20)/20,'same'))))
cut.append(N)
d=model('sherpa-onnx-omnilingual-asr-1600-languages-300M-ctc-int8-2025-11-12');ctc=so.OfflineRecognizer.from_omnilingual_asr_ctc(model=d+'/model.int8.onnx',tokens=d+'/tokens.txt',num_threads=2)
d=model('sherpa-onnx-whisper-turbo');wh=so.OfflineRecognizer.from_whisper(encoder=d+'/turbo-encoder.int8.onnx',decoder=d+'/turbo-decoder.int8.onnx',tokens=d+'/turbo-tokens.txt',language=lang,task='transcribe',num_threads=2,tail_paddings=800)
def run(r,x):
    s=r.create_stream();s.accept_waveform(16000,x);r.decode_stream(s);return s.result
cl=lambda s:re.sub(r'[^\w]','',s.lower());out=[];tambalan=[]
mirip=lambda a,b:difflib.SequenceMatcher(None,a,b,autojunk=False).ratio()
def dengar(x,K,dalam=0):
    """dengarkan ulang bagian berisi kata CTC K. Hasil Whisper berubah-ubah menurut jendelanya: coba tiga jendela, lalu belah dua di jeda terlebar.
    Hasil = [kata]; kalau tidak ada yang mirip bunyi CTC, kata CTC apa adanya."""
    B=''.join(k[0] for k in K);s,f=K[0][1],K[-1][2];H=(0,[])
    for m,n in((.12,.3),(.25,.55),(.02,.12)):
        T=[w for w in run(wh,x[int(max(0,s-m)*16000):int((f+n)*16000)]).text.split() if cl(w)];H=max(H,(mirip(''.join(map(cl,T)),B),T),key=lambda h:h[0])
        if H[0]>.8:return H[1]
    if f-s>2.5 and len(K)>=4 and dalam<2 and H[0]<.72:
        b=max(range(1,len(K)),key=lambda n:K[n][1]-K[n-1][2]-.15*abs((K[n][1]-s)/(f-s)-.5)*(f-s));T=dengar(x,K[:b],dalam+1)+dengar(x,K[b:],dalam+1);H=max(H,(mirip(''.join(map(cl,T)),B)+.05,T),key=lambda h:h[0])
    return H[1] if H[0]>=.5 else [k[0] for k in K]
def lengkapi(W,K,x):
    """Whisper kadang berhenti di tengah dan membuang sisa kalimat. Bagian yang didengar model CTC (minimal 3 kata atau 12 huruf, dan 0,8 dtk) tetapi tidak ada padanannya di Whisper didengarkan ulang lalu disisipkan."""
    A=''.join(cl(w) for w in W);B=''.join(k[0] for k in K)
    # huruf di antara dua padanan: kalau jumlahnya sepadan berarti hanya beda ejaan, bukan hilang
    blok=[m for m in difflib.SequenceMatcher(None,A,B,autojunk=False).get_matching_blocks() if m.size>=3 or not m.size];pa=pb=0;lubang=[];sisip=[]
    for m in blok:
        if (m.b-pb)>=8 and (m.a-pa)<.5*(m.b-pb):lubang.append((pa,m.a,pb,m.b))
        pa,pb=m.a+m.size,m.b+m.size
    aw=np.cumsum([0]+[len(k[0]) for k in K]);bw=np.cumsum([0]+[len(cl(w)) for w in W])
    for a0,a1,b0,b1 in lubang:
        i=[n for n in range(len(K)) if min(aw[n+1],b1)-max(aw[n],b0)>=.6*(aw[n+1]-aw[n])]
        if not i or (len(i)<3 and b1-b0<12) or K[i[-1]][2]-K[i[0]][1]<.8:continue
        T=dengar(x,[K[n] for n in i]);u=[n for n in range(len(W)) if bw[n]>=a0 and bw[n+1]<=a1];p=u[0] if u else int(np.searchsorted(bw,a0,'left'))
        if T and p and mirip(cl(T[0]),cl(W[p-1]))>.75:T=T[1:]   # jendela lebar ikut menangkap kata tetangganya
        if T and p+len(u)<len(W) and mirip(cl(T[-1]),cl(W[p+len(u)]))>.75:T=T[:-1]
        sisip.append((p,len(u),T));tambalan.append((t0+K[i[0]][1],t0+K[i[-1]][2],' '.join(T)))
    for p,u,T in reversed(sisip):W[p:p+u]=T
    return W
for i,(p,q) in enumerate(zip(cut,cut[1:])):
    x=a[p*160:q*160];t0=p/100;r=run(ctc,x);K=[];cur='';st=la=0
    for k,t in zip(r.tokens,r.timestamps):
        if k in(' ','▁','|') or k.startswith('▁'):
            if cl(cur):K.append((cl(cur),st,la))
            cur=k.strip('▁| ');st=la=t
        else:
            if not cur:st=t
            cur+=k;la=t
    if cl(cur):K.append((cl(cur),st,la))
    W=run(wh,x).text.split();W=[w for w in W if cl(w)]
    nw,nk=sum(len(cl(w)) for w in W),sum(len(k[0]) for k in K)   # huruf, bukan kata: CTC sering menempelkan beberapa kata
    if not K or nw>1.9*nk+12:W=dengar(x,K) if K else []   # Whisper mengarang saat hening
    elif K:W=lengkapi(W,K,x)
    # jajarkan huruf demi huruf, lalu ambil waktu huruf pertama tiap kata
    A=''.join(cl(w) for w in W);B=''.join(k[0] for k in K);pos=[None]*(len(A)+1)
    tb=[k[1]+(k[2]-k[1])*j/max(1,len(k[0])-1) for k in K for j in range(len(k[0]))]
    for m in difflib.SequenceMatcher(None,A,B,autojunk=False).get_matching_blocks():
        for j in range(m.size):pos[m.a+j]=tb[m.b+j]
    c=0;R=[]
    for w in W:
        L=len(cl(w));z=[(j,x_) for j,x_ in enumerate(pos[c:c+L]) if x_ is not None];c+=L
        R.append([w,None if not z else max(0,z[0][1]-.07*z[0][0]),z[-1][1] if z else None])
    for j,r_ in enumerate(R):
        if r_[1] is None:
            L=next((R[k][2] for k in range(j-1,-1,-1) if R[k][2] is not None),0);H=next((R[k][1] for k in range(j+1,len(R)) if R[k][1] is not None),len(x)/16000);r_[1]=L+(H-L)*.4;r_[2]=L+(H-L)*.7
    for w,s,f in R:out.append({'t':round(t0+s,3),'e':round(t0+f+.08,3),'w':w})
    print(f'{i+1}/{len(cut)-1}',flush=True)
for i in range(1,len(out)):
    if out[i]['t']<=out[i-1]['t']:out[i]['t']=round(out[i-1]['t']+.05,3)
simpan(out)
if tambalan:
    print('\nSEMPAT HILANG, sudah ditambal. Dengarkan dan betulkan ejaannya di words.json:')
    for s,f,t in tambalan:print(f'  {s:.2f}-{f:.2f}  {t}')
