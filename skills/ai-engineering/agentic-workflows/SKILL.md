---
name: agentic-workflows
description: Map business processes to durable steps. Use when a workflow needs approvals and compensation. Do not use when implementing a model execution loop.
---

# Agentic Workflows

## Activation

Positive example: Pause refunds for human review and resume safely.

## When not to use

- Do not activate for “Build a token-limited tool loop.”
- Do not activate for “Assign specialists to parallel tasks.”

## Workflow

1. Define step inputs, owners, transitions and terminal outcomes.
2. Persist approval and operation IDs at boundaries. Mark reversible steps and explicit manual recovery paths.
3. Exercise rejection, replay and a failure after the first effect.

## Success criteria (measurable)

- [ ] Rejection produces zero refunds.
- [ ] Replay creates no duplicate refund.
- [ ] Each partial failure has a recovery owner.

## Guardrails

Never assume an external effect is reversible. Mark untested criteria as unverified and identify missing evidence.

## Context budget

Start with one relevant configuration and one sanitized example. Expand only for a failed check. Summarize evidence in up to 300 words unless more detail is requested.

## References

- https://docs.langchain.com/oss/python/langgraph/durable-execution
