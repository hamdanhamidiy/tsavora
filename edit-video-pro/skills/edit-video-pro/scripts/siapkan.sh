#!/usr/bin/env bash
# bash siapkan.sh <folder-proyek>   salin template, pasang paket, buat efek cahaya. Aman dijalankan ulang.
set -e
S="$(cd "$(dirname "$0")/.." && pwd)"; D="${1:?folder proyek}"; mkdir -p "$D"
[ -f "$D/project.json" ] || cp -r "$S/assets/template/." "$D/"
cd "$D"; mkdir -p media/fx media/gambar audio out
command -v ffmpeg >/dev/null || { echo "ffmpeg belum ada"; exit 1; }
[ -d node_modules/remotion ] || npm i --no-audit --no-fund 2>&1 | tail -1
python3 -c "import cv2,numpy,scipy,onnxruntime,sherpa_onnx" 2>/dev/null || pip install -q --break-system-packages opencv-python-headless numpy scipy onnxruntime sherpa-onnx
[ -f media/fx/neon_off.jpg ] || python3 "$S/scripts/fx.py"
node -e "import('./browser.mjs').then(b=>console.log('Chrome:',b.chrome()??'diunduh Remotion saat render pertama'))"
# foto dicari di Pexels: kalau jaringannya menolak, ketahuan sekarang, bukan di tengah pengerjaan
case "$(curl -s -o /dev/null -m 12 -w '%{http_code}' https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg?w=80)" in
  200) echo "Foto: Pexels bisa diakses" ;;
  *) echo "Foto: images.pexels.com TIDAK BISA DIAKSES dari sini. Beri tahu user sekarang: izinkan images.pexels.com di pengaturan jaringan, atau kirim 10-18 foto sendiri. Sebelum itu pakai potongan dari footage, Peta, Seharian, dan grafik" ;;
esac
echo "SIAP: $(pwd)"
