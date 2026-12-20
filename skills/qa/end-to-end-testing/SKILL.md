---
name: end-to-end-testing
description: Designs and verifies complete business journeys across UI, APIs, persistence and asynchronous effects. Use when proving a critical workflow integrates correctly across application layers. Do not use when writing isolated runner-specific tests or validating individual API contracts.
---

# End-to-End Testing

## Activation

Activate when proving a critical workflow integrates correctly across application layers.

Positive example: "Verify customer onboarding from account creation through invitation, acceptance and persisted permissions."

Also applicable: "Test a store transaction from submission through confirmation, ledger reconciliation and export."

## When not to use

- Route "Implement browser locators and fixtures for one Playwright screen." to `playwright-testing`.
- Route "Validate individual HTTP endpoint status and response contracts." to `api-functional-testing`.

## Workflow

1. Identify journey actor, initial state, business outcome, systems involved, required real dependencies and boundaries that may be safely substituted.
2. Seed synthetic isolated accounts and records; choose the smallest number of high-value journeys including an important failure or alternate path.
3. Exercise the workflow through supported interfaces, checking meaningful intermediate responses and final durable state; wait for asynchronous completion with bounded polling.
4. Verify relevant ownership, idempotency, cancellation or recovery and cross-layer consistency; use correlation IDs and sanitized evidence.
5. Execute against a known test build, clean up owned resources, report dependencies actually exercised and route detailed runner or contract concerns to specialist skills.

## Success criteria (measurable)

- [ ] Critical journey reaches expected durable final state and key observable outcomes match the business contract.
- [ ] At least one relevant failure or recovery path is verified, with bounded asynchronous waits.
- [ ] Test data, dependency scope, teardown and correlated failure evidence are recorded.

## Guardrails

- Do not trigger real third-party communications or payments, mock the critical behavior under test or label an unexecuted journey passed.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://playwright.dev/docs/best-practices
- https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf
