---
name: test-automation-architecture
description: Designs maintainable automation layers, runner boundaries, fixtures, shared helpers and test execution conventions. Use when creating or refactoring a cross-feature automated test framework. Do not use when writing a single framework-specific test or defining CI gate policy.
---

# Test Automation Architecture

## Activation

Activate when creating or refactoring a cross-feature automated test framework.

Positive example: "Design an extensible QA automation framework for React UI and Spring Boot APIs."

Also applicable: "Refactor a brittle automation suite to separate data builders, transport adapters and business assertions."

## When not to use

- Route "Write a Playwright test for the CRM customer form." to `playwright-testing`.
- Route "Set required test jobs and publish CI artifacts." to `ci-test-quality-gates`.

## Workflow

1. Review product risks, test layers, languages, package versions, CI constraints and existing framework; document why automation is valuable and what remains manual.
2. Define suite ownership, deterministic fixture lifecycle, reusable domain actions and assertions, transport adapters, and naming conventions; avoid a single all-purpose base abstraction.
3. Use the simplest runner at each layer, keep setup separate from behavior, prefer composition, and isolate state for parallel execution.
4. Define configuration, credentials, logging, artifact redaction, retry policy and cleanup; ensure failures identify the relevant behavior.
5. Migrate a representative slice first, compare runtime and failure diagnosability, then document conventions and verify clean local and CI execution.

## Success criteria (measurable)

- [ ] Architecture map and runner selection explain boundaries, dependencies and ownership.
- [ ] Representative tests execute independently and in parallel using isolated fixtures with targeted failure evidence.
- [ ] A new test can reuse documented setup without modifying unrelated suites or relying on broad inheritance.

## Guardrails

- Do not add competing frameworks without a justified need, put credentials in repository code or abstract away the test behavior.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTAL-TAE_Syllabus_v2.0.pdf
- https://playwright.dev/docs/best-practices
