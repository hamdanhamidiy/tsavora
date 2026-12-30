"""python3 gabung.py -> tsavora-studio.html: satu berkas berisi mesin 3D, benda proyek, dan semua aset, siap diunggah ke mana saja."""
import base64, json, re
from pathlib import Path
d = Path(__file__).parent; html, css = ((d / n).read_text() for n in ('index.html', 'mesin3d.css'))
def modul(berkas, wadah):
    js = (d / berkas).read_text(); nama = re.findall(r'^export (?:async )?(?:function|const) (\w+)', js, re.M)
    js = re.sub(r"^import \* as THREE from 'three';\n", '', js, flags=re.M)
    js = re.sub(r"^import \{([^}]*)\} from '\./mesin3d\.js';", r'const {\1} = MESIN3D;', js, flags=re.M)
    return 'const %s = (() => {\n%s\nreturn { %s };\n})();\n' % (wadah, re.sub(r'^export ', '', js, flags=re.M), ', '.join(nama))
kepala = "import * as THREE from 'three';\n" + modul('mesin3d.js', 'MESIN3D') + modul('karya3d.js', 'KARYA3D')
html, a = re.subn(r'<link[^>]+mesin3d\.css[^>]*>', lambda m: f'<style>\n{css}</style>', html)
html, b = re.subn(r"import \{([^}]*)\} from '\./mesin3d\.js';", lambda m: kepala + 'const {' + m[1] + '} = MESIN3D;', html)
html, c = re.subn(r"import \{([^}]*)\} from '\./karya3d\.js';", lambda m: 'const {' + m[1] + '} = KARYA3D;', html)
html, e = re.subn(r'<link[^>]+gerak\.css[^>]*>', lambda m: f"<style>\n{(d / 'gerak.css').read_text()}</style>", html)
html, f = re.subn(r"import \{([^}]*)\} from '\./gerak\.js';", lambda m: modul('gerak.js', 'GERAK') + 'const {' + m[1] + '} = GERAK;', html)
assert a == b == c == e == f == 1
JENIS = {'jpg': 'image/jpeg', 'webp': 'image/webp', 'json': 'application/json', 'glb': 'model/gltf-binary'}
film = [f'data:image/webp;base64,' + base64.b64encode(p.read_bytes()).decode() for p in sorted((d / 'aset/film').glob('*.webp'))]
html = html.replace('<script type="module">', '<script>window.FILM = ' + json.dumps(film) + ';</script>\n<script type="module">', 1)
html = re.sub(r'aset/((?:film/)?[\w-]+)\.(jpg|webp|json|glb)', lambda m: f'data:{JENIS[m[2]]};base64,' + base64.b64encode((d / m[0]).read_bytes()).decode(), html)
(d / 'tsavora-studio.html').write_text(html); print(len(html) // 1024, 'KB')
