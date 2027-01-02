# Gerak: gulir, pindah adegan, kursor, tombol, 3D

Semua gerak dipasang lewat atribut HTML dan dijalankan `studio.js`. Tidak perlu GSAP, Lenis, atau pustaka lain. Halaman dengan gerak dikurangi, tanpa JavaScript, atau dibuka dengan `?foto` tetap menampilkan semua isi.

## Yang sudah berjalan sendiri

Begitu `studio.js` terpasang, setiap halaman mendapat ini tanpa atribut apa pun:

- **Gulir halus** untuk roda tetikus dan trackpad; tautan `#bagian` meluncur dengan lengkung yang sama. Mematikannya: `<html data-halus="tidak">`.
- **Koreografi tiap `.bagian`**: `h2` naik baris demi baris, kotak di `.bento`, `.kisi`, dan `[data-susun]` menyusul satu per satu, `.foto` tersingkap sambil mengecil. Mengecualikan satu bagian: `data-diam`.
- **Gerak mengejar**: nilai gulir `--p` dihaluskan, jadi adegan tetap mulus walau roda tetikus bergerak patah.

## Yang kamu pilih untuk satu halaman

| Jatah | Isi |
|---|---|
| 1 momen khas | `adegan`, `tempel`, `samping`, `cincin`, `langkah`, `data-ganti="lewat"`, `lensa.js`, atau panggung 3D |
| 3 sambungan antarbagian | `.lembar`, `.selayar`, `.tembus` |
| 1 keluarga tombol | `panah`, `gulung`, `tumpah`, `menyala`, atau polos |
| 1 perilaku kursor | `cincin`, `titik`, `data-label`, `data-intip`, `data-jejak`, atau tanpa |

Momen khasnya satu supaya diingat. Sambungannya tiga supaya halaman terasa mengalir, bukan deretan blok.

## 1. Muncul sekali: `data-a`

| Nilai | Hasil | Untuk |
|---|---|---|
| `baris` | kata naik dari balik garis, baris demi baris | judul pembuka dan 1 atau 2 judul bagian |
| `huruf` | kata naik satu per satu | judul sangat pendek |
| `kata` | kata mengabur lalu tajam bergantian | kalimat pengantar di samping benda |
| `tirai` | foto tersingkap dari bawah sambil mengecil | foto besar |
| `kabur` | kabur ke tajam | panel, kartu aplikasi |
| `susun` | naik sambil membesar sedikit, berurutan bila dipasang dengan `data-grup` | kotak bento, kartu, baris daftar; otomatis di `.bento` dan `[data-susun]` |
| `tenang` | membesar lalu mengendap perlahan | foto pembuka yang sudah terlihat sejak awal |
| `naik`, `skala` | geser naik, membesar | kartu kaca di pembuka |

`data-d=".2"` menunda dalam detik. `data-grup data-jeda="90"` menjalankan anak-anaknya bergantian. `data-hitung` membuat angka berhitung naik sekali.

## 2. Terikat gulir: `data-gulir`

Mesin mengisi `--p` dari 0 ke 1 pada elemen, CSS yang menentukan bentuknya.

| Nilai | Hasil |
|---|---|
| `paralaks` | foto bergerak lebih lambat dari bingkainya |
| `besar` | foto membesar dari kartu menjadi selebar layar |
| `susut` | pembuka mengecil dan membulat saat ditinggalkan |
| `terang` | kata-kata paragraf menyala satu per satu |
| `samping` | `.rel` di dalamnya bergeser menyamping selama digulir; di HP digeser jari |
| `tumpuk` | kartu berikutnya menutup, kartu lama mengecil |
| `tempel` | `.tempel` di dalamnya diam, `--p` berjalan; panjangnya `--panjang:260svh` |
| `adegan` | `.tempel` berisi beberapa adegan selebar layar yang saling menggantikan |
| `melayang`, `putar` | geser dan putar halus untuk benda kecil |

### Adegan berganti

```html
<section data-gulir="adegan" data-transisi="lingkaran" style="--tx:50%;--ty:60%">
  <div class="tempel">
    <article><div class="latar"><img src="satu.webp" alt=""></div><div class="teks bagian"><h2>Pagi</h2></div></article>
    <article><div class="latar"><img src="dua.webp" alt=""></div><div class="teks bagian"><h2>Siang</h2></div></article>
  </div>
</section>
```

`data-transisi`: `lingkaran` (tempat, makanan), `miring` (produk, olahraga), `tirai` (editorial, mode), `bilah` (arsitektur, teknologi), `larut` (spa, musik). Satu jenis untuk satu halaman. Tiga atau empat adegan cukup.

### Satu benda menetap, dunianya berganti

Ini pola yang paling sering muncul di situs pemenang penghargaan. Benda ditaruh di `data-tetap`, jalurnya ditulis sebagai `@keyframes` biasa dan diputar oleh gulir lewat kelas `rekam`.

```html
<style>.benda{width:min(46vw,620px)}.rekam.benda{animation-name:jalur}@keyframes jalur{0%{transform:translateX(22vw) rotate(-8deg)}50%{transform:translateX(-22vw) rotate(6deg) scale(1.1)}100%{transform:none}}</style>
<section data-gulir="adegan" data-transisi="miring"><div class="tempel">
  <article style="background:#b7c1f6"><div class="teks bagian"><h2>Ringan</h2></div></article>
  <article style="background:#f4703a"><div class="teks bagian"><h2>Kedap</h2></div></article>
  <div data-tetap><img class="benda rekam" src="foto/headphone.webp" alt="Headphone"></div>
</div></section>
```

### Sambungan antarbagian

| Kelas | Hasil |
|---|---|
| `.bagian.lembar` | naik menutup bagian sebelumnya, yang tertahan dan menggelap. Warnanya harus berbeda dari bagian sebelumnya |
| `.selayar` + `.latar[data-gulir=besar]` | foto melebar dari bingkai menjadi selayar, judul di atasnya |
| `.tembus` | bagian ini boleh menumpahkan objek ke bagian berikutnya; objeknya `position:absolute` dengan `bottom` negatif |

### Isi berganti tanpa digulir

`data-ganti="lewat"` pada pembungkus: isi lama keluar ke satu sisi, isi baru masuk dari sisi lain, dan warna dunianya ikut berganti. Jarak dan putaran diatur per elemen dengan `data-jauh="50vw"`, `data-putar="18"`, `data-sumbu="y"`. Contoh jadi: `kerangka/rasa.html`.

`.tab` berisi tombol `data-nilai`; penanda pilnya meluncur ke tombol yang dipilih. Contoh jadi: jadwal di `kerangka/energi.html`.

`data-langkah` memasangkan gambar yang menempel dengan kalimat yang bergulir. Contoh jadi: tahap kerja di `kerangka/jasa.html`.

`.rel.tengah` membesarkan kartu di tengah dan memotong tetangganya di tepi layar. `--w` lebar kartu, `--samar` seberapa pudar tetangganya, `data-mulai="1"` kartu awal. Tombolnya `data-mundur="#id"` dan `data-maju="#id"`.

### Keranjang WhatsApp

Tombol `<button class="tambah" data-item="Es kopi susu" data-harga="22000">` mengisi `<div class="keranjang" data-keranjang="6281234567890"></div>`, lalu seluruh pesanan terkirim sebagai satu pesan. Contoh jadi: `kerangka/rasa.html`.

### Foto melingkar 3D

`.cincin` berisi satu pembungkus dengan 6 sampai 8 foto. Atur `--w` lebar foto, `--r3` jari-jari, `--putaran` banyaknya putaran. Contoh jadi: `kerangka/editorial.html`.

### Lensa sinema

`lensa.js` menaruh satu kanvas di belakang halaman. Foto berganti lewat kilat negatif lalu warna panas, tepinya melar mengikuti kecepatan gulir. Contoh jadi: `kerangka/sinematik.html`. Bagian yang isinya untuk dibaca diberi latar pekat.

## 3. Kursor

Kursor asli tetap terlihat, dan semua di bawah ini mati sendiri di layar sentuh.

| Pasang | Hasil |
|---|---|
| `<html data-kursor="cincin">` | cincin mengejar kursor, melebar di atas tautan |
| `<html data-kursor="titik">` | titik berwarna terbalik |
| `data-label="Lihat"` | kursor menjadi lingkaran bertulisan di atas elemen itu |
| `data-intip="foto.webp"` | foto melayang mengikuti kursor di atas baris daftar |
| `data-jejak="a.webp,b.webp"` | foto tertinggal di sepanjang jalan kursor |
| `data-magnet` | tombol tertarik ke kursor |
| `data-miring` | kartu miring 3D mengikuti kursor |
| `class="sorot"` | cahaya lembut di dalam kartu mengikuti kursor |
| `data-riak` (`cahaya.js`) | foto beriak seperti air |

## 4. Tombol

| Kelas | Saat disentuh kursor |
|---|---|
| `btn panah` + `<i></i>` | lingkaran panah melebar memenuhi tombol |
| `btn gulung` + `<span>` | teks berganti dari bawah |
| `btn tumpah` | warna mengisi dari titik kursor masuk |
| `btn menyala` | tepi bercahaya mengikuti kursor; untuk halaman gelap |
| `tautan` + `<i></i>` | garis bawah ditarik ulang |
| `bulat` | tombol ikon bundar, untuk maju dan mundur |

Semua tombol mengecil sedikit saat ditekan dan punya garis fokus untuk papan ketik.

## 5. Latar hidup: `cahaya.js`

`<canvas data-cahaya="sutra" data-warna="#0b0d10,#ff5a1f,#ffd9b0"></canvas>` di dalam `.latar`. Jenis: `sutra` (kain berlipat), `aurora` (tirai cahaya), `berkas` (sorot lampu), `tinta` (asap pekat). Satu per halaman, warnanya diambil dari produk atau fotonya, dan teks di atasnya diberi lapisan gradasi.

## 6. Resep tambahan, CSS saja

**Kipas kartu** untuk pembuka yang ceria:

```html
<style>.kipas{display:flex;justify-content:center;padding-block:30px;margin-inline:calc(var(--gut)*-1);overflow-x:clip}.kipas>*{flex:0 1 min(320px,34vw);aspect-ratio:3/4;margin-inline:-14px;border-radius:var(--r);overflow:clip;transition:transform .6s var(--pegas)}.kipas>:nth-child(1){transform:rotate(-7deg) translateY(22px)}.kipas>:nth-child(2){z-index:1}.kipas>:nth-child(3){transform:rotate(7deg) translateY(22px)}.kipas img{width:100%;height:100%;object-fit:cover}@media(hover:hover){.kipas>:hover{transform:translateY(-12px);z-index:2}}</style>
<div class="bagian"><div class="kipas"><div><img src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=700&q=75&auto=format" alt="Croissant"></div><div><img src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=700&q=75&auto=format" alt="Roti"></div><div><img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700&q=75&auto=format" alt="Kue cokelat"></div></div></div>
```

**Garis stabilo** di bawah satu frasa, digambar saat terlihat. Dipakai sekali di halaman yang ramah dan bercanda:

```html
<style>.stabilo{display:inline;background:linear-gradient(var(--kunyit,#ffcf3f),var(--kunyit,#ffcf3f)) 0 88%/100% .32em no-repeat}@supports(animation-timeline:view()){@media(prefers-reduced-motion:no-preference){.stabilo{animation:stabilo linear both;animation-timeline:view();animation-range:entry 60% cover 40%}}}@keyframes stabilo{from{background-size:0 .32em}}</style>
<div class="bagian"><h2>Kelas masak yang <span class="stabilo">boleh gosong</span></h2></div>
```

**Coverflow** dengan geser asli browser:

```html
<style>.cover{--k:min(72vw,420px);display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;padding:16px calc(50% - var(--k)/2);scrollbar-width:none}.cover>*{flex:0 0 var(--k);aspect-ratio:3/4;scroll-snap-align:center;border-radius:var(--r);overflow:clip}.cover img{width:100%;height:100%;object-fit:cover}@supports(animation-timeline:view()){@media(prefers-reduced-motion:no-preference){.cover>*{animation:fokus linear both;animation-timeline:view(inline)}}}@keyframes fokus{0%,100%{opacity:.45;scale:.84}50%{opacity:1;scale:1}}</style>
<div class="cover" tabindex="0" role="region" aria-label="Foto kamar"><div><img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=700&q=75&auto=format" alt="Kolam hotel"></div><div><img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=700&q=75&auto=format" alt="Kolam malam"></div><div><img src="https://images.unsplash.com/photo-1540541338287-41700207dee6?w=700&q=75&auto=format" alt="Kolam tepi laut"></div></div>
```

**Pindah halaman** antar berkas HTML satu situs sudah otomatis lewat View Transitions. Beri `style="view-transition-name:foto-utama"` pada foto yang sama di dua halaman supaya fotonya berpindah mulus.

## 7. Angka gerak yang dipakai situs rujukan

| Hal | Nilai terukur | Dari |
|---|---|---|
| Judul muncul | kabur 4px ke 0, 850 ms, `cubic-bezier(.22,1,.36,1)` | identia |
| Isi muncul | naik 24px dan kabur 10px, 800 ms, `cubic-bezier(.16,1,.3,1)` | copyhaste |
| Tombol, tautan | 600 ms, `cubic-bezier(.25,1,.5,1)` | Son Daven |
| Foto membesar saat disentuh | 1,2 detik | Son Daven |
| Logo per potong | 1 detik | identia |
| Judul | 42 sampai 96px, jarak huruf -.04 sampai -.064em | keempatnya |

Pola yang sama di semuanya: **satu benda atau satu layar menetap, dan isi di sekelilingnya yang berganti.**
