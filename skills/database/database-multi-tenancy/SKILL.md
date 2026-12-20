---
name: database-multi-tenancy
description: Designs physical and logical tenant database placement, provisioning, scaling and recovery boundaries. Use when choosing shared tables, schema-per-tenant or database-per-tenant layouts. Do not use when implementing membership authorization or broad SaaS lifecycle.
---

# Database Multi-Tenancy

## Activation

Activate when choosing shared tables, schema-per-tenant or database-per-tenant layouts.

Positive example: "Compare shared tables and database-per-tenant for a SaaS CRM."

Also applicable: "Plan placement and recovery for a large tenant with noisy-neighbor constraints."

## When not to use

- Route "Implement tenant authorization at the application service layer." to `multi-tenant-authorization`.
- Route "Design SaaS onboarding and organization lifecycle." to `saas-multi-tenancy`.

## Workflow

1. Gather tenant count, growth/skew, regulatory and recovery requirements, data ownership and cross-tenant analytical needs; separate authentication from placement.
2. Compare shared-table composite tenant keys, schema isolation and separate logical databases for cost, migrations, connection budgets, backups and failure blast radius; do not equate logical separation with physical security.
3. Define trusted tenant-to-placement mapping, provisioning, version rollout, per-tenant quotas and migration/recovery strategy; review access enforcement with security owner.
4. Use synthetic tenants to verify placement, uniqueness scope, routing, migration compatibility and restore boundaries; record exceptions and tenant move rollback.

## Success criteria (measurable)

- [ ] Placement decision records isolation, scale, cost and recovery tradeoffs.
- [ ] Synthetic tenant tests confirm scoped routing and data ownership.
- [ ] Provisioning/migration and recovery procedures have documented ownership.

## Guardrails

- Do not access real tenant data, move tenant records or change isolation policies without approved scope and independent authorization review.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/storage-data
- https://www.postgresql.org/docs/current/ddl-rowsecurity.html
