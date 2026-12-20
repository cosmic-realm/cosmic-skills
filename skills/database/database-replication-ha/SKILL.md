---
name: database-replication-ha
description: Designs and verifies database replication topology, consistency, failover and recovery of replica health. Use when configuring primary-replica databases or diagnosing replication lag. Do not use when planning whole-system disaster recovery or database backup restores.
---

# Database Replication and High Availability

## Activation

Activate when configuring primary-replica databases or diagnosing replication lag.

Positive example: "Plan PostgreSQL streaming replication and controlled failover."

Also applicable: "Diagnose MySQL replica lag and read-after-write consistency risk."

## When not to use

- Route "Perform a point-in-time database recovery rehearsal." to `database-backup-recovery`.
- Route "Design multi-service regional disaster recovery." to `disaster-recovery-engineering`.

## Workflow

1. Identify engine/version, topology, replication mode, commit guarantees, write/read endpoints, failover automation and recovery objectives; inspect read-only lag and health.
2. Choose synchronous/asynchronous tradeoffs, topology and replica read policy; design fencing and single-writer protection, failover criteria, client rerouting and failback.
3. Model lag, log retention, replication interruption and failover data-loss windows; plan replica rebuild without risking the source, and define monitoring and rollback limits.
4. Rehearse controlled failure with synthetic writes in isolation, measure failover time, data consistency and observed loss, verify routing and document unmet objectives.

## Success criteria (measurable)

- [ ] Topology and commit/read guarantees specify expected failure behavior.
- [ ] Rehearsal demonstrates writer fencing and client recovery or is marked pending.
- [ ] Lag and recovery measurements include replication loss assumptions.

## Guardrails

- Never trigger production failover, promote replicas or reset replication without approval; replication is not a substitute for verified backups.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://www.postgresql.org/docs/current/high-availability.html
- https://dev.mysql.com/doc/refman/8.4/en/replication.html
