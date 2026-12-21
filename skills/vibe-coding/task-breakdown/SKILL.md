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
Require evidence for each applicable criterion: code change, test result, measurement, or documented decision.
- [ ] Every task maps to an acceptance criterion.
- [ ] Dependencies and sequence are explicit.
- [ ] Tasks have verification steps.
- [ ] Parallel work has clean ownership.
- [ ] High-risk tasks have safeguards.
- [ ] Completion is evidence-based.

## Guardrails
Do not split one coherent change into dozens of ceremonial tasks. Do not run parallel agents on the same files without coordination. Do not call a task complete because code was generated.

## Context budget
- Load on activation match; do not preload siblings.
- Read relevant files, tests, configuration and version-specific references; bound logs/excerpts and summarize evidence.
- Keep body under 1,200 estimated tokens (~600 words); defer deep examples to resources opened only when needed.

## References
- https://github.com/addyosmani/agent-skills
- https://github.com/obra/superpowers
