"""Dapur riset. Jalankan di folder proyek; hasil di ./riset/
  python3 riset.py pantau [--hari 30] [--akun a,b]     data terbaru semua akun acuan -> riset/laporan.md
  python3 riset.py ramal                               perkiraan arah 1-2 minggu ke depan + persilangan yang belum dibuat siapa pun -> riset/ramalan.md
  python3 riset.py cari ["kata kunci" "…"]             YouTube 7 hari terakhir, urut tayang per hari (tanpa kata: enam pencarian bawaan)
  python3 riset.py tonton <tautan|akun/id|berkas.mp4> …   unduh, DITONTON Gemini (gambar+suara) lalu dibedah ceritanya, lembar gambar, irama -> riset/tonton/
                                                       tanpa Gemini otomatis turun ke transkrip kasar; --kasar memaksanya
  python3 riset.py tonton --shorts 4 ["kata kunci"]     cari Shorts paling ramai minggu ini lalu ditonton Gemini langsung dari tautannya
  python3 riset.py pola                                hitung pola dari semua yang sudah ditonton di riset/tonton/
  python3 riset.py nyata ["kata kunci" …]              berita receh yang benar-benar terjadi dan yang sedang dicari orang -> riset/nyata.md
  python3 riset.py kocok [--n 8] [--mesin nama]        bibit acak untuk enam mesin drama, supaya tidak mandek
  python3 riset.py ukur [berkas.mp4|id …]              ukur editannya: potongan, gerak, gambar diam, dibanding acuan (tanpa nama: semua yang sudah ditonton)
  python3 riset.py tonton --teratas 6                  enam yang paling meledak di laporan terakhir
  python3 riset.py kalender [--hari 45]                momen Indonesia yang akan datang + bibit cerita
  python3 riset.py tambah akun [yt:channel] …          tambah akun acuan
  python3 riset.py sendiri akun                        video channel sendiri: mana yang jalan, mana yang tidak"""
import sys,os,re,json,math,shutil,threading,time,statistics as st,subprocess as sp,datetime as dt,urllib.request,urllib.parse,collections
from concurrent.futures import ThreadPoolExecutor as Kolam
S=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));W=dt.timezone(dt.timedelta(hours=7));KINI=time.time()
PRIBADI=os.path.expanduser('~/.config/animasi-cerita/akun.json');A=sys.argv[1:]
def opsi(n,b):return type(b)(A[A.index(n)+1]) if n in A and A.index(n)+1<len(A) else b
bebas=lambda:[a for i,a in enumerate(A[1:],1) if not a.startswith('--') and not (A[i-1].startswith('--'))]
jt=lambda v:f'{v/1e6:.1f} jt' if v>=1e6 else f'{v/1e3:.0f} rb' if v>=1e3 else str(int(v))
def akun():
    d=json.load(open(S+'/assets/akun.json'))
    if os.path.exists(PRIBADI):
        for k,v in json.load(open(PRIBADI)).items():d.setdefault(k,{}).update(v)
    return d
KUNCI=threading.Lock()
def ytdlp():
    with KUNCI:
      if not shutil.which('yt-dlp'):sp.run([sys.executable,'-m','pip','install','-q','--break-system-packages','yt-dlp'],check=True)
    return shutil.which('yt-dlp') or sys.exit('yt-dlp gagal dipasang')
# ---------- sumber data
def tiktok(a,n=80):
    r=sp.run([ytdlp(),'--flat-playlist','-J','--no-warnings','--playlist-end',str(n),'https://www.tiktok.com/@'+a],capture_output=True,text=True,timeout=100)
    if r.returncode or not r.stdout.strip():raise RuntimeError((r.stderr.strip().split('\n') or ['kosong'])[-1][:160])
    return [dict(akun=a,id=x['id'],url=f"https://www.tiktok.com/@{a}/video/{x['id']}",t=x['timestamp'],v=x.get('view_count') or 0,suka=x.get('like_count') or 0,komen=x.get('comment_count') or 0,bagi=x.get('repost_count') or 0,d=x.get('duration') or 0,c=(x.get('description') or x.get('title') or '').replace('\n',' ')) for x in json.loads(r.stdout)['entries'] if x.get('timestamp')]
def halaman(u):
    q=urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36','Accept-Language':'id-ID,id;q=0.9','Cookie':'PREF=hl=id&gl=ID'})
    m=re.search(r'var ytInitialData = (\{.*?\});</script>',urllib.request.urlopen(q,timeout=25).read().decode('utf8','ignore'),re.S)
    return json.loads(m[1]) if m else {}
def gali(d,k):
    for a,b in (d.items() if isinstance(d,dict) else [(None,x) for x in d] if isinstance(d,list) else []):
        if a==k:yield b
        yield from gali(b,k)
def angka(s):
    m=re.search(r'(\d[\d.,]*)\s*(rb|ribu|jt|juta|M|K)?',(s or '').replace('\xa0',' '))
    if not m:return 0
    k={'rb':1e3,'ribu':1e3,'K':1e3,'jt':1e6,'juta':1e6,'M':1e9 if 'ditonton' in s and m[2]=='M' else 1e6}.get(m[2],1);x=m[1]
    return float(x.replace('.','').replace(',','.'))*k if k>1 else float(re.sub(r'\D','',x) or 0)
def umur(s):
    m=re.search(r'(\d+)\s*(detik|dtk|menit|mnt|jam|j|hari|h|minggu|mgg|bulan|bln|tahun|thn)\b',s or '');u={'d':1/3600,'m':1/60,'j':1,'h':24}
    if not m:return 24*7
    k=m[2];return int(m[1])*(168 if k in('minggu','mgg') else 720 if k in('bulan','bln') else 8760 if k in('tahun','thn') else u[k[0]])
def shorts(d):
    for s in gali(d,'shortsLockupViewModel'):
        j=(s.get('overlayMetadata') or {}).get('primaryText',{}).get('content','');t=s.get('accessibilityText','')
        yield dict(id=s.get('entityId','').replace('shorts-shelf-item-',''),c=j,v=angka(t[len(j):]))
def cari_shorts(q):
    """Shorts tujuh hari terakhir untuk satu kata kunci, terbanyak dilihat dulu"""
    d=halaman('https://www.youtube.com/results?search_query='+urllib.parse.quote(q)+'&sp=CAMSBAgDEAk%3D');L=list(shorts(d))
    for v in gali(d,'videoRenderer'):
        if v.get('videoId') and ('/shorts/' in json.dumps(v.get('navigationEndpoint') or {})):L.append(dict(id=v['videoId'],c=''.join(r['text'] for r in v['title']['runs']),v=angka((v.get('viewCountText') or {}).get('simpleText'))))
    return list({x['id']:x for x in L}.values())
def yt_channel(a):
    L=list(shorts(halaman(f'https://www.youtube.com/@{a}/shorts')));m=st.median([x['v'] for x in L]) if L else 1
    return [dict(akun='yt:'+a,url='https://www.youtube.com/shorts/'+x['id'],kali=x['v']/max(m,1),urut=i,**x) for i,x in enumerate(L)]
# ---------- penilaian
# yang dinilai hanya inti captionnya: tanpa tagar, kredit musik, dan keterangan panjang
inti=lambda c:re.sub(r'#\S+','',re.split(r'musik:|kredit|tokoh dan kejadian',c,flags=re.I)[0])[:320]
TEMA={'uang & utang':r'utang|bon\b|ribu|juta|bayar|harga|murah|mahal|gaji|uang|duit|koin|lunas|celengan','sekolah & kampus':r'sekolah|kelas|guru|ujian|\buas\b|kantin|skripsi|kampus|wisuda|beasiswa|porseni|rapor','keluarga':r'\babah|mamah|\bibu|bapak|kakak|\bkak\b|adik|nenek|\bnek\b|anak|keluarga|ayah','tetangga & RT':r'pak rt|\brt\b|tetangga|kampung|warga|ronda|gang\b|arisan|got\b|kerja bakti','kerja & kantor':r'kantor|bos|manajer|direktur|karyawan|lembur|dipecat|pegawai|montir|petugas|satpam','jalan & kendaraan':r'motor|mobil|\btol\b|ban\b|kereta|palang|parkir|rem\b|ojol|bus\b|truk','pesawat & kapal':r'pesawat|pilot|kokpit|landasan|kapal|bandara','makanan & warung':r'nasi|seblak|\bmi\b|mie|warung|masak|dapur|kopi|es teh|singkong|jualan','bangunan & cara kerja':r'gedung|jembatan|bendungan|terowongan|rumah|tanah|kolam|stadion|mesin|cara kerja|dibangun','bahaya & selamat':r'bahaya|selamat|tenggelam|kesedot|jatuh|ketabrak|digigit|meledak|kebakaran|damkar|longsor','misteri & barang hilang':r'misteri|hantu|\bhilang|\bilang\b|maling|siapa yang|rahasia|diam-diam|kentongan','cinta & mantan':r'mantan|gebetan|pacar|suka sama|nikah|jodoh|istri|suami','sejarah':r'tahun 1\d{3}|perang|sejarah|kerajaan|belanda|romawi|titanic|kisah nyata','absurd "bagaimana kalau"':r'kalau semua|di negara|di kota ini|raksasa|jadi presiden|satu dunia|bagaimana kalau|tiba-tiba semua','balas dendam & strategi':r'balas|hancurin|jebak|strategi|dendam|kesalahan terakhir|musuh','cuaca & musim':r'hujan|banjir|kemarau|panas banget|\bbadai|\bangin|petir|salju','hari besar':r'natal|tahun baru|lebaran|ramadan|puasa|sahur|hari ibu|hari guru|17 agustus|imlek|mudik|takjil'}
CIRI={'dibuka ucapan tokoh':r'^\s*[“"]','ada angka pasti':r'\d|\b(dua|tiga|empat|lima|enam|tujuh|delapan|sembilan|sepuluh|puluh|ratus|ribu|juta)\b','ada yang dilarang/dimarahi/dituduh':r'malah|padahal|dimarah|ngamuk|diusir|dipecat|dilarang|dituduh|ngelarang|murka|diseret','mengajak memihak/menebak':r'tebak|belain|menurut kamu|kalau kamu|pantas .* nggak|yang salah','bersambung':r'bagian \d|part ?\d|episode ?\d|eps ?\d|bersambung','ada iklan':r'kunjungi|pakai kode|promo|daftar sekarang|#ad\b|#iklan'}
IKLAN=r'kunjungi|pakai kode|promo\b|daftar sekarang|#ad\b|#iklan|pesan animasi|pesan jasa|jasa animasi|link di bio|saweria'
def nilai(V):
    """kali = tayang dibanding video lain di akun dan masa yang sama; video muda disetarakan ke umur 3 hari (perkiraan)"""
    g=collections.defaultdict(list)
    for x in V:x['jam']=max((KINI-x['t'])/3600,1);x['setara']=x['v']/min(1,(x['jam']/72)**.55);g[x['akun']].append(x)
    for L in g.values():
        for x in L:
            # dibanding delapan video yang tayangnya paling berdekatan, supaya akun yang sedang naik tidak menipu
            T=sorted((y for y in L if y is not x),key=lambda y:abs(y['t']-x['t']))[:8];x['kali']=x['setara']/max(st.median([y['setara'] for y in T]) if T else x['setara'],1)
        for x in L:x['perjam']=x['v']/x['jam'];x['pbagi']=100*x['bagi']/max(x['v'],1);x['psuka']=100*x['suka']/max(x['v'],1)
    return g
def baris(x,n=130):
    w=dt.datetime.fromtimestamp(x['t'],W);return f"| {x['akun']} | {w:%d/%m %H}.00 | {jt(x['v'])} | {x['kali']:.1f}x | {x['pbagi']:.1f}% | {x['d']:.0f} | {x['c'][:n].replace('|','/')} | {x['id']} |"
skor=lambda x:math.log10(x['setara']+10)+.6*math.log10(max(x['kali'],.01))
def campur(L,per,n):
    c=collections.Counter();o=[]
    for x in L:
        if c[x['akun']]<per:c[x['akun']]+=1;o.append(x)
        if len(o)==n:break
    return o
KEP='| akun | tayang WIB | dilihat | dibanding biasanya | dibagikan | dtk | isi | id |\n|---|---|---|---|---|---|---|---|'
def pantau():
    D=akun();h=opsi('--hari',30);ikut=opsi('--akun','');pilih=ikut.split(',') if ikut else list(D);os.makedirs('riset/data',exist_ok=True);V=[];Y=[];gagal=[]
    def satu(a):
        for k in range(2):
            try:return a,(yt_channel(a[3:]) if a.startswith('yt:') else tiktok(a)),None
            except Exception as e:g=str(e)[:160]
        return a,[],g
    with Kolam(6) as p:
        for a,L,e in p.map(satu,pilih):
            if e or not L:gagal.append(f'{a}: {e or "tidak ada video"}');continue
            (Y if a.startswith('yt:') else V).extend(L)
    V=[x for x in V if x['v']>0];g=nilai(V);B=[x for x in V if x['jam']<=h*24];N=[x for x in B if not re.search(IKLAN,x['c'],re.I)];json.dump(dict(waktu=KINI,tiktok=V,youtube=Y),open('riset/data/pantau.json','w'),ensure_ascii=False)
    o=[f"# Laporan riset {dt.datetime.fromtimestamp(KINI,W):%d %B %Y %H.%M} WIB",f"{len(g)} akun TikTok ({len(B)} video dalam {h} hari terakhir), {len({x['akun'] for x in Y})} channel YouTube. \"Dibanding biasanya\" = tayang video itu dibagi median akunnya; video yang umurnya di bawah 3 hari disetarakan, jadi angkanya perkiraan."]
    if gagal:o+=['**Gagal dibuka:** '+'; '.join(gagal)]
    o+=['\n## Meledak (paling banyak 4 per akun)',KEP]+[baris(x) for x in campur(sorted(N,key=lambda x:-skor(x)),4,18)]
    M=[x for x in N if x['jam']<=72 and x['kali']>=1];o+=['\n## Sedang naik (umur di bawah 3 hari)',KEP]+[baris(x) for x in campur(sorted(M,key=lambda x:-x['perjam']),4,12)]
    Z=sorted([x for x in B if x['jam']>=12],key=lambda x:-x['v']/max(x['jam'],24));o+=['\n## Paling kencang: tayangan per hari (inilah yang sedang viral, bukan yang terbesar sepanjang masa)','| per hari | '+KEP.split('\n')[0][2:],'|---'+KEP.split('\n')[1]]+[f"| {jt(x['v']*24/max(x['jam'],24))} {baris(x)}" for x in campur(Z,3,16)]
    o+=['\n## Paling dibagikan (tanda orang menyuruh temannya menonton)',KEP]+[baris(x) for x in campur(sorted([x for x in B if x['v']>5e4],key=lambda x:-x['pbagi']),3,10)]
    o+=['\n## Yang tidak jalan (pelajari bedanya)',KEP]+[baris(x) for x in campur(sorted([x for x in N if x['jam']>48],key=lambda x:x['kali']),2,8)]
    def tabel(R,jud):
        t=[f'\n## {jud}','| | video | dibanding biasanya (tengah) | 10 hari terakhir | jumlah 10 hari | akun |','|---|---|---|---|---|---|'];q=[]
        for n,rx in R.items():
            L=[x for x in B if re.search(rx,inti(x['c']),re.I)];T=[x for x in L if x['jam']<=240]
            if len(L)>=4:q.append((st.median([x['kali'] for x in (T if len(T)>2 else L)]),n,L,T))
        for m,n,L,T in sorted(q,key=lambda z:-z[0]):t.append(f"| {n} | {len(L)} | {st.median([x['kali'] for x in L]):.1f}x | {f'''{st.median([x['kali'] for x in T]):.1f}x''' if T else '-'} | {len(T)} | {len({x['akun'] for x in L})} |")
        return t
    o+=tabel(TEMA,'Tema (tinggi dan sedikit dibuat = peluang; tinggi dan sudah banyak = harus beda sudut)')+tabel(CIRI,'Cara membuka')
    o+=['\n## Akun: 7 hari terakhir','| akun | video | tengah 7 hari | tengah sebelumnya | arah | durasi tengah | jam tayang terbanyak |','|---|---|---|---|---|---|---|']
    for a,L in sorted(g.items(),key=lambda z:-st.median([x['v'] for x in z[1]])):
        T=[x['setara'] for x in L if x['jam']<=168];P=[x['setara'] for x in L if 168<x['jam']<=h*48];c=collections.Counter(dt.datetime.fromtimestamp(x['t'],W).hour for x in L).most_common(3)
        o.append(f"| {a} | {len(T)} | {jt(st.median(T)) if T else '-'} | {jt(st.median(P)) if P else '-'} | {('naik' if st.median(T)>1.25*st.median(P) else 'turun' if st.median(T)<.8*st.median(P) else 'tetap') if T and P else '-'} | {st.median([x['d'] for x in L]):.0f} dtk | {', '.join(f'{j}.00' for j,_ in c)} |")
    if Y:o+=['\n## YouTube Shorts (48 terbaru per channel, dibanding median channelnya)','| channel | dilihat | dibanding biasanya | urutan dari terbaru | judul |','|---|---|---|---|---|']+[f"| {x['akun'][3:]} | {jt(x['v'])} | {x['kali']:.1f}x | {x['urut']+1} | {x['c'][:110].replace('|','/')} |" for x in sorted(Y,key=lambda x:-x['kali'])[:14]]
    n=collections.Counter(m.lower() for x in B for m in set(re.findall(r'@([\w.]{4,})',x['c'])) if m.lower().rstrip('.') not in {k.lower() for k in D})
    if n:o+=['\n## Akun lain yang disebut (coba `pantau --akun …`, lalu `tambah` kalau bagus)',', '.join(f'@{k} ({v})' for k,v in n.most_common(12))]
    open('riset/laporan.md','w').write('\n'.join(o)+'\n');print('\n'.join(o));print('\n-> riset/laporan.md')
def cari():
    o=[]
    def satu(q):
        L=[]
        for v in gali(halaman('https://www.youtube.com/results?search_query='+urllib.parse.quote(q)+'&sp=CAMSBAgDEAE%3D'),'videoRenderer'):
            u=umur((v.get('publishedTimeText') or {}).get('simpleText'));n=angka((v.get('viewCountText') or {}).get('simpleText'));L.append((n/max(u/24,.5),n,u,(v.get('lengthText') or {}).get('simpleText','-'),v['ownerText']['runs'][0]['text'],v['title']['runs'][0]['text'],'https://youtu.be/'+v['videoId']))
        K=[(x['v'],x['c'],'https://www.youtube.com/shorts/'+x['id']) for x in cari_shorts(q)];return q,L,K
    with Kolam(4) as p:
        for q,L,K in p.map(satu,bebas() or ['animasi cerita','animasi lucu','cerita sedih animasi','kisah nyata animasi','kok bisa','cara kerja animasi']):
            o+=[f'\n## "{q}": video panjang 7 hari terakhir','| tayang per hari | total | umur | durasi | channel | judul | tautan |','|---|---|---|---|---|---|---|']+[f'| {jt(a)} | {jt(b)} | {c/24:.0f} hr | {d} | {e[:28]} | {f[:95].replace("|","/")} | {u} |' for a,b,c,d,e,f,u in sorted(L,reverse=True)[:12]]
            o+=[f'\n## "{q}": Shorts 7 hari terakhir','| total | judul | tautan |','|---|---|---|']+[f'| {jt(a)} | {b[:110].replace("|","/")} | {u} |' for a,b,u in sorted(K,reverse=True)[:12]]
    os.makedirs('riset',exist_ok=True);open('riset/cari.md','a').write('\n'.join(o)+'\n');print('\n'.join(o))
# ---------- perkiraan ke depan
def ramal():
    """arah dengan hasil tinggi dan pembuat sedikit, ditambah persilangan tema yang belum ada di data. Ini perkiraan dari data akun acuan, bukan kepastian."""
    f='riset/data/pantau.json'
    if not os.path.exists(f) or KINI-os.path.getmtime(f)>43200:
        import io,contextlib
        with contextlib.redirect_stdout(io.StringIO()):pantau()
    P=json.load(open(f));V=[x for x in P['tiktok'] if not re.search(IKLAN,x['c'],re.I)];nilai(V);D=akun();B=[x for x in V if x['jam']<=720];T10=[x for x in B if x['jam']<=240];R=[]
    for n,rx in TEMA.items():
        L=[x for x in B if re.search(rx,inti(x['c']),re.I)];a=[x['kali'] for x in L if x['jam']<=240];b=[x['kali'] for x in L if x['jam']>240]
        if len(L)<3:R.append((.9,n,L,a,b,'hampir belum ada yang membuat: taruhan, coba satu'));continue
        kena=sum(x['kali']>=3 for x in L)/len(L);ma=st.median(a) if a else 0;mb=st.median(b) if b else 0;ramai=len(a)/max(len(T10),1);luas=len({x['akun'] for x in L})
        q=(math.log2(1+st.median([x['kali'] for x in L]))+1.6*kena+.5*(1 if a and b and ma>1.25*mb else -1 if a and b and ma<.8*mb else 0))*(1.15 if luas>=3 else .85)/(1+1.4*max(0,ramai-.15))
        ket=('naik' if a and b and ma>1.25*mb else 'mendingin' if a and b and ma<.8*mb else 'tetap')+(', masih jarang' if ramai<.12 else ', ramai: wajib beda sudut' if ramai>.25 else '')
        R.append((q,n,L,a,b,ket))
    R.sort(key=lambda z:-z[0]);o=[f"# Perkiraan {dt.datetime.fromtimestamp(KINI,W):%d %B %Y}: arah 1 sampai 2 minggu ke depan",'Dihitung dari hasil dibanding kebiasaan akunnya, arah 10 hari terakhir, jumlah pembuat, dan kepadatan. Perkiraan, bukan kepastian; pakai untuk memilih, lalu uji dengan video sungguhan.','','| nilai | tema | arah | tembus 3x biasanya | 10 hari / 30 hari | contoh untuk dipelajari (jangan ditiru) |','|---|---|---|---|---|---|']
    for q,n,L,a,b,ket in R[:12]:
        c=sorted(L,key=lambda x:-skor(x))[:2];o.append(f"| {q:.1f} | {n} | {ket} | {100*sum(x['kali']>=3 for x in L)/max(len(L),1):.0f}% | {len(a)} / {len(L)} | "+'; '.join(f"{x['akun']}/{x['id']} ({jt(x['v'])}) {x['c'][:60]}".replace('|','/') for x in c)+' |')
    G=collections.defaultdict(list)
    for x in T10:G[(D.get(x['akun']) or {}).get('jenis','lain')[:70]].append(x['setara'])
    o+=['\n## Bentuk cerita, 10 hari terakhir','| bentuk | video | tengah dilihat |','|---|---|---|']+[f"| {k.replace('|','/')} | {len(v)} | {jt(st.median(v))} |" for k,v in sorted(G.items(),key=lambda z:-st.median(z[1]))]
    atas=[n for _,n,L,*_ in R if len(L)>=3][:7];sil=[]
    for i,a in enumerate(atas):
        for b in list(TEMA):
            if a==b or (b in atas and atas.index(b)<i) or 'absurd' in b:continue
            n=sum(bool(re.search(TEMA[a],inti(x['c']),re.I) and re.search(TEMA[b],inti(x['c']),re.I)) for x in B)
            if n==0:sil.append((i,a,b))
    pakai=collections.Counter();pilih=[]
    for i,a,b in sil:
        if pakai[a]<3 and pakai['b'+b]<2:pakai[a]+=1;pakai['b'+b]+=1;pilih.append((a,b))
    o+=[f'\n## Persilangan yang belum muncul di {len(B)} video 30 hari terakhir','Tema kuat bertemu tema yang belum pernah digabung: tempat ide yang terasa baru.']+[f'- {a} x {b}' for a,b in pilih[:12]];print('\n'.join(o));print()
    import io,contextlib;s=io.StringIO()
    with contextlib.redirect_stdout(s):kalender()
    print(s.getvalue());open('riset/ramalan.md','w').write('\n'.join(o)+'\n\n'+s.getvalue());print('-> riset/ramalan.md')
# ---------- menonton
BEDAH="""Kamu dosen penulisan naskah dan penyunting video yang membedah video pendek ini untuk dipelajari MEKANISME-nya. Tonton gambar DAN suaranya sampai habis. Bahasa Indonesia, konkret, tanpa basa-basi, tanpa memuji. Jangan mengarang; kalau tidak terdengar tulis (tidak jelas).

## TRANSKRIP
Semua ucapan berurutan, tiap baris: [m:ss] NAMA/NARATOR: kata-kata persis seperti diucapkan (bahasa gaul dipertahankan).
## SEPULUH DETIK PERTAMA
Baris per detik dari 0 sampai 10: [detik] yang TERLIHAT bergerak di layar | yang TERDENGAR | teks. Lalu: pertanyaan apa yang muncul di kepala penonton, di detik berapa sudah jelas SIAPA, DI MANA, dan MASALAHNYA APA.
## ALUR
Ceritakan ulang dalam 5 kalimat. Lalu rantai: kejadian 1 -> karena itu -> 2 -> tapi -> 3 (tandai detik tiap belokan). Lalu: bagian mana yang membingungkan penonton baru, dan cara video menjaga supaya jelas (menyebut nama, mengulang, teks, benda, peta, dll).
## KARAKTER
Tiap tokoh: nama | rupa dan benda khas | maunya apa | kelemahannya | cara bicaranya + satu kutipan khas | diperkenalkan dengan perbuatan apa di detik berapa | berubah jadi apa di akhir.
## PREMIS
Satu kalimat "X malah Y padahal Z". Lalu kejadian nyata sehari-hari apa akarnya.
## EDITAN
Hitung dan uraikan: kira-kira berapa bidikan; rata-rata lama bidikan; jenis sambungan yang dipakai dengan contoh detiknya (potong biasa, potong di tengah gerakan, kamera meluncur tanpa potong, geser cepat kabur, zoom tembus, benda menutup layar, bentuk berubah jadi benda berikut, suara mendahului gambar); gerak kamera; benda/tokoh yang bergerak atau berubah bentuk; kapan gambar DIAM; cara menonjolkan hal penting (zoom, panah, warna, lambat). Apa yang membuatnya terasa mulus atau kasar.
## MUKA DAN WARNA
Daftar muka yang bereaksi TANPA bicara (detik, siapa, urutan perubahan wajahnya). Warna dan cahaya tiap adegan, kapan berubah dan perasaan apa yang ikut berubah. Gambar dari mata orang, benda bukti penuh layar, orang kecil di tempat luas: detiknya.
## ALAT DRAMA
Ada atau tidak, dengan detiknya; jangan dipaksakan ada: kalimat yang diulang dengan arti berubah; tokoh yang harus memilih padahal bisa diam; penonton tahu duluan; selesai palsu; pengakuan beruntun; lawan yang alasannya masuk akal; pencerita yang ikut salah. Satu gambar yang belum pernah ada di video lain.
## SUARA
Cara bicara narator/tokoh (kecepatan, akting), musik latar (ada/tidak, suasananya, kapan berubah/berhenti), daftar efek bunyi dengan detiknya.
## TEKS LAYAR
Takarir: letak, jumlah kata sekali tampil, warna, animasi. Teks lain: label, angka, judul.
## LUCU ATAU HARU
Tiap momen: [m:ss] kutipan/kejadian | kenapa kena (pemasangan di detik berapa, pelunasan di mana, jenisnya).
## ILMU
Pengetahuan nyata, di detik berapa, lewat kejadian atau gambar apa, berapa lama; atau "tidak ada".
## KENAPA DITONTON SAMPAI HABIS
Pertanyaan yang menggantung per bagian waktu. Kalimat penutup persisnya. Kenapa orang membagikan atau berkomentar.
## LEMAHNYA
Yang paling lemah.
## DATA
Satu baris JSON sahih: {"jenis":"cerita|fakta|proses|andai-andai|nasihat|campuran","pov":"gue|narator|tokoh|kamu","tokoh_bicara":n,"tokoh_bernama":n,"jumlah_lelucon":n,"ada_ilmu":true,"ilmu":"singkat","detik_siapa_jelas":n,"detik_masalah_jelas":n,"detik_balik":[n],"jumlah_bidikan":n,"sambungan_utama":"singkat","kamera_bergerak_terus":true,"musik":true,"jumlah_efek_bunyi":n,"taruhan":"singkat","pemicu":"singkat","sebab_sebenarnya":"singkat","akhir":"lelucon|haru|gantung|nasihat|fakta|ajakan|puas","emosi":"singkat","tempat":"singkat","pembuka":"ucapan tokoh|kejadian|pertanyaan|pernyataan aneh|angka|ajakan kamu|judul"}"""
MODEL=['gemini-3.5-flash-lite','gemini-flash-lite-latest','gemini-3.1-flash-lite']
def gemini(isi,mulai=0):
    """tiga model ringan bergantian; jatah gratisnya sekitar 15 permintaan per menit per model. None bila semuanya menolak"""
    import urllib.error;h={'Content-Type':'application/json'};kunci=os.environ.get('GEMINI_API_KEY');alasan=''
    if kunci:h['x-goog-api-key']=kunci
    q=json.dumps({'contents':[{'role':'user','parts':isi}],'generationConfig':{'temperature':.3,'maxOutputTokens':24000,'mediaResolution':'MEDIA_RESOLUTION_LOW'}}).encode()
    for k in range(7):
        m=MODEL[(mulai+k)%3]
        try:
            j=json.load(urllib.request.urlopen(urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent',q,h),timeout=170));t=''.join(p.get('text','') for p in j['candidates'][0].get('content',{}).get('parts',[]) if not p.get('thought'))
            if len(t)>600:return t,None
            alasan='jawaban terlalu pendek'
        except urllib.error.HTTPError as e:
            alasan=f'{e.code} '+' '.join(e.read().decode(errors='replace').split())[:160]
            if e.code in(401,403):return None,'kunci Gemini belum terbaca ('+str(e.code)+')'
            if k>1:time.sleep(12)
        except Exception as e:alasan=str(e)[:160]
    return None,alasan
def bedah(f,i=0):
    import base64;g=f
    if os.path.getsize(f)>13e6:
        g=f.rsplit('.',1)[0]+'.kecil.mp4';sp.run(['ffmpeg','-v','error','-y','-i',f,'-vf','scale=360:-2,fps=10','-c:v','libx264','-preset','veryfast','-crf','31','-c:a','aac','-b:a','48k',g],check=True)
    t,e=gemini([{'inlineData':{'mimeType':'video/mp4','data':base64.b64encode(open(g,'rb').read()).decode()}},{'text':BEDAH}],i)
    if g!=f:os.remove(g)
    return t,e
TAY={}
def tonton():
    os.makedirs('riset/tonton',exist_ok=True);T=bebas()
    if '--teratas' in A:
        P=json.load(open('riset/data/pantau.json'))['tiktok'];P=[x for x in P if (P and x['d']>15)];g=nilai(P);T+=[x['url'] for x in campur(sorted([x for x in P if x['jam']<=opsi('--hari',30)*24],key=lambda x:-skor(x)),2,opsi('--teratas',6))]
    if '--shorts' in A:
        Q=T or ['animasi cerita','animasi lucu'];T=[];lihat={}
        for q in Q:
            for x in cari_shorts(q):lihat[x['id']]=x
        T=['https://www.youtube.com/shorts/'+x['id'] for x in sorted(lihat.values(),key=lambda x:-x['v'])[:opsi('--shorts',4)]];TAY.update({x['id']:(x['v'],x['c']) for x in lihat.values()})
    def unduh(u):
        if os.path.exists(u):
            k=re.sub(r'[^\w-]','-',os.path.basename(u).rsplit('.',1)[0]);t=f'riset/tonton/{k}.mp4'
            if os.path.abspath(u)!=os.path.abspath(t):shutil.copy(u,t)
            return u,(k,'-','berkas sendiri'),None
        if re.search(r'youtu\.?be',u):
            t,e=gemini([{'fileData':{'fileUri':u}},{'text':BEDAH}]);k='yt-'+re.sub(r'\W','',u)[-11:]
            v,c=TAY.get(k[3:],(0,''));kp=f'# {k}\n{u}\n'+(f'{jt(v)} tayangan: {c}\n' if v else '')
            if t:open(f'riset/tonton/{k}.md','w').write(f'{kp}\n{t}\n');print(f'\n{kp}{t}')
            return u,None,'YouTube tidak bisa ditonton Gemini ('+str(e)+'), lewati' if e else 'selesai, langsung lewat tautan'
        if re.fullmatch(r'[\w.]+/\d+',u):a,i=u.split('/');u=f'https://www.tiktok.com/@{a}/video/{i}'
        r=sp.run([ytdlp(),'-q','--no-warnings','-S','+size','-f','b[vcodec=h264][height<=1024]/b[vcodec^=h265]/bv*[height<=960]+ba/b','--print','after_move:%(uploader)s-%(id)s|%(view_count)s|%(description).300s','-o','riset/tonton/%(uploader)s-%(id)s.%(ext)s','--no-simulate',u],capture_output=True,text=True,timeout=170)
        if r.returncode:
            g=r.stderr.strip().split('\n')[-1];return u,None,'dibatasi wilayah oleh TikTok, lewati' if '10231' in g else g[:160]
        k,v,c=r.stdout.replace('\n',' ').split('|',2);k=k.strip()
        if not any(os.path.exists(f'riset/tonton/{k}.{x}') for x in('mp4','webm','mkv')):return u,None,f'postingan foto, bukan video ({jt(int(v)) if v.isdigit() else v} tayangan: {c.strip()[:160]}), lewati'
        return u,(k,v,c.strip()),None
    with Kolam(4) as p:H=list(p.map(unduh,T))
    import glob;ada=[]
    for u,d,e in H:
        if e:print(('' if 'selesai' in e else 'GAGAL ')+f'{u}: {e}');continue
        k,v,c=d;ada.append((u,k,v,c,[x for x in glob.glob(f'riset/tonton/{glob.escape(k)}.*') if x.endswith(('.mp4','.webm','.mkv'))][0]))
    def satu(z):
        i,(u,k,v,c,f)=z;det=float(sp.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout or 1)
        r=sp.run(['ffmpeg','-hide_banner','-i',f,'-vf',"fps=12,scale=144:256,select='gt(scene,0.28)',metadata=print:file=-",'-an','-f','null','-'],capture_output=True,text=True).stdout;pt=[float(z) for z in re.findall(r'pts_time:([\d.]+)',r)];pt=[z for i,z in enumerate(pt) if not i or z-pt[i-1]>.25]
        jr=max(1,det/40);sp.run(['ffmpeg','-v','error','-y','-i',f,'-vf',f"fps=1/{jr:.3f},scale=200:356:force_original_aspect_ratio=decrease,pad=200:356:(ow-iw)/2:(oh-ih)/2,tile=10x4",'-frames:v','1','-q:v','4',f'riset/tonton/{k}.jpg'])
        t,e=(None,'diminta kasar') if '--kasar' in A else bedah(f,i)
        return (u,k,v,c,f,det,len(pt),jr,t,e)
    with Kolam(4) as p:H=list(p.map(satu,enumerate(ada)))
    P=None
    for u,k,v,c,f,det,pot,jr,t,e in H:
        if not t:
            if P is None:
                B=sys.argv;sys.argv=['x'];sys.path.insert(0,S+'/scripts');import pendengar as P;sys.argv=B
            L,_=P.transkrip(f);t=f'(Transkrip kasar karena Gemini tidak dipakai: {e}. Ejaannya banyak yang salah.)\n'+'\n'.join(f'[{a:.0f}] {b}' for a,b in L)
        o=f"# {k}\n{u}\n{jt(int(v)) if v.isdigit() else v} tayangan, {det:.0f} dtk, {pot} potongan keras (perpindahan halus tidak terhitung), lembar: {k}.jpg (satu gambar tiap {jr:.1f} dtk)\n{c}\n\n{t}";open(f'riset/tonton/{k}.md','w').write(o+'\n');print('\n'+o)
def pola():
    """perbandingan di dalam kumpulan yang sudah ditonton; sedikit contoh = dugaan"""
    import glob;D=[]
    for f in glob.glob('riset/tonton/*.md'):
        s=open(f).read();m=re.findall(r'\{[^{}]*"jenis".*?\}',s,re.S);v=re.search(r'^([\d.]+) ?(jt|rb)? tayangan, (\d+) dtk',s,re.M)
        if not m or not v:continue
        try:d=json.loads(m[-1])
        except ValueError:continue
        d.update(v=float(v[1])*{'jt':1e6,'rb':1e3}.get(v[2],1),d=int(v[3]),n=os.path.basename(f)[:-3]);D.append(d)
    if len(D)<4:sys.exit(f'baru {len(D)} video yang terbedah lengkap; tonton paling sedikit 4')
    D.sort(key=lambda d:-d['v']);o=['| video | dilihat | dtk | masalah jelas dtk | berbalik | bidikan | lelucon | ilmu | sebab sebenarnya | akhir |','|---|---|---|---|---|---|---|---|---|---|']
    for d in D:o.append(f"| {d['n'][:34]} | {jt(d['v'])} | {d['d']} | {d.get('detik_masalah_jelas',d.get('detik_konflik'))} | {len(d.get('detik_balik') or [])} | {d.get('jumlah_bidikan','-')} | {d.get('jumlah_lelucon') or 0} | {str(d.get('ilmu') if d.get('ada_ilmu') else '-')[:40]} | {str(d.get('sebab_sebenarnya','-'))[:60]} | {d.get('akhir')} |")
    open('riset/pola.md','w').write('\n'.join(o)+'\n');print('\n'.join(o))
# ---------- kejadian nyata
BERAT=r'tewas|jasad|bayi|tikam|rampok|menyusup|makar|presiden|menteri|pemkab|trump|kebakaran|mengungsi|tentara|polisi sita|mayat|jenazah|janin|bunuh|habisi|meninggal|korban|perkosa|cabul|pelecehan|kumpul kebo|suntik mati|euthanasia|curas|begal|narkoba|sabu|kecelakaan|tersangka|ditangkap|polres|polda|penganiayaan|aniaya|tergeletak|terjebak|dalam got|film|trailer|sinopsis|nuklir|perang|pilkada|korupsi'
def nyata():
    """Google News dan Google Trends (RSS umum). Yang dicari: sepele tetapi diributkan"""
    import html,email.utils
    Q=bebas() or ['warga geger ternyata','tetangga ribut gara-gara','warga protes gara-gara','mediasi tetangga bhabinkamtibmas','damkar diminta warga unik','dikira hantu ternyata','viral emak-emak warung','salah paham warga pak RT','tertipu modus baru warga','kejadian kocak kontrakan kos'];o=[f"# Kejadian nyata {dt.datetime.fromtimestamp(KINI,W):%d %B %Y}",'Bahan mentah: ambil kejanggalannya, ganti orang, tempat, dan alurnya. Korban sungguhan dan kasus hukum berjalan tidak dipakai. Buka beritanya dulu sebelum memakai detailnya.'];gagal=[]
    def rss(u):
        q=urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'});return urllib.request.urlopen(q,timeout=25).read().decode('utf8','ignore')
    def satu(q):
        try:
            t=rss('https://news.google.com/rss/search?'+urllib.parse.urlencode({'q':q+f" when:{opsi('--hari',45)}d",'hl':'id','gl':'ID','ceid':'ID:id'}));L=[]
            for x in re.findall(r'<item>(.*?)</item>',t,re.S)[:60]:
                j,l,p=[html.unescape((re.search(rf'<{n}>(.*?)</{n}>',x,re.S) or ['',''])[1]) for n in('title','link','pubDate')];j=re.split(r'(?<=[.!?])\s|\n',j.strip())[0] if len(j)>160 else j
                if re.search(BERAT,j,re.I) or len(L)>9:continue
                L.append((email.utils.parsedate_to_datetime(p).strftime('%d/%m') if p else '-',j[:170],l))
            return q,L,None
        except Exception as e:return q,[],str(e)[:100]
    with Kolam(4) as p:
        for q,L,e in p.map(satu,Q):
            if e:gagal.append(f'{q}: {e}');continue
            o+=[f'\n## {q}']+[f'- {d} [{j}]({l})' for d,j,l in L]
    try:
        t=rss('https://trends.google.com/trending/rss?geo=ID');o+=['\n## Sedang dicari orang Indonesia hari ini']+[f'- {html.unescape(a)} ({b})' for a,b in re.findall(r'<item>\s*<title>(.*?)</title>.*?<ht:approx_traffic>(.*?)</ht:approx_traffic>',t,re.S)[:25]]
    except Exception as e:gagal.append(f'Google Trends: {str(e)[:100]}')
    if gagal:o+=['\n**Gagal dibuka:** '+'; '.join(gagal[:3])+'. Pakai WebSearch dengan kata kunci yang sama.']
    os.makedirs('riset',exist_ok=True);open('riset/nyata.md','w').write('\n'.join(o)+'\n');print('\n'.join(o))
def kocok():
    """bibit untuk enam mesin; --mesin nama membatasi ke satu mesin"""
    import random;B=json.load(open(S+'/assets/bank.json'));r=random.Random(opsi('--benih','')+dt.datetime.fromtimestamp(KINI,W).strftime('%Y%m%d%H%M'));n=opsi('--n',8)
    O=['Bayu','Mbak Tiwi','Mas Guntur','Bu Ratmi','Fikri','Cici','Pak Salim','Pak RT','Azam'];M=['misteri-hangat','dibenci-menjaga','akal-akalan','syarat-aneh','aturan-aneh','cara-kerja'];m=opsi('--mesin','');G=([m] if m else [M[i%6] for i in range(n)])*(n if m else 1);G=G[:n]
    if m and m not in M:sys.exit('mesin yang punya bibit: '+', '.join(M))
    K={k:r.sample(B[k],len(B[k])) for k in('janggal','ilmu','dibenci','akal','syarat','aturan','bangun')};c=collections.Counter();o=['# Kocokan ide','Pemantik, bukan cerita jadi. Ambil satu atau dua yang sebab-akibatnya masuk akal, tukar tokoh dan bendanya, buang sisanya. Ilmunya wajib diperiksa lagi lewat WebSearch.']
    def ambil(k):c[k]+=1;return K[k][(c[k]-1)%len(K[k])]
    for i,g in enumerate(G):
        p,t,u=r.sample(O,3);o.append(f'\n**{i+1}. [{g}]**')
        if g=='misteri-hangat':J=ambil('janggal');I=ambil('ilmu');o+=[f"- {J.capitalize()}",f"- dituduh: {t}; yang menuduh: {u}; taruhannya: {r.choice(B['taruhan'])}",f"- pelaku sebenarnya: {p}, karena {r.choice(B['rahasia'])}",f"- ilmu: {I[0]} ({I[1]})",f"- cara membongkar: {r.choice(B['jebakan'])}; akhir: {r.choice(B['akhir'])}"]
        elif g=='dibenci-menjaga':x=ambil('dibenci');o+=[f'- yang dibenci: {x[0]}',f'- yang sebenarnya dijaga: {x[1]}',f'- ilmu: {x[2]}',f"- yang dirugikan: {t}, {u}; taruhannya: {r.choice(B['taruhan'])}"]
        elif g=='akal-akalan':x=ambil('akal');o+=[f'- akalnya: {x[0]}',f'- yang membongkar: {x[1]}',f'- ilmu: {x[2]}',f'- yang hampir kena: {t}; yang tenang dan bertanya: {p}']
        elif g=='syarat-aneh':x=ambil('syarat');o+=[f'- pengakuan: {x[0]} ({t})',f'- syarat dari {p}: "{x[1]}"',f'- yang berubah: {x[2]}']
        elif g=='aturan-aneh':x=ambil('aturan');o+=[f'- aturan: {x[0]}',f'- pengecualian: {x[1]}',f'- balikannya: {x[2]}']
        else:x=ambil('bangun');o+=[f'- {x[0]}',f'- masalah pertama: {x[1]}',f'- ilmunya: {x[2]}',f'- musuh pribadi yang selalu nebeng: {t}']
    os.makedirs('riset',exist_ok=True);open('riset/kocok.md','w').write('\n'.join(o)+'\n');print('\n'.join(o))
def ukur():
    """ukuran editan satu atau beberapa video: berkas .mp4, tautan, atau akun/id yang sudah pernah ditonton"""
    import glob,importlib.util;q=importlib.util.spec_from_file_location('ukur_editan',S+'/scripts/ukur_editan.py');m=importlib.util.module_from_spec(q);q.loader.exec_module(m)
    L=[x if os.path.exists(x) else next(iter(glob.glob(f"riset/tonton/*{re.sub(r'.*/','',x.rstrip('/'))}*.mp4")),None) for x in bebas()];L=[x for x in L if x] or glob.glob('riset/tonton/*.mp4')
    if not L:sys.exit('belum ada berkas video; jalankan tonton dulu atau sebut berkasnya')
    with Kolam(3) as p:print(m.tabel([(os.path.basename(f)[:-4],d) for f,d in zip(L,p.map(m.ukur,L))]))
# ---------- kalender
TETAP={'01-01':('Tahun Baru','resolusi yang gagal hari pertama; sampah terompet; kembang api patungan'),'02-14':('Valentine','cokelat tanpa nama pengirim; salah kirim bunga'),'04-21':('Hari Kartini','sewa baju adat kehabisan; lomba peragaan se-RT'),'05-01':('Hari Buruh','lembur yang tidak pernah dihitung'),'05-02':('Hari Pendidikan','guru yang diam-diam membayari'),'06-01':('Hari Lahir Pancasila','gotong royong yang cuma difoto'),'08-17':('17 Agustus','panjat pinang, hadiah kulkas, panitia kabur, lomba makan kerupuk'),'10-28':('Sumpah Pemuda','lomba pidato, teks hilang'),'11-10':('Hari Pahlawan','kakek yang medalinya selalu disembunyikan'),'11-12':('Hari Ayah','ayah yang diam-diam melakukan sesuatu'),'11-25':('Hari Guru','kado patungan satu kelas, guru paling galak'),'12-22':('Hari Ibu','hadiah yang ketahuan; ibu yang hilang seharian'),'12-25':('Natal','gang dengan dua perayaan; kado tertukar'),'12-31':('Malam Tahun Baru','jagung bakar, terompet sisa, hujan')}
GESER={2027:{'01-05':('Isra Mikraj','panitia pengajian kekurangan konsumsi'),'02-06':('Imlek 2578','angpau salah orang; barongsai masuk gang'),'02-08':('Awal Ramadan 1448 H (perkiraan, tunggu sidang isbat)','rebutan takjil; sahur kesiangan; bukber yang cuma wacana; anak puasa setengah hari'),'03-03':('THR dan persiapan mudik (sekitar)','THR habis sebelum Lebaran; tiket mudik; baju seragam keluarga'),'03-08':('Nyepi','satu hari tanpa lampu'),'03-10':('Idulfitri 1448 H','pertanyaan "kapan nikah"; kaleng biskuit isi rengginang; sandal tertukar; amplop anak dipegang ibu'),'03-15':('Arus balik','oleh-oleh berat; kampung sepi lagi'),'03-26':('Wafat Yesus Kristus',''),'05-06':('Kenaikan Yesus Kristus',''),'05-17':('Iduladha 1448 H','sapi kabur; kupon daging kurang satu'),'05-20':('Waisak 2571',''),'06-06':('Tahun Baru Islam 1449 H','pawai obor'),'08-15':('Maulid Nabi','berkat yang tertukar'),'12-26':('Isra Mikraj 1449 H','')}}
RUTIN=[(25,'Gajian','gaji lewat; utang ditagih bersamaan'),(15,'Tanggal tua','mi instan terakhir; patungan bensin')]
MUSIM={1:'puncak hujan: banjir, got mampet, jemuran tidak kering, genteng bocor; kembali sekolah; diskon akhir tahun habis',2:'hujan; durian dan rambutan; ujian praktik kelas 12',3:'peralihan hujan; ujian sekolah; mudik',4:'ujian kelas 12; pancaroba, banyak yang pilek',5:'kelulusan dan corat-coret; study tour; kurban',6:'rapor dan libur sekolah; pendaftaran sekolah baru',7:'hari pertama sekolah, MPLS, seragam kebesaran; kemarau, air sumur kering',8:'lomba 17 Agustus; kemarau, debu',9:'ujian tengah semester; kabut asap di beberapa daerah',10:'panas terik; mangga mulai berbuah; tagihan listrik naik',11:'hujan pertama; Hari Guru; laron masuk rumah',12:'ujian akhir, rapor, libur; banjir; harga cabai naik; tutup buku kantor'}
def kalender(cetak=True):
    h=opsi('--hari',45);n=dt.datetime.fromtimestamp(KINI,W).date();o=[f'# Kalender {h} hari ke depan (tayangkan 3 sampai 7 hari SEBELUM harinya)']
    for i in range(h+1):
        d=n+dt.timedelta(i);k=f'{d:%m-%d}'
        for R in (TETAP.get(k),GESER.get(d.year,{}).get(k)):
            if R:o.append(f'- {d:%d/%m/%Y} (H-{i}): **{R[0]}**'+(f'. Bibit: {R[1]}' if R[1] else ''))
        for t,a,b in RUTIN:
            if d.day==t:o.append(f'- {d:%d/%m/%Y} (H-{i}): {a}. Bibit: {b}')
    for b in sorted({(n.year,n.month),((n+dt.timedelta(h)).year,(n+dt.timedelta(h)).month)}):o.append(f'- Sepanjang bulan {b[1]}: {MUSIM[b[1]]}')
    if n.year not in GESER or (n+dt.timedelta(h)).year not in GESER:o.append('- Hari besar yang tanggalnya bergeser belum ada untuk tahun ini: cari "SKB 3 Menteri libur nasional" lewat WebSearch.')
    print('\n'.join(o))
def tambah():
    os.makedirs(os.path.dirname(PRIBADI),exist_ok=True);d=json.load(open(PRIBADI)) if os.path.exists(PRIBADI) else {}
    for a in bebas():d.setdefault(a.lstrip('@').replace('https://www.tiktok.com/@','').split('?')[0],{'jenis':'tambahan user'})
    json.dump(d,open(PRIBADI,'w'),indent=1,ensure_ascii=False);print('akun tambahan:',', '.join(d),'\nSimpan daftar ini ke memori supaya chat berikutnya ikut memantaunya.')
def sendiri():
    a=bebas()[0].lstrip('@');V=[x for x in tiktok(a,200) if x['v']>0];nilai(V);V.sort(key=lambda x:-x['kali']);n=max(3,len(V)//5);o=[f"# @{a}: {len(V)} video, tengah {jt(st.median([x['v'] for x in V]))}",'\n## Paling jalan',KEP]+[baris(x) for x in V[:n]]+['\n## Paling tidak jalan',KEP]+[baris(x) for x in V[-n:]];os.makedirs('riset',exist_ok=True);open('riset/sendiri.md','w').write('\n'.join(o)+'\n');print('\n'.join(o))
if __name__=='__main__':
    f={'pantau':pantau,'cari':cari,'tonton':tonton,'kalender':kalender,'ramal':ramal,'tambah':tambah,'sendiri':sendiri,'pola':pola,'nyata':nyata,'kocok':kocok,'ukur':ukur}.get(A[0] if A else '');f() if f else print(__doc__)
