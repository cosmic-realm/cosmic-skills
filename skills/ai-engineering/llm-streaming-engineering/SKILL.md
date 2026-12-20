---
name: llm-streaming-engineering
description: Implements reliable model response streaming and lifecycle event handling. Use when delivering incremental model outputs to application clients. Do not use when implementing realtime voice or general frontend rendering.
---

# Llm Streaming Engineering

## Activation

Activate when delivering incremental model outputs to application clients.

Positive example: "Stream model text over SSE and handle a disconnect."

Also applicable: "Assemble incremental structured output without consuming a partial result."

## When not to use

- Route "Implement voice interruptions." to `realtime-voice-ai`.
- Route "Choose React component state patterns." to `frontend-state-management`.

## Workflow

1. Identify provider event types, completion and error signals, and client transport constraints.
2. Build a typed event adapter with ordered accumulation, cancellation, deadlines and backpressure.
3. Render only safe partial text and delay irreversible processing until a valid terminal response.
4. Test interrupted streams, malformed events, slow readers, retries and terminal usage reconciliation.

## Success criteria (measurable)

- [ ] Partial JSON never triggers business writes.
- [ ] Cancellation stops new reads and work.
- [ ] Completed and failed streams are distinguishable.

## Guardrails

- Do not expose hidden reasoning or secrets in raw events; never report partial output as complete.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://developers.openai.com/api/docs/guides/streaming-responses
- https://github.com/openai/openai-node/blob/main/docs/helpers.md
