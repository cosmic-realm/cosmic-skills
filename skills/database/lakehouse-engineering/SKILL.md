---
name: lakehouse-engineering
description: Designs Iceberg or Delta Lake table lifecycle with snapshots, schema evolution, file maintenance and catalog consistency. Use when implementing transactional lakehouse tables on object storage. Do not use when tuning physical columnar file encoding or designing a managed warehouse.
---

# Lakehouse Engineering

## Activation

Activate when implementing transactional lakehouse tables on object storage.

Positive example: "Plan Iceberg schema and partition evolution with snapshot retention."

Also applicable: "Design a Delta Lake update and compaction lifecycle."

## When not to use

- Route "Choose Parquet row group and compression settings." to `columnar-data-format-engineering`.
- Route "Optimize a managed warehouse compute workload." to `data-warehouse-engineering`.

## Workflow

1. Identify table format/version, catalog, object store, readers/writers, schema and partition spec, update/delete needs and concurrency guarantees.
2. Design snapshot/transaction semantics, schema and partition evolution compatibility, stable table identity, access/retention controls and reader support; avoid mixing incompatible writers.
3. Plan file compaction, metadata maintenance, snapshot expiration and orphan cleanup with retention/rollback constraints; ensure concurrent readers and writers are considered.
4. Rehearse synthetic writes, schema change, concurrent access and snapshot rollback where supported; validate counts, correctness, file counts and maintenance impact.

## Success criteria (measurable)

- [ ] Catalog and format feature compatibility are explicit.
- [ ] Synthetic evolution and snapshot tests preserve expected read behavior.
- [ ] Maintenance and retention policy protects required snapshots and recovery.

## Guardrails

- Never expire live snapshots or delete object-store files without reviewed retention, ownership and approval; table rollback is not universal recovery.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://iceberg.apache.org/docs/latest/evolution/
- https://iceberg.apache.org/docs/latest/maintenance/
- https://docs.delta.io/
