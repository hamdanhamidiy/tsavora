"""python3 gabung.py -> tsavora-studio.html: satu berkas berisi mesin 3D dan semua foto, siap diunggah ke mana saja."""
import base64, re
from pathlib import Path
d = Path(__file__).parent; html, css, js = ((d / n).read_text() for n in ('index.html', 'mesin3d.css', 'mesin3d.js'))
nama = re.findall(r'^export (?:async )?(?:function|const) (\w+)', js, re.M)
badan = re.sub(r'^export ', '', js, flags=re.M).replace("import * as THREE from 'three';", '', 1)
bungkus = "import * as THREE from 'three';\nconst MESIN3D = (() => {\n%s\nreturn { %s };\n})();\n" % (badan, ', '.join(nama))
html, a = re.subn(r'<link[^>]+mesin3d\.css[^>]*>', lambda m: f'<style>\n{css}</style>', html)
html, b = re.subn(r"import \{([^}]*)\} from '\./mesin3d\.js';", lambda m: bungkus + 'const {' + m[1] + '} = MESIN3D;', html)
assert a == b == 1
html = re.sub(r'aset/([\w-]+)\.jpg', lambda m: 'data:image/jpeg;base64,' + base64.b64encode((d / 'aset' / f'{m[1]}.jpg').read_bytes()).decode(), html)
(d / 'tsavora-studio.html').write_text(html); print(len(html) // 1024, 'KB')
