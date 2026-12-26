"""Musik latar buatan sendiri: petikan dawai hangat + bantalan nada, D mayor, 84 bpm. python3 musik.py -> audio/musik.wav"""
import numpy as np,subprocess as sp
SR=48000;D=52;N=SR*D;R=np.random.default_rng(261);m=np.zeros((N+SR*4,2));hz=lambda n:440*2**((n-69)/12);b=60/84
def petik(n,g,pan,lama=2.6,redup=.996):   # Karplus-Strong
    f=hz(n);L=int(SR/f);buf=R.uniform(-1,1,L);buf=np.convolve(np.r_[buf,buf,buf],np.ones(9)/9,'same')[L:2*L];M=int(SR*lama);y=np.empty(M);k=0
    while k<M:
        q=min(L,M-k);y[k:k+q]=buf[:q];buf=redup*.5*(buf+np.roll(buf,1));k+=L
    y*=np.exp(-np.arange(M)/SR*1.1)*np.minimum(1,np.arange(M)/90)*g;return y[:,None]*np.array([np.cos((pan+1)*np.pi/4),np.sin((pan+1)*np.pi/4)])
def taruh(x,t):i=int(t*SR);j=min(len(m),i+len(x));m[i:j]+=x[:j-i]
A=[(50,[62,66,69,74]),(47,[62,66,71,74]),(43,[62,67,71,74]),(45,[61,64,69,73])]
pola=[0,2,1,3,2,1,3,2];t=0;i=0
while t<D-1:
    d,c=A[i%4];kuat=.55 if i<2 else 1   # dua birama awal tipis
    taruh(petik(d,.5*kuat,-.1,3.4,.998),t);taruh(petik(d+12,.28*kuat,.1,3),t+2*b)
    for q,p in enumerate(pola):
        if i<2 and q%2:continue
        taruh(petik(c[p]+(12 if (i//4)%2 and q in(3,6) else 0),(.42 if q%4==0 else .3)*kuat*R.uniform(.85,1.1),-.45+.9*(q%3)/2),t+q*b/2+R.uniform(0,.012))
    M=int(SR*4*b*1.25);x=np.arange(M)/SR;e=np.minimum(1,x/.9)*np.minimum(1,(M/SR-x)/.9)   # bantalan
    for n in c[:3]:
        for ch in(0,1):
            y=sum(np.sin(2*np.pi*hz(n)*h*(1+(.0014 if ch else -.0014))*x+h)/h**1.7 for h in(1,2,3,4))*e*.05*kuat;k=int(t*SR);j=min(len(m),k+M);m[k:j,ch]+=y[:j-k]
    t+=4*b;i+=1
ir=R.normal(size=(int(SR*1.6),2))*np.exp(-np.arange(int(SR*1.6))/SR*3.6)[:,None]
from scipy.signal import fftconvolve
w=np.stack([fftconvolve(m[:,c],ir[:,c])[:len(m)] for c in(0,1)],1);m=m+w/np.abs(w).max()*np.abs(m).max()*.22;m=m[:N]/np.abs(m).max()*.8
sp.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','audio/musik.wav'],input=m.astype('<f4').tobytes(),check=True)
