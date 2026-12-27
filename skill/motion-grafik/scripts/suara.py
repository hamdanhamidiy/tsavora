"""Musik dan efek suara dari video.json, tanpa berkas luar.   python3 suara.py [--solo musik|sfx]
Keluaran audio/campur.wav (48 kHz stereo, -14 LUFS). Waktu efek: "t" detik atau "k" ketukan.
musik: {"gaya": "cerah|tegas|gelap|lembut|hangat", "kunci": -5..6, "drum": ketuk mulai, "sela": [ketuk, ketuk], "akhir": ketuk akor penutup}
       atau {"file": "audio/lagu.mp3", "mulai": 0, "keras": -18}; atau null
narasi: [{"file": "audio/n1.mp3", "t": 0.4}]  musik menunduk sendiri saat ada narasi
sfx:   {"k": 8, "s": "duk", "g": 1, "pan": 0, "d": lama, "n": nada}   jenis: wus sapu naik duk dum klik pop detak ketik kilau riak balik jatuh"""
import sys,json,os,subprocess as sp,numpy as np,scipy.signal as sg,hashlib,wave
V=json.load(open('video.json'));R=48000;D=float(V['dur']);N=int(D*R);X=N+3*R;BPM=V.get('bpm',120);kt=60/BPM;m=V.get('musik');rng=np.random.default_rng(int(hashlib.md5(V['judul'].encode()).hexdigest()[:8],16));solo=sys.argv[2] if '--solo' in sys.argv else None
f=lambda n:440*2**((n-69)/12)
sos=lambda x,c,t,o=2:sg.sosfilt(sg.butter(o,np.clip(c,15,R*.46),t,fs=R,output='sos'),x)
lp=lambda x,c,o=2:sos(x,c,'low',o);hp=lambda x,c,o=2:sos(x,c,'high',o);bp=lambda x,a,b,o=2:sos(x,[a,b],'band',o)
T=lambda d:np.arange(int(d*R))/R
fade=lambda x,a=.004,b=.02:x*np.minimum(1,np.arange(len(x))/(a*R+1))*np.minimum(1,np.arange(len(x))[::-1]/(b*R+1))
bising=lambda d:rng.standard_normal(int(d*R))
def put(B,t,x,g=1,p=0):
    i=int(t*R)
    if i<0:x=x[-i:];i=0
    n=min(len(x),len(B)-i)
    if n<=0:return
    a=(np.clip(p,-1,1)+1)*np.pi/4;B[i:i+n,0]+=x[:n]*g*np.cos(a)*1.3;B[i:i+n,1]+=x[:n]*g*np.sin(a)*1.3
# ================= musik =================
mus=np.zeros((X,2));pd=np.zeros((X,2))
GAYA={ # akor (derajat setengah nada dari kunci C + jenis), bunyi petikan, kerasnya drum, tepuk, hihat, bas
 'cerah':dict(ak=[[5,'M7'],[9,'m7'],[0,'M9'],[7,'6']],petik=.06,pola=[0,2,1,3,2,0,3,1],drum=.5,tepuk=.14,hat=.055,bas='jalan',cut=1500,kick=46),
 'tegas':dict(ak=[[9,'m7'],[5,'M7'],[2,'m7'],[7,'6']],petik=.035,pola=[0,0,2,0,3,0,2,1],drum=.62,tepuk=.24,hat=.07,bas='sinkop',cut=2200,kick=48),
 'gelap':dict(ak=[[9,'m9'],[9,'m9'],[5,'M7'],[4,'m7']],petik=.04,pola=[0,3,2,3,1,3,2,3],drum=.58,tepuk=.1,hat=.04,bas='panjang',cut=750,kick=42),
 'lembut':dict(ak=[[0,'M9'],[4,'m7'],[5,'M7'],[7,'6']],petik=.085,pola=[0,1,2,3,2,1,3,2],drum=.26,tepuk=.05,hat=.03,bas='panjang',cut=1100,kick=50),
 'hangat':dict(ak=[[2,'m9'],[7,'6'],[0,'M7'],[9,'m7']],petik=.06,pola=[0,2,3,1,2,3,0,2],drum=.46,tepuk=.16,hat=.06,bas='sinkop',cut=1300,kick=47)}
AK={'M7':[0,4,7,11],'m7':[0,3,7,10],'M9':[0,4,7,14],'m9':[0,3,10,14],'6':[0,4,7,9]}
def akor(i,G,kunci):
    d,j=G['ak'][i%4];n=[48+d+kunci+q for q in AK[j]];n=[x-12 if x>64+kunci/2 else x for x in n];return sorted(x+12 if x<52 else x for x in n),(36+(d+kunci)%12 if (d+kunci)%12<8 else 24+(d+kunci)%12)
def tendang(b,g):t=T(.32);put(mus,b,fade(np.sin(2*np.pi*(NG['kick']*t+(150-NG['kick'])/38*(1-np.exp(-38*t))))*np.exp(-t*10),.001),g)
akhir=None;tunduk=np.ones(X)
if m and 'file' not in m:
    NG=GAYA[m.get('gaya','cerah')];ku=m.get('kunci',0);kd=m.get('drum',4);ak=m.get('akhir');akhir=ak*kt if ak is not None else None;sela=m.get('sela') or [1e9,1e9];Lk=4*kt;ujung=akhir if akhir is not None else D
    nk=int(np.ceil(ujung/Lk));kicks=[]
    for i in range(nk):
        t0=i*Lk;d=min(Lk,ujung-t0)
        if d<.05:continue
        n,b=akor(i,NG,ku);ramai=t0/kt+.01>=kd and not(sela[0]<=t0/kt<sela[1]);t=T(d+.18);x=np.zeros((len(t),2))
        for q in n:
            for dt,p in((-.07,0),(.07,1),(0,0),(0,1)):x[:,p]+=sg.sawtooth(2*np.pi*f(q+dt)*t+rng.random()*6)*.25
        x=np.stack([fade(lp(x[:,p],NG['cut']*(1 if ramai else .5)),.1,.2) for p in(0,1)],1);j=int(t0*R);pd[j:j+len(t)]+=x*(.062 if ramai else .05)
        for q in range(16):
            tq=t0+q*kt/4;kq=tq/kt
            if tq>=ujung-kt*.9:break
            if kq<kd and q%2:continue
            nn=n[NG['pola'][q%8]]+12+(12 if q%8 in(3,6) and i%2 else 0);tt=T(.42);y=(np.sin(2*np.pi*f(nn)*tt)+.35*np.sin(4*np.pi*f(nn)*tt)*np.exp(-tt*18))*np.exp(-tt*(11 if NG['petik']<.08 else 7))
            for e in range(3):put(pd,tq+e*kt*.75,fade(y),NG['petik']*.42**e,(-.5 if(q+e)%2 else .5))
            if ramai:
                if q%4==0:kicks.append(tq);tendang(tq,NG['drum'])
                if q%4==2:put(mus,tq,hp(bising(.05),8500)*np.exp(-T(.05)*70),NG['hat'],.2)
                if q%8==4:put(mus,tq,bp(bising(.16),1100,6500)*np.exp(-T(.16)*26),NG['tepuk'])
                bb=NG['bas'];ada=(bb=='jalan' and q%2==0) or (bb=='sinkop' and q in(0,3,6,8,11,14)) or (bb=='panjang' and q in(0,8))
                if ada:tt=T(kt*(1.8 if bb=='panjang' else .45));put(pd,tq,fade(np.tanh(1.6*np.sin(2*np.pi*f(b)*tt)+.35*np.sin(4*np.pi*f(b)*tt)),.005,.06),.17)
            elif kq+.01>=kd and q%8==0:tendang(tq,NG['drum']*.6)
    for k in kicks:i=int(k*R);e=1-.6*np.exp(-np.arange(int(.38*R))/R*11);tunduk[i:i+len(e)]=np.minimum(tunduk[i:i+len(e)],e)
    if akhir is not None:
        cut=int(akhir*R);pd[cut:]*=np.exp(-np.arange(X-cut)/R*9)[:,None];t=T(min(2.6,D-akhir+.4));c=(0+ku)
        for j,q in enumerate([48,55,60,64,67,72,79]):put(mus,akhir+j*.004,fade((np.sin(2*np.pi*f(q+c)*t)+.3*np.sin(4*np.pi*f(q+c)*t)*np.exp(-t*6))*np.exp(-t*1.7),.004,.5),.085,(j%3-1)*.5)
        tendang(akhir,.44)
    mus+=pd*tunduk[:,None]
elif m:
    b=sp.run(['ffmpeg','-v','error','-ss',str(m.get('mulai',0)),'-i',m['file'],'-t',str(D),'-ac','2','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout;x=np.frombuffer(b,np.float32).reshape(-1,2).astype(float);x=x/(np.sqrt((x**2).mean())+1e-9)*10**(m.get('keras',-18)/20);mus[:len(x)]+=x;k=min(len(x),int(1.2*R));mus[len(x)-k:len(x)]*=np.linspace(1,0,k)[:,None]
# ================= efek =================
out=np.zeros((X,2))
def wus(d,a,b,puncak=.6):
    n=int(d*R);x=bising(d)[:n];u=np.arange(n)/n;c=np.where(u<puncak,a+(b-a)*(u/puncak)**2,b+(a-b)*((u-puncak)/(1-puncak+1e-9)));o=np.zeros(n);z=None
    for i in range(0,n,512):
        s=slice(i,min(n,i+512));cc=float(np.clip(c[s].mean(),60,14000));q=sg.butter(2,[cc*.6,min(cc*1.6,20000)],'band',fs=R,output='sos');z=np.zeros((q.shape[0],2)) if z is None else z;o[s],z=sg.sosfilt(q,x[s],zi=z)
    return o*np.where(u<puncak,(u/puncak)**2.2,((1-u)/(1-puncak+1e-9))**1.6)
def nada(n,d=.12,s=5):t=T(d);return fade(np.sin(2*np.pi*(f(n)*t+f(n)*.5/60*(1-np.exp(-60*t))*s*.4))*np.exp(-t*(5.4/d)),.001,.01)
def klik():t=T(.035);return bp(bising(.035),1800,7000)*np.exp(-t*190)+.5*np.sin(2*np.pi*1900*t)*np.exp(-t*160)
def duk(a=62,d=.26):t=T(d);u=T(.03);return fade(np.tanh(2*np.sin(2*np.pi*(a*t+a*1.8/45*(1-np.exp(-45*t))))*np.exp(-t*16)),.001)+.3*np.pad(bp(bising(.03),500,2500)*np.exp(-u*150),(0,len(t)-len(u)))
SK=[0,2,4,7,9,12,14,16,19,21,24]
# (bunyi, keras dasar, geser mulai supaya puncaknya jatuh tepat di t)
def buat(s,q):
    d=q.get('d');n=q.get('n')
    if s=='wus':d=d or .44;return[(wus(d,350,4200,.5),.2,-d*.5)]          # benda atau kamera lewat; puncak tepat di t
    if s=='sapu':d=d or .3;return[(wus(d,900,3200,.5),.08,-d*.5)]          # gerak kecil, kata masuk
    if s=='naik':d=d or .6;return[(wus(d,250,6500,.94),.26,-d*.94)]        # menuju puncak, berhenti tepat di t
    if s=='duk':return[(duk(),.48,0)]                                       # benda kecil mendarat
    if s=='dum':t=T(d or 1.);return[(fade(np.sin(2*np.pi*(38*t+70/20*(1-np.exp(-20*t))))*np.exp(-t*4.2),.002),.55,0),(duk(50,.3),.3,0)]  # hentakan besar
    if s=='klik':return[(klik(),.55,0)]
    if s=='pop':return[(nada(n or 76,.16),.24,0)]                            # benda lahir
    if s=='detak':return[(klik(),.1,0)]
    if s=='ketik':d=d or 1;j=int(d/.055);return[(klik()*(.7+.5*rng.random()),.09,i*.055+rng.random()*.02) for i in range(j)]
    if s=='kilau':return[(nada((n or 72)+SK[i],.3,1),.085,i*.045) for i in range(q.get('jml',6))]   # angka naik, sel terisi, cahaya
    if s=='riak':return[(nada(n or 64,.35,2),.16,0),(wus(.4,300,1800,.1),.05,0)]
    if s=='balik':return[(wus(.24,600,3600,.5),.14,-.12),(klik(),.2,0)]      # saklar, kartu dibalik
    if s=='jatuh':d=d or .5;t=T(d);return[(fade(np.sin(2*np.pi*np.cumsum(np.linspace(900,180,len(t)))/R)*np.linspace(.2,1,len(t))**2,.02,.01),.05,-d)]
    raise SystemExit('jenis efek tidak dikenal: '+s)
jml=0
for q in V.get('sfx',[]):
    t=q['t'] if 't' in q else q['k']*kt
    for x,g,o in buat(q['s'],q):put(out,t+o,x,g*q.get('g',1),q.get('pan',0))
    jml+=1
# ================= narasi, ruang, master =================
nar=np.zeros((X,2))
for q in V.get('narasi') or []:
    b=sp.run(['ffmpeg','-v','error','-i',q['file'],'-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout;x=np.frombuffer(b,np.float32).astype(float)
    if not len(x):raise SystemExit('narasi tidak terbaca: '+q['file'])
    x=hp(x,75);e=np.abs(x);x=x/(np.sqrt((x[e>e.max()*.08]**2).mean())+1e-9)*.12*q.get('g',1);put(nar,q.get('t',q.get('k',0)*kt),np.tanh(x*1.6)/1.6,1/(1.3*np.cos(np.pi/4)))
if V.get('narasi'):
    # musik diukur terhadap suara orang: 14 dB di bawahnya selagi bicara, 9 dB di bawahnya di sela kalimat. Bas di bawah 100 Hz tidak dihitung karena tidak menutupi ucapan
    ada=np.abs(nar[:,0])>.012;e=sg.sosfiltfilt(sg.butter(2,3.5,'low',fs=R,output='sos'),ada.astype(float));e=np.clip(e*1.5,0,1)[:,None]
    ker=lambda x,a:np.sqrt((hp(x.mean(1),100)[a]**2).mean())+1e-9;tgh=np.stack([bp(mus[:,p],300,4200) for p in(0,1)],1);mus=mus-tgh*.3*e
    rv=ker(nar,ada);sepi=ker(mus[:N],np.ones(N,bool));gs=min(1,rv*10**(-9/20)/sepi);gb=min(gs,rv*10**(-14/20)/ker(mus,ada));mus=mus*(gs*(1-e)+gb*e);ks=ker(out,ada);out=out*(1-(1-min(.6,rv*10**(-17/20)/ks))*e)
ir=rng.standard_normal((int(1.1*R),2))*np.exp(-T(1.1)*6.5)[:,None];ir=np.stack([hp(lp(ir[:,p],6500),350) for p in(0,1)],1);ir/=np.sqrt((ir**2).sum(0));wet=np.stack([sg.fftconvolve((out*.5+(mus*.28 if m and 'file' not in m else 0))[:,p],ir[:,p])[:X] for p in(0,1)],1)
A=mus*.92 if solo=='musik' else out+wet*.42 if solo=='sfx' else out+mus*.92+wet*.42+nar;x=np.stack([hp(A[:N,p],28) for p in(0,1)],1)
def lufs(x): # BS.1770, gerbang -10
    b1,a1=[1.53512485958697,-2.69169618940638,1.19839281085285],[1,-1.69065929318241,.73248077421585];b2,a2=[1,-2,1],[1,-1.99004745483398,.99007225036621];y=np.stack([sg.lfilter(b2,a2,sg.lfilter(b1,a1,x[:,p])) for p in(0,1)],1);w=int(.4*R);c=np.cumsum(np.vstack([[0,0],y**2]),0);i=np.arange(0,max(1,len(y)-w),w//4);P=((c[np.minimum(i+w,len(y))]-c[i])/w).sum(1);L=-.691+10*np.log10(P+1e-12);g=P[L>-70];g=g[-.691+10*np.log10(g)>-.691+10*np.log10(g.mean())-10] if len(g) else np.array([1e-9]);return -.691+10*np.log10(g.mean())
g=10**((-14-lufs(x))/20)
for _ in range(3): # pembatas puncak lembut, lalu samakan kerasnya lagi
    y=x*g;e=np.max(np.abs(y),1);w=int(.004*R);pk=np.maximum.reduceat(e,np.arange(0,len(e),w));pk=np.maximum(pk,np.maximum(np.r_[pk[1:],0],np.r_[0,pk[:-1]]));gr=np.interp(np.arange(len(e)),np.arange(len(pk))*w+w/2,np.minimum(1,.8/np.maximum(pk,1e-9)));y=np.clip(y*gr[:,None],-.86,.86);g*=10**((-14-lufs(y))/20)
k=min(N,int(.4*R));y[-k:]*=(np.linspace(1,0,k)**1.5)[:,None]
os.makedirs('audio',exist_ok=True);w=wave.open('audio/campur.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((y*32767).astype('<i2').tobytes());w.close()
r=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);s=f'audio/campur.wav  {D:g} dtk, {lufs(y):.1f} LUFS, puncak {20*np.log10(np.abs(y).max()):.1f} dB, {jml} efek'
if V.get('narasi'):s+=f', suara orang {20*np.log10(ker(nar[:N],ada[:N])/ker((mus*.92+out+wet*.42)[:N],ada[:N])):.0f} dB di atas musik dan efek (sehat 8-15)'
print(s)
