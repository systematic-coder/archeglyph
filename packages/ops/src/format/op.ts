// SPDX-License-Identifier: MPL-2.0

import { Effect } from 'effect';
import { resolve } from 'node:path';
import { effectOp, type Operation, type OpContext } from '../op';
import { failFor } from '../op_error';
import { readText } from '../op_effect';
import { loadDiagramE, loadStylesheetE, loadThemeE } from '@archeglyph/core/loaders';
import { DiagramSchema } from '@archeglyph/proto/gen/content_pb';
import { StylesheetSchema } from '@archeglyph/proto/gen/style_pb';
import { ThemeSchema } from '@archeglyph/proto/gen/theme_pb';
import { toJson } from '@archeglyph/proto/util/json';
import { type FormatParams, formatParamsSchema } from './format_params';
import { FormatOutput } from './format_output';
import { init } from '@archeglyph/proto/util/init';

const fail = failFor('format');

export const formatOp: Operation<FormatParams, FormatOutput> = effectOp<FormatParams, FormatOutput>({
  name: 'format',
  description: 'Pretty-print a diagram, stylesheet, or theme file as canonical JSON',
  params: formatParamsSchema as unknown as Operation<FormatParams, FormatOutput>['params'],
  format: (o) => o.json,
  exitCode: (_o) => 0,
  run: Effect.fn('format.run')(function* (params: FormatParams, ctx: OpContext) {
    const absPath = resolve(ctx.projectRoot, params.file);
    const text = yield* readText(fail, 'dispatch', absPath);

    let json: string;
    if (params.file.endsWith('.diag.json')) {
      const diagram = yield* loadDiagramE(text).pipe(Effect.mapError((e) => fail('parse', e)));
      json = toJson(DiagramSchema, diagram);
    } else if (params.file.endsWith('.style.json')) {
      const stylesheet = yield* loadStylesheetE(text).pipe(Effect.mapError((e) => fail('parse', e)));
      json = toJson(StylesheetSchema, stylesheet);
    } else if (params.file.endsWith('.theme.json')) {
      const theme = yield* loadThemeE(text).pipe(Effect.mapError((e) => fail('parse', e)));
      json = toJson(ThemeSchema, theme);
    } else {
      return yield* Effect.fail(fail('dispatch', new Error(`unrecognised extension: ${params.file}`)));
    }

    return init(new FormatOutput(), { json });
  }),
});
