# Render klip #264 di cloud
Semua perintah dijalankan dari folder repo ini. Transkrip, potongan, adegan (`src/Main.tsx`) dan suara (`out/mix.wav`) sudah jadi: jangan diubah kecuali ada cacat nyata.

1. Pasang: `ffmpeg`, `npm ci`, `pip install numpy opencv-python-headless onnxruntime scipy`.
2. Footage: `MODEL_DIR=model python3 scripts/footage.py` (model `rvm.onnx` sudah ada). Bisa per klip: `python3 scripts/footage.py g2 j`. Jalankan beberapa klip berbarengan sesuai jumlah inti dan RAM, lalu sekali lagi tanpa argumen untuk memastikan semua "sudah".
3. `npx tsc -p .` bersih, `node cek.mjs` BERSIH, lalu `node still.mjs <detik...>` dan lihat `out/lihat.jpg`: teks tidak menutup wajah, ejaan benar.
4. `node render.mjs --skala 1 --menit 9` diulang sampai `SELESAI RENDER`.
5. `python3 scripts/gabung.py --skala 1`, `python3 scripts/qc.py`, lihat `out/qc.jpg`.
6. Salin hasil 1080p ke `hasil/klip264-1080p.mp4` dan lembar periksa ke `hasil/qc.jpg`. Commit dan push HANYA isi `hasil/` dan perbaikan kode ke branch `hasil-264`. File harus di bawah 100 MB.
