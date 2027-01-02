# The mahogany runabout, Old Flame, and its trailer. build.py reads this file.
# ---------------------------------------------------------------- the hull's lines
AFT, BOW, CB = -2.75, 3.0, 2.72
CF, CA, SOLE = .98, -1.18, 1.16 # the cockpit: front, back, floor
def sheer(v):
    t = clamp((v - .42) / .58); s = clamp(1 - v / .42)
    return .96 * (1 - t ** 2.7) * (1 - .24 * s ** 1.7), AFT + (BOW - AFT) * v, 1.60 + .05 * s * s + .27 * t ** 1.8
def chine(v):
    t = clamp((v - .30) / .70); s = clamp(1 - v / .42)
    return .84 * (1 - t ** 1.9) * (1 - .05 * s), AFT + (CB - AFT) * v, .97 + .46 * clamp((v - .30) / .70) ** 2.1
def keel(v): return .76 + .67 * clamp((v - .55) / .45) ** 2.6
def topside(v, w):
    cx, cl, ch = chine(v); sx, sl, sh = sheer(v); b = 4 * w * (1 - w); s = clamp(1 - v / .5)
    x = lerp(cx, sx, w) + b * (.035 + .075 * s) * (1 - smooth(.45, .9, v)); x *= 1 - .20 * b * smooth(.55, .97, v)
    return x, lerp(cl, sl, w) + .05 * b * v ** 3, lerp(ch, sh, w)
def under(v, u):
    cx, cl, ch = chine(v); return cx * u, cl, lerp(keel(v), ch, u) - .02 * 4 * u * (1 - u)
NV = 42; VS = [(i / NV) ** .92 for i in range(NV+1)]
vat = lambda l: clamp((l - AFT) / (BOW - AFT)); edge = lambda l: sheer(vat(l))[0]
def deck(x, l): q = clamp(abs(x) / max(edge(l), .02)); return sheer(vat(l))[2] + .016 * smooth(1, .97, q) + .075 * min(1, edge(l) / .8) * (1 - q * q)
cw = lambda l: min(.72, edge(l) - .17) # half width of the cockpit
def inside(h):
    """How wide the hull is at this height, for things that must stay inside it."""
    pts = []
    for v in VS:
        for k in range(20):
            a, b = topside(v, k / 20), topside(v, (k + 1) / 20)
            if a[2] <= h <= b[2]: t = (h - a[2]) / (b[2] - a[2]); pts.append((lerp(a[1], b[1], t), lerp(a[0], b[0], t))); break
    pts.sort(); return lambda l: float(np.interp(l, [p[0] for p in pts], [p[1] for p in pts]))
hx = inside(SOLE); fw = lambda l: min(cw(l) - .02, hx(l) - .035) # half width of the floor

def boat():
    up = lambda q: Vector((0, 0, 1)); ACROSS = [0, .17, .34, .51, .68, .82, .92, .975, 1]; full = [-a for a in ACROSS[:0:-1]] + ACROSS
    for s in (1, -1):
        grid([[P(s*x, l, h) for x, l, h in (topside(v, w / 10) for v in VS)] for w in range(10, -1, -1)], 'topside', dens=1.5, out=lambda q, s=s: Vector((s, 0, 0)))
        grid([[P(s*x, l, h) for x, l, h in (under(v, u) for v in VS)] for u in (1, .8, .6, .4, .2, 0)], 'bottom', out=lambda q: Vector((0, 0, -1)))
        tube([P(s*(x + .004), l, h) for x, l, h in (topside(v, .004) for v in VS[:-2])], .012, 'bottom', 6) # spray rail
        rail = [(x, l, h - .004) for x, l, h in map(sheer, VS)]; tube([P(s*(x + .004), l, h) for x, l, h in rail], .017, 'steel', 8, squash=(.9, 1))
        ls = [CA + (CF - CA) * k / 14 for k in range(15)]
        grid([[P(s*lerp(cw(l), edge(l), w), l, deck(lerp(cw(l), edge(l), w), l)) for w in (0, .3, .6, .85, .95, 1)] for l in ls], 'deck', dens=1.5, out=up)
        grid([[P(s*lerp(cw(l), fw(l), w), l, lerp(deck(cw(l), l), SOLE, w)) for l in ls] for w in (0, .5, 1)], 'leather', out=lambda q, s=s: Vector((-s, 0, 0)))
        for l in (-2.25, 1.75): deck_cleat(s, l, edge, deck)
        # chrome cutwater down the stem
        vs = [.984, .992, 1]; grid([[P(s*(x + .004), l + .004, h) for x, l, h in (topside(v, w / 10) for w in range(0, 11))] for v in vs], 'steel', dens=1.2, out=lambda q, s=s: Vector((s, .6, 0)))
        # clamshell vents and exhausts
        for l in (-1.62, -2.02): vent(s*.52, l)
        lathe([(.034, -.02), (.041, 0), (.041, .07), (.034, .07), (.032, 0), (0, 0)], (s*.44, AFT, 1.10), (0, -1, 0), 'steel', 18)
        for l in (-2.5, -2.38): x, _, h = topside(vat(l), .22); lathe([(0, -.004), (.014, -.004), (.018, .010), (.030, .006), (.032, -.01)], (s*x, l, h), (s, 0, .1), 'steel', 14)
    # transom, curved like a barrel
    prof = [(0, keel(0))] + [(under(0, u)[0], under(0, u)[2]) for u in (.35, .7, 1)] + [(topside(0, w/7)[0], topside(0, w/7)[2]) for w in range(8)] + [(q * sheer(0)[0], deck(q * sheer(0)[0], AFT)) for q in (.97, .8, .5, .2)]
    grid([[P(x * k / 8, AFT, h) for k in range(-8, 9)] for x, h in prof[::-1]], 'transom', out=lambda q: Vector((0, 1, 0)), dens=1.4)
    tube([P(sheer(0)[0] * a, AFT - .002, deck(sheer(0)[0] * a, AFT) - .006) for a in full], .014, 'steel', 7)
    for ls in ([CF + (BOW - CF) * (k / 24) ** .94 for k in range(25)], [AFT + (CA - AFT) * k / 12 for k in range(13)]):
        grid([[P(edge(l) * a, l, deck(edge(l) * a, l)) for a in full] for l in ls], 'deck', dens=1.5, out=up)
    # cockpit
    grid([[P(fw(l) * k / 4, l, SOLE) for k in range(-4, 5)] for l in (CA, -.7, -.1, .5, CF)], 'floor', out=up)
    for l, d, m in ((CF, -1, 'deck'), (CA, 1, 'leather')): grid([[P(lerp(cw(l), fw(l), w) * k / 6, l, lerp(deck(cw(l) * k / 6, l), SOLE, w)) for k in range(-6, 7)] for w in (0, .5, 1)], m, out=lambda q, d=d: P(0, d, 0))
    ring = []
    for l in [CA + (CF - CA) * k / 14 for k in range(15)]: ring.append((cw(l) + .004, l))
    ring = ring + [(cw(CF) * (1 - k / 4), CF + .03 * sin(pi * k / 8)) for k in range(1, 8)] + [(-x, l) for x, l in ring[::-1]] + [(-cw(CA) * (1 - k / 4), CA) for k in range(1, 8)]
    tube([P(x, l, deck(x, l) + .008) for x, l in ring], .021, 'trimwood', 8, closed=True)
    # dash: varnished wood, chrome-rimmed dials, a big white wheel
    prism([(CF, 1.36), (CF, 1.66), (.90, 1.66), (.85, 1.62), (.87, 1.40)], -.60, .60, 'trimwood', .015, 2)
    for x, r in ((-.42, .052), (-.30, .038), (-.20, .038), (.0, .038), (.10, .038)): gauge(x, .860, 1.525, r)
    box((.38, .862, 1.52), (.26, .012, .13), 'steel', .004, 1); box((.38, .853, 1.52), (.235, .012, .108), 'trimwood', .004, 1)
    wc, wn = Vector((-.31, .66, 1.56)), Vector((0, -.80, .60)).normalized(); wu = Vector((0, .60, .80)).normalized(); at = lambda a, r: P(*(wc + Vector((1, 0, 0)) * r * cos(a) + wu * r * sin(a)))
    tube([at(2*pi*k/28, .185) for k in range(28)], .013, 'ivory', 8, closed=True); tube([at(2*pi*k/20, .10) for k in range(20)], .006, 'steel', 6, closed=True)
    for a in (pi/2, pi*7/6, pi*11/6): tube([P(*(wc - wn * .015)), at(a, .18)], .009, 'steel', 6, caps=False)
    lathe([(0, .016), (.024, .012), (.036, -.01), (.020, -.06), (.018, -.26)], tuple(wc), tuple(wn), 'steel', 16)
    # two benches in buttoned leather, and a wooden back behind the front one
    for l in (.10, -.90):
        w = cw(l) - .06; box((0, l + .02, 1.24), (w * 2, .42, .16), 'trimwood', .01); box((0, l + .03, 1.385), (w * 2, .48, .15), 'leather', .05, 3)
        R = Matrix.Rotation(-.16, 3, 'X')
        for k in (-1, 1): box((k * w / 2, l - .235, 1.60), (w - .012, .13, .40), 'leather', .05, 3, rot=R)
    box((0, -.235, 1.50), (cw(-.2) * 2 - .05, .035, .62), 'trimwood', .012, rot=Matrix.Rotation(-.16, 3, 'X')); tube([P(-.5, -.30, 1.70), P(-.5, -.335, 1.70), P(.5, -.335, 1.70), P(.5, -.30, 1.70)], .010, 'steel', 7)
    # wraparound windscreen in a chrome frame
    def scr(a, w): x = (.83 - .06 * w) * sin(a); l = .76 + .70 * max(cos(a), 0) ** .8 - .26 * w * (.35 + .65 * cos(a)); return Vector((x, l, lerp(deck(x, l), 1.72 + .31 * (.12 + .88 * cos(a) ** .7), w)))
    an = [-1.42 + 2.84 * k / 28 for k in range(29)]; nrm = lambda a: Vector((sin(a), cos(a), 0))
    for g, sgn in ((0, 1), (.010, -1)): grid([[P(*(scr(a, w) - nrm(a) * g)) for a in an] for w in (0, .33, .66, 1)], 'glass', dens=1.2, out=lambda q, sgn=sgn: sgn * Vector((q.x, q.y - .7, .2)) if False else sgn * Vector((q.x, q.y + .9, .2)))
    for w, r in ((0, .013), (1, .012)): tube([P(*(scr(a, w) - nrm(a) * .005)) for a in an], r, 'steel', 8)
    for a in (0, ): tube([P(*(scr(a, w) + nrm(a) * .003)) for w in (0, .5, 1)], .010, 'steel', 7)
    # engine hatches, outlined in chrome, each with a pull
    for s in (1, -1):
        q = [(s*.03, -1.34), (s*.36, -1.34), (s*.36, -2.34), (s*.03, -2.34)]; tube([P(x, l, deck(x, l) + .001) for x, l in subdivide(q, .12)], .006, 'steel', 6, closed=True)
        for l in (-1.55, -2.12): box((s*.085, l, deck(.085, l) + .006), (.07, .035, .01), 'steel', .003, 1)
        box((s*.31, -1.84, deck(.31, -1.84) + .010), (.025, .11, .018), 'steel', .006, 2)
    # bow: light, chock, searchlight; stern: pole and flag
    b = BOW - .20; lathe([(0, .060), (.018, .055), (.030, .030), (.032, .010), (.044, 0)], (0, b, deck(0, b)), (0, 0, 1), 'steel', 16); lathe([(0, .012), (.016, .008), (.02, 0)], (0, b + .026, deck(0, b) + .034), (0, 1, .1), 'redlens', 10)
    l = 1.72; lathe([(.040, 0), (.034, .012), (.014, .02), (.012, .07)], (0, l, deck(0, l)), (0, 0, 1), 'steel', 16); c = (0, l, deck(0, l) + .125); lathe([(0, -.075), (.035, -.065), (.058, -.03), (.066, .02), (.066, .035), (.058, .035)], c, (0, 1, 0), 'steel', 20); lathe([(.060, .030), (.03, .040), (0, .042)], c, (0, 1, 0), 'lamp', 20)
    q = lambda t: P(0, -2.60 - .24 * t, deck(0, -2.6) + .62 * t); tube([q(0), q(.5), q(1)], .009, 'steel', 8); lathe([(0, .02), (.014, .012), (.016, 0), (.010, -.014), (0, -.018)], (0, -2.84, deck(0, -2.6) + .63), (0, 0, 1), 'steel', 12); lathe([(.028, 0), (.022, .02), (.012, .05)], (0, -2.60, deck(0, -2.6)), (0, -.3, 1), 'steel', 14)
    top = deck(0, -2.6) + .60; F = lambda u, w: P(.030 * sin(u * 7) * u, -2.836 + .24 * w * .44 - .42 * u, top - .25 * w - .05 * u * u)
    for sg in (1, -1): grid([[F(u / 10, w) + P(sg * .0025, 0, 0) for u in range(11)] for w in (0, .5, 1)], 'flag', dens=1.4, out=lambda q, sg=sg: Vector((sg, 0, 0)))
    # bow ring, then the running gear: shaft, strut, propeller, rudder
    _, el, eh = topside(1, .42); tube([P(0, el + .035 * sin(t) - .006, eh - .028 * cos(t)) for t in [pi * k / 8 for k in range(9)]], .009, 'steel', 7)
    tube([P(0, -1.35, .76), P(0, -2.13, .635)], .014, 'steel', 8); prism([(-1.90, .78), (-2.02, .78), (-2.06, .62), (-1.98, .62)], -.008, .008, 'bronze', .003, 1); lathe([(.026, -.05), (.026, .05), (.014, .06)], (0, -2.02, .652), (0, 1, .16), 'bronze', 14)
    propeller(0, -2.08, .64, .155, 3, .032); prism([(-2.36, .78), (-2.60, .78), (-2.64, .52), (-2.58, .48), (-2.42, .50)], -.011, .011, 'bronze', .005, 1); prism([(-.9, .765), (-1.3, .765), (-1.2, .69), (-1.0, .69)], -.014, .014, 'bottom', .005, 1)

def vent(x, l):
    """A chrome scoop that faces forward."""
    b = deck(x, l); R = []
    for k, (a, r, t) in enumerate(((.10, .062, .060), (.04, .064, .062), (-.04, .052, .046), (-.10, .030, .020), (-.13, .008, .004))): R.append([P(x + r * cos(pi * j / 10), l + a, b + .002 + t * sin(pi * j / 10)) for j in range(11)])
    grid(R, 'steel', out=lambda q: Vector((q.x - x, 0, .05)), sharp=50); disc(R[0], P(0, 1, 0), 'black')

# ---------------------------------------------------------------- the trailer
def trailer():
    _, el, eh = topside(1, .42)
    big_trailer(under_hull(under, keel, chine, AFT, CB), (el, eh), -2.58, (-1.05, -.32), (-2.5, .95, .46), 4.0, bend=1.1)
