// SPDX-License-Identifier: MPL-2.0

import { Cause, Effect, Exit } from 'effect';
import type { z, ZodObject, ZodRawShape } from 'zod';
import { describeError, type OpError } from './op_error';

export interface Logger {
  info(message: string): void;
  warn(message: string): void;
  error(message: string): void;
}

export interface OpContext {
  projectRoot: string;
  logger: Logger;
}

export type OpErrorCause = unknown;

export interface Operation<P, O> {
  name: string;
  description: string;
  params: ZodObject<ZodRawShape> & z.ZodType<P>;
  format: (output: O) => string;
  /** Promise API. Rejects with the raw OpError for converted ops. Kept for tests and for unconverted ops (render). */
  // TODO(effect): drop when render converts (see plan section 5)
  execute: (params: P, ctx: OpContext) => Promise<O>;
  /** Effect API. Present on converted ops; `dispatchCli` prefers it. */
  run?: (params: P, ctx: OpContext) => Effect.Effect<O, OpError>;
  exitCode?: (output: O) => number;
}

type EffectOpSpec<P, O> = Omit<Operation<P, O>, 'execute' | 'run'> & {
  run: (params: P, ctx: OpContext) => Effect.Effect<O, OpError>;
};

/** Build an Operation from an Effect program; `execute` is derived. */
export function effectOp<P, O>(spec: EffectOpSpec<P, O>): Operation<P, O> {
  return { ...spec, execute: (params, ctx) => Effect.runPromise(spec.run(params, ctx)) };
}

export const consoleLogger: Logger = {
  info: (m) => process.stderr.write(`${m}\n`),
  warn: (m) => process.stderr.write(`warning: ${m}\n`),
  error: (m) => process.stderr.write(`error: ${m}\n`),
};

export function createOpContext(projectRoot?: string): OpContext {
  return {
    projectRoot: projectRoot ?? process.cwd(),
    logger: consoleLogger,
  };
}

/** Never rejects (Effect run and the format/write/exitCode block are both guarded). Returns the process exit code. */
export async function dispatchCli<P, O>(op: Operation<P, O>, params: P, ctx: OpContext): Promise<number> {
  const program: Effect.Effect<O, unknown> =
    op.run !== undefined
      ? op.run(params, ctx)
      : // TODO(effect): drop this fallback when render converts (see plan section 5); describeError's legacy branch goes away at the same time
        Effect.tryPromise({ try: () => op.execute(params, ctx), catch: (e) => e });
  const exit = await Effect.runPromiseExit(program);
  if (Exit.isFailure(exit)) {
    ctx.logger.error(describeError(Cause.squash(exit.cause)));
    return 1;
  }
  try {
    const text = op.format(exit.value);
    if (text.length > 0) process.stdout.write(text + '\n');
    return op.exitCode?.(exit.value) ?? 0;
  } catch (err) {
    ctx.logger.error(describeError(err));
    return 1;
  }
}
