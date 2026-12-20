---
name: disaster-recovery-engineering
description: Plans and verifies backups, restore, failover and failback against business RTO and RPO objectives. Use when designing or rehearsing recovery from data loss or regional failure. Do not use when mitigating an active incident or injecting faults for a resilience hypothesis.
---

# Disaster Recovery Engineering

## Activation

Activate when designing or rehearsing recovery from data loss or regional failure.

Positive example: "Design and rehearse database and object-store recovery for a tenant-aware SaaS system."

Also applicable: "Compare backup-and-restore with warm standby against agreed recovery targets."

## When not to use

- Route "Coordinate immediate outage containment." to `sre-incident-response`.
- Route "Inject a controlled dependency fault to test resilience." to `chaos-engineering`.

## Workflow

1. Inventory critical services, data, dependencies, backup ownership, integrity and restore access; agree workload-specific RTO/RPO and threat scenarios.
2. Compare recovery patterns, regions/accounts, encryption, immutable backup and replication risks; record data consistency, dependency order and failover/failback decision points.
3. Prepare isolated restore rehearsal with representative backup, timestamps, access controls and application-level data checks; measure observed recovery time and recoverable data point.
4. Compare observed values against objectives, document gaps, recovery runbook and owners, schedule recurring drills and review after material changes.

## Success criteria (measurable)

- [ ] RTO and RPO are explicit per workload and backup policy maps to them.
- [ ] Restore evidence includes actual recovered data checks and measured elapsed time/data age.
- [ ] Failover/failback sequence, authorization and unrehearsed gaps are recorded.

## Guardrails

- Never restore over live data, initiate failover or delete backups without approval; backup existence alone does not establish recoverability.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13.html
- https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/disaster-recovery-dr-objectives.html
