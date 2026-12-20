---
name: database-integrity-testing
description: Verifies persisted invariants, constraints, transaction outcomes, migration data integrity and reconciliation using realistic databases. Use when validating durable data correctness and negative persistence scenarios. Do not use when designing database schemas or configuring Java test harness infrastructure.
---

# Database Integrity Testing

## Activation

Activate when validating durable data correctness and negative persistence scenarios.

Positive example: "Verify duplicate order rejection, rollback and ledger reconciliation after concurrent store transactions."

Also applicable: "Check that migration from the previous released schema preserves tenant records and required constraints."

## When not to use

- Route "Design indexes, keys and relational schema for a new module." to `mysql-schema-design`.
- Route "Configure the Java integration test harness and database containers." to `testing-testcontainers`.

## Workflow

1. Identify data invariants, constraints, transaction isolation expectations, migration path and production database major version; choose isolated synthetic data.
2. Prepare data covering unique keys, references, nullability, money or quantity invariants and relevant tenant ownership; exercise writes through supported application paths.
3. Verify expected committed and rolled-back states independently using read queries; test concurrent or duplicate actions with reproducible coordination where applicable.
4. For migration checks, start from representative previous-version fixtures, compare counts and invariants, and verify forward or recovery strategy in a disposable environment.
5. Capture query results, transaction outcomes and cleanup evidence; route design or harness defects to the relevant specialist.

## Success criteria (measurable)

- [ ] Constraint violations and rollback paths leave durable state consistent with expected invariants.
- [ ] Relevant concurrent or duplicate operations are verified with reproducible evidence.
- [ ] Migration or reconciliation checks compare expected and actual records and record discrepancies separately.

## Guardrails

- Do not run destructive SQL on production, rely on an in-memory database for dialect-specific semantics or expose real customer data.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://www.postgresql.org/docs/current/ddl-constraints.html
- https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-model.html
- https://java.testcontainers.org/
