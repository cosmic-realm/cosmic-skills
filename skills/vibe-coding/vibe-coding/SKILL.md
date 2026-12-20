---
name: vibe-coding
description: "Uses AI-assisted coding without sacrificing correctness: explore, plan, implement incrementally, test, review, and verify every change. Use for AI-driven feature development. Do not use when the task is unsafe autonomous changes or specialist multi-agent delegation."
---

# Vibe Coding

## Activation
AI-generated code is a proposal until it passes project checks and human-relevant acceptance criteria.

Positive example: “Use an AI coding agent to implement a backend feature incrementally with tests, review, and verification.”

## When not to use
- Do not activate to bypass review, tests, security approvals, or repository policies.
- Do not activate for decomposing a multi-agent task; use ai-agent-orchestration.

## Workflow
1. Read project instructions, package/build files, architecture and nearby implementations.
2. Determine whether the task is small enough to implement directly or needs spec and plan.
3. Ask only essential clarifying questions; record safe assumptions.
4. Reuse existing conventions, dependencies and abstractions. Avoid generating parallel frameworks or unnecessary files.
5. Make one coherent vertical-slice change at a time.
6. Run the narrowest relevant test after each slice, then broader checks.
7. Inspect the diff for accidental edits, generated clutter, secrets, licences, and unrelated refactors.
8. Verify runtime behaviour where feasible and report commands/results honestly.
9. Summarize what changed, tests run, limitations, and remaining risks.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Existing codebase inspected first.
- [ ] User requirements preserved.
- [ ] Small changes and tests paired.
- [ ] Dependencies added only with justification.
- [ ] Diff reviewed for unrelated changes.
- [ ] Final report distinguishes verified from unverified.

## Guardrails
Do not accept the first generated implementation. Do not blindly overwrite files. Do not hide failing tests or invent successful test output. Do not optimize for amount of code generated.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://github.com/addyosmani/agent-skills
- https://github.com/obra/superpowers
