// SPDX-License-Identifier: MPL-2.0

import { afterEach, beforeEach, describe, expect, it, spyOn } from 'bun:test';
import { Effect } from 'effect';
import { z } from 'zod';
import { dispatchCli, effectOp, type Logger, type Operation, type OpContext } from './op';
import { OpError } from './op_error';

const params = z.object({});

function recordingCtx(): { ctx: OpContext; errors: string[] } {
  const errors: string[] = [];
  const logger: Logger = {
    info: () => {},
    warn: () => {},
    error: (m) => errors.push(m),
  };
  return { ctx: { projectRoot: '/unused', logger }, errors };
}

// Capture stdout for each test; the real stream is restored afterwards.
let stdoutSpy: ReturnType<typeof spyOn<typeof process.stdout, 'write'>>;
beforeEach(() => {
  stdoutSpy = spyOn(process.stdout, 'write').mockImplementation(() => true);
});
afterEach(() => {
  stdoutSpy.mockRestore();
});

function stdoutChunks(): string[] {
  return stdoutSpy.mock.calls.map((c) => String(c[0]));
}

describe('dispatchCli with a converted op (run)', () => {
  it('writes format text once with a trailing newline and returns exitCode', async () => {
    const op = effectOp<object, number>({
      name: 'ok',
      description: 'ok',
      params,
      format: (n) => `value ${n}`,
      exitCode: () => 3,
      run: () => Effect.succeed(7),
    });
    const { ctx, errors } = recordingCtx();
    expect(await dispatchCli(op, {}, ctx)).toBe(3);
    expect(stdoutChunks()).toEqual(['value 7\n']);
    expect(errors).toEqual([]);
  });

  it('returns 0 when exitCode is absent', async () => {
    const op = effectOp<object, number>({
      name: 'ok',
      description: 'ok',
      params,
      format: () => 'x',
      run: () => Effect.succeed(1),
    });
    const { ctx } = recordingCtx();
    expect(await dispatchCli(op, {}, ctx)).toBe(0);
  });

  it('writes nothing when format returns an empty string', async () => {
    const op = effectOp<object, number>({
      name: 'quiet',
      description: 'quiet',
      params,
      format: () => '',
      run: () => Effect.succeed(1),
    });
    const { ctx } = recordingCtx();
    expect(await dispatchCli(op, {}, ctx)).toBe(0);
    expect(stdoutChunks()).toEqual([]);
  });

  it('a typed OpError logs its message, returns 1, and leaves stdout untouched', async () => {
    const op = effectOp<object, number>({
      name: 'failing',
      description: 'failing',
      params,
      format: () => 'should not print',
      run: () => Effect.fail(new OpError({ op: 'failing', stage: 'load', cause: new Error('text'), message: 'load: text' })),
    });
    const { ctx, errors } = recordingCtx();
    expect(await dispatchCli(op, {}, ctx)).toBe(1);
    expect(errors).toEqual(['load: text']);
    expect(stdoutChunks()).toEqual([]);
  });

  it('a defect (Effect.die) logs the defect message and returns 1', async () => {
    const op = effectOp<object, number>({
      name: 'dies',
      description: 'dies',
      params,
      format: () => 'x',
      run: () => Effect.die(new Error('defect')),
    });
    const { ctx, errors } = recordingCtx();
    expect(await dispatchCli(op, {}, ctx)).toBe(1);
    expect(errors).toEqual(['defect']);
  });

  it('a throwing format returns 1, logs its message, and does not reject', async () => {
    const op = effectOp<object, number>({
      name: 'bad_format',
      description: 'bad_format',
      params,
      format: () => {
        throw new Error('fmt');
      },
      run: () => Effect.succeed(1),
    });
    const { ctx, errors } = recordingCtx();
    expect(await dispatchCli(op, {}, ctx)).toBe(1);
    expect(errors).toEqual(['fmt']);
  });

  it('effectOp().execute rejects with the same OpError instance', async () => {
    const failure = new OpError({ op: 'derived', stage: 'parse', cause: undefined, message: 'parse' });
    const op = effectOp<object, number>({
      name: 'derived',
      description: 'derived',
      params,
      format: () => '',
      run: () => Effect.fail(failure),
    });
    const { ctx } = recordingCtx();
    const err = await op.execute({}, ctx).then(
      () => undefined,
      (e: unknown) => e,
    );
    expect(err).toBeInstanceOf(OpError);
    expect(err).toBe(failure);
    expect((err as OpError).stage).toBe('parse');
  });
});

describe('dispatchCli with a legacy op (execute only)', () => {
  it('a thrown legacy-shaped error logs "stage: cause text" and returns 1', async () => {
    const op: Operation<object, number> = {
      name: 'legacy',
      description: 'legacy',
      params,
      format: () => 'x',
      execute: () => Promise.reject({ stage: 'load', cause: { message: 'm' } }),
    };
    const { ctx, errors } = recordingCtx();
    expect(await dispatchCli(op, {}, ctx)).toBe(1);
    expect(errors).toEqual(['load: m']);
  });

  it('a plain thrown Error logs its message and returns 1', async () => {
    const op: Operation<object, number> = {
      name: 'raw',
      description: 'raw',
      params,
      format: () => 'x',
      execute: () => Promise.reject(new Error('raw')),
    };
    const { ctx, errors } = recordingCtx();
    expect(await dispatchCli(op, {}, ctx)).toBe(1);
    expect(errors).toEqual(['raw']);
  });

  it('a successful legacy op prints format output and returns exitCode', async () => {
    const op: Operation<object, number> = {
      name: 'legacy_ok',
      description: 'legacy_ok',
      params,
      format: (n) => `n=${n}`,
      execute: () => Promise.resolve(2),
      exitCode: () => 0,
    };
    const { ctx } = recordingCtx();
    expect(await dispatchCli(op, {}, ctx)).toBe(0);
    expect(stdoutChunks()).toEqual(['n=2\n']);
  });
});
