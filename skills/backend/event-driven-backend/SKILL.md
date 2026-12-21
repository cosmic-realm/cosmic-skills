---
name: event-driven-backend
description: Designs asynchronous backend workflows with event contracts, outbox, idempotent consumers, ordering, retries, and dead-letter handling. Use when adding queues, streams, or event-driven integrations. Do not use when the task is cron-style jobs or synchronous external API calls.
---

# Event Driven Backend

## Activation
Define delivery and ordering guarantees explicitly; do not assume exactly-once processing. Hand off broker-specific configuration to rabbitmq-engineering, kafka-engineering or redis-streams-engineering only when the selected broker requires it.

Positive example: “Design an outbox-based event flow with idempotent consumers, retries, ordering, and dead letters.”

## When not to use
- Do not activate for a simple scheduled cleanup task; use background-jobs-scheduling.
- Do not activate for a synchronous third-party HTTP call; use integration-resilience.

## Workflow
1. Decide whether asynchronous messaging is needed; do not add a broker to avoid a simple synchronous call without a requirement.
2. Define event names, schema/version, producer ownership, consumer expectations, and compatibility rules.
3. Use transactional outbox when a committed database state change must reliably result in an event.
4. Make consumers idempotent with durable deduplication or business idempotency keys.
5. Decide ordering scope and partition key. Keep ordering requirements as narrow as possible.
6. Configure bounded retries, backoff, dead-letter queue, poison-message handling, and replay procedure.
7. Carry correlation ID and verified tenant context in trusted event metadata. Re-authorize sensitive actions when delayed processing can outlive a permission change.
8. Monitor consumer lag, retries, DLQ depth, processing age, and failures.
9. Test duplicate, delayed, reordered, malformed, and poison events as well as broker outage.

## Success criteria (measurable)
Require evidence for each applicable criterion: code change, test result, measurement, or documented decision.
- [ ] Event schema is versioned and documented.
- [ ] Outbox covers required dual-write cases.
- [ ] Consumer idempotency is durable.
- [ ] Retry/DLQ/replay is operable.
- [ ] Tenant and correlation metadata are verified.
- [ ] Ordering and delivery semantics are explicit.

## Guardrails
Do not publish before the database transaction commits unless the design handles inconsistency. Do not silently discard poison messages. Do not use a queue as an authorization boundary.

## Context budget
- Load on activation match; do not preload siblings.
- Read relevant files, tests, configuration and version-specific references; bound logs/excerpts and summarize evidence.
- Keep body under 1,200 estimated tokens (~600 words); defer deep examples to resources opened only when needed.

## References
- https://microservices.io/patterns/data/transactional-outbox.html
- https://kafka.apache.org/documentation/
- https://docs.spring.io/spring-kafka/reference/
