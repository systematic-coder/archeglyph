// SPDX-License-Identifier: MPL-2.0

import { describe, expect, spyOn, test } from 'bun:test';
import type { Bounds } from '../geometry/bounds';
import type { Vec2 } from '../geometry/vec2';
import * as edgeRouter from './edge_router';
import { ROUTE_CLEARANCE, routeOrthogonalAvoiding, sideOfAttach } from './route_avoiding';

const box = (minX: number, minY: number, maxX: number, maxY: number): Bounds => ({ minX, minY, maxX, maxY });

function axisAligned(route: Vec2[]): boolean {
  return route.every((p, i) => i === 0 || p.x === route[i - 1]!.x || p.y === route[i - 1]!.y);
}

function overlapsStrictly(route: Vec2[], b: Bounds): boolean {
  for (let i = 1; i < route.length; i++) {
    const a = route[i - 1]!;
    const c = route[i]!;
    if (Math.min(a.x, c.x) < b.maxX && Math.max(a.x, c.x) > b.minX
      && Math.min(a.y, c.y) < b.maxY && Math.max(a.y, c.y) > b.minY) return true;
  }
  return false;
}

const inflate = (b: Bounds, d: number): Bounds => box(b.minX - d, b.minY - d, b.maxX + d, b.maxY + d);

describe('routeOrthogonalAvoiding', () => {
  const source = box(0, 0, 100, 50);
  const target = box(400, 0, 500, 50);
  const between = box(200, -10, 300, 60);

  test('empty obstacles equals routeOrthogonal', () => {
    const s = box(0, 0, 100, 50);
    const t = box(300, 200, 400, 250);
    const spy = spyOn(edgeRouter, 'routeOrthogonal');
    try {
      const got = routeOrthogonalAvoiding(s, t, []);
      expect(spy).toHaveBeenCalled();
      expect(got).toEqual(spy.mock.results[0]!.value as Vec2[]);
    } finally {
      spy.mockRestore();
    }
    expect(routeOrthogonalAvoiding(s, t, [])).toEqual(edgeRouter.routeOrthogonal(s, t));
  });

  test('facing boxes with an obstacle between', () => {
    const route = routeOrthogonalAvoiding(source, target, [between]);
    expect(route).toEqual([
      { x: 100, y: 25 }, { x: 112, y: 25 }, { x: 112, y: -22 },
      { x: 388, y: -22 }, { x: 388, y: 25 }, { x: 400, y: 25 },
    ]);
    expect(axisAligned(route)).toBe(true);
    expect(overlapsStrictly(route, inflate(between, ROUTE_CLEARANCE))).toBe(false);
  });

  test('leaves the chosen side', () => {
    const route = routeOrthogonalAvoiding(source, target, [between], { x: 0, y: 1 });
    expect(route[0]).toEqual({ x: 50, y: 50 });
    expect(route[1]!.x).toBe(50);
    expect(route[1]!.y).toBeGreaterThanOrEqual(62);
    expect(axisAligned(route)).toBe(true);
  });

  test('sideOfAttach', () => {
    expect(sideOfAttach({ x: 1, y: 0 })).toBe('right');
    expect(sideOfAttach({ x: -1, y: 0 })).toBe('left');
    expect(sideOfAttach({ x: 0, y: 1 })).toBe('bottom');
    expect(sideOfAttach({ x: 0, y: -1 })).toBe('top');
    expect(sideOfAttach({ x: 0.5, y: 0 })).toBeUndefined();
    expect(sideOfAttach({ x: 1, y: 1 })).toBeUndefined();
    expect(sideOfAttach({ x: 0, y: 0 })).toBeUndefined();
    expect(sideOfAttach(undefined)).toBeUndefined();
  });

  test('touching is clear', () => {
    // The inflated obstacle's top edge lies exactly on the y=25 line.
    const touching = box(200, 25 + ROUTE_CLEARANCE, 300, 90);
    const route = routeOrthogonalAvoiding(source, target, [touching]);
    expect(route).toEqual([{ x: 100, y: 25 }, { x: 400, y: 25 }]);
    expect(overlapsStrictly(route, inflate(touching, ROUTE_CLEARANCE))).toBe(false);
  });

  test('an obstacle within clearance of the line forces a detour', () => {
    const near = box(200, 30, 300, 80);
    const route = routeOrthogonalAvoiding(source, target, [near]);
    expect(route.length).toBeGreaterThan(2);
    expect(axisAligned(route)).toBe(true);
    expect(overlapsStrictly(route, inflate(near, ROUTE_CLEARANCE))).toBe(false);
  });

  test('no clear candidate returns the fewest-collision route', () => {
    const wall = box(105, -1000, 1000, 1000);
    const route = routeOrthogonalAvoiding(source, box(400, 0, 500, 50), [wall]);
    expect(route.length).toBeGreaterThanOrEqual(2);
    expect(route[0]).toEqual({ x: 100, y: 25 });
    expect(route[route.length - 1]).toEqual({ x: 400, y: 25 });
    expect(axisAligned(route)).toBe(true);
  });

  test('route never re-enters the source box', () => {
    const t = box(-300, 0, -200, 50);
    const route = routeOrthogonalAvoiding(source, t, [box(-160, -10, -110, 60)], { x: 1, y: 0 }, { x: 1, y: 0 });
    for (let i = 2; i < route.length - 1; i++) {
      expect(overlapsStrictly([route[i - 1]!, route[i]!], source)).toBe(false);
    }
    expect(axisAligned(route)).toBe(true);
  });

  test('hints facing away never run through the endpoint boxes', () => {
    const t = box(-300, 0, -200, 50);
    const route = routeOrthogonalAvoiding(source, t, [box(0, 200, 50, 250)], { x: 1, y: 0 }, { x: 1, y: 0 });
    expect(route[0]).toEqual({ x: 100, y: 25 });
    expect(route[1]).toEqual({ x: 112, y: 25 });
    expect(route[route.length - 1]).toEqual({ x: -200, y: 25 });
    expect(route[route.length - 2]).toEqual({ x: -188, y: 25 });
    expect(overlapsStrictly(route.slice(1, -1), source)).toBe(false);
    expect(overlapsStrictly(route.slice(1, -1), t)).toBe(false);
    expect(axisAligned(route)).toBe(true);
  });

  test('deterministic', () => {
    const a = routeOrthogonalAvoiding(source, target, [between]);
    const b = routeOrthogonalAvoiding(source, target, [between]);
    expect(a).toEqual(b);
  });
});
