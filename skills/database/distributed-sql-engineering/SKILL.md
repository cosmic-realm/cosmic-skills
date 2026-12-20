---
name: distributed-sql-engineering
description: Evaluates and implements distributed relational workloads with topology, consensus, locality, transaction retry and failure tradeoffs. Use when choosing or operating distributed SQL for relational consistency across nodes. Do not use when designing application-managed shards or ordinary local transactions.
---

# Distributed SQL Engineering

## Activation

Activate when choosing or operating distributed SQL for relational consistency across nodes.

Positive example: "Evaluate CockroachDB for a multi-region SaaS transaction workload."

Also applicable: "Design retry handling for a distributed SQL serialization failure."

## When not to use

- Route "Design application-level shard routing for MySQL." to `database-sharding`.
- Route "Diagnose local PostgreSQL lock contention." to `database-concurrency-control`.

## Workflow

1. Collect transaction workload, locality, availability, latency and regulatory constraints; inspect product version, supported SQL features, replication and consistency options.
2. Compare distributed SQL topology and consensus requirements with conventional primary-replica SQL; reason about quorum availability, geographic latency, leader placement and hot ranges.
3. Define schema/transaction boundaries, retry policy for documented retryable failures, idempotent external effects and locality strategy; plan migration and maintenance tradeoffs.
4. Test authorized disposable topology or documented local fixtures, compare correctness, latency and failure scenarios; explicitly record untested regional/quorum behavior.

## Success criteria (measurable)

- [ ] Architecture records topology, consistency and locality tradeoffs.
- [ ] Transaction retry tests preserve invariants without duplicate side effects.
- [ ] Compatibility and failure assumptions are verified or labeled untested.

## Guardrails

- Do not deploy paid multi-region clusters or induce live failures without approval; do not generalize product-specific SQL and consensus guarantees.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://www.cockroachlabs.com/docs/stable/architecture/overview
- https://www.cockroachlabs.com/docs/stable/transaction-retry-error-reference.html
- https://docs.yugabyte.com/stable/architecture/
