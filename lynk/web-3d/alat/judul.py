"""python3 alat/judul.py -> isi <svg class="goresan">: kata "video" dari Pinyon Script (OFL) dengan dua goresan panjang. Butuh fonttools dan brotli."""
import math
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
f = TTFont(Path(__file__).parent.parent / 'aset/huruf/pinyon-script.woff2'); gs = f.getGlyphSet(); cm = f.getBestCmap(); x = 0; kata = []
for c in 'video':
    n = cm[ord(c)]; p = SVGPathPen(gs, ntos=lambda v: str(round(v))); gs[n].draw(TransformPen(p, (1, 0, 0, -1, x, 0))); kata.append(p.getCommands()); x += gs[n].width
def bez(P, t): u = 1 - t; return [u**3*P[0][k] + 3*u*u*t*P[1][k] + 3*u*t*t*P[2][k] + t**3*P[3][k] for k in (0, 1)]
def pita(kurva, lebar, N=26):  # pita dengan tebal berubah di sepanjang kurva
    q = [bez(P, i / N) for j, P in enumerate(kurva) for i in range(0 if j == 0 else 1, N + 1)]; d = [0]
    for a, b in zip(q, q[1:]): d.append(d[-1] + math.dist(a, b))
    L, R = [], []
    for i, (px, py) in enumerate(q):
        a, b = q[max(0, i - 1)], q[min(len(q) - 1, i + 1)]; m = math.dist(a, b); w = lebar(d[i] / d[-1]) / 2; nx, ny = -(b[1] - a[1]) / m, (b[0] - a[0]) / m; L.append((px + nx * w, py + ny * w)); R.append((px - nx * w, py - ny * w))
    return 'M' + 'L'.join(f'{round(a)} {round(b)}' for a, b in L + R[::-1]) + 'Z'
pusat = lambda K: 'M%d %d' % K[0][0] + ''.join('C%d %d %d %d %d %d' % (*P[1], *P[2], *P[3]) for P in K)
naik = [[(2630, -1430), (2950, -1880), (3500, -2560), (4350, -2790)], [(4350, -2790), (5020, -2970), (5420, -2560), (5010, -2230)]]
turun = [[(255, -520), (-120, -80), (-620, 520), (-1500, 700)], [(-1500, 700), (-2150, 830), (-2720, 640), (-3050, 330)]]
sm = lambda a, b, t: (lambda q: q * q * (3 - 2 * q))(min(1, max(0, (t - a) / (b - a))))
A = pita(naik, lambda t: 118 - 40 * sm(0, .35, t) + 36 * sm(.35, .6, t) - 96 * sm(.66, 1, t))
B = pita(turun, lambda t: 22 + 66 * sm(.08, .4, t) - 70 * sm(.5, 1, t))
print(f'''<svg class="goresan" viewBox="-3100 -2950 8450 3800" aria-hidden="true"><defs><mask id="tulis" maskUnits="userSpaceOnUse" x="-3200" y="-3050" width="8700" height="4000"><g fill="none" stroke="#fff"><path pathLength="1" stroke-width="420" d="{pusat([[*P[::-1]] for P in turun[::-1]])}"/><path pathLength="1" stroke-width="1500" d="M-120 -340H3850"/><path pathLength="1" stroke-width="460" d="M1850 -230L{pusat(naik)[1:]}"/></g></mask></defs><path mask="url(#tulis)" fill="currentColor" d="{A}{B}{''.join(kata)}"/></svg>''')
