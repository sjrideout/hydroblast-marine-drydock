# The first job's boat, a bay boat called Reel Clean, and its trailer. build.py reads this file.
# ---------------------------------------------------------------- the hull's lines
AFT, BOW = -2.45, 3.2
def sheer(v):
    t = clamp((v - .30) / .70); s = clamp(1 - v / .30)
    return 1.14 * (1 - t ** 2.4) * (1 - .05 * s * s), AFT + (BOW - AFT) * v, 1.88 + .34 * v ** 1.7
def chine(v):
    t = clamp((v - .28) / .72)
    return .98 * (1 - t ** 2), AFT + (2.62 - AFT) * v, 1.10 + .62 * clamp((v - .25) / .75) ** 2.1
def keel(v): return .80 + .92 * clamp((v - .45) / .55) ** 2.6
def inner(v):
    t = clamp((v - .30) / .70)
    return .92 * (1 - t ** 2.5), AFT + .30 + (2.52 - AFT - .30) * v, 1.89 + .31 * v ** 1.7
def topside(v, w):
    cx, cl, ch = chine(v); sx, sl, sh = sheer(v); cx += .05 * (1 - clamp((v - .28) / .72) ** 2); b = 4 * w * (1 - w)
    x = lerp(cx, sx, w); x += .030 * b * (1 - smooth(.3, .7, v)); x *= 1 - .24 * b * smooth(.45, .95, v)
    return x, lerp(cl, sl, w) + .05 * b * v, lerp(ch, sh, w)
def under(v, u):
    cx, cl, ch = chine(v); k = keel(v); return cx * u, cl, lerp(k, ch, u) - .035 * 4 * u * (1 - u) * smooth(.4, .8, v)
NV = 40; VS = [(i / NV) ** .88 for i in range(NV+1)]
DECK, CAST = 1.50, 1.90

def boat():
    for s in (1, -1):
        side = lambda q, s=s: Vector((s, 0, .0))
        grid([[P(s*x, l, h) for x, l, h in (topside(v, w / 10) for v in VS)] for w in range(10, -1, -1)], 'topside', dens=1.45, out=side)
        # bottom with one lifting strake, then the flat of the chine
        prof = []
        for u in (0, .17, .34, .5): prof.append([P(s*x, l, h) for x, l, h in (under(v, u) for v in VS)])
        st = lambda v: .07 * (1 - smooth(.72, .9, v))
        prof.append([P(s*(under(v, .5)[0] + st(v)), chine(v)[1], under(v, .5)[2] + .004) for v in VS])
        def onb(v, x): cx = max(chine(v)[0], 1e-6); return under(v, clamp(x / cx))
        prof.append([P(s*(under(v, .5)[0] + st(v)), chine(v)[1], onb(v, under(v, .5)[0] + st(v))[2]) for v in VS])
        for u in (.72, .86, 1): prof.append([P(s*x, l, h) for x, l, h in (under(v, max(u, .5 + st(v) / max(chine(v)[0], .01) if chine(v)[0] > .2 else u)) for v in VS)])
        prof.append([P(s*x, l, h) for x, l, h in (topside(v, 0) for v in VS)])
        grid(prof[::-1], 'bottom', dens=1., sharp=28, out=lambda q: Vector((0, 0, -1)))
        # gunwale, rolled over into the cockpit, and the cockpit side
        g = []
        for k, (w, d) in enumerate(((0, 0), (.06, .018), (.2, .028), (.5, .032), (.8, .028), (.94, .018), (1, 0))):
            g.append([P(s*lerp(sheer(v)[0], inner(v)[0], w), lerp(sheer(v)[1], inner(v)[1], w), lerp(sheer(v)[2], inner(v)[2], w) + d + .012) for v in VS])
        grid(g, 'gunwale', out=lambda q: Vector((0, 0, 1)), dens=1.1)
        wall = []
        for w in (0, .02, .5, 1): wall.append([P(s*max(0, inner(v)[0] - (.02 * min(w * 50, 1) + .03 * w) * (1 if inner(v)[0] > .06 else 0)), inner(v)[1], lerp(inner(v)[2] + .012, DECK if inner(v)[1] < 1.30 else CAST - .01, w)) for v in VS])
        grid(wall, 'liner', out=lambda q, s=s: Vector((-s, -.3, 0)), dens=.9)
        # rub rail: dark rubber with a steel strip
        rail = [(sheer(v)[0], sheer(v)[1], sheer(v)[2] - .012) for v in VS]
        tube([P(s*(x + .006), l, h) for x, l, h in rail], .036, 'rubber', 10, squash=(.8, 1))
        tube([P(s*(x + .030), l + .004, h) for x, l, h in rail[:-1]], .012, 'steel', 6, squash=(.9, 1))
        # bow rail
        rv = [.60 + .345 * i / 14 for i in range(15)]; mid = lambda v: tuple(lerp(a, b, .45) for a, b in zip(sheer(v), inner(v)))
        top = [mid(v) for v in rv]; hi = lambda i: .15 * smooth(0, 1.6, i) * smooth(0, 1.6, 14 - i) + .03
        tube([P(s*x, l, h + hi(i)) for i, (x, l, h) in enumerate(top)], .0135, 'steel', 8)
        for i in (0, 4, 8, 11, 14): x, l, h = top[i]; tube([P(s*x, l, h + .01), P(s*x, l, h + hi(i))], .011, 'steel', 7, caps=False); lathe([(0, .012), (.026, .010), (.030, 0)], (s*x, l, h + .032), (0, 0, 1), 'steel', 12)
        # cleats and rod holders
        for v in (.06, .42, .66): cleat(s, v, mid)
        for v in (.17, .31): x, l, h = mid(v); lathe([(.026, -.02), (.026, .008), (.046, .008), (.050, 0)], (s*x, l, h + .032), (0, 0, 1), 'steel', 18); lathe([(0, 0), (.027, 0)], (s*x, l, h + .034), (0, 0, 1), 'black', 14)
        # thru-hull fittings
        for l in (-2.32, -2.20): v = (l - AFT) / (BOW - AFT); x, _, h = topside(v, .62); lathe([(0, -.004), (.014, -.004), (.018, .010), (.030, .006), (.032, -.01)], (s*x, l, h), (s, 0, .1), 'steel', 14)
    # transom, its top, and the wall behind it
    prof = [(0, keel(0))] + [(under(0, u)[0], under(0, u)[2]) for u in (.34, .7, 1)] + [(topside(0, w/5)[0], topside(0, w/5)[2]) for w in range(6)]
    grid([[P(x * k / 6, AFT, h) for k in range(-6, 7)] for x, h in prof[::-1]], 'transom', out=lambda q: Vector((0, 1, 0)), dens=1.1)
    tube([P(sheer(0)[0] * k / 6, AFT - .004, sheer(0)[2] - .012) for k in range(-6, 7)], .036, 'rubber', 10, squash=(1, .8))
    o, i = sheer(0), inner(0)
    grid([[P(lerp(o[0], i[0], w) * k / 6, lerp(o[1], i[1], w), lerp(o[2], i[2], w) + d + .012) for k in range(-6, 7)] for w, d in ((0, 0), (.06, .018), (.2, .028), (.5, .032), (.8, .028), (.94, .018), (1, 0))], 'gunwale', out=lambda q: Vector((0, 0, 1)), dens=1.1)
    grid([[P((i[0] - .05 * w) * k / 6, i[1] + .0, lerp(i[2] + .012, DECK, w)) for k in range(-6, 7)] for w in (0, .5, 1)], 'liner', out=lambda q: Vector((0, -1, 0)), dens=.9)
    # decks
    step = 1.15; vi = lambda l: (l - AFT - .30) / (2.52 - AFT - .30); ix = lambda l: inner(vi(l))[0]
    ls = [AFT + .30 + (step - AFT - .30) * k / 10 for k in range(11)]
    grid([[P((ix(l) - .045) * k / 6, l, DECK) for k in range(-6, 7)] for l in ls], 'liner', out=lambda q: Vector((0, 0, 1)), dens=.9)
    lc = [step + (2.515 - step) * (k / 14) ** .9 for k in range(15)]; cx = lambda l: max(ix(l) - .02, 0)
    grid([[P(cx(l) * k / 6, l, CAST) for k in range(-6, 7)] for l in lc], 'liner', out=lambda q: Vector((0, 0, 1)), dens=.9)
    grid([[P((ix(step) - .02) * k / 6, step, h) for k in range(-6, 7)] for h in (CAST, DECK)], 'liner', out=lambda q: Vector((0, 1, 0)), dens=.9)
    tube([P((ix(step) - .022) * k / 6, step, CAST) for k in range(-6, 7)], .016, 'liner', 8)
    # foam teak pads, raised a little so their edges catch the light
    def pad(pts, h, t=.009): prism(pts, h - .002, h + t, 'teak', .004, 1, 1.15, 'h')
    edge = lambda l, g: ix(l) - .05 - g
    L = [-2.06 + (-.02 + 2.06) * k / 8 for k in range(9)]
    pad([(edge(l, .05), l) for l in (-2.08, -1.7, -1.32)] + [(-edge(l, .05), l) for l in (-1.32, -1.7, -2.08)], DECK)
    for s in (1, -1): q = [-1.28 + (1.08 + 1.28) * k / 9 for k in range(10)]; pad([(s*edge(l, .05), l) for l in q] + [(s*.52, l) for l in (1.08, -1.28)], DECK)
    q = [step + .06 + (2.30 - step - .06) * k / 9 for k in range(10)]; pad([(cx(l) - .05, l) for l in q] + [(-cx(l) + .05, l) for l in q[::-1]], CAST)
    prism(rounded(0, 1.66, .22, .17, .04), CAST + .006, CAST + .024, 'gel', .006, 2, axis='h'); lathe([(0, .004), (.02, .004), (.024, 0)], (0, 1.54, CAST + .024), (0, 0, 1), 'steel', 12)
    box((0, step - .012, 1.70), (.50, .03, .25), 'gel', .012); box((0, step - .03, 1.70), (.09, .012, .03), 'steel', .004)
    # console with a seat in front
    prism([(.56, DECK), (.44, 2.24), (.34, 2.34), (.18, 2.35), (-.14, 2.14), (-.17, 2.06), (-.17, DECK)], -.42, .42, 'gel', .035, 3)
    box((0, .70, 1.62), (.70, .34, .26), 'gel', .03, 3); box((0, .71, 1.78), (.72, .36, .09), 'cushion', .035, 3); box((0, .50, 2.02), (.62, .07, .34), 'cushion', .03, 3, rot=Matrix.Rotation(-.13, 3, 'X'))
    box((0, -.175, 1.77), (.56, .02, .42), 'gel', .008); box((.20, -.19, 1.78), (.03, .012, .09), 'steel', .004)
    dash = Matrix.Rotation(math.atan2(.21, .32), 3, 'X')
    for x, w in ((-.19, .30), (.19, .24)): box((x, .045, 2.272), (w, .19, .02), 'black', .008, rot=dash); box((x, .043, 2.283), (w - .03, .155, .012), 'screen', .003, 1, 1.6, rot=dash)
    for k in range(5): box((.04 * k - .08 + .2, -.095, 2.178), (.022, .018, .02), 'black', .003, 1, rot=dash)
    wc, wn = Vector((.0, -.24, 2.10)), Vector((0, -.75, .66)).normalized(); wu = Vector((0, .66, .75)).normalized()
    ring = [wc + Vector((1, 0, 0)) * .17 * cos(2*pi*k/24) + wu * .17 * sin(2*pi*k/24) for k in range(24)]
    tube([P(*q) for q in ring], .014, 'black', 8, closed=True)
    for a in (pi/2, pi*7/6, pi*11/6): q = wc + Vector((1, 0, 0)) * .165 * cos(a) + wu * .165 * sin(a); tube([P(*(wc - wn * .02)), P(*q)], .009, 'steel', 6, caps=False)
    lathe([(0, .012), (.026, .008), (.034, -.02), (.022, -.09)], tuple(wc), tuple(wn), 'black', 16)
    box((.34, -.15, 2.17), (.08, .10, .08), 'black', .015); tube([P(.34, -.16, 2.2), P(.34, -.19, 2.33)], .010, 'steel', 7); lathe([(0, .03), (.02, .02), (.024, 0), (.016, -.025), (0, -.03)], (.34, -.193, 2.34), (0, 0, 1), 'black', 12)
    # windshield
    prism([(.40, 2.30), (.43, 2.30), (.20, 2.84), (.17, 2.84)], -.38, .38, 'glass', .008, 2, 1.1)
    for s in (1, -1): prism([(.42, 2.30), (.06, 2.28), (.06, 2.44), (.19, 2.84)], s*.385, s*.40, 'glass', .004, 1, 1.1)
    tube([P(x, l, h) for x, l, h in ((-.395, .05, 2.45), (-.395, .18, 2.85), (-.36, .185, 2.865), (.36, .185, 2.865), (.395, .18, 2.85), (.395, .05, 2.45))], .011, 'steel', 7)
    # leaning post over a cooler
    box((0, -.98, 2.03), (.86, .36, .11), 'cushion', .045, 3); box((0, -1.19, 2.36), (.82, .07, .22), 'cushion', .03, 3)
    for s in (1, -1):
        tube([P(s*.40, -.84, DECK), P(s*.40, -.86, 1.99)], .017, 'steel', 8); tube([P(s*.40, -1.20, DECK), P(s*.40, -1.13, 1.96), P(s*.40, -1.19, 2.14), P(s*.40, -1.205, 2.42)], .017, 'steel', 8)
        tube([P(s*.40, -.85, 1.66), P(s*.40, -1.165, 1.66)], .013, 'steel', 7, caps=False)
    box((0, -1.01, 1.63), (.66, .36, .27), 'cooler', .03, 3, taper=(1.04, 1.05)); box((0, -1.01, 1.765), (.72, .41, .075), 'cooler', .025, 3)
    for x in (-.2, .2): box((x, -.795, 1.72), (.05, .025, .10), 'black', .008)
    # T-top
    for s in (1, -1):
        tube([P(s*.47, .52, DECK), P(s*.47, .46, 2.3), P(s*.50, .30, 3.33), P(s*.50, .22, 3.385)], .021, 'steel', 9); tube([P(s*.47, -.20, DECK), P(s*.47, -.22, 2.25), P(s*.50, -.52, 3.30), P(s*.50, -.60, 3.385)], .021, 'steel', 9)
        tube([P(s*.50, -.98, 3.392), P(s*.50, .72, 3.392)], .019, 'steel', 8); tube([P(s*.47, .455, 2.36), P(s*.47, -.25, 2.36)], .014, 'steel', 7, caps=False)
        tube([P(s*.49, .36, 2.95), P(s*.49, -.42, 2.95)], .014, 'steel', 7, caps=False)
    for l in (-.98, -.13, .72): tube([P(-.66, l, 3.392), P(.66, l, 3.392)], .016, 'steel', 8)
    bm = bmesh.new(); rings = []
    for g, h, in ((.03, 3.405), (0, 3.425), (0, 3.455), (.025, 3.475), (.10, 3.487), (.30, 3.50), (.55, 3.506)): rings.append([bm.verts.new(P(x, l, h)) for x, l in rounded(0, -.13, .80 - g, 1.02 - g, max(.22 - g * .4, .02), 6)])
    for a, b in zip(rings, rings[1:]):
        for k in range(len(a)): bm.faces.new((a[k], a[(k+1) % len(a)], b[(k+1) % len(b)], b[k]))
    bm.faces.new(rings[0]); bm.faces.new(rings[-1]); finish(bm, 'hardtop', 1.0, 40)
    for x in (-.45, -.15, .15, .45): lathe([(.020, 0), (.024, .0), (.024, .27), (.031, .30), (.031, .31), (.022, .31), (.020, .05)], (x, -1.12, 3.38), (0, -.42, 1), 'steel', 12); box((x, -1.14, 3.41), (.05, .05, .03), 'steel', .006)
    box((0, .90, 3.45), (.60, .05, .055), 'black', .012); box((0, .928, 3.45), (.55, .01, .036), 'lamp', .003, 1)
    tube([P(.62, -.5, 3.48), P(.62, -.62, 4.02)], [.011, .006], 'white', 7); lathe([(.024, 0), (.024, .03), (.014, .06)], (.62, -.5, 3.475), (0, -.2, 1), 'steel', 12)
    lathe([(.03, 0), (.03, .05), (.022, .06), (.022, .10), (0, .11)], (0, -.7, 3.49), (0, 0, 1), 'white', 14)
    lathe([(0, .05), (.030, .044), (.046, .020), (.050, -.03), (.044, -.07), (0, -.075)], (0, BOW - .012, sheer(1)[2] + .004), (0, 0, 1), 'rubber', 16)
    # bow light and eye, trim tabs
    x, l, h = sheer(.985); lathe([(0, .03), (.03, .022), (.04, 0)], (0, l - .10, h + .045), (0, 0, 1), 'steel', 14)
    for s in (1, -1): box((s*.62, AFT - .10, 1.045), (.36, .20, .012), 'steel', .004, 1, rot=Matrix.Rotation(s*-.29, 3, 'Y')); tube([P(s*.62, AFT - .13, 1.06), P(s*.62, AFT, 1.30)], .016, 'black', 8)
    motor()

def motor():
    c = -2.86
    loft([(1.84, c, .25, .165, 2.6), (1.87, c, .285, .195, 2.8), (1.93, c, .305, .212, 3)], 'motortrim')
    loft([(1.935, c, .300, .207, 3), (1.945, c, .312, .218, 3), (2.05, c - .005, .328, .226, 3), (2.20, c - .008, .332, .226, 3), (2.33, c - .006, .322, .216, 2.9), (2.42, c, .300, .196, 2.8), (2.475, c + .006, .262, .168, 2.6), (2.505, c + .012, .205, .125, 2.5), (2.518, c + .016, .12, .07, 2.3)], 'cowl', 36, 1.5)
    loft([(1.85, c + .02, .20, .115, 2.4), (1.70, c + .03, .165, .092, 2.3), (1.45, c + .03, .150, .078, 2.2), (1.20, c + .02, .150, .066, 2.1), (1.06, c + .0, .165, .060, 2)], 'motor', 24, 1.1)
    prism([(0.0, -2.66), (.075, -2.70), (.125, -2.84), (.125, -3.08), (.085, -3.17), (-.085, -3.17), (-.125, -3.08), (-.125, -2.84), (-.075, -2.70)], 1.045, 1.060, 'motor', .005, 2, axis='h')
    loft([(1.05, c - .0, .165, .046, 2), (.88, c + .01, .14, .034, 2), (.76, c + .01, .145, .036, 2)], 'motor', 20, 1.1)
    lathe([(0, .25), (.018, .242), (.038, .21), (.054, .14), (.060, .04), (.060, -.10), (.054, -.155), (.045, -.16)], (0, c + .01, .755), (0, 1, 0), 'motor', 20, 1.1)
    prism([(-2.74, .72), (-2.82, .56), (-2.90, .535), (-3.0, .55), (-2.97, .72)], -.008, .008, 'motor', .004, 1)
    lathe([(.050, 0), (.052, -.09), (.044, -.13), (.018, -.145), (0, -.15)], (0, -3.008, .755), (0, 1, 0), 'steel', 18)
    for k in range(3): # propeller blades, twisted
        rows = []
        for i in range(7):
            r = .045 + .125 * i / 6; w = .055 * (sin(pi * (.22 + .70 * i / 6)) ** .8); tw = .95 - .55 * i / 6; rows.append([])
            for j in range(5):
                a = (j / 4 - .5) * 2 * w; rows[-1].append((a * cos(tw), a * sin(tw), r))
        for o in (.004, -.004): # both faces
            R = []
            for rw in rows:
                R.append([])
                for a, b, r in rw: t = 2*pi*k/3 + a / r * .9; R[-1].append(P(r * sin(t), -3.065 + b * .75 + o, .755 + r * cos(t)))
            grid(R, 'steel', out=lambda q, o=o: Vector((0, -o, 0)), sharp=60)
    box((0, -2.53, 1.60), (.24, .15, .46), 'motortrim', .025, 2); box((0, -2.60, 1.62), (.15, .12, .36), 'motor', .02, 2)
    for x in (-.14, .14): box((x, -2.47, 1.62), (.05, .07, .40), 'motortrim', .012)
    tube([P(-.06, -2.60, 1.92), P(-.10, -2.44, 2.0), P(-.16, -2.30, 1.98), P(-.22, -2.20, 1.90)], .026, 'black', 9)
    tube([P(.06, -2.60, 1.92), P(.08, -2.48, 1.975), P(.11, -2.34, 1.97), P(.14, -2.22, 1.90)], .016, 'black', 8)

# ---------------------------------------------------------------- the trailer
def bottom_h(x, l):
    v = clamp((l - AFT) / (2.62 - AFT)); cx, _, ch = chine(v); return lerp(keel(v), ch, clamp(abs(x) / cx)) - .006

def trailer():
    F = .50
    for s in (1, -1):
        beam((s*.64, -2.38, F), (s*.64, 1.05, F), .06, .11); beam((s*.64, 1.02, F), (s*.04, 2.75, F), .06, .11)
        # carpeted bunk that follows the hull
        ls = [-2.32 + 2.75 * k / 12 for k in range(13)]; rows = []
        for l in ls:
            x = .50; h0 = bottom_h(x - .05, l); h1 = bottom_h(x + .05, l); rows.append([P(s*a, l, b) for a, b in ((x - .05, h0 - .002), (x + .05, h1 - .002), (x + .055, h1 - .012), (x + .055, h1 - .062), (x - .055, h0 - .062), (x - .055, h0 - .012), (x - .05, h0 - .002))])
        cs = [sum(r[:-1], Vector()) / 6 for r in rows]; grid(rows, 'carpet', out=lambda q: q - min(cs, key=lambda m: (m - q).length), wrap=True, sharp=40)
        disc(rows[0][:-1], P(0, -1, 0), 'carpet'); disc(rows[-1][:-1], P(0, 1, 0), 'carpet')
        for l in (-2.05, -1.15, -.15, .33): h = bottom_h(.5, l) - .06; beam((s*.50, l, F + .02), (s*.50, l, h), .05, .05); box((s*.55, l, F + .075), (.16, .09, .012), 'galv', .003, 1); box((s*.50, l, h - .01), (.12, .11, .014), 'galv', .003, 1)
        # fender over both wheels
        R, a0 = .375, .05; path = [(-.95 - R * cos(t), .33 + R * sin(t)) for t in [a0 + (pi/2 - a0) * k / 8 for k in range(9)]] + [(-.20 + R * sin(t), .33 + R * cos(t)) for t in [(pi/2 - a0) * k / 8 for k in range(9)]]
        for g, nm in ((0, 1), (-.006, -1)):
            pth = [(l + g * 0, h + g) for l, h in path]
            sec = ((.90, 0), (.905, .004), (1.145, .004), (1.16, -.004), (1.163, -.03)); cc = Vector(P(0, -.575, .33))
            grid([[P(s*x, l, h + d) for x, d in sec] for l, h in pth], 'plate', out=lambda q, nm=nm: nm * (Vector((0, q.y - cc.y, q.z - cc.z)) + Vector((s*.25, 0, 0))), wrap=True)
        for l in (-1.18, -.575, .03): beam((s*.66, l, F + .03), (s*.93, l, .66 if l != -.575 else .69), .04, .025)
        for l in (-.95, -.20):
            wheel(s, l); tube([P(s*.60, l, .31), P(s*.98, l, .31)], .032, 'galv', 10); beam((s*.64, l - .02, F - .04), (s*.64, l - .02, .29), .07, .09)
        # lights, guide and steps
        box((s*.97, -2.42, F), (.20, .05, .09), 'black', .01); box((s*.97, -2.448, F), (.18, .02, .07), 'redlens', .006, 1)
        box((s*1.168, .18, .66), (.012, .05, .03), 'amber', .004, 1)
    for l in (-.95, -.20): tube([P(-.62, l, .31), P(.62, l, .31)], .030, 'galv', 10, caps=False)
    for l, w in ((-2.38, .98), (-1.5, .61), (-.575, .61), (.55, .61), (1.35, .50)): beam((-w, l, F - .0), (w, l, F - .0), .06, .09)
    for l in (-2.38, -1.5, .55, 1.35): # keel rollers
        h = bottom_h(0, l) - .038; lathe([(0, -.075), (.030, -.072), (.036, -.05), (.026, 0), (.036, .05), (.030, .072), (0, .075)], (0, l, h), (1, 0, 0), 'rubber', 16)
        for s in (1, -1): beam((s*.095, l, F + .03), (s*.095, l, h + .02), .012, .05, 'galv', .002)
    beam((0, 2.40, F), (0, 3.80, F), .08, .11)
    # winch post and bow stop
    beam((0, 3.16, F + .05), (0, 3.02, 1.42), .07, .07); beam((0, 2.72, F + .05), (0, 3.06, 1.14), .05, .05); beam((0, 3.03, 1.34), (0, 2.80, 1.50), .06, .05)
    lathe([(0, -.07), (.034, -.068), (.044, -.05), (.026, 0), (.044, .05), (.034, .068), (0, .07)], (0, 2.755, 1.545), (1, 0, 0), 'rubber', 16)
    for s in (1, -1): prism([(2.72, 1.50), (2.72, 1.57), (2.79, 1.58), (2.90, 1.50), (2.90, 1.44)], s*.078, s*.086, 'galv', .003, 1); prism([(2.95, 1.42), (2.95, 1.60), (3.17, 1.60), (3.14, 1.42)], s*.055, s*.061, 'galv', .003, 1)
    lathe([(0, -.05), (.052, -.05), (.052, .05), (0, .05)], (0, 3.06, 1.52), (1, 0, 0), 'strap', 18); tube([P(.06, 3.06, 1.52), P(.115, 3.06, 1.52)], .012, 'steel', 8); beam((.115, 3.06, 1.53), (.115, 3.20, 1.69), .008, .028, 'galv', .002); tube([P(.115, 3.20, 1.69), P(.205, 3.20, 1.69)], .016, 'black', 9)
    ex, el, eh = topside(1, .12); beam((0, 3.03, 1.56), (0, el + .03, eh + .005), .045, .004, 'strap', .001)
    tube([P(0, el + .05 * sin(t) * .8 - .005, eh - .03 * cos(t)) for t in [pi * k / 8 for k in range(9)]], .008, 'steel', 7)
    # coupler and jack
    prism([(3.70, .44), (3.70, .565), (3.86, .575), (3.98, .56), (4.03, .52), (4.02, .45)], -.055, .055, 'galv', .014, 2); beam((0, 3.80, .575), (0, 3.93, .61), .03, .012, 'redlens', .003)
    tube([P(.125, 3.42, .22), P(.125, 3.42, .96)], .029, 'galv', 12); tube([P(.125, 3.42, .13), P(.125, 3.42, .24)], .021, 'steel', 10); box((.07, 3.42, .55), (.06, .12, .12), 'galv', .006, 1)
    lathe([(.034, 0), (.034, .03), (.02, .04), (0, .042)], (.125, 3.42, .955), (0, 0, 1), 'black', 14); tube([P(.125, 3.42, .90), P(.20, 3.42, .90), P(.225, 3.42, .90)], .009, 'steel', 7); tube([P(.222, 3.42, .90), P(.222, 3.42, .77)], .008, 'steel', 7); lathe([(0, .0), (.015, .0), (.017, -.07), (0, -.07)], (.222, 3.42, .77), (0, 0, 1), 'black', 10)
    lathe([(0, -.022), (.05, -.022), (.066, -.014), (.066, .014), (.05, .022), (0, .022)], (.125, 3.42, .067), (1, 0, 0), 'rubber', 18)
    for s in (1, -1): box((.125 + s*.031, 3.42, .105), (.006, .05, .10), 'galv', .001, 1)
    box((-.30, -2.425, .415), (.26, .008, .13), 'white', .003, 1)
