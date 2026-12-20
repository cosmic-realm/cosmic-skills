---
name: project-constitution-engineering
description: Defines durable cross-feature engineering principles with enforceable quality requirements and exception ownership. Use when establishing shared development policy before feature-level planning. Do not use when writing one feature specification or configuring a particular agent client.
---

# Project Constitution Engineering

## Activation

Activate when establishing shared development policy before feature-level planning.

Positive example: "Create a project constitution requiring test evidence and compatibility checks."

Also applicable: "Define exception rules for approved architecture deviations."

## When not to use

- Route "Write acceptance criteria for a checkout feature." to `spec-driven-planning`.
- Route "Configure AGENTS.md for a coding agent." to `coding-agent-instructions`.

## Workflow

1. Identify stakeholder priorities, existing architectural constraints, regulatory boundaries and quality risks.
2. Translate stable principles into concise rules with rationale, applicability and observable verification mechanisms.
3. Separate normative policy from examples and define ownership, approval, exception expiry and change history.
4. Review against existing CI and representative tasks, resolve conflicting principles and version the agreed policy.

## Success criteria (measurable)

- [ ] Each mandatory rule has an owner and check or explicit review gate.
- [ ] Exceptions have rationale and expiry.
- [ ] Constitution is distinguishable from per-feature specs.

## Guardrails

- Do not introduce organizational policy or mandate changes without authorized owner approval; do not equate prose with enforced controls.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://github.github.com/spec-kit/
- https://csrc.nist.gov/Pubs/sp/800/218/Final
