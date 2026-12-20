---
name: kubernetes-security
description: Hardens Kubernetes workload and control-plane access using RBAC, Pod Security Standards, admission and isolation. Use when reviewing Kubernetes permissions, workload identities or runtime security controls. Do not use when designing cloud IAM or writing general infrastructure policy tests.
---

# Kubernetes Security

## Activation

Activate when reviewing Kubernetes permissions, workload identities or runtime security controls.

Positive example: "Audit namespace RBAC and restrict a deployment service account."

Also applicable: "Implement workload Pod Security Standards and verify violation handling."

## When not to use

- Route "Design cloud account role federation." to `cloud-identity-access-management`.
- Route "Write reusable Rego rules for Terraform configuration." to `infrastructure-policy-as-code`.

## Workflow

1. Inspect cluster identity, namespace boundaries, roles/bindings, service accounts, admission enforcement, audit and existing exceptions without retrieving secret contents.
2. Map required API verbs and resource scope, test subject authorization, assess pod privileges, host access, service account token mounting and network isolation.
3. Design minimal permissions and workload controls, audit/warn before enforcing where appropriate; validate against actual cluster version and existing admission behavior.
4. Test permitted operations and representative denied cases in an isolated scope; record exceptions with owners, expiry and enforcement rollout.

## Success criteria (measurable)

- [ ] RBAC review identifies principals, permissions and cross-namespace risks.
- [ ] Expected permitted and denied operations have evidence.
- [ ] Admission/security changes document compatibility, exception expiry and rollback.

## Guardrails

- Never escalate privileges, disable audit or admission, or inspect actual secret values without explicit authorization; avoid blanket exemptions.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://kubernetes.io/docs/concepts/security/
- https://kubernetes.io/docs/concepts/security/pod-security-standards/
- https://kubernetes.io/docs/reference/access-authn-authz/rbac/
