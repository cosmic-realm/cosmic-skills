---
name: redis-cluster-operations
description: Plans Redis topology, replication, failover, slot placement, persistence and safe cluster changes. Use when operating Redis Cluster or Sentinel deployments. Do not use when designing application cache keys and TTLs.
---

# Redis Cluster Operations

## Activation

Activate when operating Redis Cluster or Sentinel deployments.

Positive example: "Plan a Redis Cluster reshard while monitoring client routing and lag."

Also applicable: "Investigate Sentinel failover readiness and persistence expectations."

## When not to use

- Route "Design cache-aside keys and TTL policy for a Spring service." to `redis-engineering`.
- Route "Design generic database replication architecture." to `database-replication-ha`.

## Workflow

1. Identify standalone/Sentinel/Cluster mode, version, clients, node topology, slots, memory and persistence policy; inspect read-only cluster and replication state.
2. Evaluate async replication loss window, failover quorum, slot distribution, multi-key compatibility and client redirect handling; compare persistence settings with workload durability requirements.
3. Plan bounded topology changes, capacity headroom and migration steps; define abort/rollback, backup and failover rehearsal in disposable cluster.
4. Verify key/slot distribution, representative client operations, recovery and observed data loss or lag under approved synthetic failover; document limits.

## Success criteria (measurable)

- [ ] Topology and failover assumptions are explicit including durability limits.
- [ ] Synthetic cluster tests verify routing and allowed multi-key behavior.
- [ ] Reshard/failover plan includes metrics, stop conditions and recovery evidence.

## Guardrails

- Never flush databases, force failover or migrate production slots without explicit approval; do not claim asynchronous replicas guarantee durability.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://redis.io/docs/latest/operate/oss_and_stack/management/scaling/
- https://redis.io/docs/latest/operate/oss_and_stack/management/sentinel/
- https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/
