// SPDX-License-Identifier: MPL-2.0

import { describe, expect } from 'bun:test';
import { Effect } from 'effect';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { it, tmpDir } from '../../../../test/lib/effect';
import { resolveThemes, type ThemeResolveError } from './resolve_themes';

describe('resolveThemes', () => {
  it.effect('resolves the bundled fallback when no bindings or override', () => Effect.gen(function* () {
    const dir = yield* tmpDir();
    const themes = yield* resolveThemes({}, undefined, dir);
    expect(themes.get('default')).toBeDefined();
  }));

  it.effect('a bare --theme ref sets the default binding', () => Effect.gen(function* () {
    const dir = yield* tmpDir();
    const themes = yield* resolveThemes({}, 'blueprint', dir);
    expect(themes.has('default')).toBe(true);
    expect(themes.size).toBe(1);
  }));

  it.effect('--theme name=ref adds a named binding', () => Effect.gen(function* () {
    const dir = yield* tmpDir();
    const themes = yield* resolveThemes({}, 'alt=light', dir);
    expect(themes.has('alt')).toBe(true);
    expect(themes.has('default')).toBe(true);
  }));

  it.effect('--theme =x fails with the exact parse error text', () => Effect.gen(function* () {
    const dir = yield* tmpDir();
    const err = yield* Effect.flip(resolveThemes({}, '=x', dir));
    expect(err.message).toBe("--theme '=x': expected <name>=<theme> or <theme>");
  }));

  it.effect('a missing theme file fails with the ENOENT message', () => Effect.gen(function* () {
    const dir = yield* tmpDir();
    const err: ThemeResolveError = yield* Effect.flip(resolveThemes({}, 'nope.theme.json', dir));
    expect(err.message).toContain('ENOENT');
  }));

  it.effect('an invalid theme file fails with the named theme prefix', () => Effect.gen(function* () {
    const dir = yield* tmpDir();
    yield* Effect.promise(() => writeFile(join(dir, 'bad.theme.json'), '{ not json'));
    const err = yield* Effect.flip(resolveThemes({}, 'bad.theme.json', dir));
    expect(err.message.startsWith("theme 'default' (bad.theme.json): ")).toBe(true);
  }));

  it.effect('a schema_version mismatch fails with the loader text', () => Effect.gen(function* () {
    const dir = yield* tmpDir();
    yield* Effect.promise(() => writeFile(join(dir, 'v2.theme.json'), JSON.stringify({ schemaVersion: 2 })));
    const err = yield* Effect.flip(resolveThemes({}, 'v2.theme.json', dir));
    expect(err.message).toBe(
      "theme 'default' (v2.theme.json): loadTheme: unsupported schema_version 2 (expected 1)",
    );
  }));
});
