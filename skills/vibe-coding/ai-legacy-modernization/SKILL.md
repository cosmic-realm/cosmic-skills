---
name: ai-legacy-modernization
description: Plans and implements incremental AI-assisted legacy subsystem replacement with behavioral parity. Use when modernizing a legacy application while keeping existing consumers and data intact. Do not use when refactoring a small module or migrating a database engine.
---

# Ai Legacy Modernization

## Activation

Activate when modernizing a legacy application while keeping existing consumers and data intact.

Positive example: "Replace legacy Java integration modules behind existing interfaces in stages."

Also applicable: "Migrate a monolithic component while comparing old and new behavior."

## When not to use

- Route "Extract a helper without behavior change." to `ai-assisted-refactoring`.
- Route "Migrate data from MySQL to PostgreSQL." to `database-engine-migration`.

## Workflow

1. Map legacy entry points, contracts, data ownership, dependencies and undocumented behavior using actual traces and tests.
2. Define incremental migration seam, coexistence strategy, parity fixtures and rollback boundaries.
3. Implement a bounded replacement in an isolated branch, compare outputs and side effects against the legacy implementation.
4. Stage activation only after review and parity evidence, retire old code only after dependencies and rollback requirements are resolved.

## Success criteria (measurable)

- [ ] Legacy contract fixtures run against both paths.
- [ ] Each stage has explicit coexistence and rollback plan.
- [ ] No legacy path is removed before verified migration.

## Guardrails

- Do not perform production data migration, rewrite entire systems or remove legacy dependencies without approval and recovery evidence.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://developers.openai.com/cookbook/examples/codex/code_modernization
- https://martinfowler.com/bliki/OriginalStranglerFigApplication.html
