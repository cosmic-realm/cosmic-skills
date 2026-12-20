---
name: database-migrations
description: Creates safe, versioned MySQL schema migrations with Flyway or Liquibase, rollback planning, expand-contract deployment, and data backfills. Use when changing schemas or deploying database changes. Do not use when the task is initial schema modelling or SQL execution-plan tuning.
---

# Database Migrations

## Activation
Treat production schema changes as deployable software with compatibility and recovery plans.

Positive example: “Add a zero-downtime Flyway migration that backfills a new MySQL column using expand-contract.”

## When not to use
- Do not activate for designing a new schema before migration strategy; use mysql-schema-design.
- Do not activate for diagnosing a slow SELECT execution plan; use mysql-query-optimization.

## Workflow
1. Inspect the current schema version, migration tool, deployment order, database size, MySQL version and replication topology.
2. Prefer forward-only, additive migrations for continuous delivery. Plan expand-contract for column renames, type changes, and table restructures.
3. Keep migrations deterministic, ordered, reviewed and immutable after release. Never edit a migration already applied in an environment; add a new one.
4. Split large backfills into bounded batches with checkpoints, throttling, progress metrics and restart safety.
5. Avoid long table locks and destructive DDL during peak traffic. Validate lock behaviour on the exact MySQL version and realistic table size.
6. Keep old and new application versions compatible during rolling deployment. Deploy schema additions before code that depends on them; remove old schema only after all old code is gone.
7. Back up and test restore before high-risk changes. Define rollback or roll-forward strategy; schema rollback is not always safe.
8. Test migration from empty database and from latest production-like prior version.
9. Verify migration checksum, data counts, constraints, indexes and application health after rollout.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Migration order and compatibility are documented.
- [ ] Released migrations are immutable.
- [ ] Backfills are batched and idempotent.
- [ ] DDL lock impact is assessed.
- [ ] Restore/rollback or roll-forward plan exists.
- [ ] CI tests clean install and upgrade path.

## Guardrails
Do not use ORM auto-update in production. Do not combine risky DDL, massive backfill and application rollout in one opaque step. Do not assume every MySQL DDL operation is instant or rollbackable.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://documentation.red-gate.com/flyway
- https://docs.liquibase.com/
- https://dev.mysql.com/doc/refman/8.4/en/innodb-online-ddl.html
