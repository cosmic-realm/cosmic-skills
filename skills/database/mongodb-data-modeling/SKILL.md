---
name: mongodb-data-modeling
description: Designs MongoDB document schemas, aggregate boundaries, validation and access-pattern-driven indexes. Use when creating or changing MongoDB collection structures. Do not use when diagnosing existing MongoDB query performance or choosing relational schemas.
---

# MongoDB Data Modeling

## Activation

Activate when creating or changing MongoDB collection structures.

Positive example: "Model document revisions with bounded embedded metadata and referenced large history."

Also applicable: "Design collection validation rules for a multi-tenant catalog."

## When not to use

- Route "Investigate a slow MongoDB aggregation query." to `mongodb-query-optimization`.
- Route "Design normalized relational tables." to `relational-data-modeling`.

## Workflow

1. Inventory access patterns, update frequency, cardinality, document growth, ownership, retention and MongoDB version; identify aggregate consistency needs.
2. Choose embedding versus referencing based on read/write locality, document size and lifecycle; bound arrays and duplicated data and document authoritative source.
3. Specify validation, unique/compound indexes, tenant key and atomic update boundaries; use multi-document transactions only when justified, and plan compatible schema evolution.
4. Test synthetic common reads/writes, invalid documents, growth boundaries and duplicate constraints on disposable matching-version data.

## Success criteria (measurable)

- [ ] Document boundaries and expected size/growth are justified.
- [ ] Validation and index constraints enforce synthetic invariants.
- [ ] Common access patterns and update consistency have test evidence.

## Guardrails

- Never modify live collections or use customer documents for validation; review migration and backup implications before changes.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://www.mongodb.com/docs/manual/data-modeling/
- https://www.mongodb.com/docs/manual/core/schema-validation/
