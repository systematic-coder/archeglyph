// SPDX-License-Identifier: MPL-2.0

import { boundsCentre, type Bounds } from '../geometry/bounds';
import type { Vec2 } from '../geometry/vec2';
import * as edgeRouter from './edge_router';

export const ROUTE_CLEARANCE = 12;

export type Side = 'top' | 'right' | 'bottom' | 'left';

/** The face an attach hint names; only exact unit axis vectors (y down). */
export function sideOfAttach(hint: Vec2 | undefined): Side | undefined {
  if (hint === undefined) return undefined;
  if (hint.x === 1 && hint.y === 0) return 'right';
  if (hint.x === -1 && hint.y === 0) return 'left';
  if (hint.x === 0 && hint.y === 1) return 'bottom';
  if (hint.x === 0 && hint.y === -1) return 'top';
  return undefined;
}

function faceOf(bounds: Bounds, p: Vec2): Side {
  if (p.x === bounds.minX) return 'left';
  if (p.x === bounds.maxX) return 'right';
  if (p.y === bounds.minY) return 'top';
  return 'bottom';
}

function stubOf(p: Vec2, side: Side, clearance: number): Vec2 {
  switch (side) {
    case 'left': return { x: p.x - clearance, y: p.y };
    case 'right': return { x: p.x + clearance, y: p.y };
    case 'top': return { x: p.x, y: p.y - clearance };
    case 'bottom': return { x: p.x, y: p.y + clearance };
  }
}

// Strict overlap: boxes that merely touch do not collide.
function segmentHits(a: Vec2, b: Vec2, box: Bounds): boolean {
  return Math.min(a.x, b.x) < box.maxX && Math.max(a.x, b.x) > box.minX
    && Math.min(a.y, b.y) < box.maxY && Math.max(a.y, b.y) > box.minY;
}

function simplify(points: Vec2[]): Vec2[] {
  const out: Vec2[] = [];
  for (const p of points) {
    const last = out[out.length - 1];
    if (last !== undefined && last.x === p.x && last.y === p.y) continue;
    out.push(p);
  }
  // Drop a middle point only when it lies strictly between its neighbours;
  // a reversal (backtrack) is kept so it stays visible to callers.
  let i = 1;
  while (i < out.length - 1) {
    const a = out[i - 1]!;
    const b = out[i]!;
    const c = out[i + 1]!;
    const between = (u: number, v: number, w: number): boolean => (u < v && v < w) || (w < v && v < u);
    if ((a.x === b.x && b.x === c.x && between(a.y, b.y, c.y))
      || (a.y === b.y && b.y === c.y && between(a.x, b.x, c.x))) out.splice(i, 1);
    else i++;
  }
  return out;
}

function pathLength(path: Vec2[]): number {
  let total = 0;
  for (let i = 1; i < path.length; i++) {
    total += Math.abs(path[i]!.x - path[i - 1]!.x) + Math.abs(path[i]!.y - path[i - 1]!.y);
  }
  return total;
}

export function routeOrthogonalAvoiding(
  source: Bounds,
  target: Bounds,
  obstacles: ReadonlyArray<Bounds>,
  sourceAttach?: Vec2,
  targetAttach?: Vec2,
  clearance: number = ROUTE_CLEARANCE,
): Vec2[] {
  if (obstacles.length === 0) {
    return edgeRouter.routeOrthogonal(source, target, sourceAttach, targetAttach);
  }
  const start = edgeRouter.resolveAttachPoint(source, boundsCentre(target), sourceAttach);
  const end = edgeRouter.resolveAttachPoint(target, boundsCentre(source), targetAttach);
  const s2 = stubOf(start, sideOfAttach(sourceAttach) ?? faceOf(source, start), clearance);
  const e2 = stubOf(end, sideOfAttach(targetAttach) ?? faceOf(target, end), clearance);

  let minX = Math.min(source.minX, target.minX);
  let minY = Math.min(source.minY, target.minY);
  let maxX = Math.max(source.maxX, target.maxX);
  let maxY = Math.max(source.maxY, target.maxY);
  for (const o of obstacles) {
    minX = Math.min(minX, o.minX);
    minY = Math.min(minY, o.minY);
    maxX = Math.max(maxX, o.maxX);
    maxY = Math.max(maxY, o.maxY);
  }
  const midX = (s2.x + e2.x) / 2;
  const midY = (s2.y + e2.y) / 2;
  const candidates: Vec2[][] = [
    [{ x: e2.x, y: s2.y }],
    [{ x: s2.x, y: e2.y }],
    [{ x: midX, y: s2.y }, { x: midX, y: e2.y }],
    [{ x: s2.x, y: midY }, { x: e2.x, y: midY }],
  ];
  for (const y of [minY - clearance, maxY + clearance]) {
    candidates.push([{ x: s2.x, y }, { x: e2.x, y }]);
  }
  for (const x of [minX - clearance, maxX + clearance]) {
    candidates.push([{ x, y: s2.y }, { x, y: e2.y }]);
  }

  const inflated = obstacles.map((o): Bounds => ({
    minX: o.minX - clearance, minY: o.minY - clearance, maxX: o.maxX + clearance, maxY: o.maxY + clearance,
  }));
  let best: Vec2[] | undefined;
  let bestHits = Infinity;
  let bestLength = Infinity;
  for (const candidate of candidates) {
    // Collisions are judged on the unsimplified path so the first and last
    // segments are always the stubs, however the result collapses.
    const raw = [start, s2, ...candidate, e2, end];
    let hits = 0;
    for (let i = 1; i < raw.length; i++) {
      const a = raw[i - 1]!;
      const b = raw[i]!;
      if (a.x === b.x && a.y === b.y) continue;
      for (const o of inflated) if (segmentHits(a, b, o)) hits++;
      if (i > 1 && i < raw.length - 1) {
        if (segmentHits(a, b, source)) hits++;
        if (segmentHits(a, b, target)) hits++;
      }
    }
    const path = simplify(raw);
    if (hits === 0) return path;
    const length = pathLength(path);
    if (hits < bestHits || (hits === bestHits && length < bestLength)) {
      best = path;
      bestHits = hits;
      bestLength = length;
    }
  }
  return best!;
}
