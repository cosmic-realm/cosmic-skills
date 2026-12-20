---
name: ai-agent-orchestration
description: Plans reliable multi-agent workflows with task decomposition, bounded delegation, tool permissions, state handoff, and verification. Use when a coding task benefits from independent subagents or repeated agent workflows. Do not use when the task is single-agent edits or ordinary task checklists.
---

# Ai Agent Orchestration

## Activation
Parallelize only independent work; preserve a single source of truth for decisions and integration.

Positive example: “Split a complex backend migration across specialist agents with bounded permissions and verified handoffs.”

## When not to use
- Do not activate for a single, self-contained code edit.
- Do not activate for writing a task plan without delegating work; use task-breakdown.

## Workflow
1. Decide whether delegation is worthwhile; a small change is often cheaper and safer in one agent.
2. Decompose work into bounded tasks with clear inputs, outputs, file ownership, acceptance criteria, and tool permissions.
3. Assign independent research, test review, or module analysis to separate agents. Avoid concurrent writes to the same files.
4. Define a shared contract and integration owner.
5. Give each agent only relevant context and deny access to secrets or destructive tools unless essential.
6. Require evidence: files inspected, sources, commands, test results, assumptions, and unresolved risks.
7. Validate subagent output independently; never merge unreviewed generated code.
8. Handle failure, timeout, cancellation, duplicate execution, and partial results.
9. Consolidate decisions and maintain one authoritative plan.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Delegation overhead is justified.
- [ ] Tasks have non-overlapping ownership.
- [ ] Inputs/outputs and acceptance criteria are explicit.
- [ ] Permissions are least-privileged.
- [ ] Results are independently verified.
- [ ] Conflicts and partial failures are handled.

## Guardrails
Do not fan out agents for tasks with shared mutable files or tightly coupled decisions. Do not let agents run production migrations, deploy, delete data, or access credentials without explicit authorization.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://github.com/obra/superpowers
- https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview
