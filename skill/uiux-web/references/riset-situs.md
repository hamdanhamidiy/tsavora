# Situs rujukan

Ambil polanya; logo, teks, foto, dan susunan persisnya milik mereka.

## Kalau user menyebut "kayak web X"

Warna sudah disesuaikan supaya teksnya lolos kontras. Mulai dari kerangka yang disebut, lalu ganti token dan cirinya.

| Web | Kerangka | Warna | Huruf | Ciri |
|---|---|---|---|---|
| **identia** | `jasa` | `#F1EEEE` `#000000` redup `#6D6262`, gradasi oranye ke amber | Instrument Sans 450 | pembuka = kartu besar berisi foto dan gradasi; judul dua nada; halaman berganti terang, gelap, terang; isi muncul dari kabur tipis |
| **copyhaste** | `aplikasi` | krem dan oranye di halaman sekarang; versi gelapnya `oklch(.145 .003 106)` dan `oklch(.984 .003 106)` | Inter Tight 700 | judul pendek di tengah, jendela produk raksasa tepat di bawahnya; daftar fitur di kiri mengganti layar di kanan; menu mengabur bertahap; harga satu kartu dua kolom |
| **pixelforce** | `jasa` | `#FEFDFC` `#0A0A0A` `#404040`, neon `#EBF97B` dengan teks gelap | Anybody 800 lebar | garis kotak tipis, tumpukan kartu produk di kanan, satu garis stabilo |
| **babsvakwerkhuis** | `produk` | `#FBE4EC` `#1E1A19` aksen `#B9342D` teks putih, `#FFD23F` | Bricolage Grotesque 800 | tiga kartu dikipas, garis tepi 2px, bagian bersudut bulat saling menyelip |
| **faustomelchiorre** | `editorial` | `#F2F1ED` `#171717`, `#D0FF00` dan `#FF5428` dengan teks gelap, `#6643FA` dengan teks putih | Geist 500 | ruang kosong luas, bentuk geometri terpotong tepi layar, karya selang-seling |
| **pechschwarz** | `editorial` | `#FAFAFA` `#000000` redup `#6B6B6B` | Hanken Grotesk 500 | karya memenuhi layar pertama, paruh bawah hitam, nama selebar layar |
| **Son Daven** | `editorial` | satu warna latar dan satu warna teks | grotesk tipis, jarak huruf -.064em | satu foto besar per layar, semua gerak lambat, 600 ms sampai 1,2 detik |
| **Oryzo** | `3d` | latar polos mengikuti warna benda | grotesk tebal | satu benda 3D menetap, kalimat bergantian kata demi kata |

## Pola dari portofolio Ikbal Mahmud (Dribbble, 40 gambar layar dan 58 karya)

1. Judul ringan (400 sampai 500), dua baris, dua nada: kalimat kedua lebih redup.
2. Warna netral dengan satu aksen yang diambil dari produknya: oranye mesin, merah kursi, biru laut.
3. Foto asli atau benda potongan menjadi pusat, sering menembus batas bagian atau tepi kartu.
4. Kepala bagian: judul kiri, kalimat kecil kanan. Kotak bento berbeda ukuran dan dibiarkan kosong setengahnya.
5. Sudut kecil 8 sampai 12px, tombol pil dengan lingkaran panah.
6. Satu blok gelap penuh di tengah halaman, lalu penutup foto yang memudar ke kaki halaman dengan nama raksasa.
7. Tiap bidang punya alat ukur sendiri: penggaris tahap untuk properti, peta titik untuk energi, panel cari untuk hotel.

Yang tidak dibawa: karya lama bergaya SaaS ungu-biru, angka prestasi tanpa sumber, dan teks kecil di bawah kontras 4,5.

## Pola dari MotionSites dan Awwwards

- **Roda kata**: satu kata di judul berganti seperti mesin jadwal. Cocok untuk usaha dengan 3 atau 4 layanan.
- **Judul terbelah benda**: separuh kalimat di kiri, separuh di kanan, barangnya di tengah.
- **Panel berdampingan**: 3 sampai 5 panel tegak, yang disentuh melebar (`.melebar`).
- **Pembuat pesanan**: pilihan mengubah gambar dan harga saat itu juga (`data-pilih`, `kerangka/produk.html`).
- **Ruang galeri 3D**: foto berdiri melingkar atau berjajar ke dalam (`.cincin`).

Juri Awwwards menilai desain 40%, kemudahan pakai 30%, kreativitas 20%, isi 10%. Efek 3D tidak menolong halaman yang sulit dibaca atau lambat.

Sumber: [identia](https://www.identia.com/), [copyhaste](https://www.copyhaste.app/), [Son Daven](https://www.sondaven.com/en), [Oryzo, catatan pembuatnya](https://blog.lusion.co/), [MotionSites](https://motionsites.ai/), [Dribbble Ikbal Mahmud](https://dribbble.com/ikbalmahmud2007), [cara menilai Awwwards](https://www.awwwards.com/about-evaluation/). Halaman Awwwards dan Codrops menolak dibuka otomatis, jadi bagian itu disusun dari ringkasan pencarian dan dari situs pemenangnya langsung.

## Situs 3D

Diukur Desember 2026 dari berkas dan panggilan gambar yang dikirim situsnya ke browser. Ambil polanya, bukan aset, teks, atau identitasnya. Tanda (?) berarti tidak bisa dipastikan.

| Situs | Teknologi | Yang layak ditiru | Yang jangan ditiru |
|---|---|---|---|
| **buttermax.net** | Next.js, mesin WebGL sendiri (Hydra), penyunting parameter `uil.json` | Latar satu warna pekat dengan benda sangat mengilap; jejak cairan kursor membuka lapisan kedua; benda datang dari budaya mereknya | 52 MB sampai akhir halaman; tampilan utama bergantung penuh pada WebGL |
| **alche.studio** | Astro, three.js, GSAP, Lenis, swup | Simulasi cairan didorong kursor **dan** elemen halaman; logo kaca membiaskan layar dengan pecahan warna; suara hanya setelah ditanya | Harus memilih suara sebelum masuk |
| **faers.tech** | Framer, tanpa WebGL yang terdeteksi; 187 gambar | Satu perjalanan kamera sebagai cerita: luar, tembus kerangka, dalam; pembuka memakai bahasa produknya (baterai terisi) | 22 MB |
| **usavionix.com** | Next.js, React Three Fiber, postprocessing, framer-motion, Lenis | Model kerangka ringan tampil dulu, model penuh menyusul; angka gaya kokpit | Halaman 52 ribu piksel. Isi setelah pembuka tidak sempat dilihat (?) |
| **palmo.co.in** | Next.js, React Three Fiber, three.js, GSAP, Lenis | Satu benda (kelapa) terbelah lalu menjadi kaleng dan menemani seluruh halaman; HP memakai kemiringan perangkat ±25° | HDRI 1,6 MB dan tekstur PNG 4 MB yang bisa diperkecil |
| **altralabs.com.br/system** | Next.js, video dan WebP, tanpa 3D langsung | Bukti ditunjukkan lewat pembanding sebelum/sesudah dan kartu video dikipas | |
| **itsoffbrand.com** | Webflow, GSAP, Lenis, three.js, Taxi.js | Satu bentuk berwarna pelangi berubah menjadi bentuk lain di sepanjang halaman, huruf raksasa di depannya | |
| **farmminerals.com/promo** | Webflow, GSAP, Lenis, Lottie, tanpa WebGL | 272 bingkai pra-render digerakkan gulir: realistis dan ringan bagi kartu grafis | 28 MB total, termasuk Lottie 13 MB |
| **EuroSAT Studio** (milik user) | Next.js, WebGL2 dan three.js, Lenis, tanpa GSAP | Halaman = turun dari orbit 786 km ke permukaan, dengan angka ketinggian yang berjalan; cahaya dipanggang di Blender; petak satelit sebagai transisi; bingkai bidik sebagai kursor | |

### Pola yang berulang

1. **Satu benda, satu cerita.** Hampir semua membawa satu benda dari awal sampai akhir.
2. **Cerita datang dari subjek.** EuroSAT turun dari orbit, faers masuk ke pabrik, palmo membelah kelapa. Rumuskan dalam satu kalimat sebelum menulis kode: "halaman ini adalah perjalanan dari ___ ke ___".
3. **Bahasa interaksi dari subjek.** Bingkai bidik untuk satelit, baterai untuk energi.
4. **Latar pekat, benda kaya.** Latarnya polos supaya benda menjadi satu-satunya yang rumit.
5. **Lenis + gerak terikat gulir** muncul di 6 dari 9 situs. WebGL langsung juga di 6 dari 9, lima di antaranya memakai three.js.
6. **Yang terlihat paling realistis sering pra-render.**
