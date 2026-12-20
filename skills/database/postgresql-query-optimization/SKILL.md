---
name: postgresql-query-optimization
description: Diagnoses PostgreSQL query bottlenecks using plan evidence, statistics and workload-aware indexes. Use when a PostgreSQL query or database workload has measured performance issues. Do not use when creating a new schema or tuning application connection pools.
---

# PostgreSQL Query Optimization

## Activation

Activate when a PostgreSQL query or database workload has measured performance issues.

Positive example: "Diagnose a slow filtered order-list query using a sanitized execution plan."

Also applicable: "Review stale statistics and an inefficient join in a PostgreSQL workload."

## When not to use

- Route "Design the initial PostgreSQL table schema." to `postgresql-schema-design`.
- Route "Size an application connection pool." to `database-connection-pooling`.

## Workflow

1. Capture sanitized SQL, bound parameter distributions, schema/indexes, PostgreSQL version, baseline latency, resource usage and workload frequency.
2. Use estimated EXPLAIN first; on an authorized replica or disposable database run bounded EXPLAIN ANALYZE with buffers as appropriate; compare estimated and actual rows, joins, sort/spill, scans and loops.
3. Choose measured changes to SQL, indexes, statistics or maintenance; evaluate read benefit against write/storage cost, parameter skew and lock implications.
4. Compare same dataset/workload with cold/warm cache noted, confirm result equivalence and record plan, latency, resource measurements and rollback strategy.

## Success criteria (measurable)

- [ ] Baseline and candidate plan evidence identify the bottleneck.
- [ ] Results remain equivalent including null and duplicate semantics.
- [ ] Representative measurements show improvement or explicit tradeoffs with no unsupported claims.

## Guardrails

- EXPLAIN ANALYZE executes statements; never run mutating or expensive production queries without approved limits. Redact actual values and sensitive plans.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://www.postgresql.org/docs/current/using-explain.html
- https://www.postgresql.org/docs/current/planner-stats.html
- https://www.postgresql.org/docs/current/routine-vacuuming.html
