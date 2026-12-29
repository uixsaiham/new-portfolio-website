"""Realistic device renders, used by render.py. Direct run:
blender -b --factory-startup -P devices.py -- '<json job>'
job: {scene, screens:[...], out, w, h, samples}
Units: 1 = 10 cm. Z up. Devices face -Y.
"""
import bpy, json, math, sys
from mathutils import Vector

job = json.loads(sys.argv[sys.argv.index('--') + 1])
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
COL = S.collection

# ---------------------------------------------------------------- materials
def mat(name, color=(0.8, 0.8, 0.8), metal=0.0, rough=0.5, coat=0.0, emit=None, strength=1.0, bump=0.0, spec=None):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    p = next(x for x in n if x.type == 'BSDF_PRINCIPLED')
    p.inputs['Base Color'].default_value = (*color, 1)
    p.inputs['Metallic'].default_value = metal
    p.inputs['Roughness'].default_value = rough
    p.inputs['Coat Weight'].default_value = coat
    p.inputs['Coat Roughness'].default_value = 0.04
    if spec is not None:
        p.inputs['Specular IOR Level'].default_value = spec
    if bump:
        t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = 900
        b = n.new('ShaderNodeBump'); b.inputs['Strength'].default_value = bump; b.inputs['Distance'].default_value = 0.0004
        l.new(t.outputs[0], b.inputs['Height']); l.new(b.outputs[0], p.inputs['Normal'])
    return m

ALU = mat('alu', (0.60, 0.61, 0.63), 1.0, 0.34, bump=0.12)
ALU_EDGE = mat('alu_edge', (0.74, 0.75, 0.77), 1.0, 0.18)
TITAN = mat('titan', (0.23, 0.225, 0.22), 1.0, 0.30, bump=0.08)
BLACK = mat('glass', (0.002, 0.002, 0.003), 0.0, 0.05, coat=0.15, spec=0.18)
KEY = mat('key', (0.006, 0.006, 0.007), 0.0, 0.42, spec=0.22)
WELL = mat('well', (0.012, 0.012, 0.013), 0.0, 0.6, spec=0.2)
RUBBER = mat('rubber', (0.01, 0.01, 0.01), 0.0, 0.8)
PAD = mat('pad', (0.62, 0.63, 0.65), 1.0, 0.27)
LENS = mat('lens', (0.006, 0.008, 0.02), 0.0, 0.03, coat=1.0)

def screen_mat(path):
    m = bpy.data.materials.new('screen')
    m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    p = next(x for x in n if x.type == 'BSDF_PRINCIPLED')
    t = n.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(path); t.extension = 'EXTEND'; t.interpolation = 'Cubic'
    p.inputs['Base Color'].default_value = (0, 0, 0, 1)
    p.inputs['Roughness'].default_value = 0.08
    p.inputs['Specular IOR Level'].default_value = 0.07
    l.new(t.outputs['Color'], p.inputs['Emission Color'])
    p.inputs['Emission Strength'].default_value = 1.0
    # Marks the screen's pixels, so the compositor can keep them away from the denoiser
    a = n.new('ShaderNodeOutputAOV'); a.aov_name = 'screen'; a.inputs['Value'].default_value = 1
    return m

# ---------------------------------------------------------------- geometry
def outline(w, h, r, seg=20):
    """Rounded rectangle with continuous-looking corners (superellipse blend)."""
    pts = []
    for cx, cy, a0 in ((w/2-r, h/2-r, 0), (-w/2+r, h/2-r, 90), (-w/2+r, -h/2+r, 180), (w/2-r, -h/2+r, 270)):
        for i in range(seg + 1):
            a = math.radians(90 * i / seg)
            e = 2 / 2.35
            c, s = math.cos(a) ** e if i < seg else 0.0, math.sin(a) ** e
            q = math.radians(a0)
            pts.append((cx + r * (c * math.cos(q) - s * math.sin(q)), cy + r * (c * math.sin(q) + s * math.cos(q))))
    return pts

def slab(name, w, h, d, r, material, bevel=0.0, loc=(0, 0, 0), parent=None, segs=5, seg=20):
    """Rounded plate in the XY plane, thickness d, centred on z."""
    pts = outline(w, h, r, seg)
    n = len(pts)
    v = [(x, y, -d/2) for x, y in pts] + [(x, y, d/2) for x, y in pts]
    f = [tuple(reversed(range(n))), tuple(range(n, 2*n))] + [(i, (i+1) % n, n + (i+1) % n, n + i) for i in range(n)]
    me = bpy.data.meshes.new(name); me.from_pydata(v, [], f); me.validate(); me.update()
    o = bpy.data.objects.new(name, me); COL.objects.link(o)
    o.data.materials.append(material); o.location = loc; o.parent = parent
    if bevel:
        b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = segs; b.limit_method = 'ANGLE'; b.angle_limit = math.radians(50)
    for poly in me.polygons:
        poly.use_smooth = True
    wn = o.modifiers.new('wn', 'WEIGHTED_NORMAL'); wn.keep_sharp = False
    return o

def screen(w, h, r, path, loc, parent):
    pts = outline(w, h, r) if r else [(w/2, h/2), (-w/2, h/2), (-w/2, -h/2), (w/2, -h/2)]
    me = bpy.data.meshes.new('screen'); me.from_pydata([(x, y, 0) for x, y in pts], [], [tuple(range(len(pts)))])
    uv = me.uv_layers.new()
    for lp in me.loops:
        x, y = pts[lp.vertex_index]; uv.data[lp.index].uv = (x / w + 0.5, y / h + 0.5)
    o = bpy.data.objects.new('screen', me); COL.objects.link(o)
    o.data.materials.append(screen_mat(path)); o.location = loc; o.parent = parent
    return o

def empty(loc=(0, 0, 0), rot=(0, 0, 0), parent=None):
    e = bpy.data.objects.new('e', None); COL.objects.link(e)
    e.location = loc; e.rotation_euler = [math.radians(a) for a in rot]; e.parent = parent
    return e

def cut(o, cutter):
    m = o.modifiers.new('cut', 'BOOLEAN'); m.object = cutter; m.operation = 'DIFFERENCE'; m.solver = 'EXACT'
    while o.modifiers[0].name != 'cut':
        o.modifiers.move(len(o.modifiers) - 1, 0) if o.modifiers[-1].name == 'cut' else None
        break
    cutter.hide_render = True

# ---------------------------------------------------------------- devices
def laptop(path, loc=(0, 0, 0), turn=0, angle=108):
    """14-inch aluminium laptop: 31.2 x 22.1 cm, 16:10 screen."""
    root = empty(loc, (0, 0, turn))
    W, D, T = 3.12, 2.14, 0.105
    base = slab('base', W, D, T, 0.13, ALU, 0.018, (0, 0, T/2 + 0.02), root)
    for x in (-1.35, 1.35):
        for y in (-0.92, 0.92):
            slab('foot', 0.2, 0.09, 0.03, 0.044, RUBBER, 0, (x, y, 0.012), root)
    top = T + 0.02
    # Keyboard well and keys
    kw, kd, ky = 2.74, 1.04, 0.28
    slab('well', kw, kd, 0.004, 0.035, WELL, 0, (0, ky, top + 0.0005), root)
    gap, rows = 0.030, 6
    rh = (kd - gap * (rows + 1)) / rows
    layout = [[1.5] + [1] * 12 + [1], [1] * 13 + [1.5], [1.5] + [1] * 13, [1.8] + [1] * 11 + [1.75], [2.35] + [1] * 10 + [2.25], [1, 1, 1, 1.25, 5.1, 1.25, 1, 1, 1, 1]]
    for ri, row in enumerate(layout):
        unit = (kw - gap * (len(row) + 1)) / sum(row)
        x = -kw/2 + gap
        y = ky + kd/2 - gap - rh/2 - ri * (rh + gap)
        for k in row:
            kwid = unit * k
            slab('key', kwid, rh, 0.022, 0.022, KEY, 0.005, (x + kwid/2, y, top + 0.009), root, segs=2, seg=5)
            x += kwid + gap
    slab('padline', 1.32, 0.80, 0.002, 0.045, WELL, 0, (0, -0.68, top + 0.0002), root)
    slab('trackpad', 1.31, 0.79, 0.004, 0.042, PAD, 0.0008, (0, -0.68, top + 0.0008), root)
    slab('notch', 0.42, 0.05, 0.02, 0.022, ALU_EDGE, 0.004, (0, -D/2 + 0.012, top - 0.004), root)
    # Lid turns around the hinge at the back
    hinge = empty((0, D/2 - 0.05, top + 0.012), (180 - angle, 0, 0), root)
    H = 2.02
    lid = empty((0, H/2 - 0.02, 0.0), (0, 0, 0), hinge)
    # Local +Z of the lid must face the viewer: flip so the glass is on the keyboard side
    lid.rotation_euler = (0, 0, 0)
    slab('lid', W, H, 0.045, 0.13, ALU, 0.014, (0, 0, -0.026), lid)
    slab('bezel', W - 0.03, H - 0.03, 0.006, 0.118, BLACK, 0.002, (0, 0, -0.002), lid)
    sw = W - 0.115
    sh = sw / 1.6
    screen(sw, sh, 0.05, path, (0, (H - sh) / 2 - 0.060, 0.0025), lid)
    slab('cam', 0.018, 0.018, 0.001, 0.0088, LENS, 0, (0, H/2 - 0.032, 0.002), lid, seg=8)
    bar = slab('hingebar', W - 0.55, 0.075, 0.07, 0.03, BLACK, 0.01, (0, D/2 - 0.045, top - 0.012), root)
    return root

def handset(path, loc=(0, 0, 0), rot=(0, 0, 0), kind='phone'):
    """Phone 7.15 x 14.9 cm; tablet 17.9 x 24.9 cm. Stands upright on its short edge."""
    if kind == 'phone':
        W, T, R, frame, edge = 0.715, 0.082, 0.118, TITAN, 0.030
        sw = W - 0.052; sh = sw * 1688 / 780; H = sh + 0.052; sr = 0.094
    else:
        W, T, R, frame, edge = 1.79, 0.058, 0.115, ALU, 0.014
        sw = W - 0.15; sh = sw * 1770 / 1230; H = sh + 0.15; sr = 0.05
    foot = empty(loc, rot)
    up = empty((0, 0, H/2), (90, 0, 0), foot)
    slab('body', W, H, T, R, frame, edge, (0, 0, -T/2), up, segs=8)
    slab('front', W - 0.020, H - 0.020, 0.008, R - 0.010, BLACK, 0.003, (0, 0, -0.001), up)
    screen(sw, sh, sr, path, (0, 0, 0.0036), up)
    if kind == 'phone':
        for y, h in ((0.30, 0.20),):
            slab('btn', 0.030, h, 0.012, 0.012, frame, 0.003, (W/2 + 0.001, y, -T/2), up, seg=8).rotation_euler = (0, math.pi/2, 0)
        for y, h in ((0.42, 0.07), (0.27, 0.12), (0.12, 0.12)):
            slab('btn', 0.030, h, 0.012, 0.012, frame, 0.003, (-W/2 - 0.001, y, -T/2), up, seg=8).rotation_euler = (0, math.pi/2, 0)
    else:
        slab('cam', 0.02, 0.02, 0.001, 0.0098, LENS, 0, (0, H/2 - 0.037, 0.0036), up, seg=8)
    return foot

def monitor(path, loc=(0, 0, 0), turn=0):
    """27-inch aluminium display on a slim stand."""
    root = empty(loc, (0, 0, turn))
    W = 6.0
    sw = W - 0.22; sh = sw / 1.6; H = sh + 0.22; lift = 1.15
    up = empty((0, 0, lift + H/2), (90, 0, 0), root)
    slab('body', W, H, 0.17, 0.10, ALU, 0.02, (0, 0, -0.088), up)
    slab('front', W - 0.03, H - 0.03, 0.008, 0.088, BLACK, 0.002, (0, 0, -0.002), up)
    screen(sw, sh, 0.02, path, (0, 0, 0.0030), up)
    slab('cam', 0.03, 0.03, 0.001, 0.0148, LENS, 0, (0, H/2 - 0.055, 0.0030), up, seg=8)
    neck = slab('neck', 1.25, 2.9, 0.07, 0.03, ALU, 0.012, (0, 0.42, 1.40), root); neck.rotation_euler = (math.radians(84), 0, 0)
    slab('plate', 1.45, 1.70, 0.07, 0.03, ALU, 0.014, (0, -0.25, 0.036), root)
    return root

# ---------------------------------------------------------------- light and camera
def area(loc, target, size, power, size_y=None, color=(1, 1, 1)):
    d = bpy.data.lights.new('a', 'AREA'); d.energy = power; d.size = size; d.color = color
    if size_y:
        d.shape = 'RECTANGLE'; d.size_y = size_y
    o = bpy.data.objects.new('a', d); COL.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    return o

def studio(scale=1.0):
    w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True
    n, l = w.node_tree.nodes, w.node_tree.links
    bg = next(x for x in n if x.type == 'BACKGROUND')
    # Soft studio: bright above, darker near the floor
    tc = n.new('ShaderNodeTexCoord'); sep = n.new('ShaderNodeSeparateXYZ'); r = n.new('ShaderNodeValToRGB')
    l.new(tc.outputs['Generated'], sep.inputs[0]); l.new(sep.outputs['Z'], r.inputs[0]); l.new(r.outputs[0], bg.inputs[0])
    r.color_ramp.elements[0].position = 0.0; r.color_ramp.elements[0].color = (0.30, 0.30, 0.32, 1)
    r.color_ramp.elements[1].position = 0.75; r.color_ramp.elements[1].color = (0.95, 0.96, 1, 1)
    bg.inputs[1].default_value = 0.55
    k = scale
    area((-5*k, -4*k, 7*k), (0, 0, 1*k), 4*k, 420*k*k)
    area((6*k, -1*k, 4.5*k), (0, 0, 1*k), 1.6*k, 260*k*k, 6*k)
    area((0, 6*k, 6*k), (0, 0, 1*k), 6*k, 300*k*k, 1.5*k)

def floor():
    me = bpy.data.meshes.new('floor'); q = 60
    me.from_pydata([(-q, -q, 0), (q, -q, 0), (q, q, 0), (-q, q, 0)], [], [(0, 1, 2, 3)])
    o = bpy.data.objects.new('floor', me); COL.objects.link(o)
    o.data.materials.append(mat('floor', (0.5, 0.5, 0.5), 0, 0.9)); o.is_shadow_catcher = True
    return o

def camera(loc, target, lens):
    c = bpy.data.cameras.new('c'); c.lens = lens; o = bpy.data.objects.new('c', c); COL.objects.link(o)
    o.location = loc; o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    S.camera = o
    return o

# ---------------------------------------------------------------- scenes
P = job['screens']
kind = job['scene']
turn = job.get('turn', 0)
if kind == 'laptop-phone':
    laptop(P[0], (0, 0, 0), turn, 106)
    handset(P[1], (1.50, -1.30, 0), (-9, 0, -14))
    studio(); camera((0.15, -11.2, 2.75), (0.14, 0, 0.86), 84)
elif kind == 'trio':          # laptop, tablet behind it, phone in front (optional)
    laptop(P[0], (0.35, 0, 0), turn, 106)
    handset(P[1], (-1.95, 0.75, 0), (-9, 0, 16), 'tablet')
    if len(P) > 2:
        handset(P[2], (2.05, -1.25, 0), (-9, 0, -14))
    studio(); camera((0.0, -13.5, 3.0), (-0.12, 0, 1.06), 77)
elif kind == 'flat':          # phones lying on the table, seen from above
    n = len(P)
    for i, p in enumerate(P):
        k = i - (n - 1) / 2
        handset(p, (k * 0.86, -0.78 - k * 0.47 + (0.16 if i % 2 else -0.16), 0.085), (-90, 0, 0))
    studio(0.8); camera((-2.6, -4.6, 9.2), (0.05, 0, 0), 71 if n > 3 else 90)
elif kind == 'arc':           # phones standing in a curve, the middle one nearest
    n = len(P)
    for i, p in enumerate(P):
        k = i - (n - 1) / 2
        handset(p, (k * 0.90, 0.16 * k * k, 0), (-5, 0, -k * 13))
    studio(0.8); camera((0, -10.5, 1.5), (0, 0, 0.74), 84)
elif kind == 'control':       # three monitors, the outer two turned inwards
    monitor(P[0], (-5.6, -0.95, 0), 27)
    monitor(P[1], (0, 0.5, 0))
    monitor(P[2], (5.6, -0.95, 0), -27)
    studio(2.6); camera((0, -30, 4.6), (0, 0, 2.45), 51)
elif kind == 'cascade':       # phones overlapping, each one a step further forward
    n = len(P)
    for i, p in enumerate(P):
        k = i - (n - 1) / 2
        handset(p, (k * 0.64, -k * 0.40, 0), (-5, 0, 24))
    studio(0.8); camera((0, -10.5, 1.9), (0.04, 0, 0.74), 92)
elif kind == 'fan':           # three phones fanned out on the table like cards, the middle one on top
    handset(P[0], (-0.62, -0.62, 0.085), (-90, 0, 17))
    handset(P[2], (0.62, -0.62, 0.085), (-90, 0, -17))
    handset(P[1], (0, -0.86, 0.19), (-90, 0, 0))
    studio(0.8); camera((0, -5.4, 8.6), (0, -0.06, 0.05), 116)
elif kind == 'duo':           # two phones standing, turned towards each other, one in front
    handset(P[0], (0.36, -0.55, 0), (-6, 0, -20))
    handset(P[1], (-0.50, 0.25, 0), (-6, 0, 22))
    studio(0.8); camera((0, -9.5, 1.7), (-0.03, 0, 0.75), 116)
elif kind == 'solo':          # a single phone, turned
    handset(P[0], (0, 0, 0), (-6, 0, turn))
    studio(0.7); camera((0, -9.5, 1.5), (0, 0, 0.76), 190)
elif kind == 'tablets':       # two tablets side by side
    handset(P[0], (-1.12, 0, 0), (-9, 0, 12), 'tablet')
    handset(P[1], (1.12, 0, 0), (-9, 0, -12), 'tablet')
    studio(); camera((0, -13.5, 2.6), (0, 0, 1.18), 100)
elif kind == 'laptop':
    laptop(P[0], (0, 0, 0), turn, 106)
    studio(); camera((0, -11.2, 2.75), (0, 0, 0.86), 92 if not turn else 84)
elif kind == 'phones':
    n = len(P); step = 0.98
    for i, p in enumerate(P):
        handset(p, ((i - (n - 1) / 2) * step, 0.05 * abs(i - (n - 1) / 2), 0), (-5, 0, -9))
    studio(0.7); camera((0.5, -9.5, 1.15), (0.02, 0, 0.77), 106 if n <= 3 else 84)
elif kind == 'desk':          # monitor, tablet, phone
    monitor(P[0], (0, 0.5, 0))
    handset(P[1], (3.72, -0.75, 0), (-10, 0, -14), 'tablet')
    handset(P[2], (-3.35, -0.95, 0), (-9, 0, 14))
    studio(2.1); camera((0, -26, 4.4), (0.22, 0, 2.40), 94)
elif kind == 'monitor-tablet':
    monitor(P[0], (-0.7, 0.5, 0), turn)
    handset(P[1], (3.0, -0.85, 0), (-10, 0, -14), 'tablet')
    studio(2.1); camera((0, -26, 4.4), (0.02, 0, 2.40), 100)
elif kind == 'monitor-phone':
    monitor(P[0], (-0.3, 0.5, 0), turn)
    handset(P[1], (2.95, -1.6, 0), (-9, 0, -14))
    studio(2.1); camera((0, -26, 4.4), (0.02, 0, 2.40), 100)
elif kind == 'monitor':
    monitor(P[0], (0, 0.5, 0), turn)
    studio(2.1); camera((0, -26, 4.4), (0, 0, 2.36), 118)
floor()

# ---------------------------------------------------------------- render
S.render.engine = 'CYCLES'
pr = bpy.context.preferences.addons['cycles'].preferences
try:
    pr.compute_device_type = 'METAL'; pr.get_devices()
    for d in pr.devices:
        d.use = d.type == 'METAL'
    S.cycles.device = 'GPU'
except Exception as e:
    print('GPU not available', e)
S.cycles.samples = job.get('samples', 128)
S.cycles.use_denoising = True
S.cycles.denoising_use_gpu = True
S.cycles.filter_width = 1.2
S.cycles.max_bounces = 8
S.render.film_transparent = True
S.render.resolution_x = job['w']; S.render.resolution_y = job['h']; S.render.resolution_percentage = 100
S.view_settings.view_transform = 'Standard'
S.render.image_settings.file_format = 'PNG'; S.render.image_settings.color_mode = 'RGBA'
S.render.filepath = job['out']
# The denoiser cleans up metal and shadows but smears small text. Screens light themselves and have
# next to no noise, so their pixels come straight from the undenoised image.
V = S.view_layers[0]
V.cycles.denoising_store_passes = True
aov = V.aovs.add(); aov.name = 'screen'; aov.type = 'VALUE'
S.use_nodes = True
n, l = S.node_tree.nodes, S.node_tree.links
n.clear()
r = n.new('CompositorNodeRLayers'); mix = n.new('CompositorNodeMixRGB'); out = n.new('CompositorNodeComposite')
l.new(r.outputs['screen'], mix.inputs[0]); l.new(r.outputs['Image'], mix.inputs[1]); l.new(r.outputs['Noisy Image'], mix.inputs[2])
l.new(mix.outputs[0], out.inputs[0])
bpy.ops.render.render(write_still=True)
