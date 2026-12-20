---
name: injection-prevention
description: Remediates interpreter-bound untrusted input using parameterization, safe APIs and structured allowlists. Use when reviewing or fixing SQL, NoSQL, command or template injection risks in application code. Do not use when performing a broad API review or ordinary database tuning.
---

# Injection Prevention

## Activation

Activate when reviewing or fixing SQL, NoSQL, command or template injection risks in application code.

Positive example: "Replace dynamic SQL concatenation with safe query binding."

Also applicable: "Review a user-controlled sort field or command argument for injection prevention."

## When not to use

- Route "Review an API for all authorization and abuse risks." to `api-security-review`.
- Route "Optimize a slow SQL query execution plan." to `mysql-query-optimization`.

## Workflow

1. Trace untrusted input to query, command, expression or template boundaries; identify interpreter, library version and allowed input shapes.
2. Prefer parameterized operations and typed APIs; map dynamic identifiers to fixed allowed values, separate data from commands and avoid shell or expression evaluation where possible.
3. Apply least-privilege interpreter identities and bounded input validation; verify encoding appropriate to output context rather than relying on escaping alone.
4. Add safe synthetic valid and invalid input tests that confirm intended data behavior and no unauthorized side effects; review all equivalent call sites.

## Success criteria (measurable)

- [ ] Relevant interpreter boundaries use parameter binding or documented safe alternatives.
- [ ] Synthetic malformed input is rejected or treated as inert data without side effects.
- [ ] Interpreter privileges and related call sites are reviewed and findings recorded.

## Guardrails

- Do not construct exploit payloads for live systems, probe third-party endpoints or disclose sensitive query data.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://cheatsheetseries.owasp.org/cheatsheets/Injection_Prevention_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
