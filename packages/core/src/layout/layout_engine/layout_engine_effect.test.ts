// SPDX-License-Identifier: MPL-2.0

import { describe, expect, test } from 'bun:test';
import { Effect } from 'effect';
import { create } from '@bufbuild/protobuf';
import { BoxLayoutSchema, ElementLayoutSchema, Vec2Schema, type Vec2 } from '@archeglyph/proto/gen/style_pb';
import { Ok, type Result } from '@archeglyph/proto/util/result';
import { init } from '@archeglyph/proto/util/init';
import { ResolvedDiagram } from '../../resolver/resolved_diagram';
import { ResolvedEdge } from '../../resolver/resolved_edge';
import { ResolvedNode } from '../../resolver/resolved_node';
import { LaidOutDiagram } from '../laid_out_diagram';
import { LaidOutNode } from '../laid_out_node';
import { LayoutError } from '../layout_error';
import type { LayoutAdapter } from '../layout_adapter';
import { LayoutRequest } from '../layout_request';
import { LayoutAdapterService, adapterFromPromise } from '../layout_service';
import { LayoutEngineImpl } from './impl';
import { toPromiseResult } from '../../effect_compat';

const byId = <T extends { id: string }>(items: T[]): Record<string, T> =>
  Object.fromEntries(items.map((item: T): [string, T] => [item.id, item]));

const vec = (x: number, y: number): Vec2 => create(Vec2Schema, { x, y });

const node = (id: string, position?: Vec2): ResolvedNode => init(new ResolvedNode(), {
  id, shape: {} as any, typography: {} as any,
  ...(position === undefined ? {} : { layout: create(ElementLayoutSchema, { position, size: vec(80, 40) }) }),
});

/** Fresh objects on every call: the engine mutates what runLayout returns. */
function stubAdapter(seeded: Map<string, Vec2>): LayoutAdapter {
  return {
    async seedPositions() {
      return new Map(seeded);
    },
    async runLayout(diagram) {
      const nodes = Object.fromEntries(Object.values(diagram.nodes).map(n => [n.id, init(new LaidOutNode(), {
        id: n.id, position: vec(7, 9), size: vec(80, 40), shape: n.shape, typography: n.typography, label: n.label,
      })]));
      return Ok(init(new LaidOutDiagram(), {
        id: diagram.id, canvas: diagram.canvas, nodes, edges: {}, groups: {}, annotations: {},
      }));
    },
  };
}

const runEffect = (adapter: LayoutAdapter, request: LayoutRequest) =>
  toPromiseResult(new LayoutEngineImpl(adapter).layoutE(request).pipe(
    Effect.provideService(LayoutAdapterService, adapterFromPromise(adapter)),
  ));

const fixtures: { name: string; diagram: ResolvedDiagram; seeded: Map<string, Vec2> }[] = [
  {
    name: 'nothing pinned: runLayout path',
    diagram: init(new ResolvedDiagram(), {
      id: 'unpinned', canvas: {} as any,
      nodes: byId([node('a'), node('b')]),
      groups: {}, annotations: {},
      edges: byId([init(new ResolvedEdge(), { id: 'e', source: 'a', target: 'b', connection: {} as any, typography: {} as any } as any)]),
    }),
    seeded: new Map(),
  },
  {
    name: 'some pinned: seedPositions path',
    diagram: init(new ResolvedDiagram(), {
      id: 'partial', canvas: {} as any,
      nodes: byId([node('pinned', vec(10, 20)), node('newcomer')]),
      groups: {}, annotations: {}, edges: {},
    }),
    seeded: new Map([['newcomer', vec(50, 60)]]),
  },
];

describe('LayoutEngine Effect path (layoutE)', () => {
  for (const fixture of fixtures) {
    test(`layoutE equals the Promise facade: ${fixture.name}`, async () => {
      const request = init(new LayoutRequest(), { diagram: fixture.diagram });
      const adapter = stubAdapter(fixture.seeded);
      const facade = await new LayoutEngineImpl(adapter).layout(request);
      const effect = await runEffect(adapter, request);
      expect(effect).toEqual(facade);
      expect(facade.kind).toBe('ok');
    });
  }

  test('facade resolves Err(LayoutError) when seedPositions rejects (does not reject)', async () => {
    const adapter: LayoutAdapter = {
      async seedPositions() {
        throw new Error('elk exploded');
      },
      async runLayout() {
        throw new Error('runLayout must not be reached');
      },
    };
    const diagram = fixtures[1]!.diagram;
    const result: Result<LaidOutDiagram, LayoutError> = await new LayoutEngineImpl(adapter).layout(
      init(new LayoutRequest(), { diagram }),
    );
    expect(result.kind).toBe('err');
    if (result.kind === 'err') {
      expect(result.error).toBeInstanceOf(LayoutError);
      expect(result.error.message).toBe('elk exploded');
    }
  });
});
