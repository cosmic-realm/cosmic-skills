---
name: security-incident-response
description: Coordinates defensive incident triage, containment planning, evidence protection and verified recovery for suspected security events. Use when handling a suspected compromise or unauthorized access incident. Do not use when responding to an ordinary availability outage or managing an unexploited vulnerability backlog.
---

# Security Incident Response

## Activation

Activate when handling a suspected compromise or unauthorized access incident.

Positive example: "Coordinate investigation of suspected unauthorized access using approved audit evidence."

Also applicable: "Prepare a containment and credential remediation plan for a reported exposure."

## When not to use

- Route "Restore service after a routine deployment outage." to `sre-incident-response`.
- Route "Prioritize outstanding CVEs for remediation." to `vulnerability-management`.

## Workflow

1. Establish incident authority, scope, affected services, sensitivity, timeline uncertainty and communications channel; preserve evidence and minimize further exposure.
2. Triage read-only approved telemetry, access records and asset context; distinguish observed facts, hypotheses and unknowns; document provenance and timestamps of evidence.
3. Propose scoped containment, credential revocation, isolation and recovery options, business impact and rollback; obtain explicit authorization for disruptive actions and coordinate with owners.
4. Verify recovery through approved checks, monitor recurrence, record evidence custody and lessons learned and assign remediation; escalate legal/notification decisions to responsible stakeholders.

## Success criteria (measurable)

- [ ] Incident record separates verified observations from assumptions and records evidence custody.
- [ ] Containment and recovery actions have authority, impact and verification criteria.
- [ ] Post-incident follow-up has owners, milestones and remaining uncertainty.

## Guardrails

- Do not retaliate, access third-party systems, erase evidence, expose secrets or execute containment changes without explicit authorization.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://csrc.nist.gov/pubs/sp/800/61/r3/final
- https://www.nist.gov/cyberframework
