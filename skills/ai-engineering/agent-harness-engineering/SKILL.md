---
name: agent-harness-engineering
description: Design a bounded execution loop. Use when an agent needs checkpoints or recovery. Do not use when splitting work among agents.
---

# Agent Harness Engineering

## Activation

Positive example: Resume a tool run after a worker crash without charging twice.

## When not to use

- Do not activate for “Split a migration among agents.”
- Do not activate for “Choose a cheaper model.”

## Workflow

1. Map plan, tool, persist and stop states with explicit step and time limits.
2. Record operation IDs before writes. On uncertain completion, reconcile with the tool before replay.
3. Kill a test worker before and after acknowledgement and compare final effects.

## Success criteria (measurable)

- [ ] Both crash points yield exactly one write.
- [ ] A looping stub stops at the configured cap.
- [ ] A cancelled run schedules zero new calls.

## Guardrails

Pause ambiguous writes for review. Mark untested criteria as unverified and identify missing evidence.

## Context budget

Start with one relevant configuration and one sanitized example. Expand only for a failed check. Summarize evidence in up to 300 words unless more detail is requested.

## References

- https://docs.langchain.com/oss/python/langgraph/durable-execution
