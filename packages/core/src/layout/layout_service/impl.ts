// SPDX-License-Identifier: MPL-2.0

import { Context, Effect } from 'effect';
import type { Vec2 } from '@archeglyph/proto/gen/style_pb';
import { init } from '@archeglyph/proto/util/init';
import { fromCoreResult } from '../../effect_compat';
import type { LayoutAdapter } from '../layout_adapter';
import type { LaidOutDiagram } from '../laid_out_diagram';
import { LayoutError } from '../layout_error';
import type { LayoutEngine } from '../layout_engine';
import type { LayoutRequest } from '../layout_request';
import type { ResolvedDiagram } from '../../resolver/resolved_diagram';

export class LayoutAdapterService extends Context.Service<LayoutAdapterService, {
  readonly seedPositions: (diagram: ResolvedDiagram, pinned: Map<string, Vec2>) => Effect.Effect<Map<string, Vec2>, LayoutError>;
  readonly runLayout: (diagram: ResolvedDiagram) => Effect.Effect<LaidOutDiagram, LayoutError>;
}>()('@archeglyph/LayoutAdapter') {}

export class LayoutEngineService extends Context.Service<LayoutEngineService, {
  readonly layout: (req: LayoutRequest) => Effect.Effect<LaidOutDiagram, LayoutError>;
}>()('@archeglyph/LayoutEngine') {}

type LayoutAdapterShape = Context.Service.Shape<typeof LayoutAdapterService>;
type LayoutEngineShape = Context.Service.Shape<typeof LayoutEngineService>;

/** Any rejection or throw from the Promise interface becomes a LayoutError. */
const toLayoutError = (e: unknown): LayoutError => {
  const message = e instanceof Error ? e.message : String(e);
  return init(new LayoutError(), { message });
};

/** Wrap the (unchanged) LayoutAdapter Promise interface as the LayoutAdapterService shape. */
export const adapterFromPromise = (adapter: LayoutAdapter): LayoutAdapterShape => ({
  seedPositions: (diagram, pinned) =>
    Effect.tryPromise({ try: () => adapter.seedPositions(diagram, pinned), catch: toLayoutError }),
  runLayout: (diagram) =>
    Effect.tryPromise({ try: () => adapter.runLayout(diagram), catch: toLayoutError }).pipe(
      Effect.flatMap(fromCoreResult),
    ),
});

/** Wrap the (unchanged) LayoutEngine Promise interface as the LayoutEngineService shape. */
export const engineFromPromise = (engine: LayoutEngine): LayoutEngineShape => ({
  layout: (req) =>
    Effect.tryPromise({ try: () => engine.layout(req), catch: toLayoutError }).pipe(
      Effect.flatMap(fromCoreResult),
    ),
});
