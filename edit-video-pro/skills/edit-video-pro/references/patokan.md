# Patokan: empat video yang diminta user ditiru gayanya

User mengirim empat video buatan skill ini sendiri (2026-12-30) dan meminta hasil editnya kembali seperti itu, terutama asetnya, **tanpa backsound**. Angka di bawah diukur dari keempatnya. Isi: [Tata bahasa](#tata-bahasa) · [Aset](#aset) · [Adegan penjelas](#adegan-penjelas-ilustrasi) · [Teks](#teks) · [Sambungan](#sambungan) · [Empat contoh](#empat-contoh) · [Periksa](#periksa)

## Tata bahasa

| Hal | Ukuran di keempat video |
|---|---|
| Panjang | 37-52 dtk, 9:16, 60 fps. Ini ukuran contohnya, bukan batas: panjang video mengikuti materi (`materi.md`) |
| Wajah pembicara | 54-66 % durasi, latar studio abu gelap, wajah terang |
| Perubahan gambar besar | tiap 1,3-2,2 dtk, terlama 4 dtk tanpa perubahan |
| Potongan bersih | 13-17 per video di contohnya. **Sejak 1.13.0 dikurangi**: hanya antara dua gambar pembicara (lihat Sambungan) |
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

**Susunan kolase selalu berganti** (`<Kolase susunan="...">`). Urutannya sudah diacak `racik.py` (`kolase`); jangan memakai susunan yang sama dua kali berurutan, dan jangan membiarkan sepertiga bawah layar kosong.

| `susunan` | Yang terlihat | Cocok untuk |
|---|---|---|
| `poster` | bidang miring di tengah, judul di dalamnya, benda menindih tepinya | satu kata kunci 3-9 huruf |
| `sudut` | bidang keluar dari pojok, benda di atasnya, judul besar di atas kertas kosong | berangkat, pindah, arah |
| `belah` | separuh layar berwarna bertepi sobek, benda di garis batasnya | dua keadaan, perbandingan, menunggu |
| `tumpuk` | tiga lembar kertas bertumpuk, judul di bawahnya | akibat, kesimpulan, benda tinggi |
| `penuh` | seluruh layar berwarna, judul raksasa berulang di belakang benda | puncak, paling banyak sekali per video |

`Potongan` di dalam `tengah` tidak perlu `x`, `y`, `w`: ia duduk di tempat benda utama susunannya dan ukurannya menyesuaikan. Kanvas mendatar (16:9) punya tata letak sendiri, kodenya sama.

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

- `<Peta a b rute={[{lon, lat, at, n: 'Jakarta', atas?: 'berangkat dari', foto?}, ...]} sorot?={['Indonesia']}>` (`./peta`) peta dunia asli. Kamera mengikuti garis perjalanan dari satu tempat ke tempat berikutnya, pin jatuh tepat di `at`. Untuk perjalanan, asal-usul, merantau, sejarah tempat. Koordinat harus benar: cari dulu, jangan ditebak. 2-5 tempat, jarak antar-`at` minimal 1,2 dtk.
- `<Seharian a b isi={[{at, jam: '05.00', foto?, atas?, c?}, ...]}>` (`./jam`) jam dinding yang terus berputar ke jam yang disebut, warna langit ikut berubah, fotonya bergeser seperti album. Untuk jadwal, rutinitas, kerja dari pagi sampai malam. Hanya jam yang diucapkan. `<Jam jam x y w>` untuk jamnya saja, mis. di samping kepala.
- Teka-teki: `<Potongan ... ungkap={detik}>` tampil sebagai siluet gelap, lalu menjadi fotonya di detik jawabannya disebut.

Benda contoh (toga) jangan dipakai di topik lain. Ganti dengan foto potongan atau SVG kecil yang mewakili isi video itu. Tidak ada adegan yang pas? Tulis baru dengan cara yang sama.

## Teks

- **Tiga suara huruf** dalam satu susunan: serif miring untuk kata pengantar, grotesk tebal untuk isi, label untuk kata kunci. Semua huruf kecil, persis ucapan.
- Letak: di atas kepala (garis dasar y 200-560) untuk kalimat utama, di dada (y 1250-1600) untuk label atau ekor kalimat. Dua tempat itu boleh terisi bersamaan. Tidak pernah di wajah.
- Tiga macam label, satu macam per gagasan: kotak rata `Tag` (`tag: true` di `Susun`), selotip miring `Selotip`, pil `Tag round={0.6}`.
- Di adegan wajah teks putih. Di atas kertas teks gelap (`col={INK}`), kata serif memakai warna utama.
- Kata naik dari balik garis dasarnya, berurutan dari kiri (`W`, `Susun`, `Kata`), 0,46 dtk, terbaca tepat saat diucapkan. Tidak berkedip, tidak acak. Satu susunan 2-6 kata, lalu naik pergi bersama lewat `out`.
- Kata baru di tempat kata lama? `out` kata lama = 0,2-0,25 dtk sebelum `at` kata baru.
- Nama Tuhan, nama orang, dan kata duka: tampil utuh dan tenang (`Kata` tanpa `huruf`), bukan huruf satu per satu.
- Nama dan jabatan pembicara kecil di kiri, sekali, dalam 7 detik pertama atau saat ia pertama tampil dekat.
- Pasangan huruf berganti tiap video (`racik.py`).

## Sambungan

User menyukai gaya kolasenya tetapi meminta gerak, efek, dan transisinya lebih halus, modern, dan profesional (2027-01). Gayanya tetap, cara berpindahnya yang berubah. Semua adegan ditulis di dalam `Rangkai` (`./sambung`):

| `lewat` | Yang terlihat | Pakai untuk |
|---|---|---|
| `naik` / `turun` | lembar adegan baru menutup dari bawah / atas, didahului selembar kertas `warna` | wajah -> kolase, kertas, meja |
| `kiri` / `kanan` | kamera bergeser ke adegan sebelah, kabur searah gerak | grafis -> wajah, pindah topik |
| `sapu` | bidang `warna` melintas dan meninggalkan adegan baru | grafis -> grafis, puncak; paling banyak 2 |
| `buka` | kartu di adegan lama membesar jadi adegan baru; `kotak={x, y, w, h, r}` = letak `KartuFoto` itu | kartu di belakang orang -> kolase; paling kuat, pakai 1-2 |
| `raster` | titik-titik cetak membesar membuka adegan baru; `kotak={x, y, w: 0, h: 0}` = titik mulainya | wajah -> kertas, paling banyak 2 |
| `potong` | ganti langsung | hanya dua gambar **pembicara** berurutan, `s` berubah minimal 20 % |

- Jangan memakai `lewat` yang sama dua kali berurutan. Arah mengikuti arti: maju `kiri`, kembali `kanan`, menumpuk `naik`.
- Frame pertama video tidak boleh kosong: kata atau benda pembuka diberi `at={-0.5}` supaya sudah tampil di detik 0.
- `warna` lembar atau bidang = warna utama atau warna label video itu, bukan warna ketiga.
- Kata terakhir adegan lama harus sudah terbaca 0,35 dtk sebelum detik sambungan. Adegan di bawah 0,9 dtk: pendekkan dengan `len: 0.5`, atau gabungkan dengan tetangganya.
- `Blok` dan `strobo` bukan gaya baku: hanya kalau user meminta kesan glitch.
- **Jangan** memakai kisi foto, orbit kartu, atau huruf beterbangan. Itu `./mulus`, hanya kalau user memintanya.
- Benda masuk 0,72 dtk (0,3 dtk di antaranya sebelum `at`) lalu mengapung pelan, pergi 0,38 dtk. Kamera maju 5 % per adegan; di kolase, bidang, orang, dan label bergeser dengan kecepatan berbeda.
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

`python3 $S/scripts/irama.py` harus `SESUAI PATOKAN` (perubahan besar rata-rata di bawah 2,5 dtk, terlama 4,5 dtk termasuk toleransi alat ukur). `python3 $S/scripts/halus.py` harus `HALUS`: tidak ada layar kosong sesudah transisi, tidak ada kedipan, tidak ada benda atau label yang muncul atau lenyap dalam satu frame. Lihat buktinya di `out/halus.jpg`. Lalu bandingkan `out/qc.jpg` dengan tabel di atas: ada foto di samping kepala? ada kolase yang bendanya bertambah? ada satu adegan penjelas? teks memakai tiga suara huruf? hanya dua warna? Kalau ada jawaban tidak, perbaiki dulu.
