// SPDX-License-Identifier: MPL-2.0
import { Effect, type Layer } from 'effect';
import { Err, Ok, type Result } from '@archeglyph/proto/util/result';

export interface RunOptions { readonly signal?: AbortSignal }

/** Typed failures -> Err(raw error instance). Defects and interruption reject (as an unexpected throw did before). */
export const toPromiseResult = <A, E>(effect: Effect.Effect<A, E>, options?: RunOptions): Promise<Result<A, E>> =>
  Effect.runPromise(Effect.match(effect, { onSuccess: (value): Result<A, E> => Ok(value), onFailure: (error): Result<A, E> => Err(error) }), options);

/** Same, for an effect that needs services supplied by a layer (layer built per call; fine for Layer.succeed, use ManagedRuntime if it must be cached: P5b). */
export const toPromiseResultWith = <R, ER>(layer: Layer.Layer<R, ER>) =>
  <A, E>(effect: Effect.Effect<A, E, R>, options?: RunOptions): Promise<Result<A, E | ER>> =>
    toPromiseResult(Effect.provide(effect, layer), options);

/** Lift a core Result into the error channel. Used where an Effect program calls sync Result-returning code. NOT Effect's own Result. */
export const fromCoreResult = <A, E>(result: Result<A, E>): Effect.Effect<A, E> =>
  result.kind === 'ok' ? Effect.succeed(result.value) : Effect.fail(result.error);
