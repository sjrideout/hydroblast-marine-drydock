# Draws lettering, white on black, for paint.py: blender -b -P tools/boat/name.py -- "Reel Clean" "/System/Library/Fonts/Supplemental/Brush Script.ttf" tools/boat/bay_boat.name.png
import blf, imbuf, sys
text, font, out = sys.argv[-3:]
f = blf.load(font); blf.size(f, 330); blf.color(f, 1, 1, 1, 1); w, h = blf.dimensions(f, text); W, H = int(w) + 60, int(h) + 90
ib = imbuf.new((W, H))
with blf.bind_imbuf(f, ib): blf.position(f, 30, 50, 0); blf.draw_buffer(f, text)
imbuf.write(ib, filepath=out); print('NAME', W, H)
