// SPDX-License-Identifier: MPL-2.0

import { expect } from 'bun:test';
import { Effect } from 'effect';
import { copyFile, readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { it, tmpDir } from '../../../../test/lib/effect';
import { createOpContext } from '../op';
import { OpError } from '../op_error';
import type { BindParams } from './bind_params';
import { bindOp } from './op';

const repoRoot = join(new URL('.', import.meta.url).pathname, '../../../..');

const baseParams: BindParams = {
  diagram: 'pipeline.diag.json',
  where: "tags.kind == 'stage'",
  elementType: 'node',
  component: 'block',
};

/** bindOp is built with effectOp, so `run` is always present; the guard keeps the type honest. */
const runBind = (params: BindParams, projectRoot: string) => {
  if (bindOp.run === undefined) throw new Error('bind op has no run');
  return bindOp.run(params, createOpContext(projectRoot));
};

const copyExample = (dir: string) =>
  Effect.promise(() => copyFile(join(repoRoot, 'examples/pipeline.diag.json'), join(dir, 'pipeline.diag.json')));

it.effect('binds matching nodes and writes the default stylesheet', () => Effect.gen(function* () {
  const dir = yield* tmpDir();
  yield* copyExample(dir);
  const out = yield* Effect.promise(() => bindOp.execute(baseParams, createOpContext(dir)));
  expect(out.matched).toBeGreaterThan(0);
  expect(out.component).toBe('block');
  expect(out.path).toBe(join(dir, 'pipeline.style.json'));
  const written = yield* Effect.promise(() => readFile(out.path, 'utf8'));
  expect(written).toContain('"component"');
  expect(written).toContain('"block"');
}));

it.effect('a missing diagram fails with a load_diagram OpError', () => Effect.gen(function* () {
  const dir = yield* tmpDir();
  const err = yield* Effect.flip(runBind({ ...baseParams, diagram: 'nope.diag.json' }, dir));
  expect(err).toBeInstanceOf(OpError);
  expect(err.op).toBe('bind');
  expect(err.stage).toBe('load_diagram');
}));

it.effect('an unrecognised where fails with a parse_predicate OpError', () => Effect.gen(function* () {
  const dir = yield* tmpDir();
  yield* copyExample(dir);
  const err = yield* Effect.flip(runBind({ ...baseParams, where: 'bogus clause' }, dir));
  expect(err).toBeInstanceOf(OpError);
  expect(err.stage).toBe('parse_predicate');
}));
