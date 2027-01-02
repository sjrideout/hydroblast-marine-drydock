# Builds a boat and its trailer from scratch. Run it with tools/boat/build.sh. Each boat's own shape is in its own file, such as bay_boat.py.
# Everything is in metres as it stands on the dock: x is across, l runs along the boat (bow is positive), h is height.
import bpy, bmesh, math, sys, os
import numpy as np
from mathutils import Vector, Matrix
OUT, MODEL, WHICH, SIZE, AO = sys.argv[-5], sys.argv[-4], sys.argv[-3], int(sys.argv[-2]), int(sys.argv[-1])
bpy.ops.wm.read_factory_settings(use_empty=True)
P = lambda x, l, h: Vector((x, -l, h))
parts, MATS = [], []
sin, cos, pi = math.sin, math.cos, math.pi
clamp = lambda a, lo=0., hi=1.: max(lo, min(hi, a))
lerp = lambda a, b, t: a + (b - a) * t
def smooth(a, b, x): t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t)

def finish(bm, mat, dens=1., sharp=35, uvdone=False, outward=True):
    """Turns a bmesh into a part: normals, hard edges, flat UV islands that keep 'up' pointing up so water runs down."""
    if outward:
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        if bm.calc_volume(signed=True) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
    bm.normal_update()
    for f in bm.faces: f.smooth = True
    for e in bm.edges: e.smooth = not (len(e.link_faces) == 2 and e.calc_face_angle(0) > math.radians(sharp))
    uv = bm.loops.layers.uv.verify()
    if not uvdone:
        for f in bm.faces:
            n = f.normal; a = max(range(3), key=lambda i: abs(n[i]) * (1.02 if i == 2 else 1)); s = 1 if n[a] > 0 else -1
            for lp in f.loops:
                c = lp.vert.co
                lp[uv].uv = (c.y * s, -c.z) if a == 0 else (-c.x * s, -c.z) if a == 1 else (c.x * s, c.y)
            f.material_index = 0
    me = bpy.data.meshes.new(mat); bm.to_mesh(me); bm.free()
    if mat not in MATS: MATS.append(mat)
    for name, val in (('mat', MATS.index(mat)), ('dens', dens)):
        at = me.attributes.new(name, 'FLOAT', 'FACE'); at.data.foreach_set('value', [float(val)] * len(me.polygons))
    o = bpy.data.objects.new(mat, me); bpy.context.collection.objects.link(o); parts.append(o); return o

def grid(rows, mat, flip=False, dens=1., sharp=35, wrap=False, out=None):
    """rows[i][j] are points. UVs are real lengths along the sheet."""
    bm = bmesh.new(); uv = bm.loops.layers.uv.verify(); R, C = len(rows), len(rows[0])
    vs = [[bm.verts.new(p) for p in r] for r in rows]
    U = [[0.] * C for _ in range(R)]; W = [[0.] * C for _ in range(R)]
    for i in range(R):
        for j in range(C):
            if j: U[i][j] = U[i][j-1] + (rows[i][j] - rows[i][j-1]).length
            if i: W[i][j] = W[i-1][j] + (rows[i][j] - rows[i-1][j]).length
    mid = C // 2; wr = [W[i][mid] for i in range(R)]; best = max(range(R), key=lambda i: U[i][-1])
    for i in range(R-1):
        for j in range(C-1):
            q = [(i, j), (i, j+1), (i+1, j+1), (i+1, j)]; seen, keep = [], []
            for a, b in q:
                if not any((rows[a][b] - rows[c][d]).length < 1e-5 for c, d in keep): keep.append((a, b))
            if len(keep) < 3: continue
            if flip: keep.reverse()
            f = bm.faces.new([vs[a][b] for a, b in keep])
            for lp, (a, b) in zip(f.loops, keep):
                shift = (U[best][-1] - U[a][-1]) / 2 if not wrap else 0
                lp[uv].uv = (U[a][b] + shift, wr[a])
    if out: # turn the sheet so it faces the way it should
        bm.normal_update(); s = sum((f.normal.dot(out(f.calc_center_median())) * f.calc_area()) for f in bm.faces)
        if s < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)
    return finish(bm, mat, dens, sharp, True, False)

def tube(path, r, mat, seg=8, caps=True, dens=1., squash=None, closed=False):
    pts = [Vector(p) for p in path]; n = len(pts); rows = []; side = None
    for i, p in enumerate(pts):
        t = (pts[(i+1) % n] - pts[i-1]) if closed else pts[min(i+1, n-1)] - pts[max(i-1, 0)]; t.normalize()
        if side is None: side = t.cross(Vector((0, 0, 1)) if abs(t.z) < .9 else Vector((0, 1, 0))).normalized()
        side = (side - t * side.dot(t)).normalized(); up = side.cross(t).normalized()
        rr = r[i] if isinstance(r, (list, tuple)) else r
        a, b = squash or (1, 1)
        rows.append([p + side * cos(2*pi*k/seg) * rr * a + up * sin(2*pi*k/seg) * rr * b for k in range(seg+1)])
    if closed: rows.append(rows[0])
    c = [sum((v for v in rw[:-1]), Vector()) / seg for rw in rows]
    near = lambda q: q - min(c, key=lambda m: (m - q).length)
    # Long pipes lie along the sheet the long way round
    o = grid(rows, mat, dens=dens, sharp=50, wrap=True, out=near)
    if caps and not closed:
        for rw, d in ((rows[0], pts[0] - pts[1]), (rows[-1], pts[-1] - pts[-2])): disc(rw[:-1], d, mat, dens)
    return o

def disc(ring, d, mat, dens=1.):
    bm = bmesh.new(); f = bm.faces.new([bm.verts.new(p) for p in ring]); f.normal_update()
    if f.normal.dot(d) < 0: f.normal_flip()
    finish(bm, mat, dens, outward=False)

def box(c, size, mat, bevel=.01, seg=2, dens=1., rot=None, taper=None):
    """c and size are (x, l, h). taper shrinks the top in x and l."""
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts:
        k = taper if taper and v.co.z > 0 else (1, 1)
        v.co = Vector((v.co.x * size[0] * k[0], v.co.y * size[1] * k[1], v.co.z * size[2]))
    if bevel: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bevel, segments=seg, profile=.5, affect='EDGES', clamp_overlap=True)
    m = Matrix.Translation(P(*c)) @ (rot or Matrix()).to_4x4(); bm.transform(m)
    return finish(bm, mat, dens, 50 if seg > 1 else 35)

def prism(poly, x0, x1, mat, bevel=.02, seg=2, dens=1., axis='x'):
    """Pushes a flat outline through the boat. axis x: points are (l, h). axis h: points are (x, l)."""
    bm = bmesh.new(); mk = (lambda a, b, t: P(t, a, b)) if axis == 'x' else (lambda a, b, t: P(a, b, t))
    A = [bm.verts.new(mk(a, b, x0)) for a, b in poly]; B = [bm.verts.new(mk(a, b, x1)) for a, b in poly]
    bm.faces.new(A); bm.faces.new(B[::-1])
    for i in range(len(poly)): j = (i+1) % len(poly); bm.faces.new((A[i], B[i], B[j], A[j]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if bevel:
        es = [e for e in bm.edges if e.calc_face_angle(0) > math.radians(40)]
        bmesh.ops.bevel(bm, geom=es, offset=bevel, segments=seg, profile=.5, affect='EDGES', clamp_overlap=True)
    return finish(bm, mat, dens, 50 if bevel else 35)

def rounded(cx, cl, sx, sl, r, n=5):
    return [(cx + a * (sx - r) + r * cos(t), cl + b * (sl - r) + r * sin(t)) for a, b, t0 in ((1, 1, 0), (-1, 1, pi/2), (-1, -1, pi), (1, -1, 3*pi/2)) for t in [t0 + k * pi / 2 / n for k in range(n+1)]]

def lathe(prof, c, axis, mat, seg=24, dens=1., sharp=40, out=True):
    """prof is a list of (radius, along). axis is a direction (x, l, h)."""
    ax = P(*axis).normalized(); s = ax.cross(Vector((0, 0, 1)) if abs(ax.z) < .9 else Vector((1, 0, 0))).normalized(); u = s.cross(ax)
    o = P(*c); rows = [[o + ax * a + (s * cos(2*pi*k/seg) + u * sin(2*pi*k/seg)) * max(r, 0) for k in range(seg+1)] for r, a in prof]
    bm = bmesh.new()
    vs = [[bm.verts.new(p) for p in rw[:-1]] for rw in rows]
    for i in range(len(rows)-1):
        for k in range(seg):
            q = [vs[i][k], vs[i][(k+1) % seg], vs[i+1][(k+1) % seg], vs[i+1][k]]
            try: bm.faces.new(q)
            except ValueError: pass
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bmesh.ops.dissolve_degenerate(bm, edges=bm.edges, dist=1e-5)
    return finish(bm, mat, dens, sharp)

def loft(levels, mat, seg=28, dens=1., cap=True):
    """Stacked rounded outlines: (h, centre l, half length, half width, squareness)."""
    bm = bmesh.new(); pw = lambda v, e: math.copysign(abs(v) ** (2 / e), v); vs = []
    for h, cl, a, b, e in levels: vs.append([bm.verts.new(P(b * pw(sin(2*pi*k/seg), e), cl + a * pw(cos(2*pi*k/seg), e), h)) for k in range(seg)])
    for i in range(len(vs)-1):
        for k in range(seg): bm.faces.new((vs[i][k], vs[i][(k+1) % seg], vs[i+1][(k+1) % seg], vs[i+1][k]))
    if cap: bm.faces.new(vs[0]); bm.faces.new(vs[-1])
    return finish(bm, mat, dens, 40)

def cleat(s, v, mid):
    x, l, h = mid(v); x2, l2, _ = mid(v + .01); d = Vector((x2 - x, l2 - l, 0)).normalized(); c = Vector((x, l, h + .030)); q = lambda a, z: P(s*(c.x + d.x * a), c.y + d.y * a, c.z + z)
    for a in (-.03, .03): tube([q(a, 0), q(a * .9, .035)], [.013, .009], 'steel', 8, caps=False)
    tube([q(a, z) for a, z in ((-.095, .046), (-.08, .042), (-.03, .037), (.03, .037), (.08, .042), (.095, .046))], [.004, .009, .011, .011, .009, .004], 'steel', 8)

def beam(a, b, w, t, mat='galv', bevel=.007):
    """A square steel bar from a to b."""
    A, B = P(*a), P(*b); d = B - A; L = d.length; y = d.normalized(); up = Vector((0, 0, 1)) if abs(y.z) < .95 else Vector((0, 1, 0)); x = y.cross(up).normalized(); z = x.cross(y)
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts: v.co = Vector((v.co.x * w, v.co.y * L, v.co.z * t))
    bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bevel, segments=1, affect='EDGES'); m = Matrix((x, y, z)).transposed().to_4x4(); m.translation = (A + B) / 2; bm.transform(m)
    return finish(bm, mat, 1., 50)

def wheel(s, l):
    c = (s*1.035, l, .31); ax = (s, 0, 0)
    t = [(.175, -.085), (.20, -.098), (.245, -.102), (.285, -.092), (.302, -.076)]
    for k in (-.045, 0, .045): t += [(.309, k - .012), (.309, k - .008), (.300, k - .006), (.300, k + .006), (.309, k + .008)]
    t += [(.302, .076), (.285, .092), (.245, .102), (.20, .098), (.175, .085)]
    lathe(t, c, ax, 'tire', 26, .8, 30)
    lathe([(.184, .084), (.184, .092), (.176, .094), (.166, .080), (.160, .02), (.160, -.085)], c, ax, 'rim', 28, .9); lathe([(.150, .012), (0, .012)], c, ax, 'black', 20, .5)
    for k in range(5):
        a = 2*pi*k/5 + .3; d = Vector((cos(a), sin(a))); n = Vector((-d.y, d.x)); bm = bmesh.new(); vs = []
        for r, w, z in ((.045, .030, .050), (.10, .024, .060), (.166, .034, .074)):
            for q, e in ((-1, 0), (-.7, .010), (.7, .010), (1, 0), (1, -.025), (-1, -.025)): p = d * r + n * w * q; vs.append(bm.verts.new(P(c[0] + s*(z + e), l + p.x, .31 + p.y)))
        for i in range(2):
            for j in range(6): bm.faces.new((vs[i*6+j], vs[i*6+(j+1) % 6], vs[i*6+6+(j+1) % 6], vs[i*6+6+j]))
        bm.faces.new(vs[:6]); bm.faces.new(vs[12:]); finish(bm, 'rim', .9, 40)
        b = d * .034; lathe([(0, .012), (.007, .012), (.009, 0)], (c[0] + s*.066, l + d.x * .034, .31 + d.y * .034), ax, 'steel', 6)
    lathe([(.052, .030), (.052, .060), (.046, .067), (.024, .068), (.022, .090), (.014, .096), (0, .097)], c, ax, 'rim', 20)

def propeller(x, l, h, R=.17, n=5, hub=.05):
    """Twisted blades on a hub whose shaft points back."""
    lathe([(hub, 0), (hub + .002, -.09), (hub - .006, -.13), (.018, -.145), (0, -.15)], (x, l, h), (0, 1, 0), 'steel', 18)
    for k in range(n):
        rows = []
        for i in range(7):
            r = hub - .005 + (R - hub) * i / 6; w = R * 1.15 / n * 1.6 * (sin(pi * (.22 + .70 * i / 6)) ** .8); tw = .95 - .55 * i / 6
            rows.append([((j / 4 - .5) * 2 * w * cos(tw), (j / 4 - .5) * 2 * w * sin(tw), r) for j in range(5)])
        for o in (.004, -.004): # both faces
            G = [[P(x + r * sin(2*pi*k/n + a / r * .9), l - .057 + b * .75 + o, h + r * cos(2*pi*k/n + a / r * .9)) for a, b, r in rw] for rw in rows]
            grid(G, 'steel', out=lambda q, o=o: Vector((0, -o, 0)), sharp=60)

def subdivide(ring, step):
    out = []
    for a, b in zip(ring, ring[1:] + ring[:1]):
        d = math.hypot(b[0] - a[0], b[1] - a[1]); n = max(1, int(d / step))
        out += [(lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n)) for k in range(n)]
    return out

def deck_cleat(s, l, edge, deck):
    """edge(l) is how far out the deck goes."""
    x = edge(l) * .87; c = Vector((x, l, deck(x, l))); e2 = edge(l + .05) * .87; d = Vector((e2 - x, .05, 0)).normalized(); q = lambda a, z: P(s*(c.x + d.x * a), c.y + d.y * a, c.z + z)
    for a in (-.03, .03): tube([q(a, -.005), q(a * .9, .033)], [.012, .009], 'steel', 8, caps=False)
    tube([q(a, z) for a, z in ((-.085, .044), (-.07, .040), (-.03, .035), (.03, .035), (.07, .040), (.085, .044))], [.004, .009, .010, .010, .009, .004], 'steel', 8)

def gauge(x, l, h, r): lathe([(r, -.02), (r + .004, .008), (r - .006, .012)], (x, l, h), (0, -1, .04), 'steel', 20); disc([P(x + (r - .005) * cos(pi * k / 10), l - .007, h + (r - .005) * sin(pi * k / 10)) for k in range(20)], P(0, -1, 0), 'dial', 1.4)

def under_hull(under, keel, chine, aft, fwd):
    """How high the hull's bottom is over a spot, for the trailer to hold it up."""
    def f(x, l): v = clamp((l - aft) / (fwd - aft)); cx, _, ch = chine(v); return under(v, clamp(abs(x) / max(cx, 1e-6)))[2] - .006
    return f

def big_trailer(bottom, eye, aft, wheels, bunk, tongue, bunks=(.25, .0), F=.50, bend=None, width=.64, post=None):
    """A trailer for any hull. bottom(x, l) is the hull's height, eye the bow ring (l, h), wheels where the axles are, bunk (from, to, x), tongue where the hitch ends."""
    mid = (wheels[0] + wheels[-1]) / 2; R = .375; bend = bend or wheels[-1] + 1.2; post = post or eye[0] + .30
    for s in (1, -1):
        beam((s*width, aft, F), (s*width, bend, F), .06, .11); beam((s*width, bend - .03, F), (s*.04, post - .35, F), .06, .11)
        ls = [bunk[0] + (bunk[1] - bunk[0]) * k / 14 for k in range(15)]; rows = []; bx = bunk[2]
        for l in ls: h0, h1 = bottom(bx - .05, l), bottom(bx + .05, l); rows.append([P(s*a, l, b) for a, b in ((bx - .05, h0 - .002), (bx + .05, h1 - .002), (bx + .055, h1 - .012), (bx + .055, h1 - .062), (bx - .055, h0 - .062), (bx - .055, h0 - .012), (bx - .05, h0 - .002))])
        cs = [sum(r[:-1], Vector()) / 6 for r in rows]; grid(rows, 'carpet', out=lambda q: q - min(cs, key=lambda m: (m - q).length), wrap=True, sharp=40)
        disc(rows[0][:-1], P(0, -1, 0), 'carpet'); disc(rows[-1][:-1], P(0, 1, 0), 'carpet')
        for k in range(5):
            l = lerp(bunk[0] + .2, bunk[1] - .1, k / 4); h = bottom(bx, l) - .06
            if h > F + .07: beam((s*bx, l, F + .02), (s*bx, l, h), .05, .05); box((s*(bx + width) / 2, l, F + .065), (abs(width - bx) + .1, .09, .012), 'galv', .003, 1)
        a0 = .05; path = [(wheels[0] - R * cos(t), .33 + R * sin(t)) for t in [a0 + (pi/2 - a0) * k / 8 for k in range(9)]] + [(wheels[-1] + R * sin(t), .33 + R * cos(t)) for t in [(pi/2 - a0) * k / 8 for k in range(9)]]
        for g, nm in ((0, 1), (-.006, -1)):
            sec = ((.90, 0), (.905, .004), (1.145, .004), (1.16, -.004), (1.163, -.03)); cc = P(0, mid, .33)
            grid([[P(s*x, l, h + g + d) for x, d in sec] for l, h in path], 'plate', out=lambda q, nm=nm: nm * (Vector((0, q.y - cc.y, q.z - cc.z)) + Vector((s*.25, 0, 0))), wrap=True)
        for l in (wheels[0] - .23, mid, wheels[-1] + .23): beam((s*(width + .02), l, F + .03), (s*.93, l, .66 if l != mid else .69), .04, .025)
        for l in wheels: wheel(s, l); tube([P(s*.60, l, .31), P(s*.98, l, .31)], .032, 'galv', 10); beam((s*width, l - .02, F - .04), (s*width, l - .02, .29), .07, .09)
        box((s*.97, aft - .04, F), (.20, .05, .09), 'black', .01); box((s*.97, aft - .068, F), (.18, .02, .07), 'redlens', .006, 1)
        for l in (wheels[-1] + .38, ): box((s*1.168, l, .60), (.012, .05, .03), 'amber', .004, 1); beam((s*width, l, F), (s*1.165, l, .60), .03, .02)
        # a post at each back corner, so you can see the trailer when you back it under the water
        tube([P(s*.97, aft, F + .04), P(s*1.20, aft, F + .10), P(s*1.20, aft, F + 1.05)], .024, 'white', 10)
    for l in wheels: tube([P(-.62, l, .31), P(.62, l, .31)], .030, 'galv', 10, caps=False)
    beam((-1.0, aft, F), (1.0, aft, F), .06, .09); cross = [aft + .95, mid, bend - .45]
    for l in cross: beam((-width + .03, l, F), (width - .03, l, F), .06, .09)
    for l in [aft] + cross: # keel rollers
        h = bottom(0, l) - .038
        if h > F + .9: continue
        lathe([(0, -.075), (.030, -.072), (.036, -.05), (.026, 0), (.036, .05), (.030, .072), (0, .075)], (0, l, h), (1, 0, 0), 'rubber', 16)
        for s in (1, -1): beam((s*.095, l, F + .03), (s*.095, l, h + .02), .012, .05, 'galv', .002)
    beam((0, post - .75, F), (0, tongue - .2, F), .08, .11)
    # winch post and bow stop
    el, eh = eye; p0 = post; beam((0, p0 + .12, F + .05), (0, p0, eh + .02), .07, .07); beam((0, p0 - .35, F + .05), (0, p0 + .03, eh - .25), .05, .05)
    nl, nh = el + .085, eh + .13; beam((0, p0 + .01, eh - .03), (0, nl + .03, nh - .03), .06, .05)
    lathe([(0, -.07), (.034, -.068), (.044, -.05), (.026, 0), (.044, .05), (.034, .068), (0, .07)], (0, nl, nh), (1, 0, 0), 'rubber', 16)
    for s in (1, -1): beam((s*.082, nl - .03, nh + .01), (s*.082, nl + .14, nh - .06), .008, .07, 'galv', .002); prism([(p0 - .08, eh + .0), (p0 - .08, eh + .18), (p0 + .12, eh + .18), (p0 + .09, eh + .0)], s*.055, s*.061, 'galv', .003, 1)
    lathe([(0, -.05), (.052, -.05), (.052, .05), (0, .05)], (0, p0 + .03, eh + .10), (1, 0, 0), 'strap', 18); tube([P(.06, p0 + .03, eh + .10), P(.115, p0 + .03, eh + .10)], .012, 'steel', 8); beam((.115, p0 + .03, eh + .11), (.115, p0 + .17, eh + .27), .008, .028, 'galv', .002); tube([P(.115, p0 + .17, eh + .27), P(.205, p0 + .17, eh + .27)], .016, 'black', 9)
    beam((0, p0, eh + .09), (0, el + .03, eh + .005), .045, .004, 'strap', .001)
    # coupler and jack
    t = tongue; prism([(t - .33, F - .06), (t - .33, F + .065), (t - .17, F + .075), (t - .05, F + .06), (t, F + .02), (t - .01, F - .05)], -.055, .055, 'galv', .014, 2); beam((0, t - .23, F + .075), (0, t - .10, F + .11), .03, .012, 'redlens', .003)
    j = t - .61; tube([P(.125, j, .22), P(.125, j, .96)], .029, 'galv', 12); tube([P(.125, j, .13), P(.125, j, .24)], .021, 'steel', 10); box((.07, j, .55), (.06, .12, .12), 'galv', .006, 1)
    lathe([(.034, 0), (.034, .03), (.02, .04), (0, .042)], (.125, j, .955), (0, 0, 1), 'black', 14); tube([P(.125, j, .90), P(.20, j, .90), P(.225, j, .90)], .009, 'steel', 7); tube([P(.222, j, .90), P(.222, j, .77)], .008, 'steel', 7); lathe([(0, .0), (.015, .0), (.017, -.07), (0, -.07)], (.222, j, .77), (0, 0, 1), 'black', 10)
    lathe([(0, -.022), (.05, -.022), (.066, -.014), (.066, .014), (.05, .022), (0, .022)], (.125, j, .067), (1, 0, 0), 'rubber', 18)
    for s in (1, -1): box((.125 + s*.031, j, .105), (.006, .05, .10), 'galv', .001, 1)
    box((-.30, aft - .045, F - .085), (.26, .008, .13), 'white', .003, 1)

# The shapes of this boat and its trailer: boat() and trailer()
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), MODEL + '.py')).read(), MODEL + '.py', 'exec'))

# The other piece stands in the way of the water too, so build it first, remember its shape, and clear it away.
from mathutils.bvhtree import BVHTree
def tree_of(objs):
    V, F = [], []
    for o in objs: k = len(V); V += [v.co.copy() for v in o.data.vertices]; F += [[i + k for i in p.vertices] for p in o.data.polygons]
    return BVHTree.FromPolygons(V, F)
(trailer if WHICH == 'boat' else boat)(); other = tree_of(parts)
for o in parts: bpy.data.objects.remove(o)
parts.clear(); MATS.clear()
(boat if WHICH == 'boat' else trailer)()

# ---------------------------------------------------------------- one mesh, one sheet
for o in bpy.data.objects: o.select_set(True)
bpy.context.view_layer.objects.active = parts[0]; bpy.ops.object.join(); ob = bpy.context.object; ob.name = 'Boat' if WHICH == 'boat' else 'Trailer'; me = ob.data
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.quads_convert_to_tris(quad_method='SHORTEST_DIAGONAL', ngon_method='BEAUTY'); bpy.ops.object.mode_set(mode='OBJECT')
# Faces nobody can ever see (undersides of boxes, pipe ends buried in the deck) would only waste texture.
bm = bmesh.new(); bm.from_mesh(me); tree = BVHTree.FromBMesh(bm); rng = np.random.default_rng(1); R3 = rng.normal(size=(40, 3)); R3 /= np.linalg.norm(R3, axis=1)[:, None]; rays = [Vector(r) for r in R3]; gone = []
for f in bm.faces:
    c = f.calc_center_median(); hidden = True
    for p in [c] + [v.co.lerp(c, .12) for v in f.verts]:
        p = p + f.normal * .0015
        for d in rays:
            d = d if d.dot(f.normal) > 0 else -d
            if d.dot(f.normal) > .08 and tree.ray_cast(p, d, 2.5)[0] is None: hidden = False; break
        if not hidden: break
    if hidden: gone.append(f)
print('HIDDEN', len(gone)); bmesh.ops.delete(bm, geom=gone, context='FACES'); bm.to_mesh(me); bm.free()
mt_ = np.zeros(len(me.polygons)); me.attributes['mat'].data.foreach_get('value', mt_); ar = np.array([p.area for p in me.polygons]); print('BY PART', {m: (round(float(ar[mt_ == i].sum()), 1), int((mt_ == i).sum())) for i, m in enumerate(MATS)})
print('TRIS', len(me.polygons), 'AREA', round(sum(p.area for p in me.polygons), 1))
# give chosen parts more of the sheet, then cut overlapping islands apart by moving each one well clear
dens = np.zeros(len(me.polygons)); me.attributes['dens'].data.foreach_get('value', dens)
uv = np.zeros(len(me.loops) * 2); L = me.uv_layers[0]; L.data.foreach_get('uv', uv); uv = uv.reshape(-1, 2)
tot = np.zeros(len(me.polygons), int); st = tot.copy(); me.polygons.foreach_get('loop_start', st); me.polygons.foreach_get('loop_total', tot); lv = np.zeros(len(me.loops), int); me.loops.foreach_get('vertex_index', lv)
uv *= np.repeat(dens, tot)[:, None]
par = list(range(len(st)))
def find(a):
    while par[a] != a: par[a] = par[par[a]]; a = par[a]
    return a
seen = {}
for f in range(len(st)):
    for k in range(tot[f]):
        i = st[f] + k; key = (lv[i], round(uv[i, 0], 5), round(uv[i, 1], 5))
        j = st[f] + (k + 1) % tot[f]; e = tuple(sorted((key, (lv[j], round(uv[j, 0], 5), round(uv[j, 1], 5)))))
        if e in seen: par[find(f)] = find(seen[e])
        else: seen[e] = f
isl = {}
for f in range(len(st)): isl.setdefault(find(f), []).append(f)
# shelf-free packing: lay islands out biggest first on a skyline
boxes = []
for fs in isl.values():
    ids = np.concatenate([np.arange(st[f], st[f] + tot[f]) for f in fs]); lo = uv[ids].min(0); hi = uv[ids].max(0); boxes.append([ids, lo, hi - lo])
area = sum(b[2][0] * b[2][1] for b in boxes); GAP = 7 / SIZE
def pack(scale):
    N = 1024; sky = np.zeros(N); place = []
    for b in sorted(boxes, key=lambda b: (-b[2][1], -b[2][0])):
        w, h = b[2] * scale + GAP; n = int(math.ceil(w * N))
        if n > N: return None
        win = np.lib.stride_tricks.sliding_window_view(sky, n).max(1); x = int(win.argmin()); y = win[x]
        if y + h > 1: return None
        sky[x:x+n] = y + h; place.append((b, x / N, y))
    return place
lo, hi = .1 / math.sqrt(area), 1.2 / math.sqrt(area)
for _ in range(22):
    m = (lo + hi) / 2
    if pack(m): lo = m
    else: hi = m
for b, x, y in pack(lo): uv[b[0]] = (uv[b[0]] - b[1]) * lo + np.array([x, y]) + GAP / 2
L.data.foreach_set('uv', uv.ravel()); print('ISLANDS', len(boxes), 'PX PER METRE', round(lo * SIZE), 'SHEET USED', round(area * lo * lo, 2))

# How open each spot is to the water, from 0 (no angle reaches it) to 1. The game starts the closed-in spots clean.
# The same rules as clearHardToReachDirt in DirtSimulation.js, worked out here because these sheets have many small pieces.
bm = bmesh.new(); bm.from_mesh(me); own = BVHTree.FromBMesh(bm); ul = bm.loops.layers.uv.active; corner = {}
LEAN = [Vector((0, 0, 0))] + [Vector((cos(k * pi / 3), sin(k * pi / 3), 0)) * a for a in (.6, 1.6) for k in range(6)]
def openness(p, n):
    got = al = 0.
    for s_ in LEAN:
        d = (s_ + n).normalized(); w = d.dot(n)
        if w < .15: continue
        al += w; eye = p + d * 2; eye.z = clamp(eye.z, .52, 4.85); d = eye - p; far = d.length; d /= far; w = d.dot(n)
        if w < .15: continue
        a = p + d * .03
        if own.ray_cast(a, d, far)[0] is None and other.ray_cast(a, d, far)[0] is None: got += w
    return got / al if al else 0
for f in bm.faces:
    c = f.calc_center_median()
    for lp in f.loops: corner.setdefault((lp.vert.index, round(lp[ul].uv.x, 5), round(lp[ul].uv.y, 5)), []).append((lp.index, openness(lp.vert.co.lerp(c, .2) + f.normal * .002, f.normal), f.calc_area()))
reach = np.ones((len(me.loops), 4), np.float32)
for got in corner.values():
    v = sum(o * a for _, o, a in got) / max(sum(a for _, _, a in got), 1e-9)
    for i, _, _ in got: reach[i, :3] = round(v, 2)
bm.free(); ca = me.color_attributes.new('reach', 'FLOAT_COLOR', 'CORNER'); ca.data.foreach_set('color', reach.ravel()); print('REACH mean', round(float(reach[:, 0].mean()), 2))

# ---------------------------------------------------------------- bake where each texel is, which part it is, and how shaded
me.materials.clear(); mt = bpy.data.materials.new('m'); mt.use_nodes = True; me.materials.append(mt); nt = mt.node_tree
for p in me.polygons: p.material_index = 0
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.use_denoising = False; sc.render.bake.margin = 0
if sc.world is None: sc.world = bpy.data.worlds.new('w')
em = nt.nodes.new('ShaderNodeEmission'); outn = [n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'][0]; nt.links.new(em.outputs[0], outn.inputs[0])
def bake(kind, src=None, samples=1, size=SIZE):
    img = bpy.data.images.new(kind, size, size, alpha=True, float_buffer=True); img.colorspace_settings.name = 'Non-Color'; img.generated_color = (0, 0, 0, 0)
    n = nt.nodes.new('ShaderNodeTexImage'); n.image = img; nt.nodes.active = n
    if src: nt.links.new(src, em.inputs[0])
    sc.cycles.samples = samples; bpy.ops.object.bake(type='AO' if kind == 'ao' else 'EMIT', use_clear=True, margin=0); a = np.empty(size * size * 4, np.float32); img.pixels.foreach_get(a); return a.reshape(size, size, 4)
geo = nt.nodes.new('ShaderNodeNewGeometry'); sh = nt.nodes.new('ShaderNodeVectorMath'); sh.operation = 'ADD'; sh.inputs[1].default_value = (10, 10, 10); nt.links.new(geo.outputs['Position'], sh.inputs[0])
pos = bake('pos', sh.outputs[0]); at = nt.nodes.new('ShaderNodeAttribute'); at.attribute_name = 'mat'; cb = nt.nodes.new('ShaderNodeCombineXYZ'); nt.links.new(at.outputs['Fac'], cb.inputs[0]); cb.inputs[1].default_value = 1
ids = bake('ids', cb.outputs[0])
wd = sc.world; wd.light_settings.distance = .9; ao = bake('ao', None, AO, SIZE // 2)
np.savez_compressed(OUT + '.npz', pos=pos[..., :3] - 10, ids=np.round(ids[..., 0]).astype(np.int16), hit=ids[..., 1] > .5, ao=ao[..., 0], aohit=ao[..., 3] > .5, mats=np.array(MATS))
for a in ('mat', 'dens'): me.attributes.remove(me.attributes[a])
bpy.ops.export_scene.gltf(filepath=OUT + '.raw.glb', use_selection=True, export_materials='NONE', export_yup=True, export_normals=True, export_vertex_color='ACTIVE', export_all_vertex_colors=True, export_active_vertex_color_when_no_material=True, export_texcoords=True)
bpy.ops.wm.save_as_mainfile(filepath=OUT + '.blend')
