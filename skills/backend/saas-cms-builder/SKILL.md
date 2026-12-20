---
name: saas-cms-builder
description: Plans a configurable multi-tenant CMS builder with content schemas, revisions, publishing workflows, media, permissions, and extensibility. Use when designing a CMS or no-code page/content platform. Do not use when the task is static website implementation or isolated upload/storage security.
---

# Saas Cms Builder

## Activation
Separate content definition, content data, presentation and tenant policy.

Positive example: “Design a multi-tenant CMS page builder with content types, revisions, publishing states, and roles.”

## When not to use
- Do not activate for a generic static marketing website with no content-management platform.
- Do not activate for file upload security alone; use file-storage-security.

## Workflow
1. Identify CMS primitives: tenant, site/workspace, content type, field definition, content entry, revision, locale, asset, navigation, template, workflow, publication and audit event.
2. Model dynamic fields with explicit type, validation, requiredness, cardinality, default, indexing/search behaviour, and schema version. Choose relational JSON, typed tables, or hybrid storage based on queryability and reporting needs.
3. Keep draft and published versions distinct. Publishing should be an explicit state transition with authorization, validation, immutable revision reference, and audit event.
4. Design revision history and rollback before shipping editor features. Define conflict handling for concurrent edits.
5. Treat media as a separate subsystem: uploads go through validation, size/type limits, malware scanning where available, object storage, metadata, and signed access URLs.
6. Enforce tenant isolation and role-based permissions on every content, asset, site, and workflow operation.
7. Use an event/outbox pattern for publish notifications, search indexing, cache invalidation and webhooks. Consumers must be idempotent.
8. Add preview tokens with short expiry and narrow scope; do not expose unpublished content through public APIs.
9. Define APIs for schema evolution, versioned content, localization, scheduled publishing, and delivery caching. Document cache invalidation after publish/unpublish.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Content type/schema changes are versioned.
- [ ] Drafts are not accidentally public.
- [ ] Publish transitions are authorized and audited.
- [ ] Media paths and signed URLs enforce tenant/resource scope.
- [ ] Search, webhook and cache projections can be rebuilt.
- [ ] Concurrent edits and rollback are tested.

## Guardrails
Do not execute arbitrary user-provided code or templates. Do not treat hidden UI controls as authorization. Avoid a generic EAV model without query/index strategy. Keep CMS schema migrations and content revision migrations distinct.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://www.rfc-editor.org/rfc/rfc9110
- https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html
