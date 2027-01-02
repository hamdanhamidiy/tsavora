#!/usr/bin/env python3
"""Jadikan halaman satu berkas HTML: CSS, JS, mesin 3D, dan foto lokal masuk ke dalamnya. Tinggal diklik dua kali atau dikirim lewat chat.

    python3 gabung.py index.html hasil.html [--tanpa-foto]

Font Google dan three.js tetap diambil dari internet.
"""
import base64
import mimetypes
import re
import sys
from pathlib import Path

arg = [a for a in sys.argv[1:] if not a.startswith('--')]
if len(arg) != 2:
    sys.exit(__doc__)
masuk, keluar = Path(arg[0]), Path(arg[1])
ASET = Path(__file__).resolve().parents[1] / 'assets'
hilang, cache = [], {}


def jalur(alamat):
    """Berkas lokal untuk sebuah alamat; mesin yang tidak ada di proyek diambil dari skill."""
    alamat = alamat.split('?')[0].split('#')[0]
    if not alamat or re.match(r'(?:[a-z]+:|//|#)', alamat):
        return None
    for p in (masuk.parent / alamat, ASET / Path(alamat).name):
        if p.is_file():
            return p
    hilang.append(alamat)
    return None


def data(alamat):
    p = jalur(alamat.strip())
    if not p:
        return alamat
    if p not in cache:
        jenis = mimetypes.guess_type(p.name)[0] or {'.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2'}.get(p.suffix, 'application/octet-stream')
        cache[p] = f'data:{jenis};base64,{base64.b64encode(p.read_bytes()).decode()}'
    return cache[p]


def isi_url(teks):
    return re.sub(r'url\((["\']?)(?!data:|https?:|#|%23)([^)"\']+)\1\)', lambda m: f'url({data(m[2])})', teks)


def css(m):
    a = re.search(r'href="([^"]+)"', m[0])
    p = a and 'stylesheet' in m[0] and jalur(a[1])
    return f'<style>\n{isi_url(p.read_text(encoding="utf-8"))}\n</style>' if p else m[0]


def js(m):
    p = jalur(m[2])
    if not p:
        return m[0]
    isi = p.read_text(encoding='utf-8').replace('</script', '<\\/script')
    if 'type="module"' in m[1]:
        return f'<script type="module">\n{isi}\n</script>'
    # Skrip biasa dipindah ke akhir halaman supaya berjalan setelah isi halaman ada, sama seperti defer.
    akhir.append(f'<script>\n{isi}\n</script>')
    return ''


html, akhir = masuk.read_text(encoding='utf-8'), []
if '--tanpa-foto' not in sys.argv:
    html = re.sub(r'(<(?:img|video|source|audio)\b[^>]*?\b(?:src|poster)=")([^"]+)"', lambda m: f'{m[1]}{data(m[2])}"', html)
    html = re.sub(r'(data-intip=")([^"]+)"', lambda m: f'{m[1]}{data(m[2])}"', html)
    # Jejak kursor memuat beberapa foto; data URI berisi koma, jadi pemisahnya diganti tanda |
    html = re.sub(r'(data-jejak=")([^"]+)"', lambda m: m[1] + '|'.join(data(x) for x in re.split(r'[,|]', m[2])) + '"', html)
    html = re.sub(r'(<style\b[^>]*>)(.*?)(</style>)', lambda m: m[1] + isi_url(m[2]) + m[3], html, flags=re.S)
    html = re.sub(r'(style=")([^"]*url\([^"]*)"', lambda m: m[1] + isi_url(m[2]) + '"', html)
pola3d = r"import\s*\{([^}]*)\}\s*from\s*['\"][^'\"]*mesin3d\.js['\"];?"
if re.search(pola3d, html):
    mesin = jalur('mesin3d.js').read_text(encoding='utf-8')
    nama = re.findall(r'^export (?:async )?(?:function|const) (\w+)', mesin, re.M)
    badan = re.sub(r'^export ', '', mesin, flags=re.M).replace("import * as THREE from 'three';", '', 1)
    # Mesin dibungkus supaya nama di dalamnya tidak bertabrakan dengan nama di halaman.
    bungkus = f"import * as THREE from 'three';\nconst MESIN3D = (() => {{\n{badan}\nreturn {{ {', '.join(nama)} }};\n}})();\n"
    html = re.sub(pola3d, lambda m: bungkus + 'const {' + re.sub(r'\bas\b', ':', m[1]) + '} = MESIN3D;', html, count=1)
html = re.sub(r'<link\b[^>]*>', css, html)
html = re.sub(r'<script\b([^>]*?)\bsrc="([^"]+)"[^>]*>\s*</script>', js, html)
if akhir:
    html = html.replace('</body>', '\n'.join(akhir) + '\n</body>', 1) if '</body>' in html else html + '\n'.join(akhir)
keluar.write_text(html, encoding='utf-8')
print(f'{keluar}: {len(html.encode()) // 1024} KB')
if hilang:
    sys.exit('Berkas ini tidak ditemukan dan belum ikut: ' + ', '.join(sorted(set(hilang))))
