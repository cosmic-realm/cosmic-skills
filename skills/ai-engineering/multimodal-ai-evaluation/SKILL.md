---
name: multimodal-ai-evaluation
description: Evaluates visual and audio model behavior with modality-specific evidence. Use when scoring image, document or audio understanding. Do not use when implementing multimodal applications or text-only model evaluation.
---

# Multimodal Ai Evaluation

## Activation

Activate when scoring image, document or audio understanding.

Positive example: "Measure chart-reading accuracy with low-resolution images."

Also applicable: "Evaluate audio understanding under noise and interruption."

## When not to use

- Route "Implement an image question answering service." to `multimodal-ai-engineering`.
- Route "Compare text classification prompts." to `llm-evaluation-engineering`.

## Workflow

1. Define modalities, labeled evidence, task measures and slices for resolution, language, layout or noise.
2. Build paired clean and degraded fixtures and record preprocessing and model versions.
3. Use exact checks for measurable facts and calibrated human review for ambiguous visual or audio judgments.
4. Report per-modality accuracy, unsupported claims and failure slices alongside latency and abstention behavior.

## Success criteria (measurable)

- [ ] Every fixture has modality and evidence labels.
- [ ] Results report clean and degraded slices separately.
- [ ] Unanswerable examples count false assertions.

## Guardrails

- Use consented or synthetic media; do not benchmark identity recognition or sensitive inference without authorization.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://developers.openai.com/api/docs/guides/evaluation-best-practices
- https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/concept-layout
