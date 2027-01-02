# Masalah umum

| Gejala | Sebab dan cara |
|---|---|
| Bingung sampai di mana | Jalankan `node $S/scripts/kerja.mjs <proyek>` lagi. Keadaannya tersimpan di `out/kerja.json`; ia selalu menyebut langkah berikutnya. Mulai bersih: hapus folder `out`. |
| `render.mjs` menolak: belum diperiksa atau lembar belum dilihat | Gerbangnya memang begitu: isi cerita berubah sesudah pemeriksaan terakhir. Jalankan pemandu lagi. `--tetap` hanya untuk sisa yang sudah dicoba tiga kali dan disampaikan ke user. |
| Perintah dihentikan karena terlalu lama | Pekerjaan panjang berjalan di latar; jalankan pemandu lagi, ia menunggu atau melanjutkan. Batas tunggu tiap panggilan 50 detik, ubah dengan `--tunggu 20`. |
| Gambar tidak cocok dengan kalimatnya | Ubah baris itu di `papan.json` (`tempat`, `siapa`, `laku`, `benda`, `kejadian`), jalankan dengan `--papan-ok`. |
| `cerita.js` tidak ikut berubah sesudah papan diubah | Berkasnya sudah disunting tangan, jadi tidak ditimpa. Sunting langsung, atau hapus `cerita.js` supaya disusun ulang dari papan. |
| `suara.py` mengunduh lama | Model suara dan pencocok kata diunduh sekali per mesin (±490 MB dari github.com, sekitar satu menit). Di chat baru wajar terulang. |
| Kalimat "cocok" di bawah 82% | Pengucapan meleset. Tulis ulang bunyinya: `{Poivre|Puavr}`, atau ganti kata. Jalankan lagi; kalimat lain tidak dibuat ulang. |
| `kata "x" tidak ada di kalimat` | Waktu bidikan mengacu ke kata yang sudah berubah di naskah. Mesin menampilkan kata yang ada. |
| `cek.mjs`: wajah di luar bingkai | Jarak dua tokoh terlalu lebar untuk layar tegak, atau tokoh berjalan keluar. Dekatkan, pakai `gerak: 'ikut'`, atau besarkan `tinggiBingkai`. |
| Wajah tertutup orang latar | Pindahkan kerumunan ke z lebih kecil atau ke samping, atau naikkan tokoh: `di: [x, 0.4, z]`. |
| Teks menutupi wajah | Atur `y` teks (0,12 sampai 0,2) atau `letak` kamera (0,45 sampai 0,55). |
| Gambar gelap | `lampuTitik` dekat tokoh, atau `terang: 1.25` di bidikan itu. |
| Set terasa kosong | Ikuti resep set kaya di adegan.md. |
| Render lambat atau terputus | Jalankan lagi perintah yang sama; bidikan yang selesai tidak diulang. Draf cepat: `node alat/render.mjs --draf`. |
| Chrome belum ada | Pesannya menyebut cara memasang. Chrome, Chromium, Edge, atau yang dari Playwright semuanya bisa; `CHROME=/jalur/chrome` untuk menunjuk sendiri. Tidak perlu `npm install` apa pun. |
| Mengubah cerita saat render berjalan | Aman untuk `lihat` dan `cek` (folder sendiri), tetapi hasil render memakai versi saat ia mulai; render ulang sesudahnya. |
| Unduhan ditolak 403 | Host belum diizinkan di environment. Minta izin host lewat pengaturan jaringan; jangan mengakali. |
| Suara terdengar robotik bagi user | Penutur gratis memang terdengar buatan. Pakai Gemini atau rekaman user (`suara.md`). |
| `gemini.py`: kunci belum terbaca (401) | Kuncinya disimpan dengan header Authorization atau belum disimpan. Harus header `x-goog-api-key`, tanpa awalan. Jalur kompatibel OpenAI memang menerima Bearer, tetapi gagal mengembalikan suara (diuji 1 Januari 2027). |
| `gemini.py`: 429 | Jatah gratis per menit atau per hari habis. Rekaman yang sudah jadi tersimpan di `audio/mentah/`; jalankan lagi nanti, hanya yang belum ada yang diminta. |
| Gemini membacakan petunjuknya sendiri | Arahan tertulis di dalam teks. Pindahkan ke `nada` atau `arahan`; di teks hanya boleh tanda `<…>` yang resmi. |
| Suara Gemini digumamkan atau logatnya terlalu tebal | Buang kata seperti "swallowed words" atau "thick accent" dari arahan; tulis "every word easy to understand". |
| Video molor setelah memakai Gemini | Jeda di dalam kalimat; kecilkan `diam`, lalu `python3 gemini.py` memotong ulang rekaman yang sudah ada tanpa meminta lagi. |
| Satu kalimat Gemini salah baca | `python3 gemini.py <tokoh>` mengulang tokoh itu saja, atau ubah ejaan dengan `{tulisan|ucapan}`. |
| `riset.py pantau` menulis "Gagal dibuka" | TikTok menolak akun itu sesaat; ulangi dengan `--akun nama`. Semua gagal: host TikTok belum diizinkan di environment, lanjut dengan YouTube dan WebSearch. |
| `tonton` menulis "dibatasi wilayah" | Video itu memang tidak bisa dibuka dari sini. Ambil yang lain, jangan diakali. |
| Pemeriksa naskah: "tidak ada pertanyaan yang menggantung" | Buka benang baru sebelum yang lama dijawab, atau potong bagian itu. Jangan mengakali dengan mengubah daftar benang saja. |
| Label nama tidak diinginkan | `takarir: {nama: false}` di naskah.json. |
| Pencerita "gue" mulutnya ikut bergerak | Kalimatnya belum diberi `"batin": true`. |
| `cek.mjs`: orang berjajar dari depan, kurang benda | Ganti sebagian bidikan menurut tabel "Jangan membariskan orang" di `adegan.md`; contoh: `contoh/token-nambah/cerita.js`. |
| Pemeriksa naskah menolak `alur` | Langkahnya diawali "terus" atau "lalu". Cari sebabnya: langkah ini terjadi KARENA apa? Kalau tidak ada sebabnya, buang. |
| `cek.mjs`: 10 detik pertama kurang hidup | Tambah satu `kamera.jalur` dari benda ke muka, satu sudut samping atau atas, dan satu teks angka. Jangan hanya memotong lebih sering. |
| Gerak kamera terasa menyentak | `lama` terlalu pendek untuk jaraknya, atau dua titik jalur terlalu rapat. Beri 0,7 dtk atau lebih tiap perpindahan dekat, 1,2 untuk yang jauh. |
| `waktu "+NaN"` atau resep gagal | `tiba` harus waktu (`'+2.4'`, `'s5:kata'`) atau daftar waktu, satu untuk tiap sasaran di `lewat`. |
| `qc.py`: gerak gambar di bawah acuan | Beri `kamera.jalur` pada bidikan terpanjang, orang yang berjalan, dan benda latar yang hidup; render ulang bidikan itu saja. |
| Waktu sebelum suaranya ada | Pemandu memakai perkiraan (`taksir.py`), lalu menimpanya dengan waktu suara sungguhan. Bidikan terikat ke kata, jadi ikut bergeser sendiri. |
| Dari belakang bahu, punggungnya menutupi lawan bicara | Geser orang yang membelakangi 0,6 m dari garis kamera ke wajah: pada `sudut` s dan beda z sebesar d, garisnya bergeser d × tan(s). |
| Jatah satu model suara Gemini habis | `gemini-3.8-flash-tts` dan `gemini-3.8-flash-lite-tts` jatahnya terpisah; pindah model untuk tokoh yang belum selesai, jangan di tengah satu tokoh. |
| Benda 3D tampak miring atau badannya pipih aneh | Tanda `miring` di `loft` terbalik: badan yang turun ke kanan miringnya negatif. |
| `bagian "x.y" tidak ada` | Salah nama bagian atau benda belum diberi `nama`; pilihan yang benar ada di pesannya. |
| `cari_foto.py`: situs menolak (429) | Alamat server ini sedang dibatasi situs itu. Jangan diulang-ulang; pakai cara Pexels yang tertulis di pesannya. |
| `cek.mjs`: "dirakit sendiri dari kotak dan silinder" | Modelnya sudah ada. Ganti dengan `d.model('nama', …)` yang disebut pesannya; lihat bentuknya lewat `node alat/benda3d.mjs nama`. |
| `cek.mjs`: "terpotong layar" pada papan, grafik, catatan | `kamera: {ukuran: 'pas', ke: 'namaPapan'}` dan beri `nama` pada papannya, atau ganti dengan teks `banding`, `langkah`, `linimasa` yang selalu pas. |
| `cek.mjs`: benda melayang | `p` adalah titik alas benda. Turunkan y-nya, atau naikkan alasnya (meja, podium). Di podium `panggungIlmu` y = 0,38. |
| Kereta, kapal, atau gedung terlihat kecil | Layar tegak itu sempit: pakai `ukuran: 'pas'` tanpa `sudut` (kamera memilih serong sendiri), lalu bidikan kedua `sedang` ke bagiannya (`ke: 'keretaLok.lampu'`). |
| Cerita sejarah terasa palsu | Periksa tiga hal: tempatnya (`genre.md`), baju orang latarnya (`tema`), dan benda salah zaman (tiang listrik, motor, kaos). |
| Gambar set berat atau lambat | Hiasan diam pakai `d.hias`, bukan `d.model`; kerumunan paling banyak 8 orang per set. |
