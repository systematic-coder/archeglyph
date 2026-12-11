// SPDX-License-Identifier: MPL-2.0

import { create } from '@bufbuild/protobuf';
import { Effect } from 'effect';
import { type Delta, type Diagram } from '@archeglyph/proto/gen/content_pb';
import { type Stylesheet, StylesheetSchema } from '@archeglyph/proto/gen/style_pb';
import { type Theme } from '@archeglyph/proto/gen/theme_pb';
import { type Result } from '@archeglyph/proto/util/result';
import { type LayoutEngine } from '../layout/layout_engine';
import { LayoutRequest } from '../layout/layout_request';
import { type LaidOutDiagram } from '../layout/laid_out_diagram';
import { LayoutEngineService, engineFromPromise } from '../layout/layout_service';
import { type DeltaOverlay } from '../delta/delta_overlay';
import { applyDiffPalette } from '../delta/diff_palette';
import { mergeDelta } from '../delta/merge_delta';
import { seedComponentBindings } from '../resolver/seed_bindings';
import { fromCoreResult, toPromiseResult } from '../effect_compat';
import { PipelineError } from './pipeline_error';
import { resolvePipeline } from './resolve_pipeline';
import { init } from '@archeglyph/proto/util/init';
import { STYLE_SCHEMA_VERSION } from '@archeglyph/proto/schema_version';

// Effect programs over the same pipeline. The sync steps (resolvePipeline,
// mergeDelta, seedComponentBindings, applyDiffPalette) are called plainly; only
// the layout engine is a service, supplied by the caller.

export const layoutPipelineE = (
  diagram: Diagram,
  stylesheet: Stylesheet | undefined,
  themes: ReadonlyMap<string, Theme>,
): Effect.Effect<LaidOutDiagram, PipelineError, LayoutEngineService> =>
  Effect.gen(function* () {
    const resolved = yield* fromCoreResult(resolvePipeline(diagram, stylesheet, themes));
    const engine = yield* LayoutEngineService;
    return yield* engine.layout(init(new LayoutRequest(), { diagram: resolved })).pipe(
      Effect.mapError((e) => init(new PipelineError(), { stage: 'layout', detail: e.message })),
    );
  });

// Everything a scene needs before it is drawn. Shared so the SVG renderer and
// the editor canvas lay out the same diagram from the same delta.
export const scenePipelineE = (
  diagram: Diagram,
  stylesheet: Stylesheet | undefined,
  themes: ReadonlyMap<string, Theme>,
  delta?: Delta,
): Effect.Effect<LaidOutDiagram, PipelineError, LayoutEngineService> =>
  Effect.gen(function* () {
    // Seeding must run on the union: a restored element is absent from the
    // caller's diagram, so seeding there would leave it with no component.
    let target: Diagram = diagram;
    let sheet: Stylesheet | undefined = stylesheet;
    let overlay: DeltaOverlay | undefined;
    if (delta !== undefined) {
      overlay = mergeDelta(diagram, delta);
      target = overlay.diagram;
      sheet = seedComponentBindings(
        overlay.diagram,
        stylesheet ?? create(StylesheetSchema, { schemaVersion: STYLE_SCHEMA_VERSION }),
        themes.get('default'),
      );
    }

    const laid = yield* layoutPipelineE(target, sheet, themes);

    // After layout: colours are token references until resolvePipeline's last
    // stage, and the treatment changes no geometry.
    return overlay === undefined
      ? laid
      : applyDiffPalette(laid, overlay, themes.get('default')?.tokens);
  });

export async function scenePipeline(diagram: Diagram, stylesheet: Stylesheet | undefined, themes: ReadonlyMap<string, Theme>, layoutEngine: LayoutEngine, delta?: Delta): Promise<Result<LaidOutDiagram, PipelineError>> {
  return toPromiseResult(
    scenePipelineE(diagram, stylesheet, themes, delta).pipe(
      Effect.provideService(LayoutEngineService, engineFromPromise(layoutEngine)),
    ),
  );
}

export async function layoutPipeline(diagram: Diagram, stylesheet: Stylesheet | undefined, themes: ReadonlyMap<string, Theme>, layoutEngine: LayoutEngine): Promise<Result<LaidOutDiagram, PipelineError>> {
  return toPromiseResult(
    layoutPipelineE(diagram, stylesheet, themes).pipe(
      Effect.provideService(LayoutEngineService, engineFromPromise(layoutEngine)),
    ),
  );
}
