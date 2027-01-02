# Semesta: Kontrakan Sembilan Pintu

Usulan warga tetap untuk channel user. Semuanya buatan skill ini, belum dipakai akun mana pun yang dipelajari. User boleh mengganti nama, menambah, atau membuang; kalau user sudah punya tokoh sendiri, pakai punya user dan simpan ke memori. Gambarnya: `katalog-semesta.jpg`. Kodenya: `import {WARGA} from './mesin/semesta.js'`, tempatnya `d.tempat('kontrakan')`.

Cerita sejarah, ilmu, dan pelajaran tidak dimainkan di kontrakan: warga membuka atau menutup saja (Pak Salim untuk sejarah dan laut, Mbak Tiwi untuk tubuh, Mas Guntur untuk mesin, Cici untuk bertanya), kejadiannya di tempat aslinya menurut `genre.md`.

Kenapa perlu warga tetap: dua akun acuan yang tokohnya tetap (@kacaurus dan @sisipintar) punya tayangan tengah sekitar 1,9 juta, tertinggi dari sebelas akun yang dipelajari. Pekerjaan tiap warga membuka satu wilayah ilmu, jadi ceritanya tidak pernah habis.

| id | Siapa | Mau apa, takut apa | Lelucon berulang | Pintu ilmu | Suara |
|---|---|---|---|---|---|
| `bayu` | Bayu, 24, kurir paket, kamar 5. Pencerita "gue". | Mau kelihatan mapan di depan ibunya; takut ketahuan belum bayar sewa. | Menyimpulkan pelaku dalam 5 detik, selalu salah. | jalan, paket, uang harian | 5, tempo 1.14 |
| `tiwi` | Mbak Tiwi, perawat jaga malam, kamar 6. | Mau tidur siang. Cuma itu. | Muncul dengan muka bantal tiap orang ribut; satu kalimatnya mengakhiri debat. | tubuh, luka, tidur, obat | 1, tempo 1.08 |
| `guntur` | Mas Guntur, tukang servis, kamar 8. Badannya paling besar, suaranya paling pelan. | Mau didengar; takut merepotkan. | Sudah bilang dari awal, tidak ada yang dengar. Kalau dia teriak, berarti bahaya sungguhan. | listrik, gas, mesin, dingin | 6, tempo 1.0 |
| `ratmi` | Bu Ratmi, pemilik kontrakan. | Mau semua lunas; takut warganya pindah. | Semua dicatat di buku, termasuk kebaikan orang, tapi pura-pura itu utang. | uang, hak sewa, modus penipuan | 3, tempo 1.12 |
| `fikri` | Fikri, mahasiswa teknik semester 13, kamar 7. | Mau dianggap pintar; takut ditanya kapan lulus. | "Menurut teori…" lalu salah. Sesekali benar dan tidak ada yang percaya. | salah kaprah, mitos | 9, tempo 1.16 |
| `cici` | Cici, 8 tahun, cucu Bu Ratmi. | Mau tahu semuanya. | Bertanya "kenapa?" sampai orang dewasa menyerah. Selalu melihat petunjuknya duluan. | pertanyaan polos | 4, tempo 1.12 |
| `rt` | Pak RT (RT 09), berpeci dan batik hijau. | Mau dihormati; takut rapat sepi. | Semua hal dijadikan pengumuman resmi, lalu melanggarnya duluan. | aturan, administrasi, suara, listrik umum | 7 atau Gemini Algieba |
| `salim` | Pak Salim, pensiunan pelaut, kamar 3. | Mau didatangi; tidak pernah bilang kesepian. | Satu kalimat dingin, lalu minum kopi. Ramalan hujannya tidak pernah meleset. | cuaca, laut, sejarah, arah | 8, tempo 1.0 |
| `azam` | Azam, rumah nomor 10 bergarasi mobil, jaket biru, topi kuning. Masuk karena penonton memintanya. | Mau punya teman ngobrol; malu mengaku tidak bisa menyetir. | Punya mobil, tapi selalu menebeng motor Bayu. | mobil, gas buang, barang mahal yang tidak dipakai | 9 atau Gemini Achird |

Suara Gemini yang sudah dipakai, jangan diganti antar episode: Bayu Puck, Pak Salim Charon, Fikri Fenrir, Bu Ratmi Kore, Mas Guntur Umbriel, Mbak Tiwi Leda, Cici Zephyr, Pak RT Algieba, Azam Achird.

`boneka` adalah boneka uji untuk peragaan di `ruangUji`. Tiap warga punya `peran` yang tampil di layar saat pertama bicara.

**Penonton boleh jadi warga.** Azam lahir dari permintaan di komentar. Kalau ada komentar semacam itu dan user menyuruh, buat satu warga baru: satu benda khas, satu kebohongan kecil, satu alasan memaafkannya. Jangan memakai nama lengkap, foto, atau ciri asli orangnya.

**Kamar sembilan** selalu terkunci, tetapi lampunya menyala tiap Jumat malam. Ini rahasia semusim: beri satu petunjuk tiap lima atau enam episode, jawab saat channel merayakan angka besar. Jangan dijawab lebih cepat.

## Isi kepala tiap warga
Dipakai untuk memilih siapa pelakunya dan bagaimana dia mengelak. Satu orang = satu cara bicara; tutup namanya, harus tetap ketahuan.
| Warga | Cara bicara | Kebohongan kecilnya | Perhatian yang disembunyikan | Cara mengelak | Benda khas |
|---|---|---|---|---|---|
| Bayu | panjang, menyambung, mengecilkan kesalahannya ("telat dikit") | ke ibunya: sudah mapan | mengantar paket orang tua tanpa ongkos | mengalihkan ke harga bensin | jaket jingga, motor pinjaman |
| Mbak Tiwi | pendek, mengantuk, istilah medis disederhanakan | "nggak apa-apa, biasa" | mengecek napas warga yang sakit saat semua tidur | "Saya belum tidur dua hari." | termos, sandal jepit rumah sakit |
| Mas Guntur | pelan, minta maaf dulu baru benar | "nggak usah bayar, cuma baut" padahal ganti mesin | memperbaiki barang orang malam-malam tanpa bilang | menunduk, pura-pura cari obeng | struk, obeng di kuping |
| Bu Ratmi | angka, tanggal, pertanyaan yang jawabannya sudah dia tahu | "salah hitung" | mencoret utang orang yang sedang susah | membuka buku, membalik halaman | buku tagihan |
| Fikri | yakin, sok ilmiah, tidak pernah mundur ("ya berarti salahnya rapi") | "bentar lagi sidang" | mengajari Cici berhitung | memakai istilah yang tidak ada | kacamata, sendok mi |
| Cici | pertanyaan satu baris yang menohok | "aku nggak lihat" | menyimpan barang kecil orang supaya tidak hilang | menatap lama | kantong kresek isi temuan |
| Pak Salim | dua sampai lima kata, keluhan | "ganggu" | melakukan hal yang dia keluhkan | menyalahkan bendanya | senter, kopi, peluit kapal |
| Azam | sopan, kebanyakan alasan, selalu "sekalian" | "mobilnya lagi diservis" | menalangi bensin Bayu diam-diam | menawari jajan | kunci mobil yang masih berplastik |
| Pak RT | kalimat pengumuman ("dimohon", "sesuai edaran") | "sudah koordinasi" | membayar dulu kekurangan iuran warga | menyebut pasal yang tidak ada | map, toa, stempel |

Boleh berkembang, tidak boleh bertentangan: yang sudah terungkap di satu episode tetap berlaku di episode berikutnya. Catat ke memori satu baris per episode: siapa pelakunya, rahasianya, benda buktinya.

## Supaya tokohnya terasa orang
Lubang logika dan wajah kaku sama seringnya di video yang meledak dan yang sepi, jadi ini bukan kunci viral. Tetapi user meminta karakternya lebih hidup, dan penonton kembali untuk orangnya. Sebelum menulis, isi satu baris untuk tiap orang yang bicara lebih dari dua kali: **mau apa hari ini, takut apa, menyembunyikan apa dari siapa.**
- **Muncul lewat perbuatan.** Bu Ratmi dikenalkan saat memutar keran, bukan dengan "ini Bu Ratmi, galak". Perannya cukup lewat teks layar.
- **Satu hal kecil yang selalu dia lakukan** (kolom benda khas dan cara mengelak) muncul paling sedikit dua kali per video; yang kedua dengan arti lain.
- **Berubah sedikit.** Yang paling yakin jadi diam; yang paling pelan jadi berteriak. Satu orang saja per video.
- **Reaksi lebih dulu daripada jawaban.** Mata bergeser, baru bicara. Muka pendengar diperlihatkan saat kalimat penting, bukan muka yang mengucapkan.
- **Salah dengan alasan yang benar.** Bayu menuduh karena buktinya memang menunjuk ke sana. Penonton harus ikut salah bersamanya.

- **Peran tetap di kejadian besar**, supaya dikenali tanpa dijelaskan: yang menuduh (Bayu), yang membenarkan dengan teori (Fikri), yang meresmikan kesalahan (Pak RT), yang melihat duluan (Cici), yang sudah bilang (Mas Guntur), yang mengakhiri debat (Mbak Tiwi). Sekali-sekali tukar satu peran; penonton lama merasakannya.
- **Wajah bertahap.** Orang tidak langsung kaget: matanya berhenti, alisnya naik, baru mulutnya. Pakai `{reaksi: 'sadar'}` dan kawan-kawannya (`adegan.md`), bukan satu `muka` yang meloncat.
- **Perasaan dicampur.** `gengsi`, `tahan`, `menahanTawa`, `berkaca`, `hangat` lebih terasa orang daripada `marah` dan `sedih` penuh. Simpan yang penuh untuk satu saat saja.

## Hubungan yang menghasilkan cerita
- Bayu menghindari Bu Ratmi tiap tanggal 5; Bu Ratmi tahu persis dia bersembunyi di mana.
- Fikri dan Mas Guntur: teori lawan tangan. Yang satu keras dan salah, yang satu pelan dan benar.
- Pak RT dan Bu Ratmi: dua pemegang buku. Yang satu mengumumkan, yang satu menghitung, dan angkanya tidak pernah cocok.
- Bayu dan Pak Salim: bersebelahan tembok, saling mengira dibenci.
- Mbak Tiwi tidur saat semua bangun; semua keributan punya musuh yang sah.
- Pak Salim dan Cici: satu tidak menjawab, satu tidak berhenti bertanya.

## Bibit misteri-hangat
Kejanggalan → pelaku → rahasia → ilmu. Semua ilmunya wajib diperiksa dulu. Tambah lagi dengan `riset.py kocok` (`--mesin dibenci-menjaga`, `akal-akalan`, `syarat-aneh`, `aturan-aneh`, `cara-kerja`). Yang bertanda **(sudah)** pernah dipakai di channel user.
1. Token listrik Bayu tidak pernah habis → contoh naskah **dan adegan** sudah ada, jangan diulang.
2. **(sudah)** Struk belanja di dompet Bu Ratmi jadi kosong semua, dan hanya struk milik satu orang yang hilang tulisannya. (kertas struk peka panas; dia menyimpannya di dekat kompor supaya tidak ada yang tahu siapa yang dia belanjai)
3. Jemuran Mbak Tiwi sudah terlipat rapi tiap dia bangun, lipatannya segitiga. (cara melipat bendera dan layar di kapal; hujan bisa dibaca dari awan dan angin)
4. Jam dinding kontrakan dimajukan tujuh menit oleh orang yang sama, tiap Senin. (kebiasaan telat; selisih jam)
5. Fikri menerima surat "peringatan drop out" yang ejaannya terlalu bagus untuk kampus. (ciri surat palsu, modus penipuan)
6. Grup WA warga kedatangan anggota tanpa nama yang selalu menjawab benar. (jejak jam aktif, nomor baru)
7. Galon depan kamar Mas Guntur selalu penuh, padahal tidak ada yang mengaku membeli. (segel galon, embun di botol dingin)
8. Cici menjual "ramalan hujan" seribu rupiah, dan selalu benar. (semut, awan, bau tanah; siapa yang membisikinya)
9. Pak RT mengadakan rapat darurat karena ada yang membayar iuran dua kali.
10. Kursi plastik di ujung gang selalu kembali ke tempatnya walau sudah dipindah tiga kali.

## Bibit salah-paham dan drama-ilmu baru
1. **(sudah)** Mas Guntur mencabut colokan kulkas warung Bu Ratmi di depan pembeli. (stopkontak bertumpuk yang panas; penghasutnya yang menambah cabang)
2. Pak Salim menahan pintu kamar mandi, padahal Fikri sudah kebelet dan semua orang marah. (cairan pemutih tercampur pembersih kerak menghasilkan gas beracun)
3. **(sudah)** Cici menolak mengembalikan dompet kepada orang yang menangis mencarinya. (cara memastikan pemilik: tanyakan isi yang tidak bisa dilihat dari luar)
4. Bu Ratmi menyobek kuitansi pembayaran Bayu di depan semua warga. (nota tanpa tanggal dan nomor, cara membuktikan pembayaran)

## Dua belas bibit drama-ilmu
Kolom ilmu masih wajib diperiksa lewat WebSearch sebelum dipakai.
1. Listrik jeglek tiap jam 19.04, kecuali kamar sembilan. (beban berlebih, pengaman meteran) → contoh naskah sudah ada
2. Mas Guntur menahan tangan Mbak Tiwi di dapurnya sendiri. (gas lebih berat dari udara) → contoh naskah sudah ada
3. Bayu dituduh menggelapkan paket yang isinya batu. (modus paket kosong dan bayar di tempat)
4. Bu Ratmi membagi air panas gratis, got satu gang mampet. (minyak jelantah membeku di pipa)
5. **(sudah)** Toa musala menjerit tiap Pak RT pidato. (umpan balik suara)
6. **(sudah)** Satu kontrakan disuruh Pak Salim gelap-gelapan pas hujan pertama. (laron dan cahaya)
7. **(sudah)** HP Fikri dikubur di beras empat kilo milik Bu Ratmi. (kenapa beras tidak menolong)
8. Ada asap tebal dari kamar sembilan, pintunya didobrak warga. (pengasapan nyamuk dikira kebakaran)
9. Cici menabur garam dua kilo keliling rumah karena ular. (kulit ular bersisik, garam tidak berpengaruh)
10. **(sudah)** Uang dua juta masuk ke rekening Bayu, orangnya minta balik. (modus salah transfer)
11. **(sudah)** Motor Bayu mati di banjir, Mas Guntur menyita kuncinya. (air di ruang bakar)
12. **(sudah)** Semua mengira Pak Salim pikun karena tiap sore menghitung detik setelah kilat. (jarak petir)

## Bibit untuk mesin lain
Semua buatan sendiri dan belum dipakai. Ilmunya wajib diperiksa.
**dibenci-menjaga:** Pak Salim membunyikan peluit tiap jam dua malam (memastikan tetangga bergenset masih menjawab; gas buang tak berbau). Mas Guntur mencopot tangga depan sebelas hari (tulangan besinya berkarat di dalam). Pak RT menebang satu-satunya pohon rindang dan diam waktu dimaki (batangnya kosong, condong ke kamar Cici).
**akal-akalan:** Pak RT dan Bu Ratmi sama-sama menyewa pawang hujan, orangnya sama. Lima saksi melihat Bayu mencuri dari tempat yang ternyata tertutup tembok. Kas ronda hilang, gemboknya utuh, tetapi engselnya baru.
**syarat-aneh:** Bayu mau pindah; Bu Ratmi setuju asal tiga malam dia yang mematikan lampu teras. Fikri mau berhenti kuliah; Mbak Tiwi setuju asal dia mengajari Cici pecahan sampai bisa.
**aturan-aneh:** Di gang ini utang muncul di dahi orangnya; Bayu satu-satunya yang nol, dan semua orang takut. Di kontrakan ini barang pinjaman tumbuh makin besar sampai dikembalikan.
**cara-kerja:** Kalau kamu punya warung dan satu colokan, kamu udah punya kebakaran. Kalau kamu gali lubang dan naruh gentong, kamu udah punya kulkas.
