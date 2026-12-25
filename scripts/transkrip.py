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
cl=lambda s:re.sub(r'[^\w]','',s.lower());out=[]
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
    if len(W)>2.2*len(K)+3 or not K:W=[k[0] for k in K]   # Whisper mengarang saat hening: percayai CTC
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
