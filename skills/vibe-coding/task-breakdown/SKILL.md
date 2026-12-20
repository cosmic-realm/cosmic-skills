---
name: task-breakdown
description: Breaks approved backend work into small, dependency-aware implementation tasks with test gates and checkpoints. Use after requirements are understood and before multi-step implementation. Do not use when the task is initial requirements discovery or direct implementation of a small task.
---

# Task Breakdown

## Activation
A task should be independently reviewable and produce observable progress.

Positive example: “Convert an approved technical spec into dependency-aware backend tasks with clear test gates.”

## When not to use
- Do not activate when the requirements are still vague and need an initial spec; use spec-driven-planning.
- Do not activate for directly implementing a single small task.

## Workflow
1. Start from approved acceptance criteria and current repository state.
2. Map the change to affected modules, files, schema, APIs, tests, configuration, deployment and docs.
3. Order work by dependencies: contract/schema decisions, core behaviour, adapters, integration, tests, rollout and documentation.
4. Keep each task small enough to implement and verify without unrelated refactors.
5. Include test and verification commands with each task.
6. Mark risky tasks (data migration, auth, tenant isolation, destructive operations) and define extra review gates.
7. Identify parallelizable tasks only when file ownership and interface contracts are independent.
8. Track completed tasks with evidence; update the plan when discovery changes assumptions.
9. Finish with an end-to-end acceptance checklist and remaining risks.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Every task maps to an acceptance criterion.
- [ ] Dependencies and sequence are explicit.
- [ ] Tasks have verification steps.
- [ ] Parallel work has clean ownership.
- [ ] High-risk tasks have safeguards.
- [ ] Completion is evidence-based.

## Guardrails
Do not split one coherent change into dozens of ceremonial tasks. Do not run parallel agents on the same files without coordination. Do not call a task complete because code was generated.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://github.com/addyosmani/agent-skills
- https://github.com/obra/superpowers
