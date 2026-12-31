"""Stroke-based repainting (after Hertzmann 1998): turns a flat render into something brushed."""
import numpy as np, cv2

def orient(gray, sigma):
    gx = cv2.Sobel(gray, cv2.CV_32F, 1, 0, ksize=3); gy = cv2.Sobel(gray, cv2.CV_32F, 0, 1, ksize=3)
    a = cv2.GaussianBlur(gx * gx, (0, 0), sigma); b = cv2.GaussianBlur(gy * gy, (0, 0), sigma); c = cv2.GaussianBlur(gx * gy, (0, 0), sigma)
    return 0.5 * np.arctan2(2 * c, a - b) + np.pi / 2  # along edges

def paint(img, layers=((14, 1.0, 0), (7, .9, 9), (3, .8, 11)), angle=None, seed=1, jitter=7, relief=.5, length=5.0, sigma=6):
    """img: uint8 BGR. layers: (radius, density, threshold). angle: optional stroke direction field in radians."""
    rng = np.random.default_rng(seed); h, w = img.shape[:2]
    canvas = cv2.GaussianBlur(img, (0, 0), layers[0][0]); bump = np.full((h, w), 128, np.uint8)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.float32)
    auto = orient(gray, sigma)
    ang = auto if angle is None else angle
    for r, dens, thr in layers:
        ref = cv2.GaussianBlur(img, (0, 0), max(.6, r * .45))
        step = max(1.0, r / dens)
        ys, xs = np.mgrid[0:h:step, 0:w:step]
        xs = (xs + rng.uniform(-step, step, xs.shape) * .6).ravel(); ys = (ys + rng.uniform(-step, step, ys.shape) * .6).ravel()
        xi = np.clip(xs, 0, w - 1).astype(np.int32); yi = np.clip(ys, 0, h - 1).astype(np.int32)
        if thr:
            d = np.abs(ref.astype(np.int16) - canvas.astype(np.int16)).sum(2).astype(np.float32)
            d = cv2.blur(d, (int(r) | 1, int(r) | 1)); m = d[yi, xi] > thr; xi, yi = xi[m], yi[m]
        o = rng.permutation(len(xi)); xi, yi = xi[o], yi[o]
        col = ref[yi, xi].astype(np.float32) + rng.normal(0, jitter * (.6 + r / 20), (len(xi), 1)) + rng.normal(0, jitter * .35, (len(xi), 3))
        col = np.clip(col, 0, 255).tolist()
        L = r * length * rng.uniform(.5, 1.15, len(xi)) / 2
        a0 = ang[yi, xi] + rng.normal(0, .16, len(xi))
        dx, dy = np.cos(a0) * L, np.sin(a0) * L
        k = rng.normal(0, .14, len(xi)) * L
        p = np.stack([np.c_[xi - dx, yi - dy], np.c_[xi - dy / np.maximum(L, 1e-3) * k, yi + dx / np.maximum(L, 1e-3) * k], np.c_[xi + dx, yi + dy]], 1)
        p = np.round(p * 8).astype(np.int32)
        t = max(1, int(round(r * 1.1))); g = rng.integers(70, 190, len(xi)).tolist()
        for i in range(len(xi)):
            cv2.polylines(canvas, [p[i]], False, col[i], t, cv2.LINE_AA, 3)
            cv2.polylines(bump, [p[i]], False, g[i], t, cv2.LINE_AA, 3)
    if relief:
        b = cv2.GaussianBlur(bump, (0, 0), .8).astype(np.float32)
        e = cv2.filter2D(b, -1, np.array([[1, 1, 0], [1, 0, -1], [0, -1, -1]], np.float32)) / 6
        canvas = np.clip(canvas.astype(np.float32) + (e * relief)[..., None], 0, 255).astype(np.uint8)
    return canvas
