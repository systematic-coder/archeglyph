// SPDX-License-Identifier: MPL-2.0

import { Effect } from 'effect';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { loadThemeE } from '@archeglyph/core/loaders';
import { findBundledTheme } from '@archeglyph/themes';
import { Theme } from '@archeglyph/proto/gen/theme_pb';

export interface ThemeResolveError {
  readonly message: string;
}

/** Applied when a stylesheet binds nothing, preserving the style-less render. */
const FALLBACK_BINDING: ReadonlyArray<readonly [string, string]> = [['default', 'dark']];

/**
 * Resolves every theme a render needs: the stylesheet bindings plus the
 * `--theme` override. Bundled names resolve in-process; anything else is read
 * from `projectRoot` and loaded. A missing file or an invalid theme fails with
 * a `ThemeResolveError`.
 */
export const resolveThemes = (
  bindings: Record<string, string>,
  override: string | undefined,
  projectRoot: string,
): Effect.Effect<Map<string, Theme>, ThemeResolveError> =>
  Effect.gen(function* () {
    const wanted = new Map<string, string>(
      Object.keys(bindings).length > 0 ? Object.entries(bindings) : FALLBACK_BINDING,
    );

    if (override !== undefined) {
      const eq = override.indexOf('=');
      if (eq < 0) {
        wanted.set('default', override);
      } else {
        const name = override.slice(0, eq);
        if (name === '') {
          return yield* Effect.fail({ message: `--theme '${override}': expected <name>=<theme> or <theme>` });
        }
        wanted.set(name, override.slice(eq + 1));
      }
    }

    const loaded = new Map<string, Theme>();
    for (const [name, ref] of wanted) {
      const bundled = findBundledTheme(ref);
      if (bundled !== null) {
        loaded.set(name, bundled);
        continue;
      }
      const text = yield* Effect.tryPromise({
        try: () => readFile(resolve(projectRoot, ref), 'utf8'),
        catch: (e): ThemeResolveError => ({ message: e instanceof Error ? e.message : String(e) }),
      });
      const theme = yield* loadThemeE(text).pipe(
        Effect.mapError((e): ThemeResolveError => ({ message: `theme '${name}' (${ref}): ${e.message}` })),
      );
      loaded.set(name, theme);
    }
    return loaded;
  });
