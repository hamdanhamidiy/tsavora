#!/usr/bin/env python3
"""Jadikan halaman satu berkas HTML: CSS, JS, mesin 3D, foto, dan huruf masuk ke dalamnya. Tinggal diklik dua kali atau dikirim lewat chat.

    python3 gabung.py index.html hasil.html [--tanpa-foto] [--tanpa-internet]

Foto dari internet (Unsplash dan lainnya) dan Google Fonts diunduh lalu ditanam, jadi halaman tetap utuh tanpa sinyal.
--tanpa-internet membiarkan keduanya sebagai tautan. three.js selalu tetap diambil dari internet.
"""
import base64
import html as entitas
import mimetypes
import re
import sys
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

arg = [a for a in sys.argv[1:] if not a.startswith('--')]
if len(arg) != 2:
    sys.exit(__doc__)
masuk, keluar = Path(arg[0]), Path(arg[1])
ASET = Path(__file__).resolve().parents[1] / 'assets'
FOTO, LUAR = '--tanpa-foto' not in sys.argv, '--tanpa-internet' not in sys.argv
BATAS = 8_000_000
# Google Fonts hanya memberi woff2 kepada peramban baru.
PERAMBAN = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36'}
hilang, gagal, cache = [], {}, {}


def unduh(alamat):
    """Isi dan jenis sebuah alamat; None kalau gagal. Hasil disimpan supaya tidak diunduh dua kali."""
    if alamat in cache:
        return cache[alamat]
    hasil = None
    for _ in range(2):
        try:
            with urllib.request.urlopen(urllib.request.Request(alamat, headers=PERAMBAN), timeout=25) as r:
                isi = r.read(BATAS + 1)
                if len(isi) > BATAS:
                    gagal[alamat] = 'lebih dari 8 MB'
                else:
                    hasil = isi, r.headers.get_content_type()
                    gagal.pop(alamat, None)
            break
        except Exception as e:  # alamat salah, luring, atau jaringan dibatasi
            gagal[alamat] = str(getattr(e, 'reason', e))[:80]
    cache[alamat] = hasil
    return hasil


def kecilkan(alamat):
    """Unsplash bisa memberi WebP selebar yang dibutuhkan."""
    alamat = entitas.unescape(alamat.strip())
    if alamat.startswith('//'):
        alamat = 'https:' + alamat
    u = urllib.parse.urlsplit(alamat)
    if u.hostname != 'images.unsplash.com':
        return alamat
    q = dict(urllib.parse.parse_qsl(u.query))
    lebar = int(q['w']) if q.get('w', '').isdigit() else 1600
    q.pop('auto', None)
    q.update(w=str(min(lebar, 1600)), fm='webp', q='72')
    q.setdefault('fit', 'max')
    return urllib.parse.urlunsplit(u._replace(query=urllib.parse.urlencode(q)))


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
    alamat = alamat.strip()
    if re.match(r'(?:https?:)?//', alamat):
        isi = LUAR and unduh(kecilkan(alamat))
        if not isi:
            return alamat
        if not re.match(r'(?:image|video|audio|font)/', isi[1]):
            gagal[kecilkan(alamat)] = f'isinya {isi[1]}, bukan gambar'
            return alamat
        return f'data:{isi[1]};base64,{base64.b64encode(isi[0]).decode()}'
    p = jalur(alamat)
    if not p:
        return alamat
    if p not in cache:
        jenis = mimetypes.guess_type(p.name)[0] or {'.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2'}.get(p.suffix, 'application/octet-stream')
        cache[p] = f'data:{jenis};base64,{base64.b64encode(p.read_bytes()).decode()}'
    return cache[p]


def isi_url(teks):
    return re.sub(r'url\((["\']?)(?!data:|#|%23)([^)"\']+)\1\)', lambda m: f'url({data(m[2])})', teks)


def huruf(alamat):
    """Google Fonts menjadi @font-face yang membawa hurufnya sendiri. Hanya huruf Latin; berat yang berkasnya sama digabung."""
    lembar = unduh(entitas.unescape(alamat))
    if not lembar:
        return None
    teks, kumpul = lembar[0].decode('utf-8'), {}
    # Google menandai tiap potongan aksara dengan komentar /* latin */, /* cyrillic */, dan seterusnya.
    potong = re.findall(r'(?:/\*\s*([\w-]+)\s*\*/\s*)?@font-face\s*\{(.*?)\}', teks, re.S)
    for aksara, badan in potong:
        if aksara and aksara != 'latin':
            continue
        sifat = dict(re.findall(r'([\w-]+)\s*:\s*([^;]+);', badan))
        url = re.search(r'url\(([^)]+)\)', sifat.get('src', ''))
        if url:
            kumpul.setdefault((url[1].strip('"\''), sifat.get('font-family'), sifat.get('font-style', 'normal')), []).append(sifat)
    keluaran = []
    for (url, keluarga, gaya), daftar in kumpul.items():
        isi = unduh(url)
        if not isi:
            return None
        berat = sorted(int(b) for s in daftar for b in re.findall(r'\d+', s.get('font-weight', '400')))
        rentang = f'{berat[0]} {berat[-1]}' if berat[0] != berat[-1] else str(berat[0])
        lebar = f"font-stretch:{daftar[0]['font-stretch']};" if 'font-stretch' in daftar[0] else ''
        keluaran.append(f'@font-face{{font-family:{keluarga};font-style:{gaya};font-weight:{rentang};{lebar}font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode(isi[0]).decode()}) format("woff2")}}')
    return '\n'.join(keluaran) or None


def css(m):
    a = re.search(r'href="([^"]+)"', m[0])
    if not a or 'stylesheet' not in m[0]:
        return m[0]
    if re.match(r'(?:https?:)?//fonts\.googleapis\.com/', a[1]):
        isi = LUAR and huruf('https:' + a[1] if a[1].startswith('//') else a[1])
        return f'<style>\n{isi}\n</style>' if isi else m[0]
    p = jalur(a[1])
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
if FOTO:
    if LUAR:  # unduh bersamaan; sesudah ini semuanya tinggal diambil dari simpanan
        alamat = re.findall(r'<(?:img|video|source|audio)\b[^>]*?\b(?:src|poster)="((?:https?:)?//[^"]+)"', html) + re.findall(r'url\(["\']?((?:https?:)?//[^)"\']+)', html)
        for isi in re.findall(r'data-(?:intip|jejak)="([^"]+)"', html):
            alamat += [x for x in re.split(r'[,|](?=https?:|//)', isi) if re.match(r'(?:https?:)?//', x)]
        with ThreadPoolExecutor(8) as kolam:
            list(kolam.map(unduh, {kecilkan(a) for a in alamat}))
    html = re.sub(r'\s(?:srcset|sizes)="[^"]*"', '', html)
    html = re.sub(r'(<(?:img|video|source|audio)\b[^>]*?\b(?:src|poster)=")([^"]+)"', lambda m: f'{m[1]}{data(m[2])}"', html)
    html = re.sub(r'(data-intip=")([^"]+)"', lambda m: f'{m[1]}{data(m[2])}"', html)
    # Jejak kursor memuat beberapa foto; data URI dan alamat Unsplash bisa berisi koma, jadi pemisahnya diganti tanda |
    html = re.sub(r'(data-jejak=")([^"]+)"', lambda m: m[1] + '|'.join(data(x) for x in re.split(r'\||,(?=\s*(?:https?:|//|[\w./-]+\.\w{3,4}(?:,|\||$)))', m[2])) + '"', html)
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
if not re.search(r'<link\b[^>]*fonts\.googleapis\.com/css', html):  # huruf sudah di dalam, sambungan awal tidak perlu
    html = re.sub(r'<link\b[^>]*preconnect[^>]*fonts\.g[^>]*>\n?|<link\b[^>]*fonts\.g[^>]*preconnect[^>]*>\n?', '', html)
html = re.sub(r'<script\b([^>]*?)\bsrc="([^"]+)"[^>]*>\s*</script>', js, html)
if akhir:
    html = html.replace('</body>', '\n'.join(akhir) + '\n</body>', 1) if '</body>' in html else html + '\n'.join(akhir)
keluar.write_text(html, encoding='utf-8')
print(f'{keluar}: {len(html.encode()) // 1024} KB')
if gagal:
    print(f'PERINGATAN: {len(gagal)} alamat belum tertanam dan masih butuh internet saat halaman dibuka:')
    for a, sebab in gagal.items():
        print(f'  {a[:110]}  ({sebab})')
    print('Buka halamannya di peramban. Kalau fotonya muncul, aman dikirim; kalau kosong, ganti nomor fotonya.')
if hilang:
    sys.exit('Berkas ini tidak ditemukan dan belum ikut: ' + ', '.join(sorted(set(hilang))))
