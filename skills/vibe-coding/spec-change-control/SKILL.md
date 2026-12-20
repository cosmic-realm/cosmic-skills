---
name: spec-change-control
description: Maintains versioned feature specification changes and reconciles downstream plans and acceptance evidence. Use when revising approved requirements after planning or implementation has begun. Do not use when drafting a first specification or decomposing unchanged requirements.
---

# Spec Change Control

## Activation

Activate when revising approved requirements after planning or implementation has begun.

Positive example: "Update a feature spec after authorization requirements change mid-sprint."

Also applicable: "Reconcile old acceptance criteria with a newly approved checkout workflow."

## When not to use

- Route "Draft an initial feature spec." to `spec-driven-planning`.
- Route "Break a stable spec into implementation tasks." to `task-breakdown`.

## Workflow

1. Identify current approved spec revision, request origin, affected criteria and changed assumptions.
2. Describe proposed delta, consequences for code, APIs, data, tests and deployment, and separate decisions needing approval.
3. After approval, version the specification and update impacted plan and task links, marking superseded criteria.
4. Reconcile completed and outstanding evidence against the new version and identify any rollback or rework.

## Success criteria (measurable)

- [ ] Every changed criterion has traceable impact and owner.
- [ ] Previous approved version remains recoverable.
- [ ] Obsolete evidence cannot satisfy changed criteria.

## Guardrails

- Do not change requirements to make failing implementation appear compliant or broaden scope without authorization.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://github.github.com/spec-kit/how-to/sdd.html
- https://github.com/github/spec-kit/blob/main/docs/concepts/spec-persistence.md
