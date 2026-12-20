---
name: frontend-rendering
description: Chooses client rendering, server rendering, prerendering, streaming, hydration and cache boundaries. Use when deciding how pages render or diagnosing hydration and revalidation behavior. Do not use when the task primarily concerns route topology or HTTP client transport.
---

# Frontend Rendering

## Activation

Activate when deciding how pages render or diagnosing hydration and revalidation behavior.

Positive example: "Choose static public pages and request-scoped rendering for an authenticated SaaS dashboard."

Also applicable: "Resolve a hydration mismatch caused by client timezone and browser-only state."

## When not to use

- Route "Create nested workspace routes with an error boundary." to `nextjs-engineering`.
- Route "Refresh cached customer queries following a mutation." to `frontend-data-fetching`.

## Workflow

1. Identify framework version and router configuration, especially cache settings; classify route data by freshness, identity, SEO and interactivity needs.
2. Document a route-level rendering strategy using CSR, request-time rendering, prerendering or revalidation as appropriate; separate server and client boundaries.
3. Keep secrets and privileged data in server-only modules; do not serialize private fields into client props or share personalized cache entries.
4. Make initial server and client output deterministic; isolate browser-only values until hydration and stream only independent loading boundaries.
5. Inspect production build route output, rendered HTML, hydration warnings, cache behavior and two distinct identity sessions.

## Success criteria (measurable)

- [ ] Each changed route has a documented render mode and freshness policy verified in a production build.
- [ ] Representative pages hydrate without unexplained mismatches and show usable loading or error states.
- [ ] Cross-user and cross-tenant cache isolation tests pass where personalized rendering is used.

## Guardrails

- Do not assume framework caching defaults across versions, disable SSR wholesale to hide hydration bugs or cache private responses in shared infrastructure.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://nextjs.org/docs/app/getting-started/server-and-client-components
- https://nextjs.org/docs/app/getting-started/caching
- https://nextjs.org/docs/app/guides/production-checklist
