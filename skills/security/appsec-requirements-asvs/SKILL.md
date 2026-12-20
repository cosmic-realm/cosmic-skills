---
name: appsec-requirements-asvs
description: Turns versioned application security verification requirements into scoped acceptance criteria and evidence matrices. Use when defining or assessing product security controls against ASVS. Do not use when implementing a specific control or configuring automated scanners.
---

# AppSec Requirements and ASVS

## Activation

Activate when defining or assessing product security controls against ASVS.

Positive example: "Map security acceptance criteria for a new SaaS product to ASVS 5.0."

Also applicable: "Perform a gap assessment against the selected ASVS verification level."

## When not to use

- Route "Implement session invalidation after logout." to `session-security`.
- Route "Configure CodeQL for a Java repository." to `sast-engineering`.

## Workflow

1. Confirm ASVS version, assessment boundaries, application type, chosen level and rationale; use exact IDs from the authoritative release rather than memory.
2. Map applicable requirements to components, owners and validation methods, with explicit rationale for not-applicable cases and dependent controls.
3. Define testable outcomes with evidence locations, environment and expected allowed/denied behavior; separate verified, failing, not-tested and not-applicable statuses.
4. Review gaps, prioritize remediation and record justified exceptions and re-evaluation dates; report scoped coverage and evidence limitations.

## Success criteria (measurable)

- [ ] Every selected applicable requirement has a versioned ID, owner and defined evidence method.
- [ ] Findings distinguish unmet and untested controls; exclusions have rationale.
- [ ] Report states assessment scope and limitations without unsupported certification claims.

## Guardrails

- Do not claim OWASP certification or full compliance from a checklist or scanner. Keep confidential assessment evidence access-controlled.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://owasp.org/projects/asvs
- https://github.com/OWASP/ASVS
