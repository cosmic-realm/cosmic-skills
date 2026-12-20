---
name: secure-architecture-design
description: Designs application trust zones, least-privilege boundaries, secure defaults and defense-in-depth controls. Use when making security architecture decisions across application components. Do not use when cataloguing threats or designing cloud infrastructure topology.
---

# Secure Architecture Design

## Activation

Activate when making security architecture decisions across application components.

Positive example: "Design least-privilege service boundaries for a multi-tenant SaaS backend."

Also applicable: "Review isolation and trust decisions for a document processing platform."

## When not to use

- Route "Create a threat register for a proposed feature." to `threat-modeling`.
- Route "Choose availability zones and cloud networks." to `cloud-infrastructure-architecture`.

## Workflow

1. Gather functional and security requirements, data sensitivity, threat model, identity trust and deployment constraints; identify explicit trust boundaries.
2. Compare designs for authentication, authorization, data isolation, encryption, egress and component failure; minimize privileges and unneeded network paths.
3. Specify control ownership, enforce policies near resources, design safe defaults and fail-closed behavior for sensitive decisions; address dependencies and availability tradeoffs.
4. Produce reviewed architecture decisions and a control verification plan with positive and negative tests; record deferred controls and residual risk.

## Success criteria (measurable)

- [ ] Architecture diagrams identify principals, resources, trust zones and sensitive data flows.
- [ ] Each material risk maps to a control, owner and failure behavior.
- [ ] Alternatives, validation criteria and unresolved decisions are documented.

## Guardrails

- Do not grant blanket trust based on network location or implement new cryptographic mechanisms; seek review for cross-domain changes.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://csrc.nist.gov/pubs/sp/800/207/final
- https://owasp.org/www-project-proactive-controls/
