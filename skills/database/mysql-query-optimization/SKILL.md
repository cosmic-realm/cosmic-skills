---
name: mysql-query-optimization
description: Diagnoses and tunes MySQL queries using EXPLAIN, indexes, execution plans, cardinality, and workload measurement. Use when queries are slow or database load is high. Do not use when the task is new relational schema design or migration scripting.
---

# Mysql Query Optimization

## Activation
Require a reproducible query and representative data before changing indexes.

Positive example: “The MySQL query is slow; inspect EXPLAIN ANALYZE, index selectivity, and measured workload before changing it.”

## When not to use
- Do not activate for designing table relationships and constraints from scratch; use mysql-schema-design.
- Do not activate for writing a Flyway migration; use database-migrations.

## Workflow
1. Capture the exact SQL, bind values, MySQL version, schema, indexes, row counts, and execution latency distribution.
2. Run `EXPLAIN` and, where supported and safe, `EXPLAIN ANALYZE` on representative data. Understand estimated versus actual rows.
3. Look for full scans, poor join order, temporary tables, filesorts, non-sargable predicates, and large row estimates.
4. Check index column order against equality/range predicates and sort requirements; account for the leftmost-prefix rule.
5. Reduce rows and columns early. Avoid `SELECT *` when large payloads or unnecessary columns are involved.
6. Avoid functions or implicit casts on indexed columns where they prevent index use; verify with plans rather than assuming.
7. Check N+1 access patterns, connection pool saturation, lock waits, and transaction duration as well as SQL shape.
8. Compare before/after p50, p95, p99, rows examined, CPU, and write overhead.
9. Remove redundant indexes only after checking production queries and constraint dependencies.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Query plan captured before and after.
- [ ] Test uses production-like cardinality.
- [ ] Index adds measurable benefit without disproportionate write cost.
- [ ] No correctness regression under NULLs, collations, and time zones.
- [ ] Performance changes are benchmarked over repeated runs.

## Guardrails
Do not force indexes as a first response. Do not benchmark on empty tables. Do not optimize one query while regressing a more important workload. Avoid relying on one execution timing.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://dev.mysql.com/doc/refman/8.4/en/execution-plan-information.html
- https://dev.mysql.com/doc/refman/8.4/en/using-explain.html
- https://dev.mysql.com/doc/refman/8.4/en/optimization-indexes.html
