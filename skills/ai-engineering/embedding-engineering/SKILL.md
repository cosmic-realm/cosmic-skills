---
name: embedding-engineering
description: Selects and validates embedding model representations and migration compatibility. Use when choosing embedding models or generating versioned representations. Do not use when tuning ANN storage indexes or designing full RAG systems.
---

# Embedding Engineering

## Activation

Activate when choosing embedding models or generating versioned representations.

Positive example: "Compare multilingual embedding models for legal search."

Also applicable: "Migrate embeddings to a new dimension without mixing spaces."

## When not to use

- Route "Tune HNSW index recall and memory." to `vector-database-engineering`.
- Route "Build a complete RAG application." to `rag-engineering`.

## Workflow

1. Define query and document languages, tasks, normalization, dimension and vendor constraints.
2. Evaluate candidate embeddings using labeled query-document pairs with consistent retrieval settings.
3. Record model revision, preprocessing, dimensionality and normalization with each vector batch.
4. Stage re-embedding in separate namespaces, reconcile counts and compare retrieval metrics before switching.

## Success criteria (measurable)

- [ ] No query searches an incompatible embedding space.
- [ ] Held-out recall or ranking score is reported by language.
- [ ] Migration can roll back to previous representation.

## Guardrails

- Do not send private text to embedding providers without approved data handling; never infer access rights from similarity.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://developers.openai.com/api/docs/guides/embeddings
- https://huggingface.co/docs/hub/en/sentence-transformers
