"""Génère les variantes WebP optimisées dans assets/images/ à partir des photos originales
(images/). Réexécutez-le après avoir ajouté de nouvelles photos dans images/."""
import os
from PIL import Image

SRC = "images"
DST = "assets/images"
os.makedirs(DST, exist_ok=True)
count = 0
for name in sorted(os.listdir(SRC)):
    if not name.lower().endswith((".jpeg", ".jpg", ".png")):
        continue
    src = os.path.join(SRC, name)
    try:
        im = Image.open(src).convert("RGB")
    except Exception as e:
        print("skip", name, e)
        continue
    if im.width > 2200:
        im = im.resize((2200, round(im.height * 2200 / im.width)), Image.LANCZOS)
    out = os.path.join(DST, os.path.splitext(name)[0] + ".webp")
    im.save(out, "WEBP", quality=84, method=6)
    print("saved", out, im.size)
    count += 1
print("total:", count)
