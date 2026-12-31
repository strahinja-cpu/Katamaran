import chart from "@/content/generated/chart.json";
import type { Direction } from "./types";

export const WORLD = { w: chart.w, h: chart.h };
/** Chart tiles overlap by this many units on every side so that no seam shows. */
export const TILE_PAD = 2;
export const LENGTH = chart.length;
export const ROUTE = chart.route as [number, number][];
export const PLACE_POINTS = chart.places as unknown as Record<string, [number, number]>;
/** Distance along the traced water route of each of the nine stops, measured from Belgrade. */
export const ANCHORS = chart.anchors as Record<string, number>;

const cumulative: number[] = [0];
for (let i = 1; i < ROUTE.length; i++) {
  const [ax, ay] = ROUTE[i - 1];
  const [bx, by] = ROUTE[i];
  cumulative.push(cumulative[i - 1] + Math.hypot(bx - ax, by - ay));
}
const SCALE = LENGTH / cumulative[cumulative.length - 1];

export type Point = { x: number; y: number };

/** The position on the route at distance d from Belgrade. Clamped at both ends. */
export function pointAt(d: number): Point {
  const target = Math.min(Math.max(d, 0), LENGTH) / SCALE;
  let lo = 0;
  let hi = cumulative.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (cumulative[mid] <= target) lo = mid;
    else hi = mid;
  }
  const span = cumulative[hi] - cumulative[lo] || 1;
  const k = (target - cumulative[lo]) / span;
  return {
    x: ROUTE[lo][0] + (ROUTE[hi][0] - ROUTE[lo][0]) * k,
    y: ROUTE[lo][1] + (ROUTE[hi][1] - ROUTE[lo][1]) * k,
  };
}

/** Heading in degrees for a vessel drawn bow up, from a tangent sampled over a boat length. */
export function headingAt(d: number, direction: Direction, reach = 26) {
  const a = pointAt(Math.max(0, Math.min(LENGTH - 2 * reach, d - reach)));
  const b = pointAt(Math.min(LENGTH, Math.max(2 * reach, d + reach)));
  const s = direction === "bg-gr" ? 1 : -1;
  return (Math.atan2((b.y - a.y) * s, (b.x - a.x) * s) * 180) / Math.PI + 90;
}

export const ROUTE_PATH = `M${ROUTE.map(([x, y]) => `${x} ${y}`).join("L")}`;

/** Travel along one leg: the boat eases away from a stop and eases into the next one. */
export function ease(t: number) {
  const k = Math.min(Math.max(t, 0), 1);
  return k - (0.75 * Math.sin(2 * Math.PI * k)) / (2 * Math.PI);
}

export type Mark = { y: number; d: number };

/**
 * The single source of truth for the voyage. Given the measured scroll position of each stop,
 * it returns the distance travelled and the active stop. It has no memory, so scrolling back up
 * retraces the journey exactly.
 */
export function voyageAt(marks: Mark[], scroll: number) {
  const last = marks.length - 1;
  if (scroll <= marks[0].y) return { d: marks[0].d, active: 0, leg: 0, t: 0 };
  if (scroll >= marks[last].y) return { d: marks[last].d, active: last, leg: last - 1, t: 1 };
  let i = 0;
  while (i < last - 1 && scroll >= marks[i + 1].y) i++;
  const t = (scroll - marks[i].y) / (marks[i + 1].y - marks[i].y || 1);
  const d = marks[i].d + (marks[i + 1].d - marks[i].d) * ease(t);
  return { d, active: t < 0.5 ? i : i + 1, leg: i, t };
}
