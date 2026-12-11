// SPDX-License-Identifier: MPL-2.0

export class LayoutError {
  // Same discriminant as LoadError and OpError, so Effect.catchTag works on
  // every error in the system. A plain field: core's sync code builds these
  // with `new LayoutError()` + init and must not depend on effect.
  readonly _tag = 'LayoutError' as const;
  message!: string;
}
