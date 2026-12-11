// SPDX-License-Identifier: MPL-2.0
import { describe, expect, test } from 'bun:test';
import { Effect } from 'effect';
import type { Vec2 } from '@archeglyph/proto/gen/style_pb';
import { Err, Ok, type Result } from '@archeglyph/proto/util/result';
import { toPromiseResult } from '../../effect_compat';
import type { LayoutAdapter } from '../layout_adapter';
import type { LaidOutDiagram } from '../laid_out_diagram';
import { LayoutError } from '../layout_error';
import type { LayoutEngine } from '../layout_engine';
import type { LayoutRequest } from '../layout_request';
import type { ResolvedDiagram } from '../../resolver/resolved_diagram';
import {
  LayoutAdapterService,
  LayoutEngineService,
  adapterFromPromise,
  engineFromPromise,
} from './impl';

const diagram = {} as ResolvedDiagram;
const laid = { id: 'laid' } as unknown as LaidOutDiagram;
const pinned = new Map<string, Vec2>();
const positions = new Map<string, Vec2>([['a', { x: 1, y: 2 } as Vec2]]);

function makeLayoutError(message: string): LayoutError {
  return Object.assign(new LayoutError(), { message });
}

function fakeAdapter(overrides: Partial<LayoutAdapter>): LayoutAdapter {
  return {
    seedPositions: async () => positions,
    runLayout: async () => Ok(laid),
    ...overrides,
  };
}

describe('adapterFromPromise', () => {
  test('seedPositions resolves the map directly (no Result wrapper)', async () => {
    const svc = adapterFromPromise(fakeAdapter({}));
    const r = await toPromiseResult(svc.seedPositions(diagram, pinned));
    expect(r).toEqual({ kind: 'ok', value: positions });
  });

  test('seedPositions rejection becomes a LayoutError failure', async () => {
    const svc = adapterFromPromise(fakeAdapter({
      seedPositions: async () => { throw new Error('elk down'); },
    }));
    const r = await toPromiseResult(svc.seedPositions(diagram, pinned));
    expect(r.kind).toBe('err');
    if (r.kind === 'err') {
      expect(r.error instanceof LayoutError).toBe(true);
      expect(r.error.message).toBe('elk down');
    }
  });

  test('runLayout Ok(value) becomes a success', async () => {
    const svc = adapterFromPromise(fakeAdapter({}));
    const r = await toPromiseResult(svc.runLayout(diagram));
    expect(r).toEqual({ kind: 'ok', value: laid });
  });

  test('runLayout Err(error) becomes a typed LayoutError failure', async () => {
    const err = makeLayoutError('bad graph');
    const svc = adapterFromPromise(fakeAdapter({
      runLayout: async (): Promise<Result<LaidOutDiagram, LayoutError>> => Err(err),
    }));
    const r = await toPromiseResult(svc.runLayout(diagram));
    expect(r.kind).toBe('err');
    if (r.kind === 'err') expect(r.error).toBe(err);
  });

  test('runLayout rejection becomes a LayoutError failure', async () => {
    const svc = adapterFromPromise(fakeAdapter({
      runLayout: async () => { throw 'string thrown'; },
    }));
    const r = await toPromiseResult(svc.runLayout(diagram));
    expect(r.kind).toBe('err');
    if (r.kind === 'err') {
      expect(r.error instanceof LayoutError).toBe(true);
      expect(r.error.message).toBe('string thrown');
    }
  });
});

describe('engineFromPromise', () => {
  const request = { diagram } as LayoutRequest;

  test('Ok(value) becomes a success', async () => {
    const engine: LayoutEngine = { layout: async () => Ok(laid) };
    const r = await toPromiseResult(engineFromPromise(engine).layout(request));
    expect(r).toEqual({ kind: 'ok', value: laid });
  });

  test('Err(error) becomes a typed failure', async () => {
    const err = makeLayoutError('nope');
    const engine: LayoutEngine = { layout: async () => Err(err) };
    const r = await toPromiseResult(engineFromPromise(engine).layout(request));
    expect(r.kind).toBe('err');
    if (r.kind === 'err') expect(r.error).toBe(err);
  });

  test('rejection becomes a LayoutError failure', async () => {
    const engine: LayoutEngine = { layout: async () => { throw new Error('boom'); } };
    const r = await toPromiseResult(engineFromPromise(engine).layout(request));
    expect(r.kind).toBe('err');
    if (r.kind === 'err') {
      expect(r.error instanceof LayoutError).toBe(true);
      expect(r.error.message).toBe('boom');
    }
  });
});

describe('layout services as Context tags', () => {
  test('LayoutAdapterService is provided and consumed through the tag', async () => {
    const program = Effect.gen(function* () {
      const adapter = yield* LayoutAdapterService;
      return yield* adapter.seedPositions(diagram, pinned);
    });
    const provided = program.pipe(
      Effect.provideService(LayoutAdapterService, adapterFromPromise(fakeAdapter({}))),
    );
    const r = await toPromiseResult(provided);
    expect(r).toEqual({ kind: 'ok', value: positions });
  });

  test('LayoutEngineService is provided and consumed through the tag', async () => {
    const engine: LayoutEngine = { layout: async () => Ok(laid) };
    const program = Effect.gen(function* () {
      const svc = yield* LayoutEngineService;
      return yield* svc.layout({ diagram } as LayoutRequest);
    });
    const provided = program.pipe(
      Effect.provideService(LayoutEngineService, engineFromPromise(engine)),
    );
    const r = await toPromiseResult(provided);
    expect(r).toEqual({ kind: 'ok', value: laid });
  });
});
