Ini panduan kerja yang harus kamu ikuti setiap kali saya minta web. Baca seluruhnya, lalu kerjakan permintaan saya di chat.
Berkas `references/3d.md` dan `references/riset-situs.md` yang disebut di bawah sudah ikut di dokumen ini (Lampiran A dan B). Mesin 3D (`mesin3d.js`, `mesin3d.css`) ada di komputer saya: impor saja, jangan ditulis ulang.

# UI/UX Web

Tujuan: user cukup menulis satu kalimat ("bikin web kedai kopi") lalu menerima web utuh yang siap pakai. Semua keputusan desain diambil di sini, bukan dilempar balik ke user.

## 1. Alur kerja

1. **Baca konteks dulu.** Ambil nama, bidang, dan materi dari chat, file, atau memori. Kalau ada repo, ikuti stack repo itu.
2. **Tanya hanya kalau subjeknya tidak diketahui** (web untuk apa atau siapa). Satu pertanyaan, sekali saja. Hal lain diputuskan sendiri.
3. **Tentukan jalur.** Web biasa: pakai arah A-F di bagian 2. Web 3D (user menyebut 3D, WebGL, Awwwards, imersif, "kayak web studio", atau menunjuk produk yang ingin tampil nyata): pakai arah G, lalu **baca `references/3d.md` sebelum menulis kode**. Jangan memakai 3D bila tidak diminta dan subjeknya tidak punya benda.
4. **Pilih satu arah** dari bagian 2, plus **satu momen khas** dari bagian 5. Satu saja, supaya halaman punya fokus dan tetap ringan.
5. **Tulis rencana 3 baris** ke user: arah + alasan, palet + font, momen khas. Langsung lanjut membangun tanpa menunggu persetujuan.
6. **Bangun halaman utuh** dari nav sampai footer, desktop dan HP sekaligus.
7. **Periksa** dengan daftar bagian 7, perbaiki, baru kirim.
8. **Tutup dengan daftar isi yang masih contoh** (harga, kontak, foto, testimoni) supaya user tahu apa yang harus diganti.

Default kalau user tidak menyebut:

| Hal | Default |
|---|---|
| Format | Satu file HTML mandiri, CSS dan JS di dalamnya |
| Bahasa isi | Bahasa yang dipakai user |
| Halaman | Satu landing page, 6-8 section |
| Tema | Satu tema yang cocok dengan subjek; dark/light toggle hanya bila diminta |
| Aksi utama | Satu CTA yang sama di nav, hero, dan penutup (WhatsApp untuk usaha lokal Indonesia) |
| Gambar | Milik user. Kalau tidak ada: SVG, canvas, atau bidang warna. Jangan menaut gambar dari situs lain, sering gagal dimuat |

Skill ini berjalan di AI mana pun. Sesuaikan dengan alat yang ada:

- **Bisa menulis berkas** (Claude Code, Antigravity, Codex, Cursor): buat berkasnya, salin mesin dari `assets/`, buka di browser, ambil gambar layar, perbaiki, baru serahkan.
- **Hanya chat** (ChatGPT, Claude, Gemini tanpa alat): kirim satu `index.html` utuh. Untuk 3D, tulis hanya `index.html` yang mengimpor `./mesin3d.js` dan minta user menaruhnya sefolder dengan `mesin3d.js` dan `mesin3d.css` dari skill ini. Jangan mengetik ulang mesin, dan jangan memotong kode dengan "sisanya sama".
- Tidak bisa membuka browser: telusuri daftar bagian 7 lewat kode, lalu katakan jujur bahwa hasilnya belum dilihat di layar.

Jangan mengarang testimoni, angka prestasi, logo klien, atau penghargaan. Pakai contoh yang jelas ditandai, atau ganti section-nya.

## 2. Tujuh arah desain

Diambil dari enam web referensi pilihan user. Ambil **polanya**, bukan identitasnya: logo, teks, foto, ilustrasi, dan susunan persis milik mereka tidak disalin. Palet di bawah adalah titik awal. Geser warnanya ke dunia subjek (kopi, laut, sekolah), kecuali user minta gaya web itu apa adanya.

| Arah | Cocok untuk | Palet awal | Font (Google Fonts) | Ciri layout |
|---|---|---|---|---|
| **A. Gradasi Tepercaya** (identia) | B2B, fintech, data, kesehatan | `#F1EEEE` `#000` `#9F9494` + gradasi oranye-amber | Instrument Sans 500 + Geist Mono | Hero = kartu besar radius 16px berisi foto + gradasi; judul dua nada; halaman berubah terang, gelap, terang |
| **B. Grid Tegas** (pixelforce) | Agensi, jasa, UMKM, sekolah, kursus | `#FEFDFC` `#0A0A0A` `#404040` + satu neon `#EBF97B` | Anybody 800 (lebar) + Inter | Hero dua kolom: judul kiri, tumpukan kartu produk kanan; garis grid tipis; baris 4 angka bukti; section split judul-kiri isi-kanan |
| **C. Ceria Elastis** (babsvakwerkhuis) | Anak, pendidikan, komunitas, makanan, event | `#FBE4EC` `#B9342D` `#FFD23F` `#1E1A19` | Bricolage Grotesque 800 + 400 | Judul tengah, 3 kartu dikipas; garis tepi 2px + bayangan keras; section bersudut bulat saling menyelip; stiker bundar berputar |
| **D. Swiss Eksperimental** (faustomelchiorre) | Portfolio, kreatif, studio, musik | `#F2F1ED` `#171717` + `#D0FF00` `#7050FF` `#FF5428` | Geist 500 + Geist Mono | Banyak ruang kosong; bentuk geometri besar terpotong tepi layar; gelombang halftone; karya selang-seling kiri-kanan dengan metadata mono; footer gelap + pita teks besar |
| **E. Produk Gelap** (copyhaste) | Aplikasi, SaaS, tool, game | `oklch(.145 .003 106)` `oklch(.195 .004 106)` `oklch(.984 .003 106)` | Inter Tight 700 + Inter + JetBrains Mono | Judul pendek di tengah, UI produk asli langsung di bawahnya; tiap fitur = judul + 1 kalimat + demo besar di atas gradasi bertitik; wordmark garis di footer |
| **F. Studio Premium** (pechschwarz) | Brand, arsitektur, hotel, properti, korporat | `#FAFAFA` `#000` `#808080` + titik hijau `#4ADE80` | Hanken Grotesk 500 saja | Hero layar penuh berisi karya; nav pil gelap; grid proyek 2 kolom; paruh bawah halaman hitam; wordmark raksasa selebar layar di footer |
| **G. Panggung 3D** (palmo, buttermax, EuroSAT Studio) | Produk fisik, minuman, kosmetik, gawai, mainan, peluncuran, cerita data | Satu warna pekat per bagian, diambil dari produknya | Satu font display berkarakter + satu font teks tenang | Satu benda 3D menemani seluruh halaman; teks dan benda bertukar sisi; latar berganti lewat transisi; detail di `references/3d.md` |

Kalau subjek cocok dengan dua arah, pilih yang paling jarang dipakai pesaing subjek itu. Mencampur: satu arah untuk layout dan font, boleh meminjam **satu** efek dari arah lain.

### Catatan teknis referensi (diamati Des 2026)

| Web | Stack | Gerak |
|---|---|---|
| identia.com | Webflow, GSAP 3.15 (ScrollTrigger, SplitText, Flip), Lenis lerp .1, Lottie | Judul naik per baris 1.25s, jeda .09, `power4.out`; kartu 1.4s jeda .16; kartu menyala dari `blur(8px) brightness(1.9)`; dropdown berubah bentuk `expo.out` .5s; nav sembunyi .5s; pindah halaman fade lewat View Transitions |
| pixelforce.com | Tailwind, CSS native, JS vanilla ±36 KB, tanpa library animasi | Skala waktu 100/200/400ms; reveal geser 24px; garis stabilo digambar; coverflow dan garis nav digerakkan `animation-timeline` |
| babsvakwerkhuis.nl | WordPress tema custom (Vite), Tailwind 4, GSAP (ScrollTrigger, SplitText), Lenis | `elastic.out(1,.5)` di mana-mana; masuk dari `yPercent 60` miring ±8°; huruf judul memantul satu per satu; pindah halaman = lingkaran membuka dari titik klik .7s, halaman lama menggelap |
| faustomelchiorre.com | JS vanilla satu bundle, Three.js, GSAP, Lenis, Geist | Bentuk dan piksel berpindah posisi antar halaman 1.7s; titik halftone jarak 10-12px, radius maks ±2.9; dorongan kursor; DPR dibatasi 1.5; toggle tema dan suara |
| copyhaste.app | SvelteKit prerender, Tailwind 4, Unicorn Studio (WebGL) | Reveal `translateY(24px) blur(10px)` ke 0, .8s `cubic-bezier(.16,1,.3,1)`; nav kaca radius 36px dengan spring `linear()`; video demo berulang |
| pechschwarz.com | Astro 6 + React islands, Tailwind, GSAP + ScrollTrigger, Lenis | Easing utama `cubic-bezier(.24,.43,.15,.97)`; fade-up 20px .75s; mask `clip-path` .8s; hero menyusut ke inset .75rem dalam 2s; kursor berlabel |

**Kelemahan mereka yang jangan ditiru:** isi baru muncul setelah pembuka beberapa detik (C), section kosong saat digulir cepat karena reveal terlambat (B), logo tanpa latar menabrak teks (F), kontrol nav menimpa ilustrasi (D), banner cookie menutupi CTA (A, D).

### Arah G singkat

1. Tulis satu kalimat cerita dari subjeknya: "halaman ini perjalanan dari ___ ke ___" (EuroSAT: dari orbit ke permukaan). Tidak ketemu kalimatnya berarti 3D-nya hanya hiasan; pakai arah lain.
2. Pilih satu benda utama dan 4-6 pose. Mulai dari `assets/contoh-3d.html`, bukan dari nol, tetapi ganti benda, palet, huruf, susunan, dan jenis transisinya.
3. Satu jenis transisi, satu perilaku kursor.
4. Momen khas bagian 5 tidak dipakai lagi: bendanya sudah menjadi momen khas.

`references/riset-situs.md` berisi teknologi dan ukuran sembilan situs 3D rujukan. Baca bila user menyebut salah satunya atau bertanya cara membuatnya.

## 3. Aturan yang berlaku di semua arah

**Tipografi.** Judul hero 2-7 kata, line-height 1-1.08, letter-spacing -.02 sampai -.045em. Maksimal dua keluarga font. Body 16-18px, line-height 1.5-1.6, lebar maks 65 karakter. Judul dua nada (kalimat pertama warna utama, kalimat kedua redup) berlaku untuk h2 di arah A.

**Irama halaman.** Jangan pakai bentuk section yang sama dua kali berturut-turut. Urutan yang terbukti: hero, bukti singkat, masalah atau sudut pandang, penawaran inti (terbesar), cara kerja, karya atau menu, FAQ, penutup + footer. Minimal satu section mengganti warna latar penuh.

**Warna.** Satu dominan, satu pendukung, satu aksen. Aksen hanya untuk CTA dan momen khas. Teks normal kontras minimal 4.5:1; putih di atas oranye atau kuning hampir selalu gagal, pakai teks gelap.

**Gerak.** Satu momen besar, sisanya tenang. Elemen masuk .75-1.25s, respons klik .1-.2s, keluar lebih cepat dari masuk. Hanya animasikan `transform`, `opacity`, `clip-path`, `filter`. Elemen yang jadi LCP (judul hero) tampil dalam 1 detik.

**Tulisan.** Kalimat pendek, konkret, dari sudut pandang pengunjung. Tombol menyebut hasil ("Pesan meja", bukan "Kirim"). Tanpa jargon "solusi inovatif terdepan".

**Hindari tampilan template:** grid 3 kartu ikon yang identik, gradasi ungu-biru, emoji sebagai ikon, label kapital kecil di atas setiap judul, nomor 01/02/03 yang bukan urutan, semua sudut dan bayangan sama, fade-up di setiap elemen.

## 4. Fondasi (salin ke setiap proyek)

```html
<meta name="viewport" content="width=device-width,initial-scale=1">
<script>document.documentElement.classList.add('js');setTimeout(()=>self.gsap||document.documentElement.classList.remove('js'),2500)</script>
<!-- font: ganti nama sesuai arah; Anybody lebar = family=Anybody:wdth,wght@50..150,400..900 + font-stretch:125% -->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400..700&family=Geist+Mono:wght@400..600&display=swap">
<!-- sebelum </body>, versi dikunci -->
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/SplitText.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.3.26/dist/lenis.min.js"></script>
```

```css
:root{--out:cubic-bezier(.16,1,.3,1);--io:cubic-bezier(.65,0,.35,1);--pegas:cubic-bezier(.34,1.56,.64,1);
--gut:clamp(16px,3.2vw,40px);--sec:clamp(72px,10vw,150px);--r:clamp(28px,5vw,64px);
--h1:clamp(2.6rem,7vw,5.6rem);--h2:clamp(1.9rem,3.8vw,3.3rem)}
*{box-sizing:border-box;margin:0}
html{scroll-padding-top:90px;-webkit-text-size-adjust:100%}
body{overflow-x:clip;font-size:clamp(1rem,.95rem + .2vw,1.1rem);line-height:1.55}
img,video,svg,canvas{display:block;max-width:100%}
h1,h2,h3{text-wrap:balance;line-height:1.05}p{text-wrap:pretty;max-width:65ch}
:focus-visible{outline:3px solid currentColor;outline-offset:3px}
.js [data-a]:not(.siap){visibility:hidden}
.baris-mask{padding-block:.14em;margin-block:-.14em}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
```

Mesin gerak. Pasang lewat atribut, tidak perlu menulis GSAP per elemen:

- `data-a="lines"` judul naik per baris (A, F); `"chars"` huruf memantul (C); `"blur"` (E); `"pop"` kartu elastis (C); `"mask"` gambar tersingkap (F); `"fade"` umum
- `data-grup` pada induk: anak-anaknya masuk bergantian. `data-d="0.2"` jeda
- `data-in` menambah kelas `.in` saat terlihat, untuk animasi CSS

```js
{const root=document.documentElement,ada=self.gsap&&self.ScrollTrigger;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.3});
document.querySelectorAll('[data-in]').forEach(e=>io.observe(e));
if(calm||!ada)root.classList.remove('js');
else{
gsap.registerPlugin(ScrollTrigger,...(self.SplitText?[SplitText]:[]));
if(self.Lenis&&matchMedia('(pointer:fine)').matches){const l=self.lenis=new Lenis({lerp:.1,anchors:true});
l.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>l.raf(t*1e3));gsap.ticker.lagSmoothing(0)}
const G={fade:{autoAlpha:0,y:24,duration:.8,ease:'power3.out'},
blur:{autoAlpha:0,y:24,filter:'blur(10px)',duration:.8,ease:'expo.out'},
pop:{autoAlpha:0,yPercent:50,rotation:i=>i%2?8:-8,duration:1.1,ease:'elastic.out(1,.65)'},
mask:{clipPath:'inset(0% 0% 100% 0%)',duration:1.1,ease:'power4.inOut'}};
document.fonts.ready.then(()=>{document.querySelectorAll('[data-a]').forEach(el=>{
const a=el.dataset.a,isi=el.hasAttribute('data-grup')?[...el.children]:[el];
const u={delay:+el.dataset.d||0,scrollTrigger:{trigger:el,start:'top 92%',once:true}};
el.classList.add('siap');
if(self.SplitText&&a==='lines')SplitText.create(el,{type:'lines',mask:'lines',linesClass:'baris',autoSplit:true,
onSplit:s=>gsap.from(s.lines,{yPercent:130,duration:1.25,stagger:.09,ease:'power4.out',...u})});
else if(self.SplitText&&a==='chars'){const s=SplitText.create(el,{type:'words,chars'});
gsap.from(s.chars,{autoAlpha:0,yPercent:60,scaleY:.3,rotation:17,transformOrigin:'50% 100%',duration:.9,stagger:.035,ease:'elastic.out(1,.4)',...u})}
else gsap.from(isi,{...(G[a]||G.fade),stagger:Math.min(.12,.7/isi.length),clearProps:'transform,opacity,visibility,filter,clipPath',...u})});
ScrollTrigger.refresh()})}}
```

Judul yang dipecah SplitText (`lines`, `chars`) berisi teks biasa saja, tanpa elemen lain di dalamnya.

## 5. Momen khas (pilih satu per halaman)

**Kipas kartu, hero C.** Tiga kartu, yang tengah di depan.
```css
.kipas{display:flex;justify-content:center;gap:0}
.kipas>*{flex:0 1 340px;margin-inline:-10px;border:2px solid var(--ink);border-radius:24px;box-shadow:4px 5px 0 var(--ink);transition:transform .5s var(--pegas)}
.kipas>:nth-child(1){transform:rotate(-6deg) translateY(18px)}.kipas>:nth-child(2){z-index:1}.kipas>:nth-child(3){transform:rotate(6deg) translateY(18px)}
.kipas>:hover{transform:translateY(-10px);z-index:2}
@media(max-width:760px){.kipas{overflow-x:auto;scroll-snap-type:x mandatory;justify-content:flex-start;gap:14px;padding:12px var(--gut) 24px}.kipas>*{flex:0 0 80%;margin:0;scroll-snap-align:center;transform:none!important}}
```

**Section menyelip, C.** Section bawah muncul dari balik section atas yang bersudut bulat.
```css
.selip>section{position:relative;border-radius:0 0 var(--r) var(--r);padding-block:calc(var(--sec) + var(--r)) var(--sec);margin-top:calc(-1*var(--r))}
.selip>section:first-child{margin-top:0;padding-top:var(--sec);z-index:4}.selip>:nth-child(2){z-index:3}.selip>:nth-child(3){z-index:2}.selip>:nth-child(4){z-index:1}
@supports(animation-timeline:view()){@media(prefers-reduced-motion:no-preference){.selip>section+section{animation:selip linear both;animation-timeline:view();animation-range:entry}}}
@keyframes selip{from{translate:0 -8rem}to{translate:0 0}}
```

**Tumpukan kartu saat gulir, B dan C.** Kartu berikutnya menutup kartu sebelumnya.
```css
.dek{display:grid;gap:8vh;padding-bottom:12vh}
.dek>*{position:sticky;top:calc(16vh + var(--i,0)*14px);min-height:52vh;border-radius:24px}
.dek>:nth-child(2){--i:1}.dek>:nth-child(3){--i:2}.dek>:nth-child(4){--i:3}
```

**Garis stabilo, B.** Dalam judul: `<span class="stabilo" data-in>kata<svg viewBox="0 0 300 22" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M4 14C80 4 130 20 190 10S270 14 296 9"/></svg></span>`
```css
.stabilo{position:relative;display:inline-block;isolation:isolate}
.stabilo svg{position:absolute;z-index:-1;left:-2%;bottom:-.14em;width:104%;height:.42em;overflow:visible}
.stabilo path{fill:none;stroke:var(--aksen);stroke-width:8;stroke-linecap:round;stroke-dasharray:1;transition:stroke-dashoffset .9s .3s var(--io)}
.js .stabilo:not(.in) path{stroke-dashoffset:1}
```
Judul berstabilo memakai `data-a="fade"`, bukan `lines` atau `chars`.

**Gelombang halftone, D.** `<canvas class="titik" aria-hidden="true"></canvas>` di balik hero, `position:absolute;inset:0;width:100%;height:100%`, warna dari `color`. Beri `data-jauhi` pada blok teks hero supaya titik menyingkir dan teks tetap terbaca. Bentuk besar (lingkaran, busur) jangan lewat di belakang tautan nav.
```js
document.querySelectorAll('canvas.titik').forEach(c=>{const x=c.getContext('2d'),J=12,diam=matchMedia('(prefers-reduced-motion:reduce)').matches;
let w,h,on=false,m={x:-1e3,y:-1e3},z=[];
const gambar=t=>{x.clearRect(0,0,w,h);x.fillStyle=getComputedStyle(c).color;x.beginPath();
for(let i=0;i<w;i+=J)for(let j=0;j<h;j+=J){const tengah=h*.6+Math.sin(i*.006+t*.0004)*h*.18,lebar=h*(.16+.08*Math.sin(i*.004-t*.0003));
let r=2.8*(1-Math.abs(j-tengah)/lebar);if(r<=.25)continue;
const dz=Math.min(...z.map(b=>Math.hypot(Math.max(b.l-i,0,i-b.r),Math.max(b.t-j,0,j-b.b))));if(dz<36)r*=Math.max(0,(dz-10)/26);if(r<=.25)continue;
const dx=i-m.x,dy=j-m.y,d=Math.hypot(dx,dy)||1,p=d<130?(130-d)*.25:0;x.moveTo(i+dx/d*p+r,j+dy/d*p);x.arc(i+dx/d*p,j+dy/d*p,r,0,7)}x.fill()};
const putar=t=>{if(on){gambar(t);requestAnimationFrame(putar)}};
new ResizeObserver(()=>{const k=Math.min(devicePixelRatio,1.5);w=c.clientWidth;h=c.clientHeight;c.width=w*k;c.height=h*k;x.setTransform(k,0,0,k,0,0);const o=c.getBoundingClientRect();
z=[...c.parentElement.querySelectorAll('[data-jauhi]')].flatMap(e=>[...e.children]).map(e=>{const b=e.getBoundingClientRect();return{l:b.left-o.left,r:b.right-o.left,t:b.top-o.top,b:b.bottom-o.top}});gambar(0)}).observe(c);
new IntersectionObserver(([e])=>{const mulai=e.isIntersecting&&!on&&!diam;on=e.isIntersecting&&!diam;if(mulai)requestAnimationFrame(putar)}).observe(c);
addEventListener('pointermove',e=>{const b=c.getBoundingClientRect();m={x:e.clientX-b.left,y:e.clientY-b.top}},{passive:true})})
```

**Coverflow, B.** Carousel geser asli browser, kartu tengah membesar.
```css
.cover{--k:min(78vw,440px);display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;padding:16px calc(50% - var(--k)/2);scrollbar-width:none}
.cover>*{flex:0 0 var(--k);scroll-snap-align:center}
@supports(animation-timeline:view()){@media(prefers-reduced-motion:no-preference){.cover>*{animation:fokus linear both;animation-timeline:view(inline)}}}
@keyframes fokus{0%,100%{opacity:.4;scale:.84}50%{opacity:1;scale:1}}
```
Beri `tabindex="0"`, `role="region"`, `aria-label`, dan tombol sebelumnya/berikutnya yang memanggil `scrollBy`.

**Hero menyusut, A dan F.** Hero penuh lalu menjadi kartu bersudut bulat saat halaman dibuka.
```css
.hero-kartu{clip-path:inset(0 12px 12px round 20px)}
.js .hero-kartu{animation:susut 1.6s .2s var(--io) both}
@keyframes susut{from{clip-path:inset(0)}to{clip-path:inset(0 12px 12px round 20px)}}
```

**Wordmark raksasa, E dan F.** `<div class="wordmark" aria-hidden="true"><span>Nama</span></div>`
```css
.wordmark{overflow:hidden;line-height:1.16;white-space:nowrap}.wordmark span{display:inline-block;font-size:100px;letter-spacing:-.05em}
.wordmark.garis span{color:transparent;-webkit-text-stroke:1px var(--redup)}
```
```js
document.fonts.ready.then(()=>document.querySelectorAll('.wordmark').forEach(w=>{const s=w.firstElementChild;
new ResizeObserver(()=>{s.style.fontSize='100px';s.style.fontSize=100*w.clientWidth/s.offsetWidth*.985+'px'}).observe(w)}))
```

## 6. Komponen kecil (boleh beberapa)

**Tombol.** Bayangan keras (C) dan teks bergulir (A, F). Markup teks bergulir: `<a class="btn gulir" href="#pesan"><span data-t="Pesan meja">Pesan meja</span></a>`
```css
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.6em;min-height:48px;padding:0 1.4em;border:0;border-radius:var(--rb,10px);font-family:inherit;font-weight:600;font-size:1rem;line-height:1;text-decoration:none;cursor:pointer;background:var(--cta);color:var(--cta-teks);transition:transform .2s var(--out),box-shadow .2s var(--out),background .2s}
.btn:active{transform:scale(.97)}
.btn.keras{--rb:99px;border:2px solid var(--ink);box-shadow:3px 3px 0 var(--ink)}
.btn.keras:hover{transform:translate(3px,3px);box-shadow:0 0 0 var(--ink)}
.btn.gulir{overflow:clip}.gulir span{position:relative;display:block;transition:transform .5s var(--out)}
.gulir span::after{content:attr(data-t) / "";position:absolute;left:0;top:48px;white-space:nowrap}
.gulir:is(:hover,:focus-visible) span{transform:translateY(-48px)}
```

**Nav.** Sembunyi saat turun, muncul saat naik, berlatar setelah digulir. Selalu beri latar agar tidak menabrak isi.
```css
.nav{position:sticky;top:0;z-index:50;transition:translate .5s var(--out),background .3s,box-shadow .3s}
.nav.isi{background:color-mix(in srgb,var(--bg) 86%,transparent);backdrop-filter:blur(10px);box-shadow:0 1px 0 color-mix(in srgb,var(--ink) 12%,transparent)}
.nav.pergi:not(:focus-within){translate:0 -110%}
```
```js
{const n=document.querySelector('.nav');let y=0;addEventListener('scroll',()=>{const s=scrollY;n.classList.toggle('isi',s>24);
if(Math.abs(s-y)>6){n.classList.toggle('pergi',s>y&&s>400);y=s}},{passive:true})}
```
Di HP: tombol menu 44px dengan `aria-expanded`, tutup lewat Escape dan setelah tautan diklik.

**FAQ.** `<details><summary>Pertanyaan</summary><p>Jawaban</p></details>`, tanpa JS.
```css
details{border-top:1px solid color-mix(in srgb,var(--ink) 25%,transparent);interpolate-size:allow-keywords}
summary{display:flex;justify-content:space-between;gap:20px;padding:20px 0;font-size:1.2rem;font-weight:500;cursor:pointer;list-style:none}
summary::-webkit-details-marker{display:none}summary::after{content:"+" / "";font-size:1.6em;line-height:.8;transition:rotate .4s var(--out)}
[open]>summary::after{rotate:45deg}details p{padding-bottom:22px}
details::details-content{height:0;overflow:clip;transition:height .4s var(--out),content-visibility .4s allow-discrete}details[open]::details-content{height:auto}
```

**Pita berjalan.** Isi digandakan, salinan kedua `aria-hidden="true"`.
```css
.pita{display:flex;overflow:hidden}.pita>*{flex:none;display:flex;gap:2.5rem;padding-right:2.5rem;min-width:100%;justify-content:space-around;animation:pita 28s linear infinite}
.pita:hover>*{animation-play-state:paused}@keyframes pita{to{transform:translateX(-100%)}}
```

**Latar.** Grid (B), butiran (B, D), gradasi bertitik (E), gradasi hangat (A).
```css
.grid-latar{background-image:linear-gradient(var(--garis) 1px,transparent 0),linear-gradient(90deg,var(--garis) 1px,transparent 0);background-size:48px 48px}
.butir::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:.12;mix-blend-mode:multiply;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='a'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23a)'/%3E%3C/svg%3E")}
.bertitik{background:radial-gradient(#0000 1px,#0003 1.6px) 0 0/5px 5px,radial-gradient(60% 90% at 12% 20%,var(--g1),transparent),radial-gradient(70% 90% at 85% 80%,var(--g2),transparent),var(--g3)}
.hangat{background:radial-gradient(50% 120% at 100% 0,var(--g1),transparent 70%),radial-gradient(70% 140% at 75% 30%,var(--g2),transparent 75%),var(--g3)}
```

**Transisi.** Antar halaman (multi-file) cukup CSS. Ganti tema atau tampilan memakai lingkaran dari titik klik.
```css
@media(prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}
.lingkar::view-transition-old(root){animation:none}
.lingkar::view-transition-new(root){animation:lingkar .7s var(--io) both}
@keyframes lingkar{from{clip-path:circle(0 at var(--x) var(--y))}to{clip-path:circle(150% at var(--x) var(--y))}}
```
```js
const pindah=(e,ubah)=>{const r=document.documentElement;if(!document.startViewTransition||matchMedia('(prefers-reduced-motion:reduce)').matches)return ubah();
r.style.setProperty('--x',e.clientX+'px');r.style.setProperty('--y',e.clientY+'px');r.classList.add('lingkar');
document.startViewTransition(ubah).finished.finally(()=>r.classList.remove('lingkar'))}
```

**Pembuka (preloader).** Umumnya tidak perlu. Kalau diminta: maksimal 1.2 detik, hanya kunjungan pertama (`sessionStorage` dalam `try`), isi halaman sudah ada di baliknya.

## 7. Periksa sebelum mengirim

Buka hasilnya di lebar 390px dan 1280px kalau ada browser. Perbaiki sampai semua lolos:

- [ ] Hero terbaca dalam 1 detik dan menjawab: ini apa, untuk siapa, klik apa
- [ ] Gulir cepat ke bawah: tidak ada section kosong, tidak ada teks tertabrak nav
- [ ] 390px: tidak ada geser horizontal, judul tidak terpotong, tombol minimal 44px
- [ ] Kontras teks minimal 4.5:1, termasuk teks di atas gambar atau gradasi
- [ ] Tab keyboard bisa mencapai semua tautan, fokus terlihat, gambar punya `alt`
- [ ] `prefers-reduced-motion` dan GSAP gagal dimuat: semua isi tetap tampil
- [ ] Console tanpa error, semua tautan nav menuju section yang ada
- [ ] Hanya satu momen khas, satu CTA utama, tidak ada dua section berturut-turut yang sebentuk
- [ ] Arah G: benda tidak menutupi teks atau nav di tiap pose, label benda terbaca, 390px diperiksa sendiri
- [ ] Arah G: halaman tetap terbaca dengan `cdn.jsdelivr.net` diblokir dan dengan gerak dikurangi
- [ ] Tidak ada fakta karangan tanpa tanda contoh
- [ ] Tes ganti nama: kalau logo diganti nama usaha lain di bidang berbeda dan halaman masih cocok, desainnya terlalu umum. Perkuat unsur khas subjek

## 8. Kalau user minta revisi

Ubah hanya bagian yang diminta, jangan membangun ulang. Keluhan umum dan artinya:

| Kata user | Lakukan |
|---|---|
| "kurang wah / kurang hidup" | Besarkan momen khas dan skala judul, bukan menambah efek baru |
| "terlalu ramai" | Hapus efek selain momen khas, tambah ruang kosong, kurangi warna |
| "kayak buatan AI / template" | Ulangi tes ganti nama, ganti susunan hero, pakai materi asli subjek |
| "berat / lemot" | Matikan canvas dan backdrop-filter di HP, kompres gambar, buang Lenis |
| "3D-nya kaku / murahan" | Perbaiki cahaya, bayangan kontak, dan bahan dulu (`references/3d.md` bagian 4), baru geraknya |
| "transisinya kurang mulus" | Lanjutkan benda yang sama ke bagian berikutnya, beri jeda diam `170svh`, jangan menambah efek |
| "gaya web X" | Pakai arah web itu dari bagian 2 lengkap dengan paletnya, isi dan aset tetap milik user |

---

# LAMPIRAN A: references/3d.md

# Web 3D: dari ide sampai jalan

Isi: 1 Pilih teknik, 2 Mesin, 3 Aset, 4 Realistis, 5 Transisi, 6 Kursor, 7 Tata letak, 8 Performa, 9 Framework, 10 Kesalahan umum

## 1. Pilih teknik dulu

Tidak semua situs yang terlihat 3D memakai 3D langsung. Pilih yang paling murah yang mencapai efeknya.

| Teknik | Pakai bila | Terbukti di |
|---|---|---|
| **Benda langsung** (three.js, `buatPanggung`) | Produk yang bentuknya bisa dibuat dari kode atau ada `.glb`; harus bereaksi pada kursor; warna atau varian berganti | palmo, usavionix |
| **Urutan gambar** (`urutan`) | Sangat realistis, percikan air, asap, kain; user punya render atau video produk | farmminerals: 272 bingkai AVIF, total 5,7 MB, digambar di kanvas 2D |
| **Video pendek** | Gerak berulang tanpa kendali pengunjung | altralabs, itsoffbrand |
| **Shader satu bidang** | Suasana, peta, cairan, zoom sangat jauh, tanpa benda | EuroSAT Studio: 1 segitiga, 1 shader |
| **CSS 3D** (`perspective`, `rotateX/Y`) | Kartu, layar aplikasi, buku; paling ringan | umum |

Kalau user hanya bilang "3D" dan ada produk, mulai dari **benda langsung**. Tanpa produk fisik, cari satu benda yang mewakili subjek (sekolah: buku atau bola dunia, bengkel: roda gigi, kopi: cangkir). Jangan memakai bola abstrak, blob, atau partikel tanpa arti.

## 2. Mesin (`assets/mesin3d.js` + `mesin3d.css`)

Salin kedua berkas ke folder proyek, tulis `index.html` yang mengimpornya. **Jangan menulis ulang isi mesin.** `assets/contoh-3d.html` adalah halaman lengkap yang sudah diuji; tiru susunannya, ganti subjek, palet, huruf, benda, dan tata letaknya.

Membuka lewat `file://` ditolak browser karena modul. Jalankan `python3 -m http.server`, atau gabungkan jadi satu berkas: `python3 scripts/gabung.py index.html hasil.html`.

```html
<link rel="stylesheet" href="mesin3d.css">
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.min.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/"}}</script>
<canvas class="panggung" aria-hidden="true"></canvas>
<main>
  <section data-adegan="awal" style="background:#e9e2d4">…</section>
  <section data-adegan="detail" data-nada="gelap" style="background:#1d2b24">…</section>
</main>
<script type="module">
import { buatPanggung, bahan, putar, profil, kotak, label, bayangan, muatModel, kursor, lompat, urutan } from './mesin3d.js';
kursor(); lompat({ warna: '#1d2b24' });
buatPanggung({
  kanvas: document.querySelector('.panggung'), transisi: 'cairan',
  adegan: {
    awal:   { latar: '#e9e2d4', pos: [1.7, -.2, 0], rot: [.1, -.3, -.15], skala: 1.2, hp: { pos: [.3, -.1, 0], skala: .75 } },
    detail: { latar: '#1d2b24', pos: [-1.7, -.2, 0], rot: [.05, 6.5, .1], skala: 1.4, hp: { pos: [0, .7, 0], skala: .7 } },
  },
  bangun({ THREE, utama, scene }) { utama.add(new THREE.Mesh(putar(profil.kaleng), bahan.cat('#d8361f'))); },
  tiap(dt, s) { /* s.nilai, s.kursor, s.t; kembalikan true kalau ada gerak terus-menerus */ },
});
</script>
```

Cara kerjanya:

- Satu kanvas tetap di belakang halaman. Teks tetap HTML, jadi terbaca mesin pencari dan pembaca layar.
- Tiap `data-adegan` adalah satu pose. Saat bagian berikutnya masuk, semua angka di antara dua pose dicampur mengikuti gulir, lalu dikejar halus (`1-exp(-7·dt)`).
- **Angka bebas** boleh ditambahkan ke tiap adegan (`cair`, `buka`, `sebar`) dan dibaca di `tiap` lewat `s.nilai`. Dari sini datang momen khas: tutup terangkat, benda terbelah, isi berganti warna. Setiap adegan harus memuat kunci yang sama.
- Ganti label atau varian ketika benda berputar satu putaran penuh (`rot` y bertambah 6.28), supaya pergantiannya tidak terlihat.
- `style="background"` pada section dan `latar` di adegan harus sama warnanya: yang pertama dipakai bila 3D mati.
- `data-nada="gelap"` mengubah `<html data-nada>`; pakai untuk warna nav. Sertakan skrip kecil di akhir `contoh-3d.html` agar nav tetap benar tanpa 3D.
- Isi bagian lama memudar lewat `--keluar`, jadi teks tidak lewat di atas benda.
- `<html data-tiga>`: `muat`, `siap`, `diam` (gagal). `<img class="poster3d">` di dalam section tampil selama belum `siap`.

Pilihan lain: `paparan` (terang), `jejak` 0-1 (gambar meleleh mengikuti kursor, 0 = mati), `miring` dan `tarikan` (reaksi benda dan kamera pada kursor), `studio: {hangat, dingin, kuat, dinding}`.

**Ukuran layar.** Kamera di z 8 dengan fov 30 melihat tinggi 4,3 satuan. Desktop 16:9 lebarnya 7,6; HP hanya 2. Benda setinggi 2,8 dengan skala 1.2 mengisi 78% tinggi layar. Sisakan 0,4 satuan di atas untuk nav.

## 3. Aset

Urutan pilihan:

1. **Milik user**: `.glb` (`await muatModel('produk.glb', {tinggi: 2.6, lebar: 3.2})`), foto produk untuk label, video untuk urutan gambar.
2. **Dari kode**: `putar(profil)` untuk semua yang bulat, `kotak` untuk kemasan dan gawai, `label` untuk desain kemasan sungguhan. Profil = daftar `[jari-jari, tinggi, bulat]` dari bawah ke atas. Botol, kaleng, stoples, cangkir sudah ada; lampu, vas, lilin, panci, roda, bidak catur bisa dibuat dalam 6-10 titik.
3. **Pustaka bebas**: Poly Haven dan ambientCG (CC0), Sketchfab (periksa lisensi tiap model). Tulis kredit yang diminta lisensinya.
4. **Dibuat AI** (Meshy, Tripo, Hunyuan3D, dan sejenisnya): cocok untuk benda organik. Periksa syarat pakai komersial, lalu rapikan: segitiga di bawah 50 ribu, tekstur 1024-2048.
5. **Blender**: panggang cahaya dan bayangan ke tekstur, ekspor glb, atau render urutan gambar.

Jangan menaut model dari situs orang lain dan jangan mengambil aset dari situs referensi.

Kompres: `npx @gltf-transform/cli optimize masuk.glb keluar.glb --compress draco --texture-compress webp`. Contoh pentingnya: model kelapa 4,65 MB dengan dua tekstur PNG turun menjadi 0,30 MB lewat perintah ini. Kalau tepi benda jadi bersudut, tambahkan `--simplify false`.

Bingkai urutan: `ffmpeg -i produk.mp4 -vf "fps=24,scale=1280:-2" -c:v libwebp -quality 72 f/%d.webp`, 90-150 bingkai, usahakan di bawah 6 MB. `ffmpeg` menomori dari 1: `url: i => \`f/${i+1}.webp\``.

**Memanggang cahaya, cara EuroSAT Studio.** Diorama kota dibuat dengan Python di Blender. Cahaya tiap titik disimpan dalam satu `light.webp` (121 KB), permukaan dalam `ground.webp` (293 KB), bentuk dan posisi dalam `world.json` (223 KB). Browser hanya mengalikan warna dengan cahaya jadi, tanpa menghitung bayangan. Pakai cara ini bila adegan berisi ratusan benda diam.

## 4. Supaya realistis

Yang membuat 3D terlihat murah hampir selalu cahaya, bukan jumlah poligon.

- **Pantulan panjang dari softbox.** `cahayaStudio` memasang lampu studio foto produk. Jangan hanya memakai `AmbientLight` dan `DirectionalLight`.
- **Tidak ada sudut tajam.** Semua tepi benda nyata sedikit membulat dan menangkap garis cahaya; `putar` dan `kotak` sudah melakukannya.
- **Roughness bervariasi** (`logam`, `doff`, `kertas`), bukan satu angka rata.
- **Bayangan kontak** (`bayangan`) di bawah setiap benda yang berdiri.
- **Kaca butuh isi**: cairan 0,04 satuan lebih kecil dari dinding, permukaan cairan sedikit di bawah leher.
- **Detail kecil yang jujur**: embun, garis sambungan tutup, serat, tulisan kecil di label. Satu atau dua cukup.
- **Label terbaca dari depan.** Pada `CylinderGeometry`, tengah tekstur ada di belakang; putar label `rotation.y = -Math.PI/2` dan tulis teks di 1/4 dan 3/4 lebar.
- **Warna tidak pucat.** Mesin memakai `NeutralToneMapping`, dibuat untuk warna produk. Jangan mengganti ke ACES untuk kemasan berwarna.
- Benda harus **berbeda terang** dari latarnya. Botol kuning di latar kuning butuh label krem.

## 5. Transisi

| `transisi` | Kesan | Cocok |
|---|---|---|
| `cairan` | latar terisi dari bawah dengan permukaan bergelombang | minuman, kosmetik, makanan |
| `lingkaran` | warna baru membuka dari tengah dengan tepi organik | mainan, anak, musik |
| `petak` | petak menyusut dari pojok (dari EuroSAT Studio) | teknologi, data, gim |
| `larut` | larut seperti tinta atau awan | parfum, seni, alam |
| `bilah` | sembilan bilah naik bergantian | arsitektur, mode, editorial |

Pakai satu jenis di seluruh halaman. Tautan nav yang jauh ditangani `lompat()`: layar ditutup petak, pindah, lalu dibuka; jarak dekat digulir biasa. Antar halaman memakai View Transitions dari SKILL.md bagian 6.

Transisi yang mahal kesannya selalu punya **kesinambungan**: benda yang sama berlanjut ke bagian berikutnya, bukan hilang lalu muncul benda baru.

Kurva yang terukur di situs referensi: alche `cubic-bezier(.65,0,.2,1)`, altralabs `cubic-bezier(.3,1.25,.5,1)`, itsoffbrand dominan `power2.inOut` dengan `scrub: true`, farmminerals `scrub: .8`.

## 6. Kursor

Pakai satu lapisan utama:

- `kursor()`: cincin yang melebar dan **mengunci** bentuk tombol. `data-kursor="Lihat"` mengubahnya menjadi lingkaran berlabel. `data-magnet` membuat tombol tertarik maksimal 10px. Kursor asli tetap terlihat.
- `jejak`: goresan kursor membelokkan gambar, sedikit memisahkan warna, lalu tenang kembali. Ini versi ringan dari simulasi cairan alche dan buttermax.
- `miring`, `tarikan`: benda dan kamera menoleh ke kursor, dan arah cahaya ikut bergeser.

Semua mati otomatis di layar sentuh dan saat gerak dikurangi. Di HP, interaksi datang dari gulir.

## 7. Tata letak

- Teks dan benda berbagi layar: desktop teks 44% satu sisi, benda sisi lain, **bergantian kiri-kanan** agar benda bergerak melintas. HP benda di atas, teks di bawah.
- Bagian yang perlu dibaca dibuat tinggi (`170svh`) dengan isi `position: sticky`, supaya ada jeda diam sebelum transisi.
- 4-6 adegan cukup. Bagian lain (harga, FAQ) berlatar pekat di atas kanvas.
- Teks penting jangan di atas benda.

## 8. Performa

Mesin sudah menangani: batas piksel (2,6 juta desktop, 1,3 juta HP), turun resolusi otomatis bila gambar tersendat, berhenti menggambar saat diam atau tab tersembunyi, kaca murah di HP, dan jatuh ke halaman biasa bila WebGL atau CDN gagal.

Batas yang dijaga sendiri:

| Hal | Batas | Pembanding terukur |
|---|---|---|
| Panggilan gambar per bingkai | 60 desktop, 30 HP | palmo 9, alche 30, buttermax 45 |
| Segitiga | 200 ribu desktop, 60 ribu HP | palmo 20 ribu, alche 36 ribu |
| Aset 3D | 3 MB | alche 0,7 MB, palmo 4,7 MB |
| Kaca `transmission` | 1-2 benda | |

Benda sama yang banyak: `InstancedMesh`. Cek lewat `panggung.renderer.info` (`const panggung = await buatPanggung(...)`). Untuk mematikan penurunan resolusi saat mengambil gambar: `<html data-mutu="penuh">`.

## 9. Di dalam framework

Ikuti repo user. React/Next: impor mesin di `useEffect` komponen `"use client"` dengan `import('./mesin3d.js')`, panggil sekali per halaman. Kalau repo sudah memakai React Three Fiber, tulis dengan R3F + drei dan ambil angka cahaya, bahan, serta pose dari sini. GSAP tetap boleh untuk teks; jangan biarkan GSAP dan mesin menggerakkan benda yang sama. Mesin tidak butuh Lenis.

## 10. Kesalahan umum

| Gejala | Sebab |
|---|---|
| Layar kosong, console `Failed to resolve module` | import map diletakkan setelah modul, atau dibuka lewat `file://` |
| Kanvas tidak terlihat | `body` punya `background`; warnai `html` saja |
| Huruf di label salah | `label` dipanggil sebelum `document.fonts.load('800 80px Nama')` |
| Benda hitam | normal terbalik (urutan titik profil dari bawah ke atas), atau logam tanpa `environment` |
| Benda melompat antaradegan | kunci angka tidak sama di semua adegan |
| Tidak bergerak saat diam | memang berhenti; kembalikan `true` dari `tiap` |


---

# LAMPIRAN B: references/riset-situs.md

# Catatan teknis situs 3D rujukan

Diukur Desember 2026 dari berkas dan panggilan gambar yang dikirim situsnya ke browser. Ambil polanya, bukan aset, teks, atau identitasnya. Tanda (?) berarti tidak bisa dipastikan.

| Situs | Teknologi | Yang layak ditiru | Yang jangan ditiru |
|---|---|---|---|
| **buttermax.net** | Next.js, mesin WebGL sendiri (Hydra), penyunting parameter `uil.json` | Latar satu warna pekat dengan benda sangat mengilap; jejak cairan kursor membuka lapisan kedua; benda datang dari budaya mereknya | 52 MB sampai akhir halaman; tampilan utama bergantung penuh pada WebGL |
| **alche.studio** | Astro, three.js, GSAP, Lenis, swup | Simulasi cairan didorong kursor **dan** elemen halaman; logo kaca membiaskan layar dengan pecahan warna; suara hanya setelah ditanya | Harus memilih suara sebelum masuk |
| **faers.tech** | Framer, tanpa WebGL yang terdeteksi; 187 gambar | Satu perjalanan kamera sebagai cerita: luar, tembus kerangka, dalam; pembuka memakai bahasa produknya (baterai terisi) | 22 MB |
| **usavionix.com** | Next.js, React Three Fiber, postprocessing, framer-motion, Lenis | Model kerangka ringan tampil dulu, model penuh menyusul; angka gaya kokpit | Halaman 52 ribu piksel. Isi setelah pembuka tidak sempat dilihat (?) |
| **palmo.co.in** | Next.js, React Three Fiber, three.js, GSAP, Lenis | Satu benda (kelapa) terbelah lalu menjadi kaleng dan menemani seluruh halaman; HP memakai kemiringan perangkat ±25° | HDRI 1,6 MB dan tekstur PNG 4 MB yang bisa diperkecil |
| **altralabs.com.br/system** | Next.js, video dan WebP, tanpa 3D langsung | Bukti ditunjukkan lewat pembanding sebelum/sesudah dan kartu video dikipas | |
| **itsoffbrand.com** | Webflow, GSAP, Lenis, three.js, Taxi.js | Satu bentuk berwarna pelangi berubah menjadi bentuk lain di sepanjang halaman, huruf raksasa di depannya | |
| **farmminerals.com/promo** | Webflow, GSAP, Lenis, Lottie, tanpa WebGL | 272 bingkai pra-render digerakkan gulir: realistis dan ringan bagi kartu grafis | 28 MB total, termasuk Lottie 13 MB |
| **EuroSAT Studio** (milik user) | Next.js, WebGL2 dan three.js, Lenis, tanpa GSAP | Halaman = turun dari orbit 786 km ke permukaan, dengan angka ketinggian yang berjalan; cahaya dipanggang di Blender; petak satelit sebagai transisi; bingkai bidik sebagai kursor | |

## Pola yang berulang

1. **Satu benda, satu cerita.** Hampir semua membawa satu benda dari awal sampai akhir.
2. **Cerita datang dari subjek.** EuroSAT turun dari orbit, faers masuk ke pabrik, palmo membelah kelapa. Rumuskan dalam satu kalimat sebelum menulis kode: "halaman ini adalah perjalanan dari ___ ke ___".
3. **Bahasa interaksi dari subjek.** Bingkai bidik untuk satelit, baterai untuk energi.
4. **Latar pekat, benda kaya.** Latarnya polos supaya benda menjadi satu-satunya yang rumit.
5. **Lenis + gerak terikat gulir** muncul di 6 dari 9 situs. WebGL langsung juga di 6 dari 9, lima di antaranya memakai three.js.
6. **Yang terlihat paling realistis sering pra-render.**

Kriteria juri Awwwards: desain 40%, kemudahan pakai 30%, kreativitas 20%, isi 10%. Jadi efek 3D tidak menolong halaman yang sulit dibaca atau lambat.


---

# LAMPIRAN C: contoh halaman 3D yang sudah jalan (contoh-3d.html)

```html
<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Akar Pagi, jamu segar dalam botol kaca</title>
<meta name="description" content="Contoh web 3D dari skill uiux-web: tiga rasa jamu, satu botol, semua benda dibuat dari kode.">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@75..150,400..900&family=Figtree:wght@400;500;600&display=swap">
<link rel="stylesheet" href="mesin3d.css">
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.min.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/"}}</script>
<style>
:root{--tinta:#2b1405;--kertas:#fff4d9;--gut:clamp(20px,4.5vw,72px);--kursor:#2b1405;--kursor-teks:#fff4d9}
*{box-sizing:border-box;margin:0}html{scroll-padding-top:0;-webkit-text-size-adjust:100%;background:#f5a81c}
body{font:clamp(1rem,.95rem + .25vw,1.15rem)/1.5 Figtree,sans-serif;color:var(--tinta);overflow-x:clip}
h1,h2{font-family:Anybody,sans-serif;font-weight:850;font-stretch:88%;line-height:.9;letter-spacing:-.025em;text-wrap:balance}
h1{font-size:clamp(3.3rem,10.4vw,10.5rem)}h2{font-size:clamp(3rem,8.4vw,8.4rem)}p{text-wrap:pretty}
a{color:inherit}:focus-visible{outline:3px solid;outline-offset:4px}
nav{position:fixed;inset:0 0 auto;z-index:10;display:flex;align-items:center;gap:28px;padding:18px var(--gut);transition:color .4s}
nav .m{font:850 1.35rem/1 Anybody;font-stretch:88%;text-decoration:none;margin-right:auto}nav a:not(.m):not(.btn){text-decoration:none;font-weight:500;padding:12px 0}
[data-nada=gelap]{--kursor:#fff4d9;--kursor-teks:#2b1405}[data-nada=gelap] nav{color:var(--kertas)}
.btn{display:inline-flex;align-items:center;min-height:52px;padding:0 26px;border-radius:14px;background:var(--tinta);color:var(--kertas);font-weight:600;text-decoration:none}
nav .btn{min-height:44px;padding:0 18px}[data-nada=gelap] nav .btn,.gelap .btn{background:var(--kertas);color:var(--tinta)}
section{position:relative;min-height:100svh;padding:110px var(--gut) 56px;display:grid}
.isi{height:170svh}.isi>div{position:sticky;top:0;height:100svh;align-self:start;padding:110px 0 56px;display:flex;flex-direction:column;justify-content:center;max-width:44%}section.isi{padding-block:0}
.kanan>div{margin-left:auto}.gelap{color:var(--kertas)}
#awal h1{align-self:start;max-width:5.2em}#awal .b{align-self:end;display:flex;align-items:center;gap:32px}#awal .b p{max-width:19rem}
.isi p{max-width:27rem;margin-top:24px}dl{display:flex;gap:36px;margin-top:32px}dt{font-size:.9rem}dd{font:800 1.7rem/1.2 Anybody;font-stretch:88%;margin:0}
#pesan{align-content:end;gap:32px}#pesan .b{display:grid;justify-items:start;gap:28px;max-width:27rem}#pesan h2{max-width:9ch}
footer{font-size:.9rem}
@media(max-width:760px){nav a:not(.m):not(.btn){display:none}.isi>div{max-width:none;justify-content:end;padding-bottom:36px}#awal .b{flex-direction:column;align-items:start;gap:20px}.isi p{margin-top:14px}dl{margin-top:18px;gap:28px}.isi{height:150svh}}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
</style></head><body>
<canvas class="panggung" aria-hidden="true"></canvas>
<nav aria-label="Utama"><a class="m" href="#awal">Akar Pagi</a><a href="#kunyit">Kunyit asam</a><a href="#kencur">Beras kencur</a><a href="#rosela">Rosela</a><a class="btn" data-magnet href="#pesan">Pesan</a></nav>
<main>
<section id="awal" data-adegan="awal" data-tirai="#f5a81c" style="background:#f5a81c"><h1>Diperas sebelum subuh</h1><div class="b"><p>Tiga jamu dalam botol kaca, dibuat malam ini dan diantar besok pagi.</p><a class="btn" data-magnet href="#pesan">Pesan untuk besok</a></div></section>
<section id="kunyit" class="isi kanan" data-adegan="kunyit" data-tirai="#ffd45c" style="background:#ffd45c"><div><h2>Kunyit asam</h2><p>Kunyit parut, asam jawa, dan gula aren. Asamnya datang duluan, manisnya menyusul.</p><dl><div><dt>Isi</dt><dd>330 ml</dd></div><div><dt>Tahan di kulkas</dt><dd>4 hari</dd></div></dl></div></section>
<section id="kencur" class="isi" data-adegan="kencur" data-tirai="#a9c08a" style="background:#a9c08a"><div><h2>Beras kencur</h2><p>Beras disangrai sampai harum, digiling bersama kencur segar. Kental, hangat, sedikit pedas.</p><dl><div><dt>Isi</dt><dd>330 ml</dd></div><div><dt>Tahan di kulkas</dt><dd>3 hari</dd></div></dl></div></section>
<section id="rosela" class="isi kanan gelap" data-adegan="rosela" data-nada="gelap" data-tirai="#7a0f22" style="background:#7a0f22"><div><h2>Rosela jahe</h2><p>Kelopak rosela diseduh dengan jahe merah. Warnanya asli dari bunga.</p><dl><div><dt>Isi</dt><dd>330 ml</dd></div><div><dt>Tahan di kulkas</dt><dd>5 hari</dd></div></dl></div></section>
<section id="pesan" data-adegan="pesan" data-tirai="#f26b21" style="background:#f26b21"><h2>Besok pagi sudah di pintu</h2><div class="b"><a class="btn" data-magnet href="https://wa.me/" rel="noopener">Pesan lewat WhatsApp</a><footer>Akar Pagi adalah merek contoh. Rasa, ukuran, dan masa simpan di halaman ini juga contoh.</footer></div></section>
</main>
<script>/* warna nav bila 3D tidak jalan; bila jalan, mesin yang mengatur */
{const r=document.documentElement,b=[...document.querySelectorAll('[data-adegan]')],f=()=>{if(r.dataset.tiga==='siap')return;const a=b.filter(e=>e.getBoundingClientRect().top<60).pop();r.dataset.nada=a?.dataset.nada||'terang'};addEventListener('scroll',f,{passive:true});f()}</script>
<script type="module">
import { buatPanggung, bahan, putar, profil, label, bayangan, kursor, lompat, jepit } from './mesin3d.js';
kursor(); lompat({ warna: '#2b1405' });
await Promise.race([Promise.all([document.fonts.load('850 88px Anybody'), document.fonts.load('600 30px Figtree')]), new Promise(r => setTimeout(r, 2500))]);
const RASA = [['Kunyit asam', '#fff0c4', '#2b1405'], ['Beras kencur', '#f3ead2', '#2f4a22'], ['Rosela jahe', '#f7c9c0', '#7a0f22']];
let stiker, irisan, bayang, cair;
const p = await buatPanggung({
  kanvas: document.querySelector('.panggung'), transisi: 'cairan', paparan: 1.05,
  adegan: { // cair = warna cairan (linear), rasa = label ke berapa, sebar = jarak irisan
    awal:   { latar: '#f5a81c', pos: [1.75, -.2, 0], rot: [.1, -.25, -.2], skala: 1.3, cair: [.95, .24, 0], rasa: 0, sebar: 1.1, hp: { pos: [.3, -.12, 0], skala: .76 } },
    kunyit: { latar: '#ffd45c', pos: [-1.7, -.18, 0], rot: [.05, .3, .1], skala: 1.2, cair: [.95, .24, 0], rasa: 0, sebar: 1.2, hp: { pos: [0, .66, 0], skala: .7 } },
    kencur: { latar: '#a9c08a', pos: [1.7, -.18, 0], rot: [.05, 6.0, -.1], skala: 1.2, cair: [.8, .6, .34], rasa: 1, sebar: 1.2, hp: { pos: [0, .66, 0], skala: .7 } },
    rosela: { latar: '#7a0f22', pos: [-1.7, -.18, 0], rot: [.05, 12.85, .1], skala: 1.2, cair: [.42, .002, .02], rasa: 2, sebar: 1.2, hp: { pos: [0, .66, 0], skala: .7 } },
    pesan:  { latar: '#f26b21', pos: [1.75, -.15, 0], rot: [.1, 18.6, .2], skala: 1.25, cair: [.95, .24, 0], rasa: 0, sebar: 1.35, hp: { pos: [.55, .75, 0], skala: .66 } },
  },
  bangun({ THREE, utama, scene }) {
    cair = bahan.cairan('#f5a81c');
    const kaca = new THREE.Mesh(putar(profil.botol), bahan.kaca('#ffffff', { thickness: .18 }));
    const isi = new THREE.Mesh(putar([[0, -1.24, 0], [.455, -1.24, .08], [.455, .28, .3], [.155, .76, .18], [.155, .86, .01], [0, .86, 0]]), cair);
    const tutup = new THREE.Mesh(putar([[0, 1.16, 0], [.25, 1.16, .02], [.25, 1.46, .035], [0, 1.46, 0]]), bahan.logam('#caa04a', { roughness: .34 }));
    const g = new THREE.BufferGeometry(); g.copy(new THREE.CylinderGeometry(.507, .507, .98, 96, 1, true)); g.translate(0, -.5, 0);
    const peta = RASA.map(([n, w, t]) => label(2048, 640, (x, W, H) => {
      x.fillStyle = w; x.fillRect(0, 0, W, H);
      for (const o of [0, W / 2]) { x.fillStyle = t; x.textAlign = 'center'; x.font = '850 168px Anybody'; const [a, b] = n.split(' '); x.fillText(a, o + W / 4, 250, 620); x.fillText(b, o + W / 4, 400, 620); x.font = '600 40px Figtree'; x.fillText('Akar Pagi', o + W / 4, 92); x.fillText('330 ml, simpan dingin', o + W / 4, 540); }
      x.fillStyle = t; x.fillRect(0, 0, W, 14); x.fillRect(0, H - 14, W, 14);
    }));
    stiker = new THREE.Mesh(g, bahan.kertas(peta[0], { roughness: .6 })); stiker.rotation.y = -Math.PI / 2; stiker.userData.peta = peta;
    // Embun pada kaca: tetesan kecil yang membuat botol terasa dingin.
    const n = innerWidth < 760 ? 110 : 260, embun = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), bahan.kaca('#ffffff', { transmission: 0, transparent: true, opacity: .42, roughness: .02, clearcoat: 1, envMapIntensity: 2.2 }), n), o = new THREE.Object3D();
    let acak = 7; const R = () => (acak = acak * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < n; i++) { const a = R() * 6.283, atas = R() < .62, y = atas ? .02 + R() * .3 : -1.22 + R() * .2, r = .5 - (y > .06 ? Math.pow((y - .06) / .5, 2) * .19 : 0), s = .005 + Math.pow(R(), 3) * .02; o.position.set(Math.cos(a) * r, y, Math.sin(a) * r); o.lookAt(0, y, 0); o.scale.set(s, s * (1 + R() * .5), s * .5); o.updateMatrix(); embun.setMatrixAt(i, o.matrix); }
    utama.add(isi, stiker, kaca, tutup, embun);
    // Irisan rimpang yang melayang; warnanya mengikuti rasa.
    const tepi = label(256, 256, (x) => { // daging rimpang: pusat lebih terang, serat halus, kulit tipis di tepi
      const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); [[0, '#ffe2a0'], [.42, '#ffd27a'], [.5, '#f0a845'], [.56, '#ffc765'], [.93, '#f5b04a'], [.965, '#a8713a'], [1, '#8a5a2e']].forEach(([s, c]) => g.addColorStop(s, c)); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 420; i++) { const a = Math.random() * 7, r = Math.sqrt(Math.random()) * 116; x.fillStyle = `rgba(${Math.random() < .5 ? '255,240,200' : '190,105,30'},.28)`; x.beginPath(); x.arc(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, .8 + Math.random() * 1.8, 0, 7); x.fill(); }
    });
    irisan = new THREE.Group(); const m = bahan.keramik('#ffffff', { map: tepi, roughness: .6, clearcoat: .35, clearcoatRoughness: .4, envMapIntensity: .75 }), bentuk = new THREE.CylinderGeometry(.3, .29, .05, 64, 1); { const q = bentuk.attributes.position; for (let i = 0; i < q.count; i++) { const a = Math.atan2(q.getZ(i), q.getX(i)), k = 1 + .09 * Math.sin(a * 3 + 1) + .05 * Math.sin(a * 5); q.setX(i, q.getX(i) * k); q.setZ(i, q.getZ(i) * k * .86); } bentuk.computeVertexNormals(); }
    [[-1.2, .9, -.6, 1], [1.1, 1.15, -1.2, .8], [-1.05, -.75, .7, 1.15], [1.25, -.35, .5, .75], [.95, -1.35, -.8, 1], [-1.6, .1, -1.6, .7]].forEach(([x, y, z, s], i) => { const a = new THREE.Mesh(bentuk, m); a.scale.setScalar(s); a.userData = { x, y, z, i }; irisan.add(a); }); irisan.userData.m = m; scene.add(irisan);
    bayang = bayangan(3.4, 1.5, .34); bayang.position.y = -1.75; scene.add(bayang);
  },
  tiap(dt, s) {
    const v = s.nilai; cair.color.setRGB(...v.cair); cair.emissive.setRGB(...v.cair);
    const peta = stiker.userData.peta[Math.round(v.rasa)]; if (stiker.material.map !== peta) stiker.material.map = peta; // berganti saat botol berputar cepat
    irisan.userData.m.color.setRGB(jepit(v.cair[0] * 1.15), jepit(v.cair[1] * 1.35 + .05), jepit(v.cair[2] * 2 + .04)); irisan.position.set(...v.pos); irisan.scale.setScalar(v.skala * .82);
    irisan.children.forEach(a => { const { x, y, z, i } = a.userData, w = scrollY / innerHeight; a.position.set(x * v.sebar + s.kursor.hx * z * .16, y * v.sebar + Math.sin(w * 1.7 + i) * .22 - s.kursor.hy * z * .12, z); a.rotation.set(1.1 + w * (.7 + i * .13), i + w * .9, i * 1.7 + w * .5); });
    bayang.position.x = v.pos[0]; bayang.position.y = v.pos[1] - 1.42 * v.skala;
  },
});
window.panggung = p;
</script></body></html>

```
