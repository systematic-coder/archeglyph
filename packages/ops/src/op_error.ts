// SPDX-License-Identifier: MPL-2.0
import { Data } from 'effect';

export class OpError extends Data.TaggedError('OpError')<{
  readonly op: string;
  readonly stage: string;
  readonly cause?: unknown;
  readonly message: string;
}> {}

/** Core Result errors are `{ message }`, thrown values are Errors; both carry text on `.message`. */
function causeText(value: unknown): string | undefined {
  if (value === undefined) return undefined;
  // A nested legacy op error ({stage, cause}, no message), e.g. watch wrapping a RenderOpError.
  if (typeof value === 'object' && value !== null && 'stage' in value) return describeError(value);
  if (typeof value === 'object' && value !== null && 'message' in value) {
    return String((value as { message: unknown }).message);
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
 * Text for stderr. OpError -> its message. Legacy op errors (RenderOpError: has `stage`,
 * `cause`, and an EMPTY message) -> "<stage>: <cause text>". Anything else -> message/String().
 * (This is the logic moved out of cli/main.ts `formatOpError`, including `detail` support.)
 */
export function describeError(err: unknown): string {
  if (err instanceof OpError) return err.message;
  if (typeof err === 'object' && err !== null && 'stage' in err) {
    const o = err as { stage: unknown; cause?: unknown; detail?: unknown };
    const text = causeText(o.cause) ?? (typeof o.detail === 'string' ? o.detail : undefined);
    return text !== undefined ? `${String(o.stage)}: ${text}` : String(o.stage);
  }
  return err instanceof Error ? err.message : String(err);
}
