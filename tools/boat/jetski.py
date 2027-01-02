# The jet ski, Skippy, and the cart it is rolled up the beach on. build.py reads this file.
# ---------------------------------------------------------------- the hull's lines
AFT, BOW, CB = -1.60, 1.62, 1.36
def sheer(v): # the rubber bumper's line, where the hull meets the deck
    t = clamp((v - .36) / .64); s = clamp(1 - v / .2)
    return .59 * (1 - t ** 2.7) * (1 - .05 * s * s), AFT + (BOW - AFT) * v, .88 + .11 * v ** 2
def chine(v):
    t = clamp((v - .30) / .70); return .50 * (1 - t ** 2.1), AFT + (CB - AFT) * v, .68 + .22 * clamp((v - .35) / .65) ** 1.9
def keel(v): return .50 + .40 * clamp((v - .50) / .50) ** 2.3
def topside(v, w):
    cx, cl, ch = chine(v); sx, sl, sh = sheer(v); b = 4 * w * (1 - w); return (lerp(cx + .02 * (1 - v), sx, w) - .012 * b) * (1 - .10 * b * smooth(.5, .95, v)), lerp(cl, sl, w), lerp(ch, sh, w)
def under(v, u): cx, cl, ch = chine(v); return cx * u, cl, lerp(keel(v), ch, u) - .015 * 4 * u * (1 - u)
NV = 34; VS = [(i / NV) ** .9 for i in range(NV+1)]
vat = lambda l: clamp((l - AFT) / (BOW - AFT)); edge = lambda l: sheer(vat(l))[0]
def deck(x, l):
    """The whole upper body as heights: footwells between a pedestal and the outer walls, running into the hood."""
    q = clamp(abs(x) / max(edge(l), .01)); b = sheer(vat(l))[2]
    ped = (1 - smooth(.37, .47, q)) * smooth(-1.40, -1.20, l); wall = smooth(.74, .85, q) * (1 - smooth(.93, 1, q)) * smooth(-1.52, -.95, l)
    low = b + .02 * smooth(1, .97, q) + .30 * ped + .15 * wall
    p = clamp(1 - (max(l - .42, 0) / 1.21) ** 2.1); crown = (1 - q ** 2.3) * .30 + .13 * (1 - smooth(.20, .46, q)) * smooth(1.50, .85, l) + .03 * smooth(.62, .70, q) * (1 - smooth(.9, 1, q))
    return lerp(low, b + .01 + crown * p, smooth(.28, .62, l))
def saddle(l):
    """Top of the seat and half its width."""
    return 1.36 + .035 * smooth(.05, .36, l) + .085 * smooth(-.42, -.54, l) - .03 * smooth(-.9, -1.22, l), .165 + .025 * smooth(.2, -.5, l)

def boat():
    up = lambda q: Vector((0, 0, 1)); Q = [0, .12, .24, .32, .37, .395, .42, .445, .47, .52, .60, .68, .74, .775, .81, .85, .89, .93, .965, 1]; full = [-a for a in Q[:0:-1]] + Q
    for s in (1, -1):
        grid([[P(s*x, l, h) for x, l, h in (topside(v, w / 6) for v in VS)] for w in range(6, -1, -1)], 'hull', dens=1.5, out=lambda q, s=s: Vector((s, 0, 0)))
        prof = []
        for u in (0, .3, .48): prof.append([P(s*x, l, h) for x, l, h in (under(v, u) for v in VS)])
        f = lambda v: .09 * (1 - smooth(.7, .9, v)); prof.append([P(s*under(v, .48 + f(v))[0], under(v, 0)[1], under(v, .48)[2] + .002) for v in VS]); prof.append([P(s*x, l, h) for x, l, h in (under(v, .481 + f(v)) for v in VS)])
        for u in (.8, 1): prof.append([P(s*x, l, h) for x, l, h in (under(v, u) for v in VS)])
        prof.append([P(s*x, l, h) for x, l, h in (topside(v, 0) for v in VS)]); grid(prof[::-1], 'bottom', sharp=26, out=lambda q: Vector((0, 0, -1)))
        tube([P(s*(x + .006), l, h - .004) for x, l, h in map(sheer, VS)], .026, 'rubber', 10, squash=(.75, 1))
        # sponson, mirror, hood vent, grip, hand strap
        rows = []
        for l, k in ((-1.36, .3), (-1.30, 1), (-.9, 1), (-.60, .8), (-.42, .15)): x, _, h = topside(vat(l), .22); rows.append([P(s*(x + a * k), l, h + b * k) for a, b in ((-.02, .050), (.030, .035), (.062, -.030), (.055, -.055), (-.02, -.050))])
        grid(rows, 'black', dens=1.1, out=lambda q, s=s: Vector((s, 0, .1)), sharp=30); disc(rows[0], P(0, -1, 0), 'black'); disc(rows[-1], P(0, 1, 0), 'black')
        x0, l0 = .30, .60; h0 = deck(x0, l0); tube([P(s*.27, l0, h0 - .01), P(s*.33, l0 - .01, h0 + .10), P(s*.37, l0 - .02, h0 + .15)], [.020, .016, .014], 'black', 8)
        box((s*.40, l0 - .015, h0 + .175), (.17, .065, .095), 'accent', .028, 3); box((s*.40, l0 - .049, h0 + .175), (.14, .008, .068), 'glass', .003, 1)
        for k in range(3): l = .86 + .12 * k; x = .19 - .018 * k; rows = [[P(s*(x + a), l + b, deck(x + a, l + b) + .004 + t) for a in (-.045, -.02, .02, .045)] for b, t in ((-.03, 0), (.0, .014), (.03, 0))]; grid(rows, 'black', out=up)
        tube([P(s*.02, .36, 1.565), P(s*.13, .345, 1.60), P(s*.25, .30, 1.635), P(s*.38, .245, 1.635)], .0135, 'steel', 8); tube([P(s*.255, .298, 1.635), P(s*.385, .243, 1.635)], .0215, 'rubber', 10); lathe([(.030, 0), (.030, .012), (0, .012)], (s*.383, .244, 1.635), (s, -.4, 0), 'rubber', 12)
        tube([P(s*.23, .315, 1.63), P(s*.27, .36, 1.632), P(s*.36, .318, 1.630)], .007, 'black', 6); box((s*.222, .312, 1.637), (.05, .055, .05), 'black', .012, 2)
        box((s*.33, -1.50, sheer(vat(-1.5))[2] + .027), (.30, .15, .012), 'mat', .004, 1)
        for l in (-1.34, 1.10): x = edge(l) * .93; tube([P(s*x, l - .05, deck(x, l - .05) + .0), P(s*x, l - .035, deck(x, l) + .035), P(s*x, l + .035, deck(x, l) + .035), P(s*x, l + .05, deck(x, l + .05))], .007, 'steel', 7)
    prof = [(0, keel(0))] + [(under(0, u)[0], under(0, u)[2]) for u in (.48, 1)] + [(topside(0, w / 4)[0], topside(0, w / 4)[2]) for w in range(5)]
    grid([[P(x * k / 6, AFT, h) for k in range(-6, 7)] for x, h in prof[::-1]], 'hull', out=lambda q: Vector((0, 1, 0)), dens=1.3)
    tube([P(sheer(0)[0] * k / 6, AFT - .003, sheer(0)[2] - .004) for k in range(-6, 7)], .026, 'rubber', 10, squash=(1, .75))
    ls = [AFT + (.30 - AFT) * k / 26 for k in range(26)] + [.30 + (BOW - .30) * (k / 26) ** .95 for k in range(27)]
    grid([[P(edge(l) * a, l, deck(edge(l) * a, l)) for a in full] for l in ls], 'deck', dens=1.5, out=up, sharp=50)
    # saddle
    sl = [-1.235, -1.22, -1.18, -1.05, -.9, -.75, -.62, -.54, -.50, -.46, -.42, -.3, -.15, 0, .12, .24, .34, .39, .41]; R = []
    for l in sl:
        t, w = saddle(l); e = min(1, .35 + 4 * max(0, l + 1.235) / .1, .5 + max(0, .41 - l) / .06); b = 1.18; R.append([P(w * a * (.9 + .1 * e), l, b + (t - b) * k * (e if k > .5 else 1)) for a, k in ((-1.12, 0), (-1.13, .45), (-1.02, .78), (-.78, .95), (-.4, 1), (0, .99), (.4, 1), (.78, .95), (1.02, .78), (1.13, .45), (1.12, 0))])
    grid(R, 'seat', dens=1.4, out=lambda q: Vector((q.x * 3, 0, .5)), sharp=60); disc(R[0], P(0, -1, 0), 'seat'); disc(R[-1], P(0, 1, 0), 'seat')
    tube([P(-.14, -1.20, 1.25), P(-.13, -1.31, 1.31), P(.13, -1.31, 1.31), P(.14, -1.20, 1.25)], .017, 'black', 8)
    # steering pod, screen, lanyard, little windscreen
    loft([(1.30, .56, .20, .165, 2.8), (1.42, .53, .175, .14, 2.8), (1.50, .49, .15, .115, 2.7), (1.545, .46, .115, .09, 2.5)], 'deckpod', 28, 1.2)
    prism([(.26, 1.565), (.27, 1.60), (.34, 1.655), (.44, 1.645), (.47, 1.59), (.44, 1.545)], -.085, .085, 'black', .018, 2)
    box((0, .295, 1.632), (.125, .008, .065), 'screen', .002, 1, 1.5, rot=Matrix.Rotation(.86, 3, 'X')); tube([P(.10, .33, 1.57), P(.14, .25, 1.48), P(.10, .18, 1.42), P(.06, .22, 1.40)], .006, 'redlens', 6)
    def scr(a, w): x = (.20 - .03 * w) * sin(a); l = .60 + .19 * cos(a) - .17 * w; return Vector((x, l, lerp(deck(x, l) - .01, 1.42 + .12 * cos(a), w)))
    an = [-1.25 + 2.5 * k / 16 for k in range(17)]; nr = lambda a: Vector((sin(a), cos(a), 0))
    for g, sg in ((0, 1), (.008, -1)): grid([[P(*(scr(a, w) - nr(a) * g)) for a in an] for w in (0, .5, 1)], 'glass', dens=1.2, out=lambda q, sg=sg: sg * Vector((q.x, q.y + .58, .1)))
    tube([P(*(scr(a, 1) - nr(a) * .004)) for a in an], .007, 'black', 6)
    # bow eye, jet nozzle with its steering ring, reverse bucket, tow eye, intake grate
    _, el, eh = topside(1, .3); tube([P(0, el + .028 * sin(t) - .006, eh - .022 * cos(t)) for t in [pi * k / 8 for k in range(9)]], .007, 'steel', 7)
    lathe([(.13, .02), (.13, -.02), (.10, -.03)], (0, AFT, .665), (0, 1, 0), 'black', 22); lathe([(.085, .05), (.085, -.07), (.070, -.17), (.062, -.17), (.068, -.06), (0, -.05)], (0, AFT - .02, .665), (0, 1, 0), 'steel', 22)
    lathe([(.082, -.10), (.086, -.12), (.078, -.23), (.068, -.23), (.072, -.12)], (0, AFT - .02, .665), (0, 1, 0), 'black', 20)
    for s in (1, -1): beam((s*.095, AFT - .01, .70), (s*.095, AFT - .20, .68), .012, .035, 'steel', .002)
    prism([(AFT - .09, .765), (AFT - .24, .745), (AFT - .28, .69), (AFT - .255, .69), (AFT - .225, .73), (AFT - .09, .75)], -.095, .095, 'black', .006, 1)
    tube([P(-.05, AFT, .80), P(-.05, AFT - .045, .80), P(.05, AFT - .045, .80), P(.05, AFT, .80)], .008, 'steel', 7)
    for s in (1, -1): lathe([(0, -.004), (.014, -.004), (.018, .010), (.030, .006), (.032, -.01)], (s*.30, AFT, .76), (0, -1, 0), 'steel', 14)
    tube([P(-.20, AFT + .03, .60), P(-.20, AFT - .13, .55), P(.20, AFT - .13, .55), P(.20, AFT + .03, .60)], .013, 'steel', 8)

# ---------------------------------------------------------------- the cart
def trailer():
    bottom = under_hull(under, keel, chine, AFT, CB); F = .34
    for s in (1, -1):
        tube([P(s*.30, -1.42, F), P(s*.30, .85, F), P(s*.06, 1.66, F), P(s*.06, 2.05, F + .10), P(s*.06, 2.42, F + .50)], .024, 'galv', 10)
        ls = [-1.35 + 2.15 * k / 12 for k in range(13)]; rows = []; bx = .29
        for l in ls: h0, h1 = bottom(bx - .045, l), bottom(bx + .045, l); rows.append([P(s*a, l, b) for a, b in ((bx - .045, h0 - .002), (bx + .045, h1 - .002), (bx + .05, h1 - .012), (bx + .05, h1 - .055), (bx - .05, h0 - .055), (bx - .05, h0 - .012), (bx - .045, h0 - .002))])
        cs = [sum(r[:-1], Vector()) / 6 for r in rows]; grid(rows, 'carpet', out=lambda q: q - min(cs, key=lambda m: (m - q).length), wrap=True, sharp=40); disc(rows[0][:-1], P(0, -1, 0), 'carpet'); disc(rows[-1][:-1], P(0, 1, 0), 'carpet')
        for l in (-1.25, -.55, .15, .70): beam((s*.295, l, F), (s*.295, l, bottom(.29, l) - .05), .035, .035)
        # fat beach tire on a stub axle
        c = (s*.70, -.28, .245); lathe([(.10, -.105), (.15, -.122), (.20, -.112), (.235, -.07), (.245, -.03), (.245, .03), (.235, .07), (.20, .112), (.15, .122), (.10, .105)], c, (s, 0, 0), 'balloon', 30, .9, 50)
        lathe([(.105, .10), (.095, .108), (.085, .085), (.035, .075), (.032, .115), (0, .118)], c, (s, 0, 0), 'rim', 22)
        for k in range(14): a = 2*pi*k/14; d = Vector((0, cos(a), sin(a))); q = Vector(c) + d * .243; beam(tuple(q - Vector((.085, 0, 0))), tuple(q + Vector((.085, 0, 0))), .022, .012, 'balloon', .004)
    for l in (-1.38, -.28, .80): tube([P(-.30, l, F), P(.30, l, F)], .020, 'galv', 9, caps=False)
    tube([P(-.58, -.28, .245), P(.58, -.28, .245)], .022, 'galv', 10)
    for s in (1, -1): beam((s*.30, -.28, F), (s*.30, -.28, .245), .04, .05)
    tube([P(-.22, 2.42, F + .50), P(.22, 2.42, F + .50)], .019, 'rubber', 10)
    # bow stop on a post, and a foot that keeps the cart level
    _, el, eh = topside(1, .3); tube([P(0, 1.72, F + .02), P(0, 1.76, eh - .02)], .022, 'galv', 10); lathe([(0, -.07), (.036, -.066), (.046, -.04), (.030, 0), (.046, .04), (.036, .066), (0, .07)], (0, 1.70, eh + .01), (1, 0, 0), 'rubber', 16); beam((0, 1.76, eh - .05), (0, 1.70, eh + .01), .05, .03)
    for s in (1, -1): beam((s*.06, 1.66, F), (0, 1.72, F + .01), .03, .03)
    tube([P(0, 1.72, F), P(0, 1.72, .03)], .020, 'galv', 10); lathe([(.07, 0), (.07, .012), (.03, .03), (0, .03)], (0, 1.72, .005), (0, 0, 1), 'rubber', 18)
    beam((0, 1.73, eh - .06), (0, el + .02, eh - .005), .035, .004, 'strap', .001)
