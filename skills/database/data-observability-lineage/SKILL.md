---
name: data-observability-lineage
description: Maps dataset dependencies and monitors freshness, volume, schema and pipeline run health for impact analysis. Use when adding data lineage instrumentation or diagnosing data pipeline health. Do not use when writing business data validation checks or database dashboards.
---

# Data Observability and Lineage

## Activation

Activate when adding data lineage instrumentation or diagnosing data pipeline health.

Positive example: "Trace downstream datasets affected by a delayed ingestion job."

Also applicable: "Design freshness and volume alerts based on pipeline run and dataset metadata."

## When not to use

- Route "Write a uniqueness and reconciliation quality rule." to `data-quality-engineering`.
- Route "Create PostgreSQL lock and replication dashboards." to `database-observability`.

## Workflow

1. Inventory dataset/job identifiers, owners, schedules, dependencies, metadata source and expected freshness; distinguish observed lineage from inferred relationships.
2. Capture versioned input/output lineage with run IDs and timestamps, monitor freshness, runtime, row volume, schema drift and missing data using agreed baselines.
3. Map upstream failures to downstream impact, define alert ownership and suppression for expected backfills; keep metadata bounded and exclude sensitive sample values.
4. Generate isolated synthetic runs with success, failure and late output, validate lineage edges and alerts; reconcile observed versus declared lineage and document gaps.

## Success criteria (measurable)

- [ ] Critical datasets have source/run ownership and traceable dependency edges.
- [ ] Synthetic failures and late outputs trigger expected signals.
- [ ] Lineage and freshness limitations and unknown edges are explicitly recorded.

## Guardrails

- Do not send sensitive metadata to unapproved destinations or infer complete lineage without evidence; do not silence live data alerts without approval.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://openlineage.io/docs/
- https://docs.open-metadata.org/
