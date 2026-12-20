---
name: dimensional-data-modeling
description: Designs analytical facts, dimensions, grains and history semantics for consistent business analysis. Use when creating star schemas or conformed analytical dimensions. Do not use when designing transactional tables or defining semantic metrics on existing models.
---

# Dimensional Data Modeling

## Activation

Activate when creating star schemas or conformed analytical dimensions.

Positive example: "Design order-line facts and customer dimensions for a SaaS analytics mart."

Also applicable: "Model historically correct customer segment changes using slowly changing dimensions."

## When not to use

- Route "Normalize transactional customer and order tables." to `relational-data-modeling`.
- Route "Define governed revenue metrics over existing fact tables." to `analytics-semantic-modeling`.

## Workflow

1. Identify business process, measurement grain, dimensions, event time and consumers; declare additive, semi-additive and non-additive measures.
2. Choose fact type and dimension keys, handle unknown members, conformed dimensions, slowly changing attributes and late-arriving facts; document snapshot semantics.
3. Design relationships that prevent double counting, distinguish event-time from processing-time context and define reconciliation with authoritative transactions.
4. Test synthetic facts/dimensions including duplicates, missing and historical changes; verify aggregation at declared grain and expected history joins.

## Success criteria (measurable)

- [ ] Every fact has explicit grain and measures/keys definition.
- [ ] Synthetic tests preserve totals and correct historical dimension selection.
- [ ] Dimension change and unknown-member handling are documented.

## Guardrails

- Do not use real customer rows for examples; do not infer business metric definitions without stakeholder review.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://learn.microsoft.com/en-us/power-bi/guidance/star-schema
- https://docs.getdbt.com/docs/build/snapshots
