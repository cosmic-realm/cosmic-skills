---
name: nextjs-engineering
description: Implements Next.js route structure, layouts, navigation, route handlers and error boundaries. Use when adding or repairing Next.js App Router or Pages Router application structure. Do not use when rendering or cache strategy is the central decision.
---

# Next.js Engineering

## Activation

Activate when adding or repairing Next.js App Router or Pages Router application structure.

Positive example: "Add nested CRM workspace routes, loading UI and not-found handling to an existing Next.js app."

Also applicable: "Fix direct refresh and back navigation on a dynamic route."

## When not to use

- Route "Choose per-route rendering and revalidation for personalized pages." to `frontend-rendering`.
- Route "Map Spring REST errors to an existing browser API client." to `frontend-api-integration`.

## Workflow

1. Inspect Next.js version, router type, routing tree, config and existing conventions; do not mix incompatible router APIs.
2. Map route segments, parameters, layouts and navigation requirements; decide loading, error and not-found behavior before edits.
3. Use framework navigation and the installed version's parameter APIs; validate inputs at server boundaries and keep route handlers narrow.
4. Choose appropriate server/client composition with frontend-rendering if required; avoid unnecessary internal HTTP hops in server components.
5. Run production build and route tests covering direct load, navigation, missing resource and unauthorized data access.

## Success criteria (measurable)

- [ ] Build and typecheck pass for the installed Next.js version.
- [ ] Direct navigation, refresh, back navigation and expected error or missing-resource states work.
- [ ] Sensitive data remains server-side and protected route handlers authorize each request.

## Guardrails

- Do not convert all components to client components, follow outdated router APIs or rely on a layout visibility check as authorization.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://nextjs.org/docs/app/getting-started/linking-and-navigating
- https://nextjs.org/docs/app/getting-started/error-handling
- https://nextjs.org/docs/app/getting-started/server-and-client-components
