// SPDX-License-Identifier: MPL-2.0

import { describe, expect, test } from 'bun:test';
import { Effect } from 'effect';
import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { it, tmpDir } from '../../../../test/lib/effect';
import { createOpContext, type OpContext } from '../op';
import { OpError } from '../op_error';
import { validateOp } from './op';
import type { ValidateParams } from './validate_params';

const examplesDir = join(new URL('.', import.meta.url).pathname, '../../../../examples');
const examplesCtx = createOpContext(examplesDir);

const runValidate = (params: ValidateParams, ctx: OpContext) => {
  if (validateOp.run === undefined) throw new Error('validate has no Effect run');
  return validateOp.run(params, ctx);
};

describe('validate op error channel', () => {
  it.effect('missing diagram fails with a load-stage OpError', () => Effect.gen(function* () {
    const dir = yield* tmpDir();
    const err = yield* Effect.flip(runValidate({ diagram: 'nope.diag.json' }, createOpContext(dir)));
    expect(err).toBeInstanceOf(OpError);
    expect(err.op).toBe('validate');
    expect(err.stage).toBe('load');
    expect(err.message.startsWith('load: ')).toBe(true);
  }));

  it.effect('invalid diagram JSON fails with a load-stage OpError', () => Effect.gen(function* () {
    const dir = yield* tmpDir();
    yield* Effect.promise(() => writeFile(join(dir, 'bad.diag.json'), '{ not json'));
    const err = yield* Effect.flip(runValidate({ diagram: 'bad.diag.json' }, createOpContext(dir)));
    expect(err).toBeInstanceOf(OpError);
    expect(err.stage).toBe('load');
  }));

  it.effect('a missing theme file fails with a load-stage OpError naming the theme', () => Effect.gen(function* () {
    const err = yield* Effect.flip(runValidate(
      { diagram: 'pipeline.diag.json', theme: 'nonexistent-path.theme.json' },
      examplesCtx,
    ));
    expect(err).toBeInstanceOf(OpError);
    expect(err.stage).toBe('load');
    expect(err.message).toContain('nonexistent-path.theme.json');
  }));
});

describe('validate op', () => {
  test('a valid example passes and runs every stage', async () => {
    const out = await validateOp.execute({ diagram: 'pipeline.diag.json' }, examplesCtx);
    expect(out.passed).toBe(true);
    expect(out.stagesRun).toEqual(['load', 'validate', 'resolve']);
  });

  test('a missing diagram rejects with the raw OpError from execute', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'archeglyph-'));
    const err = await validateOp.execute({ diagram: 'nope.diag.json' }, createOpContext(dir)).then(
      () => { throw new Error('expected rejection'); },
      (e: unknown) => e,
    );
    expect(err).toBeInstanceOf(OpError);
  });
});
