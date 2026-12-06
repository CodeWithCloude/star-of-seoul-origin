# Cuts the Gemini icon sheets (assets/raw/ui-icons-<n>.png, 4x4 grid on white) into single icons:
# assets/img/ui/ic-<name>.webp, 96x96, white removed. Names come from ICON_SHEETS in tools/art/prompts.mjs.
# usage: python tools/art/icons.py [sheet numbers...]     (no numbers = every sheet that exists)
import json, os, subprocess, sys
import numpy as np
from PIL import Image, ImageFilter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SIZE, PAD, WHITE = 96, 5, 244
names = json.loads(subprocess.check_output(['node', '-e',
    "import('./tools/art/prompts.mjs').then(m=>console.log(JSON.stringify(m.ICON_SHEETS.map(s=>s.map(x=>x.split(':')[0])))))"], cwd=ROOT))
out_dir = os.path.join(ROOT, 'assets/img/ui'); os.makedirs(out_dir, exist_ok=True)
want = [int(a) for a in sys.argv[1:]] or range(1, len(names) + 1)
for n in want:
    src = os.path.join(ROOT, 'assets/raw', f'ui-icons-{n}.png')
    if not os.path.exists(src):
        print('sheet', n, 'missing'); continue
    im = Image.open(src).convert('RGB')
    a = np.asarray(im)
    alpha = Image.fromarray(np.where(a.min(axis=2) >= WHITE, 0, 255).astype('uint8')).filter(ImageFilter.GaussianBlur(0.8))
    rgba = im.convert('RGBA'); rgba.putalpha(alpha)
    w, h = im.size
    for i, name in enumerate(names[n - 1]):
        cell = rgba.crop((i % 4 * w // 4, i // 4 * h // 4, (i % 4 + 1) * w // 4, (i // 4 + 1) * h // 4))
        box = cell.getchannel('A').point(lambda v: 255 if v > 40 else 0).getbbox()
        if not box:
            print(name, 'EMPTY'); continue
        ic = cell.crop(box)
        touch = box[0] <= 1 or box[1] <= 1 or box[2] >= cell.width - 1 or box[3] >= cell.height - 1
        ic.thumbnail((SIZE - 2 * PAD, SIZE - 2 * PAD), Image.LANCZOS)
        canvas = Image.new('RGBA', (SIZE, SIZE), (0, 0, 0, 0))
        canvas.paste(ic, ((SIZE - ic.width) // 2, (SIZE - ic.height) // 2), ic)
        canvas.save(os.path.join(out_dir, f'ic-{name}.webp'), quality=92, method=6)
        print(f'{n}:{name}', ic.size, 'TOUCHES CELL EDGE' if touch else '')
