---
name: llm-model-routing
description: Choose models under cost and quality limits. Use when routing tasks across model tiers. Do not use when reducing prompt size only.
---

# LLM Model Routing

## Activation

Positive example: Route simple summaries to a cheaper model with fallback.

## When not to use

- Do not activate for “Compress context.”
- Do not activate for “Add token counters.”

## Workflow

1. Segment tasks by risk, modality and complexity. Define quality floors and latency budgets.
2. Benchmark eligible models on the same held-out examples including fallback costs.
3. Simulate provider errors and report per-segment quality, tail latency and total cost.

## Success criteria (measurable)

- [ ] Every segment meets its quality floor or stays on baseline.
- [ ] Fallback count stays below the configured limit.
- [ ] Cost includes failed attempts where billed.

## Guardrails

Restrict fallback to approved data destinations. Mark untested criteria as unverified and identify missing evidence.

## Context budget

Start with one relevant configuration and one sanitized example. Expand only for a failed check. Summarize evidence in up to 300 words unless more detail is requested.

## References

- https://docs.langchain.com/langsmith/evaluate-rag-tutorial
