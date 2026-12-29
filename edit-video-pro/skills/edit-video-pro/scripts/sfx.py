"""Efek suara buatan sendiri (gratis, tanpa internet). Tiap fungsi -> array 48 kHz, puncak 1."""
import numpy as np
from scipy.signal import butter,sosfilt,sosfiltfilt
SR=48000;rng=np.random.default_rng(8)
def lp(x,f):return sosfiltfilt(butter(2,f,'low',fs=SR,output='sos'),x,axis=0)
def hp(x,f):return sosfiltfilt(butter(2,f,'high',fs=SR,output='sos'),x,axis=0)
def bp(x,a,b):return sosfilt(butter(2,[a,min(b,22000)],'band',fs=SR,output='sos'),x,axis=0)
nz=lambda n,c=1:rng.standard_normal((n,c)) if c>1 else rng.standard_normal(n)
nm=lambda x:x/(np.abs(x).max()+1e-9)
hz=lambda q:440*2**((q-69)/12)
def _u(d):n=int(d*SR);return n,np.arange(n)/SR
def whoosh(d=.5,puncak=.55,lo=260,hi=6500,pan=(0,0),**_):
    n=int(d*SR);u=np.arange(n)/n;e=np.where(u<puncak,(u/puncak)**2.7,((1-u)/(1-puncak))**1.9);o=np.zeros((n,2));pn=np.linspace(*pan,n)
    for ch in (0,1):
        x=nz(n)
        for q,(a,b) in enumerate(((lo,lo*2.4),(lo*2.4,lo*6),(lo*6,hi))):o[:,ch]+=bp(x,a,b)*np.exp(-((u-puncak*(.8+.12*q))/(.3-.05*q))**2)*(1,.8,.5)[q]
    o[:,0]*=np.cos((pn+1)*np.pi/4)*1.4;o[:,1]*=np.sin((pn+1)*np.pi/4)*1.4;return nm(o*e[:,None])
def boom(d=1.1,f0=120,f1=38,cr=.35,**_):
    n,u=_u(d);f=f1+(f0-f1)*np.exp(-u*24);x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-u*4.6)+cr*bp(nz(n),700,6000)*np.exp(-u*60)+.3*lp(nz(n),260)*np.exp(-u*7);return nm(x*np.minimum(1,u*800))
def hentak(d=1.9,**_):return boom(d,132,32,.5)
def pop(d=.13,f=640,**_):n,u=_u(d);return nm(np.sin(2*np.pi*np.cumsum(f*(1+.9*np.exp(-u*60)))/SR)*np.exp(-u*40)*np.minimum(1,u*700))
def lonceng(d=1.2,f=880,**_):n,u=_u(d);return nm(sum(a*np.sin(2*np.pi*f*r*u)*np.exp(-u*k) for r,a,k in ((1,1,4),(2.01,.5,6),(2.98,.3,8),(4.2,.16,11)))*np.minimum(1,u*500))
def klik(d=.03,f=2600,**_):n,u=_u(d);return nm(bp(nz(n),f*.6,f*1.7)*np.exp(-u*220))
def ketik(d=.7,**_):
    n=int(d*SR)+3000;o=np.zeros(n)
    for a in np.arange(0,d,.03)+rng.uniform(0,.008,len(np.arange(0,d,.03))):k=klik(f=2300+rng.integers(1500));i=int(a*SR);o[i:i+len(k)]+=k[:n-i]*rng.uniform(.6,1)
    return nm(o)
def detak(d=1.,laju=13,**_):
    n=int(d*SR)+3000;o=np.zeros((n,2))
    for j,a in enumerate(np.arange(0,d,1/laju)):k=klik(.05,3300 if j%2 else 2500);i=int(a*SR);o[i:i+len(k),j%2]+=k[:n-i];o[i:i+len(k),1-j%2]+=k[:n-i]*.5
    return nm(o)
def logam(d=.22,f=1,**_):n,u=_u(d);return nm(sum(a*np.sin(2*np.pi*q*f*u+rng.uniform(0,6))*np.exp(-u*k) for q,a,k in ((412,1,26),(1033,.7,34),(1721,.5,42),(2894,.35,60)))+.5*bp(nz(n),1500,7000)*np.exp(-u*130))
def gir(d=5.,**_):
    n=int((d+.4)*SR);o=np.zeros((n,2));a=0;j=0
    while a<d:
        k=logam(f=rng.uniform(.92,1.08)*(1 if j%2 else .8));i=int(a*SR);g=.6+.4*a/d;o[i:i+len(k),j%2]+=k[:n-i]*g;o[i:i+len(k),1-j%2]+=k[:n-i]*g*.45;a+=.30-.215*np.clip((a-.5)/(d*.85),0,1);j+=1
    return nm(o)
def kilau(d=1.,akar=2,**_):
    n=int(d*SR);u=np.arange(n)/n;o=np.zeros((n,2))
    for _ in range(16):
        f=hz(72+akar+rng.choice([0,4,7,12,14,19]))*rng.choice([1,2]);s=rng.uniform(0,.5);x=np.sin(2*np.pi*f*u*d)*np.clip((u-s)/.05,0,1)*np.exp(-np.clip(u-s,0,1)*7);pn=rng.uniform(-1,1);o[:,0]+=x*(1-pn)/2;o[:,1]+=x*(1+pn)/2
    return nm(o)
def cahaya(d=1.4,**_):
    n=int(d*SR);o=np.zeros((n,2));w=whoosh(.8,.5,500,9000);o[:len(w)]+=w;k=kilau(1.);i=int(.38*SR);m=min(len(k),n-i);o[i:i+m]+=k[:m]*.45;return nm(o)
def neon(d=.32,**_):
    n,u=_u(d);g=np.zeros(n)
    for a,b,k in ((0,.05,.9),(.1,.15,.75),(.22,.26,1),(.3,d,.45)):g[int(a*SR):int(b*SR)]=k
    x=np.sign(np.sin(2*np.pi*100*u))*.4+np.sin(2*np.pi*200*u)*.4+.25*bp(nz(n),2500,8000);return nm(bp(x,150,7000)*g*np.exp(-u*2))
def naik(d=1.,**_):
    n=int(d*SR);u=np.arange(n)/n;x=np.zeros((n,2))
    for ch in (0,1):x[:,ch]=bp(nz(n),400,9000)*u**3+.35*np.sin(2*np.pi*np.cumsum(180+900*u**2)/SR)*u**2.4
    return nm(x*np.minimum(1,(1-u)*30)[:,None])
def proyektor(d=1.3,**_):
    n=int(d*SR);o=np.zeros((n,2));o+=.12*bp(nz(n),600,5000)[:,None]
    for j,a in enumerate(np.arange(0,d-.05,.042)):k=klik(.035,1500);i=int(a*SR);o[i:i+len(k),j%2]+=k
    return nm(o)
def ombak(d=3.,**_):
    n,u=_u(d);return nm(np.stack([bp(nz(n),90,1500) for _ in (0,1)],1)*(.6+.4*np.sin(2*np.pi*u/2.4+1))[:,None]*np.minimum(1,u*5)[:,None]*np.minimum(1,(d-u)*4)[:,None])
def cebur(d=.9,**_):n,u=_u(d);return nm(np.stack([bp(nz(n),500,8000) for _ in (0,1)],1)*(np.exp(-u*6)*np.minimum(1,u*60))[:,None])
def gelembung(d=1.6,**_):
    n=int((d+.2)*SR);o=np.zeros((n,2))
    for _ in range(int(28*d)):m=int(rng.uniform(.06,.11)*SR);u=np.arange(m)/SR;f=rng.uniform(260,900);x=np.sin(2*np.pi*np.cumsum(f*(1+u*13))/SR)*np.exp(-u*45)*np.minimum(1,u*500)*rng.uniform(.4,1);i=int(rng.uniform(0,d)*SR);o[i:i+m,rng.integers(2)]+=x[:n-i]
    return nm(o)
def glitch(d=.3,**_):
    n,u=_u(d);g=np.zeros(n)
    for i in range(6):q=int(i*.045*SR);g[q:q+int(.026*SR)]=1-.12*i
    x=np.sign(np.sin(2*np.pi*np.repeat(rng.uniform(180,2400,n//900+1),900)[:n]*u))*.35+bp(nz(n),1800,9000)*.8;return nm(bp(x,300,9000)*g)
def kertas(d=.28,**_):n,u=_u(d);return nm(bp(nz(n),1400,9500)*(.35+.65*np.abs(lp(nz(n),45))/(np.abs(lp(nz(n),45)).max()+1e-9))*np.minimum(1,u*70)*np.exp(-u*9))
def rana(d=.22,**_):n,u=_u(d);x=bp(nz(n),900,8000);return nm(x*(np.exp(-u*150)+.8*np.exp(-np.clip(u-.07,0,1)*110)*(u>.07)))
# saat puncak efek (detik dari awal bunyi): dipakai supaya PUNCAK jatuh tepat di waktu yang diminta
PUNCAK={'whoosh':lambda d:d*.55,'cahaya':lambda d:.4,'naik':lambda d:d}
BAKU={'whoosh':.15,'cahaya':.11,'boom':.22,'hentak':.42,'pop':.12,'lonceng':.07,'klik':.08,'ketik':.05,'detak':.1,'logam':.08,'gir':.09,'kilau':.06,'neon':.07,'naik':.15,'proyektor':.05,'ombak':.11,'cebur':.16,'gelembung':.05,'glitch':.07,'kertas':.09,'rana':.1}
JENIS={k:globals()[k] for k in BAKU}
