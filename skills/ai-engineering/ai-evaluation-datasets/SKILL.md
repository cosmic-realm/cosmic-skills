---
name: ai-evaluation-datasets
description: Builds versioned evaluation datasets with labeling, coverage and leakage controls. Use when curating representative test cases before an AI evaluation. Do not use when implementing scoring logic or production monitoring.
---

# Ai Evaluation Datasets

## Activation

Activate when curating representative test cases before an AI evaluation.

Positive example: "Create a golden dataset for document question answering."

Also applicable: "Split AI task examples into development and held-out regression sets."

## When not to use

- Route "Define an LLM grader rubric." to `llm-as-judge-engineering`.
- Route "Monitor live quality regressions." to `ai-online-evaluation`.

## Workflow

1. Specify task taxonomy, expected properties, risk slices and permitted source data.
2. Collect or synthesize examples with provenance and remove duplicates, secrets and train-test overlap.
3. Define labeling rubric, resolve disagreements and freeze development, holdout and regression partitions.
4. Version input data, labels, sampling rules and known blind spots for repeatable evaluations.

## Success criteria (measurable)

- [ ] Every example has source and label status.
- [ ] Holdout contains no known duplicate development examples.
- [ ] Coverage and annotator disagreement are reported.

## Guardrails

- Do not export private production transcripts or use held-out answers during prompt tuning.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://mlflow.org/docs/latest/genai/datasets/
- https://developers.openai.com/api/docs/guides/evaluation-best-practices
