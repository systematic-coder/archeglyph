// SPDX-License-Identifier: MPL-2.0

import { Cause, Effect, Exit } from 'effect';
import { watch } from 'node:fs';
import { resolve } from 'node:path';
import { effectOp, type Operation, type OpContext } from '../op';
import { describeError, failFor, type OpError } from '../op_error';
import { type WatchParams, watchParamsSchema } from './watch_params';
import { WatchOutput } from './watch_output';
import { renderEffect } from '../render/op';
import { RenderParams } from '../render/render_params';
import { init } from '@archeglyph/proto/util/init';

const fail = failFor('watch');

export const watchOp: Operation<WatchParams, WatchOutput> = effectOp<WatchParams, WatchOutput>({
  name: 'watch',
  description: 'Watch a diagram file and re-render on changes',
  params: watchParamsSchema as unknown as Operation<WatchParams, WatchOutput>['params'],
  format: (o) => `watched ${o.path} — ${o.cyclesCompleted} render(s) completed`,
  exitCode: () => 0,
  run: Effect.fn('watch.run')(function* (params: WatchParams, ctx: OpContext) {
    const renderParams = init(new RenderParams(), {
      diagram: params.diagram,
      style: params.style,
      theme: params.theme,
      out: params.out,
    });

    yield* renderEffect(renderParams, ctx).pipe(Effect.mapError((e) => fail('initial_render', e)));
    let cyclesCompleted = 1;

    const watchPaths: string[] = [resolve(ctx.projectRoot, params.diagram)];
    if (params.style !== undefined) watchPaths.push(resolve(ctx.projectRoot, params.style));
    if (params.theme !== undefined) watchPaths.push(resolve(ctx.projectRoot, params.theme));

    // Single-parameter register: the arity decides whether an AbortSignal is created.
    return yield* Effect.callback<WatchOutput, OpError>((resume) => {
      const watchers: ReturnType<typeof watch>[] = [];
      let debounceTimer: ReturnType<typeof setTimeout> | undefined;

      // Normal exit (SIGINT): runs here, not in the finalizer below.
      const cleanup = () => {
        if (debounceTimer !== undefined) clearTimeout(debounceTimer);
        for (const watcher of watchers) watcher.close();
        resume(Effect.succeed(init(new WatchOutput(), { cyclesCompleted, path: params.diagram })));
      };

      const onSettle = () =>
        Effect.runPromiseExit(renderEffect(renderParams, ctx)).then((exit) => {
          if (Exit.isFailure(exit)) ctx.logger.error(describeError(Cause.squash(exit.cause)));
          else cyclesCompleted += 1;
        });

      const onEvent = () => {
        if (debounceTimer !== undefined) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          debounceTimer = undefined;
          void onSettle();
        }, 100);
      };

      process.once('SIGINT', cleanup);

      try {
        for (const p of watchPaths) {
          watchers.push(watch(p, onEvent));
        }
      } catch (err) {
        process.off('SIGINT', cleanup);
        for (const watcher of watchers) watcher.close();
        resume(Effect.fail(fail('setup_watch', err)));
        return;
      }

      // Runs only on interruption; the normal path already did all of this in cleanup().
      return Effect.sync(() => {
        process.off('SIGINT', cleanup);
        if (debounceTimer !== undefined) clearTimeout(debounceTimer);
        for (const watcher of watchers) watcher.close();
      });
    });
  }),
});
