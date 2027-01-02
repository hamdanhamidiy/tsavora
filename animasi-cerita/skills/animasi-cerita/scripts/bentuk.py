"""Merapikan bentuk naskah.json sebelum dipakai, siapa pun yang menulisnya. Dipanggil sendiri oleh taksir.py, periksa_naskah.py, gemini.py, suara.py.
Salah kecil dibetulkan langsung di berkasnya (nama bidang lain, kalimat berupa teks polos, id kosong atau kembar, nama tokoh bergelar, arahan panggung dalam kurung) dan disebutkan; yang tidak bisa ditebak dijelaskan lalu berhenti."""
import json,os,re,sys
WARGA='bayu tiwi guntur ratmi fikri cici salim rt azam boneka'.split();JULUK={'pak rt':'rt','kakek salim':'salim','bu ratmi':'ratmi','mas guntur':'guntur','boneka beruang':'boneka'}
LAIN={'kalimat':'adegan scenes scene narasi script skrip naskah dialog lines sentences segments isi cerita kalimat_list'.split(),'judul':['title','nama'],'pencerita':['narator','narrator','pov'],'genre':['kategori','category','jenis']}
LAINK={'teks':'text narasi narration dialog dialogue ucapan isi kalimat line voiceover vo suara_teks content'.split(),'tokoh':'karakter character speaker pembicara siapa role penutur'.split(),'id':['no','nomor','kode'],'jeda':['pause','jeda_setelah']}
GENRE={'sejarah':'sejarah history historis biografi kisah-nyata','sains':'sains ilmu science pendidikan edukasi pengetahuan teknologi kesehatan fakta cara-kerja','drama':'drama komedi cerita horor misteri keluarga'}
CONTOH='{"judul": "Gunung yang Suaranya Terdengar 4.800 Kilometer", "genre": "sejarah", "kalimat": [{"id": "s1", "teks": "Tahun 1883, sebuah gunung meledak di Selat Sunda."}, {"id": "s2", "teks": "Suaranya terdengar sampai {4.800|empat ribu delapan ratus} kilometer."}]}'
def rapikan(N):
    """-> (naskah, daftar perbaikan, daftar salah)"""
    P=[];S=[]
    if isinstance(N,list):N={'kalimat':N};P.append('isi berkas dibungkus menjadi {"kalimat": [...]}')
    if not isinstance(N,dict):return N,P,['naskah.json harus berisi objek']
    for b,l in LAIN.items():
        if b not in N:
            for a in l:
                if a in N and (b!='kalimat' or isinstance(N[a],(list,str))):N[b]=N.pop(a);P.append(f'"{a}" dibaca sebagai "{b}"');break
    if isinstance(N.get('kalimat'),str):N['kalimat']=[q for q in re.split(r'(?<=[.!?…])\s+|\n+',N['kalimat'].strip()) if q.strip()];P.append('teks panjang dipecah per kalimat')
    K=N.get('kalimat')
    if not isinstance(K,list) or not K:return N,P,['bidang "kalimat" belum ada atau kosong. Bentuk yang benar:\n  '+CONTOH]
    B=[]
    for i,k in enumerate(K):
        if isinstance(k,str):k={'teks':k}
        if not isinstance(k,dict):S.append(f'kalimat ke-{i+1} bukan teks');continue
        for b,l in LAINK.items():
            if b not in k:
                for a in l:
                    if isinstance(k.get(a),(str,int,float)):k[b]=k.pop(a);P.append(f'kalimat ke-{i+1}: "{a}" dibaca sebagai "{b}"');break
        t=k.get('teks')
        if not isinstance(t,str) or not t.strip():S.append(f'kalimat ke-{i+1} tidak punya "teks"');continue
        u=re.sub(r'[*_#`"“”]+','',re.sub(r'\[[^\]]*\]|\((?![^)]*\|)[^)]*\)','',t));m=re.match(r'\s*([A-Z][\w .]{1,18}):\s+(.+)',u,re.S)
        if m and 'tokoh' not in k:k['tokoh']=m[1];u=m[2]
        u=re.sub(r'[\U0001F000-\U0001FAFF\u2600-\u27BF]','',u);u=re.sub(r'\s*[—–]\s*',', ',u);u=re.sub(r'\s+',' ',u).strip()
        if u!=t:k['teks']=u;P.append(f'kalimat ke-{i+1}: tanda, arahan panggung, atau emoji dibuang dari teks')
        if not u:S.append(f'kalimat ke-{i+1} hanya berisi arahan panggung');continue
        if 'tokoh' in k:
            a=str(k['tokoh'] or '').strip().lower();c=JULUK.get(a) or next((w for w in WARGA if re.search(rf'\b{w}\b',a)),None) or re.sub(r'[^a-z0-9]+(\w)',lambda q:q[1].upper(),a)
            if a in('','narator','narrator','narasi','pencerita','suara','vo','voice over','voiceover','none','null'):
                k.pop('tokoh');N.get('pencerita') and k.update(tokoh=N['pencerita'],batin=True)
            elif c!=k['tokoh']:P.append(f'tokoh "{k["tokoh"]}" ditulis "{c}"');k['tokoh']=c
        B.append(k)
    ids=[str(k.get('id','')) for k in B]
    if len(set(ids))<len(ids) or any(not re.fullmatch(r'[A-Za-z]\w*',q) for q in ids):
        for i,k in enumerate(B):k['id']=f's{i+1}'
        P.append('id kalimat ditulis ulang: s1, s2, …')
    else:
        for k,q in zip(B,ids):k['id']=q
    N['kalimat']=B
    if isinstance(N.get('pencerita'),str):
        a=N['pencerita'].strip().lower();N['pencerita']=JULUK.get(a) or next((w for w in WARGA if re.search(rf'\b{w}\b',a)),a)
    g=str(N.get('genre') or '').lower().replace(' ','-')
    if g:
        c=next((b for b,l in GENRE.items() if g==b or g in l.split() or any(q in g for q in l.split())),None)
        if c is None:N.pop('genre');P.append(f'genre "{g}" tidak dikenal (sejarah, sains, drama), jadi ditebak dari isinya')
        elif c!=N['genre']:N['genre']=c;P.append(f'genre ditulis "{c}"')
    if not isinstance(N.get('judul'),str):N['judul']=' '.join(B[0]['teks'].split()[:6]).rstrip('.,!?') if B else 'Tanpa Judul';P.append('"judul" diambil dari kalimat pertama')
    if not re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)*',str(N.get('slug',''))):N['slug']='-'.join(re.findall(r'[a-z0-9]+',N['judul'].lower())[:6]) or 'video'
    if len(B)<4:S.append(f'baru {len(B)} kalimat; paling sedikit 4')
    return N,P,S
def pastikan(f='naskah.json',diam=False):
    """membaca, merapikan, menyimpan kembali bila berubah -> naskah. Berhenti dengan penjelasan bila bentuknya tidak bisa ditebak"""
    if not os.path.exists(f):sys.exit(f'{f} tidak ada. Jalankan dari folder proyek, atau tulis naskahnya dulu. Bentuknya:\n  {CONTOH}')
    try:N=json.load(open(f,encoding='utf-8'))
    except json.JSONDecodeError as e:sys.exit(f'{f} bukan JSON yang sah: {e.msg} di baris {e.lineno}. Sebab yang sering: koma berlebih di akhir daftar, atau tanda kutip di dalam teks.')
    N,P,S=rapikan(N)
    if P:json.dump(N,open(f,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
    if P and not diam:print('naskah.json dirapikan:\n- '+'\n- '.join(dict.fromkeys(P)))
    if S:sys.exit('BENTUK naskah.json HARUS DIBETULKAN:\n- '+'\n- '.join(S))
    return N
if __name__=='__main__':print(len(pastikan(*(sys.argv[1:2] or ['naskah.json']))['kalimat']),'kalimat, bentuknya sah')
