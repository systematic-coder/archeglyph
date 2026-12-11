// SPDX-License-Identifier: MPL-2.0

import { basename, dirname, extname, join } from 'node:path';

// Convention shared by bind/render/validate: a diagram's default stylesheet
// sits alongside it, named by its stem (up to the first '.') + '.style.json'.
// e.g. "demo.diag.json" -> "demo.style.json".
export function deriveDefaultStylePath(diagramPath: string): string {
  const diagBase = basename(diagramPath);
  const dotIdx = diagBase.indexOf('.');
  const stem = dotIdx >= 0 ? diagBase.slice(0, dotIdx) : diagBase;
  return join(dirname(diagramPath), stem + '.style.json');
}

export function deriveOutPath(diagramPath: string, extension: string = '.svg'): string {
  const ext = extname(diagramPath);
  const base = ext
    ? basename(diagramPath, ext) + extension
    : basename(diagramPath) + extension;
  const dir = dirname(diagramPath);
  return dir === '.' ? base : join(dir, base);
}
