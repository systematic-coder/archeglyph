// SPDX-License-Identifier: MPL-2.0

import { Effect } from 'effect';
import { type Delta, type Diagram } from '@archeglyph/proto/gen/content_pb';
import { type Stylesheet } from '@archeglyph/proto/gen/style_pb';
import { type Theme } from '@archeglyph/proto/gen/theme_pb';
import { type Result } from '@archeglyph/proto/util/result';
import { LayoutEngineService, engineFromPromise } from '../layout/layout_service';
import { type LayoutEngine } from '../layout/layout_engine';
import { SvgRendererImpl } from '../renderer/svg_renderer';
import { frameOverflow, frameOverflowMessage } from '../renderer/svg_painter';
import { fromCoreResult, toPromiseResult } from '../effect_compat';
import { PipelineError } from './pipeline_error';
import { scenePipelineE } from './scene_pipeline';
import { init } from '@archeglyph/proto/util/init';

export interface DetailedRender {
  readonly svg: string;
  readonly frameOverflow: boolean;
  // Set exactly when frameOverflow is true.
  readonly frameMessage: string | undefined;
}

// The renderer is synchronous: it is called plainly and its Result is lifted
// into the error channel at this call site.
export const renderPipelineDetailedE = (
  diagram: Diagram,
  stylesheet: Stylesheet | undefined,
  themes: ReadonlyMap<string, Theme>,
  delta?: Delta,
): Effect.Effect<DetailedRender, PipelineError, LayoutEngineService> =>
  Effect.gen(function* () {
    const scene = yield* scenePipelineE(diagram, stylesheet, themes, delta);
    const svg = yield* fromCoreResult(new SvgRendererImpl().render(scene)).pipe(
      Effect.mapError((e) => init(new PipelineError(), { stage: 'render', detail: e.message })),
    );
    return {
      svg,
      frameOverflow: frameOverflow(scene),
      frameMessage: frameOverflowMessage(scene),
    };
  });

export const renderPipelineE = (
  diagram: Diagram,
  stylesheet: Stylesheet | undefined,
  themes: ReadonlyMap<string, Theme>,
  delta?: Delta,
): Effect.Effect<string, PipelineError, LayoutEngineService> =>
  renderPipelineDetailedE(diagram, stylesheet, themes, delta).pipe(Effect.map((detailed) => detailed.svg));

export async function renderPipelineDetailed(diagram: Diagram, stylesheet: Stylesheet | undefined, themes: ReadonlyMap<string, Theme>, layoutEngine: LayoutEngine, delta?: Delta): Promise<Result<DetailedRender, PipelineError>> {
  return toPromiseResult(
    renderPipelineDetailedE(diagram, stylesheet, themes, delta).pipe(
      Effect.provideService(LayoutEngineService, engineFromPromise(layoutEngine)),
    ),
  );
}

export async function renderPipeline(diagram: Diagram, stylesheet: Stylesheet | undefined, themes: ReadonlyMap<string, Theme>, layoutEngine: LayoutEngine, delta?: Delta): Promise<Result<string, PipelineError>> {
  return toPromiseResult(
    renderPipelineE(diagram, stylesheet, themes, delta).pipe(
      Effect.provideService(LayoutEngineService, engineFromPromise(layoutEngine)),
    ),
  );
}
