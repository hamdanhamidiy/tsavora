# Merancang cerita

## Dari permintaan ke rencana

1. Tulis satu kalimat: setelah menonton, penonton tahu atau merasa apa?
2. Pecah menjadi 4-8 potongan teks layar, 1-5 kata, bahasa sehari-hari. Baca keras-keras. Kalau terdengar seperti brosur, tulis ulang.
3. Pilih benda pemeran dari dunia topiknya, disederhanakan menjadi bentuk dasar: koin (keuangan), tetes (air), kursor (aplikasi), biji kopi, kunci, garis jalan.
4. Tulis jalan hidupnya. Tiap panah harus bisa dijawab "karena apa?".
5. Isi tabel adegan, baru menulis kode.

### Contoh rencana (iklan 15 detik, 120 BPM)

Pesan: mencatat uang kecil itu mudah. Pemeran: koin. Jalan hidup: `koin -> tombol tambah -> ikon kopi di kolom isi -> potongan cincin -> koin di logo`.

| Detik | Layar | Sebabnya | Datang | Pergi | Bunyi |
|---|---|---|---|---|---|
| 0-2,3 | "Uang kecil sering hilang." koin jatuh di atas kata dan menggelinding | koin mendarat, huruf terlonjak | huruf dari balik garis | koin jatuh dari ujung kata, huruf ikut jatuh | duk, jatuh |
| 2,3-3,4 | koin jatuh, garis kecepatan | terusan jatuh | kamera ikut turun | koin membesar jadi tombol | wus |
| 3,4-5,3 | "Catat sekali ketuk." tombol ditekan, menjadi kolom isi | jari menekan | pegas tombol | kolom naik jadi baris | klik, ketik |
| 5,3-7 | "Yang kecil juga." daftar terisi | baris pertama sudah ada | baris menyusul | ikon terbang | pop, pop, pop |
| 7-10 | "Ke mana perginya?" cincin, angka 80.000 | ikon mendarat jadi potongan | cincin tumbuh | layar menyusut | kilau |
| 10-11,5 | ponsel utuh, dunia kuning, "Semua tercatat." | kamera mundur | terusan mundur | dunia menutup | wus, dum |
| 11,5-15 | koin berputar, nama merek keluar dari koin, diam | dunia menjadi koin | putaran | - | duk, kilau |

## Susunan menurut durasi

| Durasi | Susunan |
|---|---|
| 6-10 dtk | satu gagasan, satu perubahan besar, nama merek |
| 12-15 dtk | masalah 2-3 dtk, cara 3-5 dtk, bukti 3-4 dtk, nama 2-3 dtk |
| 20-30 dtk | masalah, jawaban, tiga manfaat dengan tata letak berbeda, puncak, nama |
| 45 dtk, bernarasi | menyentuh penonton 7 dtk, masalah 3, nama produk 2, cara pakai 3, empat fitur 6, bukti 14, manfaat 6, ajakan 4 |
| Penjelasan | pertanyaan, gambaran sederhana, 3 langkah atau sebab, ringkasan satu gambar |
| Pembuka merek | bentuk dasar menunjukkan sifat merek, tenaga naik, hening sekejap, nama |

- **Detik pertama sudah bergerak** dan sudah ada benda pemerannya. Jangan membuka dengan logo.
- **Dua puncak:** satu di sepertiga awal, satu sebelum nama merek. Sebelum puncak ada sela yang lebih tenang.
- **Hening sebelum nama:** layar hampir kosong 0,2-0,5 dtk, musik ikut berhenti (`sela`).
- **Akhir diam 2-3 dtk** supaya nama terbaca dan video enak diulang.

## Membuat tiap video berbeda

Mengganti warna saja tidak cukup. Bedakan minimal empat dari enam hal ini dari video sebelumnya: benda pemeran, susunan layar, cara membuka, pasangan transisi, gerak huruf, dan warna musik. `racik.py` membantu mengingatnya.

## Dengan narasi

- Kalimat baru berarti adegan baru. Perubahan gambar jatuh dalam 0,2 dtk dari ucapannya.
- Gambar **membuktikan** ucapan, bukan mengulangnya. Ucapan "otomatis" ditunjukkan saklar yang menyala sendiri.
- Ambil waktu tiap kata dari transkrip lalu tulis di atas `Video.tsx` sebagai satu daftar, supaya semua adegan merujuk ke sana.
- Lama video mengikuti narasi ditambah 2 dtk di akhir.

## Dengan data

- Satu angka penting per saat, besar. Sisanya redup.
- Jumlah bagian harus sama dengan totalnya, dan persen dihitung dari data yang sama.
- Urutan warna konsisten dari daftar sampai grafik.
