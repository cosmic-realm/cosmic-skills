---
name: database-connection-pooling
description: Sizes and configures application and database connection pools with timeout, compatibility and saturation evidence. Use when investigating connection exhaustion or configuring HikariCP or PgBouncer. Do not use when optimizing query execution plans or forecasting general infrastructure capacity.
---

# Database Connection Pooling

## Activation

Activate when investigating connection exhaustion or configuring HikariCP or PgBouncer.

Positive example: "Size connection pools for Spring Boot replicas sharing a PostgreSQL server."

Also applicable: "Diagnose connection wait time and transaction-pool compatibility."

## When not to use

- Route "Tune PostgreSQL join plans." to `postgresql-query-optimization`.
- Route "Forecast overall infrastructure capacity." to `sre-capacity-planning`.

## Workflow

1. Inventory server connection limits, reserved/admin connections, active app replicas, pool modes, workload concurrency and observed acquisition/transaction latency.
2. Budget total connections across replicas, jobs and services with recovery headroom; choose pool mode and verify prepared statements, session variables and transaction state compatibility.
3. Configure bounded pool size, acquisition timeout, lifetime and health behavior consistent with server/network limits; fix leaks and long transaction holds instead of raising limits blindly.
4. Run controlled concurrent workload with synthetic requests; observe acquisition waits, active/idle connections, timeouts, server saturation and p95 latency; document rollout and rollback.

## Success criteria (measurable)

- [ ] Worst-case total connection budget leaves documented operational headroom.
- [ ] Pool mode and session-dependent feature compatibility are verified.
- [ ] Bounded test reports acquisition latency, saturation and failure behavior.

## Guardrails

- Never raise production connection limits or reset pools without approval; avoid sharing credentials in diagnostic artifacts.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://www.pgbouncer.org/features.html
- https://github.com/brettwooldridge/HikariCP/wiki/About-Pool-Sizing
