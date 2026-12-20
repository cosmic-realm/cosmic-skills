---
name: javascript-engineering
description: Implements browser JavaScript modules, events, asynchronous control flow and safe data transformations. Use when fixing language-level behavior, promise sequencing or browser event handling. Do not use when the main concern is TypeScript types or React hook lifecycle.
---

# JavaScript Engineering

## Activation

Activate when fixing language-level behavior, promise sequencing or browser event handling.

Positive example: "Fix a vanilla JavaScript search handler that produces stale results when requests finish out of order."

Also applicable: "Refactor a browser module to handle promise failures and remove event listeners."

## When not to use

- Route "Model an API's discriminated union and fix strict compiler errors." to `typescript-engineering`.
- Route "Fix an effect that re-subscribes every render in React." to `react-hooks`.

## Workflow

1. Inspect runtime targets, module format, event sources and failure paths; reproduce the behavior with a minimal test.
2. Choose clear module boundaries and pure transformations; use lexical variables, explicit conversions and stable identity when needed.
3. Handle promises using awaited or returned chains, independent tasks with bounded concurrency, and explicit error handling; use AbortSignal or sequence guards for stale work.
4. Register listeners with stable references or abortable options and remove them on teardown; use feature detection before relying on browser-only APIs.
5. Run existing lint and unit tests; exercise success, rejection, cancellation, repeated events and resource cleanup.

## Success criteria (measurable)

- [ ] Success and rejected promises both settle with visible or returned outcomes and no unhandled rejection.
- [ ] A stale response cannot overwrite newer input and listener lifecycle tests pass.
- [ ] Existing lint and relevant unit tests pass without broad exception suppression.

## Guardrails

- Do not use eval, expose credentials, mutate shared objects unexpectedly or confuse a network retry with a guaranteed idempotent operation.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises
- https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
