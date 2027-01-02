#!/usr/bin/env bash
# bash siapkan.sh <folder-proyek>   memasang alat yang kurang (ffmpeg, modul python, model suara). Boleh dilewati: kerja.mjs memeriksa dan menyebut sendiri yang kurang.
S="$(cd "$(dirname "$0")/.." && pwd)"; D="${1:?folder proyek}"; mkdir -p "$D/out" "$D/audio/sfx"
pasang() { python3 -m pip install -q "$@" 2>/dev/null || python3 -m pip install -q --break-system-packages "$@"; }
command -v ffmpeg >/dev/null || { (apt-get update -qq && apt-get install -y -qq ffmpeg) >/dev/null 2>&1 || echo "ffmpeg belum ada dan gagal dipasang"; }
python3 -c "import numpy,scipy" 2>/dev/null || pasang numpy scipy || echo "numpy dan scipy gagal dipasang"
python3 -c "import sherpa_onnx,yt_dlp" 2>/dev/null || pasang sherpa-onnx yt-dlp || echo "sherpa-onnx dan yt-dlp gagal dipasang (hanya untuk suara dan riset)"
python3 "$S/scripts/suara.py" --siapkan || echo "model suara belum terunduh (perlu internet sekali)"
echo "SIAP. Lanjut: node $S/scripts/kerja.mjs $D"
