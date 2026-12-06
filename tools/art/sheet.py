# Contact sheets for checking Gemini originals by eye (text, brands, real people) before packing.
# usage: python tools/art/sheet.py <prefix> [per_sheet]   → assets/raw/_sheet-<prefix><n>.jpg, file names printed in order
import os, sys
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
raw = os.path.join(ROOT, 'assets/raw')
prefix, per = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 12
names = sorted(n for n in os.listdir(raw) if n.startswith(prefix) and n.endswith('.png'))
W, COLS = 500, 4
for s in range(0, len(names), per):
    part = names[s:s + per]
    ims = []
    for n in part:
        im = Image.open(os.path.join(raw, n)).convert('RGB')
        im = im.resize((W, round(im.height * W / im.width)), Image.LANCZOS)
        ims.append(im)
    h = max(i.height for i in ims)
    sheet = Image.new('RGB', (W * COLS, h * ((len(ims) + COLS - 1) // COLS)), (20, 20, 30))
    for i, im in enumerate(ims):
        sheet.paste(im, (i % COLS * W, i // COLS * h))
    out = f'_sheet-{prefix}{s // per + 1}.jpg'
    sheet.save(os.path.join(raw, out), quality=82)
    print(out, ' '.join(n[:-4] for n in part))
