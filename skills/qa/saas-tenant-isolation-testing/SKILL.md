---
name: saas-tenant-isolation-testing
description: Verifies cross-tenant and role boundaries across application data, caches, files, background work and UI. Use when testing multi-tenant isolation as an end-to-end QA requirement. Do not use when designing multi-tenant architecture or performing a broad API threat review.
---

# SaaS Tenant Isolation Testing

## Activation

Activate when testing multi-tenant isolation as an end-to-end QA requirement.

Positive example: "Verify two organizations cannot read each other's records, cached responses, file links or scheduled job results."

Also applicable: "Build a tenant and role matrix for CRM search, exports, notifications and direct API access."

## When not to use

- Route "Design database tenancy strategy and backend isolation architecture." to `saas-multi-tenancy`.
- Route "Conduct an API threat assessment for exposed endpoints and abuse controls." to `api-security-review`.

## Workflow

1. Map tenant identity propagation, roles, data stores, caches, file access, exports and asynchronous workers; define authorized read, write and administrative cases.
2. Create isolated tenant A and B accounts with deliberately similar synthetic resource identifiers and representative roles; establish correct authorized baseline first.
3. Exercise negative access through supported APIs and UI, direct resource requests, filters, cached queries, tenant switches and job or export outcomes as relevant.
4. Assert denied operations and absence of cross-tenant state changes, sensitive response fields or leaked artifacts; independently check final state with approved read access.
5. Record matrix results by tenant, role, resource and action, and refer unresolved security findings for scoped remediation and retest.

## Success criteria (measurable)

- [ ] Every high-risk access matrix entry includes allowed and denied cases or explicit exceptions.
- [ ] Cross-tenant denial produces no unauthorized response data, durable mutations, cache leakage or exported content in covered scenarios.
- [ ] Tenant switch and background processing tests verify context propagation and cleanup.

## Guardrails

- Use only authorized test tenants and non-sensitive fixtures; do not enumerate real customer resources, access live private data or call UI visibility a security boundary.
- Check installed tool versions and existing project conventions. Report blocked or missing verification explicitly.

## Context budget

- Load this skill after a task match. Inspect only relevant requirements, tests, configurations and version-matched references.
- Add another skill only for a distinct task. Keep logs, fixtures and retrieved documentation bounded.

## References

- https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
- https://wstg.owasp.org/v4.2/4-Web_Application_Security_Testing/05-Authorization_Testing/02-Testing_for_Bypassing_Authorization_Schema/
