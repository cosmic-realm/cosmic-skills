---
name: ci-cd-github-actions
description: Creates secure GitHub Actions workflows for Java builds, tests, code quality, containers, and deployment gates. Use when building or reviewing CI/CD pipelines. Do not use when the task is Docker image authoring alone or Kubernetes runtime operations.
---

# Ci Cd Github Actions

## Activation
Treat workflow files as privileged code with access to repository and deployment credentials.

Positive example: “Create a GitHub Actions pipeline that builds, tests, scans, and deploys the Spring service safely.”

## When not to use
- Do not activate for authoring a Dockerfile without a CI workflow; use devops-docker.
- Do not activate for configuring Kubernetes runtime resources; use kubernetes-operations.

## Workflow
1. Define trigger conditions, branch protections, required checks, environments, and release policy.
2. Pin third-party actions to full commit SHAs where supply-chain policy requires it; review action source and update deliberately.
3. Grant the workflow and each job the minimum `permissions` required.
4. Use dependency caching without caching secrets. Avoid exposing secrets to untrusted pull-request contexts.
5. Run formatter/static analysis, unit tests, integration tests, dependency scanning, and packaging in a deterministic order.
6. Use concurrency groups to prevent conflicting deployments.
7. Separate build from deploy. Promote the same immutable artifact between environments rather than rebuilding different binaries.
8. Use protected environments and short-lived identity federation/OIDC for cloud deploy credentials where supported.
9. Add artifact retention, provenance/SBOM where required, rollback plan, and deployment smoke checks.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Least-privilege `permissions` are explicit.
- [ ] Actions are pinned/reviewed.
- [ ] Secrets are unavailable to untrusted forks.
- [ ] Artifacts are immutable and traceable to commit.
- [ ] Deployment is gated by tests and protected environment.
- [ ] Workflow can be rerun safely.

## Guardrails
Do not use `pull_request_target` with untrusted checkout and secrets. Do not echo secrets or dump full environments. Do not deploy from arbitrary branches or mutable image tags.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions
- https://docs.github.com/en/actions/deployment/security-hardening-your-deployments
