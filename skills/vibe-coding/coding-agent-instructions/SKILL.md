---
name: coding-agent-instructions
description: Authors and validates repository-scoped instructions for supported coding-agent clients. Use when creating or updating AGENTS.md CLAUDE.md or platform-specific rules. Do not use when writing durable project policy or authoring a portable SKILL.md package.
---

# Coding Agent Instructions

## Activation

Activate when creating or updating AGENTS.md CLAUDE.md or platform-specific rules.

Positive example: "Create scoped AGENTS.md guidance for separate backend and frontend modules."

Also applicable: "Align Claude Code and Copilot repository instructions with existing project conventions."

## When not to use

- Route "Write organization-wide project principles." to `project-constitution-engineering`.
- Route "Create a new portable agent skill." to `agent-skills-engineering`.

## Workflow

1. Inspect existing instruction files, actual client/version and documented discovery and precedence rules.
2. Separate repository-wide facts from path-specific conventions and reusable task skills, using verified commands and paths.
3. Keep instructions concise, remove conflicts and avoid duplicate policy across client-specific files.
4. Validate effective scope with representative benign tasks or documented discovery checks and record untested clients.

## Success criteria (measurable)

- [ ] Referenced files and commands exist.
- [ ] Scope and precedence are documented for each target client.
- [ ] At least two representative instruction cases are checked or explicitly blocked.

## Guardrails

- Never encode secrets or instruct an agent to defeat higher-priority controls; prose is not a permission boundary.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex
- https://code.claude.com/docs/en/output-styles
- https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions
