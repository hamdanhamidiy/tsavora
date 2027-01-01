# Naskah

Naskah menentukan hampir segalanya. Urutannya: pilih mesin di `drama.md`, tulis **alur, belokan, rahasia, dan benang**, baru kalimatnya, lalu jalankan pemeriksa sampai bersih. Jangan membuat suara sebelum itu.

## 0. Harus terdengar seperti orang curhat
Video pertama skill ini lolos semua pemeriksaan, tetapi user menilainya tidak natural: suaranya seperti AI, dramanya tidak masuk akal, ilmunya ceramah, leluconnya tidak lucu. Bandingkan dua pembukaan dengan ilmu yang sama:
| Ditolak user | Penggantinya |
|---|---|
| "Balikin kuncinya, Pak! Ibu saya nunggu di terminal! Banjir selutut, motor mati, dan kuncinya malah dicemplungin ke kopi." | "Motor gue mogok kena banjir. Baru mau gue starter, kuncinya dicabut Pak Salim. Terus dikantongin." |
| Peragaan suntikan oleh perawat yang kebetulan lewat, lalu empat kalimat teori | "Nih, pegang. Botol kosong, tutupnya rapet. Coba remes." "Penyok." "Nah, ini yang penuh. Remes." |
- **Uji kewarasan.** Tiap kejadian harus bisa terjadi di gang rumahmu besok pagi, dan tiap orang punya alasan biasa untuk kelakuannya. Yang aneh cukup satu, dan alasannya terungkap. Orang waras mengantongi kunci, tidak mencelupkannya ke kopi.
- **Narasi mengalir.** Pencerita bercerita ke teman: pakai "terus", "mana", "ya", "tuh", "sih", "kan", kalimat 8 sampai 18 kata yang menyambung ke kalimat sebelumnya. Deretan kalimat 3 sampai 5 kata terdengar seperti slogan iklan.
- **Lucu dari watak dan keadaan, bukan dari celetukan.** Empat sumber yang aman: kebohongan kecil pencerita yang makin ketahuan; orang yang terlalu tenang; akibat yang diucapkan datar ("Istri saya nggak mau ngomong seminggu." "Enak sih, sepi."); fakta yang dikecilkan di awal lalu dibongkar orang lain di akhir ("telat tiga hari" menjadi "nunggak dua bulan"). Lelucon yang butuh teks penjelas dibuang.
- **Ilmu lewat tangan.** Yang paham menyuruh orang lain memegang, meremas, mencium, atau mencoba benda yang memang ada di situ; penjelasannya dua sampai empat kalimat pendek, dengan kata tetangga, bukan istilah buku. Istilah aslinya cukup di keterangan unggahan.
- **Rugi dan malu yang nyata.** Dua bulan gaji, sandal ditahan, ibu yang telanjur datang. Hindari taruhan besar yang tidak dipercaya.
- Paling banyak lima tokoh penting; yang cuma lewat boleh satu kalimat.
- Sesudah jadi, baca seluruhnya dengan suara di kepala. Kalimat yang tidak akan pernah diucapkan temanmu ditulis ulang.
Contoh utuhnya: `contoh/kunci-disita/` (naskah dan adegan).

## 0b. Cerita, bukan deretan lelucon
Video keempat lolos pemeriksa lama, lalu dinilai user "masih kureng". Bandingkan dengan acuan yang ditonton jutaan kali:
| Yang kurang | Di video itu | Di acuan |
|---|---|---|
| Sebab | Kejadiannya gila tanpa alasan (pisang dievakuasi) | Satu kejanggalan, semua orang bertingkah wajar |
| Napas | 66% kalimat cuma 1 sampai 3 kata, tiap baris punchline | 20 sampai 36% |
| Nada | Tokoh berteriak bergantian | @kacaurus 3% kalimat bernada seru |
| Taruhan | Tidak ada yang rugi kalau gagal | "Lunas Jumat atau bonnya Ibu titip ke bapak kamu" |
| Akhir | Lelucon terakhir | Ketahuan siapa dan **kenapa** |
| Gambar | Orang berbaris menghadap kamera | Benda bukti, belakang bahu, tempat kosong |
Karena itu tiga isian ini wajib untuk cerita, diisi **sebelum** kalimatnya:
```json
"taruhan": {"siapa": "bayu", "apa": "diusir hari Jumat"},
"rahasia": "Pak Salim yang mengisi tokennya, karena suara TV Bayu membuat kamarnya tidak sepi",
"petunjuk": [{"tanam": "s16", "petik": "s31", "isi": "tiap malam tembok diketok karena TV berisik"}]
```
Tes cepat: ceritakan ulang ke teman dalam tiga kalimat **tanpa satu lelucon pun**. Kalau dia tidak bertanya "terus siapa?", ceritanya belum ada.

Lelucon yang dipakai acuan, semuanya diucapkan serius: orang yang membela diri dengan alasan yang lebih memalukan; prioritas yang salah ("abis ini, sayang nasinya"); jawaban yang terlalu jujur; menghitung hal yang tidak perlu dihitung; lelucon lama yang kembali dengan arti baru. Sekitar satu atau dua per menit sudah cukup.

## 0c. Jelas dulu, baru menarik
Angka akun user sendiri (Januari 2027, empat video, 97% lebih penontonnya dari For You): tinggal 86 sampai 88% di detik 1, 63 sampai 70% di detik 3, **40 sampai 51% di detik 10**, 13 sampai 22% di akhir. Jadi yang harus dibenahi lebih dulu sepuluh detik pertama, dan di sana orang pergi karena belum paham atau belum peduli.
```json
"alur": ["Ibu kontrakan mematikan air sebelas menit tiap malam",
         "JADI Bayu mengajak semua orang mogok bayar",
         "TAPI ada garis kapur bertanggal di bawah kasurnya",
         "JADI Bayu mengira mau diusir",
         "PADAHAL airnya dimatikan untuk mencari bocor di bawah kamar itu",
         "TAPI uang tukang galinya ada di sewa yang tidak dibayar"],
"jelas": {"siapa": "s1", "masalah": "s1", "mau": "s8"},
"belok": [{"di": "s9", "isi": "garis kapur bertanggal"}, {"di": "s19", "isi": "meterannya masih muter"}]
```
- `alur`: 5 sampai 9 langkah. Mulai langkah kedua diawali **TAPI, PADAHAL, JADI, atau KARENA ITU**. "Terus" dan "lalu" ditolak: itu urutan waktu, bukan sebab. Paling sedikit dua TAPI.
- `jelas`: kalimat tempat penonton baru paham siapa dia (paling lambat detik 6), masalahnya (detik 8), dan dia mau apa (detik 22).
- `belok`: saat keadaan berubah arah. Yang pertama sebelum detik 11, tiga atau lebih untuk video 50 detik ke atas, dan tidak lebih dari 30 detik tanpa belokan.
- Paling banyak tiga orang muncul di 15 detik pertama. Orang baru dikenalkan **dengan perbuatan dan perannya**, bukan dengan nama saja; gambarnya dibantu teks `kenalan`.
- Pindah tempat atau hari selalu ditandai di kalimatnya ("malemnya", "Jumatnya", "besoknya") atau dengan `pil` di layar.
- Setiap 20 sampai 25 detik sebut lagi masalahnya dengan kata lain. Orang menonton sambil lalu.
- Kalimat penutup memanggil kembali satu kata dari kalimat pertama.
Uji sebelum merekam: baca hanya kalimat pertama tiap adegan. Kalau ceritanya masih bisa diikuti, alurnya sudah jelas.

## 0d. Alat dan pembeda
Sebelum kalimatnya, pilih dua atau tiga alat dari `drama.md` ("Alat yang membuat drama nempel") dan tulis satu hal yang hanya ada di cerita ini:
```json
"alat": {"tahu": {"di": "s4", "apa": "genset di lorong tertutup itu berbahaya"},
         "palsu": {"di": "s15", "apa": "malingnya mengaku, semua tertawa"},
         "pilihan": {"di": "s26", "untung": "diam, orang lain yang disalahkan", "benar": "mengaku"}},
"beda": "malingnya memayungi barang curiannya"
```
Pemeriksa menolak `ulang` yang kalimatnya tidak sama atau artinya tidak berubah. Alat ini saran, bukan syarat; cerita yang jalan tanpa alat jangan dipaksa.

## 1. Benang dulu
Penonton bertahan selama ada pertanyaan yang belum dijawab. Tulis daftarnya sebelum kalimat apa pun:
```json
"benang": [{"buka": "s1", "tanya": "kenapa saklarnya tidak boleh disentuh?", "jawab": "s20"},
           {"buka": "s9", "tanya": "Mas Guntur jadi diusir?", "jawab": "s26"}]
```
- Yang pertama terbuka sebelum detik 5. Yang baru dibuka **sebelum** yang lama dijawab. Pemeriksa menunjukkan detik mana yang kosong.
- Jawaban terakhir datang di 15% akhir. Sesudahnya paling banyak dua kalimat.
- Yang terbuka di kalimat terakhir boleh dibiarkan: dari 276 video, 28% yang teratas berakhir menggantung, yang terbawah 17%.
- Cerita bersambung: satu benang `"jawab": "lanjut"`, dibuka di kalimat terakhir.

## 2. Panjang
| Rumus | Detik | Kata |
|---|---|---|
| misteri-hangat, drama-ilmu, dibenci-menjaga (satu bagian) | **90 sampai 145** | 230 sampai 350 |
| akal-akalan, aturan-aneh | 80 sampai 160 | 200 sampai 380 |
| salah-paham | 75 sampai 110 | 190 sampai 270 |
| syarat-aneh | 50 sampai 90 | 130 sampai 230 |
| cara-kerja | 90 sampai 150 | 230 sampai 380 |
| fakta, kisah-nyata | 30 sampai 65 | 80 sampai 165 |
| strategi, versi lengkap | 180 sampai 540 | 450 sampai 1350 |
Di @kalbotau dan @nirnalar_official yang 90 detik ke atas jauh lebih banyak ditonton, tetapi @garispustaka_ meledak dengan 72 detik. Di 276 video pembanding, yang teratas bertengah 105 detik dan yang terbawah 88. Setelah dibandingkan dengan tetangga waktunya, 90 sampai 160 detik ditonton sekitar 1,4 kali lebih banyak daripada yang lebih pendek, dan di bawah 45 detik kurang dari separuhnya; di atas 160 detik turun lagi. Panjang itu harus diisi belokan dan napas, bukan isian: "terlalu cepat" lebih sering tercatat di video yang sepi. Di akun user yang masih baru, video 59 sampai 61 detik dan 122 detik sama-sama ditonton tuntas sekitar seperempat. Kalau ceritamu habis di detik 50, jangan dipanjangkan.

## 3. Kalimat
- Satu kalimat satu gagasan, 3 sampai 18 kata, selang-seling panjang dan pendek. Kalimat pertama paling banyak 12 kata, atau dua sampai tiga kalimat pendek yang menyambung.
- **Porsi dialog menurut mesin.** Di `misteri-hangat` pencerita memegang 60 sampai 75% kata, tokoh lain menyela pendek. Di `drama-ilmu` dan `syarat-aneh` separuh kata atau lebih diucapkan tokoh. Di `dibenci-menjaga` sekitar sepertiga. Di `akal-akalan` dan `aturan-aneh` narator dominan dan tokoh menyela satu baris. Narator hanya mengisi yang tidak bisa dikatakan orang: waktu, tempat, loncatan.
- Cara bicara tiap orang berbeda: satu memotong, satu berbelit, satu cuma dua kata. Tutup nama pembicaranya; kalau masih ketahuan siapa, dialognya sudah jadi.
- Bahasa lisan: "nggak", "udah", "malah", "ngapain". Hindari "merupakan", "tersebut", "kemudian", "namun".
- Tiap kalimat harus bisa digambar.
- Satu angka aneh per 20 sampai 30 kata (jam, harga, jumlah).
- Jangan menjelaskan lelucon. Jangan menutup dengan nasihat, ajakan, atau "jangan lupa follow".
- Angka dan singkatan: `{1652|seribu enam ratus lima puluh dua}`, `{VOC|ve o ce}`, `{RT|er te}`; kiri tampil, kanan diucapkan. Nama asing ditulis sesuai bunyi.

## 4. Ilmu di dalam cerita
`"ilmu": {"isi": "…", "sumber": ["https://…"], "kalimat": ["s18", "s19"]}`
- Di `misteri-hangat` ilmunya adalah **fakta yang mematahkan satu dugaan**: 6 sampai 12 detik, di 25 sampai 45% video, lalu langsung dipakai menyimpulkan ("berarti dia sengaja"). Tidak ada "jadi gini".
- Di `drama-ilmu` muncul setelah kejadiannya terbukti, kira-kira 45 sampai 75% video, 15 sampai 25 detik, dibuka santai ("Jadi gini.").
- Satu sebab, satu perbandingan rumah tangga, satu hal yang bisa dilakukan penonton besok.
- Diucapkan tokoh yang tadi dimarahi, kepada orang yang memarahinya, sambil orang itu mencoba sendiri bendanya, dan dipotong satu pertanyaan yang wajar ("Mahal nggak, Pak, itu?").

## 5. Pemeriksa
`python3 $S/scripts/periksa_naskah.py` di folder proyek. Semua "HARUS DIPERBAIKI" dibereskan; "SARAN" dibaca dan diabaikan hanya dengan alasan. Lalu baca keras-keras dalam hati dan jawab tiga pertanyaan:
1. Kalau berhenti di detik 8, apa yang membuatku kesal karena tidak tahu lanjutannya?
2. Siapa yang akan kutandai di kolom komentar, dan kenapa?
3. Kalimat mana yang bisa dibuang tanpa ada yang hilang? Buang.

Contoh yang lolos: `contoh/sebelas-menit/naskah.json` (dibenci-menjaga, utuh, **acuan utama: alur, belokan, penutup yang kembali ke awal**), `contoh/token-nambah/naskah.json` (misteri-hangat, utuh), `contoh/kunci-disita/naskah.json` (drama-ilmu, utuh, cara bicaranya natural), `contoh/gas-dapur/naskah.json` (drama-ilmu, utuh) dan `contoh/listrik-jeglek/naskah-1.json` (misteri-hangat, bagian 1 dari 3). Semuanya contoh bentuk, jangan dipakai ulang isinya.

## Fakta
- Klaim ilmu, sejarah, dan kisah nyata diperiksa lewat WebSearch sebelum direkam: dua sumber untuk klaim utama dan semua angka, tahun, nama. Tautannya di `sumber.md` dan `ilmu.sumber`.
- Sumber berbeda pendapat: pakai kata aman ("sekitar", "konon", "menurut warga") atau buang detailnya.
- Gambar juga klaim. Peragaan di `ruangUji` harus memperlihatkan hal yang sama dengan sumbernya.
- Keselamatan, kesehatan, uang, hukum: ikuti anjuran resmi (damkar, BMKG, PLN, OJK), jangan mengarang cara sendiri.
- Penjajahan, perbudakan, perang, bencana, agama: hormat. Korban nyata dan kasus hukum yang masih berjalan tidak dijadikan komedi.

## Berkas naskah.json
```json
{"judul": "…", "slug": "nama-berkas", "bahasa": "id", "fps": 30, "rumus": "misteri-hangat", "pencerita": "bayu", "bagian": 1, "dari": 3,
 "suara": {"mesin": "gratis", "penutur": 5, "tempo": 1.14, "ekor": 0.3, "tokoh": {"bayu": {"penutur": 5}, "guntur": {"penutur": 6, "tempo": 1.0}}},
 "alur": [], "jelas": {}, "belok": [], "taruhan": {}, "rahasia": "", "petunjuk": [], "benang": [], "ilmu": {},
 "kalimat": [
   {"id": "s1", "teks": "Jangan sentuh saklarnya!", "tokoh": "guntur"},
   {"id": "s2", "teks": "Jam lima pagi, dia nahan tangan orang.", "tokoh": "bayu", "batin": true}]}
```
- `tokoh` pada kalimat: suaranya berganti, mulut tokoh bernama sama di cerita.js bergerak, dan namanya tampil kecil di atas takarir dengan warnanya sendiri (otomatis bila dua tokoh atau lebih berbicara).
- **Pencerita "gue"**: isi `"pencerita"` dengan id tokohnya dan beri `"batin": true` pada kalimat narasinya. Suaranya sama, mulutnya diam, tanpa label nama. Kalimat yang benar-benar ia ucapkan ke orang lain ditulis tanpa `batin`.
- Narator orang ketiga: kalimat tanpa `tokoh`.
- `jeda` = sunyi sesudah kalimat (bawaan 0,16; sesudah tanda tanya 0,34). Beri 0,3 sampai 0,5 sebelum pengungkapan.
- `ekor` = sisa waktu sesudah kata terakhir: 0,1 kalau berputar ke awal, 0,8 sampai 1,2 kalau ada kartu "BERSAMBUNG".
- `tanpaTakarir: true` menyembunyikan takarir kalimat itu.
- Penutur gratis: 0 sampai 4 perempuan, 5 sampai 9 laki-laki. Narator bawaan 5; 8 lebih berat; 6 dan 9 paling berat; hindari 7 (pengucapannya paling lemah saat diuji). Anak-anak: 4 dengan tempo 1,12.
- **Gemini** (lihat SKILL.md bagian suara), terbukti dipakai di `contoh/kunci-disita`:
  - `"suara": {"mesin": "gemini", "tokoh": {"bayu": {"suara": "Puck", "arahan": "24-year-old Jakarta guy at a coffee stall, telling a close friend about his rotten morning. Casual slang, fairly quick, a wry smile in his voice"}}}`. Umur, asal, keadaan, watak; bahasa Inggris, satu sampai dua kalimat.
  - `"nada"` tiap kalimat: cara mengucapkannya, misalnya `"worried, then lowering his voice to admit something"`. Inilah yang membuatnya hidup; isi semua kalimat.
  - `"ucap"` (opsional): teks yang sama ditambah tanda `<sigh>`, `<laugh>`, `<chuckle>`, `<gasp>`, `<short pause>`. Paling sering dipakai: `<short pause>` tepat sebelum punchline.
  - Supaya tidak menambah kata sendiri, akhiri arahan dengan `"Says exactly the written words, adds nothing, no filler words"`.
  - `"diam"` (opsional): jeda terlama di dalam kalimat, bawaan 0,38 detik; 0,5 sampai 0,7 sebelum punchline.
- Suara lain: `{"mesin": "berkas", "berkas": "audio/narasi.mp3"}` untuk rekaman user atau ElevenLabs; waktunya dicocokkan otomatis dengan naskah.
