# Masalah yang sudah dikenal

## Saat memakai `jalan.py`

Catatan tiap langkah ada di `out/<langkah>.log`, catatan kemajuannya di `jalan.json`.

| Gejala | Sebab dan obat |
|---|---|
| `MASIH BERJALAN` terus, angkanya tidak berubah | Lihat `out/<langkah>.log`. Kalau memang macet, jalankan perintah yang sama lagi: langkah yang mati dimulai dari titik terakhir |
| `bersuara tetapi tidak ada teksnya` | Ucapan: sisipkan katanya di baris terdekat `ucapan.txt`. Tawa, musik, bising: `jalan.py --bukan-ucapan 27.5-28.2` |
| `src/Main.tsx sudah disunting tangan` | Pindahkan perubahanmu ke `src/khusus.tsx`, lalu `python3 $S/scripts/rencana.py --tulis --paksa` |
| Mengulang satu langkah | Hapus barisnya di bagian `lulus` pada `jalan.json` |
| Mulai dari awal | Pakai `--proyek nama-baru`, jangan menghapus folder lama |
| `port 9200 dipakai proses lain` | Render atau pemeriksa lain masih berjalan: tunggu sampai selesai |

## Umum

| Gejala | Sebab dan obat |
|---|---|
| `Kata "x" ke-n tidak ada` | Ejaan di `words.json` berbeda, atau kata itu di luar `clips`. Pesannya menampilkan daftar kata yang ada |
| `Klip belum diolah` | Jalankan `footage.py`, atau adegan itu memang tidak butuh gambar klip |
| `materi.py`: hilang tanpa alasan | Hapus potongan manual dan jalankan `--susun` lagi, atau catat di `buang` dengan alasan yang benar |
| `materi.py`: memotong kata | Pakai angka yang disarankannya. Kalau `t`/`e` kata itu di `words.json` jelas keliru, betulkan di sana |
| `--dengar` menyebut kata di tepi potongan | Kata pertama atau terakhir terlalu ketat: geser `in` lebih awal atau `out` lebih akhir 0,1 dtk. Kata di tengah: efek suara menutupinya, atau ejaannya beda saja (dengarkan) |
| Caption mendahului atau tertinggal | Betulkan `t` kata itu di `words.json` (waktu video mentah), bukan di `Main.tsx` |
| `transkrip.py`: SEMPAT HILANG, sudah ditambal | Whisper melewatkan sebagian ucapan dan bagian itu didengarkan ulang. Dengarkan detik yang disebut, betulkan ejaannya |
| `materi.py`: bersuara tetapi tidak ada teksnya | Ucapan luput dari transkrip. Dengarkan; tambahkan katanya ke `words.json` (`t`, `e`, `w`), lalu `--susun` lagi. Kalau itu tawa, musik, atau bising: `"bukan_ucapan": [[mulai, selesai]]` di `project.json` |
| Transkrip berisi kalimat ngawur saat hening | Whisper mengarang ketika sepi. Hapus kata itu dari `words.json` |
| Unduhan model gagal (jaringan dibatasi) | Perlu akses ke github.com. Kalau tidak bisa: minta naskah ke user, tulis `words.json` sendiri, perkirakan waktu dari jeda di `analisis.py`, dan katakan ke user bahwa waktunya perkiraan |
| Warna kulit hijau atau abu | `grade.sat` terlalu rendah atau `gamma` terlalu kecil. Mulai dari `gamma 1, gain 1, lift 0, sat 1`, ubah sedikit, cek `--contoh` |
| Rambut atau tangan bolong di masker | Pakai kata `behind` hanya saat tangan tidak di depan kata, atau pindahkan kata ke atas kepala |
| Kata di belakang kepala tidak terbaca | Minimal 60% hurufnya harus terlihat. Geser ke sisi kosong atau naikkan `y` |
| Garis di sambungan dinding | Latar bukan dinding polos: `wall: false`, dan pakai `s` cukup besar |
| Satu frame dari sudut kamera yang salah | `in`/`out` melewati pergantian kamera. Lihat daftar `pergantian kamera` dari `analisis.py`, geser 0,05 dtk |
| `kamera sumber pindah di ujung klip` | `footage.py` menahan gambar 1-2 frame sendiri. Kalau lebih dari 3 frame, geser `out` |
| `cek.mjs` macet atau error cache webpack | Beberapa proses membundel bersamaan. Jalankan satu per satu. Video panjang: bagi dua, `node cek.mjs 0 30` lalu `node cek.mjs 30 60` |
| Adegan masuk `Raster`/`Batang` berdasar hitam | Pakai `Rangkai` dengan `lewat: 'raster'`. Kalau tetap di luar Rangkai: `Ad` adegan lama berakhir terlalu cepat; perpanjang sampai transisinya selesai |
| Dua kata bertumpuk sebentar saat berganti | `out` kata lama terlalu mepet. Pasang 0,2-0,25 dtk sebelum `at` kata baru |
| Label atau kata terakhir keburu ditinggal kamera | Sambungan mulai 36 % lebih awal dari `a`. Majukan `at` kata itu, atau pendekkan dengan `len: 0.5` |
| Benda tampak meloncat | Gerak buatan sendiri memakai `OUT` untuk jarak jauh. Ganti `masuk()` dan bungkus `Laju` |
| `halus.py`: layar kosong | Adegan baru belum berisi saat terlihat. Majukan `at` benda utamanya ke `a` adegan (ia berangkat 0,3 dtk lebih awal), dan pastikan adegannya di dalam `Rangkai` |
| `halus.py`: kedip | Hapus `strobo`, `Blok`, `flicker`, dan opasitas buatan sendiri yang naik-turun. Masuk dengan gerak, bukan dengan terang |
| `halus.py`: muncul atau hilang mendadak | Benda itu dipasang dengan `Ad` atau syarat `t > ...` tanpa gerak. Pakai `at`/`out` bawaan komponen, atau `masuk()` dan `pergi()` |
| `cek.mjs`: menutup wajah | Naikkan `y` ke atas kepala, turunkan ke dada, atau taruh di `behind`. Proyek lama belum punya letak wajah: jalankan `footage.py` sekali lagi (cepat, gambar tidak diolah ulang) |
| `gabung.py`: berubah sesudah render | Kode atau foto disunting setelah render. Jalankan perintah render yang ia cetak |
| `qc.py`: ini draf | Video dirender dengan `--skala` di bawah 1. Render ulang dengan skala 1 atau 2 sebelum dikirim |
| Teks menyentuh wajah, rambut, atau HP | Ekor huruf g, j, p, y turun 0,2 kali ukurannya. Naikkan `y` atau `rapat` |
| `irama.py` bilang terlalu lama tanpa perubahan | Di rentang itu tambah satu pergantian: `cam` lain, foto di samping kepala, atau kolase. Jangan menambah efek kosong |
| `Tangga`, `Penggaris`: benda menabrak teks | Teks di atas y 480. `Penggaris`: `dasar` - `tinggi` - tinggi benda `puncak` harus tetap di bawah teks |
| Gambar bergetar kasar | Guncangan di atas 12 Hz di 60 fps terlihat seperti gambar rusak. Pakai `shake()` bawaan |
| `qc.py` menandai kedipan | Lihat frame-nya. Neon, kilatan, dan guncangan memang terdeteksi; selain itu render ulang potongan itu |
| Kata terakhir tertelan efek | Efek jatuh di atas kata. Turunkan `g` efek |
| `frame jatuh ... diulang` saat render | Chrome sesekali gagal menggambar satu frame. Render mendeteksi dan mengulang sendiri. Kalau `qc.py` masih menemukannya di batas potongan, jalankan perintah yang ia cetak |
| Port 9200 dipakai | Ada render atau `still.mjs` lain yang masih jalan. Tunggu, jangan jalankan dua sekaligus |
| Render mati di tengah | Jalankan perintah yang sama, potongan yang selesai tidak diulang selama kode dan fotonya tidak berubah |
| Kehabisan memori | Turunkan `--skala`, atau kurangi `blur()` bertumpuk di adegan itu |
| Video mentah sudah punya teks tempelan | Minta versi tanpa teks. Kalau tidak ada, perbesar (`s`) supaya teks lama keluar kanvas; menghapusnya selalu meninggalkan bekas |
| Video mentah tegak (9:16) | Jalan seperti biasa. `cam.s` minimal 1 untuk 1080x1920 dan kata `behind` tetap bisa dipakai |
| File hasil terlalu besar untuk dikirim | Kirim 1080p dulu; 4K dikompres dengan `-crf 22` |
