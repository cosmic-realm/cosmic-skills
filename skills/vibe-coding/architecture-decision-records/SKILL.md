---
name: architecture-decision-records
description: Documents individual architecture decisions with context alternatives tradeoffs and status history. Use when recording a material architecture choice and its rationale. Do not use when designing an entire system or generating a feature specification.
---

# Architecture Decision Records

## Activation

Activate when recording a material architecture choice and its rationale.

Positive example: "Capture why a service uses PostgreSQL rather than a document store."

Also applicable: "Supersede an ADR after a change in tenant isolation requirements."

## When not to use

- Route "Design distributed service topology." to `system-design`.
- Route "Specify the requirements of a new feature." to `spec-driven-planning`.

## Workflow

1. Identify the decision owner, date, scope, constraints and evidence.
2. Compare feasible alternatives against named quality attributes, costs, reversibility and risks without inventing measurements.
3. Record selected decision, rejected alternatives, consequences and follow-up validation with stable ID and status.
4. Link relevant specification, implementation and prior ADRs, supersede rather than silently rewrite approved history.

## Success criteria (measurable)

- [ ] Decision and rationale are explicit.
- [ ] Alternatives and consequences are recorded.
- [ ] Supersession links and evidence are traceable.

## Guardrails

- Never document unapproved choices as accepted or include secrets or confidential proprietary details in public ADRs.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://adr.github.io/
- https://github.github.com/spec-kit/how-to/sdd.html
