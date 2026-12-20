---
name: kubernetes-scaling-scheduling
description: Diagnoses and configures Kubernetes resource sizing, autoscaling, placement and disruption constraints. Use when workloads are pending, evicted, underprovisioned or need autoscaling. Do not use when forecasting overall service demand or debugging network routing.
---

# Kubernetes Scaling and Scheduling

## Activation

Activate when workloads are pending, evicted, underprovisioned or need autoscaling.

Positive example: "Investigate pods pending after a node pool scales down."

Also applicable: "Tune HPA targets and resource requests for a latency-sensitive API."

## When not to use

- Route "Forecast seasonal service demand across systems." to `sre-capacity-planning`.
- Route "Debug a pod-to-service DNS failure." to `kubernetes-networking`.

## Workflow

1. Inspect pod events, resource requests/limits, node allocatable capacity, quotas, topology requirements and scheduler constraints in the intended cluster.
2. Compare time-series demand, queueing, latency, throttling and OOM events; identify whether horizontal replicas, vertical sizing or node capacity addresses the bottleneck.
3. Design HPA/VPA and node scaling interactions, metric readiness, stabilization, min/max bounds, disruption budgets and placement; check version and controller support.
4. Validate manifest and simulate/load-test within a sandbox; observe scheduling, scale-up/down, availability and cost; record rollback or retuning plan.

## Success criteria (measurable)

- [ ] Pending or eviction cause is supported by event and capacity evidence.
- [ ] Scaling configuration includes bounds, metric behavior and disruption constraints.
- [ ] Representative authorized scaling test records latency and scheduling results or is marked pending.

## Guardrails

- Do not drain nodes, force evictions, remove disruption protection or generate production traffic without approval.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://kubernetes.io/docs/concepts/workloads/autoscaling/
- https://kubernetes.io/docs/concepts/scheduling-eviction/
- https://kubernetes.io/docs/concepts/workloads/pods/disruptions/
