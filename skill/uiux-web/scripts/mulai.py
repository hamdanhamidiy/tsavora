#!/usr/bin/env python3
"""Salin satu kerangka beserta mesin dan foto contohnya ke folder proyek, siap diisi.

    python3 mulai.py jasa folder-proyek          (pilihan: rasa jasa tempat produk energi editorial sinematik aplikasi 3d)
"""
import re
import shutil
import sys
from pathlib import Path

ASET = Path(__file__).resolve().parents[1] / 'assets'
PILIHAN = {p.stem: p for p in sorted((ASET / 'kerangka').glob('*.html'))} | {'3d': ASET / 'contoh-3d.html'}

if len(sys.argv) != 3 or sys.argv[1] not in PILIHAN:
    sys.exit(f'Pakai: python3 mulai.py <{"|".join(PILIHAN)}> <folder-proyek>')
sumber, tujuan = PILIHAN[sys.argv[1]], Path(sys.argv[2])
if (tujuan / 'index.html').exists():
    sys.exit(f'{tujuan}/index.html sudah ada, tidak ditimpa. Pilih folder lain.')
html = sumber.read_text(encoding='utf-8').replace('"../', '"')
tujuan.mkdir(parents=True, exist_ok=True)
(tujuan / 'index.html').write_text(html, encoding='utf-8')
ikut = [n for n in ('studio.css', 'studio.js', 'cahaya.js', 'lensa.js', 'mesin3d.js', 'mesin3d.css') if n in html]
for n in ikut:
    shutil.copyfile(ASET / n, tujuan / n)
foto = sorted(set(re.findall(r'foto/([\w-]+\.(?:webp|jpg|png))', html)))
if foto:
    (tujuan / 'foto').mkdir(exist_ok=True)
for n in foto:
    shutil.copyfile(ASET / 'kerangka/foto' / n, tujuan / 'foto' / n)
print(f'{tujuan}/index.html siap. Mesin: {", ".join(ikut)}. Foto contoh yang harus diganti: {len(foto)}.')
