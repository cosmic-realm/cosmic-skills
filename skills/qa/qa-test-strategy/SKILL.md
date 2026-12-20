---
name: qa-test-strategy
description: Plans risk-based QA scope, test levels, coverage, responsibilities and release evidence. Use when defining a project or feature test strategy and acceptance gates. Do not use when the main task is designing individual test cases or configuring CI jobs.
---

# QA Test Strategy

## Activation

Activate when defining a project or feature test strategy and acceptance gates.

Positive example: "Plan QA coverage for a multi-tenant CRM release spanning login, billing, migration and scheduling."

Also applicable: "Define a risk-based test strategy for a new sprint management module with a two-week delivery window."

## When not to use

- Route "Derive boundary and decision-table cases for an invoice discount rule." to `test-case-design`.
- Route "Configure the CI matrix and required test results for a pull request." to `ci-test-quality-gates`.

## Workflow

1. Identify business journeys, requirements, changed components, constraints, stakeholders and relevant historical defects; classify impact and likelihood with a documented rationale.
2. Map each high-risk requirement to the smallest effective test level and type; distinguish manual exploration, unit, integration, contract, UI and non-functional checks.
3. Specify test data, environment, responsibilities, dependencies, entry and exit criteria, and traceability from risks to tests; identify evidence needed for acceptance.
4. Prioritize smoke and regression coverage, negative paths and cross-layer security or reliability risks; define residual risk and exceptions with owners.
5. Record execution scope, outcomes, blocked tests and unresolved defects; communicate a release recommendation based on evidence and route implementation to specialist skills.

## Success criteria (measurable)

- [ ] Every identified high-risk journey has a mapped test objective, planned level and owner.
- [ ] Entry and exit criteria, required evidence and residual-risk decisions are documented.
- [ ] Test plan distinguishes executed, not-run, blocked and failed checks and records unresolved risks.

## Guardrails

- Do not equate case counts or code coverage with quality, promise complete absence of defects or waive security gates without an authorized decision.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/
- https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf
