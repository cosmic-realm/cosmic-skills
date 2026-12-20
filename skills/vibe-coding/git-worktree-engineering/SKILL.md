---
name: git-worktree-engineering
description: Manages isolated Git working trees and task branches without disturbing existing edits. Use when creating or reconciling separate checkouts for independent development tasks. Do not use when delegating tasks among agents or configuring deployment GitOps.
---

# Git Worktree Engineering

## Activation

Activate when creating or reconciling separate checkouts for independent development tasks.

Positive example: "Create a worktree for an independent bugfix while preserving my current edits."

Also applicable: "Remove a completed clean worktree after its changes are verified."

## When not to use

- Route "Assign specialist agents to work streams." to `ai-agent-orchestration`.
- Route "Configure desired-state Kubernetes delivery." to `gitops-delivery`.

## Workflow

1. Inspect git status, current branch, remote/base commit and worktree list, explicitly identify uncommitted user work.
2. Create a unique branch and separate path from the verified base without force or overwriting existing directories.
3. Track task ownership, branch and base SHA, use normal diff and merge checks before integration.
4. Verify clean state and saved commits before removal, keep dirty or unmerged work intact and report conflicts.

## Success criteria (measurable)

- [ ] Original checkout bytes and status are unchanged.
- [ ] Worktree has unique branch and recorded base.
- [ ] Cleanup never discards unmerged or dirty work.

## Guardrails

- Never force-remove worktrees, reset shared branches or delete user work without explicit authorization.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://git-scm.com/docs/git-worktree
- https://git-scm.com/docs/git-diff
