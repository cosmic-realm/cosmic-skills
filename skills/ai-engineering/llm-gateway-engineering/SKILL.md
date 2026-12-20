---
name: llm-gateway-engineering
description: Operates a shared inference gateway with quota, timeout and failure isolation. Use when enforcing model request reliability and tenant consumption policies. Do not use when choosing model tiers or integrating an individual provider SDK.
---

# Llm Gateway Engineering

## Activation

Activate when enforcing model request reliability and tenant consumption policies.

Positive example: "Enforce per-tenant inference quotas and retry budgets."

Also applicable: "Handle provider rate limiting without a retry storm."

## When not to use

- Route "Select the best model tier by task accuracy." to `llm-model-routing`.
- Route "Implement a single provider adapter." to `llm-api-integration`.

## Workflow

1. Inventory model endpoints, tenant identities, concurrency, cost accounting and provider limit categories.
2. Enforce authenticated per-tenant admission, token or request budgets, bounded deadlines and queue backpressure.
3. Apply jittered retry only to safe transient failures, breaker isolation and bounded fallback to approved providers.
4. Test bursts, exhausted quotas, provider timeouts and partial streaming failures with stubs.

## Success criteria (measurable)

- [ ] Quota-exhausted requests reach zero new provider calls.
- [ ] Retries never exceed the configured attempt and time budget.
- [ ] Usage attribution and provider error rates are observable.

## Guardrails

- Do not bypass provider limits, switch data residency silently or leak credentials through proxy headers.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://developers.openai.com/api/docs/guides/rate-limits
- https://opentelemetry.io/docs/specs/semconv/gen-ai/
