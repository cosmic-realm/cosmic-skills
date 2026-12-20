---
name: frontend-component-testing
description: Tests JavaScript and React component behavior with the existing unit or component runner, including Vitest and Testing Library. Use when verifying a UI component or hook in isolation. Do not use when the main task is implementing the component or testing a complete browser journey.
---

# Frontend Component Testing

## Activation

Activate when verifying a UI component or hook in isolation.

Positive example: "Test a React invoice form for validation, disabled submit and error feedback using Vitest and Testing Library."

Also applicable: "Verify a reusable React component renders empty, loading and error states."

## When not to use

- Route "Implement a reusable React component and its local props." to `react-engineering`.
- Route "Write a real browser test for navigation through the application." to `playwright-testing`.

## Workflow

1. Inspect runner version, DOM or browser environment, component contract, dependencies and existing tests; select the environment that can represent the behavior.
2. Render with minimal necessary providers and query UI by roles, names or visible content; exercise user events rather than private component instances.
3. Control time, network or randomness only at relevant boundaries; await asynchronous observable states and restore mocks between tests.
4. Test success, error, loading, boundary values and accessibility behavior where applicable; assert effects or callbacks through public contracts.
5. Run focused and related tests and check that the intended failing behavior is caught; document DOM simulation limitations and browser-only checks needing E2E coverage.

## Success criteria (measurable)

- [ ] Cases assert observable behavior and include relevant failure or boundary paths.
- [ ] Tests run independently with mocks and timers restored and without reliance on private state.
- [ ] Focused and related tests pass or failures are reported with reproducible evidence.

## Guardrails

- Do not confuse DOM simulation with real layout or browser compatibility, mock the behavior being tested or update snapshots indiscriminately.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://vitest.dev/guide/
- https://testing-library.com/docs/guiding-principles/
- https://storybook.js.org/docs
