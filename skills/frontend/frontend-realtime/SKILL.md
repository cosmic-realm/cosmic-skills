---
name: frontend-realtime
description: Implements browser WebSocket, server-sent events and streaming interactions with lifecycle, reconnect and reconciliation. Use when wiring live frontend updates or handling disconnection, duplicates or stale events. Do not use when designing backend event infrastructure or agent orchestration.
---

# Frontend Realtime

## Activation

Activate when wiring live frontend updates or handling disconnection, duplicates or stale events.

Positive example: "Stream document processing progress or AI output into a React UI with cancellation and reconnect handling."

Also applicable: "Keep a sprint board up to date after reconnecting without duplicated task events."

## When not to use

- Route "Design durable backend messaging, delivery and retry infrastructure." to `event-driven-backend`.
- Route "Design a multi-agent execution workflow and its handoffs." to `ai-agent-orchestration`.

## Workflow

1. Inspect transport contract, stream direction, identity, event IDs, ordering, replay guarantees, errors and backpressure needs; choose supported SSE, WebSocket or streaming fetch.
2. Establish an authenticated connection for the active context with explicit lifecycle states; validate incoming data and reject or ignore events for stale contexts.
3. Handle disconnect and bounded reconnect with jitter where needed; use agreed resume cursor or fetch a snapshot to reconcile missed events and deduplicate by stable identifiers.
4. Batch high-frequency updates where appropriate, preserve sequence, show connection and recovery status, cancel or close on navigation, logout or tenant switch.
5. Test reconnect, out-of-order or duplicate events, malformed payload, expired session, cancel and rapid context switch; document transport-specific limitations.

## Success criteria (measurable)

- [ ] One active connection per intended subscription remains after remount and teardown closes resources.
- [ ] Tests demonstrate duplicate handling, recovery or explicit reset after disconnect and no stale tenant events.
- [ ] Streaming UI shows accurate partial, complete and failed states and can cancel where supported.

## Guardrails

- Do not execute event payloads as code, reconnect indefinitely at high frequency, imply exactly-once delivery without a contract or expose private stream data.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events
- https://developer.mozilla.org/en-US/docs/Web/API/WebSocket
- https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html
