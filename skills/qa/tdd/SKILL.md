---
name: tdd
description: Applies test-driven development using a focused red-green-refactor loop for Java and Spring backend features. Use when implementing business rules, bug fixes, or behaviour changes. Do not use when the task is test-environment architecture or DSA problem solving.
---

# Tdd

## Activation
A test should express externally observable behaviour, not mirror private implementation.

Positive example: “Implement a Spring service rule with a red-green-refactor loop and regression tests.”

## When not to use
- Do not activate for choosing the overall integration-test architecture and Testcontainers setup; use testing-testcontainers.
- Do not activate for solving a DSA exercise where algorithm explanation is the main goal; use dsa-java.

## Workflow
1. Select one smallest behaviour from acceptance criteria.
2. Write a failing test that demonstrates the missing behaviour; ensure it fails for the expected reason.
3. Implement the minimum code required to pass.
4. Run the focused test and confirm green.
5. Refactor only while tests remain green; preserve domain readability.
6. Add boundary and failure tests before expanding to the next behaviour.
7. For Spring integration, choose unit, slice, integration or end-to-end scope deliberately.
8. For persistence, concurrency, Redis and messaging semantics, use Testcontainers or a test environment that matches production behaviour.
9. Run broader regression checks and inspect coverage gaps; do not chase coverage percentage without meaningful assertions.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Test fails before implementation for the intended reason.
- [ ] Test name states behaviour.
- [ ] One logical behaviour per cycle.
- [ ] Tests assert outputs/state/effects.
- [ ] Refactor does not change behaviour.
- [ ] Integration tests use realistic infrastructure where required.

## Guardrails
Do not write tests that pass before the feature exists. Do not mock every collaborator in an integration test. Avoid giant test methods and brittle sleeps.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://martinfowler.com/bliki/TestDrivenDevelopment.html
- https://junit.org/junit5/docs/current/user-guide/
- https://java.testcontainers.org/
