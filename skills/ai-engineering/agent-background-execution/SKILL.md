---
name: agent-background-execution
description: Implements asynchronous agent run lifecycle with queueing, cancellation and bounded recovery. Use when running long-lived agent jobs outside a synchronous request. Do not use when persisting individual graph checkpoints or ordinary batch inference.
---

# Agent Background Execution

## Activation

Activate when running long-lived agent jobs outside a synchronous request.

Positive example: "Run a lengthy research agent as a cancellable job."

Also applicable: "Recover disconnected clients without starting duplicate agent jobs."

## When not to use

- Route "Implement graph state checkpoint persistence." to `agent-checkpoint-engineering`.
- Route "Submit thousands of independent model requests as a batch." to `llm-batch-processing`.

## Workflow

1. Define durable job states, ownership and request idempotency key, including terminal cancellation and expiry.
2. Use a worker lease and heartbeat with bounded attempts, deadlines, budgets and durable status events.
3. Propagate cancellation to tools and prevent new work after termination, reconciling uncertain external effects.
4. Simulate worker loss, duplicate submissions, stale leases and cancelled jobs.

## Success criteria (measurable)

- [ ] One request ID maps to one logical job.
- [ ] Cancelled jobs schedule zero new effects.
- [ ] Worker loss becomes visible and recoverable.

## Guardrails

- Do not continue indefinite autonomous work or use queued jobs to bypass approval and authorization.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://developers.openai.com/api/docs/guides/background
- https://docs.langchain.com/oss/python/langgraph/durable-execution
