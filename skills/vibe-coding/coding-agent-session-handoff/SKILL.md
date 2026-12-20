---
name: coding-agent-session-handoff
description: Transfers a development session through a verifiable state manifest and explicit continuation boundary. Use when handing an interrupted or long-running coding task to another session or contributor. Do not use when compressing live prompt context or persisting application agent checkpoints.
---

# Coding Agent Session Handoff

## Activation

Activate when handing an interrupted or long-running coding task to another session or contributor.

Positive example: "Hand off a partially implemented feature with exact tests and remaining tasks."

Also applicable: "Resume an interrupted coding session without overwriting pending changes."

## When not to use

- Route "Trim the current model context." to `agent-context-engineering`.
- Route "Persist a graph runtime checkpoint." to `agent-checkpoint-engineering`.

## Workflow

1. Record verified base and head SHAs, workspace path, changed and untracked files, accepted spec version and unresolved ownership.
2. Separate completed observations from planned work, summarize test commands exit results and blockers without embedding secrets.
3. Provide minimal next action and acceptance evidence, identify pending approvals and changes not safe to replay.
4. On receiving handoff re-read actual repository state and relevant diffs before continuing, reconcile any mismatch.

## Success criteria (measurable)

- [ ] Manifest identifies exact revision and pending work.
- [ ] Each claimed check has result or unexecuted status.
- [ ] Receiver verifies current state before modifying files.

## Guardrails

- Do not replay approvals or assume stale status; do not include credentials or raw private logs in handoff artifacts.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex
- https://git-scm.com/docs/git-diff
