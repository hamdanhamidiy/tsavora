# Gaya modern

Hasil bedah frame demi frame potongan podcast dan konten bisnis Indonesia. Yang disimpan adalah cara kerjanya; semua komponen ada di `src/modern.tsx`, digambar dari kode, warnanya ikut `tema`. Isi: [Pilih paket](#pilih-satu-paket) · [Ukuran waktu](#ukuran-waktu) · [Komponen](#komponen) · [Pilih adegan dari isi](#pilih-adegan-dari-isi) · [Supaya tidak monoton](#supaya-tidak-monoton) · [Aset](#aset) · [Natural](#supaya-tetap-natural)

## Pilih satu paket

**Bakunya Kolase**, dengan susunan di `patokan.md`. Paket lain dipakai kalau isinya jelas menuntut itu atau user memintanya. Baca isi videonya dulu, lalu pilih SATU paket sebagai bahasa utama dan paling banyak satu adegan pinjaman dari paket lain. Mencampur semuanya membuat video terasa seperti katalog efek.

| Paket | Cocok untuk | Teks | Latar dan gambar | Transisi |
|---|---|---|---|---|
| **Editorial** | karier, uang, nasihat, dokter, pengusaha | `Frasa` + `pita`, grotesk bergantian serif miring, di dada (y 1250-1450) | footage dipertegas, `Bingkai`, `Kerumunan`, `Rentang` | `kiri`, `naik`, potong antarwajah |
| **Panggung** | cerita, opini tajam, humor, motivasi | `Timbul` di atas kepala + kata kecil `Kata`, coretan tangan | `Panggung` sebagai `behind` (latar orang diganti), `bola`, `KartuMiring` | `sapu`, `turun`, `raster` |
| **Kolase** | kritik, sejarah, sekolah, sosial, istilah | `Selotip` huruf besar + serif kecil | `Kolase`: blok warna, orang hitam putih, kata raksasa, `Coret` | `naik`, `kiri`, `buka`, `raster` |
| **Meja digital** | teknologi, data, penjelasan istilah, produktivitas | `Definisi`, `Kata`, `PilKecil` | `LatarMeja`, `Meja`, `KartuMiring`, `Grafik` | `buka`, `kiri`, `naik` |
| **Sinematik** (bawaan skill) | curhat, emosi, kisah pelan | `Susun`, `W` | `Bicara`, `Siluet`, `FilmLama`, `Neon` | `kiri` pelan (`len: 0.9`), `Leak`, potong antarwajah |

## Ukuran waktu

Sudah menjadi nilai bawaan komponen. Kalau menulis gerak sendiri, pakai `masuk`, `pergi`, `Laju`, dan `Lapis` dari `./kit` (`komponen.md`, Mesin gerak).

| Gerak | Ukuran |
|---|---|
| Benda besar masuk | 0,72 dtk, 0,3 dtk di antaranya sebelum `at`; kabur searah gerak |
| Benda pergi | 0,38 dtk, makin cepat, sampai keluar layar |
| Teks masuk | tiap kata naik dari balik garis 0,46 dtk, selisih 0,06 dtk; warna aksen ke putih |
| Teks keluar | naik melewati garis 0,26-0,3 dtk, tidak memudar |
| Selotip, pil, `Tag` | pita dan tulisannya terbuka bersama 0,46 dtk, pergi 0,26-0,3 dtk |
| `naik` / `kiri` / `sapu` / `buka` | 0,72 / 0,66 / 0,84 / 0,78 dtk; 36 % di antaranya sebelum detik sambungan |
| `raster` | 0,62 dtk |
| Siluet putih pembuka | tiga kedipan @ 0,033 dtk, selang 0,033 dtk, hanya di detik pertama video |
| Huruf timbul | tiap huruf 0,52 dtk, jeda antarhuruf 0,026 dtk |
| Bingkai mengecil | penuh ke 78 % dalam 0,75 dtk, lalu tetap bergeser pelan |
| Kamera saat orang bicara | zoom keluar halus 0,9 dtk di awal klip, lalu maju 5 % sangat pelan |
| Panjang satu susunan teks | 0,8-1,6 dtk, 2-4 kata |

## Komponen

`import {...} from './modern'`

**Teks**
- `<Frasa y utama={{c, at, k?, w?}} atas?={{c, at}} bawah?={{c, at, pil?}} z out pita x>` tiga tingkat: kecil kiri atas, besar, ekor kanan bawah. Mengatur jarak sendiri.
- `<Kata c at out x y z k al pita maks warna akhir huruf>` satu frasa yang naik dari garis. Di latar terang: `akhir="#141210"`. (`Kedip` = nama lamanya, tidak lagi berkedip.)
- `<Timbul c at out x y z balik>` huruf naik berurutan, tebal seperti dicetak, gradasi aksen ke putih. Satu kata, maksimal sekali tiap 4 dtk.
- `<Rentang dari="20" ke="25" at ke_at y>` angka bergulir seperti meteran. `<Definisi judul isi at y>` judul serif + penjelasan kata demi kata. `<Nama nama jabatan at>` sekali di awal. `<PilKecil>`, `<Selotip c at x y r bg>`.

**Coretan** `<Coret j at out x y s h r col tebal>`; `j`: `lingkar` `oval` (melingkari benda), `ombak` `garis` (bawah kata), `panah`, `percik`, `gelembung`, `silang`, `hati`. Goresannya seperti spidol, `tebal` bawaan 11; jangan di bawah 8. Maksimal tiga per layar.

**Transisi**: pakai `Rangkai` (`patokan.md`, Sambungan). Bumbu:
- `<Blok at seed?>` glitch, hanya kalau diminta. Taruh di akhir `Kanvas`, ganti `seed` tiap pemakaian.
- `<Raster>` dan `<Batang at warna?>` di luar `Rangkai` membungkus adegan MASUK. Adegan masuk ditulis SETELAH adegan lama, dan `Ad` adegan lama diperpanjang sampai `at + 0.42` / `at + 0.62`, kalau tidak dasarnya hitam.

**Latar dan adegan**
- `<Panggung a warna? bola? hias? seed?>` latar grafis penuh, atau `behind={<Panggung .../>}` di `Bicara` untuk mengganti latar orangnya.
- `<Bola x y r>` bola titik berputar, petanya khayalan. `<LatarMeja warna?>` meja gelap bercahaya jendela.
- `<Kolase a b susunan="poster|sudut|belah|tumpuk|penuh" judul={{c, at}} atas label={[{c, at, x?, y?}]} tengah={<Potongan src at />} orang={{cam, clip, t0}} gambar?>` `orang` memakai potongan dari footage sendiri, tidak butuh foto. Judul 3-9 huruf, ukurannya menyesuaikan dan warnanya selalu kontras dengan alasnya. `label` tanpa `x y` duduk di tempat yang benar menurut susunannya; kalau diatur sendiri, di dada, bukan wajah.
- `<Bingkai a b isi={...}>` + teks. `isi` boleh `Kerumunan`, `Stage`, atau `<Img>`.
- `<Kerumunan a b warna? langit?>` satu orang berbeda di antara banyak orang. `<Grafik data at lilin? y h>` sebagai `behind` atau isi.
- `<KartuMiring a b isi={[{judul, sub?, at, foto?, warna?}]}>` 2-5 kartu. `<Meja a b sebar judul isi benda={[{j: 'polaroid'|'folder'|'catatan'|'pesan', teks?, sub?, foto?}]}>` 4-10 benda.
- `Bicara` punya `strobo={detik}`: orangnya berkedip jadi siluet putih, untuk detik pembuka.

```tsx
<Rangkai akhir={c.b.end} adegan={[
{a: 0, isi: <Bicara a={0} b={c.a.end} cam={{cx: 830, s: 1.9}} cam2={{s: 1.6}}>
  <Frasa y={1330} atas={{c: 'dari kecil', at: T('kecil')}} utama={{c: 'semua hal', at: T('semua'), k: 'ital'}} bawah={{c: 'aku iyain', at: T('iyain')}} />
</Bicara>},
{a: c.b.at, lewat: 'potong', isi: <Bicara a={c.b.at} b={c.b.end} cam={{cx: 830, s: 1.5}} behind={<Panggung a={T('nolong')} bola />}>
  <Kata c="aku mau" at={T('mau')} y={330} z={90} /><Timbul c="nolong" at={T('nolong')} y={560} z={300} />
</Bicara>}]} />
```

**Bunyi pendamping**: `glitch` untuk `Blok`; `kertas` untuk `Selotip`, `Kolase`, polaroid; `rana` untuk siluet pembuka dan `Bingkai`; `whoosh` untuk `kiri`, `kanan`, `sapu`, `naik`, `Batang`; `boom` pelan untuk `Timbul`; `ketik` untuk `Definisi`.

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
| Kata tanya, jeda dramatis | `LatarMeja` atau `Panggung` kosong + satu `Kata` |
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
- Wajah orang yang bicara tampil 54-66 % durasi (`patokan.md`).
- Paling banyak satu gerakan besar tiap 2 detik. Setelah momen ramai, beri satu adegan polos.
- `Blok` dan `strobo` hanya kalau diminta; `strobo` sekali per video. Jangan membuat layar penuh berkedip lebih dari 3 kali per detik: berbahaya bagi penonton epilepsi fotosensitif.
- Ganti latar (`Panggung` sebagai `behind`) hanya kalau masker rambutnya bersih; cek di ukuran penuh.
- Adegan kerumunan, grafik, dan chat adalah ilustrasi. Jangan memberi angka atau kutipan yang tidak diucapkan.
