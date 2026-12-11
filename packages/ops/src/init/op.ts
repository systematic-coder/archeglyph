// SPDX-License-Identifier: MPL-2.0

import { Effect } from 'effect';
import { resolve } from 'node:path';
import { create } from '@bufbuild/protobuf';
import { DiagramSchema, EdgeSchema, GraphSchema, LocalizationSchema, ElementSchema } from '@archeglyph/proto/gen/content_pb';
import { CONTENT_SCHEMA_VERSION } from '@archeglyph/proto/schema_version';
import { toJson } from '@archeglyph/proto/util/json';
import { effectOp, type Operation, type OpContext } from '../op';
import { failFor } from '../op_error';
import { pathExists, writeText } from '../op_effect';
import type { InitParams } from './init_params';
import { initParamsSchema } from './init_params';
import { InitOutput } from './init_output';
import { init } from '@archeglyph/proto/util/init';

const fail = failFor('init');

export const initOp: Operation<InitParams, InitOutput> = effectOp<InitParams, InitOutput>({
  name: 'init',
  description: 'Scaffold a new diagram file',
  params: initParamsSchema as unknown as Operation<InitParams, InitOutput>['params'],
  format: (o) => `wrote ${o.path}`,
  exitCode: () => 0,
  run: Effect.fn('init.run')(function* (params: InitParams, ctx: OpContext) {
    const path = resolve(ctx.projectRoot, `${params.name}.diag.json`);

    const exists = yield* pathExists(path);
    if (exists) {
      return yield* Effect.fail(fail('exists'));
    }

    const en = (source: string) => [create(LocalizationSchema, { locale: 'en', source })];
    const msg = create(DiagramSchema, {
      schemaVersion: CONTENT_SCHEMA_VERSION,
      id: params.name,
      title: en(params.name),
      graph: create(GraphSchema, {
        elements: {
          first: create(ElementSchema, { label: en('first') }),
          second: create(ElementSchema, { label: en('second') }),
        },
        edges: {
          first__second: create(EdgeSchema, { source: 'first', target: 'second' }),
        },
      }),
      metadata: { generator: 'archeglyph init', canonicalLocale: 'en' },
    });
    const json = toJson(DiagramSchema, msg);

    yield* writeText(fail, 'write', path, json);

    return init(new InitOutput(), { path });
  }),
});
