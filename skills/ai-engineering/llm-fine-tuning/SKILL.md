---
name: llm-fine-tuning
description: Plans and evaluates supervised or parameter-efficient model adaptation. Use when training a model or adapter with approved labeled data. Do not use when changing prompts or choosing quantized inference weights.
---

# Llm Fine Tuning

## Activation

Activate when training a model or adapter with approved labeled data.

Positive example: "Train a LoRA adapter and evaluate held-out domain tasks."

Also applicable: "Compare supervised fine-tuning against prompt-only baseline."

## When not to use

- Route "Version an existing prompt template." to `prompt-engineering`.
- Route "Evaluate quantized inference memory." to `llm-quantization-engineering`.

## Workflow

1. Establish task failure and compare retrieval or prompt alternatives before selecting training.
2. Check base model license and data consent, deduplicate train and evaluation partitions and record artifact lineage.
3. Choose full or parameter-efficient adaptation based on resources, configure loss, validation, checkpoints and early stopping.
4. Compare base and adapter on held-out task and safety slices, document costs and promote only if quality meets policy.

## Success criteria (measurable)

- [ ] Train and holdout partitions have no known overlap.
- [ ] Base versus adapted quality and safety deltas are recorded.
- [ ] Reproducible configuration and artifact provenance exist.

## Guardrails

- Never train on unauthorized data or secrets; do not claim adaptation replaces independent safety controls.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://huggingface.co/docs/transformers/peft
- https://developers.openai.com/api/docs/guides/evaluation-best-practices
