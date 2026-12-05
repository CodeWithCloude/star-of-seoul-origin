# Removes a flat studio background from a character original: clears the area connected to the image border
# whose colour is close to the border colour. The character itself is not changed.
# usage: python tools/art/cut.py ch-boss     (reads assets/raw/<id>.png, writes assets/img/<id>.webp)
import os, sys
from collections import deque
import numpy as np
from PIL import Image, ImageFilter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
TOL = 18
for stem in sys.argv[1:]:
    im = Image.open(os.path.join(ROOT, 'assets/raw', stem + '.png')).convert('RGB')
    a = np.asarray(im).astype(int)
    h, w, _ = a.shape
    bgc = np.median(np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]]), axis=0)
    near = np.abs(a - bgc).max(axis=2) <= TOL
    seen = np.zeros((h, w), bool)
    q = deque([(y, x) for y in range(h) for x in (0, w - 1)] + [(y, x) for x in range(w) for y in (0, h - 1)])
    while q:
        y, x = q.popleft()
        if y < 0 or x < 0 or y >= h or x >= w or seen[y, x] or not near[y, x]:
            continue
        seen[y, x] = True
        q.extend(((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)))
    alpha = Image.fromarray(np.where(seen, 0, 255).astype('uint8')).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    out = im.convert('RGBA'); out.putalpha(alpha)
    out = out.crop(out.getbbox())
    out.save(os.path.join(ROOT, 'assets/img', stem + '.webp'), quality=90, method=6)
    print(stem, out.size, 'cleared', round(100 * seen.mean()), '%')
    prev = Image.new('RGB', out.size, (60, 30, 90)); prev.paste(out, (0, 0), out); prev.thumbnail((500, 700))
    prev.save(os.path.join(ROOT, 'assets/raw', '_cut-preview.jpg'), quality=85)
