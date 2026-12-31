// Draws the original landmark sprites (vector) and rasterises them with Chromium.
// usage: node tools/art/draw.mjs work_dir
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";

const out = path.join(process.argv[2], "sprites");
await mkdir(out, { recursive: true });

let seed = 7;
const rnd = (a = 0, b = 1) => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return a + (seed / 4294967296) * (b - a);
};
const f = (n) => Math.round(n * 10) / 10;
const poly = (pts, fill, o = 1) =>
  `<polygon points="${pts.map(([x, y]) => `${f(x)},${f(y)}`).join(" ")}" fill="${fill}" opacity="${o}"/>`;
const rect = (x, y, w, h, fill, o = 1, rx = 0) =>
  `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fill}" opacity="${o}" rx="${rx}"/>`;
const mix = (a, b, t) => {
  const p = (s) => [1, 3, 5].map((i) => Number.parseInt(s.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return `#${x
    .map((v, i) =>
      Math.round(v + (y[i] - v) * t)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
};
const STONE = { l: "#ecd9b2", m: "#d9bd8c", d: "#a98660", w: "#4c3a30" };
const ROOF = { l: "#c0694a", d: "#8b412f" };

function stones(x, y, w, h, n, c) {
  let s = "";
  for (let i = 0; i < n; i++)
    s += rect(
      x + rnd(0, w - 8),
      y + rnd(0, h - 5),
      rnd(6, 15),
      rnd(3, 6),
      rnd() > 0.5 ? c.d : "#fff3d6",
      rnd(0.1, 0.3),
    );
  return s;
}
function tower(x, y, w, h, { roof = 0.62, c = STONE, crenel = false, win = 3 } = {}) {
  const k = w * 0.62;
  let s = rect(x, y - h, k, h, c.l) + rect(x + k, y - h, w - k, h, c.d);
  s +=
    stones(x, y - h, k, h, Math.round((w * h) / 220), c) +
    stones(x + k, y - h, w - k, h, Math.round((w * h) / 700), { d: "#7d5f45" });
  s +=
    rect(x - 3, y - h - 7, k + 3, 9, c.l) +
    rect(x + k, y - h - 7, w - k + 3, 9, mix(c.d, "#000000", 0.12));
  for (let i = 0; i < win; i++) {
    const yy = y - h + 16 + (i * (h - 24)) / win;
    s += rect(x + k * rnd(0.25, 0.62), yy, w * 0.09, w * 0.17, c.w, 0.85, 1);
    if (i % 2 === 0) s += rect(x + k + (w - k) * 0.45, yy + 4, w * 0.07, w * 0.16, "#2e241f", 0.8);
  }
  if (roof) {
    const r = w * roof;
    s += poly(
      [
        [x - 7, y - h - 6],
        [x + k * 0.98, y - h - 6 - r],
        [x + k + 2, y - h - 6],
      ],
      ROOF.l,
    );
    s += poly(
      [
        [x + k + 2, y - h - 6],
        [x + k * 0.98, y - h - 6 - r],
        [x + w + 7, y - h - 6],
      ],
      ROOF.d,
    );
    for (let i = 1; i < 5; i++)
      s += `<path d="M${f(x - 7 + ((k + 7) * i) / 5)} ${f(y - h - 6)}L${f(x + k * 0.98)} ${f(y - h - 6 - r)}" stroke="#8b412f" stroke-width="1" opacity=".35"/>`;
  } else if (crenel)
    for (let i = 0; i < 5; i++)
      s += rect(x - 3 + (i * (w + 6)) / 5, y - h - 17, (w + 6) / 9, 11, i < 3 ? c.l : c.d);
  return s;
}
function wall(x1, y1, x2, y2, h, { c = STONE, shade = 0 } = {}) {
  const col = mix(c.m, c.d, shade);
  let s = poly(
    [
      [x1, y1],
      [x2, y2],
      [x2, y2 - h],
      [x1, y1 - h],
    ],
    col,
  );
  const n = Math.max(3, Math.round(Math.abs(x2 - x1) / 15));
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const t2 = (i + 0.55) / n;
    s += poly(
      [
        [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t - h + 1],
        [x1 + (x2 - x1) * t2, y1 + (y2 - y1) * t2 - h + 1],
        [x1 + (x2 - x1) * t2, y1 + (y2 - y1) * t2 - h - 8],
        [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t - h - 8],
      ],
      col,
    );
  }
  const area = Math.abs(x2 - x1) * h;
  for (let i = 0; i < area / 260; i++) {
    const t = rnd();
    s += rect(
      x1 + (x2 - x1) * t,
      y1 + (y2 - y1) * t - rnd(4, h - 3),
      rnd(6, 15),
      rnd(3, 5),
      rnd() > 0.45 ? "#8c6c4c" : "#fbeccb",
      rnd(0.12, 0.36),
    );
  }
  return s;
}
function tree(x, y, r, [d, m, l] = ["#2f4f38", "#567a45", "#93a95a"]) {
  let s = "";
  for (let i = 0; i < 9; i++)
    s += `<circle cx="${f(x + rnd(-r, r) * 0.75)}" cy="${f(y - r * 0.55 + rnd(-r, r) * 0.4)}" r="${f(r * rnd(0.38, 0.6))}" fill="${d}"/>`;
  for (let i = 0; i < 9; i++)
    s += `<circle cx="${f(x - r * 0.12 + rnd(-r, r) * 0.6)}" cy="${f(y - r * 0.75 + rnd(-r, r) * 0.4)}" r="${f(r * rnd(0.2, 0.36))}" fill="${m}"/>`;
  for (let i = 0; i < 10; i++)
    s += `<circle cx="${f(x - r * 0.3 + rnd(-r, r) * 0.45)}" cy="${f(y - r * 1.0 + rnd(-r, r) * 0.3)}" r="${f(r * rnd(0.08, 0.2))}" fill="${l}"/>`;
  return s;
}
function cypress(x, y, h) {
  const w = h * 0.16;
  return `<path d="M${f(x)} ${f(y - h)}C${f(x + w)} ${f(y - h * 0.5)} ${f(x + w)} ${f(y - h * 0.1)} ${f(x)} ${f(y)}C${f(x - w)} ${f(y - h * 0.1)} ${f(x - w)} ${f(y - h * 0.5)} ${f(x)} ${f(y - h)}" fill="#294b39"/><path d="M${f(x - 1)} ${f(y - h * 0.94)}C${f(x - w * 0.9)} ${f(y - h * 0.5)} ${f(x - w * 0.9)} ${f(y - h * 0.15)} ${f(x - w * 0.2)} ${f(y - 4)}Z" fill="#5e7f49"/>`;
}
function house(
  x,
  y,
  w,
  h,
  {
    wallC = "#f4ead2",
    roof = ROOF,
    rh = 0.42,
    rows = 2,
    cols = 3,
    win = "#49606a",
    hip = true,
  } = {},
) {
  const k = w * 0.68;
  const sh = mix(wallC, "#5c5360", 0.36);
  let s = rect(x, y - h, k, h, wallC) + rect(x + k, y - h, w - k, h, sh);
  const r = w * rh;
  const inset = hip ? w * 0.2 : 0;
  s += poly(
    [
      [x - 5, y - h + 2],
      [x + inset, y - h - r],
      [x + w - inset * 1.1, y - h - r],
      [x + k + 2, y - h + 2],
    ],
    roof.l,
  );
  s += poly(
    [
      [x + k + 2, y - h + 2],
      [x + w - inset * 1.1, y - h - r],
      [x + w + 5, y - h + 2],
    ],
    roof.d,
  );
  for (let a = 0; a < rows; a++)
    for (let b = 0; b < cols; b++) {
      const ww = (k / cols) * 0.36;
      const wx = x + ((b + 0.5) * k) / cols - ww / 2;
      const wy = y - h + (h * (a + 0.28)) / rows;
      s +=
        rect(wx, wy, ww, Math.min((h / rows) * 0.5, ww * 1.7), win) +
        rect(wx - 1, wy - 2, ww + 2, 2, "#ffffff", 0.6);
    }
  s += rect(x + k + (w - k) * 0.35, y - h * 0.62, (w - k) * 0.3, h * 0.26, "#2f3c47", 0.8);
  if (rnd() > 0.4) s += rect(x + w * 0.52, y - h - r * 1.12, w * 0.07, r * 0.6, "#a3573f");
  return s;
}
function facade(x, y, w, h, col, { floors = 3, bays = 4, top = "ped", awning } = {}) {
  const lt = mix(col, "#ffffff", 0.45);
  const dk = mix(col, "#3a3440", 0.38);
  let s = rect(x, y - h, w, h, col) + rect(x + w - w * 0.07, y - h, w * 0.07, h, dk, 0.5);
  const fh = h / floors;
  for (let a = 0; a < floors; a++) {
    const yy = y - h + a * fh;
    s += rect(x - 3, yy, w + 6, 5, lt) + rect(x - 3, yy + 5, w + 6, 2, dk, 0.5);
    for (let b = 0; b < bays; b++) {
      const bw = w / bays;
      const ww = bw * 0.42;
      const wx = x + b * bw + (bw - ww) / 2;
      const wh = fh * (a === floors - 1 ? 0.66 : 0.58);
      const wy = yy + fh * 0.24;
      s += rect(wx - 3, wy - 3, ww + 6, wh + 5, lt);
      s += `<path d="M${f(wx)} ${f(wy + wh)}V${f(wy + ww / 2)}A${f(ww / 2)} ${f(ww / 2)} 0 0 1 ${f(wx + ww)} ${f(wy + ww / 2)}V${f(wy + wh)}Z" fill="${a === floors - 1 && b % 2 ? "#e9b96a" : "#4b616b"}"/>`;
      if (a === 1)
        s += rect(wx - 6, wy + wh, ww + 12, 4, dk) + rect(wx - 6, wy + wh - 9, ww + 12, 2, dk, 0.7);
      if (b < bays - 1) s += rect(x + (b + 1) * bw - 2, yy + 8, 4, fh - 8, lt, 0.7);
    }
  }
  if (top === "ped")
    s +=
      rect(x - 6, y - h - 9, w + 12, 10, lt) +
      poly(
        [
          [x + w * 0.2, y - h - 8],
          [x + w * 0.5, y - h - 8 - w * 0.17],
          [x + w * 0.8, y - h - 8],
        ],
        lt,
      ) +
      poly(
        [
          [x + w * 0.28, y - h - 10],
          [x + w * 0.5, y - h - 6 - w * 0.14],
          [x + w * 0.72, y - h - 10],
        ],
        dk,
        0.55,
      );
  if (top === "mansard")
    s +=
      poly(
        [
          [x - 4, y - h],
          [x + w * 0.08, y - h - h * 0.24],
          [x + w * 0.92, y - h - h * 0.24],
          [x + w + 4, y - h],
        ],
        "#5a6670",
      ) + rect(x + w * 0.06, y - h - h * 0.25, w * 0.88, 5, "#3e4a55");
  if (top === "dome")
    s += `${rect(x + w * 0.3, y - h - 20, w * 0.4, 22, lt)}<path d="M${f(x + w * 0.28)} ${f(y - h - 20)}C${f(x + w * 0.3)} ${f(y - h - 80)} ${f(x + w * 0.7)} ${f(y - h - 80)} ${f(x + w * 0.72)} ${f(y - h - 20)}Z" fill="#5d7f86"/><path d="M${f(x + w * 0.31)} ${f(y - h - 21)}C${f(x + w * 0.34)} ${f(y - h - 70)} ${f(x + w * 0.45)} ${f(y - h - 74)} ${f(x + w * 0.5)} ${f(y - h - 66)}L${f(x + w * 0.47)} ${f(y - h - 21)}Z" fill="#97b5b4"/>${rect(x + w * 0.49, y - h - 92, w * 0.02, 28, "#c6a15d")}`;
  if (awning)
    for (let b = 0; b < bays; b++)
      s += poly(
        [
          [x + (b * w) / bays + 5, y - fh * 0.62],
          [x + ((b + 1) * w) / bays - 5, y - fh * 0.62],
          [x + ((b + 1) * w) / bays + 1, y - fh * 0.42],
          [x + (b * w) / bays - 1, y - fh * 0.42],
        ],
        b % 2 ? "#f6ecd6" : awning,
      );
  return s;
}
function mosque(
  cx,
  y,
  r,
  {
    minarets = [-1.9, 1.9],
    mh = 3.4,
    c = { l: "#e8d9ba", d: "#9c8a78" },
    dome = { l: "#a9bfc0", d: "#54707c" },
  } = {},
) {
  const dm = (x, yy, rr) =>
    `<path d="M${f(x - rr)} ${f(yy)}A${f(rr)} ${f(rr * 0.92)} 0 0 1 ${f(x + rr)} ${f(yy)}Z" fill="${dome.d}"/><path d="M${f(x - rr)} ${f(yy)}A${f(rr)} ${f(rr * 0.92)} 0 0 1 ${f(x + rr * 0.1)} ${f(yy - rr * 0.915)}Q${f(x + rr * 0.05)} ${f(yy - rr * 0.4)} ${f(x + rr * 0.12)} ${f(yy)}Z" fill="${dome.l}"/>`;
  let s = "";
  const min = (x, h, w) => {
    s += rect(x - w / 2, y - h, w * 0.6, h, c.l) + rect(x + w * 0.1, y - h, w * 0.4, h, c.d);
    for (const t of [0.62, 0.8])
      s +=
        rect(x - w * 0.9, y - h * t, w * 1.8, w * 0.42, c.l) +
        rect(x + w * 0.1, y - h * t, w * 0.8, w * 0.42, c.d);
    s +=
      poly(
        [
          [x - w * 0.62, y - h],
          [x, y - h - w * 4.2],
          [x + w * 0.62, y - h],
        ],
        "#4b6470",
      ) + rect(x - 0.7, y - h - w * 5.2, 1.4, w * 1.2, "#c6a15d");
  };
  for (const m of minarets) min(cx + m * r, r * mh, r * 0.17);
  s +=
    rect(cx - r * 1.62, y - r * 0.9, r * 2.1, r * 0.9, c.l) +
    rect(cx + r * 0.46, y - r * 0.9, r * 1.16, r * 0.9, c.d);
  s += dm(cx - r * 1.2, y - r * 0.88, r * 0.42) + dm(cx + r * 1.2, y - r * 0.88, r * 0.42);
  s +=
    rect(cx - r * 1.05, y - r * 1.22, r * 1.25, r * 0.4, c.l) +
    rect(cx + r * 0.2, y - r * 1.22, r * 0.85, r * 0.4, c.d);
  s += dm(cx - r * 0.55, y - r * 1.2, r * 0.6) + dm(cx + r * 0.55, y - r * 1.2, r * 0.6);
  s +=
    rect(cx - r * 0.8, y - r * 1.62, r * 0.95, r * 0.26, c.l) +
    rect(cx + r * 0.15, y - r * 1.62, r * 0.65, r * 0.26, c.d);
  s += dm(cx, y - r * 1.6, r * 0.82) + rect(cx - 1, y - r * 2.62, 2, r * 0.32, "#c6a15d");
  for (let i = 0; i < 9; i++)
    s += rect(
      cx - r * 1.45 + i * r * 0.33,
      y - r * 0.6,
      r * 0.12,
      r * 0.32,
      "#55606a",
      0.75,
      r * 0.06,
    );
  return s;
}
// limestone faces: angular planes, light from the left
function cliff(
  pts,
  base,
  seedShift,
  { lit = "#ead6b4", mid = "#b7a48c", dark = "#5d6d72", n = 120, veg = 26 } = {},
) {
  seed = 1000 + seedShift;
  const id = `c${seedShift}`;
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const [x0, x1, y0] = [Math.min(...xs), Math.max(...xs), Math.min(...ys)];
  let s = `<clipPath id="${id}"><polygon points="${pts.map((p) => p.map(f).join(",")).join(" ")}"/></clipPath><g clip-path="url(#${id})">${rect(x0, y0, x1 - x0, base - y0, mid)}`;
  for (let i = 0; i < n; i++) {
    const x = rnd(x0, x1);
    const y = rnd(y0, base);
    const w = rnd(14, 52);
    const h = rnd(40, 150);
    s += poly(
      [
        [x, y],
        [x + w * 0.5, y - h * 0.3],
        [x + w * 0.62, y + h * 0.5],
        [x + w * 0.1, y + h * 0.8],
      ],
      lit,
      rnd(0.35, 0.85),
    );
    s += poly(
      [
        [x + w * 0.5, y - h * 0.3],
        [x + w, y + h * 0.1],
        [x + w * 0.9, y + h * 0.8],
        [x + w * 0.62, y + h * 0.5],
      ],
      dark,
      rnd(0.35, 0.8),
    );
  }
  s += "</g>";
  for (let i = 0; i < veg; i++) {
    const p = pts[1 + Math.floor(rnd(0, pts.length - 3))];
    s += tree(p[0] + rnd(-30, 30), p[1] + rnd(4, 26), rnd(9, 19), [
      "#29473c",
      "#4f7148",
      "#8fa45c",
    ]);
  }
  return s;
}

const S = {};
const art = (name, w, h, body) => {
  S[name] = { w, h, body };
};

// Kalemegdan above the confluence, with the city behind
seed = 11;
{
  let b = "";
  const mist = ["#c3bda9", "#b0b2a8", "#a5aaa6"];
  for (let i = 0; i < 46; i++) {
    const x = 300 + i * 17 + rnd(-6, 6);
    const h = rnd(26, 74) + (x > 640 ? 22 : 0);
    b +=
      rect(x, 330 - h, rnd(14, 26), h + 60, mist[i % 3]) +
      (i % 2 ? rect(x + 4, 336 - h, 3, 5, "#7f8c90") + rect(x + 11, 346 - h, 3, 5, "#7f8c90") : "");
  }
  // Saint Sava, the cathedral spire, a tower block: recognisable outlines only
  b += rect(772, 232, 84, 90, "#e9e3d2") + rect(828, 232, 28, 90, "#aeb0ab");
  b += `<path d="M766 234C768 176 862 176 864 234Z" fill="#5d8a86"/><path d="M770 233C776 184 806 180 816 186L812 233Z" fill="#a3c2b6"/>`;
  for (const [x, y, r] of [
    [770, 252, 13],
    [860, 252, 13],
  ])
    b += `<circle cx="${x}" cy="${y}" r="${r}" fill="#5d8a86"/><circle cx="${x - 4}" cy="${y - 3}" r="${r * 0.55}" fill="#a3c2b6"/>${rect(x - r, y, r * 2, 60, "#d8d4c5")}`;
  b += rect(814, 156, 3, 28, "#c6a15d") + rect(808, 163, 15, 3, "#c6a15d");
  b +=
    rect(628, 214, 26, 110, "#d9cdb1") +
    poly(
      [
        [624, 216],
        [641, 186],
        [658, 216],
      ],
      "#4e6d72",
    ) +
    rect(636, 160, 9, 28, "#4e6d72") +
    poly(
      [
        [634, 162],
        [640.5, 134],
        [647, 162],
      ],
      "#c6a15d",
    );
  // plateau
  b += `<path d="M20 470C60 420 96 384 150 356C260 316 420 318 560 322C700 326 860 336 1010 352L1180 420L1200 470Z" fill="#5d7b4b"/><path d="M20 470C90 440 200 432 420 438C700 440 980 436 1200 470Z" fill="#3f6044"/>`;
  for (let i = 0; i < 60; i++) b += tree(rnd(520, 1160), rnd(352, 404), rnd(12, 24));
  b +=
    wall(120, 400, 210, 372, 40) +
    wall(210, 372, 520, 360, 44) +
    wall(520, 360, 640, 372, 36, { shade: 0.3 });
  b +=
    tower(196, 382, 44, 74, { roof: 0, crenel: true, win: 2 }) +
    tower(330, 366, 50, 96, { roof: 0.7 }) +
    tower(470, 366, 46, 78, { roof: 0, crenel: true, win: 2 });
  // clock tower with cap
  b += `${
    tower(396, 362, 34, 118, { roof: 0, win: 2 }) +
    poly(
      [
        [392, 238],
        [413, 206],
        [434, 238],
      ],
      "#5a7f80",
    )
  }<circle cx="407" cy="262" r="8" fill="#f8f5eb"/><path d="M407 262v-6M407 262h4" stroke="#2e241f" stroke-width="1.6"/>`;
  // the Victor column
  b += `${rect(266, 252, 11, 110, "#efe6d0") + rect(277, 252, 5, 110, "#a99c86") + rect(261, 246, 26, 8, "#efe6d0")}<path d="M271 246c-4-10-3-20 0-25 4 4 5 16 3 25z" fill="#4b6b62"/>`;
  b += wall(60, 446, 330, 440, 34, { shade: 0.15 }) + wall(330, 440, 700, 446, 30, { shade: 0.35 });
  b += tower(46, 458, 62, 92, { roof: 0.5 });
  for (let i = 0; i < 48; i++)
    b += tree(rnd(110, 1180), rnd(446, 476), rnd(11, 24), ["#2b4937", "#4e7143", "#8ea45a"]);
  art("belgrade", 1220, 490, b);
}

// Golubac, small version for the chart only
seed = 23;
{
  let b = `<path d="M10 440C60 430 60 330 130 300C170 230 240 210 300 150C360 110 440 120 480 170C560 200 580 300 640 330C690 380 720 430 760 442Z" fill="#6d7f58"/>`;
  b += cliff(
    [
      [250, 442],
      [262, 250],
      [330, 140],
      [430, 120],
      [500, 190],
      [560, 330],
      [600, 442],
    ],
    442,
    31,
    { n: 60, veg: 10 },
  );
  for (let i = 0; i < 46; i++) b += tree(rnd(60, 720), rnd(330, 432), rnd(13, 26));
  b +=
    wall(120, 440, 330, 420, 48) +
    wall(330, 420, 420, 330, 40) +
    wall(420, 330, 470, 220, 36, { shade: 0.3 }) +
    wall(420, 410, 640, 440, 44, { shade: 0.3 });
  b +=
    tower(400, 150, 66, 96) +
    tower(280, 232, 60, 90) +
    tower(290, 356, 62, 104) +
    tower(500, 330, 66, 96) +
    tower(96, 446, 76, 118) +
    tower(420, 446, 58, 96) +
    tower(620, 448, 70, 112);
  art("golubac", 780, 460, b);
}

// Gorge walls, one for each bank
art(
  "cliffL",
  560,
  620,
  cliff(
    [
      [0, 610],
      [0, 120],
      [70, 60],
      [150, 40],
      [230, 96],
      [300, 120],
      [352, 230],
      [410, 290],
      [452, 420],
      [520, 520],
      [548, 610],
    ],
    610,
    51,
    { n: 190, veg: 40 },
  ),
);
art(
  "cliffR",
  560,
  620,
  cliff(
    [
      [12, 610],
      [40, 500],
      [110, 420],
      [140, 300],
      [200, 210],
      [262, 170],
      [320, 80],
      [410, 30],
      [500, 60],
      [560, 110],
      [560, 610],
    ],
    610,
    77,
    { n: 190, veg: 40, lit: "#d9c6a8", dark: "#4b6068" },
  ),
);

// Free-standing crags for the chart
for (const [i, sh] of [201, 223].entries()) {
  const up = i
    ? [
        [0, 300],
        [40, 236],
        [86, 190],
        [120, 112],
        [168, 70],
        [214, 96],
        [246, 44],
        [296, 22],
        [330, 74],
        [372, 130],
        [404, 206],
        [452, 250],
        [480, 300],
      ]
    : [
        [0, 300],
        [30, 250],
        [70, 170],
        [112, 128],
        [146, 60],
        [196, 30],
        [232, 78],
        [268, 110],
        [312, 84],
        [350, 140],
        [388, 220],
        [440, 262],
        [470, 300],
      ];
  let b = cliff(up, 300, sh, { n: 120, veg: 16 });
  for (let k = 0; k < 34; k++)
    b += tree(rnd(8, 470), rnd(286, 312), rnd(12, 24), ["#355241", "#5d7c4d", "#94a963"]);
  art(`crag${i}`, 482, 316, b);
}

// Ruse quayside
seed = 41;
{
  let b = "";
  for (let i = 0; i < 12; i++)
    b += house(30 + i * 104, 330 - rnd(0, 36), rnd(80, 110), rnd(120, 170), {
      wallC: ["#d9cdb6", "#cfc6b4", "#d6c2a4"][i % 3],
      cols: 3,
      rows: 3,
    });
  b += facade(60, 440, 180, 214, "#e7c58f", { floors: 3, bays: 4, top: "mansard" });
  b += facade(244, 440, 208, 246, "#f1e3c5", { floors: 3, bays: 5, top: "dome" });
  b += facade(458, 440, 150, 196, "#c98f72", { floors: 3, bays: 3, awning: "#087b79" });
  b += facade(612, 440, 252, 262, "#f0d9ac", { floors: 3, bays: 6, top: "ped" });
  b += facade(868, 440, 150, 204, "#9fb3a7", {
    floors: 3,
    bays: 3,
    top: "mansard",
    awning: "#a4553a",
  });
  b += facade(1022, 440, 190, 226, "#ecdcc0", { floors: 3, bays: 4, top: "ped" });
  for (let i = 0; i < 13; i++)
    b +=
      rect(100 + i * 90, 408, 5, 34, "#5c4a3c") +
      tree(102 + i * 90, 416, rnd(20, 32), ["#3d5f3f", "#6b8b4b", "#aebb68"]);
  b +=
    rect(0, 440, 1270, 60, "#cdb893") +
    rect(0, 440, 1270, 7, "#f0e2c2") +
    rect(0, 470, 1270, 3, "#8b7458", 0.6);
  for (let i = 0; i < 60; i++)
    b += rect(
      rnd(0, 1250),
      rnd(450, 492),
      rnd(16, 34),
      rnd(5, 9),
      rnd() > 0.5 ? "#a58c69" : "#e9d9b6",
      0.5,
    );
  for (let i = 0; i < 9; i++)
    b += rect(60 + i * 140, 428, 5, 14, "#26323c") + rect(56 + i * 140, 426, 13, 4, "#26323c");
  art("ruse", 1270, 500, b);
}

// Nessebar on its peninsula
seed = 61;
{
  let b = `<path d="M0 330C60 300 130 286 220 280C420 268 700 262 860 288C930 300 980 316 1010 332Z" fill="#8a8a64"/>`;
  const hs = [];
  for (let r = 0; r < 5; r++)
    for (let i = 0; i < 15 - r * 2; i++)
      hs.push([150 + r * 44 + i * 50 + rnd(-12, 12), 306 - (4 - r) * 0 - r * 22 + rnd(-5, 5), r]);
  hs.sort((a, c) => a[1] - c[1]);
  for (const [x, y] of hs) {
    // timber upper floor over a stone ground floor
    const w = rnd(44, 62);
    const wood = ["#8c6a4e", "#a07c5a", "#7a5a44"][Math.floor(rnd(0, 3))];
    b += house(x, y, w, rnd(34, 46), {
      wallC: rnd() > 0.45 ? "#efe3c8" : "#dcc7a0",
      rows: 1,
      cols: 2,
      rh: 0.3,
    });
    b +=
      rect(x - 4, y - 38, w * 0.7, 15, wood) +
      rect(x + 4, y - 35, 6, 8, "#33424c") +
      rect(x + 17, y - 35, 6, 8, "#33424c");
  }
  // striped medieval church
  for (let i = 0; i < 9; i++)
    b +=
      rect(470, 214 + i * 8, 92, 8, i % 2 ? "#b5634a" : "#ecdcba") +
      rect(530, 214 + i * 8, 32, 8, "#5c3a35", 0.35);
  b += `${rect(488, 182, 48, 34, "#d8b68c") + rect(518, 182, 18, 34, "#7c5a48")}<path d="M482 184C486 150 538 150 542 184Z" fill="#a4553a"/><path d="M485 183C490 160 506 154 514 158L510 183Z" fill="#cf8060"/>`;
  for (let i = 0; i < 5; i++) b += rect(478 + i * 11, 244, 6, 24, "#4b3831", 0.8, 3);
  for (let i = 0; i < 22; i++)
    b += tree(rnd(160, 880), rnd(286, 318), rnd(8, 15), ["#36553d", "#5f7f4b", "#9caf62"]);
  b += cliff(
    [
      [60, 356],
      [70, 318],
      [160, 306],
      [420, 302],
      [700, 304],
      [880, 312],
      [960, 330],
      [984, 356],
    ],
    356,
    91,
    { n: 90, veg: 0, lit: "#ecd8b0", mid: "#c2a67f", dark: "#7a6a5c" },
  );
  // the narrow causeway to the mainland
  b += `<path d="M0 352L90 338L110 352Z" fill="#c9b389"/>`;
  // windmill at the neck
  b += `${
    poly(
      [
        [92, 330],
        [98, 286],
        [122, 286],
        [128, 330],
      ],
      "#8a6a4e",
    ) +
    poly(
      [
        [94, 288],
        [110, 266],
        [126, 288],
      ],
      "#5b4437",
    )
  }<path d="M110 282L84 256M110 282L138 258M110 282L88 310M110 282L136 308" stroke="#e9dcc0" stroke-width="4"/>`;
  art("nessebar", 1010, 360, b);
}

// Istanbul: two shores
seed = 83;
{
  let b = `<path d="M0 420C80 360 220 330 420 318C640 306 860 330 1050 392L1090 420Z" fill="#6f7f6a"/>`;
  const slope = (x) => 414 - 92 * Math.exp(-(((x - 440) / 380) ** 2));
  const rows = [];
  for (let r = 0; r < 5; r++)
    for (let i = 0; i < 26; i++) rows.push([20 + i * 40 + rnd(-12, 12), r]);
  b += mosque(330, 318, 54, { mh: 3.5, minarets: [-2, -1.62, 1.62, 2] });
  b += mosque(620, 322, 46, { mh: 3.2, minarets: [-1.9, 1.9], c: { l: "#e3b691", d: "#8f6455" } });
  for (const [x, r] of rows.sort((a, c) => a[1] - c[1])) {
    const y = slope(x) + 8 + r * 16 - (r === 0 ? 0 : 0);
    if (y > 420) continue;
    b += house(x, y, rnd(34, 48), rnd(24, 44), {
      wallC: ["#ecdcc0", "#e2c49c", "#d9b7a0", "#f3ead8", "#c9c2b4"][Math.floor(rnd(0, 5))],
      rows: 2,
      cols: 2,
      rh: 0.26,
      win: "#5b6c74",
    });
  }
  for (let i = 0; i < 34; i++)
    b += tree(rnd(40, 1040), rnd(350, 416), rnd(8, 16), ["#31503d", "#567748", "#90a55c"]);
  for (const x of [170, 188, 470, 488, 760, 780]) b += cypress(x, slope(x) + 26, rnd(48, 66));
  b += mosque(880, 408, 30, { mh: 3.3, minarets: [1.9] });
  b += rect(0, 412, 1090, 14, "#cbb793");
  art("istanbulWest", 1090, 426, b);
}
seed = 97;
{
  let b = `<path d="M0 380C120 330 320 290 560 280C780 280 900 310 1000 380Z" fill="#66785f"/>`;
  const rows = [];
  for (let r = 0; r < 5; r++)
    for (let i = 0; i < 24; i++) rows.push([20 + i * 40 + rnd(-12, 12), r]);
  const slope = (x) => 378 - 84 * Math.exp(-(((x - 600) / 380) ** 2));
  // Galata-like round tower with conical cap
  b +=
    rect(560, 118, 38, 180, "#e6d2ad") +
    rect(598, 118, 28, 180, "#a08567") +
    rect(552, 128, 82, 12, "#e6d2ad") +
    rect(598, 128, 36, 12, "#8d7358") +
    poly(
      [
        [554, 120],
        [593, 34],
        [598, 120],
      ],
      "#6b8791",
    ) +
    poly(
      [
        [598, 120],
        [593, 34],
        [632, 120],
      ],
      "#435c69",
    );
  for (let i = 0; i < 5; i++)
    b +=
      rect(566 + i * 12, 146, 6, 13, "#4a3a31", 0.8, 3) +
      rect(566 + (i % 3) * 12, 176 + i * 20, 5, 9, "#4a3a31", 0.6);
  for (const [x, r] of rows.sort((a, c) => a[1] - c[1])) {
    const y = slope(x) + 6 + r * 16;
    if (y > 380) continue;
    b += house(x, y, rnd(32, 46), rnd(30, 54), {
      wallC: ["#efe0c4", "#e4c8a2", "#d2a98f", "#f3ead8", "#bdbdb2"][Math.floor(rnd(0, 5))],
      rows: 3,
      cols: 2,
      rh: 0.2,
      win: "#5b6c74",
    });
  }
  for (let i = 0; i < 26; i++)
    b += tree(rnd(40, 960), rnd(320, 378), rnd(8, 16), ["#31503d", "#567748", "#90a55c"]);
  b += mosque(180, 372, 30, { mh: 3.1, minarets: [-1.8] });
  b += rect(0, 372, 1000, 12, "#cbb793");
  art("istanbulEast", 1000, 386, b);
}
// Bosphorus ferry: drawn as a local boat, never confused with the catamaran
{
  let b = `<path d="M10 104L40 144H350L392 98Z" fill="#26323c"/><path d="M8 104L392 98L388 92L6 94Z" fill="#f4ead2"/>`;
  b +=
    rect(40, 62, 300, 34, "#fbf6e8") +
    rect(56, 36, 236, 26, "#fbf6e8") +
    rect(270, 14, 44, 24, "#fbf6e8");
  for (let i = 0; i < 17; i++) b += rect(50 + i * 17, 70, 10, 13, "#46606b");
  for (let i = 0; i < 13; i++) b += rect(64 + i * 17, 42, 10, 11, "#46606b");
  b +=
    rect(276, 19, 32, 9, "#46606b") +
    rect(48, 58, 290, 4, "#c9b68f") +
    rect(56, 32, 240, 4, "#c9b68f");
  b +=
    poly(
      [
        [150, 34],
        [156, -4],
        [184, -4],
        [190, 34],
      ],
      "#c6a15d",
    ) + rect(155, -4, 30, 9, "#26323c");
  art("ferry", 400, 150, `<g transform="translate(0 6)">${b}</g>`);
}
// Headland with lighthouse
seed = 113;
{
  let b = cliff(
    [
      [0, 330],
      [10, 250],
      [90, 214],
      [210, 196],
      [330, 210],
      [430, 252],
      [520, 300],
      [560, 330],
    ],
    330,
    131,
    { n: 110, veg: 0, lit: "#ecd8b4", mid: "#bea685", dark: "#766d66" },
  );
  b += `<path d="M10 252C90 206 210 188 330 206C400 224 450 254 500 288C380 262 160 250 10 262Z" fill="#8a9463"/>`;
  b +=
    rect(236, 74, 26, 132, "#fbf6e8") +
    rect(262, 74, 16, 132, "#b8b2a6") +
    rect(228, 64, 58, 10, "#26323c") +
    rect(240, 40, 34, 24, "#e9c987") +
    rect(262, 40, 12, 24, "#b98c4b") +
    poly(
      [
        [234, 42],
        [257, 20],
        [280, 42],
      ],
      "#a4553a",
    );
  b += house(296, 212, 74, 34, { rows: 1, cols: 3 });
  for (let i = 0; i < 20; i++)
    b += tree(rnd(40, 440), rnd(214, 262), rnd(8, 17), ["#3c5a3e", "#6a864c", "#a8b468"]);
  for (const x of [130, 148, 392]) b += cypress(x, 226, rnd(48, 64));
  art("lighthouse", 570, 334, b);
}
// Greek harbourless village
seed = 131;
{
  let b = `<path d="M0 340C60 270 180 210 330 200C470 196 600 260 680 340Z" fill="#9a9a66"/>`;
  b += cliff(
    [
      [0, 346],
      [20, 316],
      [180, 296],
      [420, 296],
      [620, 314],
      [690, 346],
    ],
    346,
    151,
    { n: 70, veg: 0, lit: "#f0dfbd", mid: "#cdb794", dark: "#8a7c6e" },
  );
  const w = [
    [250, 226, 80, 46],
    [360, 236, 88, 50],
    [180, 262, 84, 48],
    [290, 276, 96, 56],
    [420, 280, 90, 52],
    [520, 300, 78, 44],
    [110, 300, 82, 46],
  ];
  for (const [x, y, ww, h] of w)
    b += house(x, y, ww, h, {
      wallC: "#fdf9ee",
      roof: { l: "#cf7a55", d: "#9a4d36" },
      rows: 1,
      cols: 3,
      win: "#2f7fa6",
      rh: 0.24,
    });
  for (let i = 0; i < 26; i++)
    b += tree(rnd(60, 640), rnd(230, 320), rnd(10, 20), ["#46603f", "#7d9358", "#b7c07c"]);
  for (const x of [168, 352, 372, 508]) b += cypress(x, 262 + rnd(0, 20), rnd(56, 78));
  art("village", 690, 350, b);
}
// Reeds and birds
seed = 151;
{
  let b = "";
  for (let i = 0; i < 520; i++) {
    const x = rnd(0, 1200);
    const env = Math.sin((Math.PI * x) / 1200) ** 0.55;
    const h = rnd(150, 420) * (0.78 + 0.22 * Math.sin(x / 130)) * (0.12 + 0.88 * env);
    const lean = rnd(-46, 60);
    const c = ["#5d7440", "#86964a", "#b6b45f", "#d6c982", "#3e5a3a"][Math.floor(rnd(0, 5))];
    b += `<path d="M${f(x)} 470Q${f(x + lean * 0.2)} ${f(470 - h * 0.6)} ${f(x + lean)} ${f(470 - h)}" stroke="${c}" stroke-width="${f(rnd(2, 5.5))}" fill="none" stroke-linecap="round"/>`;
    if (i % 3 === 0)
      b += `<path d="M${f(x)} 470Q${f(x + lean * 1.2)} ${f(470 - h * 0.4)} ${f(x + lean * 2.4)} ${f(470 - h * 0.52)}" stroke="${c}" stroke-width="${f(rnd(4, 8))}" fill="none" stroke-linecap="round" opacity=".9"/>`;
    if (i % 4 === 0)
      b += `<ellipse cx="${f(x + lean * 1.04)}" cy="${f(470 - h)}" rx="6" ry="${f(rnd(18, 34))}" fill="${i % 8 ? "#9c7a4c" : "#c8ab74"}" transform="rotate(${f(lean / 4)} ${f(x + lean)} ${f(470 - h)})"/>`;
  }
  art("reeds", 1200, 470, b);
}
{
  const pel = (x, y, k, up) =>
    `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-60 0C-34 -10 -8 -8 20 0C10 12 -30 14 -60 6Z" fill="#fdf8ea"/><path d="M-60 0C-34 -10 -8 -8 20 0C0 2 -34 4 -60 6Z" fill="#fff"/><path d="M14 -2C30 -14 34 -12 36 -6L72 2L34 4C28 8 20 6 14 4Z" fill="#fdf8ea"/><path d="M36 -5L74 3L36 5Z" fill="#dfa752"/><path d="M-14 -4C-24 ${-40 * up} -60 ${-58 * up} -96 ${-50 * up}C-70 ${-34 * up} -44 ${-10 * up} 0 0Z" fill="#fffdf6"/><path d="M-96 ${-50 * up}C-84 ${-48 * up} -74 ${-40 * up} -64 ${-28 * up}L-52 ${-34 * up}C-62 ${-50 * up} -78 ${-54 * up} -96 ${-50 * up}Z" fill="#2c3a42"/><path d="M2 -4C10 ${-38 * up} 34 ${-58 * up} 66 ${-60 * up}C48 ${-38 * up} 34 ${-12 * up} 12 0Z" fill="#e6e2d6"/><path d="M66 ${-60 * up}C54 ${-58 * up} 42 ${-50 * up} 34 ${-40 * up}L42 ${-32 * up}C48 ${-42 * up} 58 ${-52 * up} 66 ${-60 * up}Z" fill="#2c3a42"/></g>`;
  art(
    "pelicans",
    700,
    330,
    pel(130, 200, 1.1, 1) +
      pel(330, 130, 0.92, 0.7) +
      pel(500, 90, 0.8, -0.35) +
      pel(610, 200, 0.72, 0.9) +
      pel(300, 270, 0.66, 0.5),
  );
}
// A few small sheets for the chart
seed = 171;
{
  let b = "";
  for (let i = 0; i < 7; i++)
    b += house(20 + i * 46 + rnd(-6, 6), 120 + rnd(-14, 14), rnd(40, 52), rnd(24, 34), {
      rows: 1,
      cols: 2,
      wallC: "#f3e8cc",
    });
  b +=
    rect(176, 40, 16, 66, "#f4ead2") +
    rect(186, 40, 6, 66, "#b9a88c") +
    poly(
      [
        [172, 42],
        [184, 8],
        [196, 42],
      ],
      "#8b412f",
    );
  for (let i = 0; i < 9; i++) b += tree(rnd(10, 350), rnd(116, 138), rnd(9, 17));
  art("hamlet", 370, 145, b);
}
{
  // walled river fortress in plan-elevation, used for Smederevo and Vidin
  seed = 191;
  let b =
    wall(40, 170, 360, 170, 44) +
    tower(20, 176, 40, 84, { roof: 0, crenel: true, win: 2 }) +
    tower(100, 176, 38, 78, { roof: 0, crenel: true, win: 2 }) +
    tower(180, 176, 44, 110, { roof: 0.6 }) +
    tower(262, 176, 38, 78, { roof: 0, crenel: true, win: 2 }) +
    tower(342, 176, 42, 90, { roof: 0, crenel: true, win: 2 });
  for (let i = 0; i < 12; i++) b += tree(rnd(10, 400), rnd(172, 188), rnd(9, 17));
  art("fort", 410, 192, b);
}

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const page = await browser.newPage({ deviceScaleFactor: 1.6 });
for (const [name, { w, h, body }] of Object.entries(S)) {
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(
    `<style>*{margin:0}svg{display:block}</style><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`,
  );
  await page.screenshot({ path: path.join(out, `${name}.png`), omitBackground: true });
}
await page.setViewportSize({ width: 2000, height: 2300 });
await page.setContent(
  `<body style="margin:0;background:#b8c4b4;display:flex;flex-wrap:wrap;gap:16px;align-items:flex-end">${Object.values(
    S,
  )
    .map(
      ({ w, h, body }) =>
        `<svg xmlns="http://www.w3.org/2000/svg" width="${w * 0.75}" height="${h * 0.75}" viewBox="0 0 ${w} ${h}">${body}</svg>`,
    )
    .join("")}`,
);
await page.screenshot({ path: path.join(out, "_sheet.png"), scale: "css" });
await writeFile(
  path.join(out, "sizes.json"),
  JSON.stringify(Object.fromEntries(Object.entries(S).map(([k, v]) => [k, [v.w, v.h]]))),
);
await browser.close();
