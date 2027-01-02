# Transisi mulus: estafet antar-aset (hanya kalau diminta)

**Bukan gaya baku.** User sudah mencoba gaya ini sebagai baku (1.10.0) lalu meminta kembali ke gaya `patokan.md`. Pakai berkas ini hanya kalau user meminta transisi estafet, menyambung, atau sangat mulus di video itu. Kalau tidak diminta, abaikan seluruhnya: permintaan "lebih halus" atau "lebih modern" saja sudah dijawab `Rangkai` dan mesin gerak bawaan.

Hasil bedah frame demi frame video referensi kiriman user (24,7 dtk, 2026-12-29), gaya transisi yang ia minta dipakai. Terukur dengan `scripts/irama.py --estafet`: **0 potongan keras, 13 perpindahan menyambung, tidak pernah diam**. Komponen: `./mulus`. Isi: [Kenapa mulus](#kenapa-terasa-mulus) · [Pilih estafet](#pilih-estafet) · [Komponen](#komponen) · [Contoh](#contoh) · [Kesalahan](#kesalahan-yang-membuatnya-kasar) · [Periksa](#periksa)

## Kenapa terasa mulus

1. **Tidak ada adegan yang "diganti". Benda di adegan lama menjadi adegan baru.** Kartu kertas mendekat sampai kertasnya jadi latar; kertas itu berbalik, mengecil, dan masuk ke kotak chat; klip video mengecil jadi kartu, kartu jadi satu dari puluhan petak, salah satu petak berisi pembicaranya. Mata selalu punya satu benda untuk diikuti.
2. **Pergi dan datang saling menimpa 0,1-0,3 dtk.** Huruf pertama kata baru sudah masuk selagi kata lama masih terbang keluar. Tidak ada layar kosong di antaranya.
3. **Kabur gerak sungguhan per benda.** Yang melesat kabur searah geraknya (rana 0,02 dtk, seperti film 24 fps), yang diam tetap tajam. Ini pembeda terbesar dengan animasi biasa.
4. **Zoom lewat kedalaman.** Lebar kartu yang mendekat terukur 50, 60, 80, 110, 160, 330 px dalam 0,45 dtk: yang rata adalah 1/lebar, seperti kamera 3D yang maju dengan laju tetap. `dalam(a, b, k)` menghitungnya.
5. **Pergi makin cepat, datang makin pelan.** Tidak ada yang memudar di tempat; semua keluar lewat tepi. Pertukaran terjadi saat gerak tercepat.
6. **Bergelombang.** Huruf dan kartu berselisih 0,02-0,045 dtk, dan posisi, putaran, serta ukuran tidak selesai bersamaan.
7. **Orangnya tidak ikut terpotong.** Latar di belakang pembicara berganti sementara ia terus bicara di depan; kartu lewat di depan dan di belakang badannya.
8. **Selalu ada gerak kecil** saat dibaca: melayang, orbit, isi foto yang bergeser.

| Gerak | Waktu |
|---|---|
| Kartu -> layar penuh | 0,5 dtk, ditutup 1-2 frame setelah penuh |
| Layar penuh -> kartu (berbalik 180) | 0,45-0,55 dtk, 70 % jalan habis di 0,2 dtk pertama |
| Kartu -> kisi | 0,7 dtk; kisi -> wajah 0,6-0,75 dtk, mendarat halus |
| Latar piksel di belakang orang | 0,35-0,45 dtk, dari satu sudut |
| Sapuan kamera ke samping (`Dorong`) | 0,38 dtk |
| Huruf datang / pergi | 0,42 / 0,3 dtk, selisih 0,028 / 0,02 dtk |
| Kartu orbit terlempar | 0,42 dtk |

## Pilih estafet

Sebelum menulis `Main.tsx`, buat tabel satu baris per sambungan: **adegan lama -> benda penyambung -> jadi apa di adegan baru -> komponen**. Benda penyambung diambil dari isi videonya, bukan bentuk kosong.

| Sambungan | Benda penyambung | Komponen |
|---|---|---|
| Pembicara -> kolase, meja, dokumen | kartu, foto, atau kertas di dekatnya membesar jadi latar | `Estafet` ke `PENUH` |
| Kolase atau foto penuh -> adegan lain | latarnya mengecil jadi kartu, polaroid, layar HP | `Estafet` dari `PENUH`, `putar={180}` kalau isinya berganti |
| Kata di label -> bidang warna | labelnya melebar menjadi latar, katanya tetap di tempat lalu pergi | `Estafet` berisi warna, `Huruf` di atasnya |
| Satu contoh -> banyak -> pembicara | foto jadi petak kisi, kamera menukik ke petak wajah | `Kisi` |
| Pembicara tetap, suasana ganti | latar tumbuh di belakangnya | `Piksel` di `behind` |
| Pembicara menyebut banyak hal | kartu mengitarinya, lalu terlempar | `Orbit` belakang + depan |
| Topik baru, tidak ada benda yang cocok | kamera menyapu ke samping, dua adegan di satu bidang | `Dorong` |
| Kata ke kata di tempat sama | huruf lama terbang, huruf baru datang | dua `Huruf` yang bertindihan |

Variasikan: jangan memakai komponen yang sama dua kali berurutan, kecuali rantai yang disengaja (besar -> kecil -> besar). `Leak`, `Blok`, `Raster`, `Batang` tetap boleh sebagai bumbu, tetapi bukan pengganti estafet. Potong bersih hanya untuk membuang jeda pada orang yang sama. Untuk kisah duka atau curhat pelan, pakai 1-3 estafet yang panjangnya 1,3x saja; jangan orbit dan piksel.

## Komponen

`import {...} from './mulus'`

- `<Estafet at len? a? b? dari={Kotak} ke={Kotak} isi isi2? putar? lengkung? pindah? kurva? ukur? ukur2?>`; `Kotak = {x, y, w, h, r?, bulat?}`, x dan y titik tengah; `PENUH` = seluruh kanvas. `a`, `b` = kapan terlihat, jadi ia bisa menunggu sebagai kartu sebelum terbang atau tetap tinggal sesudahnya. `isi` dirancang di ukuran kanvas penuh (atau `ukur={[w, h]}`) lalu menutup kotaknya. `isi2` menggantikan di tengah jalan. Tujuan yang bergambar wajah atau foto detail: `kurva={DARAT}`.
- `<Kisi at masuk isi={[...]} awal={Kotak}? tujuan={[kolom, baris]} kecil>` + children = adegan tujuan. Selesai di `masuk + 0.75`. `awal` harus sebanding dengan kanvas (9:16 di video tegak) dan sama dengan kotak kartu sebelumnya.
- `<Piksel at dari={[1, 0.1]} warna seed>` + children = latar baru.
- `<Orbit isi={[...]} at out sisi y rx ry w h laju>` dipasang dua kali dengan nilai sama: `sisi="belakang"` di `behind`, `sisi="depan"` di isi.
- `<Huruf c at out x y z k al dari ke maks>` `dari`: `selang` (baku), `bawah`, `atas`, `kiri`, `kanan`, `tarik` (kata kunci raksasa). `ke` = arah pergi. Kata panjang mengecil sendiri.
- `<Gerak f={(t) => ({x, y, s, sx, sy, r, rx, ry, o})} w h>` benda buatan sendiri dengan kabur otomatis. Banyak benda: `<GerakBanyak benda={[{f, w, h, isi}]}>`, jangan puluhan `Gerak`.
- `Potongan` dan `KartuFoto` (`./foto`) tidak memakai mesin ini. Untuk foto yang harus terlempar dengan kabur gerak, bungkus `<Img>` dengan `Gerak`.

## Contoh

```tsx
const kartu = {x: 760, y: 520, w: 260, h: 462, r: -6, bulat: 26}, kecil = {x: 540, y: 1120, w: 480, h: 853, r: 4, bulat: 40};
const Kertas = () => <AlasKertas />;           // gambar yang SAMA dipakai di kartu, di Estafet, dan sebagai latar
<Ad a={0} b={T('resep') + 0.5}>
  <Bicara a={0} b={T('resep') + 0.5} cam={cam} behind={<><Piksel at={T('beda')}><Panggung a={T('beda')} /></Piksel><Orbit {...o} sisi="belakang" /></>}>
    <Orbit {...o} sisi="depan" /><Huruf c="caranya" at={T('caranya')} out={T('resep') + 0.1} x={540} y={300} z={150} al="c" />
  </Bicara>
  <Estafet a={T('ini')} at={T('resep')} dari={kartu} ke={PENUH} isi={<Kertas />} />
</Ad>
<Ad a={T('resep') + 0.5} b={c.b.at}><Kertas /><Huruf c="resep" at={T('resep') + 0.35} out={c.b.at - 0.1} x={540} y={900} z={300} al="c" dari="tarik" /></Ad>
<Estafet at={c.b.at} b={T('banyak')} dari={PENUH} ke={kecil} isi={<Kertas />} isi2={<Foto />} putar={180} />
<Kisi at={T('banyak')} masuk={T('jadi')} awal={kecil} isi={foto}><AdeganWajah /></Kisi>
```

Contoh utuh yang sudah dirender dan lolos: `references/contoh-mulus.tsx`.

- Kata lama diberi `out` SETELAH kata baru mulai, dan `Huruf` ditulis di luar `Ad` kalau harus menyeberangi sambungan.
- Adegan sesudah `Estafet` ke `PENUH` atau `Kisi` harus menggambar isi yang sama persis pada frame pertamanya. Adegan bergerak: bungkus sekali sebagai komponen dan pakai di dua tempat; geraknya dari `useT()`, bukan dari waktu mulai adegan.
- Bunyi: `whoosh` mulai 0,08 dtk sebelum puncak gerak, `kertas` untuk kertas berbalik, `pop` pelan saat mendarat.
- Bibir tetap sinkron: estafet terjadi di atas ucapan yang berjalan, bukan dengan menghentikan suara.
- Wajah pembicara boleh tertutup benda yang lewat paling lama sekitar 0,3 dtk.

## Kesalahan yang membuatnya kasar

- Mengaburkan diam-diam seluruh layar dengan `blur()`: lembek, bukan cepat. Pakai `Gerak`.
- Menaruh komponen `<X />` yang didefinisikan di dalam komponen lain: gambarnya dimuat ulang tiap frame. Pakai `PerWaktu`.
- Memakai `scale` lurus dari kecil ke besar: awalnya terlalu cepat, akhirnya terasa mengerem.
- Kecepatan puncak lalu berhenti total pada gambar yang detail. Boleh hanya kalau tujuannya bidang polos.
- Semua benda bergerak bersamaan dengan durasi sama.

Lama render terukur di 4 inti tanpa GPU, 1080p: contoh yang padat transisi rata-rata 0,7 dtk per frame, puncak transisi 1-2 dtk per frame, frame tenang 0,2-0,4 dtk. Jadi video yang banyak estafetnya perlu waktu 2-3 kali lebih lama daripada tabel di `manual.md`; beri tahu user. Untuk draf, pakai `--skala 0.5`, dan jangan mengubah `maks` hanya demi cepat: kabur 4 sampel terlihat berbayang.

## Periksa

```bash
python3 $S/scripts/irama.py --estafet      # video jadi; bisa juga untuk mengukur video referensi
```

Lolos kalau potongan keras paling banyak 3 dari 10 perpindahan dan tidak ada bagian diam di atas 0,5 dtk. Lalu lihat sendiri 6-8 frame berurutan (`node still.mjs 3.50 3.55 3.60 ...`) di dua transisi terbesar: bendanya harus bisa diikuti dari frame ke frame.

Masalah khas: gambar meloncat di akhir `Estafet` atau `Kisi` berarti adegan sesudahnya tidak menggambar isi yang sama persis atau tidak mulai tepat di `at + len`. Render sangat lambat berarti terlalu banyak `Gerak`: satukan dengan `GerakBanyak` atau turunkan `maks` ke 8.
