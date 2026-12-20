---
name: postgresql-migrations
description: Plans and verifies versioned PostgreSQL schema evolution with compatibility, lock and backfill controls. Use when changing a live or existing PostgreSQL schema safely. Do not use when designing greenfield tables or migrating between database engines.
---

# PostgreSQL Migrations

## Activation

Activate when changing a live or existing PostgreSQL schema safely.

Positive example: "Add a required column to a large PostgreSQL table without breaking older application versions."

Also applicable: "Plan a concurrent index creation and bounded backfill."

## When not to use

- Route "Design a new PostgreSQL database from scratch." to `postgresql-schema-design`.
- Route "Migrate an existing MySQL database to PostgreSQL." to `database-engine-migration`.

## Workflow

1. Identify exact PostgreSQL version, objects, table sizes, dependencies, lock behavior, application compatibility and migration runner capabilities.
2. Design expand-contract steps, additive schema and dual-compatible code, bounded resumable backfills, validation and final constraint enforcement; review operations requiring separate transactions such as concurrent index creation.
3. Set reviewed lock/statement timeouts, monitor progress and replication lag, and define pause/abort criteria and forward recovery; rehearse on realistic disposable data and check rollback limitations.
4. Verify old/new app compatibility, data counts and invariants, migration history and observed locks; obtain authorization before execution, and defer removal until dependencies are gone.

## Success criteria (measurable)

- [ ] Rehearsal records lock/timeout behavior and compatibility across versions.
- [ ] Backfill is restartable and reconciliation confirms expected results.
- [ ] Each destructive contract step has recovery evidence and explicit authorization or remains pending.

## Guardrails

- Never apply production DDL, kill blockers or drop columns without explicit approval; do not claim rollback is possible for irreversible data changes.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://www.postgresql.org/docs/current/sql-altertable.html
- https://www.postgresql.org/docs/current/sql-createindex.html
- https://www.postgresql.org/docs/current/explicit-locking.html
