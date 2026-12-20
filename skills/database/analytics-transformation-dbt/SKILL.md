---
name: analytics-transformation-dbt
description: Develops tested dbt staging, intermediate and mart models with incremental and snapshot semantics. Use when building or optimizing transformations in a dbt project. Do not use when designing a whole ingestion pipeline or dashboard semantic layer.
---

# Analytics Transformation with dbt

## Activation

Activate when building or optimizing transformations in a dbt project.

Positive example: "Implement a dbt incremental order model with stable unique keys."

Also applicable: "Review model dependencies and tests before changing a reporting mart."

## When not to use

- Route "Design the end-to-end source ingestion architecture." to `data-pipeline-architecture`.
- Route "Define governed business revenue metrics." to `analytics-semantic-modeling`.

## Workflow

1. Inspect dbt version/adapter, source definitions, model DAG, target grain and materialization conventions; identify business rules and expected late corrections.
2. Create clear staging/intermediate/mart layers using ref/source dependencies; choose views/tables/incremental models and stable unique keys, incremental predicates and handling of late updates/deletes.
3. Add schema/data tests, documentation and snapshots where history is required; use isolated target schema, reviewed selectors and controlled full refresh policy.
4. Compare synthetic initial build, incremental rerun, late update and full rebuild outcomes; inspect compiled SQL, test reports, lineage and cost assumptions.

## Success criteria (measurable)

- [ ] Models have grain, dependencies, documentation and appropriate tests.
- [ ] Incremental and full-build fixture outcomes reconcile for expected changes.
- [ ] Failing data tests and skipped/unrun models are reported explicitly.

## Guardrails

- Never run full refresh or overwrite production marts without approval; do not expose sensitive source data in test artifacts.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://docs.getdbt.com/docs/build/incremental-models-overview
- https://docs.getdbt.com/docs/build/data-tests
- https://docs.getdbt.com/docs/build/snapshots
