# Old Flame's own colours. paint.py reads this file.
def wood(along, across, plank, seed=0., dark='#571c0b', light='#a34a18'):
    """Varnished mahogany: long soft streaks, with each plank a little lighter or darker."""
    tone = np.modf(np.abs(np.sin((plank + seed) * 12.9898) * 4375.85))[0]
    g = .5 * noise(along * 1.3 + tone * 17, across * 34, 1.) + .3 * noise(along * 5 + tone * 31, across * 90, 1.) + .2 * noise(along * 2.2 + 7, across * 9 + tone * 5, 1.)
    return mix(full(dark), full(light), np.clip(.16 + .58 * g + .30 * tone, 0, 1))
V_ = np.clip((l + 2.75) / 5.75, 0, 1); T_ = np.clip((V_ - .42) / .58, 0, 1); A_ = np.clip(1 - V_ / .42, 0, 1)
SX = .96 * (1 - T_ ** 2.7) * (1 - .24 * A_ ** 1.7); SH = 1.60 + .05 * A_ ** 2 + .27 * T_ ** 1.8; CH = .97 + .46 * np.clip((V_ - .30) / .70, 0, 1) ** 2.1
# hull: oxblood bottom, white boot stripe, planked sides
w_ = np.clip((h - CH) / (SH - CH), 0, 1) * 7; n_ = np.floor(w_); f_ = np.abs(w_ - np.round(w_)) * (SH - CH) / 7
side = mix(wood(l + 10, h + 10, n_, 3.), full('#2c0d05'), .75 * (1 - step(.0022, f_, .003)))
side = mix(full('#f4f1e6'), side, step(1.085, h)); side = mix(full('#5c1512'), side, step(1.035, h))
gold = decal('runabout.name.png', -1.02, 1.30, 1.10)
r_ = np.where(h < 1.035, .5, .13); put('topside', mix(side, full('#f0c565'), gold), .13); bt = mix(full('#f4f1e6'), wood(l + 10, np.abs(x) + 10, np.zeros_like(x), 6.), step(1.085, h)); put('bottom', mix(full('#5c1512'), bt, step(1.035, h)), r_)
t_ = np.clip((h - .97) / .66, 0, 1) * 7; tp = mix(wood(x + 10, h + 10, np.floor(t_), 9.), full('#2c0d05'), .75 * (1 - step(.0022, np.abs(t_ - np.round(t_)) * .094, .003)))
tp = mix(full('#f4f1e6'), tp, step(1.085, h)); put('transom', mix(full('#5c1512'), tp, step(1.035, h)), r_)
# deck: dark boards round the edge, then narrow planks with cream lines between them that follow the edge
q_ = np.abs(x) / np.maximum(SX, .02); e_ = (1 - q_) * SX; k_ = np.abs(x) / .078 * 1.0; pl = np.round(x / .078); ln = np.abs(x / .078 - pl); ln = (.5 - ln) * .078
dk = wood(l + 20, x + 10, pl, 5., '#7a2c10', '#bd6224'); dk = mix(dk, full('#f1e3c0'), 1 - step(.0035, ln, .003))
cb = wood(l + 30, x + 12, np.sign(x), 1., '#48150a', '#7c3012'); dk = mix(cb, dk, step(.125, e_)); dk = mix(dk, full('#f1e3c0'), (1 - step(.0035, np.abs(e_ - .125), .003))); dk = mix(dk, cb, (1 - step(.055, np.abs(x))) ); dk = mix(dk, full('#f1e3c0'), 1 - step(.0035, np.abs(np.abs(x) - .055), .003))
put('deck', dk, .12); put('trimwood', wood(x + 10, h + l + 10, np.zeros_like(x), 2., '#4b170a', '#8a3814'), .14); put('bronze', full('#b98a45'), .28, .9); put('ivory', full('#f3ead2'), .25)
pleat = np.abs(((x + 10) % .095) - .0475); put('leather', full('#efe3c8') * (1 - .34 * np.exp(-(pleat / .005) ** 2))[..., None], .5)
fl = np.abs(((x + 10) % .11) - .055); put('floor', mix(wood(l + 10, x + 10, np.floor((x + 10) / .11), 4., '#6a2a12', '#a5531f'), full('#2c0d05'), 1 - step(.003, fl, .003)), .4)
put('dial', full('#f7f2df'), .2)
# flag: red and white stripes, blue corner
fy = np.clip((1.60 + .05 + .016 + .075 * .9 + .60 - h) / .25, 0, 1); fl = np.where(np.floor((h + 10) / .027) % 2 > 0, 1., 0.); fc = mix(full('#f4f2ec'), full('#b3242c'), fl); fc = mix(fc, full('#26407c'), step(-3.00, l) * step(np.max(h[ids == mats.index('flag')]) - .135 if 'flag' in mats else 9, h)); put('flag', fc, .8)
