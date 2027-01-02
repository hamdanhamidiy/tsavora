#!/usr/bin/env python3
"""Bangun ulang berkas turunan setelah skill diubah: bengkel.html, versi chat, dan zip.

    python3 skill/alat/bangun.py
"""
import html as H
import json
import re
import zipfile
from pathlib import Path

SKILL = Path(__file__).resolve().parents[1]
INTI, ALAT = SKILL / 'uiux-web', SKILL / 'alat'
ASET = INTI / 'assets'


def teks(p):
    return p.read_text(encoding='utf-8')


def contoh():
    """Kalimat bawaan kerangka, dipakai pemeriksa untuk mengenali isi yang belum diganti."""
    hasil = []
    for p in sorted((ASET / 'kerangka').glob('*.html')):
        badan = re.sub(r'<!--.*?-->|<(script|style|svg)[\s\S]*?</\1>', '', teks(p), flags=re.S)
        for t in re.split(r'<[^>]+>', badan):
            k = re.sub(r'\s+', ' ', H.unescape(t)).strip().lower()
            if len(k) >= 26 and k not in hasil:
                hasil.append(k)
    return hasil


mesin = {n: teks(ASET / n) for n in ('studio.css', 'studio.js', 'cahaya.js', 'lensa.js', 'mesin3d.css', 'mesin3d.js')}
bahan = json.dumps({'mesin': mesin, 'inti': teks(INTI / 'scripts/periksa-inti.js'), 'contoh': contoh()}, ensure_ascii=False).replace('<', '\\u003c')
(ASET / 'bengkel.html').write_text(teks(ALAT / 'bengkel.sumber.html').replace('{{BAHAN}}', bahan), encoding='utf-8')
print('bengkel.html', (ASET / 'bengkel.html').stat().st_size // 1024, 'KB')

pola = ALAT / 'chat.sumber.md'
if pola.exists():
    foto, panduan = teks(INTI / 'references/foto.md'), teks(INTI / 'SKILL.md')
    bidang = '\n'.join(b for b in panduan.splitlines() if re.match(r'\| [^|]+ \| `\w+` \| `#', b))
    # Versi chat cukup lima foto pertama tiap bidang
    ringkas = '\n'.join(', '.join(b.split(', ')[:5]) for b in foto[foto.index('## Daftar kode'):].splitlines()[1:] if b.startswith('**'))
    contoh_chat = teks(ALAT / 'chat.contoh.html').replace('{{MINI_CSS}}', teks(ALAT / 'mini.css').strip()).replace('{{MINI_JS}}', teks(ALAT / 'mini.js').strip())
    chat = teks(pola).replace('{{CONTOH}}', contoh_chat.strip()).replace('{{BIDANG}}', bidang).replace('{{FOTO}}', ringkas)
    chat = re.sub(r'\{\{F_([^}]+)\}\}', lambda m: re.search(re.escape(m[1]) + r' `([\w-]+)`', foto)[1], chat)
    (SKILL / 'uiux-web-untuk-chat.md').write_text(chat, encoding='utf-8')
    print('uiux-web-untuk-chat.md', len(chat), 'karakter')

tujuan = SKILL / 'uiux-web.zip'
with zipfile.ZipFile(tujuan, 'w', zipfile.ZIP_DEFLATED) as z:
    for p in sorted(INTI.rglob('*')):
        if p.is_dir() or '__pycache__' in p.parts or p.name == '.DS_Store':
            continue
        info = zipfile.ZipInfo(str(p.relative_to(SKILL)), (2027, 1, 1, 0, 0, 0))
        info.external_attr = 0o100644 << 16
        info.compress_type = zipfile.ZIP_DEFLATED
        z.writestr(info, p.read_bytes())
print('uiux-web.zip', tujuan.stat().st_size // 1024, 'KB')
