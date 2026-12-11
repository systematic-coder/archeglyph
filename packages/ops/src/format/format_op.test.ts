// SPDX-License-Identifier: MPL-2.0

import { expect } from 'bun:test';
import { Effect } from 'effect';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { it, tmpDir } from '../../../../test/lib/effect';
import { createOpContext } from '../op';
import { OpError } from '../op_error';
import { initOp } from '../init/op';
import { formatOp } from './op';

it.effect('a missing file fails with a dispatch-stage OpError', () => Effect.gen(function* () {
  const dir = yield* tmpDir();
  const err = yield* Effect.flip(formatOp.run!({ file: 'nope.diag.json' }, createOpContext(dir)));
  expect(err).toBeInstanceOf(OpError);
  expect(err.op).toBe('format');
  expect(err.stage).toBe('dispatch');
}));

it.effect('an unknown extension fails with a dispatch-stage OpError', () => Effect.gen(function* () {
  const dir = yield* tmpDir();
  yield* Effect.promise(() => writeFile(join(dir, 'x.txt'), 'hello', 'utf8'));
  const err = yield* Effect.flip(formatOp.run!({ file: 'x.txt' }, createOpContext(dir)));
  expect(err).toBeInstanceOf(OpError);
  expect(err.stage).toBe('dispatch');
  expect(err.message).toContain('unrecognised extension');
}));

it.effect('malformed diagram JSON fails with a parse-stage OpError', () => Effect.gen(function* () {
  const dir = yield* tmpDir();
  yield* Effect.promise(() => writeFile(join(dir, 'bad.diag.json'), '{', 'utf8'));
  const err = yield* Effect.flip(formatOp.run!({ file: 'bad.diag.json' }, createOpContext(dir)));
  expect(err).toBeInstanceOf(OpError);
  expect(err.stage).toBe('parse');
}));

it.effect('a scaffolded diagram formats to non-empty JSON', () => Effect.gen(function* () {
  const dir = yield* tmpDir();
  const scaffold = yield* Effect.promise(() => initOp.execute({ name: 'scaffold' }, createOpContext(dir)));
  const output = yield* formatOp.run!({ file: scaffold.path }, createOpContext(dir));
  expect(output.json.length).toBeGreaterThan(0);
  expect(JSON.parse(output.json)).toBeDefined();
}));
