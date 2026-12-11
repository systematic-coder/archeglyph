// SPDX-License-Identifier: MPL-2.0
import { Data } from 'effect';

export class OpError extends Data.TaggedError('OpError')<{
  readonly op: string;
  readonly stage: string;
  readonly cause?: unknown;
  readonly message: string;
}> {}

/**
 * Text of a cause. An OpError (nested, e.g. watch wrapping a render failure) and any
 * core error with `message` (Result errors, thrown Errors) use `.message`; a core
 * PipelineError (`stage` + `detail`, no `message`) uses its `detail` only, because the
 * outer op stage already names the stage (no doubled "tokens: tokens: ...").
 */
function causeText(value: unknown): string | undefined {
  if (value === undefined) return undefined;
  if (value instanceof OpError) return value.message;
  if (typeof value === 'object' && value !== null) {
    if ('message' in value) return String((value as { message: unknown }).message);
    if ('stage' in value && 'detail' in value && typeof (value as { detail: unknown }).detail === 'string') {
      return (value as { detail: string }).detail;
    }
  }
  return String(value);
}

export function opError(op: string, stage: string, cause?: unknown): OpError {
  const text = causeText(cause);
  return new OpError({ op, stage, cause, message: text !== undefined ? `${stage}: ${text}` : stage });
}

/** Per-op factory: `const fail = failFor('validate'); fail('load', err)`. */
export type Fail = (stage: string, cause?: unknown) => OpError;
export const failFor = (op: string): Fail => (stage, cause) => opError(op, stage, cause);

/**
 * Text for stderr. OpError -> its message. An object with `stage` and `detail` (core
 * PipelineError) -> "<stage>: <detail>". Anything else -> message/String().
 * (This is the logic moved out of cli/main.ts `formatOpError`.)
 */
export function describeError(err: unknown): string {
  if (err instanceof OpError) return err.message;
  if (typeof err === 'object' && err !== null && 'stage' in err && 'detail' in err) {
    const o = err as { stage: unknown; detail: unknown };
    if (typeof o.detail === 'string') return `${String(o.stage)}: ${o.detail}`;
  }
  return err instanceof Error ? err.message : String(err);
}
