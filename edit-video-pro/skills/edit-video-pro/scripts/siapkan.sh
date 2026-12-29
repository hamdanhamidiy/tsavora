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
echo "SIAP: $(pwd)"
