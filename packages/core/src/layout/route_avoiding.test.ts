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

  // Strictly inside, judged on segment midpoints.
  const midpointInside = (route: Vec2[], b: Bounds): boolean => route.some((p, i) => {
    if (i === 0) return false;
    const x = (p.x + route[i - 1]!.x) / 2;
    const y = (p.y + route[i - 1]!.y) / 2;
    return x > b.minX && x < b.maxX && y > b.minY && y < b.maxY;
  });

  test('regression: attach point an ulp off its face does not run the stub into the box', () => {
    const s = box(720, 880, 844.09, 943.6);
    const tx = -250.79999999999995;
    const t = box(tx, 383.4, tx + 100.7, 383.4 + 60.3);
    const route = routeOrthogonalAvoiding(s, t, [box(2000, 2000, 2050, 2050)]);
    expect(midpointInside(route, s)).toBe(false);
    expect(midpointInside(route, t)).toBe(false);
  });

  test('property: fractional disjoint boxes (seeded) never route through their own boxes', () => {
    let seed = 12345;
    const rnd = (): number => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    let checked = 0;
    for (let n = 0; n < 3000; n++) {
      const mk = (): Bounds => {
        const x = rnd() * 1000 - 500;
        const y = rnd() * 1000 - 500;
        return box(x, y, x + 5 + rnd() * 200, y + 5 + rnd() * 120);
      };
      const a = mk();
      const b = mk();
      const gapX = Math.max(b.minX - a.maxX, a.minX - b.maxX);
      const gapY = Math.max(b.minY - a.maxY, a.minY - b.maxY);
      if (Math.max(gapX, gapY) < 2 * ROUTE_CLEARANCE) continue;
      const route = routeOrthogonalAvoiding(a, b, [mk()]);
      checked++;
      expect(midpointInside(route, a)).toBe(false);
      expect(midpointInside(route, b)).toBe(false);
    }
    expect(checked).toBeGreaterThan(500);
  });

  test.each([10, 5, 0])('facing boxes %ip apart with a far obstacle: no reversal, no point inside either box', (gap) => {
    const s = box(0, 0, 100, 50);
    const t = box(100 + gap, 20, 200 + gap, 70);
    const route = routeOrthogonalAvoiding(s, t, [box(1000, 1000, 1050, 1050)]);
    expect(midpointInside(route, s)).toBe(false);
    expect(midpointInside(route, t)).toBe(false);
    for (const p of route) {
      expect(p.x > s.minX && p.x < s.maxX && p.y > s.minY && p.y < s.maxY).toBe(false);
      expect(p.x > t.minX && p.x < t.maxX && p.y > t.minY && p.y < t.maxY).toBe(false);
    }
    for (let i = 2; i < route.length; i++) {
      const dx1 = route[i - 1]!.x - route[i - 2]!.x;
      const dx2 = route[i]!.x - route[i - 1]!.x;
      const dy1 = route[i - 1]!.y - route[i - 2]!.y;
      const dy2 = route[i]!.y - route[i - 1]!.y;
      expect(dx1 * dx2 < 0 || dy1 * dy2 < 0).toBe(false);
    }
  });

  test('same box on both sides falls back to the plain router (no spike), obstacles present', () => {
    const b = box(0, 0, 100, 50);
    const spy = spyOn(edgeRouter, 'routeOrthogonal');
    try {
      const route = routeOrthogonalAvoiding(b, b, [box(300, 300, 350, 350)]);
      expect(spy).toHaveBeenCalledTimes(1);
      expect(route).toEqual(spy.mock.results[0]!.value as Vec2[]);
    } finally {
      spy.mockRestore();
    }
  });

  test('target inside source falls back to the plain router', () => {
    const spy = spyOn(edgeRouter, 'routeOrthogonal');
    try {
      routeOrthogonalAvoiding(box(0, 0, 200, 200), box(50, 50, 80, 80), [box(500, 500, 550, 550)]);
      expect(spy).toHaveBeenCalledTimes(1);
    } finally {
      spy.mockRestore();
    }
  });

  test('non-finite input falls back to the plain router and never returns NaN points', () => {
    const spy = spyOn(edgeRouter, 'routeOrthogonal');
    try {
      const route = routeOrthogonalAvoiding(box(0, 0, 100, 50), box(400, 0, 500, 50), [box(NaN, 0, 10, 10)]);
      expect(spy).toHaveBeenCalledTimes(1);
      expect(route).toEqual(spy.mock.results[0]!.value as Vec2[]);
    } finally {
      spy.mockRestore();
    }
  });

  test('zero-size boxes: stubs leave toward the other box', () => {
    const s = box(0, 0, 0, 0);
    const t = box(300, 0, 300, 0);
    const route = routeOrthogonalAvoiding(s, t, [box(100, 100, 150, 150)]);
    expect(route[0]).toEqual({ x: 0, y: 0 });
    expect(route[1]!.x).toBeGreaterThan(0);
    expect(route[route.length - 2]!.x).toBeLessThan(300);
  });
});
