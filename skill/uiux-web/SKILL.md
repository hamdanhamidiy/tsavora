---
name: "uiux-web"
description: Buat atau rombak website, landing page, dan portfolio berkelas studio dari prompt pendek, termasuk web 3D interaktif (three.js/WebGL) dengan benda realistis, transisi saat digulir, dan kursor yang bereaksi. Pakai tiap kali user minta bikin web, UI/UX, redesign, animasi dan transisi web, web 3D, web imersif, atau web gaya Awwwards, walau skill ini tidak disebut.
---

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