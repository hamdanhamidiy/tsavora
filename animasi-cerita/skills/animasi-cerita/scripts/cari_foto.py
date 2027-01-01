#!/usr/bin/env python3
"""Foto acuan untuk membuat benda 3D.
  cari_foto.py cari "honda supra x 125" [--n 6]      cari di Wikimedia Commons lalu Openverse, unduh, catat lisensinya
  cari_foto.py ambil motor=<halaman pexels | File:Nama.jpg | tautan gambar> ...
  cari_foto.py lembar                                semua foto jadi satu lembar: riset/foto/lembar.jpg
  cari_foto.py banding motor out/lihat/000_0.50.jpg  foto dan model bersebelahan: riset/foto/banding-motor.jpg
Dijalankan di folder proyek. Situs yang menolak (403, 429) dilewati, tidak diakali."""
import hashlib, html, json, pathlib, re, sys, time, urllib.error, urllib.parse, urllib.request
D = pathlib.Path('riset/foto'); CATAT = D / 'sumber.json'; UA = 'foto-acuan/1.0'

class Ditolak(Exception): pass

def buka(u):
    for coba in range(2):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': UA}), timeout=25) as r: return r.read()
        except urllib.error.HTTPError as e:
            tunggu = e.headers.get('Retry-After', '')
            if e.code in (429, 503) and coba == 0 and tunggu.isdigit() and int(tunggu) <= 20: time.sleep(int(tunggu) + 1); continue
            raise Ditolak(f'{urllib.parse.urlsplit(u).netloc} menolak ({e.code})')
        except (urllib.error.URLError, TimeoutError) as e: raise Ditolak(f'{urllib.parse.urlsplit(u).netloc} tidak terjangkau ({e})')

def simpan(nama, isi, **ket):
    if isi[:3] != b'\xff\xd8\xff' and isi[:4] != b'\x89PNG' and isi[8:12] != b'WEBP': raise Ditolak(f'{nama}: yang diterima bukan gambar')
    D.mkdir(parents=True, exist_ok=True); nama = re.sub(r'[^a-z0-9-]+', '-', nama.lower()).strip('-'); f = D / f'{nama}.jpg'
    from PIL import Image; import io
    g = Image.open(io.BytesIO(isi)).convert('RGB'); g.thumbnail((1400, 1400)); g.save(f, quality=90)
    c = json.loads(CATAT.read_text()) if CATAT.exists() else {}; c[nama] = ket; CATAT.write_text(json.dumps(c, ensure_ascii=False, indent=1)); print(f'{f}  {g.size[0]}x{g.size[1]}  {ket.get("lisensi", "")}')

polos = lambda s: html.unescape(re.sub('<[^>]+>', '', s or '')).strip()

def commons(kata, n):
    q = urllib.parse.urlencode({'action': 'query', 'format': 'json', 'generator': 'search', 'gsrsearch': kata + ' filetype:bitmap', 'gsrnamespace': 6, 'gsrlimit': n, 'prop': 'imageinfo', 'iiprop': 'url|extmetadata', 'iiurlwidth': 960})
    for p in sorted(json.loads(buka('https://commons.wikimedia.org/w/api.php?' + q)).get('query', {}).get('pages', {}).values(), key=lambda p: p.get('index', 99)):
        i = p['imageinfo'][0]; m = i.get('extmetadata', {}); v = lambda k: polos(m.get(k, {}).get('value'))
        yield p['title'], i.get('thumburl') or i['url'], dict(halaman=i['descriptionurl'], pembuat=v('Artist'), lisensi=v('LicenseShortName'))

def openverse(kata, n):
    for r in json.loads(buka('https://api.openverse.org/v1/images/?' + urllib.parse.urlencode({'q': kata, 'page_size': n})))['results']:
        yield r['title'] or 'foto', r['url'], dict(halaman=r['foreign_landing_url'], pembuat=r.get('creator') or '', lisensi=f"{r['license']} {r.get('license_version') or ''}".strip())

def cari(kata, n):
    dapat = 0
    for nama, sumber in (('Wikimedia Commons', commons), ('Openverse', openverse)):
        if dapat: break
        try:
            for _, u, ket in sumber(kata, n):
                try: simpan(f'{kata}-{dapat + 1}', buka(u), **ket); dapat += 1; time.sleep(1)
                except Ditolak as e:
                    print('  dilewati:', e)
                    if '429' in str(e): break
        except Ditolak as e: print(f'{nama}: {e}')
    if dapat: lembar(); return
    print('Tidak ada foto yang bisa diambil otomatis. Cara lain:\n  1. WebSearch dengan allowed_domains ["pexels.com"], lalu: cari_foto.py ambil <nama>=<tautan halaman fotonya>\n  2. minta user mengirim foto bendanya, taruh di riset/foto/<nama>.jpg'); sys.exit(1)

def ambil(pasangan):
    gagal = 0
    for s in pasangan:
        nama, _, u = s.partition('=')
        try:
            if 'pexels.com/photo/' in u:
                no = re.findall(r'(\d+)/?$', u.split('?')[0]); 
                if not no: raise Ditolak('nomor foto Pexels tidak ketemu di tautannya')
                simpan(nama, buka(f'https://images.pexels.com/photos/{no[0]}/pexels-photo-{no[0]}.jpeg?auto=compress&cs=tinysrgb&w=1400'), halaman=u, lisensi='Lisensi Pexels')
            elif 'File:' in u:
                f = urllib.parse.unquote(u.split('File:')[1]).replace(' ', '_'); h = hashlib.md5(f.encode()).hexdigest(); q = urllib.parse.quote(f)
                simpan(nama, buka(f'https://upload.wikimedia.org/wikipedia/commons/thumb/{h[0]}/{h[:2]}/{q}/960px-{q}'), halaman='https://commons.wikimedia.org/wiki/File:' + q, lisensi='lihat halaman berkasnya')
            else: simpan(nama, buka(u), halaman=u, lisensi='BELUM DIKETAHUI, hanya untuk dilihat')
        except Ditolak as e: print(f'{nama}: {e}'); gagal += 1
    lembar(); sys.exit(1 if gagal == len(pasangan) else 0)

def jajar(berkas, keluar, lebar=620, kolom=3):
    from PIL import Image
    G = []
    for b in berkas: g = Image.open(b).convert('RGB'); g.thumbnail((lebar, lebar)); G.append(g)
    if not G: return
    k = min(kolom, len(G)); W = Image.new('RGB', (k * lebar, -(-len(G) // k) * lebar), '#777')
    for i, g in enumerate(G): W.paste(g, (i % k * lebar + (lebar - g.width) // 2, i // k * lebar + (lebar - g.height) // 2))
    W.save(keluar, quality=90); print('lihat:', keluar)

def lembar(): jajar([f for f in sorted(D.glob('*.jpg')) if f.stem != 'lembar' and not f.stem.startswith('banding-')], D / 'lembar.jpg')

if __name__ == '__main__':
    a = sys.argv[1:]
    if len(a) >= 2 and a[0] == 'cari': cari(a[1], int(a[a.index('--n') + 1]) if '--n' in a else 6)
    elif len(a) >= 2 and a[0] == 'ambil' and all('=' in s for s in a[1:]): ambil(a[1:])
    elif a == ['lembar']: lembar()
    elif len(a) >= 3 and a[0] == 'banding': jajar([D / f'{a[1]}.jpg', *a[2:]], D / f'banding-{a[1]}.jpg', 800)
    else: print(__doc__); sys.exit(2)
