---
name: progressive-delivery
description: Designs canary and blue-green rollout strategies with traffic exposure, metric gates and abort policies. Use when defining or validating a staged production release strategy. Do not use when writing a build pipeline or ordinary deployment manifest.
---

# Progressive Delivery

## Activation

Activate when defining or validating a staged production release strategy.

Positive example: "Define a canary release for an API with latency and error-rate gates."

Also applicable: "Plan blue-green cutover with schema compatibility and rollback."

## When not to use

- Route "Create reusable CI build stages." to `ci-cd-pipeline-engineering`.
- Route "Deploy ordinary Kubernetes workloads." to `kubernetes-operations`.

## Workflow

1. Identify traffic routing capability, baseline, SLOs, release risk, dependencies and backward compatibility of database/API changes.
2. Choose canary or blue-green based on traffic and capacity; define step weights, observation duration, minimum sample volume, success/failure and inconclusive criteria.
3. Configure version-aware rollout analysis for trusted metrics, verify stable/candidate identity and abort behavior; define operator override and rollback or forward fix.
4. Test representative success, threshold breach and missing telemetry in an approved environment; monitor real traffic only within authorized rollout bounds.

## Success criteria (measurable)

- [ ] Rollout has explicit traffic steps, evidence thresholds and abort authority.
- [ ] Missing or insufficient telemetry cannot automatically promote a candidate.
- [ ] Sandbox tests prove abort behavior; state compatibility and rollback limitations recorded.

## Guardrails

- Do not shift live traffic or promote without approved rollout authority; do not claim rollback can undo incompatible database changes.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://argoproj.github.io/argo-rollouts/features/canary/
- https://argoproj.github.io/argo-rollouts/features/analysis/
