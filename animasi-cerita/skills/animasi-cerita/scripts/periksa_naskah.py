"""Pemeriksa naskah SEBELUM suara dan gambar dibuat: python3 periksa_naskah.py [naskah.json …]   (1 detik; keluar 1 bila ada yang HARUS)
Ambangnya dari video acuan yang dibedah satu per satu (references/viral.md). Bidang naskah.json yang dipakai:
  "rumus": misteri-hangat | drama-ilmu | komedi-kampung | sedih | salah-paham | strategi | absurd | cara-kerja | kisah-nyata | fakta
  "pencerita": "bayu"            tokoh yang bercerita dengan "gue/aku"; kalimat narasinya diberi "batin": true
  "bagian": 1, "dari": 3         untuk cerita bersambung
  "taruhan": {"siapa": "bayu", "apa": "diusir hari Jumat"}       apa yang hilang dari tokohnya kalau gagal
  "rahasia": "…"                 alasan manusiawi di balik kejanggalannya, satu kalimat, TIDAK diucapkan utuh di naskah
  "petunjuk": [{"tanam": "s7", "petik": "s27", "isi": "…"}]      hal kecil di awal yang baru berarti di akhir, paling sedikit dua
  "benang": [{"buka": "s1", "tanya": "siapa yang pesan?", "jawab": "s18"}]   pertanyaan di kepala penonton; jawab "lanjut" = dijawab di bagian berikutnya
  "ilmu": {"isi": "…", "sumber": ["https://…"], "kalimat": ["s12", "s13"]}"""
OBROL=set('nggak ngga gak udah terus mana tuh sih kan deh dong loh lah kok nih aja cuma ya kek banget gitu gini tapi malah eh oh emang padahal soalnya'.split())
import sys,json,re,os,glob,statistics as st
DIALOG={'misteri-hangat':.25,'drama-ilmu':.5,'komedi-kampung':.2,'sedih':.4,'salah-paham':.2,'strategi':.2};RUMUS=[*DIALOG,'absurd','cara-kerja','kisah-nyata','fakta']
ANGKA=r'\d|\b(nol|satu|dua|tiga|empat|lima|enam|tujuh|delapan|sembilan|sepuluh|sebelas|belas|puluh|ratus|seratus|ribu|seribu|juta|sejuta|miliar|setengah)\b'
BALIK=r'\b(malah|padahal|tapi|ternyata|justru|eh|tiba-tiba|bukannya|anehnya|masalahnya|cuma)\b';TANYA=r'\?|\b(siapa|kenapa|ngapain|kok bisa)\b'
LARANG=r'\b(jangan|(tidak|nggak|gak) ada yang (boleh|berani|tahu|tau)|nggak boleh|gak boleh|tidak boleh|belum boleh|stop|berhenti|dilarang|awas|keluar|minggir)\b|!'
PANAS=r'\b(hilang|ilang|dipecat|diusir|utang|maling|nyuri|kejebak|kesedot|terjepit|jatuh|meledak|mati|ngamuk|marah|dituduh|ketahuan|disita|bolong|bocor|buang|sobek|kabur|nolak|tahan|ditahan|kena|sita|pecah|robek|dikejar|disidang|bohong|salah|dihukum|hukuman|\w*tebang|dibakar|kebakaran|ditinggal|hancur|dihancurkan|dimarahi|protes|nangis|teriak)\b'
BUKA=r'^\W*(halo|hai|hallo|assalam|selamat (pagi|siang|sore|malam|datang)|pada suatu|suatu hari|di suatu|alkisah|tahukah|taukah|tahu(kah)? (gak|nggak|kamu)|pernahkah|pernah (gak|nggak)|di video ini|kali ini|jadi begini|oke|perkenalkan|guys|teman-teman|zaman dahulu)'
TUTUP=r'\b(jangan lupa|follow|subscribe|like dan|klik|terima kasih sudah|sekian|semoga bermanfaat|pesan moral|jadi,? kita harus|hikmahnya)\b'
KAKU=r'\b(adalah|merupakan|tersebut|kemudian|sangat|namun|sehingga|dikarenakan|oleh karena itu|melakukan|memiliki|dapat|para|sebuah|ialah|yakni|demikian)\b'
MILIK={'raka':'kacaurus','wulan':'kacaurus','nadia':'kacaurus','dimas':'kacaurus','kak sari':'kacaurus','oding':'kacaurus','mang ujang':'kacaurus','nalar':'sisipintar','bu siska':'sisipintar','pak wira':'sisipintar','bu lastri':'nirnalar','pak marno':'nirnalar','kakek danu':'zukoanimate','ipan':'ceritapantesan','jaya':'video acuan'}
bersih=lambda s:re.sub(r'\{([^|}]*)\|([^}]*)\}',r'\2',s);kata=lambda s:re.findall(r"[\w'-]+",bersih(s).lower())
def periksa(f):
    N=json.load(open(f));K=N['kalimat'];H=[];R=[];r=N.get('rumus');W=[kata(k['teks']) for k in K];n=sum(map(len,W));urut={k['id']:i for i,k in enumerate(K)};wk=os.path.join(os.path.dirname(f),'waktu.json')
    if not r:R.append('"rumus" belum diisi; pemeriksaan dialog dan ilmu dilewati. Pilihan: '+', '.join(RUMUS))
    elif r not in RUMUS:H.append(f'rumus "{r}" tidak dikenal. Pilihan: '+', '.join(RUMUS))
    tempo=(N.get('suara') or {}).get('tempo',1.12);lama=sum(len(w) for w in W)/(2.65*tempo/1.12)+sum(k.get('jeda',.1) for k in K)+(N.get('suara') or {}).get('ekor',1.2);tahu=os.path.exists(wk) and os.path.getmtime(wk)>=os.path.getmtime(f)
    if tahu:lama=json.load(open(wk))['dur']
    awal=[];q=0
    for i,w in enumerate(W):awal.append(q*lama/max(n,1));q+=len(w)
    sebelum=lambda d:' '.join(bersih(k['teks']) for k,a in zip(K,awal) if a<d)
    # pembuka
    s0=bersih(K[0]['teks'])
    if re.search(BUKA,s0,re.I):H.append(f'pembuka "{s0[:50]}" adalah basa-basi; mulai dari kejadian yang sedang berlangsung')
    if len(W[0])>15:H.append(f'kalimat pertama {len(W[0])} kata; paling banyak 15, ideal 5 sampai 12')
    elif len(W[0])>12:R.append(f'kalimat pertama {len(W[0])} kata; ideal 5 sampai 12')
    a8=sebelum(7)
    if not re.search('|'.join((BALIK,TANYA,LARANG,PANAS)),a8,re.I):H.append('7 detik pertama belum ada masalah, larangan, tuduhan, atau pertanyaan')
    if not re.search(ANGKA,sebelum(14),re.I) and r not in('drama-ilmu','absurd','strategi'):R.append('15 detik pertama belum ada angka pasti (jam, harga, jumlah); angka receh membuat cerita terasa nyata')
    # isi
    ak=sum(len(re.findall(ANGKA,' '.join(w))) for w in W);bl=sum(len(re.findall(BALIK,' '.join(w))) for w in W);ky=sum(len(re.findall(KAKU,' '.join(w))) for w in W)
    if ak<2 and r!='absurd':R.append(f'hanya {ak} angka di seluruh naskah; acuan 2 sampai 10 per 100 kata')
    if 100*bl/n<.6:R.append(f'kata balik (malah, padahal, tapi, ternyata) cuma {bl}; acuan 0,8 sampai 2 per 100 kata')
    if r in('misteri-hangat','drama-ilmu','komedi-kampung','salah-paham','sedih'):
        ob=sum(w in OBROL for q in W for w in q);na=[len(w) for k,w in zip(K,W) if k.get('batin') or not k.get('tokoh')]
        if 100*ob/n<9:R.append(f'kata obrolan (terus, mana, tuh, sih, kan, kok) cuma {100*ob/n:.0f} per 100 kata; terdengar seperti naskah. Cerita yang natural sekitar 14')
        if len(na)>3 and st.mean(na)<9:R.append(f'narasi rata-rata {st.mean(na):.1f} kata per kalimat; terdengar seperti slogan. Sambung jadi 10 sampai 14, seperti orang curhat')
    if 100*ky/n>1.6:R.append(f'{ky} kata tulisan resmi ('+', '.join(sorted({m for w in W for m in re.findall(KAKU,' '.join(w))})[:6])+'); ganti dengan bahasa ngobrol')
    pj=[len(w) for w in W];[H.append(f'{k["id"]}: {len(w)} kata dalam satu kalimat; pecah') for k,w in zip(K,W) if len(w)>20]
    if st.mean(pj)>11.5:R.append(f'rata-rata {st.mean(pj):.1f} kata per kalimat; acuan 6 sampai 10')
    pc=N.get('pencerita');dia=[bool(k.get('tokoh')) and not k.get('batin') and not (k.get('tokoh')==pc and 'batin' in k and k['batin']) for k in K];pd=sum(len(w) for w,d in zip(W,dia) if d)/n;org={k['tokoh'] for k,d in zip(K,dia) if d}
    if r in DIALOG:
        if pd<DIALOG[r]*.6:H.append(f'dialog {100*pd:.0f}% kata; rumus {r} perlu paling sedikit {100*DIALOG[r]:.0f}%. Ubah narasi jadi pertengkaran')
        elif pd<DIALOG[r]:R.append(f'dialog {100*pd:.0f}% kata; rumus {r} biasanya di atas {100*DIALOG[r]:.0f}%')
        if len(org)<2:H.append('hanya satu orang yang bicara; drama butuh dua pihak yang berbeda pendapat')
        if len(org)>5:R.append(f'{len(org)} tokoh bicara dalam satu bagian; penonton sulit mengingat lebih dari 5')
        b=m=0
        for d in dia:b=0 if d else b+1;m=max(m,b)
        if m>4 and r in('drama-ilmu','sedih'):R.append(f'{m} kalimat narasi berturut-turut; selipkan reaksi tokoh')
    # nada: cerita, bukan rentetan punchline yang diteriakkan
    kal=[x for k in K for x in re.split(r'(?<=[.!?…])\s+',bersih(k['teks'])) if x.strip()];seru=sum(x.rstrip('"”').endswith('!') for x in kal)/max(len(kal),1);pend=sum(len(kata(x))<=3 for x in kal)/max(len(kal),1)
    bt={'misteri-hangat':(.06,.12),'komedi-kampung':(.06,.12),'sedih':(.12,.22),'cara-kerja':(.04,.1)}.get(r,(.2,.32))
    if seru>bt[1]:H.append(f'{100*seru:.0f}% kalimat diteriakkan (tanda seru); paling banyak {100*bt[1]:.0f}%. Acuan: kacaurus 3%, nirnalar 10%, ceritapantesan 20%. Ucapkan datar, biarkan keadaannya yang lucu')
    elif seru>bt[0]:R.append(f'{100*seru:.0f}% kalimat diteriakkan; rumus {r} biasanya di bawah {100*bt[0]:.0f}%')
    if pend>.45:R.append(f'{100*pend:.0f}% kalimat cuma 1 sampai 3 kata; terasa ngebut dari punchline ke punchline. Acuan 20 sampai 36%')
    if r in DIALOG:
        t=N.get('taruhan') or {};
        if not (isinstance(t,dict) and t.get('siapa') and t.get('apa')):H.append('"taruhan" belum diisi: siapa kehilangan apa kalau gagal. Tanpa ini penonton tidak peduli')
        P=N.get('petunjuk') or [];jauh=0
        for p in P:
            if p.get('tanam') not in urut or p.get('petik') not in urut:H.append(f'petunjuk "{p.get("isi","")[:40]}": id kalimat tidak ada');continue
            j=(awal[urut[p['petik']]]-awal[urut[p['tanam']]])/lama;jauh+=j>=.2
            if j<=0:H.append(f'petunjuk "{p.get("isi","")[:40]}" dipetik sebelum ditanam')
        mn=2 if r in('misteri-hangat','komedi-kampung','strategi') and not N.get('bagian') else 1
        if jauh<mn:H.append(f'{jauh} petunjuk yang ditanam di awal dan dipetik jauh kemudian; perlu paling sedikit {mn} (jarak 20% video atau lebih). Inilah yang membuat orang menonton ulang')
        if r in('misteri-hangat','sedih','komedi-kampung') and not N.get('rahasia'):H.append('"rahasia" belum diisi: alasan manusiawi di balik kejanggalannya. Tanpa ini akhirnya cuma lelucon')
        if N.get('pencerita'):
            gw=100*sum(w in('gue','gua','aku','saya') for q in W for w in q)/n
            if gw<2.5:R.append(f'kata "gue" cuma {gw:.1f} per 100 kata; pencerita harus mengalami, bukan merangkum. Acuan 4 sampai 6')
    # benang pertanyaan
    B=N.get('benang') or []
    if not B:H.append('"benang" belum ditulis: daftar pertanyaan yang dibuka dan dijawab. Tanpa ini tidak ketahuan di detik mana penonton kehilangan alasan bertahan')
    else:
        rg=[]
        for b in B:
            if b['buka'] not in urut or (b.get('jawab') not in(None,'lanjut') and b['jawab'] not in urut):H.append(f'benang "{b.get("tanya")}": id kalimat tidak ada');continue
            a=awal[urut[b['buka']]];z=lama if b.get('jawab') in(None,'lanjut') else awal[urut[b['jawab']]];rg.append((a,z))
            if b.get('jawab') not in(None,'lanjut') and urut[b['jawab']]<=urut[b['buka']]:H.append(f'benang "{b.get("tanya")}" dijawab sebelum ditanyakan')
        rg.sort()
        if rg and rg[0][0]>6:H.append(f'pertanyaan pertama baru terbuka di detik {rg[0][0]:.0f}; buka sebelum detik 5')
        t=rg[0][1] if rg else 0
        for a,z in rg[1:]:
            if a>t+3:H.append(f'detik {t:.0f} sampai {a:.0f} tidak ada pertanyaan yang menggantung; buka yang baru sebelum yang lama dijawab')
            t=max(t,z)
        if rg and lama-t>max(14,.16*lama):R.append(f'semua pertanyaan terjawab {lama-t:.0f} dtk sebelum selesai; pendekkan ekornya')
        if N.get('bagian') and N['bagian']<N.get('dari',99) and not any(b.get('jawab')=='lanjut' for b in B):H.append('bagian bersambung tetapi tidak ada benang yang dijawab di bagian berikutnya ("jawab": "lanjut")')
    # ilmu
    I=N.get('ilmu')
    if not I:(H if r in('drama-ilmu','cara-kerja','fakta','kisah-nyata') else R).append('"ilmu" belum diisi: satu pengetahuan nyata yang membuat kejadiannya masuk akal, beserta sumbernya')
    else:
        if not [s for s in I.get('sumber',[]) if re.match(r'https?://',s)]:H.append('ilmu tanpa tautan sumber; cari dan baca sumbernya dulu')
        L=[urut[i] for i in I.get('kalimat',[]) if i in urut]
        if not L:H.append('ilmu.kalimat belum menunjuk kalimat mana yang menjelaskan')
        elif r in DIALOG:
            p0=awal[min(L)]/lama;pr=sum(len(W[i]) for i in L)/n
            if p0<.3 and r in('drama-ilmu','sedih'):R.append(f'penjelasan ilmu mulai di {100*p0:.0f}% video; biarkan orang bertengkar dulu, jelaskan setelah kejadiannya terbukti (acuan 45 sampai 75%)')
            if pr>.38:H.append(f'penjelasan ilmu {100*pr:.0f}% kata; paling banyak sepertiga, sisanya cerita')
            if max(L)==len(K)-1:R.append('kalimat terakhir adalah penjelasan; tutup dengan kembali ke pertengkaran atau leluconnya')
    # penutup, panjang, milik orang
    akhir=' '.join(bersih(k['teks']) for k in K[-2:])
    if re.search(TUTUP,akhir,re.I):H.append('penutup berisi ajakan atau pesan moral; tutup dengan kejadian, lelucon berulang, atau gantungan')
    lo,hi=(28,75) if r in('fakta','kisah-nyata') else (55,150)
    if lama<lo or lama>600:H.append(f'perkiraan {lama:.0f} dtk; rumus ini sehat di {lo} sampai {hi} dtk')
    elif lama>hi:R.append(f'perkiraan {lama:.0f} dtk, lebih panjang dari {hi}; pecah jadi bagian kecuali ini versi lengkap')
    semua=' '.join(bersih(k['teks']) for k in K)+' '+' '.join(org)
    for a,b in MILIK.items():
        if re.search(rf'\b{a}\b',semua,re.I):H.append(f'nama "{a}" milik {b}; pakai tokoh sendiri')
    g=lambda w:{' '.join(w[i:i+7]) for i in range(len(w)-6)};G=g([x for w in W for x in w])
    for t in glob.glob(os.path.join(os.path.dirname(f) or '.','riset/tonton/*.md')):
        sama=G&g(kata(re.sub(r'\[\d+\]','',open(t).read())))
        if sama:H.append(f'{len(sama)} potongan kalimat sama persis dengan {os.path.basename(t)} ("{min(sama)}"); tulis ulang')
    print(f"{f}: {N.get('judul','')}\n  {lama:.0f} dtk {'(terukur)' if tahu else '(perkiraan)'}, {n} kata, {len(K)} kalimat, dialog {100*pd:.0f}% oleh {len(org)} orang, {ak} angka, {bl} kata balik, {len(B)} benang")
    print(f'\nHARUS DIPERBAIKI ({len(H)}):\n- '+'\n- '.join(H) if H else '\nTidak ada yang harus diperbaiki.');print(f'\nSARAN ({len(R)}):\n- '+'\n- '.join(R) if R else '');return len(H)
if __name__=='__main__':
  h=[f for f in (sys.argv[1:] or ['naskah.json']) if not os.path.exists(f)]
  if h:sys.exit(f'{h[0]} tidak ada. Tulis naskahnya dulu (references/naskah.md) atau jalankan dari folder proyek.')
  sys.exit(1 if sum(periksa(f) for f in (sys.argv[1:] or ['naskah.json'])) else 0)
