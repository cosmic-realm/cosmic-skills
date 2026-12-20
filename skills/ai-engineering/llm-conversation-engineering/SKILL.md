---
name: llm-conversation-engineering
description: Designs product conversation state and session continuity across model calls. Use when implementing multi-turn chat history and conversation lifecycle. Do not use when persisting long-term agent memories or checkpointing workflow execution.
---

# Llm Conversation Engineering

## Activation

Activate when implementing multi-turn chat history and conversation lifecycle.

Positive example: "Keep two users' chat threads isolated across reloads."

Also applicable: "Resume a chat conversation with bounded context and delete history on request."

## When not to use

- Route "Store durable user preferences for future agents." to `agent-memory-architecture`.
- Route "Recover a graph after a failed tool step." to `agent-checkpoint-engineering`.

## Workflow

1. Decide source of truth for messages, conversation identifiers, ownership and retention.
2. Persist ordered turns and tool results with authorization on every lookup, and construct provider-specific context from bounded history.
3. Handle concurrent turns, cancellation, history truncation and deletion without cross-session reuse.
4. Test replay, stale IDs, concurrent sends and deletion propagation using separate synthetic tenants.

## Success criteria (measurable)

- [ ] Cross-tenant reads return zero messages.
- [ ] Concurrent turns retain deterministic ordering.
- [ ] Deleted histories cannot be loaded again.

## Guardrails

- Never equate provider conversation IDs with authorization; do not persist sensitive content by default.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://developers.openai.com/api/docs/guides/conversation-state
- https://openai.github.io/openai-agents-python/running_agents/
