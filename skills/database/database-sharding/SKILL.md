---
name: database-sharding
description: Designs independent shard placement, routing, rebalancing and cross-shard consistency tradeoffs. Use when horizontally distributing database data across shards. Do not use when partitioning tables within one database or simply configuring replicas.
---

# Database Sharding

## Activation

Activate when horizontally distributing database data across shards.

Positive example: "Design tenant-based shard placement for high-volume SaaS accounts."

Also applicable: "Plan rebalancing after hot shards develop."

## When not to use

- Route "Partition a PostgreSQL table by month." to `database-partitioning`.
- Route "Configure replica streaming and failover." to `database-replication-ha`.

## Workflow

1. Estimate data growth, access patterns, peak skew, tenant locality, cross-shard queries and operational limits; establish whether sharding is necessary.
2. Compare range/hash/directory routing and shard key cardinality; model hot keys, global uniqueness, cross-shard transactions and query fan-out; choose placement and routing authority.
3. Design shard move with versioned routing, bounded backfill/catch-up, reconciliation, write cutover and fencing; plan failure isolation and per-shard backup/recovery.
4. Test synthetic hot tenants and moved keys in isolation, verify routing consistency and recovery; measure fan-out, skew and rebalancing impact.

## Success criteria (measurable)

- [ ] Shard key and routing plan quantify skew and access-pattern impact.
- [ ] Synthetic placement/rebalancing tests preserve ownership and record consistency.
- [ ] Cross-shard operations and recovery limitations are explicit.

## Guardrails

- Never reshard production or move tenant data without approval, backup and recovery plan; do not promise transparent cross-shard atomicity.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://www.mongodb.com/docs/manual/sharding/
- https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding
