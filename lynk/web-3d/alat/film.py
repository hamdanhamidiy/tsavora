"""Film isi skill Tsavora: logo empat lapis terurai lalu menutup lagi. Pakai: python adegan.py <folder> <w> <h> <sampel> <frame,...|a-b>"""
import bpy, sys, os, re, math
from mathutils import Vector
OUT, W, H, SPP, FR = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
N = 120
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; cy = sc.cycles
cy.device = 'CPU'; cy.samples = SPP; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .04; cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'
cy.max_bounces = 7; cy.transmission_bounces = 5; cy.glossy_bounces = 4; cy.diffuse_bounces = 2; cy.sample_clamp_indirect = 4; cy.caustics_reflective = cy.caustics_refractive = False
sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = W, H, 100
sc.render.use_persistent_data = True; sc.render.use_motion_blur = True; sc.render.motion_blur_shutter = .35
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'
sc.render.image_settings.file_format = 'PNG'; sc.frame_start, sc.frame_end = 0, N - 1
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (0, 0, 0, 1)

def bahan(nama, warna, **k):
    m = bpy.data.materials.new(nama); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*warna, 1)
    for a, v in k.items(): b.inputs[a.replace('_', ' ')].default_value = v
    return m, b
lin = lambda h: tuple((c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4) for c in (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)))
def serat(m, b, skala, a, c, kuat):
    t = m.node_tree; n = t.nodes; L = t.links
    co = n.new('ShaderNodeTexCoord'); mp = n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = skala
    no = n.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 3; no.inputs['Detail'].default_value = 9; no.inputs['Distortion'].default_value = .35
    r = n.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position = .3; r.color_ramp.elements[0].color = (*a, 1); r.color_ramp.elements[1].position = .72; r.color_ramp.elements[1].color = (*c, 1)
    bu = n.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = kuat; bu.inputs['Distance'].default_value = .02
    L.new(co.outputs['Object'], mp.inputs[0]); L.new(mp.outputs[0], no.inputs['Vector']); L.new(no.outputs[0], r.inputs[0]); L.new(r.outputs[0], b.inputs['Base Color']); L.new(no.outputs[0], bu.inputs['Height']); L.new(bu.outputs[0], b.inputs['Normal'])
kayu, bk = bahan('kayu', (0, 0, 0), Roughness=.38, Coat_Weight=.5, Coat_Roughness=.18); serat(kayu, bk, (.35, 5.5, 2), lin('#2f1408'), lin('#a55d2a'), .22)
kaca, _ = bahan('kaca', lin("#dff5ec"), Roughness=.16, Transmission_Weight=1, IOR=1.38)
kuning, bg = bahan('kuningan', lin('#e2a24a'), Metallic=1, Roughness=.26); serat(kuning, bg, (14, 1, 1), lin('#c98a35'), lin('#f0bd66'), .05)
keramik, _ = bahan('keramik', lin('#E6E7E2'), Roughness=.3, Coat_Weight=.8, Coat_Roughness=.08)
surya, _ = bahan('surya', lin('#F27F2C'), Roughness=.25, Coat_Weight=1, Coat_Roughness=.06, Emission_Color=(*lin('#F2701C'), 1), Emission_Strength=.55)

# ---- bentuk logo dari jalur SVG yang sama dengan halaman
ATAS = 'M0 95.9C0 23.5 19.6 3 94.4 3L169.1 3C173.6 3 176.1 8.1 173.5 12.1C157.6 38.1 157.6 64.7 173.5 90.7C176.1 94.7 173.6 100.9 169.1 100.9L5 100.9C2 100.9 0 98.9 0 95.9Z'
DAUN = 'M0 128.1C0 125.1 2.2 122.9 5.2 123.1C84.9 129.1 128.8 164.7 128.8 222.8L128.8 278.7C128.8 281.7 126.8 283.7 123.8 283.7L100.1 283.7C23.3 283.7 0 268.7 0 187.7Z'
def titik(d, cermin=False):
    P = []; kini = None
    for k, a in re.findall(r'([MCL])([^MCLZ]*)', d):
        n = [float(v) for v in a.replace(',', ' ').split()]
        if k in 'ML':
            for i in range(0, len(n), 2): kini = (n[i], n[i + 1]); P.append(kini)
        else:
            for i in range(0, len(n), 6):
                p0, p1, p2, p3 = kini, n[i:i + 2], n[i + 2:i + 4], n[i + 4:i + 6]; ruas = max(5, int(math.dist(p0, p3) / 3.2))
                for j in range(1, ruas + 1):
                    t = j / ruas; u = 1 - t; P.append(tuple(u**3 * p0[q] + 3 * u * u * t * p1[q] + 3 * u * t * t * p2[q] + t**3 * p3[q] for q in (0, 1)))
                kini = tuple(p3)
    if math.dist(P[0], P[-1]) < .01: P.pop()
    return [(((281 - x) if cermin else x) / 100 - 1.42, (142 - y) / 100) for x, y in P]
TEBAL = .15
def lapis(mat):
    c = bpy.data.curves.new('l', 'CURVE'); c.dimensions = '2D'; c.fill_mode = 'BOTH'; c.extrude = TEBAL / 2 - .022; c.bevel_depth = .022; c.bevel_resolution = 4; c.offset = -.022
    for P in (titik(ATAS), titik(DAUN), titik(DAUN, True)):
        s = c.splines.new('POLY'); s.points.add(len(P) - 1); s.use_cyclic_u = True
        for q, (x, y) in zip(s.points, P): q.co = (x, y, 0, 1)
    o = bpy.data.objects.new('l', c); sc.collection.objects.link(o)
    bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.convert(target='MESH'); o = bpy.context.object
    bpy.ops.object.shade_auto_smooth(angle=math.radians(35)); o.select_set(False)
    o.data.materials.clear(); o.data.materials.append(mat); o.rotation_euler = (math.pi / 2, 0, 0); return o
L = [lapis(m) for m in (kayu, kaca, kuning, keramik)]
bpy.ops.mesh.primitive_uv_sphere_add(segments=96, ring_count=64, radius=.5); bola = bpy.context.object; bpy.ops.object.shade_smooth(); bola.data.materials.append(surya)

# ---- lantai mengilap gelap dan lampu studio
LANTAI = -1.62
lt, bl = bahan('lantai', (.004, .004, .0036), Roughness=.2, Specular_IOR_Level=.55)
nt = lt.node_tree; no = nt.nodes.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 2.2; no.inputs['Detail'].default_value = 6
mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value = .12; mr.inputs['To Max'].default_value = .36; nt.links.new(no.outputs[0], mr.inputs[0]); nt.links.new(mr.outputs[0], bl.inputs['Roughness'])
bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, LANTAI)); bpy.context.object.data.materials.append(lt)
def lampu(x, y, z, a, b, daya, warna, ke=(0, 0, 0)):
    d = bpy.data.lights.new('a', 'AREA'); d.shape = 'RECTANGLE'; d.size, d.size_y, d.energy, d.color = a, b, daya, warna
    o = bpy.data.objects.new('a', d); sc.collection.objects.link(o); o.location = (x, y, z); o.rotation_euler = (Vector(ke) - o.location).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = False; return o
lampu(-4.5, -4, 3.2, 2.2, 4.5, 330, (1, .9, .78)); lampu(5, 1.5, 2.2, .7, 5, 300, (.78, .88, 1)); lampu(0, .5, 5, 5, 1.4, 190, (1, .97, .92)); lampu(-3, 5, 1.5, 3, 3, 210, (1, .8, .6)).visible_glossy = False
lampu(2.5, -6, .8, 4, 3, 60, (1, 1, 1))

# ---- gerak: x = waktu film 0..1. Terurai .12-.46, diam sampai .58, menutup .58-.88
ss = lambda x, a, b: (lambda t: t * t * t * (t * (t * 6 - 15) + 10))(min(1, max(0, (x - a) / (b - a))))
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.lens = 50; cam.data.sensor_width = 36
cam.data.dof.use_dof = True; cam.data.dof.aperture_fstop = 1.6
for f in range(-1, N + 1):
    x = f / (N - 1)
    for i, o in enumerate(L):
        a = ss(x, .12 + (3 - i) * .022, .40 + (3 - i) * .022) * (1 - ss(x, .58 + i * .02, .82 + i * .02))
        o.location = (0, (i - 1.5) * (TEBAL + .012 + a * 1.3), 0); o.keyframe_insert('location', frame=f)
        o.rotation_euler = (math.pi / 2, 0, math.radians(0)); 
    b = ss(x, .08, .36) * (1 - ss(x, .66, .92)); br = 1 - (1 - b)
    bola.location = (.899 - br * 1.0, -br * 3.75 - math.sin(b * math.pi) * .5, .906 + math.sin(b * math.pi) * .5 - br * 2.02)  # turun ke lantai di depan lapisan
    bola.scale = (1,) * 3; bola.keyframe_insert('location', frame=f)
    k = ss(x, .06, .46) * (1 - ss(x, .56, .94)); jatuh = ss(x, .56, 1)
    az = math.radians(-24 + 76 * k + 8 * jatuh + 5 * x); r = 10.2 + 3.5 * k - .6 * jatuh; z = .15 + 1.7 * k
    p = Vector((math.sin(az) * r, -math.cos(az) * r, z)); cam.location = p
    cam.rotation_euler = (Vector((-.12 * k, -.45 * k, -.05 - .02 * k)) - p).to_track_quat('-Z', 'Y').to_euler('XYZ')
    cam.data.shift_x = -.16 * (1 - k); cam.data.shift_y = -.02 + .055 * k; cam.data.dof.focus_distance = p.length - .5
    for q in ('location', 'rotation_euler'): cam.keyframe_insert(q, frame=f)
    cam.data.keyframe_insert('shift_x', frame=f); cam.data.keyframe_insert('shift_y', frame=f); cam.data.dof.keyframe_insert('focus_distance', frame=f)

from bpy_extras.object_utils import world_to_camera_view as wcv
if FR == 'titik':
    import json; H_ = {}
    for f in range(N):
        sc.frame_set(f); H_[f] = [[round(v, 4) for v in ((lambda c: (c.x, 1 - c.y))(wcv(sc, cam, Vector((o.location.x + dx, o.location.y, dz)))))] for o in L for dx, dz in ((0, 1.39), (0, -1.42))]
    json.dump(H_, open(OUT, 'w')); sys.exit()
fr = range(int(FR.split('-')[0]), int(FR.split('-')[1]) + 1) if '-' in FR else [int(v) for v in FR.split(',')]
for f in fr:
    p = f'{OUT}/{f:03d}.png'
    if os.path.exists(p): continue
    sc.frame_set(f); sc.render.filepath = p; bpy.ops.render.render(write_still=True)
