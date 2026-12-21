---
name: production-readiness
description: Audits a backend service before production for reliability, security, performance, operational readiness, and safe rollout. Use before release or launch. Do not use when the task is single feature implementation or active incident root-cause debugging.
---

# Production Readiness

## Activation
Require observable evidence for each readiness claim.

Positive example: “Assess whether a backend release is safe across security, reliability, observability, rollback, and operations.”

## When not to use
- Do not activate for implementing one isolated endpoint or code change.
- Do not activate for diagnosing one active incident; use debugging-root-cause.

## Workflow
1. Review threat model, access controls, tenant isolation, secrets, data classification, and vulnerability posture.
2. Review capacity assumptions, load tests, database connection pools, Redis memory, thread pools, queue depth, timeouts, and rate limits.
3. Verify backups, restore drills, migration rollback/forward strategy, retention, and disaster recovery objectives.
4. Verify health checks, graceful shutdown, readiness, dependency degradation, and safe retry behaviour.
5. Confirm metrics, logs, traces, SLOs, dashboards, actionable alerts, and on-call ownership.
6. Verify container and deployment configuration, least privilege, immutable artifacts, feature flags, and staged rollout.
7. Exercise smoke tests, canary checks, rollback, and incident runbooks.
8. Review data privacy, audit logs, deletion/export workflows, and tenant offboarding.
9. Produce a readiness report with PASS, FAIL, or NOT VERIFIED for every control and named owners for gaps.

## Success criteria (measurable)
Require evidence for each applicable criterion: code change, test result, measurement, or documented decision.
- [ ] Backups restored in a drill.
- [ ] Auth/security and tenant isolation tests pass.
- [ ] Capacity/load test evidence exists.
- [ ] Rollout and rollback are tested.
- [ ] Observability and on-call ownership are clear.
- [ ] No critical unresolved vulnerability without explicit risk acceptance.

## Guardrails
Do not mark NOT VERIFIED as PASS. Do not infer operational readiness from a successful build. Do not launch without a rollback path for schema and application changes.

## Context budget
- Load on activation match; do not preload siblings.
- Read relevant files, tests, configuration and version-specific references; bound logs/excerpts and summarize evidence.
- Keep body under 1,200 estimated tokens (~600 words); defer deep examples to resources opened only when needed.

## References
- https://sre.google/sre-book/table-of-contents/
- https://docs.spring.io/spring-boot/reference/actuator/
