import { Star } from './types';

// Matches text-label (10px) JetBrains Mono, whose glyphs are 0.6em wide.
const CHAR_WIDTH = 6;
const LABEL_HEIGHT = 12;
const GAP = 5;
// How far a label may spill past the chart box into its padding.
const OVERSPILL = 12;

export interface LabelBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

type Point = { x: number; y: number };

function overlapArea(a: LabelBox, b: LabelBox) {
  const w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
  const h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
  return w > 0 && h > 0 ? w * h : 0;
}

/** Length of segment p→q that lies inside the box (Liang–Barsky clipping). */
export function lengthInside(p: Point, q: Point, box: LabelBox) {
  const dx = q.x - p.x;
  const dy = q.y - p.y;
  let t0 = 0;
  let t1 = 1;
  const edges: [number, number][] = [
    [-dx, p.x - box.x],
    [dx, box.x + box.w - p.x],
    [-dy, p.y - box.y],
    [dy, box.y + box.h - p.y],
  ];
  for (const [d, dist] of edges) {
    if (d === 0) {
      if (dist < 0) return 0;
    } else if (d < 0) {
      t0 = Math.max(t0, dist / d);
    } else {
      t1 = Math.min(t1, dist / d);
    }
  }
  return t1 > t0 ? (t1 - t0) * Math.hypot(dx, dy) : 0;
}

/**
 * Picks a spot for each star's name that avoids the constellation lines, the
 * other stars and the other names. Returns pixel boxes within a width×height
 * chart, indexed like `stars` (null for unnamed stars).
 */
export function layoutLabels(
  stars: Star[],
  connections: [number, number][] | undefined,
  width: number,
  height: number,
  radiusOf: (star: Star) => number,
): (LabelBox | null)[] {
  if (!width || !height) return stars.map(() => null);

  const points = stars.map((s) => ({ x: (s.x / 100) * width, y: (s.y / 100) * height }));
  const segments = (connections ?? [])
    .filter(([a, b]) => points[a] && points[b])
    .map(([a, b]) => [points[a], points[b]] as const);
  const starBoxes = stars.map((s, i) => {
    const r = radiusOf(s) + 2;
    return { x: points[i].x - r, y: points[i].y - r, w: r * 2, h: r * 2 };
  });

  const candidates = stars.map((star, i) => {
    if (!star.name) return [];
    const w = star.name.length * CHAR_WIDTH;
    const h = LABEL_HEIGHT;
    const { x, y } = points[i];
    const options: { box: LabelBox; cost: number }[] = [];
    [0, 6, 13, 21].forEach((extra) => {
      const d = radiusOf(star) + GAP + extra;
      const spots: [number, number][] = [];
      // Below and above, slid along the star; then to the right and left.
      for (const slide of [0.5, 0.15, 0.85, 0, 1]) {
        spots.push([x - w * slide, y + d], [x - w * slide, y - d - h]);
      }
      for (const lift of [0.5, 0, 1]) {
        spots.push([x + d, y - h * lift], [x - d - w, y - h * lift]);
      }
      // Corners, for stars where lines leave in every direction.
      const near = 6 + extra;
      spots.push([x + near, y + near], [x + near, y - near - h], [x - near - w, y + near], [x - near - w, y - near - h]);
      spots.forEach(([bx, by], order) => {
        const box = { x: bx, y: by, w, h };
        const outside =
          Math.max(0, -OVERSPILL - bx) +
          Math.max(0, bx + w - width - OVERSPILL) +
          Math.max(0, -OVERSPILL - by) +
          Math.max(0, by + h - height - OVERSPILL);
        const padded = { x: bx - 2, y: by - 1, w: w + 4, h: h + 2 };
        let cost = extra * 0.8 + order * 0.3 + outside * 60;
        for (const [p, q] of segments) cost += lengthInside(p, q, padded) * 4;
        for (const starBox of starBoxes) cost += overlapArea(padded, starBox) * 4;
        options.push({ box, cost });
      });
    });
    return options.sort((a, b) => a.cost - b.cost);
  });

  // Start everyone at their own best spot, then let each name move in turn
  // until nothing improves.
  const chosen = candidates.map((c) => c[0] ?? null);
  for (let pass = 0; pass < 8; pass++) {
    let moved = false;
    candidates.forEach((options, i) => {
      let best = chosen[i];
      let bestCost = Infinity;
      for (const option of options) {
        if (option.cost >= bestCost) break;
        const { x, y, w, h } = option.box;
        const padded = { x: x - 3, y: y - 1, w: w + 6, h: h + 2 };
        let cost = option.cost;
        chosen.forEach((other, j) => {
          if (other && j !== i) cost += overlapArea(padded, other.box) * 8;
        });
        if (cost < bestCost) {
          best = option;
          bestCost = cost;
        }
      }
      if (best !== chosen[i]) {
        chosen[i] = best;
        moved = true;
      }
    });
    if (!moved) break;
  }

  return chosen.map((c) => c?.box ?? null);
}
