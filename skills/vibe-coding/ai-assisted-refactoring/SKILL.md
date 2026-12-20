---
name: ai-assisted-refactoring
description: Uses AI to perform bounded behavior-preserving transformations with regression evidence. Use when restructuring existing code without changing intended behavior. Do not use when fixing a specific defect or incrementally replacing a legacy subsystem.
---

# Ai Assisted Refactoring

## Activation

Activate when restructuring existing code without changing intended behavior.

Positive example: "Extract duplicated service logic while preserving all API responses."

Also applicable: "Simplify a generated component without changing interactions."

## When not to use

- Route "Fix a known production bug." to `debugging-root-cause`.
- Route "Replace a legacy module incrementally." to `ai-legacy-modernization`.

## Workflow

1. Identify target code smell and behavior invariants, capture baseline tests and public contracts.
2. Choose the smallest transformation and explicitly prohibit unrelated feature changes.
3. Apply one coherent refactor at a time, inspect callers and diffs and rerun focused tests after each step.
4. Compare observable behavior and compatibility to baseline, roll back the isolated change or flag unverified cases.

## Success criteria (measurable)

- [ ] Public behavior and contracts remain unchanged or approved.
- [ ] Focused tests pass after each step.
- [ ] Diff contains no unrelated generated changes.

## Guardrails

- Do not weaken tests or reset user changes to make refactoring pass; separate behavior changes into reviewed tasks.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://martinfowler.com/books/refactoring.html
- https://google.github.io/eng-practices/review/developer/small-cls.html
