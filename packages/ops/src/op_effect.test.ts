// SPDX-License-Identifier: MPL-2.0

import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import { Effect } from 'effect';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Err, Ok } from '@archeglyph/proto/util/result';
import { failFor, OpError } from './op_error';
import { fromResult, fromResultPromise, pathExists, readText, writeText } from './op_effect';

const fail = failFor('x');
let dir: string;

beforeAll(async () => {
  dir = await mkdtemp(join(tmpdir(), 'archeglyph-op-effect-'));
});

afterAll(async () => {
  await rm(dir, { recursive: true, force: true });
});

describe('fromResult', () => {
  test('Ok succeeds with the value', async () => {
    expect(await Effect.runPromise(fromResult(fail, 'load', Ok(42)))).toBe(42);
  });

  test('Err fails with an OpError carrying stage and cause', async () => {
    const error = { message: 'bad' };
    const err = await Effect.runPromise(Effect.flip(fromResult(fail, 'load', Err(error))));
    expect(err).toBeInstanceOf(OpError);
    expect(err.op).toBe('x');
    expect(err.stage).toBe('load');
    expect(err.cause).toBe(error);
    expect(err.message).toBe('load: bad');
  });

  test('function stage picks stage(error)', async () => {
    const error = { stage: 'resolve', message: 'nope' };
    const err = await Effect.runPromise(Effect.flip(fromResult(fail, (e) => e.stage, Err(error))));
    expect(err.stage).toBe('resolve');
  });
});

describe('fromResultPromise', () => {
  test('resolves an Ok result', async () => {
    expect(await Effect.runPromise(fromResultPromise(fail, 'load', async () => Ok('v')))).toBe('v');
  });

  test('maps an Err result like fromResult', async () => {
    const err = await Effect.runPromise(
      Effect.flip(fromResultPromise(fail, 'parse', async () => Err({ message: 'bad json' }))),
    );
    expect(err).toBeInstanceOf(OpError);
    expect(err.stage).toBe('parse');
    expect(err.message).toBe('parse: bad json');
  });

  test('a rejecting thunk becomes an OpError whose cause is the thrown Error', async () => {
    const thrown = new Error('kaboom');
    const err = await Effect.runPromise(
      Effect.flip(fromResultPromise(fail, 'load', () => Promise.reject(thrown))),
    );
    expect(err).toBeInstanceOf(OpError);
    expect(err.stage).toBe('load');
    expect(err.cause).toBe(thrown);
  });

  test('a rejecting thunk with a function stage uses "unexpected"', async () => {
    const thrown = new Error('kaboom');
    const err = await Effect.runPromise(
      Effect.flip(fromResultPromise(fail, () => 'never', () => Promise.reject(thrown))),
    );
    expect(err.stage).toBe('unexpected');
    expect(err.cause).toBe(thrown);
  });
});

describe('readText / writeText / pathExists', () => {
  test('readText on a missing path fails with the given stage', async () => {
    const err = await Effect.runPromise(Effect.flip(readText(fail, 'load', join(dir, 'missing.txt'))));
    expect(err).toBeInstanceOf(OpError);
    expect(err.stage).toBe('load');
    expect(err.message.startsWith('load: ENOENT')).toBe(true);
  });

  test('readText returns file contents', async () => {
    const path = join(dir, 'read.txt');
    await writeFile(path, 'hello', 'utf8');
    expect(await Effect.runPromise(readText(fail, 'load', path))).toBe('hello');
  });

  test('writeText writes the data', async () => {
    const path = join(dir, 'written.txt');
    await Effect.runPromise(writeText(fail, 'write', path, 'data'));
    expect(await Bun.file(path).text()).toBe('data');
  });

  test('writeText into a missing directory fails with an OpError', async () => {
    const path = join(dir, 'no-such-dir', 'out.txt');
    const err = await Effect.runPromise(Effect.flip(writeText(fail, 'write', path, 'data')));
    expect(err).toBeInstanceOf(OpError);
    expect(err.stage).toBe('write');
  });

  test('pathExists is true for an existing path and false otherwise', async () => {
    expect(await Effect.runPromise(pathExists(dir))).toBe(true);
    expect(await Effect.runPromise(pathExists(join(dir, 'missing')))).toBe(false);
  });
});
