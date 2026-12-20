---
name: dast-engineering
description: Plans and validates bounded dynamic application security testing in explicitly authorized isolated environments. Use when configuring a DAST workflow for an owned staging or local application. Do not use when reviewing static source code or conducting unrestricted penetration testing.
---

# DAST Engineering

## Activation

Activate when configuring a DAST workflow for an owned staging or local application.

Positive example: "Set up passive ZAP analysis of a disposable staging application with synthetic accounts."

Also applicable: "Define a scoped web security verification plan for an owned sandbox API."

## When not to use

- Route "Configure static source security analysis." to `sast-engineering`.
- Route "Verify a known fixed security defect with a regression test." to `security-regression-testing`.

## Workflow

1. Confirm written authorization, exact target allowlist, environment, allowed test types, traffic limits, test identities, exclusion paths and stop conditions; if missing, produce a plan only.
2. Prefer passive observation and safe verification against local synthetic traffic; select version-appropriate WSTG requirements and scanner settings, with active testing disabled unless separately authorized and isolated.
3. Verify scanner context and coverage, protect credentials, avoid destructive endpoints and external callbacks; record scope and observed evidence without revealing sensitive data.
4. Triage alerts with read-only source/config evidence or small local checks, map remediation and rerun approved checks; record coverage and limitations without claiming absence of vulnerabilities.

## Success criteria (measurable)

- [ ] Target scope, authorization and environment are documented before any execution.
- [ ] Test report distinguishes observed alerts, verified issues, false positives and untested paths.
- [ ] Traffic and exclusion constraints are validated; retest evidence is recorded or marked pending.

## Guardrails

- Do not scan third-party or production systems, attempt bypasses, use real customer data, or perform exploit chaining. Stop on scope ambiguity or unintended impact.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://wstg.owasp.org/
- https://www.zaproxy.org/docs/automate/automation-framework/
