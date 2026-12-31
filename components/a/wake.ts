import { LENGTH, ROUTE } from "@/lib/route";

/** Half the distance between the two hulls, in chart units. */
const HALF = 12;

/**
 * The trace behind the boat is its wake: one line from each hull. The two sides differ in length
 * on every bend, so each keeps its own running length and both end exactly at the stern.
 */
function side(sign: number) {
  const points = ROUTE.map(([x, y], i) => {
    const [ax, ay] = ROUTE[Math.max(0, i - 2)];
    const [bx, by] = ROUTE[Math.min(ROUTE.length - 1, i + 2)];
    const len = Math.hypot(bx - ax, by - ay) || 1;
    return [x + (sign * HALF * (by - ay)) / len, y - (sign * HALF * (bx - ax)) / len];
  });
  const lengths = [0];
  for (let i = 1; i < points.length; i++) {
    lengths.push(
      lengths[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]),
    );
  }
  return {
    d: `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}`,
    lengths,
    total: lengths[lengths.length - 1],
  };
}
export const WAKE = [side(1), side(-1)];

const centre = [0];
for (let i = 1; i < ROUTE.length; i++) {
  centre.push(
    centre[i - 1] + Math.hypot(ROUTE[i][0] - ROUTE[i - 1][0], ROUTE[i][1] - ROUTE[i - 1][1]),
  );
}
const K = LENGTH / centre[centre.length - 1];

/** Length along one side of the wake at distance d on the centre line. */
export function sideLength(index: number, d: number) {
  const target = d / K;
  let lo = 0;
  let hi = centre.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (centre[mid] <= target) lo = mid;
    else hi = mid;
  }
  const t = (target - centre[lo]) / (centre[hi] - centre[lo] || 1);
  const { lengths } = WAKE[index];
  return lengths[lo] + (lengths[hi] - lengths[lo]) * t;
}
