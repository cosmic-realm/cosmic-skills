---
name: authentication-sso
description: Implements authentication and enterprise identity integration with Spring Security, OAuth 2.0, OpenID Connect, SSO, and social login. Use when building sign-in, account linking, or identity-provider integration. Do not use when the task is tenant authorization or general Spring request authorization.
---

# Authentication Sso

## Activation
Use established protocol implementations and validate issuer, audience, signature and flow semantics.

Positive example: “Add Google social login and enterprise OIDC SSO with safe account linking.”

## When not to use
- Do not activate for tenant membership and organization-role authorization after login; use saas-multi-tenancy.
- Do not activate for generic request authorization, CSRF, or method-security configuration; use spring-security-engineering.

## Workflow
1. Separate identity authentication from application authorization and tenant membership.
2. Choose OIDC for user authentication and OAuth 2.0 for delegated authorization. Do not use an access token as an ID token or vice versa.
3. Prefer Authorization Code flow with PKCE for browser/public clients; use provider-supported flows appropriate to the client type.
4. Validate issuer, audience, expiry, signature, nonce/state, redirect URI, and key rotation. Validate algorithms against an allowlist.
5. Use stable provider subject (`sub`) plus issuer as external identity key; do not rely on email alone as a permanent identity key.
6. Design account linking with proof of control of both identities and protections against email collision/account takeover.
7. Model users, external identities, organizations, memberships, invitations, and sessions separately.
8. Use secure, HttpOnly, SameSite cookies where appropriate; protect state-changing browser requests against CSRF.
9. Define logout semantics across local sessions and provider sessions. Revoke refresh tokens where supported and rotate/reuse-detect refresh tokens according to provider guidance.
10. Test invalid signatures, wrong audience, expired tokens, reused state, redirect mismatch, and tenant membership removal.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] OIDC/OAuth roles are correctly distinguished.
- [ ] Redirect URIs are exact allowlisted values.
- [ ] Tokens validated against issuer, audience, signature, expiry and nonce/state.
- [ ] Provider identity keyed by issuer + subject.
- [ ] Account linking has explicit verification.
- [ ] Session revocation and membership removal take effect.

## Guardrails
Do not hand-roll JWT cryptography. Do not trust claims without validating issuer/audience. Do not auto-link accounts solely because email strings match. Do not store long-lived provider tokens in plaintext.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://docs.spring.io/spring-security/reference/servlet/oauth2/
- https://openid.net/specs/openid-connect-core-1_0.html
- https://www.rfc-editor.org/rfc/rfc9700
