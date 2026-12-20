---
name: hybrid-retrieval-engineering
description: Combines lexical and dense retrieval using explicit fusion and filtering. Use when improving first-stage search with complementary retrieval signals. Do not use when tuning underlying text indexes or reranking retrieved candidates.
---

# Hybrid Retrieval Engineering

## Activation

Activate when improving first-stage search with complementary retrieval signals.

Positive example: "Combine BM25 and vector results using reciprocal rank fusion."

Also applicable: "Compare keyword and semantic retrieval for product codes."

## When not to use

- Route "Configure analyzers and index mappings." to `search-index-engineering`.
- Route "Rerank a fixed candidate list." to `reranking-engineering`.

## Workflow

1. Identify lexical and semantic query slices and enforce the same authorized corpus for both retrievers.
2. Retrieve bounded candidate sets in parallel or under a deadline and deduplicate revision-aware IDs.
3. Fuse ranked lists with documented weights or reciprocal rank fusion rather than blindly adding incomparable scores.
4. Compare lexical, dense and hybrid baselines with recall at k, latency and empty-result behavior.

## Success criteria (measurable)

- [ ] Unauthorized candidates never enter merged results.
- [ ] Metrics compare all three baselines.
- [ ] Fusion settings and candidate limits are recorded.

## Guardrails

- Apply authorization before fusion and enforce again before context assembly; never expose filtered document metadata.
- Confirm scope, environment and authorization before testing or changing state; prefer read-only inspection and isolated synthetic fixtures. Report blocked or unexecuted checks explicitly.

## Context budget

- Load only after a task match. Inspect relevant implementation and bounded redacted evidence; consult version-matched official references. Add a sibling skill only for a distinct subtask.

## References

- https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking
- https://learn.microsoft.com/en-us/azure/search/search-relevance-overview
