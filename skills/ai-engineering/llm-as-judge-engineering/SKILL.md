---
name: llm-as-judge-engineering
description: Designs and calibrates model-based graders against human judgment. Use when using LLM judgments for subjective evaluation. Do not use when writing dataset cases or evaluating retrieval metrics directly.
---

# Llm As Judge Engineering

## Activation

Activate when using LLM judgments for subjective evaluation.

Positive example: "Calibrate an answer-quality judge against expert labels."

Also applicable: "Detect position bias in pairwise model grading."

## When not to use

- Route "Curate a golden test dataset." to `ai-evaluation-datasets`.
- Route "Measure document recall at ten." to `rag-evaluation`.

## Workflow

1. Define anchored criteria, scoring scale, tie and abstention rules with human examples.
2. Blind grader to candidate identity, isolate instructions from evaluated content and randomize pairwise order.
3. Compare to independently reviewed labels across slices and record agreement, false pass and false fail rates.
4. Freeze grader prompt and model version, monitor drift and route ambiguous or consequential decisions to human review.

## Success criteria (measurable)

- [ ] Human alignment and disagreement are reported.
- [ ] Swapped pair order has measured bias.
- [ ] Uncalibrated graders cannot independently satisfy release gates.

## Guardrails

- Do not treat judge scores as ground truth or expose sensitive examples to unauthorized providers.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://www.promptfoo.dev/docs/configuration/expected-outputs/
- https://mlflow.org/docs/latest/genai/datasets/
