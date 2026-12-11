# Effect conventions (archeglyph)

Project-local rules for using Effect in this repo. Adapted from `refs/opencode`
(AGENTS.md and `.opencode/skills/effect/SKILL.md`).

## The rule

1. **Async/IO code outside the editor UI becomes Effect** (`Effect<A, E, R>`). "Async/IO" = returns a Promise, touches fs/network/worker/timers/process, or owns a resource. Dependencies are services (`Context.Service`) provided by layers; resources use `Effect.acquireRelease`.
2. **Synchronous code is left exactly as it is**: plain functions, `Result` for errors, throws untouched, even when called from inside `Effect.gen`. Adapt at the CALL SITE with `fromResult` / `Effect.try` / `Effect.sync`; never rewrite the sync function. Never make a sync function return `Effect`. Never un-async an async function (loaders are async today, so they become `loadXE`; their sync internals stay byte-identical).
3. **Boundary**: Effect programs call sync code freely; sync code never calls Effect. The editor and the tests keep `Promise<Result<...>>` facades (`toPromiseResult`) over the core Effect implementations.

Review checklist for EVERY change: "Did I change a sync function's signature or body (other than a new call site wrapping it)? If yes, revert that hunk."

### Areas

- Effect: ops (all operations, `render` and `watch` included), cli entry, core loaders, core ELK service and layers, core layout adapter/engine/seed, core scene and render pipelines.
- Sync, untouched: core resolver, validator, edge router, renderer, delta, diff, mermaid, geometry, text, layout data classes, `resolve_pipeline`, `pipeline_error`; proto util; themes; importer.
- Out of scope: dev scripts (`build_cli`, `manual`, `spdx`, `code_view`, `editor_screenshot`, `pr_*`). Editor UI stays Solid/Promise.

## Core services

- `effect_compat.ts`: `toPromiseResult`, `toPromiseResultWith`, `fromCoreResult` (core twin of the ops `fromResult`).
- `loaders`: `LoadError` (`Data.TaggedError`), `loadDiagramE` / `loadStylesheetE` / `loadDeltaE` / `loadThemeE`, with Promise facades of the old names.
- `layout/elk_service`: `Elk` service. `elkFrom(elk)` is non-owning (tests, editor singleton); `acquireElk` and `elkLayer` own the worker and terminate it on scope close.
- `layout/layout_service`: `LayoutAdapterService`, `LayoutEngineService`, and the shims `adapterFromPromise` / `engineFromPromise` over the unchanged Promise interfaces.
- `pipeline/scene_pipeline`: `scenePipelineE`, `layoutPipelineE`. The Promise facades keep their signatures.

## Facade pattern

Every async public core function `f(...)` gets an Effect twin `fE(...)`. `f` is `toPromiseResult(fE(...))`: same signature and error shape. E variants take services from `R`; Promise facades supply them with `Effect.provide` / `Effect.provideService` from their constructor or function arguments.

## Errors

- `OpError` (ops): fields `op`, `stage` and optional `cause`. `stage` strings are user-visible: keep them stable. Core errors (`LoadError`, `PipelineError`, `LayoutError`) are mapped to `OpError` at the op boundary with `Effect.mapError((e) => fail(stage, e))`.
- `LoadError` is `Data.TaggedError('LoadError')`.
- `PipelineError` and `LayoutError` stay plain classes. Effect's error channel accepts any value. Tag them only if a consumer needs `Effect.catchTag`.

## Style

- Do not return `Effect` from synchronous helpers. Sync parsing and validation stay sync.
- Use `Effect.gen` for multi-step flows and `Effect.fn("op.run")` for named entry points.
- Use named imports from `effect` (`import { Effect, Data } from "effect"`). No `import * as`. Core never imports `Schema` (it adds bundle size).
- Bind services to variables before calling methods. No nested `yield* (yield* Foo).bar()`.
- Layers are explicit and visible in tests. No hidden `provide`.
- ManagedRuntime only in facade classes, and only if measured necessary.
- Editor source does not import `effect` directly (convention; the bundle contains it transitively through core facades). `test/editor_no_effect.test.ts` checks this.
- No `any`, no `!`, and no unchecked casts to satisfy the types.

## Source of truth

- Use the Effect v4.2.1 source (`refs/effect/packages/effect/src`), not memory and not older v2/v3 examples.
- Name check: use `Data.TaggedError` or `Schema.TaggedError`. `Schema.TaggedErrorClass` does not exist in 4.2.1, so ignore it when it appears in other docs.

## Tests

- Use `it.effect` from `test/lib/effect.ts`.
- Use real temp dirs via `tmpDir()`.
- Run tests through the repo `test` script only.
