---
name: security-audit-logging
description: Designs security-relevant application audit events, retention, integrity and access policies. Use when adding or reviewing authentication, authorization or privileged-action audit trails. Do not use when configuring a centralized logging platform or writing alert detection rules.
---

# Security Audit Logging

## Activation

Activate when adding or reviewing authentication, authorization or privileged-action audit trails.

Positive example: "Add audit records for organization membership and permission changes."

Also applicable: "Review security event fields to avoid exposing session tokens."

## When not to use

- Route "Configure Loki ingestion and retention infrastructure." to `centralized-logging`.
- Route "Create SIEM correlation rules for suspicious login events." to `security-detection-engineering`.

## Workflow

1. Identify events requiring accountability, including identity changes, privileged actions, denied requests and sensitive data access; define actor, action, resource, outcome, timestamp and correlation ID.
2. Specify structured audit schema, reliable write and access controls, separation of duties, tamper-evidence and retention based on policy; omit raw secrets and unnecessary personal data.
3. Handle event generation failure explicitly according to risk; preserve timestamp consistency and correlation across synchronous and asynchronous actions, and restrict log exports.
4. Test synthetic allowed and denied events, redaction, audit record access and failure cases; verify event completeness and traceability without exposing real data.

## Success criteria (measurable)

- [ ] Audit schema and required events map to control owners.
- [ ] Synthetic events record expected actors, outcomes and correlation without sensitive values.
- [ ] Unauthorized audit access is denied and failure/retention behavior is documented.

## Guardrails

- Do not alter or delete real incident evidence, store tokens or passwords in logs, or claim immutability without verified supporting controls.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
- https://csrc.nist.gov/pubs/sp/800/92/final
