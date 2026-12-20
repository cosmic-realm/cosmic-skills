---
name: system-design
description: Designs scalable backend systems by analysing capacity, APIs, storage, caching, queues, consistency, and failure modes. Use for system design interviews or real architecture proposals. Do not use when the task is local code edits or algorithm practice.
---

# System Design

## Activation
Start with requirements and rough estimates rather than choosing technologies immediately.

Positive example: “Design a scalable multi-tenant backend from requirements, capacity estimates, storage, queues, and failure modes.”

## When not to use
- Do not activate for a narrow implementation task with existing architecture and no system trade-off.
- Do not activate for a Java system-design interview algorithm question; use dsa-java.

## Workflow
1. Clarify functional requirements and non-functional targets: availability, latency, durability, consistency, privacy, retention, and geography.
2. Estimate users, requests per second, peak-to-average ratio, data growth, storage, bandwidth, and hot keys. Mark assumptions.
3. Define API contracts and core data model. Identify source of truth and ownership.
4. Draw high-level components and request/data flows.
5. Evaluate caching, queues, partitioning, replicas, search, object storage, and CDN only when needed.
6. Describe consistency choices, transaction boundaries, duplicate delivery, ordering, and reconciliation.
7. Analyse bottlenecks and failures: DB outage, region loss, queue lag, cache miss storm, hot tenant, provider outage.
8. Add security, tenant isolation, abuse prevention, observability, backup and disaster recovery.
9. Present trade-offs, evolution path, and the simplest viable first version.

## Success criteria (measurable)
Pass this skill only when every applicable item below is evidenced by a code change, test result, measured value, or an explicit documented decision.
- [ ] Requirements and estimates stated.
- [ ] Source-of-truth and ownership clear.
- [ ] Bottlenecks and failure modes identified.
- [ ] Consistency and delivery semantics explicit.
- [ ] Security and operations included.
- [ ] Trade-offs are tied to requirements.

## Guardrails
Do not design for imaginary billion-user scale. Do not claim horizontal scaling solves state, hot partitions, or noisy neighbours automatically. Avoid unexplained technology shopping lists.

## Context budget
- Load this skill only after its activation conditions match; do not preload sibling skills.
- Inspect only the files, tests, configuration, and version-specific references needed for this task.
- Keep this skill body under 1,200 estimated tokens (roughly 600 words); move deep examples to separate resources and open them only when needed.
- Keep retrieved logs and documentation excerpts bounded; summarize evidence instead of pasting entire files.

## References
- https://github.com/ashishps1/awesome-system-design-resources
- https://sre.google/sre-book/table-of-contents/
