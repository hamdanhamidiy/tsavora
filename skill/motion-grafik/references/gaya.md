# Sembilan gaya

Pilih satu gaya per video lewat `racik.py`. Kode warna di sini contoh dari video yang diukur, bukan keharusan. Ganti dengan warna merek user atau warna dari racikan. Yang membuat gaya terasa utuh adalah bahan, huruf, dan cara geraknya, bukan kode warnanya.

| Gaya | Rasa | Pakai untuk |
|---|---|---|
| `gradasi-merek` | putih bersih, warna menyala lalu tenang | aplikasi, AI, layanan |
| `grafis-studio` | bidang warna penuh, huruf raksasa | studio, acara, merek muda |
| `kisi-kartu` | rapi, banyak kartu kecil hidup | banyak fitur, dasbor |
| `aplikasi-gelap` | hitam, satu cahaya redup | keuangan, alat kerja, teknologi |
| `produk-terang` | lembut, bayangan halus | produk fisik, aplikasi harian |
| `neon-bara` | hitam, percikan, kabut | peluncuran, game, musik |
| `penjelasan-lembut` | ramah, tokoh bulat | edukasi, layanan warga, anak |
| `laboratorium` | kertas teknik, piksel, garis tipis | riset, data, alat pengembang |
| `ilustrasi-bidang` | gradasi berbintik, bentuk besar | cerita, perjalanan, makanan |

## Bahan dan gerak tiap gaya

### gradasi-merek
Latar putih. Bahan pengikatnya satu gradasi 3-5 warna, misalnya #F4763F, #E7409B, #7998EF. Benda lahir sebagai siluet gradasi lalu menjadi warna aslinya dalam 0,3 dtk (`Kartu lahir={[…]}`, `Teks masuk="gradasi"`). Puncaknya `Awan` di balik kaca bergaris. Jangan menaruh teks kecil langsung di atas gradasi.

### grafis-studio
Seluruh layar berganti warna: 3 warna jenuh, satu hitam, satu putih tulang. Huruf 25-35% tinggi layar, tebal, rapat (`ls={-.045}`). Bentuk dasar (`Segi`), `Lorong`, `Balok`, dinding kata. Potongan jatuh tepat di ketukan. Tidak ada bayangan dan tidak ada gradasi.

### kisi-kartu
Latar abu dengan tepi sedikit gelap. Kartu hitam dan putih bersudut besar, satu aksen per kartu. Kartu kosong muncul dulu, kamera berkeliling, dan isi kartu mulai hidup saat kamera masih berjalan. Diakhiri kamera mundur memperlihatkan semuanya.

### aplikasi-gelap
Latar #08090B sampai #0D0E12, kartu #191B21, garis tepi putih 6%. Satu cahaya besar redup dari atas atau di belakang benda pemeran. Satu aksen terang. Warna lain hanya untuk data. Puncak yang bagus: seluruh dunia mendadak menjadi warna aksen.

### produk-terang
Latar #F5F4F7 atau warna pucat. Bayangan lembar dan lembut, sudut besar, huruf tebal rapat. Gerak lentur dengan pegas `wadah`. Produk berganti warna tepat di ketukan. Hindari terlalu banyak kapsul dan bayangan bertumpuk.

### neon-bara
Hitam ke satu warna pekat, misalnya #E80004 atau ungu #10072E. `Bara`, `Kabut`, tepi bercahaya. Huruf lahir dari percikan. Pendar hanya di belakang huruf supaya tetap terbaca, dan redup saat dibaca.

### penjelasan-lembut
Putih ke lavender, aksen satu. Tokoh bulat sederhana yang memantul dan bereaksi. Kartu putih dengan bayangan berwarna. Satu gambar per kalimat, waktunya mengikuti narasi. Beri variasi tata letak karena gaya ini mudah terasa berulang.

### laboratorium
Putih gading #F3F3F0, garis tipis, `Garisan`, `KisiTitik`, huruf mesin ketik untuk angka dan label. Satu biru #3057E9. Benda tersusun dari kotak kecil (`Partikel bentuk="kotak"`). Label harus tetap terbaca di ponsel dan benar-benar menerangkan sesuatu.

### ilustrasi-bidang
Bidang warna besar dengan gradasi berbintik (`Butir` lebih kuat, 0,08-0,1). Gunung, matahari, jalan, daun dari bentuk sederhana. Kamera menyusuri dunia itu. Tokoh manusia dan benda rumit perlu gambar jadi dari user.

## Susunan yang bagus

- Ruang kosong minimal separuh layar di sebagian besar waktu.
- Benda dan kalimat berdekatan membentuk satu kelompok, dan kelompok itu sedikit di atas tengah.
- Video tegak: hindari 220 px teratas dan 380 px terbawah untuk teks penting, karena tertutup tombol aplikasi media sosial.
- Ganti skala antaradegan: kata raksasa, lalu detail kecil, lalu benda besar. Skala yang sama terus-menerus terasa datar.
- Huruf: satu keluarga, dua ketebalan. Huruf kedua hanya untuk satu kata aksen atau label data.

## Tanda hasil yang terlihat seperti template

Gradasi ungu ke biru tanpa alasan, semua benda di dalam kapsul, label kecil huruf besar di atas setiap judul, kartu sama ukuran berjajar tiga dengan ikon di atas, semua teks memakai gerak masuk yang sama, dan pendar di mana-mana. Kalau dua atau lebih muncul, ganti salah satunya dengan benda khas topiknya.
