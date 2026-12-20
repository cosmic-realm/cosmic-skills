---
name: sre-slo-error-budgets
description: Defines customer-facing SLIs, service objectives, measurement windows and error-budget policies. Use when establishing or reviewing reliability targets and budget consumption. Do not use when implementing monitoring dashboards or responding to an active outage.
---

# SRE SLO and Error Budgets

## Activation

Activate when establishing or reviewing reliability targets and budget consumption.

Positive example: "Define a request-based availability SLO for a tenant-facing API."

Also applicable: "Create an error-budget policy for a release team."

## When not to use

- Route "Create a Grafana resource metrics dashboard." to `prometheus-grafana-monitoring`.
- Route "Coordinate an active outage." to `sre-incident-response`.

## Workflow

1. Identify critical user journeys and valid events, good-event criteria, exclusions, measurement point, sampling and window; use product and operational evidence.
2. Select objectives with stakeholders, distinguish SLI, SLO and contractual SLA; calculate budget as eligible events times one minus target or use explicit time-based denominator.
3. Validate query against representative success, failure, missing and low-volume data; define multi-window burn-rate policy with ownership and release decisions.
4. Record baseline, target rationale, review frequency, exception policy and current budget consumption; run synthetic arithmetic and boundary checks.

## Success criteria (measurable)

- [ ] SLI denominator, numerator, window, exclusions and data gaps are documented.
- [ ] Budget calculations match synthetic examples including no/low traffic.
- [ ] Policy links budget status to agreed actions with owner and review cadence.

## Guardrails

- Do not promise arbitrary availability or silently exclude failures; do not block releases or alter production alerting without approval.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://sre.google/workbook/implementing-slos/
- https://sre.google/workbook/alerting-on-slos/
