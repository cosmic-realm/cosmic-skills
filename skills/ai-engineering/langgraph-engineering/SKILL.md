---
name: langgraph-engineering
description: Implements LangGraph typed state graphs, routing, persistence, interrupts and durable execution. Use when building LangGraph workflows and checkpoint recovery. Do not use when the task is LangChain model adapter integration or generic agent security review.
---

# Langgraph Engineering

## Activation
Primary skill for the named technology. Inspect installed versions and existing project conventions before choosing APIs.

Positive example: "Build a LangGraph approval workflow with checkpoint resume".
Positive example: "Test a LangGraph retry and interrupted side effect".

## When not to use
- Route "Configure LangChain model and prompt adapter" to `langchain-engineering`.
- Route "Threat-model model-driven tool authorization" to `agentic-ai-security`.

## Workflow
1. Inspect installed LangGraph version; define typed state, reducers, node input/output contracts and finite transition rules.
2. Compile the graph with appropriate checkpoint persistence and tenant-scoped thread identifiers; ensure graph state does not persist secrets.
3. Use explicit conditional transitions, bounded recursion/iterations and terminal states; isolate non-idempotent effects in durable, idempotency-keyed steps.
4. Use interrupt/resume for human approval and revalidate actor, action and state before execution; account for node replay when resuming.
5. Test with deterministic nodes, in-memory checkpointer for unit tests and isolated durable store for integration tests. Cover crash/restart, parallel state merges, replay, denied approval and cancellation.

## Success criteria (measurable)
- [ ] Graph termination and state reducer invariants tested.
- [ ] Resume does not duplicate side effects.
- [ ] Approval denial and tenant-isolated thread tests pass.

## Guardrails
Do not treat checkpoint state as authority or execute live model/tool requests without approval; keep persistent data minimal. Confirm scope, environment and authorization before testing or changing state. Report blocked or unexecuted checks explicitly.

## Context budget
Load this skill only when the technology trigger matches. Read only relevant project files and version-specific documentation. Prefer a handoff to a sibling skill over duplicating generic architecture or security guidance.

## References
- https://docs.langchain.com/oss/python/langgraph/persistence
- https://docs.langchain.com/oss/python/langgraph/durable-execution
- https://docs.langchain.com/oss/python/langgraph/interrupts
