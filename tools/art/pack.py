# Converts Gemini originals in assets/raw/ to web files in assets/img/ (resize and convert only).
# usage: python tools/art/pack.py     then list the new files in src/data/art.js
import os
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
MAX = {'map': 1600, 'title': 1600}  # longest side; characters keep 1376
for name in sorted(os.listdir(os.path.join(ROOT, 'assets/raw'))):
    stem, ext = os.path.splitext(name)
    if ext.lower() != '.png' or stem.startswith('ref-'):
        continue
    im = Image.open(os.path.join(ROOT, 'assets/raw', name))
    im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
    im.thumbnail((MAX.get(stem, 1376),) * 2, Image.LANCZOS)
    out = os.path.join(ROOT, 'assets/img', stem + '.webp')
    im.save(out, quality=86, method=6)
    print(stem, im.size, os.path.getsize(out) // 1024, 'KB')
