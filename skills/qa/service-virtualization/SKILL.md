---
name: service-virtualization
description: Creates controlled HTTP or service substitutes to test external dependencies, error responses, delays and unavailable integrations. Use when isolating an unavailable, expensive or side-effecting dependency in QA. Do not use when verifying real provider compatibility or production network resilience.
---

# Service Virtualization

## Activation

Activate when isolating an unavailable, expensive or side-effecting dependency in QA.

Positive example: "Use WireMock to simulate a payment provider timeout, invalid response and retryable error without charging a real account."

Also applicable: "Stub a third-party scheduling API with stateful responses and verify retry behavior."

## When not to use

- Route "Verify that the real provider conforms to the consumer contract." to `contract-testing`.
- Route "Inject a bounded fault into authorized staging infrastructure to measure recovery." to `chaos-engineering`.

## Workflow

1. Identify external contract, dependency behavior, required test scenarios and which interactions must remain real; explicitly document test double scope.
2. Use WireMock or the existing equivalent with precise request matchers, representative response fixtures and explicit behavior for unmatched requests.
3. Simulate only relevant failure, timeout or state-transition scenarios; use bounded latency and deterministic state reset between tests.
4. Assert intended request method, payload and call count and application response or recovery; separately track real provider contract or sandbox tests.
5. Run success and failure scenarios, confirm no real external side effects, and document fixture provenance and differences from live behavior.

## Success criteria (measurable)

- [ ] Stub matches expected interactions and unexpected requests cannot silently pass.
- [ ] Tests exercise representative success, failure and recovery with deterministic reset.
- [ ] No unintended external traffic occurs and real-provider verification gaps are stated.

## Guardrails

- Do not send real payments or notifications, use wildcard stubs to hide contract mismatches or present simulated results as live integration evidence.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://wiremock.org/docs/stubbing/
- https://docs.pact.io/
