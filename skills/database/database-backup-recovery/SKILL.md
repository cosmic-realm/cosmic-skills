---
name: database-backup-recovery
description: Plans and verifies engine-specific backups, point-in-time restoration and data integrity recovery. Use when designing or rehearsing database backup and restore procedures. Do not use when coordinating enterprise-wide disaster recovery or live replication failover.
---

# Database Backup and Recovery

## Activation

Activate when designing or rehearsing database backup and restore procedures.

Positive example: "Rehearse PostgreSQL point-in-time recovery in an isolated instance."

Also applicable: "Verify MySQL backup retention and binlog recovery coverage."

## When not to use

- Route "Design regional disaster recovery for all services." to `disaster-recovery-engineering`.
- Route "Promote a replica during a controlled failover rehearsal." to `database-replication-ha`.

## Workflow

1. Identify engine/version, data size, consistency requirements, recovery point/time objectives, backup tool, encryption, retention and restore dependencies.
2. Choose logical or physical backups and log archival as appropriate; verify backup metadata, integrity, retention continuity and protected storage access; record keys and versions without exposing them.
3. Prepare isolated restore destination with distinct identity, capacity and network restrictions; restore to selected point using supported procedure and verify schema, durable invariants and application compatibility.
4. Measure actual restore time and recoverable data point, reconcile synthetic or approved sanitized data, document gaps, runbook and periodic retest.

## Success criteria (measurable)

- [ ] Backup coverage and log continuity support stated recovery objectives or gaps are documented.
- [ ] Isolated restoration proves usable data with integrity checks, not only backup job success.
- [ ] Measured recovery time and point are recorded alongside restore limitations.

## Guardrails

- Never restore over live data, delete backups or expose database dumps without explicit approval; protect encryption keys and recovery artifacts.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://www.postgresql.org/docs/current/backup.html
- https://www.postgresql.org/docs/current/continuous-archiving.html
- https://dev.mysql.com/doc/refman/8.4/en/backup-and-recovery.html
