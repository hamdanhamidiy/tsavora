# Pola susunan

Tujuh belas bagian siap tempel. Semua memakai kelas dan token dari `studio.css`, jadi warna serta hurufnya ikut halaman. Ambil saat kerangka butuh bagian tambahan, atau saat `periksa.mjs` melaporkan `sepi`, `datar`, `statis`, atau bagian bersusunan sama.

Cara memilih: dua bagian yang berurutan berbeda di **dua dari tiga hal**: jumlah kolom, letak judul, dan ada tidaknya foto besar. Sepanjang halaman, warna latar berganti sedikitnya dua kali.

| Pola | Isi yang cocok | Lapisan |
|---|---|---|
| 1 Bento tak seragam | 5 atau 6 hal yang bobotnya berbeda | teks di atas foto |
| 2 Penggaris tahap | proses yang berurutan dan punya lama waktu | |
| 3 Tiga foto, tengah tinggi | tempat, menu, karya | |
| 4 Layanan mengapit foto | 4 sampai 6 layanan pendek | |
| 5 Daftar besar | katalog, proyek, jadwal, lowongan | foto di kursor |
| 6 Angka di dalam kalimat | bukti yang punya sumber | |
| 7 Foto penuh dan panel kaca | pembuka, pencarian, pemesanan | panel di atas foto |
| 8 Benda menembus batas | produk, orang, hewan, patung | benda di dua warna |
| 9 Kata di belakang benda | olahraga, fashion, minuman | benda di atas huruf |
| 10 Harga dua sisi | satu harga utama dengan rincian | |
| 11 Tanya jawab di samping foto | keberatan sebelum membeli | kartu di atas foto |
| 12 Penutup melebur | ajakan terakhir dan kaki halaman | nama usaha terpotong |
| 13 Kalimat berkapsul foto | pernyataan setelah pembuka | foto di dalam judul |
| 14 Langkah dengan gambar menempel | cara kerja, tahapan, fitur | |
| 15 Foto selayar | jeda di tengah halaman | judul di atas foto |
| 16 Rel tengah | kamar, karya, rasa, paket | tetangga terpotong, kartu data |
| 17 Lembar | harga, jadwal, penutup | menutup bagian sebelumnya |

## 1. Bento tak seragam

Kisi 12 kolom. Lebar kotak `k2` sampai `k9`, `t2` untuk tinggi dua baris; di HP otomatis menjadi satu atau dua kolom. Tiap kotak berjenis lain: foto besar, angka, gelap, warna aksen, daftar chip. `separuh` membuat dua kotak berdampingan di HP.

```html
<section class="bagian"><div class="kepala"><h2>Semua dikerjakan <span class="redup">di satu bengkel</span></h2><a class="tautan" href="#pesan">Lihat bengkelnya<i></i></a></div>
<div class="bento"><article class="ubin k5 t2 berfoto"><div class="latar"><img src="https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=1200&q=75&auto=format" alt="Tangan membentuk gerabah di roda putar"></div><div class="chips"><span class="chip kaca">Tanpa cetakan</span></div><h3 class="besar">Dibentuk tangan, satu per satu</h3></article>
<article class="ubin k4 warna-aksen"><p>Tungku kayu menyala</p><span class="nilai"><span data-hitung>26</span><small>jam</small></span></article>
<article class="ubin k3 pekat"><h3>Dingin empat hari</h3><p>Pintu tungku tidak dibuka sebelum itu.</p></article>
<article class="ubin k3"><h3>Ukuran</h3><div class="chips"><span class="chip" style="background:var(--bg)">150 ml</span><span class="chip" style="background:var(--bg)">250 ml</span><span class="chip" style="background:var(--bg)">350 ml</span></div></article>
<article class="ubin k4 berfoto"><div class="latar"><img src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=900&q=75&auto=format" alt="Cangkir keramik berjajar di rak putih"></div><span></span><h3>Pecah di jalan, kami ganti</h3></article></div></section>
```

## 2. Penggaris tahap

Garis skala memberi tahu lama tiap tahap. Kolom selebar porsi waktunya. Angka dipakai karena isinya memang urutan.

```html
<style>.tahap{display:grid;grid-template-columns:1fr 2fr 4fr 1.4fr;padding-top:34px;background:repeating-linear-gradient(90deg,var(--garis) 0 1px,transparent 1px 2.5%) 0 0/100% 14px no-repeat}.tahap li{padding:0 20px 0 0;position:relative}.tahap li::before{content:"";position:absolute;left:0;top:-34px;width:2px;height:26px;background:var(--aksen)}.tahap b{display:block;font-weight:500;color:var(--aksen)}.tahap h3{margin:6px 0 10px}@media(max-width:800px){.tahap{grid-template-columns:minmax(0,1fr);gap:28px;padding:0 0 0 24px;background:none;border-left:1px solid var(--garis)}.tahap li::before{left:-25px;top:4px}}</style>
<section class="bagian"><div class="kepala"><h2>Delapan minggu dari ukur sampai kunci</h2></div>
<ol class="tahap"><li><b>3 hari</b><h3>Ukur</h3><p class="redup">Tim datang membawa meteran laser.</p></li><li><b>1 minggu</b><h3>Gambar</h3><p class="redup">Dua pilihan denah, satu kali revisi.</p></li><li><b>6 minggu</b><h3>Bangun</h3><p class="redup">Foto kemajuan dikirim tiap Jumat sore.</p></li><li><b>2 hari</b><h3>Serah kunci</h3><p class="redup">Diperiksa berdua, ruang demi ruang.</p></li></ol></section>
```

## 3. Tiga foto, tengah tinggi

Foto tengah lebih tinggi dan tirainya terbuka belakangan, jadi mata jatuh ke tengah.

```html
<style>.trio{display:grid;grid-template-columns:1fr 1.25fr 1fr;gap:var(--celah);align-items:center}.trio .foto{aspect-ratio:3/4}.trio figure:nth-child(2) .foto{aspect-ratio:3/4.3}.trio figcaption{padding-top:12px;display:flex;justify-content:space-between;gap:12px}@media(max-width:800px){.trio{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;margin-inline:calc(var(--gut)*-1);padding-inline:var(--gut)}.trio figure{flex:0 0 74%;scroll-snap-align:center}}</style>
<section class="bagian"><div class="kepala"><h2>Tiga kamar, tiga arah matahari</h2><a class="tautan" href="#pesan">Cek tanggal kosong<i></i></a></div>
<div class="trio" tabindex="0" role="region" aria-label="Foto kamar"><figure><div class="foto zoom" data-a="tirai"><img src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900&q=75&auto=format" alt="Kamar timur dengan tempat tidur besar"></div><figcaption><span>Timur</span><span class="redup">Rp650.000</span></figcaption></figure><figure><div class="foto zoom" data-a="tirai" data-d=".18"><img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1000&q=75&auto=format" alt="Kamar tengah pada pagi hari"></div><figcaption><span>Tengah</span><span class="redup">Rp890.000</span></figcaption></figure><figure><div class="foto zoom" data-a="tirai" data-d=".09"><img src="https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900&q=75&auto=format" alt="Kamar barat dengan jendela lebar"></div><figcaption><span>Barat</span><span class="redup">Rp720.000</span></figcaption></figure></div></section>
```

## 4. Layanan mengapit foto

Teks di kiri dan kanan menghadap foto di tengah. Di HP foto naik ke atas.

```html
<style>.apit{display:grid;grid-template-columns:1fr minmax(280px,.9fr) 1fr;gap:clamp(24px,4vw,72px);align-items:stretch}.apit ul{display:flex;flex-direction:column;justify-content:space-between;gap:36px}.apit li{border-top:1px solid var(--garis);padding-top:16px}.apit ul:first-child{text-align:right}.apit ul:first-child p{margin-left:auto}.apit p{max-width:30ch}.apit .foto{aspect-ratio:3/4.4}@media(max-width:860px){.apit{grid-template-columns:minmax(0,1fr)}.apit .foto{order:-1;aspect-ratio:4/5}.apit ul:first-child{text-align:left}.apit ul:first-child p{margin-left:0}}</style>
<section class="bagian"><h2 style="text-align:center;max-width:16ch;margin:0 auto clamp(36px,5vw,72px)">Yang kami tangani setiap hari</h2>
<div class="apit"><ul><li><h3>Sengketa tanah</h3><p class="redup">Sertifikat ganda, batas, dan waris.</p></li><li><h3>Perjanjian usaha</h3><p class="redup">Dibaca sebelum Anda tanda tangan.</p></li></ul><div class="foto"><img src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=900&q=75&auto=format" alt="Patung keadilan memegang timbangan"></div><ul><li><h3>Ketenagakerjaan</h3><p class="redup">Pesangon dan kontrak kerja.</p></li><li><h3>Keluarga</h3><p class="redup">Hak asuh dan pembagian harta.</p></li></ul></div></section>
```

## 5. Daftar besar

Nama ditulis besar, rincian kecil di kanan. Di laptop fotonya muncul di samping kursor; di HP fotonya tampil kecil di baris itu.

```html
<style>.daftar li{border-top:1px solid var(--garis)}.daftar li:last-child{border-bottom:1px solid var(--garis)}.daftar a{display:grid;grid-template-columns:minmax(0,1.6fr) 1fr auto;gap:20px;align-items:center;min-height:84px;text-decoration:none;transition:padding .5s var(--out)}.daftar h3{font-size:clamp(1.5rem,1.1rem + 1.7vw,2.7rem)}@media(hover:hover){.daftar a:hover{padding-left:22px}}@media(max-width:700px){.daftar a{grid-template-columns:minmax(0,1fr) auto}.daftar a span:nth-child(2){display:none}}</style>
<section class="bagian"><div class="kepala"><h2>Proyek tahun ini</h2><p class="redup">Arahkan kursor untuk melihat fotonya.</p></div>
<ul class="daftar"><li><a href="#pesan" data-intip="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700&q=70&auto=format"><h3>Rumah Cigadung</h3><span class="redup">Bandung, 240 m²</span><span>2026</span></a></li><li><a href="#pesan" data-intip="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=700&q=70&auto=format"><h3>Rumah Tebing</h3><span class="redup">Malang, 310 m²</span><span>2026</span></a></li><li><a href="#pesan" data-intip="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700&q=70&auto=format"><h3>Apartemen Lantai 9</h3><span class="redup">Surabaya, 68 m²</span><span>2025</span></a></li></ul></section>
```

## 6. Angka di dalam kalimat

Angka menjadi bagian kalimat besar, bukan tiga kotak statistik. Tiap angka punya sumber yang bisa ditunjukkan.

```html
<style>.hitungan{font-family:var(--huruf-judul);font-size:clamp(1.8rem,1.1rem + 3.1vw,4.2rem);line-height:1.12;letter-spacing:var(--rapat);max-width:22ch}.hitungan b{font-weight:inherit;color:var(--aksen);font-variant-numeric:tabular-nums}</style>
<section class="bagian"><p class="hitungan" data-gulir="terang">Sejak 2014 kami memasang <b>1.240</b> panel di <b>86</b> atap rumah, dan tagihan listriknya turun <b>62%</b>.</p><p class="redup" style="margin-top:28px">Dihitung dari tagihan pelanggan Januari sampai Juni 2026.</p></section>
```

## 7. Foto penuh dan panel kaca

Foto mengisi layar pertama. Teks di bagian foto yang tenang, panel di bawah mengerjakan satu tugas.

```html
<style>.buka{min-height:100svh;display:flex;flex-direction:column;justify-content:flex-end;gap:32px;padding-block:120px clamp(20px,3vw,40px);color:#fff;isolation:isolate}.buka .latar::after{content:"";position:absolute;inset:0;background:linear-gradient(rgb(5 20 24/.4),rgb(5 20 24/.3) 35%,rgb(5 20 24/.78))}.cari{display:grid;grid-template-columns:1fr 1fr 1fr auto;gap:12px;padding:14px;align-items:end}.cari label{display:block;font-size:.9rem;padding:0 4px}.cari :is(input,select){display:block;width:100%;min-height:48px;background:none;border:0;border-bottom:1px solid rgb(255 255 255/.45);color:#fff}.cari{color-scheme:dark}.cari option{color:#111;background:#fff}@media(max-width:800px){.cari{grid-template-columns:1fr 1fr}.cari .btn{grid-column:1/-1}}</style>
<section class="bagian buka"><div class="latar"><img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1900&q=75&auto=format" alt="Kolam renang di tepi pohon palem"></div><h2 style="font-size:var(--h1);max-width:11ch">Bangun, lalu langsung ke air</h2>
<form class="cari kaca" data-wa="6281234567890" data-pembuka="Halo, saya mau tanya kamar kosong."><label>Datang<input type="date" name="datang"></label><label>Malam<select name="malam"><option>1</option><option>2</option><option>3</option></select></label><label>Tamu<select name="tamu"><option>2 orang</option><option>4 orang</option></select></label><button class="btn">Tanya kamar</button></form></section>
```

## 8. Benda menembus batas

Foto potongan berlatar transparan berdiri melewati garis antara dua warna. Ini menggantikan gelombang dan miring sebagai pemisah bagian.

```html
<style>.dua .atas{min-height:52svh}.dua .bawah{background:var(--ink);color:var(--bg);min-height:46svh}.dua .bagian>:not(.benda){max-width:min(42%,34rem)}.dua .benda{position:absolute;right:max(var(--gut),6vw);top:0;width:min(42vw,560px);translate:0 -56%}@media(max-width:760px){.dua .atas{min-height:0;padding-bottom:58%}.dua .bagian>:not(.benda){max-width:none}.dua .benda{right:auto;left:10%;width:80%;translate:0 -66%}.dua .bawah{padding-top:34%}}</style>
<section class="dua"><div class="bagian atas"><h2>Lima cangkir, satu tanah</h2></div><div class="bagian bawah"><img class="benda" src="foto/cangkir.webp" alt="Lima cangkir keramik dari tanah yang sama"><p>Tanahnya digali dari satu sawah, jadi warnanya senada walau dibuat di bulan yang berbeda.</p><a class="tautan" href="#pesan" style="margin-top:28px">Lihat yang tersisa<i></i></a></div></section>
```

## 9. Kata di belakang benda

Satu kata pendek memenuhi lebar layar, badan atau barang menutupi sebagian hurufnya. Kata harus tetap terbaca: tutupi paling banyak sepertiga.

```html
<style>.besar-belakang{display:grid;place-items:end center;min-height:92svh;padding-bottom:0;overflow:clip;isolation:isolate;background:var(--aksen);color:var(--aksen-teks)}.besar-belakang .wordmark{grid-area:1/1;width:100%;align-self:center;z-index:-1;margin:0}.besar-belakang img{grid-area:1/1;height:min(74svh,820px);width:auto;max-width:92vw;object-fit:contain;object-position:bottom}@media(max-width:760px){.besar-belakang{min-height:78svh}.besar-belakang .wordmark{align-self:start;margin-top:10svh}.besar-belakang img{height:52svh}}</style>
<section class="bagian besar-belakang"><h2 class="wordmark"><span>DENGAR</span></h2><img src="foto/headphone.webp" alt="Headphone dilihat dari depan"></section>
```

## 10. Harga dua sisi

Satu kartu lebar: kiri harga dan tombol, kanan semua yang didapat. Lebih jujur daripada tiga kolom paket bila paketnya hanya satu.

```html
<style>.harga{display:grid;grid-template-columns:.85fr 1.15fr;border-radius:var(--r);overflow:clip;background:var(--muka)}.harga>*{padding:clamp(24px,3.4vw,56px)}.harga .kiri{background:var(--ink);color:var(--bg);display:flex;flex-direction:column;justify-content:space-between;gap:48px}.harga .nominal{font-family:var(--huruf-judul);font-size:clamp(2rem,1.5rem + 1.8vw,3.2rem);letter-spacing:var(--rapat);line-height:1}.harga li{padding:15px 0;border-top:1px solid var(--garis)}.harga li:first-child{border:0}@media(max-width:800px){.harga{grid-template-columns:minmax(0,1fr)}}</style>
<section class="bagian"><div class="harga"><div class="kiri"><div><h2>Satu sesi, satu harga</h2><p class="nominal" style="margin-top:28px">Rp1.900.000</p></div><a class="btn panah" href="#pesan" style="align-self:start;--aksen:var(--bg);--aksen-teks:var(--ink)">Pesan jadwal foto<i></i></a></div><div><h3>Yang Anda terima</h3><ul style="margin-top:16px"><li>Foto dua jam di lokasi pilihan Anda</li><li>40 foto yang sudah disunting, siap cetak</li><li>Satu cetakan 40 × 60 cm</li><li>Berkas asli disimpan selama satu tahun</li></ul></div></div></section>
```

## 11. Tanya jawab di samping foto

Foto tegak dengan satu kartu kaca menemani daftar pertanyaan, supaya bagian ini tidak menjadi dinding teks. Pertanyaannya ditulis dengan kata pembeli.

```html
<style>.tanya{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:30px clamp(30px,6vw,100px);align-items:center}.tanya h2{margin-bottom:clamp(24px,3vw,48px)}.tanya .foto{aspect-ratio:4/4.6}.tanya figcaption{position:absolute;left:14px;right:14px;bottom:14px;padding:16px 18px;display:grid;gap:2px}@media(max-width:820px){.tanya{grid-template-columns:minmax(0,1fr)}}</style>
<section class="bagian"><div class="tanya"><figure class="foto"><img src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1000&q=75&auto=format" alt="Tiga vas abu-abu di ruang gelap"><figcaption class="kaca"><b>Boleh datang dan mencoba</b><span>Sabtu, 09.00 sampai 15.00</span></figcaption></figure><div><h2>Sebelum <span class="redup">pesan</span></h2><div class="faq"><details open><summary>Bisa diantar ke luar kota?</summary><p>Bisa, lewat kargo. Ongkosnya dihitung setelah alamatnya jelas.</p></details><details><summary>Kalau pecah di jalan?</summary><p>Kirim fotonya dalam dua hari, kami buatkan pengganti.</p></details><details><summary>Berapa lama dikerjakan?</summary><p>Empat puluh hari, karena tanahnya harus kering sendiri.</p></details></div></div></div></section>
```

## 12. Penutup melebur

Foto memudar ke warna kaki halaman, lalu alamat dan tautan dalam kolom, lalu nama usaha selebar layar.

```html
<style>.akhir-foto{padding-bottom:0;--redup:rgb(255 255 255/.8);--garis:rgb(255 255 255/.25);--bg:#101412;--ink:#fff;isolation:isolate;overflow:clip}.akhir-foto .latar{height:72%;mask-image:linear-gradient(#000 45%,transparent)}.akhir-foto .latar::after{content:"";position:absolute;inset:0;background:rgb(0 0 0/.55)}.akhir-foto .ajakan{min-height:56svh;display:grid;align-content:center;justify-items:start;gap:30px}.akhir-foto .kolom-kaki{margin-bottom:clamp(40px,6vw,90px)}</style>
<section class="bagian akhir-foto" id="pesan"><div class="latar"><img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1800&q=75&auto=format" alt=""></div><div class="ajakan"><h2 style="max-width:11em">Kunci kamar ada di meja depan</h2><a class="btn tumpah" href="https://wa.me/6281234567890">Tanya kamar lewat WhatsApp</a></div>
<div class="kolom-kaki"><div><p>Jl. Contoh 12, Karangasem.<br>Setiap hari, 07.00 sampai 21.00.</p></div><div><h3>Menginap</h3><a href="#pesan">Kamar</a><a href="#pesan">Harga</a></div><div><h3>Datang</h3><a href="#pesan">Peta</a><a href="#pesan">Jemputan</a></div><div><h3>Hubungi</h3><a href="https://wa.me/6281234567890">WhatsApp</a><a href="mailto:halo@contoh.id">halo@contoh.id</a></div></div>
<div class="wordmark terpotong" aria-hidden="true"><span>Nama Usaha</span></div></section>
```

## 13. Kalimat berkapsul foto

Satu kalimat besar setelah pembuka. Kata-katanya menyala saat digulir, dan foto kecil duduk di antara katanya.

```html
<section class="bagian"><h2 data-gulir="terang" style="font-size:clamp(1.9rem,1.1rem + 3vw,4.1rem);line-height:1.12;max-width:19em">Tanahnya <span class="kapsul"><img src="https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=400&q=75&auto=format" alt=""></span> digali dari sawah sendiri, lalu dibakar <span class="kapsul"><img src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=400&q=75&auto=format" alt=""></span> dua kali.</h2></section>
```

## 14. Langkah dengan gambar menempel

Gambar diam di satu sisi dan berganti sendiri ketika kalimatnya sampai di tengah layar. Jumlah gambar sama dengan jumlah `article`.

```html
<section class="bagian"><div class="kepala"><h2>Tiga tahap <span class="redup">sebelum sampai di meja</span></h2></div>
<div class="langkah" data-langkah><div class="layar"><img src="https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=1200&q=75&auto=format" alt="Tanah liat dibentuk di roda putar"><img src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1200&q=75&auto=format" alt="Vas kering di rak gelap"><img src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=1200&q=75&auto=format" alt="Cangkir jadi berjajar di rak putih"></div>
<div class="isi"><article><h3 style="font-size:var(--h2)">Diputar</h3><p class="redup">Dua belas menit untuk satu mangkuk.</p></article><article><h3 style="font-size:var(--h2)">Dikeringkan</h3><p class="redup">Sembilan hari di ruang gelap, supaya tidak retak.</p></article><article><h3 style="font-size:var(--h2)">Dibakar</h3><p class="redup">Dua kali, yang kedua sampai 1.240 derajat.</p></article></div></div></section>
```

## 15. Foto selayar

Foto melebar dari bingkai kecil menjadi selebar layar, lalu satu judul di atasnya. Jeda yang membuat halaman terasa lapang tanpa menjadi kosong.

```html
<section class="selayar"><div class="latar" data-gulir="besar"><img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1900&q=75&auto=format" alt="Kolam renang di tepi pohon palem"></div><h2>Minggu pagi, kolamnya milik penghuni</h2></section>
```

## 16. Rel tengah

Kartu di tengah paling besar, tetangganya terpotong tepi layar sehingga orang tahu masih ada isi. Kartu datanya dari kaca, menumpuk di atas foto.

```html
<style>.pilihan{--bg:#0e2026;--ink:#fff;--redup:#b9cbd0;--muka:#1f3a43;overflow:clip}.pilihan .rel{--w:min(78vw,820px)}.pilihan .rel figure{position:relative;isolation:isolate;overflow:clip;border-radius:var(--r);aspect-ratio:16/10;padding:clamp(14px,1.6vw,26px);display:flex;align-items:end;justify-content:space-between;gap:20px}.pilihan figcaption{font-size:clamp(1.4rem,1rem + 1.6vw,2.6rem);letter-spacing:-.04em;line-height:1.05}.pilihan .data{width:min(100%,300px)}@media(max-width:820px){.pilihan .rel figure{aspect-ratio:3/4.4;flex-direction:column;justify-content:flex-end;align-items:stretch}.pilihan .data{width:100%}}</style>
<section class="bagian pilihan"><div class="kepala"><h2>Tiga kamar, <span class="redup">tiga arah matahari</span></h2><div style="display:flex;gap:8px"><button class="bulat" data-mundur="#rel-kamar" aria-label="Sebelumnya"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m14 6-6 6 6 6"/></svg></button><button class="bulat" data-maju="#rel-kamar" aria-label="Berikutnya"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m10 6 6 6-6 6"/></svg></button></div></div>
<div class="rel tengah penuh" id="rel-kamar" data-mulai="1"><figure><div class="latar berselubung"><img src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1400&q=75&auto=format" alt="Kamar timur dengan tempat tidur besar"></div><figcaption>Kamar timur</figcaption><dl class="kaca data"><div><dt>Semalam</dt><dd>Rp650.000</dd></div><div><dt>Tidur</dt><dd>2 orang</dd></div></dl></figure><figure><div class="latar berselubung"><img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1400&q=75&auto=format" alt="Kamar tengah pada pagi hari"></div><figcaption>Kamar tengah</figcaption><dl class="kaca data"><div><dt>Semalam</dt><dd>Rp890.000</dd></div><div><dt>Tidur</dt><dd>3 orang</dd></div></dl></figure><figure><div class="latar berselubung"><img src="https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1400&q=75&auto=format" alt="Kamar barat dengan jendela lebar"></div><figcaption>Kamar barat</figcaption><dl class="kaca data"><div><dt>Semalam</dt><dd>Rp720.000</dd></div><div><dt>Tidur</dt><dd>2 orang</dd></div></dl></figure></div></section>
```

## 17. Lembar

Tambahkan `lembar` pada `section` mana pun yang warnanya berbeda dari bagian sebelumnya. Bagian sebelumnya tertahan, mengecil gelap, lalu tertutup. Dua lembar per halaman sudah cukup: satu di tengah, satu di penutup.

```html
<section class="bagian" style="--bg:#dfe6dc"><div class="kepala"><h2>Dikirim hari yang sama</h2><p class="redup">Pesanan sebelum pukul 14.00 naik motor sore itu juga.</p></div><div class="foto" style="aspect-ratio:21/9"><img src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1600&q=75&auto=format" alt="Croissant di atas nampan"></div></section>
<section class="bagian lembar" style="--bg:#17231b;--ink:#eef3ea;--redup:#aebcae;--garis:rgb(238 243 234/.22)"><div class="kepala"><h2>Ongkos antar</h2><p class="redup">Dihitung dari toko di Jalan Ijen.</p></div><div class="baris-data"><div><span class="nilai">0<small>rupiah</small></span><p class="redup">Sampai 3 km</p></div><div><span class="nilai">8<small>ribu</small></span><p class="redup">3 sampai 7 km</p></div><div><span class="nilai">15<small>ribu</small></span><p class="redup">Lebih jauh, masih dalam kota</p></div></div></section>
```
