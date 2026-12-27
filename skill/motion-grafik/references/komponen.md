# Komponen dan alat

Semua berkas ada di `src/` proyek. Satuan posisi: piksel. `x, y` adalah **titik tengah** benda, kecuali `Kartu` dan `Batang` (kiri atas). Satuan waktu: detik. Kalau butuh sifat yang tidak tertulis di sini, baca tipenya di kode; tiap komponen hanya beberapa baris.

## Isi

1. Kerangka Video.tsx
2. video.json
3. gerak.ts: waktu, pegas, kurva
4. teks.tsx
5. bentuk.tsx
6. kamera.tsx
7. transisi.tsx
8. latar.tsx, partikel.tsx, kaca.tsx
9. Perintah

## 1. Kerangka Video.tsx

```tsx
import React from 'react'; import {AbsoluteFill} from 'remotion'; import {Coffee} from 'lucide';
import {K, useT, lajuRentang, gabungLaju} from './gerak';
import {pakaiHuruf, Teks} from './teks'; import {Morf, Ikon} from './bentuk'; import {kamera, Dunia, lajuKamera} from './kamera';
pakaiHuruf('Onest');                       // sekali, di luar komponen
const kam = kamera([{a: 0, x: 540, y: 960}, {a: K(8), b: K(8) + .5, x: 1600, y: 700, s: 1.4}]);
export const laju = gabungLaju(lajuKamera(kam), lajuRentang([[K(12), K(12) + .2, 40]]));
export const Video = () => { const t = useT(); return <AbsoluteFill style={{background: '#F5F5F1'}}>…</AbsoluteFill>; };
```

`laju` mengembalikan perkiraan piksel per frame saat **seluruh layar** melesat. Di atas 9 px, frame itu dirender 5-22 kali lalu dirata-ratakan. Kalau tidak ada kamera atau pergantian adegan yang melesat: `export const laju = lajuRentang([])`.

## 2. video.json

```json
{"judul": "iklan-receh", "w": 1080, "h": 1920, "fps": 60, "dur": 15, "bpm": 120,
 "musik": {"gaya": "hangat", "kunci": -2, "drum": 6, "sela": [20, 21], "akhir": 24},
 "narasi": [{"file": "audio/n1.mp3", "t": 0.4}],
 "sfx": [{"k": 8, "s": "klik"}, {"t": 2.95, "s": "wus", "d": 0.8, "g": 1.2, "pan": -0.3}]}
```

- **musik.gaya:** `cerah`, `tegas`, `gelap`, `lembut`, `hangat`. `kunci` -5 sampai 6. `drum` = ketukan mulai drum, `sela` = [mulai, selesai] ketukan yang drumnya berhenti (pas untuk momen kosong), `akhir` = ketukan akor penutup. Pakai `{"file": "audio/lagu.mp3", "mulai": 12, "keras": -18}` untuk lagu sendiri, atau `null` tanpa musik.
- **sfx:** waktu `t` (detik) atau `k` (ketukan). `g` keras, `pan` -1 kiri sampai 1 kanan, `d` lama, `n` nada (60 = C tengah).

| Efek | Untuk |
|---|---|
| `wus` `sapu` | kamera melesat, benda besar lewat / kata atau benda kecil masuk |
| `naik` | dorongan sebelum puncak, berakhir tepat di puncaknya |
| `duk` `dum` | benda mendarat / hentakan besar dan layar berganti |
| `klik` `riak` | tombol, saklar / air, gelombang |
| `pop` `detak` | benda lahir / langkah kecil, daftar bergulir |
| `ketik` | teks diketik; `d` = lamanya |
| `kilau` | cincin terisi, nama merek; `jml` = jumlah nada |
| `balik` `jatuh` | kartu atau halaman dibalik / nada turun |

## 3. gerak.ts

| Fungsi | Guna |
|---|---|
| `useT()` | detik sekarang. Satu-satunya sumber waktu |
| `K(n)` | detik ketukan ke-n |
| `per(z, 'wadah')` | pegas 0 ke 1, `z` = detik sejak mulai. Nama pegas ada di gerak.md |
| `pegas(z, k, c)` | pegas dengan angka sendiri |
| `maju(t, a, d, kurva)` | kemajuan 0-1 dari detik `a` selama `d` |
| `kf(t, [[0, 10], [.5, 40, kurva]])` | nilai per waktu; kurva milik titik tujuan |
| `KURVA.x`, `bz(a,b,c,d)` | kurva hasil ukur / buatan sendiri |
| `mix`, `clamp`, `acak(benih)` | campur nilai, batasi, acak yang selalu sama |
| `ungkit(t, a, derajat)` | goyang jungkat-jungkit |
| `gepeng(z, k)` | `[sx, sy]` saat benda mendarat |
| `pantul(z, tinggi, lama)` | tinggi pantulan bola setelah menyentuh lantai |
| `denyut(t, a)` | 0 ke 1 ke 0 sekali |
| `warna(a, b, p)`, `tembus(hex, p)`, `tangga([...], p)` | campur warna, tembus pandang, warna sepanjang daftar |
| `bulat(t)` | waktu frame bulat, untuk angka dan teks yang berganti |
| `<Kabur on={...}>` | kabur gerak untuk **satu benda kecil**. Isinya komponen yang memakai `useT()` |

```tsx
const Bola = () => { const t = useT(), z = t - 1, p = clamp((t - .6) / .4);          // jatuh dipercepat, mendarat di detik 1
  const y = z < 0 ? mix(-80, 700, p * p) : 700 - pantul(z, 90), [sx, sy] = gepeng(z);
  return <Bulat x={540} y={y} d={80} sx={sx} sy={sy} />; };
<Kabur on={t > .6 && t < 1}><Bola /></Kabur>                                          // kabur hanya saat jatuh
```

## 4. teks.tsx

```tsx
<Teks teks={'Catat sekali\nketuk.'} y={620} s={160} w={800} a={3.3} b={5.2} aksen="ketuk" warnaAksen="#FFC531" keluar="naik" />
```

`y` = tengah blok, `s` = ukuran, `a` = detik muncul, `b` = detik pergi. Huruf mengecil sendiri kalau lebih lebar dari `maks` (bawaan 88% layar).

- **masuk:** `naik` per kata dari bawah (serbaguna), `balik` per huruf dari balik garis (tegas), `miring` per huruf sambil berputar (lincah), `tajam` kabur lalu jelas, `rapat` huruf merapat, `tumbuh` huruf menebal sambil membesar, `besar` dari raksasa ke ukurannya, `pop`, `jatuh` melengkung dari kanan atas, `gradasi` lahir berwarna merek (`pita`) lalu menjadi warna akhir, `ketik`, `diam`.
- **keluar:** `naik`, `balik`, `kabur`, `lesat` ke kiri, `jatuh`, `sedot` ke titik `ke={[x, y]}`, `potong`.
- **Lainnya:** `per="huruf"|"kata"`, `jeda`, `jedaKeluar`, `urut={[0, 2, 1]}` untuk kata yang masuk tidak berurutan, `rata="kiri"|"kanan"`, `ls` jarak huruf, `nyala` warna saat lahir, `fontAksen`.
- **ubah:** gerak tambahan tiap huruf, untuk membuat huruf bereaksi pada benda lain: `ubah={(g, t) => ({dy: 22 * Math.exp(-(((g.x - xKoin) / 130) ** 2))})}`.

| Komponen lain | Guna |
|---|---|
| `<Ganti kata={[[8.5, 'Makan', '#3EDBA5'], [9.2, 'Pulsa']]} y s />` | kata bergantian di tempat yang sama |
| `<Ketik teks a x y s kursor b />` | teks diketik dengan kursor; `ketikan(t, a, teks, jeda)` = jumlah huruf |
| `lebarTeks`, `tinggiGlif`, `susun`, `muat` | ukur teks, untuk menaruh benda tepat di samping atau di atas huruf |
| `lamaBaca(teks)` | detik minimal supaya sempat dibaca |

## 5. bentuk.tsx

**Morf** adalah komponen terpenting: satu wadah yang berubah menjadi benda berikutnya. Lebar, tinggi, posisi, dan putaran punya pegas masing-masing, jadi tidak selesai bersamaan. Sifat yang tidak ditulis mengikuti tahap sebelumnya. Tahap baru boleh mulai sebelum yang lama tenang.

```tsx
<Morf tahap={[
  {t: 1, x: 540, y: 960, w: 24, h: 24, r: 12, bg: '#FFC531'},
  {t: 1.2, w: 200, h: 200, r: 100, pegas: 'tombol', isi: () => <Ikon i={Plus} x={100} y={100} s={90} />},
  {t: 2, w: 900, h: 168, r: 84, bg: '#191B21', pegas: 'wadah', miring: 5, isi: (t, z) => <Isi z={z} />},
]} b={5} />
```

`isi(t, z)` digambar dalam kotak ukuran tahapnya, titik nol di kiri atas, `z` = detik sejak tahap itu. `miring` = goyangan sekali saat berubah. `morf(t, tahap)` memberi angkanya kalau mau menggambar sendiri.

| Komponen | Contoh |
|---|---|
| `Kartu` | `<Kartu x={80} y={300} w={400} h={260} a={2} lahir={['#F4763F', '#E7409B']} b={6} ke={[540, 960]}>…</Kartu>` lahir berwarna merek lalu menjadi kartu; `ke` = tersedot ke titik |
| `kisi` | `const C = kisi({x, y, w, h, kol: 3, bar: 2}, [[0, 0, 2], [2, 0], …])` kotak-kotak rapi untuk `Kartu` |
| `Bulat`, `Segi` | lingkaran / segi-n yang jumlah sisinya berubah: `sisi={[[0, 3], [1, 4], [2, 40]]}`, 40 = lingkaran |
| `Angka` | `<Angka a={2} ke={80000} s={112} />` menghitung, titik ribuan Indonesia, `depan="Rp"`, `desimal` |
| `Cincin`, `Batang`, `Saklar` | grafik cincin, grafik batang, saklar menyala di detik `a` |
| `Garis` | path SVG tergambar sendiri: `d`, `vb`, `x`, `y`, `w`, `a`, `lama` |
| `Ikon` | ikon lucide: `import {Coffee} from 'lucide'`. Tanpa `x, y` ikut alur teks. `gambar` = garisnya tergambar sejak `a` |
| `Kursor`, `Riak` | `<Kursor a={1} b={4} jalur={[[1, 900, 900], [2, 540, 600, 'klik']]} />` / cincin di titik klik |
| `Ponsel`, `Jendela` | isi ponsel digambar pada layar 390 x 844 / jendela aplikasi, `alamat` untuk peramban |

Jangan menaruh dua `Ikon` yang artinya sama. Pilih ikon yang langsung terbaca, misalnya cangkir untuk kopi. Cari namanya di `node_modules/lucide/dist/esm/icons`.

## 6. kamera.tsx

- `kamera([{a, x, y, s}, {a, b, x, y, s, ease, miring}], rayap)`: titik dunia `x, y` berada di tengah layar dengan perbesaran `s`. `a` = mulai jalan, `b` = sampai. Kamera merayap selama diam dan miring selama jalan. Bungkus isinya dengan `<Dunia kam={kam}>` dan masukkan `lajuKamera(kam)` ke `laju`.
- `Adegan`: `<Adegan a={0} b={3} masuk="maju" keluar="atas">`. Keluar makin cepat dan dipotong di puncak. Adegan berikutnya memakai arah **yang sama** untuk `masuk`, dan `lajuAdegan({...})` masuk ke `laju`. Arah: `maju mundur kiri kanan atas bawah potong`.

## 7. transisi.tsx

| Komponen | Gerak |
|---|---|
| `Lubang a x y warna` | adegan baru tumbuh dari satu titik |
| `Lorong a warna={[…]}` | bingkai warna bersarang melewati kamera, anaknya adegan baru |
| `Balok a warna={[…]}` | kolom warna menutup lalu menyingkap; tertutup penuh di `a + 0,30` |
| `Tirai a bg` | lembar bersudut bulat naik dari bawah |
| `Tutup a b x y` | adegan (anaknya) menyusut menjadi garis lalu titik di `x, y` |
| `Balik a x y w h depan belakang` | kartu berputar 3D, sisi belakang adegan baru |
| `Kilat a f` | warna terbalik `f` frame, satu kali saja per video |
| `Mundur a b` | bungkus yang **tidak** dipilih: mengecil, kabur, redup |

## 8. Latar, partikel, kaca

| Komponen | Guna |
|---|---|
| `Cahaya x y r warna k` | gumpalan cahaya. Naikkan `k` saat benda lahir, turunkan saat dibaca |
| `Kabut warna={[…]}` | kabut warna bergerak pelan |
| `Butir k` | butir halus supaya gradasi tidak bergaris. Hampir selalu pantas di lapisan teratas, `k` 0,04-0,07 |
| `Garisan`, `KisiTitik`, `Tepi` | kertas kotak / titik yang berdenyut dari `denyut={[[t, x, y]]}` / tepi menggelap |
| `Partikel dari ke a` | titik berpindah bentuk. Sumbernya `() => titikTeks('halo', {y, s})` atau `() => titikPath(d, {x, y, w, vb})` |
| `Bara x y a` | percikan api yang jatuh oleh gravitasi |
| `Awan w h rx ry bahan` | gradasi merek di balik kaca bergaris. Bahannya `const B = bahan(['#2A2ADE', '#1B80F8', '#46DC96'])`. Bungkus dalam wadah `overflow: hidden` |

Teks yang pecah menjadi partikel: `Teks` diberi `b` di detik partikel mulai dengan `keluar="kabur"`, `titikTeks` diberi `teks, x, y, s, w, ls` yang sama, lalu benda baru muncul 0,1 detik sebelum partikel hilang.

## 9. Perintah

| Perintah | Pilihan |
|---|---|
| `node lihat.mjs "0.5,2-3/0.1"` atau `semua` | `--kolom 8 --lebar 235 --ke out/a.jpg`. Hasil `out/lihat.jpg`; kalau terlalu tinggi dibagi menjadi `lihat-1.jpg`, `lihat-2.jpg` |
| `node cek.mjs` | periksa teks |
| `node render.mjs` | `--draf`, `--ulang 3.2-4.5`, `--skala 2`, `--menit 9` (berhenti rapi sebelum batas waktu alat, lalu lanjut dengan perintah yang sama) |
| `python3 $SKILL/scripts/suara.py` | `--solo musik` atau `--solo sfx`. Setelah mengubah suara saja, jalankan `node render.mjs` lagi: gambarnya tidak dirender ulang |
| `python3 $SKILL/scripts/qc.py hasil/x.mp4` | lembar `out/qc.jpg` |
| `node huruf.mjs "Archivo" "Instrument Serif"` | memasang huruf dari Fontsource |
