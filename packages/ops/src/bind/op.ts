// SPDX-License-Identifier: MPL-2.0

import { Effect } from 'effect';
import { resolve } from 'node:path';
import { create } from '@bufbuild/protobuf';
import { loadDiagram, loadStylesheet } from '@archeglyph/core/loaders';
import {
  StylesheetSchema,
  ElementStyleEntrySchema,
  EdgeStyleEntrySchema,
} from '@archeglyph/proto/gen/style_pb';
import { STYLE_SCHEMA_VERSION } from '@archeglyph/proto/schema_version';
import { childrenIndex, isGroupLike } from '@archeglyph/core/resolver/element_form';
import { toJson } from '@archeglyph/proto/util/json';
import { effectOp, type Operation, type OpContext } from '../op';
import { failFor } from '../op_error';
import { readText, writeText, pathExists, fromResultPromise } from '../op_effect';
import { type BindParams, bindParamsSchema } from './bind_params';
import { BindOutput } from './bind_output';
import { parsePredicate } from './predicate';
import { deriveDefaultStylePath } from '../style_path';
import { init } from '@archeglyph/proto/util/init';

const fail = failFor('bind');

export const bindOp: Operation<BindParams, BindOutput> = effectOp<BindParams, BindOutput>({
  name: 'bind',
  description: 'Bind a theme component to matching diagram elements in a stylesheet',
  params: bindParamsSchema as unknown as Operation<BindParams, BindOutput>['params'],
  format: (o) => `${o.matched} element(s) bound to '${o.component}' in ${o.path}`,
  exitCode: () => 0,
  run: Effect.fn('bind.run')(function* (params: BindParams, ctx: OpContext) {
    const diagramPath = resolve(ctx.projectRoot, params.diagram);
    const diagramText = yield* readText(fail, 'load_diagram', diagramPath);
    const diagram = yield* fromResultPromise(fail, 'load_diagram', () => loadDiagram(diagramText));

    const stylePath = params.style !== undefined
      ? resolve(ctx.projectRoot, params.style)
      : deriveDefaultStylePath(diagramPath);

    const styleExists = yield* pathExists(stylePath);

    let stylesheet;
    if (styleExists) {
      const styleText = yield* readText(fail, 'load_style', stylePath);
      stylesheet = yield* fromResultPromise(fail, 'load_style', () => loadStylesheet(styleText));
    } else {
      stylesheet = create(StylesheetSchema, { schemaVersion: STYLE_SCHEMA_VERSION });
    }

    const predicate = yield* Effect.try({
      try: () => parsePredicate(params.where),
      catch: (err) => fail('parse_predicate', err),
    });

    const graph = diagram.graph;
    let matched = 0;

    // An element is bound as a "node" or a "group" by how it is drawn: a group
    // has children or is a grouping; everything else is a node. A node's
    // component binds its block look, a group's its box look.
    const elements = graph?.elements ?? {};
    const children = childrenIndex(elements);

    if (params.elementType === 'node') {
      for (const [id, element] of Object.entries(elements)) {
        if (!isGroupLike(elements, children, id) &&
            predicate({ id, tags: element.tags, parent_group: element.parent })) {
          const entry = stylesheet.elements[id] ?? create(ElementStyleEntrySchema, {});
          entry.component = params.component;
          stylesheet.elements[id] = entry;
          matched++;
        }
      }
    } else if (params.elementType === 'edge') {
      for (const [id, edge] of Object.entries(graph?.edges ?? {})) {
        if (predicate({ id, tags: edge.tags, parent_group: undefined })) {
          const entry = stylesheet.edges[id] ?? create(EdgeStyleEntrySchema, {});
          entry.component = params.component;
          stylesheet.edges[id] = entry;
          matched++;
        }
      }
    } else {
      for (const [id, element] of Object.entries(elements)) {
        if (isGroupLike(elements, children, id) &&
            predicate({ id, tags: element.tags, parent_group: element.parent })) {
          const entry = stylesheet.elements[id] ?? create(ElementStyleEntrySchema, {});
          entry.boxComponent = params.component;
          stylesheet.elements[id] = entry;
          matched++;
        }
      }
    }

    yield* writeText(fail, 'write', stylePath, toJson(StylesheetSchema, stylesheet));

    return init(new BindOutput(), { matched, path: stylePath, component: params.component });
  }),
});
