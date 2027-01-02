# Skippy's own colours. paint.py reads this file.
LIME, INK, WHITE = '#8fd11f', '#1a1d21', '#f4f6f4'
V_ = np.clip((l + 1.6) / 3.22, 0, 1); T_ = np.clip((V_ - .36) / .64, 0, 1); q_ = np.abs(x) / np.maximum(.59 * (1 - T_ ** 2.7), .01)
# hull: white with a dark bottom, lime toward the stern behind a slanted edge
hull = full(WHITE); d = l - (h - .8) * .9
hull = mix(full(LIME), hull, step(-.62, d)); hull = mix(hull, full(INK), step(-.62, d) * (1 - step(-.57, d))); hull = mix(hull, full(LIME), step(-.53, d) * (1 - step(-.50, d)))
hull = mix(full('#2a2e34'), hull, step(.700 + .17 * np.clip(l - .1, 0, 2) ** 1.5, h)); put('bottom', full('#2a2e34'), .38)
put('hull', mix(hull, full(INK), decal('jetski.name.png', .32, .718, .50)) if 'hull' in mats else hull, .15)
# upper body: lime with a white hood stripe, dark grip mats in the footwells and on the back step
top = full(LIME); hood = step(.45, l)
top = mix(top, full(WHITE), hood * (1 - step(.50 - .10 * (l - .45), q_, .012))); top = mix(top, full(INK), hood * step(.50 - .10 * (l - .45), q_, .012) * (1 - step(.55 - .10 * (l - .45), q_, .012)))
ring = (np.abs((x + 10) % .03 - .015) < .0035); mt_ = full('#343a41') * (1 - .3 * ring)[..., None]
top = mix(top, mt_, step(.49, q_, .012) * (1 - step(.755, q_, .012)) * (1 - step(.42, l)) * step(-1.30, l)); top = mix(top, mt_, (1 - step(-1.33, l)) * (1 - step(.93, q_, .012)))
put('deck', top, np.where((q_ > .49) & (q_ < .755) & (l < .42), .8, .16)); put('deckpod', full('#2b3036'), .35); put('accent', full(LIME), .18); put('mat', mt_, .8)
seam = np.exp(-((np.abs(np.abs(x) - .115) / .004) ** 2)); st = full('#24282d') * (1 + .5 * seam)[..., None]; st = mix(st, full('#6f7780'), (1 - step(.105, np.abs(x))) * step(0, np.cos(l * 2 * np.pi / .07) - .2, .1)); st = mix(st, full(LIME), step(.122, np.abs(x)) * (1 - step(.136, np.abs(x))) * step(1.30, h)); put('seat', st, .6)
put('balloon', full('#e7e4d6'), .6); put('carpet', full('#3a4148') * (.8 + .4 * noise(l + x, h + x, 260))[..., None], .96)
