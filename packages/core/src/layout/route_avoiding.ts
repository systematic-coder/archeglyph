// SPDX-License-Identifier: MPL-2.0

import { boundsCentre, type Bounds } from '../geometry/bounds';
import type { Vec2 } from '../geometry/vec2';
import * as edgeRouter from './edge_router';

// Orthogonal routing that detours around other boxes.
//
// Notes and known limits:
// - With no obstacles the result is exactly edgeRouter.routeOrthogonal (the
//   spec), so a route may be drawn differently once an obstacle appears.
// - Detour candidates run around the bounding box of ALL obstacles, not the
//   individual boxes, so a detour can be longer than strictly necessary.
// - Non-finite input, self-loops, coincident or nested boxes fall back to
//   edgeRouter.routeOrthogonal.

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

// The face of `bounds` nearest to `p`. Attach points are often an ulp off the
// face, so exact comparison is unreliable. Ties (including a centre point or a
// zero-size box) go to the tied face that points most toward `toward`; any
// remaining tie follows the fixed order top, right, bottom, left.
function faceOf(bounds: Bounds, p: Vec2, toward: Vec2): Side {
  const faces: Array<[Side, number, Vec2]> = [
    ['top', Math.abs(p.y - bounds.minY), { x: 0, y: -1 }],
    ['right', Math.abs(p.x - bounds.maxX), { x: 1, y: 0 }],
    ['bottom', Math.abs(p.y - bounds.maxY), { x: 0, y: 1 }],
    ['left', Math.abs(p.x - bounds.minX), { x: -1, y: 0 }],
  ];
  const least = Math.min(...faces.map(f => f[1]));
  let best: Side = 'top';
  let bestDot = -Infinity;
  for (const [side, distance, dir] of faces) {
    if (distance !== least) continue;
    const dot = dir.x * (toward.x - p.x) + dir.y * (toward.y - p.y);
    if (dot > bestDot) {
      best = side;
      bestDot = dot;
    }
  }
  return best;
}

function stubOf(p: Vec2, side: Side, clearance: number): Vec2 {
  switch (side) {
    case 'left': return { x: p.x - clearance, y: p.y };
    case 'right': return { x: p.x + clearance, y: p.y };
    case 'top': return { x: p.x, y: p.y - clearance };
    case 'bottom': return { x: p.x, y: p.y + clearance };
  }
}

function finiteBounds(b: Bounds): boolean {
  return Number.isFinite(b.minX) && Number.isFinite(b.minY) && Number.isFinite(b.maxX) && Number.isFinite(b.maxY);
}

function finiteVec(v: Vec2 | undefined): boolean {
  return v === undefined || (Number.isFinite(v.x) && Number.isFinite(v.y));
}

function sameBounds(a: Bounds, b: Bounds): boolean {
  return a.minX === b.minX && a.minY === b.minY && a.maxX === b.maxX && a.maxY === b.maxY;
}

function contains(outer: Bounds, inner: Bounds): boolean {
  return outer.minX <= inner.minX && outer.minY <= inner.minY && outer.maxX >= inner.maxX && outer.maxY >= inner.maxY;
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
  const fallback = (): Vec2[] => edgeRouter.routeOrthogonal(source, target, sourceAttach, targetAttach);
  if (obstacles.length === 0) return fallback();
  if (!finiteBounds(source) || !finiteBounds(target) || !obstacles.every(finiteBounds)
    || !finiteVec(sourceAttach) || !finiteVec(targetAttach) || !Number.isFinite(clearance)) return fallback();
  // Self-loops, coincident boxes and nesting have no meaningful detour.
  if (sameBounds(source, target) || contains(source, target) || contains(target, source)) return fallback();
  const sourceCentre = boundsCentre(source);
  const targetCentre = boundsCentre(target);
  const start = edgeRouter.resolveAttachPoint(source, targetCentre, sourceAttach);
  const end = edgeRouter.resolveAttachPoint(target, sourceCentre, targetAttach);
  if (start.x === end.x && start.y === end.y) return fallback();
  const sourceSide = sideOfAttach(sourceAttach) ?? faceOf(source, start, targetCentre);
  const targetSide = sideOfAttach(targetAttach) ?? faceOf(target, end, sourceCentre);
  // Stubs that face each other across a gap narrower than two clearances
  // would overshoot and backtrack; each takes half the gap instead.
  let sourceStub = clearance;
  let targetStub = clearance;
  const facingGap =
    sourceSide === 'right' && targetSide === 'left' ? end.x - start.x
      : sourceSide === 'left' && targetSide === 'right' ? start.x - end.x
        : sourceSide === 'bottom' && targetSide === 'top' ? end.y - start.y
          : sourceSide === 'top' && targetSide === 'bottom' ? start.y - end.y
            : undefined;
  if (facingGap !== undefined && facingGap < 2 * clearance) {
    sourceStub = Math.max(0, facingGap) / 2;
    targetStub = Math.max(0, facingGap) / 2;
  }
  const s2 = stubOf(start, sourceSide, sourceStub);
  const e2 = stubOf(end, targetSide, targetStub);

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
