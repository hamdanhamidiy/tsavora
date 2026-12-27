"""Campur suara akhir -> out/mix.wav, dari bagian "audio" di project.json. python3 mix.py
"audio": {
  "music": {"file":"audio/musik.mp3","start":0,"keras":-25},     null = tanpa musik, "synth" = bantalan nada buatan sendiri
  "sfx": [{"t":2.5,"k":"whoosh","g":0.15,"d":0.5,"pan":[-0.8,0.8]}, {"t":"stres#1","k":"boom"}, {"t":4,"file":"audio/pintu.mp3","g":0.3}],
  "lufs": -14, "bersihkan": 7 }
t boleh detik atau kata ("kata#ke+geser"). Waktu = saat PUNCAK bunyi untuk whoosh/cahaya/naik, saat MULAI untuk lainnya. g kosong = kerasnya baku."""
import numpy as np,subprocess as sp,os,sys
from scipy.signal import fftconvolve
from scipy.ndimage import maximum_filter1d
import sfx as F
from sfx import SR,lp,hp,hz
from waktu import P,CL,DUR,T
A=P.get('audio',{});N=int(round(DUR*SR))
def baca(f,ch=2,a=0,d=None,af=None):
    if not os.path.exists(f):raise SystemExit(f'File suara tidak ada: {f}')
    c=['ffmpeg','-v','error']+(['-ss',f'{a:.4f}'] if a else [])+(['-t',f'{d:.4f}'] if d else [])+['-i',f,'-vn']+(['-af',af] if af else [])+['-ac',str(ch),'-ar',str(SR),'-f','f32le','-']
    return np.frombuffer(sp.run(c,capture_output=True,check=True).stdout,'<f4').astype('f8').reshape(-1,ch)
def tulis(f,x):sp.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac',str(x.shape[1]),'-i','-',f],input=x.astype('<f4').tobytes(),check=True)
os.makedirs('out',exist_ok=True)
# ---- suara orang, dirangkai dari klip dengan sambungan halus
v=np.zeros(N);bersuara=[c for c in CL if c.get('suara',True)] if P.get('src') else [];fd=int(.012*SR)
for c in bersuara:
    x=baca(P['src'],1,max(0,c['in']-.012),c['out']-c['in']+.024)[:,0];e=np.ones(len(x));e[:2*fd]=np.sin(np.linspace(0,np.pi/2,2*fd));e[-2*fd:]*=np.cos(np.linspace(0,np.pi/2,2*fd))
    i=int(c['at']*SR)-(fd if c['in']>.012 else 0);j=max(0,-i);x=(x*e)[j:];i+=j;x=x[:max(0,N-i)];v[i:i+len(x)]+=x
ada=np.abs(v).max()>1e-4
def rata(x):   # samakan keras suara per kalimat tanpa mengangkat ruang kosong
    e=np.sqrt(np.maximum(lp(x**2,3),1e-12));k=e>max(e.max()*.06,1e-4)
    if not k.any():return x
    tgt=.105;g=np.where(k,np.clip(tgt/e,.3,12),np.nan)[::480];idx=np.arange(len(g));ok=~np.isnan(g);g=np.interp(idx,idx[ok],g[ok]);w=np.hanning(81);g=np.convolve(np.pad(g,40,mode='edge'),w/w.sum(),'valid');return x*np.interp(np.arange(len(x)),idx*480,g)
if ada:
    nr=A.get('bersihkan',7);tulis('out/_v.wav',v[:,None]);af='highpass=f=78,'+(f'afftdn=nr={nr}:nf=-52,' if nr else '')+'equalizer=f=260:t=q:w=1.1:g=-2,equalizer=f=3600:t=q:w=1:g=2.6,equalizer=f=9500:t=q:w=.8:g=1.5'
    y=baca('out/_v.wav',1,af=af)[:,0];y=np.pad(y,(0,max(0,N-len(y))))[:N]
    c=fftconvolve(y[::4],v[::4][::-1],'full');lag=(int(np.argmax(c))-len(v[::4])+1)*4   # filter menambah jeda: kembalikan supaya bibir pas
    if 0<abs(lag)<4800:y=np.roll(y,-lag)
    v=rata(y);v=np.tanh(v*1.6)/1.6;os.remove('out/_v.wav')
# ---- musik
mu=np.zeros((N,2));m=A.get('music');t=np.arange(N)/SR
if m=='synth':
    for q,a in ((38,.5),(50,.34),(57,.2),(65,.12),(69,.09),(76,.05)):
        for ch in (0,1):
            for dt in (-.0016,0,.0016):mu[:,ch]+=np.sin(2*np.pi*hz(q)*(1+dt*(1 if ch else -1))*t+F.rng.uniform(0,6.28))*a/3
    mu=lp(mu*(.75+.25*np.sin(2*np.pi*t/7.3))[:,None],900);m={'keras':-30}
elif m:
    af=[f"bass=g={m['bas']}:f=180"] if m.get('bas') else [];x=baca(m['file'],2,m.get('start',0),af=','.join(af) or None)
    if m.get('vokal') is not None:from redam import redam;x=redam(x,m['vokal'])
    while len(x)<N:   # ulangi dengan silang halus 1,5 dtk
        f=min(int(1.5*SR),len(x)//4);w=np.linspace(0,1,f)[:,None];x=np.vstack([x[:-f],x[-f:]*np.cos(w*np.pi/2)+x[:f]*np.sin(w*np.pi/2),x[f:]])
    mu=x[:N].copy()
if m:
    r=np.sqrt((mu**2).mean());mu*=10**(m.get('keras',-25)/20)/(r+1e-9);mu*=np.minimum(1,t/.4)[:,None]*np.minimum(1,(DUR-t)/1.4).clip(0,1)[:,None]
# ---- efek
bus=np.zeros((N,2))
for q in A.get('sfx',[]):
    at=T(q['t']);k=q.get('k')
    if q.get('file'):x=baca(q['file']);x=x/(np.abs(x).max()+1e-9);on=np.argmax(np.abs(x).max(1)>.05)/SR;x=x[int(on*SR):];at-=q.get('puncak',0);g=q.get('g',.25)
    else:
        if k not in F.JENIS:raise SystemExit(f'Efek "{k}" tidak dikenal. Pilihan: {", ".join(F.JENIS)}')
        kw={a:b for a,b in q.items() if a not in('t','k','g')};x=F.JENIS[k](**kw);d=len(x)/SR;at-=F.PUNCAK.get(k,lambda d:0)(q.get('d',d));g=q.get('g',F.BAKU[k])
    if x.ndim==1:pn=q.get('pan',0);pn=pn if isinstance(pn,(int,float)) else 0;x=np.stack([x*np.cos((pn+1)*np.pi/4)*1.414,x*np.sin((pn+1)*np.pi/4)*1.414],1)
    i=int(at*SR);x=x[max(0,-i):];i=max(0,i);x=x[:max(0,N-i)];bus[i:i+len(x)]+=x*g
ir=np.stack([F.nz(int(1.5*SR)) for _ in (0,1)],1)*np.exp(-np.arange(int(1.5*SR))/SR*4.6)[:,None];ir=hp(lp(ir,5200),260);ir/=np.sqrt((ir**2).sum(0));fx=bus+np.stack([fftconvolve(bus[:,c],ir[:,c])[:N] for c in (0,1)],1)*.17
# ---- suara orang selalu di depan: hanya pita suara di musik yang turun, bas dan kilau tetap
if ada:
    e=np.sqrt(np.maximum(lp(v**2,7),0));h=np.clip(e/.05,0,1)[::480];h=maximum_filter1d(h,31);w=np.hanning(25);h=np.convolve(np.pad(h,12,mode='edge'),w/w.sum(),'valid');h=np.interp(np.arange(N),np.arange(len(h))*480,h)[:,None]
    lo=lp(mu,260);hi=hp(mu,6500);mu=lo*(1-.25*h)+hi*(1-.35*h)+(mu-lo-hi)*(1-.70*h);fx=fx*(1-.38*np.clip(e/.10,0,1)[:,None])
mix=v[:,None]*.92+mu+fx*.95
L=lambda f:float(sp.run(f'ffmpeg -hide_banner -i {f} -af ebur128 -f null - 2>&1 | grep " I:" | tail -1',shell=True,capture_output=True,text=True).stdout.split()[1])
tulis('out/_m.wav',mix);asal=L('out/_m.wav');g=A.get('lufs',-14)+.3-asal if asal>-60 else 0
if asal<=-60:print('PERINGATAN: tidak ada suara sama sekali. Isi music atau sfx di project.json')
sp.run(['ffmpeg','-v','error','-y','-i','out/_m.wav','-af',f'volume={g:.2f}dB,alimiter=limit=0.84:attack=3:release=70:level=0,aresample={SR}','-c:a','pcm_s16le','out/mix.wav'],check=True);os.remove('out/_m.wav')
print(f'out/mix.wav  {DUR:.2f} dtk  {L("out/mix.wav"):.1f} LUFS')
if ada and m:
    from scipy.signal import butter,sosfiltfilt
    so=butter(4,[300,6000],"band",fs=SR,output="sos");a=e>.03;q=lambda x:20*np.log10(sosfiltfilt(so,x)[a].std()+1e-9);print(f"  di speaker HP (300-6000 Hz): suara {q(v*.92)-q(mu.mean(1)):.0f} dB di atas musik (pas: 13-18; di atas 20 musik nyaris tak terdengar di HP)")
    db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
    for c in bersuara:
        i,j=int(c['at']*SR),int(c['end']*SR);s=e[i:j]>.03
        if s.any():print(f"  {c['id']}: suara {db(v[i:j][s]):.0f} dB, musik {db(mu[i:j][s]):.0f} dB, selisih {db(v[i:j][s])-db(mu[i:j][s]):.0f} dB (sehat: 10-16)")
