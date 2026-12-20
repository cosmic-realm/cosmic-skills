---
name: api-security-review
description: Reviews APIs for broken object-level authorization, authentication failures, excessive data exposure, injection, SSRF, and abuse controls. Use before exposing or changing API endpoints. Do not use when the task is general code-quality review or identity-provider integration implementation.
---

# Api Security Review

## Activation
Use an attacker mindset and verify both allowed and denied access.

Positive example: “Review public API endpoints for BOLA, excessive data exposure, auth failures, SSRF, and abuse.”

## When not to use
- Do not activate for reviewing general code quality across a pull request; use code-review.
- Do not activate for implementing an OAuth login flow; use authentication-sso.

## Workflow
1. Inventory endpoints, HTTP methods, roles, data sensitivity, and resource ownership.
2. For each endpoint, verify authentication and object-level authorization. Test another user and another tenant using valid but unauthorized identifiers.
3. Check function-level authorization for admin, support, billing, export, and platform operations.
4. Inspect mass assignment, over-posting, serialization leaks, pagination limits, filter/sort injection, and property-level authorization.
5. Test token parsing, issuer/audience/signature, expiry, refresh, logout and session revocation.
6. Review rate limiting, account enumeration, brute force, expensive queries, upload limits, SSRF paths, and webhook signature validation.
7. Check errors for internal details and logs for secrets/PII.
8. Verify TLS, CORS, CSRF, content types, request size, and redirect allowlists.
9. Record finding, endpoint, preconditions, impact, reproduction, fix, regression test, and residual risk.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Every endpoint has documented access policy.
- [ ] Cross-user and cross-tenant tests fail safely.
- [ ] Admin endpoints have independent authorization.
- [ ] Responses expose only needed fields.
- [ ] Abuse controls and payload limits exist.
- [ ] Findings map to tests and owners.

## Guardrails
Do not mark an endpoint secure because it requires login. Do not test only happy paths. Do not run intrusive tests against production without explicit authorization and scope.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://owasp.org/API-Security/
- https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html
