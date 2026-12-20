---
name: data-pipeline-architecture
description: Designs source-to-destination data flow with ingestion, processing, storage, ownership and reliability contracts. Use when planning a new analytical or operational data pipeline architecture. Do not use when implementing one ETL job or scheduling an existing pipeline.
---

# Data Pipeline Architecture

## Activation

Activate when planning a new analytical or operational data pipeline architecture.

Positive example: "Design a SaaS event-to-analytics pipeline with replay and data quality boundaries."

Also applicable: "Compare batch and streaming ingestion for a reporting platform."

## When not to use

- Route "Implement a specific incremental batch transform." to `batch-etl-elt`.
- Route "Configure Airflow scheduling and retries." to `data-orchestration`.

## Workflow

1. Gather source contracts, data classifications, consumers, business freshness/correctness targets, volume, change rate, ownership and operating cost.
2. Map source, ingestion, processing, storage and serving stages; choose batch/stream/CDC based on latency and consistency requirements rather than defaulting to complex infrastructure.
3. Specify checkpoint/replay, idempotence, schema changes, partition keys, lineage, validation, quarantine and failure boundaries; include access, retention, recovery and cost tradeoffs.
4. Document architecture decision records and test plan with synthetic end-to-end flows, reconciliation and failure scenarios; assign owners and unresolved dependencies.

## Success criteria (measurable)

- [ ] Architecture maps every stage, owner, data contract and freshness target.
- [ ] Failure/replay and privacy boundaries are explicit.
- [ ] Design has measurable reconciliation and recovery criteria.

## Guardrails

- Do not provision paid data services or route private data without approval; do not assume exactly-once end-to-end semantics.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://learn.microsoft.com/en-us/azure/architecture/data-guide/big-data/
- https://openlineage.io/docs/
