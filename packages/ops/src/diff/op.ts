// SPDX-License-Identifier: MPL-2.0

import { Effect } from 'effect';
import { relative, resolve } from 'node:path';
import { ChangeType, DeltaSchema, type Delta } from '@archeglyph/proto/gen/content_pb';
import { toJson } from '@archeglyph/proto/util/json';
import { init } from '@archeglyph/proto/util/init';
import { loadDiagram } from '@archeglyph/core/loaders';
import { diff } from '@archeglyph/core/diff';
import { effectOp, type Operation, type OpContext } from '../op';
import { failFor } from '../op_error';
import { readText, writeText, fromResultPromise } from '../op_effect';
import { type DiffParams, diffParamsSchema } from './diff_params';
import { DiffCounts, DiffOutput } from './diff_output';

const fail = failFor('diff');

interface Changed {
  changeType: ChangeType;
}

function countBy(entries: ReadonlyArray<Changed>): DiffCounts {
  const of = (want: ChangeType): number =>
    entries.filter((entry: Changed): boolean => entry.changeType === want).length;
  return init(new DiffCounts(), {
    added: of(ChangeType.ADDED),
    deleted: of(ChangeType.DELETED),
    modified: of(ChangeType.MODIFIED),
  });
}

function line(label: string, counts: DiffCounts): string | undefined {
  const total = counts.added + counts.deleted + counts.modified;
  return total === 0
    ? undefined
    : `${label}: +${counts.added} -${counts.deleted} ~${counts.modified}`;
}

const read = (path: string, ctx: OpContext) =>
  Effect.gen(function* () {
    const text = yield* readText(fail, 'load', resolve(ctx.projectRoot, path));
    return yield* fromResultPromise(fail, 'load', () => loadDiagram(text));
  });

export const diffOp: Operation<DiffParams, DiffOutput> = effectOp<DiffParams, DiffOutput>({
  name: 'diff',
  description: 'Compare two diagram files and emit the change set between them',
  params: diffParamsSchema as unknown as Operation<DiffParams, DiffOutput>['params'],
  format: (o) => {
    if (!o.changed) {
      return `no changes between ${o.baseRef} and ${o.targetRef}`;
    }
    const parts = [line('elements', o.elements), line('edges', o.edges)]
      .filter((part): part is string => part !== undefined);
    const written = o.outPath === undefined ? '' : `\nwrote ${o.outPath}`;
    return `${o.baseRef} -> ${o.targetRef}\n${parts.join('\n')}${written}`;
  },
  // Always 0. A difference is the normal state of a change under review, not a
  // failure: a tool that exits non-zero on every pull request teaches people to
  // ignore it. A gate belongs behind an explicit flag, as git's own --exit-code is.
  exitCode: () => 0,
  run: Effect.fn('diff.run')(function* (params: DiffParams, ctx: OpContext) {
    const base = yield* read(params.base, ctx);
    const target = yield* read(params.target, ctx);

    const delta: Delta = diff(base, target, { includeUnchanged: params.includeUnchanged === true });

    // Diagram.id is STABLE across revisions by definition, so both sides carry
    // the same one and it identifies neither. The paths are what the reader can
    // act on.
    delta.baseRef = params.base;
    delta.targetRef = params.target;

    let outPath: string | undefined;
    if (params.out !== undefined) {
      const absolute = resolve(ctx.projectRoot, params.out);
      yield* writeText(fail, 'write', absolute, `${toJson(DeltaSchema, delta)}\n`);
      // A target outside the project relativises to a stack of `..`, which is
      // harder to read than the path the user typed.
      const nearby = relative(ctx.projectRoot, absolute);
      outPath = nearby.startsWith('..') ? absolute : nearby;
    }

    const elements = countBy(delta.elementDeltas);
    const edges = countBy(delta.edgeDeltas);
    const changed = [elements, edges].some(
      (counts: DiffCounts): boolean => counts.added + counts.deleted + counts.modified > 0,
    );

    return init(new DiffOutput(), {
      baseRef: delta.baseRef,
      targetRef: delta.targetRef,
      elements,
      edges,
      changed,
      outPath,
    });
  }),
});
