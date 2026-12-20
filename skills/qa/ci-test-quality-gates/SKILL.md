---
name: ci-test-quality-gates
description: Designs risk-based test stages, pass and fail thresholds, reports and test evidence for continuous integration. Use when specifying required automated QA checks for pull requests, nightly runs or releases. Do not use when building general CI infrastructure or selecting individual regression test cases.
---

# CI Test Quality Gates

## Activation

Activate when specifying required automated QA checks for pull requests, nightly runs or releases.

Positive example: "Define PR smoke, nightly regression and release acceptance gates for a SaaS repository."

Also applicable: "Configure test reporting so skipped tests, flaky retries and failed quality thresholds are visible."

## When not to use

- Route "Configure deployment workflows, runner permissions and secret management." to `ci-cd-github-actions`.
- Route "Select regression cases for changed business rules." to `regression-testing`.

## Workflow

1. Inspect repository workflow, test inventory, execution time, failure history and required protections; identify fast checks and higher-cost verification by risk.
2. Specify required versus advisory checks, trigger, matrix, resource limits, dependencies and explicit thresholds based on project requirements; ensure failure codes propagate.
3. Run tests using isolated inputs, safe credentials and stable environment versions; archive sanitized reports, logs and diagnostics even for failures where supported.
4. Keep skip, blocked, retry-pass and quarantine counts visible; document exception policy with owner and expiry and avoid treating optional jobs as required without agreement.
5. Verify a representative pass and deliberate failure in an authorized test context, inspect reported status and artifacts, and document gate ownership and remaining coverage.

## Success criteria (measurable)

- [ ] Each required gate has defined trigger, success condition and visible outcome.
- [ ] A controlled failing check produces a failing gate and diagnostic artifact rather than a false green result.
- [ ] Reports distinguish initial failures, retries, skipped and blocked coverage and record approved exceptions.

## Guardrails

- Do not bypass branch protection, weaken gates to hide failures, expose secrets to untrusted pull requests or deploy as a side effect of test verification.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax
- https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts
- https://grafana.com/docs/k6/latest/using-k6/thresholds/
