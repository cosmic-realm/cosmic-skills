---
name: oauth-oidc-token-security
description: Hardens OAuth/OIDC token issuance, validation, refresh and revocation boundaries. Use when reviewing token trust, OAuth flow security or resource-server token validation. Do not use when building initial sign-in UX or general role authorization.
---

# OAuth OIDC and Token Security

## Activation

Activate when reviewing token trust, OAuth flow security or resource-server token validation.

Positive example: "Review issuer and audience validation in a resource server."

Also applicable: "Harden refresh-token lifecycle for an existing OAuth client."

## When not to use

- Route "Integrate enterprise social sign-in from scratch." to `authentication-sso`.
- Route "Define resource-level editor permissions." to `authorization-access-control`.

## Workflow

1. Identify issuer, clients, resource servers, trust metadata, token types, grant flows and intended audiences; inspect configuration without exposing tokens.
2. Review flow choice, redirect URI matching, PKCE and state protections, OIDC nonce where relevant, trusted issuer metadata and algorithm policy; validate tokens using established libraries.
3. Specify expiry, skew, scopes, audience, issuer, sender constraints where supported, refresh rotation/reuse handling and revocation strategy; separate ID token from API access token.
4. Test valid, expired, incorrect-audience, wrong-issuer and revoked cases with disposable test tokens; verify key rotation behavior and secure errors.

## Success criteria (measurable)

- [ ] Expected token types, issuer, audience and algorithm policy are explicit.
- [ ] Synthetic valid and invalid token cases yield expected decisions.
- [ ] Refresh and key rotation lifecycle has observable tests and limits.

## Guardrails

- Do not expose tokens, disable signature checks or build custom verification primitives. Never use leaked credentials or third-party accounts.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://www.rfc-editor.org/rfc/rfc9700.html
- https://openid.net/specs/openid-connect-core-1_0.html
- https://www.rfc-editor.org/rfc/rfc8725.html
