# Transisi

Aturan dasarnya satu: **posisi, arah, bentuk, warna, atau kecepatan benda terakhir sama dengan benda pertama di adegan berikutnya.** Cukup satu atau dua yang sama. Kalau tidak ada yang sama, penonton merasa slide diganti.

Pilih transisi dari isi ceritanya. Tanyakan "benda mana di layar yang bisa menjadi benda berikutnya?" sebelum membuka tabel ini.

## Kamus

| Nama | Cara kerja | Alat | Cocok untuk |
|---|---|---|---|
| Berubah bentuk | wadahnya sama, isinya berganti | `Morf` | tombol ke kolom, kartu ke saklar, foto ke ikon |
| Tumbuh dari titik | dunia baru lahir dari benda kecil di layar | `Lubang` | jawaban, kejutan, ganti warna dunia |
| Masuk ke benda | kamera mendekat sampai benda itu menjadi adegan | `kamera` | melihat detail, membuka aplikasi |
| Keluar dari benda | kamera mundur, ternyata adegan tadi isi layar ponsel | `kamera` + `Ponsel` | memperlihatkan produk utuh |
| Terusan kecepatan | makin cepat, dipotong di puncak, datang cepat lalu melambat | `Adegan` + `lajuAdegan` | ganti topik dengan tenaga |
| Garis penuntun | garis digambar dulu, kamera menyusul ujungnya | `Garis` + `kamera` | alur, perjalanan, langkah |
| Benda terpilih | satu benda membesar, sisanya mundur dan kabur | `Mundur` | satu fitur dari banyak |
| Tersedot | semua benda mengecil ke satu titik, lalu sesuatu lahir di sana | `keluar="sedot"`, `Kartu ke` | menuju nama merek |
| Pecah dan tersusun | teks menjadi titik, titik menjadi benda | `Partikel` | gagasan menjadi wujud |
| Lorong warna | bingkai bersarang melewati kamera | `Lorong` | tenaga, ganti babak |
| Hujan balok | kolom warna menutup lalu menyingkap | `Balok` | ceria, grafis |
| Kartu diputar | sisi belakang sudah adegan baru | `Balik` | dua sisi, sebelum dan sesudah |
| Lembar naik | kertas baru menutup layar | `Tirai` | babak baru yang tenang |
| Menutup jadi garis | adegan menyusut menjadi garis lalu titik | `Tutup` | sebelum nama merek |
| Kata pengganti | kalimat tetap, satu kata berganti | `Ganti` | daftar manfaat |
| Bandul | benda berayun, warna dibalik saat lewat tengah | `kf` + ganti warna | kontras, dua pilihan |
| Kilat | warna terbalik 2-6 frame | `Kilat` | satu hentakan, sekali per video |

## Resep yang sudah terbukti

### Ikon menjadi potongan grafik
Baris daftar pudar, ikon bulatnya ditinggal. Ikon terbang melengkung ke posisi potongannya di cincin, warnanya sama. Potongan cincin tumbuh dari tempat ikon mendarat. Data daftar dan data cincin harus satu sumber. Lihat `assets/contoh/receh.tsx`.

### Layar menjadi layar ponsel
Gambar adegan **di dalam** `Ponsel` sejak awal, dengan kamera sedekat sampai layarnya pas satu layar penuh. Lalu kamera mundur dan bingkai ponselnya masuk ke pandangan. Tidak ada penggantian gambar, jadi tidak ada loncatan. Lihat `Layar` di `receh.tsx`.

### Dunia menutup menjadi koin
Lingkaran `clipPath` mengecil sampai seukuran benda pemeran, isinya mengecil lebih dulu. Di frame terakhir, lingkaran polos diganti bendanya dengan ukuran, tempat, dan warna yang sama, lalu detailnya menyala dalam 0,1 dtk.

### Sisi bertambah tiap ketukan
Segitiga, persegi, segi enam, lingkaran. Warna latar menjadi warna bentuk berikutnya, dan pergantiannya tepat saat putaran tercepat. Lihat `assets/contoh/sisi.tsx`.

### Garis menjadi titik huruf
`Tutup` berakhir di tengah layar, titiknya tumbuh, berputar, pecah menjadi dua, lalu melompat menjadi titik huruf "i". Posisinya diambil dari `susun` dan `tinggiGlif`, dan hurufnya memakai "ı" tanpa titik.

## Kesalahan yang sering terjadi

- **Benda diganti seketika.** Warna latar, cahaya, atau lapisan baru muncul penuh dalam satu frame. Setiap `t >= a && <X/>` perlu cara datang, atau harus tampil persis sama dengan yang digantikannya.
- **Lapisan baru menutupi benda yang sedang pergi.** Periksa urutan gambarnya: yang sedang pergi diletakkan di atas.
- **Transisi yang sama berulang.** Paling banyak dua kali per video, dan jangan berurutan.
- **Transisi ramai di atas kalimat penting.** Beri waktu baca dulu, baru pergi.
- **Layar kosong di sela adegan.** Adegan baru mulai sebelum yang lama habis, bertumpuk 0,1-0,2 dtk.
