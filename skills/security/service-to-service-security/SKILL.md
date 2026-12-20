---
name: service-to-service-security
description: Designs workload authentication, mutual trust and application-level service authorization. Use when securing communication between backend services or asynchronous workers. Do not use when configuring cloud infrastructure roles or user sign-in.
---

# Service-to-Service Security

## Activation

Activate when securing communication between backend services or asynchronous workers.

Positive example: "Design short-lived workload identity and mutual TLS between internal services."

Also applicable: "Restrict which service can invoke a sensitive billing operation."

## When not to use

- Route "Configure a cloud account deployment role." to `cloud-identity-access-management`.
- Route "Implement browser user sign-in." to `authentication-sso`.

## Workflow

1. Inventory communicating workloads, protocols, identity issuers, environments, trust domains and requested operations; distinguish transport authentication from authorization.
2. Select maintained workload identity or certificate mechanisms, verify peer identity and trust roots, and scope service credentials to intended audiences and operations.
3. Define least-privilege policies, certificate or token lifetime and rotation, revocation, clock assumptions, failure behavior and audit; propagate user context only when authorized and necessary.
4. Validate authorized and unauthorized service identities with test certificates or tokens, trust mismatch, expiry and rotation in an isolated environment.

## Success criteria (measurable)

- [ ] Service identity and authorization matrix identifies each permitted caller and operation.
- [ ] Peer validation and denied test cases cover wrong identity and trust domain.
- [ ] Rotation and expired-credential handling are demonstrated or marked unverified.

## Guardrails

- Do not trust a service solely because it is on a private network; do not disable peer validation or share long-lived credentials among services.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://spiffe.io/docs/latest/spiffe-about/spiffe-concepts/
- https://csrc.nist.gov/pubs/sp/800/207/final
