"""Meredam vokal di musik tanpa model: bagian yang sama persis di kiri dan kanan (vokal utama) dikecilkan di pita suara. sisa 0..1 = porsi yang ditinggalkan.
Hasilnya vokal terdengar samar, bukan hilang. Musik mono tidak bisa diredam (kembali apa adanya)."""
import numpy as np
from scipy.signal import stft,istft
from scipy.ndimage import uniform_filter as U
def redam(x,sisa=.12,SR=48000):
    if np.abs(x[:,0]-x[:,1]).std()<1e-3*x.std()+1e-9:print('  musik mono: vokal tidak bisa diredam');return x
    f,_,(L,R)=stft(x.T,SR,nperseg=4096,noverlap=3072);c=L*R.conj();c=U(c.real,3)+1j*U(c.imag,3)
    sim=2*np.abs(c)/(U(abs(L)**2,3)+U(abs(R)**2,3)+1e-12);pita=np.clip((f-180)/120,0,1)*np.clip((9000-f)/2000,0,1)
    g=1-pita[:,None]*np.clip((sim-.55)/.3,0,1)*(1-sisa);_,y=istft(np.stack([L*g,R*g]),SR,nperseg=4096,noverlap=3072);y=y.T
    return np.pad(y,((0,max(0,len(x)-len(y))),(0,0)))[:len(x)]
