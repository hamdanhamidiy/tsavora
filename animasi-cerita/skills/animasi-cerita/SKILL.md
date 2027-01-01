---
name: animasi-cerita
description: Studio video animasi cerita pendek yang langsung jadi (MP4 1080x1920 dengan suara) untuk TikTok, Reels, dan Shorts. Tiap dipakai ia membedah video yang sedang viral, mencari kejadian receh yang nyata, lalu menulis drama khas Indonesia dengan alur jelas dan ilmu nyata sebagai kuncinya, membuat suara tiap tokoh, adegan, render, dan paket unggah. Tokoh kartun di dunia 3D, warga tetap Kontrakan Sembilan Pintu. Pakai tiap kali user minta video animasi cerita, drama animasi lucu atau sedih, cerita kampung, fakta atau pengetahuan yang dibuat cerita, animasi sejarah, kartun narasi, channel faceless, video seperti kacaurus, nirnalar, ploxbox, saktibayang, howcomeid, atau Ricks Clips, cerita bersambung, "buatkan video untuk channel saya", "buat episode baru", "riset video yang lagi viral", "ide konten yang bakal viral", atau menyebut animasi-cerita, walau topiknya belum ada.
---

# Animasi Cerita

Janji skill ini: user memanggil, video jadi. Kerjakan dari riset sampai MP4 tanpa berhenti untuk meminta persetujuan. Bertanya hanya kalau user meminta sesuatu yang mustahil ditebak (misalnya "pakai suara saya" tanpa rekaman). User berkata "buat video" saja: pilih sendiri temanya dari hasil riset.

**Resep intinya**, dari 24 akun dan lebih dari 900 bedahan video utuh (`references/viral.md`): satu premis yang bisa diceritakan dalam satu napas dan langsung membuat orang bertanya; seseorang yang dihakimi dan akan rugi; keadaan yang berbalik tiga kali atau lebih, masing-masing **karena** yang sebelumnya; satu ilmu nyata yang mematahkan dugaan; lalu berhenti pada kejadian, gantungan, atau lelucon datar, bukan haru atau nasihat. Dibuka kejadian, bukan pertanyaan atau ucapan orang yang belum dikenal; 90 sampai 145 detik; potong biasa. Lima hal terakhir ini yang tahan diuji dengan kendali waktu. Semuanya jelas sebelum detik 8, karena separuh penonton user pergi sebelum detik 10. Editan rapi tidak menyelamatkan premis biasa, jadi waktu terbanyak dipakai untuk premis dan pembuka.

Mesin dramanya sembilan (`references/drama.md`); selama belum ada yang terbukti di channel user, gilir mesinnya; begitu satu mesin jalan, dua dari tiga video berikutnya memakai mesin itu dengan kejadian, pelaku, dan tempat yang lain. Tokohnya warga **Kontrakan Sembilan Pintu** (`references/semesta.md`). Warga tetap itu pilihan user: pakai selalu kecuali diminta lain.

Bawaan: bahasa Indonesia, 9:16, 1080x1920, 30 fps, 90 sampai 145 detik (lebih pendek hanya bila user meminta), beberapa suara gratis, tanpa musik latar, tanpa animasi logo. Musik hanya bila diminta (`"musik": {"berkas": …}` di naskah.json, lagu dari user atau berlisensi; jangan membuat musik sintetis).

## Permintaan dan alurnya
| User meminta | Kerjakan |
|---|---|
| "Buat video", "buat episode baru", satu topik | Langkah 1 sampai 9 |
| "Riset dulu", "ide yang bakal viral", "lagi rame apa" | Langkah 1 sampai 3, lalu jawab: apa yang meledak dan kenapa, tiga perkiraan, lima ide siap jadi. Jangan membuat video. |
| "Buat naskahnya dulu" | Langkah 1 sampai 4, kirim naskah |
| "Buat 3 bagian" atau "buat seri" | Tulis ketiga naskah sekaligus, periksa semuanya, baru render satu per satu |
| Kiriman tautan atau video | `riset.py tonton <tautan>`, pelajari mesinnya, buat cerita **baru** dengan mesin itu |
| Revisi | Ubah bagian yang diminta saja, render ulang bidikan itu |

## Langkah
`S` = folder skill ini. Proyek di folder kerja sementara atau `./animasi/<slug>`; jangan di-commit ke repo user kecuali diminta. Beri user kabar satu kalimat tiap pindah tahap.

1. **Buka memori dan siapkan.** Cari nama channel, tokoh tetap, akun pantauan tambahan, topik dan warna yang sudah dipakai, pelajaran dari video lama. Jalankan di latar belakang: `bash $S/scripts/siapkan.sh <proyek>` (1 sampai 3 menit di mesin baru).
2. **Dapur riset** (`references/riset.md`, 4 sampai 8 menit, jangan dilewati): `riset.py pantau`, `ramal`, `cari`, `tonton --teratas 4` (Gemini menonton videonya), `tonton --shorts 3`, `pola`, `ukur`, `nyata`, `kocok`, ditambah WebSearch. Alat data media sosial tersambung: baca juga kurva penonton akun user. Jawab lima pertanyaan bedah dari yang meledak. Hasilnya tiga kalimat di `riset/keputusan.md`.
3. **Ide** (`references/ide.md`): delapan calon, dinilai, ambil satu. Pilih mesinnya di `references/drama.md` dan warganya di `references/semesta.md`.
4. **Ilmu, lalu naskah** (`references/naskah.md`). Periksa ilmunya lewat WebSearch, tautan di `sumber.md`. **Urutannya: `alur` (TAPI dan JADI), `rahasia`, `taruhan`, `belok`, `petunjuk`, `benang`, `alat`, `beda`, baru kalimat, lalu `jelas`.** Ceritakan dulu dalam tiga kalimat tanpa lelucon; kalau tidak menarik, ganti idenya. Lalu `python3 $S/scripts/periksa_naskah.py` sampai tidak ada yang harus diperbaiki. Pemeriksa hanya menjaga bentuk; lolos bukan berarti bagus. Tulis ulang minimal sekali: baca sebagai penonton yang mau pindah video, pertajam kalimat pertama, buang yang bisa dibuang.
5. **Suara:** kalau kunci Gemini ada, `python3 $S/scripts/gemini.py` dulu. Lalu `python3 $S/scripts/suara.py`. Semua kalimat harus cocok di atas 90%. Terlalu panjang: potong kalimat, jangan percepat di atas 1,2. Jalankan `periksa_naskah.py` lagi; sekarang ia memakai waktu sungguhan.
6. **Adegan** (`references/adegan.md`; lihat `katalog-tempat.jpg`, `katalog-semesta.jpg`, `katalog-pose.jpg`, `katalog-muka.jpg`, `katalog-benda.jpg`, `katalog-benda3d.jpg`): tulis `cerita.js`. Benda yang jadi bukti, dinaiki, atau disorot dekat memakai model 3D; kalau belum ada, buat dari foto aslinya menurut `references/benda3d.md` (cari foto, bangun, bandingkan). Satu bidikan per gagasan, mulai dari tabel "Jangan membariskan orang" di `adegan.md`. Kamera bergerak di dalam ruang dengan `kamera.jalur` dan `kamera.resep`; sambungannya potong biasa, 5 sampai 25% saja yang mulus; sepuluh detik pertama dikerjakan paling lama. Muka yang mendengar memakai `reaksi`, dua sampai empat adegan terpenting memakai `nada`, intipan memakai `bingkai`. Gambar memperlihatkan persis yang sedang diucapkan; bagian ilmu **diperagakan**, tidak hanya dibicarakan.
7. **Periksa sebelum render:** `node alat/cek.mjs` sampai bersih, lalu `node alat/lihat.mjs --lembar --skala 0.4` dan **lihat semua lembar dengan mata**. Perbaiki sampai tiap bidikan lolos daftar di bawah. Biasanya dua sampai empat putaran.
8. **Campur, render, periksa hasil:** `python3 $S/scripts/campur.py`, `node alat/render.mjs` di latar belakang (video 90 detik sekitar 8 sampai 11 menit di 4 inti), `python3 $S/scripts/qc.py out/<slug>.mp4` (juga membandingkan editannya dengan video acuan), lalu lihat `out/qc-*.jpg`. Ada cacat: perbaiki dan render lagi; hanya bidikan yang berubah yang diulang.
9. **Serahkan:** kirim MP4 dan sampul lewat alat pengirim berkas, tulis `unggah.md` (`references/channel.md`), simpan ke memori: topik, mesin, tokoh, tempat, warna, ilmu, dan benang yang masih terbuka.

Contoh di `references/contoh/`: **`sebelas-menit` (dibenci-menjaga, naskah dan 42 bidikan; acuan utama alur, belokan, kamera bergerak, dan sambungan mulus; belum pernah dijadikan video)**, **`genset-dicolong` (naskah saja; acuan empat alat drama, pencerita ikut salah, dan selesai palsu)**, `token-nambah` (misteri-hangat, naskah dan 51 bidikan; acuan petunjuk dan ragam sudut, belum pernah dijadikan video), `kunci-disita` (drama-ilmu natural; tiru cara bicaranya, kameranya masih cara lama), `gas-dapur` (drama-ilmu: naskah; kameranya masih cara lama), `listrik-jeglek` (naskah bagian 1 dari 3), `kursi-kosong` (video utuh berdialog), `pohon-afo` (video utuh sejarah dengan peta; dibuat sebelum resep drama, pakai untuk teknik gambarnya). `cek.mjs` memang menandai kamera empat contoh lama itu; yang ditiru kameranya hanya dua yang pertama.

## Daftar lihat per bidikan
- Dalam sepersekian detik jelas siapa, di mana, sedang apa, tanpa membaca takarir.
- Wajah utuh, tidak tertutup teks, tangan, benda, atau orang latar; benda bukti terlihat penuh dan terbaca.
- Ekspresi cocok dengan kalimatnya, termasuk muka orang yang **mendengar**.
- Latar terisi, warnanya beda dari set sebelumnya, tidak silau dan tidak gelap.
- Beda jelas dari bidikan sebelum dan sesudahnya: jarak, sudut, atau isinya. Lembarnya tidak boleh penuh orang berdiri menghadap kamera.
- Alurnya terbaca dari gambar saja: siapa melakukan apa kepada siapa, di mana, dan kapan berpindah.
- Gerak kameranya punya alasan (dari bukti ke reaksi, dari orang ke akibat), mulai dan berhenti halus.
- Tidak ada benda melayang, menembus, atau kaki di udara.
- Peragaannya benar menurut sumber, dan terjadi di tempat ceritanya.
- Ada paling sedikit tiga muka yang bereaksi tanpa bicara, dan satu gambar yang belum pernah ada di video lain (`beda`).

## Yang membuat video lolos atau gagal
Kalimat pertama adalah kejadian janggal atau tuduhan; ucapan tokoh menyusul di kalimat kedua; bukan penjelasan dan bukan pertanyaan. Siapa dan masalahnya jelas sebelum detik 8, ada yang rugi sebelum detik 11. Keadaan berbalik tiga kali atau lebih, dan tiap belokan diberi satu gambar dan satu reaksi supaya sempat dicerna; "terlalu cepat" adalah satu-satunya cacat yang jelas lebih sering di video sepi. Tiap saat ada satu pertanyaan yang menggantung. Tiap 2 sampai 4 detik ada yang berubah di layar. Ilmunya mematahkan dugaan atau datang setelah terbukti. Kalimat terakhir adalah kejadian, lelucon, atau gantungan. Dua petunjuk awal berbalik arti di akhir. Kalau naskahnya masih jalan tanpa ilmunya, ilmunya tempelan; kalau cuma lucu tanpa alasan di baliknya, itu sketsa: tulis ulang. Kejadiannya harus bisa terjadi sungguhan, narasinya mengalir seperti orang curhat, dan lucunya datang dari watak (`references/naskah.md` bagian 0; user pernah menolak video yang lolos pemeriksa karena tidak natural, lalu menilai video berikutnya "masih kureng" karena isinya hanya lelucon beruntun, kemudian meminta drama, karakter, editan, dan alur yang lebih kuat, jelas, dan unik).

## Suara
Urutan pilihannya: Gemini bila kuncinya ada (`python3 $S/scripts/gemini.py --uji`), rekaman user bila ia memberi, lalu cadangan di bawah, terakhir penutur gratis.
- **Cadangan saat jatah Gemini habis (pilihan user, supaya tidak terdengar seperti robot):** Google Cloud Text-to-Speech suara Chirp 3 HD (`texttospeech.googleapis.com`, pola namanya `id-ID-Chirp3-HD-Puck`, `-Kore`, dan seterusnya; pastikan lewat daftar suaranya), lalu Azure Speech. Untuk semua tokoh. Belum ada skripnya: buat satu berkas per kalimat lewat permintaan HTTPS, gabung menjadi `audio/narasi.mp3`, lalu pakai jalur "Suara user". Kuncinya disimpan user di Network secrets, tidak pernah di chat. Penutur gratis hanya kalau keduanya belum punya kunci, dan katakan itu.
- **Gemini (pilihan user, kunci gratis dari Google):** di naskah.json tulis `suara` dan `arahan` tiap tokoh, lalu `nada` tiap kalimat (`references/naskah.md`), jalankan `python3 $S/scripts/gemini.py` (satu permintaan per tokoh, dipotong per kalimat, jeda panjang dirapatkan), lalu `suara.py`. Model 3.8 membacakan teks **apa adanya**, jadi arahan hanya boleh di `arahan` dan `nada`, tidak pernah di dalam teks. Jatah gratisnya kecil (beberapa permintaan per menit, sekitar 10 sehari dilaporkan): selesaikan naskah dulu, jangan mengulang untuk coba-coba. Suara: Puck, Charon, Fenrir, Orus (laki-laki), Kore, Leda, Aoede, Zephyr (perempuan).
  - Kalimat punchline yang pengucapannya meragukan: minta 5 sampai 6 versi kalimat itu sekaligus dalam satu permintaan, pakai yang cocoknya tertinggi.
  - Pendengar otomatis kadang menulis kalimat satu atau dua kata dengan huruf asing (Arab, Khmer); baca bunyinya sebelum mengulang.
  - Kunci belum ada: minta user membuatnya di https://aistudio.google.com/apikey lalu menyimpannya di claude.ai lewat browser, menu environment > Edit > Network secrets: host `generativelanguage.googleapis.com`, nama header `x-goog-api-key`, Prefiks dikosongkan (bawaannya terisi Bearer, harus dihapus). **Jangan pernah meminta kunci ditempel di chat.** Sambil menunggu, kerjakan adegan dengan penutur gratis; waktunya terikat ke kata, jadi suaranya tinggal ditukar. Sesudah ditukar, jalankan lagi `cek.mjs` dan lihat lembarnya: bidikan pendek bisa jadi terlalu singkat.
- **Gratis bawaan:** jalan di mesin sendiri, 10 penutur, terdengar buatan; katakan itu ke user bila dipakai. `python3 $S/scripts/suara.py --contoh` membuat contoh semuanya.
- Satu tokoh satu penutur, tetap sama di semua episode.
- **Suara user:** taruh rekamannya di `audio/narasi.mp3`, `"suara": {"mesin": "berkas", "berkas": "audio/narasi.mp3"}`, naskah ditulis persis seperti yang diucapkan.
- **ElevenLabs:** hanya bila user meminta, karena memotong kuota akunnya. Periksa sisa kuota, hitung huruf naskah, buat satu kali saja untuk seluruh naskah, jangan mengulang sebagai percobaan. Lalu pakai cara berkas di atas.

## Batas
- Meniru mesin dan irama boleh; menyalin tokoh, nama, kalimat, atau alur tidak. Pemeriksa naskah menolak nama tokoh akun acuan dan kalimat yang sama persis dengan transkrip di `riset/tonton`.
- Perkiraan tren adalah perkiraan. Jangan pernah menjanjikan viral atau jumlah tayangan.
- TikTok, YouTube, atau situs menolak: lewati dan katakan, jangan diakali.
- Mendatar 16:9 atau gaya foto nyata di luar skill ini; katakan dan tawarkan skill lain.

## Jawaban akhir ke user
Singkat, dalam bahasa user: ceritanya tentang apa dan berapa detik, kenapa tema ini dipilih sekarang (dari riset), tiga pilihan judul, caption satu baris santai siap tempel (tanpa tautan dan penafian), sumber ilmunya untuk user, hal yang belum pasti (misalnya suara belum didengar langsung, hanya diuji pengucapan dan kerasnya), dan dua ide berikutnya.

## Berkas lain
`references/viral.md` bukti angka. `references/gaya.md` ukuran gambar dan suara. `references/benda3d.md` benda 3D dari foto dan cahaya sinematik. `references/masalah.md` kalau ada yang macet. `node alat/katalog.mjs` membuat ulang gambar katalog.
