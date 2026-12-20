---
name: a2a-agent-communication
description: Design interoperable remote task handoffs. Use when connecting independent agents via A2A. Do not use when calling an MCP tool.
---

# A2A Agent Communication

## Activation

Positive example: Resume a remote A2A task after a dropped connection.

## When not to use

- Do not activate for “Register an MCP tool.”
- Do not activate for “Split work within one process.”

## Workflow

1. Pin the A2A revision and inspect the Agent Card for capabilities and authentication requirements.
2. Map local IDs to remote tasks, track status and artifacts and define cancellation and timeout behavior.
3. Simulate disconnect and duplicate delivery. Reconcile remote status before resubmission.

## Success criteria (measurable)

- [ ] Reconnect preserves the original task ID.
- [ ] Duplicate delivery produces one local artifact.
- [ ] Unauthorized callers read zero task results.

## Guardrails

Validate remote endpoints and artifact types before use. Mark untested criteria as unverified and identify missing evidence.

## Context budget

Start with one relevant configuration and one sanitized example. Expand only for a failed check. Summarize evidence in up to 300 words unless more detail is requested.

## References

- https://a2a-protocol.org/latest/specification/
