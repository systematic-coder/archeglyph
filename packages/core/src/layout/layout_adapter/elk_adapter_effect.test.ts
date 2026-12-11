// SPDX-License-Identifier: MPL-2.0

import { describe, expect, test } from 'bun:test';
import ELK from 'elkjs';
import { Effect } from 'effect';
import { create } from '@bufbuild/protobuf';
import { BoxLayoutSchema, ElementLayoutSchema, Vec2Schema, type Vec2 } from '@archeglyph/proto/gen/style_pb';
import { init } from '@archeglyph/proto/util/init';
import { ResolvedDiagram } from '../../resolver/resolved_diagram';
import { ResolvedEdge } from '../../resolver/resolved_edge';
import { ResolvedGroup } from '../../resolver/resolved_group';
import { ResolvedNode } from '../../resolver/resolved_node';
import { LayoutError } from '../layout_error';
import { elkFrom } from '../elk_service/impl';
import { ElkAdapterImpl, elkAdapterE } from './impl';

const vec = (x: number, y: number) => create(Vec2Schema, { x, y });
const byId = <T extends { id: string }>(items: T[]): Record<string, T> =>
  Object.fromEntries(items.map((item) => [item.id, item]));

const node = (id: string, opts: { parentGroup?: string; at?: Vec2 } = {}) => init(new ResolvedNode(), {
  id, shape: {} as never, typography: {} as never, label: [],
  ...(opts.parentGroup === undefined ? {} : { parentGroup: opts.parentGroup }),
  ...(opts.at === undefined ? {} : { layout: create(ElementLayoutSchema, { position: opts.at, size: vec(120, 40) }) }),
});

const group = (id: string, opts: { at?: Vec2; parentGroup?: string } = {}) => init(new ResolvedGroup(), {
  id, shape: {} as never, typography: {} as never, label: [], isSuperNode: false, hiddenDescendantCount: 0,
  ...(opts.parentGroup === undefined ? {} : { parentGroup: opts.parentGroup }),
  ...(opts.at === undefined ? {} : { layout: create(BoxLayoutSchema, { position: opts.at }) }),
});

const edge = (id: string, source: string, target: string) =>
  init(new ResolvedEdge(), { id, source, target, label: [], connection: {} as never, typography: {} as never });

const diagram = (parts: {
  nodes?: ResolvedNode[]; groups?: ResolvedGroup[]; edges?: ResolvedEdge[];
}) => init(new ResolvedDiagram(), {
  id: 'd', annotations: {}, groups: byId(parts.groups ?? []), nodes: byId(parts.nodes ?? []), edges: byId(parts.edges ?? []),
});

// Three fixtures: a plain chain, a nested group, and a pinned group whose
// unpinned child is seeded against its anchor.
const fixtures: Array<[string, () => ResolvedDiagram, Map<string, Vec2>]> = [
  ['plain chain', () => diagram({
    nodes: [node('a'), node('b')],
    edges: [edge('a__b', 'a', 'b')],
  }), new Map()],
  ['nested group', () => diagram({
    groups: [group('g')],
    nodes: [node('a', { parentGroup: 'g' }), node('b', { parentGroup: 'g' }), node('c')],
    edges: [edge('a__b', 'a', 'b'), edge('a__c', 'a', 'c')],
  }), new Map()],
  ['pinned group with seeded child', () => diagram({
    groups: [group('g', { at: vec(100, 50) })],
    nodes: [node('inside', { parentGroup: 'g' }), node('hub', { at: vec(400, 50) })],
    edges: [edge('inside__hub', 'inside', 'hub')],
  }), new Map([['g', vec(100, 50)], ['hub', vec(400, 50)]])],
];

const asPlain = (value: unknown) => JSON.parse(JSON.stringify(value));

describe('elkAdapterE determinism', () => {
  for (const [name, build, pinned] of fixtures) {
    test(`runLayout facade equals the Effect path: ${name}`, async () => {
      const elk = new ELK();
      const facade = await new ElkAdapterImpl(elk).runLayout(build());
      const effect = await Effect.runPromise(
        elkAdapterE.runLayout(build()).pipe(Effect.provide(elkFrom(elk))),
      );

      expect(facade.kind).toBe('ok');
      if (facade.kind !== 'ok') { throw new Error('unreachable'); }
      expect(asPlain(effect)).toEqual(asPlain(facade.value));
    });

    test(`seedPositions facade equals the Effect path: ${name}`, async () => {
      const elk = new ELK();
      const facade = await new ElkAdapterImpl(elk).seedPositions(build(), pinned);
      const effect = await Effect.runPromise(
        elkAdapterE.seedPositions(build(), pinned).pipe(Effect.provide(elkFrom(elk))),
      );

      expect(effect.size).toBeGreaterThan(0);
      expect(asPlain([...effect.entries()])).toEqual(asPlain([...facade.entries()]));
    });
  }
});

describe('ElkAdapterImpl failure behaviour', () => {
  const boom = new Error('boom');
  const rejecting = { layout: async () => { throw boom; } } as never;

  test('seedPositions facade still rejects with the raw error when elk.layout rejects', async () => {
    const pinnedFixture = fixtures[2];
    await expect(new ElkAdapterImpl(rejecting).seedPositions(pinnedFixture[1](), pinnedFixture[2]))
      .rejects.toBe(boom);
  });

  test('runLayout facade returns Err(LayoutError) when elk.layout rejects', async () => {
    const result = await new ElkAdapterImpl(rejecting).runLayout(fixtures[0][1]());

    expect(result.kind).toBe('err');
    if (result.kind !== 'err') { throw new Error('unreachable'); }
    expect(result.error).toBeInstanceOf(LayoutError);
    expect(result.error.message).toBe('boom');
  });
});
