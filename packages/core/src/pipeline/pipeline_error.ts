// SPDX-License-Identifier: MPL-2.0

export class PipelineError {
  // Same discriminant as LoadError and OpError, so Effect.catchTag works on
  // every error in the system. A plain field: the sync resolvePipeline builds
  // these with `new PipelineError()` + init and must not depend on effect.
  readonly _tag = 'PipelineError' as const;
  stage!: string;
  // Every sub-error carries a message naming the element that failed. Without
  // it a caller can only say "cascade", which names the stage and nothing a
  // reader could act on.
  detail?: string;
}
