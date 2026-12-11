// SPDX-License-Identifier: MPL-2.0

// The canvas layout padding shifts laid-out content; the fixed output frame
// (frameSize) is a painter concern and must not change where layout puts nodes.

import { describe, expect, test } from 'bun:test';
import ElkConstructor from 'elkjs/lib/elk.bundled.js';
import type { ELK } from 'elkjs';
import { createRequire } from 'node:module';
import { create, fromBinary, toBinary } from '@bufbuild/protobuf';
import { type Stylesheet, StylesheetSchema } from '@archeglyph/proto/gen/style_pb';
import { DiagramSchema } from '@archeglyph/proto/gen/content_pb';
import { CONTENT_SCHEMA_VERSION, STYLE_SCHEMA_VERSION } from '@archeglyph/proto/schema_version';
import { fromJson } from '@archeglyph/proto/util/json';
import { blueprintTheme } from '@archeglyph/themes';
import { seedComponentBindings } from '../resolver/seed_bindings';
import { layoutPipeline } from '../pipeline';
import { LaidOutDiagram } from './laid_out_diagram';
import { LayoutEngineImpl } from './layout_engine/impl';
import { ElkAdapterImpl } from './layout_adapter/impl';

const require_ = createRequire(import.meta.url);

function newElk(): unknown {
  return new (ElkConstructor as unknown as new (opts: object) => ELK)({
    workerUrl: require_.resolve('elkjs/lib/elk-worker.min.js'),
    workerFactory: (url: string) => new Worker(url),
  });
}

async function layout(json: unknown, stylesheet: Stylesheet): Promise<LaidOutDiagram> {
  const diagram = fromJson(DiagramSchema, JSON.stringify(json));
  const theme = blueprintTheme();
  const seeded = seedComponentBindings(diagram, stylesheet, theme);
  const result = await layoutPipeline(
    diagram,
    seeded,
    new Map([['default', theme]]),
    new LayoutEngineImpl(new ElkAdapterImpl(newElk() as never)),
  );
  if (result.kind === 'err') {
    throw new Error(`layout failed at ${result.error.stage}`);
  }
  return result.value;
}

const ONE_NODE = {
  schemaVersion: CONTENT_SCHEMA_VERSION,
  id: 'one-node',
  graph: {
    elements: {
      solo: { label: [{ locale: 'en', source: 'solo' }] },
    },
    edges: {},
  },
  metadata: { canonicalLocale: 'en' },
};

describe('canvas layout padding and frame size', () => {
  test('the renamed canvas fields are carried by the proto, including frameInset', () => {
    const sheet = create(StylesheetSchema, {
      schemaVersion: STYLE_SCHEMA_VERSION,
      canvas: { frameSize: { x: 800, y: 600 }, frameInset: 10, layoutPadding: 5 },
    });

    expect(sheet.canvas?.frameSize?.x).toBe(800);
    expect(sheet.canvas?.frameSize?.y).toBe(600);
    expect(sheet.canvas?.frameInset).toBe(10);
    expect(sheet.canvas?.layoutPadding).toBe(5);

    const roundTripped = fromBinary(StylesheetSchema, toBinary(StylesheetSchema, sheet));
    expect(roundTripped.canvas?.frameSize?.x).toBe(800);
    expect(roundTripped.canvas?.frameSize?.y).toBe(600);
    expect(roundTripped.canvas?.frameInset).toBe(10);
    expect(roundTripped.canvas?.layoutPadding).toBe(5);
  });

  test('layoutPadding shifts the laid-out content', async () => {
    const base = await layout(ONE_NODE, create(StylesheetSchema, {
      schemaVersion: STYLE_SCHEMA_VERSION,
      canvas: { layoutPadding: 0 },
    }));
    const padded = await layout(ONE_NODE, create(StylesheetSchema, {
      schemaVersion: STYLE_SCHEMA_VERSION,
      canvas: { layoutPadding: 20 },
    }));

    const a = base.nodes['solo']!.position;
    const b = padded.nodes['solo']!.position;
    expect(b.x - a.x).toBeCloseTo(20, 1);
    expect(b.y - a.y).toBeCloseTo(20, 1);
  });

  test('frameSize does not affect layout', async () => {
    const withoutSheet = create(StylesheetSchema, { schemaVersion: STYLE_SCHEMA_VERSION });
    const withFrameSheet = create(StylesheetSchema, {
      schemaVersion: STYLE_SCHEMA_VERSION,
      canvas: { frameSize: { x: 800, y: 600 } },
    });
    // Guard: the frame must actually be retained, or the comparison is vacuous.
    expect(withFrameSheet.canvas?.frameSize?.x).toBe(800);

    const without = await layout(ONE_NODE, withoutSheet);
    const withFrame = await layout(ONE_NODE, withFrameSheet);

    expect(withFrame.nodes['solo']!.position).toEqual(without.nodes['solo']!.position);
  });
});
