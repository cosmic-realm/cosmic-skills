---
name: keycloak-engineering
description: Configures Keycloak realms, OIDC clients, roles, groups, service accounts and secure identity federation. Use when integrating Keycloak with SaaS applications. Do not use when designing provider-neutral OAuth or application authorization policy alone.
---

# Keycloak Engineering

## Activation
Primary skill for the named technology. Inspect installed versions and existing project conventions before choosing APIs.

Positive example: "Configure Keycloak clients and tenant roles for a Spring SaaS service".
Positive example: "Test Keycloak service accounts and OIDC logout".

## When not to use
- Route "Review token validation independently of provider" to `oauth-oidc-token-security`.
- Route "Implement tenant authorization in service code" to `multi-tenant-authorization`.

## Workflow
1. Inspect supported Keycloak version and deployment model; document realm/client tenancy boundaries and issuer, redirect/logout URIs, allowed origins and environments.
2. Choose public PKCE clients for browser flows and confidential clients only for server-held credentials; disable unused flows and narrowly scope service accounts.
3. Design roles/groups and audience mappers; validate issuer, audience, expiry, signature and intended authorization in resource servers. Never use tenant identity from an unverified request header.
4. Configure TLS, admin access, session policy, secret rotation, backups and audit events. Use reviewed realm exports without credentials; avoid dev mode in production.
5. Test login, expiry, wrong audience/issuer, cross-tenant role denial, logout and service account least privilege using disposable identities.

## Success criteria (measurable)
- [ ] Exact redirect and origins verified.
- [ ] Invalid issuer/audience and cross-tenant tests deny access.
- [ ] Admin and service-account permissions are least privilege.

## Guardrails
Do not change production identity settings or export live user data without approval; never embed client secrets in browser apps. Confirm scope, environment and authorization before testing or changing state. Report blocked or unexecuted checks explicitly.

## Context budget
Load this skill only when the technology trigger matches. Read only relevant project files and version-specific documentation. Prefer a handoff to a sibling skill over duplicating generic architecture or security guidance.

## References
- https://www.keycloak.org/docs/latest/server_admin/
- https://www.keycloak.org/docs/latest/securing_apps/
