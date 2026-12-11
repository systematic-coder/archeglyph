// SPDX-License-Identifier: MPL-2.0

// Tests for fitLabel: the measured label box plus padding on each axis.

import { describe, expect, test } from 'bun:test';
import { fitLabel } from './label_fit';

describe('fitLabel', () => {
  test('no label entries gives zero size', () => {
    expect(fitLabel([], undefined, 16, 12)).toEqual({ x: 0, y: 0 });
  });

  test('single line adds padding on both axes', () => {
    // 4 chars * 0.6 * 10 + 2*12 = 48; 1.2 * 10 + 2*12 = 36
    expect(fitLabel([{ source: 'abcd' }], { size: 10 }, 16, 12)).toEqual({
      x: 4 * 0.6 * 10 + 24,
      y: 1.2 * 10 + 24,
    });
  });

  test('multi-line label uses the longest line for width and all lines for height', () => {
    // longest line 5 chars; 3 lines
    expect(fitLabel([{ source: 'ab\nabcde\nx' }], { size: 10 }, 16, 12)).toEqual({
      x: 5 * 0.6 * 10 + 24,
      y: 3 * 1.2 * 10 + 24,
    });
  });

  test('unset typography size falls back to defaultSize', () => {
    expect(fitLabel([{ source: 'abcd' }], undefined, 10, 12)).toEqual({
      x: 4 * 0.6 * 10 + 24,
      y: 1.2 * 10 + 24,
    });
    expect(fitLabel([{ source: 'abcd' }], {}, 10, 12)).toEqual({
      x: 4 * 0.6 * 10 + 24,
      y: 1.2 * 10 + 24,
    });
  });

  test('whitespace-only labels give finite numbers', () => {
    for (const source of ['  ', '\n']) {
      const size = fitLabel([{ source }], { size: 10 }, 16, 12);
      expect(Number.isFinite(size.x)).toBe(true);
      expect(Number.isFinite(size.y)).toBe(true);
    }
  });

  test('two entries take the per-axis maximum', () => {
    // entry A: wide and short; entry B: narrow and tall
    const size = fitLabel(
      [{ source: 'abcdefgh' }, { source: 'a\nb\nc\nd' }],
      { size: 10 },
      16,
      12,
    );
    expect(size).toEqual({
      x: 8 * 0.6 * 10 + 24,
      y: 4 * 1.2 * 10 + 24,
    });
  });

  test('blank entries are skipped', () => {
    expect(fitLabel([{ source: '' }], { size: 10 }, 16, 12)).toEqual({ x: 0, y: 0 });
    expect(fitLabel([{ source: '   ' }, { source: '\n' }], { size: 10 }, 16, 12)).toEqual({ x: 0, y: 0 });
    expect(fitLabel([{ source: '' }, { source: 'ab' }], { size: 10 }, 16, 12))
      .toEqual(fitLabel([{ source: 'ab' }], { size: 10 }, 16, 12));
  });
});
