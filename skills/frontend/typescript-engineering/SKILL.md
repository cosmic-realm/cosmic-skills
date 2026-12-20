---
name: typescript-engineering
description: Models frontend contracts with TypeScript inference, narrowing, generics and strict compiler settings. Use when creating types, correcting compiler diagnostics or validating type boundaries. Do not use when the primary task is runtime network behavior or build configuration.
---

# TypeScript Engineering

## Activation

Activate when creating types, correcting compiler diagnostics or validating type boundaries.

Positive example: "Represent a CRM API response as a discriminated union and enforce exhaustive handling."

Also applicable: "Replace unsafe casts in component props with constrained generics and type guards."

## When not to use

- Route "Handle a 401 response and cancel duplicate HTTP requests." to `frontend-api-integration`.
- Route "Fix a production bundler alias that resolves differently from development." to `frontend-build-tooling`.

## Workflow

1. Inspect tsconfig, installed TypeScript version, generated contract types and the failing compiler diagnostic.
2. Model domain states with narrow unions, readable interfaces and explicit nullability; use generics only where a relationship between types matters.
3. At untrusted runtime boundaries accept unknown and validate with a real parser or guard; map external DTOs into local models.
4. Use narrowing and exhaustive checks for variants; preserve inference and restrict assertions to cases backed by evidence.
5. Run the project's typecheck and relevant unit tests; document any intentional compiler exception with scope and reason.

## Success criteria (measurable)

- [ ] Project typecheck passes under existing strictness settings without new unchecked casts or blanket ignore directives.
- [ ] Invalid runtime data is rejected in boundary tests and valid cases map correctly.
- [ ] All relevant union variants are handled and a compile-time or runtime regression test covers the original failure.

## Guardrails

- Do not weaken tsconfig project-wide to silence an error or assume generated types validate JSON at runtime.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://www.typescriptlang.org/docs/handbook/2/narrowing.html
- https://www.typescriptlang.org/docs/handbook/2/basic-types.html
