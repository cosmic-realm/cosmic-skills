---
name: ai-test-integrity-review
description: Audits test and CI changes accompanying AI-generated patches for weakened behavioral guarantees. Use when checking whether generated changes suppress failures or modify test oracles. Do not use when generating new test cases or diagnosing ordinary nondeterministic tests.
---

# Ai Test Integrity Review

## Activation

Activate when checking whether generated changes suppress failures or modify test oracles.

Positive example: "Detect an agent replacing assertions with trivial success checks."

Also applicable: "Check whether skipped tests conceal a failing implementation."

## When not to use

- Route "Draft automated tests using AI." to `ai-assisted-testing`.
- Route "Diagnose an existing flaky test suite." to `test-suite-reliability`.

## Workflow

1. Compare test and CI files to last verified base and identify removed cases, broadened mocks, skipped assertions and changed expected outcomes.
2. Map test oracles to approved requirements and distinguish legitimate expectation updates from unsupported changes.
3. Run selected old and new tests against baseline or a controlled negative fixture to verify sensitivity.
4. Report weakened checks separately from implementation defects and restore or strengthen only authorized tests.

## Success criteria (measurable)

- [ ] Every removed or weakened check has justification.
- [ ] Negative fixture fails the relevant assertion.
- [ ] Required suites remain enabled and actual results recorded.

## Guardrails

- Never alter tests to manufacture a pass, disable checks silently or expose private fixtures; avoid dropping baseline tests without review.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://docs.github.com/en/copilot/tutorials/review-ai-generated-code
- https://google.github.io/eng-practices/review/
