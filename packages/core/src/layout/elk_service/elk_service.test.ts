// SPDX-License-Identifier: MPL-2.0

import { expect, test } from 'bun:test';
import { Effect } from 'effect';
import type { ELK, ElkNode } from 'elkjs';
import { it } from '../../../../../test/lib/effect';
import { LayoutError } from '../layout_error';
import { Elk, acquireElk, elkFrom } from './impl';
import { acquireNodeElk, ElkNodeLive } from '../elk_host_node/impl';

const graph: ElkNode = {
  id: 'root',
  children: [
    { id: 'a', width: 10, height: 10 },
    { id: 'b', width: 10, height: 10 },
  ],
  edges: [],
};

const fakeElk = (layout: (g: ElkNode) => Promise<ElkNode>, terminate: () => void = () => {}): ELK =>
  ({ layout, terminateWorker: terminate }) as unknown as ELK;

it.effect('elkFrom provides a layout that returns the elk result', () => {
  const result: ElkNode = { id: 'root', children: [{ id: 'a', x: 1, y: 2 }] };
  const layer = elkFrom(fakeElk(() => Promise.resolve(result)));
  return Effect.gen(function* () {
    const elk = yield* Elk;
    const out = yield* elk.layout(graph);
    expect(out).toBe(result);
  }).pipe(Effect.provide(layer));
});

it.effect('elkFrom maps a rejecting elk to LayoutError with the same message', () => {
  const layer = elkFrom(fakeElk(() => Promise.reject(new Error('boom'))));
  return Effect.gen(function* () {
    const elk = yield* Elk;
    const err = yield* Effect.flip(elk.layout(graph));
    expect(err).toBeInstanceOf(LayoutError);
    expect(err.message).toBe('boom');
  }).pipe(Effect.provide(layer));
});

test('acquireElk terminates exactly once on scope exit; acquireNodeElk lays out a 2-node graph in scope', async () => {
  let terminated = 0;
  const spy = fakeElk(() => Promise.resolve(graph), () => {
    terminated += 1;
  });
  await Effect.runPromise(
    Effect.scoped(
      Effect.gen(function* () {
        const elk = yield* acquireElk(() => spy);
        expect(terminated).toBe(0);
        expect(elk).toBe(spy);
      }),
    ),
  );
  expect(terminated).toBe(1);

  const laidOut = await Effect.runPromise(
    Effect.scoped(
      Effect.gen(function* () {
        const elk = yield* acquireNodeElk;
        return yield* Effect.promise(() => elk.layout(graph));
      }),
    ),
  );
  expect(laidOut.children?.length).toBe(2);
}, 15000);

it.effect(
  'ElkNodeLive provides a working layout with the real node worker',
  () =>
    Effect.gen(function* () {
      const elk = yield* Elk;
      const out = yield* elk.layout(graph);
      expect(out.children?.length).toBe(2);
    }).pipe(Effect.provide(ElkNodeLive)),
  15000,
);
