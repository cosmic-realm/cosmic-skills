---
name: regression-testing
description: Selects and maintains smoke, sanity and regression suites based on change impact and prior failures. Use when deciding what to retest after a change or release. Do not use when choosing repository-wide CI workflow mechanics or diagnosing a flaky individual test.
---

# Regression Testing

## Activation

Activate when deciding what to retest after a change or release.

Positive example: "Select smoke and regression tests for a change to subscription billing and login."

Also applicable: "Create a traceable regression set after fixing a customer profile save defect."

## When not to use

- Route "Configure PR, nightly and release jobs for the test suites." to `ci-test-quality-gates`.
- Route "Investigate a browser test that fails intermittently without a code change." to `test-suite-reliability`.

## Workflow

1. Identify changed files, contracts, data migrations, dependencies and affected workflows; map direct and indirect impact and review defect history.
2. Select a fast smoke subset for basic availability and critical journeys, targeted confirmation tests for fixes, and broader regression based on risk.
3. Include negative paths, boundary data, backward compatibility and relevant security or tenant coverage; reuse maintained cases and avoid duplicate assertions.
4. Define test environment and build, required evidence, timeout budget and escalation rules; run the selected tests or provide an explicit not-run list.
5. Compare with the previous baseline, triage failures, distinguish confirmed fixes from remaining issues and update traceability and stale cases.

## Success criteria (measurable)

- [ ] Selected tests map to identified change impacts and high-risk journeys.
- [ ] Confirmation and regression results record build, executed scope, failure evidence and blocked or omitted cases.
- [ ] Suite selection decisions identify residual risks and avoid marking skipped cases passed.

## Guardrails

- Do not delete failing tests to obtain a green run, treat a successful retry as an unconditional pass or execute destructive tests on real user data.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf
- https://playwright.dev/docs/best-practices
