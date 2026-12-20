---
name: business-logic-security
description: Protects application workflow invariants, transaction authorization and abuse-resistant business rules. Use when reviewing sensitive state transitions, payments, entitlements or quotas for security. Do not use when designing general transaction consistency or load testing.
---

# Business Logic Security

## Activation

Activate when reviewing sensitive state transitions, payments, entitlements or quotas for security.

Positive example: "Prevent a subscription upgrade from granting entitlements before verified payment."

Also applicable: "Review approval workflow invariants for a SaaS expense application."

## When not to use

- Route "Design transactional persistence guarantees for a service." to `transaction-design`.
- Route "Measure performance under a peak workload." to `performance-load-testing`.

## Workflow

1. Map business states, permitted transitions, actors, authoritative amounts and constraints; identify abuse scenarios with product owners and security requirements.
2. Enforce server-side invariants and current authorization at each transition, derive prices and quotas from authoritative state, and specify idempotency and concurrency protection.
3. Protect sensitive approvals using transaction-bound verification; ensure failures, retries, partial completion and compensating actions cannot grant unintended privileges or financial side effects.
4. Test synthetic valid, denied, duplicate, out-of-order and concurrent transitions in a local environment; verify persistent state and audit outcome.

## Success criteria (measurable)

- [ ] State transitions and business invariants have named owners and explicit authorization conditions.
- [ ] Duplicate and invalid synthetic transitions do not produce unauthorized side effects.
- [ ] Concurrency and failure tests verify durable state or document untested cases.

## Guardrails

- Do not manipulate real payments, quotas or customer accounts for validation; use sandbox providers and synthetic transaction data.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://cheatsheetseries.owasp.org/cheatsheets/Business_Logic_Security_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html
