---
name: spec-implementation-conformance
description: Reconciles delivered behavior against approved specification revisions and acceptance criteria. Use when checking whether a completed implementation conforms to its current spec. Do not use when writing a feature specification or deriving standalone QA test cases.
---

# Spec Implementation Conformance

## Activation

Activate when checking whether a completed implementation conforms to its current spec.

Positive example: "Verify a generated SaaS feature meets the approved role and workflow criteria."

Also applicable: "Identify implementation drift from versioned acceptance requirements."

## When not to use

- Route "Write the initial specification." to `spec-driven-planning`.
- Route "Design boundary-value test cases." to `test-case-design`.

## Workflow

1. Identify current approved spec revision, relevant acceptance criteria and non-goals, and map each to implementation artifacts.
2. Trace each criterion to runnable tests, observed runtime state or review evidence, checking negative paths and authorization boundaries.
3. Classify criteria as verified, failed, blocked or not applicable with explicit rationale.
4. Resolve divergence via approved spec change or bounded implementation correction, then rerun affected evidence.

## Success criteria (measurable)

- [ ] Every applicable criterion has traceable status and evidence.
- [ ] No failed or blocked criterion is labeled passed.
- [ ] Non-goal changes and spec revision mismatch are surfaced.

## Guardrails

- Do not reinterpret requirements to match current behavior, fabricate runtime evidence or conduct destructive testing.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://github.github.com/spec-kit/
- https://github.com/github/spec-kit/blob/main/docs/concepts/spec-persistence.md
