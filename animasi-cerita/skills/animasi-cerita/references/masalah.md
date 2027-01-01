# Masalah umum

| Gejala | Sebab dan cara |
|---|---|
| `suara.py` mengunduh lama | Model suara dan pencocok kata diunduh sekali per mesin (±490 MB dari github.com, sekitar satu menit). Di chat baru wajar terulang. |
| Kalimat "cocok" di bawah 82% | Pengucapan meleset. Tulis ulang bunyinya: `{Poivre|Puavr}`, atau ganti kata. Jalankan lagi; kalimat lain tidak dibuat ulang. |
| `kata "x" tidak ada di kalimat` | Waktu bidikan mengacu ke kata yang sudah berubah di naskah. Mesin menampilkan kata yang ada. |
| `cek.mjs`: wajah di luar bingkai | Jarak dua tokoh terlalu lebar untuk layar tegak, atau tokoh berjalan keluar. Dekatkan, pakai `gerak: 'ikut'`, atau besarkan `tinggiBingkai`. |
| Wajah tertutup orang latar | Pindahkan kerumunan ke z lebih kecil atau ke samping, atau naikkan tokoh: `di: [x, 0.4, z]`. |
| Teks menutupi wajah | Atur `y` teks (0,12 sampai 0,2) atau `letak` kamera (0,45 sampai 0,55). |
| Gambar gelap | `lampuTitik` dekat tokoh, atau `terang: 1.25` di bidikan itu. |
| Set terasa kosong | Ikuti resep set kaya di adegan.md. |
| Render lambat atau terputus | Jalankan lagi perintah yang sama; bidikan yang selesai tidak diulang. Draf cepat: `node alat/render.mjs --draf`. |
| `Chrome tidak ditemukan` | Setel `CHROME=/jalur/chrome`. Di sesi cloud Chrome sudah ada di /opt/pw-browsers. |
| Mengubah cerita saat render berjalan | Aman untuk `lihat` dan `cek` (folder sendiri), tetapi hasil render memakai versi saat ia mulai; render ulang sesudahnya. |
| `npm` atau unduhan ditolak 403 | Host belum diizinkan di environment. Minta izin host lewat pengaturan jaringan; jangan mengakali. |
| Suara terdengar robotik bagi user | Penutur gratis memang terdengar buatan. Pakai Gemini atau rekaman user (SKILL.md bagian suara). |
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
| Ingin menulis adegan sebelum suaranya ada | `python3 $S/scripts/taksir.py` membuat `waktu.json` perkiraan. Wajib ditimpa `suara.py` sebelum render. |
| Dari belakang bahu, punggungnya menutupi lawan bicara | Geser orang yang membelakangi 0,6 m dari garis kamera ke wajah: pada `sudut` s dan beda z sebesar d, garisnya bergeser d × tan(s). |
| Jatah satu model suara Gemini habis | `gemini-3.8-flash-tts` dan `gemini-3.8-flash-lite-tts` jatahnya terpisah; pindah model untuk tokoh yang belum selesai, jangan di tengah satu tokoh. |
| Benda 3D tampak miring atau badannya pipih aneh | Tanda `miring` di `loft` terbalik: badan yang turun ke kanan miringnya negatif. |
| `bagian "x.y" tidak ada` | Salah nama bagian atau benda belum diberi `nama`; pilihan yang benar ada di pesannya. |
| `cari_foto.py`: situs menolak (429) | Alamat server ini sedang dibatasi situs itu. Jangan diulang-ulang; pakai cara Pexels yang tertulis di pesannya. |
