// SPDX-License-Identifier: MPL-2.0

import { describe, expect, test } from 'bun:test';
import { Effect } from 'effect';
import { stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { toJson } from '@bufbuild/protobuf';
import { ThemeSchema } from '@archeglyph/proto/gen/theme_pb';
import { lightTheme } from '@archeglyph/themes';

import { it, tmpDir } from '../../../../test/lib/effect';
import { createOpContext, dispatchCli, type Logger, type OpContext } from '../op';
import { OpError } from '../op_error';
import { renderOp } from './op';
import type { RenderParams } from './render_params';

const DIAGRAM = JSON.stringify({
  schemaVersion: 2,
  id: 'code',
  graph: { elements: { A: { label: [], tags: {} }, B: { label: [], tags: {} } }, edges: {} },
});

const runRender = (params: RenderParams, ctx: OpContext) => {
  if (renderOp.run === undefined) throw new Error('render has no Effect run');
  return renderOp.run(params, ctx);
};

// A light theme whose first node component names a token that does not exist.
// The pipeline reports it at stage `tokens` before any layout runs.
const brokenThemeJson = (): string => {
  const json = toJson(ThemeSchema, lightTheme()) as {
    nodeComponents: Array<{ shape: { stroke: { color: { value: string } } } }>;
  };
  json.nodeComponents[0].shape.stroke.color.value = '$roles.nope';
  return JSON.stringify(json);
};

describe('render op error channel', () => {
  it.effect('missing diagram fails with a load-stage OpError', () => Effect.gen(function* () {
    const dir = yield* tmpDir();
    const err = yield* Effect.flip(runRender({ diagram: 'nope.diag.json' }, createOpContext(dir)));
    expect(err).toBeInstanceOf(OpError);
    expect(err.op).toBe('render');
    expect(err.stage).toBe('load');
    expect(err.message.startsWith('load: ')).toBe(true);
  }));

  it.effect('invalid diagram JSON fails with a load-stage OpError', () => Effect.gen(function* () {
    const dir = yield* tmpDir();
    yield* Effect.promise(() => writeFile(join(dir, 'bad.diag.json'), '{ not json'));
    const err = yield* Effect.flip(runRender({ diagram: 'bad.diag.json' }, createOpContext(dir)));
    expect(err).toBeInstanceOf(OpError);
    expect(err.stage).toBe('load');
  }));

  it.effect('a missing explicit --style fails with a load-stage OpError', () => Effect.gen(function* () {
    const dir = yield* tmpDir();
    yield* Effect.promise(() => writeFile(join(dir, 'a.diag.json'), DIAGRAM));
    const err = yield* Effect.flip(runRender({ diagram: 'a.diag.json', style: 'nope.style.json' }, createOpContext(dir)));
    expect(err.stage).toBe('load');
    expect(err.message).toContain('nope.style.json');
  }));

  it.effect('a missing theme file fails with a load-stage OpError carrying the ENOENT text', () => Effect.gen(function* () {
    const dir = yield* tmpDir();
    yield* Effect.promise(() => writeFile(join(dir, 'a.diag.json'), DIAGRAM));
    const err = yield* Effect.flip(runRender({ diagram: 'a.diag.json', theme: 'missing.theme.json' }, createOpContext(dir)));
    expect(err.stage).toBe('load');
    expect(err.message).toContain('ENOENT');
    expect(err.message).toContain('missing.theme.json');
  }));

  it.effect('an unwritable output path fails with a write-stage OpError', () => Effect.gen(function* () {
    const dir = yield* tmpDir();
    yield* Effect.promise(() => writeFile(join(dir, 'a.diag.json'), DIAGRAM));
    const err = yield* Effect.flip(runRender({ diagram: 'a.diag.json', out: 'no_such_dir/a.svg' }, createOpContext(dir)));
    expect(err.stage).toBe('write');
  }));

  it.effect('a pipeline error keeps its own stage', () => Effect.gen(function* () {
    const dir = yield* tmpDir();
    yield* Effect.promise(() => writeFile(join(dir, 'a.diag.json'), DIAGRAM));
    yield* Effect.promise(() => writeFile(join(dir, 'broken.theme.json'), brokenThemeJson()));
    const err = yield* Effect.flip(runRender({ diagram: 'a.diag.json', theme: 'broken.theme.json' }, createOpContext(dir)));
    expect(err.stage).toBe('tokens');
    expect(err.message).toContain('$roles.nope');
  }));

  it.effect('success writes the SVG and reports its byte count', () => Effect.gen(function* () {
    const dir = yield* tmpDir();
    yield* Effect.promise(() => writeFile(join(dir, 'a.diag.json'), DIAGRAM));
    const out = yield* runRender({ diagram: 'a.diag.json' }, createOpContext(dir));
    const size = (yield* Effect.promise(() => stat(join(dir, 'a.diag.svg')))).size;
    expect(out.outPath).toBe(join(dir, 'a.diag.svg'));
    expect(out.bytesWritten).toBe(size);
    expect(out.svg).toContain('<svg');
  }));
});

describe('render op stderr', () => {
  test('a missing diagram logs the stage once', async () => {
    const errors: string[] = [];
    const logger: Logger = { info: () => {}, warn: () => {}, error: (m) => errors.push(m) };
    const code = await dispatchCli(renderOp, { diagram: 'nope.diag.json' }, { projectRoot: '/private/tmp', logger });
    expect(code).toBe(1);
    expect(errors.length).toBe(1);
    expect(errors[0].startsWith('load: ')).toBe(true);
  });

  it.effect('a pipeline failure logs `<stage>: <detail>` without repeating the stage', () => Effect.gen(function* () {
    const dir = yield* tmpDir();
    yield* Effect.promise(() => writeFile(join(dir, 'a.diag.json'), DIAGRAM));
    yield* Effect.promise(() => writeFile(join(dir, 'broken.theme.json'), brokenThemeJson()));
    const err = yield* Effect.flip(runRender({ diagram: 'a.diag.json', theme: 'broken.theme.json' }, createOpContext(dir)));
    const errors: string[] = [];
    const logger: Logger = { info: () => {}, warn: () => {}, error: (m) => errors.push(m) };
    const code = yield* Effect.promise(() => dispatchCli(renderOp, { diagram: 'a.diag.json', theme: 'broken.theme.json' }, { projectRoot: dir, logger }));
    expect(code).toBe(1);
    expect(errors).toEqual([err.message]);
    expect(errors[0].startsWith('tokens: unresolved token reference(s): ')).toBe(true);
    expect(errors[0]).not.toContain('tokens: tokens:');
  }));
});
