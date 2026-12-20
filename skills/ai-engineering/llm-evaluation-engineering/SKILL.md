---
name: llm-evaluation-engineering
description: Builds repeatable outcome-based evaluations for non-agent LLM application responses. Use when comparing model or prompt quality for text and structured outputs. Do not use when scoring retrieval grounding or multi-step tool trajectories.
---

# Llm Evaluation Engineering

## Activation

Activate when comparing model or prompt quality for text and structured outputs.

Positive example: "Evaluate a support response classifier across representative tasks."

Also applicable: "Compare structured extraction quality across two model configurations."

## When not to use

- Route "Measure retrieval and answer faithfulness." to `rag-evaluation`.
- Route "Assess an agent tool trajectory." to `agent-evaluation`.

## Workflow

1. Define the task, correct outputs, failure categories, baseline and quality threshold before selecting metrics.
2. Use deterministic assertions where possible and calibrated rubrics for subjective cases, pin prompts and model configuration.
3. Run paired comparisons on a held-out dataset across defined slices and repeated trials if stochastic.
4. Report scores, failure examples, trial counts and uncertainty, and block release when quality falls below threshold.

## Success criteria (measurable)

- [ ] Each test has an assertion or calibrated rubric.
- [ ] Report includes held-out size and baseline delta.
- [ ] Failed mandatory criteria stop promotion.

## Guardrails

- Use consented or synthetic data, keep test labels out of candidate prompts and avoid deprecated hosted eval dependencies.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://developers.openai.com/api/docs/guides/evaluation-best-practices
- https://www.promptfoo.dev/docs/configuration/expected-outputs/
