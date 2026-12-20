---
name: multi-tenant-authorization
description: Designs tenant-scoped membership, resource ownership and isolation policies across SaaS services. Use when implementing organization-specific access enforcement for multi-tenant applications. Do not use when designing the tenancy schema generally or executing end-to-end isolation QA.
---

# Multi-Tenant Authorization

## Activation

Activate when implementing organization-specific access enforcement for multi-tenant applications.

Positive example: "Ensure organization members cannot read another organization's exports."

Also applicable: "Design controlled support access for tenant administrators and platform staff."

## When not to use

- Route "Choose a database-per-tenant architecture." to `saas-multi-tenancy`.
- Route "Run the existing tenant isolation QA matrix." to `saas-tenant-isolation-testing`.

## Workflow

1. Map tenant identity source, membership lifecycle, roles and data ownership across APIs, databases, caches, storage and asynchronous jobs.
2. Resolve tenant context server-side from verified membership, constrain every protected lookup and mutation by tenant and resource, and scope cache keys, export jobs and storage access.
3. Specify explicit privileged cross-tenant access approval, purpose, time limit and auditing; evaluate database row policies as defense in depth where supported.
4. Use isolated tenants and synthetic resources to test allowed operations, cross-tenant denial, role changes, cache isolation and background work; hand off broader regression to QA.

## Success criteria (measurable)

- [ ] Tenant policy specifies trusted context, membership and resource ownership for each relevant boundary.
- [ ] Cross-tenant attempts using synthetic accounts cannot read or change protected resources.
- [ ] Privileged access and tenant switches have verified audit and revocation behavior.

## Guardrails

- Do not use real tenant data to test access; avoid trusting client-supplied tenant identifiers or unscoped background tasks.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
