"""Paints the schematic chart. usage: python3 paint_map.py work_dir dem.npy [scale]
Elevation: Terrain Tiles on AWS (Mapzen / Tilezen; SRTM, GMTED2010, ETOPO1, EU-DEM), zoom 9 mosaic from tile 278/174."""
import sys, json
import numpy as np, cv2
from scipy import ndimage as ndi
import geometry as G
from painterly import paint

def hexc(s): return np.array([int(s[i:i+2], 16) for i in (5, 3, 1)], np.float32)
def ramp(v, stops):
    xs = [a for a, _ in stops]; cs = np.array([hexc(c) for _, c in stops])
    return np.stack([np.interp(v, xs, cs[:, k]) for k in range(3)], -1).astype(np.float32)
def sm(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def noise(h, w, cell, seed, ax=1.0):
    r = np.random.default_rng(seed).normal(0, 1, (int(h / cell) + 3, int(w / (cell * ax)) + 3)).astype(np.float32)
    return cv2.resize(r, (w, h), interpolation=cv2.INTER_CUBIC)

def main(work, demf, S=1.5):
    W, H = int(G.W * S), int(G.H * S)
    land = cv2.resize(cv2.imread(f"{work}/landmask.png", 0), (W, H), interpolation=cv2.INTER_CUBIC)
    land = cv2.GaussianBlur(land, (0, 0), 1.6) > 127
    # inverse projection
    lats = np.linspace(48.5, 37.5, 4000); ly = G.LY(lats); lat = np.interp(np.arange(H) / S, ly, lats)
    lons = np.linspace(14, 36, 6000); lon = np.zeros((H, W), np.float32)
    for r in range(H): lon[r] = np.interp(np.arange(W) / S, G.proj(lons, np.full_like(lons, lat[r]))[0], lons)
    n = 2 ** 9 * 256; px = (lon + 180) / 360 * n - 278 * 256
    la = np.radians(lat); py = (1 - np.log(np.tan(la) + 1 / np.cos(la)) / np.pi) / 2 * n - 174 * 256
    dem = np.load(demf); dem = cv2.GaussianBlur(dem, (0, 0), 1.2)
    ht = cv2.remap(dem, px.astype(np.float32), np.repeat(py[:, None], W, 1).astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    dl = cv2.distanceTransform(land.astype(np.uint8), cv2.DIST_L2, 5) / S
    dw = cv2.distanceTransform((~land).astype(np.uint8), cv2.DIST_L2, 5) / S
    h = np.maximum(ht, 0) * (.35 + .65 * sm(0, 60, dl))
    h = cv2.GaussianBlur(h, (0, 0), 3.2)
    h += (noise(H, W, 60, 1) * 26 + noise(H, W, 26, 2) * 12) * sm(80, 700, h) * sm(4, 40, dl)
    def shade(z, k):
        gy, gx = np.gradient(z); nx, ny = -gx * k, -gy * k; nz = 1 / np.sqrt(nx * nx + ny * ny + 1)
        return (nx * -.62 + ny * -.58 + .53) * nz
    sh = .5 * shade(h, .045) + .5 * shade(cv2.GaussianBlur(h, (0, 0), 9), .10)
    LAT = np.repeat(lat[:, None].astype(np.float32), W, 1)
    dry = sm(43.0, 40.6, LAT) if False else 1 - sm(40.6, 43.0, LAT)
    cool = ramp(h, [(0, "#ECE6C9"), (90, "#DFDDB8"), (260, "#BECB9C"), (600, "#8FAE80"), (1000, "#7F9C7C"), (1500, "#A3A68E"), (2000, "#D8D1BC"), (2700, "#F6F2E8")])
    warm = ramp(h, [(0, "#F0E4C2"), (100, "#E6D8AC"), (300, "#C6BE86"), (700, "#A3AB7B"), (1100, "#9A9D7C"), (1600, "#C0B498"), (2200, "#EFE7D6")])
    col = cool * (1 - dry[..., None]) + warm * dry[..., None]
    col += (noise(H, W, 210, 3) * 5 + noise(H, W, 70, 4) * 4)[..., None] * np.array([.6, .9, 1.1], np.float32)
    s = np.clip((sh - .53) * 1.5, -1, 1)
    col = np.where(s[..., None] > 0, col + s[..., None] * (np.array([200, 236, 252], np.float32) - col) * .75, col + (-s[..., None]) * (hexc("#28505A") - col) * .85)
    # reeds around the delta, meadows along the river
    dx, dy = G.proj(29.25, 45.15); yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    delta = np.exp(-(((xx / S - dx) / 270) ** 2 + ((yy / S - dy) / 190) ** 2) ** 2)
    col = col * (1 - .8 * delta[..., None]) + (hexc("#A9BC6C") + (noise(H, W, 14, 8) * 14)[..., None]) * .8 * delta[..., None]
    river = (1 - sm(0, 34, dl)) * sm(44.0 - 2.4, 43.6 - 1, LAT) * (h < 420)
    col = col * (1 - .35 * river[..., None]) + hexc("#A7BF86") * .35 * river[..., None]
    beach = 1 - sm(0, 6, dl); col = col * (1 - beach[..., None] * .8) + hexc("#F3E7C4") * beach[..., None] * .8
    # water colour changes with place: green river, dark Black Sea, turquoise Aegean
    pts = [((19.5, 44.9), "#4F9A90"), ((21.0, 44.7), "#4A958D"), ((22.2, 44.6), "#2B7776"), ((23.5, 43.8), "#5BA296"), ((26, 43.9), "#61A898"), ((28.0, 44.8), "#66A996"), ((29.2, 45.2), "#67AC97"),
           ((29.95, 45.1), "#2C6F7D"), ((30.3, 44.4), "#123F5B"), ((32.5, 43.5), "#0C2D49"), ((31, 42.2), "#0E3450"), ((28.6, 42.7), "#1C5570"), ((29.1, 41.5), "#1B5670"), ((29.05, 41.05), "#1F6D83"), ((28, 40.75), "#1C6E88"), ((26.9, 40.45), "#1F8292"),
           ((26.2, 40.0), "#22949B"), ((25.3, 40.3), "#1FA3A2"), ((24.4, 40.5), "#27B0A9"), ((24, 39), "#167F92"), ((19, 41), "#1C6E88")]
    num = np.zeros((H // 8 + 1, W // 8 + 1, 3), np.float32); den = num[..., :1].copy(); yg, xg = np.mgrid[0:num.shape[0], 0:num.shape[1]].astype(np.float32) * 8 / S
    for ll, c in pts:
        x, y = G.proj(*ll); d2 = (xg - x) ** 2 + (yg - y) ** 2; wgt = 1 / (d2 + 60 ** 2) ** 1.6; num += wgt[..., None] * hexc(c); den += wgt[..., None]
    wat = cv2.resize(num / den, (W, H), interpolation=cv2.INTER_CUBIC)
    sea = ndi.binary_opening(~land[::6, ::6], iterations=16); sea = cv2.GaussianBlur(cv2.resize(sea.astype(np.float32), (W, H)), (0, 0), 30)
    depth = np.maximum(-ht, 0)
    dark = sm(20, 1600, depth) * sea
    wat = wat * (1 - .42 * dark[..., None]) + hexc("#071E34") * .42 * dark[..., None]
    shal = np.exp(-dw / 16) * .45 + np.exp(-dw / 55) * .28 * sea
    wat = wat + shal[..., None] * (hexc("#A9E3D2") - wat)
    st = noise(H, W, 7, 11, 7) * 3.2 + noise(H, W, 16, 12, 6) * 4 + noise(H, W, 90, 13, 2) * 4
    wat += st[..., None] * np.array([1, 1, .8], np.float32)
    img = np.where(land[..., None], col, wat)
    img = np.clip(img, 0, 255).astype(np.uint8)
    # strokes follow the banks near a coast and lie flat on open water
    f = cv2.GaussianBlur(np.where(land, dl, -dw).astype(np.float32), (0, 0), 7); gy, gx = np.gradient(f); bank = np.arctan2(gx, -gy)
    relief_gy, relief_gx = np.gradient(cv2.GaussianBlur(h, (0, 0), 8)); hill = np.arctan2(relief_gy, relief_gx)
    near = np.exp(-(dw / 60) ** 2)
    v = np.stack([np.cos(2 * bank) * near + (1 - near), np.sin(2 * bank) * near], -1); wa = .5 * np.arctan2(v[..., 1], v[..., 0])
    nl = np.exp(-(dl / 11) ** 2); u = np.stack([np.cos(2 * bank) * nl + np.cos(2 * hill) * (1 - nl), np.sin(2 * bank) * nl + np.sin(2 * hill) * (1 - nl)], -1)
    ang = np.where(land, .5 * np.arctan2(u[..., 1], u[..., 0]), wa).astype(np.float32)
    out = paint(img, layers=((13, .95, 0), (6, .85, 16), (3, .75, 22)), angle=ang, seed=4, jitter=4.2, relief=.38, length=5.5)
    # keep strokes from crossing the waterline
    near_c = (np.exp(-(dw / 9) ** 2) * (~land))[..., None]; out = np.clip(out * (1 - near_c * .75) + cv2.blur(np.clip(wat, 0, 255), (5, 5)) * near_c * .75, 0, 255).astype(np.uint8)
    # ink the coast
    edge = cv2.GaussianBlur(land.astype(np.float32), (0, 0), 1.1); e = np.clip(1 - np.abs(edge - .5) * 2.4, 0, 1) * (.42 + .16 * np.clip(noise(H, W, 40, 21), -1.5, 1.5))
    out = np.clip(out * (1 - e[..., None]) + hexc("#0D3140") * e[..., None], 0, 255).astype(np.uint8)
    # quiet waterlines, as an engraver would draw them
    for d0, al in ((7, .30), (15, .2), (26, .12)):
        l = np.clip(1 - np.abs(dw - d0) / .8, 0, 1) * al * np.where(d0 > 10, np.clip(sea * 1.5, 0, 1), 1); out = np.clip(out * (1 - l[..., None]) + hexc("#E9F7EF") * l[..., None], 0, 255).astype(np.uint8)
    cv2.imwrite(f"{work}/terrain.png", out); np.save(f"{work}/height.npy", h[::3, ::3])
    cv2.imwrite(f"{work}/terrain_s.jpg", cv2.resize(out, None, fx=.32, fy=.32, interpolation=cv2.INTER_AREA))
    for i, (x, y) in enumerate([(560, 640), (1700, 760), (4150, 380), (3900, 1700)]):
        X, Y = int(x * S), int(y * S); cv2.imwrite(f"{work}/crop{i}.jpg", out[Y:Y+900, X:X+1200])

if __name__ == "__main__": main(sys.argv[1], sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else 1.5)
