// SPDX-License-Identifier: MPL-2.0

import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { Effect } from 'effect';
import { LoadError, loadDelta, loadDeltaE, loadDiagram, loadDiagramE, loadStylesheet, loadStylesheetE, loadTheme, loadThemeE } from './index';

const exampleDiagram = readFileSync(new URL('../../../../examples/routing.diag.json', import.meta.url), 'utf8');

// Expected messages are hardcoded, captured from the pre-Effect implementation.
const diagramVersionMessage = 'loadDiagram: unsupported schema_version 99 (expected 2)';
const stylesheetVersionMessage = 'loadStylesheet: unsupported schema_version 99 (expected 2)';
const deltaVersionMessage = 'loadDelta: unsupported schema_version 99 (expected 2)';
const themeVersionMessage = 'loadTheme: unsupported schema_version 99 (expected 1)';

describe('loadDiagramE', () => {
  test('valid diagram text decodes to a Diagram', async () => {
    const diagram = await Effect.runPromise(loadDiagramE(exampleDiagram));
    expect(diagram.id).toBe('routing');
    expect(diagram.schemaVersion).toBe(2);
  });

  test('malformed JSON fails with a LoadError', async () => {
    const error = await Effect.runPromise(Effect.flip(loadDiagramE('{')));
    expect(error).toBeInstanceOf(LoadError);
    expect(error.message.startsWith('JSON Parse error')).toBe(true);
  });

  test('unsupported schema version fails with the exact message', async () => {
    const error = await Effect.runPromise(Effect.flip(loadDiagramE('{"schemaVersion": 99}')));
    expect(error.message).toBe(diagramVersionMessage);
  });
});

describe('other Effect loaders', () => {
  test('loadStylesheetE rejects unsupported schema version', async () => {
    const error = await Effect.runPromise(Effect.flip(loadStylesheetE('{"schemaVersion": 99}')));
    expect(error.message).toBe(stylesheetVersionMessage);
  });

  test('loadDeltaE rejects unsupported schema version', async () => {
    const error = await Effect.runPromise(Effect.flip(loadDeltaE('{"schemaVersion": 99}')));
    expect(error.message).toBe(deltaVersionMessage);
  });

  test('loadThemeE rejects unsupported schema version', async () => {
    const error = await Effect.runPromise(Effect.flip(loadThemeE('{"schemaVersion": 99}')));
    expect(error.message).toBe(themeVersionMessage);
  });

  test('loadStylesheetE, loadDeltaE and loadThemeE succeed on a valid minimal document', async () => {
    await expect(Effect.runPromise(loadStylesheetE('{"schemaVersion": 2}'))).resolves.toBeDefined();
    await expect(Effect.runPromise(loadDeltaE('{"schemaVersion": 2}'))).resolves.toBeDefined();
    await expect(Effect.runPromise(loadThemeE('{"schemaVersion": 1}'))).resolves.toBeDefined();
  });
});

describe('Promise<Result> facades', () => {
  test('loadDiagram returns ok for valid text', async () => {
    const result = await loadDiagram(exampleDiagram);
    expect(result.kind).toBe('ok');
  });

  test('loadDiagram returns err with the exact message and a LoadError', async () => {
    const result = await loadDiagram('{"schemaVersion": 99}');
    expect(result.kind).toBe('err');
    if (result.kind !== 'err') throw new Error('unreachable');
    expect(result.error).toBeInstanceOf(LoadError);
    expect(result.error.message).toBe(diagramVersionMessage);
  });

  test('loadStylesheet, loadDelta and loadTheme return err on unsupported schema version', async () => {
    const stylesheet = await loadStylesheet('{"schemaVersion": 99}');
    const delta = await loadDelta('{"schemaVersion": 99}');
    const theme = await loadTheme('{"schemaVersion": 99}');
    expect(stylesheet.kind === 'err' && stylesheet.error.message).toBe(stylesheetVersionMessage);
    expect(delta.kind === 'err' && delta.error.message).toBe(deltaVersionMessage);
    expect(theme.kind === 'err' && theme.error.message).toBe(themeVersionMessage);
  });

  test('loadStylesheet, loadDelta and loadTheme return ok for valid text', async () => {
    expect((await loadStylesheet('{"schemaVersion": 2}')).kind).toBe('ok');
    expect((await loadDelta('{"schemaVersion": 2}')).kind).toBe('ok');
    expect((await loadTheme('{"schemaVersion": 1}')).kind).toBe('ok');
  });
});

describe('LoadError', () => {
  test('is an Error with the LoadError tag', () => {
    const error = new LoadError({ message: 'boom' });
    expect(error).toBeInstanceOf(Error);
    expect(error._tag).toBe('LoadError');
    expect(error.message).toBe('boom');
  });
});
