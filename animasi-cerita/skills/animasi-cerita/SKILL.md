---
name: animasi-cerita
description: Studio video animasi cerita pendek yang langsung jadi (MP4 1080x1920 dengan suara) untuk TikTok, Reels, dan Shorts. Tokoh kartun di dunia 3D, puluhan tempat, 210 lebih benda rinci, dan orang berbaju zamannya, untuk drama khas Indonesia, sejarah, sains, dan pendidikan. Cukup menulis naskah; sudut kamera, tempat, benda, suara, dan rendernya dikerjakan satu perintah pemandu yang sama di model mana pun. Pakai tiap kali user minta video animasi cerita, drama animasi lucu atau sedih, cerita kampung, fakta atau pengetahuan yang dibuat cerita, animasi sejarah, animasi pelajaran, kartun narasi, channel faceless, video seperti kacaurus, nirnalar, ploxbox, saktibayang, howcomeid, atau Ricks Clips, cerita bersambung, "buatkan video untuk channel saya", "buat episode baru", "riset video yang lagi viral", "ide konten yang bakal viral", atau menyebut animasi-cerita, walau topiknya belum ada.
---

# Animasi Cerita

Tugasmu dua: **menulis cerita yang bagus**, lalu **membetulkan papan gambarnya**. Sudut kamera, susunan bidikan, suara, render, dan pemeriksaan dikerjakan pemandu. Jangan menulis mesin, adegan, atau skrip render sendiri dari nol.

## Cara kerja: satu perintah, diulang sampai SELESAI
`S` = folder tempat SKILL.md ini berada. `P` = folder proyek baru di folder kerja, misalnya `./animasi/krakatau` (jangan di dalam `S`).

```bash
node S/scripts/kerja.mjs P
```

Tiap dijalankan, pemandu mengerjakan semua yang bisa dikerjakan sendiri, lalu mencetak:
- `== LANGKAH n dari 8 ==` dan keadaannya,
- `KERJAKAN SEKARANG:` **satu** hal yang harus kamu kerjakan,
- `SESUDAH ITU jalankan:` perintah berikutnya, lengkap. Salin persis.

Ulangi sampai ia mencetak **`== SELESAI ==`** dan jalur MP4-nya. Itu satu-satunya tanda selesai.

| Langkah | Pemandu mengerjakan | Kamu mengerjakan |
|---|---|---|
| 1 siapkan | menyalin mesin, memeriksa alat | memasang yang disebut kurang |
| 2 naskah | merapikan bentuk, memeriksa cerita | **menulis `naskah.json`** |
| 3 papan | menebak tempat, orang, perbuatan, benda tiap kalimat | **membetulkan `papan.json`**, terutama baris bertanda `?` |
| 4 gambar | mencoba ratusan sudut kamera, menulis `cerita.js`, memeriksa, mengganti sendiri sudut yang gagal | membetulkan yang masih disebut |
| 5 lihat | membuat lembar contoh gambar | **membuka semua lembar dan menilainya** |
| 6 suara | membuat dan memeriksa ucapan | memilih suara bila Gemini tidak ada |
| 7 render | merender di latar, bisa dilanjutkan | menunggu, menjalankan lagi |
| 8 periksa | mengukur hasil akhir | membuka `out/qc-*.jpg`, mengirim MP4 |

## Aturan yang tidak boleh dilanggar
1. **Jangan berkata "selesai" sebelum `== SELESAI ==` tercetak.** Kalau terhenti, sebut langkah ke berapa dan kenapa, apa adanya.
2. **Jangan melompati langkah 3 dan 5.** Di dua langkah inilah bagus atau jeleknya gambar ditentukan. `--papan-ok` dan `--lembar-ok` berarti kamu sungguh sudah membaca dan melihatnya.
3. `HARUS DIPERBAIKI` berarti diperbaiki, bukan dicatat. Pemandu sudah mencoba sudut lain sendiri, jadi yang masih disebut biasanya salah isi: ganti tempat, orang, atau bendanya di `papan.json`. `--lanjut` hanya sesudah tiga kali mencoba, dan sisanya disampaikan ke user.
4. Jangan membuat video pengganti dengan cara lain (moviepy, PIL, gambar diam, teks bergerak) kalau ada yang macet. Katakan macetnya di mana.
5. Nama tempat, benda, tokoh, dan perbuatan diambil dari daftar, tidak dikarang: `node S/scripts/kerja.mjs P --pilihan` (semuanya) atau `node S/scripts/kerja.mjs P --cari "kereta uap"`.
6. Jangan pernah meminta kunci API ditempel di chat. Jangan menjanjikan viral.
7. Kerjakan tanpa meminta persetujuan di tiap tahap. Bertanya hanya untuk hal yang mustahil ditebak. User berkata "buat video" saja: pilih sendiri topiknya.

## Langkah 2: menulis naskah
Waktu terbanyak dipakai di sini. Editan rapi tidak menyelamatkan cerita biasa.

**Cari bahannya dulu.**
- Ada internet: `references/riset.md` (`python3 S/scripts/riset.py pantau`, `tonton`, `nyata`), lalu pilih ide dengan `references/ide.md`. Fakta diperiksa di dua sumber; tautannya masuk `"sumber"`.
- Tidak ada internet: pakai bahan dari user atau yang benar-benar kamu ketahui, dan katakan ke user mana yang belum diperiksa.

**Pilih bentuknya.**
| Permintaan | `genre` | Baca dulu |
|---|---|---|
| Sejarah, tokoh, peristiwa nyata | `sejarah` | `references/genre.md` |
| Ilmu, tubuh, teknologi, pelajaran | `sains` | `references/genre.md` |
| Drama, lucu, sedih, misteri, "episode baru" | `drama` | `references/drama.md`, `references/semesta.md`, `references/naskah.md` |

**Yang membuat cerita ditonton sampai habis:**
- Kalimat pertama adalah kejadian janggal atau tuduhan, bukan pertanyaan, bukan "tahukah kamu", bukan sapaan. Siapa dan masalahnya jelas sebelum detik 8.
- Keadaan berbalik tiga kali atau lebih, masing-masing **karena** yang sebelumnya (TAPI, JADI), bukan "lalu, lalu".
- Ada yang akan rugi. Ada satu pertanyaan yang selalu menggantung. Ada satu fakta atau ilmu yang mematahkan dugaan.
- Kalimat terakhir adalah kejadian, gantungan, atau lelucon datar; bukan nasihat, ajakan, atau rangkuman.
- **Tiap kalimat bisa digambar**: siapa, sedang apa, di mana, benda apa. "Warga lari ke bukit membawa anaknya" bisa digambar; "peristiwa itu sangat berdampak" tidak.
- Kalimat pendek, 6 sampai 12 kata, seperti orang bercerita. Baca keras-keras; yang kaku ditulis ulang.

Sejarah dan sains 28 sampai 75 detik (12 sampai 18 kalimat); drama 90 sampai 145 detik (25 sampai 40 kalimat, lebih dari seperempatnya dialog). Kerangka `naskah.json` dicetak pemandu. Contoh jadi: `references/contoh/kereta-1867` (sejarah), `references/contoh/vaksin` (sains), `references/contoh/sebelas-menit` (drama).

## Langkah 3: membetulkan papan
`papan.json` berisi satu baris untuk tiap kalimat: `tempat`, `siapa`, `laku` (perbuatan), `rasa` (muka), `pegang`, `benda`, `kejadian`, `penanda`, `layar`. Isinya tebakan dari kata kunci; kamu yang paham ceritanya. Untuk tiap baris tanyakan: **kalau videonya tanpa suara, apakah gambarnya menceritakan kalimat ini?**
- Kalimat tentang benda: bendanya yang tampil, bukan orang berdiri membicarakannya.
- Kalimat tentang kejadian: isi `kejadian` (letus, tsunami, gempa, kebakaran, hujan, ledak, sorakSorai, lariPanik, lampuMati, waktuBerlalu, …).
- Sejarah: tempat dan orangnya dari zaman itu. Sains: bagian ilmunya terjadi di `dalamTubuh`, `dalamSel`, `irisanTanah`, `antariksa`, `labKimia`, bukan di panggung terus.
- Tempat berganti paling sedikit tiga kali untuk video di atas 40 detik.
- Angka penting memakai `papan`, bentuknya persis salah satu dari ini: `{"jenis": "angka", "ke": 4800, "akhiran": " KM"}`, `{"jenis": "banding", "isi": [["Cikar", 4], ["Kereta", 30]]}`, `{"jenis": "linimasa", "isi": [["1864", "Rel dibangun"], ["1867", "Kereta jalan"]]}`, `{"jenis": "langkah", "isi": ["Air mendidih", "Uap mendorong piston"]}`.
- Benda yang punya ragam memakai `opsi`: `{"model": "molekul", "opsi": {"jenis": "kafein"}, "label": "KAFEIN"}`. Ragamnya dicetak oleh `--cari "molekul"`.
- `laku` adalah gerak badan (tunjuk, lari, minum), `rasa` adalah muka (senyum, takut, lelah). Jangan mengubah `id` dan `teks`.
- Kiasan jangan digambar apa adanya: "sekejap mata" bukan gambar mata, "merah darah" bukan sel darah.

Contoh membetulkan. Kalimat: "Kapal uap Berouw terlempar tiga kilometer masuk ke hutan."
```json
ditebak:    {"tempat": "dekKapal", "siapa": ["petaniJawa"], "laku": "pikir", "benda": [{"model": "kapalUap"}]}
dibetulkan: {"tempat": "hutanHujan", "siapa": ["petaniJawa"], "laku": "tunjuk", "rasa": "kaget", "benda": [{"model": "kapalUap", "label": "KAPAL BEROUW"}], "papan": {"jenis": "angka", "ke": 3, "akhiran": " KM"}}
```

Ingin mengatur satu bidikan sendiri: sunting barisnya di `cerita.js` (`references/adegan.md`). Sesudah disunting tangan, pemandu tidak menimpanya lagi.

## Langkah 5: menilai lembar
Buka tiap `out/lembar-N.jpg` dengan alat pembaca gambar. Satu bidikan lolos kalau:
- sekejap jelas siapa, di mana, sedang apa, tanpa membaca tulisannya;
- wajah dan benda utamanya utuh, tidak tertutup teks, tangan, atau orang lain;
- orang, baju, bangunan, dan kendaraannya sezaman; muka cocok dengan kalimatnya;
- beda jelas dari bidikan sebelum dan sesudahnya; lembarnya tidak penuh orang berdiri menghadap kamera;
- latarnya terisi; tidak ada benda melayang, menembus, atau bagian kosong yang luas.

Ada yang tidak lolos: ubah baris kalimat itu di `papan.json`, jalankan lagi dengan `--papan-ok`. Biasanya satu sampai tiga putaran. Kalau kamu tidak bisa melihat gambar, pakai catatan terukur yang dicetak pemandu dan sampaikan itu ke user.

## Langkah 6: suara
Urutannya: Gemini bila kuncinya ada (dipakai sendiri oleh pemandu), rekaman suara user, lalu penutur gratis. Penutur gratis terdengar seperti robot: pakai hanya bila user setuju atau untuk draf, dan katakan. Tanpa internet dan tanpa rekaman: `--tanpa-suara`, dan katakan juga. Rinciannya di `references/suara.md`.

## Kalau tidak ada terminal
Skill ini perlu menjalankan Node dan Chrome. Di chat yang tidak bisa menjalankan perintah, tulis `naskah.json` dan `papan.json` selengkapnya (nama-nama sah ada di `references/genre.md`), kirim keduanya, dan katakan apa adanya bahwa videonya harus dirender di alat yang punya terminal: Claude Code, Codex, atau Gemini CLI, dengan perintah pemandu di atas. Jangan mengganti dengan video buatan alat lain.

## Permintaan lain
| User meminta | Kerjakan |
|---|---|
| "Riset dulu", "ide yang bakal viral" | `references/riset.md` dan `references/ide.md`; jawab apa yang meledak dan kenapa, lima ide siap jadi. Jangan membuat video |
| "Buat naskahnya dulu" | sampai langkah 2, kirim naskah |
| "Buat 3 bagian" | tulis ketiga naskah sekaligus, periksa semuanya, lalu kerjakan satu per satu |
| Kiriman tautan atau video | `python3 S/scripts/riset.py tonton <tautan>`, pelajari cara berceritanya, buat cerita **baru** |
| Revisi | ubah baris yang diminta di `naskah.json`, `papan.json`, atau `cerita.js`, jalankan pemandu lagi; hanya bidikan yang berubah (dan tetangganya) yang dirender ulang, sudut kamera bidikan lain tetap. Menambah atau mengganti benda mengulang semua bidikan di tempat itu, karena bendanya ikut terlihat |

Bawaan: bahasa Indonesia, 9:16, 30 fps, suara berbeda tiap tokoh, tanpa musik latar, tanpa logo. Musik hanya bila diminta, dari lagu user atau berlisensi (`"musik": {"berkas": …}`). Warga **Kontrakan Sembilan Pintu** (`references/semesta.md`) adalah tokoh tetap untuk drama. Menyalin tokoh, nama, atau kalimat akun lain tidak boleh. Mendatar 16:9 atau gaya foto nyata di luar skill ini.

## Jawaban akhir ke user
Singkat, dalam bahasa user: ceritanya tentang apa dan berapa detik, tiga pilihan judul, satu baris caption siap tempel, sumber faktanya, yang belum pasti atau tersisa (`masalah-tersisa.md`), dua ide berikutnya. Kirim MP4-nya. Kalau ada memori lintas chat, simpan topik, tokoh, tempat, dan ilmu yang sudah dipakai supaya tidak terulang.

## Berkas lain
`references/genre.md` peta topik ke tempat, benda, dan tokoh. `references/adegan.md` menulis bidikan sendiri. `references/benda3d.md` membuat benda yang belum ada dari foto aslinya. `references/viral.md` bukti angka. `references/gaya.md` ukuran gambar dan suara. `references/channel.md` paket unggah. `references/masalah.md` kalau macet. `references/contoh/BACA.md` mana contoh yang ditiru untuk apa. Gambar katalog: `references/katalog-*.jpg`.
