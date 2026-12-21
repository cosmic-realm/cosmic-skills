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
Require evidence for each applicable criterion: code change, test result, measurement, or documented decision.
- [ ] Existing codebase inspected first.
- [ ] User requirements preserved.
- [ ] Small changes and tests paired.
- [ ] Dependencies added only with justification.
- [ ] Diff reviewed for unrelated changes.
- [ ] Final report distinguishes verified from unverified.

## Guardrails
Do not accept the first generated implementation. Do not blindly overwrite files. Do not hide failing tests or invent successful test output. Do not optimize for amount of code generated.

## Context budget
- Load on activation match; do not preload siblings.
- Read relevant files, tests, configuration and version-specific references; bound logs/excerpts and summarize evidence.
- Keep body under 1,200 estimated tokens (~600 words); defer deep examples to resources opened only when needed.

## References
- https://github.com/addyosmani/agent-skills
- https://github.com/obra/superpowers
