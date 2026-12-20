---
name: mongodb-query-optimization
description: Improves MongoDB find and aggregation workloads using explain statistics, index selectivity and measured execution. Use when diagnosing slow MongoDB queries or aggregations. Do not use when choosing initial document schema or operating shard topology.
---

# MongoDB Query Optimization

## Activation

Activate when diagnosing slow MongoDB queries or aggregations.

Positive example: "Optimize filtered catalog searches with a representative compound index."

Also applicable: "Diagnose a MongoDB aggregation that scans excessive documents."

## When not to use

- Route "Choose embedding versus references for new collections." to `mongodb-data-modeling`.
- Route "Design a shard key and resharding plan." to `database-sharding`.

## Workflow

1. Capture sanitized filter/sort/projection, pipeline, cardinality, index definitions, version and measured workload latency.
2. Inspect explain plans and bounded execution statistics in approved isolated data; compare returned documents, keys/documents examined, blocking sorts, spill and shard routing where applicable.
3. Choose index key order and pipeline changes based on actual query patterns, selectivity and sort; assess index memory, storage and write amplification and avoid speculative indexes.
4. Compare baseline and candidate against identical representative fixtures; verify results including ordering and null/missing semantics, report performance and rollout/rollback plan.

## Success criteria (measurable)

- [ ] Execution evidence identifies scan or aggregation bottleneck.
- [ ] Candidate results match baseline semantics.
- [ ] Representative measurements quantify latency and scan/work tradeoff.

## Guardrails

- Do not execute unbounded aggregations or build/drop live indexes without approval; redact query values.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://www.mongodb.com/docs/manual/core/query-optimization/
- https://www.mongodb.com/docs/manual/reference/explain-results/
