---
name: ai-prototype-hardening
description: Converts a generated proof of concept into a maintained application by replacing stubs and fragile paths. Use when improving a working-looking AI-generated prototype for real application behavior. Do not use when conducting an overall production readiness audit or designing a greenfield architecture.
---

# Ai Prototype Hardening

## Activation

Activate when improving a working-looking AI-generated prototype for real application behavior.

Positive example: "Replace mock persistence and fake API responses in an AI-generated prototype."

Also applicable: "Harden a demo app's actual failure states and configuration before integration."

## When not to use

- Route "Audit release readiness for an established service." to `production-readiness`.
- Route "Design a new system from requirements." to `system-design`.

## Workflow

1. Inventory implemented versus simulated features, placeholders, duplicated modules and assumptions against requirements.
2. Prioritize real data boundaries and error paths, route specialist auth persistence or UI tasks to existing domain skills.
3. Replace stubs incrementally with authorized integrations and explicit failure, empty and loading states.
4. Verify representative vertical journeys and negative cases in an isolated environment, document residual demo limitations.

## Success criteria (measurable)

- [ ] No required feature claims success using placeholder data.
- [ ] Representative end-to-end and error paths have evidence.
- [ ] Unimplemented features are explicitly marked.

## Guardrails

- Do not expose real customer data or silently switch to production endpoints; avoid unnecessary framework rewrites.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://docs.github.com/en/copilot/tutorials/review-ai-generated-code
- https://csrc.nist.gov/Pubs/sp/800/218/Final
