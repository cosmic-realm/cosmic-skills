---
name: secure-code-review
description: Reviews source changes for security defects with traceable findings, risk and remediation verification. Use when performing a security-focused manual review of application code. Do not use when conducting general maintainability review or configuring SAST.
---

# Secure Code Review

## Activation

Activate when performing a security-focused manual review of application code.

Positive example: "Review a pull request introducing a new SaaS export endpoint for security defects."

Also applicable: "Assess the trust and authorization effects of a change to billing operations."

## When not to use

- Route "Review coding style and maintainability of a method." to `code-review`.
- Route "Configure automated static analysis rules." to `sast-engineering`.

## Workflow

1. Establish review scope, affected components, data classification, security requirements and threat model; inspect diff and only relevant call paths.
2. Trace input, identity, data access and trust boundaries; evaluate authorization, validation, output handling, sensitive data exposure, failure behavior and concurrency against appropriate standards.
3. Record findings with path and line, violated control, causal evidence, impact, confidence and minimal defensive recommendation; distinguish confirmed defect from hypothesis and avoid exposing secrets.
4. Review fixes with positive and negative local tests where authorized; record unverified cases, residual risk and owner without presenting an untested review as a guarantee.

## Success criteria (measurable)

- [ ] Findings include location, evidence, impact, confidence and remediation criteria.
- [ ] Review covers security-relevant changed paths and documents exclusions.
- [ ] Fix verification distinguishes observed results from pending tests.

## Guardrails

- Do not inspect unrelated private data, publish details of unremediated vulnerabilities outside approved channels, or run attacks against live endpoints.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://cheatsheetseries.owasp.org/cheatsheets/Secure_Code_Review_Cheat_Sheet.html
- https://owasp.org/projects/asvs
