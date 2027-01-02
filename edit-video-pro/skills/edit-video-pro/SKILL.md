---
name: edit-video-pro
description: "Edit atau buat video profesional sekelas studio: reel, TikTok, Shorts, potongan podcast, iklan, promosi, video penjelasan. Satu perintah menuntun dari video mentah sampai jadi: transkrip, teks bergerak yang pas dengan suara, kamera dan transisi modern, kolase foto hitam putih, grafik, peta, chat, efek suara, lalu pemeriksa mutu. Pakai tiap kali user mengirim video atau rekaman untuk diedit, minta video dibuat lebih HD, lebih menarik, atau lebih modern, minta teks, caption, animasi, atau transisi pada video, minta meniru gaya video referensi, atau minta video baru dari ide atau naskah, walau skill ini tidak disebut."
---

# Edit Video Pro

User mengirim video atau satu kalimat ide, lalu menerima video jadi. Letak teks, waktu, kamera, transisi, warna, dan efek suara **dihitung oleh mesin skill ini**. Tugasmu tiga: merapikan ucapan, memilih gambar yang mewakili arti kalimat, dan melihat hasilnya dengan jujur.

## Alur: satu perintah, diulang sampai SELESAI

`S` = folder skill ini (tempat file ini berada).

```bash
python3 $S/scripts/jalan.py /jalur/video.mp4     # mulai
python3 $S/scripts/jalan.py                      # lanjut, atau setelah memperbaiki sesuatu
python3 $S/scripts/jalan.py --oke                # setelah bagianmu beres
```

Kerjakan persis yang dicetaknya, lalu jalankan lagi. Ada lima macam jawaban:

| Yang tercetak | Yang kamu lakukan |
|---|---|
| `MASIH BERJALAN` | Jalankan perintah yang sama lagi. Ini bukan kegagalan. Jangan menutup balasan sebelum SELESAI: pekerjaannya ikut berhenti |
| `=== GILIRANMU: ... ===` | Kerjakan yang diminta, lalu `--oke` |
| `GAGAL: ...` | Perbaiki yang disebut, lalu jalankan tanpa `--oke` |
| `MESIN INI TIDAK SANGGUP MERENDER` | Berhenti dan katakan ke user. Baca `references/mesin.md` |
| `SELESAI` | Kirim file yang disebut |

Pilihan saat mulai: `--suasana hangat|tegas|tenang|ceria|gelap` (pilih dari isi videonya), `--ukuran tegak|mendatar` (bawaan: mengikuti videonya), `--4k` (bawaan 1080p; 4K sekitar empat kali lebih lama), `--bahasa id`, `--proyek nama` (satu folder per video), `--tunggu 500` kalau satu perintah boleh berjalan lama. Tanpa rekaman: tulis naskah ucapannya di `naskah.txt`, lalu `jalan.py --naskah naskah.txt`.

Bertanya hanya kalau topik atau bahannya tidak ada, satu kali. Di awal, sebutkan rencana dalam 2-3 baris lalu langsung kerjakan.

## Tiga giliranmu

**1. UCAPAN** (`ucapan.txt`). Betulkan ejaan sampai tiap kalimat masuk akal dibaca: teks inilah yang tampil di layar. Nama orang dan istilah paling sering salah dengar. Semua isi dipertahankan; yang dibuang hanya salah ngomong yang diulang dan basa-basi.

**2. RENCANA** (`rencana.json`). Sudah terisi dan sudah bisa dirender. Baca `references/rencana.md`, lalu buat lebih pas dengan artinya:
- kata kunci `*...*` = kata yang kalau dibaca sendiri sudah menyampaikan maksud kalimat itu;
- `jenis` adegan mengikuti arti kalimat;
- sepertiga sampai setengah adegan berisi foto atau benda yang **mewakili kalimatnya**.

**3. LIHAT** (`out/lihat.jpg`). Buka gambarnya. Periksa adegan satu per satu. Yang kurang diubah di `rencana.json`, bukan dibiarkan.

## Aturan tetap

- **Jangan mengganti mesinnya.** Tidak ada ffmpeg drawtext, moviepy, PIL, CapCut, atau render buatan sendiri, walau terasa lebih cepat. Hasilnya tidak akan setara.
- **Jangan menyunting `src/Main.tsx`.** Ia ditulis ulang dari `rencana.json`. Adegan khas: `src/khusus.tsx`, caranya di `references/rencana.md`.
- **Jangan melewati pemeriksa.** Semua angka 1 adalah kegagalan yang harus diperbaiki.
- Tanpa backsound, kecuali user mengirim lagunya dan meminta dipasang.
- Teks layar = kata yang benar-benar diucapkan. Jangan membuat orang nyata seolah mengatakan hal yang tidak ia katakan. Jangan mengarang angka, testimoni, atau klaim.
- Jangan memakai lagu, logo, atau karakter milik orang lain yang tidak diberikan user.

## Revisi

| User minta | Yang diubah |
|---|---|
| Ganti gambar, kata besar, atau adegan | baris itu di `rencana.json` |
| Salah ejaan di layar | `ucapan.txt`, lalu kata yang sama di `rencana.json` |
| Buang atau kembalikan ucapan | tanda `-` di `ucapan.txt`, lalu sesuaikan `rencana.json` |
| Warna atau suasana lain | `tema` di `project.json` (`references/gaya.md`) |
| Efek suara sendiri | `audio.sfx` di `project.json` dengan `"tetap": true` supaya tidak ditimpa |

Setelah itu jalankan `jalan.py` lagi; hanya bagian yang berubah yang dikerjakan ulang.

## Menutup

Kirim videonya. Balasan pendek dalam bahasa user: apa yang dibuat, bagian yang ilustrasi (chat, grafik, benda), ucapan yang dibuang dan alasannya, lalu minta ia mendengarkan sekali. Kalau ada pemeriksa yang belum lolos, sebutkan. Kalau 4K dari rekaman 1080p: itu penajaman, bukan detail baru.

## Bacaan lain, hanya kalau perlu

| Kapan | Berkas |
|---|---|
| Menyusun rencana adegan | `references/rencana.md` |
| ChatGPT, Codex, Gemini, mesin kurang sesuatu | `references/mesin.md` |
| Mencari dan memotong foto | `references/foto-asli.md` |
| Memilih mana yang dibuang dari rekaman panjang | `references/materi.md` |
| Ada yang gagal atau terlihat aneh | `references/masalah.md` |
| User mengirim video referensi, atau minta kendali penuh | `references/manual.md`, `references/patokan.md` |
| Adegan 3D | `references/tiga-dimensi.md` |
