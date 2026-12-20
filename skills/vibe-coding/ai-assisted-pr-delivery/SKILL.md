---
name: ai-assisted-pr-delivery
description: Prepares scoped AI-assisted pull requests with verified diff provenance and current CI review status. Use when submitting completed AI-assisted changes for review. Do not use when conducting code review itself or designing CI pipelines.
---

# Ai Assisted Pr Delivery

## Activation

Activate when submitting completed AI-assisted changes for review.

Positive example: "Open a reviewable PR for an AI-assisted feature without pushing unrelated local changes."

Also applicable: "Verify PR head and checks before reporting merge readiness."

## When not to use

- Route "Review a pull request for code quality." to `code-review`.
- Route "Configure required test jobs in CI." to `ci-test-quality-gates`.

## Workflow

1. Inspect actual repository remote, branch, base SHA, existing local changes and authorized scope before staging.
2. Review diff and staged paths, segregate unrelated changes and secrets, commit coherent changes and push only the authorized branch.
3. Write PR summary linking spec, verified tests, limitations and risks, and check head SHA, mergeability and required CI results.
4. Report missing approvals or pending checks and leave merge or deployment to explicit authorization.

## Success criteria (measurable)

- [ ] PR diff contains only intended files.
- [ ] Reported CI corresponds to current PR head.
- [ ] PR body states evidence, limitations and review status.

## Guardrails

- Never force-push shared branches, bypass required checks, auto-approve or merge without authorization; do not claim access to unavailable checks.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://google.github.io/eng-practices/review/developer/small-cls.html
- https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks
