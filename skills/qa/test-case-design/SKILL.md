---
name: test-case-design
description: Derives traceable test cases using equivalence partitions, boundary analysis, decision tables and state transitions. Use when translating requirements into test inputs, expected results and coverage. Do not use when planning whole-release strategy or exploring undocumented behavior.
---

# Test Case Design

## Activation

Activate when translating requirements into test inputs, expected results and coverage.

Positive example: "Create boundary and decision-table tests for billing discounts, invalid quantities and role-based approval."

Also applicable: "Design state-transition cases for sprint task status changes and forbidden transitions."

## When not to use

- Route "Choose test levels and release exit criteria for a SaaS delivery." to `qa-test-strategy`.
- Route "Investigate a document viewer with incomplete requirements using time-boxed charters." to `exploratory-testing`.

## Workflow

1. Read the requirement, domain rules, constraints, state transitions and error contract; surface ambiguity instead of inventing expected behavior.
2. Partition valid and invalid inputs, select representatives and values at and around boundaries; build feasible condition-action combinations and document exclusions.
3. For stateful behavior map states, events, permitted transitions and invalid transitions; consider timing, concurrency and ownership where specified.
4. Write cases with unique IDs, preconditions, data, actions and observable expected results; include cleanup and traceability to the requirement or risk.
5. Review redundant and missing combinations, prioritize by risk, and confirm disputed rules with owners before automating.

## Success criteria (measurable)

- [ ] Each case maps to a stated rule and has an independently defined expected result.
- [ ] Relevant equivalence classes, boundary values and feasible decision or transition cases are covered or explicitly justified.
- [ ] Invalid inputs and forbidden transitions have negative cases with expected observable behavior.

## Guardrails

- Do not derive expected results solely from current code output, use real sensitive data unnecessarily or label speculative requirements as confirmed.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf
- https://cucumber.io/docs/gherkin/reference/
