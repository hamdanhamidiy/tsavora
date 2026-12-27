---
name: motion-grafik
description: Buat motion graphic profesional dan modern dari nol dengan Remotion - iklan aplikasi atau produk, animasi logo dan pembuka merek, video penjelasan, promosi, teks bergerak, animasi data dan tampilan aplikasi. Berisi mesin gerak hasil ukur dari 20 video profesional (pegas, bentuk yang berubah menjadi benda berikutnya, kamera, kabur gerak, partikel, kaca gradasi), musik dan efek suara dari kode, peracik gaya supaya tiap video tampil beda, serta pemeriksa mutu. Pakai tiap kali user minta motion graphic, motion grafik, motion grafis, animasi, iklan animasi, video promosi tanpa rekaman, intro, opener, bumper, animasi logo, explainer, kinetic typography, video peluncuran fitur, atau mengirim contoh motion graphic untuk ditiru, walau skill ini tidak disebut. Kalau bahan utamanya rekaman orang bicara, podcast, atau kolase foto asli, pakai skill edit-video-pro.
---

# Motion Grafik

Dari satu kalimat permintaan menjadi motion graphic yang rapi, bersuara, dan tidak mirip video sebelumnya. Bahan utamanya bentuk, teks, dan tampilan aplikasi yang digambar dari kode, bukan rekaman.

Bicara dengan user dalam bahasa Indonesia yang sederhana. Permintaan pendek seperti "buatkan iklan aplikasi catatan saya" sudah cukup untuk mulai. Bertanya hanya kalau ada fakta yang tidak bisa ditebak dan mengubah hasil, misalnya nama merek. Selebihnya pilih yang masuk akal lalu sebutkan pilihannya di akhir.

## Apa yang membuatnya terlihat profesional

Ini pembeda terbesar antara motion graphic dan slide yang dianimasikan. Kalau sempat memikirkan satu hal saja, pikirkan nomor 1.

1. **Benda menjadi benda berikutnya.** Koin menjadi tombol, tombol menjadi kolom isi, kolom menjadi baris daftar, baris menjadi potongan grafik. Penonton mengikuti satu benda, bukan menonton slide diganti.
2. **Setiap gerak punya sebab.** Kotak jatuh lalu kata terdorong. Bola lewat lalu warna berbalik. Gerak tanpa sebab terasa seperti hiasan.
3. **Cepat, pelan, cepat.** Masuk melesat, merayap 5-8% selama dibaca, keluar makin cepat. Kecepatan rata dan diam total terlihat seperti mesin.
4. **Satu pengikat.** Satu benda pemeran, satu bahan, atau satu warna yang hadir dari detik pertama sampai nama merek.
5. **Satu fokus per saat.** Satu benda utama, ruang kosong yang lega, satu warna aksen, 1-5 kata di layar.
6. **Kecepatan disambung.** Potongan keras boleh asal arah dan kecepatannya diteruskan adegan berikutnya.
7. **Hal kecil ikut hidup.** Saat benda mendarat, huruf di dekatnya terlonjak. Saat tombol ditekan, ada riak dan bunyi klik.

## Alur kerja

`$SKILL` adalah folder skill ini. Kerjakan di folder proyek sendiri, bukan di dalam folder skill.

| Langkah | Perintah atau berkas | Hasil |
|---|---|---|
| 1. Siapkan | `bash $SKILL/scripts/siapkan.sh <folder>` | proyek siap dipakai, sekitar 15-60 dtk |
| 2. Racik gaya | `python3 $SKILL/scripts/racik.py "topik"` | tiga racikan yang berbeda dari video terakhir |
| 3. Rencana | tulis `rencana.md`, lihat `references/cerita.md` | naskah, benda pemeran, tabel adegan |
| 4. Huruf | `node huruf.mjs "Onest"` | huruf terpasang |
| 5. Tulis gerak | `video.json` dan `src/Video.tsx`, lihat `references/komponen.md` | videonya |
| 6. Lihat | `node lihat.mjs "0.3,1.2,2-3/0.1"` lalu buka gambarnya | lembar gambar berlabel detik |
| 7. Periksa teks | `npx tsc -p .` dan `node cek.mjs` | BERSIH atau daftar masalah |
| 8. Suara | `python3 $SKILL/scripts/suara.py` | `audio/campur.wav` |
| 9. Render | `node render.mjs` | `hasil/<judul>.mp4` |
| 10. Periksa hasil | `python3 $SKILL/scripts/qc.py hasil/<judul>.mp4` | laporan mutu |

Langkah 5 sampai 7 diulang sampai bagus. Jangan render penuh sebelum lembar gambarnya enak dilihat, karena render jauh lebih lama daripada melihat lembar.

### 1-2. Siapkan dan racik

Bawaan: 1080 x 1920 untuk iklan dan media sosial, 1920 x 1080 untuk pembuka merek dan presentasi, 60 fps, 10-30 detik. Atur di `video.json` (`w`, `h`, `fps`, `dur`, `bpm`).

`racik.py` memberi gaya, latar, aksen, huruf, pemeran, pembuka, transisi, penutup, dan musik yang belum dipakai belakangan ini. User tidak suka hasil yang mirip satu sama lain, jadi jangan memakai ulang tampilan video lama walaupun kodenya masih ada. Racikan hanya titik berangkat. Kalau topiknya lebih cocok dengan benda atau warna lain, ganti, tetapi tetap jauhi yang tercetak di baris "dihindari". Kalau user memberi warna merek, pakai `--warna "#RRGGBB"`. Jalankan dari dalam folder proyek. Setelah memilih, jalankan lagi dengan topik yang sama dan `--simpan N` supaya video berikutnya menghindarinya. Riwayat ini hilang kalau folder kerjanya baru, jadi kalau user pernah mengirim atau membahas video sebelumnya, bedakan juga dari situ. Ciri tiap gaya ada di `references/gaya.md`.

### 3. Rencana

Tulis rencana singkat sebelum kode. Tanpa rencana, hasilnya hampir selalu menjadi deretan teks muncul-hilang. Isinya:

- **Pesan** dalam satu kalimat, lalu 4-8 potongan teks layar, masing-masing 1-5 kata.
- **Benda pemeran** dan jalan hidupnya: `koin -> tombol + -> ikon di kolom isi -> potongan cincin -> koin di logo`.
- **Tabel adegan:** detik, yang terlihat, yang menyebabkan perubahan, cara datang, cara pergi, bunyi.
- **Dua puncak** dan satu momen hampir kosong sebelum nama merek.

Susunan cerita untuk 10, 15, 30, dan 45 detik ada di `references/cerita.md`.

### 5. Tulis gerak

`src/Video.tsx` mengekspor dua hal: `Video` (gambarnya) dan `laju` (kapan seluruh layar melesat, supaya kaburnya dihitung). Baca `references/komponen.md` untuk daftar komponen, `references/gerak.md` untuk angka pegas dan kurva, dan `references/transisi.md` saat memilih sambungan.

Kebiasaan yang mencegah masalah:

- Waktu selalu lewat `useT()`. `useCurrentFrame()` merusak kabur gerak dan lembar gambar.
- Letakkan kejadian besar di ketukan: `K(8)` adalah detik ketukan ke-8.
- Bungkus benda kecil yang melesat dengan `<Kabur>`. Bentuk yang tumbuh atau berubah dibiarkan tajam.
- Kabur seluruh layar hanya untuk kamera atau pergantian adegan, lewat `export const laju`.
- Angka yang menghitung memakai `Angka` atau `bulat(useT())`, supaya dua angka tidak bertumpuk.
- Data yang sama dipakai di beberapa adegan ditulis sekali di atas (`const D = [...]`), supaya jumlahnya cocok.
- Ukuran teks minimal 3% dari sisi terpendek layar, dan kata utama 10-18% tinggi layar.

Tiga contoh lengkap ada di `assets/contoh/` (`receh`, `sisi`, `minum`, masing-masing `.tsx` dan `.json`). Baca satu yang mekanismenya mirip dengan rencanamu untuk melihat cara merangkainya. Tiru cara kerjanya, bukan tampilannya.

### 6-7. Lihat dan periksa

`lihat.mjs` jauh lebih murah daripada render. Mulai dari gambaran umum (`semua`), lalu rapatkan di tiap perubahan (`2.2-2.8/0.05`), karena kesalahan gerak hampir selalu ada di antara dua adegan, bukan di tengahnya. Buka gambarnya dan nilai seperti orang lain yang membuatnya:

- Kalau semua teks dihapus, apakah masih jelas benda mana yang berubah menjadi apa?
- Apakah ada benda yang tiba-tiba ada atau hilang tanpa sebab?
- Apakah ada layar yang hampir kosong lebih dari 0,2 detik selain sebelum nama merek?
- Apakah susunannya enak dilihat saat dihentikan, bukan hanya saat bergerak?
- Apakah ikon dan gambar benar-benar cocok dengan katanya?

`cek.mjs` menemukan teks yang terlalu kecil, terpotong, bertabrakan, atau terlalu singkat. MASALAH harus beres. CATATAN boleh dibiarkan kalau memang hiasan; tandai hiasan dengan `data-hias=""`.

### 8. Suara

Musik dan efek dibuat dari kode berdasarkan `video.json`, jadi bebas dipakai. Setiap kejadian besar mendapat satu efek, dan bunyinya sesuai bendanya. Isi `video.json` dan daftar efek ada di `references/komponen.md`.

- User punya lagu: `"musik": {"file": "audio/lagu.mp3", "mulai": 0}`. Lagu merek lain atau lagu terkenal jangan dipakai tanpa izin user yang jelas.
- Narasi: letakkan berkasnya di `audio/` dan isi `narasi`. Musik menunduk sendiri supaya suara orang lebih jelas. Dengan narasi, adegan baru dimulai di awal kalimat, dan layar tidak mengulang ucapan, cukup 1-3 kata.
- Suara buatan dari layanan berbayar hanya kalau user memintanya, karena memakai kredit mereka.

### 9-10. Render dan periksa

`node render.mjs --draf` memberi video setengah ukuran untuk merasakan waktunya. Render penuh berjalan per potongan 2 detik dan bisa dilanjutkan dengan perintah yang sama kalau terhenti. Perkirakan sekitar 10-20 detik per detik video di komputer 4 inti, lebih lama di bagian kamera melesat. Jalankan di latar belakang kalau alatnya mendukung. Setelah memperbaiki satu bagian, `--ulang 3.2-4.5` hanya mengulang bagian itu. `--skala 2` untuk 4K.

`qc.py` memeriksa ukuran, frame yang meloncat, beku, layar kosong, dan kerasnya suara. Baca tiap temuan lalu lihat gambarnya di detik itu, karena sebagian memang disengaja, misalnya kilat atau momen sebelum logo.

## Kalau user mengirim video contoh

Jalankan `python3 $SKILL/scripts/referensi.py contoh.mp4`, lalu `--rapat a-b` di bagian yang menarik. Catat cara benda berubah, arah gerak, jeda, warna, dan ketukannya. Pakai mekanismenya untuk topik user dengan benda, kata, dan susunan sendiri. Jangan menyalin logo, tokoh, atau desain merek orang lain.

## Batas

- Jangan mengarang testimoni, angka penjualan, penghargaan, atau klaim produk. Angka contoh di layar aplikasi boleh asal terlihat sebagai contoh tampilan.
- Tokoh 3D, mobil, tangan, dan manusia realistis tidak bisa digambar dari kode dengan bagus. Minta gambarnya dari user atau pilih benda yang bisa digambar sederhana. Kotak warna sebagai pengganti foto terlihat belum selesai.
- Kalau hasilnya memerlukan foto, minta dari user atau pakai foto berlisensi bebas dan catat sumbernya.

## Menutup pekerjaan

Kirim videonya, lalu jelaskan dalam beberapa kalimat: jalan ceritanya, gaya yang dipilih, dan apa yang kamu tebak sendiri (nama, warna, kalimat) supaya user bisa menggantinya. Sebut hasil pemeriksaan apa adanya, termasuk temuan yang sengaja dibiarkan. Suara hanya diukur, tidak didengar, jadi katakan begitu. Kalau ada masalah alat, lihat `references/masalah.md`.
