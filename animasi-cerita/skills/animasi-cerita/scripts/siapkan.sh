#!/usr/bin/env bash
# bash siapkan.sh <folder-proyek>   salin mesin, pasang paket, unduh model suara di latar. Aman dijalankan ulang; cerita.js dan naskah.json tidak pernah ditimpa.
set -e
S="$(cd "$(dirname "$0")/.." && pwd)"; D="${1:?folder proyek}"; mkdir -p "$D/out" "$D/audio/sfx"
command -v ffmpeg >/dev/null || { (apt-get update -qq && apt-get install -y -qq ffmpeg) >/dev/null 2>&1 || { echo "ffmpeg belum ada dan gagal dipasang"; exit 1; }; }
rm -rf "$D/mesin" "$D/alat"; cp -r "$S/assets/proyek/mesin" "$S/assets/proyek/alat" "$S/assets/proyek/package.json" "$D/"
[ -f "$D/merk.json" ] || { if [ -f "$HOME/.config/animasi-cerita/merk.json" ]; then cp "$HOME/.config/animasi-cerita/merk.json" "$D/"; else cp "$S/assets/proyek/merk.json" "$D/"; fi; }
cd "$D"
( [ -d node_modules/three ] && [ -d node_modules/puppeteer-core ] ) || npm i --no-audit --no-fund 2>&1 | tail -1 &
( python3 -c "import numpy,scipy,sherpa_onnx,yt_dlp" 2>/dev/null || pip install -q --break-system-packages numpy scipy sherpa-onnx yt-dlp ) &
wait
python3 "$S/scripts/suara.py" --siapkan
node -e "import('./alat/bangun.mjs').then(b=>console.log('Chrome:',b.chrome()))"
echo "SIAP: $(pwd)"; echo "SKILL: $S"
