# Yellow Jacket's own colours. paint.py reads this file.
YEL, INK, WHITE = '#f6b90d', '#17191d', '#f4f5f3'
def slant(c, w, k): d = l - (h - 1.45) * k; return step(c - w / 2, d) * (1 - step(c + w / 2, d))
# hull: dark bottom, white line, yellow sides with black stripes that thin out forward, like the insect
hull = mix(full('#30353c'), full(WHITE), step(1.155, h)); hull = mix(hull, full(YEL), step(1.195, h)); side = hull
up_ = step(1.245, h) * (1 - step(1.765, h))
for c, w in ((-2.60, .34), (-2.08, .28), (-1.62, .21), (-1.24, .14), (-.95, .08)): side = mix(side, full(INK), slant(c, w, .55) * up_)
t_ = 1.80 + .16 * np.clip((np.clip((l + 3) / 6.72, 0, 1) - .1) / .9, 0, 1) ** 2 * (3 - 2 * np.clip((np.clip((l + 3) / 6.72, 0, 1) - .1) / .9, 0, 1))
side = mix(side, full(INK), step(-.050, h - t_))
if 'topside' in mats:
    side = mix(side, full(INK), decal('powerboat.name.png', 1.62, 1.42, 2.05)); put('topside', side, .14)
r_ = np.where(h < 1.155, .42, .16); put('bottom', hull, r_); put('transom', mix(hull, full(INK), step(1.245, h) * (1 - step(1.765, h)) * (1 - step(.90, np.abs(x)))), r_)
# deck: yellow, a black arrow down the middle with white edges
w_ = np.where(l > 0, .52 * np.clip((3.55 - l) / 3.2, 0, 1) ** .8, .70); a_ = np.abs(x); deck = full(YEL)
deck = mix(deck, full(WHITE), 1 - step(w_ + .035, a_)); deck = mix(deck, full(INK), 1 - step(w_, a_)); put('deck', deck, .16); put('topfin', full(INK), .2); put('wing', mix(full(YEL), full(INK), step(.0, np.cos(x * 9.42) - .25, .05) * (1 - step(.97, a_))), .18)
hb = mix(full(INK), full(YEL), step(0, np.cos((l + 2.2) * 2 * np.pi / .30 ) - .1, .06) * (1 - step(.10, a_))); put('hatch', hb, .2)
put('trim', full(YEL), .45); put('seat', full('#eceeed') * (1 - .25 * np.exp(-(((l * 1.0 + h * 1.0 + 10) % .11 - .055) / .005) ** 2))[..., None], .55); put('pad', full('#23262b'), .6)
put('liner', full('#d3d8db'), .4); q_ = (np.abs((x + 10) % .05 - .025) < .004) | (np.abs((l + 10) % .05 - .025) < .004); put('floor', full('#5b636b') * (1 - .25 * q_)[..., None], .8)
put('dial', full('#f5f4ea'), .2); put('motor', full('#24272c'), .3, .25)
put('carpet', full('#2a2d33') * (.8 + .4 * noise(l + x, h + x, 260))[..., None], .96)
