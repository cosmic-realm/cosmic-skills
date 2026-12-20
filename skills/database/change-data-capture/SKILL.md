---
name: change-data-capture
description: Configures database log-based change capture with snapshot consistency, offsets, deletes and sink replay semantics. Use when building or diagnosing CDC connectors such as Debezium. Do not use when designing application event contracts or performing a one-time database migration.
---

# Change Data Capture

## Activation

Activate when building or diagnosing CDC connectors such as Debezium.

Positive example: "Configure a PostgreSQL CDC pipeline for an analytics sink."

Also applicable: "Recover a connector after an interruption without silently losing changes."

## When not to use

- Route "Design backend outbox and consumer business events." to `event-driven-backend`.
- Route "Migrate a MySQL application to PostgreSQL." to `database-engine-migration`.

## Workflow

1. Identify engine/version, supported log capture, connector version, permissions, source tables, keys, snapshot mode, log retention and sink requirements.
2. Design consistent snapshot-to-stream handoff, offset persistence, transaction/event ordering limits, delete/tombstone handling and schema changes; restrict captured fields and tables.
3. Plan idempotent sink updates, duplicate handling, replay/backfill and recovery from missing logs; monitor lag, offsets and source log growth.
4. Exercise synthetic insert/update/delete, restart and schema change on isolated source and sink; reconcile final state and record duplicate/loss behavior.

## Success criteria (measurable)

- [ ] Snapshot and offset boundaries are documented and retained safely.
- [ ] Synthetic restart and delete tests reconcile expected sink state.
- [ ] Log retention and lag monitoring include explicit recovery limits.

## Guardrails

- Never create/drop live replication slots or capture sensitive tables without authorization; a connector delivery does not establish end-to-end exactly once.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://debezium.io/documentation/reference/stable/connectors/postgresql.html
- https://debezium.io/documentation/reference/stable/connectors/mysql.html
