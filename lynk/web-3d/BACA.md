# Web Tsavora Studio

- `index.html`: sumber halaman. `gaya.css`: seluruh tampilan (warna, huruf, tata letak).
- `lensa.js`: kanvas WebGL di belakang halaman. Memutar foto `<img class="latar" data-lensa="fx fy terang jenuh putar">` dengan tepi lensa kabur, kilat negatif, dan warna panas. Tanpa WebGL atau JavaScript, foto tampil biasa.
- `gerak.js`, `gerak.css`: film mengikuti gulir (bagian `#isi`). Film ada di `aset/film/` (120 bingkai), dibuat dengan `alat/film.py` (Blender lewat `pip install bpy`) lalu `alat/kemas-film.py`.
- `alat/judul.py`: membuat goresan "video" di judul. `karya3d.js` dan `mesin3d.js`: benda 3D proyek, sekarang hanya dipakai `alat/` untuk membuat gambar `aset/karya-*.webp`.
- `python3 gabung.py` membuat `tsavora-studio.html`, satu berkas siap diunggah. Jalankan setelah mengubah sumber.
- Lihat secara lokal: `python3 -m http.server 8123` di folder ini.
- Tautan produk Lynk: isi `LYNK` di bagian bawah `index.html`.
- `alat/`: pembuat gambar `aset/arsip-*.webp`, `aset/skill-*.webp`, dan `aset/karya-*.webp` (yang terakhir dipotong ke tepi benda setelah dirender). `node alat/render.cjs [benda]`.

Asal benda: kapal dari marlint-test-lte, batang emas dari antam_malang, diorama dari modul-uap-194 (Blender), layar dibuat ulang dari alur cms-pt-rolas. Isi layar dan data dasbor adalah contoh. Benda galeri dibuat dari kode; motif pada kain digambar sendiri, bukan foto kain Sikka. Tinggi 26 tiang Dashboard NLP mengikuti weighted F1 tiap percobaan.

Foto dari Unsplash (lisensi Unsplash, boleh komersial): 1547471080-7cc2caa01a7e (akasia), 1523805009345-7448845a9e53 (jerapah), 1448375240586-882707db888b (hutan), 1509042239860-f550ce710b93 (kopi). Pagi Rimba adalah merek contoh.

Foto di `aset/foto/`, juga dari Unsplash: 1492691527719-9d1e07e534b4 (pemotret), 1516426122078-c23e76319801 (safari, pelat disamarkan), 1519501025264-65ba15a82390 (kota), 1478720568477-152d9b164e26 (proyektor), 1599640842225-85d111c60e6b (kapal, nama kapal dihapus), 1610375461246-83df859d849d (emas), 1446776811953-b23d57bd21aa (orbit), 1519494026892-80bbd2d6fd0d (ruang), 1444723121867-7a241cacace9 (malam). Foto ini suasana, bukan dokumentasi klien.

Huruf: Inter Tight dan Pinyon Script, lisensi SIL OFL.
