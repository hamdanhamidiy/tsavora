"""Jaga materi: ucapan tidak terpotong, urutannya utuh, maknanya sampai. Jalankan di folder proyek (butuh words.json dan src di project.json).
  python3 materi.py --susun    tulis "clips": seluruh isi klip mentah, hanya jeda kosong yang dirapatkan, tepi potongan jatuh di tempat sepi, terbagi di pergantian kamera
  python3 materi.py            periksa clips (dan teks di src/Main.tsx kalau sudah ditulis). Harus MATERI UTUH. Naskah jadi -> out/naskah.txt
  python3 materi.py --dengar   setelah mix.py: transkrip ulang out/mix.wav, cari kata yang tertelan
Bagian yang dibuang wajib dicatat di project.json: "buang": [{"in": 12.4, "out": 15.1, "alasan": "ulangan"}]
alasan: pengisi | ulangan | salah ucap | menyela | di luar topik | kalimat putus | diminta user
Klip pembuka yang mengutip bagian lain diberi "kait": true (id bebas, misal "kait"); bagian aslinya tetap ada di tempatnya. --susun tidak menghapus klip kait."""
import json,sys,os,re,subprocess as sp,difflib
import numpy as np
from waktu import P,CL,bersih
ALASAN={'pengisi','ulangan','salah ucap','menyela','di luar topik','kalimat putus','diminta user'}
ISI=set('eee eh em emm hmm hm mm ehm uh um oke ok gitu gitulah kan sih ya yah yaa lah nih tuh deh dong loh iya wow aduh nah halo si kok kayak'.split())   # kata pengisi: tidak dihitung sebagai materi
GANTUNG=set('yang karena kalau kalo tapi tetapi dan atau untuk buat dari ke di dengan sama supaya agar bahwa adalah ketika waktu sampai sampe jadi kayak seperti the of to and but because if'.split())
RUJUK=set('makanya itu ini jadi tapi terus dia mereka akhirnya karena dan padahal so'.split())
W=[k for k in json.load(open('words.json')) if bersih(k['w'])]
if not W:sys.exit('words.json kosong. Jalankan transkrip.py dulu.')
for a,b in zip(W,W[1:]):a['e']=max(a['t']+.04,min(a.get('e',a['t']+.3),b['t']+.02))
W[-1]['e']=W[-1].get('e',W[-1]['t']+.35)
gantung=lambda k:bersih(k['w']) in GANTUNG and not re.search(r'[.!?]$',k['w'])
isi=lambda k:bersih(k['w']) not in ISI
f=P.get('src');a=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-vn','-af','highpass=f=90','-ac','1','-ar','16000','-f','s16le','-'],capture_output=True,check=True).stdout,'<i2').astype('f4')/32768
n=len(a)//160;E=np.sqrt((a[:n*160].reshape(n,160)**2).mean(1)+1e-9);E=np.convolve(E,np.ones(3)/3,'same');DB=20*np.log10(E);KERAS=np.percentile(DB,85);DASAR=np.percentile(DB,5);SEPI=min(KERAS-14,max(DASAR+6,KERAS-26))   # di bawah SEPI = tidak ada suara
db=lambda t:DB[min(n-1,max(0,int(t*100)))];L=n/100
def bisu():
    """bagian yang bersuara sekeras ucapan tetapi tidak ada kata di words.json. Tanpa ini ucapan yang luput dari transkrip hilang diam-diam."""
    K=DB>KERAS-10
    for k in W:K[max(0,int((k['t']-.12)*100)):int((min(k['e'],k['t']+1.1)+.15)*100)]=False
    for b in P.get('bukan_ucapan',[])+[[b['in'],b['out']] for b in P.get('buang',[])]:K[int(b[0]*100):int(b[1]*100)]=False
    R=[]
    for i in np.flatnonzero(K):
        if R and i-R[-1][1]<=35:R[-1][1]=i;R[-1][2]+=1
        else:R.append([i,i,1])
    return [(i/100,j/100) for i,j,m in R if m>=45]
def sepi(x,lo,hi):
    """titik paling sepi di antara lo dan hi, sedekat mungkin dengan x"""
    i,j=int(max(0,lo)*100),int(min(L-.01,max(lo,hi))*100)
    if j<=i:return x
    t=np.arange(i,j+1)/100;return float(t[np.argmin(DB[i:j+1]+6*np.abs(t-x))])
def kamera():
    r=sp.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=avg_frame_rate','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip().split(',')[0]
    if not r or r.startswith('0'):return []
    fps=eval(r);v=np.frombuffer(sp.run(['ffmpeg','-v','error','-i',f,'-an','-vf','scale=96:54:flags=area,format=gray','-f','rawvideo','-'],capture_output=True).stdout,np.uint8).reshape(-1,54,96).astype('f4')
    d=np.abs(np.diff(v,axis=0)).mean((1,2))/(v.mean()/60+.5);return [(i+1)/fps for i in range(len(d)) if d[i]>5 and d[i]>5*np.median(d[max(0,i-12):i+13])]
buang=P.get('buang',[]);dibuang=lambda k:next((b for b in buang if b['in']-.02<=(k['t']+k['e'])/2<=b['out']+.02),None)
if '--susun' in sys.argv:
    # rangkaian kata yang dipakai; dipisah di bagian buang dan di jeda yang benar-benar sepi lebih dari 0,6 dtk
    J=float(sys.argv[sys.argv.index('--jeda')+1]) if '--jeda' in sys.argv else .6
    R=[];pk=None
    for i,k in enumerate(W):
        if dibuang(k):pk=None;continue
        if pk is None or (k['t']-pk['e']>J and DB[int(pk['e']*100):int(k['t']*100)].min()<SEPI):R.append([i,i])
        R[-1][1]=i;pk=k
    R=[r for r in R if any(isi(k) for k in W[r[0]:r[1]+1])]   # gumaman sendirian ("iya", "oke") tidak ikut
    K=[]
    for i,j in R:
        s,e=W[i]['t'],W[j]['e'];ps=W[i-1]['e'] if i else 0;pe=W[j+1]['t'] if j+1<len(W) else L
        awal=sepi(s-.1,max(ps,s-.22),s-.02) if s-ps>.05 else sepi((ps+s)/2,ps-.04,s+.02);tenang=e   # ekor: ikuti sampai suaranya habis, sisakan napas
        while tenang<min(pe-.03,e+.6) and db(tenang)>SEPI:tenang+=.01
        akhir=min(tenang+.16,pe-.04) if pe-e>.12 else sepi((e+pe)/2,e-.02,pe+.02);K.append([awal,max(akhir,e)])
    for p_,q in zip(K,K[1:]):
        if p_[1]>q[0]:p_[1]=q[0]=(p_[1]+q[0])/2
    cut=[]   # kilatan atau transisi di video mentah terbaca sebagai beberapa potongan berdempetan: cukup satu batas
    for c in kamera():
        if cut and c-cut[-1]<.4:cut[-1]=c
        else:cut.append(c)
    C=[]
    for s,e in K:
        t=[s]+[c for c in cut if s+.25<c<e-.25]+[e];C+=[(x,y) for x,y in zip(t,t[1:])]
    nm=lambda i:chr(97+i%26)+(str(i//26) if i>=26 else '');KA=[c for c in P.get('clips',[]) if c.get('kait')];P['clips']=KA+[{'id':nm(i),'in':round(x,3),'out':round(y,3)} for i,(x,y) in enumerate(C)]
    for x,y in bisu():print(f'  HATI-HATI: {x:.2f}-{y:.2f} bersuara tetapi tidak ada teksnya, jadi tidak ikut tersusun')
    json.dump(P,open('project.json','w'),ensure_ascii=False,indent=1);print(f'{len(C)} klip, {sum(y-x for x,y in C):.1f} dtk dari {L:.1f} dtk mentah -> project.json. Baca naskahnya, isi "buang" kalau ada yang memang perlu dibuang, lalu --susun lagi.')
    os.execv(sys.executable,[sys.executable,__file__])
S=[c for c in CL if c.get('suara',True)]
if not S:sys.exit('Belum ada clips. Jalankan: python3 materi.py --susun')
di=lambda k,c:min(k['e'],c['out'])-max(k['t'],c['in'])>=.5*(k['e']-k['t'])
if '--dengar' in sys.argv:
    os.makedirs('out/_dengar',exist_ok=True);sp.run([sys.executable,os.path.join(os.path.dirname(os.path.abspath(__file__)),'transkrip.py'),os.path.abspath('out/mix.wav'),'--bahasa',P.get('bahasa','id')],cwd='out/_dengar',check=True,stdout=sp.DEVNULL)
    H=[bersih(k['w']) for k in json.load(open('out/_dengar/words.json')) if bersih(k['w'])];N=[(k,c) for c in S for k in W if di(k,c)];A=[bersih(k['w']) for k,_ in N];cocok=set();ekor=[]
    for t,i1,i2,j1,j2 in difflib.SequenceMatcher(None,A,H,autojunk=False).get_opcodes():
        if t=='equal':cocok|=set(range(i1,i2))
        elif t=='replace':   # ejaan boleh beda asal bunyinya mirip
            g=''.join(H[j1:j2]);cocok|={i for i in range(i1,i2) if difflib.SequenceMatcher(None,A[i],g,autojunk=False).find_longest_match(0,len(A[i]),0,len(g)).size>=.6*len(A[i])}
    M=[i for i,(k,_) in enumerate(N) if isi(k) and not k['w'].strip('.,').isdigit()];h=[i for i in M if i not in cocok];r=1-len(h)/max(1,len(M));print(f'terdengar lagi {r:.0%} dari {len(M)} kata materi')
    for i in h:
        k,c=N[i];t=c['at']+k['t']-c['in'];tepi=k['t']-c['in']<.25 or c['out']-k['e']<.25
        if tepi:ekor.append(k)
        print(f"  {t:6.2f}  \"{k['w']}\""+('  <- di tepi potongan, geser in/out' if tepi else ''))
    print('TERDENGAR JELAS' if r>=.85 and len(ekor)<=2 else 'PERIKSA: dengarkan detik di atas. Kata di tepi = potongan terlalu ketat; kata di tengah = efek suara menutupi, atau ejaan words.json keliru');sys.exit()
salah=[];baca=[];w=lambda k:f"{k['w']}@{k['t']:.2f}"
# 0. ucapan yang luput dari transkrip: semua pemeriksaan lain hanya melihat kata yang tertulis
for x,y in bisu():salah.append(f"{x:.2f}-{y:.2f} bersuara tetapi tidak ada teksnya di words.json. Dengarkan: kalau ucapan, tambahkan katanya; kalau tawa, musik, atau bising, catat \"bukan_ucapan\": [[{x:.2f}, {y:.2f}]] di project.json")
# 1. kata terpotong di tepi
for i,c in enumerate(S):
    for tepi,x in(('awal',c['in']),('akhir',c['out'])):
        o=S[i-1]['out'] if tepi=='awal' and i else S[i+1]['in'] if tepi=='akhir' and i+1<len(S) else None
        if o is not None and abs(o-x)<.03:continue   # menyambung dengan klip sebelahnya: tidak ada yang hilang
        k=next((k for k in W if k['t']+.05<x<k['e']-.07),None)
        if k and db(x)>SEPI+4:salah.append(f"klip {c['id']}: {tepi} {x:.2f} memotong kata \"{k['w']}\" ({k['t']:.2f}-{k['e']:.2f}), geser ke {sepi(k['t']-.05 if tepi=='awal' else k['e']+.05,k['t']-.15 if tepi=='awal' else k['e']-.02,k['t'] if tepi=='awal' else k['e']+.2):.2f}")
        elif min(db(x-.02),db(x),db(x+.02))>KERAS-7:baca.append(f"klip {c['id']}: {tepi} {x:.2f} jatuh saat suara masih keras, dengarkan")
# 2. urutan dan kait
kait=[c for i,c in enumerate(S) if c.get('kait')];badan=[c for c in S if not c.get('kait')]
for i,c in enumerate(S):
    if c.get('kait') and i:
        if not S[i-1].get('kait'):salah.append(f"klip {c['id']}: kait hanya boleh di paling depan")
for x,y in zip(badan,badan[1:]):
    if y['in']<x['out']-.05:salah.append(f"klip {y['id']} ({y['in']:.2f}) mundur dari klip {x['id']} ({x['out']:.2f}): urutan cerita berubah. Kembalikan ke tempatnya; kalau untuk pembuka, SALIN dengan \"kait\": true")
pakai=[any(di(k,c) for c in badan) for k in W]
for c in kait:
    h=[k for k in W if di(k,c) and isi(k) and not any(di(k,b) for b in badan)]
    if h:salah.append(f"kait {c['id']}: bagian aslinya hilang dari badan video ({' '.join(k['w'] for k in h)})")
if kait and sum(c['out']-c['in'] for c in kait)>4.5:baca.append('kait lebih dari 4,5 dtk: ringkaskan, penonton akan mendengarnya dua kali')
# 3. materi yang hilang
G=[];i=0
while i<len(W):
    if pakai[i]:i+=1;continue
    j=i
    while j+1<len(W) and not pakai[j+1]:j+=1
    G.append((i,j));i=j+1
total=sum(isi(k) for k in W);hilang=0
for i,j in G:
    m=[k for k in W[i:j+1] if isi(k)];hilang+=len(m)
    t=[k for k in m if not dibuang(k)];teks=' '.join(k['w'] for k in W[i:j+1])
    if len(t)>=2:salah.append(f"hilang tanpa alasan {W[i]['t']:.2f}-{W[j]['e']:.2f}: \"{teks}\"")
    if any(re.search(r'\?$',k['w']) or bersih(k['w']) in('apa','kenapa','gimana','bagaimana','mengapa') for k in m) and j+1<len(W):baca.append(f"pertanyaan dibuang \"{teks[-70:]}\": jawabannya masih jelas tanpa itu?")
    if m and i and j+1<len(W):
        if gantung(W[i-1]):salah.append(f"kalimat menggantung: \"...{' '.join(k['w'] for k in W[max(0,i-5):i])}\" lalu melompat ke \"{' '.join(k['w'] for k in W[j+1:j+5])}...\"")
        if len(m)>=3 and bersih(W[j+1]['w']) in RUJUK:baca.append(f"\"{' '.join(k['w'] for k in W[j+1:j+6])}...\" merujuk ke bagian yang dibuang?")
for b in buang:
    m=[k for k in W if dibuang(k) is b and isi(k)]
    if len(m)>=5 and b.get('alasan') in('pengisi','menyela','kalimat putus','salah ucap'):baca.append(f"buang \"{b['alasan']}\" berisi {len(m)} kata bermakna ({' '.join(k['w'] for k in m[:7])}...): benar tidak ada isinya?")
    if b.get('alasan') not in ALASAN:salah.append(f"buang {b['in']}-{b['out']}: alasan harus salah satu dari {', '.join(sorted(ALASAN))}")
simpan=1-hilang/max(1,total);minta=any(b.get('alasan')=='diminta user' for b in buang);batas=.8 if L<=150 else 0
if simpan<batas and not minta:salah.append(f'hanya {simpan:.0%} materi yang dipakai (klip mentah {L:.0f} dtk sudah dipilih user, minimal {batas:.0%}). Kembalikan contoh, alasan, dan sebab akibatnya')
ak=[k for k in W if any(di(k,c) for c in badan)]
if ak and gantung(ak[-1]):salah.append(f"video berakhir di kata sambung \"{ak[-1]['w']}\": akhiri di kalimat yang selesai")
ld=sum(c['out']-c['in'] for c in badan);laju=len(ak)/max(1,ld)
if laju>4.3:baca.append(f'{laju:.1f} kata per detik: terlalu rapat, kembalikan sedikit napas (--susun --jeda 0.8)')
# 4. teks di layar: gagasan utamanya ikut tertulis
teks=None
if os.path.exists('src/Main.tsx'):
    s=open('src/Main.tsx').read();s=re.sub(r'\b(?:T|X)\([^()]*\)','',s);q=re.findall(r"""(?:\bc|judul|label|isi|teks|kata)\s*[:=]\s*\{?\s*(['"`])(.*?)\1""",s);bag={bersih(x) for _,y in q for x in re.split(r'[\s\-]+',y)}
    if len(bag)>20:
        m=[k for k in ak if isi(k)];ada=[bersih(k['w']) in bag or any(bersih(x) in bag for x in k['w'].split('-')) for k in m];teks=sum(ada)/max(1,len(m))
        if teks<.7:
            r=[];x=[]
            for k,o in zip(m,ada):
                if o:
                    if len(x)>=4:r.append(x)
                    x=[]
                else:x.append(k)
            if len(x)>=4:r.append(x)
            salah.append(f'teks di layar baru memuat {teks:.0%} kata materi (minimal 70%), penonton tanpa suara kehilangan maksudnya. Kosong di: '+'; '.join(f"{y[0]['t']:.1f} \"{' '.join(k['w'] for k in y)}\"" for y in r))
os.makedirs('out',exist_ok=True)
with open('out/naskah.txt','w') as o:
    o.write('NASKAH JADI (detik video | klip | ucapan)\n')
    for c in S:o.write(f"{c['at']:6.2f} | {c['id']}{' (kait)' if c.get('kait') else ''} | {' '.join(k['w'] for k in W if di(k,c))}\n")
    o.write('\nDIBUANG (detik mentah | alasan | ucapan)\n')
    for i,j in G:
        b=next((dibuang(k) for k in W[i:j+1] if dibuang(k)),None);o.write(f"{W[i]['t']:6.2f}-{W[j]['e']:.2f} | {b['alasan'] if b else '-'} | {' '.join(k['w'] for k in W[i:j+1])}\n")
print(open('out/naskah.txt').read());print(f'materi dipakai {simpan:.0%} dari {total} kata bermakna; {ld:.1f} dtk dari {L:.1f} dtk mentah; {laju:.1f} kata/dtk'+(f'; teks di layar memuat {teks:.0%}' if teks is not None else ''))
for x in baca:print('  baca  :',x)
for x in salah:print('  SALAH :',x)
print('MATERI UTUH. Sekarang baca out/naskah.txt keras-keras dan jawab lima pertanyaan di references/materi.md' if not salah else f'{len(salah)} HAL HARUS DIPERBAIKI');sys.exit(bool(salah))
