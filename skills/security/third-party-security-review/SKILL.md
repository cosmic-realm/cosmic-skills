---
name: third-party-security-review
description: Assesses security boundaries and risk of external services, SaaS vendors, APIs and SDK integrations. Use when evaluating a third-party integration before adoption or material scope changes. Do not use when scanning package CVEs or implementing service authorization.
---

# Third-Party Security Review

## Activation

Activate when evaluating a third-party integration before adoption or material scope changes.

Positive example: "Review security and data access for a payment provider integration."

Also applicable: "Assess an embedded analytics vendor before sending customer data."

## When not to use

- Route "Scan transitive Maven dependencies for known CVEs." to `sca-dependency-security`.
- Route "Implement an authenticated webhook receiver." to `webhook-event-security`.

## Workflow

1. Inventory provider, packages, data fields, permissions, integration endpoints, hosting and retention assumptions; identify the business owner and approved data flows.
2. Review official provider security documentation, authentication modes, least scopes, telemetry, update policy, disclosure and incident notification capabilities; record unknowns.
3. Assess data minimization, egress restrictions, sandbox isolation, revocation, service fallback and exit strategy; distinguish contractual questions from engineering controls.
4. Document risk decisions, owners, technical validation with synthetic data, and ongoing review triggers for scope/version/provider changes.

## Success criteria (measurable)

- [ ] Provider data and permission inventory has owner and documented scope.
- [ ] Risks and unknowns map to controls, validation or stakeholder review.
- [ ] Integration acceptance includes revocation, fallback and review triggers.

## Guardrails

- Do not send customer data or credentials to an unapproved external service, probe vendor systems without authorization, or make legal compliance determinations.
- Confirm ownership, authorization and environment before testing; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://www.cisa.gov/resources-tools/resources/secure-demand-guide
- https://cheatsheetseries.owasp.org/cheatsheets/Third_Party_Javascript_Management_Cheat_Sheet.html
