---
name: database-observability
description: Designs engine-specific database diagnostics and health signals for query, lock, connection, replication and storage behavior. Use when instrumenting database health dashboards or diagnosing database-wide resource issues. Do not use when optimizing a specific SQL query or configuring general telemetry transport.
---

# Database Observability

## Activation

Activate when instrumenting database health dashboards or diagnosing database-wide resource issues.

Positive example: "Build a PostgreSQL dashboard for locks, connections, replication lag and vacuum health."

Also applicable: "Identify storage growth and connection saturation from read-only database metrics."

## When not to use

- Route "Tune a specific PostgreSQL statement execution plan." to `postgresql-query-optimization`.
- Route "Configure an OpenTelemetry Collector pipeline." to `observability-platform-engineering`.

## Workflow

1. Identify database engine/version, roles, workload baseline, available statistics and monitoring access; select bounded read-only metrics and redact query data.
2. Map user impact to query latency, throughput, connection/lock waits, memory/cache, disk growth, maintenance and replication lag; account for reset counters and missing data.
3. Build dashboards and actionable thresholds with units, windows, ownership and drilldowns; avoid high-cardinality labels and unbounded diagnostic queries.
4. Validate metric behavior using synthetic workload and known failure fixtures in a sandbox; correlate observed events, record false positives and tune alerts.

## Success criteria (measurable)

- [ ] Signals have explicit sources, units and workload context.
- [ ] Representative synthetic conditions appear in dashboards with correct interpretation.
- [ ] Alert/detection gaps and monitoring overhead are recorded.

## Guardrails

- Do not collect raw sensitive SQL parameters, reset statistics or execute intrusive monitoring scripts on production without approval.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://www.postgresql.org/docs/current/monitoring-stats.html
- https://dev.mysql.com/doc/refman/8.4/en/performance-schema.html
