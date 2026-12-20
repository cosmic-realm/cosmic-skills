---
name: cloud-infrastructure-architecture
description: Designs cloud workload topology, managed services, network isolation, availability and operational tradeoffs. Use when choosing a cloud infrastructure design for an application. Do not use when writing a specific IaC module or optimizing an existing cost report.
---

# Cloud Infrastructure Architecture

## Activation

Activate when choosing a cloud infrastructure design for an application.

Positive example: "Design a multi-zone cloud topology for React, Spring Boot and a managed database."

Also applicable: "Choose between managed containers and Kubernetes for a tenant-aware SaaS workload."

## When not to use

- Route "Implement the approved topology in Terraform." to `terraform-opentofu`.
- Route "Reduce idle cloud resources based on billing evidence." to `cloud-cost-optimization`.

## Workflow

1. Gather region, data residency, traffic, tenancy, availability, recovery and operating constraints; identify a provider and shared-responsibility boundary.
2. Compare managed and self-managed compute, private networking, edge, database, cache and storage options against workload needs and team capability.
3. Document CIDR and ingress/egress flows, zones and fault domains, identity, secret and data boundaries, capacity estimates and cost drivers; avoid speculative multi-region complexity.
4. Produce architecture decision records with alternative designs, failure scenarios, implementation sequence and validation and recovery acceptance tests.

## Success criteria (measurable)

- [ ] Diagram identifies network, data, identity and failure boundaries.
- [ ] Alternatives and tradeoffs are recorded including cost and ownership.
- [ ] Design has measurable availability and recovery assumptions plus an implementation verification plan.

## Guardrails

- Do not provision paid services or assert cross-cloud equivalence without authorization and provider-specific version/region verification.
- Verify environment, account/cluster, scope and installed versions before changes. Start with read-only inspection; report blocked or unexecuted checks explicitly.

## Context budget

- Load after matching the task. Read only relevant configuration, bounded diagnostics and version-matched authoritative sources. Add a sibling skill only for a distinct subtask.

## References

- https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html
- https://learn.microsoft.com/en-us/azure/well-architected/
- https://cloud.google.com/architecture/framework
