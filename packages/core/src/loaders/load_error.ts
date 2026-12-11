// SPDX-License-Identifier: MPL-2.0

import { Data } from 'effect';

/** Failure of a loader call: the text was not a valid document or failed its schema-version check. */
export class LoadError extends Data.TaggedError('LoadError')<{
  readonly message: string;
  readonly cause?: unknown;
}> {}
