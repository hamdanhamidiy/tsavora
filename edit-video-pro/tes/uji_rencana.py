"""Uji rencana.py tanpa paket apa pun. python3 tes/uji_rencana.py
Rencana ceroboh yang biasa ditulis model lain harus ditolak dengan pesan yang menyebut adegannya; rencana otomatis harus selalu lolos."""
import json,os,subprocess as sp,sys,tempfile,random
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','skills','edit-video-pro','scripts','rencana.py');D=tempfile.mkdtemp();os.chdir(D);E={**os.environ,'PYTHONDONTWRITEBYTECODE':'1'};gagal=0
UCAP="Dulu aku takut bilang enggak. Semua orang minta tolong, aku iyain. Sampai suatu hari aku sakit, dan nggak ada satu pun yang datang. Di situ aku sadar, baik itu bukan berarti selalu bisa. Sekarang aku belajar bilang enggak dengan sopan. Dan ternyata orang tetap menghargai aku."
def kata(teks,x=1.):
    t=.1;O=[]
    for w in teks.split():d=(.16+.045*len(w))*x;O.append({'t':round(t,3),'e':round(t+d,3),'w':w});t+=d+(.35 if w[-1] in '.!?' else .2 if w[-1]==',' else .03)
    return O
def siap(teks=UCAP,orang=True,x=1.,**p):
    W=kata(teks,x);json.dump(W,open('words.json','w'));json.dump({'w':1080,'h':1920,'fps':60,'src':'/x.mp4' if orang else '','clips':[{'id':'a','in':0,'out':round(W[-1]['e']+.3,2)}] if orang else [],'audio':{},**p},open('project.json','w'))
def jalan(*a):r=sp.run([sys.executable,R,*a],capture_output=True,text=True,env=E);return r.returncode,r.stdout+r.stderr
def cek(nama,ok,ket=''):
    global gagal
    gagal+=not ok;print('  ok   ' if ok else '  GAGAL',nama,'' if ok else ket[-600:])
BAIK=[{"jenis":"wajah","varian":"belakang","teks":"Dulu aku *takut* / bilang enggak."},{"jenis":"ramai","teks":"*Semua orang* minta tolong, aku iyain."},{"jenis":"wajah+foto","teks":"Sampai suatu hari aku *sakit*,","foto":["benda:obat"]},{"jenis":"siluet","teks":"dan *nggak ada* / satu pun yang datang."},{"jenis":"wajah","varian":"dekat","teks":"Di situ aku *sadar*,"},{"jenis":"banding","kiri":"baik","kanan":"selalu bisa","teks":"baik itu bukan berarti selalu bisa."},{"jenis":"wajah","teks":"Sekarang aku belajar / bilang *enggak* dengan sopan."},{"jenis":"wajah","varian":"atas","teks":"Dan ternyata orang tetap *menghargai* aku."}]
def rencana(ubah=lambda A:None,**k):A=json.loads(json.dumps(BAIK));ubah(A);json.dump({'judul':'Uji','adegan':A,'penutup':{'miring':'belajar bilang','tebal':'enggak'},**k},open('rencana.json','w'));return jalan('--periksa')
print('rencana yang baik');siap();k,o=rencana();cek('contoh di panduan diterima',k==0,o)
print('rencana ceroboh ditolak dan disebut tempatnya')
def tolak(nama,ubah,*cari,**k):c,o=rencana(ubah,**k);cek(nama,c==1 and all(x in o for x in cari) and 'Traceback' not in o,o)
tolak('ucapan dihilangkan',lambda A:A[3].update(teks='dan *nggak ada*'),'adegan 4','satu pun yang datang')
tolak('ucapan diganti karangan',lambda A:A[4].update(teks='Hidup itu penuh *kejutan* luar biasa'),'adegan 5')
tolak('jenis dikarang',lambda A:A[1].update(jenis='kerumunan'),'adegan 2','Pilihan')
tolak('varian dikarang',lambda A:A[0].update(varian='zoom'),'adegan 1','Pilihan')
tolak('benda tidak ada',lambda A:A[2].update(foto=['benda:hape']),'adegan 3')
tolak('foto tanpa awalan',lambda A:A[2].update(foto=['obat.jpg']),'adegan 3','benda:')
tolak('file foto tidak ada',lambda A:A[2].update(foto=['potong:obat.jpg']),'adegan 3','tidak ditemukan')
tolak('daftar tanpa isi',lambda A:A[5].update(jenis='daftar'),'adegan 6','"isi"')
tolak('angka bukan angka',lambda A:A[5].update(jenis='angka',angka='banyak'),'adegan 6','tidak terbaca')
tolak('chat salah bentuk',lambda A:A[5].update(jenis='chat',pesan='halo'),'adegan 6')
tolak('bintang tidak berpasangan',lambda A:A[0].update(teks='Dulu aku *takut / bilang enggak.'),'adegan 1','berpasangan')
tolak('adegan terlalu panjang',lambda A:(A[5].update(teks=A[5]['teks']+' '+A[6]['teks'].replace('/ ','').replace('*','')),A.pop(6)),'terlalu panjang')
tolak('semua grafis',lambda A:[a.update(jenis='teks',varian='mesh') for a in A],'pembicara tampak')
tolak('satu jenis saja',lambda A:[(a.clear(),a.update(jenis='wajah',teks=b['teks'])) for a,b in zip(A,BAIK)],'pembicara tampak')
tolak('penutup kosong',lambda A:None,'penutup',penutup={})
tolak('siluet dua kali',lambda A:A[6].update(jenis='siluet'),'adegan 7','siluet')
open('rencana.json','w').write('{"adegan": [ {"jenis": "wajah", "teks": "a"}, ] }');k,o=jalan('--periksa');cek('JSON rusak: baris disebut',k!=0 and 'baris 1' in o and 'Traceback' not in o,o)
print('tanpa words.json: bentuknya tetap diperiksa');os.remove('words.json');k,o=rencana();cek('diterima dengan catatan',k==0 and 'belum diperiksa' in o,o);k,o=rencana(lambda A:A[0].update(jenis='zoom'));cek('jenis salah ditolak',k==1,o)
print('rencana otomatis selalu lolos')
KAL=["Kalau kamu mau usaha kamu naik, kamu harus sabar.","Modal awalnya cuma Rp50.000 dan satu meja.","Bukan karena pintar tapi karena rajin.","Setiap pagi aku masak, belanja, antar pesanan.","Waktu itu rugi terus tiap bulan.","Orang-orang bilang aku gila.","Dulu waktu kecil aku tidak punya apa-apa.","Ibu selalu bilang jangan menyerah.","Hasilnya 80% pelanggan kembali lagi.","Sekarang tokonya sudah ada tiga.","Jadi intinya mulai saja dulu.","Nggak perlu nunggu sempurna.","Aku takut banget waktu itu.","Semua berubah sejak aku berani coba."]
for orang in(True,False):
    for w,h in((1080,1920),(1920,1080)):
        n=0;ket=''
        for s in range(40):
            r=random.Random(s);teks=' '.join(r.sample(KAL,r.randint(3,12)));siap(teks,orang,r.choice([.75,1,1.3]),w=w,h=h,judul=f'u{s}');k,o=jalan('--buat','--paksa')
            if k or 'Traceback' in o:n+=1;ket=f'benih {s}: '+o
        cek(f'{"pembicara" if orang else "tanpa orang"} {w}x{h}, 40 naskah acak',n==0,f'{n} gagal; {ket}')
print('SEMUA LOLOS' if not gagal else f'{gagal} UJI GAGAL');sys.exit(bool(gagal))
