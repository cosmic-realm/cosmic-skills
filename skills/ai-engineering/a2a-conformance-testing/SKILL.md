---
name: a2a-conformance-testing
description: Verifies version-matched A2A interoperability and task lifecycle contracts. Use when testing an existing A2A client or server implementation. Do not use when designing remote agent communication from scratch.
---

# A2A Conformance Testing

## Activation

Activate when testing an existing A2A client or server implementation.

Positive example: "Test an A2A client against synthetic agent cards and task transitions."

Also applicable: "Check duplicate delivery and reconnect behavior across agent implementations."

## When not to use

- Route "Design a remote agent handoff protocol." to `a2a-agent-communication`.
- Route "Benchmark ordinary agent task success." to `agent-evaluation`.

## Workflow

1. Pin protocol revision and profiles, enumerate required capabilities, message types and valid task states.
2. Build a synthetic peer and fixture matrix for discovery, authentication, accepted messages and terminal results.
3. Exercise incompatible revision, unauthorized task read, streaming reconnect, cancellation and duplicate delivery.
4. Compare observed events against the selected specification and distinguish required from optional features.

## Success criteria (measurable)

- [ ] Every claimed capability has a contract fixture.
- [ ] Unauthorized task access returns no data.
- [ ] Unsupported revisions fail explicitly with reproducible evidence.

## Guardrails

- No real remote agent credentials or external tasks are required; do not claim official certification from local tests.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://github.com/a2aproject/A2A/blob/main/docs/specification.md
- https://a2a-protocol.org/v0.3.0/specification/
