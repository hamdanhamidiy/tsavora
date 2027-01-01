"""Transkrip kasar video berbahasa Indonesia (model yang sama dengan pencocok kata suara.py). Ejaannya sesuai bunyi, cukup untuk membaca alur cerita."""
import os,subprocess as sp,numpy as np,sherpa_onnx as so
CTC='sherpa-onnx-omnilingual-asr-1600-languages-300M-ctc-int8-2025-11-12';G=[os.path.expanduser(os.environ.get('MODEL_DIR','~/.cache/animasi-cerita')),os.path.expanduser('~/.cache/edit-video-pro')];_r=None
def mesin():
    global _r
    if _r is None:
        d=next((f'{g}/{CTC}' for g in G if os.path.isdir(f'{g}/{CTC}')),None)
        if not d:
            os.makedirs(G[0],exist_ok=True);print('mengunduh model pendengar (sekali saja)',flush=True);sp.run(f'set -o pipefail; curl -sSfL --retry 3 https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/{CTC}.tar.bz2 | tar xj -C {G[0]}',shell=True,check=True,executable='/bin/bash');d=f'{G[0]}/{CTC}'
        _r=so.OfflineRecognizer.from_omnilingual_asr_ctc(model=d+'/model.int8.onnx',tokens=d+'/tokens.txt',num_threads=max(1,os.cpu_count() or 2))
    return _r
def transkrip(f):
    """-> ([(detik, teks)], suara 16 kHz)"""
    x=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-vn','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,'<f4');n=len(x)//160;L=[];i=0
    if n<50:return L,x
    e=np.convolve(np.sqrt((x[:n*160].reshape(n,160)**2).mean(1)),np.ones(20)/20,'same')
    while i<n:
        j=min(n,i+1400)
        if j<n:a=i+700;j=a+int(np.argmin(e[a:j]))
        if j-i>20:
            s=mesin().create_stream();s.accept_waveform(16000,x[i*160:j*160]);mesin().decode_stream(s);t=s.result.text.strip()
            if t and sum(c.isascii() for c in t)>.7*len(t):L.append((i/100,t))
        i=j
    return L,x
