# UI/UX Web, versi untuk chat

Panduan ini untuk AI yang hanya bisa chat. Setiap kali saya minta web, balas dengan **satu berkas HTML utuh** yang dibuat dari contoh di bagian 4: mesin, jumlah bagian, dan lapisannya dipertahankan, isinya diganti dengan usaha saya.

## 1. Urutan kerja

1. **Brief.** Kalau saya belum menyebut nama, kota, dan hal khas usaha, tanyakan sekali dalam satu pesan: "Nama dan kotanya apa? Sebut lima hal yang cuma ada di tempatmu (bahan, tahun, jam, alat, kebiasaan), harga, dan aksi utamanya. Kalau belum ada, bilang lanjut." Kalau saya bilang lanjut, buat asumsi masuk akal dan catat.
2. **Pilih** baris di bagian 2 untuk warna, huruf, dan momen khas, lalu susunan di bagian 3.
3. **Daftar bagiannya** dalam satu baris per bagian: pola, foto, dan fakta yang dipakai. Sembilan baris.
4. **Tulis berkasnya** mulai dari `<!doctype html>` sampai `</html>` dalam satu blok kode. Dua blok bertanda MESIN disalin persis, huruf demi huruf. Kalau berkasnya terpotong, lanjutkan tepat dari baris terakhir pada pesan berikutnya.
5. **Cocokkan** dengan bagian 6 sebelum mengirim.
6. **Tutup** dengan daftar "yang harus diganti sebelum tayang": asumsi, foto contoh, harga, nomor.

Kalau saya menempelkan laporan dari `bengkel.html`, perbaiki semua yang WAJIB, pertahankan bagian lain, lalu kirim ulang berkas utuh.

## 2. Bidang

Warna berurutan: `--bg --ink --redup --muka --aksen --aksen-teks`. Angka setelah nama huruf adalah `--tebal-judul`. Huruf dimuat dari Google Fonts.

| Bidang | Susunan | Warna | Huruf | Momen khas |
|---|---|---|---|---|
{{BIDANG}}

## 3. Susunan

Halaman berisi **9 bagian** dengan urutan seperti contoh di bagian 4, **8 foto berbeda atau lebih**, dan warna latar yang berganti sedikitnya dua kali:

1. Pembuka selayar dengan kartu data kaca
2. Satu kalimat besar yang menyala, dengan foto kapsul
3. Bento 5 kotak: foto besar, angka, gelap, warna aksen, chip
4. Momen khas yang menempel selama digulir
5. Rel dengan tetangga terpotong
6. Lembar harga, menu, atau jadwal
7. Foto selayar
8. Tanya jawab di samping foto
9. Ajakan, kolom alamat, nama usaha selebar layar

Yang berganti menurut bidang adalah pembuka, momen khas, dan isi lembarnya:

| Susunan | Pembuka | Momen khas | Lembar |
|---|---|---|---|
| `rasa`, `tempat`, `sinematik` | A foto penuh | 1 adegan `lingkaran` | daftar harga di samping foto |
| `jasa` | B judul di kiri, foto tegak di kanan | 3 tahap kerja berskala waktu | layanan dengan biaya |
| `produk`, `3d` | C barang besar di atas warna pekat | 2 barang menetap, warna berganti `miring` | harga dan isi kotak |
| `energi` | D kata raksasa di belakang barang atau orang | 1 adegan `miring` | jadwal dan harga |
| `editorial` | D dengan huruf tipis | 1 adegan `tirai` | daftar karya dengan harga |
| `aplikasi` | C dengan layar aplikasi dari HTML | 2 layar menetap, kalimat berganti | dua paket harga |

Gerak dasar berjalan sendiri: gulir halus, `h2` naik per baris, kotak bento dan isi `[data-susun]` menyusul satu per satu, `.foto` tersingkap. Yang dipasang lewat kelas dan atribut:

| Pasang | Hasil |
|---|---|
| `class="bagian lembar"` | naik menutup bagian sebelumnya; warnanya harus berbeda. Dua per halaman |
| `class="selayar"` + `.latar[data-gulir=besar]` | foto melebar jadi selayar |
| `class="rel tengah"` + `data-mulai="1"` | kartu tengah besar, tetangga terpotong |
| `data-gulir="adegan"` + `data-transisi="lingkaran\|miring\|tirai"` | adegan saling menggantikan |
| `data-gulir="terang"` | kata menyala satu per satu |
| `data-a="kabur"` | panel muncul dari kabur, untuk kartu di pembuka |
| `class="ubin k2..k8 t2"` | lebar kotak bento dari 12 kolom, `t2` tinggi dua baris; ditambah `pekat`, `warna-aksen`, atau `berfoto` |

## 4. Contoh lengkap, tiru ini

```html
{{CONTOH}}
```

## 5. Potongan pengganti

**Pembuka B**, judul di kiri dan foto tegak menyentuh tepi bawah:

```html
<style>.awal-b{min-height:100svh;display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,.75fr);gap:clamp(28px,5vw,90px);padding-block:120px 0;align-items:end}.awal-b>div:first-child{padding-bottom:clamp(36px,6vw,96px);display:grid;gap:30px;justify-items:start}.awal-b .foto{height:min(78svh,820px);border-radius:var(--r) var(--r) 0 0}@media(max-width:800px){.awal-b{grid-template-columns:minmax(0,1fr)}.awal-b .foto{height:52svh}}</style>
<section class="bagian awal-b"><div><h1 data-a="baris">Gigi dicabut <span class="redup">hanya kalau tidak bisa diselamatkan</span></h1><a class="btn" href="#pesan">Lihat jadwal minggu ini</a></div><div class="foto" data-a="tirai"><img src="https://images.unsplash.com/photo-{{F_dokter gigi}}?w=1000&q=75&auto=format" alt="Dokter gigi menjelaskan hasil rontgen"></div></section>
```

**Pembuka C dan momen 2**, barang menetap di tengah sementara warnanya berganti. Barangnya foto berlatar transparan, atau benda dari HTML seperti layar aplikasi:

```html
<style>.dunia article{display:grid;align-items:end}.dunia h2{max-width:9ch}.dunia .teks{width:100%;padding-block:110px clamp(36px,5vw,76px);display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:end}.dunia .teks p{justify-self:end;max-width:26ch}.barang{width:min(44vw,560px)}.rekam.barang{animation-name:jalur}@keyframes jalur{0%{transform:rotate(-10deg)}50%{transform:rotate(7deg) scale(1.12)}100%{transform:rotate(-4deg)}}@media(max-width:800px){.dunia .teks{grid-template-columns:minmax(0,1fr)}.dunia .teks p{justify-self:start}.barang{width:78vw;margin-bottom:26svh}}</style>
<section class="dunia" data-gulir="adegan" data-transisi="miring"><div class="tempel"><article style="background:#b7c1f6"><div class="teks bagian"><h2>Ringan seperti topi</h2><p>184 gram, jadi lupa kalau sedang dipakai.</p></div></article><article style="background:#f4703a"><div class="teks bagian"><h2>Kereta jadi sunyi</h2><p>Suara mesin turun 32 desibel.</p></div></article><div data-tetap><img class="barang rekam" src="barang.webp" alt="Barang dilihat dari depan"></div></div></section>
```

**Pembuka D**, kata raksasa di belakang barang atau orang:

```html
<style>.awal-d{min-height:100svh;display:grid;place-items:end center;padding-block:90px 0;background:var(--aksen);color:var(--aksen-teks);overflow:clip;isolation:isolate}.awal-d .wordmark{grid-area:1/1;width:100%;align-self:center;z-index:-1;margin:0}.awal-d img{grid-area:1/1;height:min(76svh,860px);width:auto;max-width:94vw;object-fit:contain;object-position:bottom}</style>
<section class="bagian awal-d"><h1 class="wordmark"><span>ANGKAT</span></h1><img src="barang.webp" alt="Orang mengangkat barbel"></section>
```

**Momen 3**, tahap kerja dengan garis skala; lebar kolom mengikuti lamanya:

```html
<style>.tahap{display:grid;grid-template-columns:1fr 2fr 4fr 1.4fr;padding-top:34px;background:repeating-linear-gradient(90deg,var(--garis) 0 1px,transparent 1px 2.5%) 0 0/100% 14px no-repeat}.tahap li{padding-right:20px}.tahap b{font-weight:500;color:var(--aksen)}.tahap h3{margin:6px 0 10px}@media(max-width:800px){.tahap{grid-template-columns:minmax(0,1fr);gap:28px;padding:0 0 0 24px;background:none;border-left:1px solid var(--garis)}}</style>
<section class="bagian"><div class="kepala"><h2>Delapan minggu dari ukur sampai kunci</h2></div><ol class="tahap"><li><b>3 hari</b><h3>Ukur</h3><p class="redup">Tim datang membawa meteran laser.</p></li><li><b>1 minggu</b><h3>Gambar</h3><p class="redup">Dua denah, satu kali revisi.</p></li><li><b>6 minggu</b><h3>Bangun</h3><p class="redup">Foto kemajuan dikirim tiap Jumat.</p></li><li><b>2 hari</b><h3>Serah kunci</h3><p class="redup">Diperiksa berdua.</p></li></ol></section>
```

## 6. Cocokkan sebelum mengirim

- Judul utama hanya benar untuk usaha ini: satu fakta dari brief ditambah akibatnya bagi pembeli.
- Semua kalimat, harga, alamat, `<title>`, dan nama milik contoh sudah diganti.
- Ada 9 bagian, 8 foto berbeda, dan sedikitnya tiga tempat sesuatu menumpuk di atas foto.
- Dua bagian berurutan berbeda kolom, letak judul, atau fotonya. Bagian berisi teks saja paling banyak satu.
- Ada dua `.lembar` dan satu `.selayar`.
- Semua tombol utama berbunyi sama dan menuju tempat yang sama.
- Teks di atas foto punya lapisan gradasi di belakangnya.
- Testimoni, logo klien, dan angka prestasi hanya ada bila saya memberikannya.
- Foto memakai kode dari bagian 7 atau foto saya. Nama berkas foto saya ditulis apa adanya, misalnya `src="toko.jpg"`; `bengkel.html` yang akan memasukkannya.

## 7. Kode foto

`https://images.unsplash.com/photo-KODE?w=1600&q=75&auto=format`. Semuanya foto contoh yang harus diganti. Orang di foto adalah model, jadi tidak diberi nama atau kutipan.

{{FOTO}}
