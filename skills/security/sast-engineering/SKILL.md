---
name: sast-engineering
description: Configures and validates static application security analysis rules, baselines and finding triage. Use when integrating or tuning CodeQL, Semgrep or comparable source security scanners. Do not use when manual security review or running application security scans.
---

# SAST Engineering

## Activation

Activate when integrating or tuning CodeQL, Semgrep or comparable source security scanners.

Positive example: "Enable language-appropriate CodeQL analysis for Java and TypeScript."

Also applicable: "Review Semgrep rules and suppressions for a repository security gate."

## When not to use

- Route "Manually review a changed login controller." to `secure-code-review`.
- Route "Scan an authorized running staging application." to `dast-engineering`.

## Workflow

1. Identify repository languages, build requirements, supported scanner versions, rule sources and existing security pipeline; inventory trust and data-upload boundaries.
2. Configure scoped analysis including relevant generated/source selection, build modes, rule versions, read-only permissions and safe result storage; do not upload proprietary code without approval.
3. Validate using approved local fixtures with intentionally insecure toy patterns and fixed equivalents; assess missing coverage, false positives and severity conventions, with scoped expiring exceptions.
4. Integrate CI gates and reports using agreed policy; test pass/fail behavior and document scanner limitations, baseline and finding ownership.

## Success criteria (measurable)

- [ ] Scanner versions, language scope and rule selection are recorded.
- [ ] Controlled local fixtures demonstrate expected true and false result behavior.
- [ ] CI gate, exception expiry and triage workflow have evidence or explicit gaps.

## Guardrails

- Never execute untrusted build scripts with privileged credentials, expose source or findings to unauthorized systems, or suppress findings simply to pass CI.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://docs.github.com/en/code-security/concepts/code-scanning/code-scanning
- https://semgrep.dev/docs/
