// SPDX-License-Identifier: MPL-2.0
import { test, type TestOptions } from 'bun:test';
import { Cause, Effect, Exit, type Scope } from 'effect';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

type Body<A, E> = Effect.Effect<A, E, Scope.Scope> | (() => Effect.Effect<A, E, Scope.Scope>);

// Fails the test with the raw typed error (not a FiberFailure wrapper) so bun prints a useful message.
const run = <A, E>(body: Body<A, E>): Promise<A> =>
  Effect.suspend(() => (typeof body === 'function' ? body() : body)).pipe(Effect.scoped, Effect.runPromiseExit).then((exit) => {
    if (Exit.isFailure(exit)) throw Cause.squash(exit.cause);
    return exit.value;
  });

export const it = {
  effect: <A, E>(name: string, body: Body<A, E>, opts?: number | TestOptions): void => test(name, () => run(body), opts),
};

/** Scoped temp dir, removed when the test's scope closes. */
export const tmpDir = (prefix = 'archeglyph-'): Effect.Effect<string, never, Scope.Scope> =>
  Effect.acquireRelease(
    Effect.promise(() => mkdtemp(join(tmpdir(), prefix))),
    (dir) => Effect.promise(() => rm(dir, { recursive: true, force: true })),
  );
