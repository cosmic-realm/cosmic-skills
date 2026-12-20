---
name: transaction-design
description: Defines correct transaction boundaries, isolation, locking, retries, and consistency for Spring and relational database workflows. Use when implementing multi-step writes or concurrent business operations. Do not use when the task is read-only query tuning or event-consumer architecture.
---

# Transaction Design

## Activation
Start from business invariants and failure semantics, not from annotations.

Positive example: “Choose transaction boundaries and locking for a multi-step order update with concurrent writes.”

## When not to use
- Do not activate for query-plan optimization without transaction behavior changes; use mysql-query-optimization.
- Do not activate for implementing an asynchronous event-consumer architecture; use event-driven-backend.

## Workflow
1. State the invariant that must remain true, including concurrent requests and partial failures.
2. Decide whether one database transaction is sufficient. Keep network calls, file uploads, and long-running work outside database transactions where possible.
3. Select isolation level based on anomalies that must be prevented; do not raise isolation globally without measurement.
4. Use optimistic locking for low-conflict updates and pessimistic locking only when required. Handle optimistic conflicts as expected outcomes.
5. Check Spring transaction proxy boundaries, propagation, rollback rules, and exception types.
6. For database plus message publication, evaluate transactional outbox and idempotent consumers instead of a dual write.
7. Apply retries only to transient failures and only when the operation is safe to repeat. Use bounded attempts and backoff with jitter.
8. Avoid holding locks while waiting for external services.
9. Test concurrent interleavings, duplicate submissions, rollback, and deadlock recovery against the target database.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Business invariant is written down.
- [ ] Transaction duration is short and bounded.
- [ ] Lock order is consistent.
- [ ] Retry is limited to safe transient conditions.
- [ ] External side effects are handled with outbox/saga/idempotency where needed.
- [ ] Concurrency tests exercise real database semantics.

## Guardrails
Do not assume `@Transactional` spans threads or external services. Do not retry every exception. Do not mistake exactly-once delivery for a feature provided automatically by a message broker.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://docs.spring.io/spring-framework/reference/data-access/transaction.html
- https://microservices.io/patterns/data/transactional-outbox.html
