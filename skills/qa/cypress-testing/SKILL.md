---
name: cypress-testing
description: Implements Cypress end-to-end and component tests with isolated state, retryable assertions and network controls. Use when writing or debugging tests in an existing Cypress project. Do not use when using Playwright or defining cross-layer workflow coverage.
---

# Cypress Testing

## Activation

Activate when writing or debugging tests in an existing Cypress project.

Positive example: "Write a Cypress test that waits for the actual customer update and checks error recovery."

Also applicable: "Repair Cypress tests that depend on previous test state and arbitrary waits."

## When not to use

- Route "Implement navigation and assertions using Playwright." to `playwright-testing`.
- Route "Test React component states with the existing Vitest and Testing Library setup." to `frontend-component-testing`.

## Workflow

1. Inspect Cypress version, test type, config, support commands and test isolation behavior; reproduce with the intended runner.
2. Use stable selectors or semantic queries where supported; understand Cypress command chaining and retryability, and avoid mixing unsupported async patterns.
3. Initialize independent state using programmatic setup and approved fixtures, scope sessions to identity and avoid relying on earlier tests.
4. Register intercepts before triggering requests and assert relevant responses and visible behavior; use intentional stubs only for appropriate scenarios.
5. Run targeted and suite tests, capture redacted artifacts, distinguish retry-pass from clean pass and verify teardown or isolation.

## Success criteria (measurable)

- [ ] Each changed Cypress test passes alone and with its suite under the intended test isolation settings.
- [ ] Network assertions and user-visible assertions prove expected behavior without fixed sleeps.
- [ ] Relevant failures and retries produce useful sanitized evidence.

## Guardrails

- Do not disable test isolation or relax checks merely to make a flaky suite green, put credentials in fixtures or imply stubs prove live dependencies.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://docs.cypress.io/app/core-concepts/best-practices
- https://docs.cypress.io/app/core-concepts/test-isolation
- https://docs.cypress.io/app/core-concepts/retry-ability
