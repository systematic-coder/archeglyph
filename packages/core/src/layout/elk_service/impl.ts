// SPDX-License-Identifier: MPL-2.0

import { Context, Effect, Layer, type Scope } from 'effect';
import type { ELK, ElkNode } from 'elkjs';
import { LayoutError } from '../layout_error';
import { init } from '@archeglyph/proto/util/init';

export interface ElkShape {
  readonly layout: (graph: ElkNode) => Effect.Effect<ElkNode, LayoutError>;
}

export class Elk extends Context.Service<Elk, ElkShape>()('@archeglyph/Elk') {}

const toLayoutError = (e: unknown): LayoutError =>
  init(new LayoutError(), { message: e instanceof Error ? e.message : String(e) });

const serviceOf = (elk: ELK): ElkShape => ({
  layout: (graph) => Effect.tryPromise({ try: () => elk.layout(graph), catch: toLayoutError }),
});

/** NON-owning: tests and the editor share one ELK instance; this layer never terminates it. */
export const elkFrom = (elk: ELK): Layer.Layer<Elk> => Layer.succeed(Elk, serviceOf(elk));

/** Owning: terminates the worker when the enclosing scope closes. */
export const acquireElk = (create: () => ELK): Effect.Effect<ELK, never, Scope.Scope> =>
  Effect.acquireRelease(Effect.sync(create), (elk) => Effect.sync(() => elk.terminateWorker()));

/** Owning layer: the worker lives as long as the layer and is terminated at layer teardown. */
export const elkLayer = (create: () => ELK): Layer.Layer<Elk> =>
  Layer.effect(Elk, Effect.map(acquireElk(create), serviceOf));
