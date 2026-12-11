// SPDX-License-Identifier: MPL-2.0
import { Effect } from 'effect';
import { access, readFile, writeFile } from 'node:fs/promises';
import type { Result } from '@archeglyph/proto/util/result';
import type { Fail, OpError } from './op_error';

export const readText = (fail: Fail, stage: string, path: string): Effect.Effect<string, OpError> =>
  Effect.tryPromise({ try: () => readFile(path, 'utf8'), catch: (e) => fail(stage, e) });

export const writeText = (fail: Fail, stage: string, path: string, data: string): Effect.Effect<void, OpError> =>
  Effect.tryPromise({ try: () => writeFile(path, data, 'utf8'), catch: (e) => fail(stage, e) });

/** Never fails: a path that cannot be accessed "does not exist". */
export const pathExists = (path: string): Effect.Effect<boolean> =>
  Effect.promise(() => access(path).then(() => true, () => false));

type Stage<E> = string | ((error: E) => string);
const stageOf = <E>(stage: Stage<E>, error: E): string => (typeof stage === 'string' ? stage : stage(error));

/** core `Result` -> Effect error channel. `stage` may be a function of the error (validate's resolve stage). */
export const fromResult = <T, E>(fail: Fail, stage: Stage<E>, result: Result<T, E>): Effect.Effect<T, OpError> =>
  result.kind === 'ok' ? Effect.succeed(result.value) : Effect.fail(fail(stageOf(stage, result.error), result.error));

/** For async core loaders (`loadDiagram`, `loadStylesheet`, `loadTheme`, `resolvePipeline`). A throw becomes `fail(<stage>, thrown)`. */
export const fromResultPromise = <T, E>(
  fail: Fail,
  stage: Stage<E>,
  run: () => Promise<Result<T, E>>,
): Effect.Effect<T, OpError> =>
  Effect.tryPromise({ try: run, catch: (e) => fail(typeof stage === 'string' ? stage : 'unexpected', e) }).pipe(
    Effect.flatMap((result) => fromResult(fail, stage, result)),
  );
