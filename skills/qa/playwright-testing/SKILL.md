---
name: playwright-testing
description: Implements resilient Playwright browser tests, fixtures, locators, assertions and diagnostics. Use when writing or debugging Playwright-specific test code and configuration. Do not use when choosing business workflow coverage or a different browser framework.
---

# Playwright Testing

## Activation

Activate when writing or debugging Playwright-specific test code and configuration.

Positive example: "Write a Playwright regression test for customer creation including validation error and successful save."

Also applicable: "Repair a flaky Playwright test using role locators, isolated browser contexts and traces."

## When not to use

- Route "Define cross-service invoice approval and persistence scenarios independent of browser runner." to `end-to-end-testing`.
- Route "Fix Cypress intercept and retry behavior in an existing test." to `cypress-testing`.

## Workflow

1. Check installed Playwright version, config, browser projects, web server and existing fixture patterns; reproduce with the actual runner.
2. Use user-facing roles, names or explicit test IDs when appropriate; use locator assertions and actionability waits rather than arbitrary timing waits.
3. Create isolated browser and backend data per test or worker; keep auth state scoped, do not commit storage-state files containing credentials, and mock only intended external boundaries.
4. Test user-visible success and failure with actual app behavior where required; register response waits before triggers, and use trace and screenshot artifacts selectively.
5. Run the targeted test, then relevant suite and project matrix; inspect traces for failures or retry-pass cases and record observed evidence.

## Success criteria (measurable)

- [ ] Test passes independently and with relevant suite using stable locators and bounded waits.
- [ ] Meaningful user-visible assertions and applicable error states are exercised.
- [ ] Failure artifacts and retry outcomes are diagnosable and sensitive state is excluded from source and shared artifacts.

## Guardrails

- Do not force clicks or use fixed sleeps to hide readiness bugs, share mutable test data or claim mocked paths verify live integrations.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://playwright.dev/docs/best-practices
- https://playwright.dev/docs/locators
- https://playwright.dev/docs/test-retries
