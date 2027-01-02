# Reel Clean's own colours. paint.py reads this file.
BLUE, NAVY, WHITE, RED = '#1f86c9', '#173a5e', '#f3f5f4', '#b5372d'
# hull: red bottom, white boot stripe, blue sides, navy band under the rail with a white pinstripe
v = np.clip((l + 2.45) / 5.65, 0, 1); top = 1.88 + .34 * v ** 1.7
hull = mix(full(RED), full(WHITE), step(1.215, h)); hull = mix(hull, full(BLUE), step(1.275, h)); hull = mix(hull, full(WHITE), step(-.150, h - top)); hull = mix(hull, full(NAVY), step(-.130, h - top))
if 'topside' in mats: put('topside', mix(hull, full(WHITE), decal('bay_boat.name.png', -.35, 1.37, 1.55)), .20)
rb = np.where(h < 1.215, .48, .22); put('bottom', hull, rb); put('transom', hull, rb)
put('gunwale', full(WHITE), .24); put('gel', full('#f1f3f2'), .24); put('cooler', mix(full('#eef1f1'), full('#2f93c4'), step(1.728, h)), .36)
put('liner', full('#dfe6e9') * (1 - .05 * noise(x, l, 160)[..., None] * (h < 1.95)[..., None]), .5)
# foam teak: planks along the boat with dark lines between them
pk = np.abs(((x + 10.031) % .062) - .031); grain = noise(x * 9, l, 11) * .6 + noise(x * 30, l, 26) * .4; plank = np.floor((x + 10.031) / .062)
tk = full('#c0935f') * (.86 + .16 * grain + .07 * np.sin(plank * 12.9))[..., None]; put('teak', mix(tk, full('#33291f'), 1 - step(.0035, pk, .003)), .82)
pleat = np.abs(((x + 10) % .145) - .0725); put('cushion', full('#24506f') * (1 - .38 * np.exp(-((pleat - 0) / .006) ** 2))[..., None], .58)
put('hardtop', mix(full('#e9edee'), full(WHITE), step(3.44, h)) , .3)
put('motor', full('#33383f'), .34, .25); put('motortrim', full('#1a1d21'), .5)
d = (h - 2.16) - (l + 2.86) * .34; cw = full('#2b3037'); cw = mix(cw, full('#e9edf0'), step(.0, d) * (1 - step(.035, d))); cw = mix(cw, full(BLUE), step(.05, d) * (1 - step(.12, d))); put('cowl', cw, .2, .12)
