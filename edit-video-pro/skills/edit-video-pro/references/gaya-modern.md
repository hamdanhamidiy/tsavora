# Gaya modern

Hasil bedah frame demi frame potongan podcast dan konten bisnis Indonesia. Yang disimpan adalah cara kerjanya; semua komponen ada di `src/modern.tsx`, digambar dari kode, warnanya ikut `tema`. Isi: [Pilih paket](#pilih-satu-paket) · [Ukuran waktu](#ukuran-waktu) · [Komponen](#komponen) · [Pilih adegan dari isi](#pilih-adegan-dari-isi) · [Supaya tidak monoton](#supaya-tidak-monoton) · [Aset](#aset) · [Natural](#supaya-tetap-natural)

## Pilih satu paket

Baca isi videonya dulu, lalu pilih SATU paket sebagai bahasa utama dan paling banyak satu adegan pinjaman dari paket lain. Mencampur semuanya membuat video terasa seperti katalog efek.

| Paket | Cocok untuk | Teks | Latar dan gambar | Transisi |
|---|---|---|---|---|
| **Editorial** | karier, uang, nasihat, dokter, pengusaha | `Frasa` + `pita`, grotesk bergantian serif miring, di dada (y 1250-1450) | footage dipertegas, `Bingkai`, `Kerumunan`, `Rentang` | potong bersih, `Blok` tiap ganti gagasan |
| **Panggung** | cerita, opini tajam, humor, motivasi | `Timbul` di atas kepala + kata kecil `Kedip`, coretan tangan | `Panggung` sebagai `behind` (latar orang diganti), `bola`, `KartuMiring` | `Batang`, `Raster`, `Dorong` |
| **Kolase** | kritik, sejarah, sekolah, sosial, istilah | `Selotip` huruf besar + serif kecil | `Kolase`: blok warna, orang hitam putih, kata raksasa, `Coret` | `Dorong` atas/kiri, `Raster` |
| **Meja digital** | teknologi, data, penjelasan istilah, produktivitas | `Definisi`, `Kedip`, `PilKecil` | `LatarMeja`, `Meja`, `KartuMiring`, `Grafik` | `Blok`, potong bersih |
| **Sinematik** (bawaan skill) | curhat, emosi, kisah pelan | `Susun`, `W` | `Bicara`, `Siluet`, `FilmLama`, `Neon` | `Leak`, potong bersih |

Kolom Transisi di atas adalah bumbu paketnya. Sambungan utamanya tetap estafet dari `transisi-mulus.md`.

## Ukuran waktu

Hasil ukur di 30 fps. Sudah menjadi nilai bawaan komponen; pakai ini kalau menulis gerak sendiri.

| Gerak | Ukuran |
|---|---|
| Teks berkedip masuk | 0,2 dtk: tampil 100-25-50-25-67-100 %, bersamaan kabur mendatar ke tajam dan warna aksen ke putih |
| Teks keluar | tidak memudar: `Huruf` terbang keluar 0,3 dtk selagi kata baru masuk; `Kedip` kabur mendatar 0,1 dtk |
| Blok glitch | mulai 0,07 dtk sebelum sambungan, bertambah satu per satu, habis 0,34 dtk setelahnya |
| Raster / dorong / batang | 0,42 / 0,38 / 0,62 dtk |
| Siluet putih pembuka | tiga kedipan @ 0,033 dtk, selang 0,033 dtk, hanya di detik pertama video |
| Huruf timbul | tiap huruf 0,42 dtk, jeda antarhuruf 0,028 dtk |
| Bingkai mengecil | penuh ke 78 % dalam 0,75 dtk, lalu tetap bergeser pelan |
| Kamera saat orang bicara | zoom keluar cepat 0,5 dtk di awal klip, lalu maju 5 % sangat pelan |
| Panjang satu susunan teks | 0,8-1,6 dtk, 2-4 kata |

## Komponen

`import {...} from './modern'`

**Teks**
- `<Frasa y utama={{c, at, k?, w?}} atas?={{c, at}} bawah?={{c, at, pil?}} z out pita x>` tiga tingkat: kecil kiri atas, besar, ekor kanan bawah. Mengatur jarak sendiri.
- `<Kedip c at out x y z k al pita maks warna akhir>` satu frasa. Di latar terang: `akhir="#141210"`.
- `<Timbul c at out x y z balik>` huruf berjatuhan 3D, gradasi aksen ke putih. Satu kata, maksimal sekali tiap 4 dtk.
- `<Rentang dari="20" ke="25" at ke_at y>` angka berputar. `<Definisi judul isi at y>` judul serif + penjelasan terketik. `<Nama nama jabatan at>` sekali di awal. `<PilKecil>`, `<Selotip c at x y r bg>`.

**Coretan** `<Coret j at out x y s h r col tebal>`; `j`: `lingkar` `oval` (melingkari benda), `ombak` `garis` (bawah kata), `panah`, `percik`, `gelembung`, `silang`. Maksimal tiga per layar.

**Transisi** (bumbu; penyambung utama antar-adegan ada di `transisi-mulus.md`)
- `<Blok at seed?>` taruh di akhir `Kanvas`. Ganti `seed` tiap pemakaian.
- `<Raster at id x? y?>` dan `<Batang at warna?>` membungkus adegan MASUK. Adegan masuk ditulis SETELAH adegan lama, dan `Ad` adegan lama diperpanjang sampai `at + 0.42` / `at + 0.62`, kalau tidak dasarnya hitam.

**Latar dan adegan**
- `<Panggung a warna? bola? hias? seed?>` latar grafis penuh, atau `behind={<Panggung .../>}` di `Bicara` untuk mengganti latar orangnya.
- `<Bola x y r>` bola titik berputar, petanya khayalan. `<LatarMeja warna?>` meja gelap bercahaya jendela.
- `<Kolase a b judul={{c, at}} atas label={[{c, at, x?, y?}]} orang={{cam, clip, t0}} gambar?>` memakai potongan orang dari footage sendiri, tidak butuh foto. Judul 3-8 huruf. Pastikan `label` jatuh di dada, bukan wajah.
- `<Bingkai a b isi={...}>` + teks. `isi` boleh `Kerumunan`, `Stage`, atau `<Img>`.
- `<Kerumunan a b warna? langit?>` satu orang berbeda di antara banyak orang. `<Grafik data at lilin? y h>` sebagai `behind` atau isi.
- `<KartuMiring a b isi={[{judul, sub?, at, foto?, warna?}]}>` 2-5 kartu. `<Meja a b sebar judul isi benda={[{j: 'polaroid'|'folder'|'catatan'|'pesan', teks?, sub?, foto?}]}>` 4-10 benda.
- `Bicara` punya `strobo={detik}`: orangnya berkedip jadi siluet putih, untuk detik pembuka.

```tsx
<Ad a={0} b={c.a.end}><Bicara a={0} b={c.a.end} strobo={0.07} cam={{cx: 830, s: 1.9}} cam2={{s: 1.6}}>
  <Frasa y={1330} atas={{c: 'dari kecil', at: T('kecil')}} utama={{c: 'semua hal', at: T('semua'), k: 'ital'}} bawah={{c: 'aku iyain', at: T('iyain')}} />
</Bicara></Ad>
<Ad a={c.b.at} b={c.b.end}><Bicara a={c.b.at} b={c.b.end} cam={{cx: 830, s: 1.5}} behind={<Panggung a={T('nolong')} bola />}>
  <Kedip c="aku mau" at={T('mau')} y={330} z={90} /><Timbul c="nolong" at={T('nolong')} y={560} z={300} />
</Bicara></Ad>
<Blok at={c.b.at} />
```

**Bunyi pendamping**: `glitch` untuk `Blok`; `kertas` untuk `Selotip`, `Kolase`, polaroid; `rana` untuk siluet pembuka dan `Bingkai`; `whoosh` untuk `Dorong`, `Batang`, `Raster`; `boom` pelan untuk `Timbul`; `ketik` untuk `Definisi`.

## Pilih adegan dari isi

| Kalimatnya | Adegan |
|---|---|
| Umur, tahun, jangka waktu | `Rentang` di atas `Bingkai` |
| Kebanyakan orang vs aku, beda sendiri, dibandingkan | `Kerumunan` |
| Istilah asing, teori, singkatan | `LatarMeja` + `Definisi` |
| Daftar 2-5 jenis, tahapan, pilihan | `KartuMiring` |
| Kebanyakan urusan, distraksi, riset, arsip | `Meja` |
| Naik turun, untung rugi, tren | `Grafik` (tandai "ilustrasi" kalau bukan data nyata) |
| Kritik, sindiran, label dari orang | `Kolase` |
| Mimpi besar, dunia, puncak emosi | `Panggung bola` + `Timbul` |
| Kata tanya, jeda dramatis | `LatarMeja` atau `Panggung` kosong + satu `Kedip` |
| Menyebut benda atau tempat | foto benda itu (lihat Aset) di `Bingkai` atau `KartuMiring` |

## Supaya tidak monoton

Sebelum menulis `Main.tsx`, tulis rencana 4 baris: paket, dua warna, adegan khas, urutan transisi. Lalu:

1. Kalau di folder kerja, riwayat git, atau memori ada proyek sebelumnya, lihat paket dan adegan khasnya, dan pilih yang **berbeda**.
2. Ambil warna aksen dari footage (baju, latar, benda) atau suasana isi, bukan warna contoh. Paket Editorial tidak harus biru, Panggung tidak harus merah.
3. Tiap video punya satu adegan yang ditulis khusus untuk isinya, seperti dua baterai untuk "aku kasih 100 %, kembalinya kosong". Benda yang mewakili gagasan lebih kuat daripada efek.
4. Selang-seling: orang bicara, grafis, orang bicara. Jangan dua adegan grafis penuh berurutan lebih dari 4 detik.
5. Posisi teks berpindah antargagasan (atas kepala, dada, tengah kosong), bukan di tengah kalimat.
6. Jangan memakai adegan yang sama dua kali kecuali sebagai pengulangan yang disengaja. Ganti `seed`, sisi, dan arah.

## Aset

Urutan sumber:
0. **Foto asli bebas pakai**, dicari sesuai makna kalimat: `foto-asli.md`. Ini yang utama.
1. **Footage sendiri**: potongan orang (`Kolase`), momen lain (`extra`), detail diperbesar.
2. **Benda 3D dari kode** yang mewakili kalimatnya: `tiga-dimensi.md`. Juga komponen di atas dan SVG sederhana.
3. **File dari user**: foto produk, tangkapan layar, logo miliknya. Simpan di `media/gambar/`.
4. **Pustaka bebas pakai** (Pexels, Pixabay, Unsplash, Wikimedia domain publik) kalau jaringan mengizinkan. Catat sumbernya di `media/gambar/SUMBER.txt`.
5. **Pembuat gambar AI** hanya kalau tersedia dan user setuju, karena bisa memakan kreditnya. Jangan membuat orang nyata.

Tidak boleh: mengambil foto, klip, musik, logo, atau watermark dari video referensi, dan adegan film. Tokoh atau merek yang disebut pembicara cukup diwakili teks atau siluet.

Satu gaya untuk semua gambar luar: samakan warnanya (`grayscale` + lapisan warna tema), beri butiran halus, dan gerakkan pelan supaya tidak terasa tempelan.

## Supaya tetap natural

- Efek melayani kata. Kalau suara dimatikan teksnya tetap terbaca runtut; kalau gambarnya ditutup suaranya tetap enak.
- Wajah orang yang bicara tampil minimal 60 % durasi.
- Paling banyak satu gerakan besar tiap 2 detik. Setelah momen ramai, beri satu adegan polos.
- `Blok` maksimal 4 per 30 detik, `strobo` sekali per video. Jangan membuat layar penuh berkedip lebih dari 3 kali per detik: berbahaya bagi penonton epilepsi fotosensitif.
- Ganti latar (`Panggung` sebagai `behind`) hanya kalau masker rambutnya bersih; cek di ukuran penuh.
- Adegan kerumunan, grafik, dan chat adalah ilustrasi. Jangan memberi angka atau kutipan yang tidak diucapkan.
