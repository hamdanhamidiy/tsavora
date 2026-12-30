# Web Tsavora Studio 3D

- `index.html`: sumber halaman. `karya3d.js`: benda dari proyek (kapal, emas, diorama, layar). `mesin3d.js` dan `mesin3d.css`: mesin panggung dari skill uiux-web.
- `gerak.js`, `gerak.css`: film mengikuti gulir (bagian `#isi`) dan ayunan foto situs. Film ada di `aset/film/` (120 bingkai), dibuat dengan `alat/film.py` (Blender lewat `pip install bpy`) lalu `alat/kemas-film.py`.
- `python3 gabung.py` membuat `tsavora-studio.html`, satu berkas siap diunggah. Jalankan setelah mengubah sumber.
- Lihat secara lokal: `python3 -m http.server 8123` di folder ini.
- Tautan produk Lynk: isi `LYNK` di bagian bawah `index.html`.
- `alat/`: pembuat gambar `aset/arsip-*.webp` dan `aset/skill-*.webp`. `node alat/render.cjs [benda]`.

Asal benda: kapal dari marlint-test-lte, batang emas dari antam_malang, diorama dari modul-uap-194 (Blender), layar dibuat ulang dari alur cms-pt-rolas. Isi layar dan data dasbor adalah contoh. Benda galeri dibuat dari kode; motif pada kain digambar sendiri, bukan foto kain Sikka. Tinggi 26 tiang Dashboard NLP mengikuti weighted F1 tiap percobaan.

Foto dari Unsplash (lisensi Unsplash, boleh komersial): 1547471080-7cc2caa01a7e (akasia), 1523805009345-7448845a9e53 (jerapah), 1448375240586-882707db888b (hutan), 1509042239860-f550ce710b93 (kopi). Pagi Rimba adalah merek contoh.
