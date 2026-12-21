---
name: testing-testcontainers
description: Builds layered Java backend tests with JUnit, Spring test slices, Testcontainers, contract tests, and realistic database/cache dependencies. Use when adding or reviewing tests. Do not use when the task is unit-level TDD loop or release-readiness audit.
---

# Testing Testcontainers

## Activation
Choose the smallest test that proves the behaviour, but test infrastructure-sensitive paths against real dependencies.

Positive example: “Add integration tests using Testcontainers for MySQL and Redis with realistic service boundaries.”

## When not to use
- Do not activate for a focused unit-level red-green-refactor implementation loop; use tdd.
- Do not activate for release risk assessment without writing tests; use production-readiness.

## Workflow
1. Identify the behaviour and observable contract before writing tests.
2. Unit test pure domain logic without Spring context.
3. Use MVC/security/data slices for boundary behaviour, and full application tests only when wiring is part of the requirement.
4. Use Testcontainers for MySQL, Redis, Kafka, or other infrastructure where dialect/protocol semantics matter. Match major versions to production.
5. Test schema migrations from an empty database and from the previous released schema.
6. Test authorization matrices, tenant isolation, duplicate requests, transaction rollback, retries, and async processing.
7. Keep tests deterministic: fixed clocks, controlled randomness, isolated data, bounded waits, and no dependence on test execution order.
8. Avoid sleeps; use polling with deadlines or deterministic synchronization for async tests.
9. Ensure CI executes tests and publishes useful reports; measure flaky tests and fix causes rather than adding retries blindly.

- Use JUnit lifecycle/parameterized tests and Mockito for narrow unit isolation; assert interactions only where observable behavior requires them. Do not mock away transaction, serialization or database behavior that needs a Spring slice or Testcontainers integration test.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Tests fail before implementation for the intended reason (when using TDD).
- [ ] No test depends on local developer services.
- [ ] Database/cache integration uses matching containers.
- [ ] Security negative paths are covered.
- [ ] Tests clean up resources and avoid shared mutable state.
- [ ] CI runs the same core verification as local development.

## Guardrails
Do not mock away the database behaviour under test. Do not assert private implementation details unnecessarily. Do not use random ports or timings in ways that create flaky race conditions.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://java.testcontainers.org/
- https://junit.org/junit5/docs/current/user-guide/
- https://docs.spring.io/spring-boot/reference/testing/
- https://site.mockito.org/
