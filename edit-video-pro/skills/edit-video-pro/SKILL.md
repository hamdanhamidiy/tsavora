---
name: edit-video-pro
description: "Edit atau buat video profesional sekelas studio dengan Remotion: reel, TikTok, Shorts, potongan podcast, iklan, promosi, video penjelasan. Berisi motion graphic, tipografi bergerak yang pas dengan suara, kamera dan transisi modern, kolase foto asli hitam putih yang bergerak sesuai ucapan, adegan penjelas (tangga, timbangan, penggaris, papan tulis), adegan 3D, lima paket gaya modern (editorial, panggung, kolase, meja digital, sinematik), penajaman ke 4K, transkrip otomatis, pembersihan suara, efek suara, dan pemeriksa mutu. Pakai tiap kali user mengirim video atau rekaman untuk diedit, minta video dibuat lebih HD, lebih menarik, atau lebih modern, minta teks, caption, animasi, atau transisi pada video, minta meniru gaya video referensi, atau minta video baru dari ide atau naskah, walau skill ini tidak disebut."
---

# Edit Video Pro

Tujuan: user cukup mengirim video atau satu kalimat ide, lalu menerima video jadi. Semua keputusan editing diambil di sini seperti editor profesional, bukan dilempar balik ke user.

`S` = folder skill ini. Semua perintah dijalankan dari **folder proyek**, bukan dari folder skill.

## 1. Alur kerja

| # | Langkah | Perintah |
|---|---|---|
| 1 | Siapkan proyek | `bash $S/scripts/siapkan.sh video && cd video` |
| 2 | Kenali bahan (video mentah **dan** referensi) | `python3 $S/scripts/analisis.py mentah.mp4`, lalu lihat `out/analisis.jpg` |
| 3 | Transkrip + waktu tiap kata | `python3 $S/scripts/transkrip.py mentah.mp4 --bahasa id`, lalu betulkan ejaan di `words.json` |
| 4 | Isi `project.json`, lalu susun materinya **utuh** | bagian 3 dan `references/materi.md`: `python3 $S/scripts/materi.py --susun`, baca `out/naskah.txt`, lalu `python3 $S/scripts/materi.py` harus MATERI UTUH |
| 4a | Racik tampilan | `python3 $S/scripts/racik.py mentah.mp4 --suasana ... --simpan` |
| 4b | Cari dan potong foto asli sesuai kalimat | `references/foto-asli.md`, `python3 $S/scripts/foto.py daftar.json` |
| 5 | Olah footage | `python3 $S/scripts/footage.py --contoh` (lihat hasilnya), lalu tanpa `--contoh` |
| 6 | Tulis `src/Main.tsx` | bagian 4; `npx tsc -p .` harus bersih |
| 7 | Suara | isi `sfx` di `project.json` (bagian 6), lalu `python3 $S/scripts/mix.py` dan `python3 $S/scripts/materi.py --dengar` |
| 8 | Periksa **sebelum** render | `python3 $S/scripts/materi.py` tetap MATERI UTUH, `node cek.mjs` harus BERSIH (teks bertumpuk, keluar tepi, menutup wajah), `node still.mjs 0.5 1.8 ...` lalu lihat `out/lihat.jpg` |
| 9 | Render, gabung, QC | `node render.mjs --menit 9` (ulangi sampai `SELESAI RENDER`), `python3 $S/scripts/gabung.py`, `python3 $S/scripts/qc.py`, lihat `out/qc.jpg`, lalu `python3 $S/scripts/irama.py` harus SESUAI PATOKAN dan `python3 $S/scripts/halus.py` harus HALUS |

Langkah 2-3 dan 5 dilewati kalau tidak ada footage. Langkah 8 paling menghemat waktu: render ulang jauh lebih mahal daripada gambar diam. Semua pemeriksa keluar dengan status gagal kalau ada masalah: **jangan lanjut ke langkah berikutnya selama masih gagal**.

`siapkan.sh` juga mengecek apakah foto Pexels bisa diakses. Kalau tidak, sampaikan ke user saat itu juga, bukan di akhir.

**Bertanya hanya kalau topik atau bahannya tidak diketahui**, satu kali. Gaya, warna, durasi, dan urutan diputuskan sendiri. Di awal, sebut rencananya dalam 2-3 baris lalu langsung kerjakan.

**Kalau user memberi video referensi:** jalankan `analisis.py` pada tiap referensi dan catat tata bahasanya: ukuran dan jenis huruf, cara kata muncul, jenis transisi (ukur dengan `irama.py referensi.mp4`), panjang adegan, warna, efek. Ambil *cara kerjanya*, bukan logo, karakter, musik, atau potongan videonya. Pakai yang cocok dengan isi, buang sisanya.

## 2. Default

| Hal | Default |
|---|---|
| Ukuran | 1080x1920 60 fps untuk Reels/TikTok/Shorts; 1920x1080 untuk YouTube/presentasi |
| Hasil | 4K **dan** 1080p (`--skala 2`). Draf cepat atau diminta buru-buru: `--skala 1` |
| Durasi | **Mengikuti isi.** Klip yang sudah dipotong user dipakai utuh, hanya jeda kosong dirapatkan. Rekaman panjang (di atas 2,5 menit) disarikan jadi 30-90 dtk; promosi tanpa footage 15-30 dtk |
| Materi | Urutan asli, tidak ada kata terpotong, tidak ada contoh atau alasan yang hilang (`references/materi.md`) |
| Bahasa teks | Persis kata yang diucapkan, ejaan dirapikan |
| Warna | Ambil dari footage atau merek user, satu warna aksen saja (`references/gaya.md`) |
| Suara | Suara orang dibersihkan dan diratakan, ditambah efek suara. **Tanpa backsound**: jangan mencari, menyarankan, atau memasang lagu kecuali user memintanya |
| Akhir video | Kartu penutup sesuai isi. Jangan menempelkan animasi logo user kecuali ia memintanya |

Lama kerja terukur di mesin 2 inti tanpa GPU: footage 0,7 dtk per frame 1080p, render 4K 0,5-1,2 dtk per frame, render 1080p 0,15-0,25 dtk per frame. Video 60 detik 60 fps: 4K sekitar 1 jam, 1080p sekitar 10-15 menit. Adegan `Peta` sekitar 1,3 kali lebih lama daripada adegan lain. Sebutkan ini ke user kalau videonya panjang.

## 3. `project.json`: satu sumber kebenaran

Gambar, teks, dan suara membaca file yang sama, jadi bibir, caption, dan efek selalu sinkron.

```json
{
  "judul": "Nama File Hasil", "w": 1080, "h": 1920, "fps": 60,
  "src": "/jalur/mentah.mp4",
  "clips": [
    {"id": "a", "in": 22.3, "out": 24.6},
    {"id": "b", "in": 26.6, "out": 29.7, "gambar": false}
  ],
  "extra": [{"id": "tawa", "in": 40.0, "out": 41.3}],
  "tail": 1.7, "dur": 0, "wall": true,
  "grade": {"gamma": 0.9, "gain": 1.13, "lift": -0.018, "sat": 1.14},
  "tema": {"gelap": "#070A0B", "terang": "#F7F6F1", "aksen": "#FFE271", "bahaya": "#F2281D", "aman": "#19B26B"},
  "audio": {"lufs": -14, "sfx": [{"t": "stres", "k": "boom"}, {"t": 2.3, "k": "cahaya"}]}
}
```

- `clips` = potongan berurutan dalam **detik video mentah**. Tidak perlu menghitung posisi di video jadi. `"gambar": false` = hanya suaranya yang dipakai (di bawah kartu, HP, dan grafis lain), jadi tidak perlu diolah. `"suara": false` = sebaliknya.
- `extra` = gambar reaksi atau selipan dari momen lain, tanpa suara.
- **Materi klip user dijaga utuh.** `clips` ditulis oleh `materi.py --susun`, bukan dikira-kira: semua ucapan masuk sesuai urutan, tepi potongan jatuh di tempat sepi. Yang dibuang dicatat: `"buang": [{"in", "out", "alasan"}]`.
- Pembuka butuh kalimat lebih kuat? **Salin** ke depan dengan `"kait": true`, jangan memindahkan aslinya.
- Jeda yang lucu atau dramatis dibiarkan. Pertanyaan, contoh, alasan, dan pengecualian ("tapi", "kecuali") tidak pernah dibuang. Jangan memotong sampai arti ucapan orang berubah.
- `wall: true` hanya kalau latarnya dinding polos: dinding dibersihkan dan disambung ke atas, sehingga ada ruang untuk teks di atas kepala. Latar ramai: `false`.
- `tail` = detik untuk kartu penutup setelah ucapan terakhir. `dur` hanya untuk video tanpa klip.
- **Narasi rekaman suara tanpa gambar** (voice over): jadikan file suaranya `src`, klipnya `"gambar": false`.

## 4. Menulis `src/Main.tsx`

**Mulai dari `references/patokan.md`: bedah empat video yang dikirim user sebagai contoh hasil yang ia mau. Itu gaya baku semua video.** Lalu `references/konsep-utama.md` untuk cara membuat tiap video tampil beda. Contoh kode utuh: `references/contoh-kolase.tsx`. Jalankan `scripts/racik.py` supaya tampilannya berbeda dari video sebelumnya. Lalu baca `references/gaya-modern.md` untuk paket dan komponen, lalu `references/komponen.md` untuk komponen dasar dan `references/gaya.md` untuk huruf, warna, dan suara. Sebelum menulis kode, tetapkan rencana 5 baris: satu kalimat inti video, paket, dua warna, foto dan adegan khas dari isi videonya, urutan sambungan (`lewat`). Pilih yang berbeda dari video user sebelumnya. Pola dasarnya:

```tsx
import {CLIPS, Kanvas, Susun, T, W, YEL} from './kit';
import {Bicara} from './adegan';
import {Kolase, Selotip} from './modern';
import {Potongan} from './foto';
import {Rangkai} from './sambung';
const c = Object.fromEntries(CLIPS.map((k) => [k.id, k]));   // c.a.at, c.a.end = detik di video jadi
export const Main = () => (
  <Kanvas>
    <Rangkai akhir={c.c.end} adegan={[
      {a: 0, isi: <Bicara a={0} b={c.a.end} cam={{cx: 640, s: 1.6}} pukul={T('stres')}
        behind={<W c="stres." at={T('stres')} x={494} y={556} z={222} glow bebas />}>
        <Susun y={196} baris={[[{c: 'orang', at: T('orang'), z: 164}, {c: 'bule', at: T('bule'), z: 164}], [{c: 'jarang', at: T('jarang'), z: 186, k: 'ital'}]]} />
      </Bicara>},
      {a: c.b.at, lewat: 'naik', warna: YEL, isi: <Kolase a={c.b.at} b={c.b.end} atas={{c: 'yang penting', at: T('yang')}} tengah={<Potongan src="jam.webp" at={c.b.at} x={540} y={1100} w={700} />}>
        <Selotip c="ISTIRAHAT" at={T('istirahat')} x={80} y={1600} z={170} /></Kolase>},
      {a: c.c.at, lewat: 'kiri', isi: <Bicara a={c.c.at} b={c.c.end} cam={{cx: 640, s: 1.9}} />},
    ]} />
  </Kanvas>
);
```

- **Semua adegan masuk ke satu `Rangkai`.** Ia yang mengatur tumpang tindihnya: adegan baru sudah bergerak sebelum detiknya, adegan lama tetap tampil sampai tertutup. `lewat` = cara masuk: `naik` `turun` `kiri` `kanan` `sapu` `buka` `raster` `potong` (pilihannya di `references/patokan.md`, Sambungan).
- `at` = detik benda itu **mendarat**, bukan mulai bergerak. Komponen berangkat 0,3 dtk lebih awal sendiri; jangan menambah atau mengurangi waktu untuk mengakalinya.
- `T('kata')` = saat kata itu diucapkan, `T('kata', 2)` = kemunculan kedua, `X('c', 'kata')` = kata itu di klip c (wajib kalau ada klip kait). **Jangan mengetik waktu caption dengan angka**: angka meleset begitu potongan digeser.
- Pakai `Susun` untuk lebih dari satu kata. Jarak dan lebar dihitung sendiri. Menaruh kata dengan `W` satu per satu adalah sumber utama teks bertabrakan.
- `cx`, `cy` di `cam` adalah titik di **video mentah** (piksel) yang jatuh di tengah kanvas. Baca dari `out/analisis.jpg`. Kosongkan `cy` untuk orang duduk atau berdiri.
- Kalau user hanya berkata "edit video ini", jangan bertanya soal gaya: dengarkan isinya, pilih paket, kerjakan sampai jadi.

Pilih adegan dari **arti kalimatnya**, bukan bergiliran:

| Kalimatnya tentang | Adegan |
|---|---|
| Ucapan biasa, pembuka, penekanan | `Bicara` + kata raksasa di belakang kepala |
| A lawan B, salah lawan benar, sebelum-sesudah | `Kartu` |
| Gosip, komentar, viral, banyak orang | `Pil` |
| Dua orang berdialog, reaksi | `Belah` |
| Marah, benci, takut, kejutan | `Siluet` |
| Chat, menunggu balasan, pesanan masuk | `Chat` |
| Berpikir berlebihan, proses, sistem | `Gir` |
| Dulu, kenangan, sejarah | `FilmLama` |
| Angka, langkah, foto produk | `Angka`, `Daftar`, `Gambar` di atas `Latar` |
| Perjalanan, asal daerah, merantau | `Peta` |
| Jadwal, rutinitas, pagi sampai malam | `Seharian`, atau `Jam` di samping kepala |
| Teka-teki, "ternyata..." | `Potongan` dengan `ungkap` di `Kolase` |
| Umur, jangka waktu, angka berputar | `Rentang` di atas `Bingkai` |
| Kebanyakan orang lawan satu orang | `Kerumunan` |
| Istilah, teori | `LatarMeja` + `Definisi` |
| Daftar jenis atau pilihan | `KartuMiring` |
| Banyak urusan, arsip, distraksi | `Meja` |
| Kritik, label, sejarah | `Kolase`, ganti `susunan` tiap kali |
| Tren, naik turun | `Grafik` |
| Mimpi besar, puncak emosi | `Panggung` + `Timbul` |
| Tahapan, hampir berhasil, ditolak | `Tangga` |
| Dua hal ditimbang, layak atau tidak | `Timbangan` |
| Jarak, lama waktu, proses panjang | `Penggaris` |
| Tiga sifat, syarat, unsur | `PanelFoto` |
| Suasana atau tempat, 1-3 dtk | `FotoPenuh`, `Jalur` untuk arah dan tujuan |
| Mengajar, belajar, menulis | `FotoPenuh` papan tulis + `Menulis` |
| Tekanan, tuntutan | `PitaPanah` di sekeliling pembicara |
| Satu benda disebut sambil lalu | `Potongan` di samping kepala (`behind`) |
| Penutup | foto kunci di `Kolase` + `Selotip`, atau `Penutup` |

`Rentang` sampai `Timbul` ada di `./modern`, `Tangga` sampai `PitaPanah` di `./ilustrasi`, `Potongan` dan `KartuFoto` di `./foto`, `Peta` di `./peta`, `Jam` dan `Seharian` di `./jam`, `Rangkai` di `./sambung`. `./mulus` (estafet penuh, tanpa potongan sama sekali) hanya kalau user memintanya: `references/transisi-mulus.md`.

Kalau tidak ada yang pas, **tulis adegan baru** dari alat di `kit.tsx`. Satu atau dua adegan khas yang dibuat khusus untuk isi videonya membuat hasil tidak terasa seperti template. **Bahan visual utama adalah foto asli yang mewakili kalimatnya**: baca `references/foto-asli.md`, buat tabel kalimat -> foto -> gerak, cari dan potong fotonya dengan `scripts/foto.py`. Pakai 10-18 foto untuk video 30-60 detik tanpa menunggu diminta. Benda 3D yang bercerita (`references/tiga-dimensi.md`) dipakai kalau user memintanya.

## 5. Yang membedakan hasil profesional

0. **Isinya sampai.** Orang yang menonton tanpa suara dan belum pernah mendengar podcastnya tetap paham maksudnya. Gaya tidak menebus materi yang bolong.
1. **Satu hal bergerak pada satu waktu.** Saat teks masuk, kamera pelan. Saat kamera menghentak, teks diam.
2. **Adegan berganti tiap 1,5-4 detik**, mengikuti kalimat. Jangan memotong di tengah kata.
3. **Kontras ukuran**: kata sambung kecil (62-92), kata kunci besar (164-312). Maksimal satu kata menyala per layar.
4. **Teks tidak pernah menutup wajah.** Atas kepala atau dada ke bawah. `cek.mjs` menolaknya dari perkiraan letak kepala; foto orang di kolase tidak dikenali, jadi tetap lihat `out/lihat.jpg`.
5. **Pindah dunia = ada yang membawa; orang yang sama = potong.** Wajah ke grafis dan sebaliknya selalu lewat benda atau kamera (`naik`, `sapu`, `kiri`, `buka`). Potong bersih hanya antara dua gambar pembicara.
6. **Gerak punya berat.** Berangkat halus, cepat di tengah dengan kabur searah gerak, mendarat lembut. Tidak ada benda yang meloncat, memudar masuk, berkedip, atau hilang mendadak; semua yang datang juga pergi (`out`).
7. **Tiap gerakan besar punya bunyi**, dan suara orang selalu paling depan.
8. **Jeda itu alat.** Setelah kalimat lucu atau berat, beri 0,3-0,5 detik.

## 6. Suara

Daftar `sfx`: `{"t": detik atau "kata#ke+geser", "k": jenis}`. Jenis dan kapan dipakai ada di `references/gaya.md`. Tambahan: `g` keras, `d` lama, `pan` arah. File sendiri: `{"t": 4, "file": "audio/pintu.mp3", "g": 0.3}`.

`mix.py` membersihkan suara orang, menyamakan kerasnya tiap kalimat, mengecilkan efek saat ada yang bicara, lalu menyetel hasil akhir ke -14 LUFS.

Hanya kalau user memberi file musik sendiri dan meminta dipasang: `"music": {"file": "audio/musik.mp3", "start": 0, "keras": -22, "bas": -12}` di `audio`. Selisih suara terhadap musik yang dicetak `mix.py` sehat di 8-14 dB; kalau kurang, turunkan `keras`.

## 7. Render, revisi, dan sesi yang terputus

- Render disimpan per 4 detik. Kalau proses mati, jalankan perintah yang sama dan ia melanjutkan. `--menit 9` membuatnya berhenti rapi sebelum batas waktu perintah.
- Jangan menutup balasan selagi render berjalan di latar belakang: proses biasanya ikut berhenti. Tunggu sampai selesai dulu.
- Setelah kode, foto, atau klip berubah, `node render.mjs` merender ulang semuanya dengan sendirinya: hasil lama tidak pernah dipakai diam-diam.
- **Revisi satu bagian:** ubah kodenya, `node render.mjs --ulang 12.4-13.1`, lalu `gabung.py`. Tidak perlu render penuh. Pakai ini hanya kalau yang berubah memang hanya di detik itu.
- **Revisi suara saja:** `mix.py` lalu `gabung.py`, tanpa render.
- **Menggeser potongan klip** mengubah semua waktu setelahnya: jalankan `node render.mjs` tanpa `--ulang`.
- Kirim hasil dengan nama yang tetap; versi revisi menimpa file yang sama kecuali user mau membandingkan.

Masalah yang sudah dikenal dan obatnya: `references/masalah.md`. Baca kalau ada yang gagal atau terlihat aneh.

## 8. Menutup pekerjaan

Kirim file 1080p dan 4K. Balasan pendek dalam bahasa user: apa yang dibuat, lalu hal yang perlu ia tahu:

- 4K dari rekaman 1080p adalah hasil penajaman, bukan detail baru.
- Ucapan yang dibuang beserta alasannya (dari `out/naskah.txt`), dan klip mentah yang memang mulai atau berhenti di tengah kalimat.
- Bagian yang ilustrasi (chat, angka contoh, teks gosip) dan gambar reaksi yang diambil dari momen lain.
- Logo atau merek pihak lain yang masih terlihat di footage.
- Suara diperiksa lewat pengukuran, jadi minta user mendengarkan sekali, sebutkan detik yang paling rawan.

**Batas:** jangan membuat orang nyata seolah mengucapkan hal yang tidak ia katakan. Jangan mengarang angka, testimoni, atau klaim produk; kosongkan atau tandai sebagai contoh. Jangan memakai lagu, logo, atau karakter milik orang lain yang tidak diberikan user.
