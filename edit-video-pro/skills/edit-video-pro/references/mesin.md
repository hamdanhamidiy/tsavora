# Menjalankan skill ini di berbagai aplikasi

Mutu video ditentukan oleh mesin render di skill ini, bukan oleh model yang menjalankannya. Jadi pertanyaan pertama selalu: **apakah aplikasinya bisa menjalankan mesin itu?**

```bash
python3 $S/scripts/jalan.py --cek-mesin
```

Yang dibutuhkan: terminal, Node.js 18+, ffmpeg, Python 3.9+, ruang 4 GB, dan internet ke `registry.npmjs.org`, `pypi.org`, `files.pythonhosted.org`, `github.com`, `release-assets.githubusercontent.com` (model suara dan pemotong orang). Kalau Chrome belum ada: `remotion.media` atau `storage.googleapis.com`. Untuk foto: `images.pexels.com`.

| Aplikasi | Render penuh | Cara memasang |
|---|---|---|
| Claude Code (terminal, desktop, atau web) | Bisa | Salin folder ini ke `.claude/skills/edit-video-pro` di proyek, atau `~/.claude/skills/` |
| Codex (terminal, IDE) di komputer sendiri | Bisa | Salin folder ini ke `.agents/skills/edit-video-pro` di proyek, atau `~/.agents/skills/` |
| Codex di cloud | Bisa kalau internetnya diizinkan | Sama; lalu lihat "Codex cloud" di bawah |
| Gemini CLI di komputer sendiri | Bisa | Salin folder ini ke `.gemini/skills/edit-video-pro` atau `~/.gemini/skills/` |
| Aplikasi Gemini (web, HP) | **Tidak**: skrip yang butuh internet tidak didukung di sana | Hanya untuk menyusun rencana |
| ChatGPT di obrolan biasa | **Umumnya tidak**: pemasangan paket dan unduhan model sering diblokir | Jalankan `--cek-mesin`; kalau tidak sanggup, hanya untuk menyusun rencana |

**Codex cloud.** Di pengaturan environment, isi skrip setup (`apt-get update && apt-get install -y ffmpeg`, lalu `bash <folder skill>/scripts/siapkan.sh video`) dan izinkan internet untuk semua alamat di atas. Tanpa itu, unduhan gagal di tengah jalan.

## Kalau mesinnya tidak sanggup

Membuat versi sederhana dengan ffmpeg atau moviepy **bukan** pilihan: itulah sebab hasil di aplikasi lain terlihat jauh lebih jelek. Lakukan ini:

1. Katakan apa yang kurang, dengan bahasa biasa.
2. Kalau user punya naskah atau transkrip, susun `rencana.json` mengikuti `references/rencana.md`. Tanpa `words.json`, `python3 $S/scripts/rencana.py --periksa` tetap memeriksa jenis, varian, isian, dan tanda teksnya.
3. Serahkan `rencana.json`. Di mesin yang sanggup: `jalan.py video.mp4`, lalu saat giliran RENCANA ganti isinya dengan berkas itu dan `--oke`. Hasilnya sama, siapa pun yang menyusun rencananya.

## Perintah dibatasi waktu

`jalan.py` berhenti menunggu sesudah 100 detik dan pekerjaannya berlanjut di belakang. Batas lebih pendek: `--tunggu 40`. Lebih longgar: `--tunggu 500`. Kalau aplikasinya mematikan proses di belakang, tidak apa-apa: langkah yang terputus dilanjutkan dari titik terakhir saat perintahnya diulang.
