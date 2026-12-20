---
name: kubernetes-cluster-lifecycle
description: Plans Kubernetes control-plane and node-pool maintenance, version upgrades and recovery with provider constraints. Use when creating or upgrading a cluster or maintaining nodes and shared add-ons. Do not use when deploying a single workload or tuning its autoscaling.
---

# Kubernetes Cluster Lifecycle

## Activation

Activate when creating or upgrading a cluster or maintaining nodes and shared add-ons.

Positive example: "Plan an EKS cluster upgrade including add-on compatibility and node rotation."

Also applicable: "Prepare a maintenance plan for a self-managed cluster with tested etcd recovery."

## When not to use

- Route "Deploy one Java API to an existing cluster." to `kubernetes-operations`.
- Route "Tune a workload HPA." to `kubernetes-scaling-scheduling`.

## Workflow

1. Record provider, control-plane and kubelet versions, add-ons, API deprecations, maintenance windows, cluster ownership and vendor upgrade constraints.
2. Review version skew and release notes, inventory deprecated APIs and admission webhooks, check node capacity and disruption budgets; determine backup responsibility for managed versus self-managed components.
3. Design staged control-plane and node-pool sequence with health gates, tested recovery, spare capacity, workload drain strategy and explicit rollback limits.
4. Validate on comparable nonproduction cluster where authorized; verify nodes, API availability, DNS, storage, networking and representative workloads at each gate.

## Success criteria (measurable)

- [ ] Version compatibility matrix and deprecated API scan are recorded.
- [ ] Each maintenance stage has stop conditions, recovery ownership and workload health checks.
- [ ] Rehearsal evidence or missing rehearsal is explicit before production approval.

## Guardrails

- Never upgrade, drain or restore a cluster without target confirmation and approval; control-plane downgrades may be unsupported.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://kubernetes.io/releases/version-skew-policy/
- https://kubernetes.io/docs/tasks/administer-cluster/cluster-upgrade/
