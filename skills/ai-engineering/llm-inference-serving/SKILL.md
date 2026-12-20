---
name: llm-inference-serving
description: Deploys and tunes self-hosted LLM inference services using workload and GPU evidence. Use when serving model weights on managed or self-hosted compute. Do not use when quantizing model weights or designing general cluster infrastructure.
---

# Llm Inference Serving

## Activation

Activate when serving model weights on managed or self-hosted compute.

Positive example: "Deploy an inference endpoint and measure time to first token."

Also applicable: "Size GPU replicas for a mixed prompt-length workload."

## When not to use

- Route "Choose an INT4 quantization method." to `llm-quantization-engineering`.
- Route "Design Kubernetes cluster lifecycle." to `kubernetes-cluster-lifecycle`.

## Workflow

1. Record model license, revision, hardware memory, context limits and workload length distribution.
2. Choose compatible serving runtime and parallelism based on memory and traffic, configure private endpoints, health and limits.
3. Benchmark representative concurrency with time to first token, inter-token latency, throughput, queue and memory.
4. Test overload, cancellation, restart and rollback before promoting the candidate.

## Success criteria (measurable)

- [ ] Benchmarks record model, hardware and load shape.
- [ ] Latency and throughput satisfy defined SLOs or candidate is rejected.
- [ ] Access control and overload behavior are tested.

## Guardrails

- Never expose an unauthenticated inference endpoint or run unreviewed remote model code; confirm compute budgets.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://docs.vllm.ai/en/latest/serving/parallelism_scaling/
- https://huggingface.co/docs/transformers/main/en/serving
