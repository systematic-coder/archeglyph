# Effect conventions (archeglyph)

Project-local rules for using Effect in this repo. Adapted from `refs/opencode`
(AGENTS.md and `.opencode/skills/effect/SKILL.md`).

## Scope

- Effect is used in `ops` and `cli` only.
- `core` and `editor` stay Promise / `Result` / sync. `editor` must not import `effect` (it ships in the browser bundle).
- Keep `Result` at the core boundary. Adapt it at the op boundary with `fromResult` (sync) and `fromResultPromise` (async).

## Source of truth

- Use the Effect v4.2.1 source (`refs/effect/packages/effect/src`), not memory and not older v2/v3 examples.
- Name check: use `Data.TaggedError` or `Schema.TaggedError`. `Schema.TaggedErrorClass` does not exist in 4.2.1, so ignore it when it appears in other docs.

## Errors

- One `OpError` class with fields `op`, `stage` and optional `cause`.
- `stage` strings are user-visible. Keep them stable.

## Style

- Do not return `Effect` from synchronous helpers. Sync parsing and validation stay sync.
- For untrusted JSON inside an Effect program, prefer `Schema.UnknownFromJsonString` or `Schema.decodeUnknownOption` over `JSON.parse` in `Effect.try`.
- Use `Effect.gen` for multi-step flows and `Effect.fn("op.run")` for named entry points.
- Bind services to variables before calling methods. No nested `yield* (yield* Foo).bar()`.
- Layers are explicit and visible in tests. No hidden `provide`.
- No ManagedRuntime until a service exists.
- No `any`, no `!`, and no unchecked casts to satisfy the types.

## Tests

- Use `it.effect` from `test/lib/effect.ts`.
- Use real temp dirs via `tmpDir()`.
- Run tests through the repo `test` script only.
