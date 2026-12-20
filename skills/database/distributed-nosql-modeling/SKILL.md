---
name: distributed-nosql-modeling
description: Designs access-pattern-specific wide-column and key-value models for Cassandra or DynamoDB with consistency and skew tradeoffs. Use when choosing keys and query layouts for a distributed NoSQL store. Do not use when designing MongoDB documents or distributed SQL transactions.
---

# Distributed NoSQL Modeling

## Activation

Activate when choosing keys and query layouts for a distributed NoSQL store.

Positive example: "Design Cassandra tables for time-bucketed tenant events."

Also applicable: "Model DynamoDB access patterns and avoid hot partition keys."

## When not to use

- Route "Design MongoDB embedded documents." to `mongodb-data-modeling`.
- Route "Evaluate a distributed relational transaction." to `distributed-sql-engineering`.

## Workflow

1. Inventory required access patterns, cardinality, peak load, retention, consistency and transaction needs; identify engine/version and service limits.
2. Design partition and sort/clustering keys for bounded access and even distribution, estimate partition growth and hot-key risk, and denormalize only for explicit read paths.
3. Define write/update consistency, conditional operations, secondary indexes, TTL and reconciliation; document unsupported access patterns and fan-out limits.
4. Test synthetic skew and representative access patterns using approved local or sandbox infrastructure; record consumed capacity, latency, consistency and cost assumptions.

## Success criteria (measurable)

- [ ] Every access pattern maps to a bounded supported query.
- [ ] Partition size and skew analysis covers peak and high-volume tenants.
- [ ] Consistency, denormalized updates and rejected access patterns are documented.

## Guardrails

- Do not conduct unapproved paid load tests or change live partition keys; do not assume engine-specific consistency guarantees transfer across products.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://cassandra.apache.org/doc/latest/cassandra/developing/data-modeling/intro.html
- https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html
