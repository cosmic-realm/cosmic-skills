---
name: llm-batch-processing
description: Processes independent inference requests asynchronously with reconciliation and retry controls. Use when building large offline model inference batches. Do not use when running multi-step asynchronous agent tasks or generic data pipelines.
---

# Llm Batch Processing

## Activation

Activate when building large offline model inference batches.

Positive example: "Classify a million authorized records using batch inference."

Also applicable: "Reconcile partial failures in an embedding generation job."

## When not to use

- Route "Run a cancellable research agent." to `agent-background-execution`.
- Route "Design a general batch ETL pipeline." to `batch-etl-elt`.

## Workflow

1. Validate input schema and provider batch limits, assign stable job and per-record IDs and estimate budget.
2. Partition records by approved data policy and model configuration, submit bounded batches and persist status.
3. Reconcile outputs by IDs rather than order, isolate permanent errors and retry transient failures without duplicate consumers.
4. Test missing and duplicate output IDs, partial completion, cancellation and manifest consistency.

## Success criteria (measurable)

- [ ] Every input ID has one reconciled terminal state.
- [ ] Duplicate outputs create no duplicate business effect.
- [ ] Cost and failures are reported per batch.

## Guardrails

- Never upload unauthorized bulk data or silently resubmit expensive failed workloads; use synthetic tests.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://developers.openai.com/api/docs/guides/batch
- https://developers.openai.com/api/docs/guides/rate-limits
