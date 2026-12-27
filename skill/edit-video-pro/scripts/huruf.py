"""Ganti pasangan huruf proyek. python3 huruf.py <grotesk> <serif>   contoh: python3 huruf.py archivo playfair-display   (nama paket Fontsource)"""
import sys,subprocess as sp,tempfile,glob,shutil,os
g,s=sys.argv[1:3];D='public/fonts';d=tempfile.mkdtemp()
def ambil(n):
    for p in(f'@fontsource-variable/{n}',f'@fontsource/{n}'):
        if sp.run(['npm','i','--prefix',d,'--no-audit','--no-fund','--silent',p],capture_output=True).returncode==0:return p,f'{d}/node_modules/{p}/files'
    raise SystemExit(f'huruf {n} tidak ada di Fontsource')
def cari(f,n,gaya):
    for pola in(f'{n}-latin-wght-{gaya}.woff2',f'{n}-latin-400-{gaya}.woff2',f'{n}-latin-*-{gaya}.woff2'):
        x=sorted(glob.glob(f'{f}/{pola}'))
        if x:return x[0]
pg,fg=ambil(g);ps,fs=ambil(s)
if 'variable' not in pg:raise SystemExit(f'{g} tidak punya versi variable: ketebalan huruf tidak akan jalan, pilih yang lain')
for n,f,a,t in((g,fg,'normal','it'),(g,fg,'italic','iti'),(s,fs,'normal','is'),(s,fs,'italic','isi')):shutil.copy(cari(f,n,a) or cari(f,n,'normal'),f'{D}/{t}.woff2')
for x in glob.glob(f'{D}/LISENSI*'):os.remove(x)
for n,p in((g,pg),(s,ps)):
    l=f'{d}/node_modules/{p}/LICENSE'
    if os.path.exists(l):shutil.copy(l,f'{D}/LISENSI-{n}.txt')
shutil.rmtree(d);print('huruf:',g,'+',s,'(lebar berubah: jalankan cek.mjs lagi)')
