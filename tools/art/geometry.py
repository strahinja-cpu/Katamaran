"""Builds the schematic chart geometry.

Coastline source: Natural Earth 1:10m land (public domain), exported as land.json rings.
The river, straits and route are hand-placed. The projection is deliberately stretched so
that the river and the straits can be read. It is an illustration, not a navigation chart.

usage: python3 geometry.py land.json out_dir
"""
import json, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
from scipy.interpolate import PchipInterpolator, CubicSpline
from skimage import measure

W, H = 5200, 2850
OX, OY, SPAN = 480, 260, 4000

def integ(knots):
    """Piecewise scale (units per degree) -> monotone smooth mapping."""
    xs, ys = [knots[0][0]], [0.0]
    for (a, s), (b, _) in zip(knots, knots[1:]):
        xs.append(b); ys.append(ys[-1] + (b - a) * s)
    f = PchipInterpolator(xs, ys)
    lo, hi, a0, a1 = xs[0], xs[-1], knots[0][1], knots[-1][1]
    def g(x):
        x = np.asarray(x, float)
        return np.where(x < lo, (x - lo) * a0, np.where(x > hi, ys[-1] + (x - hi) * a1, f(np.clip(x, lo, hi))))
    return g

north = integ([(19.9, 560), (21.35, 700), (22.9, 300), (26, 262), (28.2, 330), (30.4, 330)])
south = integ([(22.3, 400), (25.4, 470), (27.4, 300), (28.6, 420), (29.4, 330), (30.4, 330)])
NX = lambda lon: OX + SPAN - (north(30.4) - north(lon))
SX = lambda lon: OX + SPAN - (south(30.4) - south(lon))
lat_f = integ([(-46.0, 330), (-45.05, 600), (-44.15, 260), (-43.4, 200), (-41.7, 430), (-39.3, 430)])
LY = lambda lat: lat_f(-lat) + OY

def proj(lon, lat):
    lon, lat = np.asarray(lon, float), np.asarray(lat, float)
    t = np.clip((43.5 - lat) / 1.5, 0, 1); t = t * t * (3 - 2 * t)
    return NX(lon) * (1 - t) + SX(lon) * t, LY(lat)

RIVER = [(20.453,44.826),(20.55,44.86),(20.66,44.83),(20.66,44.745),(20.78,44.675),(20.95,44.675),(21.12,44.74),(21.32,44.815),
 (21.52,44.77),(21.66,44.665),(21.82,44.635),(21.98,44.60),(22.06,44.50),(22.18,44.462),(22.27,44.53),(22.275,44.625),(22.39,44.70),
 (22.53,44.675),(22.67,44.60),(22.60,44.50),(22.47,44.43),(22.50,44.31),(22.66,44.215),(22.80,44.10),(22.89,43.98),(23.05,43.86),(23.35,43.80),(23.85,43.76),
 (24.4,43.72),(24.95,43.68),(25.4,43.64),(25.80,43.75),(26.05,43.92),(26.55,44.05),(27.1,44.12),(27.6,44.18),(27.98,44.33),(28.05,44.60),
 (27.93,44.85),(27.97,45.12),(28.12,45.36),(28.42,45.30),(28.80,45.19),(29.2,45.21),(29.62,45.155)]
SEA = [(29.98,45.10),(30.02,44.75),(29.75,44.2),(29.25,43.65),(28.65,43.15),(28.22,42.68),(28.35,42.2),(28.82,41.75),(29.10,41.38),(29.115,41.21),(29.06,41.10),
 (28.985,41.00),(28.72,40.87),(28.2,40.80),(27.6,40.70),(27.02,40.53),(26.72,40.375),(26.42,40.19),(26.36,40.09),(26.10,39.985),(25.78,40.10),
 (25.35,40.30),(24.95,40.44),(24.62,40.52)]
SAVA = [(18.6,44.90),(19.2,44.75),(19.8,44.62),(20.1,44.66),(20.3,44.76),(20.453,44.826)]
TISA = [(20.1,46.8),(20.2,46.2),(20.1,45.6),(20.28,45.25),(20.45,44.95),(20.55,44.86)]
UPPER = [(18.8,45.9),(19.0,45.5),(19.6,45.28),(20.1,45.12),(20.30,44.92),(20.453,44.826)]
CHILIA = [(28.72,45.22),(28.95,45.42),(29.35,45.44),(29.75,45.28)]
GEORGE = [(28.84,45.17),(29.05,45.03),(29.4,44.92),(29.72,44.86)]
ANCHORS = {"confluence":(20.453,44.826),"fortress":(21.70,44.655),"gorge":(22.275,44.60),"lower":(25.93,43.84),"delta":(29.72,45.145),
 "coast":(28.22,42.68),"strait":(29.06,41.10),"passage":(26.42,40.19),"islands":(24.62,40.52)}
PLACES = {"belgrade":(20.453,44.826),"vinca":(20.66,44.745),"smederevo":(20.95,44.675),"golubac":(21.70,44.655),"lepenski-vir":(22.04,44.53),
 "iron-gates":(22.275,44.60),"tabula-traiana":(22.33,44.665),"kladovo":(22.60,44.64),"prahovo":(22.60,44.25),"vidin":(22.89,43.98),"ruse":(25.93,43.84),
 "silistra":(27.25,44.14),"braila":(27.96,45.10),"tulcea":(28.80,45.19),"delta":(29.25,45.20),"sulina":(29.66,45.15),"black-sea":(29.65,44.05),
 "nessebar":(28.22,42.68),"bosphorus":(29.10,41.17),"istanbul":(29.02,41.03),"marmara":(28.0,40.77),"dardanelles":(26.42,40.19),"aegean":(25.60,40.19)}
# Unordered group 04: shown as area points, off the traced line.
AREA = {"hilandar":(24.12,40.34),"athos":(24.32,40.17),"kakovo":(23.86,40.40),"zygos":(24.02,40.37),"philippi":(24.29,41.01),"thessaloniki":(22.94,40.63),
 "kavala":(24.41,40.94),"amphipolis":(23.84,40.83),"samothrace":(25.55,40.46),"lemnos":(25.10,39.90),"thasos":(24.68,40.69),"halkidiki":(23.50,40.25),
 "ouranoupoli":(23.98,40.32),"ammouliani":(23.92,40.33),"stagira":(23.75,40.53)}

def clip(ring, box=(17.6, 38.0, 33.6, 47.6)):
    """Sutherland-Hodgman against a lon/lat box, so distant points never reach the projection."""
    pts = [tuple(p[:2]) for p in ring]
    for axis, lim, sign in ((0, box[0], 1), (0, box[2], -1), (1, box[1], 1), (1, box[3], -1)):
        out = []
        for a, b in zip(pts, pts[1:] + pts[:1]):
            ia, ib = (a[axis] - lim) * sign >= 0, (b[axis] - lim) * sign >= 0
            if ia: out.append(a)
            if ia != ib:
                t = (lim - a[axis]) / (b[axis] - a[axis])
                q = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; q[axis] = lim; out.append(tuple(q))
        pts = out
        if not pts: return []
    return pts

def smooth(pts, n=1600):
    x, y = proj(*np.array(pts).T); p = np.c_[x, y]
    d = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T) ** .6)]
    c = CubicSpline(d, p); q = c(np.linspace(0, d[-1], n * 4))
    s = np.r_[0, np.cumsum(np.hypot(*np.diff(q, axis=0).T))]
    t = np.linspace(0, s[-1], n)
    return np.c_[np.interp(t, s, q[:, 0]), np.interp(t, s, q[:, 1])], s[-1]

def stroke(mask, pts, w):
    d = ImageDraw.Draw(mask)
    w = np.broadcast_to(w, len(pts))
    for (x, y), r in zip(pts, w): d.ellipse([x - r/2, y - r/2, x + r/2, y + r/2], fill=0)

def main(src, out):
    rings = json.load(open(src))
    S = 1
    land = Image.new("L", (W, H), 0); d = ImageDraw.Draw(land)
    for r in rings:
        r = clip(r)
        if len(r) < 3: continue
        r = [(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t) for a, b in zip(r, r[1:] + r[:1]) for t in np.linspace(0, 1, max(2, int(np.hypot(b[0] - a[0], b[1] - a[1]) / .2)), endpoint=False)]
        x, y = proj(*np.array(r).T)
        d.polygon(list(zip(x, y)), fill=255)
    # soften and drop specks: gives the hand-drawn coast
    a = ndi.gaussian_filter((np.array(land) > 127).astype(float), 5) > .5
    lab, n = ndi.label(a); sz = ndi.sum(a, lab, range(n + 1)); a &= sz[lab] > 900
    land = Image.fromarray((a * 255).astype("uint8"))
    route, L = smooth(RIVER + SEA, 2400)
    ri = len(route)
    mouth = np.argmin(np.hypot(*(route - np.array(proj(29.7, 45.15))).T))
    wid = np.full(ri, 74.0); wid[mouth-25:mouth] = np.linspace(74, 110, 25)
    # gorge narrows
    g = np.argmin(np.hypot(*(route - np.array(proj(22.275, 44.58))).T)); idx = np.arange(ri)
    wid -= 14 * np.exp(-((idx - g) / 34.) ** 2)
    bos = np.argmin(np.hypot(*(route - np.array(proj(29.08, 41.14))).T)); dar = np.argmin(np.hypot(*(route - np.array(proj(26.45, 40.2))).T))
    wid += 40 * np.exp(-((idx - dar) / 60.) ** 2)
    wid += 18 * np.exp(-((idx - bos) / 40.) ** 2)
    stroke(land, route, wid)
    for pts, w in ((SAVA, 52), (UPPER, 66), (TISA, 26), (CHILIA, 40), (GEORGE, 34)):
        stroke(land, smooth(pts, 900)[0], w)
    a = ndi.gaussian_filter((np.array(land) > 127).astype(float), 4) > .5
    lab, n = ndi.label(a); sz = ndi.sum(a, lab, range(n + 1)); a &= sz[lab] > 700
    lab, n = ndi.label(~a); sz = ndi.sum(~a, lab, range(n + 1)); a |= (sz[lab] < 5000) & ~a
    Image.fromarray((a * 255).astype("uint8")).save(f"{out}/landmask.png")
    # coast path for the vector overview map
    f = ndi.gaussian_filter(np.pad(a.astype(float), 1), 1.4)
    def paths(level_img, lv, tol):
        s = []
        for c in measure.find_contours(level_img, lv):
            c = measure.approximate_polygon(c, tol)
            if len(c) < 5: continue
            s.append("M" + "L".join(f"{p[1]-1:.0f} {p[0]-1:.0f}" for p in c) + "Z")
        return "".join(s)
    seg = np.r_[0, np.cumsum(np.hypot(*np.diff(route, axis=0).T))]
    def dist(ll): 
        p = np.array(proj(*ll)); return float(seg[np.argmin(np.hypot(*(route - p).T))])
    keep = route[::4]; keep = np.vstack([keep, route[-1]])
    data = {"w": W, "h": H, "length": round(L, 1), "land": paths(f, .5, 1.6),
        "route": [[round(float(x), 1), round(float(y), 1)] for x, y in keep],
        "anchors": {k: round(dist(v), 1) for k, v in ANCHORS.items()},
        "places": {k: [round(float(v)) for v in proj(*ll)] for k, ll in {**PLACES, **AREA}.items()}}
    data["anchors"]["confluence"] = 0.0; data["anchors"]["islands"] = round(float(seg[-1]), 1); data["length"] = data["anchors"]["islands"]
    json.dump(data, open(f"{out}/geometry.json", "w"), separators=(",", ":"))
    print("length", L, data["anchors"], "bytes", len(json.dumps(data)))
    # check that the traced route is entirely on water
    dt = ndi.distance_transform_edt(~a)
    print("min clearance on water", min(dt[int(y), int(x)] for x, y in route if 0 <= x < W and 0 <= y < H))
    im = Image.fromarray((a * 200 + 55).astype("uint8")).convert("RGB"); dr = ImageDraw.Draw(im)
    dr.line([tuple(p) for p in route], fill=(255, 0, 0), width=6)
    for k, v in data["places"].items(): dr.ellipse([v[0]-9, v[1]-9, v[0]+9, v[1]+9], fill=(0, 120, 255)); dr.text((v[0]+12, v[1]-8), k, fill=(255, 200, 0), font_size=26)
    im.resize((W//2, H//2)).save(f"{out}/debug.png")

if __name__ == "__main__": main(*sys.argv[1:3])
