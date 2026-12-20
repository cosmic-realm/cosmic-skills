---
name: kubernetes-storage
description: Designs and troubleshoots persistent volume claims, CSI storage, StatefulSet data lifecycle and snapshot recovery. Use when a Kubernetes workload needs durable storage or has volume attach, mount or capacity issues. Do not use when designing application database schema or organization-wide recovery strategy.
---

# Kubernetes Storage

## Activation

Activate when a Kubernetes workload needs durable storage or has volume attach, mount or capacity issues.

Positive example: "Diagnose a Pending PVC after changing a StorageClass."

Also applicable: "Plan a StatefulSet volume expansion and verified snapshot restore."

## When not to use

- Route "Design a relational schema." to `mysql-schema-design`.
- Route "Plan disaster recovery for all services." to `disaster-recovery-engineering`.

## Workflow

1. Identify PVC/PV binding, StorageClass, CSI driver, access modes, reclaim policy, topology and storage provider capabilities; inspect events and volume ownership.
2. Distinguish provisioning, attachment, mount, permissions and capacity faults; review binding mode and workload scheduling constraints.
3. Plan supported expansion or migration with data consistency requirements, snapshots and application quiescence where necessary; document retention and recovery path.
4. Test provisioning, access and restore in an approved isolated namespace; verify application-level data integrity rather than only successful mount.

## Success criteria (measurable)

- [ ] Storage binding and topology match workload needs.
- [ ] Change and retention policy account for snapshot consistency and reclaim behavior.
- [ ] Restore or migration verification records application data checks or explicitly remains pending.

## Guardrails

- Do not delete PVCs, change reclaim policies or perform data migration in production without approval and verified recovery evidence.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://kubernetes.io/docs/concepts/storage/persistent-volumes/
- https://kubernetes.io/docs/concepts/storage/volume-snapshots/
