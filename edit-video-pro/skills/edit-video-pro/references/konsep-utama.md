# Konsep utama (disetujui user)

User sangat menyukai gaya ini dan memintanya jadi standar semua video, **dengan syarat tiap video baru tampil beda dan mengikuti isinya**. Yang tetap adalah cara berpikirnya; yang berganti adalah tampilannya.

**Wujud pastinya ada di `patokan.md`**: empat video yang dikirim user sendiri pada 2026-12-30 sebagai contoh yang ia mau. Kalau ragu, ikuti berkas itu.

## Yang selalu ada

1. **Tiap gagasan punya foto asli yang mewakilinya** dan bergerak sesuai arti kalimat (`foto-asli.md`).
2. Selang-seling: wajah pembicara, kolase penuh, kartu foto di belakang orang, satu adegan ramai (meja, tumpukan, kerumunan), wajah lagi.
3. Teks mengikuti ucapan kata demi kata: kata sambung kecil, satu kata kunci besar, kata penutup di selotip.
4. Satu warna utama diambil dari footage, satu warna selotip yang kontras.
5. Wajah ke grafis dan sebaliknya selalu dibawa benda atau kamera lewat `Rangkai`; potong bersih hanya antara dua gambar pembicara (`patokan.md`, Sambungan). Transisi dan bunyi jatuh di kata, bukan di sela acak. Wajah minimal separuh durasi.
6. Penutup mengulang satu foto kunci + judul + nama acara.

## Yang selalu diganti: jalankan peracik

```bash
python3 $S/scripts/racik.py mentah.mp4 --suasana tegas --simpan
```

Suasana dipilih dari isi: `hangat` (keluarga, makanan), `tegas` (opini, bisnis), `tenang` (kesehatan, curhat), `ceria` (promo, hiburan), `gelap` (kisah, misteri). Hasilnya: warna dari footage, jenis kertas, bentuk bidang, pasangan huruf, transisi, cara membuka, susunan, dan penutup, semuanya dihindarkan dari 5 video terakhir. `--simpan` menulis `tema` dan `gaya` ke `project.json` serta mencatat `riwayat-gaya.json`. Kalau folder kerjanya repo, ikut commit `riwayat-gaya.json` di akar repo supaya sesi berikutnya tahu apa yang sudah dipakai.

Kalau resep menyebut huruf selain `bawaan`: `python3 $S/scripts/huruf.py <grotesk> <serif>`, lalu `cek.mjs` lagi.

Lalu pakai `tema.bahaya` sebagai `warna` di `daftar.json` untuk garis tepi potongan foto.

| Bahan | Pilihan |
|---|---|
| `kertas` | krem, gelap, kraft, kotak (buku tulis), koran, warna, titik |
| `bentuk` | kotak, lingkaran, sobek, lengkung, belah, garis, kuas |

Satu video memakai satu kertas; boleh satu adegan `gelap` atau `warna` sebagai puncak lewat prop `kertas` di `Kolase`. `bentuk` boleh berganti sekali di tengah.

## Resep adalah titik awal, isi yang menentukan

- Resep tidak cocok dengan isinya (warna ceria untuk kisah duka)? Ganti dan catat gantinya.
- **Foto dicari baru untuk tiap video.** Jangan memakai lagi tangan stop, jempol, patung menoleh, timbangan, atau kertas remas dari video "Berani Bilang Enggak" kecuali videonya memang bagian dari seri yang sama.
- Tulis minimal **satu adegan yang belum pernah ada**, lahir dari kalimat paling penting di video itu: dua foto yang disambung jadi satu benda, foto yang robek terbelah saat kata "tapi", foto yang tertulisi, urutan foto seperti buku flip.
- Bukan podcast? Tetap pakai cara pikirnya. Produk: foto produk user dipotong dan dijadikan tokoh utama. Tempat: kartu dan bingkai foto lokasi. Tutorial: tangkapan layar di `Meja`. Cerita: polaroid berurutan. Tanpa footage: kolase penuh dengan `Panggung` dan `Bingkai` sebagai jeda.

## Cek sebelum render

Lihat lembar gambar diam dan jawab jujur: kalau teksnya dihapus, apakah fotonya masih bercerita tentang video **ini**? Kalau disandingkan dengan video sebelumnya, apakah langsung terlihat beda warna, bentuk, dan susunannya? Kalau salah satunya tidak, perbaiki dulu.
