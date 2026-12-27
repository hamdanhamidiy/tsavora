"""Racik tampilan supaya tiap video berbeda:  python3 racik.py "topik video" [--gaya nama] [--warna "#RRGGBB"] [--simpan N]
Jalankan dari dalam folder proyek. Mencetak 3 racikan yang tidak mirip 6 video terakhir, dan hasilnya acak tiap dijalankan. --simpan N mencatat racikan ke-N yang terakhir dicetak di riwayat (riwayat-motion.json, dicari di folder proyek sampai 3 folder di atasnya).
Racikan adalah titik berangkat: benda pemeran dan warna tetap harus masuk akal untuk topiknya."""
import sys,json,os,hashlib,random,colorsys,time
A=sys.argv[1:];ambil=lambda k:A[A.index(k)+1] if k in A else None;topik=next((x for x in A if not x.startswith('--') and x not in(ambil('--gaya'),ambil('--warna'),ambil('--simpan'))),'video');HR='riwayat-motion.json';J=[os.path.join(*(['..']*i),HR) if i else HR for i in range(4)];ada=next((j for j in J if os.path.exists(j)),None);H=json.load(open(ada)) if ada else [];H=[x for x in H if x['topik']!=topik][-6:]
R=random.Random(int(hashlib.md5((topik+str(time.time())).encode()).hexdigest(),16))
G={'gradasi-merek':('terang',['Plus Jakarta Sans','Figtree','Outfit']),'grafis-studio':('ganti',['Archivo','Bricolage Grotesque','Unbounded']),'kisi-kartu':('terang',['Inter','Manrope','Onest']),'aplikasi-gelap':('gelap',['Inter','Geist','Sora']),'produk-terang':('terang',['Figtree','DM Sans','Urbanist']),'neon-bara':('gelap',['Space Grotesk','Sora','Archivo']),'penjelasan-lembut':('terang',['Plus Jakarta Sans','Nunito Sans','Lexend']),'laboratorium':('terang',['JetBrains Mono','Space Grotesk','IBM Plex Sans']),'ilustrasi-bidang':('ganti',['Bricolage Grotesque','Fredoka','Outfit'])}
P=['titik yang berpindah peran','garis yang terus tergambar','satu wadah yang berubah bentuk','kursor yang mengerjakan semuanya','bola yang mendorong benda lain','satu kata yang tetap tinggal','kartu yang berputar dan beranak','lingkaran yang menjadi lubang','benda khas topiknya, disederhanakan jadi bentuk dasar','potongan yang tersusun dari partikel']
B=['titik jatuh lalu kalimat bereaksi','kata raksasa yang kameranya mundur','kursor mengetik','bentuk warna memenuhi layar lalu mengecil','potongan benda datang satu per satu ke ketukan','garis menuntun mata ke kalimat pertama','pertanyaan satu kata di layar kosong']
T=['berubah bentuk + tumbuh dari titik + terusan kecepatan','kamera berkeliling + masuk ke benda + tersedot','bandul pembalik warna + kartu diputar + lubang','partikel tersusun + garis penuntun + tirai','lorong warna + hujan balok + kata pengganti','berubah bentuk + menutup jadi garis + partikel','terusan kecepatan + benda terpilih + berubah bentuk']
S=['pusat kosong lebar','rata kiri besar, benda di kanan','kisi 3 x 2','tepi ke tepi, benda terpotong layar','garis datar tunggal di tengah','bertumpuk ke atas']
U=['semua tersedot lalu nama merek','kamera mundur memperlihatkan semuanya','benda pemeran menjadi tanda baca','bentuk menutup jadi garis lalu nama','warna merek memenuhi layar, huruf putih'];M=['cerah','tegas','gelap','lembut','hangat']
hx=lambda h,s,l:'#%02X%02X%02X'%tuple(round(v*255) for v in colorsys.hls_to_rgb((h%360)/360,l,s));jauh=lambda a,b:min(abs(a-b),360-abs(a-b))
def baru(k,op):x=[o for o in op if o not in [q.get(k) for q in H[-4:]]] or op;return R.choice(x)
def hue():
    w=ambil('--warna')
    if w:r,g,b=[int(w.strip('#')[i:i+2],16)/255 for i in(0,2,4)];return colorsys.rgb_to_hls(r,g,b)[0]*360
    c=[h for h in [8,24,44,78,142,165,190,212,232,262,318,342] if all(jauh(h,q['hue'])>=28 for q in H[-4:])] or [8,142,232];return R.choice(c)
O=[];pakai=set()
for n in range(3):
    g=ambil('--gaya') or baru('gaya',[k for k in G if k not in pakai]);pakai.add(g);dasar,hr=G[g];h=hue();h=h if ambil('--warna') else h+R.randint(-5,5);k=R.choice([28,-32,48,150,178]);L=.42 if 45<=h%360<=195 else .53
    lat={'terang':[hx(h,.22,.965),'#F5F5F2','#FFFFFF','#EFF0F3'],'gelap':['#08090B',hx(h,.4,.045),'#0D0E12'],'ganti':[hx(h,.9,L),'#F3F0F4',hx(h+k,.85,.6)]}[dasar]
    O.append({'topik':topik,'gaya':g,'latar':R.choice(lat),'tinta':'#101114' if dasar!='gelap' else '#F4F5F7','aksen':ambil('--warna') or hx(h,.9,L if dasar!='gelap' else .62),'aksen2':hx(h+k,.86,.62),'hue':round(h%360),'huruf':baru('huruf',hr),'pemeran':baru('pemeran',P),'pembuka':baru('pembuka',B),'transisi':baru('transisi',T),'susunan':baru('susunan',S),'penutup':baru('penutup',U),'musik':baru('musik',M),'bpm':R.choice([104,112,118,122,126,132]),'kunci':R.randint(-5,6)})
s=ambil('--simpan');CT='.racik.json'
if s:
    if os.path.exists(CT):
        c=json.load(open(CT))
        if c and c[0]['topik']==topik:O=c
        else:raise SystemExit(f'racikan terakhir untuk topik lain: "{c[0]["topik"]}". Pakai kalimat topik yang sama, atau cetak racikan dulu.')
    else:raise SystemExit('belum ada racikan, jalankan dulu tanpa --simpan')
    o=O[int(s)-1];t=ada or '../'+HR;L=json.load(open(t)) if os.path.exists(t) else [];L=[x for x in L if x['topik']!=topik]+[o];json.dump(L,open(t,'w'),indent=1,ensure_ascii=False);print(f"tercatat di {t}: {o['gaya']}, {o['huruf']}, {o['aksen']}");raise SystemExit
json.dump(O,open(CT,'w'),ensure_ascii=False)
for n,o in enumerate(O,1):print(f'--- {n}');print('\n'.join(f'{k:9} {v}' for k,v in o.items() if k not in('topik','hue')))
print('dihindari:',', '.join(f"{q['topik']} ({q['gaya']}, {q['huruf']})" for q in H) or 'belum ada riwayat')
