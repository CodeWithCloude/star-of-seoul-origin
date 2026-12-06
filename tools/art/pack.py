# Converts Gemini originals in assets/raw/ to web files in assets/img/ (resize and convert only).
# usage: python tools/art/pack.py [prefix...]   e.g. `pack.py ev- end-` packs only those; no prefix packs everything.
# Then list new chapter-1 files in src/data/art.js. Do not re-pack a cut-out character (it would lose its transparent background).
import os, sys
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
MAX = {'map': 1600, 'map-day': 1600, 'title': 1600}  # longest side; characters keep 1376
SMALL = ('rv-', 'npc-')  # portraits shown small
for name in sorted(os.listdir(os.path.join(ROOT, 'assets/raw'))):
    stem, ext = os.path.splitext(name)
    if ext.lower() != '.png' or stem.startswith(('ref-', '_')) or (sys.argv[1:] and not stem.startswith(tuple(sys.argv[1:]))):
        continue
    im = Image.open(os.path.join(ROOT, 'assets/raw', name))
    im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
    im.thumbnail((512 if stem.startswith(SMALL) else MAX.get(stem, 1376),) * 2, Image.LANCZOS)
    out = os.path.join(ROOT, 'assets/img', stem + '.webp')
    im.save(out, quality=84 if stem.startswith(('ev-', 'end-', 'rv-', 'npc-', 'cr-')) else 86, method=6)
    print(stem, im.size, os.path.getsize(out) // 1024, 'KB')
