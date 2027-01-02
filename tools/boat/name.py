# Draws the boat's name, white on black, for paint.py.
import blf, imbuf, sys
f = blf.load('/System/Library/Fonts/Supplemental/Brush Script.ttf'); blf.size(f, 330); blf.color(f, 1, 1, 1, 1); w, h = blf.dimensions(f, 'Reel Clean'); W, H = int(w) + 60, int(h) + 90
ib = imbuf.new((W, H))
with blf.bind_imbuf(f, ib): blf.position(f, 30, 50, 0); blf.draw_buffer(f, 'Reel Clean')
imbuf.write(ib, filepath=sys.argv[-1]); print('NAME', W, H)
