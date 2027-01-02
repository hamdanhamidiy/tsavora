"""Rencana adegan -> src/Main.tsx. Yang ditulis AI hanya naskah bertanda dan jenis adegan; waktu, letak, kamera, sambungan, dan bunyi dihitung di sini.
  python3 rencana.py --buat       rencana.json lengkap dari words.json (sudah bisa dirender apa adanya; perbaiki kata kunci, jenis, dan fotonya)
  python3 rencana.py --periksa    harus RENCANA BAIK
  python3 rencana.py --tulis      periksa, siapkan benda dan daftar foto, tulis src/Main.tsx dan efek suara di project.json
  python3 rencana.py --menu       semua jenis adegan, isian, dan variannya
Tanpa suara: python3 rencana.py --naskah naskah.txt   membuat words.json dengan waktu perkiraan
Cara menulis "teks": semua kata yang diucapkan, berurutan. *kata kunci* dibesarkan, / memisah dua tampilan, (kata) tidak ditampilkan. Panduan: references/rencana.md"""
import json,sys,os,re,difflib,hashlib,random
AKAR=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,AKAR)
import benda as BD
bersih=lambda s:re.sub(r'[^\w]','',s.lower())
# ---- menu: varian, isian wajib, catatan. wajah = pembicaranya tampak
MENU={
 'wajah':{'varian':['atas','dada','belakang','dekat','jendela'],'wajah':1,'untuk':'ucapan biasa, cerita, pengakuan'},
 'wajah+foto':{'varian':['samping','keliling','belah'],'wajah':1,'foto':(1,3),'untuk':'menyebut benda, orang, atau tempat sambil bercerita'},
 'kolase':{'varian':['poster','sudut','belah','tumpuk','penuh'],'foto':(0,2),'untuk':'satu gagasan kuat; tanpa foto memakai potongan pembicaranya'},
 'foto':{'varian':['bawah','atas','duoton','bw'],'foto':(1,1),'utuh':1,'untuk':'suasana atau tempat; butuh foto utuh'},
 'sorot':{'varian':['panggung','kertas','ubin'],'foto':(1,2),'untuk':'satu benda jadi pusat perhatian'},
 'teks':{'varian':['mesh','kertas','blok','panggung','bola','ulang'],'untuk':'kalimat kunci, kesimpulan'},
 'daftar':{'varian':['kertas','wajah','miring','panel'],'isi':['isi'],'foto':(0,5),'untuk':'2-5 hal yang disebut berurutan'},
 'banding':{'varian':['belah','kartu','timbang'],'isi':['kiri','kanan'],'foto':(0,2),'untuk':'dua hal berlawanan: bukan A tapi B, sebelum dan sesudah'},
 'angka':{'varian':['panggung','mesh','orang','blok'],'isi':['angka'],'untuk':'angka yang diucapkan'},
 'grafik':{'varian':['garis','lilin'],'isi':['arah'],'maks':2,'untuk':'naik atau turun (ditulisi "ilustrasi")'},
 'tahap':{'varian':['tangga'],'foto':(0,1),'untuk':'proses, naik level, hampir berhasil'},
 'ramai':{'varian':['kerumunan'],'maks':1,'untuk':'semua orang, masyarakat, satu yang berbeda'},
 'chat':{'varian':['hp'],'isi':['pesan'],'maks':2,'untuk':'percakapan, kutipan pesan'},
 'meja':{'varian':['meja'],'foto':(0,9),'maks':1,'untuk':'banyak potongan kenangan, bukti, atau pilihan sekaligus'},
 'siluet':{'varian':['siluet'],'wajah':1,'maks':1,'untuk':'momen paling tegang, sekali saja'},
 'dulu':{'varian':['film'],'wajah':1,'maks':2,'untuk':'masa lalu'},
 'waktu':{'varian':['jam'],'isi':['isi'],'foto':(0,5),'maks':1,'untuk':'dari pagi sampai malam: isi [{"jam":"07.00","saat":"pagi","c":"Bangun"}]'},
 'peta':{'varian':['peta'],'isi':['rute'],'maks':1,'untuk':'berpindah kota atau negara: rute [{"n":"Jakarta","lon":106.8,"lat":-6.2,"saat":"jakarta"}]'},
 'khusus':{'varian':[],'untuk':'adegan buatan sendiri di src/khusus.tsx; varian = namanya'},
}
LEWAT=['potong','naik','turun','kiri','kanan','sapu','raster'];TEKS=['editorial','pita','serif','neon','stabilo','selotip','timbul','tumpuk','lingkar','garis']
WATAK=[['editorial','selotip','tumpuk','garis'],['serif','stabilo','tumpuk','lingkar'],['timbul','pita','tumpuk','selotip'],['neon','editorial','stabilo','garis'],['pita','serif','selotip','tumpuk'],['stabilo','timbul','lingkar','editorial'],['garis','neon','tumpuk','pita'],['lingkar','selotip','editorial','timbul']]
UMUM=set('''yang dan di ke dari itu ini ada adalah akan atau aku saya gue gua gw lo lu kamu anda dia kita kami mereka nya pun juga jadi karena kalau kalo tapi tetapi untuk buat dengan sama supaya agar bahwa ketika waktu saat sampai sampe kayak seperti sudah udah telah belum bisa dapat harus mau ingin pengen lagi masih sangat banget sekali lebih paling cuma hanya saja aja sih kan deh dong nih tuh loh kok ya iya yah oke nah eh gitu gini begitu begini pakai pake make jalan berjalan seiring siring iring rasanya nanti ternyata beginilah guys gaes melalui lewat berjalannya seperti sepenuh gimana apa siapa mana kapan gimana bagaimana kenapa mengapa berapa setiap tiap semua banyak sedikit satu dua tiga para oleh dalam pada antara setelah sebelum terus lalu kemudian akhirnya makanya padahal memang emang mungkin pasti enggak nggak gak ga tidak bukan jangan punya orang hal cara lain sendiri sebuah seorang suatu secara maka mah teh langsung bilang kata tau tahu lihat liat coba datang pergi kasih bikin jadinya sebenarnya sebenernya pokoknya soalnya misalnya
the a an of to in on at and or but is are was were be been it its this that these those i you he she we they me my your his her our their them not no do does did have has had will would can could should just so if when then than there here what who how why with for from by as about into out up down all some any more most very really like get got go going know think want make let one'''.split())
BUANG=set('eee eh em emm hmm hm mm ehm uh um'.split())
SAMBUNG=set('tapi tetapi karena kalau kalo jadi makanya padahal terus lalu kemudian supaya agar sehingga sementara sedangkan ketika saat waktu sampai meskipun walaupun dan atau yang bukan but because if so and when then while that which'.split());TOLAK=set('enggak nggak gak ga tidak bukan jangan belum tak not never no don\'t dont can\'t cant'.split())
# ---- waktu kata di video jadi
def muat():
    P=json.load(open('project.json')) if os.path.exists('project.json') else {};W=[];CL=[];t=0.
    for c in P.get('clips',[]):at=c.get('at',t);t=at+c['out']-c['in'];CL.append({**c,'at':at,'end':t})
    R=json.load(open('words.json')) if os.path.exists('words.json') else []
    if CL:
        for i,c in enumerate(CL):
            s=CL[i+1] if i+1<len(CL) else None
            for k in R:
                if c['in']-.03<=k['t']<c['out'] and not(s and abs(s['in']-c['out'])<.03 and k['t']>=s['in']-.03):W.append({'w':k['w'],'t':c['at']+k['t']-c['in'],'e':min(c['end'],c['at']+k.get('e',k['t']+.3)-c['in']),'klip':i})
    else:W=[{'w':k['w'],'t':k['t'],'e':k.get('e',k['t']+.3),'klip':0} for k in R]
    W=sorted((k for k in W if bersih(k['w'])),key=lambda k:k['t']);return P,CL,W
P,CL,W=muat();ADA_ORANG=any(c.get('gambar') is not False for c in CL) and bool(P.get('src'));TEGAK=P.get('h',1920)>P.get('w',1080)
AKHIR=CL[-1]['end'] if CL else (W[-1]['e']+.3 if W else 0)
RS=P.get('resep') or {};BENIH=RS.get('benih') or int(hashlib.md5((P.get('judul','')+''.join(k['w'] for k in W[:20])).encode()).hexdigest()[:8],16)
# ---- membaca teks bertanda
def urai(s):
    """'kalau kamu *takut* / (eh) bilang' -> [{c, bait, k, sembunyi}]"""
    O=[];b=0;k=False;h=0
    for x in re.findall(r'/|\*|\(|\)|[^\s/*()]+',s or ''):
        if x=='/':b+=1
        elif x=='*':k=not k
        elif x=='(':h+=1
        elif x==')':h=max(0,h-1)
        elif bersih(x):O.append({'c':x,'bait':b,'k':k,'sembunyi':h>0})
        elif O and not O[-1]['sembunyi']:O[-1]['c']+=x if x in '.,!?…' else ''
    return O
def jajar(A):
    """beri waktu tiap kata rencana dengan menjajarkannya ke ucapan. A = daftar kata rencana. Kembalikan (kata ucapan yang tidak tertulis, kata rencana yang tidak diucapkan)"""
    a=[bersih(x['c']) for x in A];b=[bersih(k['w']) for k in W];hilang=[];lebih=[]
    for tag,i1,i2,j1,j2 in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes():
        if tag=='equal':
            for i,j in zip(range(i1,i2),range(j1,j2)):A[i]['j']=j
        elif tag=='replace':   # ejaan berbeda atau kata digabung: pasangkan berurutan menurut kemiripan huruf
            pos=j1
            for i in range(i1,i2):
                n=[(difflib.SequenceMatcher(None,a[i],b[j],autojunk=False).ratio(),-j) for j in range(pos,j2)];m=max(n,default=(0,0))
                if m[0]>=.5 or (i2-i1==j2-j1 and i2-i1<=2):j=-m[1] if m[0]>=.5 else j1+i-i1;A[i]['j']=j;pos=j+1
            dipakai={A[i].get('j') for i in range(i1,i2)};gab=''.join(a[i1:i2]);hilang+=[j for j in range(j1,j2) if j not in dipakai and b[j] not in gab];lebih+=[i for i in range(i1,i2) if 'j' not in A[i] and a[i] not in ''.join(b[j1:j2])]
        elif tag=='insert':hilang+=list(range(j1,j2))
        else:lebih+=list(range(i1,i2))
    t=0.
    for i,x in enumerate(A):
        if 'j' in x:x['t'],x['e']=W[x['j']]['t'],W[x['j']]['e'];t=x['e'];continue
        n=next((A[k] for k in range(i+1,len(A)) if 'j' in A[k]),None);x['t']=t if not n else min(t+.05,W[n['j']]['t']);x['e']=x['t']+.2;t=x['t']+.05
    return hilang,lebih
# ---- memilih sendiri
SATUAN='persen juta ribu miliar triliun jam menit detik hari minggu bulan tahun kali orang kilo kg km meter'.split()
skor=lambda w:0 if bersih(w) in UMUM|BUANG else (1+min(len(bersih(w)),8)/9+(.8 if BD.cocok(w) else 0)+(.8 if re.search(r'\d',w) else 0)+(.8 if re.match(r'^[A-Z]{2,}\W*$',w) else 0)+(.35 if re.search(r'[.!?]$',w) else 0)-(.5 if re.search(r'nya\W*$',w) else 0)-(.6 if bersih(w) in SATUAN else 0))
def baru_kalimat(w):return w[:1].isupper() and not w.isupper() and bersih(w) in UMUM   # transkrip sering lupa titik: kata sambung berhuruf besar = kalimat baru
def tandai(K):
    """kata ucapan satu adegan -> teks bertanda: pisah bait di koma dan kata sambung, tandai satu kata kunci per bait"""
    bait=[[]]
    for i,k in enumerate(K):
        n=len(bait[-1]);sisa=len(K)-i
        if n>=3 and sisa>=2 and (n>=7 or baru_kalimat(k['w']) or re.search(r'[.,!?;:]$',K[i-1]['w']) or (n>=4 and bersih(k['w']) in SAMBUNG) or k['t']-K[i-1]['e']>.28):bait.append([])
        bait[-1].append(k)
    O=[]
    for b in bait:
        s=[skor(k['w'])+.25*i/len(b) if skor(k['w']) else 0 for i,k in enumerate(b)];m=max(range(len(b)),key=lambda i:s[i]) if any(s) else next((i for i in range(len(b)-1,-1,-1) if bersih(b[i]['w']) in TOLAK),None);x=[k['w'] if bersih(k['w']) not in BUANG else f"({k['w']})" for k in b]
        if m is not None:
            m+=m+1<len(b) and bool(re.search(r'\d$',b[m]['w'])) and bersih(b[m+1]['w']) in SATUAN;a=m-1 if m and (bersih(b[m-1]['w']) in TOLAK and len(b[m-1]['w']+b[m]['w'])<=15 or bersih(b[m]['w']) in SATUAN and re.search(r'\d$',b[m-1]['w'])) else m;kal=' '.join(x[a:m+1]);tanda=re.search(r'[.,!?;:…]+$',kal);inti=kal[:tanda.start()] if tanda else kal;x[a:m+1]=[f"*{inti}*{tanda[0] if tanda else ''}"]
        O.append(' '.join(x))
    return ' / '.join(O)
def belah():
    """bagi ucapan jadi adegan 1,2-3,8 dtk; batasnya di jeda, tanda baca, kata sambung, dan pergantian klip"""
    n=len(W);B=[1e9]*(n+1);D=[0]*(n+1);B[0]=0
    akhir_=[bool(re.search(r'[.!?]$',k['w'])) or i+1<n and baru_kalimat(W[i+1]['w']) for i,k in enumerate(W)]
    def yatim(j):   # satu kata tertinggal sendirian di awal atau akhir kalimat
        return not akhir_[j-1] and (akhir_[j] or j+1>=n or j<2 or akhir_[j-2])
    def batas(j):   # baiknya memotong sebelum kata ke-j
        if j>=n:return 2.5
        g=W[j]['t']-W[j-1]['e'];return min(2.,g*3.5)+(2.3 if akhir_[j-1] else .8 if re.search(r'[,;:]$',W[j-1]['w']) else 0)+(.5 if bersih(W[j]['w']) in SAMBUNG else 0)+(.6 if W[j]['klip']!=W[j-1]['klip'] else 0)-(3 if yatim(j) else 0)-(2.5 if re.search(r'\d\W*$',W[j-1]['w']) and not akhir_[j-1] else 0)-(.9 if any(.12<abs(W[j]['t']-c['at'])<.8 for c in CL[1:]) else 0)-(1.5 if bersih(W[j-1]['w']) in SAMBUNG|TOLAK|{'di','ke','dari','untuk','sama','dengan','si','para','the','a','of','to'} else 0)
    for j in range(1,n+1):
        for i in range(max(0,j-16),j):
            d=(W[j]['t'] if j<n else min(AKHIR,W[-1]['e']+.5))-W[i]['t'];c=((d-2.3)/.95)**2+(3.5 if d<1.1 else 0)+(6 if d<.85 else 0)+(9 if d>3.9 else 0)+(2 if j-i>11 else 0)-batas(j)
            if B[i]+c<B[j]:B[j],D[j]=B[i]+c,i
    R=[];j=n
    while j>0:R.insert(0,(D[j],j));j=D[j]
    return R
def angka(w,sesudah=''):
    """'Rp50.000' 'juta' -> {ke, awal, akhir, desimal} atau None"""
    m=re.match(r'^(rp\.?)?(\d[\d.,]*\d|\d)(%|rb|jt|k|x)?[.,!?]*$',w.strip().lower())
    if not m:return None
    s=m[2];d=0
    if re.match(r'^\d{1,3}([.,]\d{3})+$',s):v=int(re.sub(r'[.,]','',s))
    else:
        s=s.replace(',','.')
        if s.count('.')>1:return None
        v=float(s);d=len(s.split('.')[1]) if '.' in s else 0
    if d==0:v=int(v)
    u=bersih(sesudah);akhir={'%':'%','rb':' ribu','jt':' juta','k':'K','x':'x'}.get(m[3],'') or ('%' if u in('persen','percent') else '');return {'ke':v,'awal':'Rp' if m[1] else '','akhir':akhir,'desimal':d}
RAMAI='orangorang masyarakat netizen rakyat penonton publik kebanyakan semuaorang banyakorang'.split();NAIK='naik meningkat untung melonjak bertambah bertumbuh omzet omset cuan'.split();TURUN='turun menurun rugi anjlok merosot bangkrut berkurang boncos'.split();DULU='dulu dulunya zaman jaman masakecil waktukecil'.split();TEGANG='takut mati bahaya hancur marah gelap trauma benci kematian'.split()
def buat():
    if not W:sys.exit('words.json kosong. Ada suara: jalankan transkrip.py. Tanpa suara: python3 rencana.py --naskah naskah.txt')
    if CL and not ADA_ORANG:print('catatan: klip tanpa gambar, jadi semua adegan berupa grafis')
    R=random.Random(BENIH);S=belah();A=[];N=len(S);sekali=set();nomor=[];HB=[];pakai={};grafis=0;n_g={}
    pola=(['W','F','G','W','G'] if R.random()<.5 else ['W','G','F','W','G']) if ADA_ORANG else ['G'];buka=RS.get('pembuka','')
    def benda(n,a,b):
        """benda untuk kata di a..b: kata kunci dulu, yang belum baru dipakai"""
        K=sorted(range(a,b),key=lambda i:-skor(W[i]['w']));H=[]
        for i in K:
            if bersih(W[i]['w']) in UMUM:continue
            b_=BD.cocok(W[i]['w'])
            if b_ and b_ not in H and all(n-x>=6 for x in pakai.get(b_,[])) and len(pakai.get(b_,[]))<2:H.append(b_)
        return H
    putar={j:R.sample(m['varian'],len(m['varian'])) for j,m in MENU.items()}
    if RS.get('kolase'):putar['kolase']=RS['kolase']
    ke={}
    def varian(j,boleh=None):
        op=[v for v in putar[j] if not boleh or v in boleh];ke[j]=ke.get(j,-1)+1;return op[ke[j]%len(op)]
    for n,(i,j) in enumerate(S):
        K=W[i:j];B=[bersih(k['w']) for k in K];d=(W[j]['t'] if j<len(W) else AKHIR)-K[0]['t'];q={'teks':tandai(K)};kode=pola[n%len(pola)];tengah=N*.25<n<N*.8;H=benda(n,i,j);ada=lambda L:any(b in L or ''.join(B[x:x+2]) in L for x,b in enumerate(B))
        num=next(((x,angka(K[x]['w'],K[x+1]['w'] if x+1<len(K) else '')) for x in range(len(K)) if angka(K[x]['w'])),None);koma=[x for x in range(len(K)) if re.search(r',$',K[x]['w'])]
        bk=next((x for x,b in enumerate(B) if b=='bukan'),None);tp=next((x for x,b in enumerate(B) if b in('tapi','tetapi','melainkan') and bk is not None and x>bk+1),None)
        isi1=lambda a,b:next((K[x]['w'].strip('.,!?') for x in range(b-1,a-1,-1) if skor(K[x]['w'])),None)
        # aturan isi lebih dulu, lalu pola selang-seling
        if num and num[1]['ke']>=5 and not(1900<=num[1]['ke']<=2100) and len(nomor)<3 and (not nomor or n-nomor[-1]>=2):
            x,v=num;q.update(jenis='angka',angka=K[x]['w'].strip('.,!?')+(' '+K[x+1]['w'].strip('.,!?') if x+1<len(K) and bersih(K[x+1]['w']) in SATUAN else ''));nomor.append(n)
        elif bk is not None and tp is not None and isi1(bk+1,tp) and isi1(tp+1,len(K)):q.update(jenis='banding',kiri=isi1(bk+1,tp),kanan=isi1(tp+1,len(K)))
        elif len(koma)>=2 and max(b-a for a,b in zip(koma,koma[1:]))<=2 and 'daftar' not in sekali:
            x0=koma[0];I=[isi1(x0-1 if x0 else 0,x0+1)]+[isi1(a+1,b+1) for a,b in zip(koma,koma[1:])]+[isi1(koma[-1]+1,min(len(K),koma[-1]+4))];I=[x for x in I if x]
            if len(I)>=3:q.update(jenis='daftar',isi=I[:5]);sekali.add('daftar')
        elif ada(RAMAI) and 'ramai' not in sekali and n:q.update(jenis='ramai');sekali.add('ramai')
        elif (ada(NAIK) or ada(TURUN)) and 'grafik' not in sekali and kode=='G':q.update(jenis='grafik',arah='naik' if ada(NAIK) else 'turun');sekali.add('grafik')
        elif ada(DULU) and 'dulu' not in sekali and ADA_ORANG and n:q.update(jenis='dulu');sekali.add('dulu')
        elif ada(TEGANG) and 'siluet' not in sekali and ADA_ORANG and tengah and kode!='G':q.update(jenis='siluet');sekali.add('siluet')
        if 'jenis' not in q:
            if n==0 and ADA_ORANG:
                if 'kata raksasa' in buka:q.update(jenis='wajah',varian='belakang')
                elif 'foto' in buka and H:q.update(jenis='wajah+foto',varian='keliling')
                elif 'kolase' in buka:q.update(jenis='kolase',varian='poster')
                else:q.update(jenis='wajah',varian='dekat')
            elif kode=='W' or (kode=='F' and not H):q.update(jenis='wajah',varian=varian('wajah',['atas','dada','belakang','jendela'] if n%4 else None))
            elif kode=='F':q.update(jenis='wajah+foto',varian=varian('wajah+foto'))
            else:   # grafis bergilir: kolase, sorot, teks
                g=['kolase','sorot','teks','kolase','teks'][grafis%5];grafis+=1
                if A and A[-1]['jenis']==g:g='teks' if g=='kolase' else 'kolase'
                if g=='sorot' and not H:g='teks'
                if g=='kolase' and not H and not ADA_ORANG:g='teks'
                if g=='teks' and H and not ADA_ORANG and grafis%2:g='sorot'
                q.update(jenis=g,varian=varian(g,['poster','belah','penuh'] if g=='kolase' and not H else None))
        M=MENU[q['jenis']];batas=M.get('foto',(0,0))[1]
        if batas and H and not M.get('utuh'):
            m={'wajah+foto':3 if q.get('varian')=='keliling' else 1,'kolase':1 if d<1.8 else 2,'sorot':1}.get(q['jenis'],0);q['foto']=['benda:'+x for x in H[:m]];[pakai.setdefault(x,[]).append(n) for x in H[:m]]
            if not q['foto']:q.pop('foto')
        HB.append(H);A.append({k:q[k] for k in('jenis','varian','teks','foto','isi','kiri','kanan','angka','arah') if k in q})
    for k in sorted(range(N),key=lambda k:(-len(HB[k]),k)):   # gambar di minimal 40 % adegan, tidak tiga kali beruntun di jenis yang sama
        if sum('foto' in a for a in A)>=.42*N:break
        H=[x for x in HB[k] if len(pakai.get(x,[]))<2 and all(abs(k-y)>=5 for y in pakai.get(x,[]))]
        if 'foto' in A[k] or not H or A[k]['jenis'] not in('wajah','teks','kolase') or (k==0 and A[k]['jenis']!='kolase'):continue
        j_={'wajah':'wajah+foto','teks':'sorot'}.get(A[k]['jenis'],'kolase')
        if j_=='wajah+foto' and any(0<=x<N and A[x]['jenis']==j_ for x in(k-1,k+1)):continue
        A[k]={'jenis':j_,'varian':varian(j_),'teks':A[k]['teks'],'foto':['benda:'+H[0]]};pakai.setdefault(H[0],[]).append(k)
    if ADA_ORANG:   # porsi wajah 54-66 %
        L=[(W[S[i+1][0]]['t'] if i+1<N else AKHIR)-W[S[i][0]]['t'] for i in range(N)];porsi=lambda:sum(l for l,a in zip(L,A) if MENU[a['jenis']].get('wajah'))/sum(L)
        for k in range(1,N-1):
            if porsi()>=.54:break
            if A[k]['jenis'] in('teks','kolase','sorot') and not(MENU[A[k-1]['jenis']].get('wajah') and MENU[A[k+1]['jenis']].get('wajah')):A[k]={'jenis':'wajah+foto' if A[k].get('foto') else 'wajah','teks':A[k]['teks'],**({'foto':A[k]['foto'][:1]} if A[k].get('foto') else {})}
        for k in range(1,N-1):
            if porsi()<=.68:break
            if A[k]['jenis']=='wajah' and MENU[A[k-1]['jenis']].get('wajah') and MENU[A[k+1]['jenis']].get('wajah'):A[k]={'jenis':'kolase','teks':A[k]['teks']}
    u=urai(A[-1]['teks']);u=[x for x in u if x['bait']==u[-1]['bait']];i=next((x for x in range(len(u)) if u[x]['k']),max(0,len(u)-2));z=next((x for x in range(i,len(u)) if not u[x]['k']),len(u));rapi=lambda L:' '.join(x['c'] for x in L).strip('.,!?')
    if len(rapi(u[i:]))<=18:z=len(u)   # sisa kalimatnya pendek: ikutkan supaya tidak menggantung
    tebal=rapi(u[i:z]);miring=rapi(u[max(0,i-3):i])
    return {'judul':P.get('judul','') if P.get('judul','') not in('','Contoh') else tebal.title(),'adegan':A,'penutup':{'miring':miring,'tebal':tebal,'sub':''}}
def tulis_json(D,f='rencana.json'):
    """satu adegan satu baris, dengan detiknya sebagai penanda baca"""
    try:t=susun(D,diam=True)[0]
    except Exception:t=[]
    L=[];j=lambda x:json.dumps(x,ensure_ascii=False)
    for i,a in enumerate(D['adegan']):
        d=f"{t[i]['a']:.1f}-{t[i]['b']:.1f}" if i<len(t) else '';L.append('  '+j({'no':i+1,'detik':d,**{k:v for k,v in a.items() if k not in('no','detik')}}))
    K={k:v for k,v in D.items() if k not in('adegan','penutup')};open(f,'w').write('{\n'+''.join(f' {j(k)}: {j(v)},\n' for k,v in K.items())+' "adegan": [\n'+',\n'.join(L)+f'\n ],\n "penutup": {j(D.get("penutup",{}))}\n}}\n')
# ---- foto: "benda:hp" | "potong:9017588" | "utuh:8070525" | "potong:nama.jpg" | "utuh:nama.jpg"
def foto(s):
    """-> (src di media/gambar, utuh, perintah foto.py atau None) ; ValueError kalau salah tulis"""
    o=s if isinstance(s,dict) else {};s=o.get('foto') if o else s
    if not isinstance(s,str) or ':' not in s:raise ValueError(f'"{s}" harus diawali benda:, potong:, atau utuh: (contoh "benda:hp", "potong:9017588", "utuh:kantor.jpg")')
    k,n=[x.strip() for x in s.split(':',1)]
    if k=='benda':
        if not BD.ada(n):
            m=BD.cocok(n) or next(iter(difflib.get_close_matches(n,[x for x,_ in BD.tabel()],1,.5)),None);raise ValueError(f'benda "{n}" tidak ada'+(f', mungkin maksudnya "benda:{m}"' if m else '')+'. Daftarnya: python3 $S/scripts/benda.py')
        return f'benda-{n}.webp',0,None
    if k not in('potong','utuh'):raise ValueError(f'"{s}": awalan "{k}" tidak dikenal. Pakai benda:, potong:, atau utuh:')
    lain={x:y for x,y in o.items() if x not in('foto','fokus')};potong=k=='potong';m=re.search(r'(\d{4,})\D*$',n) if not re.search(r'\.(jpe?g|png|webp)$',n,re.I) else None
    if m:id_=('p' if potong else 'u')+m[1];return f'{id_}.{"webp" if potong else "jpg"}',int(not potong),{'id':id_,'pexels':int(m[1]),**({'potong':True} if potong else {}),**lain}
    f=next((x for x in(n,f'foto/{n}',f'media/gambar/{n}',f'../{n}',f'../foto/{n}') if os.path.exists(x)),None)
    if not f:raise ValueError(f'file "{n}" tidak ditemukan di folder proyek atau foto/')
    id_=('p_' if potong else 'u_')+re.sub(r'\W+','-',os.path.splitext(os.path.basename(n))[0]).lower();return f'{id_}.{"webp" if potong else "jpg"}',int(not potong),{'id':id_,'file':f,**({'potong':True} if potong else {}),**lain}
fokus=lambda s:s.get('fokus') if isinstance(s,dict) else None
# ---- periksa dan hitung
def susun(D,diam=False):
    """-> (adegan jadi, salah, saran, efek suara, daftar foto)"""
    salah,saran=[],[];R=random.Random(BENIH+1);AD=D.get('adegan');FT={};O=[]
    if not isinstance(AD,list) or not AD:return [],['"adegan" kosong atau bukan daftar'],[],[],{}
    U=[];nama=lambda i:f'adegan {i+1}'
    for i,a in enumerate(AD):
        u=urai(a.get('teks',''));U.append(u)
        for x in u:x['n']=i
        j=a.get('jenis')
        if j not in MENU:salah.append(f'{nama(i)}: jenis "{j}" tidak ada'+(f', mungkin maksudnya "{m[0]}"' if (m:=difflib.get_close_matches(str(j),MENU,1,.4)) else '')+f'. Pilihan: {", ".join(MENU)}')
        elif j!='khusus' and a.get('varian') and a['varian'] not in MENU[j]['varian']:salah.append(f'{nama(i)}: varian "{a["varian"]}" tidak ada untuk {j}. Pilihan: {", ".join(MENU[j]["varian"])}, atau hapus "varian" supaya dipilihkan')
        if not u:salah.append(f'{nama(i)}: "teks" kosong. Isi dengan kata yang diucapkan di adegan ini')
        if a.get('teks','').count('*')%2:salah.append(f'{nama(i)}: tanda * tidak berpasangan di "{a["teks"]}"')
    if any(not u for u in U) or not W:
        if not W and not diam:saran.append('words.json tidak ada di sini: waktu dan kelengkapan ucapan belum diperiksa')
        if salah or not W:return [],salah,saran,[],{}
    semua=[x for u in U for x in u];hilang,lebih=jajar(semua)
    # ucapan yang tidak tertulis
    G=[]
    for j in hilang:
        if G and j==G[-1][-1]+1:G[-1].append(j)
        else:G.append([j])
    for g in G:
        k=' '.join(W[j]['w'] for j in g);d=next((x for x in reversed(semua) if x['t']<W[g[0]]['t']),semua[0])['n']
        if sum(bersih(W[j]['w']) not in BUANG for j in g)>=2:salah.append(f'{nama(d)}: "{k}" diucapkan di {W[g[0]]["t"]:.1f} dtk tetapi tidak ada di "teks". Tambahkan; kalau tidak perlu tampil tulis ({k})')
    G=[]
    for i in lebih:
        if G and i==G[-1][-1]+1:G[-1].append(i)
        else:G.append([i])
    for g in G:
        if len(g)>=3:salah.append(f'{nama(semua[g[0]]["n"])}: "{" ".join(semua[i]["c"] for i in g)}" tidak diucapkan. Teks layar harus ucapan asli; isian lain taruh di "isi", "kiri", "kanan", atau "penutup"')
    tampil=[x for x in semua if not x['sembunyi']];inti=[x for x in semua if bersih(x['c']) not in BUANG]
    if inti and len(tampil)<.72*len(inti):salah.append(f'hanya {len(tampil)/len(inti):.0%} ucapan yang tampil di layar, minimal 72%. Kurangi tanda kurung')
    # batas adegan
    A0=[]
    for i,u in enumerate(U):
        t=u[0]['t'];c=next((c for c in CL if abs(c['at']-t)<.32 and c['at']>0),None);A0.append(0. if i==0 else c['at'] if c else max(0,t-.04))
    for i in range(1,len(A0)):
        if A0[i]<=A0[i-1]+.3:salah.append(f'{nama(i)} dan {nama(i-1)[7:]} mulai hampir bersamaan: gabungkan teksnya jadi satu adegan') if A0[i]<=A0[i-1] else None
    gayat=(D.get('gaya') or {}).get('teks') or RS.get('teks') or WATAK[BENIH%len(WATAK)];gayat=[g for g in gayat if g in TEKS] or WATAK[0];pindah=(D.get('gaya') or {}).get('lewat') or RS.get('lewat') or R.sample(['naik','kiri','sapu','turun','kanan','raster'],4);pindah=[x for x in pindah if x in LEWAT and x!='potong'] or ['naik','kiri','sapu']
    lalu=None;vr={j:R.sample(m['varian'],len(m['varian'])) for j,m in MENU.items()};ke={};pakai_v=[];ig=0;il=0;tk=0;sfx=[];hentak=[];hitung={};kali={};arah=1 if R.random()<.5 else -1;bagian=[]
    if RS.get('kolase'):vr['kolase']=RS['kolase']
    for i,(a,u) in enumerate(zip(AD,U)):
        j=a.get('jenis')
        if j not in MENU:continue
        m=MENU[j];t0=A0[i];t1=A0[i+1] if i+1<len(A0) else AKHIR;d=t1-t0;W0=m.get('wajah') and ADA_ORANG;hitung[j]=hitung.get(j,0)+1
        if d>(4.3 if i+1<len(AD) else 6):salah.append(f'{nama(i)} terlalu panjang ({d:.1f} dtk, paling lama 4): bagi jadi dua adegan, potong teksnya di "{u[len(u)//2]["c"]}"')
        elif d<.75 and i+1<len(AD):salah.append(f'{nama(i)} terlalu pendek ({d:.1f} dtk): gabungkan dengan adegan sebelah')
        if m.get('maks') and hitung[j]>m['maks']:salah.append(f'{nama(i)}: {j} sudah dipakai {m["maks"]} kali, ganti jenisnya')
        if m.get('wajah') and not ADA_ORANG:salah.append(f'{nama(i)}: {j} butuh rekaman orang, video ini tidak punya. Ganti dengan kolase, sorot, atau teks')
        # foto
        F=[];lo,hi=m.get('foto',(0,0))
        for s in a.get('foto') or []:
            try:src,utuh,cmd=foto(s)
            except ValueError as e:salah.append(f'{nama(i)}: {e}');continue
            if m.get('utuh') and not utuh:salah.append(f'{nama(i)}: jenis foto butuh foto utuh ("utuh:nomor"). Untuk potongan atau benda pakai sorot atau kolase');continue
            F.append({'src':src,'utuh':utuh,**({'fokus':fokus(s)} if fokus(s) else {})});FT[src]=cmd;kali[src]=kali.get(src,0)+1
        if len(F)<lo and not any(f'{nama(i)}:' in s for s in salah):salah.append(f'{nama(i)}: {j} butuh minimal {lo} foto, contoh "foto": ["benda:{BD.cocok(next((x["c"] for x in u if BD.cocok(x["c"])),"ide")) or "lampu"}"]')
        if len(F)>hi:saran.append(f'{nama(i)}: {j} memakai paling banyak {hi} foto, sisanya diabaikan')
        # varian: yang tidak ditulis dipilihkan, tidak berulang
        v=a.get('varian')
        if not v:
            op=vr[j] if j!='khusus' else ['Contoh']
            if j=='kolase' and not F and TEGAK:op=[x for x in op if x in('poster','belah','penuh')]
            if j=='foto' and not(F and F[0].get('fokus')):op=[x for x in op if x!='atas']   # atas bisa menutup muka di foto
            if j=='daftar':op=[x for x in op if (x!='wajah' or ADA_ORANG) and (x!='panel' or sum(f['utuh'] for f in F)>=2)]
            if j=='wajah+foto':op=[x for x in op if x!='keliling' or len(F)>1 or not F or not F[0]['utuh']]
            sebelah={lalu[1] if lalu and lalu[0]==j else None,AD[i+1].get('varian') if i+1<len(AD) and AD[i+1].get('jenis')==j else None};op=[x for x in op if x not in sebelah] or op
            ke[j]=ke.get(j,-1)+1;v=op[ke[j]%len(op)]
        if j=='kolase' and not F and not ADA_ORANG:j,v='teks','ulang'
        if lalu and (j,v)==lalu[:2] and a.get('varian') and len(m['varian'])>1:saran.append(f'{nama(i)}: {j} {v} sama persis dengan adegan sebelumnya, ganti varian atau hapus isian "varian"')
        # sambungan: potong hanya antara dua gambar pembicara
        lw=a.get('lewat')
        if lw and lw not in LEWAT:salah.append(f'{nama(i)}: lewat "{lw}" tidak ada. Pilihan: {", ".join(LEWAT)}');lw=None
        if i and not lw:
            if lalu and lalu[2] and W0 and v!='jendela' and lalu[1]!='jendela':lw='potong'
            else:lw=pindah[il%len(pindah)];il+=1
        if lw=='potong' and not(lalu and lalu[2] and W0):
            if a.get('lewat'):saran.append(f'{nama(i)}: potong hanya antara dua adegan wajah, diganti {pindah[il%len(pindah)]}')
            lw=pindah[il%len(pindah)];il+=1
        q={'j':j,'v':v,'a':round(t0,3),'b':round(t1,3),**({'lewat':lw,'warna':[0,1,0,2][i%4]} if i else {}),'arah':arah};arah=-arah if j in('wajah+foto','sorot','kolase') or not TEGAK else arah
        if j=='wajah':   # ukuran kamera berganti minimal 20 % di tiap potongan
            tk=0 if v in('belakang','atas') else 1 if (lalu and lalu[2] and lalu[3]==0) else 0
            if lw=='potong' and lalu and lalu[3]==tk and v=='atas':tk=1
            q['tingkat']=tk;tk2=2 if v=='dekat' else tk
        else:tk2=0
        if j in('kolase',):q['susunan']=v
        # kata: baris dan bait
        seb=t0
        def wkt(x):return max(x['t']-.24,min(x['t']-.04,t1-.46),t0-.02 if i else -1)
        ambil=set()
        def saat(c,urut,n):
            """kapan isian c muncul: saat salah satu katanya diucapkan di adegan ini, kalau tidak dibagi rata"""
            kunci=c.get('saat') if isinstance(c,dict) else None;K=[bersih(x) for x in str(kunci or (c.get('c') or c.get('judul') or c.get('t') or c.get('n') if isinstance(c,dict) else c)).split() if bersih(x)]
            for k in sorted(K,key=lambda k:-len(k) if k not in UMUM else 0):
                for z,x in enumerate(u):
                    y=bersih(x['c'])
                    if z not in ambil and len(k)>1 and (y==k or (len(k)>3 and difflib.SequenceMatcher(None,y,k).ratio()>.78)):
                        for zz,xx in enumerate(u):
                            if abs(zz-z)<len(K) and bersih(xx['c']) in K:ambil.add(zz)
                        ambil.add(z);return round(wkt(x),3)
            return round(t0+.15+(d-.75)*urut/max(1,n-1 or 1),3) if n>1 else round(t0+.2,3)
        tx=lambda c,*k:next((str(c[x]) for x in k if c.get(x)),'') if isinstance(c,dict) else str(c);isi=None
        for k in m.get('isi',[]):
            if a.get(k) in(None,'',[]):salah.append(f'{nama(i)}: {j} butuh isian "{k}". Lihat python3 $S/scripts/rencana.py --menu');isi=False
        if isi is not False:
            try:
                if j=='daftar':
                    I=a['isi'];assert isinstance(I,list)
                    if not 2<=len(I)<=5:salah.append(f'{nama(i)}: daftar berisi 2-5 hal, ini {len(I)}')
                    q['d']={'isi':[{'c':tx(x,'c','judul'),'at':saat(x,n,len(I)),**({'sub':x['sub']} if isinstance(x,dict) and x.get('sub') else {})} for n,x in enumerate(I)]};T=sorted(x['at'] for x in q['d']['isi']);[x.update(at=y) for x,y in zip(q['d']['isi'],T)]
                elif j=='banding':
                    L=[a['kiri'],a['kanan']];T=[saat(x,n,2) for n,x in enumerate(L)];T[1]=max(T[1],T[0]+.35);q['d']={k:{'judul':tx(x,'judul','c'),'sub':tx(x,'sub') if isinstance(x,dict) else '','at':round(T[n],3),'ok':bool(x.get('benar',n==1)) if isinstance(x,dict) else n==1} for n,(k,x) in enumerate(zip(('kiri','kanan'),L))}
                    for k in('kiri','kanan'):
                        if len(q['d'][k]['judul'])>18:salah.append(f'{nama(i)}: "{k}" terlalu panjang, paling banyak 18 huruf')
                elif j=='angka':
                    x=a['angka'];z=str(x).split();v0=angka(z[0],z[1] if len(z)>1 else '') if z else None
                    if not v0:salah.append(f'{nama(i)}: angka "{x}" tidak terbaca. Contoh: "80%", "Rp50.000", "3 juta"')
                    else:
                        if len(z)>1 and not v0['akhir']:v0['akhir']=' '+' '.join(z[1:])
                        w=[n for n,y in enumerate(u) if bersih(z[0]) in bersih(y['c']) or bersih(y['c'])==bersih(z[0])]
                        if not w and not any(re.search(r'\d',y['c']) for y in u):saran.append(f'{nama(i)}: angka "{x}" tidak terdengar di teksnya, pastikan benar')
                        for n in w[:1]:ambil|={n}|{k for k in range(n+1,min(len(u),n+len(z))) if bersih(u[k]['c']) in map(bersih,z[1:])}|({n+1} if v0['akhir']=='%' and n+1<len(u) and bersih(u[n+1]['c']) in('persen','percent') else set())
                        q['d']={**v0,'at':round(wkt(u[w[0]]) if w else t0+.25,3)}
                elif j=='grafik':
                    if a['arah'] not in('naik','turun'):salah.append(f'{nama(i)}: arah harus "naik" atau "turun"')
                    q['d']={'arah':a['arah']}
                elif j=='chat':
                    L=a['pesan'];assert isinstance(L,list) and all(isinstance(x,(str,dict)) and tx(x,'t','teks','c') for x in L),'"pesan" harus daftar, contoh [{"dari": "dia", "t": "halo"}, {"dari": "aku", "t": "iya"}]';q['d']={'nama':a.get('nama',''),'pesan':[{'dari':'aku' if isinstance(x,dict) and x.get('dari')=='aku' else 'dia','t':tx(x,'t','teks','c'),'at':saat(x,n,len(L))} for n,x in enumerate(L)]};ambil=set()
                elif j=='tahap':n=min(4,max(2,int(a.get('jumlah',3))));q['d']={'naik':[round(t0+.35+(d-.8)*k/max(1,n-1),3) for k in range(n)]}
                elif j=='meja':
                    q['d']={'benda':[str(x) for x in a.get('benda') or [y['c'].strip('.,!?') for y in u if skor(y['c'])]][:6]}
                    if len(q['d']['benda'])+len(F)<4:salah.append(f'{nama(i)}: meja butuh minimal 4 hal: isi "benda" dengan kata pendek atau tambah foto')
                elif j=='waktu':q['d']={'isi':[{'jam':x['jam'],'at':saat(x,n,len(a['isi'])),'c':x.get('c',''),**({'foto':F[n]['src']} if n<len(F) and F[n]['utuh'] else {})} for n,x in enumerate(a['isi'])]};q['d']['isi'][0]['at']=round(t0,3)
                elif j=='peta':q['d']={'rute':[{'lon':float(x['lon']),'lat':float(x['lat']),'n':x['n'],'at':saat(x,n,len(a['rute']))} for n,x in enumerate(a['rute'])],**({'sorot':a['sorot']} if a.get('sorot') else {})};q['d']['rute'][0]['at']=round(t0+.1,3)
            except (KeyError,TypeError,ValueError,AssertionError,AttributeError) as e:salah.append(f'{nama(i)}: isian {j} tidak lengkap ({type(e).__name__}: {e}). Lihat python3 $S/scripts/rencana.py --menu')
        bait=[]
        for n in sorted({x['bait'] for x in u}):
            K=[(z,x) for z,x in enumerate(u) if x['bait']==n and not x['sembunyi'] and z not in ambil and bersih(x['c']) not in BUANG]
            if not K or (ambil and all(bersih(x['c']) in UMUM for _,x in K) and len(K)<4):continue   # sisa kata sambung di sebelah daftar tidak perlu tampil
            if len(K)>9:salah.append(f'{nama(i)}: {len(K)} kata dalam satu tampilan, paling banyak 9. Sisipkan / di "{" ".join(x["c"] for _,x in K[:9])}..."')
            k=[x for _,x in K if x['k']];lepas=sum(1 for p,q_ in zip(K,K[1:]) if p[1]['k']!=q_[1]['k'])
            if len(k)>4 or (k and len(' '.join(x['c'] for x in k))>26):salah.append(f'{nama(i)}: kata kunci "{" ".join(x["c"] for x in k)}" terlalu panjang, tandai 1-3 kata saja')
            if lepas>2:salah.append(f'{nama(i)}: dua kata kunci terpisah dalam satu tampilan. Pilih satu, atau pisahkan dengan /')
            if not k and j in('wajah','wajah+foto','kolase','sorot','teks','foto') and len(K)>2:   # tidak ditandai: pilihkan
                b=max(K,key=lambda y:skor(y[1]['c']))[1]
                if skor(b['c']):b['k']=True
            g=a.get('gaya') if a.get('gaya') in TEKS else gayat[ig%len(gayat)]
            if a.get('gaya') and a['gaya'] not in TEKS and not bait:salah.append(f'{nama(i)}: gaya "{a["gaya"]}" tidak ada. Pilihan: {", ".join(TEKS)}')
            if not a.get('gaya'):
                if g=='tumpuk' and W0 and v not in('jendela',):ig+=1;g=gayat[ig%len(gayat)]   # huruf penuh zona untuk layar tanpa wajah
                if j in('teks','foto') and len(bait)==0 and len(K)<=6 and 'tumpuk' in gayat and R.random()<.6:g='tumpuk'
            ig+=1;bait.append({'kata':[{'c':re.sub(r'[,;:]$','',x['c']),'at':round(wkt(x),3),**({'k':1} if x['k'] else {})} for _,x in K],'gaya':g})
        for n,b in enumerate(bait):   # waktu naik terus, lalu bait lama pergi sebelum yang baru datang
            for x,y in zip(b['kata'],b['kata'][1:]):y['at']=round(max(y['at'],x['at']+.03),3)
            if n:bait[n-1]['out']=round(b['kata'][0]['at']-.17,3);
            if n and bait[n-1]['out']-bait[n-1]['kata'][-1]['at']<.2:g_=min(.16,.2-(bait[n-1]['out']-bait[n-1]['kata'][-1]['at']));bait[n-1]['out']=round(bait[n-1]['out']+g_,3);b['kata']=[{**x,'at':round(x['at']+max(0,g_-.03*z),3)} for z,x in enumerate(b['kata'])]
        if i==0 and bait:   # frame pertama sudah berisi
            for z,x in enumerate(bait[0]['kata'][:max(1,sum(y['at']<.45 for y in bait[0]['kata']))]):x['at']=round(-.5+z*.02,3)
        q['bait']=bait
        for n,f in enumerate(F):   # foto mendarat di kata yang diwakilinya
            z=next((x for x in u if BD.cocok(x['c']) and f['src']==f'benda-{BD.cocok(x["c"])}.webp'),None);f['at']=round(min(max(t0+.05+.12*n,wkt(z)-.1 if z and j in('wajah+foto',) else t0+.05+.12*n),t0+d*.45),3)
            if i==0 and j!='wajah+foto':f['at']=-.4
        if F:q['foto']=F[:hi]
        for k in('bentuk',):
            if a.get(k):q[k]=a[k]
        # bunyi: satu untuk perpindahan, satu untuk isi
        if lw and lw!='potong':sfx.append({'t':round(t0,2),'k':{'naik':'whoosh','turun':'whoosh','kiri':'whoosh','kanan':'whoosh','sapu':'whoosh','raster':'cahaya'}[lw],**({'pan':[-.8,.8] if lw=='kanan' else [.8,-.8]} if lw in('kiri','kanan','sapu') else {})})
        kk=next((x['at'] for b in bait for x in b['kata'] if x.get('k')),None)
        if j=='siluet' or (v in('belakang','dekat','ulang','blok') and kk and kk>.3 and (not hentak or t0-hentak[-1]>18)):hentak.append(t0);sfx.append({'t':round(t0 if j=='siluet' else kk,2),'k':'hentak' if j=='siluet' else 'boom'})
        elif F and j in('kolase','meja','sorot'):sfx.append({'t':round(max(.05,F[0]['at']),2),'k':'kertas'})
        elif F:sfx+=[{'t':round(f['at'],2),'k':'pop','g':.09,'f':440+90*n} for n,f in enumerate(F[:3])]
        if j in('daftar','chat'):sfx+=[{'t':x['at'],'k':'pop' if j=='chat' else 'klik'} for x in q['d'].get('isi') or q['d'].get('pesan')] if q.get('d') else []
        if j=='banding' and q.get('d'):sfx+=[{'t':q['d']['kiri']['at'],'k':'kertas'},{'t':q['d']['kanan']['at'],'k':'lonceng'}]
        if j=='angka' and q.get('d'):sfx.append({'t':round(q['d']['at']+1.,2),'k':'lonceng'})
        if j=='dulu':sfx.append({'t':round(t0,2),'k':'proyektor'})
        O.append(q);lalu=(j,v,W0,tk2);bagian.append((j,v,d,bool(W0),bool(F)))
    # penutup
    p=D.get('penutup') or {}
    if not p.get('tebal'):salah.append('"penutup" butuh "tebal": 1-3 kata inti dari kalimat terakhir, contoh {"miring": "berani", "tebal": "bilang enggak", "sub": "nama acara"}')
    else:
        if len(p['tebal'])>22:salah.append(f'penutup "{p["tebal"]}" terlalu panjang, paling banyak 22 huruf')
        t=round(AKHIR+.12,3);v=p.get('varian') or ('benda' if p.get('foto') else ['cahaya','kolase'][BENIH%2] if ADA_ORANG else 'cahaya');F=[]
        for s in [p['foto']] if isinstance(p.get('foto'),str) else p.get('foto') or []:
            try:src,ut,cmd=foto(s);FT[src]=cmd;F.append({'src':src,'utuh':ut,'at':t})
            except ValueError as e:salah.append(f'penutup: {e}')
        O.append({'j':'penutup','v':v,'a':t,'b':round(t+1.9,3),'lewat':pindah[il%len(pindah)],'warna':0,'arah':1,'bait':[],'d':{k:p[k] for k in('miring','tebal','sub') if p.get(k)},**({'foto':F} if F else {})});sfx+=[{'t':t,'k':'whoosh'},{'t':round(t+.25,2),'k':'kilau'}]
    # keseimbangan seluruh video
    T=sum(b[2] for b in bagian) or 1;w=sum(b[2] for b in bagian if b[3])/T;J={b[0] for b in bagian}
    if ADA_ORANG and T>12:
        if w<.4 or w>.82:salah.append(f'pembicara tampak {w:.0%} durasi, patokannya 54-66%. '+('Ubah beberapa adegan grafis jadi wajah atau wajah+foto' if w<.4 else 'Ubah beberapa adegan wajah jadi kolase, sorot, atau teks'))
        elif not .5<=w<=.7:saran.append(f'pembicara tampak {w:.0%} durasi, patokannya 54-66%')
    if T>15 and len(J)<4:salah.append(f'hanya {len(J)} jenis adegan ({", ".join(sorted(J))}), minimal 4 supaya tidak monoton')
    beruntun=0
    for n,b in enumerate(bagian):
        beruntun=beruntun+1 if not b[3] else 0
        if ADA_ORANG and beruntun==4:salah.append(f'adegan {n-2}-{n+1}: empat adegan grafis berturut-turut, selipkan wajah')
    for s,n in kali.items():
        if n>2:saran.append(f'{s} dipakai {n} kali, ganti sebagian')
    if T>15 and sum(b[4] for b in bagian)<.25*len(bagian):saran.append(f'baru {sum(b[4] for b in bagian)} dari {len(bagian)} adegan berisi foto atau benda; patokannya sepertiga sampai setengah')
    if not any(c and 'pexels' in c or c and 'file' in c for c in FT.values()) and FT:saran.append('semua gambar masih benda bawaan. Foto asli ("potong:nomor", "utuh:nomor" dari Pexels, atau file user) membuat hasilnya lebih hidup')
    sfx.sort(key=lambda x:x['t']);S=[]
    for x in sfx:
        if S and x['t']-S[-1]['t']<.16 and x['k']==S[-1]['k']:continue
        S.append(x)
    return O,salah,saran,S,FT
def js(x):
    if isinstance(x,dict):return '{'+', '.join(f"{k if re.match(r'^[A-Za-z_]+$',k) else json.dumps(k)}: {js(v)}" for k,v in x.items())+'}'
    if isinstance(x,list):return '['+', '.join(map(js,x))+']'
    if isinstance(x,str):return "'"+x.replace('\\','\\\\').replace("'","\\'").replace('\n',' ')+"'"
    return json.dumps(x)
def baca():
    if not os.path.exists('rencana.json'):sys.exit('rencana.json belum ada. Jalankan: python3 $S/scripts/rencana.py --buat')
    s=open('rencana.json').read()
    try:return json.loads(s)
    except json.JSONDecodeError as e:
        L=s.split('\n');sys.exit(f'rencana.json bukan JSON yang sah di baris {e.lineno}: {e.msg}\n  {L[min(e.lineno,len(L))-1][:160]}\nBiasanya: koma kurang atau berlebih, atau tanda kutip di dalam teks belum ditulis \\"')
def lapor(salah,saran):
    for s in salah:print('SALAH  ',s)
    for s in saran:print('saran  ',s)
    print(f'RENCANA BELUM BISA DIPAKAI: betulkan {len(salah)} hal di atas' if salah else 'RENCANA BAIK')
KEPALA='/** DIBUAT OTOMATIS oleh rencana.py dari rencana.json. Ubah rencana.json, bukan berkas ini. cap:'
def utuh_asli(s):m=re.match(re.escape(KEPALA)+r'(\w+) \*/\n',s);return bool(m) and hashlib.sha1(s[m.end():].encode()).hexdigest()[:10]==m[1]
def main():
    a=sys.argv[1:]
    if '--menu' in a:
        for j,m in MENU.items():print(f"{j:11s} {m['untuk']}\n{'':11s} varian: {', '.join(m['varian']) or '-'}"+(f"; foto {m['foto'][0]}-{m['foto'][1]}" if m.get('foto') else '')+(f"; wajib: {', '.join(m['isi'])}" if m.get('isi') else '')+(f"; paling banyak {m['maks']} kali" if m.get('maks') else ''))
        print('\ngaya teks :',', '.join(TEKS),'\nlewat     :',', '.join(LEWAT),'\nfoto      : "benda:hp"  "potong:<nomor pexels atau file>"  "utuh:<nomor pexels atau file>"');return
    if '--naskah' in a:
        K=open(a[a.index('--naskah')+1]).read().split();t=.3;O=[]
        for k in K:d=.16+.052*len(bersih(k));O.append({'t':round(t,3),'e':round(t+d,3),'w':k});t+=d+(.5 if re.search(r'[.!?]$',k) else .25 if re.search(r'[,;:]$',k) else .04)
        json.dump(O,open('words.json','w'),ensure_ascii=False,indent=0);p=json.load(open('project.json'));p.update(src='',clips=[],dur=round(t+2.1,2));json.dump(p,open('project.json','w'),ensure_ascii=False,indent=1);print(f'{len(O)} kata, {t:.1f} dtk -> words.json (waktu perkiraan, tanpa suara orang)');return
    if '--buat' in a:
        if os.path.exists('rencana.json') and '--paksa' not in a:sys.exit('rencana.json sudah ada. Sunting saja, atau --buat --paksa untuk mengulang dari awal')
        D=buat();tulis_json(D);O,salah,saran,_,_=susun(D);print(f'{len(D["adegan"])} adegan -> rencana.json');lapor(salah,saran);return sys.exit(bool(salah))
    D=baca();O,salah,saran,sfx,FT=susun(D);lapor(salah,saran)
    if salah:sys.exit(1)
    if not W:return
    tulis_json(D)
    if '--tulis' not in a:return
    M='src/Main.tsx';lama=open(M).read() if os.path.exists(M) else ''
    if lama and not utuh_asli(lama) and 'CONTOH tanpa footage' not in lama and '--paksa' not in a:sys.exit('src/Main.tsx sudah disunting tangan, jadi tidak ditimpa. Pindahkan adegan buatanmu ke src/khusus.tsx, atau tambah --paksa untuk menimpanya')
    warna=(P.get('tema') or {}).get('bahaya')
    for s,c in FT.items():
        if c is None:BD.buat(s[6:-5],warna)
    L=[c for s,c in FT.items() if c and not os.path.exists(f'media/gambar/{s}')]
    if L:json.dump({'warna':warna or '#E8357F','foto':L},open('daftar.json','w'),ensure_ascii=False,indent=1)
    elif os.path.exists('daftar.json') and not os.path.exists('daftar.tangan'):os.remove('daftar.json')
    isi="import React from 'react';\nimport {Adegan1, Sutradara} from './sutradara';\n\nconst ADEGAN: Adegan1[] = [\n"+''.join(f'  {js(q)},\n' for q in O)+f"];\nexport const Main: React.FC = () => <Sutradara adegan={{ADEGAN}} akhir={{{O[-1]['b']}}} />;\n"
    open(M,'w').write(f'{KEPALA}{hashlib.sha1(isi.encode()).hexdigest()[:10]} */\n{isi}')
    p=json.load(open('project.json'));p['judul']=D.get('judul') or p.get('judul') or 'Video';p['tail']=round(O[-1]['b']-AKHIR,3) if CL else 0
    if CL:p['dur']=0
    else:p['dur']=O[-1]['b']
    A=p.setdefault('audio',{});A['sfx']=sorted([x for x in A.get('sfx',[]) if x.get('tetap')]+sfx,key=lambda x:x['t'] if isinstance(x['t'],(int,float)) else 1e9);json.dump(p,open('project.json','w'),ensure_ascii=False,indent=1)
    print(f'src/Main.tsx: {len(O)} adegan, {O[-1]["b"]:.1f} dtk, {len(sfx)} efek suara, {len(FT)} gambar');
    if L:print(f'{len(L)} foto belum diambil -> python3 $S/scripts/foto.py daftar.json')
if __name__=='__main__':main()
