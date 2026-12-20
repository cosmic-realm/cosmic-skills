---
name: skill-routing-evaluation
description: Measures empirical skill activation precision recall and unnecessary loading across coding-agent fixtures. Use when testing real agent selection of skills against labeled positive and negative cases. Do not use when writing a skill package or structurally matching fixture coverage.
---

# Skill Routing Evaluation

## Activation

Activate when testing real agent selection of skills against labeled positive and negative cases.

Positive example: "Run agent routing trials across all cosmic-skills positive and negative prompts."

Also applicable: "Identify confusion between adjacent skills and measure false activations."

## When not to use

- Route "Author a new skill's metadata and workflow." to `agent-skills-engineering`.
- Route "Evaluate full task-solving patch correctness." to `coding-agent-benchmarking`.

## Workflow

1. Freeze catalog commit, client version, tool availability and independently labeled expected skill IDs including abstention and multi-skill cases.
2. Choose held-out prompts and repeated trials with reset sessions, collect actual skill load events rather than infer from response prose.
3. Compute per-skill and overall precision recall specificity and excess loads with denominators, examine confusion pairs and failures.
4. Tune only development cases, rerun holdout with same setup and record threshold decisions and uncertainty.

## Success criteria (measurable)

- [ ] Every scored trial has observed activation or explicit missing telemetry.
- [ ] Metrics report false positives and misses rather than fixture counts alone.
- [ ] Holdout and development partitions are separated.

## Guardrails

- Do not falsely label structural checks as behavioral accuracy; use synthetic prompts and authorized inference budgets, record unavailable telemetry as inconclusive.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://developers.openai.com/api/docs/guides/evaluation-best-practices
- https://agentskills.io/home
