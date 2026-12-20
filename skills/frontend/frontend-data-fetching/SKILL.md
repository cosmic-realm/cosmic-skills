---
name: frontend-data-fetching
description: Manages asynchronous server state, query keys, freshness, invalidation and mutation reconciliation using the existing cache library. Use when implementing TanStack Query or equivalent remote-state behavior. Do not use when implementing low-level HTTP transport or local UI store state.
---

# Frontend Data Fetching

## Activation

Activate when implementing TanStack Query or equivalent remote-state behavior.

Positive example: "Invalidate tenant-scoped customer records after an edit while preserving pending and error states."

Also applicable: "Implement optimistic task updates with rollback when a mutation fails."

## When not to use

- Route "Implement a typed HTTP client that parses status and response bodies." to `frontend-api-integration`.
- Route "Choose a client store for shared draft filters and modal state." to `frontend-state-management`.

## Workflow

1. Inspect the installed query library version, transport contract, data identity, freshness requirements and existing cache configuration.
2. Define stable query keys with every input affecting results, including tenant or identity where applicable; separate list, detail and pagination keys.
3. Set freshness, refetch and retry policies based on product requirements; propagate AbortSignal where supported and render initial, background, empty and failure states.
4. Invalidate or update narrowly after a successful mutation; when optimistic changes are safe, cancel conflicting reads, snapshot, reconcile or roll back and refetch appropriately.
5. Test concurrent requests, stale results, failed mutations, tenant switches and logout; clear or isolate user-specific cache on identity change.

## Success criteria (measurable)

- [ ] Query cache keys distinguish relevant parameters and identity; cross-tenant data tests pass.
- [ ] Mutation success updates the intended data and failure restores or reconciles optimistic changes.
- [ ] Loading, background refresh, empty and error transitions are covered by tests.

## Guardrails

- Do not treat remote cache as durable authorization, persist sensitive data by default or introduce a second cache library for existing server state.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://tanstack.com/query/latest/docs/framework/react/guides/query-keys
- https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation
- https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults
- https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates
- https://tanstack.com/query/latest/docs/framework/react/guides/query-cancellation
