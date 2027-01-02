# Materi: isi klip user tidak boleh rusak

Diminta user pada 2026-12-31: klip mentah yang ia kirim **sudah dipilih dan dipotong olehnya**, jadi materinya harus utuh, jelas, dan bermakna. Sebabnya: di sepuluh klip Ernest Prakasa skill 1.11.0 hanya memakai 61-87 % kata bermakna, memindah kalimat terbaik ke depan, dan beberapa potongan jatuh sebelum katanya selesai. Contoh, alasan, dan kalimat penghubung ikut hilang.

Gaya gambar boleh bebas. Materi tidak.

## Aturan

1. **Pakai semuanya dulu.** `materi.py --susun` memasukkan seluruh ucapan sesuai urutan asli dan hanya merapatkan jeda kosong di atas 0,6 dtk. Membuang adalah pengecualian yang harus punya alasan, bukan langkah baku.
2. **Durasi mengikuti isi.** Klip mentah 40-80 dtk biasanya jadi 38-70 dtk. Jangan memendekkan demi angka 30-60 dtk. Hanya rekaman panjang yang belum dipilih (di atas 2,5 menit) yang boleh disarikan, dan tiap bagiannya tetap satu pikiran utuh.
3. **Urutan tidak diubah.** Cerita, sebab akibat, dan tanya jawab bergantung pada urutannya.
4. **Pembuka kuat = salinan.** Kalau 3 detik pertamanya datar, salin satu kalimat pendek (paling lama 4,5 dtk) ke depan dengan `"kait": true`; aslinya tetap di tempatnya. Pilih kalimat yang membuat orang bertanya, bukan kesimpulan yang menghabiskan ceritanya. Kalau pembuka aslinya sudah menarik, tidak perlu kait.
5. **Yang boleh dibuang**, dicatat di `buang` beserta alasannya:

| `alasan` | Contoh |
|---|---|
| `pengisi` | "eee", "gitu ya", "oke" yang berdiri sendiri |
| `ulangan` | kalimat yang langsung diucapkan ulang dengan isi sama; simpan versi yang lebih lancar |
| `salah ucap` | mulai lalu berhenti, disusul versi betulnya |
| `menyela` | "iya", "wow" dari lawan bicara di tengah kalimat |
| `di luar topik` | menyapa penonton, urusan teknis rekaman |
| `kalimat putus` | awal atau akhir klip mentah yang kalimatnya tidak selesai |
| `diminta user` | user sendiri meminta versi pendek |

6. **Yang tidak boleh dibuang**, walau terasa panjang: pertanyaan yang dijawab setelahnya, contoh dan angka, alasan ("karena..."), syarat dan pengecualian ("kecuali...", "tapi..."), kalimat penutup pikirannya. Membuang pengecualian mengubah pendapat orang itu.
7. **Tepi potongan jatuh di tempat sepi**, setelah ekor kata habis (huruf s, h, k, ng paling sering terpotong), dengan sisa napas 0,15-0,3 dtk. `materi.py` mencarinya sendiri; jangan mengetik `in`/`out` dengan kira-kira.
8. **Beri ruang setelah kalimat penting**: 0,3-0,5 dtk. Terlalu rapat terasa dikejar, bukan berkelas.

## Urutan kerja

```bash
python3 $S/scripts/materi.py --susun     # semua ucapan masuk; sudah terbagi di pergantian kamera
cat out/naskah.txt                       # baca utuh, putuskan apa yang benar-benar perlu dibuang
# isi "buang" (dan klip kait bila perlu) di project.json, lalu:
python3 $S/scripts/materi.py --susun     # susun lagi; klip kait dipertahankan
python3 $S/scripts/materi.py             # harus MATERI UTUH; tanda "baca" dinilai sendiri
```

```json
"clips": [{"id": "kait", "in": 29.55, "out": 32.55, "kait": true}],
"buang": [{"in": 57.38, "out": 57.94, "alasan": "kalimat putus"}]
```

Klip panjang tidak perlu dipecah di `project.json`. Pergantian kamera, kolase, dan foto diatur di `Main.tsx` memakai `Ad` dan `X('c', 'kata')` (detik kata itu di klip c; wajib dipakai kalau ada kait, karena katanya terdengar dua kali).

Jalankan `materi.py` lagi setelah `Main.tsx` jadi: ia juga menghitung teks di layar. Setelah `mix.py`, jalankan `materi.py --dengar`: suara jadi ditranskrip ulang dan kata yang tertelan disebutkan detiknya.

## Lima pertanyaan sebelum menggambar

Baca `out/naskah.txt` keras-keras seperti orang yang belum pernah mendengar podcastnya.

1. Apa **satu kalimat** inti video ini? Tulis di rencana. Semua adegan besar harus mendukungnya.
2. Apakah jalannya lengkap: masalah atau pertanyaan -> alasan atau cerita -> contoh -> kesimpulan? Bagian mana yang bolong?
3. Tiap "itu", "dia", "makanya", "jadi": jelas merujuk ke apa?
4. Apakah pembicaranya akan setuju bahwa ini memang maksudnya?
5. Apakah kalimat terakhirnya selesai dan enak dikenang?

Ada jawaban tidak? Kembalikan bagian yang dibuang. Kalau bolongnya memang dari klip mentah (mulai atau berhenti di tengah kalimat), beri tahu user dan sebutkan detiknya; jangan menambal dengan kalimat karangan.

## Materi yang terasa berkelas

- **Teks di layar membawa gagasan, bukan pecahan.** Satu susunan = satu frasa yang bisa dimengerti tanpa suara ("harus ada kalkulasinya", bukan "harus" lalu "nya"). Minimal 70 % kata materi tertulis; ini dihitung `materi.py`.
- **Kata kunci besar = kata yang memikul arti**, bukan kata yang kebetulan keras.
- **Alasan dan sebab akibat diberi adegan penjelas**; ucapan biasa cukup wajah dan teks. Bagian penghubung boleh tenang: wajah, satu ukuran kamera, tanpa efek.
- **Kesimpulan mendapat ruang**: adegan paling bersih, teks paling sedikit, jeda setelahnya.
- **Kartu penutup memakai kata pembicara sendiri**, 2-5 kata dari kalimat kesimpulannya.
- Istilah asing atau nama diperiksa ejaannya sebelum tampil besar.
- Video lebih panjang berarti adegan lebih banyak, bukan adegan lebih lama: irama tetap satu perubahan besar tiap 1,3-2,2 dtk (`patokan.md`).
