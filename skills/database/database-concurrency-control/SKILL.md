---
name: database-concurrency-control
description: Diagnoses database-level isolation anomalies, lock waits, deadlocks and concurrent write invariants. Use when investigating database transaction contention or choosing isolation and locking mechanisms. Do not use when designing application business transaction boundaries.
---

# Database Concurrency Control

## Activation

Activate when investigating database transaction contention or choosing isolation and locking mechanisms.

Positive example: "Reproduce a lost-update race with two isolated database sessions."

Also applicable: "Analyze a deadlock caused by inconsistent row-lock order."

## When not to use

- Route "Design a Spring service transaction spanning two business writes." to `transaction-design`.
- Route "Tune a slow read-only PostgreSQL query." to `postgresql-query-optimization`.

## Workflow

1. Identify engine/version, isolation settings, transaction duration, lock order and affected invariant; capture sanitized read-only lock/deadlock evidence.
2. Model competing transaction schedules and distinguish lock waits, deadlocks, serialization failures and lost updates; confirm engine-specific isolation semantics rather than assuming identical isolation labels.
3. Choose conditional writes, uniqueness, optimistic versions or explicit locking as justified; shorten transactions, define consistent order and bounded retry of the whole transaction with safe external effects.
4. Reproduce on isolated synthetic sessions with synchronization barriers, test retries and durable state, and compare contention and latency before/after.

## Success criteria (measurable)

- [ ] Reproducible schedule or evidence explains the concurrency failure.
- [ ] Concurrent tests preserve invariant and retry behavior without duplicated effects.
- [ ] Isolation/locking choice and residual contention are documented.

## Guardrails

- Do not kill production transactions or change global isolation without authorization; never retry non-idempotent side effects blindly.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://www.postgresql.org/docs/current/transaction-iso.html
- https://www.postgresql.org/docs/current/explicit-locking.html
- https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-isolation-levels.html
