// SPDX-License-Identifier: MPL-2.0

import { Effect } from 'effect';
import { resolve } from 'node:path';
import type { Theme } from '@archeglyph/proto/gen/theme_pb';
import type { Stylesheet } from '@archeglyph/proto/gen/style_pb';
import { effectOp, type Operation, type OpContext } from '../op';
import { failFor } from '../op_error';
import { readText, pathExists, fromResult, fromResultPromise } from '../op_effect';
import { loadDiagram, loadStylesheet, loadTheme } from '@archeglyph/core/loaders';
import { ValidatorImpl } from '@archeglyph/core/validator/validator';
import { ValidateRequest } from '@archeglyph/core/validator/validate_request';
import { resolvePipeline } from '@archeglyph/core/pipeline';
import { seedComponentBindings } from '@archeglyph/core/resolver/seed_bindings';
import { create } from '@bufbuild/protobuf';
import { StylesheetSchema } from '@archeglyph/proto/gen/style_pb';
import { type ValidateParams, validateParamsSchema } from './validate_params';
import { ValidateOutput } from './validate_output';
import { deriveDefaultStylePath } from '../style_path';
import { STYLE_SCHEMA_VERSION } from '@archeglyph/proto/schema_version';
import { init } from '@archeglyph/proto/util/init';
import { resolveThemesEffect } from '../themes/resolve_themes';

const fail = failFor('validate');

export const validateOp: Operation<ValidateParams, ValidateOutput> = effectOp<ValidateParams, ValidateOutput>({
  name: 'validate',
  description: 'Validate a diagram file for structural correctness',
  params: validateParamsSchema as unknown as Operation<ValidateParams, ValidateOutput>['params'],
  format: (o) => o.passed ? 'diagram is valid' : `${o.violations.length} violation(s) found`,
  exitCode: (o) => o.passed ? 0 : 1,
  run: Effect.fn('validate.run')(function* (params: ValidateParams, ctx: OpContext) {
    const stagesRun: string[] = [];

    const diagramText = yield* readText(fail, 'load', resolve(ctx.projectRoot, params.diagram));
    const diagram = yield* fromResultPromise(fail, 'load', () => loadDiagram(diagramText));
    stagesRun.push('load');

    const stylePath = params.style !== undefined
      ? resolve(ctx.projectRoot, params.style)
      : deriveDefaultStylePath(resolve(ctx.projectRoot, params.diagram));
    let styleExists = params.style !== undefined;
    if (!styleExists) {
      styleExists = yield* pathExists(stylePath);
    }

    let stylesheet: Stylesheet | undefined;
    if (styleExists) {
      const styleText = yield* readText(fail, 'load', stylePath);
      stylesheet = yield* fromResultPromise(fail, 'load', () => loadStylesheet(styleText));
    }

    // After the stylesheet load: supplied, it brings the stylesheet-to-graph
    // reference checks, which cannot run on the diagram alone.
    const validated = yield* fromResult(
      fail,
      'validate',
      new ValidatorImpl().validate(init(new ValidateRequest(), { diagram, stylesheet })),
    );
    stagesRun.push('validate');

    const themes: Map<string, Theme> = yield* resolveThemesEffect(
      stylesheet?.themes ?? {},
      params.theme,
      ctx.projectRoot,
    ).pipe(Effect.mapError((e) => fail('load', e)));

    // Fill any missing component bindings from the theme's declared defaults,
    // so a diagram with no style file renders the same here as it does in the
    // editor. The resolver itself assumes nothing.
    const seeded = seedComponentBindings(diagram, stylesheet ?? create(StylesheetSchema, { schemaVersion: STYLE_SCHEMA_VERSION }), themes.get('default'));
    yield* fromResult(fail, (e) => e.stage, resolvePipeline(diagram, seeded, themes));
    stagesRun.push('resolve');

    const violations = validated.violations;
    const passed = violations.length === 0;
    return init(new ValidateOutput(), { violations, passed, stagesRun });
  }),
});
