---
name: git-version-control
description: Applies Git version control workflows, branches, staging, commits, conflict resolution and safe rollback. Use when managing Git changes or recovering a mistaken commit. Do not use when the primary task is parallel worktree isolation or GitHub CI configuration.
---

# Git Version Control

## Activation
Primary skill for the named technology. Inspect installed versions and existing project conventions before choosing APIs.

Positive example: "Resolve a Git merge conflict without losing local changes".
Positive example: "Revert a shared Git commit while preserving history".

## When not to use
- Route "Create a parallel isolated worktree" to `git-worktree-engineering`.
- Route "Configure GitHub Actions validation" to `ci-cd-github-actions`.

## Workflow
1. Inspect git status, current branch, upstream and relevant diff/log; distinguish staged, unstaged, untracked and shared commits.
2. Use an isolated feature branch and stage explicit paths; review staged diff for credentials, generated artifacts and unrelated files before committing.
3. Fetch before integrating; prefer fast-forward where appropriate or a reviewed merge/rebase. Inspect conflicts semantically, run tests and use abort if uncertain.
4. Use revert for shared bad commits; use restore only for explicitly disposable changes. Do not rewrite shared history without separate authorization and a lease.
5. Verify final status, history, diff and tests; push only the intended branch with normal non-force semantics. Report conflicts or rejected leases instead of overriding them.

## Success criteria (measurable)
- [ ] Only intended files staged and committed.
- [ ] Conflict/rollback preserves unrelated work.
- [ ] Target branch and tested diff verified before push.

## Guardrails
Never use destructive reset, clean, force push or stash/drop on user work without explicit approval; never commit secrets. Confirm scope, environment and authorization before testing or changing state. Report blocked or unexecuted checks explicitly.

## Context budget
Load this skill only when the technology trigger matches. Read only relevant project files and version-specific documentation. Prefer a handoff to a sibling skill over duplicating generic architecture or security guidance.

## References
- https://git-scm.com/docs/git-revert
- https://git-scm.com/docs/git-restore
- https://git-scm.com/docs/git-rebase
