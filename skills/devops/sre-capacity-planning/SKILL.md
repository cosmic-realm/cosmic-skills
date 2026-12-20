---
name: sre-capacity-planning
description: Estimates service capacity, demand growth, saturation and headroom against reliability objectives. Use when planning production resource capacity or forecasting demand and bottlenecks. Do not use when running a load test or configuring a Kubernetes HPA.
---

# SRE Capacity Planning

## Activation

Activate when planning production resource capacity or forecasting demand and bottlenecks.

Positive example: "Forecast resource headroom for a SaaS seasonal traffic spike."

Also applicable: "Estimate database and worker capacity from observed throughput and queue latency."

## When not to use

- Route "Execute a k6 stress test." to `performance-load-testing`.
- Route "Configure an HPA for an existing workload." to `kubernetes-scaling-scheduling`.

## Workflow

1. Collect representative traffic, peak distributions, service latency, saturation, dependencies and observed throughput ceilings; document gaps and growth uncertainty.
2. Model demand scenarios, concurrency and resource utilization using measured relationships; account for failover capacity, quotas, scaling delays and dependencies.
3. Estimate headroom against SLOs under normal, peak and degraded conditions, identify first bottleneck and compare mitigation options with costs.
4. Propose a validation workload and stop criteria with QA, track forecast error and review triggers, and document provisioning lead time and owner.

## Success criteria (measurable)

- [ ] Capacity model lists units, baseline, assumptions and uncertainty ranges.
- [ ] Scenarios include peak and dependency/failover headroom against agreed SLO.
- [ ] Recommendations identify bottleneck and validation plan with owner and review trigger.

## Guardrails

- Do not run load tests against production without approval or claim linear scaling without evidence; do not allocate paid capacity automatically.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://sre.google/sre-book/software-engineering-in-sre/
- https://sre.google/sre-book/handling-overload/
- https://docs.aws.amazon.com/wellarchitected/latest/framework/rel_withstand_component_failures.html
