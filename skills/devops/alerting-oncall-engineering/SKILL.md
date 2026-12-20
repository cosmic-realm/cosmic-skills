---
name: alerting-oncall-engineering
description: Designs actionable alert rules, routing, deduplication, escalation and runbook ownership. Use when configuring on-call notifications or reducing alert fatigue. Do not use when defining service reliability objectives or coordinating an active incident.
---

# Alerting and On-Call Engineering

## Activation

Activate when configuring on-call notifications or reducing alert fatigue.

Positive example: "Reduce duplicate pages while preserving actionable user-impact alerts."

Also applicable: "Configure an Alertmanager routing policy with tested escalation and runbook links."

## When not to use

- Route "Set the availability SLO target." to `sre-slo-error-budgets`.
- Route "Lead active incident mitigation." to `sre-incident-response`.

## Workflow

1. Inventory existing pages, recipients, response times, ownership and missed incidents; identify symptoms that need urgent action versus ticket-level signals.
2. Write rules with thresholds and windows based on agreed SLO/impact, define no-data behavior and labels for grouping, routing and inhibition; attach actionable runbooks.
3. Validate rule syntax and synthetic firing/resolution, grouping and escalation using test destinations; inspect rule and route overlaps and schedule ownership.
4. Review alert volume, actionable proportion and response evidence over a comparable window; document suppression expiry, maintenance procedures and missed-page checks.

## Success criteria (measurable)

- [ ] Every page has owner, symptom, impact and runbook.
- [ ] Synthetic tests exercise firing, recovery, deduplication and routing without real pages.
- [ ] Suppression rules are scoped and expire; metrics capture alert noise and missed signals.

## Guardrails

- Do not silence production alerts broadly or send test pages to live recipients without approval; protect contact and incident data.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://prometheus.io/docs/practices/alerting/
- https://prometheus.io/docs/alerting/latest/alertmanager/
- https://sre.google/workbook/alerting-on-slos/
