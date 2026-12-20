---
name: frontend-architecture
description: Designs frontend feature boundaries, dependency direction, public interfaces and scalable application structure. Use when planning or refactoring modules across multiple UI features. Do not use when fixing one component or designing backend services.
---

# Frontend Architecture

## Activation

Activate when planning or refactoring modules across multiple UI features.

Positive example: "Organize a multi-tenant CRM frontend into independently maintainable customer, sprint and billing modules."

Also applicable: "Resolve cyclic feature imports between dashboard and account modules."

## When not to use

- Route "Extract a reusable list component within one feature." to `react-engineering`.
- Route "Design Spring Boot service and domain boundaries." to `backend-architecture`.

## Workflow

1. Inspect existing route tree, module graph, team ownership, runtime boundaries and build constraints; identify concrete coupling problems.
2. Define feature responsibilities and public interfaces; keep domain-specific UI, data adapters and state near the feature that owns them.
3. Separate shared primitives from feature behavior, inject external services through narrow interfaces and avoid circular imports or deep cross-feature paths.
4. Model tenant and authorization boundaries consistently; align frontend contracts with backend APIs and document decisions and alternatives.
5. Plan incremental migration with tests, import checks and rollback points; use the existing repository conventions.

## Success criteria (measurable)

- [ ] Documented module map and dependency direction cover changed features and shared contracts.
- [ ] Import or dependency checks show no new cycles or private cross-feature imports.
- [ ] Representative navigation and feature integration tests pass after the migration.

## Guardrails

- Do not prescribe microfrontends, a new framework or wholesale folder churn without a demonstrated need; server authorization remains authoritative.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://react.dev/learn/thinking-in-react
- https://nextjs.org/docs/app/getting-started/server-and-client-components
- https://redux.js.org/style-guide/
