---
name: database-engine-migration
description: Plans cross-engine data and application compatibility migrations with reconciliation and controlled cutover. Use when moving a database workload to a different engine or managed platform with data migration. Do not use when performing ordinary PostgreSQL schema evolution.
---

# Database Engine Migration

## Activation

Activate when moving a database workload to a different engine or managed platform with data migration.

Positive example: "Migrate a MySQL application schema and data to PostgreSQL with reconciliation."

Also applicable: "Plan a staged database platform migration and reversible cutover."

## When not to use

- Route "Add a column in an existing PostgreSQL schema." to `postgresql-migrations`.
- Route "Configure ongoing CDC for an analytics sink." to `change-data-capture`.

## Workflow

1. Inventory source/target versions, schema, types, collation, timezone, identity behavior, SQL/driver compatibility, constraints and recovery objectives; assess data ownership.
2. Map conversion and application differences, choose initial snapshot plus incremental catch-up if needed, handle key sequences, precision and deletes, and define consistency boundary.
3. Rehearse using synthetic or approved sanitized data; reconcile row counts, key ranges, aggregates, nulls, constraints and representative app queries; track mismatches and rejected rows.
4. Design approved write freeze or cutover/fencing, final reconciliation, client routing and rollback/forward recovery; confirm target capacity and post-cutover monitoring.

## Success criteria (measurable)

- [ ] Mapping identifies semantic and compatibility differences with remediation owner.
- [ ] Rehearsal produces reconciliation evidence and explicit mismatches.
- [ ] Cutover plan includes write consistency, stop criteria and recovery assumptions.

## Guardrails

- Never copy customer data to unapproved systems, change live routing or delete the source without explicit approval and verified recovery.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.CustomizingTasks.TaskSettings.DataValidation.html
- https://www.postgresql.org/docs/current/datatype.html
