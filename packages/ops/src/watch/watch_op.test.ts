// SPDX-License-Identifier: MPL-2.0
import { expect } from 'bun:test';
import { Effect } from 'effect';
import { it, tmpDir } from '../../../../test/lib/effect';
import { createOpContext } from '../op';
import { OpError } from '../op_error';
import { watchOp } from './op';

it.effect('missing diagram fails with an initial_render OpError', () =>
  Effect.gen(function* () {
    const run = watchOp.run;
    if (run === undefined) return yield* Effect.die(new Error('watchOp.run is missing'));
    const dir = yield* tmpDir();
    const err = yield* Effect.flip(run({ diagram: 'nope.arch' }, createOpContext(dir)));
    expect(err).toBeInstanceOf(OpError);
    expect(err.op).toBe('watch');
    expect(err.stage).toBe('initial_render');
    expect(err.cause).toBeInstanceOf(OpError);
    expect((err.cause as OpError).op).toBe('render');
    expect((err.cause as OpError).message).toContain('ENOENT');
  }),
);
