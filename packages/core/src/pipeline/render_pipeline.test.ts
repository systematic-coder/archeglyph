// SPDX-License-Identifier: MPL-2.0
import { describe, expect, test } from 'bun:test';
import { Effect, Layer } from 'effect';
import { create } from '@bufbuild/protobuf';
import { DiagramSchema } from '@archeglyph/proto/gen/content_pb';
import { CONTENT_SCHEMA_VERSION } from '@archeglyph/proto/schema_version';
import { Err, Ok, type Result } from '@archeglyph/proto/util/result';
import { init } from '@archeglyph/proto/util/init';
import { it } from '../../../../test/lib/effect';
import { type LayoutEngine } from '../layout/layout_engine';
import { LaidOutDiagram } from '../layout/laid_out_diagram';
import { LayoutError } from '../layout/layout_error';
import { LayoutEngineService } from '../layout/layout_service';
import { CanvasStyleSchema } from '@archeglyph/proto/gen/style_pb';
import { renderPipeline, renderPipelineDetailed, renderPipelineDetailedE, renderPipelineE } from './render_pipeline';
import { PipelineError } from './pipeline_error';

const diagram = create(DiagramSchema, { schemaVersion: CONTENT_SCHEMA_VERSION });
const themes = new Map();

function laidOut(id: string): LaidOutDiagram {
  return init(new LaidOutDiagram(), { id, canvas: create(CanvasStyleSchema, {}) });
}

function engine(layout: LayoutEngine['layout']): LayoutEngine {
  return { layout };
}

function fakeLayoutError(message: string): LayoutError {
  return init(new LayoutError(), { message });
}

describe('renderPipelineDetailedE', () => {
  it.effect('ok path returns the svg and the frame fields', () =>
    renderPipelineDetailedE(diagram, undefined, themes).pipe(
      Effect.provide(Layer.succeed(LayoutEngineService, { layout: () => Effect.succeed(laidOut('laid')) })),
      Effect.map((detailed) => {
        expect(detailed.svg).toContain('<svg');
        expect(detailed.frameOverflow).toBe(false);
        expect(detailed.frameMessage).toBeUndefined();
      }),
    ));

  it.effect('renderer Err becomes PipelineError stage render', () =>
    renderPipelineDetailedE(diagram, undefined, themes).pipe(
      Effect.provide(Layer.succeed(LayoutEngineService, { layout: () => Effect.succeed(laidOut('')) })),
      Effect.flip,
      Effect.map((error) => {
        expect(error).toBeInstanceOf(PipelineError);
        expect(error.stage).toBe('render');
        expect(error.detail).toBe('diagram.id must not be empty');
      }),
    ));

  it.effect('layout failure propagates as PipelineError stage layout', () =>
    renderPipelineDetailedE(diagram, undefined, themes).pipe(
      Effect.provide(Layer.succeed(LayoutEngineService, { layout: () => Effect.fail(fakeLayoutError('svc failed')) })),
      Effect.flip,
      Effect.map((error) => {
        expect(error).toBeInstanceOf(PipelineError);
        expect(error.stage).toBe('layout');
        expect(error.detail).toBe('svc failed');
      }),
    ));

  it.effect('renderPipelineE yields the svg string only', () =>
    renderPipelineE(diagram, undefined, themes).pipe(
      Effect.provide(Layer.succeed(LayoutEngineService, { layout: () => Effect.succeed(laidOut('laid')) })),
      Effect.map((svg) => expect(svg).toContain('<svg')),
    ));
});

describe('renderPipelineDetailed / renderPipeline facades', () => {
  test('ok path resolves to Ok with the svg', async () => {
    const r: Result<string, PipelineError> = await renderPipeline(diagram, undefined, themes, engine(async () => Ok(laidOut('laid'))));
    expect(r.kind).toBe('ok');
    if (r.kind === 'ok') expect(r.value).toContain('<svg');
  });

  test('detailed facade returns DetailedRender', async () => {
    const r = await renderPipelineDetailed(diagram, undefined, themes, engine(async () => Ok(laidOut('laid'))));
    expect(r.kind).toBe('ok');
    if (r.kind === 'ok') {
      expect(r.value.svg).toContain('<svg');
      expect(r.value.frameOverflow).toBe(false);
      expect(r.value.frameMessage).toBeUndefined();
    }
  });

  test('a layout Err becomes Err(PipelineError stage layout)', async () => {
    const r = await renderPipeline(diagram, undefined, themes, engine(async () => Err(fakeLayoutError('stub failed'))));
    expect(r.kind).toBe('err');
    if (r.kind === 'err') {
      expect(r.error.stage).toBe('layout');
      expect(r.error.detail).toBe('stub failed');
    }
  });

  test('a renderer Err becomes Err(PipelineError stage render)', async () => {
    const r = await renderPipeline(diagram, undefined, themes, engine(async () => Ok(laidOut(''))));
    expect(r.kind).toBe('err');
    if (r.kind === 'err') {
      expect(r.error.stage).toBe('render');
      expect(r.error.detail).toBe('diagram.id must not be empty');
    }
  });
});
