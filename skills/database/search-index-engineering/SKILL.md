---
name: search-index-engineering
description: Designs text-search indexes, mappings, analyzers and reindex lifecycle with relevance and freshness checks. Use when implementing or operating Elasticsearch/OpenSearch full-text indexes. Do not use when building vector similarity indexes or RAG retrieval pipelines.
---

# Search Index Engineering

## Activation

Activate when implementing or operating Elasticsearch/OpenSearch full-text indexes.

Positive example: "Design a product text-search index with exact filters and language-aware analysis."

Also applicable: "Plan a versioned search index replacement without losing updates."

## When not to use

- Route "Tune vector similarity recall and latency." to `vector-database-engineering`.
- Route "Build document retrieval and response grounding." to `rag-engineering`.

## Workflow

1. Inventory source of truth, searchable fields, filters, ranking goals, tenant boundaries, language, data volume and update rate.
2. Choose explicit mappings, analyzers and keyword fields, controlled dynamic mapping, sensible shard/replica topology and ingestion/version strategy; avoid indexing secrets or unnecessary fields.
3. Define index rebuild with versioned aliases, synchronization/reconciliation, freshness targets, failure handling and rollback; validate permissions independently of search filters.
4. Test synthetic relevance judgments, exact filters, tenant denial, stale/deleted records and reindex reconciliation; compare latency and storage on bounded workload.

## Success criteria (measurable)

- [ ] Mappings and analyzers match query requirements and field sensitivity.
- [ ] Representative relevance, filtering and tenant denial tests pass.
- [ ] Reindex plan preserves updates and records freshness and cutover validation.

## Guardrails

- Never reindex/delete live indexes or expose private documents without approval; search index is not the authoritative database.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://www.elastic.co/docs/manage-data/data-store/mapping
- https://www.elastic.co/docs/solutions/search/apis-and-tools
- https://docs.opensearch.org/latest/
