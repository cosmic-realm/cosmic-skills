---
name: prompt-engineering
description: Designs task-specific prompt templates and versioned prompt experiments. Use when writing or revising model instructions for a product task. Do not use when optimizing token budgets or agent repository context.
---

# Prompt Engineering

## Activation

Activate when writing or revising model instructions for a product task.

Positive example: "Rewrite a classification prompt to handle ambiguous labels."

Also applicable: "Version an extraction prompt and compare its behavior."

## When not to use

- Route "Reduce token usage in a working prompt." to `ai-token-optimization`.
- Route "Choose files for a coding agent context." to `agent-context-engineering`.

## Workflow

1. Define expected inputs, outputs, constraints and ambiguous cases before writing the template.
2. Separate trusted instructions from supplied data and use examples only where they resolve ambiguity.
3. Version the prompt, model configuration and fixtures, then compare baseline and candidate on held-out cases.
4. Review regressions by slice, record rejected variants and promote only with an explicit quality gate.

## Success criteria (measurable)

- [ ] Every variable is declared and validated.
- [ ] Held-out results identify prompt and model version.
- [ ] Candidate passes the agreed quality floor or is not promoted.

## Guardrails

- Never place secrets or authorization decisions in prompts; examples must use consented or synthetic data.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://developers.openai.com/api/docs/guides/prompt-engineering
- https://mlflow.org/docs/latest/genai/prompt-version-mgmt/prompt-registry/
