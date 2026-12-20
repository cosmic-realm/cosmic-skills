---
name: integration-resilience
description: Integrates third-party APIs with timeouts, retries, circuit breakers, idempotency, bulkheads, and error mapping. Use for payment, identity, notification, scheduling, or external service integrations. Do not use when the task is event-broker architecture or API contract design without an external dependency.
---

# Integration Resilience

## Activation
Assume every network dependency can be slow, unavailable, duplicated, or inconsistent.

Positive example: “Integrate a payment provider with timeouts, bounded retries, circuit breakers, idempotency, and error mapping.”

## When not to use
- Do not activate for asynchronous event broker architecture; use event-driven-backend.
- Do not activate for implementing the public REST API contract itself; use rest-api-design.

## Workflow
1. Document provider SLA, rate limits, authentication, idempotency support, timeout semantics, and error codes.
2. Use explicit connect, response, and overall deadlines. Never rely on infinite/default timeouts.
3. Retry only transient failures and only when operation semantics make retries safe. Use bounded attempts, exponential backoff, jitter, and provider retry hints.
4. Use idempotency keys for side-effecting requests when supported; persist local operation state to prevent duplicate side effects.
5. Add circuit breakers and bulkheads where they protect the caller and other tenants. Define fallback semantics rather than masking errors.
6. Validate and normalize provider responses. Treat provider data as untrusted input.
7. Sign and verify webhooks, enforce timestamp/replay windows, and process asynchronously after durable acceptance.
8. Record correlation IDs, latency, error categories, retry count and provider status without logging credentials or sensitive body content.
9. Test timeouts, connection reset, 429, 5xx, malformed response, duplicate webhook, delayed callback, and partial success.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Every call has a finite timeout.
- [ ] Retry policy is bounded and idempotent.
- [ ] Provider rate limits and quotas are handled.
- [ ] Webhooks have signature and replay protection.
- [ ] Failures are observable and do not leak secrets.
- [ ] Tests simulate provider failure modes.

## Guardrails
Do not retry validation errors or all 4xx responses. Do not hold a database transaction open across remote API calls. Do not equate HTTP success with business completion.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://resilience4j.readme.io/docs
- https://docs.spring.io/spring-framework/reference/integration/rest-clients.html
