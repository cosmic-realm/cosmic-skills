---
name: react-hooks
description: Implements custom hooks and diagnoses dependencies, stale closures, subscriptions and cleanup. Use when React hook behavior, effect synchronization or reusable stateful logic is the main concern. Do not use when building component markup or designing a server-state cache.
---

# React Hooks

## Activation

Activate when React hook behavior, effect synchronization or reusable stateful logic is the main concern.

Positive example: "Fix a custom subscription hook that leaks connections when the workspace changes."

Also applicable: "Extract repeatable lifecycle logic into a hook and test cleanup under Strict Mode."

## When not to use

- Route "Build a reusable customer list with clear props and keys." to `react-engineering`.
- Route "Invalidate a TanStack Query cache after updating a record." to `frontend-data-fetching`.

## Workflow

1. Check React version, hook inputs, dependency lint and the external system being synchronized; reproduce with rerender and unmount.
2. Distinguish render calculations, event handlers and genuine synchronization; remove effects that merely duplicate derived state.
3. Call hooks consistently at the top level; include reactive dependencies and redesign unstable inputs rather than hiding lint errors.
4. Pair subscriptions, timers and async work with cleanup and stale-response protection; handle setup-cleanup-setup safely in development.
5. Give a custom hook a focused contract and test initial state, dependency changes, unmount and rejection.

## Success criteria (measurable)

- [ ] Dependency lint passes without new suppressions and effects have a stated external synchronization purpose.
- [ ] Tests demonstrate cleanup on dependency change and unmount with no duplicate live subscription.
- [ ] Stale asynchronous results cannot update the wrong view after rerender.

## Guardrails

- Do not use hooks conditionally, suppress Strict Mode checks or use a ref simply to prevent legitimate setup on remount.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://react.dev/learn/synchronizing-with-effects
- https://react.dev/learn/reusing-logic-with-custom-hooks
