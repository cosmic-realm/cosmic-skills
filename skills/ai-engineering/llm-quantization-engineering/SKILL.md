---
name: llm-quantization-engineering
description: Selects reduced-precision model representations with hardware-specific quality benchmarks. Use when reducing model memory or inference cost via quantization. Do not use when training adapters or deploying general serving topology.
---

# Llm Quantization Engineering

## Activation

Activate when reducing model memory or inference cost via quantization.

Positive example: "Compare BF16 and 4-bit inference quality on the same workload."

Also applicable: "Verify quantized model compatibility with target GPU kernels."

## When not to use

- Route "Train a LoRA adapter for a domain." to `llm-fine-tuning`.
- Route "Deploy inference service replicas." to `llm-inference-serving`.

## Workflow

1. Record original checkpoint, precision, runtime, device support and quality and memory baseline.
2. Choose candidate quantization methods and representative calibration corpus where required.
3. Evaluate fixed task cases and identical workload for quality, throughput and peak memory, documenting unsupported operations.
4. Select only candidates meeting quality floor and record artifact hashes, runtime configuration and rollback checkpoint.

## Success criteria (measurable)

- [ ] Baseline and candidate use matched workloads.
- [ ] Memory reduction and quality delta are reported.
- [ ] Rollback artifact and runtime compatibility are verifiable.

## Guardrails

- Do not assume fewer bits always improve latency or quality; use reviewed weights and authorized calibration data.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://huggingface.co/docs/transformers/en/quantization/overview
- https://huggingface.co/docs/transformers/en/quantization/selecting
