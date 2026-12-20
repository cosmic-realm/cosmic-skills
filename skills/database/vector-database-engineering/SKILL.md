---
name: vector-database-engineering
description: Designs and tunes vector storage, approximate similarity indexes, filtering and embedding lifecycle. Use when choosing or optimizing pgvector or a dedicated vector database. Do not use when designing RAG answer grounding or text-search analyzers.
---

# Vector Database Engineering

## Activation

Activate when choosing or optimizing pgvector or a dedicated vector database.

Positive example: "Benchmark pgvector HNSW versus exact retrieval on synthetic labeled vectors."

Also applicable: "Plan a vector index migration when changing embedding dimensions."

## When not to use

- Route "Build an end-to-end citation-grounded RAG workflow." to `rag-engineering`.
- Route "Configure full-text search tokenization." to `search-index-engineering`.

## Workflow

1. Record embedding model/version, dimension, distance metric, normalization policy, query volume, filters, access restrictions and latency/recall goals.
2. Choose storage and exact/approximate index based on data volume and measured needs; tune HNSW/IVF parameters only where supported, estimate memory/build cost and evaluate filter behavior.
3. Design stable document/vector identity, model-version isolation, deletion propagation, metadata and reindex/cutover plan; enforce tenant/resource authorization at trusted query boundary.
4. Benchmark recall@k against exact ground truth, end-to-end filtered recall, latency percentiles, index size/build time and deletion freshness on synthetic or approved data.

## Success criteria (measurable)

- [ ] Vector dimension, metric and model version are consistent.
- [ ] Benchmark reports recall/latency and filter behavior with reproducible dataset and settings.
- [ ] Index migration and tenant filtering/deleted-item checks have evidence.

## Guardrails

- Never upload private embeddings or documents to unauthorized services; do not treat similarity or metadata filters alone as authorization.
- Confirm database identity, environment, ownership and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Read relevant source/configuration, bounded redacted evidence and version-matched official references. Add a sibling skill only for a distinct task.

## References

- https://github.com/pgvector/pgvector
- https://qdrant.tech/documentation/concepts/indexing/
