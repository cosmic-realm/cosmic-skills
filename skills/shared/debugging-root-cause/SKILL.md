---
name: debugging-root-cause
description: Finds root causes of backend defects through reproducible evidence, hypothesis testing, logs, traces, and minimal fixes. Use when a bug, regression, flaky test, or production incident occurs. Do not use when the task is greenfield architecture planning or pre-release readiness auditing.
---

# Debugging Root Cause

## Activation
Do not guess at a fix before reproducing or narrowing the failure.

Positive example: “A recent deployment caused intermittent 500s; reproduce the failure and find the smallest safe fix.”

## When not to use
- Do not activate for planned feature architecture with no defect; use backend-architecture.
- Do not activate for a pre-release operational readiness audit; use production-readiness.

## Workflow
1. Capture exact symptom, expected behaviour, environment/version, recent changes, frequency, and impact.
2. Reproduce with the smallest deterministic case. Preserve failing input and logs safely.
3. Trace the request/data path and identify the first point where actual behaviour diverges from expected behaviour.
4. Form explicit hypotheses and design the cheapest experiment that can falsify each one.
5. Inspect logs, traces, metrics, SQL plans, thread dumps, heap data, and dependency status as relevant.
6. Distinguish root cause from contributing factors and symptoms.
7. Implement the smallest durable fix. Add a regression test that fails on the old behaviour.
8. Run adjacent tests and assess compatibility, migration and rollback risk.
9. Report root cause, evidence, fix, verification, and residual uncertainty.

## Success criteria (measurable)
Require evidence for each applicable criterion: code change, test result, measurement, or documented decision.
- [ ] Reproduction or bounded evidence exists.
- [ ] Hypotheses were tested, not assumed.
- [ ] Fix addresses cause, not symptom only.
- [ ] Regression test added.
- [ ] Logs/output contain no exposed secrets.
- [ ] Verification and remaining uncertainty stated.

## Guardrails
Do not randomly change multiple components at once. Do not suppress exceptions, add broad retries, or increase timeouts without diagnosis. Do not delete a failing test to make CI green.

## Context budget
- Load on activation match; do not preload siblings.
- Read relevant files, tests, configuration and version-specific references; bound logs/excerpts and summarize evidence.
- Keep body under 1,200 estimated tokens (~600 words); defer deep examples to resources opened only when needed.

## References
- https://sre.google/sre-book/effective-troubleshooting/
- https://opentelemetry.io/docs/concepts/observability-primer/
