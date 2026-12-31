import { ANCHORS, LENGTH, pointAt, WORLD } from "@/lib/route";

/** How close the chart is seen at points along the route. Between them the zoom glides. */
const ZOOMS: [number, number][] = [
  [0, 1],
  [ANCHORS.fortress, 1.08],
  [ANCHORS.gorge, 1.08],
  [2350, 0.74],
  [ANCHORS.lower, 1],
  [4150, 0.66],
  [ANCHORS.delta, 1.02],
  [5520, 0.8],
  [ANCHORS.coast, 0.7],
  [ANCHORS.strait, 0.98],
  [7360, 0.8],
  [ANCHORS.passage, 0.92],
  [LENGTH, 0.62],
];
const smooth = (t: number) => t * t * (3 - 2 * t);

function zoomAt(d: number) {
  let i = 0;
  while (i < ZOOMS.length - 2 && d > ZOOMS[i + 1][0]) i++;
  const [a, za] = ZOOMS[i];
  const [b, zb] = ZOOMS[i + 1];
  return za + (zb - za) * smooth(Math.min(1, Math.max(0, (d - a) / (b - a))));
}

/** The room the vessel has to travel in, in stage pixels. */
export type Room = { left: number; top: number; right: number; bottom: number };

/** Everything in view at once, used before departure and when motion is reduced. */
export function overview(room: Room) {
  const w = room.right - room.left;
  const h = room.bottom - room.top;
  const zoom = Math.min(w / (WORLD.w * 0.84), h / (WORLD.h * 0.78));
  return {
    x: 2560,
    y: 1400,
    zoom,
    cx: (room.left + room.right) / 2,
    cy: (room.top + room.bottom) / 2,
  };
}

/**
 * Follows the average of the route around the vessel, not the vessel itself. The boat therefore
 * drifts across the frame on every bend instead of sitting still over a moving background.
 */
export function follow(d: number, room: Room, open = 0) {
  const w = room.right - room.left;
  const h = room.bottom - room.top;
  const zoom =
    (zoomAt(d) + (0.8 - zoomAt(d)) * open) *
    Math.min(1.3, Math.max(0.52, Math.min(w / 900, h / 700)));
  const reach = Math.min(w, h) / zoom / 1.7;
  let x = 0;
  let y = 0;
  const n = 14;
  for (let i = -n; i <= n; i++) {
    const p = pointAt(d + (i / n) * reach);
    x += p.x;
    y += p.y;
  }
  const count = 2 * n + 1;
  return clampTo(
    {
      // with the text column gone, look out to sea rather than back at the coast
      x: x / count + open * 620,
      y: y / count,
      zoom,
      cx: (room.left + room.right) / 2,
      cy: (room.top + room.bottom) / 2,
    },
    room,
  );
}

/** Keeps the edge of the painted chart out of the open part of the stage. */
function clampTo<C extends { x: number; y: number; zoom: number; cx: number; cy: number }>(
  cam: C,
  room: Room,
): C {
  const minX = (cam.cx - room.left) / cam.zoom;
  const maxX = WORLD.w - (room.right - cam.cx) / cam.zoom;
  const minY = cam.cy / cam.zoom;
  const maxY = WORLD.h - (room.bottom - cam.cy) / cam.zoom;
  return {
    ...cam,
    x: minX < maxX ? Math.min(Math.max(cam.x, minX), maxX) : cam.x,
    y: minY < maxY ? Math.min(Math.max(cam.y, minY), maxY) : cam.y,
  };
}

export function blend(
  a: { x: number; y: number; zoom: number; cx: number; cy: number },
  b: { x: number; y: number; zoom: number; cx: number; cy: number },
  t: number,
) {
  const k = smooth(Math.min(1, Math.max(0, t)));
  // zoom is multiplicative, so it is blended on a log scale and the position follows it
  const zoom = a.zoom * (b.zoom / a.zoom) ** k;
  const s = a.zoom === b.zoom ? k : (1 / a.zoom - 1 / zoom) / (1 / a.zoom - 1 / b.zoom);
  return {
    x: a.x + (b.x - a.x) * s,
    y: a.y + (b.y - a.y) * s,
    zoom,
    cx: a.cx + (b.cx - a.cx) * k,
    cy: a.cy + (b.cy - a.cy) * k,
  };
}
