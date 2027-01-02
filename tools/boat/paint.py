# Colours the sheets that build.py laid out. Every colour comes from where a spot is on the boat, so edges stay sharp.
import sys, os, numpy as np, bpy
OUT, MODEL = sys.argv[-2], sys.argv[-1]; HERE = os.path.dirname(os.path.abspath(__file__))
z = np.load(OUT + '.npz'); P = z['pos']; ids = z['ids']; hit = z['hit']; mats = [str(m) for m in z['mats']]; S = ids.shape[0]
x, l, h = P[..., 0], -P[..., 1], P[..., 2]; PX = .0035
hexc = lambda s: np.array([int(s[i:i+2], 16) / 255 for i in (1, 3, 5)])
step = lambda a, v, w=PX: np.clip((v - a) / w + .5, 0, 1)
mix = lambda a, b, t: a + (b - a) * t[..., None]
def noise(u, v, s):
    u, v = u * s, v * s; i, j = np.floor(u).astype(int), np.floor(v).astype(int); f, g = u - i, v - j; f, g = f*f*(3-2*f), g*g*(3-2*g)
    H = lambda a, b: np.modf(np.abs(np.sin(a * 127.1 + b * 311.7) * 43758.5453))[0]
    return (H(i, j)*(1-f) + H(i+1, j)*f)*(1-g) + (H(i, j+1)*(1-f) + H(i+1, j+1)*f)*g
col = np.zeros((S, S, 3)); rough = np.full((S, S), .5); metal = np.zeros((S, S))
def put(m, c, r, k=0):
    if m not in mats: return
    q = ids == mats.index(m); q &= hit; c = np.broadcast_to(c, col.shape); col[q] = c[q]; rough[q] = np.broadcast_to(r, rough.shape)[q]; metal[q] = k
full = lambda c: np.broadcast_to(hexc(c), col.shape)
def decal(name, l0, h0, W):
    """Where the letters of a picture fall on the boat's sides. l0 is its forward end, h0 its foot and W its length. It reads the right way round on both sides."""
    im = bpy.data.images.load(os.path.join(HERE, name)); w, hh = im.size; t = np.array(im.pixels[:], np.float32).reshape(hh, w, 4)[..., 0]
    t = sum(np.roll(t, (i, j), (0, 1)) for i in (-1, 0, 1) for j in (-1, 0, 1)) / 9 # soft enough for the sheet's own pixels
    H = W * hh / w; u = np.where(x > 0, (l0 - l) / W, (l - l0 + W) / W); q = (h - h0) / H; ok = (u > 0) & (u < 1) & (q > 0) & (q < 1)
    a = np.clip(u, 0, 1) * (w - 1.001); b = np.clip(q, 0, 1) * (hh - 1.001); ai, bi = a.astype(int), b.astype(int); af, bf = a - ai, b - bi
    return ((t[bi, ai]*(1-af) + t[bi, ai+1]*af)*(1-bf) + (t[bi+1, ai]*(1-af) + t[bi+1, ai+1]*af)*bf) * ok
# Fittings every boat shares, then the boat's own colours
put('steel', full('#dfe3e6'), .2, .95); put('black', full('#1b1e22'), .5); put('rubber', full('#22262b'), .68); put('white', full('#f0f0ee'), .35); put('lamp', full('#fff6da'), .15)
put('glass', full('#15303f'), .05); scr = mix(full('#0c2f4a'), full('#2f9fb0'), step(.5, noise(x + 3, l + 3, 21), .12)); scr = mix(scr, full('#d9c48a'), step(.72, noise(x + 3, l + 3, 21), .05)); put('screen', scr, .08)
# trailer
sp = noise(l + x * .7 + 5, h * 1.3 + x + 5, 55) * .6 + noise(l + 9, h + x * 1.2 + 3, 120) * .4
put('galv', full('#b4bbc0') * (.88 + .2 * sp)[..., None], .36 + .16 * sp, .72)
a1 = np.abs(((l + h + x) % .05) - .025) < .004; a2 = np.abs(((l + h - x + 5) % .05) - .025) < .004; put('plate', full('#c3c9cd') * (1 - .10 * (a1 | a2))[..., None], np.where(a1 | a2, .22, .34), .8)
put('carpet', full('#2c4a72') * (.8 + .4 * noise(l + x, h + x, 260))[..., None], .96); put('tire', full('#25272a'), .84); put('rim', full('#dadee1'), .28, .55)
put('redlens', full('#c5140f'), .14); put('amber', full('#e98a12'), .14); put('strap', full('#e6b01c'), .7)
exec(compile(open(os.path.join(HERE, MODEL + '.paint.py')).read(), MODEL, 'exec'))
# soft shading in corners
def spread(a, m, n):
    a, m = a.copy(), m.copy()
    for _ in range(n):
        s = np.zeros_like(a); c = np.zeros(m.shape)
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0), (1, 1), (-1, -1), (1, -1), (-1, 1)):
            mm = np.roll(m, (dy, dx), (0, 1)); s += np.roll(a, (dy, dx), (0, 1)) * (mm if a.ndim == 2 else mm[..., None]); c += mm
        new = ~m & (c > 0); a[new] = (s[new] / (c[new] if a.ndim == 2 else c[new][:, None])); m |= new
    return a
ao = z['ao'].astype(float); am = z['aohit']
for _ in range(2): # quiet the grain without blurring across gaps
    s = np.zeros_like(ao); c = np.zeros_like(ao)
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1): mm = np.roll(am, (dy, dx), (0, 1)); s += np.roll(ao, (dy, dx), (0, 1)) * mm; c += mm
    ao = np.where(am, s / np.maximum(c, 1), 0)
ao = spread(ao, am, 6); ao = np.where(ao > 0, ao, 1); k = S // ao.shape[0]
g = (np.arange(S) + .5) / k - .5; i = np.clip(np.floor(g).astype(int), 0, ao.shape[0] - 2); f = np.clip(g - i, 0, 1)
ao2 = ao[i][:, i] * np.outer(1-f, 1-f) + ao[i][:, i+1] * np.outer(1-f, f) + ao[i+1][:, i] * np.outer(f, 1-f) + ao[i+1][:, i+1] * np.outer(f, f)
ao2 = np.clip(ao2 * 1.1, 0, 1); col *= (1 - .42 * (1 - ao2))[..., None]
orm = np.stack([ao2, rough, metal], -1)
def save(a, name):
    a = spread(a, hit, 8); im = bpy.data.images.new(name, S, S); im.colorspace_settings.name = 'sRGB'; px = np.ones((S, S, 4), np.float32); px[..., :3] = np.clip(a, 0, 1); im.pixels.foreach_set(px.ravel()); im.filepath_raw = OUT + '.' + name + '.png'; im.file_format = 'PNG'; im.save()
save(col, 'color'); save(orm, 'orm')
