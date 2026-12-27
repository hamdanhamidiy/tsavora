# Bentuk final logo Akasia: tiga keping bersudut halus + matahari. python3 akasia.py -> akasia/bentuk.json
import json, math
from shapely.geometry import Polygon, Point
from shapely.ops import unary_union
R, N, S = 150, 4.6, (354, 158)
sg = lambda v: math.copysign(abs(v) ** (2 / N), v)
kotak = Polygon([(256 + R * sg(math.cos(a)), 256 + R * sg(math.sin(a))) for a in (k / 2880 * math.tau for k in range(2880))])
def bz(p, a, b, q, n=240): return [tuple((1-t)**3*p[i]+3*(1-t)**2*t*a[i]+3*(1-t)*t*t*b[i]+t**3*q[i] for i in (0, 1)) for t in (k/n for k in range(n+1))]
pohon = Polygon([(80, 211), (432, 211), *bz((432, 233), (340, 233), (269, 262), (268, 340)), (268, 440), (244, 440), *bz((244, 340), (243, 262), (172, 233), (80, 233))])
gigit = Point(S).buffer(75, 128)
halus = lambda g, r=7: g.buffer(-r, 32).buffer(r, 32)
keping = [halus(g) for g in kotak.difference(unary_union([pohon, gigit])).geoms if g.area > 400]
d = lambda g: 'M' + 'L'.join(f'{x:.3f} {y:.3f}' for x, y in g.simplify(.002).exterior.coords[:-1]) + 'Z'
json.dump({'kotak': d(kotak), 'keping': [d(g) for g in sorted(keping, key=lambda g: (g.centroid.y > 230, g.centroid.x))], 'matahari': [*S, 55], 'gigit': 75}, open('akasia/bentuk.json', 'w'))
print(len(keping), [round(v) for g in keping for v in g.bounds])
