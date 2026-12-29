"""python3 gabung.py -> tsavora-studio.html: satu berkas berisi mesin 3D, benda proyek, dan semua aset, siap diunggah ke mana saja."""
import base64, re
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
assert a == b == c == 1
JENIS = {'jpg': 'image/jpeg', 'webp': 'image/webp', 'json': 'application/json', 'glb': 'model/gltf-binary'}
html = re.sub(r'aset/([\w-]+)\.(jpg|webp|json|glb)', lambda m: f'data:{JENIS[m[2]]};base64,' + base64.b64encode((d / m[0]).read_bytes()).decode(), html)
(d / 'tsavora-studio.html').write_text(html); print(len(html) // 1024, 'KB')
