// SPDX-License-Identifier: MPL-2.0
//
// Boundary adapter (docs/style-guide.md §3.7): Effect programs call the
// `loadXE` functions; Promise<Result> facades (`loadX`) stay for the editor
// and tests. The throwing `Loader` interface is wrapped at the call site and
// `LoaderImpl` itself is untouched.

import { type Delta, type Diagram } from '@archeglyph/proto/gen/content_pb';
import { type Stylesheet } from '@archeglyph/proto/gen/style_pb';
import { type Theme } from '@archeglyph/proto/gen/theme_pb';
import { type Result } from '@archeglyph/proto/util/result';
import { Effect } from 'effect';
import { toPromiseResult } from '../effect_compat';
import { type Loader } from './loader';
import { LoadError } from './load_error';
import { LoaderImpl } from './impl_loader';

export { LoadError } from './load_error';

const loader: Loader = new LoaderImpl();

const toLoadError = (cause: unknown): LoadError =>
  new LoadError({ message: cause instanceof Error ? cause.message : String(cause), cause });

export const loadDiagramE = (text: string): Effect.Effect<Diagram, LoadError> =>
  Effect.tryPromise({ try: () => loader.loadDiagram({ text }), catch: toLoadError });

export const loadStylesheetE = (text: string): Effect.Effect<Stylesheet, LoadError> =>
  Effect.tryPromise({ try: () => loader.loadStylesheet({ text }), catch: toLoadError });

export const loadDeltaE = (text: string): Effect.Effect<Delta, LoadError> =>
  Effect.tryPromise({ try: () => loader.loadDelta({ text }), catch: toLoadError });

export const loadThemeE = (text: string): Effect.Effect<Theme, LoadError> =>
  Effect.tryPromise({ try: () => loader.loadTheme({ text }), catch: toLoadError });

export const loadDiagram = (text: string): Promise<Result<Diagram, LoadError>> =>
  toPromiseResult(loadDiagramE(text));

export const loadStylesheet = (text: string): Promise<Result<Stylesheet, LoadError>> =>
  toPromiseResult(loadStylesheetE(text));

export const loadDelta = (text: string): Promise<Result<Delta, LoadError>> =>
  toPromiseResult(loadDeltaE(text));

export const loadTheme = (text: string): Promise<Result<Theme, LoadError>> =>
  toPromiseResult(loadThemeE(text));
