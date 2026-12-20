---
name: code-review
description: Reviews backend code changes for correctness, security, data integrity, performance, maintainability, and test quality. Use before merging or releasing changes. Do not use when the task is feature implementation or specialist API security assessment.
---

# Code Review

## Activation
Prioritize defects by user impact and exploitability, not stylistic preference.

Positive example: “Review this backend pull request for correctness, security, data integrity, and missing tests before merge.”

## When not to use
- Do not activate to implement a new feature from scratch.
- Do not activate as a replacement for a focused API threat assessment; use api-security-review.

## Workflow
1. Read the issue/spec and diff, then inspect surrounding code and callers.
2. Check correctness against acceptance criteria, invariants, edge cases, concurrency, and error paths.
3. Check authentication, object/tenant authorization, input handling, secrets, logging, and dependency risk.
4. Check SQL/JPA query shape, transaction boundaries, cache invalidation, idempotency, and event consistency.
5. Check resource limits, timeouts, retry policy, memory use, and observability.
6. Check migrations, backwards compatibility, deployment order, and rollback.
7. Evaluate tests: do they fail on the old bug, cover negative paths, and avoid brittle mocks?
8. Report findings with severity, file/line, scenario, impact, and actionable remediation. Separate blockers from suggestions.
9. Avoid speculative findings; state uncertainty and request evidence when needed.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Each finding is reproducible or clearly reasoned.
- [ ] Severity corresponds to impact and likelihood.
- [ ] Security and tenant isolation are checked.
- [ ] Data migration and compatibility are checked.
- [ ] Tests prove behaviour, not implementation details.
- [ ] Review does not invent project requirements.

## Guardrails
Do not approve based only on tests. Do not flag subjective style as a blocker when project conventions allow it. Do not suggest sweeping refactors unrelated to the change.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://google.github.io/eng-practices/review/
- https://cheatsheetseries.owasp.org/
