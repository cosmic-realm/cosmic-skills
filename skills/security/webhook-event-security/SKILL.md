---
name: webhook-event-security
description: Verifies inbound event authenticity, replay resistance, idempotency and authorized message handling. Use when implementing or reviewing webhooks and security-sensitive asynchronous events. Do not use when designing general queue architecture or third-party procurement risk.
---

# Webhook and Event Security

## Activation

Activate when implementing or reviewing webhooks and security-sensitive asynchronous events.

Positive example: "Validate signatures and duplicate delivery handling for a payment webhook."

Also applicable: "Design trusted event handling between two internal services."

## When not to use

- Route "Choose message queue delivery architecture." to `event-driven-backend`.
- Route "Evaluate a third-party vendor's data handling." to `third-party-security-review`.

## Workflow

1. Identify provider, expected event types, tenant binding, signature specification, key rotation and delivery guarantees; use official version-specific guidance.
2. Verify authenticity and integrity over the required raw message representation before business effects, using maintained libraries and appropriate comparison; enforce provider-supported freshness or replay controls.
3. Validate event schema and trusted tenant/resource association, deduplicate delivery identifiers with bounded retention and make business effects idempotent; define retry and failure policy.
4. Use synthetic signed events from a sandbox to test valid, invalid, stale and duplicate messages; verify persistent state changes, safe response and audit without logging secrets.

## Success criteria (measurable)

- [ ] Authenticity and schema are checked before protected effects.
- [ ] Synthetic invalid and duplicate events cause no unintended mutation.
- [ ] Key rotation and delivery retries have tested or explicitly pending behavior.

## Guardrails

- Never replay production events or disclose signing secrets; do not assume message delivery authenticates the underlying business action.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries
- https://docs.stripe.com/webhooks/signature
