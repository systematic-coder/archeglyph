// SPDX-License-Identifier: MPL-2.0

import { Effect } from 'effect';
import { resolve } from 'node:path';
import type { Stylesheet } from '@archeglyph/proto/gen/style_pb';
import type { Delta } from '@archeglyph/proto/gen/content_pb';
import { effectOp, type Operation, type OpContext } from '../op';
import { failFor } from '../op_error';
import { readText, writeText, pathExists } from '../op_effect';
import { loadDeltaE, loadDiagramE, loadStylesheetE } from '@archeglyph/core/loaders';
import { renderPipelineDetailedE } from '@archeglyph/core/pipeline';
import { seedComponentBindings } from '@archeglyph/core/resolver/seed_bindings';
import { create } from '@bufbuild/protobuf';
import { StylesheetSchema } from '@archeglyph/proto/gen/style_pb';
import { LayoutEngineImpl } from '@archeglyph/core/layout/layout_engine';
import { ElkAdapterImpl } from '@archeglyph/core/layout/layout_adapter';
import { LayoutEngineService, engineFromPromise } from '@archeglyph/core/layout/layout_service';
import { acquireNodeElk } from '@archeglyph/core/layout/elk_host_node';
import { type RenderParams, renderParamsSchema } from './render_params';
import { RenderOutput } from './render_output';
import { deriveDefaultStylePath, deriveOutPath } from '../style_path';
import { STYLE_SCHEMA_VERSION } from '@archeglyph/proto/schema_version';
import { init } from '@archeglyph/proto/util/init';
import { resolveThemes } from '../themes/resolve_themes';

const fail = failFor('render');

const renderBody = Effect.fn('render.run')(function* (params: RenderParams, ctx: OpContext) {
  const diagramPath = resolve(ctx.projectRoot, params.diagram);
  const diagramText = yield* readText(fail, 'load', diagramPath);
  const diagram = yield* loadDiagramE(diagramText).pipe(Effect.mapError((e) => fail('load', e)));

  const stylePath = params.style !== undefined
    ? resolve(ctx.projectRoot, params.style)
    : deriveDefaultStylePath(diagramPath);
  const styleExists = params.style !== undefined || (yield* pathExists(stylePath));
  let stylesheet: Stylesheet | undefined;
  if (styleExists) {
    const styleText = yield* readText(fail, 'load', stylePath);
    stylesheet = yield* loadStylesheetE(styleText).pipe(Effect.mapError((e) => fail('load', e)));
  }

  const themes = yield* resolveThemes(
    stylesheet?.themes ?? {},
    params.theme,
    ctx.projectRoot,
  ).pipe(Effect.mapError((e) => fail('load', e)));

  let delta: Delta | undefined;
  if (params.delta !== undefined) {
    const deltaText = yield* readText(fail, 'load', resolve(ctx.projectRoot, params.delta));
    delta = yield* loadDeltaE(deltaText).pipe(Effect.mapError((e) => fail('load', e)));
  }

  // Fill any missing component bindings from the theme's declared defaults,
  // so a diagram with no style file renders the same here as it does in the
  // editor. The resolver itself assumes nothing.
  //
  // Skipped on the delta path: the union does not exist yet, so
  // renderPipeline seeds it after merging.
  const seeded = delta === undefined
    ? seedComponentBindings(diagram, stylesheet ?? create(StylesheetSchema, { schemaVersion: STYLE_SCHEMA_VERSION }), themes.get('default'))
    : stylesheet;

  // TODO(effect): P4 replaces this with the LayoutEngineLive layer.
  const elk = yield* acquireNodeElk;
  const engine = engineFromPromise(new LayoutEngineImpl(new ElkAdapterImpl(elk)));
  // REVIEWED BEHAVIOUR CHANGE: the pipeline's stage and detail are passed as
  // `<stage>: <detail>`; the stage is not repeated by the wrapping OpError.
  const detailed = yield* renderPipelineDetailedE(diagram, seeded, themes, delta).pipe(
    Effect.mapError((e) => fail(e.stage, new Error(e.detail ?? e.stage))),
    Effect.provideService(LayoutEngineService, engine),
  );
  if (detailed.frameMessage !== undefined) { ctx.logger.warn(detailed.frameMessage); }

  const outPath = resolve(ctx.projectRoot, params.out ?? deriveOutPath(params.diagram));
  yield* writeText(fail, 'write', outPath, detailed.svg);
  const bytesWritten = Buffer.byteLength(detailed.svg, 'utf8');

  return init(new RenderOutput(), { svg: detailed.svg, outPath, bytesWritten });
});

/** The ELK worker is acquired and terminated inside this scope, so it is gone when the render finishes. */
export const renderEffect = (params: RenderParams, ctx: OpContext) =>
  renderBody(params, ctx).pipe(Effect.scoped);

export const renderOp: Operation<RenderParams, RenderOutput> = effectOp<RenderParams, RenderOutput>({
  name: 'render',
  description: 'Render a diagram file to SVG',
  params: renderParamsSchema as unknown as Operation<RenderParams, RenderOutput>['params'],
  format: (o) => `wrote ${o.bytesWritten} bytes to ${o.outPath}`,
  run: renderEffect,
});
