// SPDX-License-Identifier: MPL-2.0

import { measureLabel } from './font_metrics';

/**
 * Size a label needs including padding on every side. Width and height are
 * each the maximum over all label entries. Blank entries are skipped. Returns {x: 0, y: 0} for no entries.
 * This does not apply any minimum node size.
 */
export function fitLabel(
  label: ReadonlyArray<{ source: string }>,
  typography: { font?: string; size?: number } | undefined,
  defaultSize: number,
  padding: number,
): { x: number; y: number } {
  let x: number = 0;
  let y: number = 0;
  for (const entry of label) {
    if (entry.source.trim() === '') { continue; }
    const measured = measureLabel(
      entry.source,
      typography?.font ?? '',
      typography?.size ?? defaultSize,
    );
    x = Math.max(x, measured.x + 2 * padding);
    y = Math.max(y, measured.y + 2 * padding);
  }
  return { x, y };
}
