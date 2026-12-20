---
name: infrastructure-secrets-management
description: Designs secret storage, delivery, rotation, revocation and audit for infrastructure and deployment identities. Use when integrating a secret manager or rotating workload credentials. Do not use when implementing application authorization or managing cloud permission policies.
---

# Infrastructure Secrets Management

## Activation

Activate when integrating a secret manager or rotating workload credentials.

Positive example: "Design short-lived database credentials for a Spring Boot workload using Vault."

Also applicable: "Plan Kubernetes secret rotation without printing secret values."

## When not to use

- Route "Review application endpoint authorization." to `api-security-review`.
- Route "Design cloud deployment role permissions." to `cloud-identity-access-management`.

## Workflow

1. Inventory secret types, consumers, lifecycle, identity, delivery paths and exposure risks using metadata only; choose the existing managed secret store.
2. Prefer workload authentication, scoped access, encrypted transport/storage and short-lived dynamic credentials where supported; avoid plaintext IaC state, Git, logs and command arguments.
3. Define rotation with overlapping validity or safe coordinated cutover, application reload behavior, revocation, audit and emergency recovery; identify backups and external dependencies.
4. Validate secret access with disposable test values and verify rotation, denial and revocation behavior without displaying secrets; document remaining manual steps.

## Success criteria (measurable)

- [ ] Each secret has owner, authorized consumers, rotation and revocation policy.
- [ ] Test evidence uses synthetic values and demonstrates access denial and rotation behavior.
- [ ] No secret material appears in generated files, logs or reported evidence.

## Guardrails

- Never retrieve or disclose live secrets solely for verification; obtain approval before revoking/rotating production credentials or changing secret store policy.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://developer.hashicorp.com/vault/docs/secrets
- https://kubernetes.io/docs/concepts/security/secrets-good-practices/
