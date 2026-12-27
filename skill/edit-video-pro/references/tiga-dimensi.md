# Benda 3D yang sesuai ucapan

Aturan pertama: **benda 3D adalah terjemahan kalimat, bukan hiasan.** Kalau bendanya bisa dipindah ke video lain tanpa terasa aneh, benda itu salah pilih.

## Cara menentukan benda

1. Tulis tema video dalam satu kalimat ("susah nolak dan berharap kebaikan dibalas").
2. Untuk tiap kalimat, tanya: kata kerja atau perbandingannya apa? Cari benda nyata yang **melakukan** hal itu.
3. Buat tabel kalimat -> benda -> gerak -> kata yang memicu gerak. Gerak utama harus jatuh tepat di kata itu.
4. Pilih 5-8 yang terkuat; kalimat lain cukup orangnya bicara. Pakai benda berulang dengan peran tetap (satu tokoh, satu warna = pembicara) supaya terasa satu cerita.
5. Warna benda utama diambil dari footage (baju, tanda nama, latar).

Contoh yang sudah terbukti (podcast tentang berani menolak):

| Kalimat | Benda | Gerak di kata |
|---|---|---|
| enggak semua orang mau membantu kamu | kerumunan tokoh, satu berwarna | satu per satu membelakangi |
| semua hal aku iyain | balon "iya" di belakang orangnya | muncul bertubi-tubi di "iyain" |
| itu akan berbalik ke aku | bumerang | lewat belakang kepala, mendarat di "ke aku" |
| aku nolong orang lain, orang lain nolong aku | kado | dikirim, lalu kembali |
| aku 100%, kembalinya 100%, enggak bisa | timbangan | seimbang, lalu jatuh di "enggak bisa" |
| belajar bilang enggak | tombol besar | ditekan tepat di "enggak" |
| kita emang orang baik | hati di antara dua orang | menyala di "orang baik" |
| ya udah, tolongin aja | tokoh memikul tumpukan kado | bertambah tinggi, goyah |

Ide untuk tema lain: uang (celengan retak, koin menumpuk, keran bocor), waktu (jam pasir, domino), karier (tangga, pintu, papan catur), belajar (kunci, bola lampu, puzzle), bisnis (toko kecil yang tumbuh, troli), kesehatan (baterai, jantung), hubungan (benang kusut, jembatan, magnet), teknologi (roda gigi, kabel, saklar).

## Memakai

```bash
npm i three esbuild puppeteer-core
```

`tiga/daftar.json` berisi `warna` dan `adegan`. Tiap adegan: `jenis`, `mulai` (detik video jadi), `lama`, dan `E` = detik kejadian **dihitung dari `mulai`**. Isi template adalah contoh lengkap dari tabel di atas; ganti semua waktunya dari `words.json`.

1. `node tiga/run.mjs timbang --cek 0.6,2.9` lalu lihat `out/3d_*`.
2. `node tiga/run.mjs` untuk semuanya. Sekitar 0,2-0,7 dtk per frame tanpa GPU; boleh 3-4 proses untuk adegan berbeda.
3. `<Tiga id="timbang" a={mulai} lama={lama} e="jpg" />` dari `./modern`. `jpg` = adegan penuh, `webp` = benda tembus untuk ditaruh di `behind` atau di depan orang.

| `jenis` | `E` | Latar |
|---|---|---|
| `berpaling` | mulai, akhir | penuh |
| `iya` | mulai, banyak (tulisan balon diganti di kode) | tembus, untuk `behind` |
| `bumerang` | lempar, durasi **atau** pulang, durasi | tembus; `info.json` `depan` = 0 saat di belakang kepala |
| `kado` | ada, kirim, balik | tembus |
| `timbang` | aku, balas, jatuh | penuh |
| `tombol` | tekan, tembus? (tulisan diganti di kode) | penuh atau tembus |
| `hati` | muncul, nyala | tembus |
| `pikul` | mulai, isi | penuh |

Benda baru: tambah satu fungsi di `S` dalam `tiga/main.js`. Alat yang ada: `tokoh(warna)`, `kado(warna, pita)`, `mat`, `mesh`, `papan(teks)`, `studio(latar)`, `lampu`, `spr` (pegas), `lurus()` + `px(x, y, z)` untuk benda yang harus pas dengan piksel kanvas. Tampilan harus murni fungsi dari `t`.

## Supaya menyatu

- Benda yang mengitari orang: bagian belakang di `behind`, bagian depan sebagai anak `Bicara`. Itu yang membuatnya terasa berada di ruangan yang sama. Jangan lewat di depan mata dan mulut.
- Sisakan 550 px atas kosong untuk teks di adegan penuh. Latar terang: teks memakai `akhir` warna gelap.
- Adegan 3D penuh maksimal 4 detik, lalu kembali ke wajah.
- Beri bunyi pada kontaknya: `klik` + `hentak` untuk tombol, `logam` untuk timbangan, `pop` untuk benda mendarat.
- Tulisan di benda harus kata yang memang diucapkan. Label tambahan ("aku", "balasan") seperlunya.
