---
name: threat-modeling
description: Builds change-specific threat models with data flows, trust boundaries, abuse cases and prioritized mitigations. Use when designing a new feature or reassessing a significant trust-boundary change. Do not use when implementing a known mitigation or reviewing an individual code diff.
---

# Threat Modeling

## Activation

Activate when designing a new feature or reassessing a significant trust-boundary change.

Positive example: "Threat-model a SaaS document export workflow before implementation."

Also applicable: "Review trust boundaries for a new third-party billing integration."

## When not to use

- Route "Implement a tenant-scoped authorization policy." to `multi-tenant-authorization`.
- Route "Review a changed controller for security defects." to `secure-code-review`.

## Workflow

1. Define scope, assets, actors, entry points, dependencies and data sensitivity; draw a data-flow diagram including stores, queues, external services and trust boundaries.
2. Walk realistic misuse scenarios using STRIDE or a project-approved method; record prerequisites, affected assets, impact and existing controls without testing live systems.
3. Prioritize by likelihood, impact and uncertainty with stakeholders; assign mitigation owners and define verification criteria, residual risk and exception decisions.
4. Review model with system owners; reconcile changes with requirements, security tests and architecture decisions, and version it for future boundary changes.

## Success criteria (measurable)

- [ ] Each entry point and trust boundary maps to relevant threat scenarios or a documented exclusion.
- [ ] Prioritized threats have mitigations, owners and security acceptance criteria.
- [ ] Unverified assumptions and accepted residual risks are explicitly recorded.

## Guardrails

- Use synthetic scenarios; do not seek or demonstrate exploitation on third-party systems. Avoid storing sensitive topology or credentials in shared artifacts.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html
- https://owasp.org/www-project-threat-modeling/
