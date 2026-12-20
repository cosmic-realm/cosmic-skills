---
name: batch-etl-elt
description: Implements repeatable batch extraction, transformation and load with checkpoints, idempotence and reconciliation. Use when building or correcting a specific batch data ingestion/transform job. Do not use when designing whole data platform architecture or stream event-time windows.
---

# Batch ETL and ELT

## Activation

Activate when building or correcting a specific batch data ingestion/transform job.

Positive example: "Create incremental daily loading of synthetic order data into an analytics table."

Also applicable: "Make a failed overnight batch rerunnable without duplicate output."

## When not to use

- Route "Design source-to-warehouse system architecture." to `data-pipeline-architecture`.
- Route "Handle out-of-order streaming events with watermarks." to `stream-processing`.

## Workflow

1. Identify source snapshot or watermark semantics, destination grain, transformation rules, schema and load frequency; define accepted late updates/deletes.
2. Choose batch extraction boundary and durable checkpoint, stage data before atomic merge where supported, validate types and nulls, and use stable keys for deduplication and idempotence.
3. Define bounded retries, quarantine and reconciliation; ensure source checkpoint advances only after committed output, handle failure between stages and document incremental backfill strategy.
4. Test synthetic initial load, updated/deleted rows, duplicate input, restart and rerun; compare counts, aggregates and expected destination state.

## Success criteria (measurable)

- [ ] Incremental boundary and stable keys are documented.
- [ ] Rerun and partial-failure tests yield equivalent target state without duplicated effects.
- [ ] Reconciliation reports source/target counts and rejected records.

## Guardrails

- Never export unrestricted production data or overwrite live target tables without approval; keep checkpoints and recovery evidence.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://docs.getdbt.com/docs/build/incremental-models-overview
- https://spark.apache.org/docs/latest/sql-data-sources.html
