#!/usr/bin/env python3
"""Gabungkan HTML + mesin3d.js + mesin3d.css menjadi satu berkas yang bisa dibuka langsung (klik dua kali).

    python3 gabung.py index.html hasil.html
"""
import re
import sys
from pathlib import Path

masuk, keluar = Path(sys.argv[1]), Path(sys.argv[2])
bawaan = Path(__file__).resolve().parents[1] / 'assets'


def baca(nama):
    for d in (masuk.parent, bawaan):
        if (d / nama).exists():
            return (d / nama).read_text(encoding='utf-8')
    sys.exit(f'{nama} tidak ditemukan')


html = masuk.read_text(encoding='utf-8')
css, js = baca('mesin3d.css'), baca('mesin3d.js')
nama = re.findall(r'^export (?:async )?(?:function|const) (\w+)', js, re.M)
isi = re.sub(r'^export ', '', js, flags=re.M)
# Mesin dibungkus supaya nama di dalamnya tidak bertabrakan dengan nama di halaman.
badan = isi.replace("import * as THREE from 'three';", '', 1)
bungkus = f"import * as THREE from 'three';\nconst MESIN3D = (() => {{\n{badan}\nreturn {{ {', '.join(nama)} }};\n}})();\n"
html, a = re.subn(r'<link[^>]+href="[^"]*mesin3d\.css"[^>]*>', lambda m: f'<style>\n{css}</style>', html)
pola = r"import\s*\{([^}]*)\}\s*from\s*['\"][^'\"]*mesin3d\.js['\"];?"
html, b = re.subn(pola, lambda m: bungkus + 'const {' + re.sub(r'\bas\b', ':', m.group(1)) + '} = MESIN3D;', html, count=1)
if not b:
    sys.exit('Tidak ada impor mesin3d.js di dalam HTML')
keluar.write_text(html, encoding='utf-8')
print(f'{keluar}: {len(html.encode()) // 1024} KB, css {"ikut" if a else "tidak ditautkan"}')
