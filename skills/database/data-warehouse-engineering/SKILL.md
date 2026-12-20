---
name: data-warehouse-engineering
description: Designs analytical warehouse workloads, storage layout, compute isolation and performance/cost controls. Use when architecting or optimizing BigQuery, Snowflake or Redshift warehouse workloads. Do not use when designing lakehouse table formats or dimensional business models.
---

# Data Warehouse Engineering

## Activation

Activate when architecting or optimizing BigQuery, Snowflake or Redshift warehouse workloads.

Positive example: "Design a warehouse layout for daily reporting and ad hoc queries."

Also applicable: "Reduce scanned data and contention for a recurring BigQuery workload."

## When not to use

- Route "Design fact and dimension table grain." to `dimensional-data-modeling`.
- Route "Select Iceberg snapshot and compaction policies." to `lakehouse-engineering`.

## Workflow

1. Identify warehouse engine, analytical workload, latency/freshness, data sizes, concurrency, access boundaries and budget; baseline scanned bytes and compute/queue behavior.
2. Choose storage layout, partition/clustering or sort/distribution features supported by engine; design workload isolation, materialization, cache and retention based on measured usage.
3. Specify incremental loads, data quality/reconciliation, permissions and cost controls; estimate query scan and capacity tradeoffs before proposing resources.
4. Benchmark equivalent synthetic representative queries with fixed parameters, compare cost units, latency and result equivalence, document operational limits and rollback.

## Success criteria (measurable)

- [ ] Warehouse layout and workload isolation reflect measured access patterns.
- [ ] Equivalent query tests report cost/scan and latency evidence.
- [ ] Data freshness, access boundaries and rollback are documented.

## Guardrails

- Never run expensive production scans or create paid compute without approval; do not compare costs across different workloads or claim estimated savings as measured.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://cloud.google.com/bigquery/docs/partitioned-tables
- https://docs.snowflake.com/en/user-guide/warehouses-overview
- https://docs.aws.amazon.com/redshift/latest/dg/c-optimizing-query-performance.html
