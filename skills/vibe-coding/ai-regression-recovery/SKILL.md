---
name: ai-regression-recovery
description: Isolates and repairs regressions introduced by AI-generated change batches while preserving user edits. Use when locating an unwanted behavior or build regression after AI-assisted changes. Do not use when debugging an unrelated defect or reviewing a healthy patch.
---

# Ai Regression Recovery

## Activation

Activate when locating an unwanted behavior or build regression after AI-assisted changes.

Positive example: "Find which generated changes broke the build without discarding my edits."

Also applicable: "Recover a verified behavior after a broad agent patch introduced a regression."

## When not to use

- Route "Diagnose a pre-existing backend defect." to `debugging-root-cause`.
- Route "Audit a working AI-generated pull request." to `ai-generated-code-audit`.

## Workflow

1. Capture failing behavior, current diff and last verified revision, classify user-authored versus agent-authored changes without guessing.
2. Reproduce in an isolated worktree and use bounded diff or git bisect when a deterministic test and safe history are available.
3. Identify minimal causal change and apply a targeted repair or revert only the authorized change, preserving unrelated work.
4. Run regression and adjacent tests, compare current working state and report any unresolved ownership or failure.

## Success criteria (measurable)

- [ ] Reproduction and causal change are evidenced.
- [ ] Unrelated tracked and untracked user edits remain intact.
- [ ] Regression test detects old failure and passes after repair.

## Guardrails

- Never force reset, clean or discard ambiguous changes; do not bisect a dirty checkout or overwrite shared history.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://git-scm.com/docs/git-bisect
- https://git-scm.com/docs/git-worktree
