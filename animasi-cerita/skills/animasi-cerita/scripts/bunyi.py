"""Efek suara dan suasana dari kode, 48 kHz stereo, puncak 1. Nama di EFEK dipakai pada bidikan.bunyi dan teks.sfx, nama di SUASANA pada set.ambien.
Punya rekaman sendiri? taruh di audio/sfx/<nama>.wav atau .mp3, otomatis dipakai menggantikan buatan kode."""
import numpy as np
from scipy.signal import butter,sosfiltfilt,sosfilt
SR=48000;rng=np.random.default_rng(11)
def _f(x,w,j):return sosfiltfilt(butter(2,w,j,fs=SR,output='sos'),x,axis=0)
lp=lambda x,f:_f(x,f,'low');hp=lambda x,f:_f(x,f,'high');bp=lambda x,a,b:sosfilt(butter(2,[a,min(b,22000)],'band',fs=SR,output='sos'),x,axis=0)
nz=lambda n,c=1:rng.standard_normal((n,c)) if c>1 else rng.standard_normal(n)
nm=lambda x:x/(np.abs(x).max()+1e-9)
def U(d):n=int(d*SR);return n,np.arange(n)/SR
def nada(f,u):return np.sin(2*np.pi*np.cumsum(f*np.ones_like(u))/SR)
def taruh(o,x,t,g=1,pan=0):
    i=int(t*SR);x=x[:max(0,len(o)-i)]
    if not len(x):return o
    if o.ndim==2:x=x if x.ndim==2 else np.stack([x*np.cos((pan+1)*np.pi/4)*1.3,x*np.sin((pan+1)*np.pi/4)*1.3],1)
    o[i:i+len(x)]+=x*g;return o
def wus(d=.42,lo=260,hi=6500,p=.5,**_):
    n,u=U(d);s=u/d;e=np.where(s<p,(s/p)**2.6,((1-s)/(1-p))**1.9);o=np.zeros((n,2));pn=np.linspace(-.7,.7,n)
    for c in(0,1):
        x=nz(n)
        for q,(a,b) in enumerate(((lo,lo*2.4),(lo*2.4,lo*6),(lo*6,hi))):o[:,c]+=bp(x,a,b)*np.exp(-((s-p*(.8+.12*q))/(.3-.05*q))**2)*(1,.8,.5)[q]
    o[:,0]*=np.cos((pn+1)*np.pi/4);o[:,1]*=np.sin((pn+1)*np.pi/4);return nm(o*e[:,None])
def wusLembut(**_):return wus(.6,180,3200,.45)
def buk(**_):n,u=U(.45);return nm(nada(46+110*np.exp(-u*30),u)*np.exp(-u*11)+.45*bp(nz(n),300,2600)*np.exp(-u*55))
def boom(**_):n,u=U(1.3);return nm(nada(36+90*np.exp(-u*22),u)*np.exp(-u*4)+.35*bp(nz(n),500,5000)*np.exp(-u*40)+.3*lp(nz(n),240)*np.exp(-u*5))
def pop(f=560,**_):n,u=U(.14);return nm(nada(f*(1+1.1*np.exp(-u*55)),u)*np.exp(-u*36)*np.minimum(1,u*900))
def klik(f=2400,**_):n,u=U(.05);return nm(bp(nz(n),f*.6,f*1.8)*np.exp(-u*170)+.4*nada(f*.5,u)*np.exp(-u*140))
def ting(f=1240,**_):n,u=U(.9);return nm(sum(a*nada(f*r,u)*np.exp(-u*k) for r,a,k in((1,1,5),(2.01,.45,8),(3.02,.2,12)))*np.minimum(1,u*700))
def salah(**_):n,u=U(.5);g=(u<.18)|((u>.22)&(u<.5));return nm(lp(np.sign(np.sin(2*np.pi*(150-25*(u>.2))*u)),1800)*g*np.minimum(1,(.5-u)*30))
def hitung(lama=1.,**_):
    o=np.zeros(int((lama+.5)*SR));t=0
    while t<lama:taruh(o,klik(1700+900*t/lama),t,.55+.3*t/lama);t+=.045+.03*(t/lama)**2
    return nm(taruh(o,ting(1500),lama,.8))
def koin(**_):
    o=np.zeros(int(.7*SR))
    for t,g,f in((0,1,1),(.075,.8,1.12),(.19,.45,1.05)):n,u=U(.5);taruh(o,sum(a*nada(q*f,u)*np.exp(-u*k) for q,a,k in((3150,1,13),(4870,.7,17),(7420,.4,24)))*np.minimum(1,u*2000),t,g)
    return nm(o)
def koinBanyak(**_):
    o=np.zeros((int(1.3*SR),2))
    for _ in range(18):taruh(o,koin(),rng.uniform(0,.7)**1.3,rng.uniform(.3,1),rng.uniform(-.7,.7))
    return nm(o)
def langkah(**_):n,u=U(.16);f=rng.uniform(.88,1.14);return nm(lp(nz(n),420*f)*np.exp(-u*42)*3+.35*bp(nz(n),900*f,3800)*np.exp(-np.abs(u-.02)*95))
def ketuk(**_):
    o=np.zeros(int(.75*SR))
    for t in(0,.17,.34):n,u=U(.2);taruh(o,nada(190,u)*np.exp(-u*42)+.5*bp(nz(n),300,1900)*np.exp(-u*70),t)
    return nm(o)
def pintu(**_):o=np.zeros(int(1.1*SR));n,u=U(.75);f=260+150*np.sin(u*5)+50*np.sin(u*31);taruh(o,bp(np.sign(nada(f,u))*(.4+.6*(np.sin(2*np.pi*23*u)>0)),500,3600)*np.sin(np.pi*u/.75),0,.45);return nm(taruh(o,buk(),.72,1))
def krak(**_):
    o=np.zeros(int(.7*SR))
    for _ in range(26):n,u=U(.05);taruh(o,bp(nz(n),rng.uniform(700,2200),rng.uniform(4000,9000))*np.exp(-u*150),.45*rng.uniform(0,1)**2.2,rng.uniform(.3,1))
    return nm(taruh(o,buk(),0,.7))
def pecah(**_):
    o=np.zeros((int(1.1*SR),2));n,u=U(.3);taruh(o,bp(nz(n),2200,14000)*np.exp(-u*24),0,.8)
    for _ in range(30):n,u=U(.25);taruh(o,nada(rng.uniform(2600,9000),u)*np.exp(-u*rng.uniform(18,50)),.6*rng.uniform(0,1)**1.7,rng.uniform(.1,.5),rng.uniform(-.8,.8))
    return nm(o)
def logam(f=1,**_):n,u=U(.6);return nm(sum(a*nada(q*f,u)*np.exp(-u*k) for q,a,k in((412,1,10),(1033,.8,13),(1721,.6,17),(2894,.5,24),(4410,.3,30)))+.5*bp(nz(n),1500,9000)*np.exp(-u*110))
def palu(**_):return nm(taruh(logam(1.5).copy(),buk(),0,.5))
def pedang(**_):n,u=U(.8);return nm(sum(a*nada(q*(1+.02*u),u) for q,a in((2950,1),(4310,.7),(6120,.5)))*np.exp(-u*5)*np.minimum(1,u*40)+.7*bp(nz(n),3500,13000)*np.exp(-u*13))
def gong(**_):n,u=U(3.2);return nm(sum(a*nada(q*(1+.006*np.sin(2*np.pi*3*u)),u)*np.exp(-u*k) for q,a,k in((98,1,1.1),(147,.8,1.4),(203,.6,1.8),(311,.4,2.4),(466,.25,3.4)))*np.minimum(1,u*60)+.2*bp(nz(n),200,1800)*np.exp(-u*9))
def lonceng(f=640,**_):n,u=U(2.2);return nm(sum(a*nada(f*r,u)*np.exp(-u*k) for r,a,k in((.5,.5,1.4),(1,1,2),(1.19,.5,2.6),(1.5,.35,3.2),(2,.5,4),(2.74,.25,6)))*np.minimum(1,u*900))
def petir(**_):
    n,u=U(3.);x=bp(nz(n),1200,11000)*np.exp(-u*17)*1.1+lp(nz(n),170)*9*(np.exp(-u*1.5)*(.6+.4*np.abs(lp(nz(n),6))/.02).clip(0,1.6));return nm(np.stack([x,np.roll(x,int(.011*SR))],1)*np.minimum(1,u*500)[:,None]*np.minimum(1,(3-u)*2)[:,None])
def kilat(**_):n,u=U(.5);return nm(bp(nz(n),2500,14000)*np.exp(-u*12)+.5*nada(2100,u)*np.exp(-u*9))
def ledak(**_):n,u=U(2.);return nm(lp(nz(n),900)*3*np.exp(-u*3.4)+nada(30+70*np.exp(-u*14),u)*np.exp(-u*3)+.4*bp(nz(n),800,7000)*np.exp(-u*12))
def cebur(**_):n,u=U(1.);o=bp(nz(n),400,7000)*np.exp(-u*6.5)*np.minimum(1,u*55);return nm(taruh(o,lp(nz(int(.3*SR)),300)*3*np.exp(-np.arange(int(.3*SR))/SR*16),0,.8))
def tetes(**_):n,u=U(.18);return nm(nada(900+1700*u/.18,u)*np.exp(-u*26)*np.minimum(1,u*600))
def kertas(**_):n,u=U(.34);return nm(bp(nz(n),1400,9500)*(.3+.7*np.abs(lp(nz(n),45))/(np.abs(lp(nz(n),45)).max()+1e-9))*np.minimum(1,u*70)*np.exp(-u*8))
def sret(**_):n,u=U(.3);return nm(bp(nz(n),1800,7500)*np.sin(np.pi*u/.3)**.7*(.7+.3*np.sin(2*np.pi*58*u)))
def jantung(**_):
    o=np.zeros(int(1.9*SR))
    for t,g in((0,1),(.24,.7),(.9,1),(1.14,.7)):n,u=U(.24);taruh(o,nada(52+36*np.exp(-u*40),u)*np.exp(-u*20),t,g)
    return nm(o)
def detak(**_):
    o=np.zeros(int(2.05*SR))
    for i in range(4):taruh(o,klik(2900 if i%2 else 2100),i*.5)
    return nm(o)
def peluit(**_):n,u=U(.75);return nm((nada(2850+70*np.sign(np.sin(2*np.pi*38*u)),u)+.2*bp(nz(n),2000,5000))*np.minimum(1,u*60)*np.minimum(1,(.75-u)*25))
def klakson(**_):n,u=U(.55);return nm(lp(np.sign(nada(415,u))+np.sign(nada(523,u)),3200)*np.minimum(1,u*90)*np.minimum(1,(.55-u)*40))
def peluitKereta(**_):n,u=U(1.7);return nm(sum(nada(f*(1+.012*np.minimum(1,u*5)),u) for f in(311,370,466,622))*np.minimum(1,u*9)*np.minimum(1,(1.7-u)*5)+.25*bp(nz(n),900,6000)*np.minimum(1,u*9)*np.minimum(1,(1.7-u)*5))
def mesin(**_):n,u=U(1.7);f=34+46*np.clip(u/1.1,0,1);x=np.sign(nada(f,u))*.6+np.sin(2*np.pi*np.cumsum(f*2.02)/SR);return nm(lp(x+.35*nz(n),900)*np.minimum(1,u*12)*np.minimum(1,(1.7-u)*3))
def tembak(**_):n,u=U(.9);return nm(bp(nz(n),250,9000)*np.exp(-u*28)+lp(nz(n),220)*3*np.exp(-u*9))
def cambuk(**_):o=wus(.24,500,9000,.8)[:,0];n,u=U(.3);o=np.concatenate([o,np.zeros(int(.3*SR))]);return nm(taruh(o,bp(nz(n),1800,14000)*np.exp(-u*60)*2,.19))
def tepuk(**_):
    o=np.zeros((int(2.2*SR),2))
    for _ in range(190):
        n,u=U(.045);t=rng.uniform(0,2);taruh(o,bp(nz(n),rng.uniform(700,1100),rng.uniform(2400,4200))*np.exp(-u*110),t,rng.uniform(.25,1)*min(1,t*5+.3)*min(1,(2.15-t)*1.6),rng.uniform(-.9,.9))
    return nm(o)
def riuh(d=1.8,**_):
    n,u=U(d);o=np.zeros((n,2))
    for _ in range(16):
        f=rng.uniform(140,330)*(1+.12*np.sin(2*np.pi*rng.uniform(2,5)*u+rng.uniform(0,6)));s=(np.cumsum(f)/SR%1)*2-1;F=rng.uniform(500,1000);x=bp(s,F*.7,F*1.4)+.6*bp(s,F*2,F*3)+.1*nz(n);taruh(o,x*np.clip(.5+.5*lp(nz(n),5)*18,0,1),0,rng.uniform(.4,1),rng.uniform(-.8,.8))
    return nm(o*(np.minimum(1,u*6)*np.minimum(1,(d-u)*2.5))[:,None])
def kilau(**_):
    o=np.zeros((int(1.3*SR),2))
    for i,q in enumerate((0,4,7,12,16,19,24)):taruh(o,ting(880*2**(q/12)),i*.055,.6,-.6+i*.2)
    return nm(o)
def tegang(d=1.8,**_):n,u=U(d);return nm((nada(55,u)+nada(58.3,u)+.5*nada(110.7,u)+.25*bp(nz(n),80,500))*(u/d)**1.6*np.minimum(1,(d-u)*14))
def jatuh(**_):n,u=U(.7);return nm(nada(1150*np.exp(-u*2.1),u)*np.minimum(1,u*40)*np.minimum(1,(.7-u)*20))
def lompat(**_):n,u=U(.3);return nm(nada(300+750*(u/.3)**.7,u)*np.exp(-u*6)*np.minimum(1,u*200)*np.minimum(1,(.3-u)*40))
def kuda(**_):
    o=np.zeros(int(1.2*SR))
    for i in range(8):taruh(o,nm(nada(330 if i%3 else 260,U(.07)[1])*np.exp(-U(.07)[1]*75)+.5*bp(nz(U(.07)[0]),600,2600)*np.exp(-U(.07)[1]*90)),(i//4)*.56+(i%4)*.125,.8+.2*(i%4==0))
    return nm(o)
def ayam(**_):n,u=U(.9);f=np.interp(u,[0,.12,.2,.34,.6,.9],[520,760,620,980,900,560]);s=(np.cumsum(f)/SR%1)*2-1;return nm(bp(s,900,3600)*np.interp(u,[0,.03,.12,.16,.22,.34,.7,.9],[0,1,.8,.15,.9,1,.8,0]))
# ---- suasana: fungsi(dur) panjang bebas
def _ayun(n,f,lo=.5):x=lp(nz(n+SR),f)[:n];return lo+(1-lo)*(.5+.5*x/(np.abs(x).max()+1e-9))
def hujan(d):n=int(d*SR);o=np.stack([bp(nz(n),900,9500)*.8+lp(nz(n),500)*.8 for _ in(0,1)],1);return nm(o*_ayun(n,.6,.8)[:,None])
def angin(d):n=int(d*SR);return nm(np.stack([bp(nz(n),160,900)*_ayun(n,.35,.25) for _ in(0,1)],1))
def laut(d):n=int(d*SR);u=np.arange(n)/SR;return nm(np.stack([bp(nz(n),90,1700)*(.45+.55*np.sin(2*np.pi*u/5.3+c*.6)**2) for c in(0,1)],1))
def malam(d):
    n=int(d*SR);u=np.arange(n)/SR;o=angin(d)*.16
    for f,r,p in((4300,2.1,-.6),(4750,2.7,.5),(3900,1.6,.1)):g=(np.sin(2*np.pi*r*u+p*3)>.15)*(.5+.5*np.sin(2*np.pi*31*u));taruh(o,np.sin(2*np.pi*f*u)*lp(g.astype(float),300)*.2,0,1,p)
    return nm(o)
def pagi(d):
    n=int(d*SR);o=angin(d)*.15;t=.2
    while t<d-.5:
        f=rng.uniform(2400,4300);p=rng.uniform(-.8,.8)
        for i in range(rng.integers(2,6)):m,u=U(.11);taruh(o,nada(f*(1+.18*np.sin(2*np.pi*9*u+i)),u)*np.sin(np.pi*u/.11)**1.5,t+i*.14,rng.uniform(.15,.35),p)
        t+=rng.uniform(.7,2.1)
    return nm(o)
def pasar(d):o=np.zeros((int(d*SR),2));[taruh(o,riuh(min(d,4.)),t,.8) for t in np.arange(0,d,3.2)];return nm(lp(o,2600)+.12*angin(d))
def kota(d):n=int(d*SR);o=np.stack([lp(nz(n),260)*3*_ayun(n,.3,.4)+.1*bp(nz(n),600,2500)*_ayun(n,.5,.2) for _ in(0,1)],1);return nm(o)
def ruang(d):n=int(d*SR);return nm(np.stack([lp(nz(n),190)*3+.05*bp(nz(n),1000,5000) for _ in(0,1)],1))
def api(d):
    n=int(d*SR);o=np.stack([lp(nz(n),380)*2*_ayun(n,3,.5) for _ in(0,1)],1)
    for _ in range(int(d*13)):m,u=U(.03);taruh(o,bp(nz(m),1200,8000)*np.exp(-u*190),rng.uniform(0,max(.1,d-.05)),rng.uniform(.2,1.4),rng.uniform(-.6,.6))
    return nm(o)
def gua(d):
    o=ruang(d)*.5;t=.4
    while t<d-.3:taruh(o,tetes(),t,rng.uniform(.2,.5),rng.uniform(-.8,.8));t+=rng.uniform(.8,2.3)
    return nm(o)
def dengung(d):n=int(d*SR);u=np.arange(n)/SR;return nm(np.stack([np.sin(2*np.pi*54*u)+.6*np.sin(2*np.pi*(81+.4*c)*u)+.25*lp(nz(n),300)*2 for c in(0,1)],1))
def kereta(d):
    n=int(d*SR);o=np.stack([lp(nz(n),240)*2.2 for _ in(0,1)],1);t=0
    while t<d:[taruh(o,logam(.55)[:int(.12*SR)],t+q,.28) for q in(0,.13)];t+=.62
    return nm(o)
# keras bawaan tiap bunyi terhadap suara narator (1 = puncak penuh)
EFEK={'wus':.17,'wusLembut':.12,'buk':.34,'boom':.4,'pop':.16,'klik':.1,'ting':.1,'salah':.1,'hitung':.11,'koin':.12,'koinBanyak':.17,'langkah':.15,'ketuk':.26,'pintu':.24,'krak':.28,'pecah':.22,'logam':.2,'palu':.26,'pedang':.14,'gong':.26,'lonceng':.18,'petir':.45,'kilat':.14,'ledak':.45,'cebur':.26,'tetes':.12,'kertas':.13,'sret':.13,'jantung':.36,'detak':.13,'peluit':.1,'klakson':.12,'peluitKereta':.16,'mesin':.2,'tembak':.34,'cambuk':.26,'tepuk':.2,'riuh':.16,'kilau':.1,'tegang':.24,'jatuh':.1,'lompat':.1,'kuda':.24,'ayam':.13}
SUASANA={'hujan':.085,'angin':.075,'laut':.085,'malam':.05,'pagi':.05,'pasar':.06,'kota':.07,'ruang':.03,'api':.07,'gua':.06,'dengung':.05,'kereta':.085}
PUNCAK={'wus':.21,'wusLembut':.27,'tegang':1.72}
