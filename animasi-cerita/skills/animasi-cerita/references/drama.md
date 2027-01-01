# Mesin drama

Tulang yang sama di hampir semua video yang meledak: **masalah receh yang terasa genting + seseorang yang dihakimi + kebenaran yang membalik semuanya.** Ilmunya jadi kunci pembalik, bukan pelajaran di ujung. Pilih satu mesin, isi kolomnya, baru menulis kalimat. Nama mesin dipakai di `"rumus"` pada naskah.json.

| Mesin | Pakai kalau | Yang ditunggu penonton | Detik |
|---|---|---|---|
| `misteri-hangat` (bawaan) | ada kejanggalan kecil di kontrakan | siapa, dan kenapa? | 90–140 |
| `dibenci-menjaga` | ada orang yang melakukan hal menyebalkan berulang-ulang | dia sebenarnya menjaga apa? | 90–150 |
| `akal-akalan` | ada penipuan atau fitnah kecil khas kampung | bagaimana dia ketahuan? | 80–160 |
| `drama-ilmu` | ada bahaya yang larangannya berlawanan dengan naluri | siapa yang benar? | 90–140 |
| `salah-paham` | satu perbuatan tampak jahat, satu benda membongkar | apa artinya sebenarnya? | 75–110 |
| `syarat-aneh` | dua orang, satu pengakuan telak | buat apa syaratnya? | 50–90 |
| `aturan-aneh` | dunia dengan satu aturan gila | bagaimana nasib si pengecualian? | 90–150 |
| `cara-kerja` | benda atau ruang dibangun dari nol | masalah apa lagi sesudah ini? | 90–150 |
| `strategi`, `kisah-nyata` | lihat bawah | langkah berikutnya? selamat atau tidak? | 180+ / 30–65 |

**Yang sedang kencang** saat riset 1 Januari 2027, diurut tayangan per hari dari 285 video berumur di bawah 30 hari: dibenci lalu ternyata benar (21,8 jt dalam dua hari), "di kota ini…" (empat video 4,8 sampai 12,4 jt), ruang sempit yang muat banyak (5,5 dan 6 jt), fitnah dan akal-akalan kampung (6,2 dan 5,7 jt), bahaya di tempat kerja (3,2 jt dua kali). Daftar ini basi dalam hitungan minggu: jalankan `riset.py pantau` dan baca tabel "Paling kencang".

## Empat hal yang berlaku di semua mesin
1. **Alurnya bisa diceritakan ulang dengan TAPI dan JADI.** Tulis dulu di `"alur"`, 5 sampai 9 langkah. Kalau sambungannya cuma "terus" dan "lalu", itu daftar kejadian, bukan cerita. Di @nirnalar_official yang berbalik tiga kali atau lebih ditonton 3,7 juta, yang kurang 726 ribu; di gabungan semua akun bedanya kecil, jadi belokan itu supaya ceritanya jelas dan tidak datar, bukan jimat.
2. **Penonton baru paham di detik 8**: siapa dia, apa masalahnya, lalu dia mau apa (paling lambat detik 22). Separuh penonton akun user sudah pergi di detik 10.
3. **Semua orang punya alasan, dan penonton diberi waktu mencernanya.** Satu-satunya cacat yang jelas lebih sering di video sepi adalah terlalu cepat (30% lawan 20%). Satu belokan, satu gambar, satu reaksi, baru lanjut.
4. **Akhirnya kejadian, lelucon, atau gantungan.** Dari 276 video pembanding: gantung 28% di yang teratas dan 17% di yang terbawah, lelucon 17 dan 8, haru polos 13 dan 26, nasihat 2 dan 7.

## 1. `misteri-hangat`: kejanggalan kecil, rahasia orang dekat (BAWAAN)
Dari 250 video @kacaurus yang dibaca transkripnya satu per satu. Nama lamanya `komedi-kampung`. Yang ditunggu penonton bukan leluconnya, melainkan "siapa, dan kenapa?".
| Porsi | Isi | Contoh bentuk (buatan sendiri) |
|---|---|---|
| 0–6% | Pencerita sudah tertuduh atau menemukan hal yang mustahil. Satu kalimat, satu angka. | "Gue dituduh nyolong listrik, gara-gara token gue nggak pernah habis." |
| 6–20% | Kenapa ini masalah **buat dia**: kecil, pasti, ada harinya. | "Jumat kamu jelasin. Kalau nggak bisa, kamar lima saya kosongin." |
| 20–50% | Menyelidiki dengan benda. Dugaan 1 salah karena sebuah fakta; **di sinilah ilmunya**. Tersangka dicoret satu-satu, termasuk pelaku aslinya, dengan alasan yang masuk akal. | Token dikunci ke satu meteran, jadi yang mengisi sengaja. Pak Salim dicoret duluan: "dia benci sama gue". |
| 50–70% | Menjebak atau mengintip. Nyaris gagal, dan yang muncul bukan yang diduga. | TV dimatikan, tembok diketok: "Kok nggak berisik?" |
| 70–90% | Ketahuan. Mengelak dengan alasan konyol, lalu **satu kalimat jujur yang pendek**. Petunjuk lama berbalik arti. | "Sebelum kamu pindah ke sini, sebelah saya kosong dua tahun." |
| 90–100% | Akibat kecil yang terlihat, lalu kalimat datar yang mengulang lelucon awal. | "Kecilin." "Ya jangan kecil-kecil amat." |

- **Rahasia ditulis sebelum kalimat pertama**, di `"rahasia"`. Rahasia yang bagus membuat kelakuan paling menyebalkan di awal menjadi bentuk perhatian. Narator tidak pernah mengucapkannya utuh.
- **Dua petunjuk ditanam lalu dipetik** (`"petunjuk"`), menyamar jadi keluhan, lelucon, atau detail lewat.
- **Tiap tersangka dicoret oleh fakta**, dan reaksinya satu kalimat yang hanya dia yang bisa mengucapkan.
- **Tidak ada yang berteriak lucu** (di @kacaurus 3% kalimat bernada seru). Orangnya serius; keadaannya yang konyol. Pencerita ikut salah.
- Gilir pelakunya: yang paling galak; si pencerita tanpa sadar; semua orang sedikit-sedikit; yang menyuruh mencari; yang sudah dicoret duluan; bukan manusia. Cerita yang pelakunya sudah tertebak termasuk yang paling sepi di akun itu.

## 2. `dibenci-menjaga`: satu kampung membenci orang yang menjaga mereka
Dari drama bersambung @nirnalar_official (bagian pertamanya 21,8 dan 11,6 juta) dan kerabatnya di @garispustaka_. Nama lamanya `sedih`. Contoh utuh: `contoh/sebelas-menit`.
| Porsi | Isi |
|---|---|
| 0–8% | Satu kalimat kejadian, langsung disusul teriakan orang yang dirugikan. Perbuatannya **berangka dan berulang**: sebelas menit, tiap jam sepuluh. |
| 8–25% | Dua atau tiga orang yang dirugikan, masing-masing dengan kerugian kecil yang nyata. Yang dituduh cuma menjawab pendek dan tidak menjelaskan. |
| 25–45% | Kebencian jadi gerakan: grup, petisi, video. Angkanya naik di layar (`hp`, `komentar`). Penonton ikut setuju. |
| 45–60% | Kejanggalan: benda yang tidak cocok dengan tuduhan (garis kapur bertanggal, buku catatan, dua gelas). Niat baiknya disalahpahami lagi. |
| 60–80% | Bahayanya nyata dan terlihat. Ilmunya keluar dari mulut orang yang paham, sambil menunjuk bendanya. |
| 80–92% | **Kerugian yang disebabkan para pembenci sendiri**, diucapkan datar tanpa menyalahkan: "Saya nungguin hari Jumat." Ini kalimat yang dikutip orang. |
| 92–100% | Adegan pembuka diulang dengan arti baru, lalu satu angka dari awal dijelaskan. |

- Dia tidak membela diri, dan alasannya masuk akal: takut orang panik, malu, atau sudah bilang dan tidak didengar. Kalau tidak ada alasannya, penonton kesal pada penulis.
- **Tidak ada yang bertanya "kenapa?"** sampai terlambat. Itulah temanya; jangan diucapkan sebagai nasihat.
- Versi penonton-tahu-duluan (11,6 jt): narator membocorkan satu fakta ke penonton saja di detik 5 sampai 15. Sejak itu tiap hinaan terasa panas.
- Dua bagian: bagian 1 berhenti saat dia disingkirkan dan **bendanya ditemukan**, tepat sebelum bahayanya datang.
- Sedih saja tidak cukup. Video melankolis tanpa lawan di akun yang sama hanya 63 sampai 92 ribu.

## 3. `akal-akalan`: penipu kampung bertemu orang yang tenang
Dari 24 video @saktibayang: tengahnya 170 ribu, tetapi tiga dari bentuk ini 5,1 sampai 6,2 juta. Narator orang ketiga, kalimat sangat pendek, tiap kalimat satu gambar.
| Porsi | Isi |
|---|---|
| 0–5% | Tuduhan atau tipuan + **angka uang**, langsung jalan. "Uang kas enam belas juta hilang, dan kuncinya cuma satu." |
| 5–40% | Akalnya diperlihatkan langkah demi langkah: saksi datang satu-satu, tiap orang dengan nama di layar (`kenalan`) dan satu benda khas. Ceritanya cocok semua, **terlalu cocok**. |
| 40–55% | Siapa yang untung kalau tuduhan ini berhasil? Motifnya muncul sebagai satu benda (peta tanah, kuitansi, engsel baru). |
| 55–85% | Tokohnya tidak marah. Dia bertanya hal sepele yang cuma bisa dijawab orang yang benar-benar ada di sana. Ceritanya runtuh satu-satu; **ilmunya** dipakai di sini: garis pandang, nomor seri, berat jenis, bekas sekrup. |
| 85–100% | Penipunya kena akalnya sendiri, seukuran kesalahannya. Kalimat terakhir datar. |

- Berhenti di tengah untuk dua bagian: tepat saat dia bilang mau bertanya. Yang teratas di akun itu berakhir menggantung begitu.
- Lelucon dua atau lebih per video: 219 ribu lawan 49 ribu di akun itu. Sumbernya akibat, bukan celetukan.
- Jangan mengajarkan cara menipu yang bisa langsung ditiru; perlihatkan cara **membongkarnya**.

## 4. `drama-ilmu`: orang yang benar terlihat paling salah
Dari @ceritapantesan. Tiga tokoh bicara atau lebih: 82 ribu, fakta bernarasi: 4 ribu, di akun yang sama.
| Bagian | Porsi | Isi |
|---|---|---|
| Kejadian + teriakan | 0–5% | Satu kalimat kejadian (siapa menahan siapa), lalu larangan, protes, atau permintaan tolong. |
| Kenalan | ±detik 9 | Baru sesudah itu: siapa dia, **dalam satu napas dengan taruhannya**. Bentuknya: "Ini Bayu. Hari kedua kerja, satu mobil sama bosnya." |
| Yang salah | 5–25% | Orang yang paham melakukan kebalikan dari akal sehat: melarang, membuang, mengempesi, menjauh. |
| Dihakimi | 25–50% | Dua atau tiga orang memarahi dengan alasan yang masuk akal. Taruhannya uang, waktu, nyawa, atau malu. |
| Terbukti | 50–60% | Kejadian membuktikan tanpa ceramah. Semua diam. |
| "Jadi gini" | 60–80% | 15 sampai 25 detik ilmu, diperagakan. Satu sebab, satu perbandingan dapur. |
| Ditebus | 80–100% | Yang memarahi membayar malunya dengan cara lucu. Kalimat terakhir mengembalikan lelucon awal. |

- **Varian darurat kerja** (3,2 jt dua kali, 2,6 jt): bahayanya sudah terjadi di detik 0, korbannya orang yang paling tidak berpengalaman, dan larangannya berlawanan dengan naluri ("jangan ditarik", "jangan direm"). Hitungan naik di layar: kedalaman, menit, jarak.
- **Peringatan yang selalu terpotong** tiga kali; saat ditanya kenapa tidak bilang, jawabannya menampar.
- **Jawab keberatan penonton** dalam satu tukar kata ("kenapa nggak dikasih tanda?").
- **Tukar peran** di akhir: yang paling galak kini berdiri di posisi itu dan tidak didengar juga.

## 5. `salah-paham`: satu benda membongkar semuanya
Dari @garispustaka_ (60 sampai 80 detik, narator orang ketiga) dan delapan video kiriman user.
| Porsi | Isi |
|---|---|
| 0–10% | Perbuatan yang paling kelihatan salah, di depan orang banyak, di saat terburuk. |
| 10–30% | Dua orang memarahi dengan alasan masuk akal. **Penghasut paling keras justru yang bersalah**, dan terlihat paling peduli. |
| 30–60% | Tokohnya menunjukkan **tiga bukti berurutan, makin sempit**: yang umum, yang bertanggal, lalu ucapan pelakunya sendiri. |
| 60–85% | Satu kalimat yang membalik arti perbuatan tadi ("bukan supaya A, tapi supaya B"). Penghasut mengelak lewat gerak tubuh kecil. |
| 85–100% | Akibatnya seukuran kesalahannya, lalu benda dari kalimat pertama muncul lagi dengan arti baru. |

Tulis kalimat pembaliknya **lebih dulu**, lalu susun mundur. Ilmunya modus, hak, atau cara membuktikan: salah transfer, lembur palsu, nota dan chat, foto bertanggal. Varian diam yang menunggu: korban tahu dari awal, tersenyum, dan memuji.

## 6. `syarat-aneh`: satu pengakuan, satu syarat
Dari 38 video dialog @cheff_tiktok (tertinggi 22,6 juta; tengah seluruh 188 videonya 201 ribu, jadi ledakannya jarang).
| Porsi | Isi |
|---|---|
| 0–6% | Pengakuan telak kepada orang yang seharusnya marah. "Bu, saya mau pindah. Kontrakan ini bikin saya sial." |
| 6–20% | Yang mendengar **tenang**, malah setuju, lalu memberi satu syarat kecil yang aneh, ada tenggatnya. |
| 20–65% | Syarat dijalani tiga kali, tiap kali satu hal kecil berubah. Penonton melihat perubahannya sebelum tokohnya sadar. |
| 65–90% | Dia kembali, dan yang keluar dari mulutnya sudah lain. Yang memberi syarat tidak menjelaskan; dia bertanya. |
| 90–100% | Satu kalimat yang membuat syarat tadi masuk akal, atau ternyata pemberi syarat pernah menjalaninya sendiri. |

Sepupunya: **sandiwara yang baik** (11,5 dan 12,5 jt): seseorang pura-pura gagal, jatuh, atau bodoh supaya orang lain tidak malu, dan satu orang saja yang tahu. Dialognya 60% ke atas, dua tokoh, nyaris satu tempat; karena itu kamera dan mukanya harus kaya.

## 7. `aturan-aneh`: satu aturan gila, dipatuhi serius
Dari @ploxbox.id (59 video, lima di atas 5 juta) dan @zukoanimate (paling banyak dibagikan dari semua akun). Nama lamanya `absurd`.
| Porsi | Isi |
|---|---|
| 0–3% | Aturannya, satu kalimat. "Di gang ini, utang muncul di dahi orangnya." |
| 3–15% | Tiga contoh cepat, makin parah, masing-masing satu gambar. |
| 15–20% | "Masalahnya, aku…": si pengecualian dan rahasianya. |
| 20–75% | Aturannya **konsisten** dan menutup jalan keluarnya satu per satu. Orang lain memanfaatkan atau menghukumnya. |
| 75–100% | Aturan yang sama dibaca terbalik menjadi haru atau sindiran. Kalimat terakhir membuka pertanyaan baru. |

Yang berakhir menggantung di akun itu: 912 ribu, yang tuntas 140 ribu. Jangan menambah aturan kedua di tengah jalan: di video sepinya, catatan yang berulang adalah aturan dunianya kurang jelas atau baru diterangkan belakangan. Sindirannya tentang kebiasaan manusia, bukan orang atau kelompok sungguhan.

## 8. `cara-kerja`: kamu membangun, kamu yang kena
Dari @howcomeid (55 video, tengahnya 1,7 jt), @kapten.arsitek, @kalbotau, @biarngeh_. Pembuka bentuknya: **"Kalau kamu X, kamu udah punya Y. Tapi Z."** Rantai 8 sampai 12 kali: masalah → perbaikan → masalah baru.
- Masalah jelas dalam 3 detik: 2,3 jt lawan 1,5 jt di @howcomeid. Berbalik tiga kali atau lebih: @kalbotau 1,2 jt lawan 50 rb, @kapten.arsitek 236 lawan 26 rb.
- Istilah disebut **sesudah** fungsinya terlihat ("ini namanya lunas").
- Musuh pribadi yang lucu sepanjang video (warga yang selalu nebeng). Di @kapten.arsitek yang punya tokoh bernama 725 rb, yang tidak 116 rb; lelucon dua atau lebih 951 rb lawan 29 rb.
- Yang paling naik sekarang: **ruang atau uang yang terlalu sedikit** (kamar 2×3, tanah 6×12, tanah segitiga) dan dari kecil menjadi raksasa. Penutupnya bentuk "Selamat, kamu udah punya…" disusul satu masalah terakhir.
- Dari tampak samping atau potongan (`irisan`), kamera meluncur lewat `kamera.jalur`, hampir tanpa potongan keras.

## 9. `strategi` dan `kisah-nyata`
**strategi** (@sisipintar, 6 sampai 8 menit; tiga yang diukur 3,0 sampai 8,5 juta): tokoh tersudut, tiap langkah dijelaskan sebelum hasilnya terlihat. Ilmunya psikologi, hukum, atau fisika. Balasannya membuka kebenaran, bukan melukai orang.

**kisah-nyata** (@vinnn.ai): tanggal, nama, tempat di kalimat pertama, lalu detik per detik keputusannya. Hanya kisah yang diliput media tepercaya, bukan kasus hukum yang berjalan, bukan anak sebagai korban, tanpa menambah adegan yang tidak dilaporkan. Sebutkan **satu ukuran yang membuat cara biasa mustahil** dan perlihatkan terus di layar. Sejarah yang dibacakan datar kalah: @cerita.indonesia7 tengahnya 11 ribu. Beri satu orang, satu keputusan, satu lawan.

## Kalimat pertama
| Pola | Contoh bentuk | Cocok untuk |
|---|---|---|
| Kelakuan berulang + akibat buat gue | "Ibu kontrakan gue tiap jam sepuluh malem matiin air. Pas gue lagi sampoan." | 2 |
| Kegiatan biasa + janggal | "Gue lagi nyuap mi pas satu kontrakan gelap." | 1 |
| Tertuduh + angka | "Gue dituduh nyolong listrik, gara-gara token gue nggak pernah habis." | 1, 3 |
| Pengakuan telak | "Bu, saya mau pindah. Kontrakan ini bikin saya sial." | 6 |
| Aturan gila | "Di kampung ini, yang bohong suaranya jadi pelan." | 7 |
| Kalau kamu | "Kalau kamu punya warung dan satu colokan, kamu udah punya kebakaran." | 8 |
| Kejadian satu kalimat, lalu teriakan | "Jam lima pagi, Mas Guntur nahan tangan Mbak Tiwi." "Jangan sentuh saklarnya!" | 4, 5 |
Setelah waktunya dikendalikan: dibuka pertanyaan ditonton sekitar separuhnya, **dibuka ucapan tokoh sekitar 0,6 kalinya (lebih sepi di 10 dari 11 akun)**, kejadian dan pernyataan aneh paling aman. Dugaannya: orang belum tahu siapa yang berteriak dan kenapa harus peduli. Teriakan paling aman sebagai kalimat **kedua**, sesudah satu kalimat kejadian. Ini rata-rata, bukan larangan: dua video terbesar @nirnalar_official (21,8 dan 11,6 jt) dibuka teriakan, tetapi satu teriakan itu **sudah memuat seluruh masalahnya** (apa yang dilarang dan kenapa tidak masuk akal), kejadiannya terlihat di gambar yang sama, dan narator menjelaskan siapa dia dalam tiga detik. Teriakan seperti "Bu! Mata saya, Bu!" tidak memenuhi syarat itu. Pengecualian lain: pengakuan telak di `syarat-aneh`. Terlarang: pertanyaan ke penonton, sapaan, "tahukah kamu", nama channel, latar tempat, tahun sebagai kata pertama.

## Bersambung
Yang berhenti menggantung unggul di @ploxbox.id dan @nirnalar_official (1,8 jt lawan 454 rb), tidak di @howcomeid. Jadi: pakai untuk cerita, jangan untuk `cara-kerja`.
- **Tiap bagian menjawab satu pertanyaan dan membuka satu yang lebih besar di kalimat terakhirnya.** Bagian yang tidak menjawab apa-apa membuat orang kesal.
- Berhenti **sebelum jawaban, sesudah keputusan**: tokohnya sudah melangkah, hasilnya belum terlihat.
- Tiap bagian dimulai dengan satu kalimat yang membuat orang baru langsung paham. Sambungan yang butuh tahu cerita sebelumnya termasuk yang paling sepi di @kacaurus.

## Drama nyata yang "gajelas"
Bahannya kejadian sungguhan yang sepele tapi diributkan (`riset.py nyata`, WebSearch, `ide.md`):
1. Ambil **kejanggalannya saja**, satu kalimat. Buang orang, tempat, dan kelanjutannya.
2. Tanya **"orang waras seperti apa yang melakukan ini, dan kenapa dia malu mengakuinya?"** Jawabannya adalah rahasia.
3. Pindahkan ke kontrakan dan beri ke warga yang wataknya paling cocok (`semesta.md`).
4. Cari fakta yang membuat satu dugaan mustahil. Itulah ilmunya.
5. Hapus bagian yang hanya ada supaya lucu. Kalau ceritanya masih lucu, sudah benar.

Bentuk tuduhan yang berulang di video teratas, semuanya milik umum: utang yang tidak pernah dibuat; barang hilang yang kembali lebih bersih; kamar sendiri dipakai orang; pekerjaan sepele berhadiah yang ada udangnya; disidang keluarga; dituduh pelit padahal diam-diam membayar; jabatan konyol yang dijalani terlalu serius; rapat warga soal hal sepele; aturan baru yang menjebak pembuatnya; orang yang dikira pikun ternyata menghitung sesuatu; niat membantu yang memperburuk; hadiah yang salah alamat; saksi yang ceritanya terlalu cocok; orang yang dibayar dua pihak sekaligus.

## Alat menulis
- **Malah dan padahal.** Kalau premismu tidak bisa ditulis dengan salah satunya, premisnya belum jadi.
- **Receh tapi genting.** Semakin sepele, semakin serius semua orang memperlakukannya.
- **Angka aneh yang punya alasan.** Sebelas menit, bukan sepuluh. Lalu di akhir jelaskan satu menitnya.
- **Benda berbicara.** Kebenaran dibuktikan benda di layar, bukan pengakuan atau narator.
- **Deduksi lewat angka.** "Dia datang 7.05, nasinya habis jam 7.00." Biarkan penonton menghitung bersama pencerita.
- **Kembali ke awal.** Kalimat atau gambar pembuka muncul lagi di akhir dengan arti lain. Pemeriksa menyarankannya.
- **Satu orang, satu cara bicara** (`semesta.md`). Tutup namanya, harus tetap ketahuan.
- **Penonton punya pihak.** Di tengah video harus jelas ada dua kubu.

## Alat yang membuat drama nempel
Pilih **dua atau tiga** per video dan tulis di `"alat"` (`naskah.md`). Semuanya dibongkar dari video 2 sampai 12 juta tayangan. Uji buta tidak membuktikan alat ini menambah tayangan (`viral.md`, riset keempat); gunanya supaya penonton peduli dan ceritanya tidak datar.
| Alat | Cara kerja | Contoh buatan sendiri | Salahnya |
|---|---|---|---|
| `pilihan` | Tokohnya bisa selamat dengan diam. Tunjukkan dulu untungnya diam, tahan satu napas, baru dia memilih. | "Padahal dia liat gue yang dorong. Gue tinggal diem, terus selesai." "Saya, Pak." | Pilihannya gampang; tidak ada yang hilang |
| `tahu` | Penonton melihat bahayanya di awal, orang di cerita belum. Tegangnya berjalan sendiri. | Genset dimasukkan ke lorong, pintunya ditutup, semua memuji. | Dijelaskan narator; cukup diperlihatkan |
| `palsu` | Di 40 sampai 90% semua lega, lalu satu pertanyaan kecil membuka yang lebih besar. | "Malingnya ngaku, ya udah kelar." "Kakek Salim mana?" | Masalah baru yang tidak ada hubungannya |
| `tangga` | Satu benda ditemukan, tiap orang mengaku satu hal yang bukan dicari, makin lama makin berat. Tiga sampai enam anak tangga. | Dompet jatuh di rapat RT; tiga orang mengaku hal lain sebelum pemiliknya ketemu | Semua pengakuan sama beratnya |
| `ulang` | Kalimat yang sama persis kembali dengan arti lain. Jaraknya 30% video atau lebih. | "Sebelas menit. Merem aja dulu." galak, lalu sayang | Diulang dengan arti yang sama |
| `lawan` | Yang menghalangi punya alasan yang penonton setujui, lalu satu fakta mematahkannya. | "Itu iuran empat bulan." Benar, tapi ada orang di kamar tiga | Orang jahat karena jahat |

**Pencerita ikut salah.** Yang paling keras menuduh ternyata penyebabnya. Tanam perbuatannya di 15% awal sebagai hal yang dibanggakan, petik sebagai pengakuan.
**Aturan dibalik** (`aturan-aneh`): perlihatkan aturannya dari yang untung, lalu dari yang rugi, lalu tukar tempat keduanya.
**Jalan keluar yang melahirkan masalah** (`cara-kerja`): ganti penyambungnya tiap kali: masalahnya, makanya, eh, sayangnya, akhirnya. Satu penyambung dipakai terus terdengar seperti daftar.
**Satu hal yang hanya ada di cerita ini.** Tulis di `"beda"`. Kalau isinya bisa dipakai untuk video orang lain, cari lagi: yang mengingatkan orang pada satu video adalah satu gambar yang belum pernah mereka lihat (maling yang memayungi barang curiannya).
Contoh utuh: `contoh/genset-dicolong/naskah.json` (empat alat) dan `contoh/sebelas-menit/` (dua alat).

## Meramu drama dengan ilmu
Mulai dari ilmunya, cari tindakan yang **terlihat jahat atau bodoh bagi orang yang tidak tahu**: satu sebab-akibat yang bisa digambar → tindakan aneh yang lahir darinya → orang yang paling berhak marah → waktu yang mendesak → kejadian yang membuktikan → perbandingan dapur.
Uji: ilmunya dicabut dan ceritanya masih jalan, berarti tempelan. Dramanya dicabut dan masih jalan, berarti cuma fakta.

## Batas
- Cerita fiksi yang lahir dari berita: ganti orang, tempat, dan kejadiannya; jangan menuduh orang atau usaha sungguhan.
- Tindakan yang menyangkut keselamatan (gas, listrik, api, sumur, air, bangunan) harus sama dengan anjuran petugas resmi, dan jangan memperlihatkan cara berbahaya seolah berhasil.
- Tidak memakai ciri fisik, suku, agama, atau disabilitas sebagai lelucon. Yang ditertawakan adalah keputusan orang.
- Jangan memakai tokoh, alur, atau kalimat dari akun acuan. Yang dipakai adalah mesinnya.
