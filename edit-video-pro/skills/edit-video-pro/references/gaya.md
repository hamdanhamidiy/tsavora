# Gaya

Paket gaya modern, waktu gerak terukur, dan cara memilih adegan: `gaya-modern.md`.

## Tipografi

| Peran | Ukuran (kanvas 1080) | Bentuk |
|---|---|---|
| Kata sambung | 62-92 | grotesk, `w` 520-640 |
| Isi kalimat | 120-190 | grotesk 760 |
| Kata rasa (mendingan, dulu, siapa) | 150-216 | serif miring `k: 'ital'` |
| Kata kunci | 220-312 | grotesk 800+, `glow` atau `tag` |
| Kata raksasa di belakang orang | 300-470 | grotesk 860, `bebas` |

- Pasangan grotesk rapat + serif miring adalah ciri utamanya. Serif miring maksimal satu per baris.
- Semua huruf kecil terasa modern dan akrab. Huruf besar hanya untuk satu kata teriakan.
- Kata muncul tepat saat diucapkan, hilang bersama di akhir gagasan (`out`), tidak satu per satu.
- Area aman Reels/TikTok 1080x1920: teks penting di antara y 200 dan y 1560, jauhkan dari 120 px sisi kanan bawah. Kata kunci pendek boleh turun sampai y 1720.
- Teks di atas baju putih atau latar terang: tambah `Vig b={0.75}` atau pindahkan.

**Ganti karakter huruf** (supaya tiap merek berbeda): `npm i @fontsource-variable/<nama>` atau `@fontsource/<nama>`, lalu salin file woff2-nya menimpa `public/fonts/it.woff2`, `iti.woff2` (miring), `is.woff2`, `isi.woff2` (serif miring). Kalau huruf itu tidak punya versi miring, salin file tegaknya. Pasangan yang cocok: Bricolage Grotesque + Instrument Serif (hangat, UMKM, makanan), Archivo + Playfair Display (mewah, properti), Space Grotesk + Fraunces (teknologi, kampus). Jalankan `cek.mjs` lagi karena lebar huruf berubah.

## Palet awal

Geser ke warna merek atau footage. Satu aksen saja.

| Suasana | gelap | terang | aksen | bahaya | aman |
|---|---|---|---|---|---|
| Studio podcast | `#070A0B` | `#F7F6F1` | `#FFE271` | `#F2281D` | `#19B26B` |
| Teknologi | `#0B0716` | `#F6F3FF` | `#7DF0C8` | `#FF5B7F` | `#3DDC97` |
| Makanan, hangat | `#140A06` | `#FFF6EA` | `#FFB347` | `#E5402A` | `#5FB760` |
| Laut, pariwisata | `#04131C` | `#F1FAFF` | `#6FE3F5` | `#FF6B4A` | `#37C6A0` |
| Mewah, properti | `#0C0B09` | `#F5F0E6` | `#D9B679` | `#B5382E` | `#6E9B75` |
| Sekolah, ceria | `#101A3A` | `#FFFDF5` | `#FFD23F` | `#FF4D4D` | `#2FCB8B` |

## Irama

- 0-2 detik: kait. Teks sudah muncul sebelum detik 0,5. Kalau kalimat pembuka aslinya datar, salin satu kalimat kuat ke depan (`"kait": true`, `materi.md`); jangan memindahkannya.
- Tiap 6-9 detik satu momen besar (kartu, HP, gir, siluet). Di antaranya tenang.
- Adegan khas ditaruh di sepertiga tengah, saat orang mulai bosan.
- Akhiri dengan kalimat yang bisa berdiri sendiri, lalu kartu penutup 1,5-2 detik.

## Transisi

Semua lewat `Rangkai` (`lewat`), lihat `patokan.md`.

| Sambungan | Pilihan |
|---|---|
| Gagasan baru, suasana sama | `naik`, atau `Leak` 'warm' / 'aksen' untuk gaya Sinematik |
| Pindah tempat atau topik | `kiri` |
| Turun ke detail atau penjelasan | `naik`; dari kartu foto: `buka` |
| Kejutan | `sapu` warna utama + `hentak` |
| Masuk ke pikiran | kamera maju ke wajah (`cam2.s` besar, `fokus`), lalu adegan grafis |
| Kalimat yang sama berlanjut | potong bersih, ubah `s` minimal 20% supaya tidak terasa melompat |

Jangan memakai transisi yang sama dua kali berturut-turut.

## Efek suara

| `k` | Pakai saat |
|---|---|
| `whoosh` | `kiri`, `kanan`, `sapu`, `naik`, kartu berbalik (`pan: [-0.8, 0.8]` mengikuti arah) |
| `cahaya` | `Leak` |
| `boom` | kata kunci menyala, kartu mendarat |
| `hentak` | siluet, kejutan; maksimal 3 per menit |
| `naik` | menuju momen besar; `t` = saat puncaknya |
| `pop`, `ketik`, `klik` | gelembung chat, mengetik, tombol (`f` mengubah nada) |
| `lonceng`, `kilau` | jawaban benar, kartu penutup |
| `neon` | lampu menyala |
| `detak` | menunggu, waktu berjalan |
| `gir`, `logam`, `proyektor` | adegan gir, film lama |
| `ombak`, `cebur`, `gelembung` | air |
| `glitch` | `Blok`, gangguan digital |
| `kertas` | selotip, kolase, polaroid |
| `rana` | siluet pembuka, bingkai foto |

`g` kosong = keras baku yang sudah seimbang. Kalau efek jatuh tepat di atas kata penting, turunkan `g` setengahnya: kata lebih penting daripada efek.
