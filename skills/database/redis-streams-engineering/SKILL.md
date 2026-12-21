---
name: redis-streams-engineering
description: Implements Redis Streams consumer groups, pending entry recovery, acknowledgement and retention. Use when implementing Redis XADD, XREADGROUP or XAUTOCLAIM workflows. Do not use when configuring Redis caches or Kafka event-time streams.
---

# Redis Streams Engineering

## Activation
Primary skill for the named technology. Inspect installed versions and existing project conventions before choosing APIs.

Positive example: "Implement Redis Streams consumer groups with pending entry recovery".
Positive example: "Prevent Redis stream trimming from losing unprocessed work".

## When not to use
- Route "Tune Redis cache eviction" to `redis-engineering`.
- Route "Implement Kafka partition consumer offsets" to `kafka-engineering`.

## Workflow
1. Check Redis/client versions and durability settings; document keys, group identity, event envelope, consumer identity, retention and cluster slot constraints.
2. Use XADD and XREADGROUP with bounded count/block; acknowledge via XACK only after durable idempotent work. Use a bounded processing concurrency.
3. Inspect XPENDING and recover abandoned work via version-supported XAUTOCLAIM or XCLAIM using a justified idle threshold and cursor; handle deleted or trimmed entries.
4. Cap delivery attempts and quarantine poison entries; coordinate trimming with lag and pending work, persistence and replication requirements. Record replay procedures.
5. Test consumer death after side effect, reclaim, duplicate handling, empty stream, retention pressure and failover with isolated Redis. Track backlog, pending age and retries.

## Success criteria (measurable)
- [ ] Crash and reclaim test passes without duplicate side effects.
- [ ] Retention respects documented recovery requirements.
- [ ] Bounded poison recovery and telemetry verified.

## Guardrails
Redis Streams is not automatically a durable exactly-once job queue; never trim or delete live streams without approved recovery plan. Confirm scope, environment and authorization before testing or changing state. Report blocked or unexecuted checks explicitly.

## Context budget
Load this skill only when the technology trigger matches. Read only relevant project files and version-specific documentation. Prefer a handoff to a sibling skill over duplicating generic architecture or security guidance.

## References
- https://redis.io/docs/latest/develop/data-types/streams/
- https://redis.io/docs/latest/commands/xautoclaim/
