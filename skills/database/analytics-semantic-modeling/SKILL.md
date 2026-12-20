---
name: analytics-semantic-modeling
description: Defines reusable business metrics, entity relationships and aggregation semantics for governed reporting. Use when building a shared semantic layer or standardizing analytical metric definitions. Do not use when designing physical fact tables or implementing general frontend dashboards.
---

# Analytics Semantic Modeling

## Activation

Activate when building a shared semantic layer or standardizing analytical metric definitions.

Positive example: "Define consistent recurring revenue and active customer metrics across reports."

Also applicable: "Review join paths and aggregation rules to prevent double counting in BI."

## When not to use

- Route "Create dimensional fact and dimension tables." to `dimensional-data-modeling`.
- Route "Build a React reporting table component." to `enterprise-data-tables`.

## Workflow

1. Collect metric stakeholder definitions, grain, time dimension, units, filters, allowed dimensions and source of truth; identify disputed or ambiguous definitions.
2. Define semantic entities, relationships, measures, aggregation behavior and metric formulas with versioned identifiers; model ratio denominator and time aggregation explicitly.
3. Validate join cardinality, filter propagation, non-additive calculations, historical and timezone semantics; implement in existing semantic tool with scoped access and documentation.
4. Use synthetic known-answer datasets, test slices, totals and edge cases, reconcile with authoritative reports and record approved definition changes.

## Success criteria (measurable)

- [ ] Each metric has versioned definition, owner, grain and aggregation rules.
- [ ] Synthetic slice and total tests detect fan-out and denominator errors.
- [ ] Definitions reconcile with agreed source evidence or discrepancies are recorded.

## Guardrails

- Never invent business definitions or expose restricted metrics; do not claim regulatory or financial reporting correctness without responsible review.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://docs.getdbt.com/docs/use-dbt-semantic-layer/sl-architecture
- https://learn.microsoft.com/en-us/power-bi/guidance/star-schema
