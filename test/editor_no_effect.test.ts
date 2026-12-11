// SPDX-License-Identifier: MPL-2.0
//
// Convention guard (docs/effect.md): editor source reaches Effect only through
// core facades, never by importing `effect` directly.

import { expect, it } from 'bun:test';

const editorSrc = `${import.meta.dir}/../packages/editor/src`;
const directEffectImport = /from\s+['"]effect(['"/])/;

it('editor source does not import effect directly (see docs/effect.md)', async () => {
  const glob = new Bun.Glob('**/*.{ts,tsx}');
  const offenders: string[] = [];
  for await (const file of glob.scan({ cwd: editorSrc, absolute: true })) {
    if (directEffectImport.test(await Bun.file(file).text())) offenders.push(file);
  }
  expect(offenders).toEqual([]);
});
