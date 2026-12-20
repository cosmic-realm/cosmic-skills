---
name: advanced-sql-engineering
description: Authors correct complex SQL using joins, CTEs, window functions, aggregates and deterministic pagination. Use when implementing analytical or operational SQL expressions. Do not use when tuning a measured engine-specific query bottleneck.
---

# Advanced SQL Engineering

## Activation

Activate when implementing analytical or operational SQL expressions.

Positive example: "Write a query for the latest status per order with deterministic tie-breaking."

Also applicable: "Calculate cohort totals without double-counting joined line items."

## When not to use

- Route "Diagnose PostgreSQL execution-plan cardinality errors." to `postgresql-query-optimization`.
- Route "Design a warehouse fact table grain." to `dimensional-data-modeling`.

## Workflow

1. Identify dialect, input relations, intended result grain, filters, null rules, duplicate behavior and ordering requirements.
2. Choose explicit joins and aggregation at the right grain; use window functions or CTEs where they clarify meaning, and specify deterministic tie-breakers and window frames when relevant.
3. Use parameterized predicates, explicit columns and stable keyset pagination where appropriate; verify dialect support and do not assume equivalent optimizer behavior.
4. Test known fixtures with nulls, duplicates, ties, empty relations and boundary dates; compare expected results and inspect estimated plans for unintended large work.

## Success criteria (measurable)

- [ ] Each output row has documented grain and deterministic ordering where needed.
- [ ] Fixture results match expected values including edge cases.
- [ ] SQL uses supported dialect and parameterized input boundaries.

## Guardrails

- Do not execute expensive unbounded SQL or mutating queries on production without approval; avoid exposing sensitive result rows.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://www.postgresql.org/docs/current/tutorial-window.html
- https://www.postgresql.org/docs/current/queries-with.html
- https://dev.mysql.com/doc/refman/8.4/en/window-functions.html
