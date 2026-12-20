---
name: infrastructure-policy-as-code
description: Implements versioned infrastructure guardrails and allow/deny evaluation with tested exception handling. Use when writing reusable policies for IaC or deployment configuration. Do not use when hardening a single Kubernetes workload or defining QA test gates.
---

# Infrastructure Policy as Code

## Activation

Activate when writing reusable policies for IaC or deployment configuration.

Positive example: "Write Conftest policies that reject public storage and missing environment tags."

Also applicable: "Design a Kyverno or OPA policy rollout with audit mode and expiring exceptions."

## When not to use

- Route "Harden a specific pod service account and security context." to `kubernetes-security`.
- Route "Define PR regression test thresholds." to `ci-test-quality-gates`.

## Workflow

1. Define policy intent, scope, data schema, enforcement point, error behavior and exception ownership; inspect actual engine version.
2. Translate requirements into narrow rules with actionable messages and explicit treatment of missing or unknown values; version policy alongside tests.
3. Create allowed, denied, boundary and exception fixtures; run engine-specific tests and inventory impact in audit mode before enforcing.
4. Review results and false positives, define staged enforcement and rollback, and verify that unauthorized changes cannot bypass the policy.

## Success criteria (measurable)

- [ ] Each rule has positive, negative and boundary tests with expected decision.
- [ ] Exceptions are scoped with reason, owner and expiry.
- [ ] Audit-to-enforce transition has measured impact and rollback.

## Guardrails

- Do not disable existing guardrails, bypass approval or enforce broad untested policies on production; redact sensitive plan inputs.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://www.openpolicyagent.org/docs/policy-language
- https://github.com/open-policy-agent/conftest
- https://kyverno.io/docs/
