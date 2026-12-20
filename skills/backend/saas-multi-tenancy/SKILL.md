---
name: saas-multi-tenancy
description: Designs tenant-aware SaaS data isolation, organization membership, context propagation, quotas, provisioning, and lifecycle operations. Use for B2B SaaS or multi-organization features. Do not use when the task is single-tenant application design or subscription entitlement modelling alone.
---

# Saas Multi Tenancy

## Activation
Treat tenant selection and tenant authorization as different concepts.

Positive example: “Enforce organization membership and tenant isolation across Spring APIs, MySQL, Redis, and jobs.”

## When not to use
- Do not activate for a single-tenant application with no organization boundary.
- Do not activate for plan billing and feature entitlements alone; use subscription-entitlements.

## Workflow
1. Decide the isolation model per data class: shared tables with tenant_id, schema-per-tenant, database-per-tenant, or hybrid. Record security, migration, backup, and cost trade-offs.
2. Establish tenant context from a verified authenticated principal and active membership. A request header or URL tenant identifier is only a selector, never proof of membership.
3. Validate tenant membership and role before every tenant-scoped operation. Enforce tenant scope at service and data-access boundaries.
4. Include tenant identity in unique constraints, query predicates, cache keys, object-storage paths, search filters, and event metadata where the data is tenant-owned.
5. Design cross-tenant platform operations as separately authorized, least-privileged, audited paths.
6. Scope rate limits, quotas, job concurrency, and storage limits by tenant to reduce noisy-neighbour risk.
7. Provision tenants atomically or as a tracked saga; make retries idempotent. Offboarding must revoke credentials and apply data-retention/deletion policy across databases, caches, files, queues, and backups.
8. Add automated negative tests: tenant A must not read, mutate, enumerate, or infer tenant B data. Run tests through the same connection pool and runtime role as production.
9. Monitor denied cross-tenant access and tenant-level usage without leaking sensitive data into logs.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Tenant model and boundaries documented for each data class.
- [ ] Tenant context comes from server-verified identity and membership.
- [ ] Reads and writes are scoped; background jobs carry verified context.
- [ ] Cache, files, search index, queue and analytics are tenant-aware.
- [ ] Cross-tenant admin actions require explicit privilege and audit.
- [ ] Negative cross-tenant tests cover list, detail, update, delete, exports, and async jobs.

## Guardrails
Do not trust `X-Tenant-Id` or a path parameter by itself. UUIDs are not authorization. ORM filters alone are not a sufficient boundary. Do not forget backups, logs, search indexes, webhooks, scheduled jobs, or shared caches.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html
- https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/tenant-isolation.html
