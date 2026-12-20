---
name: security-regression-testing
description: Turns confirmed security fixes and explicit policies into scoped, repeatable negative and positive regression tests. Use when proving a known security weakness stays fixed in authorized test environments. Do not use when conducting open-ended penetration testing or designing security controls.
---

# Security Regression Testing

## Activation

Activate when proving a known security weakness stays fixed in authorized test environments.

Positive example: "Add regression checks for a previously fixed authorization defect using two synthetic accounts."

Also applicable: "Verify a repaired browser injection issue stays fixed and normal input remains usable."

## When not to use

- Route "Assess an application's exposed API attack surface for unknown weaknesses." to `api-security-review`.
- Route "Design or remediate frontend browser trust boundaries and sanitization controls." to `frontend-security`.

## Workflow

1. Read the confirmed finding, fix, affected surface, authorization scope, expected policy and safe reproduction conditions; identify test-owned resources.
2. Construct minimal non-destructive fixtures that reproduce the previously observed failure class in an isolated test environment; include corresponding valid behavior.
3. Assert denied or inert behavior and independent state preservation, not only response codes; check related fixed aliases or routes when in scope.
4. Run checks through relevant application boundaries and integrate them into the regression suite with redacted evidence and stable preconditions.
5. Report which fixes are covered, actual results, environment and remaining untested paths; escalate discoveries separately for authorized assessment.

## Success criteria (measurable)

- [ ] Each regression maps to a verified finding or policy and has a concrete expected denial or safe behavior.
- [ ] Valid behavior continues to work and blocked paths produce no unauthorized effects in covered scenarios.
- [ ] Results can be reproduced with synthetic fixtures and no secrets or private data appear in reports.

## Guardrails

- Do not execute intrusive tests against unapproved systems, use real victim accounts, disclose exploit material unnecessarily or certify overall security from regression checks.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/05-Authorization_Testing/02-Testing_for_Bypassing_Authorization_Schema/
- https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
