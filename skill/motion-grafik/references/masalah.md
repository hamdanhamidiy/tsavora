# Masalah yang pernah terjadi

| Gejala | Sebab dan perbaikan |
|---|---|
| Benda berkedip atau meloncat satu frame | `qc.py` memberi detiknya. Lihat `lihat.mjs "a-b/0.0167"` di sekitarnya. Biasanya ada `t >= a && <X/>` tanpa cara datang, atau lapisan baru menutupi yang lama |
| Dua benda saling menembus saat bertabrakan | benda yang didorong terlambat bergerak. Majukan awal pegasnya 0,05-0,12 dtk dan periksa per frame |
| Warna gelap menjadi kehijauan saat kabur | satu layar penuh dibungkus `<Kabur>`. Pakai `export const laju` |
| Seluruh gambar lembek | bentuk besar ikut dibungkus `<Kabur>`. Bungkus benda kecil saja |
| Dua angka bertumpuk | angka dihitung dari `useT()` langsung. Pakai `Angka` atau `bulat(t)` |
| Gerak benda tidak kabur atau berhenti | komponennya memakai `useCurrentFrame()`, atau waktunya dihitung di luar `<Kabur>`. Hitung di dalam komponen anak dengan `useT()` |
| Gradasi bergaris-garis | tambahkan `<Butir k={.05} />` di lapisan teratas |
| Kaki huruf y, p, g terpotong | wadah `overflow: hidden` terlalu pendek. `Teks` sudah memberi ruang, wadah buatan sendiri perlu tinggi 1,6 kali ukuran huruf |
| Huruf memakai bentuk bawaan | nama huruf salah tulis atau belum dipasang dengan `huruf.mjs` |
| `cek.mjs` menandai hiasan | beri `data-hias=""` di elemennya |
| Render berhenti di tengah | jalankan lagi perintah yang sama, potongan yang sudah jadi dipakai lagi. Untuk alat dengan batas waktu 10 menit pakai `--menit 9` atau jalankan di latar belakang |
| Render lambat | normal: frame yang kabur digambar 5-22 kali. Periksa `laju`, jangan sampai menyala sepanjang video |
| Chrome tidak ditemukan | isi `CHROME=/jalur/ke/chrome`, atau biarkan Remotion mengunduhnya saat render pertama |
| Suara tidak ada | jalankan `suara.py`, lalu `render.mjs` sekali lagi. Gambarnya tidak dirender ulang |
| Lembar gambar terlihat lama | `lihat.mjs` membuang lembar lama tiap dijalankan. Buka berkas yang namanya tercetak di akhir |
| Paket gagal diunduh | periksa jaringan ke registry.npmjs.org. Huruf juga diambil dari sana |
