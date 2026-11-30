"""Turns the big PNGs in raw-photos/ into web-sized WebP + JPEG files in src/assets/img/,
and the logo/icons from the EZ Key app into site assets.

    py tools/images.py

Writes src/assets/img/manifest.json (name -> widths, width/height ratio) used by the build.
"""
import json, os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, 'raw-photos')
OUT = os.path.join(ROOT, 'src', 'assets', 'img')
APP = os.path.join(os.path.dirname(ROOT), 'Locksmith app', 'public')
WIDTHS = [480, 960, 1600]

os.makedirs(OUT, exist_ok=True)
manifest = {}
for f in sorted(os.listdir(RAW)):
    if not f.lower().endswith('.png'):
        continue
    name = f[:-4]
    im = Image.open(os.path.join(RAW, f)).convert('RGB')
    w, h = im.size
    done = []
    for tw in WIDTHS:
        if tw > w:
            continue
        r = im.resize((tw, round(h * tw / w)), Image.LANCZOS)
        r.save(os.path.join(OUT, f'{name}-{tw}.webp'), 'WEBP', quality=78, method=6)
        done.append(tw)
    # one JPEG for social cards / old browsers
    og = im.resize((1200, round(h * 1200 / w)), Image.LANCZOS)
    og.save(os.path.join(OUT, f'{name}.jpg'), 'JPEG', quality=82, optimize=True, progressive=True)
    manifest[name] = {'widths': done, 'ratio': round(w / h, 4)}
    print(name, done)

# Logo + icons
if os.path.isdir(APP):
    logo = Image.open(os.path.join(APP, 'logo-clear.png')).convert('RGBA')
    bbox = logo.getbbox()
    logo = logo.crop(bbox)
    for tw in (240, 480):
        r = logo.resize((tw, round(logo.height * tw / logo.width)), Image.LANCZOS)
        r.save(os.path.join(OUT, f'logo-{tw}.webp'), 'WEBP', quality=90, method=6)
        r.save(os.path.join(OUT, f'logo-{tw}.png'), optimize=True)
    manifest['logo'] = {'ratio': round(logo.width / logo.height, 4)}
    icon = Image.open(os.path.join(APP, 'icon-512.png')).convert('RGBA')
    icon.resize((180, 180), Image.LANCZOS).save(os.path.join(ROOT, 'src', 'static', 'apple-touch-icon.png'))
    icon.resize((192, 192), Image.LANCZOS).save(os.path.join(ROOT, 'src', 'static', 'icon-192.png'))
    icon.resize((512, 512), Image.LANCZOS).save(os.path.join(ROOT, 'src', 'static', 'icon-512.png'))
    icon.save(os.path.join(ROOT, 'src', 'static', 'favicon.ico'), sizes=[(16, 16), (32, 32), (48, 48)])

with open(os.path.join(OUT, 'manifest.json'), 'w') as fh:
    json.dump(manifest, fh, indent=1)
print('wrote manifest with', len(manifest), 'entries')
