---
name: react-engineering
description: Builds React component composition, props, rendering state and interaction flows. Use when implementing or refactoring React components or their local data flow. Do not use when the task chiefly concerns effect lifecycles, shared stores or rendering infrastructure.
---

# React Engineering

## Activation

Activate when implementing or refactoring React components or their local data flow.

Positive example: "Refactor a React CRM customer card and list into reusable components with explicit props."

Also applicable: "Implement a task list with empty, loading, error and populated states."

## When not to use

- Route "Repair a custom hook with stale closure and missing cleanup." to `react-hooks`.
- Route "Design shared client state across several feature routes." to `frontend-state-management`.

## Workflow

1. Check React and framework versions, component contracts and available tests; identify distinct visible states.
2. Divide the UI by responsibility; keep reusable presentational components independent from feature data sources and choose stable keys from data identity.
3. Keep render calculations pure, derive values from existing inputs, lift only shared state to the nearest owner and handle user actions in handlers.
4. Handle pending, error, empty and disabled states; use existing error boundaries and semantic controls.
5. Test user-visible behavior, rerender and key identity with existing tooling; inspect warnings and regressions.

## Success criteria (measurable)

- [ ] Component tests cover at least the normal and applicable empty or failure states.
- [ ] State ownership is clear, list identity is stable and render does not perform side effects.
- [ ] Relevant tests, typecheck and React console warning review pass.

## Guardrails

- Do not mutate props or state, copy derived values into redundant state, use index keys for reorderable records or introduce a new state library for one isolated component.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://react.dev/learn/thinking-in-react
- https://react.dev/learn/you-might-not-need-an-effect
