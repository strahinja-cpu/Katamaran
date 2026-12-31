"""Optimised web copies. Source illustrations are only read. usage: python3 export.py repo_root work_dir"""
import sys, os
from PIL import Image
root, work = sys.argv[1:3]; out = f"{root}/public/art"; os.makedirs(out, exist_ok=True)
def save(im, name, widths, q=76):
    for w in widths:
        w = min(w, im.width); r = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS) if w != im.width else im
        r.save(f"{out}/{name}-{w}.webp", quality=q, method=6)
    print(name, im.size, [os.path.getsize(f"{out}/{name}-{min(w, im.width)}.webp") // 1024 for w in widths])
g = Image.open(f"{root}/golubac.png").convert("RGB"); print(g.size)
s = g.width / 1942
save(g, "golubac", (900, 1942), 80); save(g.crop((int(1010 * s), 0, g.width, g.height)), "golubac-near", (640, 1200), 80)
save(Image.open(f"{root}/paluba.png").convert("RGB"), "deck", (760, 1536), 78)
save(Image.open(f"{root}/grcka.png").convert("RGB"), "bay", (760, 1536), 78)
for n in ("confluence", "gorge", "lower", "delta", "coast", "strait", "passage"): save(Image.open(f"{work}/scene-{n}.png"), n, (760, 1600), 72)
a = Image.open(f"{work}/scene-anchorage.png"); save(a, "anchorage", (1200, 2400), 62); save(a.crop((1150, 0, 2150, 1600)), "anchorage-tall", (800,), 62)
