"""Musik latar buatan sendiri: denyut minimal, E minor, 112 bpm. python3 musik.py -> audio/musik.wav"""
import numpy as np,subprocess as sp,os
from scipy.signal import fftconvolve,butter,sosfilt
from scipy.ndimage import uniform_filter1d
SR=48000;D=56;N=SR*D
BPM,SEED,GEMA,BASAH=112,98,.9,.2
A=[(40,[64,67,71,74]),(40,[64,67,72,76]),(36,[60,64,67,71]),(38,[62,66,69,74])]
def birama(t,i,d,c,k):
    for q in range(8):taruh(petik(d if q%4 else d+12,(.3 if q%2==0 else .2)*k,0,.35,.985,20,10),t+q*b/2)
    for q,p in enumerate([0,1,2,3,1,2,3,2,0,1,3,2,1,3,2,1]):
        if (q+i)%3!=2:taruh(pukul(c[p]+12,(.15 if q%4==0 else .1)*k,-.6+(q%5)*.3,MARIMBA,.6),t+q*b/4)
    bantal([n-12 for n in c[:3]],t,4.6*b,.05*k)
    if i>=1:
        for q in range(4):gendang(.36*k,t+q*b,50)
        for q in(.5,1.5,2.5,3.5):desis(.07*k,t+q*b,7000,12000,42,.2)
    if i>=6:
        for q in(1,3):desis(.12*k,t+q*b,1400,6000,22,-.1)
b=60/BPM;R=np.random.default_rng(SEED);m=np.zeros((N+SR*5,2));hz=lambda n:440*2**((n-69)/12)
def pan(y,p):return y[:,None]*np.array([np.cos((p+1)*np.pi/4),np.sin((p+1)*np.pi/4)])
def taruh(x,t):
    i=int(t*SR);j=min(len(m),i+len(x))
    if i<len(m):m[i:j]+=x[:j-i]
def petik(n,g,p,lama=2.2,redup=.996,halus=9,turun=1.1):   # dawai (Karplus-Strong)
    f=hz(n);L=int(SR/f);buf=R.uniform(-1,1,L);buf=np.convolve(np.r_[buf,buf,buf],np.ones(halus)/halus,'same')[L:2*L];M=int(SR*lama);y=np.empty(M);k=0
    while k<M:q=min(L,M-k);y[k:k+q]=buf[:q];buf=redup*.5*(buf+np.roll(buf,1));k+=L
    return pan(y*np.exp(-np.arange(M)/SR*turun)*np.minimum(1,np.arange(M)/90)*g,p)
def pukul(n,g,p,parsial,lama=1.6):   # bilah / lonceng / piano: parsial=(kelipatan,keras,redup)
    x=np.arange(int(SR*lama))/SR;return pan(sum(a*np.sin(2*np.pi*hz(n)*h*x)*np.exp(-x*d) for h,a,d in parsial)*np.minimum(1,x/.004)*np.minimum(1,(lama-x)/.05)*g,p)
def bantal(ns,t,lama,g):
    x=np.arange(int(SR*lama))/SR;e=np.minimum(1,x/.9)*np.minimum(1,(lama-x)/.9)*g
    for n in ns:taruh(np.stack([sum(np.sin(2*np.pi*hz(n)*h*(1+c)*x+h)/h**1.8 for h in(1,2,3,4))*e for c in(-.0014,.0014)],1),t)
def gendang(g,t,f=62,p=0):
    x=np.arange(int(SR*.4))/SR;taruh(pan(np.sin(2*np.pi*(f*x+9*(1-np.exp(-x*28))/3))*np.exp(-x*9)*g,p),t)
def desis(g,t,lo,hi,redup,p=0):
    x=np.arange(int(SR*.22))/SR;y=sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),R.normal(size=len(x)));taruh(pan(y*np.exp(-x*redup)*g,p),t)
MARIMBA=[(1,1,5),(3.93,.3,14),(9.2,.08,30)];LONCENG=[(1,1,2.2),(2.01,.45,3),(3.02,.2,5),(5.4,.12,9)];PIANO=[(1,1,2.4),(2,.55,3.2),(3,.28,4.2),(4,.16,5.5),(5,.09,7),(6,.05,9)]
t=0;i=0
while t<D-1:
    d,c=A[i%len(A)];kuat=.6 if i<2 else 1;birama(t,i,d,c,kuat);t+=4*b;i+=1
ir=R.normal(size=(int(SR*GEMA),2))*np.exp(-np.arange(int(SR*GEMA))/SR*5.6/GEMA)[:,None]
w=np.stack([fftconvolve(m[:,c],ir[:,c])[:len(m)] for c in(0,1)],1);m=m+w/np.abs(w).max()*np.abs(m).max()*BASAH;m=m[:N];m=np.tanh(m/np.abs(m).max()*1.4)*.72
os.makedirs('audio',exist_ok=True);sp.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','audio/musik.wav'],input=m.astype('<f4').tobytes(),check=True)
