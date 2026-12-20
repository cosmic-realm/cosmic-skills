---
name: data-orchestration
description: Defines dependency-aware data workflow scheduling, retries, interval semantics and controlled backfills. Use when implementing Airflow, Dagster or Prefect data orchestration. Do not use when designing data transformation logic or general application cron jobs.
---

# Data Orchestration

## Activation

Activate when implementing Airflow, Dagster or Prefect data orchestration.

Positive example: "Create an Airflow DAG with date-partitioned dependencies and safe backfills."

Also applicable: "Prevent overlapping scheduled runs from overwriting shared datasets."

## When not to use

- Route "Implement incremental batch transformation logic." to `batch-etl-elt`.
- Route "Schedule a simple Spring background job." to `background-jobs-scheduling`.

## Workflow

1. Identify orchestrator/version, datasets, task dependencies, logical intervals, schedule/timezone, resource pools and ownership.
2. Design explicit DAG boundaries, deterministic interval inputs, retries with idempotent operations, timeout, concurrency limits and dependency conditions; avoid using wall-clock now as a backfill key.
3. Configure safe catch-up, rerun and backfill scopes, data readiness gates, failure notifications and scoped credentials; separate orchestration state from durable dataset state.
4. Test synthetic dependency failure, retry, overlapping intervals and selected historical runs; confirm target reconciliation and clear blocked/failed reporting.

## Success criteria (measurable)

- [ ] DAG dependencies and interval semantics are deterministic and documented.
- [ ] Reruns/backfills use bounded scope and do not duplicate or overwrite unrelated intervals.
- [ ] Failure and retry tests demonstrate observable state and escalation.

## Guardrails

- Never trigger unbounded production backfills or clear workflow state without approval; do not log connection secrets.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html
- https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/backfill.html
- https://docs.dagster.io/
