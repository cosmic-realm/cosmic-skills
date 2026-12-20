---
name: relational-data-modeling
description: Designs vendor-neutral logical relational models, entity relationships and enforceable data invariants. Use when turning domain requirements into a logical relational schema. Do not use when choosing engine-specific types or optimizing existing queries.
---

# Relational Data Modeling

## Activation

Activate when turning domain requirements into a logical relational schema.

Positive example: "Model customers, subscriptions and invoices with explicit cardinality and constraints."

Also applicable: "Normalize a CRM model and justify any deliberate denormalization."

## When not to use

- Route "Choose PostgreSQL-specific JSONB and index definitions." to `postgresql-schema-design`.
- Route "Tune a slow MySQL execution plan." to `mysql-query-optimization`.

## Workflow

1. Identify entities, lifecycle, ownership, candidate keys, access patterns and invariant definitions with domain owners.
2. Draw relationships and optionality; normalize to avoid update anomalies, model many-to-many relations explicitly, choose stable identifiers and clarify uniqueness and null semantics.
3. Map invariants to primary/foreign/unique/check constraints and transactions; document denormalized values, their authoritative source and reconciliation.
4. Validate representative insert/update/delete and invalid-state scenarios using synthetic data; hand off logical model to engine-specific implementation.

## Success criteria (measurable)

- [ ] ER diagram identifies keys, cardinalities and optionality.
- [ ] Each invariant has a constraint or explicit application enforcement owner.
- [ ] Synthetic examples cover expected and prohibited relationships and lifecycle transitions.

## Guardrails

- Do not migrate or delete real data during design; avoid inferring tenant ownership from arbitrary identifiers.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://www.postgresql.org/docs/current/ddl-constraints.html
- https://learn.microsoft.com/en-us/office/troubleshoot/access/database-normalization-description
