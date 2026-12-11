// SPDX-License-Identifier: MPL-2.0
import { describe, expect, test } from 'bun:test';
import { Context, Data, Effect, Layer } from 'effect';
import { toPromiseResult, toPromiseResultWith } from './effect_compat';

class Svc extends Context.Service<Svc, { readonly n: number }>()('effect_compat.test/Svc') {}

class Boom extends Data.TaggedError('Boom')<{ readonly code: number }> {}

describe('effect_compat', () => {
  test('success -> Ok(value)', async () => {
    const r = await toPromiseResult(Effect.succeed(42));
    expect(r).toEqual({ kind: 'ok', value: 42 });
  });

  test('typed failure -> Err(same instance)', async () => {
    const e = { reason: 'nope' };
    const r = await toPromiseResult(Effect.fail(e));
    expect(r.kind).toBe('err');
    if (r.kind === 'err') expect(r.error).toBe(e);
  });

  test('defect rejects with that Error', async () => {
    const err = new Error('d');
    const p = toPromiseResult(Effect.die(err));
    await expect(p).rejects.toBe(err);
  });

  test('tagged error -> Err whose value is an instance of the class', async () => {
    const r = await toPromiseResult(Effect.fail(new Boom({ code: 7 })));
    expect(r.kind).toBe('err');
    if (r.kind === 'err') {
      expect(r.error instanceof Boom).toBe(true);
      expect((r.error as Boom).code).toBe(7);
    }
  });

  test('toPromiseResultWith supplies the layer services', async () => {
    const run = toPromiseResultWith(Layer.succeed(Svc, { n: 5 }));
    const effect = Effect.gen(function* () {
      const svc = yield* Svc;
      return svc.n * 2;
    });
    const r = await run(effect);
    expect(r).toEqual({ kind: 'ok', value: 10 });
  });

  test('aborted signal rejects', async () => {
    const controller = new AbortController();
    controller.abort();
    const p = toPromiseResult(Effect.never, { signal: controller.signal });
    await expect(p).rejects.toBeDefined();
  });
});
