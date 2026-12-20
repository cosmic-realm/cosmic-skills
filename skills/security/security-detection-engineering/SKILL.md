---
name: security-detection-engineering
description: Designs and validates defensive security-event detection and triage rules with controlled synthetic telemetry. Use when developing SIEM security detections or refining alert logic for suspicious activity. Do not use when configuring general service alerts or handling an active incident.
---

# Security Detection Engineering

## Activation

Activate when developing SIEM security detections or refining alert logic for suspicious activity.

Positive example: "Design a detection for unexpected privileged role changes from synthetic audit events."

Also applicable: "Reduce false positives in an authentication anomaly detection rule."

## When not to use

- Route "Configure Alertmanager paging for latency SLO breaches." to `alerting-oncall-engineering`.
- Route "Coordinate an active security incident." to `security-incident-response`.

## Workflow

1. Identify detection objective, available event schema, expected behavior, data quality, privacy boundary and defender response; map high-level relevant ATT&CK detection strategies where useful.
2. Use documented rule language and scope, correlation windows, trusted actor and resource attributes; account for missing data and avoid unnecessary sensitive fields.
3. Validate with benign synthetic positive/negative fixtures and known normal scenarios; measure precision proxies, noise and coverage gaps without generating harmful activity.
4. Document alert severity, ownership, triage steps, evidence fields, tuning and expiry; monitor effectiveness and approved rule deployment impact.

## Success criteria (measurable)

- [ ] Detection has stated hypothesis, data sources, response owner and documented coverage.
- [ ] Synthetic fixtures exercise expected true/false decisions and missing telemetry.
- [ ] Tuning decisions and known false positives have rationale and review cadence.

## Guardrails

- Do not simulate real compromise, disable security monitoring, or collect private data unnecessarily; require review before changing live rules.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://attack.mitre.org/detectionstrategies/
- https://sigmahq.io/docs/
- https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
