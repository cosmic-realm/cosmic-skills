---
name: test-data-management
description: Designs synthetic, isolated and reproducible test datasets, factories, seeding and cleanup. Use when tests require realistic inputs, role fixtures or data lifecycle control. Do not use when validating database constraints or provisioning the whole test environment.
---

# Test Data Management

## Activation

Activate when tests require realistic inputs, role fixtures or data lifecycle control.

Positive example: "Create deterministic synthetic CRM accounts, two tenants and role-based fixtures for parallel tests."

Also applicable: "Replace shared hard-coded transaction data with repeatable factories and safe cleanup."

## When not to use

- Route "Verify unique constraints and transactional rollback after a rejected write." to `database-integrity-testing`.
- Route "Provision isolated application instances and infrastructure dependencies." to `test-environment-management`.

## Workflow

1. Inventory data shapes, ownership, lifecycle, referential constraints and sensitivity; choose synthetic or properly authorized sanitized fixtures.
2. Create versioned seed or factory functions with explicit IDs, tenant scoping, clock and randomness controls; generate unique per-test data for parallel workers.
3. Provide representative valid, invalid and boundary states, role distinctions and historical migration data without retaining unnecessary personal identifiers.
4. Plan repeatable setup and idempotent cleanup using test-owned namespaces and narrowly scoped deletion; check the target environment before writes.
5. Exercise creation, parallel execution, reset and failure cleanup; document data assumptions and seed provenance.

## Success criteria (measurable)

- [ ] Fixtures can be recreated from a clean test environment and include required edge cases and ownership variants.
- [ ] Parallel tests do not share mutable records unintentionally and cleanup cannot delete non-test data.
- [ ] No live credentials or unnecessary personal data are persisted in fixtures or artifacts.

## Guardrails

- Do not clone production data without authorization and sanitization, use real payment credentials or perform broad database deletion.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://playwright.dev/docs/browser-contexts
- https://java.testcontainers.org/
- https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf
