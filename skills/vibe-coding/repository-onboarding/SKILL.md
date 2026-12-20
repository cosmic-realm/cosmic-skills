---
name: repository-onboarding
description: Produces an evidence-based repository orientation and verified entry-point map for a new contributor or coding agent. Use when starting work in an unfamiliar repository before choosing implementation files. Do not use when optimizing context for an already understood task or designing architecture.
---

# Repository Onboarding

## Activation

Activate when starting work in an unfamiliar repository before choosing implementation files.

Positive example: "Onboard an agent to a Java and React monorepo and identify runnable entry points."

Also applicable: "Map package boundaries and document verified build commands for a legacy service."

## When not to use

- Route "Reduce an existing agent session's context footprint." to `agent-context-engineering`.
- Route "Design new service module boundaries." to `backend-architecture`.

## Workflow

1. Inspect repository guidance, tracked top-level files, manifests, lockfiles and CI without executing unknown scripts.
2. Trace a representative request or build through actual entry points, module dependencies and test locations.
3. Identify supported runtime versions, documented setup commands, owners and configuration sources, marking unknowns and sensitive areas.
4. Publish a concise path-linked orientation and distinguish commands inspected from commands actually verified.

## Success criteria (measurable)

- [ ] Every mapped entry point resolves to a tracked path.
- [ ] Build and test commands have source and verification status.
- [ ] Unresolved assumptions and boundaries are recorded.

## Guardrails

- Do not run unreviewed bootstrap scripts or expose environment secrets; avoid broad source dumps.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex
- https://reproducible-builds.org/docs/perimeter/
