#!/usr/bin/env bash
# bash siapkan.sh <folder-proyek>   salin proyek, pasang paket dan huruf. Aman dijalankan ulang.
set -e
S="$(cd "$(dirname "$0")/.." && pwd)"; D="${1:?folder proyek}"; mkdir -p "$D"
[ -f "$D/video.json" ] || cp -r "$S/assets/proyek/." "$D/"
cd "$D"; mkdir -p public audio out hasil
command -v ffmpeg >/dev/null || { echo "ffmpeg belum ada, pasang dulu"; exit 1; }
[ -d node_modules/remotion ] || npm i --no-audit --no-fund 2>&1 | tail -1
python3 -c "import numpy,scipy" 2>/dev/null || pip install -q --break-system-packages numpy scipy || pip install -q numpy scipy
grep -q "Plus Jakarta" src/huruf.json || node huruf.mjs "Plus Jakarta Sans"
node -e "import('./browser.mjs').then(b=>console.log('Chrome:',b.chrome()??'diunduh Remotion saat render pertama'))"
echo "SIAP: $(pwd)"
