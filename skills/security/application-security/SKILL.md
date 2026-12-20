---
name: application-security
description: Applies secure coding, secrets handling, input validation, output encoding, dependency hygiene, and least privilege to backend applications. Use during implementation or a security review. Do not use when the task is API-specific threat assessment or Spring authorization configuration.
---

# Application Security

## Activation
Threat-model the data and trust boundaries relevant to the change.

Positive example: “Harden a Spring backend against unsafe input, secrets exposure, injection, and dependency risks.”

## When not to use
- Do not activate for a focused endpoint/API threat review; use api-security-review.
- Do not activate for configuring Spring Security filter chains or JWT resource-server rules; use spring-security-engineering.

## Workflow
1. Identify assets, trust boundaries, attacker-controlled inputs, privileged operations, and data classification.
2. Validate all untrusted input at boundaries; use allowlists and typed parsing where possible.
3. Use parameterized SQL and safe ORM APIs. Encode output for its destination and avoid unsafe deserialization.
4. Store passwords with a suitable password hashing algorithm such as Argon2id or bcrypt using current framework/library defaults and unique salts. Never use fast general-purpose hashes for passwords.
5. Keep secrets out of source control, logs, test fixtures, error messages, and container images. Use a secrets manager or protected runtime configuration.
6. Apply least privilege to database users, service accounts, storage permissions, CI tokens, and runtime containers.
7. Set secure HTTP headers, TLS, cookie flags, request limits, timeouts, and safe CORS policy.
8. Scan dependencies and containers, but triage findings for exploitability and reachable code. Patch deliberately.
9. Add security tests for the actual attack path and verify access is denied, not merely hidden in UI.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Inputs are validated and outputs safely encoded.
- [ ] Secrets are loaded at runtime and redacted.
- [ ] Password hashing uses a suitable password KDF.
- [ ] Authorization is server-side and least-privileged.
- [ ] Dependencies are reviewed and pinned according to policy.
- [ ] Security tests cover negative paths.

## Guardrails
Do not invent custom cryptography. Do not turn off TLS verification to fix a connection issue. Do not log passwords, tokens, session IDs, or sensitive payloads. Treat security headers and CORS as defence-in-depth, not authorization.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://cheatsheetseries.owasp.org/
- https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
