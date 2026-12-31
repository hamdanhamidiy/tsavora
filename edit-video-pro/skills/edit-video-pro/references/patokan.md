# Patokan: empat video yang diminta user ditiru gayanya

User mengirim empat video buatan skill ini sendiri (2026-12-30) dan meminta hasil editnya kembali seperti itu, terutama asetnya, **tanpa backsound**. Angka di bawah diukur dari keempatnya. Isi: [Tata bahasa](#tata-bahasa) · [Aset](#aset) · [Adegan penjelas](#adegan-penjelas-ilustrasi) · [Teks](#teks) · [Sambungan](#sambungan) · [Empat contoh](#empat-contoh) · [Periksa](#periksa)

## Tata bahasa

| Hal | Ukuran di keempat video |
|---|---|
| Panjang | 37-52 dtk, 9:16, 60 fps. Ini ukuran contohnya, bukan batas: panjang video mengikuti materi (`materi.md`) |
| Wajah pembicara | 54-66 % durasi, latar studio abu gelap, wajah terang |
| Perubahan gambar besar | tiap 1,3-2,2 dtk, terlama 4 dtk tanpa perubahan |
| Potongan bersih | 13-17 per video |
| Adegan grafis penuh | 5-8 per video, masing-masing 1-6 dtk |
| Foto asli | 8-18 per video |
| Warna | 1 alas kertas muda, 1 warna utama pekat, 1 warna label terang. Selain itu hanya hitam putih |

Polanya bergantian: **wajah + teks -> wajah + foto di samping kepala -> grafis penuh -> wajah**. Dua adegan grafis boleh berurutan kalau masih satu gagasan.

## Aset

Tiap foto menjawab satu kalimat. Lima cara menampilkannya, urut dari yang paling sering:

1. **Potongan di atas kertas** (`Kolase`): benda atau orang hitam putih kontras tinggi, garis tepi tipis warna utama, bidang warna polos di belakangnya. Benda bertambah satu per satu mengikuti ucapan di susunan yang sama: "jabatan" kursi, "kekayaan" uang di belakang kursi, "kekuasaan" bidak raja di atas kursi. Ini lebih kuat daripada mengganti adegan tiap kata.
2. **Potongan di samping kepala** (`Potongan` di `behind` pada `Bicara`): satu benda, masuk dari tepi terdekat, sebagian tertutup kepala atau keluar tepi. Orang menutup muka, piala, jam pasir, label harga, tangan penuh koin.
3. **Kartu foto berwarna** (`KartuFoto`): bersudut bulat, garis tepi warna utama, miring 3-5 derajat, di belakang kepala atau di tengah kertas. Untuk tempat dan suasana.
4. **Foto penuh** (`FotoPenuh`): 1-3 dtk, boleh berwarna asli atau satu warna (`duoton`). Penutup atau puncak.
5. **Meja** (`Meja`): sekali per video, untuk "banyak urusan".

Benda berwarna asli di atas kertas hanya untuk hal yang diinginkan (piala emas); sisanya hitam putih, supaya yang satu itu menonjol. Cara mencari dan memotong: `foto-asli.md`.

## Adegan penjelas (`./ilustrasi`)

Minimal satu per video, dipilih dari kalimat yang menerangkan hubungan antarhal, bukan sekadar menyebut benda. Gambar datar sederhana + satu benda nyata.

- `<Tangga a benda={<Toga />} naik={[detik, ...]} tutup={detik} pintu?="pintu.jpg">` benda melompat menaiki tahapan ke pintu bercahaya; `tutup` menutup pintunya dan benda terpental.
- `<Timbangan a kiri={{isi, at}} kanan={[{isi, at, out?}, ...]} miring={[[detik, derajat], ...]}>` minus = kiri turun. Isi kanan boleh berganti memakai `out`.
- `<Penggaris a tinggi={[[detik, px], ...]} puncak atPuncak kaki atKaki satuan={(i) => `${i * 5} th`}>` jarak antara dua hal, memanjang saat diucapkan. `satuan` hanya kalau angkanya diucapkan. `dasar - tinggi - tinggi puncak` harus tetap di bawah teks.
- `<PanelFoto isi={[{src, at, fokus?}, ...]}>` + satu `W` per panel dengan `y={panelY(i, n)}`: tiga unsur, masuk bergantian dari kanan dan kiri.
- `<FotoPenuh a src bw? terang? duoton? redup?>` + `<Jalur at x y bendera={detik}>` garis di jalan menuju bendera.
- `<Menulis tangan="tangan.webp" ujung={[0.05, 0.08]} garis={[{titik: [[x, y], ...], at, d?}, ...]}>` tangan menulis di atas `FotoPenuh` papan tulis. `ujung` = letak kapur di fotonya, 0..1.
- `<PitaPanah at out>` bingkai panah berjalan di kiri dan kanan pembicara. Teks minimal 170 px dari tepi.
- `<Nomor n at y>` bulatan 1, 2, 3 untuk daftar. `<Foto src w>` foto untuk ditaruh di dalam adegan. `<Toga>` contoh benda dari kode.

Benda contoh (toga) jangan dipakai di topik lain. Ganti dengan foto potongan atau SVG kecil yang mewakili isi video itu. Tidak ada adegan yang pas? Tulis baru dengan cara yang sama.

## Teks

- **Tiga suara huruf** dalam satu susunan: serif miring untuk kata pengantar, grotesk tebal untuk isi, label untuk kata kunci. Semua huruf kecil, persis ucapan.
- Letak: di atas kepala (garis dasar y 200-560) untuk kalimat utama, di dada (y 1250-1600) untuk label atau ekor kalimat. Dua tempat itu boleh terisi bersamaan. Tidak pernah di wajah.
- Tiga macam label, satu macam per gagasan: kotak rata `Tag` (`tag: true` di `Susun`), selotip miring `Selotip`, pil `Tag round={0.6}`.
- Di adegan wajah teks putih. Di atas kertas teks gelap (`col={INK}`), kata serif memakai warna utama.
- Huruf muncul acak dari kabur ke tajam (`W`, `Susun`), 0,34 dtk, tepat saat diucapkan. Satu susunan 2-6 kata, lalu hilang bersama.
- Nama dan jabatan pembicara kecil di kiri, sekali, dalam 7 detik pertama atau saat ia pertama tampil dekat.
- Pasangan huruf berganti tiap video (`racik.py`).

## Sambungan

- Bakunya **potong bersih** di awal kalimat. Pada orang yang sama, ukuran `s` berubah minimal 20 %.
- `Raster` (titik cetak membesar) dari wajah ke kertas: 1-3 per video. `Dorong` kiri dengan kabur: 1-2. `Batang`: paling banyak 1. `Blok`: sesuai kebutuhan, paling banyak 4 per 30 dtk.
- **Jangan** membuat kartu berubah jadi latar, kisi foto, orbit kartu, atau huruf beterbangan. Itu `./mulus`, hanya kalau user memintanya.
- Yang bergerak halus: benda masuk 0,3-0,5 dtk lalu mengapung pelan; kamera maju 5 % per adegan.
- Suara: ucapan bersih + efek suara pelan. **Tidak ada backsound.**

## Empat contoh

| Video | Kertas, bidang | Warna utama, label | Huruf | Adegan khas |
|---|---|---|---|---|
| Berani bilang enggak | krem, kotak miring | magenta, kuning | Inter Tight + Instrument Serif | dua tangan menjauh, timbangan asli jatuh ditimbun kertas remas, meja polaroid |
| Definisi orang besar | kraft bergradasi, kuas dan lingkaran | hijau, lime | Archivo + Playfair | kursi + uang + bidak raja, tangan menulis di papan, label harga dicoret |
| Usaha dan hasil | merah muda pucat, pita miring | merah bata, mint | Sora + Lora | penggaris tanah ke piala, tiga panel foto, garis jalan ke bendera |
| Picky soal kerja | ungu muda bertitik | ungu, lime | Outfit + Cormorant | tangga toga ke pintu, timbangan, bingkai panah |

Penutup keempatnya: judul 2-4 kata + satu foto kunci + label nama acara + nama tamu, 1,5-2,5 dtk.

**Yang ditiru adalah caranya.** Video baru tetap mencari foto baru, warna baru dari footage, dan adegan khas dari kalimatnya sendiri.

## Periksa

`python3 $S/scripts/irama.py` harus `SESUAI PATOKAN` (keempat video patokan lolos). Lalu bandingkan `out/qc.jpg` dengan tabel di atas: ada foto di samping kepala? ada kolase yang bendanya bertambah? ada satu adegan penjelas? teks memakai tiga suara huruf? hanya dua warna? Kalau ada jawaban tidak, perbaiki dulu.
