// SPDX-License-Identifier: MPL-2.0

import { Effect } from 'effect';
import { resolve } from 'node:path';
import { loadDiagram, loadStylesheet } from '@archeglyph/core/loaders';
import { MERMAID_WARN_CHARS, MERMAID_WARN_EDGES, toMermaid } from '@archeglyph/core/mermaid';
import { FilterRequest } from '@archeglyph/core/resolver/filter_request';
import { VisibilityFilterImpl } from '@archeglyph/core/resolver/visibility_filter';
import type { Stylesheet } from '@archeglyph/proto/gen/style_pb';
import { init } from '@archeglyph/proto/util/init';
import { effectOp, type Operation, type OpContext } from '../op';
import { failFor } from '../op_error';
import { readText, writeText, pathExists, fromResult, fromResultPromise } from '../op_effect';
import { deriveOutPath } from '../render/op';
import { deriveDefaultStylePath } from '../style_path';
import { MermaidOutput } from './mermaid_output';
import { type MermaidParams, mermaidParamsSchema } from './mermaid_params';

const fail = failFor('mermaid');

export const mermaidOp: Operation<MermaidParams, MermaidOutput> = effectOp<MermaidParams, MermaidOutput>({
  name: 'mermaid',
  description: 'Convert a diagram, as the stylesheet views it, to Mermaid flowchart text',
  params: mermaidParamsSchema as unknown as Operation<MermaidParams, MermaidOutput>['params'],
  format: (o) => `wrote ${o.bytesWritten} bytes (${o.nodes} node(s), ${o.edges} edge(s)) to ${o.outPath}`,
  run: Effect.fn('mermaid.run')(function* (params: MermaidParams, ctx: OpContext) {
    const diagramPath = resolve(ctx.projectRoot, params.diagram);
    const diagramText = yield* readText(fail, 'load', diagramPath);
    const diagram = yield* fromResultPromise(fail, 'load', () => loadDiagram(diagramText));

    const stylePath = params.style !== undefined
      ? resolve(ctx.projectRoot, params.style)
      : deriveDefaultStylePath(diagramPath);
    const styleExists = params.style !== undefined || (yield* pathExists(stylePath));
    let stylesheet: Stylesheet | undefined;
    if (styleExists) {
      const styleText = yield* readText(fail, 'load', stylePath);
      stylesheet = yield* fromResultPromise(fail, 'load', () => loadStylesheet(styleText));
    }

    const filtered = yield* fromResult(
      fail,
      'filter',
      new VisibilityFilterImpl().filter(init(new FilterRequest(), { diagram, stylesheet })),
    );

    const text = yield* fromResult(fail, 'convert', toMermaid(filtered, params.direction ?? 'LR'));

    const nodes = Object.keys(filtered.nodes).length + Object.keys(filtered.groups).length;
    const edges = Object.keys(filtered.edges).length;
    if (edges > MERMAID_WARN_EDGES) {
      ctx.logger.warn(`${edges} edges is more than Mermaid draws legibly (over ${MERMAID_WARN_EDGES}); narrow the view with a stylesheet or \`open\``);
    }
    if (text.length > MERMAID_WARN_CHARS) {
      ctx.logger.warn(`${text.length} characters is more than Mermaid renders by default (over ${MERMAID_WARN_CHARS}); narrow the view with a stylesheet or \`open\``);
    }

    const fence = params.fence === true;
    const body = fence ? `\`\`\`mermaid\n${text}\`\`\`\n` : text;
    const outPath = resolve(ctx.projectRoot, params.out ?? deriveOutPath(params.diagram, fence ? '.md' : '.mmd'));
    yield* writeText(fail, 'write', outPath, body);

    return init(new MermaidOutput(), { outPath, bytesWritten: Buffer.byteLength(body, 'utf8'), nodes, edges });
  }),
});
