---
name: example-skill
description: >-
  Does one well-defined job for a specific scope and produces a verifiable outcome.
  Use when [observable task trigger]. Do not use when [nearby non-trigger; route to another skill].
---

# Example Skill

## Activation

Activate when: [specific input, symptom, or requested deliverable].

Positive example: “[realistic user request that should activate this skill]”.

## When not to use

- Do not activate for [nearby task outside this skill's scope].
- Route [overlapping task] to `[related-skill-name]` instead.

## Workflow

1. Inspect only the relevant project files, tests, runtime versions, and configuration.
2. State assumptions and identify risks before changes.
3. Follow a small, ordered implementation or analysis procedure.
4. Run targeted tests and inspect the actual results.
5. Report changed files, verification evidence, and unresolved risks.

## Success criteria (measurable)

Pass only when every applicable criterion has evidence.

- [ ] [Specific test or command] passes.
- [ ] [Security/data/compatibility requirement] is verified.
- [ ] [Required artifact or decision] is present and reviewed.

## Guardrails

- Never invent APIs, versions, test results, or source claims.
- Do not expose secrets or weaken authentication, authorization, tenant boundaries, or production controls.
- Ask before destructive, externally visible, or irreversible actions.

## Context budget

- Load only after a trigger match; do not preload sibling skills.
- Target fewer than 1,200 estimated tokens for this file (roughly 600 words).
- Move long examples and reference material to separate files; open them only when needed.
- Retrieve bounded evidence, not entire repositories or logs.

## References

- [Official documentation / standard for the technology and version]
