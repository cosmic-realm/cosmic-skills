---
name: cloud-cost-optimization
description: Analyzes cloud resource cost allocation, utilization, unit economics and rightsizing opportunities. Use when optimizing existing cloud spend using usage and billing evidence. Do not use when choosing infrastructure topology or forecasting capacity for reliability.
---

# Cloud Cost Optimization

## Activation

Activate when optimizing existing cloud spend using usage and billing evidence.

Positive example: "Attribute monthly cloud spend to SaaS environments and propose savings without violating SLOs."

Also applicable: "Find idle non-production resources and quantify a cleanup proposal."

## When not to use

- Route "Choose an initial cloud architecture." to `cloud-infrastructure-architecture`.
- Route "Forecast throughput headroom for a seasonal peak." to `sre-capacity-planning`.

## Workflow

1. Establish billing window, currency, discounts, shared-cost allocation, tags and business unit metric; reconcile totals and mark unallocated spend.
2. Correlate costs with utilization distributions, resource age, traffic and reliability constraints; rank idle resources, schedule opportunities and rightsizing by evidence.
3. Estimate savings ranges including data transfer, commitments, operational cost and migration risk; propose owner-reviewed reversible pilots.
4. Compare normalized before/after spend and SLO signals over comparable windows; document exceptions and ongoing budget alerts.

## Success criteria (measurable)

- [ ] Cost report reconciles to source totals with unallocated spend visible.
- [ ] Recommendations quantify assumptions, savings range and reliability impact.
- [ ] Pilot validation plan includes baseline, comparable window and stop conditions.

## Guardrails

- Never delete resources, buy commitments or change billing settings without approval; restrict billing data and avoid promising savings.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://www.finops.org/framework/
- https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html
