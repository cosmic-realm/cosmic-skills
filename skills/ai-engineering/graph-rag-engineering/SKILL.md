---
name: graph-rag-engineering
description: Designs graph-assisted retrieval for relationship and corpus-level questions. Use when building graph-grounded evidence retrieval. Do not use when designing relational tables or ordinary vector search.
---

# Graph Rag Engineering

## Activation

Activate when building graph-grounded evidence retrieval.

Positive example: "Retrieve relationships among entities in a policy corpus."

Also applicable: "Compare global corpus summaries with local entity-neighbor evidence."

## When not to use

- Route "Design a normalized relational domain schema." to `relational-data-modeling`.
- Route "Select a vector index for semantic search." to `vector-database-engineering`.

## Workflow

1. Identify relationship queries that outperform simpler retrieval and define entity, edge, source and revision schemas.
2. Extract candidate entities and links with provenance, resolve ambiguity and quarantine uncertain facts.
3. Build bounded neighborhood or summary retrieval with authorization at node, edge and source levels.
4. Compare against conventional retrieval on labeled questions, measure graph construction cost and verify every returned claim against sources.

## Success criteria (measurable)

- [ ] Every edge has source provenance or is marked unverified.
- [ ] Access restrictions apply to graph summaries.
- [ ] Comparison includes non-graph baseline and update cost.

## Guardrails

- Never treat inferred edges as verified facts; prevent cross-tenant graph leakage; prefer maintained libraries.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://microsoft.github.io/graphrag/query/overview/
- https://github.com/microsoft/graphrag
