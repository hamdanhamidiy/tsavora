"""Bungkus skill ini jadi satu zip untuk diunggah ke aplikasi lain (ChatGPT, Gemini, Claude). python3 kemas.py [tujuan.zip]
Batas yang dijaga: 100 berkas dan 50 MB, SKILL.md di folder teratas."""
import os,sys,zipfile
S=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));Z=sys.argv[1] if len(sys.argv)>1 else 'edit-video-pro.zip'
F=[os.path.join(d,f) for d,D,fs in os.walk(S) if not {'node_modules','__pycache__','out','hasil'}&set(os.path.relpath(d,S).split(os.sep)) for f in fs if not f.endswith(('.pyc','.DS_Store'))]
with zipfile.ZipFile(Z,'w',zipfile.ZIP_DEFLATED) as z:
    for f in sorted(F):z.write(f,os.path.join('edit-video-pro',os.path.relpath(f,S)))
b=os.path.getsize(Z)/1e6;print(f'{Z}: {len(F)} berkas, {b:.1f} MB')
if len(F)>100 or b>50:sys.exit('TERLALU BESAR: aplikasi Gemini menolak lebih dari 100 berkas, unggahan skill OpenAI menolak lebih dari 50 MB')
