---
name: database-partitioning
description: Designs table-level partition schemes, pruning and bounded partition lifecycle for relational workloads. Use when partitioning a large table or managing partition retention. Do not use when distributing records among independent database shards.
---

# Database Partitioning

## Activation

Activate when partitioning a large table or managing partition retention.

Positive example: "Design monthly partitions for a time-series audit table."

Also applicable: "Diagnose why a filtered query scans unrelated partitions."

## When not to use

- Route "Split tenant data among independent database servers." to `database-sharding`.
- Route "Choose a logical domain schema." to `relational-data-modeling`.

## Workflow

1. Inspect engine/version, table volume/growth, filters, retention, distribution skew, unique constraints and maintenance impact.
2. Choose range/list/hash layout based on pruning and retention behavior; verify engine-specific key and uniqueness requirements, default partition handling and index strategy.
3. Plan compatible conversion, partition creation/attachment, archival and expiry with lock limits, backups and explicit ownership; handle late records and missing partitions.
4. Rehearse in disposable representative data, compare pruning/plans, insert routing, uniqueness, maintenance cost and retention recovery criteria.

## Success criteria (measurable)

- [ ] Partition key and layout match observed access and retention patterns.
- [ ] Representative queries demonstrate expected partition pruning and insert routing.
- [ ] Lifecycle operations have lock/recovery plan and test results or documented gaps.

## Guardrails

- Never drop/detach live partitions or enforce retention deletion without approval and verified data policy; partitioning does not inherently imply sharding.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://www.postgresql.org/docs/current/ddl-partitioning.html
- https://dev.mysql.com/doc/refman/8.4/en/partitioning.html
