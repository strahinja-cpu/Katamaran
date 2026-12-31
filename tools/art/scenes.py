"""Composes and paints the original place scenes. usage: python3 scenes.py work_dir [name ...]"""
import sys, json
import numpy as np, cv2
from painterly import paint

W, H = 1800, 1125
hx = lambda s: np.array([int(s[i:i+2], 16) for i in (5, 3, 1)], np.float32)
def lerp(a, b, t): return a + (b - a) * t
def sm(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def noise(h, w, cell, seed, ax=1.0):
    r = np.random.default_rng(seed).normal(0, 1, (int(h / cell) + 4, int(w / (cell * ax)) + 4)).astype(np.float32)
    return cv2.resize(r, (w, h), interpolation=cv2.INTER_CUBIC)
def fbm(h, w, cell, seed, ax=1.0, o=5):
    s = np.zeros((h, w), np.float32); a = 1
    for k in range(o):
        if cell / 2 ** k < 2: break
        s += noise(h, w, cell / 2 ** k, seed + k, ax) * a; a *= .52
    return s
def shift(a, dy, dx): return np.pad(a, ((dy, 0), (dx, 0)), 'edge')[:a.shape[0], :a.shape[1]]
YY, XX = np.mgrid[0:H, 0:W].astype(np.float32)

class Scene:
    def __init__(s, work, horizon): s.work, s.hz = work, horizon; s.im = np.zeros((H, W, 3), np.float32); s.sizes = json.load(open(f"{work}/sprites/sizes.json"))
    def sky(s, stops, sun=None, clouds=(.5, "#FFE9CF", "#B99CA0"), seed=1, cover=.35):
        t = YY[:, 0] / s.hz; ks = [a for a, _ in stops]; cs = np.array([hx(c) for _, c in stops])
        g = np.stack([np.interp(t, ks, cs[:, k]) for k in range(3)], -1); s.im[:] = g[:, None]
        if sun:
            x, y, r, c = sun; d = np.hypot(XX - x, (YY - y) * 1.25); s.im += np.exp(-(d / (r * 6)) ** 1.1)[..., None] * (hx(c) - s.im) * .85
            s.im += sm(r, r * .8, d)[..., None] * (hx("#FFF6DA") - s.im)
        n = fbm(H, W, 210, seed, 2.6) + .5 * fbm(H, W, 80, seed + 40, 3.2); n += (sm(.95, .3, YY / s.hz) - .6) * .8
        m = sm(1 - cover * 2, 1.9 - cover * 2, n) * clouds[0]
        lit = np.clip(.5 + .5 * (n - shift(n, 9, 14)) * 3.2, 0, 1)
        c = lerp(hx(clouds[2]), hx(clouds[1]), lit[..., None]); s.im += m[..., None] * (c - s.im)
    def hills(s, base, amp, cell, seed, col, light, haze=0, hz="#E9C9B4", tex=.5, slope=0, x0=None, x1=None, taper=220, asp=1.0):
        r = np.random.default_rng(seed); xs = np.linspace(0, W, W); n = np.zeros(W, np.float32); a = 1
        for k in range(6):
            c = cell / 2 ** k
            if c < 3: break
            p = r.normal(0, 1, int(W / c) + 4); n += np.interp(xs / c, np.arange(len(p)), p) * a if k > 1 else cv2.resize(p.astype(np.float32)[None], (W, 1), interpolation=cv2.INTER_CUBIC)[0] * a; a *= .45
        e = np.ones(W)
        if x0 is not None: e *= sm(x0, x0 + taper, xs)
        if x1 is not None: e *= sm(x1, x1 - taper, xs)
        top = base - np.maximum((amp * (.75 + .38 * n) + slope * (xs / W - .5)) * e, 0)
        m = np.clip(YY - top[None], 0, 1) * (YY <= base + 2)
        d = np.clip((YY - top[None]) / max(1, amp), 0, 1)
        t = fbm(H, W, 26, seed + 9, asp); lit = np.clip(.52 + .3 * (t - shift(t, 4, 5)) * 2.4 * tex * 2 - .35 * (d - .2) + .16 * noise(H, W, 130, seed + 3), 0, 1)
        c = lerp(hx(col), hx(light), lit[..., None]); c = lerp(c, hx(hz), haze); c = lerp(c, hx(hz), (np.clip(d, 0, 1) ** 2 * .22)[..., None])
        s.im += m[..., None] * (c - s.im)
    def sprite(s, name, x, base, k, haze=0, hz="#E9C9B4", flip=False, tint=None, crop=None):
        p = cv2.imread(f"{s.work}/sprites/{name}.png", cv2.IMREAD_UNCHANGED); w, h = s.sizes[name]
        if flip: p = p[:, ::-1]
        p = cv2.resize(p, (int(w * k), int(h * k)), interpolation=cv2.INTER_AREA if k < 1.6 else cv2.INTER_CUBIC).astype(np.float32); h2, w2 = p.shape[:2]
        X, Y = int(x - w2 / 2), int(base - h2); a0, a1, b0, b1 = max(0, -X), min(w2, W - X), max(0, -Y), min(h2, H - Y)
        if a1 <= a0 or b1 <= b0: return
        q = p[b0:b1, a0:a1]; al = q[..., 3:] / 255; c = q[..., :3]
        if tint is not None: c = c * (hx(tint) / 255)
        c = lerp(c, hx(hz), haze); v = s.im[Y+b0:Y+b1, X+a0:X+a1]; v += al * (c - v)
    def water(s, near, far, reflect=.55, seed=3, glit=None, rip=9, squash=1.0, bands=None):
        z = s.hz; d = np.clip((YY - z) / (H - z), 0, 1); src = np.clip(z - (YY - z) * squash - 1, 0, z - 1)
        amp = 2 + 26 * d; dispx = fbm(H, W, 34, seed, 5, 3) * amp; dispy = fbm(H, W, 20, seed + 5, 7, 3) * (3 + 44 * d)
        ref = cv2.remap(s.im, XX + dispx, np.clip(src + dispy, 0, z - 1).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT); ref = cv2.blur(ref, (15, 3))
        base = lerp(hx(far), hx(near), (d ** .7)[..., None])
        if bands is not None: base = np.stack([np.interp(d[:, 0], [a for a, _ in bands], [hx(c)[k] for _, c in bands]) for k in range(3)], -1)[:, None].repeat(W, 1)
        k = reflect * (1 - .45 * d); c = lerp(base, ref * .92, k[..., None])
        # perspective ripples: finer towards the horizon
        yy = np.log(np.clip(YY - z, 1, None) + 14) * 70; r = np.sin(yy * 1.9 + fbm(H, W, 90, seed + 11, 2.5, 3) * 3.2) * .5 + fbm(H, W, 15, seed + 21, 8, 2) * .7
        c += (r * rip * (.35 + d))[..., None] * np.array([1, 1.02, .95], np.float32)
        if glit:
            x, wid, col, st = glit; g = np.exp(-((XX - x) / (wid * (.5 + 1.5 * d))) ** 2) * (sm(-.1, 1.0, r) * .9 + .1) * st; c += g[..., None] * (hx(col) - c)
        m = (YY >= z)[..., None]; s.im = np.where(m, c, s.im)
        s.im -= (np.exp(-np.abs(YY - z - 2) / 3) * 22 * (YY >= z))[..., None]
    def fg(s, fn): fn(s.im)
    def save(s, name, layers=((10, 1, 0), (5, 1, 10), (2.4, .95, 13)), jitter=5, relief=.4, ang=None):
        im = np.clip(s.im, 0, 255).astype(np.uint8)
        out = paint(im, layers=layers, angle=ang, seed=5, jitter=jitter, relief=relief, length=4.6, sigma=5)
        out = cv2.addWeighted(out, .72, im, .28, 0)  # keep the drawing readable
        n = np.random.default_rng(2).normal(0, 2.4, (H, W, 1)); out = np.clip(out + n, 0, 255).astype(np.uint8)
        cv2.imwrite(f"{s.work}/scene-{name}.png", out)

def confluence(w):
    s = Scene(w, 690); s.sky([(0, "#7FA9B8"), (.45, "#C9CFC3"), (.78, "#F3D3AC"), (1, "#F6C08F")], sun=(330, 610, 26, "#FFE2A8"), clouds=(.75, "#FFF0D8", "#C9A79B"), seed=12, cover=.36)
    s.hills(690, 46, 300, 3, "#8FA394", "#C9C5A2", .45); s.hills(691, 34, 130, 5, "#55755F", "#A5AE77", .2, x1=880, taper=300)
    s.sprite("belgrade", 1160, 704, 1.02, .05, tint="#FFF4E2"); s.hills(696, 26, 60, 8, "#35563F", "#8FA25C", .02, x0=560, taper=60)
    s.hills(697, 22, 50, 9, "#3B5E46", "#9AAA63", .02, x1=420, taper=160)
    s.water("#1C5A62", "#7FA79E", .66, 4, glit=(330, 120, "#FFE7B4", .85)); s.save("confluence")
def gorge(w):
    s = Scene(w, 740); s.sky([(0, "#7FB3C4"), (.6, "#C8D9D0"), (1, "#F6E3BE")], clouds=(.6, "#FFF7E6", "#B9C3C0"), seed=30, cover=.3)
    s.hills(740, 260, 300, 5, "#6F9095", "#B7C4B2", .45, "#DCE3D4", x1=900, taper=420); s.hills(740, 250, 260, 6, "#6F9095", "#BFC8B4", .45, "#DCE3D4", x0=880, taper=420)
    s.sprite("cliffL", 600, 744, .95, .38, "#C9D6CB"); s.sprite("cliffR", 1215, 744, .9, .38, "#C9D6CB")
    s.sprite("cliffL", 400, 752, 1.38, .12, "#A9C0BC"); s.sprite("cliffR", 1420, 750, 1.42, .14, "#A9C0BC")
    s.hills(748, 70, 60, 12, "#23423B", "#6E8A54", .04, x1=640, taper=160); s.hills(748, 66, 56, 13, "#23423B", "#66824F", .04, x0=1180, taper=160)
    s.sprite("cliffL", 10, 800, 1.5, 0, tint="#9FB0AE"); s.sprite("cliffR", 1840, 800, 1.5, 0, tint="#93A6A8")
    s.water("#0D3B42", "#4B8482", .74, 8, glit=(905, 70, "#F8EFD0", .6), rip=8); s.save("gorge")
def lower(w):
    s = Scene(w, 800); s.sky([(0, "#8DB4C2"), (.5, "#D7D9C6"), (1, "#F8D9AC")], clouds=(.8, "#FFF4DF", "#CDB3A4"), seed=52, cover=.4)
    s.hills(800, 90, 260, 7, "#8FA58F", "#C7C99F", .35); s.sprite("ruse", 905, 812, 1.5, .02, tint="#FFF6E6"); pass
    s.water("#2F6D6B", "#8FB3A2", .7, 14, glit=(640, 200, "#FFE9BE", .35), rip=10); s.save("lower")
def delta(w):
    s = Scene(w, 610); s.sky([(0, "#6FA3B8"), (.45, "#BFD3C9"), (.8, "#F7DDAE"), (1, "#F9C98D")], sun=(1010, 548, 30, "#FFE6AE"), clouds=(.55, "#FFF3DA", "#C7A99F"), seed=70, cover=.3)
    s.hills(612, 16, 60, 8, "#7C8F5C", "#C9BE77", .22, "#F3D6A6", x1=820, taper=300); s.hills(612, 15, 50, 9, "#7C8F5C", "#C9BE77", .22, "#F3D6A6", x0=1250, taper=250)
    s.water("#2C6E70", "#C9C6A0", .78, 20, glit=(1010, 120, "#FFF0C4", .95), rip=9)
    for x, b, k, h in ((180, 690, .42, .2), (520, 676, .34, .28), (1560, 688, .42, .2), (1280, 668, .28, .3)): s.sprite("reeds", x, b, k, h, "#E9D2A0")
    s.sprite("reeds", 210, 900, .82, .05, "#E9D2A0"); s.sprite("reeds", 1720, 880, .78, .05, "#E9D2A0", flip=True)
    s.sprite("reeds", 60, 1180, 1.25, 0, tint="#B9C6AE"); s.sprite("reeds", 1840, 1190, 1.2, 0, flip=True, tint="#B9C6AE")
    s.sprite("pelicans", 760, 420, .9, .04, "#F3D6A6"); s.save("delta")
def coast(w):
    s = Scene(w, 560); s.sky([(0, "#4E8FB0"), (.5, "#9CC5CE"), (.85, "#E6E5D0"), (1, "#F3E2BF")], clouds=(.95, "#FFFBF0", "#A9BCC4"), seed=91, cover=.42)
    s.hills(561, 40, 300, 10, "#7FA0A6", "#B4C2B0", .5, "#D9E2D6", x0=1100, taper=400); s.sprite("nessebar", 1290, 580, .86, .06, "#E6E5D0")
    s.water("#0A2B46", "#2E7389", .42, 26, glit=(420, 260, "#D9F1EA", .22), rip=13); s.save("coast")
def strait(w):
    s = Scene(w, 660); s.sky([(0, "#5E7FA0"), (.4, "#B7A9B4"), (.75, "#F0BE9C"), (1, "#F9D3A0")], sun=(900, 590, 26, "#FFE1AA"), clouds=(.8, "#FFDFC0", "#8F86A0"), seed=110, cover=.42)
    s.hills(661, 60, 260, 16, "#8A8FA0", "#C5AFA6", .4, "#EFC3A0"); s.sprite("istanbulWest", 380, 676, .98, .1, "#EFC3A0", tint="#F6E3DC"); s.sprite("istanbulEast", 1500, 674, .92, .14, "#EFC3A0", tint="#F2DED8", flip=True)
    s.water("#174A63", "#C2A3A0", .7, 34, glit=(900, 110, "#FFE8BC", .9), rip=11)
    x = XX; y0 = 838 + (x - 1010) * -.014; wake = np.exp(-((YY - y0 - 4) / (4 + np.clip((x - 1050) / 90, 0, 12))) ** 2) * sm(1050, 1100, x) * (.75 + .3 * noise(H, W, 14, 77, 4)) * sm(1800, 1300, x) * .85
    s.im += np.clip(wake, 0, 1)[..., None] * (hx("#F4FBF4") - s.im)
    r = (YY > 842) & (YY < 990); s.im *= (1 - .3 * np.exp(-((XX - 890) / 170) ** 2) * np.exp(-((YY - 842) / 46)) * r)[..., None]
    s.sprite("ferry", 890, 846, .92, 0, tint="#FBEFE6"); s.save("strait")
def passage(w):
    s = Scene(w, 540); s.sky([(0, "#4F97B4"), (.55, "#A9D0D3"), (1, "#F2E7C8")], clouds=(.8, "#FFFCF2", "#B5C6CB"), seed=131, cover=.34)
    s.hills(541, 90, 340, 18, "#7FA0AE", "#B9C7BD", .5, "#DDE6DC"); s.hills(544, 150, 330, 19, "#7C8B66", "#CDBF8C", .16, "#DDE6DC", x1=760, taper=520, slope=-60); s.hills(546, 130, 300, 21, "#7C8B66", "#D2C492", .16, "#DDE6DC", x0=1120, taper=460, slope=60)
    s.water("#2BB5AA", "#1E6E92", .28, 41, rip=11, glit=(980, 420, "#E3F8EC", .2), bands=[(0, "#1B5F88"), (.22, "#17618A"), (.42, "#167F99"), (.66, "#1EA3A4"), (1, "#5BCFBE")])
    s.sprite("lighthouse", 1470, 720, 1.24, 0, tint="#FFF8EA")
    foam = np.exp(-np.abs(YY - 722 - noise(H, W, 40, 9, 3) * 3) / 4) * sm(1100, 1160, XX) * sm(1830, 1790, XX) * .6; s.im += foam[..., None] * (hx("#F3FCF5") - s.im); s.save("passage")
def anchorage(w):
    """Overhead water for the opening of version A."""
    global W, H, YY, XX
    W, H = 2400, 1600; YY, XX = np.mgrid[0:H, 0:W].astype(np.float32)
    s = Scene(w, 0); wx = fbm(H, W, 260, 5, 1, 3) * 40; wy = fbm(H, W, 260, 15, 1, 3) * 40
    base = lerp(hx("#0A2A42"), hx("#0F4A5C"), sm(-1.4, 1.8, fbm(H, W, 700, 8, 1.4, 3))[..., None]); base = lerp(base, hx("#10606A"), (np.exp(-(((XX - 1700) / 760) ** 2 + ((YY - 760) / 640) ** 2)) * .8)[..., None])
    # long, lens-shaped ripples seen from above, brighter where the light falls
    r = sum(cv2.remap(noise(H, W, c, sd, 4.2), XX + wx * .5, YY + wy * .22, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT) * a for c, sd, a in ((26, 61, 1), (15, 71, .7), (9, 81, .4)))
    k = .35 + .65 * sm(-1, 1.6, fbm(H, W, 420, 91, 1.3, 2)); lit = np.exp(-(((XX - 1650) / 900) ** 2 + ((YY - 700) / 760) ** 2))
    im = base + (r * (3 + 5 * lit) * k)[..., None] * np.array([1.15, 1.1, .7], np.float32)
    im += (sm(1.7, 3.0, r) * k * (.12 + .4 * lit))[..., None] * (hx("#9FE0D2") - im)
    s.im = im; out = paint(np.clip(im, 0, 255).astype(np.uint8), layers=((14, 1, 0), (6, 1, 8), (3, .8, 12)), seed=9, jitter=3.6, relief=.3, length=5.5, sigma=12)
    cv2.imwrite(f"{w}/scene-anchorage.png", out)

ALL = dict(confluence=confluence, gorge=gorge, lower=lower, delta=delta, coast=coast, strait=strait, passage=passage, anchorage=anchorage)
if __name__ == "__main__":
    for n in sys.argv[2:] or ALL: ALL[n](sys.argv[1])
