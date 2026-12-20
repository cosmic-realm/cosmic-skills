---
name: agent-context-engineering
description: Optimizes coding-agent context with progressive disclosure, repository maps, relevant file selection, task state, and source-grounded instructions. Use when agent sessions are slow, confused, repetitive, or context-heavy. Do not use when the task is multi-agent delegation strategy or feature ticket breakdown.
---

# Agent Context Engineering

## Activation
Give the agent the minimum sufficient context, with paths to deeper details.

Positive example: “Our coding agent keeps loading unrelated files and losing task state; make context retrieval selective.”

## When not to use
- Do not activate for choosing between multiple autonomous agents; use ai-agent-orchestration.
- Do not activate for decomposing a feature into implementation tickets; use task-breakdown.

## Workflow
1. Start with a compact task statement: goal, constraints, non-goals, and acceptance criteria.
2. Read repository instructions and identify relevant modules before loading large files.
3. Use search and targeted file ranges rather than dumping the entire repository.
4. Separate stable project guidance (AGENTS.md or equivalent) from task-specific context.
5. Keep skill metadata concise; place deep reference material in linked files and load only when needed.
6. Maintain a short progress note containing decisions, files changed, tests run, blockers, and next steps.
7. Do not repeat full logs or code in summaries; preserve exact error snippets and key evidence.
8. Prefer source code, tests, and official docs over stale conversational summaries.
9. When context is compacted, preserve invariants, constraints, file paths, pending work, and verification results.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Task context fits the requested scope.
- [ ] Relevant files identified before broad reads.
- [ ] Instructions are layered and non-duplicative.
- [ ] Long references load on demand.
- [ ] Progress summaries preserve concrete facts.
- [ ] Unverified assumptions are labelled.

## Guardrails
Do not remove critical constraints solely to reduce tokens. Do not treat model memory as source of truth for current code. Avoid huge generic prompts that apply unrelated skills to every request.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://agentskills.io/
- https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview
- https://developers.openai.com/codex/skills
