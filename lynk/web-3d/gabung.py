"""python3 gabung.py -> tsavora-studio.html: satu berkas berisi gaya, mesin, huruf, dan semua gambar, siap diunggah ke mana saja."""
import base64, json, re
from pathlib import Path
d = Path(__file__).parent; html = (d / 'index.html').read_text()
JENIS = {'jpg': 'image/jpeg', 'webp': 'image/webp', 'woff2': 'font/woff2'}
data = lambda p: f'data:{JENIS[p.suffix[1:]]};base64,' + base64.b64encode(p.read_bytes()).decode()
def modul(berkas):  # modul tanpa impor -> fungsi yang mengembalikan ekspornya
    js = (d / berkas).read_text(); nama = re.findall(r'^export (?:async )?(?:function|const) (\w+)', js, re.M)
    return '(() => {\n%s\nreturn { %s };\n})()' % (re.sub(r'^export ', '', js, flags=re.M), ', '.join(nama))
html, a = re.subn(r'<link rel="stylesheet" href="([\w-]+\.css)">', lambda m: f'<style>\n{(d / m[1]).read_text()}</style>', html)
html, b = re.subn(r"import (\{[^}]*\}) from '\./([\w-]+\.js)';", lambda m: f'const {m[1]} = {modul(m[2])};', html)
assert (a, b) == (2, 2)
film = [data(p) for p in sorted((d / 'aset/film').glob('*.webp'))]
html = html.replace('<script type="module">', '<script>window.FILM = ' + json.dumps(film) + ';</script>\n<script type="module">', 1)
html = re.sub(r'aset/(?:(?:foto|film|huruf)/)?[\w-]+\.(?:jpg|webp|woff2)', lambda m: data(d / m[0]), html)
(d / 'tsavora-studio.html').write_text(html); print(len(html) // 1024, 'KB')
