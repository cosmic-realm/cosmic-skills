---
name: secure-sdlc-engineering
description: Designs repeatable secure development lifecycle activities, ownership, release gates and improvement metrics. Use when establishing security practices across an engineering lifecycle. Do not use when configuring one CI stage or testing a specific vulnerability.
---

# Secure SDLC Engineering

## Activation

Activate when establishing security practices across an engineering lifecycle.

Positive example: "Create a secure SDLC process for a Java and React product team."

Also applicable: "Improve risk-based security review and release evidence across services."

## When not to use

- Route "Add Semgrep to an existing CI workflow." to `sast-engineering`.
- Route "Define general QA test quality gates." to `ci-test-quality-gates`.

## Workflow

1. Assess current development lifecycle, product risks, team ownership, deployment practices and existing security checks against NIST SSDF and OWASP SAMM.
2. Define activities at requirements, design, implementation, verification, delivery and vulnerability response stages; distinguish evidence gates from advisory checks.
3. Assign owners, minimum review inputs, escalation and time-limited exception paths; integrate existing CI checks while preserving protected branch and release rules.
4. Pilot on a representative change, verify required evidence and failed-gate behavior, measure gaps and adjust based on risk and developer feedback.

## Success criteria (measurable)

- [ ] The lifecycle maps each activity to owner, artifact and decision gate.
- [ ] Pilot demonstrates required checks and a blocked or escalated policy violation.
- [ ] Metrics and exceptions include review frequency and accountable owners.

## Guardrails

- Do not weaken required checks or equate a successful pipeline with absence of vulnerabilities; do not claim formal maturity certification.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://csrc.nist.gov/pubs/sp/800/218/final
- https://owasp.org/projects/samm
