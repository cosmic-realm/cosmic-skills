---
name: cloud-identity-access-management
description: Designs and reviews cloud role, workload federation, temporary credential and least-privilege access boundaries. Use when configuring or auditing cloud identities and resource permissions. Do not use when implementing application login or Kubernetes-only RBAC.
---

# Cloud Identity and Access Management

## Activation

Activate when configuring or auditing cloud identities and resource permissions.

Positive example: "Design OIDC-based CI access to a cloud deployment role without static secrets."

Also applicable: "Review excessive permissions of a cloud workload identity."

## When not to use

- Route "Implement SaaS user SSO login." to `authentication-sso`.
- Route "Restrict Kubernetes namespace RBAC." to `kubernetes-security`.

## Workflow

1. Inventory account/project, principals, trust policies, permission policies, resource scope and identity provider claims; distinguish human and workload access.
2. Prefer short-lived federation with restricted issuer, audience and subject; restrict actions and resources to required operations and separate environments.
3. Use provider-supported policy analysis and simulation where available, account for inherited permissions, conditions and explicit deny; design reviewable break-glass access and audit.
4. Verify allowed and denied cases in a sandbox or simulation and document simulator limitations; review credential lifetime, ownership, revocation and rollback.

## Success criteria (measurable)

- [ ] Trust and permission boundaries are mapped to named principals and resources.
- [ ] Expected allowed and denied operations are validated or marked unverified.
- [ ] Access review includes credential lifetime, audit and revocation plan.

## Guardrails

- Never grant admin, issue credentials, modify live roles or expose tokens without scope-specific approval; do not treat simulation alone as enforcement proof.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview
- https://cloud.google.com/iam/docs/overview
