# Foto asli yang bergerak

User lebih suka **foto sungguhan** sebagai bahan utama daripada benda 3D: potongan hitam putih bergaris tepi warna di atas kertas, kartu foto miring di belakang orang, meja penuh polaroid. Ini pilihan pertama untuk podcast, opini, dan edukasi. Benda 3D (`tiga-dimensi.md`) hanya kalau user memintanya atau tidak ada foto yang mewakili.

## Mencari foto

1. Tulis tabel: kalimat -> gagasannya -> benda atau adegan nyata yang bisa difoto -> gerak. Cari **makna**, bukan kata harfiah: "berharap" = patung yang menoleh menunggu, "enggak semua mau membantu" = dua tangan yang nyaris bersentuhan lalu menjauh.
2. `WebSearch` dengan `allowed_domains: ["pexels.com"]`, kueri bahasa Inggris: subjek + "plain background" (supaya mudah dipotong). Nomor foto ada di ujung alamat halamannya.
3. Unduh kecil dulu untuk memilih dengan mata: `https://images.pexels.com/photos/<nomor>/pexels-photo-<nomor>.jpeg?auto=compress&cs=tinysrgb&w=420`, susun jadi satu lembar. Ambil 30-40 kandidat, pakai 12-18.
4. Pilih: latar polos, subjek utuh, orang Asia Tenggara/Asia kalau ceritanya Indonesia, tanpa logo dan tulisan. Kalau subjek terpotong tepi foto, letakkan sisi itu menempel tepi kanvas.
5. Alamat yang perlu diizinkan: `images.pexels.com`. Kalau diblokir, minta izin lewat pengaturan lingkungan. Kalau tetap tidak bisa, minta foto ke user.

Pexels gratis untuk video, termasuk komersial. Jangan menampilkan orang di foto seolah pelaku hal buruk atau seolah mendukung sebuah produk, dan jangan mengambil foto dari video referensi. Jangan menamai orang di foto.

## Menyiapkan: `python3 $S/scripts/foto.py daftar.json`

```json
{"warna": "#E8357F", "foto": [
  {"id": "stop", "pexels": 9017588, "potong": true},
  {"id": "tangan", "pexels": 37459166, "potong": true, "pisah": 2, "tepi": [0,0,1,0]},
  {"id": "malam", "pexels": 8070525},
  {"id": "kertas", "pexels": 1587442, "bw": true, "remas": 7}
]}
```

`potong` = buang latar, hitam putih, garis tepi `warna`. Sisa latar, bayangan, dan garis tipis yang menggantung dibersihkan sendiri. Sisi yang terpotong tepi foto otomatis jadi **kertas sobek**, jadi lengan atau badan tidak lagi putus lurus di udara; `tepi: [kiri, atas, kanan, bawah]` dengan 0 = biarkan sisi itu polos karena akan menempel tepi kanvas.

| Hasil di `out/foto.jpg` | Obat |
|---|---|
| Fotonya ramai: beberapa benda ikut terpotong, atau benda berangka (tiang, pagar, jari-jari) pecah | `"kotak"`: ambil hanya daerah bendanya. Kalau tetap pecah, ganti foto; pemotong ini lemah untuk benda berangka |
| Ada sisa benda lain yang menempel | `"buang": [[x0, y0, x1, y1], ...]` kotak yang dihapus (0..1 dari foto yang dipakai) |
| Bagian benda ikut hilang, atau bendanya memang beberapa | `"banyak": true` |
| Tali, kabel, atau tangkai tipis ikut hilang | `"tipis": true` |
| Terlalu keras atau terlalu pucat | `"kontras"`: 1 wajar, 0.6 lembut, 1.4 keras; `"terang"`: -40..40 |

`pisah: 2` = dua benda jadi `<id>1`, `<id>2` supaya bisa digerakkan sendiri. `kotak: [x0,y0,x1,y1]` = ambil sebagian (0..1). `remas: 7` = gumpalan kertas `remas1..7` dari tekstur. `balik`, `garis` (tebal garis tepi), `file`/`url`. Sumber tercatat di `media/gambar/SUMBER.txt`. Selalu lihat hasil potongannya sebelum dipakai.

Pakai warna utama dari `racik.py` (`tema.bahaya`) sebagai `warna`, supaya garis tepinya serasi.

## Komponen (`./foto`)

- `<Potongan src at x y w dari="kiri|kanan|atas|bawah|pop" r balik pukul={detik} besar pergi={[detik, dx, dy]} miring={[[detik, derajat]]}>` satu potongan. `at` = saat mendarat; ia berangkat 0,3 dtk lebih awal dari luar layar dengan kabur gerak, lalu bergoyang halus. `out` = pergi lewat sisi datangnya, atau `ke`. `ungkap={detik}` = siluet gelap sampai detik itu. Di dalam `Kolase`, kosongkan `x y w`.
- `<KartuFoto src at x y w h r putar={detik} src2 redup fokus>` kartu bersudut bulat, selalu utuh. Datang dari `dari` (1 kanan, -1 kiri), pergi ke seberangnya. `putar` membalik kartu; tanpa `src2` fotonya jadi tercermin (cocok untuk "sebaliknya", "berbalik").
- `<KertasRemas at tinggi>` gunungan kertas jatuh (gagal, sia-sia, sampah).
- `Kolase` punya `tengah={<Potongan .../>}`: di atas blok warna, di bawah selotip. `orang` = potongan pembicaranya sendiri, jadi ia tetap tampil di dalam kolase.
- `Meja` menerima `foto` di polaroid beserta `teks` tulisan tangannya; `geser` menurunkan isi meja supaya ada ruang teks.

## Tiga susunan

1. **Kolase penuh** (1-2 dtk): `atas` serif kecil, `judul` kata utama, potongan di `tengah`, kata penutup di `label` atau `Selotip`. Lima `susunan` bergantian (`patokan.md`, Aset).
2. **Kartu di belakang orang** (`behind` di `Bicara`): satu kartu besar + satu kecil miring berlawanan, `Coret lingkar` di belakangnya, teks di atas kartu, kata terakhir di `Selotip` warna.
3. **Meja**: jendela foto utama, kamera mundur, 6-9 polaroid dan pesan berdatangan.

Selang-seling dengan wajah pembicara. Kolase penuh maksimal 2 kali berturut-turut kecuali salah satunya memuat pembicaranya. Satu gerakan foto harus menjelaskan kalimatnya (menjauh, terbalik, jomplang, menumpuk), bukan sekadar masuk layar.
