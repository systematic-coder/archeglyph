// SPDX-License-Identifier: MPL-2.0

import { afterAll, describe, expect, test } from 'bun:test';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { loadDiagram } from '@archeglyph/core/loaders';
import { renderPipeline } from '@archeglyph/core/pipeline';
import { LayoutEngineImpl } from '@archeglyph/core/layout/layout_engine';
import { ElkAdapterImpl } from '@archeglyph/core/layout/layout_adapter';
import { createNodeElk } from '@archeglyph/core/layout/elk_host_node';
import { createOpContext, type OpContext } from '../op';
import { renderOp } from './op';

function spyCtx(root: string): { ctx: OpContext; warnings: string[] } {
  const warnings: string[] = [];
  return {
    ctx: { ...createOpContext(root), logger: { info: () => {}, error: () => {}, warn: (m) => { warnings.push(m); } } },
    warnings,
  };
}

const DIAGRAM = JSON.stringify({
  schemaVersion: 2,
  id: 'code',
  graph: { elements: { A: { label: [], tags: {} }, B: { label: [], tags: {} } }, edges: {} },
});

const dirs: string[] = [];
afterAll(async () => { await Promise.all(dirs.map(d => rm(d, { recursive: true, force: true }))); });

async function project(canvas?: unknown): Promise<{ dir: string; diagram: string }> {
  const dir = await mkdtemp(join(tmpdir(), 'archeglyph-frame-'));
  dirs.push(dir);
  const diagram = join(dir, 'code.diag.json');
  await writeFile(diagram, DIAGRAM, 'utf8');
  if (canvas !== undefined) {
    await writeFile(join(dir, 'code.style.json'), JSON.stringify({ schemaVersion: 2, canvas }), 'utf8');
  }
  return { dir, diagram };
}

describe('render op frame warning', () => {
  test('warns when content exceeds the frame', async () => {
    const { dir, diagram } = await project({ frameSize: { x: 10, y: 10 }, frameInset: 2 });
    const { ctx, warnings } = spyCtx(dir);
    await renderOp.execute({ diagram }, ctx);
    expect(warnings.length).toBe(1);
    expect(warnings[0]).toContain('exceeds the frame');
    expect(warnings[0]).toContain('10.00x10.00 minus inset 2.00; the output is clipped');
  });

  test('no warning when it fits', async () => {
    const { dir, diagram } = await project({ frameSize: { x: 100000, y: 100000 } });
    const { ctx, warnings } = spyCtx(dir);
    await renderOp.execute({ diagram }, ctx);
    expect(warnings).toEqual([]);
  });

  test('no warning without a frame', async () => {
    const { dir, diagram } = await project();
    const { ctx, warnings } = spyCtx(dir);
    await renderOp.execute({ diagram }, ctx);
    expect(warnings).toEqual([]);
  });

  test('renderPipeline still returns the SVG string', async () => {
    const loaded = await loadDiagram(DIAGRAM);
    if (loaded.kind === 'err') throw new Error('load failed');
    const res = await renderPipeline(loaded.value, undefined, new Map(), new LayoutEngineImpl(new ElkAdapterImpl(createNodeElk())));
    expect(res.kind).toBe('ok');
    if (res.kind === 'ok') expect(res.value).toContain('<svg');
  });
});
