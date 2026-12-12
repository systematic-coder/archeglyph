// SPDX-License-Identifier: MPL-2.0
//
// The SVG is an output contract for consumers that animate it: each edge says
// which elements it joins, and each element says which group holds it, so they
// need not re-read the diagram source or match path geometry.

import { describe, expect, test } from 'bun:test';
import ElkConstructor from 'elkjs/lib/elk.bundled.js';
import type { ELK } from 'elkjs';
import { createRequire } from 'node:module';
import { fromJson } from '@archeglyph/proto/util/json';
import { DiagramSchema } from '@archeglyph/proto/gen/content_pb';
import { lightTheme } from '@archeglyph/themes';
import { renderPipeline } from '../pipeline';
import { LayoutEngineImpl } from '../layout/layout_engine/impl';
import { ElkAdapterImpl } from '../layout/layout_adapter/impl';

const require_ = createRequire(import.meta.url);

async function render(json: unknown): Promise<string> {
  const elk = new (ElkConstructor as unknown as new (opts: object) => ELK)({
    workerUrl: require_.resolve('elkjs/lib/elk-worker.min.js'),
    workerFactory: (url: string) => new Worker(url),
  });
  const result = await renderPipeline(
    fromJson(DiagramSchema, JSON.stringify(json)), undefined, new Map([['default', lightTheme()]]),
    new LayoutEngineImpl(new ElkAdapterImpl(elk as never)),
  );
  if (result.kind === 'err') throw new Error(`render failed at ${result.error.stage}`);
  return result.value;
}

const label = (s: string) => [{ locale: 'en', source: s }];

const diagram = {
  schemaVersion: 2,
  id: 'endpoints',
  graph: {
    elements: {
      outer: { label: label('outer'), role: 'ELEMENT_ROLE_GROUPING' },
      inner: { label: label('inner'), role: 'ELEMENT_ROLE_GROUPING', parent: 'outer' },
      a: { label: label('a'), parent: 'inner' },
      b: { label: label('b'), parent: 'outer' },
      free: { label: label('free') },
    },
    edges: {
      'weird<id>': { source: 'a', target: 'free' },
      plain: { source: 'b', target: 'a' },
    },
  },
};

describe('SVG output contract', () => {
  test('an edge carries its source and target ids', async () => {
    const svg = await render(diagram);
    expect(svg).toMatch(/data-element-id="plain" data-kind="edge" data-source="b" data-target="a"/);
    expect(svg).toMatch(/data-element-id="weird&lt;id&gt;" data-kind="edge" data-source="a" data-target="free"/);
  });

  test('a node or group names its direct parent group only', async () => {
    const svg = await render(diagram);
    expect(svg).toMatch(/data-element-id="a" data-kind="node" data-parent="inner"/);
    expect(svg).toMatch(/data-element-id="b" data-kind="node" data-parent="outer"/);
    expect(svg).toMatch(/data-element-id="inner" data-kind="group" data-parent="outer"/);
  });

  test('a top-level element has no data-parent', async () => {
    const svg = await render(diagram);
    expect(svg).toMatch(/data-element-id="free" data-kind="node">/);
    expect(svg).toMatch(/data-element-id="outer" data-kind="group">/);
  });
});
