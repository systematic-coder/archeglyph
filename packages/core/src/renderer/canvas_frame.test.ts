// SPDX-License-Identifier: MPL-2.0
// A frame fixes the output size; the content is centred in it, not scaled.

import { describe, expect, test } from 'bun:test';
import { init } from '@archeglyph/proto/util/init';
import { create, type MessageInitShape } from '@bufbuild/protobuf';
import { CanvasStyleSchema, ColorSchema } from '@archeglyph/proto/gen/style_pb';
import { LaidOutDiagram } from '../layout/laid_out_diagram';
import { LaidOutNode } from '../layout/laid_out_node';
import { backgroundRect, contentSize, frameOverflow, frameOverflowMessage, viewBox } from './svg_painter';

function diagramWith(canvas: MessageInitShape<typeof CanvasStyleSchema>, width: number = 100, withNode: boolean = true): LaidOutDiagram {
  const nodes: Record<string, LaidOutNode> = withNode
    ? { a: init(new LaidOutNode(), { id: 'a', position: { x: 0, y: 0 }, size: { x: width, y: 50 } }) }
    : {};
  return init(new LaidOutDiagram(), { id: 'd', canvas: create(CanvasStyleSchema, canvas), nodes });
}

describe('canvas frame', () => {
  test('viewBox is the frame, centred on the content', () => {
    const d = diagramWith({ frameSize: { x: 400, y: 300 } });
    expect(viewBox(d)).toBe('-150.00 -125.00 400.00 300.00');
  });

  test('unset frameSize keeps the content bounds plus 16', () => {
    expect(viewBox(diagramWith({}))).toBe('-16.00 -16.00 132.00 82.00');
  });

  test('a negative or NaN frameInset counts as zero', () => {
    const zero = diagramWith({ frameSize: { x: 400, y: 300 }, frameInset: 0 });
    for (const frameInset of [-10, NaN]) {
      const d = diagramWith({ frameSize: { x: 400, y: 300 }, frameInset });
      expect(frameOverflow(d)).toBe(frameOverflow(zero));
      expect(frameOverflowMessage(d)).toBe(frameOverflowMessage(zero));
    }
    // A negative inset must not enlarge the safe area: 100 wide in a 90 frame still overflows.
    expect(frameOverflow(diagramWith({ frameSize: { x: 90, y: 300 }, frameInset: -10 }))).toBe(true);
  });

  test('a frame size that is zero, negative, NaN or Infinity is treated as unset', () => {
    const unset = viewBox(diagramWith({}));
    const bad: Array<{ x: number; y: number }> = [
      { x: 0, y: 300 }, { x: 400, y: 0 }, { x: -400, y: 300 }, { x: 400, y: -1 },
      { x: NaN, y: 300 }, { x: 400, y: NaN }, { x: Infinity, y: 300 }, { x: 400, y: Infinity },
    ];
    for (const frameSize of bad) {
      const d = diagramWith({ frameSize });
      expect(viewBox(d)).toBe(unset);
      expect(frameOverflow(d)).toBe(false);
    }
  });

  test('background rect covers the whole frame', () => {
    const d = diagramWith({ frameSize: { x: 400, y: 300 }, background: create(ColorSchema, { value: '#fff' }) });
    expect(backgroundRect(d)).toBe('<rect x="-150.00" y="-125.00" width="400.00" height="300.00" fill="#fff"/>');
  });

  test('frameOverflow', () => {
    expect(frameOverflow(diagramWith({ frameSize: { x: 400, y: 300 }, frameInset: 10 }))).toBe(false);
    expect(frameOverflow(diagramWith({ frameSize: { x: 100, y: 50 }, frameInset: 0 }, 101))).toBe(true);
    expect(frameOverflow(diagramWith({ frameSize: { x: 100, y: 50 } }, 100))).toBe(false);
    expect(frameOverflow(diagramWith({ frameSize: { x: 400, y: 300 }, frameInset: 200 }))).toBe(true);
    expect(frameOverflow(diagramWith({}))).toBe(false);
  });

  test('empty diagram with a frame', () => {
    const d = diagramWith({ frameSize: { x: 400, y: 300 } }, 100, false);
    const vb = viewBox(d);
    expect(vb).toBe('-200.00 -150.00 400.00 300.00');
    expect(vb).not.toContain('Infinity');
    expect(vb).not.toContain('NaN');
    expect(frameOverflow(d)).toBe(false);
  });
});

describe('contentSize and frameOverflowMessage', () => {
  test('contentSize is the content bounds size', () => {
    expect(contentSize(diagramWith({}, 120))).toEqual({ x: 120, y: 50 });
    expect(contentSize(diagramWith({}, 100, false))).toBeUndefined();
  });

  test('frameOverflowMessage has the exact text, or is undefined when it fits', () => {
    expect(frameOverflowMessage(diagramWith({ frameSize: { x: 100, y: 50 }, frameInset: 10 }, 120)))
      .toBe('content 120.00x50.00 exceeds the frame 100.00x50.00 minus inset 10.00; the output is clipped');
    expect(frameOverflowMessage(diagramWith({ frameSize: { x: 100, y: 50 } }, 100))).toBeUndefined();
    expect(frameOverflowMessage(diagramWith({}))).toBeUndefined();
  });
});
