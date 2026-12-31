"""Places landmark sprites on the painted chart and cuts web tiles. usage: python3 compose_map.py work_dir public_dir"""
import sys, json, os
import numpy as np, cv2
from PIL import Image
from painterly import paint
S = 1.5
# name, centre x, base y, width (chart units)
ITEMS = [("belgrade", 606, 902, 320), ("fort", 948, 912, 120), ("crag0", 1580, 772, 128), ("crag1", 1470, 768, 104), ("golubac", 1424, 1012, 250),
 ("crag1", 1748, 862, 128), ("crag0", 1976, 902, 150), ("crag1", 1880, 738, 150), ("crag0", 2006, 728, 146), ("hamlet", 2236, 850, 104), ("hamlet", 2236, 1040, 104), ("fort", 2176, 1290, 124),
 ("hamlet", 2560, 1345, 110), ("ruse", 3170, 1408, 320), ("hamlet", 3560, 1226, 118), ("hamlet", 3548, 590, 120), ("hamlet", 3905, 620, 104),
 ("reeds", 4000, 470, 84), ("reeds", 4078, 468, 92), ("reeds", 4150, 472, 76), ("reeds", 4108, 588, 96), ("reeds", 4176, 600, 80), ("reeds", 4064, 668, 90), ("reeds", 4134, 658, 80), ("reeds", 3836, 414, 84), ("reeds", 3960, 384, 84), ("reeds", 4150, 384, 90),
 ("pelicans", 4400, 420, 150), ("nessebar", 3584, 1470, 216), ("istanbulWest", 3806, 1836, 318), ("istanbulEast", 4236, 1836, 292), ("ferry", 3880, 1968, 50), ("ferry", 4075, 1960, 44),
 ("lighthouse", 2932, 2238, 70), ("fort", 3120, 2330, 116), ("village", 2204, 2026, 92), ("village", 1720, 2150, 150), ("village", 2392, 2360, 104), ("crag0", 2050, 2238, 62), ("crag1", 2578, 2104, 66), ("hamlet", 2070, 1880, 96), ("hamlet", 1470, 2010, 110)]

def main(work, pub):
    t = cv2.imread(f"{work}/terrain.png").astype(np.float32); H, W = t.shape[:2]; sizes = json.load(open(f"{work}/sprites/sizes.json"))
    for name, cx, by, w in sorted(ITEMS, key=lambda i: i[2]):
        p = cv2.imread(f"{work}/sprites/{name}.png", cv2.IMREAD_UNCHANGED).astype(np.float32); sw, sh = sizes[name]
        w2 = int(w * S); h2 = int(w * S * sh / sw); p[..., :3] *= p[..., 3:] / 255
        p = cv2.resize(p, (w2, h2), interpolation=cv2.INTER_AREA); al = p[..., 3:] / 255; col = p[..., :3]
        x, y = int(cx * S - w2 / 2), int(by * S - h2); m = 26; y1, y0, x0, x1 = min(H, y + h2 + m), max(0, y - m), max(0, x - m), min(W, x + w2 + m)
        full = np.zeros((y1 - y0, x1 - x0, 4), np.float32); full[y-y0:y-y0+h2, x-x0:x-x0+w2, :3] = col[:min(h2, y1-y)]; full[y-y0:y-y0+h2, x-x0:x-x0+w2, 3:] = al[:min(h2, y1-y)]
        if name not in ("pelicans", "ferry"):  # settle it on the ground: a soft shadow to the right, and a feathered foot
            sd = cv2.GaussianBlur(np.roll(full[..., 3], (3, 9), (0, 1)), (0, 0), 7); foot = np.zeros_like(sd); yy = np.arange(y0, y1)[:, None]; foot = np.exp(-((yy - (y + h2 - 5)) / 16.) ** 2) * cv2.GaussianBlur(full[..., 3].max(0)[None].repeat(len(yy), 0), (0, 0), 9)
            t[y0:y1, x0:x1] *= (1 - .30 * np.clip(sd, 0, 1) - .22 * foot)[..., None]
            fe = np.clip((y + h2 - yy) / (5. if name.startswith("istan") or name in ("ruse", "nessebar") else 9.), 0, 1); full *= fe[..., None]
        full[..., :3] = full[..., :3] * .9 + full[..., 3:] * np.array([150, 190, 196], np.float32) * .1  # a little of the chart's own light
        reg = t[y0:y1, x0:x1]; reg[:] = reg * (1 - full[..., 3:]) + full[..., :3]
        u8 = np.clip(reg, 0, 255).astype(np.uint8); br = paint(u8, layers=((2.2, 1, 0), (1.3, 1, 6)), seed=3, jitter=5, relief=.4, length=4, sigma=2).astype(np.float32)
        k = cv2.GaussianBlur(full[..., 3], (0, 0), 1.5)[..., None] * .62; reg[:] = reg * (1 - k) + br * k
    out = np.clip(t, 0, 255).astype(np.uint8)
    os.makedirs(f"{pub}/chart", exist_ok=True); im = Image.fromarray(out[..., ::-1])
    cols, rows = 6, 3; tw, th = W // cols, H // rows; o = 3; tot = 0
    for r in range(rows):
        for c in range(cols):
            b = im.crop((c * tw - o, r * th - o, (c + 1) * tw + o, (r + 1) * th + o)); fn = f"{pub}/chart/{r}-{c}.webp"; b.save(fn, quality=66, method=5); tot += os.path.getsize(fn)
            fs = f"{pub}/chart/s-{r}-{c}.webp"; b.resize((b.width // 2, b.height // 2), Image.LANCZOS).save(fs, quality=66, method=5)
    for w, n, q in ((1040, "chart-s", 40), (2000, "chart-m", 68)): im.resize((w, int(w * H / W)), Image.LANCZOS).save(f"{pub}/chart/{n}.webp", quality=q, method=6)
    print("tiles KB", tot // 1024, {n: os.path.getsize(f"{pub}/chart/{n}.webp") // 1024 for n in ("chart-s", "chart-m")})
    cv2.imwrite(f"{work}/map_s.jpg", cv2.resize(out, None, fx=.32, fy=.32, interpolation=cv2.INTER_AREA))
    for i, (x, y) in enumerate([(560, 560), (1250, 560), (3700, 200), (3450, 1250), (2700, 1700), (1500, 1750)]): X, Y = int(x * S), int(y * S); cv2.imwrite(f"{work}/mc{i}.jpg", out[Y:Y+900, X:X+1200])
if __name__ == "__main__": main(*sys.argv[1:3])
