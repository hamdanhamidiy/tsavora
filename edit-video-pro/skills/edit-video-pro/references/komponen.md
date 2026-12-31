# Komponen

Semua waktu = detik di video jadi. Semua posisi = piksel kanvas (`VW` x `VH`), kecuali `cam`. Isi: [Alat dasar](#alat-dasar) · [Teks](#teks) · [Kamera footage](#kamera-footage) · [Transisi dan cahaya](#transisi-dan-cahaya) · [Adegan](#adegan) · [Menulis adegan baru](#menulis-adegan-baru)

## Alat dasar (`./kit`)

| Nama | Guna |
|---|---|
| `useT()` | detik sekarang |
| `T('kata', ke=1)` | saat kata diucapkan; error menampilkan daftar kata yang ada |
| `CLIPS`, `DUR`, `VW`, `VH`, `FPS` | dari project.json |
| `p(t, a, b, kurva=OUT)` | kemajuan 0..1 antara dua waktu |
| `mix(a, b, k)` | nilai di antara a dan b |
| `OUT` `IN` `IO` `SOFT` `LIN` | kurva: masuk, keluar, bolak-balik tegas, kamera pelan, lurus |
| `spr(t, a, f=2.6, d=7)` | pegas memantul mulai a (ikon, gelembung, kartu) |
| `shake(t, a, kuat, lama=.5)` | guncangan `{x, y, r}`; kuat 8-14 biasa, 24 paling keras |
| `bump(t, a, b)` | naik lalu turun, untuk blur saat menyapu |
| `flicker(t, a)` | nyala neon berkedip |
| `hex('#rrggbb', o)`, `campur(a, b, k)` | warna tembus, campuran dua warna |
| `INK` `WHITE` `YEL` `RED` `GRN` | tema: gelap, terang, aksen, bahaya, aman |
| `<Kanvas>` | pembungkus wajib paling luar, berisi pemeriksa tata letak |
| `<Ad a b>` | tampilkan isi hanya di antara a dan b |

## Teks

**`<Susun baris y | dasar x al maks out rapat>`** untuk beberapa kata. `baris` = daftar baris, tiap baris daftar `{c, at, z, k?, w?, col?, glow?, tag?, ital?, d?}`. `y` = garis dasar baris pertama, `dasar` = garis dasar baris terakhir. `al` = `'l' | 'c' | 'r'`. Baris yang terlalu lebar mengecil sendiri. `tag: true` = label warna aksen, `tag: RED` = label merah.

**`<W c at out x y z k w col glow al r d order letter bebas>`** untuk satu kata bebas posisi. `k`: kosong = grotesk tegas, `'ital'` = serif miring, `'serif'`. `z` = ukuran, `y` = garis dasar, `r` = miring derajat, `d` = lama muncul, `order` = huruf berurutan (kesan mengetik), `letter={(i) => style}` = gerak per huruf. `bebas` = sengaja bertumpuk atau keluar tepi, dilewati pemeriksa.

**`<Tag c at out x y z bg al ital round r>`** label stabilo.

`lebar(teks, z, k, w)` = lebar teks dalam piksel.

## Kamera footage

**`cam = {cx, cy?, s, r?, dx?, dy?}`**: `cx, cy` titik di video mentah yang jatuh di tengah kanvas, `s` pembesaran. `cy` kosong = bawah footage menempel ke bawah kanvas. Untuk mentah 1920x1080 ke kanvas 9:16, `s` 1.5-1.7 = setengah badan, 2.2+ = wajah, 0.6 dengan `floor` = seluruh ruangan.

**`<Stage cam clip t0 behind front blur filter floor cut plate>`** dasar semua adegan footage. Tanpa `clip` ia mengikuti garis waktu. `clip="tawa" t0={7.5}` = putar klip itu mulai detik 7.5. `behind` = isi di antara dinding dan orang. `blur` 0..1 = fokus lepas. `plate={false} cut` = hanya orangnya, tanpa latar.

## Transisi dan cahaya

| Komponen | Pakai untuk |
|---|---|
| `<Leak n="warm|pink|red|aksen" at flip o>` | menutup sambungan di detik `at`; taruh paling akhir di `Kanvas` |
| `<Dorong at len=.38 arah="kiri|atas" sisi="keluar|masuk" id>` | dua adegan saling mendorong. Adegan masuk mulai di `at`, adegan keluar selesai di `at + len`, `id` harus unik |
| `<Dir bx by id>` | blur searah gerak buatan sendiri |
| `<Kilat at o>` | kilatan putih pendek saat hentakan |
| `<Cahaya x y r col o kuat>` | cahaya lembut di belakang kata menyala |
| `<Fx n="cone|smoke|film0..7" o>` | lampu sorot, asap, goresan film |
| `<Neon x y size on>` | lampu neon tanda tanya (`on` 0..1, cocok dengan `flicker`) |
| `<Vig o b>` | gelapkan tepi dan bawah supaya teks terbaca |
| `<Grid c o>` | kisi bergerak halus |

## Adegan (`./adegan`)

| Adegan | Properti |
|---|---|
| `Bicara` | `a b cam cam2? clip? t0? pukul? fokus?=[mulai, selesai] behind? gelap? floor? masuk? strobo?` + isi |
| `Kartu` | `a kiri={{judul, sub?, at, ok?}} kanan={{...}}` + isi |
| `Pil` | `a b sebar inti={[{c, at}]} isi={['...']} warna? foto?` |
| `Belah` | `a satu={{cam, clip?, t0?}} dua={{...}}` + isi; atas-bawah di 9:16, kiri-kanan di 16:9 |
| `Siluet` | `a cam clip? t0? warna? behind?` + isi |
| `Chat` | `a b ketik?={{t, mulai, kirim}} pesan?=[{k: 'me' | 'dia' | 'day', t, h?, at}] nama? status? aksen? latar? redup?` + isi |
| `Gir` | `a b cam warna?=[awal, akhir] pukul?=[detik] orang?` + isi. Sekali per proyek: `npm i three esbuild puppeteer-core && node gear/run.mjs` |
| `FilmLama` | `a cam` + isi |
| `Latar` | `warna=['#..', '#..'] grid?` + isi, untuk adegan tanpa footage |
| `Angka` | `at ke dari? awal? akhir? desimal? y z?` |
| `Daftar` | `isi={[{c, at}]} y x? z? jarak?` |
| `Gambar` | `src a b kotak?=[x, y, w, h]`; simpan file di `media/gambar/` |
| `Penutup` | `a miring? tebal sub? warna?` |

Teks berkedip, blok glitch, raster, panggung, kolase, meja, kerumunan, grafik: `./modern`, lihat `gaya-modern.md`. Tangga, timbangan, penggaris, panel foto, foto penuh, tulisan tangan, bingkai panah: `./ilustrasi`, lihat `patokan.md`.

## Menulis adegan baru

```tsx
const Hujan: React.FC<{a: number; b: number}> = ({a, b}) => {
  const t = useT(), masuk = p(t, a, a + 0.5), keluar = p(t, b - 0.25, b, IN);
  return <AbsoluteFill style={{background: INK, opacity: 1 - keluar}}>{/* gambar dari t saja */}</AbsoluteFill>;
};
```

- Tampilan harus murni fungsi dari `t`. Jangan memakai `Math.random()`, `Date`, transisi CSS, atau `setTimeout`: hasilnya berkedip karena tiap frame digambar terpisah. Acak yang tetap: `random('kunci')` dari `remotion`.
- Gambar ditaruh di `media/` dan dipanggil `${HOST}/folder/file.jpg` lewat `<Img>` dari `remotion`, bukan `<img>`.
- Untuk 3D berat, render dulu jadi urutan gambar seperti `gear/run.mjs`, lalu putar di Remotion.
