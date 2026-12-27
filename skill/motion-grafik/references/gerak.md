# Angka gerak

Diukur per frame dari 20 video motion graphic profesional. Empat di antaranya dibuat ulang dan disandingkan dengan aslinya, dan bentuk serta waktunya cocok. Angka ini titik berangkat yang aman. Ubah kalau benda di videomu terasa lebih berat atau lebih ringan.

## Pegas

Pakai `per(z, nama)`. Isinya stiffness / damping, mass 1.

| Nama | Nilai | Rasa | Untuk |
|---|---|---|---|
| `wadah` | 112 / 12,2 | lentur, lewat sedikit | wadah aplikasi yang berubah bentuk |
| `kartu` | 148 / 12 | lewat 17%, tenang 0,67 dtk | kartu berubah atau datang |
| `kenyal` | 84 / 7 | lewat 26% | benda lucu, melebar berlebihan |
| `tombol` | 155 / 14 | lewat 11% | tombol lahir dari titik |
| `ikon` | 300 / 16 | lewat 19%, 0,49 dtk | ikon memantul |
| `logo` | 447 / 26 | lewat 8-11%, 0,3 dtk | logo, tegas dan cepat |
| `kecil` | 543 / 30 | lewat 7%, 0,26 dtk | ikon kecil |
| `huruf`, `hurufCepat` | 210 / 21, 330 / 25 | hampir tanpa pantulan | teks |
| `geser` | 380 / 38 | tanpa pantulan, 0,21 dtk | benda digeser |
| `lebar` | 244 / 31 | tanpa pantulan, 0,26 dtk | kartu melebar rapi |

Benda besar dan serius memakai pantulan kecil. Benda kecil dan ceria boleh memantul banyak. Satu video sebaiknya punya dua atau tiga rasa pegas saja, supaya terasa satu dunia.

## Kurva

| Nama | Bezier | Untuk |
|---|---|---|
| `datang` | .07, .25, 0, .97 | masuk: sangat cepat lalu merayap, 0,4-0,5 dtk |
| `mundur` | 0, .59, 0, 1 | kamera mundur lalu merayap, 1 dtk |
| `kamera` | .66, 0, .14, 1 | kamera pindah tempat, 0,45-0,6 dtk |
| `pergi` | .66, 0, .81, .39 | keluar makin cepat, dipotong di puncak, 0,3-0,45 dtk |
| `tutup` | .73, 0, .88, .26 | bingkai menutup |
| `sedot` | .72, 0, 1, .5 | benda tersedot ke satu titik, 0,27 dtk |
| `angka` | .49, .08, .41, .99 | angka menghitung, 0,8 dtk |
| `cincin` | .38, .17, .66, .95 | cincin terisi, 0,78 dtk |
| `mekar`, `halus` | .62, 0, .12, 1 / .45, 0, .55, 1 | membuka tegas / pindah biasa |

Masuk memakai kurva yang melambat, keluar memakai kurva yang makin cepat. Kurva yang simetris di semua tempat membuat gerak terasa lamban dan seragam.

## Lama dan jeda

| Kejadian | Lama |
|---|---|
| Huruf ke huruf | 0,03-0,05 dtk |
| Kata ke kata | 0,08-0,1 dtk |
| Kartu ke kartu | 0,05-0,06 dtk |
| Titik memenuhi layar | 0,13-0,24 dtk, membesar berlipat |
| Isi wadah berganti | yang lama pudar 0,09 dtk, yang baru masuk setelah 0,1 dtk |
| Warna merek menjadi warna asli | 0,3 dtk |
| Kilat warna terbalik | 2-6 frame |
| Daftar makin cepat | 0,38, 0,30, 0,23, 0,18, lalu 0,13 dtk per langkah |
| Hentakan besar | tiap 1,1-1,8 dtk |
| Nama merek diam di akhir | 2-3 dtk |

## Berat dan reaksi

- **Mendarat:** gepeng 1,25 x 0,72, membal 0,92 x 1,09, tenang dalam 0,33 dtk. Pakai `gepeng(z, k)`.
- **Terdorong:** kolom yang ditabrak miring 7 derajat, minus 12, 6, lalu 0. Pakai `ungkit(t, a, 12)`.
- **Bersentuhan:** benda yang didorong mulai bergerak tepat saat tersentuh, bukan sesudahnya. Lihat frame di sekitar sentuhannya, karena terlambat 0,05 dtk saja membuat dua benda saling menembus.
- **Satu poros:** benda yang bergerak bersama ikut satu putaran atau satu kamera. Satu gerak induk lebih rapi daripada banyak gerak terpisah.
- **Berganti saat paling cepat:** warna, kata, atau adegan ditukar saat benda pemeran berada di kecepatan puncak, misalnya saat bandul lewat tengah.

## Kabur gerak

- Benda kecil yang melesat: `<Kabur>`. Bentuk yang tumbuh, menyusut, atau berubah: tajam. Mengaburkan semuanya membuat gambar lembek.
- Seluruh layar melesat: lewat `laju`, supaya frame itu dirender berkali-kali lalu dirata-ratakan di luar peramban. Menumpuk salinan satu layar penuh di peramban membuat warna gelap kehijauan.
- Angka yang menghitung tidak ikut kabur.

## Teks

- Kata utama 10-18% tinggi layar, puncak boleh 25-35%. Pengantar 3-7%.
- Kata muncul dari bawah garis sambil kabur, lewat sedikit, lalu duduk dalam 0,3 dtk.
- Aksen warna hanya di satu kata.
- Lama tampil minimal `0,35 + 0,24 x jumlah kata` detik.
- Dengan narasi, kata muncul 0-0,3 dtk sebelum diucapkan.
- Huruf yang menyala putih dulu lalu meredup setelah duduk menuntun mata ke kata terbaru (`nyala`).
