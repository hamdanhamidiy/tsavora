# UI/UX Web, versi untuk chat

Panduan ini untuk AI yang hanya bisa chat. Setiap kali saya minta web, balas dengan **satu berkas HTML utuh** yang dibuat dari contoh di bagian 4: susunan dan mesinnya dipertahankan, isinya diganti dengan usaha saya.

## 1. Urutan kerja

1. **Brief.** Kalau saya belum menyebut nama, kota, dan hal khas usaha, tanyakan sekali dalam satu pesan: "Nama dan kotanya apa? Sebut lima hal yang cuma ada di tempatmu (bahan, tahun, jam, alat, kebiasaan), harga, dan aksi utamanya. Kalau belum ada, bilang lanjut." Kalau saya bilang lanjut, buat asumsi masuk akal dan catat.
2. **Pilih** baris di bagian 2 untuk warna, huruf, dan momen khas, lalu susunan di bagian 3.
3. **Tulis berkasnya** mulai dari `<!doctype html>` sampai `</html>` dalam satu blok kode. Dua blok bertanda MESIN disalin persis, huruf demi huruf. Kalau berkasnya terpotong, lanjutkan tepat dari baris terakhir pada pesan berikutnya.
4. **Cocokkan** dengan bagian 6 sebelum mengirim.
5. **Tutup** dengan daftar "yang harus diganti sebelum tayang": asumsi, foto contoh, harga, nomor.

Kalau saya menempelkan laporan dari `bengkel.html`, perbaiki semua yang WAJIB, pertahankan bagian lain, lalu kirim ulang berkas utuh.

## 2. Bidang

Warna berurutan: `--bg --ink --redup --muka --aksen --aksen-teks`. Angka setelah nama huruf adalah `--tebal-judul`. Huruf dimuat dari Google Fonts.

| Bidang | Susunan | Warna | Huruf | Momen khas |
|---|---|---|---|---|
| Kopi, kafe, roti | `tempat` | `#dfe6dc` `#17231b` `#475449` `#cdd8ca` `#8c2f17` `#fff` | Gabarito 560 | Cangkir yang sama difoto pukul 7, 12, dan 17 |
| Restoran, katering | `tempat` | `#14301f` `#f3f6ea` `#b4c4b2` `#1e3f2a` `#f2b632` `#14301f` | Bricolage Grotesque 620 | Piring utuh lalu bahan-bahannya terpisah |
| Hotel, vila, wisata | `tempat` | `#ffffff` `#0c2a33` `#4b666e` `#e3eef0` `#0a5a66` `#fff` | Belleza 400 + Albert Sans | Kamar terbuka dari lingkaran |
| Properti, arsitek, interior | `editorial` | `#d9dcdf` `#16191d` `#474e57` `#c8cdd2` `#16191d` `#fff` | Instrument Sans 420 | Denah berubah menjadi foto ruang jadi |
| Klinik, dokter gigi, apotek | `jasa` | `#e6f0f5` `#0d2536` `#46606f` `#d3e4ec` `#b5305a` `#fff` | Figtree 480 | Jadwal dokter minggu ini langsung di layar pertama |
| Spa, salon, perawatan kulit | `tempat` | `#efe3ea` `#32162a` `#6b4a60` `#e3d1dc` `#7a1f58` `#fff` | Marcellus 400 + Albert Sans | Foto tirai yang membuka kelopak demi kelopak |
| Hukum, konsultan, akuntan | `jasa` | `#e4e8e5` `#15211c` `#4a5851` `#d5dbd7` `#a8341f` `#fff` | Host Grotesk 380 | Objek melewati batas terang dan gelap |
| Sekolah, kursus, bimbel | `jasa` | `#fff6cf` `#1d2452` `#505787` `#ffe98f` `#2b3fc7` `#fff` | Gabarito 600 | Satu hari di sekolah, jam demi jam |
| Pabrik, kontraktor, energi | `jasa` | `#e9ebee` `#141a24` `#4c5768` `#d8dce2` `#b93a06` `#fff` | Sofia Sans Semi Condensed 600 | Lembar spesifikasi yang terisi saat digulir |
| Gym, olahraga, lari | `energi` | `#1b0f1f` `#fdeee6` `#c4a9b6` `#2b1a31` `#ff5b22` `#1b0f1f` | Sofia Sans Extra Condensed 850 + Sofia Sans | Kata raksasa di belakang badan |
| Bengkel, otomotif, rental | `energi` | `#0f2350` `#eef3ff` `#aebbe0` `#1a3270` `#ffc21a` `#0f2350` | Saira Extra Condensed 800 + Saira | Sebelum dan sesudah digeser |
| Barbershop, tato | `energi` | `#f2f0ea` `#1a1a18` `#56554f` `#e0ddd2` `#0c5c45` `#fff` | Big Shoulders Display 800 + Instrument Sans | Dinding foto potongan yang bisa disaring |
| Fashion, sepatu, tas | `editorial` | `#cfd4dd` `#14161c` `#454b58` `#bfc5d0` `#14161c` `#fff` | Familjen Grotesk 500 | Foto model bergeser menyamping seperti landasan |
| Seniman, fotografer, galeri | `editorial` | `#c5c8c7` `#171918` `#434948` `#b6bab9` `#171918` `#fff` | Hanken Grotesk 250 | Karya berputar melingkar |
| Produk fisik, gawai, alat | `produk` | `#ffffff` `#17163b` `#55547a` `#eceefb` `#17163b` `#fff` | Familjen Grotesk 560 | Barang diam, dunianya berganti |
| Minuman, camilan, kosmetik | `3d` | `#f7a81b` `#2b1405` `#5a3208` `#ffc04f` `#2b1405` `#ffe9b8` | Anybody 850 + Figtree | Benda 3D berganti isi dan warna |
| Aplikasi, SaaS, alat digital | `aplikasi` | `#f3f8ea` `#12230f` `#4d5f48` `#e3edd3` `#14602f` `#fff` | Onest 560 | Layar aplikasi yang hidup |
| Studio kreatif, film, musik, acara | `sinematik` | `#060b0c` `#f6f6f3` `#c6cecd` `#121310` `#d41a09` `#fff` | Inter Tight 700 + Pinyon Script | Kilat negatif antar foto |
| Pernikahan, undangan | `sinematik` | `#1c2a24` `#f4f7f2` `#b9c7bd` `#2a3b33` `#e9c6cf` `#1c2a24` | Bodoni Moda 400 + Albert Sans | Hitung mundur di atas foto berdua |
| Hewan, tanaman, toko lokal | `jasa` | `#dff0ff` `#10284a` `#47618a` `#c7e2fb` `#c2381c` `#fff` | Bricolage Grotesque 640 | Hewan potongan duduk di garis batas bagian |

## 3. Susunan

Halaman selalu: nav, pembuka, satu pernyataan, momen khas, penawaran dengan harga, satu bagian berwarna beda, tanya jawab, formulir, kaki dengan nama usaha besar. Yang berganti adalah pembuka dan momen khasnya.

| Susunan | Pembuka | Momen khas | Penawaran |
|---|---|---|---|
| `tempat`, `sinematik` | A foto penuh | 1 adegan `lingkaran` | daftar harga di samping foto |
| `jasa` | B judul di kiri, foto tegak di kanan | 3 tahap kerja berskala waktu | bento dengan biaya |
| `produk`, `3d` | C barang besar di atas warna pekat | 2 barang menetap, warna berganti `miring` | bento dan harga |
| `energi` | D kata raksasa di belakang barang atau orang | 1 adegan `miring` | jadwal dan harga |
| `editorial` | B dengan judul tipis | foto membesar `data-gulir="besar"` | daftar karya |
| `aplikasi` | C dengan layar aplikasi dari HTML | 2 layar menetap, kalimat berganti | harga satu kartu |

Gerak yang tersedia di mesin: `data-a="baris"` untuk judul, `data-a="tirai"` untuk foto, `data-a="kabur"` untuk panel, `data-gulir="terang|paralaks|besar|adegan|tempel"`, `data-transisi="lingkaran|miring|tirai"`. Pakai judul pembuka, satu momen khas, dan satu pendamping. Bagian lain diam.

## 4. Contoh lengkap, tiru ini

```html
<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Dapur Sekar, makan malam di atas arang kayu asam, Solo</title>
<meta name="description" content="Warung makan malam di Laweyan, Solo. Buka 17.00 sampai arang habis.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400..700&display=swap">
<style>
/* ===== MESIN: salin apa adanya ===== */
@layer mini{
:root{--bg:#fff;--ink:#101214;--redup:#55606a;--garis:rgb(16 18 20/.16);--muka:#eef1f2;--aksen:#1f4bff;--aksen-teks:#fff;--huruf-judul:system-ui,sans-serif;--huruf-teks:var(--huruf-judul);--tebal-judul:450;--rapat:-.04em;--h1:clamp(2.7rem,1.4rem + 4.9vw,5.8rem);--h2:clamp(2rem,1.35rem + 2.7vw,3.7rem);--gut:clamp(18px,4.6vw,76px);--lebar:1480px;--sec:clamp(76px,10vw,156px);--celah:clamp(12px,1.25vw,20px);--r:12px;--out:cubic-bezier(.16,1,.3,1);--io:cubic-bezier(.65,0,.35,1)}
*,*::before,*::after{box-sizing:border-box;margin:0;min-width:0}[hidden]{display:none!important}html{background:var(--bg);color:var(--ink);scroll-behavior:smooth;scroll-padding-top:88px;-webkit-text-size-adjust:100%}body{font:400 clamp(1rem,.96rem + .2vw,1.125rem)/1.55 var(--huruf-teks);overflow-x:clip}
img,svg,video{display:block;max-width:100%;height:auto}ul,ol{list-style:none;padding:0}a{color:inherit}button,input,select,textarea{font:inherit;color:inherit}button{background:none;border:0;cursor:pointer}:focus-visible{outline:2px solid currentColor;outline-offset:4px}
h1,h2,h3{font-family:var(--huruf-judul);font-weight:var(--tebal-judul);line-height:1.05;letter-spacing:var(--rapat);text-wrap:balance}h1{font-size:var(--h1)}h2{font-size:var(--h2)}h3{font-size:clamp(1.25rem,1.1rem + .6vw,1.65rem);line-height:1.18}p{max-width:62ch;text-wrap:pretty}.redup{color:var(--redup)}
.bagian{position:relative;padding:var(--sec) max(var(--gut),calc((100vw - var(--lebar))/2))}.kepala{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:20px 60px;align-items:end;margin-bottom:clamp(30px,4vw,64px)}.kepala>p{justify-self:end;max-width:38ch}
.nav{position:fixed;inset:0 0 auto;z-index:50;display:flex;align-items:center;gap:clamp(16px,2.2vw,34px);padding:14px max(var(--gut),calc((100vw - var(--lebar))/2));transition:translate .5s var(--out),background .3s,color .3s}.nav a:not(.btn){display:inline-flex;align-items:center;min-height:44px;text-decoration:none}.merek{margin-right:auto;font:600 1.2rem var(--huruf-judul);letter-spacing:-.03em;white-space:nowrap}.menu{display:flex;gap:clamp(14px,2vw,32px)}.nav.isi{background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(14px);color:var(--ink)}.nav.pergi:not(.buka){translate:0 -110%}.burger{display:none;width:44px;height:44px;position:relative}.burger::before,.burger::after{content:"";position:absolute;inset:50% 11px auto;height:1.5px;background:currentColor;transition:.35s var(--out)}.burger::before{translate:0 -4px}.burger::after{translate:0 4px}.buka .burger::before{translate:0;rotate:45deg}.buka .burger::after{translate:0;rotate:-45deg}
.btn{position:relative;display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 1.5em;border-radius:99px;background:var(--aksen);color:var(--aksen-teks);font-weight:550;line-height:1.1;text-decoration:none;white-space:nowrap;overflow:clip;isolation:isolate;transition:scale .25s,color .3s}.btn:active{scale:.97}.btn::before{content:"";position:absolute;z-index:-1;left:var(--mx,50%);top:var(--my,50%);width:260%;aspect-ratio:1;border-radius:50%;background:var(--isi-hover,var(--ink));translate:-50% -50%;scale:0;transition:scale .65s var(--out)}.tautan{display:inline-flex;align-items:center;min-height:44px;text-decoration:none;background:linear-gradient(currentColor,currentColor) 0 calc(50% + .78em)/100% 1px no-repeat;transition:background-size .5s var(--out)}
@media(hover:hover){.btn:hover{color:var(--teks-hover,var(--bg))}.btn:hover::before{scale:1}.tautan:hover{background-size:0 1px}.zoom img{transition:scale 1.1s var(--out)}.zoom:hover img{scale:1.06}}
.foto{position:relative;overflow:clip;border-radius:var(--r);background:var(--muka)}.foto>img{width:100%;height:100%;object-fit:cover}.latar{position:absolute;inset:0;z-index:-1;overflow:clip}.latar img{width:100%;height:100%;object-fit:cover}.kaca{background:color-mix(in srgb,var(--kaca,#10130f) 48%,transparent);backdrop-filter:blur(18px);box-shadow:inset 0 0 0 1px rgb(255 255 255/.18);color:#fff;border-radius:var(--r)}
.faq details{border-top:1px solid var(--garis)}.faq details:last-child{border-bottom:1px solid var(--garis)}.faq summary{display:flex;justify-content:space-between;align-items:center;gap:24px;min-height:64px;font-size:1.25rem;cursor:pointer;list-style:none}.faq summary::-webkit-details-marker{display:none}.faq summary::after{content:"+";font-size:1.6rem;font-weight:300;transition:rotate .4s var(--out)}.faq [open]>summary::after{rotate:45deg}.faq p{padding:0 40px 24px 0;color:var(--redup)}
.pil{display:flex;flex-wrap:wrap;gap:8px}.pil button{min-height:44px;padding:0 1.2em;border-radius:99px;background:var(--muka)}.pil [aria-pressed=true]{background:var(--aksen);color:var(--aksen-teks)}.rel{display:flex;gap:var(--celah);overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}.rel>*{flex:0 0 auto;scroll-snap-align:start}.wordmark{overflow:clip;white-space:nowrap;font:700 var(--fs,18vw)/.8 var(--huruf-judul);letter-spacing:-.045em;padding-top:.06em;height:.69em}.wordmark>span{display:inline-block;padding-right:.05em}
.tunggu{opacity:0}.k{display:inline-block;vertical-align:top;clip-path:inset(-.12em -.12em -.16em)}.k>span{display:inline-block}[data-gulir=terang] .t{opacity:calc(.2 + .8*var(--o,1))}
.gerak [data-gulir=paralaks]{overflow:clip}.gerak [data-gulir=paralaks]>img{scale:1.16;translate:0 calc((.5 - var(--p,.5))*-16%)}.gerak [data-gulir=besar]{clip-path:inset(calc((1 - var(--p,1))*9%) calc((1 - var(--p,1))*24%) round calc((1 - var(--p,1))*36px))}
.gerak :is([data-gulir=adegan],[data-gulir=tempel])>.tempel{position:sticky;top:0;height:100svh;overflow:clip}.gerak [data-gulir=tempel]{height:var(--panjang,260svh)}.gerak [data-gulir=adegan]{height:calc(var(--banyak,1)*105svh + 30svh)}.gerak [data-gulir=adegan]>.tempel>:not([data-tetap]){position:absolute;inset:0;visibility:hidden}.gerak [data-gulir=adegan]>.tempel>:is(.on,.lewat){visibility:visible}
.gerak [data-transisi=lingkaran]>.tempel>:not([data-tetap]){clip-path:circle(calc(var(--m,0)*120%) at var(--tx,50%) var(--ty,58%))}.gerak [data-transisi=tirai]>.tempel>:not([data-tetap]){clip-path:inset(calc((1 - var(--m,0))*100%) 0 0)}.gerak [data-transisi=miring]>.tempel>:not([data-tetap]){clip-path:polygon(0 calc(128% - var(--m,0)*128%),100% calc(100% - var(--m,0)*128%),100% 100%,0 100%)}
[data-gulir=adegan]>.tempel>:not([data-tetap]){position:relative;min-height:100svh;isolation:isolate}[data-tetap]{position:absolute;inset:0;z-index:2;pointer-events:none;display:grid;place-items:center}html:not(.gerak) [data-gulir=adegan]>.tempel{display:flex;flex-direction:column}html:not(.gerak) [data-tetap]{position:sticky;top:0;order:-1;flex:none;height:100svh;margin-bottom:-100svh}.rekam{animation:1s linear calc(var(--p,0)*-1s) both paused}
@media(max-width:900px){.burger{display:block}.js .menu{position:fixed;inset:0;z-index:-1;height:100dvh;background:var(--bg);color:var(--ink);flex-direction:column;justify-content:center;padding:90px var(--gut) 40px;clip-path:inset(0 0 100%);visibility:hidden;transition:clip-path .6s var(--io),visibility 0s .6s}.js .buka .menu{clip-path:inset(0);visibility:visible;transition-delay:0s}.js .menu a{font-size:2.1rem;min-height:58px}.kepala{grid-template-columns:minmax(0,1fr)}.kepala>p{justify-self:start}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}html{scroll-behavior:auto}}
}
/* ===== TOKEN: ganti sesuai tabel bidang ===== */
:root{--bg:#14301f;--ink:#f3f6ea;--redup:#b4c4b2;--garis:rgb(243 246 234/.2);--muka:#1e3f2a;--aksen:#f2b632;--aksen-teks:#14301f;--isi-hover:#f3f6ea;--teks-hover:#14301f;--huruf-judul:"Bricolage Grotesque",sans-serif;--tebal-judul:580;--r:10px}
/* ===== HALAMAN INI ===== */
.awal{min-height:100svh;display:flex;flex-direction:column;justify-content:flex-end;gap:36px;padding-bottom:clamp(24px,4vw,56px);isolation:isolate}.awal .latar::after,.jam .latar::after{content:"";position:absolute;inset:0;background:linear-gradient(rgb(10 24 15/.5),rgb(10 24 15/.25) 40%,rgb(10 24 15/.86))}.awal h1{max-width:12ch}.awal .baris{display:flex;flex-wrap:wrap;gap:20px 36px;align-items:center}
.cerita p{font:var(--tebal-judul) clamp(1.7rem,1.1rem + 2.7vw,3.7rem)/1.14 var(--huruf-judul);letter-spacing:var(--rapat);max-width:24ch}
.jam .teks{min-height:100svh;display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:20px 60px;align-items:end;align-content:end;padding-block:110px clamp(40px,6vw,90px)}.jam p{max-width:34ch}
.menu-malam{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:40px clamp(40px,6vw,110px)}.menu-malam .foto{aspect-ratio:3/4;position:sticky;top:96px}.menu-malam li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 24px;padding:20px 0;border-top:1px solid var(--garis)}.menu-malam li p{grid-column:1/-1}.menu-malam h3+span{font-variant-numeric:tabular-nums}
.tanya{background:#f3f6ea;color:#14301f;--redup:#47594b;--garis:rgb(20 48 31/.24)}.tanya>div{display:grid;grid-template-columns:.8fr 1.2fr;gap:40px clamp(40px,7vw,120px);align-items:start}
.meja{display:grid;grid-template-columns:1fr 1fr;gap:48px clamp(40px,7vw,120px);padding-bottom:clamp(40px,5vw,72px)}.meja form{display:grid;grid-template-columns:1fr 1fr;gap:24px 20px}.meja label{font-size:.95rem;color:var(--redup)}.meja :is(input,select){display:block;width:100%;min-height:50px;background:none;border:0;border-bottom:1px solid var(--garis);color:var(--ink);color-scheme:dark}.meja option{color:#111;background:#fff}.meja :is(.penuh,.btn){grid-column:1/-1;justify-self:start}.meja .penuh{width:100%}
.kaki{display:flex;flex-wrap:wrap;gap:12px 48px;padding:24px 0 36px;border-top:1px solid var(--garis)}.tutup{padding-block:0;overflow:clip}
@media(max-width:800px){.jam .teks,.menu-malam,.tanya>div,.meja{grid-template-columns:minmax(0,1fr)}.menu-malam .foto{position:relative;top:0;aspect-ratio:4/3}}
</style>
</head>
<body>
<header class="nav"><a class="merek" href="#atas">Dapur Sekar</a><nav class="menu" aria-label="Utama"><a href="#jam">Jam demi jam</a><a href="#menu">Menu</a><a href="#tanya">Tanya jawab</a></nav><a class="btn" href="#meja">Pesan meja</a><button class="burger" aria-label="Buka menu" aria-expanded="false"></button></header>
<main id="atas">
<section class="bagian awal"><div class="latar"><img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1900&q=75&auto=format" alt="Daging dan sayur di atas panggangan arang"></div>
  <h1 data-a="baris">Tutup saat arangnya habis</h1>
  <div class="baris"><a class="btn" href="#meja">Pesan meja malam ini</a><p>Buka pukul 17.00 di Laweyan, Solo. Biasanya arang bertahan sampai 22.30.</p></div></section>

<section class="bagian cerita"><p data-gulir="terang">Kami membakar dengan kayu asam karena baranya rendah dan lama. Ayam matang 50 menit, dan kulitnya tidak pahit.</p></section>

<section id="jam" class="jam" data-gulir="adegan" data-transisi="lingkaran"><div class="tempel">
  <article><div class="latar"><img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1900&q=75&auto=format" alt="Ruang makan kosong dengan kursi kayu sebelum buka"></div><div class="teks bagian"><h2>Pukul tiga, kursi diturunkan</h2><p>Sayur dari Pasar Kleco datang lewat pintu samping. Sambal diulek terakhir, sesudah meja dilap.</p></div></article>
  <article><div class="latar"><img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1900&q=75&auto=format" alt="Meja restoran yang sudah ditata"></div><div class="teks bagian"><h2>Pukul tujuh, 34 kursi penuh</h2><p>Tanpa pesan meja, tunggu sekitar 25 menit. Ada wedang uwuh selama menunggu.</p></div></article>
  <article><div class="latar"><img src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=1900&q=75&auto=format" alt="Orang makan bersama di satu meja"></div><div class="teks bagian"><h2>Pukul sepuluh, sisa arang</h2><p>Menu tinggal pisang bakar dan kopi. Ini jam kesukaan tetangga.</p></div></article>
</div></section>

<section id="menu" class="bagian"><div class="kepala"><h2>Menu malam ini</h2><p class="redup">Ditulis ulang setiap sore sesuai isi pasar.</p></div>
  <div class="menu-malam"><div class="foto zoom" data-a="tirai"><img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1000&q=75&auto=format" alt="Piring berisi daging panggang dan sayuran"></div>
  <ul><li><h3>Ayam bakar kayu asam</h3><span>Rp48.000</span><p class="redup">Separuh ekor, dibakar 50 menit</p></li><li><h3>Iga bakar sambal kecap</h3><span>Rp76.000</span><p class="redup">Direbus tiga jam sebelum naik bara</p></li><li><h3>Terong bakar</h3><span>Rp22.000</span><p class="redup">Kulit hangus dikupas di meja</p></li><li><h3>Nasi liwet</h3><span>Rp12.000</span><p class="redup">Santan perasan pertama</p></li><li><h3>Pisang bakar gula jawa</h3><span>Rp18.000</span><p class="redup">Pisang raja, dua buah</p></li></ul></div></section>

<section id="tanya" class="bagian tanya"><div><h2>Yang sering ditanya lewat telepon</h2><div class="faq"><details open><summary>Bisa bawa rombongan?</summary><p>Bisa sampai 20 orang dari Senin sampai Kamis. Kabari dua hari sebelumnya.</p></details><details><summary>Parkirnya di mana?</summary><p>Halaman masjid seberang jalan, muat sembilan mobil.</p></details><details><summary>Ada yang tanpa cabai?</summary><p>Semua sambal dipisah. Ayam dan iga tidak pedas.</p></details></div></div></section>

<section id="meja" class="bagian meja"><div><h2>Sebut jamnya, meja kami tahan 15 menit</h2><p class="redup" style="margin-top:20px">Pesan terkirim lewat WhatsApp dan dibalas sebelum pukul 16.00.</p></div>
  <form data-wa="6281234567890" data-pembuka="Halo Dapur Sekar, saya mau pesan meja."><label class="penuh">Nama<input name="nama" autocomplete="name" required></label><label>Tanggal<input type="date" name="tanggal" required></label><label>Jam<select name="jam"><option>17.00</option><option>18.30</option><option>20.00</option></select></label><button class="btn">Pesan meja</button></form></section>
</main>
<footer class="bagian tutup"><div class="kaki redup"><span>Jl. Contoh 12, Laweyan, Solo</span><span>Selasa sampai Minggu, 17.00 sampai arang habis</span></div><div class="wordmark" aria-hidden="true"><span>Dapur Sekar</span></div></footer>
<script>
/* ===== MESIN: salin apa adanya ===== */
(()=>{const d=document,R=d.documentElement,$=(s,e=d)=>[...e.querySelectorAll(s)],C=v=>Math.min(1,Math.max(0,v)),diam=matchMedia('(prefers-reduced-motion:reduce)').matches,OUT='cubic-bezier(.16,1,.3,1)',IO='cubic-bezier(.65,0,.35,1)';R.classList.add('js');
const nav=d.querySelector('.nav'),B=d.querySelector('.burger'),buka=v=>{nav.classList.toggle('buka',v);B.setAttribute('aria-expanded',v)};if(B){B.onclick=()=>buka(!nav.classList.contains('buka'));nav.addEventListener('click',e=>e.target.closest('.menu a')&&buka(false))}
$('[data-pilih]').forEach(g=>{const w=g.dataset.pilih&&d.querySelector(g.dataset.pilih),b=$('button',g),pilih=x=>{b.forEach(y=>y.setAttribute('aria-pressed',y===x));(x.dataset.var||'').split(';').forEach(s=>{const[k,v]=s.split(':');v&&(g.closest('section')||R).style.setProperty(k.trim(),v.trim())});w&&$('[data-nilai]',w).forEach(y=>y.hidden=y.dataset.nilai!==x.dataset.nilai);g.dispatchEvent(new CustomEvent('pilih',{detail:x.dataset.nilai,bubbles:true}))};b.forEach(x=>x.addEventListener('click',()=>pilih(x)));b[0]&&pilih(b.find(x=>x.getAttribute('aria-pressed')==='true')||b[0])});
$('form[data-wa]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();open(`https://wa.me/${f.dataset.wa}?text=${encodeURIComponent([f.dataset.pembuka,...[...f.elements].filter(x=>x.name&&x.value.trim()).map(x=>`${x.labels?.[0]?.innerText||x.name}: ${x.value}`)].filter(Boolean).join('\n'))}`,'_blank','noopener')}));
const pas=()=>$('.wordmark').forEach(w=>{w.style.setProperty('--fs','100px');w.style.setProperty('--fs',100*w.clientWidth/w.firstElementChild.offsetWidth+'px')});pas();d.fonts?.ready.then(pas);addEventListener('resize',pas);
addEventListener('pointermove',e=>{const b=e.target.closest?.('.btn');if(b){const r=b.getBoundingClientRect();b.style.setProperty('--mx',e.clientX-r.left+'px');b.style.setProperty('--my',e.clientY-r.top+'px')}},{passive:true});
const pecah=(el,buat)=>{const h=[],w=d.createTreeWalker(el,4),n=[];while(w.nextNode())n.push(w.currentNode);n.forEach(t=>{const f=d.createDocumentFragment();t.data.split(/(\s+)/).forEach(k=>{if(!k.trim())return f.append(k&&' ');const s=buat(k);h.push(s);f.append(s)});t.replaceWith(f)});return h},span=(c,i)=>{const s=d.createElement('span');c&&(s.className=c);s.append(i);return s};
const main=el=>{if(el.sudah)return;el.sudah=1;const j=el.dataset.a,delay=(+el.dataset.d||0)*1e3,A=(e,k,duration,easing,x=0)=>e.animate(k,{duration,easing,delay:delay+x,fill:'backwards'});if(j==='baris'){const k=pecah(el,t=>span('k',span('',t)));let n=-1,y=null;k.forEach(s=>{const o=s.offsetTop;if(y===null||Math.abs(o-y)>s.offsetHeight*.5){n++;y=o}A(s.firstChild,[{transform:'translateY(112%)'},{transform:'none'}],1200,OUT,n*95)})}else if(j==='tirai'){A(el,[{clipPath:'inset(100% 0 0)'},{clipPath:'inset(0)'}],1150,IO);const g=el.querySelector('img');g&&A(g,[{transform:'scale(1.22)'},{transform:'none'}],1600,OUT)}else A(el,[{opacity:0,transform:'translateY(24px)',filter:'blur(10px)'},{opacity:1,transform:'none',filter:'blur(0)'}],850,OUT);el.classList.remove('tunggu')};
const isi=$('[data-a]'),lihat=e=>{const r=e.getBoundingClientRect();return r.top<innerHeight*.96&&r.bottom>0},io=new IntersectionObserver(m=>m.forEach(x=>{if(x.isIntersecting){io.unobserve(x.target);main(x.target)}}),{rootMargin:'0px 0px -9%'});
const G=$('[data-gulir]').map(el=>({el,j:el.dataset.gulir,a:[...(el.querySelector('.tempel')?.children||[])].filter(x=>!('tetap'in x.dataset))}));G.forEach(g=>{if(g.j==='terang'&&!diam)g.k=pecah(g.el,t=>span('t',t));g.el.style.setProperty('--banyak',g.a.length)});
const hitung=()=>{const h=innerHeight;G.forEach(g=>{const r=g.el.getBoundingClientRect(),n=g.a.length,set=v=>g.el.style.setProperty('--p',C(v).toFixed(4));if(g.j==='terang'&&g.k){const p=C((h*.86-r.top)/(h*.42+r.height))*(g.k.length+6);g.k.forEach((s,i)=>s.style.setProperty('--o',C((p-i)/6)))}else if(g.j==='besar')set((h-r.top)/(h*.86));else if(g.j==='tempel'||g.j==='adegan'){set(-r.top/(r.height-h));if(g.j==='adegan'){const q=C(-r.top/(r.height-h))*(n-.55);let k=0;const M=g.a.map((a,i)=>{const m=i?C((q-i+.62)/.62):1,e=m*m*(3-2*m);a.style.setProperty('--m',e);if(e>.5)k=i;return e});g.a.forEach((a,i)=>{a.classList.toggle('on',i===k);a.classList.toggle('lewat',i!==k&&(i>k?M[i]>0:i>=k-1));a.inert=i!==k})}}else set((h-r.top)/(h+r.height))})};
let y0=0,raf=0;const segar=()=>{raf||=requestAnimationFrame(()=>{raf=0;const y=scrollY;if(nav){nav.classList.toggle('isi',y>30);if(Math.abs(y-y0)>8)nav.classList.toggle('pergi',y>y0&&y>120)}y0=y;R.classList.contains('gerak')&&hitung()})},mulai=()=>{if(diam||R.classList.contains('gerak'))return;R.classList.add('gerak');hitung();isi.forEach(e=>{if(e.sudah||lihat(e))return;e.classList.add('tunggu');io.observe(e)})};
addEventListener('scroll',()=>{mulai();segar()},{passive:true});addEventListener('resize',segar);['pointerdown','touchstart','wheel','keydown'].forEach(e=>addEventListener(e,mulai,{once:true,passive:true}));if(!diam)(d.fonts?.ready||Promise.resolve()).then(()=>isi.filter(lihat).forEach(main));segar()})();
</script>
</body>
</html>
```

## 5. Potongan pengganti

**Pembuka B**, judul di kiri dan foto tegak menyentuh tepi bawah:

```html
<style>.awal-b{min-height:100svh;display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,.75fr);gap:clamp(28px,5vw,90px);padding-block:120px 0;align-items:end}.awal-b>div:first-child{padding-bottom:clamp(36px,6vw,96px);display:grid;gap:30px;justify-items:start}.awal-b .foto{height:min(78svh,820px);border-radius:var(--r) var(--r) 0 0}@media(max-width:800px){.awal-b{grid-template-columns:minmax(0,1fr)}.awal-b .foto{height:52svh}}</style>
<section class="bagian awal-b"><div><h1 data-a="baris">Gigi dicabut <span class="redup">hanya kalau tidak bisa diselamatkan</span></h1><a class="btn" href="#pesan">Lihat jadwal minggu ini</a></div><div class="foto" data-a="tirai"><img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1000&q=75&auto=format" alt="Dokter gigi menjelaskan hasil rontgen"></div></section>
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

**Bento**, satu kotak dua kali lebih besar dan berfoto:

```html
<style>.bento{display:grid;grid-template-columns:1.35fr 1fr 1fr;grid-auto-rows:minmax(230px,auto);gap:var(--celah)}.bento>*{border-radius:var(--r);background:var(--muka);padding:clamp(20px,2vw,32px);display:flex;flex-direction:column;justify-content:space-between;gap:28px;isolation:isolate;position:relative;overflow:clip}.bento .utama{grid-row:span 2;color:#fff;justify-content:flex-end}.bento .lebar{grid-column:span 2}.bento .latar::after{content:"";position:absolute;inset:0;background:linear-gradient(#0000 40%,rgb(0 0 0/.72))}@media(max-width:800px){.bento{grid-template-columns:minmax(0,1fr);grid-auto-rows:auto}.bento .lebar{grid-column:auto}.bento .utama{min-height:440px}}</style>
<section class="bagian"><div class="kepala"><h2>Yang dikerjakan di tempat</h2></div><div class="bento"><article class="utama"><div class="latar"><img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1100&q=75&auto=format" alt="Ruang perawatan gigi"></div><h3>Rontgen langsung di kursi</h3></article><article><h3>Tambal</h3><p class="redup">Mulai Rp250.000</p></article><article><h3>Bersihkan karang</h3><p class="redup">Rp300.000, 40 menit</p></article><article class="lebar"><h3>Anak ditemani orang tua</h3><p class="redup">Kursi kedua ada di samping kursi periksa.</p></article></div></section>
```

## 6. Cocokkan sebelum mengirim

- Judul utama hanya benar untuk usaha ini: satu fakta dari brief ditambah akibatnya bagi pembeli.
- Semua kalimat, harga, alamat, `<title>`, dan nama milik contoh sudah diganti.
- Dua bagian berurutan berbeda kolom, letak judul, atau fotonya. Satu bagian berganti warna penuh.
- Semua tombol utama berbunyi sama dan menuju tempat yang sama.
- Teks di atas foto punya lapisan gradasi di belakangnya.
- Testimoni, logo klien, dan angka prestasi hanya ada bila saya memberikannya.
- Foto memakai kode dari bagian 7 atau foto saya. Nama berkas foto saya ditulis apa adanya, misalnya `src="toko.jpg"`; `bengkel.html` yang akan memasukkannya.

## 7. Kode foto

`https://images.unsplash.com/photo-KODE?w=1600&q=75&auto=format`. Semuanya foto contoh yang harus diganti. Orang di foto adalah model, jadi tidak diberi nama atau kutipan.

**Kopi dan kafe.** tiga latte `1495474472287-4d71bcdd2085`, latte dan tanaman `1509042239860-f550ce710b93`, biji kopi `1447933601403-0c6688de566e`, alat espresso `1497935586351-b67a49e012bf`, kafe kayu `1521017432531-fbd92d768814`
**Roti dan kue.** roti `1509440159596-0249088772ff`, croissant `1555507036-ab1f4038808a`, kue cokelat `1578985545062-69928b1d9587`, kue lapis `1571115177098-24ec42ed204d`, donat `1551024601-bec78aea704b`
**Restoran.** ruang restoran `1517248135467-4c7edcad34c4`, piring fine dining `1414235077428-338989a2e8c0`, piring daging `1504674900247-0877df9cc836`, pizza `1565299624946-b28f40a0ae38`, nasi goreng `1512058564366-18510be2db19`
**Hotel dan vila.** vila berkolam `1600596542815-ffad4c1539a9`, vila berkolam `1512917774080-9991f1c4c750`, vila berkolam `1613490493576-7fde63acd811`, kolam dan kayu `1566073771259-6a8506099945`, resort tropis `1520250497591-112f2f40a3f4`
**Wisata Indonesia.** Ulun Danu Bali (tegak) `1537996194471-e657df975ab4`, Tanah Lot senja `1518548419970-58e3b4079ab2`, sawah Tegalalang `1555400038-63f5ba517a47`, Ulun Danu siang `1544644181-1484b3fdfc62`, Bundaran HI Jakarta `1555899434-94d1368aa7af`
**Alam.** pegunungan bersalju `1506905925346-21bda4d32df4`, danau pegunungan Italia `1501785888041-af3ef285b470`, bukit hijau Skotlandia `1470071459604-3b5ec3a7fe05`, hutan bercahaya `1441974231531-c6227db76b6e`, jembatan di hutan `1447752875215-b2761acb3c5d`
**Properti dan interior.** rumah modern senja `1600585154340-be6161a56a0c`, ruang tamu `1600607687939-ce8a6c25118c`, rumah kayu `1600566753190-17f0baa2a6c3`, rumah modern `1600585154526-990dced4db0d`, rumah modern `1600047509807-ba8f99d2cdde`
**Arsitek dan konstruksi.** gedung kuning `1565043589221-1a6fd9ae45c7`, gambar kerja `1503387762-592deb58ef4e`, konstruksi `1541888946425-d81bb19240f5`, pekerja konstruksi `1504307651254-35680f356dfd`, gedung `1582407947304-fd86f028f716`
**Klinik dan kesehatan.** dokter `1582750433449-648ed127bb54`, dokter `1559839734-2b71ea197ec2`, dokter `1612349317150-e413f6a5b16d`, resepsionis klinik `1519494026892-80bbd2d6fd0d`, dokter dan ponsel `1576091160399-112ba8d25d1d`
**Spa dan kecantikan.** spa `1540555700478-4be289fbecef`, pijat `1544161515-4ab6ce6db874`, perawatan wajah `1570172619644-dfd03ed5d881`, perawatan wajah `1512290923902-8a9f81dc236c`, perawatan wajah `1596755389378-c31d21fd1273`
**Hukum, kantor, konsultan.** patung keadilan `1589829545856-d10d557cf95f`, perpustakaan hukum `1505664194779-8beaceb93744`, kantor `1497366216548-37526070297c`
**Sekolah dan buku.** siswa di perpustakaan `1427504494785-3a9ca7044f45`, apel dan buku `1503676260728-1c00da094a0b`, kelas `1509062522246-3755977927d7`, kelas `1580582932707-520aed937b7b`, buku `1456513080510-7bf3a84b82f8`
**Pabrik, teknik, energi.** mengelas `1504328345606-18bbc8c9d7d1`, teknisi pabrik `1581091226825-a6a2a5aee158`, teknisi mesin `1581092160607-ee22621dd758`
**Gym dan olahraga.** rak dumbel `1534438327276-14e5300c3a48`, latihan perut `1571019613454-1cb2f99b2d8b`, mengangkat barbel `1517836357463-d25dfeac3438`, dumbel `1583454110551-21f2fa2afe61`, binaragawan `1581009146145-b5ef050c2e1e`
**Barbershop.** cukur jenggot `1503951914875-452162b0f3f1`, ruang barbershop `1585747860715-2ba37e788b70`, barber bekerja `1605497788044-5a32c7078486`
**Fashion.** berbelanja `1483985988355-763728e1935b`, celana kuning `1515886657613-9f3515b0c78f`, rak baju `1490481651871-ab68de25d43d`, mantel biru di Milan `1539109136881-3be0616acf4b`, latar kuning `1469334031218-e382a71b716b`
**Produk dan gawai.** jam putih `1523275335684-37898b6baf30`, headphone kuning `1505740420928-5e560c06d30e`, headphone `1583394838336-acd977736f90`, headphone `1546435770-a3e426bf472b`, headphone `1484704849700-f032a568e944`
**Aplikasi dan kerja.** dasbor di layar `1460925895917-afdab827c52f`, dasbor di layar `1551288049-bebda4e38f71`, bekerja di laptop `1519389950473-47ba0277781c`, bekerja di laptop `1531482615713-2afd69097998`, bekerja di laptop `1516321318423-f06f85e504b3`
**Kerajinan dan keramik.** vas gelap `1565193566173-7a0ee3dbe261`, tangan dan gerabah `1493106641515-6b5631de4bb9`, piring keramik `1578749556568-bc2c40e68b61`, gelas keramik `1610701596007-11502861dcfa`, botol dan cangkir tanah `1525974160448-038dacadcc71`
**Pernikahan dan acara.** pengantin `1519741497674-611481863552`, meja pesta `1511795409834-ef04bbd61622`, cincin `1465495976277-4387d4b0b4c6`, konser `1492684223066-81342ee5ff30`, konser `1470229722913-7c0e2dbbafd3`
**Hewan dan tanaman.** anjing beagle `1543466835-00a7907e9de1`, kucing `1514888286974-6c03e2ca1dba`, anjing `1587300003388-59208cc962cb`, tanah dan sekop `1416879595882-3373a0480b5b`, sukulen `1485955900006-10f4d324d411`
**Potret orang.** potret `1507003211169-0a1dd7228f2d`, potret `1494790108377-be9c29b29330`, potret `1500648767791-00dcc994a43e`, potret `1534528741775-53994a69daeb`, perempuan berpakaian kerja `1573496359142-b8d87734a5a2`
