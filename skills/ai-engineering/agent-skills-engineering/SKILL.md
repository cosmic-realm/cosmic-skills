---
name: agent-skills-engineering
description: Authors portable task-specific agent skill packages with routing and measurable workflow gates. Use when creating or maintaining SKILL.md based capabilities. Do not use when planning a product feature or configuring agent prompts alone.
---

# Agent Skills Engineering

## Activation

Activate when creating or maintaining SKILL.md based capabilities.

Positive example: "Create a security skill with explicit negative activation examples."

Also applicable: "Audit a skill collection for overlapping descriptions and broken references."

## When not to use

- Route "Break a feature into implementation tickets." to `task-breakdown`.
- Route "Improve an app classification prompt." to `prompt-engineering`.

## Workflow

1. Inspect the target skill format, agent discovery rules and existing catalog before allocating a unique name.
2. Write a narrow activation contract, contrasting prompts and ordered workflow with evidence checklists.
3. Keep the core instructions small, place optional resources in documented relative paths and review scripts for permissions.
4. Validate metadata, references, routing fixtures and installation in a temporary location, then record behavioral eval limits.

## Success criteria (measurable)

- [ ] Skill name and metadata match folder and registry.
- [ ] Positive and negative prompts map to intended scope.
- [ ] Installation and size checks pass without changing existing skills.

## Guardrails

- Do not install unreviewed scripts or copy third-party skill content without appropriate permission and provenance.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://agentskills.io/home
- https://github.com/agentskills/agentskills
