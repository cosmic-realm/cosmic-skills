---
name: postgresql-schema-design
description: Implements PostgreSQL-specific tables, types, constraints, schemas and indexes from application requirements. Use when creating or reviewing PostgreSQL physical schemas. Do not use when performing online migration or diagnosing existing query plans.
---

# PostgreSQL Schema Design

## Activation

Activate when creating or reviewing PostgreSQL physical schemas.

Positive example: "Design PostgreSQL tables for organizations, documents and versioned metadata."

Also applicable: "Review whether a JSONB field or relational child table is appropriate."

## When not to use

- Route "Apply a PostgreSQL schema change to an existing large table." to `postgresql-migrations`.
- Route "Investigate a slow PostgreSQL query." to `postgresql-query-optimization`.

## Workflow

1. Inspect deployed PostgreSQL version, workload, logical model, data types, ownership and migration conventions; identify required consistency and query patterns.
2. Choose explicit types, primary/foreign/unique/check constraints, nullable behavior and sequence/identity semantics; use JSONB for appropriate flexible attributes rather than unchecked invariants.
3. Choose indexes from query patterns with estimated selectivity, ordering and write cost; review namespaces, extensions, privileges and partitioning needs.
4. Validate DDL in a disposable matching-version database; test duplicate, missing, invalid and related records and inspect query plans for representative access patterns.

## Success criteria (measurable)

- [ ] DDL creates the intended schema on the target version in isolation.
- [ ] Constraints reject invalid synthetic rows and accepted cases succeed.
- [ ] Indexes and flexible fields have workload rationale and documented lifecycle.

## Guardrails

- Never execute production DDL without reviewed scope and migration plan; do not use real customer data in schema tests.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://www.postgresql.org/docs/current/ddl.html
- https://www.postgresql.org/docs/current/datatype.html
- https://www.postgresql.org/docs/current/indexes.html
