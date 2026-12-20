---
name: spec-driven-planning
description: Turns a vague feature request into testable product and technical specifications with scope, acceptance criteria, risks, and open questions. Use before implementing a non-trivial change. Do not use when the task is post-spec implementation task sequencing or direct feature coding.
---

# Spec Driven Planning

## Activation
Do not code until the expected behaviour and constraints are sufficiently clear.

Positive example: “Turn a vague customer request into requirements, acceptance criteria, risks, and an implementation-ready spec.”

## When not to use
- Do not activate when an approved spec already exists and only task sequencing remains; use task-breakdown.
- Do not activate to implement the feature code itself.

## Workflow
1. Read the repository instructions and inspect relevant code before drafting the spec.
2. Rewrite the request as user/business outcome; separate stated requirements from assumptions.
3. Identify actors, permissions, data, APIs, UI dependencies, integrations, and operational constraints.
4. Specify normal flows, error flows, boundary cases, authorization, concurrency, and retry behaviour.
5. Write acceptance criteria in observable Given/When/Then or equivalent language.
6. Define non-goals to prevent scope creep.
7. List migration, rollout, backward-compatibility, and security implications.
8. Resolve blockers with focused questions; for non-blocking uncertainty, record assumptions and alternatives.
9. Ask for approval only when the user requested approval or the change is materially risky/destructive. Save the spec in a predictable project location.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Requirements are testable.
- [ ] Assumptions and unknowns are visible.
- [ ] Permissions and failure scenarios covered.
- [ ] Non-goals included.
- [ ] Acceptance criteria map to tests.
- [ ] Scope matches user request.

## Guardrails
Do not invent business rules or silently pick a billing/security policy. Do not write a long spec for a trivial typo. Do not use a spec to delay safe, small changes unnecessarily.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://github.com/addyosmani/agent-skills
- https://martinfowler.com/articles/feature-toggles.html
