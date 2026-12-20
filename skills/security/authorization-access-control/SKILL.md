---
name: authorization-access-control
description: Designs and verifies resource-level authorization policies using roles, attributes or relationships. Use when implementing or reviewing application permission enforcement. Do not use when implementing sign-in or designing tenant-specific isolation.
---

# Authorization and Access Control

## Activation

Activate when implementing or reviewing application permission enforcement.

Positive example: "Implement document owner and editor permissions for a shared workspace."

Also applicable: "Review deny-by-default permissions for administrative actions."

## When not to use

- Route "Integrate a corporate SSO identity provider." to `authentication-sso`.
- Route "Design organization-specific resource isolation." to `multi-tenant-authorization`.

## Workflow

1. Enumerate principals, actions, resources, relationships and trusted attributes; document a permission decision matrix including default denial.
2. Select RBAC, ABAC or ReBAC based on product needs, enforce near server-side resource access, derive identity from trusted context and avoid client-only enforcement.
3. Apply consistent policies to list/read/write/delete, nested resources and background jobs; manage permission cache expiry and revocation, and avoid implicit admin privileges.
4. Test authorized and unauthorized principal/action/resource combinations using synthetic users; verify denied side effects, direct resource access and permission changes.

## Success criteria (measurable)

- [ ] Permission matrix covers expected allow and deny decisions including missing attributes.
- [ ] Server-side access tests deny unauthorized reads and mutations with no side effects.
- [ ] Revoked permissions and policy changes take effect as designed or gaps are recorded.

## Guardrails

- Never bypass access controls to simplify development; test only synthetic identities within authorized systems.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Patterns_Cheat_Sheet.html
