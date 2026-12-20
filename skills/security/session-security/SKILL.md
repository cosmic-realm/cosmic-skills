---
name: session-security
description: Hardens application session creation, rotation, expiry, invalidation, cookies and CSRF controls. Use when implementing or diagnosing web session lifecycle and session security. Do not use when designing OAuth token validation or frontend sign-in experience.
---

# Session Security

## Activation

Activate when implementing or diagnosing web session lifecycle and session security.

Positive example: "Ensure session identifiers rotate after privilege elevation and logout invalidates access."

Also applicable: "Review cookie and CSRF controls for a browser-based SaaS application."

## When not to use

- Route "Validate OAuth access-token issuer and audience." to `oauth-oidc-token-security`.
- Route "Build frontend sign-in navigation." to `frontend-authentication`.

## Workflow

1. Map session storage, cookie attributes, authentication transitions, privilege changes, device/session policy and browser trust boundaries.
2. Use framework session primitives, high-entropy session identifiers, Secure/HttpOnly and appropriate SameSite/path/domain controls; define CSRF protection for state-changing requests.
3. Specify idle and absolute expiry, session rotation after authentication or privilege changes, server-side invalidation and revocation behavior; avoid confidential identifiers in URLs.
4. Test login rotation, expired sessions, logout, concurrent session policy and CSRF denial on authorized local or staging accounts; verify expected UX and server decisions.

## Success criteria (measurable)

- [ ] Session attributes and idle/absolute timeout policy are documented and inspected.
- [ ] Expired or invalidated synthetic sessions cannot access protected endpoints.
- [ ] CSRF and privilege transition tests cover valid and denied behavior.

## Guardrails

- Do not log session IDs or use real session cookies in tests; do not disable CSRF or cookie security to fix development issues.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
