---
name: data-governance-catalog
description: Designs dataset ownership, metadata, classification, business glossary and governed data discovery processes. Use when establishing a data catalog or stewardship and classification model. Do not use when implementing application deletion or configuring lineage collection.
---

# Data Governance and Catalog

## Activation

Activate when establishing a data catalog or stewardship and classification model.

Positive example: "Create a catalog and ownership model for analytics datasets across SaaS teams."

Also applicable: "Define business glossary, classification and data product review policy."

## When not to use

- Route "Implement application data deletion and retention mechanics." to `data-privacy-engineering`.
- Route "Capture runtime dataset lineage edges." to `data-observability-lineage`.

## Workflow

1. Inventory datasets, owners, consumers, metadata sources, sensitivity and existing classification/access policy; identify stewardship roles and unresolved legal decisions.
2. Define catalog identifiers, domains, descriptions, glossary terms, owner, quality/freshness status, classification, lineage links, retention references and access-request workflow.
3. Choose metadata ingestion and review process with scoped permissions and minimal metadata exposure; define lifecycle, deprecation and ownership transfer.
4. Pilot synthetic or approved metadata entries, verify search and role-scoped visibility, measure catalog coverage and stale ownership; assign review frequency and gaps.

## Success criteria (measurable)

- [ ] Catalog entries include owner, purpose, classification and lifecycle status.
- [ ] Authorized and denied metadata visibility is verified.
- [ ] Governance process has measurable coverage and review ownership.

## Guardrails

- Do not expose sensitive schema/sample data to unauthorized users or assert regulatory compliance; escalate legal/policy interpretation to stakeholders.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://docs.open-metadata.org/
- https://www.nist.gov/privacy-framework
