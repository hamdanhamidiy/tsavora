"""out/suara.wav + out/acara.json -> out/mix.wav (48 kHz stereo, -14 LUFS, puncak aman). python3 campur.py
Musik hanya dipasang kalau naskah.json berisi "musik":{"berkas":"audio/lagu.mp3","keras":-26,"mulai":0}."""
import json,os,subprocess as sp,numpy as np
from scipy.signal import fftconvolve
import sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import bunyi as B
if not os.path.exists('out/acara.json'):sys.exit('out/acara.json belum ada. Jalankan dulu: node alat/cek.mjs')
SR=B.SR;N=json.load(open('naskah.json'));A=json.load(open('out/acara.json'));n=int(round(A['dur']*SR));rng=np.random.default_rng(3)
def baca(f,c=2):return np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-vn','-ac',str(c),'-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,'<f4').astype('f8').reshape(-1,c)
def st(x):return x if x.ndim==2 else np.stack([x,x],1)
def sendiri(k):
    for e in('wav','mp3','m4a','ogg'):
        if os.path.exists(f'audio/sfx/{k}.{e}'):return f'audio/sfx/{k}.{e}'
v=baca('out/suara.wav',1)[:,0];v=np.pad(v,(0,max(0,n-len(v))))[:n];fx=np.zeros((n,2));am=np.zeros((n,2))
for q in A['acara']:
    k=q['jenis'];f=sendiri(k) or (k if os.path.isfile(k) else None)
    if f:x=B.nm(baca(f));g=.24
    elif k in B.EFEK:x=st(getattr(B,k)(**({'lama':q['lama']} if q.get('lama') else {})));g=B.EFEK[k]
    else:raise SystemExit(f'Bunyi "{k}" tidak ada. Pilihan: {", ".join(B.EFEK)}. Atau taruh rekaman di audio/sfx/{k}.mp3')
    i=int((q['t']-B.PUNCAK.get(k,0))*SR);x=x[max(0,-i):];i=max(0,i);x=x[:max(0,n-i)];fx[i:i+len(x)]+=x*g*q.get('keras',1)
for q in A['ambien']:
    for k in q['jenis'].split('+'):
        d=q['b']-q['a']+.3;f=sendiri(k)
        if f:x=baca(f);x=B.nm(np.tile(x,(int(d*SR/len(x))+1,1))[:int(d*SR)]);g=.08
        elif k in B.SUASANA:x=getattr(B,k)(d);g=B.SUASANA[k]
        else:raise SystemExit(f'Suasana "{k}" tidak ada. Pilihan: {", ".join(B.SUASANA)}')
        h=int(.15*SR);e=np.ones(len(x));e[:h]=np.linspace(0,1,h);e[-h:]=np.linspace(1,0,h);i=int((q['a']-.15)*SR);x=x*e[:,None];x=x[max(0,-i):];i=max(0,i);x=x[:max(0,n-i)];am[i:i+len(x)]+=x*g/max(.2,np.sqrt((x**2).mean())*4)
ir=np.stack([B.nz(int(1.1*SR)) for _ in(0,1)],1)*np.exp(-np.arange(int(1.1*SR))/SR*6)[:,None];ir=B.hp(B.lp(ir,5200),260);ir/=np.sqrt((ir**2).sum(0));fx=fx+np.stack([fftconvolve(fx[:,c],ir[:,c])[:n] for c in(0,1)],1)*.16
e=np.sqrt(np.maximum(B.lp(v**2,7),0));tunduk=np.clip(e/.1,0,1)[:,None];mu=np.zeros((n,2));m=N.get('musik')
if m:x=baca(m['berkas'])[int(m.get('mulai',0)*SR):];x=np.tile(x,(n//len(x)+1,1))[:n];u=np.arange(n)/SR;mu=x*10**(m.get('keras',-26)/20)/(np.sqrt((x**2).mean())+1e-9)*(np.clip(u/.4,0,1)*np.clip((n/SR-u)/1.2,0,1))[:,None]*(1-.45*tunduk)
db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);s=e>.03;bisu=not s.any();SAS=-22 if bisu else -14;r=99. if bisu else db(v[s])-db((fx+am+mu).mean(1)[s])  # latar terlalu keras: kecilkan sampai suara 12,5 dB di atasnya
if r<12.5:q=10**((r-12.5)/20);fx,am,mu=fx*q,am*q,mu*q;r=12.5
mix=v[:,None]+fx*(1-.32*tunduk)+am*(1-.3*tunduk)+mu;f=int(.25*SR);mix[-f:]*=np.linspace(1,0,f)[:,None]
def L(p):return float(sp.run(f'ffmpeg -hide_banner -i {p} -af ebur128 -f null - 2>&1 | grep " I:" | tail -1',shell=True,capture_output=True,text=True).stdout.split()[1])
sp.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','out/_m.wav'],input=mix.astype('<f4').tobytes(),check=True);g=SAS+.3-max(-60,L('out/_m.wav'))
for _ in range(3):
    sp.run(['ffmpeg','-v','error','-y','-i','out/_m.wav','-af',f'volume={g:.2f}dB,alimiter=limit=0.84:attack=3:release=70:level=0,aresample={SR}','-c:a','pcm_s16le','out/mix.wav'],check=True);h=L('out/mix.wav')
    if abs(h-SAS)<.4 or h<-60:break
    g+=SAS-h
os.remove('out/_m.wav')
print(f"out/mix.wav {A['dur']:.2f} dtk, {h:.1f} LUFS, {len(A['acara'])} efek, "+('tanpa suara orang' if bisu else f'suara {r:.1f} dB di atas latar (sehat: di atas 12)'))
