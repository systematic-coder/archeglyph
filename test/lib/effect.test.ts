// SPDX-License-Identifier: MPL-2.0
import { expect } from 'bun:test';
import { Effect } from 'effect';
import { stat } from 'node:fs/promises';
import { it, tmpDir } from './effect';

let seen: string | undefined;

it.effect('tmpDir exists inside the test scope', () =>
  Effect.gen(function* () {
    const dir = yield* tmpDir();
    seen = dir;
    const s = yield* Effect.promise(() => stat(dir));
    expect(s.isDirectory()).toBe(true);
  }),
);

it.effect('tmpDir is removed after the previous test scope closed', () =>
  Effect.gen(function* () {
    expect(seen).toBeDefined();
    const gone = yield* Effect.promise(() =>
      stat(seen!).then(
        () => false,
        () => true,
      ),
    );
    expect(gone).toBe(true);
  }),
);

it.effect('typed failures surface as the raw error', () =>
  Effect.gen(function* () {
    const err = yield* Effect.flip(Effect.fail('x'));
    expect(err).toBe('x');
  }),
);
