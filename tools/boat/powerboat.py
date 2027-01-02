# The offshore racer, Yellow Jacket, and its trailer. build.py reads this file.
# ---------------------------------------------------------------- the hull's lines
AFT, BOW, CB = -3.0, 3.72, 2.95
CF, CA, CW, SOLE = .30, -1.42, .76, 1.36 # the cockpit: front, back, half width, floor
def sheer(v):
    t = clamp((v - .22) / .78); s = clamp(1 - v / .30)
    return 1.12 * (1 - t ** 2.15) * (1 - .05 * s * s), AFT + (BOW - AFT) * v, 1.80 + .16 * smooth(.1, 1, v)
def chine(v):
    t = clamp((v - .18) / .82)
    return .95 * (1 - t ** 1.9), AFT + (CB - AFT) * v, 1.06 + .58 * clamp((v - .25) / .75) ** 2.0
def keel(v): return .68 + .96 * clamp((v - .48) / .52) ** 2.5
def topside(v, w):
    cx, cl, ch = chine(v); sx, sl, sh = sheer(v); cx += .05 * (1 - clamp((v - .2) / .8) ** 2); b = 4 * w * (1 - w)
    x = lerp(cx, sx, w); x += .035 * b * (1 - smooth(.3, .7, v)); x *= 1 - .15 * b * smooth(.45, .95, v)
    return x, lerp(cl, sl, w) + .04 * b * v, lerp(ch, sh, w)
def under(v, u):
    cx, cl, ch = chine(v); return cx * u, cl, lerp(keel(v), ch, u) - .03 * 4 * u * (1 - u) * smooth(.4, .8, v)
NV = 44; VS = [(i / NV) ** .9 for i in range(NV+1)]
vat = lambda l: clamp((l - AFT) / (BOW - AFT))
def deck(x, l):
    """Height of the deck: a rolled edge, a crown, and a long swell up to the windscreen."""
    e, _, sh = sheer(vat(l)); q = clamp(abs(x) / max(e, .02)); k = min(1, e / .7)
    return sh + .028 * smooth(1, .955, q) + .13 * k * (1 - q * q) + .11 * k * smooth(2.7, .7, l) * smooth(-2.0, -1.2, l) * (1 - smooth(.30, .86, q))

def boat():
    up = lambda q: Vector((0, 0, 1)); ACROSS = [0, .16, .32, .48, .64, .8, .9, .96, .985, 1]
    full = [-a for a in ACROSS[:0:-1]] + ACROSS
    for s in (1, -1):
        grid([[P(s*x, l, h) for x, l, h in (topside(v, w / 9) for v in VS)] for w in range(9, -1, -1)], 'topside', dens=1.4, out=lambda q, s=s: Vector((s, 0, 0)))
        # bottom with two lifting strakes
        fade = lambda v: 1 - smooth(.74, .92, v); prof = [[P(*under(v, 0)) for v in VS]]
        for u0, u1 in ((.33, .405), (.66, .735)):
            prof += [[P(s*x, l, h) for x, l, h in (under(v, u0 - .16) for v in VS)], [P(s*x, l, h) for x, l, h in (under(v, u0) for v in VS)]]
            prof.append([P(s*under(v, lerp(u0, u1, fade(v)))[0], under(v, u0)[1], under(v, u0)[2] + .003) for v in VS])
            prof.append([P(s*x, l, h) for x, l, h in (under(v, lerp(u0, u1, fade(v)) + .0005) for v in VS)])
        prof += [[P(s*x, l, h) for x, l, h in (under(v, u) for v in VS)] for u in (.87, 1)] + [[P(s*x, l, h) for x, l, h in (topside(v, 0) for v in VS)]]
        grid(prof[::-1], 'bottom', sharp=24, out=lambda q: Vector((0, 0, -1)))
        rail = [(sheer(v)[0], sheer(v)[1], sheer(v)[2] - .006) for v in VS]
        tube([P(s*(x + .003), l, h) for x, l, h in rail], .024, 'rubber', 8, squash=(.8, 1)); tube([P(s*(x + .019), l + .004, h) for x, l, h in rail[:-1]], .008, 'steel', 6)
        # side decks, and the cockpit side below them
        ls = [CA + (CF - CA) * k / 12 for k in range(13)]
        grid([[P(s*lerp(CW, sheer(vat(l))[0], w), l, deck(lerp(CW, sheer(vat(l))[0], w), l)) for w in (0, .25, .5, .72, .88, .96, 1)] for l in ls], 'deck', dens=1.3, out=up)
        grid([[P(s*(CW - .03 * w), l, lerp(deck(CW, l), SOLE, w)) for l in ls] for w in (0, .4, 1)], 'liner', out=lambda q, s=s: Vector((-s, 0, 0)))
        box((s*(CW - .045), -.45, 1.66), (.05, .95, .16), 'seat', .022, 2) # padded side
        # thru-hull fittings, trim tabs, a handle on the deck
        for l in (-2.85, -2.74, -2.63): v = vat(l); x, _, h = topside(v, .30); lathe([(0, -.004), (.014, -.004), (.018, .010), (.030, .006), (.032, -.01)], (s*x, l, h), (s, 0, .1), 'steel', 14)
        box((s*.72, AFT - .13, .965), (.34, .26, .012), 'steel', .004, 1, rot=Matrix.Rotation(s*-.33, 3, 'Y')); tube([P(s*.72, AFT - .17, .99), P(s*.72, AFT, 1.22)], .016, 'black', 8)
        for l in (-1.75, 1.55, 2.75): cleat2(s, l)
        # exhausts
        for x in (.60, .78): lathe([(.040, -.02), (.048, 0), (.048, .13), (.040, .13), (.038, .02), (0, .02)], (s*x, AFT, 1.40), (0, -1, 0), 'steel', 18)
        drive(s*.34)
    # transom
    prof = [(0, keel(0))] + [(under(0, u)[0], under(0, u)[2]) for u in (.33, .66, 1)] + [(topside(0, w/5)[0], topside(0, w/5)[2]) for w in range(6)] + [(q * sheer(0)[0], deck(q * sheer(0)[0], AFT)) for q in (.985, .96, .8, .5, .2)]
    grid([[P(x * k / 6, AFT, h) for k in range(-6, 7)] for x, h in prof[::-1]], 'transom', out=lambda q: Vector((0, 1, 0)), dens=1.1)
    tube([P(x, AFT, deck(x, AFT) - .004) for x in [sheer(0)[0] * a for a in full]], .012, 'deck', 6)
    # foredeck and the deck over the engines
    lf = [CF + (BOW - CF) * (k / 30) ** .95 for k in range(31)]; la = [AFT + (CA - AFT) * k / 10 for k in range(11)]
    for ls in (lf, la): grid([[P(sheer(vat(l))[0] * a, l, deck(sheer(vat(l))[0] * a, l)) for a in full] for l in ls], 'deck', dens=1.35, out=up)
    # cockpit floor, front and back
    grid([[P((CW - .03) * k / 4, l, SOLE) for k in range(-4, 5)] for l in (CA, -.9, -.3, CF)], 'floor', out=up)
    for l, d in ((CF, -1), (CA, 1)): grid([[P(CW * k / 6, l, lerp(deck(CW * k / 6, l), SOLE, w)) for k in range(-6, 7)] for w in (0, .5, 1)], 'liner', out=lambda q, d=d: P(0, d, 0))
    # padded edge all the way round
    ring = rounded(0, (CF + CA) / 2, CW + .012, (CF - CA) / 2 + .012, .10, 4); tube([P(x, l, deck(x, l) + .006) for x, l in subdivide(ring, .16)], .030, 'pad', 8, closed=True, squash=(1.1, .8))
    # dash with gauges, wheel and throttles
    prism([(CF, 1.55), (CF, 1.90), (.17, 1.90), (.02, 1.83), (.04, 1.62)], -.70, .70, 'pad', .02, 2)
    face = P(0, -.985, .17).normalized()
    for x, r, h in [(-.56, .050, 1.735), (-.44, .050, 1.735), (-.17, .050, 1.735), (-.05, .050, 1.735), (.62, .03, 1.735)]: gauge(x, .028, h, r)
    box((.30, .022, 1.735), (.34, .02, .15), 'black', .008); box((.30, .012, 1.735), (.30, .012, .12), 'screen', .003, 1, 1.5)
    wc, wn = Vector((-.305, -.16, 1.74)), Vector((0, -.94, .34)).normalized(); wu = Vector((0, .34, .94)).normalized()
    tube([P(*(wc + Vector((1, 0, 0)) * .155 * cos(2*pi*k/24) + wu * .155 * sin(2*pi*k/24))) for k in range(24)], .015, 'pad', 8, closed=True)
    for a in (pi/2, pi*7/6, pi*11/6): tube([P(*(wc - wn * .02)), P(*(wc + Vector((1, 0, 0)) * .15 * cos(a) + wu * .15 * sin(a)))], .010, 'steel', 6, caps=False)
    lathe([(0, .012), (.028, .008), (.034, -.02), (.022, -.16)], tuple(wc), tuple(wn), 'black', 16)
    box((0, -.06, 1.68), (.16, .22, .07), 'black', .02)
    for x in (-.035, .035): tube([P(x, -.07, 1.70), P(x, -.12, 1.84)], .008, 'steel', 7); lathe([(0, .026), (.018, .018), (.022, 0), (.014, -.022), (0, -.026)], (x, -.123, 1.855), (0, 0, 1), 'trim', 12)
    # two deep seats in front, a bench behind
    for x in (-.36, .36): seat(x, -.56, .25)
    box((0, -1.17, 1.55), (1.30, .40, .18), 'seat', .05, 3); box((0, -1.17, 1.43), (1.24, .36, .16), 'liner', .01)
    for x in (-.43, 0, .43): box((x, -1.345, 1.83), (.41, .12, .50), 'seat', .05, 3, rot=Matrix.Rotation(-.10, 3, 'X')); box((x, -1.285, 1.83), (.17, .05, .36), 'trim', .02, 2, rot=Matrix.Rotation(-.10, 3, 'X'))
    # windscreen, curved round the front of the cockpit
    def scr(a, w): # a is the angle round, w goes up
        x = (.86 - .07 * w) * sin(a); l = -.06 + .98 * cos(a) ** .85 - .46 * w * (.35 + .65 * cos(a)); return Vector((x, l, deck(x, min(l, 1.5)) * (1 - w) + w * (2.02 + .36 * (.18 + .82 * cos(a)))))
    an = [-1.45 + 2.9 * k / 26 for k in range(27)]
    for g, sgn in ((0, 1), (.012, -1)):
        grid([[P(*(scr(a, w) - Vector((sin(a), cos(a), 0)) * g)) for a in an] for w in (0, .33, .66, 1)], 'glass', dens=1.2, out=lambda q, sgn=sgn: sgn * Vector((q.x, q.y - .1, .2)))
    tube([P(*(scr(a, 1) - Vector((sin(a), cos(a), 0)) * .006)) for a in an], .012, 'steel', 8); tube([P(*(scr(a, 0) + Vector((0, 0, .006)))) for a in an], .018, 'black', 8)
    for a in (-.52, .52): tube([P(*(scr(a, w) + Vector((sin(a), cos(a), 0)) * .004)) for w in (0, .5, 1)], .009, 'steel', 6)
    # hatch over the engines, with two scoops
    H = lambda x, l: deck(x, l); hl = [-2.72 + 1.12 * k / 8 for k in range(9)]; hx = [-.66 + 1.32 * k / 10 for k in range(11)]
    rim = lambda x, l: .045 * min(1, (.66 - abs(x)) / .03, (l + 2.72) / .03, (-1.60 - l) / .03)
    hl2 = [-2.72, -2.69] + hl[1:-1] + [-1.63, -1.60]; hx2 = [-.66, -.63] + hx[1:-1] + [.63, .66]
    grid([[P(x, l, H(x, l) + .002 + rim(x, l)) for x in hx2] for l in hl2], 'hatch', dens=1.3, out=up, sharp=30)
    for s in (1, -1):
        c = s*.33; sec = []
        for l, hh, w in ((-1.74, .20, .170), (-1.80, .225, .175), (-1.95, .225, .172), (-2.15, .18, .160), (-2.35, .11, .135), (-2.52, .045, .10)):
            b = H(c, l) + .035; sec.append([P(c + w * a, l, b + hh * t) for a, t in ((-1, 0), (-1, .55), (-.86, .88), (-.55, 1), (0, 1.03), (.55, 1), (.86, .88), (1, .55), (1, 0))])
        grid(sec, 'hatch', dens=1.3, out=lambda q, c=c: Vector((q.x - c, 0, .3)), sharp=50)
        b = H(c, -1.74) + .035; mouth = [P(c + .170 * a * .9, -1.755, b + .01 + .18 * t) for a, t in ((-1, 0), (-1, .55), (-.86, .88), (-.55, 1), (0, 1.03), (.55, 1), (.86, .88), (1, .55), (1, 0))]; disc(mouth, P(0, 1, 0), 'black')
        tube([sec[0][k] for k in range(9)], .010, 'trim', 7)
        for t in (.35, .68): beam((c - .145, -1.748, b + .2 * t), (c + .145, -1.748, b + .2 * t), .008, .012, 'steel', .002)
        # fins that carry the wing
        prism([(-2.42, deck(s*.93, -2.42) - .01), (-2.66, 2.36), (-2.98, 2.40), (-2.90, deck(s*.93, -2.90) - .01)], s*.925, s*.955, 'topfin', .008, 2, 1.2)
    foil = [(-2.50, 2.385), (-2.53, 2.415), (-2.62, 2.435), (-2.75, 2.435), (-2.90, 2.425), (-3.06, 2.43), (-3.06, 2.42), (-2.88, 2.395), (-2.70, 2.375), (-2.56, 2.372)]
    prism(foil, -1.03, 1.03, 'wing', .003, 1, 1.5)
    for s in (1, -1): prism([(-2.46, 2.33), (-2.52, 2.48), (-3.09, 2.52), (-3.09, 2.35)], s*1.03, s*1.045, 'trim', .004, 1, 1.2)
    # bow light, ring and hatch on the foredeck
    lathe([(0, .035), (.028, .026), (.036, 0)], (0, BOW - .16, deck(0, BOW - .16)), (0, 0, 1), 'steel', 14)
    grid([[P(x, l, deck(x, l) + .002 + .022 * min(1, (.24 - abs(x)) / .02, (l - 1.72) / .02, (2.22 - l) / .02)) for x in (-.24, -.22, 0, .22, .24)] for l in (1.72, 1.74, 1.97, 2.20, 2.22)], 'glass', dens=1.1, out=up, sharp=30)
    e, el, eh = topside(1, .25); tube([P(0, el + .035 * sin(t) - .01, eh - .03 * cos(t)) for t in [pi * k / 8 for k in range(9)]], .009, 'steel', 7)

def subdivide(ring, step):
    out = []
    for a, b in zip(ring, ring[1:] + ring[:1]):
        d = math.hypot(b[0] - a[0], b[1] - a[1]); n = max(1, int(d / step))
        out += [(lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n)) for k in range(n)]
    return out

def cleat2(s, l):
    e = sheer(vat(l))[0]; x = e * .87; c = Vector((x, l, deck(x, l))); e2 = sheer(vat(l + .05))[0] * .87; d = Vector((e2 - x, .05, 0)).normalized(); q = lambda a, z: P(s*(c.x + d.x * a), c.y + d.y * a, c.z + z)
    for a in (-.03, .03): tube([q(a, -.005), q(a * .9, .033)], [.012, .009], 'steel', 8, caps=False)
    tube([q(a, z) for a, z in ((-.085, .044), (-.07, .040), (-.03, .035), (.03, .035), (.07, .040), (.085, .044))], [.004, .009, .010, .010, .009, .004], 'steel', 8)

def gauge(x, l, h, r): lathe([(r, -.02), (r + .004, .008), (r - .006, .012)], (x, l, h), (0, -1, .04), 'steel', 20); lathe([(r - .005, .007), (0, .007)], (x, l, h), (0, -1, .04), 'dial', 20, 1.4)

def seat(x, l, w):
    tilt = Matrix.Rotation(-.16, 3, 'X')
    box((x, l, 1.45), (w * 1.5, .36, .18), 'liner', .02); box((x, l + .03, 1.60), (w * 2, .46, .15), 'seat', .05, 3); box((x, l + .04, 1.672), (w * 1.1, .34, .03), 'trim', .012, 2)
    box((x, l - .245, 1.89), (w * 2, .13, .56), 'seat', .05, 3, rot=tilt); box((x, l - .165, 1.86), (w * 1.05, .05, .40), 'trim', .02, 2, rot=tilt); box((x, l - .305, 2.20), (w * 1.1, .11, .17), 'seat', .045, 3, rot=tilt)
    for s in (1, -1): box((x + s * (w - .035), l - .15, 1.88), (.07, .16, .44), 'seat', .03, 2, rot=tilt); box((x + s * (w - .035), l + .04, 1.69), (.07, .38, .10), 'seat', .03, 2)

def drive(x):
    c = AFT - .44
    box((x, AFT - .07, 1.16), (.30, .15, .40), 'black', .03, 2); box((x, AFT - .22, 1.18), (.20, .24, .28), 'motor', .05, 3)
    n0 = len(parts)
    loft([(1.33, c, .12, .09, 2.3), (1.30, c, .165, .12, 2.5), (1.15, c, .18, .125, 2.6), (1.02, c, .17, .09, 2.3), (.90, c, .165, .06, 2)], 'motor', 24, 1.1)
    prism([(0.0, c + .24), (.07, c + .20), (.125, c + .04), (.125, c - .24), (.08, c - .32), (-.08, c - .32), (-.125, c - .24), (-.125, c + .04), (-.07, c + .20)], .885, .900, 'motor', .005, 2, axis='h')
    loft([(.89, c, .16, .046, 2), (.76, c, .135, .034, 2), (.66, c, .14, .036, 2)], 'motor', 20, 1.1)
    lathe([(0, .25), (.018, .242), (.038, .21), (.054, .14), (.060, .04), (.060, -.10), (.054, -.155), (.045, -.16)], (0, c, .655), (0, 1, 0), 'motor', 20, 1.1)
    prism([(c + .11, .62), (c + .03, .48), (c - .05, .45), (c - .15, .46), (c - .12, .62)], -.008, .008, 'motor', .004, 1)
    for o in parts[n0:]: o.data.transform(Matrix.Translation((x, 0, 0)))
    propeller(x, c - .155, .655, .185, 5)
    for s in (1, -1): tube([P(x + s * .13, AFT - .10, 1.03), P(x + s * .135, c + .02, 1.00)], .018, 'steel', 8)

# ---------------------------------------------------------------- the trailer
def trailer():
    e, el, eh = topside(1, .25)
    big_trailer(under_hull(under, keel, chine, AFT, CB), (el, eh), -2.90, (-1.75, -1.0, -.25), (-2.85, .95, .56), 4.72, bend=1.15)
