// SPDX-License-Identifier: MPL-2.0

import { describe, expect, it } from 'bun:test';
import { deriveOutPath } from './style_path';

describe('deriveOutPath', () => {
  it('replaces the last extension and keeps the directory', () => {
    expect(deriveOutPath('x/a.diag.json')).toBe('x/a.diag.svg');
  });

  it('appends the extension when the input has none', () => {
    expect(deriveOutPath('x/diagram')).toBe('x/diagram.svg');
  });

  it('omits the directory when it is the current directory', () => {
    expect(deriveOutPath('a.diag.json', '.md')).toBe('a.diag.md');
  });
});
