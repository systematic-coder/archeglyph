// SPDX-License-Identifier: MPL-2.0
import { describe, expect, test } from 'bun:test';
import { Effect, Layer } from 'effect';
import { create } from '@bufbuild/protobuf';
import { DiagramSchema } from '@archeglyph/proto/gen/content_pb';
import { CONTENT_SCHEMA_VERSION } from '@archeglyph/proto/schema_version';
import { Err, Ok, type Result } from '@archeglyph/proto/util/result';
import { it } from '../../../../test/lib/effect';
import { type LayoutEngine } from '../layout/layout_engine';
import { type LaidOutDiagram } from '../layout/laid_out_diagram';
import { LayoutError } from '../layout/layout_error';
import { LayoutEngineService } from '../layout/layout_service';
import { layoutPipeline, layoutPipelineE, scenePipeline, scenePipelineE } from './scene_pipeline';
import { PipelineError } from './pipeline_error';

const diagram = create(DiagramSchema, { schemaVersion: CONTENT_SCHEMA_VERSION });
const themes = new Map();
const laid = { id: 'laid' } as unknown as LaidOutDiagram;

function engine(layout: LayoutEngine['layout']): LayoutEngine {
  return { layout };
}

function fakeLayoutError(message: string): LayoutError {
  return Object.assign(new LayoutError(), { message });
}

describe('layoutPipeline facade', () => {
  test('returns the engine result as Ok', async () => {
    const r = await layoutPipeline(diagram, undefined, themes, engine(async () => Ok(laid)));
    expect(r.kind).toBe('ok');
    if (r.kind === 'ok') expect(r.value).toBe(laid);
  });

  test('a layout Err becomes PipelineError stage layout with the engine message', async () => {
    const r: Result<LaidOutDiagram, PipelineError> = await layoutPipeline(
      diagram,
      undefined,
      themes,
      engine(async () => Err(fakeLayoutError('stub failed'))),
    );
    expect(r.kind).toBe('err');
    if (r.kind === 'err') {
      expect(r.error).toBeInstanceOf(PipelineError);
      expect(r.error.stage).toBe('layout');
      expect(r.error.detail).toBe('stub failed');
    }
  });

  test('a rejecting engine resolves to Err(PipelineError) instead of rejecting', async () => {
    const r = await layoutPipeline(diagram, undefined, themes, engine(() => Promise.reject(new Error('boom'))));
    expect(r.kind).toBe('err');
    if (r.kind === 'err') {
      expect(r.error.stage).toBe('layout');
      expect(r.error.detail).toBe('boom');
    }
  });
});

describe('scenePipeline facade', () => {
  test('a rejecting engine resolves to Err(PipelineError) instead of rejecting', async () => {
    const r = await scenePipeline(diagram, undefined, themes, engine(() => Promise.reject(new Error('boom'))));
    expect(r.kind).toBe('err');
    if (r.kind === 'err') {
      expect(r.error.stage).toBe('layout');
      expect(r.error.detail).toBe('boom');
    }
  });

  test('ok path returns the engine result unchanged when there is no delta', async () => {
    const r = await scenePipeline(diagram, undefined, themes, engine(async () => Ok(laid)));
    expect(r.kind).toBe('ok');
    if (r.kind === 'ok') expect(r.value).toBe(laid);
  });
});

describe('E variants', () => {
  it.effect('layoutPipelineE provided by a Layer.succeed yields the laid diagram', () =>
    layoutPipelineE(diagram, undefined, themes).pipe(
      Effect.provide(Layer.succeed(LayoutEngineService, { layout: () => Effect.succeed(laid) })),
      Effect.map((value) => expect(value).toBe(laid)),
    ));

  it.effect('scenePipelineE surfaces a LayoutError from the service as PipelineError stage layout', () =>
    scenePipelineE(diagram, undefined, themes).pipe(
      Effect.provide(Layer.succeed(LayoutEngineService, { layout: () => Effect.fail(fakeLayoutError('svc failed')) })),
      Effect.flip,
      Effect.map((error) => {
        expect(error).toBeInstanceOf(PipelineError);
        expect(error.stage).toBe('layout');
        expect(error.detail).toBe('svc failed');
      }),
    ));
});

describe('error tags', () => {
  test('PipelineError and LayoutError carry the same _tag discriminant as LoadError and OpError', () => {
    expect(new PipelineError()._tag).toBe('PipelineError');
    expect(new LayoutError()._tag).toBe('LayoutError');
  });
});
