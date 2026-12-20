---
name: ci-cd-pipeline-engineering
description: Designs platform-neutral build, test, artifact promotion and deploy pipeline architecture with secure execution boundaries. Use when designing a multi-stage delivery system across environments or CI platforms. Do not use when writing GitHub Actions-specific workflows or defining QA thresholds.
---

# CI/CD Pipeline Engineering

## Activation

Activate when designing a multi-stage delivery system across environments or CI platforms.

Positive example: "Design a repeatable Jenkins or GitLab delivery pipeline from commit to production."

Also applicable: "Migrate a monolithic build pipeline to reusable stages and immutable artifact promotion."

## When not to use

- Route "Write a GitHub Actions workflow for Maven tests." to `ci-cd-github-actions`.
- Route "Decide which QA checks block release." to `ci-test-quality-gates`.

## Workflow

1. Map repository triggers, trust boundaries, build dependencies, runners, environments and current delivery bottlenecks; select an existing platform.
2. Separate build/test/package from deployment; pin dependencies and runner images, isolate untrusted changes, use scoped credentials and reproducible cache keys.
3. Specify stage inputs, outputs, artifact digest, approval gates, concurrency and failure propagation; promote the same verified artifact instead of rebuilding per environment.
4. Validate happy path and controlled failures on a sandbox branch, including cancellation and rollback; measure delivery performance with consistent definitions and evidence.

## Success criteria (measurable)

- [ ] Pipeline artifact identity remains consistent across promotion stages.
- [ ] Unauthorized triggers cannot use deployment credentials; failed required stages block promotion.
- [ ] Controlled success/failure and recovery paths have recorded outcomes.

## Guardrails

- Do not deploy production or bypass protection gates as part of pipeline testing; do not leak secrets in runner logs or artifacts.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://docs.gitlab.com/ci/pipelines/
- https://www.jenkins.io/doc/book/pipeline/
- https://dora.dev/guides/dora-metrics/
