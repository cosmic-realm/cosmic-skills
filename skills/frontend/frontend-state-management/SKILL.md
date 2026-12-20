---
name: frontend-state-management
description: Designs local, shared and URL-owned client state with React Context, reducers, Redux Toolkit or Zustand. Use when choosing state ownership, store boundaries or persistence for interactive UI state. Do not use when the source of truth is a remote query cache or authentication provider.
---

# Frontend State Management

## Activation

Activate when choosing state ownership, store boundaries or persistence for interactive UI state.

Positive example: "Choose where to keep unsaved filters and selection across CRM routes."

Also applicable: "Refactor a global store with duplicated derived data and leaking workspace preferences."

## When not to use

- Route "Configure cache freshness for remote customer records." to `frontend-data-fetching`.
- Route "Handle user logout and expired sessions." to `frontend-authentication`.

## Workflow

1. Inventory state by owner, lifetime, share scope and persistence needs; separate remote data, URL state, form drafts and UI preferences.
2. Prefer the nearest owner for local state, URL parameters for shareable navigation and reducers or existing stores for genuinely shared transitions.
3. Use immutable updates, serializable Redux state when applicable, narrow selectors and derived values; avoid synchronizing duplicated sources.
4. Specify reset and persistence behavior on identity or tenant changes; use versioned, non-sensitive storage only where needed.
5. Test transitions, subscription behavior and reload, navigation and tenant-switch cases against the documented ownership map.

## Success criteria (measurable)

- [ ] Each state category has one explicit owner and documented lifetime.
- [ ] State transition and selector tests cover applicable updates without stale derived copies.
- [ ] Logout or tenant switch resets identity-scoped client state and persistence excludes secrets.

## Guardrails

- Do not install multiple competing stores by default, store access tokens in general persisted state or cache private server data indefinitely.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://redux.js.org/style-guide/
- https://zustand.docs.pmnd.rs/
- https://react.dev/learn/extracting-state-logic-into-a-reducer
