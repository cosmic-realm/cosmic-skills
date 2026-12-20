---
name: agent-checkpoint-engineering
description: Implements versioned durable agent execution checkpoints and controlled replay. Use when persisting execution state across faults and restarts. Do not use when designing the overall agent loop or long-term memory.
---

# Agent Checkpoint Engineering

## Activation

Activate when persisting execution state across faults and restarts.

Positive example: "Resume a failed graph without repeating a completed write."

Also applicable: "Migrate checkpoint schemas across workflow releases."

## When not to use

- Route "Design an entire bounded agent loop." to `agent-harness-engineering`.
- Route "Store user preferences across conversations." to `agent-memory-architecture`.

## Workflow

1. Define checkpoint boundaries, thread ownership, state schema and recorded execution IDs.
2. Persist state atomically with a version and correlate external effects with idempotency records.
3. Implement resume with compatibility checks, re-read external preconditions and quarantine unknown states.
4. Inject failures before and after effects and compare recovered state and side-effect counts.

## Success criteria (measurable)

- [ ] Crash fixtures produce no duplicate writes.
- [ ] Unknown checkpoint versions fail closed.
- [ ] Resume preserves state ownership and terminal status.

## Guardrails

- Do not replay stale approvals or secrets; never restore untrusted serialized objects.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://langchain-ai.github.io/langgraph/concepts/persistence/
- https://docs.langchain.com/oss/python/langgraph/durable-execution
