---
name: mysql-schema-design
description: Designs MySQL schemas, constraints, indexes, data types, normalization, and migrations for reliable production workloads. Use when creating or changing relational tables. Do not use when the task is existing query performance tuning or deployment migration execution.
---

# Mysql Schema Design

## Activation
Check the deployed MySQL version, storage engine, SQL mode, and workload.

Positive example: “Design relational tables, keys, constraints, and indexes for a multi-tenant order management domain.”

## When not to use
- Do not activate for tuning an existing slow query plan; use mysql-query-optimization.
- Do not activate for applying a production schema change; use database-migrations.

## Workflow
1. Collect query patterns, cardinalities, write/read ratio, retention, and growth assumptions before designing tables.
2. Choose precise data types. Avoid oversized strings and floating point for money; use an appropriate DECIMAL representation and currency semantics.
3. Define primary keys, foreign keys, unique constraints, check constraints where supported, and NOT NULL rules to encode invariants.
4. Normalize first to protect consistency; denormalize only for measured read or reporting needs with an update strategy.
5. Design indexes from actual query predicates, join columns, ordering, and selectivity. Consider composite-index leftmost-prefix behaviour.
6. Include tenant keys in tenant-owned tables and relevant unique/index definitions. Decide whether IDs are globally unique or tenant-scoped.
7. Plan online/low-lock migration strategy for large tables. Separate expand, backfill, and contract when zero-downtime compatibility matters.
8. Add Flyway/Liquibase migration scripts and verify upgrade from a realistic previous schema.
9. Test with representative data volumes and verify constraints and rollback/roll-forward procedures.

## Success criteria (measurable)
Require evidence for each applicable criterion: code change, test result, measurement, or documented decision.
- [ ] Engine/version and charset/collation are explicit.
- [ ] Keys and constraints reflect business rules.
- [ ] Indexes serve measured queries and have acceptable write cost.
- [ ] Tenant-owned tables have tenant ownership model documented.
- [ ] Migrations are repeatable, ordered, and tested from previous version.

## Guardrails
Do not add indexes to every column. Do not use application-only validation for invariants that belong in database constraints. Do not run destructive DDL on large production tables without evaluating lock and rollback behaviour.

## Context budget
- Load on activation match; do not preload siblings.
- Read relevant files, tests, configuration and version-specific references; bound logs/excerpts and summarize evidence.
- Keep body under 1,200 estimated tokens (~600 words); defer deep examples to resources opened only when needed.

## References
- https://dev.mysql.com/doc/refman/8.4/en/
- https://dev.mysql.com/doc/refman/8.4/en/optimization-indexes.html
