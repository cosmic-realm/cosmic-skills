---
name: data-contracts-schema-evolution
description: Defines versioned dataset/event schemas, compatibility rules and producer-consumer rollout agreements. Use when changing shared data schemas or introducing pipeline data contracts. Do not use when changing physical database schema or HTTP API contracts.
---

# Data Contracts and Schema Evolution

## Activation

Activate when changing shared data schemas or introducing pipeline data contracts.

Positive example: "Plan a compatible event schema change across producers and consumers."

Also applicable: "Define dataset contract tests for a shared analytics ingestion topic."

## When not to use

- Route "Add a PostgreSQL column with lock-safe migration." to `postgresql-migrations`.
- Route "Design an HTTP endpoint OpenAPI specification." to `api-contracts-openapi`.

## Workflow

1. Inventory producers, consumers, schema format, identifiers, field semantics, ownership, privacy constraints and deployed versions.
2. Define contract with types, nullability/defaults, key semantics, freshness, version policy and required data-quality conditions; select compatibility mode based on rollout direction and actual consumer versions.
3. Evaluate breaking changes including semantic changes that schema compatibility cannot detect; design staged producer/consumer rollout, deprecation, replay compatibility and exception policy.
4. Run local compatibility and sample serialization tests against representative old/new versions, validate expected rejected changes and document release order.

## Success criteria (measurable)

- [ ] Contract records schema version, meaning, owner and compatibility mode.
- [ ] Old/new fixtures demonstrate supported producer-consumer combinations.
- [ ] Breaking/semantic changes have agreed migration and validation plan.

## Guardrails

- Never publish incompatible live schemas or delete registry versions without approval; compatibility does not prove semantic correctness.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html
- https://avro.apache.org/docs/current/specification/
