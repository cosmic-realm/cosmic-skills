---
name: test-suite-reliability
description: Diagnoses intermittent test failures, nondeterminism, state leakage and unreliable retry behavior. Use when investigating flaky tests or stabilizing an existing suite. Do not use when selecting regression scope or repairing a confirmed product defect.
---

# Test Suite Reliability

## Activation

Activate when investigating flaky tests or stabilizing an existing suite.

Positive example: "Investigate a browser test that fails only under parallel CI workers."

Also applicable: "Identify whether an intermittent integration failure is caused by test data, timing or a product race."

## When not to use

- Route "Choose which workflows must be retested after an application release." to `regression-testing`.
- Route "Diagnose a reproducible production-side exception and implement the fix." to `debugging-root-cause`.

## Workflow

1. Collect first-attempt failures, retry outcomes, seed, worker, environment and traces over repeated runs; distinguish flaky behavior from stable defects and infrastructure outages.
2. Reproduce isolated and parallel runs, inspect shared state, timing, race conditions, external services, clocks and random inputs; change one variable at a time.
3. Replace arbitrary sleeps with conditions and deadlines, isolate fixtures, control randomness and clean up resources; fix real application races instead of weakening assertions.
4. Use bounded retries only according to policy and report retry-pass separately; quarantine only with owner, linked issue, expiry and documented risk.
5. Rerun under representative conditions, report trial count and observed failure rate before and after, and restore quarantined coverage when fixed.

## Success criteria (measurable)

- [ ] Initial failure evidence and reproducible conditions or explicit uncertainty are recorded.
- [ ] Stabilization preserves meaningful assertions and repeated runs show measured outcomes.
- [ ] Retries or quarantines remain visible with owners and remediation criteria.

## Guardrails

- Do not suppress failures, ignore a product concurrency defect or infer zero failure probability from a small successful sample.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://playwright.dev/docs/test-retries
- https://docs.cypress.io/app/core-concepts/test-isolation
- https://playwright.dev/docs/best-practices
