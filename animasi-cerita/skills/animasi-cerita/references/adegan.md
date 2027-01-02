# Menulis cerita.js

**Biasanya tidak perlu menulis dari nol.** `kerja.mjs` (atau `node alat/sutradara.mjs`) menyusun `cerita.js` dari `papan.json`: memilih sudut kamera, ukuran, sambungan, dan menaruh bendanya. Berkas ini dibaca kalau kamu ingin mengubah satu bidikan atau menulis adegan yang istimewa. Begitu `cerita.js` disunting, sutradara tidak menimpanya lagi.

Satu berkas berisi tiga bagian: `tokoh`, `set`, `bidikan`. Salah ketik nama pose, set, atau kata akan dijawab mesin dengan daftar pilihan yang benar. Untuk sejarah, ilmu pengetahuan, dan pelajaran baca `genre.md` dulu; contohnya `contoh/kereta-1867/cerita.js` dan `contoh/vaksin/cerita.js`. Contoh lengkap drama: **`contoh/sebelas-menit/cerita.js` (mulai dari sini: kamera yang bergerak di ruang, sambungan mulus, benda bukti, ilmu di bawah tanah)**, `contoh/token-nambah/cerita.js` (ragam sudut, 51 bidikan, 12 set), `contoh/gas-dapur/cerita.js` (drama-ilmu dengan tempat siap pakai, warga tetap, dan peragaan), `contoh/kunci-disita/cerita.js` (benda buatan sendiri, tangan dekat kamera, kilas balik, kendaraan datang) dan `contoh/pohon-afo/cerita.js` (sejarah dengan peta).

Satuan meter. x ke kanan, y ke atas, z ke arah kamera. Panggung di sekitar z = 0, latar di z negatif. Orang dewasa tingginya sekitar 1,6.

## Tokoh
```js
export const tokoh = {
  kapten: {kulit: '#eab98e', rambut: ['gondrong', '#7a4a22'], topi: ['bajak', '#22283c'], jenggot: ['kumisTebal', '#7a4a22'],
    baju: '#2c3f78', jenisBaju: 'jas', dasi: '#f4ead4', celana: '#e9dcc0', lengan: 0.94, sepatu: '#241c18', gemuk: 0.7},
};
```
**Tokoh siap pakai:** 111 orang berbaju zamannya dan profesinya di `katalog-pemeran-*.jpg`: `masinis: 'masinis'`, atau `{pemeran: 'petaniJawa', nama: 'KUSNO', peran: 'PETANI', baju: '#5a4a3a'}` bila ada yang mau diganti. Cari dengan `node alat/cari.mjs "raja jawa"`. Merakit sendiri hanya kalau tidak ada yang cocok.
Lihat semua rambut, topi, baju, motif, dan muka di `katalog-rambut.jpg`, `katalog-topi.jpg`, `katalog-baju.jpg`, `katalog-motif.jpg`, `katalog-muka.jpg`. Pilihan lain: `motif: ['batik'|'titik'|'garis'|'tegak'|'kotak', warna]`, `celanaPendek`, `lengan` 0 sampai 1, `warnaLengan`, `sepatu: 'sandal'`, `sarungTangan`, `kacamata: 'bulat'|'hitam'`, `tinggi` (1 = biasa), `gemuk` 0 sampai 1, `anak: 1`, `sabuk`, `celemek`, `warnaAlis`, `hias(x, t)` untuk gambar tambahan sendiri.
**Warga tetap channel:** `import {WARGA} from './mesin/semesta.js'` lalu `tokoh = {bayu: WARGA.bayu, guntur: WARGA.guntur}` (lihat `semesta.md`, `katalog-semesta.jpg`). `WARGA.boneka` adalah boneka uji kuning untuk peragaan ilmu. `nama: 'BU RATMI'` mengatur label di takarir, `warnaNama` warnanya.
Supaya mudah dikenali: tiap tokoh satu warna baju yang tidak dipakai tokoh lain, dan satu ciri di kepala (topi, rambut, atau jenggot). `peran: 'KURIR PAKET'` tampil di bawah namanya saat pertama kali bicara; warga tetap sudah punya.

## Set
```js
export const set = {
  dermaga: {suasana: 'malam', ambien: 'malam+laut', bangun(d) {
    d.air([110, 70], [0, -0.55, -34], '#1f5f86'); d.kotak([0, -0.25, 0.9], [26, 0.25, 4.4], ['papan', '#7a5636']);
    d.kapal([-0.6, -0.5, -5], {warna: '#4a3040'}); d.lampuJalan([-2.3, -0.7], true); d.langitBenda({bulan: [8, 21, -70], awan: 3});
    d.gerak((t) => { d.benda.kapal.position.y = -0.5 + Math.sin(t) * 0.1; }); }},
};
```
- `suasana`: pagi, siang, sore, **senja** (jingga keemasan), **magrib** (ungu merah muda, lampu mulai menyala), malam, **subuh** (biru dingin), mendung, badai, lampu (dalam ruang malam), ruang (dalam ruang siang), gua, laut, bawahlaut, antariksa, gurun, hutan, kutub, mars, tubuh, lahar. Ganti suasana adalah cara tercepat memberi tahu waktu sudah berjalan. Bisa diganti per bidikan.
- **Titik sorot:** perabot dan hiasan tempat siap pakai bisa langsung jadi sasaran kamera tanpa diberi nama: `ke: 'ranjangTidur'`, `'lemari'`, `'jendela'`, `'pintu'`, `'kompor'`, `'kulkas'`, `'meteran'`, `'kalender'`, `'rak'`; yang kedua `'lemari2'`. Salah nama dijawab mesin dengan daftar yang ada.
- `kejadian: [['letus', '+0.2']]` di bidikan: letus, tsunami, gempa, hujan, badai, kebakaran, ledak, sorakSorai, lariPanik, daunGugur, burung, lampuMati, waktuBerlalu, dan lainnya (`node alat/sutradara.mjs --pilihan`).
- `ambien` (suara latar, gabungkan dengan +): hujan, angin, laut, malam, pagi, pasar, kota, ruang, api, gua, dengung, kereta.
- Bahan = `[pola, warna]`. Pola: polos, plester, bata, papan, batujalan, aspal, tanah, rumput, ubin, catur, genteng, seng, logam, anyam, batu, kain, garis2, salju, pasir, langit2, kayu, parket, candi, batualam, marmer, tegel, karat, pelat, beton, bambu, jerami, es, lava, kerikil, permadani, hutan, bulan, daging, bulu, sisik, goni, batiklatar, keramik, lempeng, cat.

**Tempat siap pakai** (mulai dari sini, lihat `katalog-tempat-*.jpg`): 72 tempat yang sudah terisi, dari gang sampai permukaan Mars. Daftarnya di `genre.md`, pilihannya di `node alat/cari.mjs --semua`. Tiga cara memanggil: `set: {stasiun: 'stasiunKolonial'}`; `{tempat: 'stasiunKolonial', opsi: {nama: 'SEMARANG'}, suasana: 'sore', bangun(d) { … tambahan }}` (suasana dan suara latarnya ikut); atau `d.tempat('nama', {opsi})` di dalam `bangun`. Panggung kosongnya x -2 sampai 2, z -0,8 sampai 1,2. Lihat dulu sebelum dipakai: `node alat/tempat.mjs kotaTua --suasana senja`. Yang untuk drama sehari-hari:
| Nama | Opsi | Nama | Opsi |
|---|---|---|---|
| `kontrakan` | nama, warna, pintu, mulai, lampu: [nomor yang menyala], meter: [nomor kamar yang dindingnya dikosongkan untuk `meteran()`], jemuran (benda `pintu5`…`pintu9`, `meteran`) | `gang` | nama, warna, got, jemuran |
| `posRonda` | nama, rt (benda `kentongan`) | `warung` | nama, warna |
| `kantin` | nama, menu | `kelas` | tulisan, jamPukul |
| `kantor` | layar, warna, malam | `ruangTamu` | warna, sofa, tv |
| `dapur` | warna | `kamar` | warna, selimut, poster |
| `jalanTol` | mobil (benda `marka`, `mobilJauh0`…) | `kabinPesawat` | kursi, luar |
| `rumahSakit` | nama | `sawah` | gubuk |
| `sekolahLuar` | nama | `ruangUji` | warna, garis, penggaris |
Suasana dalam ruang: `ruang` (siang) atau `lampu` (malam). Ganti warna dan nama tiap cerita supaya tidak terlihat sama.

**Rekuisit misteri** (`import {meteran, struk, senter, sabun, tv, tembok, meteranAir, retakLantai, lubangLantai, busa} from './mesin/rekuisit.js'`): `meteran(d, p, s)` layar token yang isinya bisa diganti lewat `s.teks`, `s.merah`, `s.kedip`; `tv(d, p, s)`; `tembok(d)` dua kamar bersebelahan dalam satu gambar; `meteranAir(d, p, s)` jarumnya berputar menurut `s.jalan`; `retakLantai(d, p, s)` retak yang memanjang (`s.maju` 0 sampai 1) dengan garis kapur bertanggal (`s.garis: [[0.5, '4/1']]`); `lubangLantai(d, p, s)` lantai ambles (`s.buka`); `pegang: struk()`, `senter`, `sabun`; `hiasKepala: busa` pada tokoh untuk busa sampo. Tambah rekuisit baru di berkas itu supaya episode berikutnya tinggal memakai.

**Alat bukti dan peragaan** (inilah yang membuat drama dan ilmunya terbaca):
- `d.catatan(p,[w,h],{judul, baris: ['teks', ['kiri','kanan']], centang, coret, merah, cap})`: buku utang, bon, surat, daftar tersangka. `coret: [0]` mencoret baris pertama. Ambil close-up dengan `ukuran: 'detail'`.
- `d.grafik(p,[w,h],{judul, isi: [['Kipas',45],['Magic com',350,'#d8433c']], satuan, maks})`: batang yang dibandingkan.
- `d.irisan(p,w,[[tebal,bahan,'TULISAN'], …])`: tampak samping tanah, jalan, pipa, dinding. `p` adalah tepi **atas**. Tulisan lapisan terbawah bisa tertutup takarir, jadi naikkan atau kosongkan.
- `d.kabut(p,[w,h,t],{warna, kuat, n, nama})`: gas, asap, uap, atau genangan tembus pandang. Naikkan isinya lewat `gerak(u, b) { b.gas.scale.y = Math.min(1, u / 3); }`.
- Kejadian di lantai (gas, air, kabel): pakai `letak: 0.3, tinggiBingkai: 3.5` supaya kaki dan lantainya terlihat di atas takarir.
- Bukti yang berubah (baris dicoret, angka naik): buat dua `grup` bernama, lalu tukar `visible` di `gerak` tepat saat kata kuncinya.
- `ruangUji` + `WARGA.boneka`: peragaan "jadi gini". Urutan yang enak: boneka melakukan cara salah → akibat → cara benar, 2 sampai 3 bidikan.

**Dasar:** `kotak(p,[w,h,t],bahan)`, `silinder(p,r,h,bahan,{r2})`, `bola(p,r,bahan)`, `prisma`, `bidang`, `pipa(titik,r,bahan)`, `papan(p,[w,h],{teks,warna,tulisan})`, `grup(p,(d)=>{…},{nama,hidup:true})`, `gerak((t)=>{…})`. Benda yang akan digerakkan harus dalam `grup` dengan `nama` dan `hidup: true`, lalu diakses lewat `d.benda.nama`. `p` adalah titik tengah alas.
**Tanah dan alam:** `lantai(pola,warna,[w,t],[x,y,z])`, `lantaiBasah(0.5)` (pantulan hujan), `air([w,t],[x,y,z],warna,gelombang)`, `bukit([warna],z,tinggi)`, `gunung([x,y,z],[w,h],warna,salju)`, `pohon(p,{jenis: rindang|kelapa|cemara|kering|pisang|sakura, tinggi, warna, buah})`, `rumputan(n,[w,t],[x,y,z])`, `batuBesar(p,s)`, `langitBenda({bulan,matahari,awan})`.
**Cuaca dan partikel:** `hujan(n)`, `salju(n)`, `debu(n)`, `kunang(n)`, `bara(n)`, `bintang(n)`, `butir({…})`.
**Cahaya:** `lampuTitik(p,warna,kuat,jauh)`, `sorot(p,{tinggi,lebar,kuat})` (berkas cahaya berdebu), `lampuJalan([x,z],nyala)`, `lampuGantung(p)`, `jendela(p,[w,h],nyala)`, `apiUnggun(p)`, `api(p,s)`.
**Bangunan:** `bangunan([x,z],{w,h,t,dinding:[pola,warna],atap: datar|genteng|seng|benteng|pagoda,toko,papan})`, `deret({tema: kampung|kota|tua|jepang|istana, z: -10})`, `ruangan({w,h,t,dinding,lantai,jendela:[[x,y,w,h]]})`, `tiang([x,z],h)`, `pagar`, `kabel`.
**Perabot dan barang:** `meja, kursi, ranjang, rak, tong, karung(p,s,warna,isi), petiKayu(p,s), lapak([x,z],{teks,isi: sayur|buah|ikan|telur|beras|rempah})`.
**Benda 3D rinci (`genre.md`, `benda3d.md`, `katalog-benda3d-*.jpg`):** `model('lokomotif', p, {nama, rot, skala, …pilihan})` untuk 210 lebih benda: kendaraan, kapal, bangunan, hewan, alat ilmu, organ tubuh, perabot. Roda, pintu, lampu, asap, dan isinya bergerak lewat `bagian` di bidikan. Hiasan diam: `hias('pohon', p, {rot, skala, …})`, lebih ringan. Kendaraan, kapal, dan hewan menghadap +x; bangunan, perabot, dan alat menghadap kamera.
**Kendaraan cepat panggil:** `motor`, `mobil(p, {jenis: 'truk'})`, `gerobak(p, {teks: 'BAKSO'})`, `rel(z, panjang)` lalu `kereta([x, 0.33, z], {gerbong: 2, warna, barang})` (bagian `keretaLok.asap`, `keretaLok.lampu`, `keretaGerbong1…`), `kapal(p, {jenis: 'voc'|'pinisi'})`; semuanya memakai model rinci. Beri `nama` untuk digerakkan.
**Orang latar:** `kerumunan(n,[x0,x1,z0,z1],{tema,pose,muka,hadap,tetap})`. 48 tema (`genre.md`, `katalog-figuran.jpg`): kampung, kota, sekolah, medis, kolonial, pribumi, pejuang, keraton, mesir, romawi, purba, ilmuwan, dan seterusnya. Boleh juga daftar pemeran: `tema: ['kuli', 'meneer']`. Taruh di belakang atau di samping tokoh utama, jangan di depannya.
**Benda datar bertinta:** `kartu('guci',p,{skala})`; 139 barang di `katalog-benda-genggam.jpg` dan hewan di `katalog-hewan.jpg`.
**Peta:** `peta(p,[w,h],{pusat:[bujur,lintang],lebar: derajat,titik:{TERNATE:[127.33,0.8]}})`, lalu di bidikan `peta: {titik: [['TERNATE','+0.2']], rute: [{dari,ke,di,lama}]}` dan kamera `ke: 'peta:TERNATE'` atau titik tengah papan. Garis pantai Asia Tenggara otomatis lebih rinci bila `lebar` 52 atau kurang.

**Resep set kaya:** lantai bertekstur + latar jauh (bukit, gunung, deret) + 2 sampai 4 benda sedang di kiri kanan + sesuatu yang bergerak sendiri (air, api, kunang, hujan, kapal) + satu sumber cahaya khas. Set yang hanya lantai dan langit terlihat murahan. Hindari dua benda bersebelahan berwarna sama.

## Bidikan
```js
export const bidikan = [
  {di: 's9:satu', set: 'lereng', masuk: 'terbang',
   kamera: {ukuran: 'penuh', ke: ['tukang', 'kakek'], gerak: 'dorong'},
   main: [{siapa: 'tukang', di: [-0.5, 0.4], pegang: 'kapak', muka: 'bingung', akting: [['+0.3', {pose: 'garuk', pegang: null}], ['+1.2', {ke: [-1.5, 0.4], lama: 1}]]},
          {siapa: 'kakek', di: [1.2, -1.2], hadap: -1, pose: 'tutupMulut', muka: 'takut'}],
   teks: [{jenis: 'tanda', isi: '?', pada: 'tukang', di: '+0.2', lama: 1}],
   bunyi: [['+0.1', 'tegang', 0.8]], guncang: [['+0.5', 1]]},
];
```
**Waktu** (`di`, akting, teks, bunyi): `'s3'` awal kalimat, `'s3.b'` akhirnya, `'s3:kata'` saat kata itu diucapkan, `'s3:kata#2'` kemunculan kedua, `'+0.4'` sejak awal bidikan, `'akhir'`, semuanya boleh ditambah `+0.3` atau `-0.2`. Ikat ke kata, bukan ke angka detik, supaya tetap pas kalau suaranya diganti.

**masuk** (cara bidikan ini menggantikan yang sebelumnya):
| Jenis | Kapan |
|---|---|
| `potong` | tempat yang sama, ganti orang atau ukuran. Lebih dari separuh bidikan; di video acuan pun potong biasa yang terbanyak |
| `terbang` | kamera meluncur ke sudut lain, hanya di set yang sama |
| `lewat` | tiang buram melintas di depan lensa dan menyembunyikan potongan: **pindah ruangan atau jam** |
| `usap` | tepi gambar tersapu halus: pindah tempat yang sejajar, "sementara itu" |
| `larut` | gambar lama memudar: waktu berjalan, atau benda yang sama di dua tempat |
| `tembus` | kamera maju menembus benda ke ruang di dalamnya: lantai ke tanah, dinding ke kabel, layar ke isinya. Dipakai untuk **masuk ke ilmunya** |
| `lingkar` | bulatan membuka dari satu titik (`titikMasuk: 'bayu'`): kejutan lucu, ingatan |
| `sapu`, `zoom` | pindah kilat, dan hantaman atau teriakan |
| `putih`, `hitam` | ingatan dan babak baru, paling banyak dua kali per video |
Penghalus: `lamaMasuk` (detik), `arahMasuk: 'kiri'|'kanan'|'atas'|'bawah'`. Sasaran sehat: 5 sampai 25% bidikan, pada pindah waktu terpenting dan saat masuk ke ilmunya. Di 11 dari 13 akun acuan video yang disambung potong biasa lebih ramai; kesan mulus datang dari kamera yang bergerak halus **di dalam** bidikan. Jangan memakai dua jenis berbeda berturut-turut tanpa alasan.

**kamera.ukuran:** lanskap, jauh, penuh (kepala sampai kaki), sedang, dekat, muka, detail, dan **`pas`**: `{ukuran: 'pas', ke: 'lokomotif'}` menghitung sendiri jarak kamera supaya seluruh benda, papan, atau orang yang disebut di `ke` masuk layar di atas takarir. Pakai untuk memperkenalkan benda besar dan untuk papan `grafik` atau `catatan` (beri `nama`). Benda panjang otomatis dilihat agak serong; `tetap: true` mempertahankan `sudut`mu, `longgar: 1.3` memberi ruang lebih. `gerak`: dorong, mundur, orbit, geser, naik, turun, ikut (mengikuti orang berjalan), diam. Penghalus: `sudut` (derajat ke samping), `pandang` (derajat dari atas), `letak` (tinggi wajah di layar, 0 atas), `geser: [x,y]`, `tinggiBingkai` (meter), `kuat`, `miring`, `goyang`.
Dua tokoh tampak berdua: `ke: ['a','b']`, jarak keduanya paling jauh 2 m untuk ukuran penuh, karena layar tegak itu sempit. Orang yang berjalan diikuti kamera dengan sendirinya bila dia ada di `ke`.

**kamera.jalur: satu bidikan, beberapa sasaran, tanpa potongan.** Inilah yang membuat video terasa mulus sekaligus mengarahkan mata:
```js
kamera: {ukuran: 'detail', ke: 'meterAir', sudut: 12,
         jalur: [['s19:jarumnya', {ukuran: 'penuh', ke: 'ratmi', sudut: -10, lama: 0.9}],
                 ['s19.b', {ukuran: 'dekat'}]]}
```
Waktu = saat kamera **tiba**; `lama` = lama perjalanannya (tanpa itu kamera melaju terus). Yang tidak disebut tetap seperti titik sebelumnya. Ikat kedatangannya ke kata yang membicarakan sasarannya.

**kamera.resep** (jalur siap pakai; `tiba` mengatur kapan sampai):
| Resep | Gerak | Untuk |
|---|---|---|
| `ungkap` (`dari`, `ke`) | dari benda, mundur sampai orangnya kelihatan | bukti lalu reaksi |
| `mendarat` | turun dari langit ke kejadian | pembuka, tempat baru |
| `hampiri` | dari jauh dan tinggi ke muka | menemukan orang sendirian |
| `susur` (`lewat: [a, b, c]`, `tiba: ['s5:b', 's5:c']`) | menyusur beberapa muka atau benda | deretan tersangka, saksi, orang yang diam |
| `keliling` | mengitari dua orang yang berhadapan | adu mulut, tawar-menawar |
| `intip` | muncul dari balik sesuatu | mengikuti, mengintai |
| `jatuh` (`dari`, `ke`) | turun cepat mengikuti benda jatuh | tetes, barang pecah, melihat ke lantai |
| `tinggal` | naik menjauh, orangnya mengecil | kalah, sepi, penutup |
Video di atas 40 detik wajib punya paling sedikit satu, sebaiknya tiga sampai delapan. Ganti-ganti; jangan memakai resep yang sama tiga kali.

**depan:** benda buram di depan lensa supaya ruangnya terasa dalam: `daun`, `kusen`, `tiang`, `kain`, `pagar`, `orang` (`depan: ['daun', {jenis: 'orang', sisi: 'kanan'}]`). Bidikan jauh mendapat satu otomatis; `depan: []` mematikannya. Bisa dipasang di set sebagai bawaan.

**Kamera pengintai:** `rekaman: {nama: 'TERAS', jam: '21.10.04', tanggal: '28-01-2027', cepat: 1}` pada bidikan membuatnya hitam putih, dilihat dari atas, bergaris, dengan REC dan jam berjalan (`cepat: 60` untuk waktu dipercepat). Hanya bila di ceritanya memang ada kamera.

**nada: satu perasaan, satu warna.** `nada: 'tegang'` mewarnai bidikan itu: `hangat`, `dingin`, `tegang`, `sepi`, `marah`, `lega`, `konyol`. `nadaDi: 's28:nungguin'` membuatnya bergeser pelan mulai kata itu, tepat saat artinya berubah. Dua sampai empat adegan per video; kalau semuanya diwarnai, tidak ada yang terasa. Bidikan berurutan di saat yang sama memakai nada yang sama.

**bingkai: melihat dari mata orang.** `bingkai: 'celah'` (pintu sedikit terbuka), `'lubang'` (lubang kunci), `'teropong'`. Hanya bila di ceritanya memang ada yang mengintip; sasarannya di tengah layar, paling banyak tiga per video.

**lihat:** `lihat: 'meterAir'` atau titik `[x, y, z]` membuat mata dan kepala menuju ke sana; `lihat: null` kembali biasa. Pendengar otomatis menoleh ke orang yang sedang berbicara, jadi `hadap` cukup diisi kalau mau berbeda.

**main:** `pose` dan `muka` dari `katalog-pose.jpg` dan `katalog-muka.jpg`; `hadap` 1 kanan, -1 kiri; `tengok` -0,9 sampai 0,9 (0 menatap kamera); `pegang` dari `katalog-benda-genggam.jpg`; `ke` + `lama` untuk berjalan (otomatis lari bila cepat); `ikut: 'kapal'` untuk menempel di benda bergerak. Tokoh yang `tokoh`-nya sedang bicara di naskah mulutnya bergerak sendiri; `bicara: true` memaksa.
Tokoh berkumis: `senyum` tertutup kumis dan terlihat murung, pakai `tertawa`.
**Reaksi siap pakai** (mata, jeda, alis, lalu badan, sudah berurutan): `akting: [['s21:mana', {reaksi: 'sadar'}]]`. Pilihan: `sadar`, `ketahuan`, `telan` (menelan ludah), `luluh`, `malu`, `curiga`, `tersinggung`, `lega`, `menahanTawa`, `pucat`. Beri bidikannya 1 detik atau lebih sesudah kata pemicunya. Paling sedikit tiga per video pada orang yang **mendengar**.
Muka campuran: `cemas`, `tahu`, `gengsi`, `perih`, `hangat`, `tahan`, `pucat`, `menahanTawa`, `berkaca`. Mulut orang yang bicara mengikuti huruf di naskah dengan sendirinya. Tangan berjari: `jari: 'buka'|'santai'|'kepal'` di pose buatan sendiri. Tokoh baru: `mata: '#5a3a1e'` (warna mata), `bulu: 1` (bulu mata).
Reaksi buatan sendiri: ubah `tengok` dulu, 0,2 dtk kemudian baru `muka` dan `pose`.

**teks:** `besar` (judul pendek atas, pakai \n), `pil` (keterangan tempat atau waktu; warna biru, merah, hijau, ungu, kuning, jingga, putih), `angka` ({dari, ke, awalan, akhiran, tahun: true untuk tahun}), `bunyi` ('BRUK!' dengan ledakan), `tanda` ('?', '!', 'Zzz' di atas kepala, pakai `pada`), `label` (panah ke benda, pakai `pada`), `cap` (keterangan pojok: TAMPAK SAMPING, KEMARIN, PERAGAAN), `chat` (pemberitahuan HP: `isi`, `dari`, `ikon`, `warna`), `panah` (arah gaya: `dari`, `ke`, `isi`, `warna`), `lingkar` (menandai petunjuk: `pada`, `besar`), `akhir` (kartu penutup, `ket` baris kecil), `kenalan` (kartu nama dan peran: `{jenis: 'kenalan', pada: 'tiwi', di: '+0.2', lama: 1.8}`; isinya diambil dari tokohnya), `hp` (layar HP dengan `isi` judul, angka naik `dari` `ke` `ket`, dan `komentar: […]`; letak `x`, `y`, `lebar`), `komentar` (gelembung komentar melayang: `isi: […]`, `jarak`, `besar`). Semua teks otomatis dipecah barisnya dan tidak bisa keluar layar.
**Papan belajar** (kartu gelap di atas layar; kamera otomatis menurunkan tokohnya): `{jenis: 'linimasa', judul, isi: [['1864', 'Rel pertama dibangun'], ['1867', 'Kereta mulai jalan']], sorot: 1}`, `{jenis: 'banding', judul, isi: [['Cikar', 4], ['Kereta uap', 30]], satuan: ' km'}`, `{jenis: 'langkah', judul, isi: ['Air mendidih', 'Uap mendorong piston']}`. Barisnya muncul satu per satu: `jarak: 0.45` detik, atau ikat ke kata dengan `saat: ['s9:mendidih', 's9:mendorong']`. Paling banyak lima baris pendek, dua papan per video; tokoh atau bendanya tetap terlihat di bawahnya.
Paling banyak satu teks besar per bidikan; takarir yang isinya sama dengan teks besar otomatis disembunyikan.

**bunyi** `[waktu, jenis, keras]`: wus wusLembut buk boom pop klik ting salah hitung koin koinBanyak langkah ketuk pintu krak pecah logam palu pedang gong lonceng petir kilat ledak cebur tetes kertas sret jantung detak peluit klakson peluitKereta mesin tembak cambuk tepuk riuh kilau tegang jatuh lompat kuda ayam. Perpindahan, langkah kaki, dan kemunculan teks sudah berbunyi sendiri. Rekaman sungguhan di `audio/sfx/<jenis>.mp3` otomatis dipakai menggantikan yang bawaan.

**Lainnya:** `petir: ['+0.5']`, `kilasBalik: true` (hitam putih), `terang: 1.3`, `takarir: false`, `suasana`, `figuran: {di, pose, muka}` (kerumunan bereaksi serempak), `gerak(u, benda, d, t, lama, w)` untuk gerak khusus: u = detik sejak bidikan mulai, lama = panjang bidikan, `w('s3:kata')` = detik sejak awal bidikan sampai kata itu diucapkan (ikat kejadian ke kata dengan ini). Contoh: `gerak(u, b) { b.mobil.position.x = 9 - Math.min(1, u / 2) * 7; }` atau `b.piring.visible = u > 1`. Tiap bidikan mulai dari keadaan awal set, jadi benda yang sudah dipindahkan di bidikan sebelumnya harus dipindahkan lagi.

## Supaya render ulang hemat
Yang dirender ulang hanya bidikan yang isinya berubah, tetangganya, dan bidikan yang memakai set yang berubah. Supaya itu jalan: tiap set ditulis di barisnya sendiri dengan indentasi dua spasi di dalam `export const set = {`, ditutup `};` di awal baris. Mengubah tokoh, suara, atau pembantu di luar blok set tetap mengulang semuanya, jadi bereskan itu dulu. `node alat/render.mjs --hitung` menyebut bidikan mana yang akan dirender tanpa merendernya.

## Yang pernah salah
- Kereta, kapal, dan bangunan dirakit dari tabung dan kotak padahal modelnya sudah ada; papan grafik di ruang kosong yang terpotong layar; cerita tahun 1867 yang latarnya kontrakan. `cek.mjs` sekarang menolak ketiganya.
- Benda di tangan digambar terlalu besar (gelas sebesar kepala). Gelas sekitar 20, HP 15, kunci 30 satuan; 100 = 1 meter.
- Dinding dan lantai sewarna membuat gambar kusam. Bedakan terang dinding dan lantainya, dan naikkan `cahaya: {paparan: 1.2}` untuk siang hari.
- `hujan(n)` bisa lewat tepat di depan lensa, dan `kabut` terlihat seperti tirai bila dipakai sebagai asap; asap digambar sebagai `kartu` gumpalan.
- Dua tokoh berjarak kurang dari 0,9 m saling menutupi kepala.
- Benda yang dipegang lengan belakang tersembunyi di balik kepala; buat pose dengan `A` yang terulur ke depan.

## Supaya tidak monoton
**Jangan membariskan orang menghadap kamera.** Itu kelemahan terbesar video-video awal skill ini dibanding acuan. `cek.mjs` menolak kalau lebih dari 40% bidikan berisi orang berjajar dari depan atau kurang dari 15% memperlihatkan benda, dan menyarankan paling sedikit 20% bersudut. Pilihan per bidikan:
| Yang diceritakan | Bidikan |
|---|---|
| Petunjuk, angka, bukti | `ukuran: 'detail'` ke bendanya, `main: []` |
| Dituduh, ditagih | belakang bahu: yang dituduh `pose: 'belakang'` di depan kamera (z sekitar 1,3, geser 0,6 m dari garis pandang), wajah penuduh terlihat |
| Sendirian, kalah | `jauh`, `pandang: 24`, orangnya kecil di ruangan kosong |
| Berkuasa | `pandang: -14`, dari bawah |
| Mengintip, mengikuti | `sudut: 24` ke atas, sebagian tertutup, atau kaki saja |
| Menyimpulkan | `muka`, `gerak: 'dorong'`, mata bergeser dulu baru menatap kamera |
| Mencoret tersangka | `catatan` dengan `coret`, garisnya muncul tepat di kata "coret" |
| Kehilangan, sepi | tempat kosong tanpa orang, dua detik |
| Dua orang akhirnya akur | dari belakang, duduk bersebelahan, `pose` dengan `balik: 1` |
**Aturan ceritanya dipasang di latar sejak bidikan pertama.** Kalau buktinya warna, nomor, atau tanggal, tulis besar di papan, kartu, atau kertas yang sudah tampak sebelum dibahas, supaya penonton bisa menemukannya sendiri. Bukti muncul utuh satu layar paling sedikit 1,5 detik (layar HP, nota berjajar, foto lama bertanggal). Cara yang sudah dicoba dan gagal diperlihatkan sebagai kilas singkat, satu detik per cara.

Paling sedikit empat tempat untuk cerita 75 detik ke atas, dan warna tiap tempat jelas berbeda.
- Ganti ukuran tiap bidikan; jangan tiga kali berturut-turut sama.
- Tiap bidikan ada satu kejadian: orang bergerak, benda jatuh, muka berubah, atau teks muncul.
- Kalimat lebih dari 3,5 dtk dipecah jadi dua sudut, atau satu bidikan dengan `kamera.jalur` ke dua sasaran. Satu sudut diam paling lama 5 dtk, berjalur paling lama 9.
- Dalam satu video pakai minimal: satu peta atau benda close-up, satu muka penuh layar, satu adegan jauh, satu gerak besar (jatuh, tabrakan, lari).
- Dialog dua orang: dari samping berdua, lalu dekat ke yang bicara, lalu dekat ke **yang mendengar**. Muka orang yang dimarahi lebih lucu daripada yang marah.
- Petunjuk ditanam terlihat di latar sejak awal, tanpa ditunjuk; ditandai `lingkar` baru saat terbongkar.
- Pencerita "gue" tampil di dalam adegannya sendiri dan bereaksi; mulutnya diam saat kalimat `batin`.
- Jangan mengulang set, kostum, dan urutan kamera dari video sebelumnya.

**Yang dikerjakan acuan dan sering terlewat:**
- Bukti penuh layar (`detail`) tiap kali benda itu disebut pertama kali.
- Satu orang kecil di tempat luas (`jauh`, `pandang: 25`, resep `tinggal`) tepat sesudah ia ditinggal atau kalah. Jangan diisi teks.
- Empat tempat atau lebih untuk cerita 90 detik ke atas, atau satu tempat yang jelas berubah: malam, hujan, kosong, ramai.
- Ilmunya diperagakan **di tempat kejadian**, dengan benda yang ada di situ. Ruang peraga kosong memutus cerita.
- Sesudah belokan, tahan satu muka 0,8 sampai 1,5 detik tanpa kalimat baru (`"jeda"` di naskah).

## Sepuluh detik pertama
Di akun user separuh penonton pergi sebelum detik 10, jadi bagian ini dikerjakan paling lama. Pemeriksa meminta paling sedikit **6 perubahan** (potongan, kedatangan kamera, teks, kejadian), **3 ukuran bidikan**, dan **satu sudut** dari samping, atas, atau bawah. Susunan yang terbukti enak:
1. Perbuatan anehnya, sedang terjadi (`mendarat` atau `ungkap`, 2 dtk).
2. Akibatnya pada orang yang dirugikan, muka penuh, teriakan (`zoom`).
3. Jawaban datar pelakunya, dari bawah.
4. Berdua dalam satu bingkai + teks besar berisi angkanya.
Jangan membuka dengan orang berdiri bicara: perlihatkan perbuatannya dulu.

## Supaya alurnya terbaca tanpa suara
- Tiap belokan di `"belok"` punya **satu gambar sendiri** yang belum pernah muncul: benda, tempat, atau muka.
- Tempat baru selalu dibuka dengan bidikan yang memperlihatkan ruangnya, paling sedikit satu detik.
- Teks layar menyebut **angka atau nama**, bukan mengulang kalimat. Pindah waktu: `pil` ("BESOKNYA", "JUMAT, 18.05").
- Benda bukti muncul tiga kali: sekilas, dibahas, terbukti. Posisinya sama supaya dikenali.
- Ilmunya diperagakan di tempat kejadiannya (`tembus` ke bawah lantai), lalu kembali ke muka orang yang mendengar.
- Uji: tonton lembar gambarnya tanpa membaca takarir. Kalau belum ketahuan siapa melakukan apa kepada siapa, tambah satu bidikan.

## Ukuran editannya
Sesudah render, `qc.py` membandingkan videomu dengan 276 video acuan (`scripts/ukur_editan.py`): potongan per 10 detik (teratas 3,3), gerak gambar (4,0 sampai 5,4), dan gambar yang diam (2%). Sasarannya: **tiga potongan keras tiap 10 detik**, kamera tetap hidup di dalamnya, tidak ada gambar yang membeku. Gerak yang lebih banyak dari acuan tidak terbukti menambah penonton; kalau gambarnya sudah bergerak 7 ke atas, tenangkan bidikan tempat orang berpikir.
