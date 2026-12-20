---
name: frontend-authentication
description: Integrates browser sign-in, logout, session expiry, permission-aware navigation and authenticated user experience. Use when implementing frontend identity flows or tenant switching against an existing auth service. Do not use when designing identity protocols or backend authorization enforcement.
---

# Frontend Authentication

## Activation

Activate when implementing frontend identity flows or tenant switching against an existing auth service.

Positive example: "Implement React login, logout, protected navigation and a tenant switch for a Spring Boot SaaS."

Also applicable: "Handle concurrent unauthorized requests without repeated refresh or infinite redirects."

## When not to use

- Route "Design an OAuth or OIDC identity provider integration on the backend." to `authentication-sso`.
- Route "Audit DOM injection, unsafe browser storage and CSP." to `frontend-security`.

## Workflow

1. Inspect backend identity contract, provider SDK version, session or token strategy, origin boundaries and roles; map anonymous, authenticated, expired and forbidden states.
2. Use provider-supported flows and safe redirect destinations; for cookie sessions require the backend's CSRF protections and appropriate cookie policies.
3. Use permission-aware UI to guide users while requiring server-side authorization on every protected resource and mutation; distinguish 401 and 403.
4. Handle expiry using the approved refresh mechanism with bounded coordination, or reauthentication; clear identity-scoped stores and queries on logout or tenant switch.
5. Test login, cancellation, expiry, forbidden direct request, logout, multiple tabs and two tenant identities as applicable.

## Success criteria (measurable)

- [ ] Login and logout complete through the authorized provider and session expiration has a bounded recovery path.
- [ ] Direct protected API access is denied by the backend for unauthorized users even if UI controls are bypassed.
- [ ] Identity-switch tests show no previous user's cached data, state or pending requests.

## Guardrails

- Do not build custom OAuth cryptography, store long-lived secrets in browser storage, bypass CSRF, accept arbitrary return URLs or treat route guards as enforcement.
- Check installed versions and existing project conventions. Record missing evidence and avoid claiming tests or browser checks that were not run.

## Context budget

- Load this skill when its task matches; open only the relevant project files and version-matched references.
- Add a neighboring skill only for a distinct task. Keep logs and fixtures bounded.

## References

- https://nextjs.org/docs/app/guides/authentication
- https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
