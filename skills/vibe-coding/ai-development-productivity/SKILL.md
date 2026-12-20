---
name: ai-development-productivity
description: Measures AI-assisted development outcomes including effort quality rework and review cost with controlled comparisons. Use when assessing whether coding assistants improve development productivity in a team. Do not use when benchmarking autonomous patch correctness or optimizing inference token usage.
---

# Ai Development Productivity

## Activation

Activate when assessing whether coding assistants improve development productivity in a team.

Positive example: "Measure end-to-end time and defects for AI-assisted versus manual tasks."

Also applicable: "Assess whether review and repair effort offsets coding speed gains."

## When not to use

- Route "Compare agents on isolated coding benchmark patches." to `coding-agent-benchmarking`.
- Route "Reduce tokens spent per model request." to `ai-token-optimization`.

## Workflow

1. Define unit of work, comparison groups and quality floor, record developer familiarity task complexity and consent.
2. Collect implementation, review, rework and elapsed time, model costs, escaped defects and incomplete tasks using privacy-minimal data.
3. Use comparable or randomized assignments where practical, segment by task type and report selection bias and uncertainty.
4. Compare total effort and quality rather than number of lines generated, communicate limitations and review workflow changes.

## Success criteria (measurable)

- [ ] Baseline and comparison include full effort and quality outcomes.
- [ ] Unfinished tasks and sample sizes are disclosed.
- [ ] Results do not generalize beyond measured scope without evidence.

## Guardrails

- Never monitor individuals covertly or use incomplete productivity signals for punitive decisions; do not assume causal effect from observational comparisons.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://metr.org/blog/2026-02-24-uplift-update/
- https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/
