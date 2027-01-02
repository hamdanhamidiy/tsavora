# Menyusun rencana.json

Satu baris = satu adegan. Kamu hanya menentukan **apa yang dikatakan gambar**. Waktu, letak, ukuran, kamera, sambungan, dan bunyi dihitung dari sini.

```json
{"no": 4, "detik": "6.6-8.2", "jenis": "wajah+foto", "varian": "samping", "teks": "padahal *gajinya* / cuma cukup buat *makan*", "foto": ["benda:uang"]}
```

`no` dan `detik` hanya penanda baca: mengubahnya tidak berpengaruh.

## Menulis "teks"

| Tanda | Arti |
|---|---|
| `*kata*` | Kata kunci, dibesarkan. Satu sampai tiga kata, satu per tampilan |
| `/` | Ganti tampilan: yang sebelum `/` pergi, yang sesudahnya datang |
| `(kata)` | Diucapkan tetapi tidak ditampilkan ("eh", "gitu", pengulangan) |

- Semua ucapan harus ada, berurutan. Boleh memindahkan kata ke adegan sebelah, tidak boleh menghilangkannya.
- Satu tampilan 3-7 kata. Satu adegan 1,2-4 detik.
- Pecah di jeda arti, bukan di tengah frasa: `belajar bilang *enggak*`, jangan `belajar bilang / *enggak*`.
- Uji kata kunci: baca hanya kata-kata berbintang dari awal sampai akhir. Kalau maksud videonya masih tertangkap, pilihannya benar.

| Kalimat | Lemah | Kuat |
|---|---|---|
| dia bekerja dari pagi sampai malam tanpa digaji | `*bekerja* dari pagi` | `dari pagi sampai malam / *tanpa digaji*` |
| aku belajar untuk bilang enggak | `aku *belajar* untuk` | `aku belajar untuk bilang *enggak*` |
| bukan karena apa-apa | `bukan *karena*` | `*bukan* karena apa-apa` |

## Memilih "jenis"

Tanya: **kalau suaranya dimatikan, gambar apa yang membuat kalimat ini tetap dimengerti?**

| Kalimatnya | jenis | Isian tambahan |
|---|---|---|
| Cerita, pengakuan, ucapan biasa | `wajah` | |
| Menyebut benda, orang, tempat sambil bercerita | `wajah+foto` | `foto` 1-3 |
| Satu gagasan kuat, istilah | `kolase` | `foto` 0-2 |
| Suasana, tempat | `foto` | satu `utuh:` |
| Satu benda jadi pusat | `sorot` | `foto` 1-2 |
| Kalimat kunci, kesimpulan | `teks` | |
| Dua sampai lima hal berurutan | `daftar` | `"isi": ["nasi", "lauk", "sayur"]` |
| Bukan A tapi B, sebelum dan sesudah | `banding` | `"kiri": "takut", "kanan": "berani"` |
| Angka yang diucapkan | `angka` | `"angka": "80%"`, `"Rp50.000"`, `"3 juta"` |
| Naik, turun, untung, rugi | `grafik` | `"arah": "naik"` |
| Proses, naik level, hampir berhasil | `tahap` | `foto` 0-1 |
| Semua orang, masyarakat, satu yang beda | `ramai` | sekali |
| Percakapan, pesan | `chat` | `"nama": "Ibu", "pesan": [{"dari": "dia", "t": "pulang kapan?"}, {"dari": "aku", "t": "nanti ya"}]` |
| Banyak kenangan, bukti, pilihan sekaligus | `meja` | `foto` atau `"benda": ["tagihan", "deadline"]`, sekali |
| Puncak tegang | `siluet` | sekali |
| Masa lalu | `dulu` | paling banyak dua |
| Pagi sampai malam | `waktu` | `"isi": [{"jam": "07.00", "saat": "pagi", "c": "Bangun"}]` |
| Pindah kota atau negara | `peta` | `"rute": [{"n": "Jakarta", "lon": 106.8, "lat": -6.2}, {"n": "Tokyo", "lon": 139.7, "lat": 35.7}]` |

Isi `chat` adalah ilustrasi: pakai kalimat yang memang diceritakan pembicaranya, dan sebutkan ke user.

**Keseimbangan** (diperiksa otomatis): pembicaranya tampak 54-66% durasi, minimal empat jenis adegan, paling banyak tiga adegan grafis berurutan, gambar di sepertiga sampai setengah adegan.

`varian` boleh dihapus: dipilihkan dan tidak berulang. Tulis sendiri kalau ingin tampilan tertentu (`rencana.py --menu`). Yang berguna diketahui:
- `wajah`: `belakang` = kata kunci raksasa di belakang kepala (untuk satu kata pendek), `dekat` = kamera merapat (penekanan), `jendela` = bingkai di atas kertas.
- `kolase`: `penuh` untuk puncak, `belah` untuk pertentangan, `poster` dan `tumpuk` untuk istilah.
- `foto`: `atas` menaruh teks di atas foto, jadi hanya kalau orang atau bendanya di bawah.

Pilihan lain per adegan: `"lewat"` (cara masuk: `naik` `turun` `kiri` `kanan` `sapu` `raster` `potong`) dan `"gaya"` (gaya teks). Biasanya dibiarkan kosong.

## Memilih "foto"

| Tulis | Jadi |
|---|---|
| `"benda:uang"` | Salah satu dari 185 benda bawaan, tanpa internet. Cari: `python3 $S/scripts/benda.py --cari "gaji telat bayar"` |
| `"potong:9017588"` | Foto Pexels nomor itu, latarnya dibuang |
| `"utuh:8070525"` | Foto Pexels utuh, untuk jenis `foto` atau kartu |
| `"potong:ibu.jpg"` | Foto kiriman user di `foto/ibu.jpg` |

- Nomor Pexels ada di ujung alamat fotonya: `pexels.com/photo/orang-memasak-9017588/`. **Jangan mengarang nomor**: cari dulu dengan pencarian web (`site:pexels.com gaji amplop`), lalu lihat hasilnya di `out/foto.jpg`.
- Foto yang baik dipotong: satu benda atau orang, tepinya jelas, latarnya polos. Untuk pemandangan dan keramaian pakai `utuh:`.
- Pilih benda yang **mewakili arti**, bukan kata yang kebetulan disebut. "Dia memberi waktunya" lebih kuat dengan jam pasir daripada orang memberi sesuatu.
- Satu gambar paling banyak dua kali.
- Foto perlu dipotong lebih rapi: tulis sebagai objek, misalnya `{"foto": "potong:9017588", "kotak": [0.1, 0, 0.9, 1]}`. Pilihan lain di `references/foto-asli.md`.

## Penutup

`"penutup": {"miring": "belajar", "tebal": "bilang enggak", "sub": "nama acara"}`. `tebal` = dua sampai empat kata yang menyimpulkan video, bukan kata terakhir yang kebetulan. `sub` hanya kalau nama acaranya memang diketahui.

## Contoh jadi

Ucapan: "Dulu aku takut bilang enggak. Semua orang minta tolong, aku iyain. Sampai suatu hari aku sakit, dan nggak ada satu pun yang datang. Di situ aku sadar, baik itu bukan berarti selalu bisa."

```json
{
 "judul": "Belajar Bilang Enggak",
 "adegan": [
  {"jenis": "wajah", "varian": "belakang", "teks": "Dulu aku *takut* / bilang enggak."},
  {"jenis": "ramai", "teks": "*Semua orang* minta tolong,"},
  {"jenis": "chat", "nama": "Teman", "pesan": [{"dari": "dia", "t": "tolongin dong"}, {"dari": "aku", "t": "iya"}], "teks": "aku *iyain*."},
  {"jenis": "wajah+foto", "teks": "Sampai suatu hari aku *sakit*,", "foto": ["benda:obat"]},
  {"jenis": "siluet", "teks": "dan *nggak ada* / satu pun yang datang."},
  {"jenis": "wajah", "varian": "dekat", "teks": "Di situ aku *sadar*,"},
  {"jenis": "banding", "kiri": "baik", "kanan": "selalu bisa", "teks": "baik itu bukan berarti selalu bisa."}
 ],
 "penutup": {"miring": "belajar bilang", "tebal": "enggak", "sub": ""}
}
```

## Adegan khas buatan sendiri

Satu sampai dua adegan yang hanya cocok untuk video ini membuatnya tidak terasa seperti template. Opsional; lewati kalau ragu.

1. Tulis komponennya di `src/khusus.tsx` mengikuti `Contoh` di berkas itu, lalu daftarkan di `KHUSUS`. Ia menerima `a`, `b` (detik mulai dan selesai) dan `bait` (kata beserta waktunya).
2. Panggil: `{"jenis": "khusus", "varian": "NamaAdegan", "teks": "..."}`.
3. Alat yang tersedia: `references/komponen.md`. Semua gerak harus dihitung dari `useT()`, tanpa animasi CSS.
