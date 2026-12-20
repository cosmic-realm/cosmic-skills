---
name: database-security
description: Hardens database identities, privileges, connectivity, encryption settings and audit boundaries. Use when reviewing database access and configuration security for an application. Do not use when optimizing queries or designing general schema and migrations.
---

# Database Security

## Activation

Activate when reviewing database access and configuration security for an application.

Positive example: "Restrict application database users to required schemas and operations."

Also applicable: "Review network access and audit configuration for a managed database."

## When not to use

- Route "Tune a slow MySQL execution plan." to `mysql-query-optimization`.
- Route "Plan an application schema migration." to `database-migrations`.

## Workflow

1. Inventory database engines and versions, application/admin/backup identities, network paths, schemas, data sensitivity, existing privileges and audit configuration.
2. Separate administration, runtime, migration and backup identities; grant only needed operations on required resources, restrict networking and verify supported TLS and encryption settings.
3. Review row-level policies where supported, ownership and privilege inheritance, credential integration and backup access; record provider-specific constraints and monitoring.
4. Test synthetic allowed/denied database actions and connection policy in an isolated environment; verify audit coverage and prepare reversible production permission changes.

## Success criteria (measurable)

- [ ] Database access matrix maps principals to necessary operations and schemas.
- [ ] Authorized sandbox actions succeed and unauthorized actions are denied.
- [ ] Transport security, audit and backup authorization have evidence or documented gaps.

## Guardrails

- Never query customer data to demonstrate access, grant broad privileges, change production role bindings or rotate credentials without specific approval.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://cheatsheetseries.owasp.org/cheatsheets/Database_Security_Cheat_Sheet.html
- https://www.postgresql.org/docs/current/user-manag.html
