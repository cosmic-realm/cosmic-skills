---
name: defect-triage
description: Reproduces, reports and prioritizes software defects with evidence, impact and verification criteria. Use when investigating reported failures for QA disposition or writing actionable bug reports. Do not use when the primary goal is implementing a root-cause fix or planning a regression suite.
---

# Defect Triage

## Activation

Activate when investigating reported failures for QA disposition or writing actionable bug reports.

Positive example: "Write a reproducible bug report for a duplicated store transaction, including severity and priority rationale."

Also applicable: "Triage several reported CRM failures into confirmed, duplicate, blocked and needs-information findings."

## When not to use

- Route "Trace a Java exception to its implementation cause and repair it." to `debugging-root-cause`.
- Route "Select release regression cases based on a changed payment workflow." to `regression-testing`.

## Workflow

1. Record the affected build, environment, preconditions, user role, sanitized input, expected result and observed result; check known incidents or duplicate reports.
2. Reproduce with the smallest safe sequence and compare a clean fixture or previous build when useful; distinguish occasional from deterministic failures.
3. Capture relevant logs, request identifiers or screenshots without credentials or personal data; identify impact, scope, frequency and workaround.
4. Assign severity by impact and suggested priority by urgency and risk; document uncertainty, owner and disposition according to team conventions.
5. Define retest and regression acceptance conditions, link related evidence and report what was actually verified after any fix.

## Success criteria (measurable)

- [ ] Every confirmed defect contains reproducible steps, build, expected and observed results, and minimized evidence.
- [ ] Severity and priority have explicit separate rationale and unresolved cases are marked with next action.
- [ ] Verification criteria and ownership are recorded, with duplicates linked rather than double counted.

## Guardrails

- Do not expose production customer information, invent root causes, close defects without verification or change external issue state without task authorization.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf
- https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/
