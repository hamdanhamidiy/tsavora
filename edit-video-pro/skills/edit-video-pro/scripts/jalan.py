"""Satu perintah dari video mentah sampai jadi. Jalankan perintah yang SAMA berulang-ulang; tiap kali ia melanjutkan dari langkah terakhir dan mengatakan apa yang harus dilakukan.
  python3 jalan.py mentah.mp4 [--suasana hangat|tegas|tenang|ceria|gelap] [--ukuran tegak|mendatar] [--bahasa id] [--4k]
  python3 jalan.py --naskah naskah.txt        video tanpa rekaman orang
  python3 jalan.py                            lanjut
  python3 jalan.py --oke                      setuju dengan yang diminta diperiksa, lalu lanjut
  python3 jalan.py --bukan-ucapan 27.5-28.2   bagian bersuara itu tawa, musik, atau bising
  python3 jalan.py --cek-mesin                apakah mesin ini sanggup merender
Pilihan: --proyek folder (bawaan: video), --tunggu detik (bawaan 100: batas satu kali jalan, pekerjaannya sendiri tetap berlanjut di belakang)
Status keluar: 0 = lanjutkan seperti yang tertulis, 1 = ada yang harus diperbaiki, 3 = mesin tidak sanggup."""
import sys,os,json,subprocess as sp,time,re,shutil,hashlib,glob,difflib,urllib.request,urllib.error
S=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));SK=f'{S}/scripts';PY=sys.executable or 'python3';T0=time.time();os.environ['PYTHONDONTWRITEBYTECODE']='1'
def opsi(n,d=None):
    a=sys.argv
    if n not in a:return d
    i=a.index(n);return a[i+1] if i+1<len(a) and not a[i+1].startswith('--') else True
bebas=[x for i,x in enumerate(sys.argv[1:],1) if not x.startswith('--') and not(sys.argv[i-1] in('--suasana','--ukuran','--bahasa','--proyek','--tunggu','--naskah','--bukan-ucapan'))]
TUNGGU=float(opsi('--tunggu',100));INI=f'python3 {SK}/jalan.py'
# ---- mesin
def jaringan(h):
    try:urllib.request.urlopen(urllib.request.Request(f'https://{h}/',method='HEAD',headers={'User-Agent':'curl/8'}),timeout=8);return True
    except urllib.error.HTTPError as e:return e.code!=403 or 'x-deny-reason' not in {k.lower() for k in e.headers}
    except Exception:return False
def mesin(D='video'):
    """-> daftar kekurangan yang membuat video tidak bisa dirender di sini"""
    K=[];M=os.path.expanduser(os.environ.get('MODEL_DIR','~/.cache/edit-video-pro'))
    v=sp.run(['node','-v'],capture_output=True,text=True).stdout if shutil.which('node') else ''
    if not v or int(re.match(r'v(\d+)',v)[1])<18:K.append('Node.js 18 atau lebih baru'+(f' (ada {v.strip()})' if v else ''))
    if not shutil.which('npm'):K.append('npm')
    for x in('ffmpeg','ffprobe'):
        if not shutil.which(x):K.append(x)
    if sys.version_info<(3,9):K.append('Python 3.9 atau lebih baru')
    if shutil.disk_usage('.').free<4e9:K.append(f'ruang disk 4 GB (sisa {shutil.disk_usage(".").free/1e9:.1f} GB)')
    try:import cv2,onnxruntime,sherpa_onnx;ada=True
    except ImportError:ada=False
    perlu=[h for h,y in(('registry.npmjs.org',os.path.isdir(f'{D}/node_modules/remotion')),('pypi.org',ada),('github.com',os.path.exists(f'{M}/rvm.onnx'))) if not y]
    K+=[f'akses internet ke {h}' for h in perlu if not jaringan(h)];return K
TOLAK="""
MESIN INI TIDAK SANGGUP MERENDER. Yang kurang:
{}

BERHENTI DI SINI. Jangan menggantinya dengan ffmpeg drawtext, moviepy, PIL, atau alat lain: hasilnya tidak akan pernah menyamai skill ini dan user sudah kecewa karena itu.
Yang dilakukan sekarang:
1. Kalau bisa dipasang atau diizinkan dari sini (misal apt-get install ffmpeg, atau izin jaringan), lakukan lalu ulangi perintahnya.
2. Kalau tidak, katakan jujur ke user: "Aplikasi ini tidak bisa menjalankan mesin rendernya." Sarankan membukanya di Claude Code, Codex, atau Gemini CLI di komputer sendiri (references/mesin.md).
3. Yang tetap bisa kamu kerjakan di sini: kalau user memberi naskah atau transkrip, susun rencana.json mengikuti references/rencana.md, periksa dengan python3 {}/rencana.py --periksa, dan kirim filenya. Nanti tinggal dirender di mesin yang sanggup tanpa memikirkan ulang."""
# ---- folder proyek dan catatan
D=opsi('--proyek','.' if os.path.exists('jalan.json') else 'video')
def cap(*F):
    """sidik isi berkas; folder ikut isinya"""
    h=hashlib.sha1()
    for f in F:
        for x in sorted(glob.glob(f,recursive=True)) if '*' in f else [f]:
            if os.path.isfile(x):h.update(x.encode());h.update(open(x,'rb').read())
    return h.hexdigest()[:12]
def proyek():return json.load(open('project.json'))
def tulis(P):json.dump(P,open('project.json','w'),ensure_ascii=False,indent=1)
def sidik(*K):P=proyek();return hashlib.sha1(json.dumps([P.get(k) for k in K]).encode()).hexdigest()[:12]
klip=lambda:sidik('src','clips','extra','w','h','fps','tail','dur','grade','wall','tema','gaya','resep')
rekam=lambda:sidik('src','clips','extra','w','h','grade','wall','olah')
C={}
def simpan():json.dump(C,open('jalan.json','w'),indent=1)
def sudah(n,c=''):return C.setdefault('lulus',{}).get(n)==(c or 'ya')
def lulus(n,c=''):C['lulus'][n]=c or 'ya';simpan()
def berhenti(pesan,kode=0):print(pesan.rstrip());sys.exit(kode)
def minta(n,c,pesan):
    """berhenti minta diperiksa AI; --oke hanya berlaku untuk permintaan yang sudah pernah ditampilkan"""
    if sudah('oke '+n,c):return
    if opsi('--oke') and C.get('tunggu')==[n,c]:C['tunggu']=None;lulus('oke '+n,c);sys.argv.remove('--oke');return
    C['tunggu']=[n,c];simpan();berhenti(f'\n=== GILIRANMU: {n.upper()} ===\n{pesan}\n\nKalau sudah beres: {INI} --oke')
def perintah(n,cmd,lihat=6,gagal=None):
    """jalankan langkah cepat; kalau gagal tampilkan akhirnya"""
    print(f'... {n}',flush=True);r=sp.run(cmd,capture_output=True,text=True);o=(r.stdout+r.stderr).strip()
    open(f'out/{n.split()[0]}.log','w').write(o)
    if r.returncode:berhenti(o[-3500:]+f'\n\nGAGAL: {n}. '+(gagal or 'Baca pesan di atas, perbaiki, lalu jalankan: '+INI),1)
    if lihat:print('\n'.join('    '+x for x in o.split('\n')[-lihat:]))
    return o
def hidup(pid):
    try:os.kill(pid,0)
    except OSError:return False
    try:return open(f'/proc/{pid}/stat').read().rsplit(')',1)[1].split()[0]!='Z'
    except OSError:return True
def kerja(n,cmd,c,gagal=None,tunggu=True,rapi=lambda o:o):
    """langkah lama: berjalan di belakang, dilanjutkan di panggilan berikutnya. cmd harus bisa dilanjutkan sendiri kalau terputus."""
    if sudah(n,c):return
    L=f'out/{n}.log';K=f'out/{n}.selesai';B=C.setdefault('kerja',{}).get(n)
    if not B or B['cap']!=c or not(hidup(B['pid']) or os.path.exists(K)):
        if B and B['cap']!=c and hidup(B['pid']):
            try:os.killpg(B['pid'],15);time.sleep(1)   # masukannya berubah: hentikan pekerjaan lama milik proyek ini
            except OSError:pass
        if os.path.exists(K):os.remove(K)
        p=sp.Popen(['bash','-c',f'"$@" > {L} 2>&1; echo $? > {K}','_',*cmd],start_new_session=True,stdin=sp.DEVNULL,stdout=sp.DEVNULL,stderr=sp.DEVNULL);C['kerja'][n]={'pid':p.pid,'cap':c};simpan();print(f'... {n} dimulai',flush=True)
    if not tunggu:return
    while not os.path.exists(K):
        if time.time()-T0>TUNGGU or not hidup(C['kerja'][n]['pid']):
            time.sleep(.5)
            if os.path.exists(K):break
            x=[y for y in open(L,errors='ignore').read().strip().split('\n') if y.strip()] if os.path.exists(L) else [];berhenti(f'MASIH BERJALAN: {n}'+(f' ({x[-1][:120]})' if x else '')+f'\nIni bukan kegagalan. Jalankan lagi sampai selesai, jangan menutup balasan dulu: {INI}')
        time.sleep(1)
    k=int(open(K).read().strip() or 1);o=open(L,errors='ignore').read();C['kerja'].pop(n,None);os.remove(K)
    if k:simpan();berhenti(rapi(o[-3000:])+f'\n\nGAGAL: {n}. '+(gagal or 'Baca pesan di atas, perbaiki, lalu jalankan: '+INI),1)
    lulus(n,c);print(f'    {n} selesai')
# ---- ucapan.txt: transkrip yang mudah disunting
def buat_ucapan():
    W=json.load(open('words.json'));L=[];b=[]
    for i,k in enumerate(W):
        b.append(k)
        if i+1==len(W) or re.search(r'[.!?]$',k['w']) or W[i+1]['t']-k['e']>.55 or len(b)>=14:L.append(b);b=[]
    open('ucapan.txt','w').write(''.join(f"[{b[0]['t']:.2f}] {' '.join(k['w'] for k in b)}\n" for b in L));json.dump([[b[0]['t'],b] for b in L],open('out/ucapan-asli.json','w'),ensure_ascii=False)
def pakai_ucapan():
    """terapkan ucapan.txt ke words.json (waktu tetap) dan catat baris berawalan - sebagai dibuang. Kembalikan daftar salah"""
    A=json.load(open('out/ucapan-asli.json'));ada={};salah=[]
    for n,l in enumerate(open('ucapan.txt').read().split('\n'),1):
        if not l.strip():continue
        m=re.match(r'^\s*(-)?\s*\[(\d+(?:\.\d+)?)\]\s*(.*?)(?:\s*#\s*(.*))?$',l)
        if not m:salah.append(f'ucapan.txt baris {n}: harus diawali [detik]: "{l[:60]}"');continue
        ada[round(float(m[2]),2)]=(bool(m[1]),m[3].split(),m[4] or 'tidak dipakai')
    W=[];B=[]
    for t,K in A:
        x=ada.get(round(t,2))
        if x is None:salah.append(f'baris [{t:.2f}] hilang dari ucapan.txt. Jangan menghapus baris: untuk membuang ucapan, beri tanda - di depannya dan alasan sesudah #');continue
        buang,kata,alasan=x
        if buang:B.append({'in':round(K[0]['t']-.02,2),'out':round(K[-1]['e']+.02,2),'alasan':alasan});W+=K;continue
        if len(kata)==len(K):W+=[{**k,'w':w} for k,w in zip(K,kata)];continue
        r=lambda s:re.sub(r'\W','',s.lower())   # jumlah kata berubah: waktu dibagi di antara kata yang masih cocok
        for tag,i1,i2,j1,j2 in difflib.SequenceMatcher(None,[r(k['w']) for k in K],[r(w) for w in kata],autojunk=False).get_opcodes():
            if tag=='equal':W+=[{**K[i1+q],'w':kata[j1+q]} for q in range(i2-i1)]
            elif j2>j1:
                a=K[i1]['t'] if i2>i1 else (W[-1]['e'] if W else K[0]['t']);b=K[i2-1]['e'] if i2>i1 else (K[i1]['t'] if i1<len(K) else a+.3*(j2-j1));n_=j2-j1;W+=[{'t':round(a+(b-a)*q/n_,3),'e':round(a+(b-a)*(q+1)/n_,3),'w':kata[j1+q]} for q in range(n_)]
    if not salah:
        json.dump(W,open('words.json','w'),ensure_ascii=False,indent=0);P=proyek();P['buang']=B
        if not B:P.pop('buang')
        tulis(P)
    return salah
def warna_dasar(src):
    """koreksi cahaya ringan dari rata-rata terang rekaman; ruangan yang memang gelap dibiarkan gelap"""
    import cv2,numpy as np
    v=cv2.VideoCapture(src);n=int(v.get(7));Y=[]
    for i in range(12):
        v.set(1,int(n*(i+.5)/12));ok,f=v.read()
        if ok:Y.append(cv2.cvtColor(cv2.resize(f,(160,160)),cv2.COLOR_BGR2GRAY).astype('f4')/255)
    Y=np.array(Y);m=float(Y.mean());hi=float(np.percentile(Y,99.3));g=float(np.clip(np.log(.34)/np.log(max(m,.05)),.84,1)) if m<.34 else float(np.clip(np.log(.52)/np.log(m),1,1.15)) if m>.58 else 1.;return {'gamma':round(g,2),'gain':round(float(np.clip(.95/max(hi**g,.3),1,1.12)),2),'lift':0,'sat':1.06}
def adegan_di(teks):
    """tempelkan nomor adegan rencana.json ke baris laporan yang menyebut detik"""
    try:A=json.load(open('rencana.json'))['adegan']
    except Exception:return teks
    R=[(a['no'],*map(float,a['detik'].split('-')),a['jenis']) for a in A if re.match(r'^[\d.]+-[\d.]+$',a.get('detik',''))]
    def f(l):
        m=re.match(r'^\D{0,6}(\d+\.\d+)(?:-(\d+\.\d+))?',l)
        if not m:return l
        t=float(m[1])+.05;r=next((x for x in R if x[1]<=t<x[2]),None);return f'{l}   <- '+(f'adegan {r[0]} ({r[3]})' if r else 'penutup' if R and t>=R[-1][2] else '?')
    return '\n'.join(f(l) for l in teks.split('\n'))
PERBAIKI='Ubah adegan itu di rencana.json: pendekkan teksnya dengan / atau (kurung), pilih "varian" lain, atau ganti "jenis". Lalu jalankan: '+INI
def mutu(F):
    """tiga pemeriksa hasil akhir sekaligus. Sesudah tiga putaran perbaikan, sisanya dilaporkan apa adanya supaya tidak berputar terus"""
    N=('qc','irama','halus');A=[sp.Popen([PY,f'{SK}/{x}.py',F],stdout=sp.PIPE,stderr=sp.STDOUT,text=True) for x in N];salah=[]
    for n,a in zip(N,A):
        o=a.communicate()[0];open(f'out/{n}.log','w').write(o)
        if a.returncode:salah.append(f'--- {n}\n'+adegan_di('\n'.join(x for x in o.strip().split('\n') if n!='qc' or '!!' in x or 'BELUM' in x)[-1800:]))
    if not salah:print('HASIL LOLOS: mutu, irama, dan kehalusan');return 0
    p='out/putaran';k=int(open(p).read())+1 if os.path.exists(p) else 1;open(p,'w').write(str(k));print('\n'.join(salah)+'\nBukti gambar: out/qc.jpg, out/mulus.jpg, out/halus.jpg')
    if k<3:return 1
    print('SUDAH TIGA PUTARAN. Kirim hasilnya dan sebutkan kekurangan di atas ke user apa adanya.');return 0
def utama():
    global C
    if opsi('--mutu'):sys.exit(mutu(opsi('--mutu')))
    if opsi('--cek-mesin'):K=mesin(D);print(TOLAK.format('\n'.join('- '+x for x in K),SK) if K else 'MESIN SANGGUP. Foto Pexels: '+('bisa diambil' if jaringan('images.pexels.com') else 'TIDAK bisa diambil; pakai benda bawaan atau foto dari user'));sys.exit(3 if K else 0)
    baru=not os.path.exists(f'{D}/jalan.json');sumber=opsi('--naskah') or (bebas[0] if bebas else None)
    if baru:
        if not sumber:berhenti(f'Belum ada proyek di {os.path.abspath(D)}. Mulai dengan: {INI} /jalur/video.mp4',1)
        if not os.path.isfile(sumber):berhenti(f'File "{sumber}" tidak ditemukan',1)
        sumber=os.path.abspath(sumber);K=mesin(D)
        if K:berhenti(TOLAK.format('\n'.join('- '+x for x in K),SK),3)
        print('1/9 menyiapkan proyek (pertama kali 1-3 menit)',flush=True);r=sp.run(['bash',f'{SK}/siapkan.sh',D],text=True,capture_output=True)
        if r.returncode:berhenti((r.stdout+r.stderr)[-2500:]+'\n\nGAGAL menyiapkan. Perbaiki penyebabnya lalu ulangi perintah yang sama.',1)
        os.chdir(D);print('    '+'\n    '.join(x for x in r.stdout.strip().split('\n') if x.startswith(('Foto','Chrome','SIAP'))));P=proyek();P.update(src='' if opsi('--naskah') else sumber,clips=[],judul='');P['audio']={'sfx':[],'lufs':-14};skala=2 if opsi('--4k') else 1
        C={'naskah':bool(opsi('--naskah')),'bahasa':opsi('--bahasa','id'),'suasana':opsi('--suasana','hangat'),'skala':skala,'pexels':'Pexels bisa diakses' in r.stdout}
        if C['naskah']:shutil.copy(sumber,'naskah.txt');T=opsi('--ukuran','tegak')!='mendatar'
        else:
            j=json.loads(sp.run(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=width,height:stream_side_data=rotation:format=duration','-of','json',sumber],capture_output=True,text=True).stdout or '{}')
            if not j.get('streams'):berhenti(f'"{sumber}" bukan video yang bisa dibaca',1)
            s=j['streams'][0];put=any(abs(x.get('rotation',0))%180==90 for x in s.get('side_data_list',[]));T=(s['width']<s['height'])!=put;C['dur']=float(j['format']['duration'])
            if isinstance(opsi('--ukuran'),str):T=opsi('--ukuran')!='mendatar'
        P['w'],P['h']=(1080,1920) if T else (1920,1080);P['fps']=60
        if skala==1:P['olah']='cepat'
        tulis(P);simpan()
    else:
        os.chdir(D);C=json.load(open('jalan.json'))
        if sumber and proyek().get('src') and os.path.abspath(os.path.join(os.environ.get('PWD','.'),sumber))!=proyek()['src'] and not os.path.samefile(proyek()['src'],sumber if os.path.exists(sumber) else '.'):berhenti(f'Proyek di {os.getcwd()} sudah dipakai untuk {proyek()["src"]}. Untuk video lain tambahkan: --proyek nama-lain',1)
    os.makedirs('out',exist_ok=True);P=proyek();SUARA=not C['naskah']
    if isinstance(opsi('--bukan-ucapan'),str):
        for x in opsi('--bukan-ucapan').split(','):a,b=map(float,x.split('-'));P.setdefault('bukan_ucapan',[]).append([a,b])
        tulis(P);C['lulus'].pop('susun',None)
    if SUARA:
        if not sudah('analisis'):print('2/9 mengenali video');perintah('analisis video',[PY,f'{SK}/analisis.py',P['src']],0);P=proyek();P['grade']=warna_dasar(P['src']);tulis(P);lulus('analisis')
        kerja('transkrip',[PY,f'{SK}/transkrip.py',P['src'],'--bahasa',C['bahasa']],'ya')
        if not os.path.exists('out/ucapan-asli.json'):buat_ucapan()
        panjang=C.get('dur',0)>150
        minta('ucapan','ya',f"""Buka {os.getcwd()}/ucapan.txt dan betulkan ejaannya (nama orang, istilah, kata yang salah dengar). Lihat juga out/analisis.jpg supaya tahu isi videonya.
- Jangan mengubah [detik], menghapus baris, atau mengganti gaya bicaranya. Kata yang tidak jelas: tebak dari kalimatnya.
- Ucapan yang memang harus dibuang (salah ngomong lalu diulang, basa-basi): beri - di depan baris dan alasan di belakang, contoh: - [12.40] eh tunggu ulang ya  # ulangan"""+(f'\n- Rekaman ini panjang ({C["dur"]/60:.1f} menit). Pilih satu gagasan utuh 30-90 detik: pembuka, alasan, contoh, kesimpulan. Baris lain diberi tanda - semua.' if panjang else '\n- Jangan membuang contoh, alasan, atau pengecualian. Video yang sudah dipotong user dipakai utuh.'))
        c=cap('ucapan.txt')
        if not sudah('ejaan',c):
            x=pakai_ucapan()
            if x:berhenti('\n'.join(x)+f'\n\nBetulkan ucapan.txt lalu jalankan: {INI}',1)
            lulus('ejaan',c);C['lulus'].pop('susun',None)
        c=cap('words.json')+hashlib.sha1(json.dumps(proyek().get('buang',[])).encode()).hexdigest()[:6]
        if not sudah('susun',c):
            print('3/9 menyusun materi');perintah('materi disusun',[PY,f'{SK}/materi.py','--susun'],0,f'Bagian bersuara tanpa teks: kalau itu ucapan, sisipkan katanya di baris terdekat ucapan.txt; kalau tawa, musik, atau bising: {INI} --bukan-ucapan mulai-akhir (boleh beberapa, dipisah koma)');lulus('susun',c)
    elif not sudah('susun'):perintah('naskah dibaca',[PY,f'{SK}/rencana.py','--naskah','naskah.txt']);lulus('susun')
    if not sudah('racik'):
        print('4/9 meracik tampilan');o=perintah('racik tampilan',[PY,f'{SK}/racik.py',*([P['src']] if SUARA else ['naskah.txt']),'--suasana',C['suasana'],'--simpan'],0);m=re.search(r'huruf\.py (\S+) (\S+)',o)
        if m:
            r=sp.run([PY,f'{SK}/huruf.py',m[1],m[2]],capture_output=True,text=True)
            if r.returncode:print('    huruf tetap bawaan:',(r.stdout+r.stderr).strip().split('\n')[-1][:140])
        lulus('racik')
    if SUARA:kerja('footage',[PY,'-u',f'{SK}/footage.py'],rekam(),tunggu=False)   # berjalan selagi rencananya dikerjakan
    if not os.path.exists('rencana.json'):print('5/9 menyusun rencana adegan');perintah('rencana otomatis',[PY,f'{SK}/rencana.py','--buat'],0)
    minta('rencana','ya',f"""Rencana adegan sudah ditulis otomatis dan sudah bisa dirender. Tugasmu membuatnya lebih pas dengan ISI ucapan. Buka {os.getcwd()}/rencana.json dan baca {S}/references/rencana.md dulu.
Yang diubah:
1. Kata kunci *...*: satu sampai tiga kata yang paling membawa arti di kalimat itu.
2. "jenis" adegan yang lebih cocok dengan arti kalimatnya (menu: python3 {SK}/rencana.py --menu).
3. "foto": """+('ganti sepertiga sampai setengah benda bawaan dengan foto asli Pexels ("potong:nomor" atau "utuh:nomor"; nomor ada di alamat foto pexels.com).' if C.get('pexels') else 'Pexels tidak bisa diakses dari mesin ini, jadi pakai "benda:nama" (daftar: python3 '+SK+'/benda.py --cari "kata dari kalimat") atau foto yang dikirim user di folder foto/.')+f"""
4. "penutup": dua sampai empat kata inti yang menyimpulkan video, dan "judul" untuk nama file.
Jangan menulis waktu, letak, ukuran, atau warna: itu dihitung mesin. Cek dengan: python3 {SK}/rencana.py --periksa""")
    c=cap('rencana.json','words.json','src/khusus.tsx')+klip()
    if not sudah('tulis',c):
        print('6/9 menulis adegan');perintah('tulis adegan',[PY,f'{SK}/rencana.py','--tulis'],3);P=proyek()
        if os.path.exists('daftar.json'):
            o=perintah('foto disiapkan',[PY,f'{SK}/foto.py','daftar.json'],0,f'Foto yang gagal diambil: ganti nomornya, atau pakai "benda:nama" di rencana.json. Lalu jalankan: {INI}');kurang=[x for x in set(re.findall(r"src: '([^']+)'",open('src/Main.tsx').read())) if not os.path.exists(f'media/gambar/{x}')]
            if kurang:berhenti(o[-1500:]+f'\n\nGAGAL: foto {", ".join(kurang)} tidak jadi. Ganti di rencana.json lalu jalankan: {INI}',1)
        perintah('kode diperiksa',['npx','tsc','-p','.'],0,'Kesalahan di src/khusus.tsx: perbaiki di sana. Kalau bukan dari khusus.tsx, jalankan python3 '+SK+'/rencana.py --tulis --paksa');perintah('materi diperiksa',[PY,f'{SK}/materi.py'],1,PERBAIKI) if SUARA else None
        lulus('tulis',cap('rencana.json','words.json','src/khusus.tsx')+klip())
    if SUARA:kerja('footage',[PY,'-u',f'{SK}/footage.py'],rekam())
    G=cap('src/*','media/segs.json','media/gambar/*')+klip()
    if not sudah('letak',G):
        print('7/9 memeriksa letak teks',flush=True);kerja('letak',['node','cek.mjs'],G,'Letak belum bersih. '+PERBAIKI,rapi=adegan_di)
    if not sudah('gambar',G):
        R=[(a['detik'].split('-')) for a in json.load(open('rencana.json'))['adegan']];t=[round(max(float(a)+.6*(float(b)-float(a)),float(b)-.24),2) for a,b in R];e=float(R[-1][1]);t.append(round(e+1.4,2));kerja('gambar',['node','still.mjs',*map(str,t[:60]),'--skala','0.3'],G)
    minta('lihat',G,f"""Buka dan LIHAT {os.getcwd()}/out/lihat.jpg (satu gambar per adegan, urut)"""+(' dan out/foto.jpg (foto hasil potong)' if os.path.exists('out/foto.jpg') else '')+f""". Jawab untuk tiap adegan:
- Gambarnya mewakili kalimatnya? Kata kuncinya benar?
- Ada teks yang menutup muka orang di FOTO, terpotong, atau sulit dibaca?
- Ada foto yang potongannya rusak, kosong, atau salah orang/benda?
Ada yang kurang: ubah rencana.json lalu jalankan {INI} (tanpa --oke) dan lihat lagi. Kalau kamu tidak bisa membuka gambar, kirim out/lihat.jpg ke user dan minta pendapatnya.""")
    c=hashlib.sha1(json.dumps([proyek()['audio'],klip()]).encode()).hexdigest()[:12]
    if not sudah('suara',c):print('8/9 mencampur suara');perintah('suara dicampur',[PY,f'{SK}/mix.py'],2);lulus('suara',c)
    kerja('render',['node','render.mjs','--skala',str(C['skala'])],G)
    c=G+c
    if not sudah('gabung',c):perintah('gabung',[PY,f'{SK}/gabung.py','--skala',str(C['skala'])],2);lulus('gabung',c)
    F=sorted(glob.glob('hasil/*1080p.mp4'),key=os.path.getmtime)[-1]
    if not sudah('mutu',c):
        print('9/9 memeriksa hasil (1-3 menit)',flush=True);kerja('mutu',[PY,os.path.abspath(__file__),'--mutu',F],c,'Hasil belum lolos. '+PERBAIKI);print('\n'.join('    '+x for x in open('out/mutu.log').read().strip().split('\n')))
    Z=sorted(x for x in glob.glob('hasil/*.mp4') if os.path.getmtime(x)>=os.path.getmtime(F)-900)
    print('\nSELESAI. Kirim ke user:\n'+'\n'.join('  '+os.path.abspath(x) for x in Z)+f"""
Lihat out/qc.jpg sekali, lalu balas pendek: apa yang dibuat, bagian yang ilustrasi (chat, grafik, benda), ucapan yang dibuang beserta alasannya, dan minta user mendengarkan sekali.
Revisi: ubah rencana.json lalu jalankan {INI} lagi.""")
if __name__=='__main__':utama()
