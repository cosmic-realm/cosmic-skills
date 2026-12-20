---
name: columnar-data-format-engineering
description: Chooses and tunes columnar file layout and in-memory interchange with schema and read/write benchmarks. Use when optimizing Parquet or Arrow data representation and file organization. Do not use when designing transactional lakehouse catalog/snapshot behavior.
---

# Columnar Data Format Engineering

## Activation

Activate when optimizing Parquet or Arrow data representation and file organization.

Positive example: "Choose Parquet compression and row-group layout for analytical reads."

Also applicable: "Reconcile Arrow-to-Parquet type mapping and timestamp behavior."

## When not to use

- Route "Plan Iceberg table snapshot expiration and schema evolution." to `lakehouse-engineering`.
- Route "Tune warehouse query compute and scan costs." to `data-warehouse-engineering`.

## Workflow

1. Identify supported readers/writers, data types, row/column access patterns, data volume and object-store/file constraints; distinguish on-disk Parquet from in-memory Arrow.
2. Choose schema, compression, encoding, row-group/file sizing and partition organization based on workload and tool versions; consider statistics, predicate pruning, small-file overhead and precision/timezone behavior.
3. Define compatibility checks and safe file rewrite approach preserving data identity and checksums; record costs and avoid assuming all readers support all logical types.
4. Benchmark synthetic representative reads/writes with equivalent rows, compression ratio, scan volume, latency and memory; validate round trips and null/decimal/timestamp semantics.

## Success criteria (measurable)

- [ ] Format and schema settings match documented readers/writers.
- [ ] Synthetic round trips preserve expected logical values.
- [ ] Benchmarks quantify size, latency and memory tradeoffs with reproducible input.

## Guardrails

- Never rewrite or delete live data files without ownership, backup and approval; do not expose sensitive data in benchmark artifacts.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://parquet.apache.org/docs/file-format/
- https://arrow.apache.org/docs/format/Columnar.html
