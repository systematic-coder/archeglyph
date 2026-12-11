// SPDX-License-Identifier: MPL-2.0

import { describe, expect, spyOn, test } from 'bun:test';
import { create } from '@bufbuild/protobuf';
import { EdgeLayoutSchema, EdgeRouting, BoxLayoutSchema, ElementLayoutSchema, Vec2Schema } from '@archeglyph/proto/gen/style_pb';
import { init } from '@archeglyph/proto/util/init';
import * as routeAvoiding from './route_avoiding';
import type { Bounds } from '../geometry/bounds';
import * as edgeRouter from './edge_router';
import { LayoutEngineImpl } from './layout_engine/impl';
import { LaidOutEdge } from './laid_out_edge';
import { ResolvedDiagram } from '../resolver/resolved_diagram';
import { ResolvedEdge } from '../resolver/resolved_edge';
import { ResolvedGroup } from '../resolver/resolved_group';
import { ResolvedNode } from '../resolver/resolved_node';

const vec = (x: number, y: number) => create(Vec2Schema, { x, y });
const node = (id: string, x: number, y: number, parentGroup?: string) => init(new ResolvedNode(), {
  id, parentGroup, label: [],
  layout: create(ElementLayoutSchema, { position: vec(x, y), size: vec(100, 50) }),
});
const group = (id: string, x: number, y: number, w: number, h: number, parentGroup?: string) => init(new ResolvedGroup(), {
  id, parentGroup, label: [],
  layout: create(BoxLayoutSchema, { position: vec(x, y), size: vec(w, h) }),
});
const edge = (routing: EdgeRouting) => init(new ResolvedEdge(), {
  id: 'e', source: 'a', target: 'b', connection: {} as any, typography: {} as any,
  layout: create(EdgeLayoutSchema, { routing }),
});
const byId = <T extends { id: string }>(items: T[]): Record<string, T> => Object.fromEntries(items.map(i => [i.id, i]));

function route(nodes: ResolvedNode[], groups: ResolvedGroup[], routing: EdgeRouting): LaidOutEdge {
  const diagram = init(new ResolvedDiagram(), {
    id: 'd', nodes: byId(nodes), edges: byId([edge(routing)]), groups: byId(groups), annotations: {},
  });
  const laid = (new LayoutEngineImpl({ runLayout: async () => { throw new Error('unused'); } } as any) as any).layoutFromPins(diagram);
  return laid.edges['e'];
}
const points = (e: LaidOutEdge) => {
  const s = e.sections[0]!;
  return [s.startPoint, ...s.bendPoints, s.endPoint].map(p => ({ x: p.x, y: p.y }));
};
function crosses(pts: { x: number; y: number }[], b: { minX: number; minY: number; maxX: number; maxY: number }): boolean {
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1]!;
    const c = pts[i]!;
    if (Math.min(a.x, c.x) < b.maxX && Math.max(a.x, c.x) > b.minX
      && Math.min(a.y, c.y) < b.maxY && Math.max(a.y, c.y) > b.minY) return true;
  }
  return false;
}

describe('ORTHOGONAL edges in the pinned layout', () => {
  const O = EdgeRouting.ROUTING_ORTHOGONAL;

  test('ORTHOGONAL edge routes around an unrelated box', () => {
    const pts = points(route([node('a', 0, 0), node('b', 400, 0), node('x', 200, -10)], [], O));
    expect(crosses(pts, { minX: 200, minY: -10, maxX: 300, maxY: 40 })).toBe(false);
  });

  test("the endpoint's ancestor group is not an obstacle", () => {
    const g = group('g', 0, 0, 700, 300);
    const inside = points(route([node('a', 0, 0, 'g'), node('b', 400, 0, 'g')], [g], O));
    const alone = points(route([node('a', 0, 0), node('b', 400, 0)], [], O));
    expect(inside).toEqual(alone);
    expect(inside.length).toBeGreaterThanOrEqual(2);
  });

  // Which boxes the engine hands the router, observed directly: a descendant
  // can never geometrically block its own group's exit stub, so comparing
  // routes would be vacuous.
  const obstaclesSeen = (nodes: ResolvedNode[], groups: ResolvedGroup[], source: string, target: string): Bounds[] => {
    const e = init(new ResolvedEdge(), {
      id: 'e', source, target, connection: {} as any, typography: {} as any,
      layout: create(EdgeLayoutSchema, { routing: O }),
    });
    const diagram = init(new ResolvedDiagram(), {
      id: 'd', nodes: byId(nodes), edges: byId([e]), groups: byId(groups), annotations: {},
    });
    const spy = spyOn(routeAvoiding, 'routeOrthogonalAvoiding');
    try {
      (new LayoutEngineImpl({} as any) as any).layoutFromPins(diagram);
      return spy.mock.calls[0]![2] as Bounds[];
    } finally {
      spy.mockRestore();
    }
  };
  const rect = (x: number, y: number, w = 100, h = 50): Bounds => ({ minX: x, minY: y, maxX: x + w, maxY: y + h });

  test('children and grandchildren of an endpoint group are not obstacles', () => {
    const g = group('g', 0, 0, 400, 400);
    const h = group('h', 20, 20, 300, 300, 'g');
    const seen = obstaclesSeen(
      [node('c', 10, 10, 'h'), node('k', 150, 150, 'g'), node('b', 600, 0), node('x', 600, 200)], [g, h], 'g', 'b');
    expect(seen).toEqual([rect(600, 200)]);
  });

  test('children and grandchildren of a TARGET endpoint group are not obstacles', () => {
    const g = group('g', 600, 0, 400, 400);
    const h = group('h', 620, 20, 300, 300, 'g');
    const seen = obstaclesSeen(
      [node('c', 630, 30, 'h'), node('k', 750, 150, 'g'), node('b', 0, 0), node('x', 0, 200)], [g, h], 'b', 'g');
    expect(seen).toEqual([rect(0, 200)]);
  });

  test('ancestor chain two levels deep is not an obstacle', () => {
    const gg = group('gg', 0, 0, 800, 600);
    const g = group('g', 10, 10, 500, 400, 'gg');
    const seen = obstaclesSeen(
      [node('a', 5, 5, 'g'), node('b', 600, 100, 'gg'), node('x', 600, 300)], [gg, g], 'a', 'b');
    expect(seen).toEqual([rect(600, 300)]);
  });

  test('STRAIGHT edge is unchanged', () => {
    const pts = points(route([node('a', 0, 0), node('b', 400, 0), node('x', 200, -10)], [], EdgeRouting.ROUTING_STRAIGHT));
    expect(pts.length).toBe(2);
  });

  test('ORTHOGONAL with no other boxes equals the old L route', () => {
    const pts = points(route([node('a', 0, 0), node('b', 300, 200)], [], O));
    const box = (x: number, y: number) => ({ minX: x, minY: y, maxX: x + 100, maxY: y + 50 });
    const old = edgeRouter.routeOrthogonal(box(0, 0), box(300, 200)).map(p => ({ x: p.x, y: p.y }));
    expect(pts).toEqual(old);
  });
});
