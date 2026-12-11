// SPDX-License-Identifier: MPL-2.0

import { describe, expect, test } from 'bun:test';
import ELK from 'elkjs';
import { Effect } from 'effect';
import { create } from '@bufbuild/protobuf';
import { ElementLayoutSchema, Vec2Schema, type Vec2 } from '@archeglyph/proto/gen/style_pb';
import { init } from '@archeglyph/proto/util/init';
import { ResolvedDiagram } from '../resolver/resolved_diagram';
import { ResolvedEdge } from '../resolver/resolved_edge';
import { ResolvedNode } from '../resolver/resolved_node';
import { elkFrom } from './elk_service/impl';
import { seedNewcomers, seedNewcomersE } from './seed_newcomers';

const vec = (x: number, y: number) => create(Vec2Schema, { x, y });

const node = (id: string, at?: { x: number; y: number }) => init(new ResolvedNode(), {
  id, shape: {} as never, typography: {} as never, label: [],
  ...(at === undefined ? {} : { layout: create(ElementLayoutSchema, { position: vec(at.x, at.y), size: vec(120, 40) }) }),
});

const edge = (id: string, source: string, target: string) =>
  init(new ResolvedEdge(), { id, source, target, label: [], connection: {} as never, typography: {} as never });

const entries = (seeded: Map<string, Vec2>) =>
  [...seeded.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([id, at]) => [id, at.x, at.y]);

// Fixture 1: three newcomers hanging off one pinned hub (the seed_spread shape).
const hubFan = () => init(new ResolvedDiagram(), {
  id: 'hub-fan', canvas: {} as never, annotations: {}, groups: {},
  nodes: {
    hub: node('hub', { x: 100, y: 100 }),
    a: node('a'), b: node('b'), c: node('c'),
  },
  edges: {
    hub__a: edge('hub__a', 'hub', 'a'),
    hub__b: edge('hub__b', 'hub', 'b'),
    hub__c: edge('hub__c', 'hub', 'c'),
  },
});
const hubFanPins = new Map<string, Vec2>([['hub', vec(100, 100)]]);

// Fixture 2: one anchored chain (hub -> p -> q) plus an unanchored pair (x - y),
// so both the ELK path and the no-anchor fallback path run in one call.
const mixed = () => init(new ResolvedDiagram(), {
  id: 'mixed', canvas: {} as never, annotations: {}, groups: {},
  nodes: {
    hub: node('hub', { x: 0, y: 0 }),
    p: node('p'), q: node('q'), x: node('x'), y: node('y'),
  },
  edges: {
    hub__p: edge('hub__p', 'hub', 'p'),
    p__q: edge('p__q', 'p', 'q'),
    x__y: edge('x__y', 'x', 'y'),
  },
});
const mixedPins = new Map<string, Vec2>([['hub', vec(0, 0)]]);

describe('seedNewcomersE determinism', () => {
  const fixtures: [string, () => ResolvedDiagram, Map<string, Vec2>][] = [
    ['hub fan', hubFan, hubFanPins],
    ['anchored chain plus unanchored pair', mixed, mixedPins],
  ];

  for (const [name, make, pins] of fixtures) {
    test(`facade and Effect path agree on: ${name}`, async () => {
      // Not terminated: under bun elkjs falls back to a worker without terminate(); existing tests do the same.
      const viaFacade = await seedNewcomers(make(), pins, new ELK());
      const viaEffect = await Effect.runPromise(
        seedNewcomersE(make(), pins).pipe(Effect.provide(elkFrom(new ELK()))),
      );

      expect(entries(viaFacade).length).toBeGreaterThan(0);
      expect(entries(viaEffect)).toEqual(entries(viaFacade));
    });
  }
});
