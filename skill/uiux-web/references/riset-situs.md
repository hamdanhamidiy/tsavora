# Catatan teknis situs 3D rujukan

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

## Pola yang berulang

1. **Satu benda, satu cerita.** Hampir semua membawa satu benda dari awal sampai akhir.
2. **Cerita datang dari subjek.** EuroSAT turun dari orbit, faers masuk ke pabrik, palmo membelah kelapa. Rumuskan dalam satu kalimat sebelum menulis kode: "halaman ini adalah perjalanan dari ___ ke ___".
3. **Bahasa interaksi dari subjek.** Bingkai bidik untuk satelit, baterai untuk energi.
4. **Latar pekat, benda kaya.** Latarnya polos supaya benda menjadi satu-satunya yang rumit.
5. **Lenis + gerak terikat gulir** muncul di 6 dari 9 situs. WebGL langsung juga di 6 dari 9, lima di antaranya memakai three.js.
6. **Yang terlihat paling realistis sering pra-render.**

Kriteria juri Awwwards: desain 40%, kemudahan pakai 30%, kreativitas 20%, isi 10%. Jadi efek 3D tidak menolong halaman yang sulit dibaca atau lambat.
