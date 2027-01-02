---
name: uiux-web
description: Pakai tiap kali user minta web, landing page, portofolio, toko, atau company profile, minta redesign, UI/UX, animasi gulir, transisi, kursor, web 3D, atau web gaya Awwwards, juga saat user mengeluh webnya kaku, sepi, murahan, atau kayak buatan AI.
---

# UI/UX Web

User menulis satu kalimat ("bikin web kedai kopi di Malang"), kamu menyerahkan satu halaman utuh yang siap tayang. Halaman selalu dimulai dari **kerangka yang sudah jadi**, diisi **fakta usaha itu**, lalu **diperiksa skrip sampai lolos**. Ketiganya yang membuat hasilnya stabil di model AI mana pun.

Hasil yang dituju: padat, berlapis, dan mengalir. Delapan bagian atau lebih, delapan foto atau lebih, kartu data di atas foto, dan perpindahan antarbagian yang tersambung.

## 1. Langkah

Kerjakan berurutan. `SKILL` di bawah adalah folder tempat berkas ini berada.

1. **Brief.** Isi tabel di bagian 2. Tanyakan hanya yang kosong dan penting, sekali saja, dalam satu pesan.
2. **Pilih baris bidang** di bagian 3. Baris itu menentukan kerangka, warna, huruf, dan momen khas.
3. **Salin kerangka:** `python3 SKILL/scripts/mulai.py rasa ./web`. Jangan menulis halaman dari nol.
4. **Susun urutan bagian** menurut bagian 5 dan tulis di `brief.md`: nama bagian, polanya, fotonya, faktanya.
5. **Isi ulang** menurut bagian 4: token, semua kalimat, semua foto, lalu satu bagian khas usaha ini.
6. **Periksa:** `node SKILL/scripts/periksa.mjs web/index.html`. Perbaiki semua yang `GAGAL`, jalankan lagi, sampai muncul `LOLOS`.
7. **Lihat.** Buka `laptop.png` dan `hp.png` yang dihasilkan, jawab empat pertanyaan di akhir laporan skrip, perbaiki yang janggal.
8. **Satukan:** `python3 SKILL/scripts/gabung.py web/index.html web/jadi.html`. Foto internet dan hurufnya ikut tertanam, jadi berkas itu utuh walau dibuka tanpa sinyal.
9. **Serahkan** menurut bagian 7.

Butuh Python 3, Node 22+, dan Chrome, tanpa memasang paket apa pun. Kalau alatmu tidak bisa menjalankan perintah atau hanya bisa chat, baca bagian 8.

## 2. Brief

| Isi | Kalau user tidak menyebut |
|---|---|
| Nama usaha, bidang, kota | **tanyakan**, ini satu-satunya yang wajib |
| Lima fakta yang tidak dimiliki pesaing: tahun, bahan, alat, jam, jarak, nama orang, kebiasaan | **tanyakan sekalian**; kalau tidak dijawab, buat asumsi masuk akal dan catat |
| Harga dan isi yang didapat | asumsi, catat |
| Foto asli 3 sampai 6 | kode dari `references/foto.md`, catat |
| Satu web yang disukai | lewati |
| Satu aksi utama dan nomornya | WhatsApp, nomor contoh `6281234567890` |

Bentuk pertanyaannya: "Biar hasilnya nggak generik, kirim: nama dan kota, lima hal yang cuma ada di tempatmu (misalnya bahan, tahun, jam, kebiasaan), harga, foto seadanya, dan satu web yang kamu suka. Kalau belum ada, bilang saja lanjut." Kalau user menjawab "lanjut", "terserah", atau permintaannya sudah cukup jelas, langsung kerjakan.

Simpan hasilnya sebagai `brief.md` di folder proyek. Setiap kalimat di halaman berasal dari brief ini. Semua asumsi masuk daftar "harus diganti" di laporan akhir. Testimoni, logo klien, penghargaan, dan angka prestasi hanya ditulis bila user memberikannya.

## 3. Bidang

Warna berurutan: `--bg --ink --redup --muka --aksen --aksen-teks`. Semua pasangan sudah dihitung kontrasnya. Angka setelah nama huruf adalah `--tebal-judul`.

| Bidang | Kerangka | Warna | Huruf | Momen khas |
|---|---|---|---|---|
| Kopi, kafe, roti | `rasa` | `#dfe6dc` `#17231b` `#475449` `#cdd8ca` `#8c2f17` `#fff` | Gabarito 560 | Menu di panggung berganti dan warna dunianya ikut |
| Restoran, katering | `rasa` | `#14301f` `#f3f6ea` `#b4c4b2` `#1e3f2a` `#f2b632` `#14301f` | Bricolage Grotesque 620 | Piring berputar masuk bergantian |
| Hotel, vila, wisata | `tempat` | `#ffffff` `#0c2a33` `#4b666e` `#e3eef0` `#0a5a66` `#fff` | Belleza 400 + Albert Sans | Kamar terbuka dari lingkaran |
| Properti, arsitek, interior | `editorial` | `#d9dcdf` `#16191d` `#474e57` `#c8cdd2` `#16191d` `#fff` | Instrument Sans 420 | Denah berubah menjadi foto ruang jadi |
| Klinik, dokter gigi, apotek | `jasa` | `#e6f0f5` `#0d2536` `#46606f` `#d3e4ec` `#b5305a` `#fff` | Figtree 480 | Jadwal dokter minggu ini langsung di layar pertama |
| Spa, salon, perawatan kulit | `tempat` | `#efe3ea` `#32162a` `#6b4a60` `#e3d1dc` `#7a1f58` `#fff` | Marcellus 400 + Albert Sans | Foto tirai yang membuka kelopak demi kelopak |
| Hukum, konsultan, akuntan | `jasa` | `#e4e8e5` `#15211c` `#4a5851` `#d5dbd7` `#a8341f` `#fff` | Host Grotesk 380 | Objek melewati batas terang dan gelap |
| Sekolah, kursus, bimbel | `jasa` | `#fff6cf` `#1d2452` `#505787` `#ffe98f` `#2b3fc7` `#fff` | Gabarito 600 | Satu hari di sekolah, jam demi jam |
| Pabrik, kontraktor, energi | `jasa` | `#e9ebee` `#141a24` `#4c5768` `#d8dce2` `#b93a06` `#fff` | Sofia Sans Semi Condensed 600 | Lembar spesifikasi yang terisi saat digulir |
| Gym, olahraga, lari | `energi` | `#1b0f1f` `#fdeee6` `#c4a9b6` `#2b1a31` `#ff5b22` `#1b0f1f` | Sofia Sans Extra Condensed 850 + Sofia Sans | Kata raksasa di belakang badan |
| Bengkel, otomotif, rental | `energi` | `#0f2350` `#eef3ff` `#aebbe0` `#1a3270` `#ffc21a` `#0f2350` | Saira Extra Condensed 800 + Saira | Sebelum dan sesudah digeser |
| Barbershop, tato | `energi` | `#f2f0ea` `#1a1a18` `#56554f` `#e0ddd2` `#0c5c45` `#fff` | Big Shoulders Display 800 + Instrument Sans | Dinding foto potongan yang bisa disaring |
| Fashion, sepatu, tas | `editorial` | `#eef0ef` `#121413` `#4b5250` `#dfe3e1` `#121413` `#fff` | Hanken Grotesk 250 | Model berdiri di depan judul tipis raksasa |
| Seniman, fotografer, galeri | `editorial` | `#c5c8c7` `#171918` `#434948` `#b6bab9` `#171918` `#fff` | Familjen Grotesk 440 | Karya berputar melingkar |
| Produk fisik, gawai, alat | `produk` | `#ffffff` `#17163b` `#55547a` `#eceefb` `#17163b` `#fff` | Familjen Grotesk 560 | Barang diam, dunianya berganti |
| Minuman, camilan, kosmetik | `3d` | `#f7a81b` `#2b1405` `#5a3208` `#ffc04f` `#2b1405` `#ffe9b8` | Anybody 850 + Figtree | Benda 3D berganti isi dan warna |
| Aplikasi, SaaS, alat digital | `aplikasi` | `#f3f8ea` `#12230f` `#4d5f48` `#e3edd3` `#14602f` `#fff` | Onest 560 | Layar aplikasi yang hidup |
| Studio kreatif, film, musik, acara | `sinematik` | `#060b0c` `#f6f6f3` `#c6cecd` `#121310` `#d41a09` `#fff` | Inter Tight 700 + Pinyon Script | Kilat negatif antar foto |
| Pernikahan, undangan | `sinematik` | `#1c2a24` `#f4f7f2` `#b9c7bd` `#2a3b33` `#e9c6cf` `#1c2a24` | Bodoni Moda 400 + Albert Sans | Hitung mundur di atas foto berdua |
| Hewan, tanaman, toko lokal | `jasa` | `#dff0ff` `#10284a` `#47618a` `#c7e2fb` `#c2381c` `#fff` | Bricolage Grotesque 640 | Hewan potongan duduk di garis batas bagian |

Bidang lain: ambil baris yang cara jualnya paling mirip (tempat didatangi, barang dibeli, orang dipercaya, layar dipakai). Kalau user punya warna merek, itu `--aksen`, lalu sisanya dicocokkan.

| Kerangka | Isi dan alurnya |
|---|---|
| `rasa` | menu di panggung berganti bersama warna dan kata raksasa, daftar menu dengan keranjang WhatsApp, sehari dalam empat foto, bento tempat, kaki |
| `jasa` | objek menembus batas, bento layanan berfoto, foto selayar, tahap kerja dengan foto menempel, lembar biaya, orangnya, tanya jawab, formulir |
| `tempat` | foto penuh dan panel cari, kamar dengan kartu harga kaca, bento fasilitas, sehari menyamping, sekitar tempat, jalan ke sana |
| `produk` | barang menetap di tiga dunia warna, bento rincian, rel suku cadang, angka, pembuat pesanan dengan harga |
| `energi` | kata raksasa di belakang badan, panel program, bento angka dengan grafik, foto selayar, jadwal bertab, harga |
| `editorial` | model di depan judul raksasa, koleksi melingkar 3D, rak tak seragam, angka menimpa foto, daftar harga dengan foto di kursor |
| `sinematik` | kanvas lensa selebar layar, rute dengan kartu data, jadwal, bento bekal, galeri tetangga terpotong, penutup besar |
| `aplikasi` | jendela aplikasi dan HP bertumpuk, bento potongan antarmuka, fitur yang mengganti layar, lembar gelap dengan HP menembus batas, harga |
| `3d` | benda 3D three.js yang berganti isi; baca `references/3d.md` dulu |

Pakai `3d` kalau user menyebut 3D, WebGL, atau Awwwards dan usahanya punya benda. Untuk usaha tanpa benda, `sinematik` atau `editorial` memberi kesan serupa dan lebih ringan.

## 4. Mengisi kerangka

Urutannya tetap:

1. **Token.** Ganti isi `:root` dengan warna dan huruf dari bagian 3, lalu ganti `<link>` Google Fonts dengan nama dan ketebalan yang sama persis.
2. **Judul utama.** Tiga sampai tujuh kata yang hanya benar untuk usaha ini. Rumusnya: satu fakta dari brief ditambah akibatnya bagi pembeli. "Kopi yang dipetik Paman Darto" lolos; "Cita rasa terbaik untuk Anda" gagal.
3. **Semua kalimat lain.** Kalimat bawaan kerangka milik usaha contoh. Ganti seluruhnya; skrip menandai yang tersisa.
4. **Foto.** Ganti semua berkas di `foto/` atau pakai kode dari `references/foto.md`. Jumlahnya sama dengan kerangka atau lebih, semuanya berbeda, dengan `alt` yang menyebut isinya.
5. **Satu bagian khas.** Tambah atau ubah satu bagian menjadi sesuatu yang hanya dimiliki bidang ini: peta kebun, jadwal dokter, ukuran ban, papan menu hari ini. Ambil bentuknya dari `references/pola.md`.
6. **Momen khas.** Pertahankan yang ada di kerangka atau ganti dengan yang tertulis di tabel bidang. Satu halaman punya satu. Rincian geraknya di `references/gerak.md`.
7. **Judul tab, deskripsi, nama merek, tautan WhatsApp.**

Susunan kolom, ukuran huruf, jarak, dan jumlah kata per bagian di kerangka sudah diuji di HP dan laptop. Kalau satu bagian kerangka tidak cocok dengan usahanya, **ganti** dengan pola lain dari `pola.md`; jumlah bagian tetap.

## 5. Bentuk hasil yang benar

Satu halaman berisi 8 sampai 10 bagian dengan urutan ini. Nomor pola merujuk `references/pola.md`.

| Urutan | Bagian | Pola yang cocok |
|---|---|---|
| 1 | Pembuka selayar: judul, satu objek atau foto besar, satu aksi, satu kartu data | 7, 8, 9 |
| 2 | Satu kalimat besar yang menyala saat digulir, dengan foto kapsul di tengah kata | 13 |
| 3 | Yang dijual, sebagai bento 5 sampai 6 kotak | 1 |
| 4 | **Momen khas** yang menempel selama digulir | adegan, `langkah` (14), `samping`, `cincin` |
| 5 | Foto selayar dengan satu judul | 15 |
| 6 | Pilihan atau karya dalam rel, tetangganya terpotong tepi layar | 16 |
| 7 | Harga atau jadwal di **lembar** yang naik menutup bagian sebelumnya | 10, 17 |
| 8 | Tanya jawab di samping foto | 11 |
| 9 | Ajakan, kolom alamat dan tautan, nama usaha selebar layar | 12 |

Setiap bagian memenuhi ini:

- **Visual.** Ada foto, potongan antarmuka, grafik, atau kartu data. Bagian berisi teks saja paling banyak satu, dan tidak berurutan.
- **Lapisan.** Sedikitnya tiga bagian punya sesuatu yang menumpuk: `dl.kaca.data` di atas foto, potongan objek yang keluar dari bagiannya (`tembus`), angka raksasa yang menimpa tepi foto.
- **Judul** besar, ringan, rapat, satu atau dua baris di laptop. Nada kedua memakai `<span class="redup">` untuk setengah kalimat. Kalimat keterangannya satu.
- **Bento** berisi kotak yang berbeda jenis: satu foto besar, satu angka besar, satu gelap, satu berwarna, satu berisi daftar atau chip. Dua kotak berurutan tidak berjenis sama.
- **Warna** latar berganti sedikitnya dua kali sepanjang halaman: terang, gelap, atau aksen penuh.
- **Jarak** antarbagian `--sec`, antarkotak `--celah`. Kotak bento rapat, jarak antarbagian lega.
- **Tombol** berupa kata kerja dan hasilnya, "Pesan meja Jumat", kata yang sama dari nav sampai penutup.
- **Kalimat** pendek, konkret, memakai kata pembeli, dengan angka, tempat, atau bahan.

Gerak dasar berjalan sendiri dari `studio.js`: gulir halus, judul naik per baris, kotak bento menyusul satu per satu, foto tersingkap. Yang kamu pilih hanya momen khas dan sambungan antarbagian: satu `.lembar`, satu `.selayar`, satu `.tembus`.

Tes terakhir: ganti nama usahanya dengan usaha lain di bidang berbeda. Kalau halamannya masih cocok, tambah fakta dari brief sampai tidak cocok lagi.

## 6. Revisi

Ubah hanya yang diminta, jalankan pemeriksa lagi, lalu satukan lagi.

| Kata user | Lakukan |
|---|---|
| "kureng", "sepi", "kurang wah" | hitung bagian, foto, dan lapisan menurut bagian 5, tambah yang kurang; lalu besarkan momen khas dan judul utama |
| "kaku", "transisinya kurang mulus" | pastikan `studio.js` termuat dan `data-halus` tidak dimatikan, tambah `.lembar` dan `.selayar`, pakai satu benda menetap (`data-tetap`) |
| "terlalu ramai" | satu foto besar menggantikan dua foto kecil, kurangi chip dan warna; jumlah bagian tetap |
| "kayak buatan AI", "template" | ulangi tes ganti nama, ganti kerangka, isi dengan fakta dan foto asli |
| "berat", "lemot" | hapus `cahaya.js` atau `lensa.js`, foto 1600px WebP di bawah 300 KB |
| "3D-nya kaku", "murahan" | perbaiki cahaya, bayangan, dan bahan dulu (`references/3d.md` bagian 4) |
| "kayak web X" | buka web itu, catat huruf, jarak, warna, dan momen khasnya, lalu terapkan polanya dengan isi user sendiri; lihat `references/riset-situs.md` |

## 7. Menyerahkan

Tulis pendek, dalam bahasa user:

1. Berkas `jadi.html` dan cara membukanya.
2. Satu kalimat tentang momen khasnya dan di mana melihatnya.
3. **Yang harus diganti sebelum tayang**: daftar semua asumsi, foto contoh, harga, dan nomor.
4. Hasil pemeriksa apa adanya. Kalau pemeriksa tidak bisa dijalankan, katakan halaman belum diperiksa. Kalau `gabung.py` memberi PERINGATAN, sebutkan foto mana yang masih butuh internet.

## 8. Kalau alatnya terbatas

| Keadaan | Lakukan |
|---|---|
| Tidak ada Node atau Chrome | selesaikan halaman, `gabung.py`, lalu minta user membuka `assets/bengkel.html` dan memasukkan hasilnya; laporannya disalin balik ke chat |
| Python tidak ada | salin sendiri berkas kerangka, `studio.css`, `studio.js`, dan `foto/`, lalu ubah `../studio` menjadi `studio` |
| Hanya chat, tetapi bisa membaca berkas skill | baca kerangka yang dipilih, tulis ulang isinya, kirim HTML utuh yang tetap memakai `<link href="studio.css">` dan `<script src="studio.js" defer>`; `bengkel.html` memasukkan mesinnya |
| Hanya chat, tanpa berkas | pakai `uiux-web-untuk-chat.md` |
| Repo React, Vue, atau lain | ikuti stack repo: pindahkan susunan dan token kerangka ke komponen, muat `studio.css` dan `studio.js` sekali di layout, panggil ulang setelah pindah rute dengan memuat ulang halaman penuh |

## Berkas

- `assets/kerangka/` delapan halaman jadi, `assets/contoh-3d.html` halaman 3D
- `assets/studio.css`, `studio.js` tampilan dan gerak; `cahaya.js`, `lensa.js` efek WebGL; `mesin3d.js` panggung 3D
- `assets/bengkel.html` pemeriksa dan penyatu berkas di browser, bisa dibuka di HP
- `references/pola.md` tujuh belas susunan bagian, `gerak.md` gerak dan kursor, `foto.md` foto per bidang, `3d.md` web 3D, `riset-situs.md` ukuran situs rujukan
