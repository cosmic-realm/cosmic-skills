---
name: rag-knowledge-lifecycle
description: Maintains retrieval corpora through revision-aware indexing, refresh and deletion. Use when operating an existing knowledge ingestion and retrieval corpus. Do not use when selecting chunking or designing generic data pipelines.
---

# Rag Knowledge Lifecycle

## Activation

Activate when operating an existing knowledge ingestion and retrieval corpus.

Positive example: "Refresh changed policy documents and remove stale chunks."

Also applicable: "Verify that revoked documents disappear from retrieval and caches."

## When not to use

- Route "Choose how large chunks should be." to `rag-chunking-engineering`.
- Route "Design a generic ETL architecture." to `data-pipeline-architecture`.

## Workflow

1. Inventory source identities, revisions, permissions, retention and refresh SLAs.
2. Build idempotent ingestion with content fingerprints, staged indexes, tombstones and retry checkpoints.
3. Propagate revocations and deletion into chunks, embeddings, summaries and caches and reconcile against source inventory.
4. Exercise partial failure, duplicate events and deletion with isolated fixtures, then document cutover and rollback.

## Success criteria (measurable)

- [ ] Stale revisions cannot be retrieved after cutover.
- [ ] Revoked fixture returns zero results through every path.
- [ ] Refresh lag and failed-document counts are visible.

## Guardrails

- Never refresh private data across tenant boundaries or delete live corpora without authorization and recovery plan.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://developers.llamaindex.ai/python/framework/understanding/rag/loading/
- https://learn.microsoft.com/en-us/azure/search/search-relevance-overview
