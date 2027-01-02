"""Satukan potongan render + suara -> hasil/<judul> - 4K.mp4 dan 1080p.mp4 (skala di bawah 1 diberi nama draf). python3 gabung.py [--skala 2]"""
import subprocess as sp,sys,os,glob,json,re
from waktu import P,DUR
k=sys.argv[sys.argv.index('--skala')+1] if '--skala' in sys.argv else ('2' if glob.glob('out/potongan_2/*.mp4') else '1')
F=sorted(f for f in glob.glob(f'out/potongan_{k}/*.mp4') if '.tmp' not in f);n=-(-round(DUR*P['fps'])//(P['fps']*4))
if len(F)!=n:raise SystemExit(f'Potongan baru {len(F)} dari {n}: jalankan node render.mjs --skala {k} dulu')
# cap tiap potongan harus sama dengan sidik kode dan foto sekarang (ditulis render.mjs)
c=f'out/potongan_{k}/cap.json';cap=set(json.load(open(c)).values()) if os.path.exists(c) else set()
kini=sp.run(['node','-e',"import('./browser.mjs').then(b=>console.log(b.sidik()))"],capture_output=True,text=True).stdout.strip()
if not kini:print('catatan: browser.mjs di proyek ini versi lama, jadi perubahan sesudah render tidak bisa diperiksa. Salin *.mjs dari template skill')
elif cap!={kini}:raise SystemExit(f'Kode, foto, atau potongan klip berubah sesudah render, jadi videonya belum memuat perubahan itu. Jalankan: node render.mjs --skala {k} (satu bagian saja: tambah --ulang detik-detik)')
if not os.path.exists('out/mix.wav'):raise SystemExit('Belum ada out/mix.wav: jalankan mix.py dulu')
open('out/daftar.txt','w').write(''.join(f"file '{os.path.abspath(f)}'\n" for f in F));os.makedirs('hasil',exist_ok=True);J=re.sub(r'[^\w .-]','',P.get('judul') or 'Video').strip()
w=int(P['w']*float(k));nama=lambda u:f'hasil/{J} - {u}.mp4';A=['-c:a','aac','-b:a','320k','-ar','48000','-t',f'{DUR:.4f}','-movflags','+faststart'];pendek=round(min(P['w'],P['h'])*float(k));besar='4K' if pendek>=2160 else '1080p' if pendek>=1080 else f'draf {pendek}p'
sp.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','out/daftar.txt','-i','out/mix.wav','-map','0:v','-map','1:a','-c:v','copy',*A,nama(besar)],check=True);out=[nama(besar)]
if besar=='4K':
    sp.run(['ffmpeg','-v','error','-y','-i',nama('4K'),'-vf',f"scale={P['w']}:{P['h']}:flags=lanczos+accurate_rnd",'-c:v','libx264','-preset','medium','-crf','16','-profile:v','high','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','copy','-movflags','+faststart',nama('1080p')],check=True);out.append(nama('1080p'))
for f in out:print(f,f'{os.path.getsize(f)/1e6:.0f} MB')
